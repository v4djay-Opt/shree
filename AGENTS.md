# Project Notes for AI Assistants

## Project
Shree Properties & Interiors - static real estate + interior design website.

## Tech Stack
- HTML5, CSS3, vanilla JavaScript
- JSON data source (`data/properties.json`)
- No build step, no npm, no framework
- Designed for cPanel/shared hosting

## Key Files
- `js/config.js` - central business config (phone, WhatsApp, email, prices, locations, analytics IDs)
- `data/properties.json` - property listings
- `js/main.js` - shared header, footer, lightbox, accordion, UTM helpers
- `js/properties.js` - property listing filters
- `js/property-detail.js` - dynamic property detail page
- `js/forms.js` - form validation and submission architecture
- `js/tracking.js` - UTM capture and session preservation
- `js/home.js` - home page dynamic content

## Running Locally
```bash
python -m http.server 8080
```
Then open http://localhost:8080.

## Common Tasks
- Update phone/WhatsApp/email: edit `js/config.js`
- Add/edit/remove properties: edit `data/properties.json`
- Update interior prices: edit `js/config.js` -> `interiorPricing`
- Connect forms: set backend in `js/config.js` -> `forms`
- Add analytics: set IDs in `js/config.js` -> `analytics`
- Replace images: update Unsplash URLs in JSON/HTML with own assets

## Verification
- Check all pages return HTTP 200
- Test filters on properties.html
- Test property detail URLs like `property.html?property=palm-street`
- Check WhatsApp links encode messages correctly
- Validate JSON with `python -m json.tool data/properties.json`
- Validate JS syntax with `node --check js/<file>.js`
