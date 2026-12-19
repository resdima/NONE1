# Building for 9-10 from the first draft

8 is the floor, not the goal. Aim every first draft at 9. Research on iterative AI design refinement finds a "quality ceiling effect": how much later rounds add depends strongly on how good the first version is. The GameUIAgent study found a strong negative correlation (r = -0.96) between first-draft quality and later gains, and the gains shrink quickly round by round. Repairing a weak draft through critique loops burns time and tokens and still lands lower than a strong first draft. So put the effort up front: these moves are cheap while building and expensive afterwards.

## The score-killers to prevent before the first render
These caused most lost points in real tests. Check each while writing, not after:
1. **Empty bottom or right.** Plan the layout budget (formats/slides.md 2b). The content fills 70-90% of the area.
2. **Labels crossing titles; text touching text.** Chart boxes include their labels. Give a big number at least 0.12 x its size of gap above the caption.
3. **Motif only on the cover and close.** Choose one signature element and put it on every slide (2c).
4. **No pictures.** Plan the cover picture and 1-2 picture slides in the media plan (2d).
5. **A plain table at the pivot.** The main finding gets the clearest paired visual.
6. **Orphans and suffix errors.** Titles fit one line or two balanced lines. Write "81,5 foizi", never "81,5% i" (copy.md).
7. **Small footers.** In a presented deck, source lines are 24 px or larger.

## What 9-10 needs, criterion by criterion
| Criterion | Moves that earn 9-10 | Source |
|---|---|---|
| **Concept fit** | The subject's own material carries the visuals: its place, objects and data shapes, not generic shapes. One signature visual idea runs through every slide, and the main finding is shown, not only said (for example, near versus far as two contrasting bars in the direction's colours). | concepts.md; Duarte, *slide:ology* |
| **Composition** | One focal point per slide that passes the 3-second **Glance Test**: look for 3 seconds, look away, and the point is clear. Strong scale contrast: the key number is 3-5 times the body size. Whitespace is planned; content still fills the frame. A loud/calm rhythm runs across the deck. | Duarte Glance Test |
| **Typography** | Two families. A confident display size. Balanced title breaks with no orphans. Measure of 45-75 characters. Every glyph is from the chosen face (oʻ gʻ ʼ). Emphasis uses weight or colour, not a new size. | fonts-uzbek.md; Kosslyn 2012 (discriminability) |
| **Imagery** | Real or convincingly real pictures of the subject, one style, light and colour graded toward the palette. Pictures sit where they explain something: a cover that names the place, a strip that echoes the motif. AI pictures are labelled. | ai-media; canva-output.md |
| **Copy** | Every title is an **action title**, a full-sentence takeaway. Read in order, the titles alone tell the story (horizontal logic). Each slide's body proves its title (vertical logic). No title promises more than its exhibit shows. | Consulting "horizontal / vertical logic" practice; Garner & Alley 2013 (assertion-evidence) |
| **Evidence (charts)** | **Focus beats declutter.** Highlight the one series or number that matters in the accent and grey the rest. Removing clutter helped ratings only slightly; adding focus changed what people remembered. Label the data directly, with no legend. The chart title states the finding. Each chart has a source. | Ajani, Knaflic et al. 2021 (IEEE VIS); Knaflic, *Storytelling with Data* ch. 4 |
| **Density** | **Coherence:** cut extraneous material (18 of 19 tests favoured it). **Signaling:** cues show the structure (26 of 28). **Spatial contiguity:** labels sit on the thing they name (9 of 9). Keep body text to about 30 words. | Mayer, multimedia learning principles (test counts from Mayer's own programme) |
| **Consistency** | Titles, footers and numbers keep their places. One transition. The same layout for the same kind of slide. Background tones follow a logic (dark for chapters, light for evidence) that can be stated in one sentence. | formats/slides.md |
| **Polish** | slide-check is clean. Nothing is cut or overlapping, there are no stray styles, and the finished-state render matches the animated one. | quality-check |

## A 9-level first draft, in order
1. Write the ghost deck of action titles, then read the titles alone.
2. Mark the pivot slide and design its visual first.
3. Choose the signature element and the background-tone logic.
4. Plan each slide's height budget on paper: title, visual, caption.
5. Get the pictures early, so layouts are built around real images.
6. Write the shared CSS once, safe from specificity traps, with the type scale held at 4 sizes.
7. Build. Run slide-check. Fix the fails. Look at the contact sheet.
Only then call the critic.

## Sources
- Duarte, the Glance Test: https://www.duarte.com/resources/guides-tools/the-glance-test/
- Mayer, research-based principles for multimedia instruction (test counts): https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf
- Ajani, Knaflic et al., declutter and focus (2021): https://visualcognition.psych.northwestern.edu/publications/Ajani_Declutter_2021.pdf
- Knaflic, *Storytelling with Data*, ch. 4 "Focus your audience's attention": https://www.oreilly.com/library/view/storytelling-with-data/9781119002253/c04.xhtml
- Kosslyn et al., "PowerPoint presentation flaws and failures" (2012): https://pmc.ncbi.nlm.nih.gov/articles/PMC3398435/
- Horizontal logic (titles alone tell the story): https://www.storytellingwithdata.com/blog/2013/12/horizontal-logic
- Iterative visual self-correction and diminishing returns (GameUIAgent "quality ceiling effect", vision-agent and frontend-refinement studies): https://arxiv.org/html/2603.14724, https://arxiv.org/pdf/2601.11637, https://arxiv.org/pdf/2604.05839; critique refinement: https://arxiv.org/abs/2412.16829
