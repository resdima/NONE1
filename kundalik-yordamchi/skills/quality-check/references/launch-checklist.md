# Launch checklist (before a site goes public)

Run this after the visual check and before giving the user a public link or QR code. A site that looks perfect but has no title in search, a blank share card, a broken form or a 404 on the second page is not finished.

Mark each line **auto** (the audit script checks it: `scripts/audit.mjs`, see `measurement.md`) or **manual** (open it and look). Fix every fail; for an item that does not apply (an offline file has no sitemap), write one line why. Ready-to-edit files are in `website-animation/assets/launch-kit/`.

Which parts apply:
| Route (delivery.md) | Sections |
|---|---|
| Artifact or offline HTML file | 1 (title, description, lang only), 4, 6, 7 |
| GitHub Pages, Netlify, own domain | all |
| Multi-page site | all, plus 8 in full |

## 1. Search and share (SEO, Open Graph)
- [ ] auto: `<html lang="uz">` (or the page's language; `lang` on any passage in another language, for example `<span lang="ru">`).
- [ ] auto: one `<title>`, 30-60 characters, unique per page: what it is + the name ("Xonalar va narxlar — Registon Inn, Samarqand").
- [ ] auto: `<meta name="description">`, 70-160 characters, says what the visitor gets; unique per page.
- [ ] auto: `<link rel="canonical" href="https://...">` with the final absolute URL (hosted sites).
- [ ] auto: one `<h1>` per page; headings in order (no h2 → h4 jump).
- [ ] auto: Open Graph: `og:title`, `og:description`, `og:type` (`website`, or `article` / `product`), `og:url`, `og:image` as an **absolute https URL** to a 1200×630 PNG or JPEG under ~300 KB, `og:image:alt`, `og:locale` (`uz_UZ`).
- [ ] auto: `<meta name="twitter:card" content="summary_large_image">` (X reuses the og tags).
- [ ] manual: the share image is designed, not a screenshot: name + one line + the key visual, text inside the central 1000×520 so square crops (Telegram, WhatsApp) keep it. Check the real preview by pasting the link into Telegram once it is live.
- [ ] auto: structured data (JSON-LD in `<script type="application/ld+json">`) matching the site type, with **only facts the user gave**:

| Site type | Schema type | Must fields |
|---|---|---|
| Hotel | `Hotel` (or `LodgingBusiness`) | name, address, telephone, url, image, `checkinTime`, `checkoutTime`, `priceRange` if known |
| Restaurant, café | `Restaurant` | name, address, telephone, `servesCuisine`, `openingHoursSpecification`, `menu` URL |
| Product | `Product` + `Offer` | name, image, description, `brand`; `offers.price` and `priceCurrency` only if real |
| Portfolio, personal | `Person` (+ `WebSite`) | name, `jobTitle`, url, `sameAs` (real profiles) |
| Event | `Event` | name, `startDate` (ISO with timezone +05:00), `location`, `eventStatus`, `organizer` |
| Company, institution, NGO | `Organization` (or `LocalBusiness`) | name, url, logo, contact point, address |
| Article, research story | `Article` | headline, author, `datePublished`, image |

Never add `aggregateRating` or `review` without real reviews the user supplied. Validate with the Schema.org validator (validator.schema.org) or Google's Rich Results Test once live.

## 2. Icons and manifest
- [ ] auto: `favicon.ico` (32×32) at the site root, `favicon.svg` (works in light and dark: use `prefers-color-scheme` inside the SVG when the mark would vanish), `apple-touch-icon.png` 180×180 **without transparency**, `site.webmanifest` with `name`, `short_name`, `icons` 192 and 512 PNG (one `"purpose": "maskable"` with the mark inside the central 80%), `theme_color`, `background_color`, `display`.
- [ ] auto: in `<head>`: `<link rel="icon" href="/favicon.ico" sizes="32x32">`, `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`, `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`, `<link rel="manifest" href="/site.webmanifest">`, `<meta name="theme-color" content="...">` (one per colour scheme with `media` when the site has dark mode).
- [ ] manual: the icon reads at 16 px (squint test); it is the brand mark, not a letter in a circle by default.
- Offline single file: inline the SVG icon as a data URI; skip the manifest.

## 3. Files at the root (hosted sites)
- [ ] auto: `404.html` in the site's own design: one line of what happened, a link home, the main links. GitHub Pages and Netlify serve it automatically. Test by opening `/no-such-page`.
- [ ] auto: `robots.txt` allows everything and names the sitemap (`Sitemap: https://.../sitemap.xml`). For a private demo the user does not want indexed: `Disallow: /` **and** `<meta name="robots" content="noindex">`, and tell the user.
- [ ] auto: `sitemap.xml` lists every public page with its absolute URL and `lastmod` (YYYY-MM-DD). One page sites list one URL.
- [ ] manual: on GitHub Pages under a sub-path (`/<repo>/`), every absolute link and icon path includes the sub-path, or use relative paths. Test the live URL, not the local file.

## 4. Forms that really work
A form that looks finished but sends nothing is the worst bug a site can have. Pick a route the user controls and **test one real submission** before delivery (with the user's permission to send it to their address).
| Route | When | Setup |
|---|---|---|
| `mailto:` link or button | simplest, no account | `href="mailto:...?subject=..."`; says "opens your mail app"; also show the address and phone as text |
| Telegram link | Uzbek audiences often prefer it | `https://t.me/<username>` button next to the form |
| Formspree | static host, free tier for small volume | `action="https://formspree.io/f/<id>" method="POST"`; the user creates the form id in their own account |
| Netlify Forms | site hosted on Netlify | `<form name="contact" method="POST" data-netlify="true">` + hidden `form-name` field |
| Booking or ticket widget | hotels, events | the provider's own embed; never fake a booking engine |

Every form:
- [ ] auto: every field has a visible `<label>` (placeholders are not labels); correct `type` and `autocomplete` (`name`, `email`, `tel`); `inputmode="tel"` for phones.
- [ ] auto: spam protection without a CAPTCHA wall: a hidden honeypot field (`_gotcha` for Formspree, `netlify-honeypot` for Netlify) that real people never see.
- [ ] manual: success and error states written in the site's language ("Rahmat! 24 soat ichida javob beramiz" only if that promise is real); the button shows progress and cannot be double-sent.
- [ ] manual: required fields are marked in text, errors say what to fix next to the field (WCAG 3.3.1, 3.3.3); nothing asks for the same data twice (WCAG 2.2 3.3.7).
- Never collect passwords, card numbers or ID numbers in a static site form.

## 5. Privacy, cookies and analytics
- [ ] manual: a privacy page (`privacy.html`, linked from the footer) in plain words: who runs the site, what the form sends and to whom, which analytics run, how to ask for deletion, contact. Template: `launch-kit/privacy.html`. The user fills the real names; never invent a company or address.
- [ ] Analytics are optional and only with the user's yes:
  - **Plausible** (or another cookieless tool): no cookies and no banner needed in most cases; still mention it on the privacy page.
  - **GA4**: needs a consent banner where the audience is in the EU/UK and Consent Mode v2 (`gtag('consent','default',{analytics_storage:'denied'})` until the visitor accepts). The banner has equal "Accept" and "Decline" buttons; nothing loads before a choice.
- [ ] auto: no third-party trackers or pixels the user did not ask for (count external domains in the audit).
- Fonts from Google Fonts send the visitor's IP to Google; for EU audiences prefer self-hosted font files (same licence).

## 6. Speed, access and measurement (numbers, not impressions)
- [ ] auto: Lighthouse mobile: Performance, Accessibility, Best Practices, SEO each ≥ 90.
- [ ] auto: LCP < 2.5 s, CLS < 0.1, TBT < 200 ms (lab stand-in for INP), measured INP from scripted taps < 200 ms.
- [ ] auto: axe-core with WCAG 2.2 AA rules: zero serious or critical issues; keyboard walk reaches every control with a visible focus ring that nothing covers (WCAG 2.4.11); targets ≥ 24×24 px (2.5.8), 44 px for main actions.
- [ ] auto: first load ≤ 3 MB unless the user accepted more; images AVIF/WebP with `srcset`/`sizes`, `width`/`height` set, `loading="lazy"` below the fold, hero image `fetchpriority="high"`; video with `poster`, muted, `playsinline`, H.264 + optional AV1/WebM; glTF compressed (Draco or Meshopt, KTX2 textures).
Details and fixes: `measurement.md`.

## 7. Content and honesty
- [ ] manual: every number, date, price, status and name matches the user's latest document (website-animation `references/interactive-tools.md` §Source check).
- [ ] auto: no placeholder text left (`lorem`, `TODO`, `REPLACE`, `PLACEHOLDER`, `example.com`) unless the user agreed it ships as a clearly marked placeholder.
- [ ] manual: no invented reviews, clients, awards or partner logos; AI images labelled as illustrations where the site is factual; licences of fonts, photos and 3D models listed in `CREDITS.md` or the footer.
- [ ] manual: contact details are real and clickable (`tel:`, `mailto:`, map link).

## 8. Multi-page structure and links
- [ ] manual: a site map written before building: every page, its one job, how it is reached (nav, footer, in-text). Max ~7 top-level nav items; the current page marked with `aria-current="page"`.
- [ ] auto: every internal link and anchor resolves (no 404, no `#id` without a target); external links open and return 200 (report, do not block, on timeouts).
- [ ] auto: every page has its own title, description, canonical, og tags and one h1; the same header, footer, icons and theme on every page.
- [ ] manual: a skip link ("Asosiy matnga o'tish") as the first focusable element; nav works by keyboard and on a phone (menu button with `aria-expanded`).
- [ ] manual: language switch, if any, keeps the visitor on the same page and sets `lang` and `hreflang` alternates.

## Report to the user
One short block in their language: what was checked, the four Lighthouse numbers and the Web Vitals, what was fixed, and what only they can do (create the Formspree id, confirm the privacy wording, buy the domain).
