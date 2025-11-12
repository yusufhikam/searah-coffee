import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const refreshToken = request.cookies.get("refresh_token")?.value;

  const protectedRoutes = ["/admin"];

  const isProtected = protectedRoutes.some((path) =>
    request.nextUrl.pathname.startsWith(path),
  );

  //   if (refreshToken) {
  //   }

  if (isProtected && !refreshToken) {
    const loginUrl = new URL("/auth/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
