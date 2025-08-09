import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { i18n } from "@/i18n-config";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  console.log("Middleware triggered for:", pathname);

  // 如果路径已经有语言前缀（例如 /en, /fr），直接放行
  if (i18n.locales.some(locale => pathname.startsWith(`/${locale}/`))) {
    return NextResponse.next();
  }

  // Skip middleware for static files and API routes
  if (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/api/") ||
    pathname === "/favicon.ico"
  ) {
    console.log("Skipping middleware for:", pathname);
    return NextResponse.next();
  }

  // Check if there is any supported locale in the pathname
  const pathnameIsMissingLocale = i18n.locales.every(
    locale => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );

  console.log(
    "Pathname missing locale:",
    pathnameIsMissingLocale,
    "for path:",
    pathname
  );

  // Rewrite if there is no locale (use URL rewrite instead of redirect)
  if (pathnameIsMissingLocale) {
    let rewritePath: string;
    if (pathname === "/") {
      rewritePath = "/en";
    } else {
      rewritePath = `/en${pathname}`;
    }
    console.log("Rewriting", pathname, "to", rewritePath);
    return NextResponse.rewrite(new URL(rewritePath, request.url));
  }

  console.log("No rewrite needed for:", pathname);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
