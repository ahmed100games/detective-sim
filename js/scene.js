/* ===== scene.js — رسم مشهد الجريمة والممر ===== */

const Scene = (() => {

  const hot = (id, label, cx, cy, r, inner) =>
    `<g class="hot" data-obj="${id}" tabindex="0" role="button" aria-label="${label}">
      <circle class="hot-glow" cx="${cx}" cy="${cy}" r="${r + 10}" fill="#d9a24a" opacity="0" style="filter:blur(14px)"/>
      ${inner}
      <circle class="hot-ring" cx="${cx}" cy="${cy}" r="${r}"/>
    </g>`;

  /* ---------------- مشهد المكتب ---------------- */
  function study() {
    const books = (x, y, w, h, seed = 1) => {
      let out = '', cx = x;
      const cols = ['#5c3a34', '#3d4a52', '#6a5a3a', '#44384a', '#2f4440', '#5a4636', '#3a3f4a', '#6b4a3a'];
      let i = 0;
      while (cx < x + w - 8) {
        const bw = 9 + ((i * 7 + seed * 13) % 12);
        const bh = h - ((i * 11 + seed * 5) % 18);
        out += `<rect x="${cx}" y="${y + (h - bh)}" width="${bw}" height="${bh}" fill="${cols[(i + seed) % cols.length]}" opacity="${0.75 + ((i % 3) * 0.08)}"/>`;
        out += `<rect x="${cx}" y="${y + (h - bh) + 6}" width="${bw}" height="2" fill="#d9a24a" opacity=".18"/>`;
        cx += bw + 2; i++;
      }
      return out;
    };

    return `<svg viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مكتب سليم عبد الحكيم: باب مقفول من جوه، نافذة موصدة، رفوف كتب، ومكتب عليه أوراق وكوبايتين شاي">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#202a34"/><stop offset="55%" stop-color="#18212a"/><stop offset="1" stop-color="#101820"/>
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2a2119"/><stop offset="1" stop-color="#120d09"/>
        </linearGradient>
        <linearGradient id="night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#16283a"/><stop offset="1" stop-color="#0a1219"/>
        </linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4a3524"/><stop offset="1" stop-color="#2b1d12"/>
        </linearGradient>
        <linearGradient id="doorG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#3a2718"/><stop offset=".5" stop-color="#4b3320"/><stop offset="1" stop-color="#2a1c11"/>
        </linearGradient>
        <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#f0c274" stop-opacity=".55"/><stop offset="45%" stop-color="#e0a850" stop-opacity=".18"/><stop offset="1" stop-color="#e0a850" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="winGlow" cx="50%" cy="40%" r="60%">
          <stop offset="0" stop-color="#3d6a86" stop-opacity=".5"/><stop offset="1" stop-color="#0a1219" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="vig" cx="50%" cy="45%" r="72%">
          <stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".72"/>
        </radialGradient>
        <linearGradient id="rugG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#5b2f33"/><stop offset="1" stop-color="#341a1e"/>
        </linearGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="6"/></filter>
      </defs>

      <rect width="1200" height="800" fill="url(#wall)"/>
      <!-- ورق حائط -->
      <g opacity=".12" stroke="#8fa2b5" stroke-width="1">
        <path d="M0 40h1200M0 96h1200M0 152h1200M0 208h1200M0 264h1200M0 320h1200M0 376h1200M0 432h1200M0 488h1200"/>
        <path d="M120 0v560M240 0v560M360 0v560M480 0v560M600 0v560M720 0v560M840 0v560M960 0v560M1080 0v560"/>
      </g>
      <!-- إزار خشبي -->
      <rect y="500" width="1200" height="66" fill="#1a232c" opacity=".85"/>
      <rect y="496" width="1200" height="6" fill="#3a4a58" opacity=".7"/>

      <!-- الأرضية -->
      <rect y="560" width="1200" height="240" fill="url(#floor)"/>
      <g stroke="#3a2c1e" stroke-width="2" opacity=".55">
        <path d="M0 600h1200M0 648h1200M0 704h1200M0 764h1200"/>
        <path d="M150 560v240M420 560v240M700 560v240M980 560v240"/>
      </g>
      <rect y="560" width="1200" height="26" fill="#000" opacity=".35" filter="url(#soft)"/>

      <!-- النافذة -->
      <g>
        <rect x="286" y="80" width="290" height="300" rx="6" fill="#0b1218" stroke="#3a4a58" stroke-width="8"/>
        <rect x="298" y="92" width="266" height="276" fill="url(#night)"/>
        <circle cx="500" cy="150" r="22" fill="#dfe6ea" opacity=".55"/>
        <circle cx="500" cy="150" r="40" fill="#dfe6ea" opacity=".08"/>
        <g opacity=".5" fill="#0d1822">
          <path d="M298 300h60v68h-60zM380 280h48v88h-48zM452 310h44v58h-44z"/>
        </g>
        <g fill="#f0c274" opacity=".55">
          <rect x="312" y="330" width="8" height="8"/><rect x="392" y="322" width="8" height="8"/><rect x="470" y="338" width="8" height="8"/>
        </g>
        <path d="M431 92v276M298 240h266" stroke="#3a4a58" stroke-width="7"/>
        <rect x="298" y="92" width="266" height="276" fill="url(#winGlow)"/>
        <path d="M286 96c-26 0-40 22-40 48v212c0 22 14 34 40 34z" fill="#243140" opacity=".9"/>
        <path d="M576 96c26 0 40 22 40 48v212c0 22-14 34-40 34z" fill="#243140" opacity=".9"/>
        <rect x="410" y="362" width="42" height="12" rx="3" fill="#8a9099"/>
        <rect x="410" y="356" width="42" height="6" rx="2" fill="#b9bec6"/>
        <rect x="286" y="80" width="290" height="12" fill="#3a4a58" opacity=".8"/>
      </g>

      <!-- رفوف الكتب: الحيطة الغربية -->
      <g>
        <rect x="28" y="120" width="216" height="380" fill="#241a12" stroke="#3a2a1c" stroke-width="6"/>
        <g>
          <rect x="40" y="136" width="192" height="82" fill="#1a120c"/>
          ${books(44, 142, 184, 74, 2)}
          <rect x="40" y="228" width="192" height="82" fill="#1a120c"/>
          ${books(44, 234, 184, 74, 5)}
          <rect x="40" y="320" width="192" height="82" fill="#1a120c"/>
          ${books(44, 326, 184, 74, 8)}
          <rect x="40" y="412" width="192" height="76" fill="#1a120c"/>
          ${books(44, 418, 184, 68, 3)}
        </g>
      </g>

      <!-- رفوف الحيطة الشرقية (الرف اللي بيتحرك) -->
      <g>
        <rect x="656" y="112" width="248" height="392" fill="#241a12" stroke="#3a2a1c" stroke-width="7"/>
        <g>
          <rect x="670" y="128" width="220" height="86" fill="#1a120c"/>
          ${books(674, 134, 212, 78, 4)}
          <rect x="670" y="224" width="220" height="86" fill="#1a120c"/>
          ${books(674, 230, 212, 78, 7)}
          <rect x="670" y="320" width="220" height="86" fill="#1a120c"/>
          ${books(674, 326, 212, 78, 9)}
          <rect x="670" y="416" width="220" height="74" fill="#1a120c"/>
          ${books(674, 422, 150, 64, 6)}
        </g>
        <!-- أثر القوس النضيف في التراب -->
        <path d="M672 486c40 14 150 14 216-2" stroke="#7d8b99" stroke-width="5" fill="none" opacity=".5" stroke-dasharray="10 7"/>
        <path d="M676 494c44 12 144 12 208-2" stroke="#3a4a58" stroke-width="3" fill="none" opacity=".7"/>
        <!-- الشحم على المفصلة -->
        <rect x="654" y="452" width="10" height="26" rx="3" fill="#c8b06a"/>
        <rect x="896" y="452" width="10" height="26" rx="3" fill="#c8b06a" opacity=".8"/>
      </g>

      <!-- لوحة/مخطط على الحيطة -->
      <g>
        <rect x="590" y="150" width="52" height="74" rx="2" fill="#d8ccae" stroke="#3a2a1c" stroke-width="5"/>
        <g stroke="#7a6a4a" stroke-width="1.4" opacity=".85">
          <path d="M596 162h40M596 174h40M596 186h30M596 198h40M596 210h26"/>
          <path d="M604 156v62M624 156v62"/>
        </g>
      </g>

      <!-- الساعة -->
      <g>
        <circle cx="960" cy="176" r="46" fill="#12181e" stroke="#5a4a34" stroke-width="8"/>
        <circle cx="960" cy="176" r="36" fill="#0d1218"/>
        <g stroke="#c9bda3" stroke-width="2" opacity=".85">
          <path d="M960 146v6M960 200v6M930 176h6M984 176h6M939 155l4 4M977 193l4 4M981 155l-4 4M943 193l-4 4"/>
        </g>
        <path d="M960 176l-2-24" stroke="#e8dfc6" stroke-width="3" stroke-linecap="round"/>
        <path d="M960 176l-19 8" stroke="#e8dfc6" stroke-width="3" stroke-linecap="round"/>
        <circle cx="960" cy="176" r="3" fill="#d9a24a"/>
        <path d="M960 132v-8" stroke="#5a4a34" stroke-width="3"/>
      </g>

      <!-- الباب -->
      <g>
        <rect x="944" y="232" width="212" height="330" fill="#0c1116" stroke="#3a2a1c" stroke-width="8"/>
        <g transform="rotate(-6 1050 400)">
          <rect x="952" y="238" width="196" height="318" fill="url(#doorG)" stroke="#2a1c11" stroke-width="4"/>
          <rect x="972" y="258" width="156" height="118" rx="3" fill="none" stroke="#6b4a2e" stroke-width="3" opacity=".7"/>
          <rect x="972" y="398" width="156" height="138" rx="3" fill="none" stroke="#6b4a2e" stroke-width="3" opacity=".7"/>
          <circle cx="1120" cy="404" r="10" fill="#c8a35a"/>
          <rect x="1086" y="392" width="26" height="26" rx="4" fill="#2a2018" stroke="#c8a35a" stroke-width="3"/>
          <path d="M1099 392v-10a6 6 0 0 1 12 0v10" stroke="#c8a35a" stroke-width="3" fill="none"/>
          <circle cx="1099" cy="405" r="3.5" fill="#0b0e13"/>
        </g>
        <!-- خشب مكسور -->
        <path d="M944 300l16 6-12 12 18 4" stroke="#7a5a3a" stroke-width="3" fill="none"/>
        <path d="M940 470l14-8-6 16 16 2" stroke="#7a5a3a" stroke-width="3" fill="none"/>
        <rect x="930" y="540" width="20" height="26" rx="3" fill="#8a9099" opacity=".6"/>
      </g>

      <!-- السجادة -->
      <path d="M380 660c120-26 380-26 500 0 40 10 40 60 0 70-120 24-380 24-500 0-40-10-40-60 0-70z" fill="url(#rugG)" stroke="#7a4a4a" stroke-width="3" opacity=".95"/>
      <path d="M420 680c110-16 340-16 450 0" stroke="#8a5a5a" stroke-width="2" fill="none" opacity=".6"/>
      <path d="M470 700h300" stroke="#000" stroke-width="10" opacity=".18" stroke-linecap="round"/>

      <!-- الكرسي -->
      <g>
        <rect x="560" y="596" width="108" height="20" rx="8" fill="#3a2a1a"/>
        <rect x="560" y="440" width="108" height="160" rx="14" fill="#4a3524" stroke="#2b1d12" stroke-width="3"/>
        <rect x="572" y="452" width="84" height="120" rx="10" fill="#5a4128" opacity=".7"/>
        <rect x="566" y="612" width="14" height="70" fill="#2b1d12"/>
        <rect x="648" y="612" width="14" height="70" fill="#2b1d12"/>
      </g>

      <!-- المكتب -->
      <g>
        <rect x="418" y="470" width="392" height="26" rx="6" fill="#5a4128" stroke="#2b1d12" stroke-width="4"/>
        <rect x="418" y="496" width="392" height="96" fill="#3a2a1a"/>
        <rect x="430" y="506" width="150" height="76" rx="4" fill="#2b1d12" stroke="#4a3524" stroke-width="3"/>
        <rect x="596" y="506" width="90" height="76" rx="4" fill="#2b1d12" stroke="#4a3524" stroke-width="3"/>
        <rect x="696" y="506" width="102" height="76" rx="4" fill="#2b1d12" stroke="#4a3524" stroke-width="3"/>
        <circle cx="505" cy="544" r="5" fill="#c8a35a"/><circle cx="641" cy="544" r="5" fill="#c8a35a"/><circle cx="747" cy="544" r="5" fill="#c8a35a"/>
        <rect x="430" y="592" width="16" height="120" fill="#2b1d12"/>
        <rect x="782" y="592" width="16" height="120" fill="#2b1d12"/>
        <!-- السحبة المفتوحة -->
        <rect x="596" y="512" width="88" height="64" rx="3" fill="#120d08"/>
        <rect x="596" y="500" width="88" height="12" fill="#4a3524"/>
        <!-- أوراق -->
        <g transform="rotate(-8 480 460)">
          <rect x="440" y="440" width="96" height="30" rx="2" fill="#e2d8bf"/>
          <g stroke="#9a8a68" stroke-width="1.4"><path d="M450 448h74M450 456h60M450 464h70"/></g>
        </g>
        <!-- التليفون -->
        <g transform="translate(700,432)">
          <rect x="0" y="14" width="66" height="26" rx="6" fill="#1a2028" stroke="#3a4a58" stroke-width="3"/>
          <rect x="8" y="20" width="50" height="10" rx="3" fill="#2b3540"/>
          <path d="M4 10h58v8H4z" fill="#242c36"/>
          <path d="M64 16c14 4 16 22 6 30" stroke="#3a4a58" stroke-width="3" fill="none"/>
        </g>
      </g>

      <!-- كوبايتين شاي -->
      <g>
        <g transform="translate(486,452)">
          <ellipse cx="0" cy="16" rx="17" ry="5" fill="#000" opacity=".3"/>
          <path d="M-13 0h26l-4 15h-18z" fill="#d8ccae"/>
          <ellipse cx="0" cy="0" rx="13" ry="5" fill="#b8a888"/>
          <ellipse cx="0" cy="0" rx="10" ry="3.6" fill="#6b3a2a"/>
          <path d="M13 3c8 0 8 9 0 9" stroke="#d8ccae" stroke-width="2.6" fill="none"/>
          <rect x="-9" y="1" width="18" height="3" fill="#a02c2c" opacity=".75"/>
        </g>
        <g transform="translate(534,458)">
          <ellipse cx="0" cy="14" rx="15" ry="4" fill="#000" opacity=".3"/>
          <path d="M-11 0h22l-3 13h-16z" fill="#cfc3a6"/>
          <ellipse cx="0" cy="0" rx="11" ry="4" fill="#a89878"/>
          <ellipse cx="0" cy="0" rx="8" ry="2.8" fill="#5a3020"/>
          <path d="M11 2c7 0 7 8 0 8" stroke="#cfc3a6" stroke-width="2.4" fill="none"/>
        </g>
      </g>

      <!-- المسند البرونزي على الأرض -->
      <g transform="translate(700,676)">
        <ellipse cx="0" cy="26" rx="34" ry="9" fill="#000" opacity=".45"/>
        <path d="M-16 26 L-10 -8 h20 L16 26z" fill="#6a5a3a"/>
        <circle cx="0" cy="-18" r="12" fill="#7a6a44"/>
        <path d="M-8 -26c2-8 14-8 16 0-4-3-12-3-16 0z" fill="#5a4a2e"/>
        <path d="M-4 -6h8v14h-8z" fill="#5a4a2e" opacity=".7"/>
        <path d="M10 -8c8-6 16-4 20 4-8-2-14 0-20 4z" fill="#6a5a3a"/>
        <path d="M6 -20c4-2 8-2 11 1" stroke="#3a2a1a" stroke-width="2" fill="none" opacity=".8"/>
        <circle cx="12" cy="-24" r="2.4" fill="#8c2f2f" opacity=".8"/>
      </g>

      <!-- سلة المهملات -->
      <g transform="translate(846,650)">
        <path d="M-24 0h48l-6 58h-36z" fill="#2a3138" stroke="#3f4a56" stroke-width="3"/>
        <g stroke="#4a5562" stroke-width="2"><path d="M-14 6v44M-2 6v44M10 6v44"/></g>
        <path d="M-20 -6h40" stroke="#3f4a56" stroke-width="4"/>
        <path d="M6 -4l14-16 8 6-12 14z" fill="#e2d8bf"/>
        <path d="M2 2l10 8" stroke="#c9bda3" stroke-width="3"/>
      </g>

      <!-- الكبك تحت المكتب -->
      <g transform="translate(742,700)">
        <ellipse cx="0" cy="4" rx="9" ry="3" fill="#000" opacity=".5"/>
        <ellipse cx="0" cy="0" rx="7" ry="5" fill="#c8a35a" stroke="#8a6a2a" stroke-width="1.5"/>
        <ellipse cx="0" cy="-1" rx="3.5" ry="2.4" fill="#e8cf94"/>
      </g>

      <!-- قطعة قماش في إطار الباب -->
      <g transform="translate(888,470)">
        <path d="M-14 6c10-10 22-8 26 2-8 10-20 12-26 6z" fill="#39414d"/>
        <path d="M-10 8c6-6 14-4 16 2-5 6-12 7-16 4z" fill="#4a5462"/>
        <path d="M14 2c6 4 8 10 6 16" stroke="#8a9099" stroke-width="1.6" fill="none" opacity=".6"/>
      </g>
      <!-- قصاصة محروقة ورا المكتب -->
      <g transform="translate(806,690)">
        <path d="M-16 4l12-4 14 6 8-2 4 8-30 2z" fill="#d8ccae"/>
        <path d="M-16 4l10 4-2 8-8-4z" fill="#3a2a1a"/>
        <path d="M-2 8l8 3M10 9l6 2" stroke="#8a7a5a" stroke-width="1.2"/>
      </g>

      <!-- إضاءة -->
      <ellipse cx="620" cy="470" rx="330" ry="240" fill="url(#lampGlow)"/>
      <g>
        <ellipse cx="624" cy="470" rx="26" ry="7" fill="#20242a"/>
        <rect x="620" y="430" width="8" height="42" fill="#3a3f47"/>
        <path d="M624 434c0-18 10-26 22-30" stroke="#3a3f47" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M630 400h44l-10 26h-24z" fill="#4a5058" transform="rotate(-18 652 413)"/>
        <ellipse cx="650" cy="428" rx="17" ry="5" fill="#f0c274" opacity=".8" transform="rotate(-18 650 428)"/>
        <path d="M646 430 L600 500 L700 500 Z" fill="#f0c274" opacity=".09"/>
        <ellipse cx="650" cy="424" rx="60" ry="34" fill="#f0c274" opacity=".14"/>
      </g>
      <rect width="1200" height="800" fill="url(#vig)" pointer-events="none"/>
      <g class="hot-layer">
        <g class="hot" data-obj="rug" tabindex="0" role="button" aria-label="السجادة والباركيه">
          <rect x="400" y="636" width="470" height="126" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="630" cy="700" r="78" fill="#d9a24a" style="filter:blur(16px)"/>
          <circle class="hot-ring" cx="630" cy="700" r="62"/>
        </g>
        <g class="hot" data-obj="door" tabindex="0" role="button" aria-label="الباب">
          <rect x="930" y="228" width="232" height="342" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="1045" cy="400" r="120" fill="#d9a24a" style="filter:blur(18px)"/>
          <circle class="hot-ring" cx="1045" cy="400" r="100"/>
        </g>
        <g class="hot" data-obj="window" tabindex="0" role="button" aria-label="الشباك">
          <rect x="284" y="78" width="294" height="304" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="431" cy="230" r="120" fill="#d9a24a" style="filter:blur(18px)"/>
          <circle class="hot-ring" cx="431" cy="230" r="104"/>
        </g>
        <g class="hot" data-obj="shelfGap" tabindex="0" role="button" aria-label="فراغ في الرف">
          <rect x="664" y="296" width="236" height="118" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="782" cy="355" r="70" fill="#d9a24a" style="filter:blur(14px)"/>
          <circle class="hot-ring" cx="782" cy="355" r="58"/>
        </g>
        <g class="hot" data-obj="shelfEast" tabindex="0" role="button" aria-label="الرف الشرقي">
          <rect x="650" y="428" width="260" height="112" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="779" cy="484" r="66" fill="#d9a24a" style="filter:blur(14px)"/>
          <circle class="hot-ring" cx="779" cy="484" r="54"/>
        </g>
        <g class="hot" data-obj="desk" tabindex="0" role="button" aria-label="مكتب سليم">
          <rect x="418" y="426" width="392" height="184" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="614" cy="520" r="110" fill="#d9a24a" style="filter:blur(16px)"/>
          <circle class="hot-ring" cx="614" cy="520" r="92"/>
        </g>
        <g class="hot" data-obj="clock" tabindex="0" role="button" aria-label="ساعة الحائط">
          <circle cx="960" cy="176" r="52" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="960" cy="176" r="58" fill="#d9a24a" style="filter:blur(12px)"/>
          <circle class="hot-ring" cx="960" cy="176" r="48"/>
        </g>
        <g class="hot" data-obj="plan" tabindex="0" role="button" aria-label="خريطة في برواز">
          <rect x="584" y="144" width="68" height="88" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="618" cy="188" r="48" fill="#d9a24a" style="filter:blur(12px)"/>
          <circle class="hot-ring" cx="618" cy="188" r="40"/>
        </g>
        <g class="hot" data-obj="cups" tabindex="0" role="button" aria-label="كوبايتين شاي">
          <circle cx="512" cy="460" r="46" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="512" cy="460" r="42" fill="#d9a24a" style="filter:blur(10px)"/>
          <circle class="hot-ring" cx="512" cy="460" r="34"/>
        </g>
        <g class="hot" data-obj="phone" tabindex="0" role="button" aria-label="التليفون الأرضي">
          <circle cx="734" cy="446" r="44" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="734" cy="446" r="40" fill="#d9a24a" style="filter:blur(10px)"/>
          <circle class="hot-ring" cx="734" cy="446" r="32"/>
        </g>
        <g class="hot" data-obj="waste" tabindex="0" role="button" aria-label="سلة المهملات">
          <circle cx="846" cy="678" r="46" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="846" cy="678" r="42" fill="#d9a24a" style="filter:blur(10px)"/>
          <circle class="hot-ring" cx="846" cy="678" r="34"/>
        </g>
        <g class="hot" data-obj="statuette" tabindex="0" role="button" aria-label="تمثال برونزي على الأرض">
          <circle cx="700" cy="672" r="42" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="700" cy="672" r="38" fill="#d9a24a" style="filter:blur(10px)"/>
          <circle class="hot-ring" cx="700" cy="672" r="30"/>
        </g>
        <g class="hot" data-obj="drawer" tabindex="0" role="button" aria-label="درج المكتب المقفول">
          <rect x="598" y="502" width="86" height="66" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="641" cy="536" r="40" fill="#d9a24a" style="filter:blur(10px)"/>
          <circle class="hot-ring" cx="641" cy="536" r="30"/>
        </g>
        <g class="hot" data-obj="cloth" tabindex="0" role="button" aria-label="حاجة عالقة في إطار الباب">
          <circle cx="888" cy="470" r="40" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="888" cy="470" r="36" fill="#d9a24a" style="filter:blur(10px)"/>
          <circle class="hot-ring" cx="888" cy="470" r="28"/>
        </g>
        <g class="hot" data-obj="scrap" tabindex="0" role="button" aria-label="ورقة ورا المكتب">
          <circle cx="806" cy="690" r="34" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="806" cy="690" r="30" fill="#d9a24a" style="filter:blur(10px)"/>
          <circle class="hot-ring" cx="806" cy="690" r="24"/>
        </g>
        <g class="hot" data-obj="cufflink" tabindex="0" role="button" aria-label="حاجة صغيرة تحت المكتب">
          <circle cx="748" cy="706" r="26" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="748" cy="706" r="24" fill="#d9a24a" style="filter:blur(8px)"/>
          <circle class="hot-ring" cx="748" cy="706" r="18"/>
        </g>
      </g>
    </svg>`;
  }

  /* ---------------- الممر القديم ---------------- */
  function corridor() {
    return `<svg viewBox="0 0 1200 700" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="الممر القديم ورا رفوف المكتب: باب الرف من الناحية التانية، أثر أقدام، وسلّم خلفي، وباب مخزن صغير مقفول بمزلاج">
      <defs>
        <linearGradient id="cw" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#171c22"/><stop offset="45%" stop-color="#232a31"/><stop offset="100%" stop-color="#0e1216"/>
        </linearGradient>
        <linearGradient id="cf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2a241d"/><stop offset="1" stop-color="#100c09"/>
        </linearGradient>
        <radialGradient id="bulb" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#f0c274" stop-opacity=".8"/><stop offset="40%" stop-color="#e0a850" stop-opacity=".2"/><stop offset="1" stop-color="#e0a850" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="cvig" cx="50%" cy="45%" r="70%">
          <stop offset="50%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".8"/>
        </radialGradient>
        <linearGradient id="moon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8fb4c9" stop-opacity=".45"/><stop offset="1" stop-color="#8fb4c9" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#cw)"/>
      <!-- طوب -->
      <g stroke="#2e3742" stroke-width="2" opacity=".55">
        ${Array.from({ length: 9 }, (_, r) => `<path d="M0 ${60 + r * 62}h1200"/>`).join('')}
        ${Array.from({ length: 9 }, (_, r) => Array.from({ length: 9 }, (_, c) => `<path d="M${(c * 140) + (r % 2 ? 70 : 0)} ${60 + r * 62}v62"/>`).join('')).join('')}
      </g>
      <!-- أرضية -->
      <rect y="520" width="1200" height="180" fill="url(#cf)"/>
      <g stroke="#3a2f22" stroke-width="2" opacity=".5">
        <path d="M0 566h1200M0 620h1200M0 676h1200"/>
        <path d="M240 520v180M520 520v180M820 520v180M1060 520v180"/>
      </g>

      <!-- باب الرف من ناحية الممر -->
      <g>
        <rect x="60" y="120" width="220" height="400" fill="#1d140d" stroke="#3a2a1c" stroke-width="7"/>
        <rect x="76" y="136" width="188" height="368" fill="#2a1c12"/>
        <g fill="#5c3a34">
          ${Array.from({ length: 22 }, (_, i) => `<rect x="${84 + (i % 8) * 23}" y="${146 + Math.floor(i / 8) * 52}" width="18" height="${40 - (i % 3) * 6}" opacity=".7"/>`).join('')}
        </g>
        <circle cx="250" cy="330" r="8" fill="#c8a35a"/>
        <path d="M60 140c-14 8-18 24-18 40v300" stroke="#3a2a1c" stroke-width="6" fill="none"/>
      </g>

      <!-- السلّم الخلفي -->
      <g>
        <rect x="880" y="130" width="200" height="390" fill="#0d1216" stroke="#2a3440" stroke-width="6"/>
        <rect x="892" y="142" width="176" height="378" fill="#131c24"/>
        <g stroke="#4a5a68" stroke-width="4">
          <path d="M900 200h160M900 260h160M900 320h160M900 380h160M900 440h160"/>
          <path d="M910 190v260M1050 190v260"/>
        </g>
        <rect x="892" y="142" width="176" height="378" fill="url(#moon)"/>
        <path d="M980 430c30 0 50 20 50 50s-20 40-50 40-50-10-50-40 20-50 50-50z" fill="#8fb4c9" opacity=".12"/>
      </g>

      <!-- باب المخزن -->
      <g>
        <rect x="400" y="200" width="180" height="320" fill="#241a12" stroke="#3a2a1c" stroke-width="6"/>
        <rect x="412" y="212" width="156" height="296" fill="#2e2116"/>
        <g stroke="#4a3524" stroke-width="3"><path d="M412 280h156M412 360h156M412 440h156"/></g>
        <rect x="556" y="352" width="30" height="14" rx="3" fill="#8a9099"/>
        <rect x="580" y="346" width="10" height="26" rx="3" fill="#b9bec6"/>
        <rect x="588" y="340" width="22" height="10" rx="3" fill="#5a626c"/>
        <path d="M604 348c10 6 12 18 4 26" stroke="#8a9099" stroke-width="4" fill="none"/>
        <text x="490" y="196" font-size="15" fill="#7d8b99" font-family="sans-serif" text-anchor="middle">مخزن</text>
      </g>

      <!-- أثر أقدام -->
      <g fill="#8d7a5f" opacity=".5">
        <ellipse cx="640" cy="600" rx="9" ry="14" transform="rotate(-14 640 600)"/>
        <ellipse cx="672" cy="628" rx="8" ry="13" transform="rotate(-10 672 628)"/>
        <ellipse cx="706" cy="596" rx="9" ry="14" transform="rotate(-16 706 596)"/>
        <ellipse cx="742" cy="626" rx="8" ry="13" transform="rotate(-8 742 626)"/>
        <ellipse cx="778" cy="592" rx="9" ry="14" transform="rotate(-14 778 592)"/>
      </g>
      <path d="M300 640c60-14 140-18 200-6" stroke="#5a2a2a" stroke-width="3" fill="none" opacity=".5" stroke-dasharray="6 8"/>

      <!-- لمبة -->
      <g>
        <path d="M620 0v96" stroke="#3a3a42" stroke-width="3"/>
        <circle cx="620" cy="104" r="12" fill="#f0c274" opacity=".95"/>
        <ellipse cx="620" cy="150" rx="220" ry="200" fill="url(#bulb)"/>
      </g>
      <rect width="1200" height="700" fill="url(#cvig)" pointer-events="none"/>
      <g class="hot-layer">
        <g class="hot" data-obj="stairs" tabindex="0" role="button" aria-label="السلّم الخلفي">
          <rect x="878" y="128" width="204" height="394" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="980" cy="320" r="110" fill="#d9a24a" style="filter:blur(16px)"/>
          <circle class="hot-ring" cx="980" cy="320" r="92"/>
        </g>
        <g class="hot" data-obj="cdoor" tabindex="0" role="button" aria-label="باب الرف من الناحية التانية">
          <rect x="58" y="118" width="224" height="404" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="170" cy="320" r="110" fill="#d9a24a" style="filter:blur(16px)"/>
          <circle class="hot-ring" cx="170" cy="320" r="92"/>
        </g>
        <g class="hot" data-obj="storeroom" tabindex="0" role="button" aria-label="باب المخزن">
          <rect x="398" y="198" width="186" height="324" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="490" cy="356" r="90" fill="#d9a24a" style="filter:blur(14px)"/>
          <circle class="hot-ring" cx="490" cy="356" r="76"/>
        </g>
        <g class="hot" data-obj="prints" tabindex="0" role="button" aria-label="أثر أقدام">
          <rect x="610" y="560" width="230" height="110" fill="#d9a24a" fill-opacity="0.001"/>
          <circle class="hot-glow" cx="720" cy="610" r="72" fill="#d9a24a" style="filter:blur(14px)"/>
          <circle class="hot-ring" cx="720" cy="610" r="58"/>
        </g>
      </g>
    </svg>`;
  }

  /* ---------------- صورة المقدمة ---------------- */
  function hero() {
    return `<svg viewBox="0 0 1200 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مدخل المكتب ليلًا: ضوء كهرماني من تحت الباب المقفول">
      <defs>
        <linearGradient id="hbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#131b24"/><stop offset="1" stop-color="#070a0e"/>
        </linearGradient>
        <linearGradient id="hlight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f0c274" stop-opacity=".9"/><stop offset="1" stop-color="#f0c274" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="hglow" cx="50%" cy="70%" r="50%">
          <stop offset="0" stop-color="#e0a850" stop-opacity=".35"/><stop offset="1" stop-color="#e0a850" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1200" height="620" fill="url(#hbg)"/>
      <g opacity=".5" stroke="#2a3644" stroke-width="2">
        <path d="M0 90h1200M0 190h1200M0 300h1200"/>
        <path d="M120 0v620M340 0v620M860 0v620M1080 0v620"/>
      </g>
      <ellipse cx="600" cy="470" rx="420" ry="200" fill="url(#hglow)"/>
      <g>
        <rect x="360" y="90" width="480" height="470" fill="#1a120c" stroke="#3a2a1c" stroke-width="10"/>
        <rect x="386" y="116" width="196" height="200" fill="none" stroke="#5a4028" stroke-width="4" opacity=".7"/>
        <rect x="618" y="116" width="196" height="200" fill="none" stroke="#5a4028" stroke-width="4" opacity=".7"/>
        <rect x="386" y="340" width="196" height="196" fill="none" stroke="#5a4028" stroke-width="4" opacity=".7"/>
        <rect x="618" y="340" width="196" height="196" fill="none" stroke="#5a4028" stroke-width="4" opacity=".7"/>
        <circle cx="410" cy="360" r="12" fill="#c8a35a"/>
        <rect x="396" y="348" width="28" height="26" rx="4" fill="#2a2018" stroke="#c8a35a" stroke-width="3"/>
        <path d="M360 556h480v14H360z" fill="#f0c274" opacity=".85"/>
        <path d="M360 556h480v34H360z" fill="url(#hlight)"/>
      </g>
      <g opacity=".9">
        <path d="M0 620h1200v-30H0z" fill="#0a0d12"/>
        <path d="M120 560h240v60H120zM840 560h240v60H840z" fill="#0d1116"/>
      </g>
    </svg>`;
  }

  return {study, corridor, hero, hot};
})();
