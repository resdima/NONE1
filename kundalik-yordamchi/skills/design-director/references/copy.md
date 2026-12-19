# Words that work: headlines, buttons, calls to action

Design carries the words; weak words sink a strong design. The art director edits copy as part of the job (step "copy edits" in SKILL.md), without changing facts or the user's meaning.

## Headlines
- Say the benefit or the finding, not the category: "Elektr energiyasi qishda 40% kamayadi" beats "Energetika haqida".
- 4-9 words for a hero, 3-6 for a slide or post. One idea.
- Concrete beats clever: numbers, places, names, verbs. Cut "eng yaxshi", "innovatsion", "yuqori sifatli" unless proven on the page.
- The subhead answers "how?" or "for whom?" in one sentence.

## Calls to action
- One primary action per screen; the verb says what happens: "Buyurtma berish", "Narxni hisoblash", "Bepul sinab koʻrish", not "Yuborish" or "Batafsil" when a clearer verb exists.
- Primary and secondary actions differ in visual weight; never two equal buttons fighting.
- Near the button, remove the fear: price, time ("2 daqiqa"), "kartasiz", "istalgan vaqtda bekor qilish" — only if true.
- Repeat the main action at the end of a long page.

## Proof
Show real proof close to the claim: numbers with sources, client logos with permission, real reviews with names. Never invent testimonials, ratings, client counts or awards; if none exist, leave the block out and tell the user it would help.

## Microcopy
Error messages say what happened and how to fix it ("Telefon raqami 9 ta raqamdan iborat boʻlishi kerak"); empty states say what goes here and offer the first action; loading says what is happening when it takes more than 2 seconds. For deeper work use the design:ux-copy skill if enabled.

## Language
Write in the user's language and script; keep one register (siz-form for business, sen only if the brand voice demands it); check Uzbek spelling and the oʻ/gʻ marks (fonts-uzbek.md). For bilingual products write both versions, not a machine-literal translation.

### Uzbek typing rules that are easy to get wrong
- **oʻ, gʻ** take ʻ (U+02BB), never ' ’ ‘ or `. The **tutuq belgisi** takes ʼ (U+02BC): eʼtibor, maʼlumot, surʼat, yaʼni. Both are correct and different; do not "unify" them.
- **A suffix never hangs off a symbol.** Not "81,5% i", "20% ni", "5 mln ga": write "81,5 foizi", "20 foizini", "5 mlnga", or turn the sentence so the number stands alone ("Ulushi: 81,5%"). On a big-number layout put the % in the number and the meaning in the line under it.
- Decimal comma and thin grouping: 6,08 mlrd $; 11,62 mln; 430,3 ming. Years with hyphen suffix: 2026-yil, 2025-yilda.
- slide-check (quality-check) flags these as `uz-suffix`, `uz-okina`, `uz-tutuq`.

### Line breaks
Keep slide titles to one line (about 40 characters at 72 px on 1664 px) or two balanced lines; never leave one word alone on the last line of a title or lead line (slide-check `orphan`). Fix by shortening the title, not by shrinking type.

## Copy check (part of the critique)
- Can a visitor say what this is and what to do next after 5 seconds on the first screen?
- Does every headline carry a benefit or a finding?
- Is there exactly one primary action per screen, with a specific verb?
- Is every claim backed on the page or removed?
