import type {
  AyloraLocale,
  DesignTierId,
  DomainOptionId,
} from "@/data/ayloraContract";

export interface SignedAyloraContractRecord {
  id: string;
  createdAt: string;
  locale: AyloraLocale;
  clientName: string;
  clientPhone: string;
  signatureDataUrl: string;
  domainId: DomainOptionId;
  designTierId: DesignTierId;
  collabEnabled: boolean;
  termsAccepted: true;
  // Server-computed snapshot for tamper-proof record keeping
  realValueDa: number;
  launchDiscountDa: number;
  baseTotalDa: number;
  designUpgradeDa: number;
  collabCreditDa: number;
  netTotalDa: number;
  firstPaymentPct: number;
  firstPaymentDa: number;
  secondPaymentPct: number;
  secondPaymentDa: number;
}

interface KvNamespaceLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

// Local dev fallback only when running outside Cloudflare Workers runtime
const devMemoryStore = new Map<string, string>();

const ID_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";

export function generateContractId(length = 12): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = "";
  for (let i = 0; i < length; i += 1) {
    out += ID_ALPHABET[bytes[i] % ID_ALPHABET.length];
  }
  return out;
}

async function getKvBinding(): Promise<KvNamespaceLike | null> {
  try {
    // Dynamic import avoids bundler resolution issues outside Workers runtime
    const modName = "cloudflare:workers";
    const cf = (await import(/* webpackIgnore: true */ /* @vite-ignore */ modName)) as {
      env?: { AYLORA_CONTRACTS?: KvNamespaceLike };
    };
    const kv = cf?.env?.AYLORA_CONTRACTS;
    if (kv && typeof kv.get === "function" && typeof kv.put === "function") {
      return kv;
    }
  } catch {
    // Not running inside Cloudflare Workers runtime
  }
  return null;
}

export async function saveSignedContract(
  record: SignedAyloraContractRecord
): Promise<"kv" | "memory"> {
  const key = `signed:${record.id}`;
  const serialized = JSON.stringify(record);
  const kv = await getKvBinding();
  if (kv) {
    await kv.put(key, serialized);
    return "kv";
  }
  devMemoryStore.set(key, serialized);
  return "memory";
}

export async function getSignedContract(
  id: string
): Promise<SignedAyloraContractRecord | null> {
  if (!id || !/^[a-z0-9]{6,32}$/.test(id)) return null;
  const key = `signed:${id}`;
  const kv = await getKvBinding();
  const raw = kv ? await kv.get(key) : (devMemoryStore.get(key) ?? null);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SignedAyloraContractRecord;
  } catch {
    return null;
  }
}
