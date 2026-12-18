export const AYLORA_COOKIE_NAME = "aylora_contract_session";
export const AYLORA_SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function getConfiguredCode(): string {
  return (process.env.AYLORA_CONTRACT_CODE || "ayloracontract")
    .trim()
    .toLowerCase();
}

function getSigningSecret(): string {
  const configured =
    process.env.AYLORA_CONTRACT_SESSION_SECRET ||
    process.env.SESSION_SECRET ||
    process.env.TURNSTILE_SECRET;
  if (configured && configured.length >= 16) {
    return `${configured}:aylora-contract-v1`;
  }
  return `aylora-contract-hmac-v1:${getConfiguredCode()}:salondz-private`;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array | null {
  try {
    const padded = value.replace(/-/g, "+").replace(/_/g, "/");
    const padLength = (4 - (padded.length % 4)) % 4;
    const binary = atob(padded + "=".repeat(padLength));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export function verifyAyloraCode(input: string): boolean {
  const normalized = input.trim().toLowerCase();
  const expected = getConfiguredCode();
  const a = encoder.encode(normalized);
  const b = encoder.encode(expected);
  // Pad to equal length to avoid leaking expected length trivially
  const maxLen = Math.max(a.length, b.length, 1);
  const aPadded = new Uint8Array(maxLen);
  const bPadded = new Uint8Array(maxLen);
  aPadded.set(a);
  bPadded.set(b);
  return constantTimeEqual(aPadded, bPadded) && a.length === b.length;
}

interface SessionPayload {
  sub: "aylora-contract";
  iat: number;
  exp: number;
}

export async function createSessionToken(): Promise<string> {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    sub: "aylora-contract",
    iat: nowSec,
    exp: nowSec + AYLORA_SESSION_TTL_SECONDS,
  };
  const payloadB64 = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await importHmacKey(getSigningSecret());
  const sigBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(payloadB64)
  );
  const sigB64 = toBase64Url(new Uint8Array(sigBuffer));
  return `${payloadB64}.${sigB64}`;
}

export async function verifySessionToken(
  token: string | undefined | null
): Promise<boolean> {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return false;

  const sigBytes = fromBase64Url(sigB64);
  const payloadBytes = fromBase64Url(payloadB64);
  if (!sigBytes || !payloadBytes) return false;

  try {
    const key = await importHmacKey(getSigningSecret());
    const expectedSigBuffer = await crypto.subtle.sign(
      "HMAC",
      key,
      encoder.encode(payloadB64)
    );
    const expectedSigBytes = new Uint8Array(expectedSigBuffer);
    if (!constantTimeEqual(sigBytes, expectedSigBytes)) return false;

    const parsed = JSON.parse(decoder.decode(payloadBytes)) as Partial<SessionPayload>;
    if (parsed.sub !== "aylora-contract") return false;
    if (typeof parsed.exp !== "number") return false;

    const nowSec = Math.floor(Date.now() / 1000);
    return parsed.exp > nowSec;
  } catch {
    return false;
  }
}
