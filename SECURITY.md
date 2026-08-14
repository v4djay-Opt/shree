# Security Guide

This document summarises the security controls implemented for the Shree Properties & Interiors website and the remaining risks that cannot be removed by frontend code alone.

## What has been implemented

### Server-level hardening (`.htaccess`)

- **HTTPS redirect** — all HTTP traffic is redirected to HTTPS (with Cloudflare-compatible forwarded-proto check).
- **Directory listing disabled** (`Options -Indexes`).
- **Security headers**:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` restricting camera, microphone, geolocation, payment, etc.
  - `Content-Security-Policy` allowing only first-party assets and the specific CDNs actually used.
  - `X-XSS-Protection: 1; mode=block` (legacy fallback)
- **HSTS is commented out by default** because it must only be enabled after HTTPS is fully tested.
- **Sensitive file blocking** — `.env`, `.git`, `*.bak`, `*.sql`, `composer.lock`, etc. cannot be downloaded.
- **Common bot probes blocked** — `wp-admin`, `wp-login.php`, `xmlrpc.php`, `phpmyadmin`, `.env`, `.git` return 403.
- **Compression and caching** headers for performance.

### Content Security Policy (CSP)

The policy allows:
- `'self'` for scripts, styles, images, fonts and connections
- `https://fonts.googleapis.com` and `https://fonts.gstatic.com` (Google Fonts)
- `https://www.googletagmanager.com`, `https://www.google-analytics.com` (GA4/GTM)
- `https://connect.facebook.net` (Meta Pixel)
- `https://www.google.com` (Google Maps embeds)
- `https://images.unsplash.com` for demo images (replace with your own domain when ready)
- `https://formsubmit.co` and `https://api.web3forms.com` for form backends if enabled

If you add a new external widget, embed or CDN, you must also update the CSP in `.htaccess` or the browser will block it.

### JavaScript hardening

- All inline scripts have been moved to external `.js` files so the CSP can avoid `unsafe-inline` for scripts.
- `js/security.js` provides shared helpers for:
  - HTML output encoding
  - strict property slug validation (`a-z0-9-` only)
  - UTM key and value sanitisation
  - safe URL protocol checks
  - phone/email validation
  - control-character stripping
- Dynamic property pages validate the URL slug against the whitelist and only render data that exists in `data/properties.json`.
- External links and image URLs are validated before being assigned to `href` or `src`.
- UTM values are sanitised before being stored, rendered or appended to links.

### Form security

- Client-side validation is performed for name, phone, email and message fields.
- A hidden honeypot field (`website` by default) rejects obvious bots.
- Field length limits are enforced.
- A secure PHP handler `send-enquiry.php` is included with:
  - Origin/Referer checks
  - Session-based and IP-based rate limiting
  - Honeypot validation
  - Input sanitisation
  - Mail header injection protection
  - JSON responses (never echoes raw input)
- Configure the recipient in `private/mail-config.php` (not web-accessible).
- No secret keys are stored in the frontend.

### Third-party integrations

- Analytics (GA4, GTM, Meta Pixel) are loaded only when an ID is provided and the ID format is validated.
- Tracking scripts are isolated from core functionality; the site still works if they fail to load.
- No personal data is placed in analytics URLs.

### File integrity

- `manifest-sha256.txt` contains SHA-256 hashes of every project file.
- After any suspected compromise, compare the live files against this manifest using:
  ```bash
  sha256sum -c manifest-sha256.txt
  ```
- Keep the manifest in a safe offline location as well.

## Manual hosting actions required

No hosting account can be fully secured by code alone. Complete these actions before going live:

1. **Enable HTTPS** on your cPanel / hosting account and update the domain name in:
   - Every `<link rel="canonical">` and OpenGraph URL
   - `sitemap.xml`
2. **Enable HSTS** in `.htaccess` only after HTTPS is stable.
3. **Configure the PHP mail handler**:
   - Edit `private/mail-config.php` and set `to_email` and `from_email`.
   - Ensure your host supports PHP `mail()` or replace it with an SMTP library.
4. **Replace Unsplash demo URLs** with your own images served from your domain or a CDN you control, then tighten the CSP `img-src` directive.
5. **Set safe file permissions**:
   - Directories: `755`
   - Files: `644`
   - `private/mail-config.php`: `640` if possible
   - Never use `777`.
6. **Protect accounts with 2FA**:
   - cPanel / hosting account
   - Domain registrar
   - Cloudflare (if used)
   - Email provider
7. **Domain security**:
   - Enable registrar lock
   - Enable DNSSEC if your registrar supports it
   - Verify recovery email
8. **Email security** (if the domain sends email):
   - Configure SPF, DKIM and DMARC records with your mail provider.
9. **Backups**:
   - Keep a clean offline copy of the website.
   - Maintain a previous known-good copy.
   - Do not store backups inside `public_html`.
10. **Review access logs** regularly for probes to WordPress paths, `.env`, repeated 404s or excessive form submissions.

## Cloudflare recommendations (if used)

- Proxy the DNS records (orange cloud).
- SSL/TLS mode: **Full (strict)** if you have a valid origin certificate.
- **Always Use HTTPS** enabled.
- **Automatic HTTPS Rewrites** enabled.
- Bot Fight Mode or Super Bot Fight Mode enabled (challenge likely automated traffic).
- Managed WAF rules enabled.
- Rate limiting rule for `send-enquiry.php` and any form endpoints.
- Custom firewall rules to block obvious probes (`wp-admin`, `.env`, etc.) with a 403.
- DNSSEC enabled if available.

## Known residual risks

These risks cannot be eliminated by frontend or `.htaccess` changes alone:

- **Hosting compromise**: If an attacker gains access to cPanel/FTP, they can modify files or database configs. Mitigate with strong unique passwords and 2FA.
- **Domain hijacking**: Secure the registrar account with lock + 2FA + DNSSEC.
- **Email spoofing**: Mitigate with SPF/DKIM/DMARC.
- **PHP mail reliability**: `mail()` may not work on all shared hosts or may end up in spam. Consider using a transactional SMTP service via a server-side integration.
- **CDN/third-party outages**: If Google Fonts, Maps or Unsplash are blocked in certain regions, pages may degrade. Host critical assets yourself for maximum control.
- **Advanced bots**: A determined bot can bypass basic honeypots and rate limiting. For high-traffic sites consider reCAPTCHA/Turnstile with a server-side secret.
- **No backend database**: This is intentional to reduce attack surface, but it also means lead data is lost if email fails. Verify that `send-enquiry.php` actually delivers mail in your environment.
- **Client-side validation is not security**: It improves UX, but the PHP handler performs the real validation.

## Security contact

Once you have a dedicated security contact email, create `/.well-known/security.txt` with:

```
Contact: mailto:security@yourdomain.com
Expires: 2027-12-31T23:59:59Z
Preferred-Languages: en
```

Do not invent a contact address.

## Checking integrity after changes

After making any code change, regenerate the manifest:

```bash
cd public_html
sha256sum $(find . -type f ! -name 'manifest-sha256.txt') > manifest-sha256.txt
```

On Windows (PowerShell):

```powershell
Get-ChildItem -Recurse -File | Where-Object { $_.Name -ne 'manifest-sha256.txt' } | ForEach-Object { "{0}  {1}" -f (Get-FileHash $_.FullName -Algorithm SHA256).Hash, $_.FullName.Substring((Get-Location).Path.Length + 1).Replace('\', '/') } | Out-File manifest-sha256.txt
```
