/* ===== art.js — رسومات SVG أصلية =====
   كل الشخصيات بترسم من نفس الدالة، عشان تفضل بنفس الشكل في كل الشاشات. */

const Art = (() => {

  const wrap = (vb, inner, extra = '') =>
    `<svg viewBox="${vb}" ${extra} xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`;

  /* ---------- رأس وشخصية ---------- */
  // بورتريه نص-واقعي: نفس البنية لكل الشخصيات، والفروق في الشعر والملامح والهدوم.
  function portrait(p, size = 0) {
    const id = 'p' + p.id.replace(/[^a-z0-9]/gi, '');
    const s = p;

    const hair = (() => {
      switch (s.hairStyle) {
        case 'tied':
          return `
            <path d="M99 143c-3-45 21-75 51-75s54 30 51 75c-4-19-10-31-17-37-13-11-55-11-68 0-7 6-13 18-17 37z" fill="${s.hair}"/>
            <path d="M150 68c-22 0-40 12-48 30 14-12 32-18 50-16 16 2 30 9 40 19-7-20-22-33-42-33z" fill="${s.hairLight}" opacity=".5"/>
            <path d="M100 146c-9 16-12 34-8 52 3 13 10 20 17 22-9-14-11-34-6-52 1-6 0-14-3-22z" fill="${s.hair}" opacity=".95"/>
            <path d="M200 150c9 20 12 42 6 60-4 11-11 16-18 17 10-14 12-36 8-56-1-7 0-14 4-21z" fill="${s.hair}" opacity=".95"/>
            <path d="M196 152c12 22 14 46 4 66-4 8-10 12-16 12 8-16 10-38 6-58z" fill="${s.hairLight}" opacity=".35"/>`;
        case 'short':
          return `
            <path d="M101 140c-1-40 21-68 49-68s50 28 49 68c-4-17-9-27-15-33-12-10-56-10-68 0-6 6-11 16-15 33z" fill="${s.hair}"/>
            <path d="M150 72c-20 0-36 10-45 26 14-10 30-15 47-13 15 2 28 8 38 17-8-18-21-30-40-30z" fill="${s.hairLight}" opacity=".45"/>
            <path d="M103 132c-6 2-9 8-8 15 1 6 4 9 8 10-3-8-3-17 0-25z" fill="${s.hair}" opacity=".8"/>
            <path d="M197 132c6 2 9 8 8 15-1 6-4 9-8 10 3-8 3-17 0-25z" fill="${s.hair}" opacity=".8"/>`;
        case 'gray':
          return `
            <path d="M103 138c-1-36 19-62 47-62 27 0 47 25 47 60-6-15-13-24-22-28-15-7-35-7-48 0-9 5-17 15-24 30z" fill="${s.hair}"/>
            <path d="M150 76c-18 0-32 8-41 22 13-8 27-12 42-11 13 1 25 6 34 14-8-16-19-25-35-25z" fill="${s.hairLight}" opacity=".6"/>
            <path d="M106 136c-5 1-7 6-6 12 1 5 3 8 6 9-2-7-2-14 0-21z" fill="${s.hair}" opacity=".7"/>`;
        case 'cap':
          return `
            <path d="M101 118c0-32 22-56 49-56s49 24 49 56c-6-14-14-22-24-25-14-5-36-5-50 0-10 3-18 11-24 25z" fill="#cfc7b2"/>
            <path d="M99 116c20-15 45-22 51-22s31 7 51 22c3 2 2 8-3 9-36 8-60 8-96 0-5-1-6-7-3-9z" fill="#e6dfcb"/>
            <path d="M99 116c20-15 45-22 51-22 7 0 15 1 22 3-27 5-52 12-74 23-2-2-1-4 1-4z" fill="#fff" opacity=".4"/>
            <path d="M100 122c33 9 67 9 100 0" stroke="#b3ab97" stroke-width="2.2" fill="none" opacity=".75"/>
            <path d="M118 104c10-6 22-9 32-9s22 3 32 9" stroke="#d9d2be" stroke-width="1.8" fill="none" opacity=".6"/>`;
        default:
          return '';
      }
    })();

    const glasses = s.glasses ? `
      <g fill="none" stroke="#cfc7b2" stroke-width="2" opacity=".95">
        <rect x="112" y="130" width="30" height="24" rx="8"/>
        <rect x="158" y="130" width="30" height="24" rx="8"/>
        <path d="M142 140c4-2 12-2 16 0"/>
        <path d="M112 136c-8-2-13 0-17 5"/>
        <path d="M188 136c8-2 13 0 17 5"/>
      </g>
      <g fill="#a9d2d8" opacity=".13">
        <path d="M114 133h26v18c-10 2-20-4-26-18z"/><path d="M160 133h26v18c-10 2-20-4-26-18z"/>
      </g>` : '';

    const stache = s.stache ? `
      <path d="M134 187c5-4 11-4 15-1 4-3 10-3 15 1-5 3-11 3-15 0-4 3-10 3-15 0z" fill="${s.hair}" opacity=".95"/>
      <path d="M137 187c4 1 9 1 12 0M151 187c3 1 8 1 12 0" stroke="${s.hairLight || s.hair}" stroke-width="1" fill="none" opacity=".4"/>` : '';

    const beard = s.beard ? `
      <path d="M108 146c0 28 17 50 42 50s42-22 42-50c-2 20-18 32-42 32s-40-12-42-32z" fill="${s.beardColor || '#3b3a36'}" opacity=".82"/>
      <path d="M124 194c7 5 45 5 52 0-3 9-12 14-26 14s-23-5-26-14z" fill="${s.beardColor || '#3b3a36'}" opacity=".9"/>
      <path d="M136 184c4-3 24-3 28 0-4 3-24 3-28 0z" fill="${s.beardColor || '#3b3a36'}" opacity=".85"/>
      <g fill="${s.beardColor || '#3b3a36'}" opacity=".35">
        <circle cx="126" cy="180" r="1"/><circle cx="132" cy="186" r="1"/><circle cx="140" cy="192" r="1"/>
        <circle cx="160" cy="192" r="1"/><circle cx="170" cy="184" r="1"/><circle cx="176" cy="176" r="1"/>
      </g>` : '';

    const lips = s.lipstick
      ? `<path d="M139 190c4-3 18-3 22 0 2 1 1 4-1 5-4 3-16 3-20 0-2-1-2-4-1-5z" fill="${s.lipstick}"/>
         <path d="M141 191c5-1 15-1 20 0" stroke="#5a2020" stroke-width="1.1" fill="none" opacity=".45"/>`
      : `<path d="M140 190c4-3 16-3 20 0-4 4-16 4-20 0z" fill="#8a4a44" opacity=".45"/>
         <path d="M140 190c4-3 16-3 20 0" stroke="#5a3230" stroke-width="1.4" fill="none" opacity=".75"/>`;

    const wrinkles = s.wrinkles ? `
      <g stroke="#000" stroke-opacity=".13" fill="none" stroke-width="1.5" stroke-linecap="round">
        <path d="M126 118c7-3 14-3 20-1"/><path d="M154 117c7-2 14-2 20 1"/>
        <path d="M114 156c3 6 3 12 1 17"/><path d="M186 156c-3 6-3 12-1 17"/>
        <path d="M126 196c5 3 10 4 14 4"/><path d="M160 200c4 0 9-1 14-4"/>
      </g>
      <g stroke="#fff" stroke-opacity=".07" fill="none" stroke-width="1.2">
        <path d="M124 126c8-3 16-3 24-1"/><path d="M152 125c8-2 16-2 24 1"/>
      </g>` : '';

    const collar = (() => {
      const base = `<path d="M150 226c-40 0-76 18-92 52-10 20-16 46-18 76h220c-2-30-8-56-18-76-16-32-52-50-92-50z" fill="${s.cloth}"/>`;
      if (s.garment === 'galabeya') return base + `
        <path d="M150 230l-15 28 15 24 15-24z" fill="${s.cloth2}" opacity=".9"/>
        <path d="M128 246c-12 8-20 18-26 30M172 246c12 8 20 18 26 30" stroke="${s.cloth2}" stroke-width="3" fill="none" opacity=".6"/>
        <circle cx="150" cy="292" r="2.6" fill="${s.cloth2}"/><circle cx="150" cy="310" r="2.6" fill="${s.cloth2}"/><circle cx="150" cy="328" r="2.6" fill="${s.cloth2}"/>
        <path d="M60 300c26 10 60 14 90 14s64-4 90-14" stroke="${s.cloth2}" stroke-width="2" fill="none" opacity=".35"/>`;
      if (s.garment === 'suit') return base + `
        <path d="M150 232l-24 20 24 66 24-66z" fill="${s.cloth2}"/>
        <path d="M126 246l-16 14 22 28 14-16z" fill="#e8e2d4" opacity=".9"/>
        <path d="M174 246l16 14-22 28-14-16z" fill="#e8e2d4" opacity=".9"/>
        <path d="M150 262l-8 16 8 34 8-34z" fill="${s.tie || '#6b3a3a'}"/>
        <path d="M142 262h16" stroke="#3a2a2a" stroke-width="2"/>`;
      if (s.garment === 'blouse') return base + `
        <path d="M150 230l-20 18 20 16 20-16z" fill="${s.cloth2}"/>
        <path d="M130 244c-9 5-15 12-19 20M170 244c9 5 15 12 19 20" stroke="${s.cloth2}" stroke-width="2.4" fill="none"/>
        <path d="M150 276v18" stroke="${s.cloth2}" stroke-width="2" opacity=".6"/>
        <circle cx="150" cy="300" r="3.4" fill="${s.acc || '#c8a35a'}"/>
        <path d="M150 300c-8 4-14 10-18 18M150 300c8 4 14 10 18 18" stroke="${s.cloth2}" stroke-width="1.6" fill="none" opacity=".5"/>`;
      return base + `
        <path d="M150 232l-22 20 22 18 22-18z" fill="${s.cloth2}"/>
        <path d="M128 246l-18 16 24 20M172 246l18 16-24 20" stroke="${s.cloth2}" stroke-width="2.4" fill="none" opacity=".7"/>`;
    })();

    const inner = `
      <defs>
        <radialGradient id="${id}bg" cx="50%" cy="16%" r="82%">
          <stop offset="0" stop-color="${s.bg1}"/><stop offset="1" stop-color="${s.bg2}"/>
        </radialGradient>
        <linearGradient id="${id}skin" x1="0.15" y1="0" x2="0.9" y2="1">
          <stop offset="0" stop-color="${s.skinHi || s.skin}"/><stop offset="55%" stop-color="${s.skin}"/><stop offset="1" stop-color="${s.skinShade}"/>
        </linearGradient>
        <radialGradient id="${id}rim" cx="76%" cy="18%" r="62%">
          <stop offset="0" stop-color="#f0c274" stop-opacity=".42"/>
          <stop offset="55%" stop-color="#f0c274" stop-opacity=".05"/>
          <stop offset="1" stop-color="#f0c274" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${id}halo" cx="50%" cy="50%" r="50%">
          <stop offset="45%" stop-color="#000" stop-opacity=".3"/><stop offset="100%" stop-color="#000" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${id}vig" cx="50%" cy="42%" r="70%">
          <stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".55"/>
        </radialGradient>
      </defs>

      <rect width="300" height="360" fill="url(#${id}bg)"/>
      <g opacity=".14" stroke="#fff" stroke-width="1">
        <path d="M0 296h300M0 316h300"/><path d="M34 0v360M266 0v360" opacity=".6"/>
      </g>
      <ellipse cx="150" cy="146" rx="118" ry="132" fill="url(#${id}halo)"/>

      ${collar}
      <path d="M129 184h42v52c0 9-42 9-42 0z" fill="url(#${id}skin)"/>
      <path d="M129 190c7 14 14 20 21 22-9 9-16 7-21 2z" fill="#000" opacity=".18"/>
      <path d="M129 226c12 8 30 8 42 0" stroke="#000" stroke-opacity=".12" stroke-width="3" fill="none"/>

      <path d="M101 126C101 90 121 66 150 66C179 66 199 90 199 126C199 150 193 172 181 186C171 198 161 203 150 203C139 203 129 198 119 186C107 172 101 150 101 126Z" fill="url(#${id}skin)"/>
      <ellipse cx="100" cy="142" rx="6.5" ry="10" fill="${s.skin}"/>
      <ellipse cx="200" cy="142" rx="6.5" ry="10" fill="${s.skin}"/>
      <path d="M101 126C101 90 121 66 150 66c5 0 10 1 15 2-28 8-45 32-45 62 0 32 17 56 45 64-25 2-64-25-64-68z" fill="#000" opacity=".09"/>
      <path d="M150 196c-14 0-24 6-24 14 0 4 6 6 24 6s24-2 24-6c0-8-10-14-24-14z" fill="#000" opacity=".07"/>

      ${hair}

      <g>
        <path d="M115 129c6-4 14-5 20-2" stroke="${s.hair}" stroke-width="3.8" fill="none" stroke-linecap="round"/>
        <path d="M165 127c6-3 14-2 20 2" stroke="${s.hair}" stroke-width="3.8" fill="none" stroke-linecap="round"/>
        <path d="M117 145c4-6 14-6 18 0-4 6-14 6-18 0z" fill="#f1e9dc"/>
        <path d="M165 145c4-6 14-6 18 0-4 6-14 6-18 0z" fill="#f1e9dc"/>
        <circle cx="126" cy="145" r="4.6" fill="${s.eye || '#3a2b22'}"/>
        <circle cx="174" cy="145" r="4.6" fill="${s.eye || '#3a2b22'}"/>
        <circle cx="126" cy="145" r="2" fill="#100c09"/>
        <circle cx="174" cy="145" r="2" fill="#100c09"/>
        <circle cx="124.6" cy="143.4" r="1.2" fill="#fff" opacity=".9"/>
        <circle cx="172.6" cy="143.4" r="1.2" fill="#fff" opacity=".9"/>
        <path d="M116 144c5-7 15-7 20 0" stroke="#2a1d16" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"/>
        <path d="M164 144c5-7 15-7 20 0" stroke="#2a1d16" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"/>
        <path d="M118 151c4 2 10 2 14 0M168 151c4 2 10 2 14 0" stroke="#000" stroke-opacity=".1" stroke-width="1.2" fill="none"/>
        <path d="M151 140c1 11 0 19-3 24 2 3 6 3 8 1" stroke="#000" stroke-opacity=".17" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <ellipse cx="145" cy="168" rx="3.6" ry="2.2" fill="#000" opacity=".14"/>
        <ellipse cx="155" cy="168" rx="3.6" ry="2.2" fill="#000" opacity=".14"/>
        <path d="M151 142v16" stroke="#fff" stroke-opacity=".14" stroke-width="2.4"/>
        <ellipse cx="122" cy="166" rx="9" ry="6" fill="#b4473f" opacity=".08"/>
        <ellipse cx="178" cy="166" rx="9" ry="6" fill="#b4473f" opacity=".08"/>
        <ellipse cx="150" cy="196" rx="14" ry="5" fill="#000" opacity=".05"/>
      </g>
      ${stache}
      ${beard}
      ${lips}
      ${glasses}
      ${wrinkles}

      <rect width="300" height="360" fill="url(#${id}rim)" style="mix-blend-mode:screen"/>
      <rect width="300" height="360" fill="url(#${id}vig)"/>`;
    return wrap('0 0 300 360', inner, size ? `width="${size}" height="${Math.round(size * 1.2)}"` : '');
  }

  const people = {
    huda: {id:'huda', skin:'#dcaa86', skinHi:'#ecc3a2', skinShade:'#ab7554', hair:'#2b201a', hairLight:'#4a382b', hairStyle:'tied',
      cloth:'#33505f', cloth2:'#28414d', acc:'#c8a35a', bg1:'#2b3d49', bg2:'#0b1015', garment:'blouse', lipstick:'#9c4a45', eye:'#3b2a20'},
    tareq: {id:'tareq', skin:'#cc9770', skinHi:'#e0b189', skinShade:'#9d6b48', hair:'#221b16', hairLight:'#3d3129', hairStyle:'short',
      cloth:'#3b3139', cloth2:'#2b232a', bg1:'#35312e', bg2:'#0b0e12', garment:'shirt', stache:true, eye:'#2e211a'},
    maged: {id:'maged', skin:'#d5a884', skinHi:'#e6c0a0', skinShade:'#a87c5c', hair:'#8e8779', hairLight:'#b8afa0', hairStyle:'gray',
      cloth:'#2c3139', cloth2:'#232830', tie:'#6b3a3a', bg1:'#2c3238', bg2:'#0a0d11', garment:'suit',
      glasses:true, beard:true, beardColor:'#8e8779', wrinkles:true, eye:'#3a3027'},
    saber: {id:'saber', skin:'#c4936f', skinHi:'#d9ad8a', skinShade:'#94684a', hair:'#9a9488', hairLight:'#c0b9a9', hairStyle:'cap',
      cloth:'#c6bfa9', cloth2:'#a49b84', bg1:'#2d3330', bg2:'#090c0f', garment:'galabeya',
      stache:true, wrinkles:true, eye:'#2e2620'},
    salem: {id:'salem', skin:'#d09e78', skinHi:'#e2b791', skinShade:'#a2734f', hair:'#6f6656', hairLight:'#9a9184', hairStyle:'gray',
      cloth:'#3b3a44', cloth2:'#2c2b34', bg1:'#262b33', bg2:'#090c10', garment:'suit', glasses:true, wrinkles:true, eye:'#3a2f26'}
  };

  function person(key, size) { return portrait(people[key] || people.saber, size); }

  function silhouette(size) {
    return wrap('0 0 300 360', `
      <rect width="300" height="360" fill="#0b0e13"/>
      <ellipse cx="150" cy="142" rx="48" ry="60" fill="#1b2029"/>
      <path d="M150 232c-40 0-76 18-92 50-10 20-16 46-18 78h220c-2-32-8-58-18-78-16-32-52-50-92-50z" fill="#1b2029"/>`,
      size ? `width="${size}" height="${Math.round(size * 1.2)}"` : '');
  }

  /* ---------- أيقونة العدسة (شعار) ---------- */
  function magnifier() {
    return wrap('0 0 240 240', `
      <defs>
        <radialGradient id="mg" cx="35%" cy="30%" r="75%">
          <stop offset="0" stop-color="#f0c274" stop-opacity=".95"/><stop offset="1" stop-color="#8a6428" stop-opacity=".9"/>
        </radialGradient>
        <radialGradient id="mgglass" cx="40%" cy="30%" r="80%">
          <stop offset="0" stop-color="#1c2a36"/><stop offset="1" stop-color="#080b10"/>
        </radialGradient>
      </defs>
      <circle cx="106" cy="106" r="68" fill="url(#mgglass)" stroke="url(#mg)" stroke-width="11"/>
      <circle cx="106" cy="106" r="55" fill="none" stroke="#d9a24a" stroke-width="1" opacity=".25"/>
      <g opacity=".9" fill="none" stroke="#d9a24a" stroke-linecap="round">
        <path d="M106 74c14 0 22 10 22 22 0 14-16 18-16 30" stroke-width="5"/>
        <circle cx="112" cy="140" r="4" fill="#d9a24a" stroke="none"/>
        <path d="M78 150c-14-10-22-26-22-44" stroke-width="2" opacity=".35"/>
      </g>
      <path d="M158 158 L208 208" stroke="url(#mg)" stroke-width="20" stroke-linecap="round"/>
      <path d="M160 160 L204 204" stroke="#f0c274" stroke-width="5" stroke-linecap="round" opacity=".45"/>
      <circle cx="70" cy="70" r="26" fill="#fff" opacity=".05"/>`);
  }

  /* ---------- كارت القضية ---------- */
  function caseThumb() {
    return wrap('0 0 640 300', `
      <defs>
        <linearGradient id="ctsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1b2a38"/><stop offset="1" stop-color="#0a0e13"/>
        </linearGradient>
        <radialGradient id="ctlamp" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#f0c274" stop-opacity=".55"/><stop offset="1" stop-color="#f0c274" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="300" fill="url(#ctsky)"/>
      <g opacity=".5" stroke="#2a3644" stroke-width="2" fill="#111820">
        <rect x="40" y="70" width="120" height="170" rx="4"/>
        <rect x="480" y="50" width="120" height="190" rx="4"/>
        <path d="M40 120h120M100 70v170M480 110h120M540 50v190"/>
      </g>
      <ellipse cx="330" cy="180" rx="170" ry="130" fill="url(#ctlamp)"/>
      <g>
        <rect x="250" y="150" width="180" height="16" rx="4" fill="#3a2a1c"/>
        <rect x="262" y="166" width="12" height="70" fill="#2b1f14"/><rect x="406" y="166" width="12" height="70" fill="#2b1f14"/>
        <rect x="300" y="120" width="70" height="32" rx="4" fill="#241a11"/>
        <path d="M300 128h70" stroke="#d9a24a" stroke-width="2" opacity=".7"/>
        <circle cx="392" cy="138" r="16" fill="#0e1319" stroke="#d9a24a" stroke-width="3"/>
        <path d="M392 126v12l8 6" stroke="#f0c274" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </g>
      <g opacity=".9">
        <rect x="180" y="230" width="280" height="6" rx="3" fill="#1a222c"/>
        <path d="M320 236c-30 0-60 10-80 30h160c-20-20-50-30-80-30z" fill="#161d26"/>
      </g>
      <rect width="640" height="300" fill="url(#ctsky)" opacity=".25"/>`);
  }

  return {wrap, portrait, person, people, silhouette, magnifier, caseThumb};
})();
