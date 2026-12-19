---
name: website-animation
description: Builds any kind of website from a short description - research stories, interactive tools and simulators, 3D product showcases, brand, hotel and restaurant, portfolio, event, education and data sites - by first researching the subject, the best sites in its niche, techniques and licensed assets, then proposing 2-3 directions, then building from tested starters with scroll animation, 3D scenes and phone-first interactions in the site's own language, and delivering as an artifact, an offline HTML file or a GitHub Pages site with verified QR codes and optional demo videos. Use when the user asks for a website, landing page, portfolio, animated or 3D page or interactive tool ("build me a site", "make it like this", "sayt qil", "3D sayt", "o'zing izlan va taklif qil"), or sends a video or screenshot of a site to match. Do not use for slide decks, documents, or quick inline diagrams.
---

# Website builder

The user explains the goal in their own words. Do the professional's homework yourself: research the subject and the best work in its niche, propose strong directions, build a site that works on a phone first, prove it, and deliver it where the user needs it.

## 1. Understand the ask
- Name the site type and its one job with `design-director/references/formats/website.md`. Note audience, main device (QR or Telegram link = phone), ambition level, existing content, missing content.
- If the user sends a video or screenshots, extract frames (ffmpeg contact sheet), look at them and write what makes them work. Borrow the how, never the what.
- Take facts only from the user's material or the sourced-research skill. Never invent figures, reviews, clients or quotes.
- Separate what code can do (scroll motion, typography, SVG/canvas/Three.js, charts, simulations) from what needs media (photoreal images and video: ai-media or the user's own). Say it in one line.

## 2. Research and propose (do not skip)
Follow `references/discovery.md`: the research sweep (subject, best sites in the niche, techniques, licensed assets, platform facts), the idea bank, then the proposal pack of 2-3 directions with site map, signature moment, look, build route, phone version, sources and risks. Ask one card: which direction, and permission for paid media. If the user is away, build the recommendation and list the alternatives.

## 3. Design system
Run the design-director skill on the chosen direction: DESIGN.md, tokens, type, colour, imagery, motion. Build only what it decided.

## 4. Plan the page
Write a plan comment at the top of `<style>`: VOICE, IDEA, PICTURE, COLOUR, TYPE, LAYOUT (laptop and phone), PHONE MODE (what goes full screen, what stacks, what hides).
A complete site has navigation, a first screen that is one finished composition, sections that each have their own shape, the site's one action, and a footer with sources or contact. Scroll stories: hero → pinned scene → solid band → next scene → content sections → closing.

## 5. Build
- **Start from a tested starter** when the genre matches (`assets/starters/`, each with a README: what it does, measured scores, what to replace): `product-3d` (one object explored in 3D), `brand-landing` (company or service, one action), `portfolio` (work list + case page), `interactive-tool` (simulator, calculator), `multi-page-hospitality` (hotel, restaurant, clinic: several pages, booking form). Replace the look completely from DESIGN.md; keep the engine. Icons: `scripts/make-icons.mjs`.
- **Language**: the site is written in its audience's language (the user's brief decides; ask only if unclear): copy, `alt`, `aria-label`, form and status messages, strings inside scripts, `<html lang>`, `og:locale`, date and number formats. The starters and launch-kit are written in Uzbek: translate every string of them (English 404 and privacy pages: `assets/launch-kit/en/`). A multilingual site keeps one design and one typeface for all languages.
- **Route**: one self-contained HTML file for most sites; a Claude Code project (claude-code-project skill) when the site needs npm libraries, glTF pipelines, many pages or long iteration.
- **3D scroll scenes**: start from `assets/scroll-3d-template.html` (engine only; replace its look completely) and follow `references/scroll-3d.md`. New scenes use modern Three.js modules (`design-director/references/realism-3d.md`).
- **Video-like scroll**: `references/scrub-and-performance.md`.
- **Interactive tools, simulators and phone layouts**: `references/interactive-tools.md` (state + render pattern, end states, self-tests, full-screen 3D, focus mode, compact phone rows, stable labels).
- Libraries pinned to exact versions; fonts that cover every script of the site (Uzbek Latin and Cyrillic: `design-director/references/fonts-uzbek.md`) and a fallback. All readable text in HTML and visible at load. No-WebGL fallback and `prefers-reduced-motion` for every scene. Wrap scripts in an IIFE; `node --check` the extracted script before any screenshot. Sections that carry the container class get vertical spacing with `padding-block` only (a `padding: X 0` shorthand removes the phone side padding). Photo-like placeholders and hero pictures as WebP/AVIF, not large SVG.

## 6. Check
- Source check (`references/interactive-tools.md` §Source check): every number, date and status matches the user's latest document.
- Run the self-tests of any tool, then design-director's scored critique (laptop and phone, the website criteria in `formats/website.md` §5), fix anything under 8.
- Run the quality-check skill at 384 x 718, 390, 720, 1280 and 1440, every section, light and dark, every language. Fix, re-check once.
- Hosted or shared sites: run quality-check `references/launch-checklist.md` and copy `assets/launch-kit/` (head tags, icons, manifest, 404, privacy, robots, sitemap) into the site, with real values only.

## 7. Deliver
- Work for a paying client: proposal before building, revision log, hand-off package (`assets/client-kit/`).
- Choose the route with `references/delivery.md`: artifact, standalone HTML, GitHub Pages or another host; QR codes generated and decoded to verify; a demo video when the site will be presented.
- Reply in the user's language: one line on what the site is, a short list of what happens on scroll and tap, honest limits, and one unasked improvement offered in one line.
