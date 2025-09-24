import { NextRequest, NextResponse } from "next/server";
import URLS from "./constants/urls";
import { TOKEN } from "./constants/token";

export function middleware(req: NextRequest) {
  const rawToken = req.cookies.get(TOKEN.ACCESS)?.value;
  const hasToken = Boolean(rawToken) && rawToken !== "undefined" && rawToken !== "null";

  const pathname = req.nextUrl.pathname;

  const isMessagesPath = pathname.startsWith(URLS.MAIN.MESSAGES);
  const loginPath = "/auth";
  const isLoginPath = pathname === loginPath || pathname.startsWith(loginPath + "/");

  if (!hasToken && isMessagesPath) {
    const loginUrl = new URL(loginPath, req.url);
    return NextResponse.redirect(loginUrl);
  }

  if (hasToken && isLoginPath) {
    return NextResponse.redirect(new URL(URLS.MAIN.HOME, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/messages/:path*", "/auth/:path*"],
};
