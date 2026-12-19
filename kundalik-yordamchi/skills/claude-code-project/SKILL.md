---
name: claude-code-project
description: Prepares and runs a big project in Claude Code (the Code tab of the Claude desktop app, the terminal or claude.ai/code) - gathers a materials folder, writes the project brief and CLAUDE.md rules, writes the big task prompt, gets the plan approved, then builds in stages with checks. Use when the user says "big project in Claude Code", "write the task prompt", "prepare the materials", "Claude Code'da loyiha", "katta loyiha", "topshiriq yozib ber", or wants a site, app or tool built over hours instead of in one reply.
---

# Big project in Claude Code

Claude Code works best on a big job when it has three things: every material in the project folder, a written brief with fixed rules, and a task that asks for a plan first and checks after every stage. Prepare all three, then guide the user one step at a time.

## 1. Talk to the user one step at a time
The user may be new to Claude Code. Give one step per message, in plain words, with exactly what to click or paste. Wait for a screenshot or "done" before the next step. Steps for the desktop app: open Claude → `</>` Code → New → choose or create a folder (Documents is fine) → paste the task → press Enter → press Allow when it asks. Terminal install (Windows PowerShell): `irm https://claude.ai/install.ps1 | iex`, then `cd <folder>` and `claude`. Check current details in the official docs when unsure: https://code.claude.com/docs/en/overview

## 2. Build the materials pack
Claude Code sees only the folder. Collect into one pack:
- `LOYIHA.md` (project brief) from `assets/loyiha-template.md`: purpose, audience, authors, the core idea, key facts table, design system, the quality bar the user asked for, strict rules (no paid credits without asking, AI media labelled), and a list of materials.
- The facts: the user's own document (paper, report) is the primary source; also export any text already written (for a site: all visible text with its source markers).
- Media: final images and videos at full quality, screenshots of what the user liked, and the user's reference videos.
- Send large media as separate files, not one huge zip (big downloads break and Windows then cannot open the zip). Keep zips under ~10 MB; tell the user to wait for the download to finish and check the size, and to use "Извлечь все" / "Extract all".
- Ask the user to add their own source document; never invent it.

## 3. Write the big task prompt
Fill `assets/big-task-template.md`. It must:
- name the role and the goal in one line;
- list what to read first, most important first (LOYIHA.md, the source document, the text export, screenshots, media);
- ask to create CLAUDE.md from the brief's rules;
- ask for a plan and to wait for "davom et" before writing code;
- ask to build in stages and test each stage in the browser at laptop (1440 px) and phone (390 px) widths, fixing errors before moving on;
- state the hard requirements (from the brief) and "no paid credits";
- optionally ask for web research: 3-5 inspiration ideas with source links, and a fact freshness check that lists newer facts with sources and asks before changing anything;
- ask for a final full check and a short list of what was fixed.

## 4. Guide the run
- When the plan arrives, ask for its screenshot, review it against the brief, and suggest concrete changes before the user says "davom et".
- During the build, tell the user they can look at the result in the built-in browser pane and ask for changes at any time; one change per message works best.
- If Claude Code stops or the session gets long, the user can start a New session in the same folder: CLAUDE.md and the files keep the context.

## 5. Rules
- Never spend credits or buy anything; Claude Code must ask the user first (put this in CLAUDE.md).
- Facts come from the user's source; web facts are suggestions until the user approves them.
- Reply in the user's language; the product's own language follows the brief.
