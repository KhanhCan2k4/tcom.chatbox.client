import { NextRequest, NextResponse } from "next/server";
import URLS from "./constants/urls";
import { TOKEN } from "./constants/token";

export function middleware(req: NextRequest) {
  const rawToken = req.cookies.get(TOKEN.ACCESS)?.value;
  const hasToken =
    Boolean(rawToken) && rawToken !== "undefined" && rawToken !== "null";

  const pathname = req.nextUrl.pathname;

  const loginRoot = "/auth";
  const isAuthPath = pathname === loginRoot || pathname.startsWith(loginRoot + "/");
  const isMessagesPath = pathname.startsWith(URLS.MAIN.MESSAGES);
  const isChangePasswordPath = pathname.startsWith("/change-password");

  // ❌ Chưa đăng nhập mà vào /messages => chuyển về /auth
  if (!hasToken && isMessagesPath) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // ❌ Chưa đăng nhập mà vào /change-password => chuyển về /
  if (!hasToken && isChangePasswordPath) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // ✅ Đã đăng nhập mà vào bất kỳ /auth/* (login/register/forgot/...) => về Home
  if (hasToken && isAuthPath) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/messages/:path*", "/auth/:path*", "/change-password"],
};
