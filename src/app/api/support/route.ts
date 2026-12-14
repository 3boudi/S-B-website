import { NextResponse } from "next/server";

interface SupportPayload {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  locale?: string;
  token?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EXPECTED_ACTION = "support";

export async function POST(request: Request) {
  let body: SupportPayload;
  try {
    body = (await request.json()) as SupportPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();
  const subject = (body.subject || "Support Request").trim();
  const message = (body.message || "").trim();
  const locale = (body.locale || "ar").trim();
  const token = body.token;

  if (!name || !email || !message || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Missing or invalid required fields" },
      { status: 400 }
    );
  }

  // Server-only environment variables (never exposed to browser)
  const turnstileSecret = process.env.TURNSTILE_SECRET || "";
  const expectedHostnames = new Set(
    (process.env.TURNSTILE_HOSTNAMES ?? "")
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean)
  );

  const endpoint = (
    process.env.APPWRITE_ENDPOINT || "https://cloud.appwrite.io/v1"
  ).replace(/\/$/, "");
  const projectId = process.env.APPWRITE_PROJECT_ID || "";
  const functionId = process.env.APPWRITE_SUPPORT_FUNCTION_ID || "";

  if (!projectId || !functionId || !turnstileSecret || expectedHostnames.size === 0) {
    return NextResponse.json(
      { ok: false, unconfigured: true },
      { status: 503 }
    );
  }

  // Canonical Cloudflare Turnstile server-side verification
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return NextResponse.json(
      { ok: false, error: "Bot verification failed" },
      { status: 403 }
    );
  }

  const remoteip =
    request.headers.get("cf-connecting-ip")?.trim() ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    undefined;

  try {
    const verifyRes = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: AbortSignal.timeout(10_000),
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: token,
          ...(remoteip ? { remoteip } : {}),
        }),
      }
    );

    if (!verifyRes.ok) {
      return NextResponse.json(
        { ok: false, error: "Bot verification failed" },
        { status: 403 }
      );
    }

    const verifyResult = (await verifyRes.json()) as {
      success?: boolean;
      action?: string;
      hostname?: string;
    };

    if (
      verifyResult.success !== true ||
      verifyResult.action !== EXPECTED_ACTION ||
      !verifyResult.hostname ||
      !expectedHostnames.has(verifyResult.hostname)
    ) {
      return NextResponse.json(
        { ok: false, error: "Bot verification failed" },
        { status: 403 }
      );
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "Bot verification failed" },
      { status: 403 }
    );
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-Appwrite-Project": projectId,
  };

  if (process.env.APPWRITE_API_KEY) {
    headers["X-Appwrite-Key"] = process.env.APPWRITE_API_KEY;
  }

  const payload = JSON.stringify({
    name,
    email,
    phone,
    subject,
    message,
    locale,
    createdAt: new Date().toISOString(),
  });

  try {
    const res = await fetch(
      `${endpoint}/functions/${encodeURIComponent(functionId)}/executions`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          body: payload,
          async: false,
        }),
      }
    );

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: `Appwrite error (${res.status})` },
        { status: 502 }
      );
    }

    const execution = (await res.json()) as {
      status?: string;
      responseBody?: string;
    };

    if (execution.status === "failed") {
      return NextResponse.json(
        { ok: false, error: "Appwrite function execution failed" },
        { status: 502 }
      );
    }

    if (execution.responseBody) {
      try {
        const parsed = JSON.parse(execution.responseBody) as {
          success?: boolean;
          error?: string;
        };
        if (parsed.success === false) {
          return NextResponse.json(
            { ok: false, error: parsed.error || "Failed to send support email" },
            { status: 502 }
          );
        }
      } catch {
        // Non-JSON responseBody is still acceptable when execution succeeded
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to reach Appwrite server" },
      { status: 502 }
    );
  }
}
