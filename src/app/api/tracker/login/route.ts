import { NextResponse } from "next/server";

const THIRTY_DAYS = 60 * 60 * 24 * 30;

/**
 * Answers with JSON instead of a redirect, so the login form can stay a
 * client-side request — a full page load would restart the ambient audio.
 */
export async function POST(request: Request) {
  const form = await request.formData();
  const submitted = String(form.get("password") ?? "");
  const { TRACKER_PASSWORD, TRACKER_TOKEN } = process.env;

  if (!TRACKER_PASSWORD || !TRACKER_TOKEN || submitted !== TRACKER_PASSWORD) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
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
