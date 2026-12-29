import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Quick check: private pages need a session cookie.
// (Roles are checked again inside the dashboard and, most importantly, on the API.)
export function middleware(request) {
  const sessionCookie = getSessionCookie(request);
  if (!sessionCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/packages/:id/book"],
};
