# Fonts for Uzbek (Latin and Cyrillic) and Russian

Many beautiful fonts break on Uzbek: the oʻ/gʻ mark falls back to another font, or Cyrillic Ў, Қ, Ғ, Ҳ render in a system font. Check every typeface before using it in Uzbek or Russian text.

## The characters
- **Uzbek Latin:** Oʻ oʻ Gʻ gʻ use the turned comma **ʻ U+02BB**; the tutuq belgisi (sur'at → surʼat) uses **ʼ U+02BC**. Also Sh sh, Ch ch, Ng ng (plain letters).
- If a font lacks U+02BB, use the typographic left quote **‘ U+2018** (looks almost the same). Never use the backtick ` or a straight ' in display type.
- **Uzbek Cyrillic:** Ўў Ққ Ғғ Ҳҳ (cyrillic-ext subset on Google Fonts) plus standard Russian Cyrillic.
- **Russian:** standard Cyrillic (cyrillic subset).
- Test strings: `Oʻzbekiston gʻalabasi — surʼat, choʻqqi, Gʻijduvon` and `Ўзбекистон Ғалаба Қўқон Ҳамза ёзги шаҳар`.

## Google Fonts tested for Uzbek (rendered in a browser, December 2026)
Google's "cyrillic-ext" label is **not** enough: Manrope, Sofia Sans and Wix Madefor carry it but have no Қ Ғ Ҳ. These lists come from rendering ʻ ʼ Ў Қ Ғ Ҳ in each font.

**Full support (Uzbek Latin with ʻ ʼ, and Uzbek Cyrillic) — first choice**
- Sans: Inter, Inter Tight, Montserrat, Onest, Commissioner, IBM Plex Sans, Fira Sans, Roboto Flex, Noto Sans, Noto Sans Display, Mulish, Nunito, Raleway, Exo 2, Ysabeau, Arimo
- Display: Oswald (condensed), Tektur (techno), Montserrat 800-900, Exo 2 800
- Serif: Lora, Merriweather, Source Serif 4, Spectral, Alegreya, Noto Serif, IBM Plex Serif, Cormorant, Cormorant Garamond, Tinos
- Mono: IBM Plex Mono

**All Cyrillic letters, but no ʻ (type ‘ U+2018 instead)**
Golos Text, Geologica, Roboto, Roboto Condensed, Roboto Slab, Roboto Mono, PT Sans, PT Serif, Open Sans, Ubuntu, Arsenal, Caveat, Pacifico

**No Uzbek Cyrillic letters (Қ Ғ Ҳ missing) — Latin Uzbek and Russian only**
Has ʻ: Unbounded, Playfair Display. Needs ‘: Manrope, Rubik (no Ҳ), Literata (no Ҳ), Sofia Sans, Wix Madefor Display/Text, Prata, Yeseva One, Oranienbaum, Kurale, Gabriela, JetBrains Mono, Martian Mono, Lobster, Philosopher, Comfortaa, Jost, Russo One, Tenor Sans

**Latin only (no Cyrillic at all)**
Has ʻ: Space Grotesk. Needs ‘: Fraunces, Archivo, Figtree, DM Sans, Outfit, Sora, Instrument Sans, Bebas Neue, Plus Jakarta Sans

Fonts get updated; for a font not listed, or before a brand commits to one, run the glyph check below.

## Avoid the AI defaults
Inter, Roboto, Open Sans, Arial and system fonts are what every generated page uses; Anthropic's own design guidance tells agents to avoid them, and models drift to new defaults (Space Grotesk, Manrope, Montserrat) the same way. Rules:
- Pick type from the subject (concepts.md), not from habit. The display face carries character; the text face stays quiet.
- Inter, Roboto, Open Sans and Montserrat only for dense app UI, data tables or when the brand already uses them; never as the display face of a site, deck, poster or brand.
- **Anti-convergence:** keep a line in the project DESIGN.md with the fonts used; across projects, check the taste profile and do not reuse the last project's pair unless the user asked for continuity.
- Use weight and size contrast boldly: display 700-900 against text 400; size jumps of 3x or more between display and body.

## Proven pairings for Uzbek work (all fully supported, none of them a default)
| Mood | Display | Text |
|---|---|---|
| Modern, clean, tech | Onest 700-800 | Commissioner |
| Friendly, local business | Nunito 800-900 | Mulish |
| Editorial, serious, culture | Source Serif 4 or Lora 600 | Fira Sans |
| Premium, elegant | Cormorant Garamond 600 | Commissioner 300-400 |
| Bold poster, sport, youth | Oswald 600-700 | Exo 2 |
| Government, official, data | IBM Plex Sans 600 | IBM Plex Sans / Plex Mono |
| Engineering, techno | Tektur 700 | IBM Plex Sans |
| Warm, literary, heritage | Alegreya 700 | Alegreya / Fira Sans |
| Soft, feminine, wellness | Ysabeau 600 | Ysabeau |
| Literary, refined serif text | Spectral 600 | Spectral |
| Dense UI or dashboard (exception) | Inter Tight 600 | Inter |

## Loading
Request the subsets you need: `https://fonts.googleapis.com/css2?family=Onest:wght@500;700;800&family=Commissioner:wght@400;600&display=swap` (Google serves cyrillic-ext automatically by unicode-range when the page contains those letters). Always give a fallback stack: `"Commissioner", "Segoe UI", Roboto, Arial, sans-serif` (system fonts as fallback only).

## Glyph check (run in the page or in quality-check's browser)
```js
// returns the characters that fall back to another font
function missingGlyphs(family, chars = "ʻʼЎўҚқҒғҲҳ") {
  const c = document.createElement("canvas").getContext("2d"), out = [];
  for (const ch of chars) {
    c.font = `64px "${family}", monospace`; const a = c.measureText(ch).width;
    c.font = `64px "${family}", serif`;     const b = c.measureText(ch).width;
    if (a !== b) out.push(ch);   // width depends on the fallback → glyph missing
  }
  return out;
}
await document.fonts.load('64px "Onest"', "ʻʼЎўҚқҒғҲҳ");   // make sure the font file is loaded first
missingGlyphs("Onest");   // [] means all present (the font must be linked in the page)
```
Any missing character: switch the font, or replace ʻ with ‘ for that font only.

## Text rules for Uzbek layouts
- Uzbek words are long ("Roʻyxatdan oʻtish", "Foydalanuvchilar"): leave 20-30% more width than English mockups; test buttons and tabs with the longest label.
- Hyphenation: `hyphens: auto` has no Uzbek dictionary in most browsers; avoid justified text, use `text-wrap: balance` on headings and `overflow-wrap: anywhere` only as a last resort.
- Numbers: thousands with a thin or normal space (1 250 000), decimal comma (3,5 %), currency after the number (so'm / soʻm).
- Dates: 4-dekabr 2026-yil, or 04.12.2026.
- Bilingual pages (uz/ru): the same typeface for both scripts so the brand stays one.
