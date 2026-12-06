import { NextResponse } from "next/server";

const THIRTY_DAYS = 60 * 60 * 24 * 30;

/** only same-site paths — "//evil.com" would redirect off the site */
function safeNext(value: FormDataEntryValue | null): string {
  const next = String(value ?? "");
  return next.startsWith("/") && !next.startsWith("//") ? next : "/tracker";
}

export async function POST(request: Request) {
  const form = await request.formData();
  const submitted = String(form.get("password") ?? "");
  const next = safeNext(form.get("next"));
  const { TRACKER_PASSWORD, TRACKER_TOKEN } = process.env;

  if (!TRACKER_PASSWORD || !TRACKER_TOKEN || submitted !== TRACKER_PASSWORD) {
    return NextResponse.redirect(new URL(`/tracker/login?error=1&next=${encodeURIComponent(next)}`, request.url), 303);
  }

  const response = NextResponse.redirect(new URL(next, request.url), 303);
  // the cookie holds the token, never the password — and httpOnly keeps page
  // scripts from reading it
  response.cookies.set("tracker", TRACKER_TOKEN, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: THIRTY_DAYS,
  });
  return response;
}
