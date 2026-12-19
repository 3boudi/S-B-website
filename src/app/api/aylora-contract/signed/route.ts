import { NextResponse } from "next/server";
import {
  calculateAyloraQuote,
  type AyloraLocale,
  type DesignTierId,
  type DomainOptionId,
} from "@/data/ayloraContract";
import {
  generateContractId,
  getSignedContract,
  saveSignedContract,
  type SignedAyloraContractRecord,
} from "@/lib/ayloraSignedStore";

const NO_INDEX_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

const MAX_SIGNATURE_LEN = 260_000; // ~195 KB PNG data URL

function isLocale(v: unknown): v is AyloraLocale {
  return v === "ar" || v === "fr" || v === "en";
}

function isDomainId(v: unknown): v is DomainOptionId {
  return v === "free" || v === "dz-com" || v === "online-site";
}

function isDesignTierId(v: unknown): v is DesignTierId {
  return v === "simple" || v === "mid" || v === "professional";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;
    if (!body) {
      return NextResponse.json(
        { ok: false, error: "invalid_json" },
        { status: 400, headers: NO_INDEX_HEADERS }
      );
    }

    const locale: AyloraLocale = isLocale(body.locale) ? body.locale : "ar";
    const domainId: DomainOptionId = isDomainId(body.domainId)
      ? body.domainId
      : "free";
    const designTierId: DesignTierId = isDesignTierId(body.designTierId)
      ? body.designTierId
      : "simple";
    const collabEnabled = Boolean(body.collabEnabled);
    const termsAccepted = body.termsAccepted === true;

    const clientName =
      typeof body.clientName === "string" ? body.clientName.trim() : "";
    const clientPhone =
      typeof body.clientPhone === "string" ? body.clientPhone.trim() : "";
    const phoneDigits = clientPhone.replace(/\D/g, "");
    const signatureDataUrl =
      typeof body.signatureDataUrl === "string" ? body.signatureDataUrl : "";

    if (clientName.length < 3 || clientName.length > 120) {
      return NextResponse.json(
        { ok: false, error: "invalid_name" },
        { status: 400, headers: NO_INDEX_HEADERS }
      );
    }

    if (phoneDigits.length < 9 || phoneDigits.length > 18) {
      return NextResponse.json(
        { ok: false, error: "invalid_phone" },
        { status: 400, headers: NO_INDEX_HEADERS }
      );
    }

    if (
      !signatureDataUrl.startsWith("data:image/png;base64,") ||
      signatureDataUrl.length < 100 ||
      signatureDataUrl.length > MAX_SIGNATURE_LEN
    ) {
      return NextResponse.json(
        { ok: false, error: "invalid_signature" },
        { status: 400, headers: NO_INDEX_HEADERS }
      );
    }

    if (!termsAccepted) {
      return NextResponse.json(
        { ok: false, error: "terms_required" },
        { status: 400, headers: NO_INDEX_HEADERS }
      );
    }

    // Recompute all prices authoritatively on the server
    const quote = calculateAyloraQuote({
      domainId,
      designTierId,
      collabEnabled,
    });

    const id = generateContractId(12);
    const record: SignedAyloraContractRecord = {
      id,
      createdAt: new Date().toISOString(),
      locale,
      clientName,
      clientPhone,
      signatureDataUrl,
      domainId,
      designTierId,
      collabEnabled,
      termsAccepted: true,
      realValueDa: quote.realValueDa,
      launchDiscountDa: quote.launchDiscountDa,
      baseTotalDa: quote.baseTotalDa,
      designUpgradeDa: quote.designUpgradeDa,
      collabCreditDa: quote.collabCreditDa,
      netTotalDa: quote.netTotalDa,
      firstPaymentPct: quote.firstPaymentPct,
      firstPaymentDa: quote.firstPaymentDa,
      secondPaymentPct: quote.secondPaymentPct,
      secondPaymentDa: quote.secondPaymentDa,
    };

    const store = await saveSignedContract(record);

    const requestUrl = new URL(request.url);
    const isLocal =
      requestUrl.hostname === "localhost" ||
      requestUrl.hostname === "127.0.0.1";
    const origin = isLocal ? requestUrl.origin : "https://salondz.tech";
    const path = `/${locale}/aylora-contract/signed/${id}`;
    const url = `${origin}${path}`;

    return NextResponse.json(
      { ok: true, id, path, url, store },
      { status: 201, headers: NO_INDEX_HEADERS }
    );
  } catch (err) {
    console.error("POST /api/aylora-contract/signed error:", err);
    return NextResponse.json(
      { ok: false, error: "server_error" },
      { status: 500, headers: NO_INDEX_HEADERS }
    );
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id") || "";
  const record = await getSignedContract(id);
  if (!record) {
    return NextResponse.json(
      { ok: false, error: "not_found" },
      { status: 404, headers: NO_INDEX_HEADERS }
    );
  }
  return NextResponse.json(
    { ok: true, contract: record },
    { status: 200, headers: NO_INDEX_HEADERS }
  );
}
