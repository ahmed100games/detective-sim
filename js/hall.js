/* ===== hall.js — مشهد الطرقة والمدخل ===== */

const SceneHall = (() => {
  function hall() {
    return `<svg viewBox="0 0 1200 700" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="طرقة الفيلا: باب كبير، سجادة مدخل، كشك البواب، وبوابة خدمة">
      <defs>
        <linearGradient id="hw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#242c35"/><stop offset="1" stop-color="#141a20"/>
        </linearGradient>
        <linearGradient id="hf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3a3226"/><stop offset="1" stop-color="#16110c"/>
        </linearGradient>
        <radialGradient id="hl" cx="50%" cy="20%" r="60%">
          <stop offset="0" stop-color="#f0c274" stop-opacity=".26"/><stop offset="1" stop-color="#f0c274" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="hv" cx="50%" cy="45%" r="72%">
          <stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".7"/>
        </radialGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#hw)"/>
      <g opacity=".13" stroke="#9fb0c0" stroke-width="1">
        <path d="M0 90h1200M0 180h1200M0 270h1200M0 360h1200"/>
        <path d="M180 0v520M420 0v520M760 0v520M1020 0v520"/>
      </g>
      <rect y="520" width="1200" height="180" fill="url(#hf)"/>
      <g stroke="#5a4a34" stroke-width="2" opacity=".45">
        <path d="M0 570h1200M0 626h1200M0 676h1200"/>
        <path d="M200 520v180M520 520v180M840 520v180M1080 520v180"/>
      </g>

      <g>
        <rect x="430" y="90" width="300" height="430" fill="#1b120b" stroke="#3a2a1c" stroke-width="9"/>
        <rect x="446" y="106" width="126" height="398" fill="#3a2718"/>
        <rect x="588" y="106" width="126" height="398" fill="#33220f"/>
        <g stroke="#6b4a2e" stroke-width="2.5" opacity=".55">
          <path d="M446 190h126M446 300h126M446 410h126M588 190h126M588 300h126M588 410h126"/>
        </g>
        <circle cx="560" cy="310" r="9" fill="#c8a35a"/>
        <circle cx="600" cy="310" r="9" fill="#c8a35a"/>
        <path d="M430 84h300v10H430z" fill="#3a2a1c"/>
      </g>

      <g>
        <rect x="60" y="220" width="260" height="300" fill="#1a222a" stroke="#2e3a46" stroke-width="6"/>
        <rect x="84" y="250" width="212" height="120" rx="6" fill="#0e151b" stroke="#3a4a58" stroke-width="4"/>
        <g opacity=".5" stroke="#5a7a90" stroke-width="2"><path d="M84 310h212M190 250v120"/></g>
        <rect x="84" y="396" width="212" height="18" rx="4" fill="#2a3440"/>
        <g transform="translate(140,404)">
          <rect x="-18" y="-44" width="36" height="44" rx="4" fill="#3a4a58"/>
          <path d="M-18 -44h36" stroke="#5a6a78" stroke-width="3"/>
          <ellipse cx="0" cy="-50" rx="26" ry="6" fill="#2a3440"/>
        </g>
        <g transform="translate(238,392)">
          <path d="M-16 0h32l-4 26h-24z" fill="#e2d8bf"/>
          <ellipse cx="0" cy="0" rx="16" ry="6" fill="#c9bda3"/>
          <ellipse cx="0" cy="0" rx="12" ry="4" fill="#3a2418"/>
          <path d="M16 4c10 0 10 12 0 12" stroke="#e2d8bf" stroke-width="4" fill="none"/>
          <text x="0" y="20" font-size="7" fill="#6b5a3a" text-anchor="middle" font-family="sans-serif">قهوة النيل</text>
        </g>
        <text x="190" y="208" font-size="15" fill="#7d8b99" font-family="sans-serif" text-anchor="middle">كشك البواب</text>
      </g>

      <g>
        <path d="M470 520h220l60 170H410z" fill="#5b2f33" opacity=".9" stroke="#7a4a4a" stroke-width="3"/>
        <path d="M500 540h160l40 130H460z" fill="none" stroke="#8a5a5a" stroke-width="2" opacity=".6"/>
      </g>
      <g transform="translate(600,612) rotate(-12)">
        <rect x="-16" y="-10" width="32" height="22" rx="2" fill="#e8dfc6"/>
        <g stroke="#8a7a5a" stroke-width="1.4"><path d="M-10 -4h20M-10 2h14M-10 8h18"/></g>
      </g>

      <g>
        <rect x="960" y="300" width="190" height="230" fill="#141c22" stroke="#2a3440" stroke-width="6"/>
        <rect x="978" y="318" width="154" height="212" fill="#20303a"/>
        <g stroke="#3a4a58" stroke-width="3"><path d="M978 380h154M978 450h154M1055 318v212"/></g>
        <circle cx="1010" cy="420" r="7" fill="#8a9099"/>
        <path d="M978 318h154" stroke="#4a5a68" stroke-width="5"/>
        <path d="M1140 330c14 40 14 120 0 190" stroke="#2a3440" stroke-width="5" fill="none"/>
        <text x="1055" y="286" font-size="14" fill="#7d8b99" font-family="sans-serif" text-anchor="middle">بوابة الخدمة</text>
      </g>

      <ellipse cx="600" cy="120" rx="420" ry="260" fill="url(#hl)"/>
      <rect width="1200" height="700" fill="url(#hv)" pointer-events="none"/>
      <g class="hot-layer">
        <g class="hot" data-obj="hallDoor" tabindex="0" role="button" aria-label="الباب الرئيسي">
          <rect x="428" y="88" width="304" height="434" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="580" cy="300" r="110" fill="#d9a24a" style="filter:blur(16px)"/>
          <circle class="hot-ring" cx="580" cy="300" r="92"/>
        </g>
        <g class="hot" data-obj="booth" tabindex="0" role="button" aria-label="كشك البواب">
          <rect x="58" y="218" width="264" height="304" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="190" cy="360" r="100" fill="#d9a24a" style="filter:blur(16px)"/>
          <circle class="hot-ring" cx="190" cy="360" r="86"/>
        </g>
        <g class="hot" data-obj="gate" tabindex="0" role="button" aria-label="بوابة الخدمة">
          <rect x="958" y="298" width="194" height="234" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="1055" cy="415" r="90" fill="#d9a24a" style="filter:blur(14px)"/>
          <circle class="hot-ring" cx="1055" cy="415" r="76"/>
        </g>
        <g class="hot" data-obj="mat" tabindex="0" role="button" aria-label="سجادة المدخل">
          <rect x="440" y="530" width="280" height="150" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="580" cy="600" r="72" fill="#d9a24a" style="filter:blur(14px)"/>
          <circle class="hot-ring" cx="580" cy="600" r="58"/>
        </g>
      </g>
    </svg>`;
  }
  return {hall};
})();

if (typeof Scene !== 'undefined') Scene.hall = SceneHall.hall;
