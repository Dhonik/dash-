import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Check for the mock cookie for demo purposes
  const hasMockAuth = request.cookies.has("mock_auth");
  
  // Real world: check for Firebase session cookie or token
  const isAuthPage = request.nextUrl.pathname.startsWith("/login");
  const isProtectedRoute = 
    request.nextUrl.pathname.startsWith("/registrations") ||
    request.nextUrl.pathname.startsWith("/analytics") ||
    request.nextUrl.pathname.startsWith("/reports") ||
    request.nextUrl.pathname.startsWith("/notifications") ||
    request.nextUrl.pathname.startsWith("/settings") ||
    request.nextUrl.pathname === "/";

  if (!hasMockAuth && isProtectedRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (hasMockAuth && isAuthPage) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/login",
    "/registrations/:path*",
    "/analytics/:path*",
    "/reports/:path*",
    "/notifications/:path*",
    "/settings/:path*",
  ],
};
