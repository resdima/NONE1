# Working like a studio: brief, presentation, revisions, hand-off, rights

## Brief questionnaire (fill from what the user gave; ask only the gaps, in one card)
1. What are we making, in which formats and sizes, by when?
2. Who is it for (audience, age, city, language and script)?
3. What should they think, feel or do after seeing it? The one message.
4. What exists already (logo, colours, fonts, photos, old designs, DESIGN.md, Canva brand kit, Figma library)?
5. Three words it should be / three it must not be. Examples they love and hate (links).
6. Competitors or neighbours to stand apart from.
7. Must-have content and hard facts; legal requirements (packaging, finance, medicine).
8. Budget for paid media (AI images or video credits, stock, printing) and who approves.
9. Where and how it will be used (screen, print, outdoor, presentation room).
Write the answers as a short brief at the top of DESIGN.md and confirm it in one line before directions.

## Proposal (when the work is for a paying client)
Use website-animation `assets/client-kit/taklif.md` (Uzbek) or `assets/client-kit/en/proposal.md` (English), in the client's language. Fill it from the brief:
- **Scope in stages**, each with what the client receives and a duration in working days: research and brief → 2-3 directions → design system → build → measured check → launch and hand-off.
- **Not included**, written out (photo or video shoots, paid AI credits, copywriting, translation, domain and hosting fees, ads), so nothing is assumed.
- **What the client must send** (texts, facts, real photos, logo files, one decision maker and a reply time) and that the domain and hosting accounts are opened **in the client's name**.
- **Price range and payment stages come from the owner** (the person doing the work). Never invent a price, discount, deadline or guarantee; leave PLACEHOLDER and ask in one line.
- Rights after full payment, licences of fonts, images and 3D, AI terms, portfolio use, and the free bug-fix period.
Send it as a PDF or a shared doc, not raw Markdown.

## Revision stages
- The proposal states how many rounds are included and when (after the direction is chosen, and after the measured check). One round is one consolidated list from the client, not a stream of messages.
- Log every round in `assets/client-kit/tahrir-jurnali.md`: the client's words, the design action, the version.
- Changing the chosen direction or structure, a new page or a new feature is new work: give price and time first, start after a yes. Never absorb it silently or refuse it silently.

## Presenting directions
- Show each direction as finished-looking style frames in its real context (mockups.md), not wireframes.
- For each: the idea in one sentence, why it fits *this* brief (tie to the brief's words), what it risks.
- Recommend one, plainly. Offer at most three; two strong beats three weak.
- Ask for a choice and for reactions in their own words ("what do you like, what feels wrong"), not "do you like it?".

## Revisions
- Translate vague feedback into design actions and confirm in one line: "chiroyliroq qil" → "more contrast and bigger headline, fewer elements, warmer photo — going ahead".
- Separate taste changes (do them) from changes that break the brief or accessibility (explain the trade-off once, then do what the user decides).
- Keep previous versions (`v1`, `v2`...) so the user can go back; log each round in DESIGN.md.
- After two rounds with no convergence, step back: restate the goal, show two clearly different options, ask which is closer.
- Edit verbs the user can use at any time are in SKILL.md ("Adjust on request").

## Hand-off package
For sites, fill website-animation `assets/client-kit/topshirish-paketi.md`: files, the live address, every account (domain, hosting, form service, analytics) in the client's name with the maker's access removed or stated, the domain renewal date, an owner's manual (edit a text, swap a photo, where form messages arrive, renew the domain), licences, and the support terms. Passwords are never written into it. Then, for any format:
- Final files in the formats the use needs (SVG/PNG/PDF/PPTX/MP4/Figma/Canva links), named `project_item_size_version.ext` (for example `nonvoy_post_1080x1350_v3.png`), in folders by use (`print/`, `social/`, `web/`, `logo/`).
- DESIGN.md + `design.tokens.json` + brand guide where relevant.
- Fonts list with download links and licences; image list with sources and licences; AI image/video model and tool credits.
- Short "how to use" notes: which file for what, what not to change, how to edit text in Canva/Figma.

## Rights and licences (state them, do not guess)
- **Google Fonts** are under open licences (mostly SIL Open Font License): free for commercial use, including logos; the font files themselves may not be sold alone.
- Other fonts: check the licence (desktop vs web vs app embedding are often separate).
- **Stock photos/icons**: check licence terms; editorial-only images cannot be used in ads.
- **AI-generated images and video**: usage rights follow the tool's terms (Figma, Canva, Higgsfield, etc.) and local law, and AI output may not be protectable as the client's exclusive work in some jurisdictions. Say this when an AI image is central to a brand (for example a mascot) and recommend redrawing key brand assets as original vector work.
- Music in videos: only licensed or tool-provided tracks; note the source.
- People in photos: consent for identifiable people in commercial use; no real persons' likeness invented by AI for endorsements.
- The final logo should be original: run a look-alike search (brand-identity.md) and tell the user that formal trademark clearance is a legal step they should do before registering.
