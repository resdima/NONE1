# Motion graphics and short video

Animated logos, Reels and Stories, animated posts, explainer clips, title cards, product teasers. Motion design is choreography of a few elements with timing that feels physical; it is not "everything flies in".

## Pick the route (check what is available)
| Route | Good for | Notes |
|---|---|---|
| **Code animation in HTML** (GSAP/CSS, recorded or exported) | logo reveals, kinetic type, animated posts, UI demos | full control; record with Playwright `video` or a canvas capture to MP4/WebM |
| **Remotion** (React video framework) in Claude Code | data videos, templated series, captions, anything versioned as code | install its official agent skill (`remotion-dev/skills`) when building with it; render with `npx remotion render`; check Remotion's licence terms for company use |
| **Canva video** (canva-output.md) | quick social video with generated footage, music, voice | follow the tool's consent and AI-limit rules exactly |
| **AI video** (Weave, Higgsfield via ai-media) | realistic footage, camera moves | start frames from approved stills; cost shown first |
| **Lottie** (JSON animation) | small UI animations, animated icons in apps and sites | keep it light; one style with the icon set |

## Story in seconds
- **Hook in the first 1 second**: movement, a face, a bold claim or a number. Viewers decide immediately.
- One idea per clip. 6-15 s for Stories/Reels ads, 15-30 s for explainers, 2-4 s for a logo sting.
- Structure: hook → one development or proof → payoff → brand/action (last 1-2 s).
- **Sound off by default**: burned-in captions or big kinetic text carry the message; sound is a bonus. Captions in the viewer's language, max ~32 characters per line, 2 lines, on a scrim.

## Timing and easing
- Easing is the style: expo/power out for arrivals, in-out for moves, linear only for continuous flow. No bounce/elastic in serious subjects.
- Overlap: elements start 60-120 ms apart; nothing waits for the previous one to finish.
- Hold important frames long enough to read: ~3 words per second of on-screen text plus 0.5 s.
- Rhythm with music: cut on beats; but meaning beats rhythm.
- Brand motion language: define 2-3 signature moves (how the logo builds, how text enters, one transition) and reuse them everywhere — part of DESIGN.md.

## Logo animation
Build from the logo's construction (the strokes draw in the way they were designed, the mark assembles from its grid, the negative space reveals). 2-4 s, ends on the static logo held 1 s; also a 1 s short version and a looped avatar version. Deliver MP4 (H.264), transparent WebM/MOV (ProRes 4444) if needed, and Lottie for web/app.

## Formats
9:16 1080x1920 (Reels, Stories, TikTok, Shorts) with UI-safe zones: top ~250 px and bottom ~340 px free of key text, right edge clear of buttons; 1:1 1080x1080; 4:5 1080x1350 feed; 16:9 1920x1080 (YouTube, screens). 25 or 30 fps (50/60 for UI demos), H.264 MP4, AAC audio, under the platform's size limit.

## Check
Watch it at real size on a phone, sound off; check every frame of text for glyphs (oʻ gʻ Қ Ғ Ҳ) and spelling; first frame works as a thumbnail; no flashing faster than 3 times per second (seizure safety); score with critique.md (motion/video criteria).
