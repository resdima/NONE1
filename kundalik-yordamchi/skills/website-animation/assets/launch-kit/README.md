# Launch kit

Files every hosted site needs before going public (`quality-check/references/launch-checklist.md`). Copy them to the site root, then replace every `REPLACE_` value with the user's real data. Never ship a `REPLACE_` value: the audit reports any left.

| File | What to change |
|---|---|
| `head-snippet.html` | paste into every page's `<head>`; title, description, canonical, og tags per page; JSON-LD type from the checklist table |
| `404.html` | build it with the site's own head, header, footer, fonts and colours (the kit file is only the content); keep the one line + home links |
| `privacy.html` | the owner's real name and contact, what the form sends and where, analytics or "no analytics" |
| `robots.txt`, `sitemap.xml` | the final domain; one `<url>` per public page |
| `site.webmanifest` | name, short name, colours; icons exported from the brand mark |
| `favicon.svg` | replace the placeholder mark with the brand mark (keep the dark-mode style block) |

Icons from the final mark, in one command (Node, any OS; uses the same browser as the audit): `node ../../scripts/make-icons.mjs favicon.svg --bg "#hex"` writes `apple-touch-icon.png` 180×180 on a solid background, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (mark inside the central 80%) and a real multi-size `favicon.ico` (16/32/48). Run it from the site folder with the path to `website-animation/scripts/make-icons.mjs`.

Paths are relative (`./`) so the site also works under a GitHub Pages sub-path (`https://user.github.io/repo/`). The canonical, `og:url`, `og:image` and sitemap URLs must be absolute.

**English:** `en/404.html` and `en/privacy.html` are the same pages in English, with `../` paths for the `/en/` folder of a bilingual site; for an English-only site copy them to the root and change `../` to `./`. Translate `site.webmanifest` names and the head snippet's `og:locale` (`en_US`, `en_GB`) too.
