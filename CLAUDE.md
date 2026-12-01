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

## Contacts shown
Telegram and phone only (what Maria asked for). The résumé e-mail is intentionally not on the page.
