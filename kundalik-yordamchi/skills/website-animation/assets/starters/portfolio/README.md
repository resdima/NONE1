# Starter: portfolio

**Use when** one person or a small studio wants to be hired: name and one line, 4-8 projects, about, contact. Includes a case page (`work/project-1.html`).

**Measured** (audit.mjs, Lighthouse mobile): home 100 / 98-100 / 100 / 100, case page 100 / 100 / 100 / 100; TBT 0 ms.

## What the engine does (keep)
- Project list as big typographic rows; on desktop the hovered project's cover follows the pointer (one transform per frame); on touch screens every row shows its cover inline, because hover does not exist there.
- Cross-document View Transitions (`@view-transition { navigation: auto }` in `site.css`): pages cross-fade, and the cover with `view-transition-name: cover-1` flies from the list into the case page in browsers that support it; others simply navigate.
- Shared `site.css` for every page; relative paths, so it works under a GitHub Pages sub-path.
- Case page: facts (client, year, my role, team credits), hero image, task and solution, gallery with captions, next project.
- Visually hidden `h2` keeps the heading order correct for screen readers.

- The one action is on the first screen ("Loyihangizni yozing" + Telegram), not only at the end: a test critic marked Clarity 6 without it.

## What to replace (all of it)
- **Language:** the copy, `alt`, `aria-label`, form and status messages and the strings inside the scripts are in Uzbek. For another language translate all of them, set `<html lang>` and `og:locale` (the audit flags Uzbek words left in a non-Uzbek page).
- Every `REPLACE_` value; one `work/<slug>.html` per project (copy project-1, change the `view-transition-name` to match its list row, title, description, canonical, og tags).
- Covers in `covers/` are placeholders: real project images (AVIF/WebP, `srcset`, one crop ratio). Credit the team on every case page.
- Tokens, fonts and each project's motion signature (the hover shift is the default; give each project its own small move inside one system, design-director `formats/website.md`).
- `sitemap.xml`: list the home page and every case page.
- Icons: `node ../../../scripts/make-icons.mjs favicon.svg --bg "#hex"`.

- Give one project the lead (larger, first): four equal tiles had no focal point (Composition 5 in a test); one large sheet above three smaller ones reached 6+.

## Do not
- List clients, awards or numbers that are not real and confirmed.
- Put a heavy WebGL gallery on the home page: the work is the show; if WebGL is wanted, load it after the first interaction like the product-3d starter.
