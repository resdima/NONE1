# Icon sets and illustration systems

Mixed icon styles and inconsistent AI illustrations are the fastest way to look cheap. Treat icons and illustrations as a system with rules, like a typeface.

## Icons
**Use an existing open set first** when it fits the voice, and stick to one: Lucide, Phosphor, Tabler, Material Symbols, Heroicons (check each licence; most are MIT/ISC/Apache). Load only the icons used, as inline SVG.

**Draw a custom set** when the brand needs character or the subject has no ready icons (local objects: tandir, doʻppi, paxta, choynak, samsa):
- Grid: 24x24 with 2 px padding (live area 20x20); keylines for circle, square, portrait and landscape rectangles so shapes look equally heavy.
- One stroke width (1.5 or 2 px at 24), one cap and join style (round or square, everywhere), one corner radius.
- Optical balance: circles slightly larger than squares; diagonal strokes slightly thinner looking — adjust by eye.
- Metaphor from the subject; one idea per icon; no text inside icons.
- Variants: outline and filled (filled = active state), 16/20/24 sizes with simplified details at 16.
- Deliver clean SVG (no transforms, no hidden layers, `currentColor` for fill/stroke so CSS colours them), a sprite or React components, and a contact sheet.
- Test: all icons side by side at 24 and 16 px, in light and dark; any that looks heavier, lighter or of another family gets redrawn.

## Illustration system
Decide and write down in DESIGN.md:
- **Style**: flat shapes / line / textured hand-made / isometric / 3D clay / editorial collage — one, chosen from the subject and the voice.
- **Palette**: a limited set from the brand (4-6 colours plus tints), never free colours per image.
- **Line and shape language**: stroke weight or none, corner roundness, level of detail, how people are drawn (proportions, faces or no faces, diverse and local, clothing that matches the real audience).
- **Light and texture**: flat, one soft shadow, grain or none.
- **Composition rules**: how much negative space, where text goes.

## Keeping AI illustrations consistent (ai-media)
- Write one **style prompt block** (style, palette in hex, line, light, texture, what to avoid) and reuse it word for word for every image in the series; change only the subject sentence.
- Generate a **style reference** first and get the user's approval; use it as the reference/start image for the rest where the tool supports it.
- Keep the same aspect ratios and the same subject distance within a series.
- Review the set side by side; regenerate outliers rather than accepting "close enough".
- Hands, text and logos inside AI images are unreliable: add text and logos in layout, never inside the generated image.
- Factual work: mark AI illustrations as illustrations; never as photos.

## Cultural motifs
When using Uzbek ornament (islimiy, girih, suzani, ikat/abr), follow culture-uzbek.md: verified sources, reinterpretation rather than copying, meaning respected.
