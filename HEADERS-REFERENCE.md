# Security Headers Reference — abdulrazaq-portfolio.me

## Why this file exists

A pen test of the live site found that every response was missing four HTTP
security headers: `Strict-Transport-Security`, `X-Frame-Options`,
`X-Content-Type-Options` and a header-level `Content-Security-Policy`.

**Root cause:** GitHub Pages doesn't let you set custom HTTP response headers.
Changes to the HTML, CSS or JS can't fix this, so the headers have to be added
at an edge or proxy layer in front of GitHub Pages.

- **Chosen implementation:** a Cloudflare Worker, [`worker.js`](worker.js).
  Setup steps are in that file's header comment.
- **Defense-in-depth:** `index.html` also carries a `<meta>` CSP and a
  `<meta>` `X-Content-Type-Options` tag. These are fallbacks only (see below).

## Target header set (apply to every response)

| Header | Value | Purpose |
|---|---|---|
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Forces HTTPS for 2 years on the domain and all subdomains, which blocks SSL-stripping attacks. |
| `X-Frame-Options` | `DENY` | Stops the site being framed (clickjacking). This is the legacy equivalent of `frame-ancestors 'none'`. |
| `X-Content-Type-Options` | `nosniff` | Stops browsers from MIME-sniffing responses into executable types. |
| `Content-Security-Policy` | see below | Restricts where scripts, styles, fonts and images can load from, and blocks framing. |

### Content-Security-Policy value

```
default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; object-src 'none'
```

| Directive | Why |
|---|---|
| `default-src 'self'` | Fallback: only same-origin resources. |
| `script-src 'self'` | Only `app.js` from this origin. No `'unsafe-inline'` or `'unsafe-eval'`. The site has no inline scripts or `on*=` handlers. |
| `style-src 'self' https://fonts.googleapis.com` | `style.css` plus the Google Fonts stylesheet. No `'unsafe-inline'`. The site has no inline `style=""` attributes or `<style>` blocks. |
| `font-src https://fonts.gstatic.com` | Font files used by the Google Fonts stylesheet (Inter, JetBrains Mono, Space Grotesk). |
| `img-src 'self' data:` | Local images in `assets/`, plus the inline `data:` SVG favicon. |
| `connect-src 'self'` | The site makes no network calls. This only allows same-origin calls if any are added later. |
| `frame-ancestors 'none'` | Blocks framing. **This only works as an HTTP header.** Browsers ignore it in `<meta>`. |
| `base-uri 'none'` | Blocks `<base>` tag injection. |
| `form-action 'none'` | The site has no forms. |
| `object-src 'none'` | Blocks plugins such as `<object>` and `<embed>`. |

## Header vs `<meta>`: what the meta tags in `index.html` can and can't do

`index.html` contains:

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; upgrade-insecure-requests">
<meta http-equiv="X-Content-Type-Options" content="nosniff">
```

- **Meta CSP:** this is enforced by browsers, but `frame-ancestors`, `report-uri`
  and `sandbox` are ignored in `<meta>`. It also only applies after the parser
  reaches the tag. Use the header for full protection.
- **Two CSPs at once:** when the header and the meta tag are both present,
  browsers enforce **both**, so the effective policy is the stricter
  intersection. Keep them in sync. If you add a new source, update `worker.js`
  **and** the meta tag.
- **Meta `X-Content-Type-Options`:** most browsers ignore this as a meta tag. It
  stays as harmless defense-in-depth, but only the HTTP header actually works.
- **HSTS and X-Frame-Options:** browsers ignore these completely in `<meta>`.
  Only the edge layer can set them.

## Equivalent configs for other edge layers

If the site moves off Cloudflare Workers, the same spec in other formats:

**Netlify / Cloudflare Pages `_headers` file**

```
/*
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; object-src 'none'
```

**`netlify.toml`**

```toml
[[headers]]
  for = "/*"
  [headers.values]
    Strict-Transport-Security = "max-age=63072000; includeSubDomains; preload"
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Content-Security-Policy = "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; object-src 'none'"
```

## Verification

```bash
curl -sI https://abdulrazaq-portfolio.me/ | grep -iE "strict-transport|x-frame|x-content-type|content-security"
```

All four headers must be present. Then load the site with DevTools open
(F12, then the Console tab) and confirm there are no CSP violation errors. You
can also run an independent scan at https://securityheaders.com.

> **HSTS preload warning:** `preload` plus submitting to hstspreload.org
> commits the domain **and every subdomain** to HTTPS-only in browsers for up
> to 2 years, and it is slow to reverse. Only submit once the headers have been
> stable in production and all subdomains serve valid HTTPS.
