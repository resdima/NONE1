---
name: sourced-research
description: Researches any topic on the web and returns findings where every number, date and claim carries its source. Use when the user asks to research, find information, collect facts or statistics, compare options or check what is true now ("research this", "find sources", "with sources", "o'rganib chiq", "ma'lumot top", "manbalar bilan"), or when another task (a site, deck, brief) needs facts that are not in the user's material. Also checks whether facts in existing work are still current ("is this still true", "eskirmaganmi") and asks before changing any.
---

# Sourced research

Find what is true now, show where each fact comes from, and never fill gaps from memory.

## 1. Plan

- Restate the question in one line and split it into the specific things to find (each country, product, year, figure).
- Note what the user already gave (files, earlier work). Use it first and do not re-search it.

## 2. Search

- Search each item separately; combined queries return shallow results.
- Keep queries short (1-6 words), then narrow. Reword rather than repeat a failed query.
- Prefer original sources: government and statistics offices, international organisations, company filings, peer-reviewed papers, official sites. Use news for events; skip forums and SEO pages unless nothing else exists.
- Open the page (fetch) when a snippet is too short to confirm the number.
- For anything about the present (who holds a role, current prices, laws, schedules), search even if the answer seems known.
- Stop when every part of the answer rests on something retrieved. If a fact cannot be found, say so plainly.

## 3. Record each fact

For every fact keep: the claim, the exact figure with its unit, the source name, the date of the source, and the link.

Rules:
- **Two sources disagree:** keep both, name who said each, do not average, and point out the difference.
- **Projection vs fact:** label plans, targets and forecasts as such ("projection: August 2027"), never as done.
- **No data is not "no":** write "no public data found", not "it does not exist".
- **Old numbers:** give the year; flag anything older than ~2 years for fast-changing topics.
- Never invent a source, quote or figure.

## 3b. Freshness check on existing work
When the user asks whether facts in a finished work are still current ("yangilangan ma'lumot bormi", "eskirmaganmi", "tekshir yangi faktlar"), or before rebuilding a site or deck from old research, run `references/freshness-check.md`: list the key facts, search each for newer sources, report a table (old, new, source, suggested wording) and ask which updates to apply. Never change a fact without the user's yes.

## 4. Deliver

- Lead with the answer in two or three sentences, then the details grouped by the user's sub-questions.
- Put a numbered marker after each sourced claim, like [1], and end with a "Sources" list: number, title, publisher, date, link.
- Paraphrase; quote only when exact wording matters, under 15 words, one quote per source.
- Short answers stay in the reply. Long findings the user will keep go into a document artifact when one is available.
- Reply in the user's language.
