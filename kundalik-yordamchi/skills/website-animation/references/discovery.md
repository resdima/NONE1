# Discovery: research the best for this topic, then propose

The user explains what they want in a few sentences. The plugin does the professional's homework itself and comes back with a proposal worth choosing from. Never answer a site request with only your first idea; the first idea is usually the one every AI would have.

## 1. Restate the ask (no questions yet)
Write for yourself, in one block: site type and its one job (`design-director/references/formats/website.md`), audience and main device, ambition level, content that exists, content that is missing, hard constraints (deadline, language, hosting, budget for paid media). Ask only what research cannot answer, later, in one card.

## 2. Research sweep (search each line separately, open the pages)
Spend real effort here; it decides the quality ceiling. Keep one line of notes per finding with its link.

1. **The subject itself** (sourced-research): the facts, numbers and vocabulary of the topic; what the audience cares about; local context (Uzbekistan, region, language). Facts only from reliable sources.
2. **Best sites in this niche**: search award galleries and curated lists with the site type and subject:
   - Awwwards (`site:awwwards.com <subject>`, tags: 3D, scroll, storytelling, WebGL), Godly, SiteInspire, Lapa Ninja, Land-book, One Page Love, CSS Design Awards, The FWA.
   - The leading real brands or institutions in the field (the top 3 hotels, museums, research labs, product makers) and what their sites do.
   - Local competitors the audience already knows, to stand out from them.
3. **Techniques that could carry the idea**: Codrops demos and tutorials, GSAP showcase, Three.js examples and forum showcase, Spline community, `<model-viewer>` examples, Rive and Lottie galleries, data-journalism pieces (The Pudding, Reuters Graphics, NYT, Bloomberg) for factual topics. Prefer techniques with public tutorials.
4. **Assets that exist** (with licences):
   - 3D models: Sketchfab (check each model's licence, CC-BY needs credit), Poly Haven (CC0 models, HDRIs, textures), Quaternius and Kenney (CC0, stylised: use only if the direction is stylised), the user's own CAD or product files.
   - Photos and video: the user's own first; Unsplash, Pexels (check people and property rights); AI images through ai-media, labelled.
   - Fonts with Uzbek Latin and Cyrillic (`design-director/references/fonts-uzbek.md`).
   - Icons: one set (Phosphor, Lucide, Tabler).
5. **Current platform facts** when they matter: library versions (pin and test URLs), browser support for a feature (caniuse), hosting limits (GitHub Pages ~1 GB repo, 100 MB per file).

Stop when you have: 8-15 strong references, 3-5 techniques that fit the subject, the assets each direction needs, and no open fact gaps (or a list of them).

## 3. Think before proposing
- Run `design-director/references/concepts.md` (inventory, tension, literal phenomenon, signature moment).
- Run `design-director/references/idea-bank.md`: generate at least 8 storytelling devices for this subject, discard the 3 most obvious, keep the strongest.
- For each candidate, check: does the signature moment carry the site's one job? Can it be built well with the assets found? Does it work one-handed on a phone?

## 4. The proposal pack (what the user sees)
Present 2-3 genuinely different directions in one message, each with:
- **Name and the idea in one sentence.**
- **Site map**: the sections in order, one line each.
- **Signature moment**: what the visitor sees and does, in one or two sentences.
- **Look**: palette (hex), type pairing, imagery source, motion language.
- **How it is built**: tech (single HTML file or Claude Code project), 3D/video approach, assets with licences, rough size.
- **Phone version**: what changes.
- **Inspired by**: 2-3 links with the technique borrowed (never the subject or layout one-to-one).
- **Risks and limits**: what might not look as good as the reference and why.

Then a recommendation tied to the user's words, and one question card: which direction, plus permission for any paid media. Show style frames (laptop + phone) when the artifact or visualizer route allows; a picture decides faster than prose.

If the user is away, choose the recommended direction, build it, and list the alternatives at the end.

## 5. After the choice
Write DESIGN.md, the media plan and the build route, then build (website-animation step 4). Keep the research notes in the project folder (`research.md`) so later changes stay consistent.
