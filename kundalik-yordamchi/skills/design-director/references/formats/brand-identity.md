# Brand identity: logo, palette, type, guide

A brand is a small system that stays recognisable at 16 px and on a billboard. Deliver the system, not one pretty picture.

## 1. Brief (from what the user gave; ask only what cannot be found)
Name and spelling (Latin and Cyrillic if both are used), what the business does, the audience, 3 adjectives the brand should feel like and 3 it must not, competitors (look them up to avoid resemblance), where the logo will live (sign, app icon, packaging, Instagram avatar, uniform, print).

## 2. Concept
Use concepts.md: inventory the subject's world, find one true idea. Good logo ideas come from: the initial letter shaped by the craft (a needle, a leaf, a bolt), a negative-space reveal, a local pattern (Uzbek ornament, suzani, ikat, tile geometry) reduced to one clean module, or a pure wordmark with one custom letter. Avoid clichés of the industry (light bulb for ideas, globe for international, swoosh for anything).

## 3. Three directions
Each direction: name, idea in one sentence, logo sketch, palette (hex), typeface pair, one application mock (sign, cup, app icon or post). Show them on one board, recommend one. Ask which, together with any paid image generation, in one card.

## 4. Logo construction rules
- Build as **vector SVG** in code (paths, not fonts converted at runtime) or in Figma; never deliver only a raster AI image as the logo. AI images may inspire or be used in mockups, not as the master logo.
- Geometry on a simple grid; consistent stroke weights; optical corrections (circles slightly larger than squares, overshoot on round letters).
- **Lockups:** horizontal (mark + name), stacked, mark only, wordmark only.
- **Versions:** full colour, one colour dark, one colour light (reversed), and pure black for stamps/engraving.
- **Small-size test:** the mark must read at 16 px (favicon) and 48 px (app icon). If details vanish, make a simplified small version.
- **Clear space** = height of a defined element (for example the x-height of the name); **minimum size** in px and mm.
- Check it upside down, in black only, and blurred: the shape must still be distinct.
- Search the web for close look-alikes in the same industry; report what you checked.

## 5. Palette
Primary (1), secondary (1-2), accent (1), neutrals (dark, mid, light, white). Give hex, RGB, and CMYK for print (state that CMYK is an approximation and needs a printer proof), plus Pantone only if the user prints spot colours. Check text pairs against WCAG AA and list which combinations are allowed for text.

## 6. Typography
One display face (can carry character) and one text face (quiet, wide language support). Check Uzbek Latin (Oʻ oʻ Gʻ gʻ, the ʻ U+02BB and ʼ U+02BC marks) and Cyrillic (Ўў Ққ Ғғ Ҳҳ) with fonts-uzbek.md. Give the type scale and weights used.

## 7. Supporting elements
Pattern or graphic device drawn from the logo, photo style (light, colour grade, subject distance), icon style, and 3-5 tone-of-voice rules with one example sentence each.

## 8. Deliverables
- `logo/` SVG for every lockup x colour version, PNG at 512 and 1024 with transparency, favicon 32 and 16, app icon 1024 square.
- A one-page or multi-page **brand guide** (HTML page or deck or Figma file): logo and lockups, clear space, minimum size, misuse examples (stretched, recoloured, on busy photo, rotated), palette, type, pattern, photo style, voice, 3-4 applications (sign, business card, social avatar and post template, packaging or uniform).
- If Figma is connected: put the logo as components and the palette and type as variables and styles (figma-output.md).

## 9. Critique
Score with critique.md brand criteria: distinct, simple, scalable, fitting, ownable (no look-alikes), system complete.
