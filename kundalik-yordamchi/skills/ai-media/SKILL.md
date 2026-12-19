---
name: ai-media
description: Adds AI-generated images and video to the user's work - realistic pictures and vector illustrations made through the Figma connector's AI models, and ready-to-use prompts for Higgsfield video - then embeds the results in websites and pages. Use when the user wants realistic visuals, photos, renders, illustrations, icons or video for a site, deck or post ("make an image", "realistic photo", "I need a video", "write a prompt", "rasm yarat", "video kerak", "prompt yoz"), mentions Figma AI, Weave or Higgsfield, or when the website-animation skill needs visuals that code alone cannot draw.
---

# AI images and video

Code draws stylised shapes well; AI models draw realistic pictures. Combine them: generate only the pictures the page really needs, and never spend the user's credits without asking.

## 1. See what is connected

Search the tools for `Figma` and `Higgsfield` before promising anything.

| Connector | Can do from here | Cannot do from here |
|---|---|---|
| Figma | `generate_image` (raster), `generate_vector_illustration` (logo, icon, flat illustration), Weave models via `weave_find_model` + `weave_run_model` (video models such as Veo, once the user links Weave to Figma) | Free generation: every call uses Figma AI credits |
| Higgsfield | `models_list`, `models_get`, `show_generations` (finished results and URLs), `balance` | Generating anything; uploading files |

If neither is connected, write prompts (step 3) for the user to run elsewhere, and offer to connect Figma.

## 2. Ask before spending

Every Figma generation is paid. Before the first call in a task, tell the user in one message: what will be generated, how many pictures, which model, and that it uses Figma AI credits. Wait for a clear yes. One yes covers the batch named, not later extra pictures. Check Higgsfield credits with `balance` before suggesting a Higgsfield plan; 0 credits means the user must top up on higgsfield.ai first.

## 3. Write the prompt

Use the recipe in `references/prompts.md`: subject, setting and background, camera and framing, light, style, composition notes for where text will sit, and exclusions (no text, no logos, no watermark). For a set of pictures, keep one shared style line so they match.

Model choice:
- Figma raster: `gpt-image-2.5-flare` (default, balanced), `gpt-image-2.5-sunburst` (when detail matters most), `gemini-3.1-flash-image` (fast), `gemini-3.1-flash-lite-image` (cheapest drafts).
- Figma vector: `kind: "icon"` for small marks, `kind: "illustration"` for scenes.
- Higgsfield video: read `models_list` (type video) first because the catalogue changes. Typical picks: Seedance (general text or image to video), Cinema Studio (cinematic camera work), MAGI-2 (lower cost, native audio), Minimax Hailuo (natural physics).

## 4. Generate in Figma

1. Find or create an editable file (`create_new_file` if none), then `create_session` with its file key and pass the session id on every file call.
2. Call `generate_image` with the prompt, width and height (max 2048; aspect is approximate).
3. Get the full image file. The workspace network usually refuses `figma.com` downloads, so use Figma's own inline route designed for sandboxes: call `get_screenshot` on the returned node with `enableBase64Response: true`, `contentsOnly: true` and `maxDimension: 1600` (or the image's size). The result shows the full image and a line `[Image source: /tmp/claude-tool-results/...png]`; copy that file into the project and convert it (see `references/embed.md`). Try the plain curl only if the session's network allows figma.com. If both fail, ask the user to export from Figma and attach it.
4. Look at the result before using it. If it is wrong, explain why and ask before a second paid attempt.
5. Test the download route on the first image before generating the rest, so no credits are spent on images that cannot be retrieved.

### Weave video (Figma's AI app, generates video directly)
1. `weave_find_model` with a model name to see options and approximate costs. Proven picks for image-to-video: Veo 3.1 Image to Video (~90 credits, most realistic), Kling 3 (~82, strong camera moves), Runway Gen-4.5 (~70), Runway Gen-4 Turbo (~30, cheap test), Seedance 2.5 (~280). If it says Weave is not linked, give the user the link it returns; re-check when the user says it is linked (it can change during the chat).
2. Start frame: pass the `image.url` that `generate_image` returned (an https Figma asset URL, valid 7 days) straight into the model's image input. No upload needed.
3. Call `weave_run_model` once **without** `acknowledgedCost`: it only quotes and spends nothing. Quote every planned video first.
4. Show the exact costs in one structured Approve/Cancel question (AskUserQuestion) covering the batch. Every run needs this, reruns included; an earlier free-text "yes" does not count.
5. Run in priority order (the most important video first), because the balance cannot be read in advance. "Insufficient credits" means nothing was charged: tell the user which videos ran, which did not, and that topping up Weave credits lets you finish.
6. Poll `weave_get_model_run_output` (renders take about 2-3 minutes; wait with `sleep` between polls).
7. Download the output. The workspace network often refuses `blobs.figma.com`: then give the user the output as a clickable link (valid 7 days), ask them to download and attach the MP4, and mention that adding `blobs.figma.com` and `www.figma.com` under claude.ai Settings > Capabilities (where their plan allows) lets you fetch media yourself next time. Weave runs started this way are not saved into Figma files, so tell the user the link is where the video lives.

## 5. Higgsfield workflow

The connector cannot generate, so do everything else yourself and hand over a copy-ready brief: follow `references/video-brief.md` (check balance, read the model's real settings, reuse the page's stills as start frames, send those files, write one block per video). Build the page with working still posters in the video slots meanwhile. When the user reports the videos are done, find them with `show_generations`, place them, and re-check.

## 6. Put it into the work

Follow `references/embed.md`: compress, embed as a page file or data URI, use video as a scroll-scrubbed or looping element with a poster frame, keep text readable over images, then run the quality-check skill.

## Rules

- Mark generated pictures as illustrations wherever the work is factual (a line in the footer or caption). Never present a generated image as a real photo, document or evidence.
- Do not generate real, identifiable people, copyrighted characters, or other companies' logos and branding.
- Keep the user's own photos and footage as they are unless asked to change them.
- Reply in the user's language.
