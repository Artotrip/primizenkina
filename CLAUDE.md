# masha-portfolio

Portfolio of Maria Primizenkina (content marketer): static landing + PDF. Texts are in Russian.

## Layout
- `index.html` — landing, plain HTML/CSS/vanilla JS, must work from `file://` (no external requests, no CORS-dependent features: no font preload with `crossorigin`, no CSS `mask-image` with files, no external SVG `<use>`).
- `pdf.html` + `assets/pdf.css` — print layout, pages are 1600×900 px. Built into `portfolio-primizenkina.pdf` by `npm run pdf` (puppeteer-core + system Chrome). The script warns when a page overflows.
- `assets/styles.css` — tokens, fonts and landing styles; `pdf.html` reuses it.
- `assets/img/` — works. `card-1290lt-*.jpg` are screenshots of the live lasercut.ru product card, made with `scripts/card-shot.mjs` and then cropped.
- `assets/icons/*.svg` — Phosphor duotone. They are inlined as a sprite: `python3 scripts/inject-sprite.py index.html pdf.html` (run after adding an icon), used as `<use href="#i-name">`.
- `scripts/shots.mjs` — review screenshots: `node scripts/shots.mjs <outDir> 1440 390`.

## Design rules
- Pastel palette: lilac / butter / sky / peach / sage plates on a cool off-white, ink `#24212d`. One tone per section (`.t-lilac` etc.).
- Font: Fixel Display (headings) + Fixel Text (body). No script/calligraphic fonts, no default Google fonts, no default icon sets (Lucide, Font Awesome, emoji).
- Works were replaced with originals from Maria on 2026-12-01 (banners 1440×585 and ~1080 square, email 1280×6685, etc.). Still low-res, as first sent via messenger: both cashback emails (600×700), yudaev.oil (1728×1117) and the photo (640×640). Never display a work wider than its native width: `--w` on `.shot` caps it.
- Facts and numbers come only from Maria's résumé and her own bullet list; do not invent clients or results.
- Russian copy follows the `russian-writing-antislop` skill.
- PDF: no `box-shadow` on anything inside `.pg`. Chrome writes shadows into the PDF in a way macOS Preview and iOS render as solid grey boxes (MuPDF shows them fine, so it hides the bug). Check the built PDF with the system engine: split a page out and run `sips -s format png page.pdf --out page.png`.
- Direction tiles (landing `.dir`, PDF cover `.tile`) show the whole work, never a cropped fragment.
- Tools shown: design (Figma, Photoshop), AI (GPT Images 2.6, Nano Banana 2.1, Magnific, Claude), sites and email (ModX, WordPress, Tilda, OpenCart, Bitrix24). The AI image models were named by the user on 2026-12-01, the rest is from the résumé.

## Photo
`assets/img/maria-avatar.jpg` — square 340×340 head-and-shoulders crop of the photo the user sent, always shown as a circle beside the name (≤ 200 px on the landing). Used in the landing hero, on the PDF cover and on the PDF contacts page. No filters or retouching. The user rejected a large rectangular portrait.

## Cache
GitHub Pages and browsers cache CSS and images. The stylesheet is linked as `assets/styles.css?v=N`: bump N in `index.html` on every CSS change, and give a replaced image a new file name. Otherwise visitors get new HTML with old styles.

## Contacts shown
Telegram and phone only (what Maria asked for). The résumé e-mail is intentionally not on the page.
