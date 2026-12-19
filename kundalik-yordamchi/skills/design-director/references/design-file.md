# DESIGN.md: the project's design memory

The taste profile remembers the person; DESIGN.md remembers the project. Without it every later edit drifts: a new section gets another grey, another radius, another font weight. Write it when the direction is chosen (workflow step 3) and read it before every later change to the same project.

## Where
- Project folder (Claude Code, Cowork): `DESIGN.md` at the project root, with `design.tokens.json` beside it (color.md).
- Artifact or single HTML page: the same content as the comment block at the top of `<style>` (short form), and the full file next to the page when files can be published.
- Figma: a `Foundations` page holding the same values as variables and styles; DESIGN.md links the file.
- Before writing a new one, look for an existing DESIGN.md, a tokens file, CSS variables or a Figma library. Existing work is not greenfield: extend it, do not replace it silently.

## Template
```markdown
# DESIGN — <project>
Updated: 2026-12-04 · Direction: "<name>" (chosen 2026-12-03)

## Idea
One sentence. Signature moment: one sentence.

## Voice
3 adjectives it is / 3 it is not. Copy register (siz / sen), language order (uz-Latn, ru).

## Colour (OKLCH + hex)
| role | light | dark | use |
|---|---|---|---|
| bg | oklch(.98 .01 80) #fbf8f2 | oklch(.17 .012 80) #1d1a15 | page ground |
| text | ... | ... | body text |
| primary | ... | ... | main action, key line |
| accent | ... | ... | only the one thing that matters |
Allowed text pairs: ...

## Type
Display: <family weight> · Text: <family weight> · Scale: 72/40/18/14 · Leading: 1.0 display, 1.55 body
Uzbek glyph check: passed (date)

## Space, grid, shape
Grid 12/4 cols, gutter 24, max 1280 · Space scale 4,8,12,16,24,32,48,64,96,128 · Radius 6/14/28 · Shadows: none, surfaces step in lightness

## Motion
Durations 150/300/800 ms · Easing expo.out entrances, power2.inOut camera · One loud move per screen · Reduced motion: end states

## Components
Button, card, nav, ... with their states; link to code or Figma.

## Imagery
Style, light, colour grade, source (own photos / AI model / illustration), credit line.

## Decisions log
- 2026-12-03 chose "Night lights"; rejected "Control room" (too technical for the audience)
- 2026-12-04 user: headline larger, less text on hero

## Do not
Project-specific bans (for example: no green except for growth data).
```

## Rules
- Update it in the same turn as any change to tokens, type or components, and add one line to the decisions log.
- Never overwrite it silently; when regenerating, keep the decisions log and tell the user what changed.
- Keep it under ~120 lines; details live in code or Figma, DESIGN.md holds the decisions.
