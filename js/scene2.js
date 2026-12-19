/* ===== scene2.js — مشهد المقصورة + رسومات أدلة القضية القصيرة + بورتريهاتها ===== */

const Scene2 = (() => {
  function compartment() {
    return `<svg viewBox="0 0 1000 700" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مقصورة قطار: كرسيين متقابلين، ترابيزة، شباك على الليل، باب منزلق، وسلّم أمتعة">
      <defs>
        <linearGradient id="cw2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2a2a33"/><stop offset="1" stop-color="#14161c"/>
        </linearGradient>
        <linearGradient id="cf2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3a2f28"/><stop offset="1" stop-color="#1a1410"/>
        </linearGradient>
        <linearGradient id="cn2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0c1a26"/><stop offset="1" stop-color="#050a10"/>
        </linearGradient>
        <radialGradient id="cl2" cx="50%" cy="0%" r="70%">
          <stop offset="0" stop-color="#f0c274" stop-opacity=".38"/><stop offset="1" stop-color="#f0c274" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="cv2" cx="50%" cy="45%" r="72%">
          <stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".72"/>
        </radialGradient>
        <linearGradient id="cseat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3f4a58"/><stop offset="1" stop-color="#232b35"/>
        </linearGradient>
      </defs>

      <rect width="1000" height="700" fill="url(#cw2)"/>
      <g opacity=".16" stroke="#9fb0c0" stroke-width="1">
        <path d="M0 90h1000M0 180h1000M0 270h1000"/>
        <path d="M120 0v520M320 0v520M680 0v520M880 0v520"/>
      </g>

      <!-- الأرضية -->
      <rect y="520" width="1000" height="180" fill="url(#cf2)"/>
      <g stroke="#5a4a34" stroke-width="2" opacity=".35"><path d="M0 570h1000M0 626h1000M0 676h1000"/></g>

      <!-- سلّم الأمتعة -->
      <g>
        <rect x="60" y="60" width="820" height="16" rx="6" fill="#4a3a2a"/>
        <path d="M120 76v-16M300 76v-16M700 76v-16M880 76v-16" stroke="#4a3a2a" stroke-width="4"/>
        <rect x="140" y="76" width="120" height="46" rx="5" fill="#2e3a46" stroke="#3f4a58" stroke-width="3"/>
        <rect x="700" y="80" width="96" height="40" rx="5" fill="#3a3038" stroke="#4a3a48" stroke-width="3"/>
      </g>

      <!-- الشباك -->
      <g>
        <rect x="300" y="130" width="400" height="250" rx="14" fill="#0b1218" stroke="#3a3f48" stroke-width="10"/>
        <rect x="318" y="148" width="364" height="214" rx="8" fill="url(#cn2)"/>
        <g opacity=".7">
          <circle cx="560" cy="190" r="16" fill="#dfe6ea" opacity=".4"/>
          <path d="M318 330c60-18 120-6 180-24s120-30 184-10v66H318z" fill="#0d1b26"/>
        </g>
        <g stroke="#f0c274" stroke-width="3" opacity=".35">
          <path d="M318 300h60M420 270h70M540 290h60M640 260h40"/>
        </g>
        <path d="M318 148h364v214H318z" fill="none" stroke="#2a3038" stroke-width="3"/>
        <rect x="470" y="372" width="60" height="10" rx="4" fill="#8a9099"/>
      </g>

      <!-- كرسي سلمى (شمال) -->
      <g>
        <rect x="90" y="400" width="250" height="150" rx="10" fill="url(#cseat)"/>
        <rect x="90" y="400" width="250" height="34" rx="10" fill="#4a5666"/>
        <rect x="104" y="440" width="222" height="96" rx="8" fill="#2b3542" opacity=".7"/>
        <path d="M90 540h250v18H90z" fill="#1c232c"/>
      </g>
      <!-- كرسي حسن (يمين) -->
      <g>
        <rect x="660" y="400" width="250" height="150" rx="10" fill="url(#cseat)"/>
        <rect x="660" y="400" width="250" height="34" rx="10" fill="#4a5666"/>
        <rect x="674" y="440" width="222" height="96" rx="8" fill="#2b3542" opacity=".7"/>
        <path d="M660 540h250v18H660z" fill="#1c232c"/>
      </g>

      <!-- الترابيزة -->
      <g>
        <rect x="380" y="470" width="240" height="16" rx="6" fill="#5a4632"/>
        <rect x="396" y="486" width="12" height="70" fill="#3a2c1e"/>
        <rect x="592" y="486" width="12" height="70" fill="#3a2c1e"/>
        <g transform="translate(470,462)">
          <ellipse cx="0" cy="8" rx="20" ry="5" fill="#000" opacity=".3"/>
          <path d="M-14 0h28l-4 8h-20z" fill="#d8ccae"/>
          <ellipse cx="0" cy="0" rx="14" ry="5" fill="#b8a888"/>
        </g>
      </g>

      <!-- جاكت حسن على كرسيه + السلسلة -->
      <g>
        <path d="M690 400c20-10 70-10 92 0l10 96c-24 10-88 10-112 0z" fill="#3a414d"/>
        <path d="M700 404l36 60 36-60" fill="none" stroke="#2a3038" stroke-width="4"/>
        <path d="M736 470v22" stroke="#5a626c" stroke-width="2"/>
        <g transform="translate(760,520)">
          <path d="M-18 0c8-6 20-4 24 2-8 6-18 6-24 0z" fill="#cfd6df"/>
          <path d="M-16 2c8 3 16 3 22 0" stroke="#8a9099" stroke-width="1.6" fill="none"/>
          <circle cx="6" cy="-1" r="5" fill="none" stroke="#cfd6df" stroke-width="2"/>
        </g>
      </g>

      <!-- شنطة سلمى تحت كرسيها -->
      <g transform="translate(200,556)">
        <rect x="-70" y="-34" width="140" height="70" rx="10" fill="#5a3a2e" stroke="#3a2620" stroke-width="3"/>
        <path d="M-60 -34v70" stroke="#3a2620" stroke-width="2" opacity=".5"/>
        <path d="M-40 -34h80" stroke="#c8a35a" stroke-width="4"/>
        <circle cx="-6" cy="-34" r="4" fill="#c8a35a"/>
        <path d="M20 -34h18" stroke="#8a9099" stroke-width="3"/>
        <path d="M34 -32l10 4-8 5" stroke="#b4473f" stroke-width="2.4" fill="none"/>
      </g>

      <!-- علبة تحت الكرسي -->
      <g transform="translate(300,586)">
        <rect x="-22" y="-14" width="44" height="28" rx="4" fill="#4a2f3a" stroke="#6b3a4a" stroke-width="2"/>
        <path d="M-22 -6h44" stroke="#6b3a4a" stroke-width="2"/>
        <ellipse cx="0" cy="-2" rx="12" ry="4" fill="#2a1a22" opacity=".7"/>
      </g>

      <!-- الباب المنزلق -->
      <g>
        <rect x="920" y="140" width="70" height="380" rx="6" fill="#1b2028" stroke="#3a3f48" stroke-width="6"/>
        <rect x="930" y="150" width="50" height="360" rx="4" fill="#2b323c"/>
        <rect x="944" y="300" width="22" height="8" rx="4" fill="#c8a35a"/>
        <rect x="944" y="330" width="22" height="8" rx="4" fill="#c8a35a"/>
      </g>

      <!-- جاكت رجب على المشجب -->
      <g transform="translate(905,250)">
        <path d="M-18 0c-8 30-8 70 0 96 10 6 26 6 36 0 8-26 8-66 0-96-10-6-26-6-36 0z" fill="#243038"/>
        <path d="M-14 4l14 30 14-30" fill="none" stroke="#18222a" stroke-width="3"/>
        <circle cx="0" cy="-8" r="6" fill="#3a4a58"/>
      </g>

      <ellipse cx="500" cy="60" rx="380" ry="180" fill="url(#cl2)"/>
      <rect width="1000" height="700" fill="url(#cv2)" pointer-events="none"/>

      <g class="hot-layer">
        <g class="hot" data-obj="seatH" tabindex="0" role="button" aria-label="كرسي حسن">
          <rect x="656" y="396" width="258" height="160" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="786" cy="476" r="90" fill="#d9a24a" style="filter:blur(16px)"/>
          <circle class="hot-ring" cx="786" cy="476" r="74"/>
        </g>
        <g class="hot" data-obj="bagS" tabindex="0" role="button" aria-label="شنطة سلمى">
          <rect x="120" y="516" width="170" height="90" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="200" cy="556" r="66" fill="#d9a24a" style="filter:blur(14px)"/>
          <circle class="hot-ring" cx="200" cy="556" r="52"/>
        </g>
        <g class="hot" data-obj="window" tabindex="0" role="button" aria-label="الشباك">
          <rect x="298" y="128" width="404" height="254" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="500" cy="250" r="110" fill="#d9a24a" style="filter:blur(18px)"/>
          <circle class="hot-ring" cx="500" cy="250" r="96"/>
        </g>
        <g class="hot" data-obj="door" tabindex="0" role="button" aria-label="باب المقصورة">
          <rect x="916" y="136" width="78" height="388" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="955" cy="330" r="70" fill="#d9a24a" style="filter:blur(14px)"/>
          <circle class="hot-ring" cx="955" cy="330" r="58"/>
        </g>
        <g class="hot" data-obj="pocket" tabindex="0" role="button" aria-label="جيب جاكت حسن">
          <circle cx="736" cy="440" r="44" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="736" cy="440" r="40" fill="#d9a24a" style="filter:blur(10px)"/>
          <circle class="hot-ring" cx="736" cy="440" r="32"/>
        </g>
        <g class="hot" data-obj="receipt" tabindex="0" role="button" aria-label="إيصال في جيب جاكت ناظر العربة">
          <circle cx="898" cy="272" r="32" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="898" cy="272" r="28" fill="#d9a24a" style="filter:blur(10px)"/>
          <circle class="hot-ring" cx="898" cy="272" r="22"/>
        </g>
        <g class="hot" data-obj="coat" tabindex="0" role="button" aria-label="جاكت ناظر العربة">
          <rect x="878" y="236" width="56" height="110" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="906" cy="330" r="34" fill="#d9a24a" style="filter:blur(10px)"/>
          <circle class="hot-ring" cx="906" cy="330" r="26"/>
        </g>
        <g class="hot" data-obj="box" tabindex="0" role="button" aria-label="علبة تحت كرسي سلمى">
          <circle cx="300" cy="586" r="34" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="300" cy="586" r="30" fill="#d9a24a" style="filter:blur(10px)"/>
          <circle class="hot-ring" cx="300" cy="586" r="24"/>
        </g>
      </g>
    </svg>`;
  }

  function heroTrain() {
    return `<svg viewBox="0 0 1200 560" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="شباك قطار ليلي وضوء بيعدي">
      <defs>
        <linearGradient id="ht" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#12202c"/><stop offset="1" stop-color="#060a0e"/>
        </linearGradient>
        <linearGradient id="htl" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#f0c274" stop-opacity="0"/><stop offset=".5" stop-color="#f0c274" stop-opacity=".5"/><stop offset="1" stop-color="#f0c274" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="560" fill="url(#ht)"/>
      <rect x="180" y="70" width="840" height="380" rx="26" fill="#0a1119" stroke="#2a3038" stroke-width="14"/>
      <rect x="200" y="90" width="800" height="340" rx="14" fill="#0b1a24"/>
      <g opacity=".8">
        <circle cx="860" cy="160" r="26" fill="#dfe6ea" opacity=".35"/>
        <path d="M200 340c120-40 220-10 340-50s240-40 460-10v140H200z" fill="#08121a"/>
        <g fill="#f0c274" opacity=".5">
          <rect x="250" y="360" width="10" height="10"/><rect x="420" y="330" width="8" height="8"/>
          <rect x="640" y="350" width="8" height="8"/><rect x="880" y="320" width="10" height="10"/>
        </g>
      </g>
      <rect x="180" y="300" width="840" height="26" fill="url(#htl)" opacity=".5"/>
      <rect x="180" y="70" width="840" height="380" rx="26" fill="none" stroke="#0a0d12" stroke-width="6"/>
      <path d="M600 450v60" stroke="#2a3038" stroke-width="10"/>
    </svg>`;
  }

  return { compartment, heroTrain };
})();

if (typeof Scene !== 'undefined') {
  Scene.compartment = Scene2.compartment;
  Scene.heroTrain = Scene2.heroTrain;
}

/* ---------- بورتريهات القضية القصيرة ---------- */
(() => {
  const P = {
    salma: { id: 'salma', skin: '#d9a884', skinHi: '#ecc5a4', skinShade: '#a87754', hair: '#2a1d18', hairLight: '#4a3528', hairStyle: 'tied',
      cloth: '#7a2f33', cloth2: '#5e2428', acc: '#c8a35a', bg1: '#33262a', bg2: '#0b0d11', garment: 'blouse', lipstick: '#9c4a45', eye: '#3b2a20' },
    ragab: { id: 'ragab', skin: '#c1906c', skinHi: '#d8ad8a', skinShade: '#916546', hair: '#8e8779', hairLight: '#b8afa0', hairStyle: 'cap',
      cloth: '#243038', cloth2: '#1a242c', bg1: '#26302f', bg2: '#090c0f', garment: 'uniform', stache: true, wrinkles: true, eye: '#2e2620' }
  };
  const orig = Art.person;
  Art.person = function (key, size) {
    if (P[key]) return Art.portrait(P[key], size);
    return orig(key, size);
  };
})();

/* ---------- رسومات أدلة القضية القصيرة ---------- */
(() => {
  const box = (inner) => `<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="s2b" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#1a222c"/><stop offset="1" stop-color="#0a0d12"/></radialGradient>
      <linearGradient id="s2p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#efe6cf"/><stop offset="1" stop-color="#cdbf9d"/></linearGradient>
      <linearGradient id="s2m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfe6ea"/><stop offset="1" stop-color="#8a9099"/></linearGradient>
      <filter id="s2sh"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity=".55"/></filter>
    </defs>
    <rect width="300" height="220" fill="url(#s2b)"/>
    <g filter="url(#s2sh)">${inner}</g>
  </svg>`;

  const EV = {
    chain: () => box(`
      <ellipse cx="150" cy="180" rx="100" ry="14" fill="#000" opacity=".4"/>
      <path d="M40 150c30-50 70-70 110-70s80 20 110 70" stroke="url(#s2m)" stroke-width="9" fill="none" stroke-linecap="round"/>
      <g fill="none" stroke="url(#s2m)" stroke-width="7">
        <circle cx="60" cy="128" r="10"/><circle cx="90" cy="106" r="10"/><circle cx="120" cy="92" r="10"/>
        <circle cx="150" cy="86" r="10"/><circle cx="180" cy="92" r="10"/><circle cx="210" cy="106" r="10"/><circle cx="240" cy="128" r="10"/>
      </g>
      <path d="M232 122c14 10 16 28 4 38-10 8-24 4-26-8" stroke="#cfd6df" stroke-width="6" fill="none"/>
      <circle cx="252" cy="140" r="13" fill="none" stroke="#cfd6df" stroke-width="6"/>
      <path d="M246 130l10 20" stroke="#b4473f" stroke-width="3"/>
      <text x="150" y="208" text-anchor="middle" font-size="12" fill="#7d8b99" font-family="sans-serif">الحلقة مفتوحة من الشد</text>`),

    pocket: () => box(`
      <rect x="46" y="30" width="208" height="160" rx="10" fill="#3a414d" stroke="#2a3038" stroke-width="4"/>
      <path d="M46 120h208" stroke="#2a3038" stroke-width="3" opacity=".6"/>
      <path d="M120 86h60v46h-60z" fill="#2a3038" stroke="#1c232c" stroke-width="3"/>
      <path d="M120 86c18-8 42-8 60 0" stroke="#1c232c" stroke-width="3" fill="none"/>
      <path d="M126 132c12 8 36 8 48 0" stroke="#b4473f" stroke-width="2.4" fill="none" opacity=".7"/>
      <g stroke="#8a9099" stroke-width="2" opacity=".6"><path d="M104 100l-8 6M104 112l-10 2M212 100l8 6"/></g>
      <text x="150" y="208" text-anchor="middle" font-size="12" fill="#7d8b99" font-family="sans-serif">الجيب فاضي والقماش متشدّد</text>`),

    thread: () => box(`
      <ellipse cx="150" cy="186" rx="96" ry="14" fill="#000" opacity=".4"/>
      <rect x="60" y="60" width="180" height="110" rx="14" fill="#5a3a2e" stroke="#3a2620" stroke-width="4"/>
      <path d="M60 92h180" stroke="#c8a35a" stroke-width="4"/>
      <g stroke="#8a9099" stroke-width="3">
        <path d="M70 92h160" stroke-dasharray="4 4"/>
      </g>
      <rect x="132" y="86" width="20" height="16" rx="3" fill="#8a9099"/>
      <path d="M152 94c10 2 16 8 14 16-2 6-10 8-14 4" stroke="#b4473f" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M156 108c4 4 10 6 16 4" stroke="#b4473f" stroke-width="3" fill="none" opacity=".8"/>
      <circle cx="176" cy="114" r="3" fill="#b4473f"/>
      <text x="150" y="208" text-anchor="middle" font-size="12" fill="#7d8b99" font-family="sans-serif">خيط أحمر في أسنان السحّاب</text>`),

    box: () => box(`
      <ellipse cx="150" cy="176" rx="86" ry="16" fill="#000" opacity=".45"/>
      <path d="M86 96h128v64H86z" fill="#4a2f3a" stroke="#6b3a4a" stroke-width="4"/>
      <path d="M86 96l64-34 64 34" fill="#5c3a46" stroke="#6b3a4a" stroke-width="4"/>
      <path d="M86 112h128" stroke="#6b3a4a" stroke-width="3"/>
      <ellipse cx="150" cy="112" rx="34" ry="12" fill="#2a1a22"/>
      <ellipse cx="150" cy="110" rx="26" ry="8" fill="#1a1016"/>
      <text x="150" y="208" text-anchor="middle" font-size="12" fill="#7d8b99" font-family="sans-serif">علبة مخملية فاضية</text>`),

    receipt: () => box(`
      <g transform="rotate(-6 150 110)">
        <rect x="96" y="26" width="108" height="164" rx="3" fill="url(#s2p)"/>
        <g fill="#3a2a1a" font-family="monospace" font-size="9">
          <text x="108" y="50">بوفيه العربة ٣</text>
          <text x="108" y="70">شاي × ١  — ١٥ ج</text>
          <text x="108" y="88">ساندويتش — ٣٥ ج</text>
          <text x="108" y="112">الإجمالي: ٥٠ ج</text>
          <text x="108" y="136">١٢:٢٠ ص</text>
          <text x="108" y="160">شكرًا</text>
        </g>
        <path d="M108 172h84" stroke="#8a7a5a" stroke-width="1.4"/>
      </g>`),

    statement: () => box(`
      <g transform="translate(150,110)">
        <path d="M-56 -50h112a10 10 0 0 1 10 10v80a10 10 0 0 1-10 10h-66l-26 20v-20h-20a10 10 0 0 1-10-10v-80a10 10 0 0 1 10-10z" fill="#e8dfc6" stroke="#c9bda3" stroke-width="2"/>
        <g stroke="#8a7a5a" stroke-width="2"><path d="M-40 -26h80M-40 -8h80M-40 10h60M-40 28h44"/></g>
        <circle cx="34" cy="26" r="14" fill="#b4473f" opacity=".15"/>
        <path d="M26 22c6-4 12 0 10 6-2 4-8 6-12 2" stroke="#b4473f" stroke-width="2.4" fill="none"/>
      </g>
      <text x="150" y="206" text-anchor="middle" font-size="12" fill="#7d8b99" font-family="sans-serif">شهادة راكب المقصورة ٩</text>`),

    keycard: () => box(`
      <g transform="translate(150,110) rotate(-12)">
        <circle cx="-30" cy="0" r="18" fill="none" stroke="#c8a35a" stroke-width="7"/>
        <path d="M-12 0h70M42 0v16M58 0v12" stroke="#c8a35a" stroke-width="7" stroke-linecap="round"/>
        <circle cx="-30" cy="0" r="6" fill="#0a0d12"/>
      </g>
      <g opacity=".7" stroke="#8a9099" stroke-width="2" fill="none">
        <rect x="196" y="150" width="46" height="30" rx="4"/>
        <path d="M204 158h30M204 168h20"/>
      </g>
      <text x="150" y="206" text-anchor="middle" font-size="12" fill="#7d8b99" font-family="sans-serif">مفتاح كل المقصورات</text>`)
  };

  const origGet = EvidenceArt.get;
  EvidenceArt.get = function (key) { return EV[key] ? EV[key]() : origGet(key); };
})();
