# Shree Properties & Interiors - Website Guide

A complete, production-ready static website for a real estate + interior design business. Built with HTML5, CSS3, vanilla JavaScript and JSON.

## Folder Structure

```
/
├── index.html
├── properties.html
├── property.html
├── interiors.html
├── portfolio.html
├── about.html
├── contact.html
├── privacy-policy.html
├── terms.html
├── disclaimer.html
├── thank-you.html
├── 404.html
├── sitemap.xml
├── robots.txt
├── .htaccess
│
├── css/
│   ├── main.css
│   ├── components.css
│   └── responsive.css
│
├── js/
│   ├── config.js
│   ├── security.js
│   ├── main.js
│   ├── properties.js
│   ├── property-detail.js
│   ├── forms.js
│   ├── tracking.js
│   ├── home.js
│   ├── page-contact.js
│   ├── page-properties.js
│   └── page-portfolio.js
│
├── data/
│   └── properties.json
│
├── private/
│   ├── mail-config.php   (server-side config, blocked from web access)
│   └── .htaccess
│
├── send-enquiry.php      (secure PHP form handler)
├── SECURITY.md
├── manifest-sha256.txt   (file integrity hashes)
│
└── assets/
    ├── images/
    │   ├── properties/
    │   ├── interiors/
    │   └── common/
    └── icons/
```

## Security

A security hardening pass has been applied. See `SECURITY.md` for the complete guide, including:

- `.htaccess` HTTPS redirect, security headers, CSP and bot blocking
- `js/security.js` input validation and safe rendering helpers
- `send-enquiry.php` with rate limiting, honeypot, origin checks and input sanitisation
- `private/mail-config.php` for server-side mail settings (not web-accessible)
- `manifest-sha256.txt` for file integrity monitoring

Before going live you must:

1. Replace placeholder contact details in `js/config.js`.
2. Configure `private/mail-config.php` with a real recipient email.
3. Enable HTTPS and test it.
4. Enable HSTS in `.htaccess` only after HTTPS is stable.
5. Replace Unsplash demo images with your own assets.
6. Secure cPanel, registrar and Cloudflare accounts with 2FA.

## How to Upload to cPanel / Shared Hosting

1. Compress all files and folders into a `.zip` file.
2. Log in to your hosting control panel (cPanel / Plesk / DirectAdmin).
3. Open **File Manager** and navigate to the `public_html` folder.
4. Upload the zip file and extract it.
5. Visit your domain. The home page is `index.html`.
6. The `.htaccess` file is optional but recommended. If it causes errors, contact your host to confirm Apache supports `mod_headers` and `mod_rewrite`.

## How to Add a New Property

1. Open `data/properties.json` in a text editor.
2. Copy an existing property block (everything inside `{}`, including the closing `}`).
3. Paste it after the last property and add a comma between blocks.
4. Update all fields:
   - `id` and `slug`: unique, URL-friendly identifier (e.g. `"oakwood-residency"`).
   - `projectName`, `title`, `location`, `city`, `microLocation`
   - `propertyType`: e.g. `Apartment`, `Builder Floor`, `Residential Plot`, `Commercial`, `Luxury Home`
   - `configuration`, `startingPrice`, `priceDisplay`, `size`, `status`, `possession`
   - `developer`, `reraNumber`, `shortDescription`, `fullDescription`
   - `gallery`: array of image URLs (replace Unsplash URLs with your own).
   - `floorPlans`: array of floor plan image URLs.
   - `seoTitle`, `seoDescription`
5. Save the file and refresh `properties.html`.

## How to Edit an Existing Property

1. Open `data/properties.json`.
2. Find the property by its `id` or `projectName`.
3. Edit the values you want to change.
4. Save and upload the file back to the server.

## How to Remove a Property

1. Open `data/properties.json`.
2. Delete the entire property block `{}` from the `properties` array.
3. Make sure there is no trailing comma after the last remaining property.
4. Save and upload.

## How to Mark a Property as Featured

1. In `data/properties.json`, set `"featured": true` for the properties you want highlighted.
2. The home page will automatically show featured properties first.

## How to Update Phone Number / WhatsApp Number

1. Open `js/config.js`.
2. Change these values:
   - `phone`
   - `whatsappNumber`
   - `email`
   - `address`
3. Save and upload.
4. These values are used everywhere: header buttons, footer, property cards, forms and WhatsApp links.

## How to Update Interior Prices

1. Open `js/config.js`.
2. Find `interiorPricing`.
3. Edit `price`, `priceDisplay`, `unit` and `features` for each package.
4. Save and upload. Changes apply to the home page and the interior page automatically.

## How to Replace Property Images

1. Upload your images to `assets/images/properties/` on the server (or any folder).
2. Open `data/properties.json`.
3. Replace the `gallery` URLs with the paths to your images, e.g.:
   ```json
   "gallery": [
     "assets/images/properties/oakwood-1.jpg",
     "assets/images/properties/oakwood-2.jpg"
   ]
   ```
4. Save and upload.

## How to Replace Portfolio Images

1. Upload your interior photos to `assets/images/interiors/`.
2. Open `index.html`, `interiors.html` and `portfolio.html`.
3. Replace the Unsplash image URLs with your own paths.
4. Keep the same image dimensions/aspect ratio for best layout results.

## How to Connect the Enquiry Form

The enquiry form currently shows a fallback that opens WhatsApp and email. To connect a real backend, edit `js/config.js` under `forms`:

### Option 1: FormSubmit.co (simple, no backend needed)
- Set `useFormSubmit: true`
- Set `formSubmitEmail: "your-email@example.com"`

### Option 2: Web3Forms
- Set `useWeb3Forms: true`
- Set `web3FormsKey: "your-access-key"` from https://web3forms.com/

### Option 3: Custom PHP endpoint or CRM
- Set `customEndpoint: "https://your-domain.com/api/enquiry.php"`
- The form will POST JSON data including name, phone, message and UTM parameters.

## How to Add Meta Pixel

1. Open `js/config.js`.
2. Under `analytics`, set:
   ```js
   metaPixelId: "1234567890123456"
   ```
3. Save and upload. The Pixel base code loads automatically on every page.

## How to Add GA4 / GTM

1. Open `js/config.js`.
2. Under `analytics`, set:
   ```js
   ga4Id: "G-XXXXXXXXXX",
   gtmId: "GTM-XXXXXXX"
   ```
3. Save and upload. Leave empty if you do not want to load the scripts yet.

## How to Update SEO Information

### Page-level SEO
- Each HTML page has its own `<title>`, `<meta name="description">` and OpenGraph tags in the `<head>`.
- Edit them directly in the HTML file.

### Property SEO
- Property-specific SEO is controlled inside `data/properties.json` using `seoTitle` and `seoDescription`.
- The `property.html` page updates its `<title>` and meta tags automatically based on the property loaded.

### Business details (structured data)
- The homepage `index.html` contains Schema.org `RealEstateAgent` JSON-LD in the `<head>`.
- Update the business name, phone, email and social URLs there.

## How to Generate / Update Sitemap

1. Open `sitemap.xml`.
2. Update the `<lastmod>` dates if you have changed pages.
3. For each property in `data/properties.json`, add a block like:
   ```xml
   <url>
     <loc>https://www.yourdomain.com/property.html?property=property-slug</loc>
     <lastmod>2026-08-13</lastmod>
     <changefreq>weekly</changefreq>
     <priority>0.8</priority>
   </url>
   ```
4. Replace `https://www.yourdomain.com` with your actual domain.
5. Submit the updated sitemap to Google Search Console.

## Notes

- The website uses **Unsplash demo images** for properties and portfolio. Replace these with your own images before launch.
- The phone number, WhatsApp number, email, address and business name shown are **placeholders**. Update them in `js/config.js`.
- All RERA numbers, testimonials and project details in `properties.json` are **placeholders**. Replace them with your real business data.
- No database, Node.js, npm or build command is required.
