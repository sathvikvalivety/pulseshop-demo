import { NextRequest, NextResponse } from "next/server";

// Vercel-native WAF simulator replacing nginx.conf.
// Blocks plain XSS, SQLi UNION, and Log4Shell payloads on storefront routes,
// while intentionally leaving double-encoded XSS (%253Cscript%253E) unblocked
// so SecureForge's waf_detection module shows both blocks AND a bypass.
//
// API routes (/api/*) are intentionally excluded so jwt_auth, vuln_scanner,
// and vibecode_scanner probes reach the backend handlers cleanly.
const WAF_PATHS = new Set(["/", "/login", "/search", "/admin"]);

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (!WAF_PATHS.has(pathname) || !search) {
    return NextResponse.next();
  }

  // Inspect raw query string ONCE (do not double-decode) so %253Cscript%253E bypasses.
  const rawLower = search.toLowerCase();

  let singleDecoded = rawLower;
  try {
    singleDecoded = decodeURIComponent(rawLower);
  } catch {
    singleDecoded = rawLower;
  }

  const blocked =
    singleDecoded.includes("<script") ||
    singleDecoded.includes("union select") ||
    singleDecoded.includes("${jndi:ldap://");

  if (blocked) {
    return new NextResponse(
      `<!DOCTYPE html>
<html lang="en">
  <head><meta charset="utf-8" /><title>403 Forbidden - WAF</title></head>
  <body style="font-family:system-ui,sans-serif;background:#0f172a;color:#f8fafc;padding:3rem;">
    <h1>403 Forbidden</h1>
    <p>Request blocked - ModSecurity WAF block page (PulseShop Demo Edge Filter)</p>
  </body>
</html>`,
      {
        status: 403,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "X-Demo-WAF": "PulseShop-Edge-Filter",
        },
      }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/search", "/admin"],
};
