# Kundalik yordamchi

Har qanday mavzudagi ish uchun oltita umumiy skill.

| Skill | Nima qiladi | Qachon ishga tushadi |
|---|---|---|
| design-director | Kuchli dizayner har qanday vizual ish uchun: sayt, slaydlar, logo va brend, ilova ekranlari, post va banner, afisha, qadoq, infografika, animatsiyali logo va qisqa video, ikonka va illyustratsiya. G'oyani mavzudan chiqaradi, loyiha DESIGN.md faylini va didingizni eslab qoladi, o'zbekcha shriftlarni tekshiradi, "AI uslubi"dan qochadi, Figma yoki Canva'da tahrirlanadigan fayl qiladi, mustaqil tanqidchi bilan baholaydi | Har bir vizual ishdan oldin; "dizayn yoqmadi", "slayd", "logo kerak", "post dizayn", "qadoq", "kuchliroq qil", "soddalashtir" deganda |
| website-animation | Har qanday sayt: avval mavzuni, shu sohadagi eng zo'r saytlarni, usullar va litsenziyali materiallarni o'zi izlaydi, 2–3 yo'nalish taklif qiladi, keyin telefonga mos qilib quradi (3D, scroll, interaktiv vosita), GitHub Pages yoki oflayn fayl qilib topshiradi, QR va demo video yasaydi | "sayt qil", "3D sayt", "o'zing izlan va taklif qil", video yoki skrinshot yuborib "shunday qil" deganda |
| ai-media | Figma AI orqali realistik rasm va illyustratsiya (har safar ruxsat so'rab), Higgsfield uchun tayyor video promptlari, natijani saytga joylash | "rasm yarat", "realistik rasm", "video kerak", "prompt yoz" deganda yoki sayt realistik tasvir talab qilganda |
| sourced-research | Mavzuni internetdan o'rganadi, har bir raqam va fakt yonida manba | "o'rganib chiq", "ma'lumot top", "manbalar bilan" deganda yoki boshqa ishga fakt kerak bo'lganda |
| claude-code-project | Claude Code'da katta loyiha: materiallar papkasi, loyiha tavsifi (LOYIHA.md), CLAUDE.md qoidalari, katta topshiriq matni, rejani tasdiqlash va bosqichma-bosqich qurish; yangi foydalanuvchiga qadamma-qadam o'rgatadi | "Claude Code'da loyiha", "katta loyiha", "topshiriq yozib ber", "materiallarni tayyorla" deganda |
| quality-check | Telefon, planshet, kompyuterda suratga oladi va xatolarni avtomatik topadi: ustma-ust matn, kesilgan yozuv, mayda shrift, past kontrast, kichik tugma, yonga surilish | Har bir sayt, dizayn, hujjat yoki taqdimotdan oldin; "tekshir", "xato qolmasin" deganda |

Chat'da `/` yozib ham chaqirish mumkin.

## In English

Six general skills that work in English, Uzbek or any other language: the plugin replies in the language you write in, and builds sites and documents in their audience's language.

| Skill | What it does |
|---|---|
| design-director | An art director for any visual work: sites, slides, logo and brand, app UI, social posts, posters, packaging, infographics, motion. Derives the idea from the subject, proposes 2-3 directions, keeps a DESIGN.md, avoids the generic AI look, checks fonts for every script, works in Figma or Canva, and has the result scored by an independent critic. |
| website-animation | Any kind of website from a short description: researches the subject and the best sites in its niche, proposes 2-3 directions, builds from tested starters (3D product, brand, portfolio, interactive tool, multi-page hospitality), phone-first, and delivers as an artifact, offline HTML or GitHub Pages with QR codes. Client kit: proposal, revision log, hand-off package. |
| quality-check | A measured audit on any OS (Lighthouse mobile, LCP, CLS, TBT and measured INP, axe WCAG 2.2 AA, 390 and 1440 px screenshots, keyboard and target-size checks), a launch checklist and kit, and checks for documents and slides. |
| sourced-research | Web research where every number, date and claim carries its source; checks whether facts are still current. |
| ai-media | AI images through the Figma connector (asks before spending credits) and ready-to-use Higgsfield video prompts. |
| claude-code-project | Prepares and runs a big project in Claude Code: materials, brief, CLAUDE.md, the task prompt, an approved plan, staged builds with checks. |

Try: "Build a site for my ceramics studio, research it and propose directions", "Check this page on a phone and fix it", "Get this site ready to launch", "Write a client proposal for a hotel website".

Install (Claude Code): `claude plugin marketplace add resdima/NONE1`, then `claude plugin install kundalik-yordamchi@kundalik`. Licence: MIT.

## Oʻrnatish
- **Claude Code, bitta sessiya uchun (papka yoki .zip):** `claude --plugin-dir ./kundalik-yordamchi`
- **Marketplace orqali:** `/plugin install kundalik-yordamchi --marketplace resdima/NONE1` (yoki `claude plugin marketplace add resdima/NONE1`, keyin `claude plugin install kundalik-yordamchi@kundalik`)
- **Claude ilovasi:** `kundalik-yordamchi.plugin` faylini plaginlar boʻlimiga yuklang.
- Tekshirish: `claude plugin validate .claude-plugin/plugin.json`. Sinovlar (pullik agent ishga tushadi, avval narxini koʻring): `claude plugin eval . --case "starter-*"`.
- Audit skripti birinchi ishga tushganda Playwright, Lighthouse va axe-core'ni plagin papkasidan tashqariga oʻrnatadi (`~/.kundalik-yordamchi/audit-deps`); Node 18+ va Chrome yoki Edge kerak.

## 0.14.0 — ingliz tilida ham

- Plagin endi ingliz tilida ham toʻliq ishlaydi: skill tavsiflarida inglizcha va oʻzbekcha iboralar, javob foydalanuvchi tilida, sayt va hujjat esa auditoriya tilida.
- **Til qoidasi** (website-animation): matn, `alt`, `aria-label`, forma xabarlari, skript ichidagi satrlar, `<html lang>`, `og:locale`, sana va raqam formati sayt tilida; oʻzbekcha starterlar boshqa tilga toʻliq tarjima qilinadi.
- **Inglizcha shablonlar:** `launch-kit/en/` (404, maxfiylik), `client-kit/en/` (proposal, revision log, hand-off package).
- **Yangi audit tekshiruvi:** sahifa tili (`<html lang>`) bilan matn tili mos kelmasa (masalan, inglizcha sahifada oʻzbekcha starter satrlari qolsa) — xato.
- Shrift va imlo qoidalari ishning tiliga bogʻliq (oʻzbekcha boʻlsa oʻ/gʻ belgilari; inglizcha boʻlsa ham AI-default shriftlardan qochish).
- README da inglizcha boʻlim. Yangi sinov: english-site.

## 0.13.0 — oʻlchab tekshirish, tayyor shablonlar, ishga tushirishga tayyor

- **Oʻlchovli audit** (`quality-check/scripts/audit.mjs`, har qanday OS): Lighthouse telefon rejimida (4 toifa), LCP, CLS, TBT va haqiqiy bosishlarda oʻlchangan INP, axe-core (WCAG 2.2 AA), 390 va 1440 px skrinshotlar va kontakt varaq, klaviatura bilan yurish, 24 px dan kichik tugmalar, fokus yopilishi, sahifa ogʻirligi, ishga tushirish tekshiruvlari. Natija chegaraga yaqin boʻlsa Lighthouse 3 martagacha qayta oʻlchanadi va mediana beriladi (bitta oʻlchov shovqinli). `--page` bilan koʻp sahifali saytning istalgan sahifasi.
- **Yangi tekshiruvlar:** matn ekran chetiga tegishi (`edge-hug`), oʻzbekcha sahifada oʻ/gʻ apostrof bilan yozilgani, rasm ustidagi matn kontrasti, ikki qatorga boʻlingan havolada notoʻgʻri "ustma-ust" xatosi tuzatildi.
- **Ishga tushirish roʻyxati** (`launch-checklist.md`) va **launch-kit**: title, description, Open Graph, ikonlar, manifest, 404, maxfiylik sahifasi, robots, sitemap, haqiqatan yuboradigan forma, JSON-LD. Ikonlar bitta buyruq bilan: `website-animation/scripts/make-icons.mjs`.
- **5 ta tayyor shablon** (`website-animation/assets/starters/`), har biri oʻlchangan (Lighthouse telefon rejimida 97–100): 3D mahsulot, brend sahifasi, portfolio, interaktiv vosita, koʻp sahifali mehmonxona/restoran. Ichki mexanizm sinalgan; koʻrinish har loyihada DESIGN.md dan almashtiriladi.
- **Three.js 0.187** (ES modullar): eski r128 shablon yangilandi; 3D birinchi harakatdan keyin yuklanadi, shuning uchun birinchi ekran tez.
- **Uchta sinov sayti va saboqlar** (`sinov-natijalari/`): Samarqand butik mehmonxonasi, Chust pichogʻi 3D, dizayner portfoliosi. 3 raund mustaqil tanqid. Topilgan 17 ta zaif joy plagin qoidalariga yozildi: placeholder suratlarni saytning oʻz uslubida chizish, harakatlanuvchi bezak matnga tegmasligi, vaqtga bogʻliq dizaynni har holatda tekshirish, kod bilan yasalgan metall va 3D ning birinchi kadri, telefonda grafik ustunlari, portfolioda bosh loyiha va birinchi ekrandagi aloqa.
- **Oʻzbekcha belgilar:** plaginning oʻz shablonlaridagi 191 ta notoʻgʻri oʻ/gʻ (apostrof) U+02BB ga tuzatildi.
- **Yangi sinovlar (evals):** launch-checklist, measured-audit, starter-product-3d, starter-brand-landing, starter-portfolio, starter-interactive-tool, starter-multi-page, client-proposal-handoff.
- **Mijoz bilan ishlash** (`website-animation/assets/client-kit/`, qoidalar `client-process.md`): oʻzbekcha tijorat taklifi (bosqichlar, natijalar, muddat, nima kirmaydi, mijozdan nima kerak, tahrir raundlari; narx va toʻlov bosqichlarini faqat ijrochi kiritadi), tahrir jurnali (narxdan tashqari soʻrovlar alohida), topshirish paketi (fayllar, mijoz nomidagi domen va hosting, egasi uchun qoʻllanma, litsenziyalar, qoʻllab-quvvatlash). Yangi sinov: client-proposal-handoff.
- **Litsenziya:** MIT (`LICENSE`).

## 0.12.0 — har qanday sayt, o'zi izlanib taklif qiladi

- **Har qanday sayt turi** (formats/website.md): tadqiqot hikoyasi, interaktiv vosita, 3D mahsulot, brend, mehmonxona va restoran, portfolio, tadbir, ta'lim, ma'lumot sayti, internet-do'kon, muassasa. Har biri uchun "bitta vazifa", tuzilma, imzo lahzasi va texnologiya.
- **Avval izlanish, keyin taklif** (discovery.md): siz qisqacha aytasiz, plagin o'zi mavzuni, shu sohadagi eng zo'r saytlarni (Awwwards, Godly va boshqalar), usullarni va litsenziyali 3D model, rasm, shriftlarni izlaydi. Keyin 2–3 yo'nalish taklif qiladi: sayt xaritasi, imzo lahzasi, ko'rinish, qanday quriladi, telefon versiyasi, ilhom manbalari va xavflar bilan.
- **G'oya banki** (idea-bank.md): 30 ga yaqin hikoya usuli (split-flap tablo, oylik kalendar, skaner nuri, muhr, yo'l xaritasi, chiroqlar yonishi, 100 nuqta va boshqalar). Har lahza uchun kamida 8 ta g'oya, eng oddiy 3 tasi tashlanadi. "Kreativroq qil" deganda faqat sayqal emas, g'oyaning o'zi almashtiriladi.
- **Mustaqillik**: har topshiriqda siz so'ramagan bitta yaxshilanishni taklif qiladi, topshirishdan oldin har bir raqam va holatni yakuniy hujjatingiz bilan solishtiradi, "keyin tuzatamiz" deganingizda xatolar ro'yxatini yuritadi.
- **Telefon va interaktiv vositalar** (interactive-tools.md): ⤢ butun ekran, Play bosilganda hammasi bitta ekranga sig'adigan fokus rejim, 2×2 ixcham qatorlar, ikki ustunli before/after, sakramaydigan yorliqlar, har jarayonning yakuni va o'z-o'zini tekshiruvchi testlar.
- **Topshirish** (delivery.md): artifact, oflayn HTML, GitHub Pages (qadamma-qadam), Netlify, Claude Code loyihasi; Claude belgisisiz fayl; QR kod yasash va skanerlab tekshirish; saytdan silliq demo video yozish va slaydga joylash.
- **Yangi sinovlar**: Samarqanddagi butik mehmonxona sayti (izlanish va taklif), telefon fokus rejimli simulyator.

## 0.11.0 — 8 minimum, maqsad 9–10, tokenni tejab

- **excellence.md**: 9–10 ball qanday olinishi, manbalar asosida: Duarte "Glance Test" (slayd 3 soniyada tushunilishi), Mayer tamoyillari (ortiqchani olib tashlash, tuzilishni koʻrsatish, yozuv narsaning yonida), Knaflic tadqiqoti (asosiy raqamni ajratib koʻrsatish xotirada qolishga eng koʻp taʼsir qiladi), "action title" (sarlavhalar oʻzi hikoyani aytadi). Har bir mezon uchun 9–10 beradigan aniq usullar.
- **Avval oldini ol**: past ball beradigan 7 ta xato roʻyxati qurish paytida tekshiriladi. Tadqiqot: birinchi variant qanchalik yaxshi boʻlsa, keyingi tuzatish turlari shuncha kam foyda beradi, shuning uchun kuch boshida sarflanadi.
- **Tejamkor baholash**: arzonidan boshlanadi. Avval oldini olish (bepul), keyin avtomatik oʻlchash (arzon), keyin bitta kontakt varagʻiga bir qarash, oxirida har turda bitta tanqidchi (bitta rasm va hisobot, 300 soʻzgacha). Ball oʻzgarmay qolsa, toʻxtaydi. Hammasi 8+ boʻlsa, eng past mezonni 9 ga koʻtaradigan bitta arzon qadam qiladi.
- **slide-check**: hamma slaydlarni bitta rasmga yigʻadi (sheet.png) va faqat oʻzgargan slaydlarni qayta tekshiradi (--only).

## 0.10.0 — sinovdan olingan saboqlar

"Oʻzbekiston turizmi" taqdimotini sinab koʻrganda topilgan kamchiliklar tuzatildi:
- **slide-check**: yangi tekshiruvchi. Har bir slaydni Chrome/Edge orqali oʻzi rasmga oladi va oʻlchaydi: ustma-ust matn, slayddan chiqib ketish, 24 px dan mayda shrift, past kontrast, yolgʻiz qolgan soʻz, boʻsh qolgan pastki/oʻng qism, "81,5% i" kabi oʻzbekcha xatolar, oʻ/gʻ va tutuq belgisi, sarlavha sakrashi, rasmsiz taqdimot. Python yoki Playwright kerak emas, faqat Node.
- **8+ darvozasi**: biror mezon 8 dan past boʻlsa, ish topshirilmaydi. Tuzatish, qayta oʻlchash va yangi tanqidchi bilan qayta baholash 3 turgacha takrorlanadi. Baribir past qolsa, sababini va uni koʻtaradigan bitta qadamni aytadi.
- Oʻlchangan cheklovlar: masalan, ustma-ust matn boʻlsa "Pardoz" 6 dan oshmaydi, rasmsiz taqdimotda "Tasvir" 6 dan oshmaydi. Tanqidchi oʻlchov hisobotini oladi, oʻlchamlarni koʻz bilan taxmin qilmaydi.
- Slayd qoidalari: balandlik byudjeti (70–90% toʻldirish), grafik yorliqlari oʻz qutisida, asosiy xulosa slaydiga eng kuchli vizual, yoʻnalish belgisi har bir slaydda, rasm rejasi (muqova + 1–2 rasmli slayd), CSS tuzoqlari.
- Canva: yaratilgan rasmni toʻliq oʻlchamda olish usuli (dizayn → eksport), AI rasmga belgi qoʻyish.
- Oʻzbekcha yozuv: "81,5 foizi", oʻ/gʻ uchun ʻ, tutuq belgisi uchun ʼ, sarlavhada yolgʻiz soʻz qoldirmaslik.

## 0.9.0 da yangi
- **"AI uslubi" detektori** (quality-check/slop.js): standart shriftlar, binafsha gradient, karta ichida karta, bir xil uchta karta, emoji ikonka, hammasi markazda, bo'rttirilgan matnlar va boshqa 18 xil xatoni avtomatik topadi
- **Shriftlar**: Inter/Roboto/Poppins/Montserrat sarlavha uchun ishlatilmaydi; o'zbekcha harflarni to'liq qo'llaydigan o'ziga xos juftliklar (Onest, Commissioner, Alegreya, Tektur, Cormorant...)
- **Canva** bilan ishlash: brend kit, o'lcham o'zgartirish, fonni olib tashlash, eksport, video
- **DESIGN.md**: har loyihaning dizayn xotirasi (ranglar, shriftlar, qarorlar tarixi), keyingi tahrirlar uslubni buzmaydi
- **Mustaqil tanqidchi**: baholashni ishni ko'rmagan alohida agent qiladi, baholar tarixi saqlanadi
- **Rang tizimi**: OKLCH, rangli neytrallar, qorong'i rejim, W3C Design Tokens 2025.10 formatida tokenlar
- **Yangi formatlar**: qadoq va yorliq (dieline, prepress, majburiy ma'lumotlar), infografika va xaritalar, motion grafika va qisqa video (Remotion, Canva), ikonka va illyustratsiya tizimi, mockup va foto yo'nalishi
- **Ilova UX**: Nielsen'ning 10 qoidasi, UX qonunlari, WCAG 2.2
- **O'zbek madaniyati**: naqshlarning haqiqiy manbasi (girih, islimiy, suzani, abr), ranglar ma'nosi, bayramlar taqvimi
- **Mijoz bilan ishlash**: brif savolnomasi, taqdimot, tuzatishlar, topshirish paketi, shrift va AI rasm litsenziyalari
- **O'zbekcha tahrir buyruqlari**: "kuchliroq qil", "sokinroq qil", "soddalashtir", "jonlantir", "premiumroq qil", "rasmiyroq qil"...
- 2026 tendensiyalari va ularni qachon ishlatish kerakligi
- Skill sifatini tekshirish uchun 9 ta sinov topshirig'i (evals)

## 0.8.0 da yangi
- Dizayner endi faqat sayt emas: **slaydlar va taqdimotlar** (hikoya tuzilmasi, sarlavha-xulosa, slayd shablonlari, raqam va grafik slaydlari, ma'ruzachi eslatmalari), **logo va brend** (SVG logo, versiyalar, palitra, brend qo'llanma), **ilova ekranlari** (iOS, Android, veb, Telegram mini app, barcha holatlar), **post, banner, afisha va bosma** (aniq o'lchamlar, xavfsiz zonalar, bleed, CMYK)
- Figma ulangan bo'lsa, tahrirlanadigan fayl: o'zgaruvchilar, uslublar, auto layout komponentlar
- O'zbekcha shriftlar: oʻ, gʻ va Ў, Қ, Ғ, Ҳ harflarini qo'llaydigan Google Fonts ro'yxati, tayyor juftliklar, harf yo'qligini avtomatik tekshirish
- Did profili: yoqqan va yoqmagan narsalaringizni eslab qoladi, keyingi loyihada qayta so'ramaydi
- Matnlar: kuchli sarlavha, aniq tugma matni, isbotsiz da'vosiz; baholashda 7-mezon "Matn"
- Kutubxonalar yangilandi: GSAP 3.15.1 (SplitText bilan), Lenis 1.3.27, Three.js 0.187 (ES modul)

## 0.7.0 da yangi
- Dizayner ishni boshlashdan oldin internetdan eng zo'r saytlarni (Awwwards, Codrops, GSAP, Three.js) o'rganadi va har bir g'oyaning manbasini ko'rsatadi
- Faktlar yangiligini tekshirish: eski raqamlar uchun yangi manba topadi, jadval qilib ko'rsatadi, ruxsatsiz hech narsani almashtirmaydi
- Yangi skill claude-code-project: Claude Code'da katta loyiha uchun materiallar, LOYIHA.md, CLAUDE.md va katta topshiriq shablonlari
- Saytlar uchun tajriba: scroll-scrub (kadrlar ketma-ketligi), tiniqlik va silliqlik usullari, telefon versiyasi, xosting cheklovlari

## 0.6.0 da yangi
- Weave orqali videoni o'zi yaratadi: modellar va narxlarni tekshiradi, avval bepul narx so'raydi, bitta savolda tasdiqlatadi, eng muhim videodan boshlaydi
- Figma'da yaratilgan rasmni to'g'ridan-to'g'ri videoning boshlang'ich kadri qiladi
- Kredit yetmasa yoki yuklab olish to'silsa, nima qilish kerakligini aniq aytadi
- Videoni saytga tayyorlash: uzluksiz aylanish (oldinga-orqaga), telefon uchun tik versiya, matn o'qilishi, xatoda jonli rasmga o'tish

## 0.5.0 da yangi
- Dizayner mustaqil ishlaydi: faqat yo'nalish tanlovi, pul/kredit va topilmaydigan faktlar uchun so'raydi; topshirishdan oldin "foydalanuvchi nimani ko'rsatib qo'yadi?" deb o'zini tekshiradi
- Animatsiyali sayt standarti: hech bir muhim vizual qotib turmaydi, har bo'limda ma'noli harakat, aylantirish to'xtaganda ham ekran "nafas oladi"
- "Jonli rasm" komponenti (living-image.js): har qanday rasmni kinematografga aylantiradi (suv to'lqini, chiroqlar miltillashi, tuman, bulutlar, scroll kamera)
- Tekshiruvda harakat sinovi (--motion): qotib qolgan ekranlarni avtomatik topadi

## 0.4.0 da yangi
- Dizayner o'zi media reja tuzadi: qaysi joyda rasm, qaysi joyda video bo'lishi, qaysi vosita bilan va qancha turishini; ruxsatni bitta savolda so'raydi
- Figma rasmlari endi ishonchli yuklab olinadi (sandbox uchun mo'ljallangan yo'l orqali), avval birinchi rasmda sinab ko'riladi
- Higgsfield uchun tayyor video topshiriq: model sozlamalari, boshlang'ich kadrlar, promptlar; videolar tayyor bo'lgach o'zi topib joylaydi
- Video slotlar: sayt hozir rasm bilan ishlaydi, video kelishi bilan o'zi videoga o'tadi (loop yoki scroll bilan boshqariladigan)
- Tungi yorug'lik sahnalari uchun sinalgan usul va bloom bilan rang xatosining oldini olish

## 0.3.0 da yangi
- design-director skill'i: konsepsiya, kompozitsiya, realistik 3D (tone mapping, yorug'lik muhiti, bloom), GSAP + Lenis bilan kino harakati, baholash tizimi

## 0.2.0 da yangi
- ai-media skill'i
- Sayt uchun sinovdan o'tgan scroll + 3D shablon
- Sifat nazoratida avtomatik xato topuvchi tekshiruv (checks.js)
