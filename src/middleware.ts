import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

function isAdminHost(host: string): boolean {
  const cleanHost = host.split(":")[0].toLowerCase();
  return cleanHost === "admin.blakcofi.com" || cleanHost === "admin.localhost";
}

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const { pathname } = request.nextUrl;

  // Never intercept API routes, static files, SEO metadata routes, or Next internals
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/brand") ||
    pathname === "/favicon.svg" ||
    (!isAdminHost(host) &&
      (pathname === "/robots.txt" ||
        pathname === "/sitemap.xml" ||
        pathname.startsWith("/opengraph-image")))
  ) {
    return NextResponse.next();
  }

  if (isAdminHost(host) && pathname === "/robots.txt") {
    return new NextResponse("User-agent: *\nDisallow: /\n", {
      headers: {
        "Content-Type": "text/plain",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  if (isAdminHost(host)) {
    // Normalize /admin prefix so admin.blakcofi.com/leads and /admin/leads both resolve cleanly
    const normalizedPath = pathname.startsWith("/admin")
      ? pathname
      : pathname === "/"
      ? "/admin"
      : `/admin${pathname}`;

    const isLoginRoute = normalizedPath === "/admin/login";
    const sessionCookie = getSessionCookie(request);

    if (!isLoginRoute && !sessionCookie) {
      const loginUrl = new URL("/login", request.url);
      return NextResponse.redirect(loginUrl);
    }

    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = normalizedPath;
    const response = NextResponse.rewrite(rewriteUrl);
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    response.headers.set("Cache-Control", "no-store");
    return response;
  }

  // Hide /admin routes on public domain (allow locally in dev for testing)
  const isLocalDev =
    process.env.NODE_ENV === "development" &&
    (host.startsWith("localhost") || host.startsWith("127.0.0.1"));

  if (!isLocalDev && pathname.startsWith("/admin")) {
    const notFoundUrl = request.nextUrl.clone();
    notFoundUrl.pathname = "/_not-found";
    return NextResponse.rewrite(notFoundUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
