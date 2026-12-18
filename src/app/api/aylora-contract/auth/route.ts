import { NextResponse } from "next/server";
import {
  AYLORA_COOKIE_NAME,
  AYLORA_SESSION_TTL_SECONDS,
  createSessionToken,
  verifyAyloraCode,
} from "@/lib/ayloraContractAuth";

const NO_INDEX_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      code?: unknown;
    } | null;
    const rawCode = typeof body?.code === "string" ? body.code : "";

    if (!verifyAyloraCode(rawCode)) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      return NextResponse.json(
        { ok: false, error: "invalid_code" },
        { status: 401, headers: NO_INDEX_HEADERS }
      );
    }

    const token = await createSessionToken();
    const response = NextResponse.json(
      { ok: true },
      { status: 200, headers: NO_INDEX_HEADERS }
    );

    const requestUrl = new URL(request.url);
    const forwardedProto = request.headers.get("x-forwarded-proto");
    const isSecure =
      requestUrl.protocol === "https:" ||
      forwardedProto === "https" ||
      (!requestUrl.hostname.startsWith("localhost") &&
        requestUrl.hostname !== "127.0.0.1" &&
        process.env.NODE_ENV === "production");

    response.cookies.set(AYLORA_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isSecure,
      path: "/",
      maxAge: AYLORA_SESSION_TTL_SECONDS,
    });

    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "server_error" },
      { status: 500, headers: NO_INDEX_HEADERS }
    );
  }
}

export async function DELETE(request: Request) {
  const response = NextResponse.json(
    { ok: true },
    { status: 200, headers: NO_INDEX_HEADERS }
  );

  const requestUrl = new URL(request.url);
  const forwardedProto = request.headers.get("x-forwarded-proto");
  const isSecure =
    requestUrl.protocol === "https:" ||
    forwardedProto === "https" ||
    (!requestUrl.hostname.startsWith("localhost") &&
      requestUrl.hostname !== "127.0.0.1" &&
      process.env.NODE_ENV === "production");

  response.cookies.set(AYLORA_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isSecure,
    path: "/",
    maxAge: 0,
  });

  return response;
}
