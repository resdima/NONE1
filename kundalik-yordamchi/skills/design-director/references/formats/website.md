# Websites of any kind

A website is judged in this order: does the visitor understand in five seconds what this is and what to do, does it work on their phone, and does one moment make them remember it. Taste serves those three, never replaces them.

## 1. Read the ask as a site type
The user describes a goal in their own words ("mehmonxonamga sayt", "loyihamni ko'rsatadigan 3D sayt", "portfolio"). Before anything else, name:
- **Site type** (table below) and the **one job** of the site (book a room, understand a study, hire me, buy, register).
- **Audience and device**: who opens it and where. A QR in a room or a link in Telegram means most visitors are on phones; design phone-first.
- **Content that exists** (the user's text, photos, documents, brand) and what must be found or made.
- **Ambition level**: plain and fast, polished, or award-level with 3D. If the user says "eng zo'ri", "3D", "kreativ" or sends an animated reference, it is award-level.

Then run the research and proposal in website-animation `references/discovery.md`. Do not start from the template or from your first idea.

## 2. Site types and what each needs

| Type | The one job | Structure that works | Signature moment (examples) | Usual tech |
|---|---|---|---|---|
| **Scroll story / research** | understand a finding | hero → 3-5 pinned scenes, each one claim → solid bands between → evidence → sources | a map or model changes with the claim; the main number builds as you scroll | Three.js or canvas, GSAP ScrollTrigger, Lenis |
| **Interactive tool / simulator** | try the idea yourself | short intro → the tool in one screen → before/after → how it works | Play fills the screen and runs the process; results change live | canvas/Three.js + plain JS state, self-tests |
| **Product showcase** | want the product | hero object → features as camera stops → specs → buy | the object turns and opens into its parts on scroll | Three.js + glTF, or `<model-viewer>` for AR, frame sequences |
| **Brand / company** | trust and contact | promise → proof (numbers, clients, work) → services → team → contact | a material or place of the brand moves behind the headline | living image or video hero, GSAP reveals |
| **Hospitality (hotel, restaurant, tourism)** | book or visit | atmosphere hero → rooms/menu → place and route → reviews (real only) → booking | real light of the place: morning sun crossing a room, steam, a lit street at dusk | video or living image, map, booking widget |
| **Portfolio / personal** | hire me | name + one line → 4-8 projects as distinct objects → about → contact | each project has its own motion signature inside one system | GSAP, Flip transitions, WebGL image effects |
| **Event / campaign** | register or attend | date and place first → why → programme → speakers → register | a countdown or a crowd of particles that forms the logo | particles/shaders, Lottie or Rive |
| **Education / explainer** | learn a process | question → steps the visitor drives → check yourself → summary | the visitor moves a slider and the system answers | SVG/canvas, small simulations |
| **Data / dashboard page** | see the numbers | key figures → main chart → breakdowns → method and sources | a globe or map with real flows; numbers count from 0 | dataviz skill, Three.js globe, D3 |
| **E-commerce landing** | buy one thing | product + price + buy button above the fold → benefits → proof → FAQ | 360° product turn, colour swap in place | `<model-viewer>`, frame sequence |
| **Institution / school / NGO** | find information fast | clear menu → news → services → contacts; accessibility first | restraint: one photograph-led hero, calm motion | static HTML/CSS, light reveals |

Mixing is fine (a research story with a tool inside, a hotel with a 3D room). Keep one job per site.

## 3. Rules that apply to every type
- **First screen**: what it is, for whom, and the one action, readable without scrolling on a 390 x 700 phone.
- **One loud moment** per site, a few quiet ones per section (`animated-standard.md`). More spectacle is not more quality.
- **Phone strategy written before building** (`website-animation/references/interactive-tools.md` §Phone): what becomes full screen, what stacks, what is hidden, what the thumb reaches.
- **Real content only.** No invented reviews, clients, numbers or awards. Missing facts → sourced-research; missing photos → ai-media with a label, or a clear placeholder the user can replace.
- **Placeholders are designed, not grey.** A hatched grey box capped Imagery at 3 in our tests; a stand-in drawn in the site's own visual language (the hotel's lattice light on plaster, the portfolio's printed objects under one light) with a small "PLACEHOLDER foto" tag reached 5-6. Vary them (angle, time, crop), never one repeated shape.
- **Moving decoration keeps clear of text.** Anything that moves with time or scroll (a sun-driven light, a drifting shape) is constrained to the area outside the text column at every hour and width; text never sits on a busy layer without a scrim.
- **Test every state, not the one on screen.** A design driven by time, data or scroll (a real-sun light, a day cycle, a theme per season) is checked in all its states: step through them in the page (for example `paint(h)` every 15 minutes) and measure contrast for each; the audit only sees the moment it runs. In a test a darker afternoon wall dropped secondary text to 3.7:1 only at 16:00-17:00.
- **Speed budget**: first screen usable under 3 s on 4G; 3D and video load after the text; total first load under ~3 MB unless the user accepts more.
- **Accessibility**: AA contrast, keyboard reachable controls, `prefers-reduced-motion` fallback, alt text, language attribute.
- **Consistency with the source**: every status, number and date on the site matches the user's final document (`interactive-tools.md` §Source check).
- **Launch-ready**: title, description, share image, icons, 404, privacy page, a form that really sends, working links (quality-check `references/launch-checklist.md`). Plan these pages in the site map from the start, in the site's own design.

## 4. Deliverables
- The site (single HTML file, or a project folder for Claude Code) plus DESIGN.md.
- A short "what happens on scroll / tap" list and the honest limits.
- Delivery route chosen with the user (`website-animation/references/delivery.md`): artifact, standalone file, GitHub Pages, and QR codes if it will be shown on slides or print.
- Optional: a short demo video of the site for decks (`delivery.md` §Recording).

## 5. Critique criteria for sites (in addition to the core set)
- **Clarity**: five-second test on the first screen, laptop and phone.
- **Phone experience**: the main interaction works with one thumb; nothing important is off-screen while it runs.
- **Signature moment**: describable in one sentence and tied to the site's job.
- **Performance**: no jank while scrolling; labels never jump or flicker; 3D degrades gracefully.
- **Source fidelity**: zero mismatches with the user's document.
