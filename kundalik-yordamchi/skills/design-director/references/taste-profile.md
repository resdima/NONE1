# The user's taste profile

A good art director remembers what the client liked last time. Keep the user's preferences in one place and read them before proposing directions, so the user never has to repeat "I don't like purple" or "make it calmer".

## Where it lives
- **In a project folder (Claude Code, Cowork):** a file `dizayn-didi.md` at the project root, or in the user's home `.claude` folder when it should apply to all projects. Create it the first time the user expresses a preference.
- **With persistent memory available:** save each preference as a memory instead (one fact per memory, type `user` or `feedback`), and still mention it in the profile file if one exists.
- **In a chat without files or memory:** at the start of design work, briefly restate preferences the user gave earlier in the conversation.

## What goes in
```markdown
# Dizayn didi (taste profile)
Updated: 2026-12-04

## Likes
- Dark grounds with one warm accent (said about the energy site, 2026-11)
- Big bold headlines, few words
## Dislikes
- Purple gradients, cartoon 3D, emoji icons
- Too much text on slides
## Brands / references they admire
- (site or brand) — what they liked about it
## Fixed facts
- Their brand colours: #0B3D2E, #F2B705; font: Onest
- Language: Uzbek Latin first, Russian second
## Past choices
- 2026-11 electricity site: chose direction "Night lights" over "Control room"
```
Write only what the user actually said or chose, with a date and the project, never guesses. Keep it under ~40 lines; merge duplicates.

## How to use it
- Before step 2 (directions): read it. At least one direction must fit the stated likes; none may use a stated dislike. Say in one line which preferences you applied.
- When the user reacts ("yoqmadi", "zo'r", "bu rang emas"), turn the reaction into a concrete rule ("dislikes: neon green accents") and update the profile in the same turn. Tell the user in one short line that you noted it.
- When the brief contradicts the profile (a client brand that is purple), the brief wins for that project; do not overwrite the profile.
- Never store personal data beyond design preferences.
