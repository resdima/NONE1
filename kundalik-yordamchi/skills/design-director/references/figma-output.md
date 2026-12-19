# Designing in Figma (editable output)

When Figma is connected, a design the user will edit, hand to developers or reuse belongs in Figma, not only in HTML. Check the connection first (search tools for the Figma connector); if the user has a figma.com link, work in that file.

## When to use Figma
- App and product UI (always the first choice when connected).
- Brand identity: logo components, colour and type styles, the brand guide.
- Social and print templates the user will change text in later.
- Slides when the user works in Figma Slides.
- A website design before or beside the HTML build, when the user asks for a design file.
HTML stays the route for animated sites and anything that must run live.

## Order of work
1. Load the Figma connector's own skills if present (`figma-use`, `figma-generate-design`, `figma-generate-library`, `figma-use-slides`). They know the tool details; this file sets the design standard.
2. Start a session on the target file (`create_session`), or create a new file first. One file per project; pages: `Cover`, `Foundations`, `Components`, `Screens` (or `Brand`, `Templates`, `Slides`).
3. Look for an existing library (`get_libraries`, `search_design_system`) and use it before building new parts.
4. **Foundations first:** variables for colour (with light and dark modes), spacing, radius; text styles for the type scale; effect styles for elevation. Name them by role (`color/bg`, `color/text-muted`, `space/16`), never by value (`blue-500` only in a primitive layer).
5. **Components:** auto layout everywhere, variants for states (default, hover, pressed, disabled, loading, error), properties for text and icons, sensible resizing (fill/hug).
6. **Screens or artboards** built only from components and variables; frames at real device sizes (390x844 phone, 1440x900 desktop, 1080x1350 post).
7. Name every layer meaningfully; group screens by flow left to right with section labels.
8. Screenshot the result (`get_screenshot`) and critique it exactly like an HTML page (critique.md). Fix in Figma, re-shoot.
9. Give the user the file link and say what is in each page.

## Images in Figma
Generate realistic stills or vector illustrations with the Figma AI tools only after the user's yes (ai-media covers prompts, cost and consent). Keep image layers named and replaceable.

## Hand-off
For developers, add a short spec frame (spacing, tokens, states) or run the design:design-handoff skill; link Code Connect only when the user's codebase is present.

## When something cannot be done in Figma
If a tool call fails or a feature is missing, say exactly what failed, send feedback through the connector when it asks for it, and offer the HTML route for that piece instead of stopping.
