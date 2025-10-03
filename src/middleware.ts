import { NextRequest, NextResponse } from "next/server";
import URLS from "./constants/urls";
import { TOKEN } from "./constants/token";

export function middleware(req: NextRequest) {
  const rawToken = req.cookies.get(TOKEN.ACCESS)?.value;
  const hasToken = Boolean(rawToken) && rawToken !== "undefined" && rawToken !== "null";

  const pathname = req.nextUrl.pathname;

  const loginRoot = "/auth";
  const isAuthPath = pathname === loginRoot || pathname.startsWith(loginRoot + "/");
  const isMessagesPath = pathname.startsWith(URLS.MAIN.MESSAGES);
  const isChangePasswordPath = pathname.startsWith("/change-password");
  if (!hasToken && isMessagesPath) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  if (!hasToken && isChangePasswordPath) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  if (hasToken && isAuthPath) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/messages/:path*", "/auth/:path*", "/change-password"],
};
