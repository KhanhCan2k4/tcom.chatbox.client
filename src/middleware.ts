import { NextRequest, NextResponse } from "next/server";
import URLS from "./constants/urls";
import { TOKEN } from "./constants/token";

export function middleware(req: NextRequest) {
  const token = req.cookies.get(TOKEN.ACCESS)?.value;

  if (!token && req.nextUrl.pathname.startsWith(URLS.MAIN.MESSAGES)) {
    return NextResponse.redirect(new URL(URLS.AUTH.LOGIN, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/messages/:path*"],
};
