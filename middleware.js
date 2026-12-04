// Vercel Routing Middleware.
// Serves the legal landing page at the root of legal.standen.io.
// Every other host passes straight through to the normal site.

export const config = { matcher: "/" };

const LEGAL_HOSTS = new Set(["legal.standen.io"]);

export default function middleware(request) {
    const host = (request.headers.get("host") || "").toLowerCase().split(":")[0];
    if (!LEGAL_HOSTS.has(host)) return;

    const target = new URL("/legal/index.html", request.url);
    return new Response(null, { headers: { "x-middleware-rewrite": target.toString() } });
}
