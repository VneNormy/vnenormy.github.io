# VNENORMY GAMES — official website

Static HTML, CSS and JavaScript hosted with GitHub Pages. The site has no build step, server-side code, analytics, or visitor form.

## Pages

- `index.html` — studio overview, game catalog, news, testing information and contacts.
- `game.html` — DON’T PRESS! / НЕ НАЖИМАЙ! overview.
- `wrong-floor.html` — WRONG FLOOR / НЕ ТОТ ЭТАЖ overview. The artwork is a neutral CSS placeholder until an approved poster is supplied.
- `privacy.html` — existing bilingual privacy policy; retained and linked from every page footer.

`script.js` preserves RU/EN selection in local storage across pages, toggles the small-screen menu, and keeps the interactive DON’T PRESS! button. `style.css` contains responsive styling and reduced-motion support. No external font or JS library is required.

## Adding a game

1. Add an approved, optimized poster under `assets/` and record its dimensions. Keep the original artwork and do not label concept art as gameplay screenshots.
2. Add a game card in the `#games` section of `index.html`, including Russian and English copy through the existing `data-en` attributes, meaningful image `alt` text, platform, language, development status, and a page link. Keep unreleased download destinations as plain status text.
3. Create a matching detail page by following `game.html`: unique title and description, canonical URL, social metadata with an approved image, bilingual navigation/content, Telegram links, and the shared header/footer. Add its page to `sitemap.xml` and link it from the catalog.
4. Add translations for all visible labels and accessible names. Verify language persistence between the new page and the existing pages.
5. Check the page at the supported narrow and wide viewport sizes, verify keyboard/touch access, image loading, local links, and reduced-motion behavior. Keep image intrinsic dimensions in HTML and lazy-load artwork below the fold.

## Brand assets

Only existing approved images are used: `assets/game-icon.webp`, `assets/hero.webp`, and `icon.png`. The original game icon/favicon has not been replaced. The studio wordmark is text because no separate studio logo was present in the repository.

Suggested owner-provided asset paths and sizes:

- `assets/studio-logo.svg` — official transparent vector wordmark, wide layout, with a high-contrast variant suitable for a dark background. Recommended artboard around 720×220 CSS pixels; keep vector viewBox proportional.
- `assets/wrong-floor-poster.webp` — approved key art for the second game; recommended 1600×900 for the game card/detail art.
- `assets/studio-social-preview.webp` — approved studio-wide Open Graph image, 1200×630. Until supplied, the home page uses the existing `assets/hero.webp`; the Wrong Floor page intentionally has no game-art preview image.

Do not replace the CSS placeholder with synthetic art or screenshots. Replace it only with owner-approved artwork. Keep image files optimized and provide meaningful alt text when they communicate information.

## Local check

The site can be served without installing dependencies:

```sh
python3 -m http.server 4173
```

Open `/`, `/game.html`, `/wrong-floor.html`, and `/privacy.html` locally. Check language persistence, narrow-screen navigation, links and the interactive red button. GitHub Pages publishing source/branch is configured in repository settings and must be confirmed there; this source change does not publish the site.
