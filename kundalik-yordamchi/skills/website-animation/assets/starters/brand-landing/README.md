# Starter: brand-landing

**Use when** a company, studio, shop or service needs trust and one action (call, write, book). One promise, real proof, what they do, how they work, contact.

**Measured** (audit.mjs, Lighthouse mobile): Performance 100, Accessibility 100, Best Practices 100, SEO 100; TBT ~40 ms. INP in headless software rendering ~300 ms (warn); lower on real phones.

## What the engine does (keep)
- Hero: the brand's own picture drifts slowly (CSS only, on its own layer, started after the first interaction or 4 s after load); `data-video="clip.mp4"` swaps in a muted loop after load, never on Save-Data or reduced motion. The poster is the LCP, so it loads with `fetchpriority="high"`.
- Reveals by IntersectionObserver; nothing depends on scroll positions computed at load.
- Proof block that demands a source line under every fact.
- Services as uneven numbered rows (not three identical cards), process as a horizontal track.
- On wide screens with a mouse only: GSAP 3.15.1 + ScrollTrigger pin the process and move it sideways, Lenis 1.3.32 smooths the wheel. Loaded after `load`, so LCP and TBT never pay for it. Phones keep native scroll and a vertical list.
- Contact form: Formspree `action`, visible labels, honeypot `_gotcha`, required-field messages next to the action, sending state, real success and error text; Telegram, phone and e-mail as alternatives.

## What to replace (all of it)
- **Language:** the copy, `alt`, `aria-label`, form and status messages and the strings inside the scripts are in Uzbek. For another language translate all of them, set `<html lang>` and `og:locale` (the audit flags Uzbek words left in a non-Uzbek page).
- Every `REPLACE_` value. Proof: only real numbers, clients or work, each with its source; if there is none yet, remove the block instead of inventing it.
- `hero-poster.webp` / `hero-poster-800.webp` (a placeholder pattern, already in the right format and sizes) with the brand's own photo in AVIF/WebP at the same two widths; keep large decorative SVGs out of the hero (they are rasterised on the main thread and cost TBT); set `data-video` if there is footage.
- Tokens, fonts, layout rhythm, the motion signature (the drift is a default, not a style).
- `REPLACE_FORM_ID`: the owner creates it in their own Formspree account; test one real submission.
- Icons: `node ../../../scripts/make-icons.mjs favicon.svg --bg "#hex"`.

## Do not
- Keep the placeholder proof or write "100+ mamnun mijoz" without a source.
- Load GSAP/Lenis in `<head>` or use Lenis on touch devices.
