# Jai Mata Ji Farsan & Sweets — the website that opens as a vada pav

A scroll-driven website for **Jai Mata Ji Farsan and Sweets**, a Gujarati farsan and street-food shop at
771, 59th Cross, 17th B Main Road, 5th Block, Rajajinagar, Bengaluru 560010.

When the page opens, a vada pav assembles itself layer by layer. As you scroll it comes apart: top pav,
lasun chutney, batata vada, hari chutney, bottom pav. Each layer is labelled and links to a part of the site.
Then the batata vada swells into a saffron sun, and that sun becomes the background of the menu.

| Layer | Section |
|---|---|
| Top pav | Opening, brand and headline |
| Batata vada | Signature street food (Vada Pav ₹35, Dabeli ₹35, Pav Bhaji ₹100, Jalebi, Fafda) |
| Chutneys | Gujarati farsaan: 30 items you can search |
| Masala | Traditional specialities, then "And much more…" |
| The whole vada pav | About, the gallery, the shop photograph, contact and map |

## Stack

- **Vite 5**: dev server and production build (relative `base`, so it runs on any static host or sub-path)
- **GSAP 3 + ScrollTrigger**: the pinned hero timeline, scrubbed transitions and cursor parallax
- **Vanilla JS, HTML, CSS**: no framework. The page is one scroll story, so React would add weight without adding anything.
- **SVG**: the vada pav is drawn in code (`src/vadapav.js`), with noise filters for the crumb, crust and flour textures
- **Self-hosted fonts** via Fontsource: Anybody (variable width), Inter, Noto Sans Kannada

Three.js was considered and left out. A low-poly 3D model would look worse than layered, lit vector art and would cost much more to load (see the brief: "the result matters more than the technology").

## Project structure

```
index.html            page structure and copy
src/main.js           rendering, loader, scroll story, gallery viewer, nav
src/vadapav.js        the six SVG layers of the vada pav
src/menu.js           menu data (prices only where confirmed)
src/gallery.js        GALLERY CONFIG: every uploaded photo + the one shop photo
src/style.css         all styles
public/photos/        optimised WebP photographs supplied by the business
.github/workflows/    GitHub Pages deployment
```

## Adding photographs to the gallery

1. Put the image in `public/photos/` (WebP or JPEG, about 1600px on the long side is plenty).
2. Add one line to `src/gallery.js`:
   ```js
   { src: 'photos/new-photo.webp', alt: 'What the photo shows', caption: 'Short caption', shape: 'wide' },
   ```
   `shape` is one of `feature`, `wide`, `tall` or `square`. Every entry is rendered, in order.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve dist/ locally
```

Requires Node 18 or newer.

## Deploy

**GitHub Pages (included):** push to a GitHub repo on the `main` branch. Then go to *Settings → Pages* and set *Source* to **GitHub Actions**.
The workflow in `.github/workflows/deploy.yml` builds the site and publishes it to
`https://<user>.github.io/<repo>/`.

**Netlify / Vercel:** import the repo. Use build command `npm run build` and output directory `dist`.

## Accessibility and performance

- `prefers-reduced-motion`: no loader, no pinning and no particle animation. The content shows statically.
- Keyboard: skip link, visible focus, Esc closes the menu, and the gallery viewer is a native `<dialog>` with ← → keys.
- Touch: swipe in the gallery viewer. The hero floats gently instead of following a cursor.
- Images are lazy-loaded WebP, and the whole photo set is under 500 KB. The hero is vector art, about 10 KB.

## Content notes

- Prices are shown only where the business confirmed them. Jalebi and Fafda are made by quantity.
- The phone number is the one printed on the shop's own signboard. Opening hours are not published, so the site asks visitors to call or visit.
- No founding year, founder, awards or ingredients have been invented.
- All photographs were supplied by the business.
