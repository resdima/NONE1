# Starter: interactive-tool

**Use when** the visitor should try something, not just read: a simulator, calculator, configurator, process or rule explainer, a "what happens if" game. Inputs → the system answers at once → Play runs the process to a clear end state.

**Measured** (audit.mjs, Lighthouse mobile): 100 / 100 / 100 / 100; TBT ~35 ms; INP 64 ms (4x CPU). Self-tests 10/10; on a 390 px phone, focus mode fits one screen with no scrolling.

## What the engine does (keep)
- **Model / view split.** `init`, `advance`, `statusOf` are pure: a step returns a new state; `render()` rebuilds results from state; the canvas element is never recreated (no flicker, no lost context).
- **Every run ends.** `advance` sets `over` (full, empty, out of time); the end message says what happened and why. Play after the end restarts.
- **Self-tests** in `runTests()`, shown in the page (`<details>`) and callable headless: `window.__s.runTests()`. Add one test per rule from the user's document, using the document's exact status names (`STATUS`).
- **Focus mode on phones.** Play on a narrow screen pins the whole tool to `100dvh` (inputs in two columns, results 2×2, secondary buttons hidden) so nothing needs scrolling while it runs; ✕ or Esc closes it and returns focus to Play.
- **⤢** shows the picture full screen; the canvas resizes after the change via ResizeObserver.
- Results in `aria-live="polite"`, end message `role="status"`, range inputs 44 px tall with visible labels and live `<output>` values; colours with names, never colour alone.

## What to replace
- **Language:** the copy, `alt`, `aria-label`, form and status messages and the strings inside the scripts are in Uzbek. For another language translate all of them, set `<html lang>` and `og:locale` (the audit flags Uzbek words left in a non-Uzbek page).
- The sample reservoir model (inflow, outflow, capacity) with the user's rules; keep the functions pure and the names of states exactly as the source document has them; cite the source under the tool.
- The canvas drawing in `draw()`; inputs, units, ranges, defaults; all `REPLACE_` copy; tokens and fonts.
- Icons: `node ../../../scripts/make-icons.mjs favicon.svg --bg "#hex"`.

## Do not
- Mutate state inside `render()` or recreate the canvas on every step.
- Leave a run that never ends, or present simulated numbers as measurements.
