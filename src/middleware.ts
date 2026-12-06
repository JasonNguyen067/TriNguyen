import { NextResponse, type NextRequest } from "next/server";

/**
 * Runs before /tracker and /plan render. An unauthenticated request never reaches the
 * page, so the data is never sent to the browser at all — the password check
 * has to happen here rather than in a component for that to be true.
 */
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/tracker/login")) {
    return NextResponse.next();
  }

  const token = request.cookies.get("tracker")?.value;
  if (token && token === process.env.TRACKER_TOKEN) {
    return NextResponse.next();
  }

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/tracker/login";
  // send them back to the page they asked for once they unlock
  loginUrl.search = `?next=${encodeURIComponent(request.nextUrl.pathname)}`;
  return NextResponse.redirect(loginUrl);
}

export const config = { matcher: ["/tracker/:path*", "/plan/:path*"] };
