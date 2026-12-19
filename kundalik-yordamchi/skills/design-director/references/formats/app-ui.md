# App and product UI (mobile, web app, dashboard)

An app screen is judged by whether someone can do the task without thinking, then by whether it feels crafted. Concept matters less than clarity; taste shows in hierarchy, spacing, states and detail.

## 1. Brief
Who uses it, the 1-3 core tasks, the platform (iOS, Android, web, Telegram mini app), existing brand or design system (use it if present: search the codebase or Figma libraries first), and the data each screen shows. Write user flows for the core tasks as numbered steps before drawing.

## 2. Screens list
List every screen a real product needs for the core flow, including the unglamorous ones: onboarding (max 3 steps, skippable), sign in, empty state, loading (skeletons), error, success, settings, search with no results, offline. A designer who only draws the happy path is not done.

## 3. Platform rules
- **iOS:** follow Human Interface Guidelines: bottom tab bar (3-5 items), large titles, the system font (SF) in native apps; in prototypes a close Google substitute (Inter Tight / Inter are acceptable here as the dense-UI exception in fonts-uzbek.md), 44 pt touch targets, safe areas, swipe-back.
- **Android:** Material 3: navigation bar, FAB only for the one primary action, 48 dp targets, dynamic colour optional.
- **Web app / dashboard:** left sidebar or top nav, 12-column content, tables with sticky header, filters above data, the key figures and the main chart in the first screen (newspaper graphics-desk standard).
- **Telegram mini app:** respect Telegram theme colours, main button at the bottom, no own top nav bar duplication.

## 4. Design system (tokens first)
Colour tokens with roles (bg, surface, surface-2, text, text-muted, border, primary, primary-text, success, warning, danger) in light **and** dark; spacing 4/8 scale; radius scale (for example 6/12/20); type scale (4-5 sizes: 12-13 caption, 15-16 body, 17-20 headline, 28-34 title); elevation (2-3 levels); motion tokens (150 ms micro, 250 ms screen, ease-out). Components: button (primary, secondary, ghost, destructive; default, hover, pressed, disabled, loading), input (empty, focused, filled, error, disabled), card, list row, tab bar, top bar, sheet, dialog, toast, chip, avatar, badge, toggle, empty state.

## 5. Screen craft
- One primary action per screen, visually dominant, reachable by thumb (bottom third on phones).
- Real content, not lorem ipsum: realistic Uzbek names, sums in so'm with thin-space grouping (1 250 000 so'm), dates in local format (4-dekabr, 2026).
- Hierarchy by size and weight before colour; muted text only for secondary info and still AA contrast.
- Alignment: a single left edge per screen; consistent row heights; icons from one set and one weight.
- Numbers in tables tabular and right-aligned.
- Every list has empty, loading, error and long-content versions.

## 6. Usability rules to check every screen against
**Nielsen's 10 heuristics** (Nielsen Norman Group): visibility of system status · match with the real world (user's words, local formats) · user control and freedom (undo, back, cancel) · consistency and standards · error prevention · recognition rather than recall · flexibility and efficiency (shortcuts for experts) · aesthetic and minimalist design · help users recognise, diagnose and recover from errors · help and documentation.
**Laws of UX** (lawsofux.com) that most often decide a layout:
- Fitts: important targets big and close to the thumb or cursor; destructive actions away from frequent ones.
- Hick: fewer choices per step; group, hide advanced options, recommend a default.
- Jakob: people expect your app to work like the apps they already use (Telegram, Click, Payme, Uzum in Uzbekistan); break conventions only with a reason.
- Miller / chunking: card numbers, phone numbers and codes in groups (+998 90 123 45 67).
- Doherty: respond within ~400 ms; show skeletons or progress beyond that.
- Peak-end: design the success screen and the end of a flow with care.
- Aesthetic-usability: beauty buys forgiveness for small problems only.
- Proximity and common region: related controls grouped, unrelated ones separated by space, not by boxes everywhere.
**Accessibility (WCAG 2.2 AA, the current requirement):** text contrast 4.5:1 (3:1 large), UI parts and focus 3:1; target size at least 24x24 CSS px (2.5.8), and 44 px on touch as good practice; focus visible and not hidden under sticky bars (2.4.11); no drag-only actions (2.5.7, give a tap alternative); no re-entering data already given in the same flow (3.3.7); sign-in without cognitive tests such as puzzles (3.3.8); help in a consistent place (3.2.6). For audits use the design:accessibility-review skill if enabled.

## 7. Output route
- **Figma connected:** build screens in Figma with auto layout, components and variables (figma-output.md). Best for a design the user will hand to developers.
- **Otherwise or additionally:** a clickable HTML prototype: phone frames side by side for the flow, or one interactive phone that navigates between screens. Mark sample data once.
- **For developers:** `design.tokens.json` (color.md) + DESIGN.md; the design:design-handoff skill (if enabled) writes specs; design:accessibility-review audits.
- **Before building:** for a new product, a short usability test plan (5 users, the core tasks, what success looks like) via the design:user-research skill if enabled.

## 8. Check
Walk each core task screen by screen as a first-time user against the heuristics above; count taps; check targets ≥44 px, contrast, dark mode, the longest realistic text (Uzbek words run long: "Roʻyxatdan oʻtish"), and Russian translation length if the app is bilingual. Score with critique.md (app criteria).
