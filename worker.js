/**
 * Cloudflare Worker — security headers for abdulrazaq-portfolio.me
 * ------------------------------------------------------------------
 * GitHub Pages cannot set custom HTTP response headers. This Worker sits in
 * front of the site (Cloudflare free tier), forwards every request to GitHub
 * Pages unchanged, and adds the security headers to the response. The body,
 * status code and existing headers are passed through untouched.
 *
 * Header spec: see HEADERS-REFERENCE.md in this repo.
 *
 * ==================================================================
 * SETUP (first time using Cloudflare Workers)
 * ==================================================================
 *  1. Create a free account at https://dash.cloudflare.com/sign-up.
 *
 *  2. Add the domain: Dashboard -> "Add a domain" -> enter
 *     abdulrazaq-portfolio.me -> choose the Free plan.
 *
 *  3. Check the imported DNS records (DNS -> Records). They must point at
 *     GitHub Pages, with Proxy status = "Proxied" (orange cloud):
 *        A     @    185.199.108.153
 *        A     @    185.199.109.153
 *        A     @    185.199.110.153
 *        A     @    185.199.111.153
 *        CNAME www  hardex001-tech.github.io     (only if you use www)
 *     (Optional IPv6: AAAA @ 2606:50c0:8000::153, ...8001::153,
 *      ...8002::153, ...8003::153.)
 *
 *  4. Cloudflare shows two nameservers (e.g. xxx.ns.cloudflare.com). Log in
 *     to your domain registrar (where you bought the .me domain, e.g.
 *     Namecheap), replace the existing nameservers with Cloudflare's, and
 *     save. Wait until Cloudflare emails you that the site is "Active"
 *     (minutes to a few hours).
 *
 *  5. SSL/TLS -> Overview -> set encryption mode to "Full (strict)".
 *     (GitHub Pages already has a valid certificate for the domain, and
 *     "Enforce HTTPS" should stay ON in the repo's Settings -> Pages.)
 *     Do NOT also enable Cloudflare's own HSTS setting — this Worker sends
 *     HSTS, and enabling both produces duplicate headers.
 *
 *  6. Create the Worker: Workers & Pages -> Create -> Create Worker ->
 *     name it e.g. "portfolio-security-headers" -> Deploy (deploys a
 *     "Hello World" placeholder).
 *
 *  7. Click "Edit code", delete everything in the editor, paste the full
 *     contents of this file, then click "Deploy".
 *
 *  8. Attach it to your domain: open the Worker -> Settings ->
 *     Domains & Routes -> Add -> "Route" (NOT "Custom domain"):
 *        Zone:  abdulrazaq-portfolio.me
 *        Route: abdulrazaq-portfolio.me/*
 *     If you use www, add a second route: www.abdulrazaq-portfolio.me/*
 *     (A "Route" keeps GitHub Pages as the origin. A "Custom domain" would
 *     make the Worker itself the origin and the site would stop loading.)
 *
 *  9. Verify from a terminal:
 *        curl -sI https://abdulrazaq-portfolio.me/
 *     You should see strict-transport-security, x-frame-options,
 *     x-content-type-options and content-security-policy in the output.
 *     Or scan it at https://securityheaders.com.
 *
 * 10. Open the site in a browser, press F12 -> Console, and click
 *     around. There should be no "Refused to load ... Content Security
 *     Policy" errors. If there are, fix the CSP below and redeploy (step 7).
 *
 * 11. (Optional, do last) HSTS preload: only after the headers have been
 *     live and working for a while AND every subdomain serves HTTPS,
 *     submit the domain at https://hstspreload.org. Preloading is very hard
 *     to undo — browsers will refuse plain HTTP for the domain and ALL
 *     subdomains for up to 2 years.
 * ==================================================================
 */

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'",
].join("; ");

const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": CONTENT_SECURITY_POLICY,
};

export default {
  async fetch(request) {
    // On a Route, this subrequest goes straight to the origin (GitHub Pages),
    // not back into this Worker. Redirects are passed through as-is.
    const originResponse = await fetch(request);

    // Re-wrap the response so its headers become mutable. The body stream,
    // status and statusText are reused untouched.
    const response = new Response(originResponse.body, originResponse);

    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      response.headers.set(name, value);
    }

    return response;
  },
};
