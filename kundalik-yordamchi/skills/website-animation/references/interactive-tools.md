# Interactive tools, phone layouts and source fidelity (lessons from a finished project)

Learned on a research site with three 3D line models and a simulator ("send questions, run the clock, see replies"), reviewed by the user on a real phone. Each item is a bug the user had to point out once; prevent it.

## Simulator / tool pattern
- Keep state in one plain object per tool (`{day, started, playing, items[]}`), pure step functions (`send`, `advance(days)`, `reply`), and one render function per tool that rebuilds its HTML from state.
- On re-render, **move the live canvas element** into the new markup instead of recreating it (no flicker, no lost WebGL context), and **keep the scroll position** of any scrolling container you replace.
- Every process must reach an end state. A queue that can stall forever (questions stuck at "ministers") reads as a bug; add the next step or an example outcome, labelled as simulation.
- Ship a small self-test engine with the tool (10-30 checks of the rules: escalation days, final states, status names) and a debug hook (`window.__s = {act, setLang, setTheme, runTests}`) so checks run headless before every delivery.
- Use exactly the status names of the user's document (for example Confirmed / Conditional / Insufficient data / Not ready) everywhere: tool, cards, legends, slides, videos.

## Phone (design these before building)
- **Full-screen button (⤢) on every 3D view**: fixed overlay 100vw x 100dvh, close button, Esc, "turn your phone sideways" tip in portrait. In landscape the full labels can show.
- **Focus mode for "Play"**: when the visitor starts a process, open the whole tool (counter, controls, timeline, 3D, items) as one fixed screen that fits without scrolling: CSS grid/flex, the 3D takes the remaining height (`flex:1; min-height:0`), the list is compact.
- **Compact rows in focus mode on phones**: 2x2 chips (letter, short name, current stage); drop secondary buttons (+1 day, +7 days) and keep Play/Pause, Reset, Close in one row; show reply buttons only when paused.
- **Tall 3D panels need their own camera**: when height/width > 0.9, rotate the camera (yaw about -1.1, pitch about 0.7) so a long board runs diagonally and fills the panel; raise the fit bounds to include label heights so top labels are not cut.
- **Sticky 3D under the nav**: measure the nav height into a CSS variable with a ResizeObserver (`--navh`) and use `top: calc(var(--navh) + 8px)`; nav height changes on phones.
- **Menus**: one row of logo + language/theme, one horizontally scrollable row of pages (`flex: none` on links, centre the active one).
- **Before/after on phones**: one card per item with the question on top and two columns below (before | now); highlight changed items. Two separate full cards stacked are unreadable.
- **Long status words** ("Insufficient data") break pills: allow two lines or shorten consistently.
- Test at 384 x 718 (a real phone inside the Claude app wrapper), 390, 720, 1280, 1366 x 768 and 1440, light and dark, every language.

- Bar or month charts that are also buttons: 12 columns on a 390 px phone are ~28 px wide, under the 44 px thumb rule; use two rows of six, and put the value on each bar.

## Labels and recording
- Label collision avoidance that pushes labels every frame makes them **jump** when the camera moves. For video recording or slow camera moves, switch it off and lay labels out once; in live pages, place labels by priority and hide the loser instead of sliding it.
- Labels that come and go between frames read as flicker in a video; draw overlays for video in a separate stable layer.

## Source check before every delivery
- List every number, date, status and name shown on the site, slides and videos, and compare each against the user's **latest** final document (ask which file is final when two versions exist).
- Keep a running issues list in the reply when the user wants to collect fixes for later; never fix silently what the user asked to hold.
- Known trap: a status taken from an earlier draft (for example "Not ready" where the final paper says "not verified" = Insufficient data) survives in the 3D model, the slide and the video at once. Search all three.

## Publishing traps (claude.ai artifacts)
- A **public** artifact cannot be republished from a session without network access; the user must unshare it, you publish, they share it again. Tell the user before they put the URL on QR codes, and prefer hosting that the user controls (delivery.md).
- Before replacing an online file, compare its hash with your last copy: someone may have edited it in the page editor.
