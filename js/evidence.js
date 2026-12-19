/* ===== evidence.js — رسومات الأدلة (300×220) ===== */

const EvidenceArt = (() => {
  const box = (inner, bg = '#0a0d12') => `<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="evb" cx="50%" cy="30%" r="80%">
        <stop offset="0" stop-color="#1a222c"/><stop offset="1" stop-color="${bg}"/>
      </radialGradient>
      <linearGradient id="pp" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#efe6cf"/><stop offset="1" stop-color="#cdbf9d"/>
      </linearGradient>
      <linearGradient id="mt" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#c8a35a"/><stop offset="1" stop-color="#7a5a24"/>
      </linearGradient>
      <linearGradient id="br" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8a7448"/><stop offset="1" stop-color="#4a3a20"/>
      </linearGradient>
      <filter id="evsh"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity=".55"/></filter>
    </defs>
    <rect width="300" height="220" fill="url(#evb)"/>
    <g filter="url(#evsh)">${inner}</g>
  </svg>`;

  const lines = (x, y, w, n, gap = 9, c = '#8a7a5a', o = .55) =>
    Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${w - (i % 3 === 2 ? 34 : 0)}" height="2.4" rx="1" fill="${c}" opacity="${o}"/>`).join('');

  const paper = (x, y, w, h, rot = 0) =>
    `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="url(#pp)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="#b8a888" stroke-width="1"/></g>`;

  const items = {
    /* E01 كوبايتين شاي */
    tea: () => box(`
      <ellipse cx="150" cy="170" rx="110" ry="16" fill="#000" opacity=".35"/>
      <g transform="translate(104,104)">
        <path d="M-34 0h68l-8 46h-52z" fill="#d8ccae"/>
        <ellipse cx="0" cy="0" rx="34" ry="12" fill="#b8a888"/>
        <ellipse cx="0" cy="1" rx="27" ry="9" fill="#6b3a2a"/>
        <path d="M34 8c18 0 18 24 0 24" stroke="#d8ccae" stroke-width="6" fill="none"/>
        <path d="M-24 4h48v4h-48z" fill="#a02c2c" opacity=".8"/>
        <ellipse cx="14" cy="6" rx="7" ry="3" fill="#a02c2c" opacity=".9"/>
      </g>
      <g transform="translate(208,120)">
        <path d="M-28 0h56l-6 40h-44z" fill="#cfc3a6"/>
        <ellipse cx="0" cy="0" rx="28" ry="10" fill="#a89878"/>
        <ellipse cx="0" cy="1" rx="22" ry="7" fill="#5a3020"/>
        <path d="M28 6c16 0 16 20 0 20" stroke="#cfc3a6" stroke-width="5" fill="none"/>
      </g>
      <path d="M150 60c-8-14 8-22 0-34M178 62c-8-14 8-22 0-34" stroke="#cfd6df" stroke-width="2.5" fill="none" opacity=".25"/>`),

    /* E02 الساعة */
    clock: () => box(`
      <circle cx="150" cy="106" r="76" fill="#12181e" stroke="#5a4a34" stroke-width="14"/>
      <circle cx="150" cy="106" r="60" fill="#0d1218"/>
      <g stroke="#c9bda3" stroke-width="3" opacity=".9">
        <path d="M150 54v10M150 148v10M98 106h10M192 106h10M113 69l7 7M180 136l7 7M187 69l-7 7M120 136l-7 7"/>
      </g>
      <path d="M150 106l-4-40" stroke="#e8dfc6" stroke-width="5" stroke-linecap="round"/>
      <path d="M150 106l-30 14" stroke="#e8dfc6" stroke-width="5" stroke-linecap="round"/>
      <circle cx="150" cy="106" r="5" fill="#d9a24a"/>
      <path d="M150 30v-14" stroke="#5a4a34" stroke-width="5"/>
      <text x="150" y="205" text-anchor="middle" font-size="14" fill="#7d8b99" font-family="sans-serif">٧:٥٢</text>`),

    /* E03 سحبة المكتب */
    drawer: () => box(`
      <rect x="30" y="40" width="240" height="150" rx="6" fill="#3a2a1a" stroke="#2b1d12" stroke-width="4"/>
      <rect x="48" y="58" width="204" height="52" rx="4" fill="#2b1d12" stroke="#4a3524" stroke-width="3"/>
      <rect x="48" y="122" width="204" height="52" rx="4" fill="#2b1d12" stroke="#4a3524" stroke-width="3"/>
      <circle cx="150" cy="84" r="6" fill="#c8a35a"/>
      <circle cx="150" cy="148" r="6" fill="#c8a35a"/>
      <g transform="translate(150,96)">
        <rect x="-84" y="0" width="168" height="70" rx="4" fill="#160f09" stroke="#5a4028" stroke-width="4"/>
        <rect x="-84" y="-8" width="168" height="12" rx="3" fill="#5a4028"/>
        <path d="M-70 26h140M-70 44h100" stroke="#3a2a1c" stroke-width="2"/>
      </g>
      <path d="M232 122l14-16" stroke="#7d8b99" stroke-width="3" opacity=".5"/>`),

    /* E04 فراغ الرف */
    shelf: () => box(`
      <rect x="26" y="34" width="248" height="156" fill="#241a12" stroke="#3a2a1c" stroke-width="5"/>
      <rect x="40" y="48" width="220" height="62" fill="#1a120c"/>
      <rect x="40" y="118" width="220" height="60" fill="#1a120c"/>
      <g>
        ${Array.from({ length: 9 }, (_, i) => `<rect x="${44 + i * 15}" y="${54 + (i % 3) * 3}" width="12" height="${52 - (i % 4) * 5}" fill="${['#5c3a34', '#3d4a52', '#6a5a3a', '#44384a'][i % 4]}"/>`).join('')}
        <rect x="184" y="58" width="14" height="48" fill="#3d4a52"/>
        <rect x="200" y="62" width="12" height="44" fill="#5a4636"/>
      </g>
      <g>
        ${Array.from({ length: 5 }, (_, i) => `<rect x="${44 + i * 15}" y="${124 + (i % 3) * 2}" width="12" height="${48 - (i % 3) * 5}" fill="${['#3a3f4a', '#6b4a3a', '#2f4440'][i % 3]}"/>`).join('')}
        <rect x="122" y="124" width="12" height="48" fill="#44384a"/>
      </g>
      <rect x="140" y="120" width="76" height="56" fill="#0a0705" opacity=".95"/>
      <path d="M146 126h64v44h-64z" fill="none" stroke="#d9a24a" stroke-width="1.6" stroke-dasharray="4 5" opacity=".8"/>
      <text x="178" y="155" text-anchor="middle" font-size="13" fill="#d9a24a" font-family="sans-serif">؟</text>`),

    /* E05 المسند البرونزي */
    statue: () => box(`
      <ellipse cx="150" cy="196" rx="78" ry="13" fill="#000" opacity=".5"/>
      <g transform="translate(150,104)">
        <path d="M-56 84 L-46 58 H46 L56 84 Z" fill="#4a3a20"/>
        <rect x="-56" y="84" width="112" height="8" rx="2" fill="#3a2c16"/>
        <path d="M-44 58 C-40 30 -22 18 0 18 C22 18 40 30 44 58 Z" fill="#7a663f"/>
        <path d="M-40 56 C-30 40 -12 32 0 32 C14 32 30 40 40 56" stroke="#5a4a2a" stroke-width="3" fill="none" opacity=".8"/>
        <path d="M-6 22 L-30 50 M6 22 L30 50" stroke="#5a4a2a" stroke-width="2.5" opacity=".6"/>
        <path d="M-22 20 C-24 -8 -16 -22 0 -22 C16 -22 24 -8 22 20 Z" fill="#8a7448"/>
        <path d="M-14 -18 C-6 -8 -6 8 -12 20" stroke="#6a5634" stroke-width="2.5" fill="none" opacity=".7"/>
        <path d="M14 -12 C30 -8 38 4 36 20 C34 30 26 34 20 32" fill="none" stroke="#8a7448" stroke-width="9" stroke-linecap="round"/>
        <path d="M30 14 l12 -4" stroke="#6a5634" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="0" cy="-40" rx="17" ry="19" fill="#8a7448"/>
        <path d="M-18 -46 C-18 -62 -8 -70 0 -70 C10 -70 18 -60 18 -46 C10 -54 -10 -54 -18 -46 Z" fill="#5a4a2e"/>
        <path d="M-18 -44 C-22 -40 -22 -32 -18 -28" stroke="#5a4a2e" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M18 -44 C22 -40 22 -32 18 -28" stroke="#5a4a2e" stroke-width="6" fill="none" stroke-linecap="round"/>
        <ellipse cx="-6" cy="-40" rx="2.2" ry="1.6" fill="#3a2c16"/>
        <ellipse cx="6" cy="-40" rx="2.2" ry="1.6" fill="#3a2c16"/>
        <path d="M-4 -30 h8" stroke="#3a2c16" stroke-width="1.6"/>
        <ellipse cx="8" cy="-56" rx="7" ry="4.5" fill="#8c2f2f" opacity=".9" transform="rotate(-18 8 -56)"/>
        <ellipse cx="14" cy="-62" rx="3" ry="2" fill="#8c2f2f" opacity=".7"/>
        <path d="M-14 -54 c4 -4 10 -5 15 -3" stroke="#5a4a2e" stroke-width="2" fill="none" opacity=".8"/>
      </g>
      <g opacity=".85">
        <path d="M232 58 l14 14 -6 6 -14 -14z" fill="#d9a24a"/>
        <path d="M236 74 l-4 12 12 -4z" fill="#d9a24a" opacity=".7"/>
      </g>
      <text x="150" y="212" text-anchor="middle" font-size="12" fill="#7d8b99" font-family="sans-serif">أثر ضربة على الحرف</text>`),

    /* E06 الأثر القوسي + الشحم */
    hinge: () => box(`
      <rect x="20" y="30" width="260" height="160" rx="6" fill="#1a120c" stroke="#3a2a1c" stroke-width="4"/>
      <g stroke="#2a1c12" stroke-width="2" opacity=".8">
        <path d="M20 70h260M20 110h260M20 150h260"/>
      </g>
      <path d="M40 176c70 16 170 16 220-4" stroke="#8d7a5f" stroke-width="7" fill="none" opacity=".7"/>
      <path d="M40 182c70 16 170 16 220-4" stroke="#c8bda3" stroke-width="3" fill="none" opacity=".45" stroke-dasharray="9 6"/>
      <rect x="222" y="52" width="18" height="52" rx="5" fill="url(#mt)"/>
      <rect x="226" y="58" width="10" height="40" rx="3" fill="#f0d79a" opacity=".65"/>
      <circle cx="231" cy="70" r="3" fill="#3a2a1a"/><circle cx="231" cy="92" r="3" fill="#3a2a1a"/>
      <path d="M244 60c10 8 10 30 0 40" stroke="#c8a35a" stroke-width="3" fill="none" opacity=".7"/>
      <circle cx="120" cy="90" r="40" fill="#d9a24a" opacity=".08"/>
      <text x="150" y="212" text-anchor="middle" font-size="12" fill="#7d8b99" font-family="sans-serif">شحم جديد على مفصلة قديمة</text>`),

    /* E07 مخطط الفيلا */
    plan: () => box(`
      ${paper(30, 18, 240, 184, -1)}
      <g stroke="#6b5a3a" stroke-width="2.4" fill="none">
        <rect x="48" y="36" width="204" height="150"/>
        <rect x="60" y="48" width="86" height="60"/>
        <rect x="158" y="48" width="82" height="60"/>
        <rect x="60" y="118" width="120" height="56"/>
        <rect x="192" y="118" width="48" height="56"/>
        <path d="M146 78h12M158 78h0"/>
        <path d="M120 108v10"/>
        <path d="M192 140h0M240 140h0"/>
      </g>
      <g fill="#8a2f2f">
        <circle cx="192" cy="108" r="6"/>
      </g>
      <path d="M192 108 L192 118" stroke="#8a2f2f" stroke-width="4"/>
      <g stroke="#8a2f2f" stroke-width="2" fill="none">
        <path d="M186 102l12 12M198 102l-12 12"/>
      </g>
      <text x="160" y="176" text-anchor="middle" font-size="11" fill="#6b5a3a" font-family="sans-serif">فيلا عبد الحكيم — طابق أول</text>
      <text x="206" y="102" font-size="9" fill="#8a2f2f" font-family="sans-serif">باب خدمة</text>`),

    /* E08 قطعة قماش */
    cloth: () => box(`
      <rect x="30" y="30" width="240" height="160" rx="6" fill="#241a12" stroke="#3a2a1c" stroke-width="4"/>
      <rect x="120" y="40" width="14" height="140" fill="#3a2a1c"/>
      <g transform="translate(150,110)">
        <path d="M0 0c22-14 46-8 58 10-14 22-40 30-62 18z" fill="#39414d"/>
        <path d="M2 6c16-8 34-4 44 8-12 14-30 18-46 10z" fill="#4a5462"/>
        <path d="M-2 2c-8 6-10 16-4 24" stroke="#8a9099" stroke-width="2" fill="none"/>
        <path d="M4 10l10 4M10 18l10 4M20 24l10 3" stroke="#2a3038" stroke-width="2"/>
      </g>
      <path d="M120 60h-10M120 96h-14M120 132h-8" stroke="#5a4028" stroke-width="3"/>
      <circle cx="112" cy="62" r="3" fill="#c8a35a" opacity=".7"/>`),

    /* E09 المفتاح */
    keys: () => box(`
      <rect x="24" y="34" width="252" height="152" rx="8" fill="#12181e" stroke="#3a4a58" stroke-width="4"/>
      <rect x="44" y="54" width="212" height="112" rx="6" fill="#0b0f14" stroke="#2a3440" stroke-width="3"/>
      <g transform="translate(100,110)">
        <circle cx="0" cy="0" r="22" fill="none" stroke="#c8a35a" stroke-width="7"/>
        <path d="M22 0h54M62 0v16M76 0v12" stroke="#c8a35a" stroke-width="7" stroke-linecap="round"/>
        <circle cx="0" cy="0" r="6" fill="#0b0f14"/>
      </g>
      <g transform="translate(196,118)" opacity=".85">
        <circle cx="0" cy="0" r="18" fill="none" stroke="#8a7a5a" stroke-width="6"/>
        <path d="M18 0h40M44 0v14" stroke="#8a7a5a" stroke-width="6" stroke-linecap="round"/>
        <path d="M-14 -14c14-6 28-2 34 8" stroke="#7a6a4a" stroke-width="3" fill="none" opacity=".6"/>
        <circle cx="-8" cy="10" r="2" fill="#7a6a4a"/><circle cx="4" cy="14" r="1.6" fill="#7a6a4a"/>
      </g>
      <text x="150" y="196" text-anchor="middle" font-size="11" fill="#7d8b99" font-family="sans-serif">الأصلي جوّه — والاحتياطي مترب</text>`),

    /* E10 القصاصة المحروقة */
    scrap: () => box(`
      ${paper(56, 40, 190, 130, 3)}
      <path d="M56 40l30 4-10 26 18 8-22 22 14 12-12 26 20 10-38 22z" fill="#2a1c12" opacity=".92"/>
      <path d="M86 44l-10 26 18 8-22 22 14 12-12 26" fill="none" stroke="#8a4a1a" stroke-width="4" opacity=".8"/>
      <g fill="#3a2a1a" font-family="sans-serif">
        <text x="120" y="78" font-size="12">١٤ مارس — ٣ صفحات — ٢٤٠٠</text>
        <text x="120" y="100" font-size="12">٢٨ مارس — ٥ صفحات — ٣٦٠٠</text>
        <text x="120" y="122" font-size="12">حساب: ٠١٢٧٤٥٦ — «م. ع»</text>
      </g>
      <rect x="118" y="132" width="110" height="2.6" fill="#8a7a5a" opacity=".6"/>
      <rect x="118" y="142" width="80" height="2.6" fill="#8a7a5a" opacity=".6"/>
      <path d="M232 60c10-6 18 0 14 10" stroke="#8a4a1a" stroke-width="3" fill="none" opacity=".6"/>`),

    /* E11 الكبك */
    cufflink: () => box(`
      <ellipse cx="150" cy="150" rx="120" ry="26" fill="#000" opacity=".4"/>
      <g transform="translate(150,112)">
        <ellipse cx="0" cy="0" rx="34" ry="24" fill="url(#mt)" stroke="#8a6a2a" stroke-width="3"/>
        <ellipse cx="0" cy="-2" rx="20" ry="13" fill="#e8cf94" opacity=".8"/>
        <path d="M-10 -2l8 6 12-12" stroke="#8a6a2a" stroke-width="3" fill="none"/>
        <path d="M28 8c14 6 16 18 6 26" stroke="#c8a35a" stroke-width="4" fill="none"/>
      </g>
      <g opacity=".5" stroke="#3a4a58" stroke-width="1.4">
        <path d="M20 190h260M20 40h260"/>
      </g>
      <text x="150" y="204" text-anchor="middle" font-size="12" fill="#7d8b99" font-family="sans-serif">تحت المكتب — ناحية الشمال</text>`),

    /* E12 التقرير الممزوق */
    report: () => box(`
      <g transform="translate(-6,0)">
        ${paper(46, 26, 150, 150, -6)}
        ${paper(96, 40, 150, 150, 8)}
      </g>
      <g fill="#3a2a1a" font-family="sans-serif" transform="rotate(8 170 110)">
        <text x="112" y="70" font-size="11">تقرير تقييم — مخطوطات</text>
        <text x="112" y="90" font-size="10">العميل: س. عبد الحكيم</text>
        <text x="112" y="108" font-size="10">التاريخ: الثلاثاء ١٠ ديسمبر</text>
        <text x="112" y="128" font-size="11" fill="#8a2f2f">أرفض التقييم — السعر غير منطقي</text>
        <text x="112" y="150" font-size="11">توقيع: د. ماجد شلبي</text>
      </g>
      <path d="M150 26l18 40-22 18 12 34-26 12" stroke="#8a7a5a" stroke-width="2.4" fill="none" opacity=".7"/>
      <path d="M60 180c40-10 90-10 140 0" stroke="#000" stroke-width="8" opacity=".2"/>`),

    /* E13 كوب القهوة */
    coffee: () => box(`
      <ellipse cx="150" cy="180" rx="80" ry="14" fill="#000" opacity=".4"/>
      <g transform="translate(150,110)">
        <path d="M-38 0h76l-10 56h-56z" fill="#e2d8bf"/>
        <ellipse cx="0" cy="0" rx="38" ry="13" fill="#c9bda3"/>
        <ellipse cx="0" cy="1" rx="30" ry="10" fill="#3a2418"/>
        <path d="M38 10c20 0 20 26 0 26" stroke="#e2d8bf" stroke-width="7" fill="none"/>
        <path d="M-22 30h44" stroke="#8a2f2f" stroke-width="3" opacity=".6"/>
        <text x="0" y="44" font-size="9" fill="#6b5a3a" text-anchor="middle" font-family="sans-serif">قهوة النادي</text>
      </g>
      <path d="M150 40c-10-16 10-24 0-38M182 44c-10-16 10-24 0-38" stroke="#cfd6df" stroke-width="2.5" fill="none" opacity=".2"/>`),

    /* E14 إيصال التاكسي */
    taxi: () => box(`
      ${paper(88, 20, 124, 180, -3)}
      <g fill="#3a2a1a" font-family="monospace" font-size="9">
        <text x="100" y="46">تاكسي النيل</text>
        <text x="100" y="64">١٢ ديسمبر ٢٠٢٦</text>
        <text x="100" y="80">من: المهندسين</text>
        <text x="100" y="96">إلى: الزمالك</text>
        <text x="100" y="118">الوقت: ٧:٥٥ م</text>
        <text x="100" y="134">الأجرة: ٤٨ ج.م</text>
        <text x="100" y="158">فاتورة رقم ٠٤٤٨</text>
      </g>
      <path d="M100 170h100" stroke="#8a7a5a" stroke-width="1.6"/>
      <path d="M104 180l40-6 30 8" stroke="#3a2a1a" stroke-width="2" fill="none" opacity=".6"/>
      <g transform="translate(150,196)" opacity=".8">
        <rect x="-14" y="-6" width="28" height="12" rx="3" fill="#3a2a1a"/>
        <text x="0" y="3" font-size="7" fill="#e2d8bf" text-anchor="middle" font-family="sans-serif">٧:٥٥</text>
      </g>`),

    /* E15 النافذة */
    window: () => box(`
      <rect x="30" y="24" width="240" height="172" fill="#0b1218" stroke="#3a4a58" stroke-width="8"/>
      <rect x="44" y="38" width="212" height="144" fill="#16283a"/>
      <path d="M150 38v144M44 110h212" stroke="#3a4a58" stroke-width="7"/>
      <circle cx="200" cy="70" r="16" fill="#dfe6ea" opacity=".5"/>
      <rect x="132" y="152" width="36" height="10" rx="3" fill="#8a9099"/>
      <rect x="132" y="146" width="36" height="6" rx="2" fill="#b9bec6"/>
      <path d="M44 38h212v144H44z" fill="none" stroke="#2a3440" stroke-width="2"/>
      <g stroke="#d9a24a" stroke-width="2" opacity=".6" fill="none">
        <path d="M60 46c22 18 26 40 10 60M240 46c-22 18-26 40-10 60"/>
      </g>
      <text x="150" y="212" text-anchor="middle" font-size="12" fill="#7d8b99" font-family="sans-serif">الطلاء سليم — محدش خرج من هنا</text>`),

    /* E16 رسالة التهديد */
    letter: () => box(`
      ${paper(40, 24, 220, 168, -2)}
      <g fill="#2a2018" font-family="serif">
        <text x="150" y="56" font-size="12" text-anchor="middle">سليم،</text>
        <text x="60" y="82" font-size="11">آخر مرة أقولها: المخطوطة تيجي عندي</text>
        <text x="60" y="102" font-size="11">أو مفيش حد في السوق هيعرف قيمتها.</text>
        <text x="60" y="122" font-size="11">إنت عارف أنا مين وعارف أقدر أعمل إيه.</text>
        <text x="60" y="152" font-size="11">م. شلبي</text>
      </g>
      <path d="M60 160c40-6 80-6 120 0" stroke="#8a2f2f" stroke-width="2" opacity=".7"/>
      <path d="M188 30l24 24-10 10-24-24z" fill="#8a2f2f" opacity=".7"/>
      <circle cx="196" cy="42" r="9" fill="none" stroke="#e8dfc6" stroke-width="2" opacity=".8"/>`),

    /* E17 الممر والمزلاج */
    bolt: () => box(`
      <rect x="24" y="20" width="252" height="180" rx="6" fill="#241a12" stroke="#3a2a1c" stroke-width="4"/>
      <rect x="44" y="40" width="212" height="140" fill="#2e2116"/>
      <g stroke="#4a3524" stroke-width="3"><path d="M44 86h212M44 134h212"/></g>
      <rect x="196" y="94" width="40" height="16" rx="3" fill="#8a9099"/>
      <rect x="228" y="86" width="12" height="32" rx="3" fill="#b9bec6"/>
      <rect x="238" y="78" width="26" height="12" rx="3" fill="#5a626c"/>
      <path d="M258 88c12 8 14 22 4 32" stroke="#8a9099" stroke-width="4" fill="none"/>
      <g fill="#8d7a5f" opacity=".5">
        <ellipse cx="90" cy="160" rx="8" ry="12" transform="rotate(-14 90 160)"/>
        <ellipse cx="120" cy="172" rx="7" ry="11" transform="rotate(-10 120 172)"/>
        <ellipse cx="152" cy="158" rx="8" ry="12" transform="rotate(-16 152 158)"/>
      </g>
      <text x="150" y="212" text-anchor="middle" font-size="12" fill="#7d8b99" font-family="sans-serif">المزلاج مقفول من بره</text>`)
  };

  function get(key) { return (items[key] || items.clock)(); }

  return {get, keys: Object.keys(items)};
})();
