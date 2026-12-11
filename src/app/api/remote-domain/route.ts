import crypto from 'node:crypto';
import { CUSTOM_DOMAIN_BASE, salonNameToSlug } from '@/lib/salonSlug';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const CF_API_BASE = 'https://api.cloudflare.com/client/v4';
const PAID_VIP_TYPES = new Set([
  'vip_weekly',
  'vip_monthly',
  'vip_yearly',
  'vip_forlife',
]);

// Lightweight per-instance rate limiter (10 syncs per HWID per 10 minutes)
const hwidRateMap = new Map<string, number[]>();

function checkHwidRateLimit(hwidHash: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hwidRateMap.get(hwidHash) || []).filter((t) => now - t < windowMs);
  if (recent.length >= 10) {
    hwidRateMap.set(hwidHash, recent);
    return false;
  }
  recent.push(now);
  hwidRateMap.set(hwidHash, recent);
  return true;
}

function getEnvConfig() {
  const apiToken = (process.env.CLOUDFLARE_API_TOKEN || '').trim();
  const accountId = (process.env.CLOUDFLARE_ACCOUNT_ID || '').trim();
  const zoneId = (process.env.CLOUDFLARE_ZONE_ID || '').trim();
  const hmacSecret = (process.env.LICENSE_HMAC_SECRET || '').trim();
  const baseDomain = (process.env.CUSTOM_DOMAIN_BASE || CUSTOM_DOMAIN_BASE).trim().toLowerCase();
  const allowTrial = String(process.env.ALLOW_TRIAL_DOMAINS || '').trim().toLowerCase() === 'true';

  const configured = Boolean(apiToken && accountId && zoneId && hmacSecret);
  return { apiToken, accountId, zoneId, hmacSecret, baseDomain, allowTrial, configured };
}

function verifyVipSignature(
  secret: string,
  hwid: string,
  activationCode: string,
  subscriptionType: string,
  providedToken: string
): boolean {
  if (!secret || !hwid || !subscriptionType || !providedToken) return false;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${hwid}:${activationCode}:${subscriptionType}`)
    .digest('hex');

  try {
    const a = Buffer.from(expected, 'hex');
    const b = Buffer.from(providedToken.trim(), 'hex');
    if (a.length !== b.length || a.length === 0) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

interface CloudflareEnvelope<T> {
  success: boolean;
  result: T;
  errors?: Array<{ code?: number; message?: string }>;
}

interface CloudflareTunnel {
  id: string;
  name: string;
  token?: string;
}

interface CloudflareDnsRecord {
  id: string;
  type: string;
  name: string;
  content: string;
  proxied?: boolean;
}

async function cfRequest<T>(
  apiToken: string,
  endpointPath: string,
  init: RequestInit = {}
): Promise<CloudflareEnvelope<T>> {
  const res = await fetch(`${CF_API_BASE}${endpointPath}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${apiToken}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
    cache: 'no-store',
  });

  const data = (await res.json().catch(() => null)) as CloudflareEnvelope<T> | null;
  if (!res.ok || !data || !data.success) {
    const detail = data?.errors?.map((e) => e.message).filter(Boolean).join('; ') || `HTTP_${res.status}`;
    throw new Error(`CF_API_ERROR: ${detail}`);
  }
  return data;
}

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, max-age=0',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow',
};

export async function GET() {
  const env = getEnvConfig();
  return Response.json(
    {
      configured: env.configured,
      baseDomain: env.baseDomain,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: Request) {
  const env = getEnvConfig();
  if (!env.configured) {
    return Response.json(
      { success: false, error: 'CUSTOM_DOMAIN_NOT_CONFIGURED' },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 4096) {
      return Response.json(
        { success: false, error: 'PAYLOAD_TOO_LARGE' },
        { status: 413, headers: NO_STORE_HEADERS }
      );
    }
    body = text ? (JSON.parse(text) as Record<string, unknown>) : {};
  } catch {
    return Response.json(
      { success: false, error: 'INVALID_JSON' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const hwid = String(body.hwid || '').trim().toLowerCase();
  const activationCode = String(body.activationCode || '').trim();
  const subscriptionType = String(body.subscriptionType || '').trim().toLowerCase();
  const licenseToken = String(body.licenseToken || '').trim();
  const salonName = String(body.salonName || '').trim();
  const rawPort = Number(body.localPort);
  const localPort = Number.isInteger(rawPort) && rawPort >= 1024 && rawPort <= 65535 ? rawPort : 4848;

  if (!/^[a-f0-9]{16,128}$/.test(hwid)) {
    return Response.json(
      { success: false, error: 'INVALID_HWID' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  // 1. Authoritative VIP Entitlement Check
  const isPaidVip = PAID_VIP_TYPES.has(subscriptionType);
  const isAllowedTrial = subscriptionType === 'trial' && env.allowTrial;

  if (!isPaidVip && !isAllowedTrial) {
    return Response.json(
      { success: false, error: 'VIP_PAID_REQUIRED' },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  if (isPaidVip) {
    const sigOk = verifyVipSignature(
      env.hmacSecret,
      hwid,
      activationCode,
      subscriptionType,
      licenseToken
    );
    if (!sigOk) {
      return Response.json(
        { success: false, error: 'INVALID_VIP_SIGNATURE' },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }
  }

  // 2. Per-HWID Rate Limit
  const machineTag = crypto.createHash('sha256').update(hwid).digest('hex').slice(0, 10);
  if (!checkHwidRateLimit(machineTag)) {
    return Response.json(
      { success: false, error: 'RATE_LIMITED' },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const baseSlug = salonNameToSlug(salonName);
  const tunnelName = `salondz-${machineTag}`;

  try {
    // 3. Find or Create Machine's 1 Dedicated Remotely-Managed Tunnel
    const existingRes = await cfRequest<CloudflareTunnel[]>(
      env.apiToken,
      `/accounts/${env.accountId}/cfd_tunnel?name=${encodeURIComponent(tunnelName)}&is_deleted=false`
    );

    let tunnelId = '';
    let tunnelToken = '';

    if (Array.isArray(existingRes.result) && existingRes.result.length > 0) {
      tunnelId = existingRes.result[0].id;
      const tokenRes = await cfRequest<string>(
        env.apiToken,
        `/accounts/${env.accountId}/cfd_tunnel/${tunnelId}/token`
      );
      tunnelToken = tokenRes.result;
    } else {
      const createdRes = await cfRequest<CloudflareTunnel>(
        env.apiToken,
        `/accounts/${env.accountId}/cfd_tunnel`,
        {
          method: 'POST',
          body: JSON.stringify({
            name: tunnelName,
            config_src: 'cloudflare',
            tunnel_secret: crypto.randomBytes(32).toString('base64'),
          }),
        }
      );
      tunnelId = createdRes.result.id;
      if (createdRes.result.token) {
        tunnelToken = createdRes.result.token;
      } else {
        const tokenRes = await cfRequest<string>(
          env.apiToken,
          `/accounts/${env.accountId}/cfd_tunnel/${tunnelId}/token`
        );
        tunnelToken = tokenRes.result;
      }
    }

    const expectedTarget = `${tunnelId}.cfargotunnel.com`;

    // 4. List existing DNS CNAMEs already belonging to THIS tunnel (for clean rename cleanup)
    const ownDnsRes = await cfRequest<CloudflareDnsRecord[]>(
      env.apiToken,
      `/zones/${env.zoneId}/dns_records?type=CNAME&content=${encodeURIComponent(expectedTarget)}&per_page=50`
    );
    const ownRecords = Array.isArray(ownDnsRes.result) ? ownDnsRes.result : [];

    // 5. Resolve collision-safe hostname (NEVER hijack another salon's or website's DNS!)
    const candidates = [
      baseSlug,
      `${baseSlug}-2`,
      `${baseSlug}-3`,
      `${baseSlug.slice(0, 30)}-${machineTag.slice(0, 4)}`,
    ];

    let chosenSlug = '';
    let chosenHostname = '';
    let existingOwnRecord: CloudflareDnsRecord | null = null;

    for (const cand of candidates) {
      const candHost = `${cand}.${env.baseDomain}`;
      const lookup = await cfRequest<CloudflareDnsRecord[]>(
        env.apiToken,
        `/zones/${env.zoneId}/dns_records?name=${encodeURIComponent(candHost)}&per_page=10`
      );
      const recs = Array.isArray(lookup.result) ? lookup.result : [];
      if (recs.length === 0) {
        chosenSlug = cand;
        chosenHostname = candHost;
        existingOwnRecord = null;
        break;
      }
      const mine = recs.find(
        (r) =>
          r.type === 'CNAME' &&
          r.content.toLowerCase() === expectedTarget.toLowerCase()
      );
      if (mine) {
        chosenSlug = cand;
        chosenHostname = candHost;
        existingOwnRecord = mine;
        break;
      }
    }

    if (!chosenHostname) {
      return Response.json(
        { success: false, error: 'SUBDOMAIN_UNAVAILABLE' },
        { status: 409, headers: NO_STORE_HEADERS }
      );
    }

    // 6. Update Tunnel Remote Ingress to match the chosen hostname & actual local port
    await cfRequest<unknown>(
      env.apiToken,
      `/accounts/${env.accountId}/cfd_tunnel/${tunnelId}/configurations`,
      {
        method: 'PUT',
        body: JSON.stringify({
          config: {
            ingress: [
              {
                hostname: chosenHostname,
                service: `http://127.0.0.1:${localPort}`,
              },
              {
                service: 'http_status:404',
              },
            ],
          },
        }),
      }
    );

    // 7. Create CNAME if new, then clean up any OLD CNAME belonging to THIS tunnel
    if (!existingOwnRecord) {
      await cfRequest<CloudflareDnsRecord>(
        env.apiToken,
        `/zones/${env.zoneId}/dns_records`,
        {
          method: 'POST',
          body: JSON.stringify({
            type: 'CNAME',
            name: chosenHostname,
            content: expectedTarget,
            proxied: true,
            ttl: 1,
            comment: `salondz:${machineTag}`,
          }),
        }
      );
    } else if (!existingOwnRecord.proxied) {
      await cfRequest<CloudflareDnsRecord>(
        env.apiToken,
        `/zones/${env.zoneId}/dns_records/${existingOwnRecord.id}`,
        {
          method: 'PATCH',
          body: JSON.stringify({ proxied: true }),
        }
      );
    }

    for (const oldRec of ownRecords) {
      if (oldRec.name.toLowerCase() !== chosenHostname.toLowerCase()) {
        try {
          await cfRequest<unknown>(
            env.apiToken,
            `/zones/${env.zoneId}/dns_records/${oldRec.id}`,
            { method: 'DELETE' }
          );
        } catch {
          // Non-fatal cleanup error; new hostname is already active
        }
      }
    }

    return Response.json(
      {
        success: true,
        slug: chosenSlug,
        hostname: chosenHostname,
        publicUrl: `https://${chosenHostname}`,
        tunnelId,
        tunnelToken,
        collisionAdjusted: chosenSlug !== baseSlug,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error('[Remote Domain API] Provisioning error:', err instanceof Error ? err.message : err);
    return Response.json(
      { success: false, error: 'PROVISIONING_FAILED' },
      { status: 502, headers: NO_STORE_HEADERS }
    );
  }
}
