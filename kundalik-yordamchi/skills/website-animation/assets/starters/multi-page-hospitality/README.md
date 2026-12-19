# Starter: multi-page-hospitality

**Use when** people come to a place: hotel, guesthouse, restaurant, clinic, school, museum. Several pages, one shared look, a request or booking form, and call or book always one tap away on phones.

**Measured** (audit.mjs, Lighthouse mobile, every page): index, rooms, location, contact all 100 / 100 / 100 / 100; TBT under 40 ms; INP 100-140 ms (4x CPU).

## Files
`index.html` (promise, place, one room, how to get here) · `rooms.html` · `location.html` · `contact.html` (booking request form) · `privacy.html` · `404.html` · `assets/style.css` + `assets/main.js` shared by all pages · `assets/img/` placeholder photos · `robots.txt`, `sitemap.xml` (all pages listed), `site.webmanifest`, icons.

## What the engine does (keep)
- Shared header: skip link, `aria-current="page"` on the current page, phone menu button with `aria-expanded`, Esc closes it and focus returns to the button.
- Phone call bar (Call + Book) fixed at the bottom, with the page padded so it never covers content.
- Images with `srcset` + `sizes` (600 / 1200 / 1920 w), `width`/`height` set, the hero `fetchpriority="high"`, the rest lazy. WebP placeholders on purpose: large SVGs are rasterised on the main thread and cost ~0.5 s of TBT; real photos as AVIF/WebP do not.
- Hotel JSON-LD on every page (address, geo, phone, check-in/out, price range); own title, description, canonical and OG per page.
- Map loads only when the visitor presses "Xaritani ochish" (privacy and speed); a plain link opens directions.
- Booking form: Formspree POST, labels, required fields, check-out cannot be before check-in, honeypot, real sending / success / error messages; states clearly that it is a request, not a confirmed booking. `?room=2` from a room card preselects the room. While the Formspree ID is still `REPLACE_`, the form says so instead of pretending to send.
- Reveal on view adds only the entrance; content is visible without JavaScript. Cross-document View Transitions between pages.
- Bands use `padding-block`, so the `.wrap` side padding is never lost on phones (audit check `edge-hug`).

## What to replace
- **Language:** the copy, `alt`, `aria-label`, form and status messages and the strings inside the scripts are in Uzbek. For another language translate all of them, set `<html lang>` and `og:locale` (the audit flags Uzbek words left in a non-Uzbek page).
- Every `REPLACE_` value, the photos (real, licensed, credited in the footer), tokens and fonts, the one idea taken from the place itself.
- A second language: copy the pages into `en/` (or `ru/`), translate, add `hreflang` links on every page and a language switch in the header; add them to `sitemap.xml`.
- Rooms: as many `<article class="room">` as there are; keep prices and conditions as the owner gives them.
- Icons: `node ../../../scripts/make-icons.mjs favicon.svg --bg "#hex"`.

## Do not
- Write reviews, ratings, awards or "x guests" that are not real; no star rating in JSON-LD without real reviews.
- Show "booked" or "paid" for something the form only requests.
