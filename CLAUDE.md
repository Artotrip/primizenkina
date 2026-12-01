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
- Source images are low-res (sent via messenger). Never display a work wider than its native width: `--w` on `.shot` caps it.
- Facts and numbers come only from Maria's résumé and her own bullet list; do not invent clients or results.
- Russian copy follows the `russian-writing-antislop` skill.
- PDF: no `box-shadow` on anything inside `.pg`. Chrome writes shadows into the PDF in a way macOS Preview and iOS render as solid grey boxes (MuPDF shows them fine, so it hides the bug). Check the built PDF with the system engine: split a page out and run `sips -s format png page.pdf --out page.png`.
- Direction tiles (landing `.dir`, PDF cover `.tile`) show the whole work, never a cropped fragment.
- Tools shown: design (Figma, Photoshop), AI (GPT Images 2.6, Nano Banana 2.1, Magnific, Claude), sites and email (ModX, WordPress, Tilda, OpenCart, Bitrix24). The AI image models were named by the user on 2026-12-01, the rest is from the résumé.

## Photo
`assets/img/maria.jpg` — 4:5 crop of the photo the user sent (source is only 640×640, so keep it ≤ 290 px wide on screen). Used in the landing hero, on the PDF cover and on the PDF contacts page. No filters or retouching.

## Contacts shown
Telegram and phone only (what Maria asked for). The résumé e-mail is intentionally not on the page.
