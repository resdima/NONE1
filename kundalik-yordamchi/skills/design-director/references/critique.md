# Scored self-critique

Look at the real result before scoring: screenshots of a page at laptop (1280x800) and phone (390x844) at every section (quality-check's audit.py), every slide rendered or exported, every Figma frame via `get_screenshot`, every graphic at full size and at 25% (thumbnail). A score is only valid with a reason that points at a specific screen, slide or frame.

## Core criteria (every format)
| # | Criterion | 9-10 looks like | Typical failures |
|---|---|---|---|
| 1 | **Concept fit** | The idea could only belong to this subject; the main message is carried by the visuals | Vocabulary borrowed from a reference or another industry; decoration unrelated to the message |
| 2 | **Composition** | One focal point per screen/slide, strong scale contrast, clear grid, rhythm between loud and calm | Everything the same size, centred, cramped, dead empty halves, misaligned edges |
| 3 | **Typography** | Two families max, confident display size, balanced breaks, comfortable measure, Uzbek/Cyrillic glyphs all present | Timid headings, orphans, long lines, grey text, fallback glyphs in oʻ/gʻ or Ў/Қ |
| 4 | **Imagery** | Looks made: real materials, light, depth, one consistent style; realism where needed | Toy 3D, flat light, mixed styles, stock clichés, emoji icons |
| 5 | **Copy** | 5-second test passes; headlines carry a benefit or finding; one specific primary action; every claim backed (copy.md) | Category headlines ("Biz haqimizda"), vague buttons, filler adjectives, unbacked claims |
| 6 | **Motion** (only where motion exists) | Each section one meaningful, eased move; the screen breathes when scrolling stops | Static photos in an animated site, frozen screens, same fade on everything, jank |
| 7 | **Polish and fit to medium** | Re-composed for phone / exact size for the platform / print-ready; nothing overlaps or is cut; states finished | Shrunk desktop, panels over the picture, placeholders, text in unsafe zones |

For an animated site, any static key visual or any `static-screen` result caps Motion at 5 and Imagery at 6 until fixed. For formats without motion, skip criterion 6.

## AI-look check
Run quality-check (audit.py includes slop.js) and read every `slop:*` finding before scoring Composition, Typography and Imagery; an unaddressed finding caps the related criterion at 7.

## Measured caps (decks: slide-check; pages: audit.py)
Measure first, then score. These caps hold until the finding is fixed:
| Finding | Cap |
|---|---|
| any `overflow` or `collision` | Polish 6 |
| `small-text` or `contrast` fail | Polish 7, Density 7 |
| `empty-bottom` / `empty-right` on 2+ slides | Composition 7 |
| `orphan` in a title or lead line | Typography 7 |
| `uz-suffix`, `uz-okina` | Typography 7, Copy 7 |
| `no-imagery` | Imagery 6 |
| `identity-only-bookends` | Concept 7 |
| `table-as-evidence` on the pivot slide | Evidence 7 |
| `title-jump` | Consistency 7 |

## The 8+ gate: 8 is the floor, 9-10 is the aim
Work is not delivered while any core or format criterion is under 8. Reaching 8 is not where effort stops: aim every draft at 9-10 (excellence.md). Get there cheaply. Quality comes from the first draft, and repair loops give less each round (the quality ceiling effect in excellence.md).

**Spend tokens in this order, cheapest first:**
1. **Prevent (free).** Build with excellence.md's score-killer list and formats/slides.md 2b-2e. Most points are won or lost here.
2. **Measure (cheap, no judgement).** Run slide-check or audit.py. Fix every fail at its source: one shared-CSS rule beats ten slide patches. Re-run with `--only <changed ids>`, not the whole deck.
3. **Look once yourself.** Read the one contact sheet (`sheet.png`), not ten full screenshots. Fix what measurement cannot see.
4. **One critic call per round.** Use a fresh subagent, on a cheaper model when available. Give it the brief, the direction in two lines, the contact sheet, the report summary and this file. Ask for scores, evidence and top fixes in at most 300 words. Send full-size shots only if it asks about one slide.

**Rounds and stop rules:**
- **Round 1.** If every criterion is 8+, do one **lift pass**: take the lowest criterion and apply excellence.md's 9-10 moves where the change is cheap (shared CSS, one slide, a better title). Re-measure. No second critic is needed unless the lift changed layouts.
- **Round 2.** If anything is under 8, apply its fixes, re-measure the changed slides, and run the round 2 critic on a new contact sheet.
- **Round 3.** Only when one criterion is still under 8, its fix is known, and its score moved in round 2. If a score did not move between rounds, stop: more loops will not move it.
- **Still under 8 after that:** tell the user which criterion, the real limit (no photos, a paid tool not approved, a connector not signed in) and the one step that lifts it, and ask for that step. Never round up. Never call a 7 "good".
- **Report** the trend in one line ("Kompozitsiya 5 → 7 → 8; next for 9: ...").

## What the critic gets (so it judges facts, not guesses)
Besides the brief, the direction and the contact sheet, give the critic the measurement report (slide-check `report.json` summary or audit.py findings) and the deck's real sizes (type scale from DESIGN.md or deck.css). Tell it: "Do not estimate pixel sizes or colours from the screenshot when the report gives them; contradicting the report needs a reason." Correct symbols are not errors: oʻ/gʻ use ʻ (U+02BB) and the tutuq belgisi uses ʼ (U+02BC), so a critic must not ask to "unify" them.

## Format criteria (add the matching set)
**Slides** (formats/slides.md)
- Story: titles alone tell the whole argument; the one-sentence message is clear.
- Density: one idea per slide, ≤30 words of body, nothing under 16 px (24 for room presentations).
- Consistency: titles, footers, numbers in the same place; one transition style.
- Evidence: every chart titled with its finding, highlighted in the accent, sourced.

**Brand identity** (formats/brand-identity.md)
- Distinct and ownable (look-alike search done), simple (reads at 16 px), works in one colour, system complete (lockups, versions, palette, type, guide, applications).

**App UI** (formats/app-ui.md)
- Task clarity (core task in the fewest obvious taps), states complete (empty, loading, error, success), platform conventions, accessibility (44 px targets, AA contrast, dark mode).

**Social and print** (formats/social-print.md)
- Thumbnail test at 25%, safe areas respected, series consistency, print specs (bleed, CMYK, 300 dpi) when printed.

**Packaging** (formats/packaging.md): shelf impact at 2-3 m, the product readable in one glance, dieline and prepress specs met, mandatory text present.
**Infographic** (formats/infographic.md): one takeaway, true chart forms, sources, readable at the target size.
**Motion / video** (formats/motion-video.md): hook in the first second, readable with sound off, safe zones, one idea, brand at the end.
**Icons and illustration** (formats/icons-illustration.md): one grid, one stroke, one style across the set, readable at 16-24 px.

## Fresh eyes: an independent critic
The one who made the work is the worst judge of it. When subagents are available (Agent/Task tool), give the scoring to a **separate critic agent** that did not see the making-of:
- Give it only: the brief (subject, audience, message, format), the chosen direction in two lines, DESIGN.md, the screenshot or export file paths, and this file. Not your reasoning, not your own scores.
- Ask it to score the core + format criteria with evidence per screen, list the top 5 fixes in order of impact, and say what an experienced art director would change first.
- If it scores a criterion 2+ points lower than you would, its score stands unless the screenshot or the measurement report clearly proves otherwise.
- Make reading this file and the format's criteria the critic's first step, and ask it to say if it skipped them: in tests critics sometimes scored from the sheets alone. Motion cannot be scored from stills: give 3-4 frames of the key move (or a short recording) for any animated signature.
- Use a fresh critic for each round (it must not remember its own earlier advice), with the same brief and the new shots.
- Without subagents: score after a deliberate break — re-open the screenshots cold, read the brief again first, and score as if someone else made it.

## Score history
Append each scoring round to `critique-log.md` next to DESIGN.md (date, round, scores, top fixes, who scored: self or critic). Show the trend to the user ("Composition 6 → 8 after moving the map"). A critique of an old version is stale: re-score after real changes.

## Process
1. Score each criterion 1-10 with one sentence of evidence.
2. For every score below 8 write the specific fix ("Slide 4: two charts compete; keep the export line, move the table to the appendix, title 'Exports doubled after 2024'").
3. Apply all fixes, re-measure, re-shoot and re-score (a fresh critic when one was used) until every criterion is 8+ or three rounds are done (the 8+ gate above); append every round to critique-log.md.
4. Report to the user in one line: the scores and what changed. Never inflate; if something stays below 8 because of a real limit (no photoreal images, no Figma connection), say so and name the step that would raise it.
