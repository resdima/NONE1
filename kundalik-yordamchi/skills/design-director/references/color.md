# Colour system: OKLCH, tinted neutrals, dark mode, tokens

## Why OKLCH
In OKLCH (`oklch(L C H)`: lightness 0-1, chroma 0-~0.37, hue 0-360) colours with the same L look equally bright whatever the hue. HSL does not do this: a "50% lightness" yellow and blue differ wildly. So build scales and themes in OKLCH. Browser support is broad in current browsers; keep a hex fallback only for very old targets. Figma does not edit OKLCH natively yet: give hex next to every OKLCH value for Figma, Canva and print.

## Build a palette from the subject
1. Pick the **brand hue** from the subject's real colour (concepts.md): sodium lamp ~65, glacier ~230, cotton field green ~140, Samarkand tile blue ~250, pomegranate ~20.
2. **Primary scale** (for UI): fix H, step L by hand, not linearly — tighter in the middle, wider at the ends. Starting table (adjust by eye):
   | step | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
   |---|---|---|---|---|---|---|---|---|---|---|---|
   | L | .97 | .94 | .88 | .80 | .71 | .63 | .55 | .47 | .39 | .30 | .22 |
   Chroma peaks around 400-600 and falls at both ends (very light and very dark colours cannot hold high chroma; out-of-gamut values get clipped).
3. **Tinted neutrals**: never pure grey or pure black. Use the brand hue with chroma 0.005-0.02 for backgrounds, surfaces, borders and text (`oklch(0.18 0.012 250)` instead of `#111`).
4. **Accent**: one colour far from the brand hue (complementary ±150-180 or a sharp warm against a cool ground), used only for what matters.
5. **Semantic colours**: success ~145, warning ~80, danger ~25, info ~240, each at L ~0.55-0.65 for text-on-light use and checked for contrast.
6. Derived shades in CSS: `color-mix(in oklch, var(--brand) 80%, white)` or relative colour `oklch(from var(--brand) calc(l + .1) c h)`.

## Dark mode
Not an inversion. Same hues; ground at L 0.14-0.20 with slight chroma; surfaces step up in L (+0.03 per level) instead of shadows; text at L ~0.93, not pure white; reduce accent chroma slightly so it does not glow; re-check every contrast pair.

## Contrast (the rule that ships)
WCAG 2.2 AA stays the requirement: 4.5:1 body text, 3:1 large text (≥24 px or ≥18.7 px bold) and UI parts/focus rings. APCA is not part of an adopted standard (WCAG 3 has no settled contrast method yet): use it at most as an extra signal, never instead of WCAG 2.2. List allowed text/background pairs in the design system.

## Tokens: the exchange format
The Design Tokens Community Group published its first stable format, 2025.10 (a community specification, not a W3C Recommendation). Deliver tokens as `design.tokens.json` for developers:
```json
{
  "color": {
    "$type": "color",
    "brand": { "500": { "$value": { "colorSpace": "oklch", "components": [0.63, 0.15, 250], "hex": "#3b7fd6" } } },
    "neutral": {
      "50":  { "$value": { "colorSpace": "oklch", "components": [0.98, 0.006, 250], "hex": "#f7f9fc" } },
      "900": { "$value": { "colorSpace": "oklch", "components": [0.22, 0.015, 250], "hex": "#1a1f27" } }
    },
    "bg":    { "$value": "{color.neutral.50}" },
    "text":  { "$value": "{color.neutral.900}" }
  },
  "space": { "$type": "dimension", "4": { "$value": { "value": 16, "unit": "px" } } },
  "duration": { "$type": "duration", "fast": { "$value": { "value": 150, "unit": "ms" } } }
}
```
Two layers: primitives (`color.brand.500`) and semantic roles (`color.bg`, `color.text-muted`, `color.primary`) that alias primitives; light and dark as two sets of the semantic layer. The same names go into CSS variables, Figma variables and DESIGN.md, so all three match. When unsure of a detail of the format, check designtokens.org.
