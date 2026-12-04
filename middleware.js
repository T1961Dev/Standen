// Vercel Routing Middleware.
// Serves the legal landing page on legal.standen.io with clean URLs:
// "/" and each section path open the landing page, and /privacy and /terms
// open the legal site's own policy pages.
// Every other host passes straight through to the normal site.
// Keep these routes in step with LEGAL_ROUTES in dev-server.js and ROUTES in legal/legal.js.

const LEGAL_ROUTES = {
    "/": "/legal/index.html",
    "/product": "/legal/index.html",
    "/trust": "/legal/index.html",
    "/pilot": "/legal/index.html",
    "/questions": "/legal/index.html",
    "/book": "/legal/index.html",
    "/privacy": "/legal/privacy.html",
    "/terms": "/legal/terms.html",
};

export const config = {
    matcher: ["/", "/product", "/trust", "/pilot", "/questions", "/book", "/privacy", "/terms"],
};

const LEGAL_HOSTS = new Set(["legal.standen.io"]);

export default function middleware(request) {
    const host = (request.headers.get("host") || "").toLowerCase().split(":")[0];
    if (!LEGAL_HOSTS.has(host)) return;

    const url = new URL(request.url);
    const page = LEGAL_ROUTES[url.pathname.replace(/\/+$/, "") || "/"];
    if (!page) return;

    const target = new URL(page, request.url);
    target.search = "";
    return new Response(null, { headers: { "x-middleware-rewrite": target.toString() } });
}
