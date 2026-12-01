# Uniframe portal, clickable prototype

Static site, no build step. Open `index.html` or serve the folder.

- All names, numbers and amounts are example data (`js/data.js`). Quote O2611-010 follows the layout of Uniframe's own Offerte.
- The calculation and the quote document edit the same lines; the agent panel re-checks them on every change. Edits stay in your own browser (localStorage) and can be reset on the page.
- Styles: `css/uniframe-tokens.css` and `css/uniframe-portal.css` are copies of the design-system files in `Uniframe brand guideline/tokens`. `css/site.css` is prototype layout.
- Icons: `js/icons.js`, drawn like the logo. Sheet: `icons.html`.

## Mail to quote in 4 clicks (`flow/`, 1 Dec 2026)

The balanced flow from the dev-portal UX review: Today → "Yes, make quote" (mail and lines side by side, missing prices red, cursor in the first) → "Preview quote" (autosave) → "Send to Testbouw BV" from the preview, with 10 s to undo. It keeps both decisions and both checks and removes the two wasted clicks (jump back to the project, manual Save). Add `?test` to the URL to show the walk-recorder result after sending.

Unpriced items: a line with no catalogue price lists up to 3 similar priced articles (same group and unit, with the reason). Picking one swaps the article and price, notes what it replaced, and can be undone. Typing a price still works. The decision box stays in view while the lines grow.
