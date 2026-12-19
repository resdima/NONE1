# Video brief (for tools Claude cannot drive, like Higgsfield)

When a video tool is connected read-only, do every step except pressing "generate", and hand the user one short, copy-ready brief.

## Before writing
1. `balance`: if credits are 0, say so in one line at the top of the brief ("top up first").
2. `models_list` with type `video`, then `models_get` for the chosen model, so settings match what it actually accepts (durations, aspect ratios, start-image support).
3. Choose start frames: reuse the stills generated for the page so the video matches its style. Send those image files to the user (SendUserFile) so they can upload them as the start image.

## Brief format (one block per video, in the user's language around English prompts)

```
Video 1 · Hero loop  →  slot: hero (loop)
Model: Seedance 2.5 · Mode: image to video (start image: hero.webp)
Aspect 16:9 · Duration 8 s · Resolution 720p · Audio off
Prompt: Slow, steady push-in over a dark river valley at night; thin mist drifts across the water,
faint warm light pulses travel along the power cables toward the far town, stars static, calm,
seamless loop with first and last frame matching, no cuts, no text, no logos, no people.
Phone version: same, 9:16, crop on the nearest tower.
```

Keep it to what the user must type or pick. One video per block, at most three videos per page, most important first.

## After the user generates
- When the user says the videos are done, call `show_generations` (type `video`), match them to the brief by time and prompt, and show the user which result goes into which slot.
- Downloading the result URL may be blocked by the workspace network. If it is, ask the user to download the MP4 and attach it; do not try other routes.
- Encode and place it with design-director's `video-slots.md`, then re-run quality-check.
