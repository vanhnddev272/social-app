// middleware.ts
import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req });
  const isAuth = !!token;

  const protectedPaths = ["/", "/profile", "/settings"];

  const isProtected = protectedPaths.some(
    (path) =>
      req.nextUrl.pathname === path || req.nextUrl.pathname.startsWith(path)
  );

  if (isProtected && !isAuth) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/profile/:path*", "/settings/:path*"],
};
