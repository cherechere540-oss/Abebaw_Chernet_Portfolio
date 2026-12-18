# Abebaw Chernet — Portfolio Website

Zero-dependency static site (HTML, CSS, vanilla JS). Only Node.js 18+ is needed.

## Quick open / test (repaired)
**Cause of the earlier problem:** pages used root-relative paths (`/assets/css/style.css`). Opened from disk (`file://`), those resolve to `file:///assets/...`, so CSS and JS never loaded and the unstyled logo SVG filled the page (the giant "AC"). All paths are now relative to each page, and links point to `.../index.html`, so it works from disk, on a local server and on Netlify.
- Double-click `index.html` in the Netlify build folder (or `dist/`) to view the site. Everything works except form sending, which needs Netlify (a clear error with email fallback is shown on disk).
- Netlify: drag the unzipped build folder to app.netlify.com/drop, or deploy via Git (`netlify.toml` included). A missing URL shows the 404 page (it uses absolute paths so it renders at any depth).

## Run locally
```
npm start          # builds into dist/ and serves http://localhost:4173
```
(or `node build.mjs` then `node serve.mjs dist 4173`). Use the server; opening files directly won't work because links are root-relative (`/about/`).
The local server accepts form POSTs so you can preview the success message; real delivery only happens on Netlify.

## Build
```
npm run build      # output in dist/
```

## Deploy to Netlify
- **Drag and drop:** upload the contents of `Abebaw_Chernet_Portfolio_Website_Netlify_Build_Final.zip` (unzipped) at app.netlify.com/drop, or
- **Git:** push this project; `netlify.toml` already sets build command `node build.mjs` and publish dir `dist`.
- **Form:** Netlify detects the `inquiry` form automatically. After the first deploy open *Site → Forms* and, under *Form notifications*, add an email notification to abebawchere@gmail.com. Until you do, submissions are stored in the Netlify dashboard only.

## Project layout
- `src/data.mjs` — projects and contact details
- `build.mjs` — page templates (all copy lives here)
- `src/css/style.css`, `src/js/main.js` — styles; nav, filters, PDF viewer, lightbox, form
- `src/assets/` — optimised assets. `pdf/` holds your original PDFs; `pages/` the page images the viewer shows (rendered from those PDFs); `social/*.jpg` are your untouched originals; `img/` the portrait.
- `scripts/prepare-assets.py` — regenerates assets from the original ZIP (needs Pillow + poppler)

## Notes
- Fonts (Manrope, Inter) load from Google Fonts.
- The PDF viewer shows each PDF page as a high-resolution image rendered from your original file (works on every phone and browser). The original PDF is offered as an optional download.
- No custom domain is assumed, so there's no sitemap or social preview image yet.

- 
