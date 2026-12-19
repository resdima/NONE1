# Loyiha: <nomi>

Bu fayl Claude Code uchun yozilgan: loyiha haqida bilish kerak bo'lgan hamma narsa shu yerda.

## Kimniki va nima uchun
- <ish turi, mualliflar, tashkilot>
- <kim ko'radi, qaysi tilda>
- Asosiy fikr: <bir-ikki gap>

## Faktlar
- Asosiy manba: <hujjat nomi> (papkada). Raqamlar ziddiyat qilsa, shu hujjat to'g'ri.
- Hech qanday raqam o'ylab topilmaydi; har raqam yonida manba.

## Asosiy jadval (agar bor bo'lsa)
| ... | ... |

## Dizayn tizimi
- Kayfiyat: <...>
- Ranglar: <hex>
- Shriftlar: <...>
- Bo'limlar tartibi: <...>

## Egasi talab qilgan sifat darajasi
1. <...>

## Qat'iy qoidalar
- Ruxsatsiz pullik kredit sarflanmaydi; har safar narxni aytib so'raladi.
- AI bilan yaratilgan rasm/video "AI-generated" deb belgilanadi.
- Javoblar <til>da.

## Materiallar
- <papka>: <nima bor>

---
# Namuna (to'ldirilgan, haqiqiy loyihadan)

# Loyiha: "Power for Afghanistan" saytining mukammal versiyasi

Bu fayl Claude Code uchun yozilgan: loyiha haqida bilish kerak bo'lgan hamma narsa shu yerda.

## Kimniki va nima uchun
- Talabalik tadqiqoti: "Diplomatic Mechanisms for Developing Electricity Trade between Central Asia and Afghanistan".
- Mualliflar: Diyor, Alim Mohammad Afzal, Zarina. BirliNk C5+, Narxoz University.
- Sayt hakamlar, o'qituvchilar va siyosatchilarga tadqiqotni ko'rsatish uchun. Ingliz tilida.
- Asosiy fikr: Afg'oniston elektr energiyasining ~80% ini import qiladi, asosan Markaziy Osiyodan. Har bir liniya bo'yicha faktlar tarqoq va bir-biriga zid. Biz oddiy vosita taklif qilamiz: har bir liniyaga 5 savolli bitta karta, javobsiz har bir savol sanali so'rovga aylanadi, javob kelmasa yuqoriga ko'tariladi (7 kun eslatma, 14 kun ishchi guruh, 30 kun vazirlar).

## Faktlar
- Hamma raqam va manbalar: `sayt-matni/saytdagi-barcha-matn.md` (kvadrat qavsdagi raqamlar tadqiqot ishidagi manbalar).
- Tadqiqot ishining o'zi shu papkaga alohida qo'yiladi. Raqamlar ziddiyat qilsa, tadqiqot ishi to'g'ri hisoblanadi.
- Hech qanday raqam o'ylab topilmaydi. Har bir raqam yonida manba raqami turadi.

## Kartadagi 5 savol va holatlar
Savollar: A Power (ortiqcha elektr bormi?), B Line (liniya tayyormi?), C Contract (shartnoma bormi?), D Payment (to'lov xavfsizmi?), E Follow-up (muammolarni kimdir kuzatyaptimi?).
Holatlar: Confirmed (yashil #3ccf7a), Conditional (sariq #f2c94c), Insufficient data (kulrang #8a94a8), Not ready (qizil #ff5a4e).

| Liniya | A | B | C | D | E |
|---|---|---|---|---|---|
| Uzbekistan: Surkhan → Pul-e-Khumri | Insufficient data | Not ready | Conditional | Conditional | Insufficient data |
| Tajikistan: Sangtuda → Kunduz | Insufficient data | Conditional | Conditional | Insufficient data | Insufficient data |
| Turkmenistan: Mary → Herat (TAP) | Insufficient data | Not ready | Conditional | Insufficient data | Insufficient data |

Qoida: "Insufficient data" bu "yo'q" degani emas. Kulrang qizil emas.

## Dizayn tizimi (hozirgi sayt, egasiga yoqqan)
- Kayfiyat: tun. Qo'shnilar yorug', Afg'oniston qorong'i. Yorug'lik hayot o'lchovi.
- Ranglar: fon #05070c, sirt #0b0f17 / #111725, matn #e9f1ff, xira matn #a3aec2, urg'u (natriy chiroq) #ffb347, daryo #3b6ea8.
- Shriftlar: Space Grotesk (sarlavhalar, 500/700), Inter (matn, 400/500/600).
- Bo'limlar tartibi: Hero (lampochka) → tungi xarita → "Every line has gaps" → uchta liniya → 3D liniya modeli → qish → karta → soat (eskalatsiya) → keyingi qadam.

## Egasi talab qilgan sifat darajasi (juda muhim)
1. Hammasi harakatda bo'lsin, statik rasm emas. Mavzuga mos dizayn, namunadan nusxa emas.
2. Videolar sichqoncha g'ildiragiga bog'langan (scroll-scrub): o'z-o'zidan aylanmaydi, aylantirgan sari oldinga va orqaga yuradi. Matn aylantirgan sari xiralikdan tiniqlashadi.
3. Hammasi juda tiniq: 4K manba, kattalashtirmasdan, zoom effektisiz. Kadrlar ekran o'lchamiga oldindan moslab ochiladi.
4. Silliq: qotmasin. Kadrlar fonda oldindan yuklanadi, ekrandan tashqaridagi animatsiyalar to'xtaydi, sekin qurilmada sifat avtomatik pasayadi, telefonda og'ir effektlar (bloom) o'chadi.
5. Telefon alohida o'ylangan: matn qisqa va kichik, animatsiya ekranning yuqori qismida 4:5 ramkada, matn ostida.
6. 3D model premium bo'lsin (arzon, o'yinchoq ko'rinishidagi low-poly emas): panjarali minoralar, porlayotgan simlar, oqayotgan elektr, tun yorug'ligi.

## Qat'iy qoidalar
- Egasidan ruxsat so'ramasdan hech qanday pullik kredit sarflanmaydi (Figma AI, Weave, Higgsfield va boshqalar). Har safar aniq narxni aytib so'raladi.
- AI bilan yaratilgan rasm va videolar saytda "AI-generated illustration" deb belgilanadi.
- Javoblar o'zbek tilida (lotin), sayt matni ingliz tilida.

## Materiallar
- `videolar/` (alohida arxivda): hero-4k (lampochka), uz-4k (qirovli izolyatorlar), tj-4k (GES to'g'oni), tm-4k (gaz alangasi). Hammasi Veo 3.1 da 4K da yaratilgan, 16:9, 8 soniya.
- `rasmlar/`: hero-poster, tower-cut (fonsiz minora, "Every line has gaps" sahnasi uchun), winter (qishki sahna).
- `skrinshotlar/`: hozirgi saytning kompyuter, telefon va 3D model ko'rinishlari.
- `namuna/qahva-sayti-namuna.mp4`: egasiga yoqqan animatsiya sifati namunasi (uslubi emas, darajasi).
- `hozirgi-sayt/index.html`: hozirgi saytning kodi (yo'l-yo'riq uchun; rasm va video fayllari unga qo'shilmagan).
