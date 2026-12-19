# Slides and presentations

A deck is a sequence of posters that argue one thing. The audience reads each slide in 3 seconds while someone talks, or alone as a sent file. Design for both: the slide title carries the point, the visual proves it.

## Pick the output route first
Check what this session offers, best first, and say in one line which you use:
1. **A Slides artifact type** (call the artifacts guide with intent `slides`; if it names a type, create from it). It downloads as .pptx and PDF, so a deck "to email" still goes here.
2. **Canva** (canva-output.md) when connected and the user presents or edits in Canva: pass an approved outline (assertion titles), the brand kit or DESIGN.md colours and fonts, then fix the draft slide by slide.
3. **The pptx skill** when the user asks for a .pptx file, gives a .pptx/.potx template, or no slides type exists.
4. **Figma Slides** (Figma connector, `figma-use-slides` skill if present) when the user works in Figma or asks for it.
5. **An HTML deck** (horizontal scroll-snap, one snap child per slide, arrow keys) only when none of the above exists or the user wants an animated web deck.
Whatever the route, the design system below is the same.

## 1. Story before slides
- Write the **one sentence** the audience must leave with. Every slide supports it or is cut.
- Choose the arc by occasion:
  - Pitch / proposal: problem → why now → solution → proof → how it works → business / plan → team → ask.
  - Report / results: answer first → three key findings → evidence per finding → what to do → next steps.
  - Lesson / training: hook question → concept → worked example → practice → summary.
  - Defence (diplom, dissertatsiya): relevance → goal and tasks → method → results → conclusions → thanks and questions.
- Write all slide titles as a list first (the "ghost deck"). Read only the titles: they must tell the whole story. Fix the list before designing.
- Titles are **assertions**, not topics: "Exports doubled after the new line opened" not "Exports". This assertion-evidence structure (a sentence headline plus visual evidence instead of bullets) improved comprehension and lowered perceived cognitive load in engineering-education studies (Garner & Alley 2013; small samples, but consistent).

## 2. Deck design system
Fix it once, apply everywhere:
- **Canvas** 16:9, 1920x1080 design units. Safe margins 96 px left/right, 80 px top/bottom. 12-column grid, 24 px gutters.
- **Type scale (4 sizes max):** title 56-72, subtitle or key line 32-40, body 24-28, caption and source 24 (16-18 only for a deck read alone on a screen). A presented deck has nothing under 24 px, footers and source lines included.
- **Text budget:** one idea per slide, at most ~30 words of body, at most 3 bullets, bullets never wrap past two lines. If more is needed, split the slide or move it to notes.
- **Colour:** one ground, one support, one accent used only for the thing that matters on that slide (the key bar, the key number). Dark ground for keynotes and screens in dark rooms; light ground for documents that will be printed or read alone.
- **Two typefaces max**, from fonts-uzbek.md when the deck is in Uzbek or Russian.
- **Footer:** small, consistent: section name or slide number, source line when data is shown. No logo on every slide unless the user asks.

## 2b. Layout budget (do this before writing a slide, not after the render)
Most low Composition scores come from slides that fill the top half and leave the bottom empty, or from charts whose labels poke into the title. Plan every slide on the 1664x824 content area:
- **Fill 70-90% of the height.** Add up: title (size x lines x 1.1) + gap + visual + gap + caption. If the sum is under ~580 px, the visual or key number is too small: grow it (bars taller, big number 200-320 px, list type 56-64 px) or add the one line of meaning under it. Never fill with decoration. Statement and cover slides are the exception: they centre on purpose.
- **Charts count their labels.** A bar's value label and axis label sit inside the chart's box: chart height = tallest bar + value label + gap + axis label. If the box is fixed, scale the bars to fit it. Never let a label cross the title.
- **Big number + caption:** the number's line-height (0.9) is tighter than its glyphs; leave at least 0.12 x the number's size between it and the line below.
- **One baseline per group.** A chart and its callout share a bottom edge or a top edge; floating side callouts read as loose.
- **Width:** content uses the full 1664 px or a deliberate split; a slide whose content ends before x≈1150 with nothing on the right reads as unfinished.
- **The pivot slide gets the strongest visual.** Find the slide that carries the deck's main finding (the "but" in the story) and give it the clearest paired visual (two bars side by side, before/after), never a plain table.

## 2c. The direction lives on every slide
A motif that appears only on the cover and the closing slide is wallpaper (Concept is capped at 7). Carry one quiet signature through the content slides: a thin strip of the pattern on one edge, a corner tile, the accent rule under the title, the photo's colour in the highlight. Same place on every slide.

## 2d. Imagery is part of the plan, not an extra
A deck with no pictures at all caps Imagery at 6. In step 4 of the workflow plan at least: a cover picture (place, product, people of the subject), one picture slide or a picture strip on the statement slide, and the closing slide. Sources in order: the user's photos → real licensed photos the user provides → AI images (Canva `generate-image` or Figma ai-media, with the user's yes) clearly labelled "AI yordamida yaratilgan tasvir" in factual decks → a code-drawn pattern. Never present an AI image of a real place as a photograph.
For the Slides artifact type: upload each picture with the artifact's asset upload, then use it as `<img src="/_blob/<id>">` with `width`, `height` and `object-fit:cover` (no CSS `background-image`, no data: or http urls). A full-bleed picture is the section's first child, pinned, with a scrim div over it for text.

## 2e. CSS traps in shared deck styles
A rule like `.steps p {color: ...}` outranks `.tq {color: ...}` on a `<p class="tq">` inside it, so the accent silently disappears. Write `.steps .tq` or give the general text its own class. A later `font-size` in the same rule wins over an earlier one; keep one per rule.

## 3. Slide layouts (build a small library, reuse it)
| Layout | Use for | Rule |
|---|---|---|
| Title | opening | the big promise, one strong picture or a bold colour field, presenter and date small |
| Section divider | between parts | number or one word huge, colour shift so the audience feels the change |
| Statement | the key message | one sentence at 72-96, nothing else |
| Big number | a key figure | the number at 160-240 with the unit smaller, one line of meaning, source |
| Chart | evidence | true chart form (dataviz skill), title states the finding, highlight one series in the accent, others grey, direct labels instead of legends |
| Picture + text | context, product, place | full-bleed or half-bleed picture, text on calm area or on a solid panel, never on a busy image |
| Comparison | before/after, A vs B | two equal columns, same scales, differences highlighted |
| Process / timeline | how it works, plan | 3-5 steps max on one line, icons from one set or numbers |
| Quote | voice of user or expert | the quote large, name and role small, real quotes only |
| Team | people | same crop and light for every photo |
| Closing / ask | the end | the one action or the one sentence again, contacts as text |

Vary the rhythm: never three text slides in a row; alternate dense and calm slides; a statement or big number every 4-6 slides.

## 4. Visuals
- Every content slide has a visual that carries the point: chart, diagram, photo, product shot, map. Not decoration.
- Charts follow the dataviz skill; redraw pasted tables as charts when a pattern matters, keep a table when exact values matter.
- Diagrams: few shapes, one direction of flow, labels on the drawing.
- Images: real photos from the user first, then AI images (ai-media) marked as illustrations in factual decks. One style per deck.
- Icons: one set, one weight, one size; never emoji in a professional deck.

## 5. Motion (only when the deck is presented live)
Builds reveal one point at a time in the order of speech. Transitions: one quiet type for the whole deck (fade or a short push); a stronger one only at section dividers. Never spin, bounce or fly-in. For a sent PDF there is no motion, so every slide must read complete.

## 6. Speaker notes
For a presented deck write notes for each slide: what to say in 2-4 sentences, the transition to the next slide, and the time budget (the whole talk / number of slides). The slide holds the claim; the notes hold the explanation.

## 7. Check
- Read only titles: does the story stand?
- Squint test: on each slide, is the most important element the first thing seen?
- Same element in the same place on every slide (titles, footers, page numbers do not jump).
- Every number has a source; every chart has a title that states the finding.
- Run **slide-check** (quality-check `references/slide-check.mjs`): it renders every slide with an installed Chrome/Edge, saves a PNG per slide and measures overflow, text touching text, text under 24 px, contrast, orphans, empty bottom/right, Uzbek typing, title jumps, missing imagery, motif only on bookends, tables as evidence. Fix every `fail`; fix or justify every `warn`. Then look at every PNG yourself.
- Score with critique.md (slides criteria) and hold the **8+ gate** there: no criterion under 8 at delivery.
