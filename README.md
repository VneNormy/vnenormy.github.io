# VNENORMY GAMES — official website

Static HTML, CSS and JavaScript hosted with GitHub Pages. The site has no build step, server-side code, analytics, or visitor form.

## Pages

- `index.html` — studio overview, game catalog, news, testing information and contacts.
- `game.html` — DON’T PRESS! / НЕ НАЖИМАЙ! overview.
- `wrong-floor.html` — WRONG FLOOR / НЕ ТОТ ЭТАЖ overview with the approved poster.
- `privacy.html` — existing bilingual privacy policy; retained and linked from every page footer.

`script.js` preserves RU/EN selection in local storage across pages, toggles the small-screen menu, and keeps the interactive DON’T PRESS! button. `style.css` contains responsive styling and reduced-motion support. No external font or JS library is required.

## Adding a game

1. Add an approved, optimized poster under `assets/` and record its dimensions. Keep the original artwork and do not label concept art as gameplay screenshots.
2. Add a game card in the `#games` section of `index.html`, including Russian and English copy through the existing `data-en` attributes, meaningful image `alt` text, platform, language, development status, and a page link. Keep unreleased download destinations as plain status text.
3. Create a matching detail page by following `game.html`: unique title and description, canonical URL, social metadata with an approved image, bilingual navigation/content, Telegram links, and the shared header/footer. Add its page to `sitemap.xml` and link it from the catalog.
4. Add translations for all visible labels and accessible names. Verify language persistence between the new page and the existing pages.
5. Check the page at the supported narrow and wide viewport sizes, verify keyboard/touch access, image loading, local links, and reduced-motion behavior. Keep image intrinsic dimensions in HTML and lazy-load artwork below the fold.

## Brand assets

The owner-supplied source PNGs are preserved byte-for-byte in `assets/originals/`. Their optimized WebP renditions are served from `assets/`: poster variants at 480, 768 and 1024 px wide, and logo mark/lockup renditions at 320 and 640 px. The PNG favicon and 180×180 Apple Touch Icon use the supplied VG emblem without stretching it.

`assets/studio-social-preview.webp` is the 1200×630 studio card composed from the supplied logo and both official game posters. The home page uses that card for social previews; each game page uses its own poster. The WRONG FLOOR CSS placeholder has been replaced by the approved poster.

Keep source artwork unchanged in `assets/originals/`, generate derivatives from those files, use `srcset`/`sizes` for responsive posters, and provide meaningful localized alt text for informative images. Do not label promotional art as gameplay screenshots.

## Local check

The site can be served without installing dependencies:

```sh
python3 -m http.server 4173
```

Open `/`, `/game.html`, `/wrong-floor.html`, and `/privacy.html` locally. Check language persistence, narrow-screen navigation, links and the interactive red button. GitHub Pages publishing source/branch is configured in repository settings and must be confirmed there; this source change does not publish the site.
