# Infographics, explainers and maps

An infographic answers one question so clearly that a reader can repeat the answer after one look. It is journalism with pictures: the data must be true, the source shown, and the design must not distort.

## 1. Find the one takeaway
Write the headline as the finding ("Toshkentda havo ifloslanishi qishda 3 baravar oshadi"), then a one-line subhead with scope and period. If the data does not support one clear finding, say so and pick a different angle rather than decorating noise.

## 2. Data first
- Get the data with sources (sourced-research); keep a table of every number, its source, date and unit.
- Recompute every total, percentage and change in code (quality-check). Round consistently.
- Note what the data does not show (gaps, estimates, different methods across years).

## 3. Choose the form by the question (use the dataviz skill for chart details)
| Question | Form |
|---|---|
| How much compared? | bar chart (sorted), dot plot |
| How it changed over time? | line chart, slope chart for two points |
| Parts of a whole? | stacked bar, waffle; pie only for 2-3 parts |
| Where? | map: choropleth with normalised values (per capita, %), proportional symbols for counts |
| How it works / what happens in order? | step diagram, flow, annotated illustration |
| How big really? | scale comparison with a familiar object (football fields, Chorsu bazaar, a metro car) |
| Relationships? | scatter with labelled outliers |
Never: 3D charts, truncated bar axes, dual axes that invent correlations, area-scaled icons that exaggerate.

## 4. Layout
- Reading path: headline → key number or main chart → 2-4 supporting points → method and source line.
- One accent colour for the story element; everything else neutral grey tints.
- Direct labels on the chart instead of legends; annotations that say what to notice ("Ramazon oyida eng past").
- Icons only as navigation aids, from one set; illustrations where they explain a mechanism.
- Sizes: social carousel (1080x1350 each card, one point per card), long vertical web graphic (max 1200 px wide, mobile-first), poster (A2/A3), slide (formats/slides.md).

## 5. Maps
Use correct, current borders and names as used officially in the region; label regions in the reader's language (Uzbek Latin names: Qoraqalpogʻiston, Fargʻona); normalise values; include a scale or note when scale matters; credit the base map source; mark illustrative maps as illustrations. For interactive maps on the web, follow website-animation.

## 6. Interactive (web)
Static first: the main finding visible without interaction. Then tooltips, filters, scroll-driven steps (pinned chart with text steps changing it). Keep the data in a separate JSON file when large.

## 7. Check
Every number matches the table; the source line is present; the headline is supported by the chart; colour-blind safe (do not rely on red/green alone); readable at the target size (phone width or 25% for posters).
