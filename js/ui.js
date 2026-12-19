/* ===== ui.js — الشاشات (١): الغلاف، المشهد، الأدلة ===== */

const UI = (() => {
  const S = () => Engine.state;
  const CASE = () => Engine.caseData;
  const $ = id => document.getElementById(id);
  const screenEl = () => $('screen');

  let current = 'menu';
  let interviewId = null;
  let boardSel = [];
  let boardView = { x: 0, y: 0, k: 1 };

  function artFor(key) {
    const map = { study: Scene.study, hall: Scene.hall, corridor: Scene.corridor, compartment: Scene.compartment, hero: Scene.hero, heroTrain: Scene.heroTrain };
    const fn = map[key] || Scene.study;
    return fn();
  }

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ar = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

  /* ---------- أدوات ---------- */
  function toast(msg, kind = '') {
    const t = $('toast');
    t.textContent = msg;
    t.className = 'toast show ' + kind;
    clearTimeout(t._h);
    t._h = setTimeout(() => { t.className = 'toast ' + kind; }, 2400);
  }

  function openModal(html, opts = {}) {
    $('modal-body').innerHTML = html;
    $('modal').hidden = false;
    document.body.style.overflow = 'hidden';
    if (opts.after) opts.after();
  }
  function closeModal() {
    $('modal').hidden = true;
    $('modal-body').innerHTML = '';
    document.body.style.overflow = '';
  }

  function setTop(title, tag) {
    $('top-title').textContent = title || CASE().title;
    $('top-case').textContent = tag || CASE().number;
  }

  function renderChrome() {
    const s = S();
    const shortCase = CASE().short;
    document.querySelectorAll('.tab').forEach(t => {
      if (shortCase && (t.dataset.nav === 'board' || t.dataset.nav === 'timeline')) t.hidden = true;
    });
    const inv = ['scene', 'evidence', 'suspects', 'board', 'timeline', 'accuse'].includes(s.screen);
    $('tabbar').hidden = !inv;
    $('topbar').hidden = s.screen === 'menu';
    $('progress-strip').hidden = !inv;
    if (inv) {
      $('progress-fill').style.width = Math.round(Engine.progress() * 100) + '%';
      $('ev-badge').textContent = ar(s.collected.length);
      document.querySelectorAll('.tab').forEach(t => {
        t.classList.toggle('active', t.dataset.nav === s.screen || (s.screen === 'interview' && t.dataset.nav === 'suspects'));
      });
      const acc = document.querySelector('[data-nav="accuse"]');
      if (acc) acc.disabled = s.collected.length < 4;
    }
    $('hint-count').textContent = ar(s.hintLog.length);
    $('btn-sound').setAttribute('aria-pressed', s.sound ? 'true' : 'false');
    document.documentElement.classList.toggle('reduce-motion', !!s.reduceMotion);
  }

  function go(name) {
    S().screen = name;
    Engine.save();
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ---------- الراوتر ---------- */
  const routes = {
    menu: renderMenu, cases: renderCases, intro: renderIntro, scene: renderScene,
    evidence: renderEvidence
  };
  function render() {
    const s = S();
    current = s.screen;
    const fn = routes[s.screen] || renderMenu;
    fn();
    renderChrome();
    screenEl().focus({ preventScroll: true });
  }

  /* ---------- القائمة ---------- */
  function renderMenu() {
    setTop('المحقّق', 'لعبة تحقيق');
    const s = S();
    const hasSave = !!(s.examined.length || s.collected.length);
    screenEl().className = 'screen narrow';
    screenEl().innerHTML = `
      <div class="menu">
        <div class="menu-art">${Art.magnifier()}</div>
        <div>
          <p class="eyebrow">قضية واحدة كاملة — قابلة للعب من أولها لآخرها</p>
          <h2>المحقّق</h2>
          <p class="sub">مكتب مقفول من جوه، راجل مختفي، وأربع شهادات مش متطابقة. افحص، اجمع، قابل، واستنتج.</p>
        </div>
        <div class="menu-btns">
          <button class="btn btn-primary" data-act="new">${hasSave ? 'قضية جديدة' : 'ابدأ التحقيق'}</button>
          ${hasSave ? `<button class="btn" data-act="continue">استكمال «${esc(CASE().title)}» (${Math.round(Engine.progress() * 100)}٪)</button>` : ''}
          <button class="btn btn-ghost" data-act="how">إزاي تلعب</button>
        </div>
        <div class="menu-foot">
          <span>عربي بالكامل</span><span>•</span><span>بيشتغل من غير نت</span><span>•</span><span>بيحفظ تلقائي</span>
        </div>
      </div>`;
    screenEl().querySelector('[data-act="new"]').onclick = () => go('cases');
    const cont = screenEl().querySelector('[data-act="continue"]');
    if (cont) cont.onclick = () => go('scene');
    screenEl().querySelector('[data-act="how"]').onclick = howToPlay;
  }

  function howToPlay() {
    openModal(`
      <h2 id="modal-title" style="margin-bottom:8px">إزاي تلعب</h2>
      <ol class="small" style="line-height:1.9">
        <li><b>افحص المشهد:</b> دوس على أي حاجة في رسمة المكتب. هتلاقي ملاحظة المحقق، وبعض الحاجات بتتحول لدليل في ملفك.</li>
        <li><b>الأدلة:</b> كل دليل ليه وصف ومكان وزمان، وتقدر تكتب ملاحظة، تعلّمه كمهم، وتربطه بدليل تاني.</li>
        <li><b>المشتبهون:</b> اسأل. بعض الأسئلة بتتفتح بس لما تلاقي دليل يخصها. قارن الإجابات ببعضها.</li>
        <li><b>التايم لاين:</b> كل حاجة بتعرفها بتتضاف على الخط. رتّب اللي حصل في الآخر.</li>
        <li><b>اللوحة:</b> اسحب الأدلة والمشتبهين، واربط اللي بينهم علاقة، واكتب سبب الربط.</li>
        <li><b>الاتهام:</b> اختار التفسير والشخص والأدلة، ورتّب الأحداث، وحدد أهم تناقض. الدرجة بتتحسب على كله.</li>
      </ol>
      <p class="small muted">التلميحات في الزرار اللي فوق — ٣ مستويات، ومش بتنقص درجتك.</p>
      <button class="btn btn-primary btn-wide" id="how-close">تمام</button>`,
      { after: () => { $('how-close').onclick = closeModal; } });
  }

  /* ---------- اختيار القضية ---------- */
  function renderCases() {
    setTop('اختيار القضية', 'ملف القضايا');
    screenEl().className = 'screen narrow';
    const list = [window.CASE_LOCKED_ROOM, window.CASE_LAST_TRAIN].filter(Boolean);
    screenEl().innerHTML = `
      <p class="eyebrow">ملف القضايا</p>
      <h2 style="margin-bottom:12px">اختار قضية</h2>
      ${list.map(c => {
        const saved = Engine.hasSave(c.id);
        const susCount = (c.id === 'last-train' ? 2 : 4);
        return `<button class="card case-card" data-case="${c.id}" style="margin-bottom:12px;width:100%">
          <span class="chip ${c.short ? '' : 'amber'} case-ribbon">${c.short ? 'قصيرة — ٥ دقايق' : 'كاملة'}</span>
          <span class="cc-art">${Art.caseThumb()}</span>
          <span class="cc-body" style="display:block">
            <span class="tiny muted">${esc(c.number)}</span>
            <h3 style="font-size:1.2rem;margin:2px 0 4px">${esc(c.title)}</h3>
            <span class="small muted" style="display:block">${esc(c.subtitle)}</span>
            <span class="btn-row" style="margin-top:10px">
              <span class="chip">${ar(susCount)} مشتبهين</span>
              <span class="chip">${ar(c.evidence.length)} دليل</span>
              ${saved ? '<span class="chip ok">فيها تقدم محفوظ</span>' : ''}
            </span>
          </span>
        </button>`;
      }).join('')}
      <button class="btn btn-ghost btn-wide" style="margin-top:6px" data-act="back">رجوع</button>`;
    screenEl().querySelectorAll('[data-case]').forEach(b => b.onclick = () => {
      const resumed = Engine.startCase(b.dataset.case);
      UI.boardSel = [];
      go(resumed ? 'scene' : 'intro');
    });
    screenEl().querySelector('[data-act="back"]').onclick = () => go('menu');
  }

  /* ---------- المقدمة ---------- */
  function renderIntro() {
    setTop(CASE().title, CASE().number);
    const s = S();
    const d = s.difficulty || 'intermediate';
    screenEl().className = 'screen narrow';
    screenEl().innerHTML = `
      <div class="intro-hero">
        ${artFor(CASE().hero || 'hero')}
        <div class="hero-veil"></div>
        <div class="hero-title">
          <p class="eyebrow">${CASE().place}</p>
          <h2>${CASE().title}</h2>
        </div>
      </div>
      <div class="story" style="margin-top:16px">
        <p class="quote">${esc(CASE().intro.hook)}</p>
        ${CASE().intro.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}
        <div class="card" style="padding:12px 14px;margin:14px 0">
          <p class="tiny muted" style="margin:0 0 6px">${CASE().date} — ${CASE().duration}</p>
          <ul class="small" style="margin:0">${CASE().intro.briefing.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
        </div>
      </div>
      <h3 style="margin:18px 0 8px">مستوى الصعوبة</h3>
      <div class="diff-grid">
        ${Object.entries(CASE().difficulties).map(([k, v]) => `
          <div class="diff-opt ${k === d ? 'sel' : ''}" data-diff="${k}" role="radio" tabindex="0" aria-checked="${k === d}">
            <span class="dot"></span>
            <div><h4>${v.name}</h4><p>${v.desc}</p></div>
          </div>`).join('')}
      </div>
      <button class="btn btn-primary btn-wide" style="margin-top:16px" data-act="start">افتح ملف القضية</button>
      <p class="tiny muted center" style="margin-top:8px">الحل ثابت ومكتوب قبل اللعبة. اللعبة مش هتغيّره حسب تخمينك.</p>`;
    screenEl().querySelectorAll('[data-diff]').forEach(el => {
      const pick = () => {
        s.difficulty = el.dataset.diff;
        screenEl().querySelectorAll('[data-diff]').forEach(x => { x.classList.remove('sel'); x.setAttribute('aria-checked', 'false'); });
        el.classList.add('sel'); el.setAttribute('aria-checked', 'true');
        Engine.save();
      };
      el.onclick = pick;
      el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } };
    });
    screenEl().querySelector('[data-act="start"]').onclick = () => {
      Engine.sfx.open();
      go('scene');
    };
  }


  function nextStepsCard() {
    const s = S();
    const steps = [];
    const interviewed = Engine.suspects.filter(su => su.questions.some(q => s.interviews[q.id])).length;
    if (s.examined.length < 6) steps.push({ t: 'افحص عناصر تانية في المشهد', d: 'فيه ' + ar(Engine.visibleObjects().length) + ' عنصر قابل للفحص — مش كلهم مهمين.' });
    if (s.collected.length >= 3 && interviewed === 0) steps.push({ t: 'ابدأ المقابلات', d: 'أربعة أشخاص، وكل واحد بيحكي حكاية.' });
    if (s.location === 'study' && Engine.corridorUnlocked()) steps.push({ t: 'افتح الممر القديم', d: 'ورا الرفوف الشرقية، الباب اللي في المخطط.' });
    if (s.statements.length && s.contradictionsFound.length === 0) steps.push({ t: 'قارن الشهادات', d: 'في التايم لاين، شوف مين بيتناقض مع مين.' });
    if (s.collected.length >= 6 && interviewed >= 2) steps.push({ t: 'ابني استنتاجك', d: 'لو الصورة وضحت، روح للاتهام النهائي.' });
    if (!steps.length) steps.push({ t: 'كمّل فحص', d: 'دوس على أي حاجة في الغرفة.' });
    return `<div class="card" style="padding:12px 14px;margin-top:12px">
      <p class="eyebrow" style="margin-bottom:6px">خطتك دلوقتي</p>
      ${steps.slice(0, 3).map(x => `<div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:6px">
        <span style="color:var(--amber);line-height:1.4">▸</span>
        <span><b class="small">${esc(x.t)}</b><span class="tiny muted" style="display:block">${esc(x.d)}</span></span>
      </div>`).join('')}
      <div class="btn-row" style="margin-top:8px">
        <span class="chip">${ar(s.collected.length)} دليل</span>
        <span class="chip">${ar(interviewed)}/٤ مقابلات</span>
        <span class="chip">${ar(s.contradictionsFound.length)} تناقض</span>
      </div>
    </div>`;
  }

  /* ---------- المشهد ---------- */
  function renderScene() {
    const s = S();
    const loc = CASE().locations[s.location];
    setTop(loc.name, CASE().number);
    screenEl().className = 'screen';
    const artFn = () => artFor(loc.art);
    const canCorridor = Engine.corridorUnlocked();
    screenEl().innerHTML = `
      <div class="scene-toolbar">
        <div class="btn-row" role="tablist" aria-label="أماكن التحقيق">
          ${Object.entries(CASE().locations).map(([lid, l]) => {
            const locked = l.unlock && !Engine.corridorUnlocked();
            const shortName = l.name.split('—')[0].trim();
            return `<button class="btn btn-sm ${s.location === lid ? 'btn-primary' : 'btn-ghost'}" data-loc="${lid}" ${locked ? 'disabled' : ''}>${esc(shortName)}</button>`;
          }).join('')}
        </div>
        <div class="scene-legend">
          <span><i class="legend-dot"></i>${ar(Engine.visibleObjects().length)} عنصر</span>
          <span class="muted">${ar(s.examined.length)} اتفحص</span>
          ${Engine.diff().glow ? `<button class="btn btn-sm btn-ghost" data-act="glow">إظهار العناصر</button>` : ''}
        </div>
      </div>
      <div class="scene-wrap ${Engine.diff().glow ? 'show-hints' : ''}" id="scene-wrap">${artFn()}</div>
      <div class="scene-caption">
        <p class="small muted" style="margin:0">${esc(loc.desc)}</p>
        <span class="chip">${esc(loc.name.split('—')[0].trim())}</span>
      </div>
      <div class="card" style="padding:12px 12px 10px;margin-top:12px">
        <p class="eyebrow" style="margin-bottom:8px">عناصر ${esc(loc.name.split('—')[0].trim())}</p>
        <div style="display:flex;flex-wrap:wrap;gap:7px">
          ${Engine.visibleObjects().map(o => `<button class="chip ${s.examined.includes(o.id) ? 'ok' : ''}" data-obj-chip="${o.id}" style="min-height:36px;padding:6px 12px">${s.examined.includes(o.id) ? '✓ ' : ''}${esc(o.name)}</button>`).join('')}
        </div>
      </div>
      <div id="detail"></div>
      ${nextStepsCard()}`;

    const wrap = $('scene-wrap');
    wrap.querySelectorAll('.hot').forEach(h => {
      const id = h.dataset.obj;
      h.onclick = () => inspect(id, h);
      h.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inspect(id, h); } };
    });
    screenEl().querySelectorAll('[data-obj-chip]').forEach(b => b.onclick = () => {
      const node = wrap.querySelector(`.hot[data-obj="${b.dataset.objChip}"]`);
      inspect(b.dataset.objChip, node);
    });
    const g = screenEl().querySelector('[data-act="glow"]');
    if (g) g.onclick = () => { wrap.classList.toggle('show-hints'); toast(wrap.classList.contains('show-hints') ? 'العناصر التفاعلية ظاهرة' : 'اللمعة اتشالت'); };
    screenEl().querySelectorAll('[data-loc]').forEach(b => b.onclick = () => {
      if (b.disabled) return;
      const L = CASE().locations[b.dataset.loc];
      if (L && L.unlock && !Engine.corridorUnlocked()) return toast('لسه مش عارف إن المكان ده موجود');
      s.location = b.dataset.loc; Engine.save(); Engine.sfx.open(); render();
    });
  }

  function inspect(objId, node) {
    const s = S();
    const o = Engine.objDef(objId);
    if (!o) return;
    if (o.action === 'openStoreroom' && !s.storeroomOpen) { openStoreroom(); return; }
    const res = Engine.examine(objId);
    if (node) { node.classList.add('pulse'); setTimeout(() => node.classList.remove('pulse'), 1700); node.classList.add('found'); }
    const ev = res.evidence;
    const isNew = res.isNew;
    if (isNew) { Engine.sfx.clue(); toast('دليل جديد: ' + ev.name, 'good'); }
    else Engine.sfx.tap();

    const d = Engine.diff();
    $('detail').innerHTML = `
      <div class="detail-panel">
        ${ev ? `<div class="detail-art">${EvidenceArt.get(ev.art)}</div>` : ''}
        <h3>${esc(o.name)}</h3>
        <p class="obs">${esc(o.obs)}</p>
        ${d.notes && o.why ? `<p class="why"><b>ليه ده مهم؟</b> ${esc(o.why)}</p>` : ''}
        ${ev ? `<div class="btn-row" style="margin-top:12px">
          <button class="btn btn-sm btn-primary" data-open="${ev.id}">افتح الدليل ${ev.id}</button>
          <span class="chip ok">في ملف الأدلة</span>
        </div>` : `<p class="tiny muted" style="margin-top:10px">ملاحظة سياق — مش كل حاجة بتبقى دليل.</p>`}
      </div>`;
    const ob = $('detail').querySelector('[data-open]');
    if (ob) ob.onclick = () => openEvidence(ob.dataset.open);
    $('detail').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    renderChrome();
    if (Engine.corridorUnlocked() && !screenEl().querySelector('[data-loc="corridor"]')) {
      renderScene();
      inspect(objId, null);
      toast('الممر القديم اتفتح — بقى في تاب «الممر»', 'good');
    }
  }

  function openStoreroom() {
    const s = S();
    s.storeroomOpen = true;
    Engine.collect('E17');
    Engine.sfx.solve();
    Engine.save();
    openModal(`
      <p class="eyebrow">١١:٤٠ ص — آخر الممر</p>
      <h2 id="modal-title" style="margin:6px 0 10px">المزلاج بينفتح</h2>
      <div style="border-radius:12px;overflow:hidden;border:1px solid var(--line);margin-bottom:12px;background:#0a0d12">
        ${storeroomArt()}
      </div>
      <p class="small">الباب بيتفتح على مخزن صغير. جوه، على الأرض، سليم عبد الحكيم — لسه بيتنفس. راسه ملفوفة بمنديل مندّى، والدم ناشف على جانب وشه. عينه بتبص لك، وبيحاول يحرك إيده.</p>
      <p class="small muted">الملاحظة اللي في تقرير المستشفى بعد كده: جارح في الراس، ارتجاج، جفاف. اتكلم بعد يومين.</p>
      <p class="small"><b>سليم حي.</b> اللي كان بيتقفل عليه في المخزن، كان عارف إن محدش بييجي هنا غير مرة في السنة.</p>
      <button class="btn btn-primary btn-wide" id="sr-close">أكمل التحقيق</button>`,
      { after: () => { $('sr-close').onclick = () => { closeModal(); render(); }; } });
  }

  function storeroomArt() {
    return `<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="سليم في المخزن، حي، على الأرض">
      <defs><radialGradient id="srg" cx="50%" cy="30%" r="70%">
        <stop offset="0" stop-color="#3a3226"/><stop offset="1" stop-color="#0a0c10"/></radialGradient></defs>
      <rect width="560" height="300" fill="url(#srg)"/>
      <g opacity=".5" stroke="#4a4030" stroke-width="2">
        <path d="M0 60h560M0 120h560M0 180h560M0 240h560"/>
        <path d="M120 0v300M280 0v300M440 0v300"/>
      </g>
      <ellipse cx="280" cy="250" rx="190" ry="40" fill="#000" opacity=".45"/>
      <g>
        <ellipse cx="250" cy="210" rx="90" ry="26" fill="#2a2a30"/>
        <path d="M180 208c10-30 40-46 72-46s62 16 72 46c-24 14-120 14-144 0z" fill="#39414d"/>
        <circle cx="316" cy="176" r="26" fill="#c69570"/>
        <path d="M296 168c4-12 20-14 30-6 6 5 8 14 6 22-6-10-20-16-36-16z" fill="#6f6656"/>
        <path d="M300 186c4 6 12 8 18 6" stroke="#8a5a4a" stroke-width="2.5" fill="none"/>
        <path d="M292 196c8 6 18 8 26 6" stroke="#8c2f2f" stroke-width="3" fill="none" opacity=".8"/>
        <path d="M300 182c2-2 6-2 8 0" stroke="#3a2a2a" stroke-width="2" fill="none"/>
        <path d="M330 190c8 4 12 12 10 20" stroke="#8c2f2f" stroke-width="2" fill="none" opacity=".7"/>
      </g>
      <g stroke="#8a9099" stroke-width="2" opacity=".5">
        <path d="M420 60l40 60-40 60"/>
      </g>
      <circle cx="470" cy="40" r="26" fill="#f0c274" opacity=".12"/>
    </svg>`;
  }

  /* ---------- الأدلة ---------- */
  function renderEvidence() {
    const s = S();
    setTop('ملف الأدلة', CASE().number);
    screenEl().className = 'screen';
    const list = s.collected.map(id => Engine.evidenceDef(id)).filter(Boolean);
    const important = list.filter(e => s.important.includes(e.id));
    screenEl().innerHTML = `
      <div class="ev-toolbar">
        <div>
          <p class="eyebrow">ملف الأدلة</p>
          <h2 style="font-size:1.25rem">${ar(list.length)} دليل مجمّع</h2>
        </div>
        <span class="chip ${important.length ? 'amber' : ''}">${ar(important.length)} معلّم كمهم</span>
        <span class="chip">${ar(s.links.length)} ربط</span>
      </div>
      ${list.length ? `<div class="ev-grid">${list.map((e, i) => evCard(e, i)).join('')}</div>`
        : `<div class="ev-empty card"><p>ملف الأدلة فاضي.</p><p class="small muted">ارجع للمشهد وافحص الحاجات اللي تستاهل.</p><button class="btn btn-primary" data-act="scene">افحص المشهد</button></div>`}`;
    screenEl().querySelectorAll('[data-ev]').forEach(b => b.onclick = () => openEvidence(b.dataset.ev));
    const gs = screenEl().querySelector('[data-act="scene"]');
    if (gs) gs.onclick = () => go('scene');
  }

  function evCard(e, i) {
    const imp = S().important.includes(e.id);
    return `<button class="ev-card" data-ev="${e.id}" style="animation-delay:${Math.min(i * 40, 400)}ms">
      ${imp ? '<span class="ev-flag">مهم</span>' : ''}
      <span class="ev-art">${EvidenceArt.get(e.art)}</span>
      <span class="ev-meta" style="display:block">
        <span class="ev-id">${e.id} · ${esc(e.cat)}</span>
        <span class="ev-name" style="display:block">${esc(e.name)}</span>
      </span>
    </button>`;
  }

  function openEvidence(id) {
    const s = S();
    const e = Engine.evidenceDef(id);
    if (!e) return;
    const imp = s.important.includes(id);
    const conns = s.links.map((l, i) => ({ ...l, i })).filter(l => l.a === id || l.b === id);
    const others = s.collected.filter(x => x !== id).map(x => Engine.evidenceDef(x)).filter(Boolean);
    openModal(`
      <div class="ev-modal-head">
        <p class="eyebrow">${e.id} · ${esc(e.cat)}</p>
        <h2 id="modal-title" style="font-size:1.3rem">${esc(e.name)}</h2>
      </div>
      <div class="ev-modal-art" id="zoom-art">${EvidenceArt.get(e.art)}</div>
      <p class="small">${esc(e.desc)}</p>
      <dl class="kv">
        <dt>مكان الاكتشاف</dt><dd>${esc(e.found)}</dd>
        <dt>وقت الاكتشاف</dt><dd>${esc(e.time)}</dd>
        <dt>أشخاص مرتبطين</dt><dd>${e.people.length ? e.people.map(p => esc((Engine.suspectDef(p) || {}).name || p)).join('، ') : '—'}</dd>
      </dl>
      <div class="btn-row">
        <button class="btn btn-sm ${imp ? 'btn-primary' : ''}" id="ev-imp">${imp ? '★ معلّم كمهم' : '☆ علّمه كمهم'}</button>
        <button class="btn btn-sm btn-ghost" id="ev-zoom">تكبير</button>
      </div>
      <label class="label" for="ev-note">ملاحظاتك</label>
      <textarea id="ev-note" rows="2" placeholder="اكتب اللي لاحظته…">${esc(s.notes[id] || '')}</textarea>
      <div class="divider"></div>
      <p class="label" style="margin-top:0">روابط بأدلة تانية</p>
      ${conns.length ? `<div class="conn-list">${conns.map(c => {
        const other = Engine.evidenceDef(c.a === id ? c.b : c.a);
        return `<div class="conn-item"><span><b>${other.id}</b> ${esc(other.name)}${c.text ? ` — <span class="muted">${esc(c.text)}</span>` : ''}</span>
          <button class="btn btn-sm btn-ghost" data-unlink="${c.i}">افصل</button></div>`;
      }).join('')}</div>` : `<p class="tiny muted">مفيش روابط لسه.</p>`}
      ${others.length ? `<div class="btn-row" style="margin-top:10px">
        <select id="ev-link-to" class="btn btn-sm" style="min-width:180px">
          <option value="">اربط بدليل…</option>
          ${others.map(o => `<option value="${o.id}">${o.id} — ${esc(o.name)}</option>`).join('')}
        </select>
        <button class="btn btn-sm" id="ev-link">اربط</button>
      </div>` : ''}
      <div class="divider"></div>
      <p class="tiny muted">لو الدليل ده بيثبت حاجة، اربطه بالدليل اللي بيأكدها. اللوحة بتقرأ الروابط دي.</p>
    `, {
      after: () => {
        $('ev-imp').onclick = () => { Engine.toggleImportant(id); openEvidence(id); renderChrome(); };
        $('ev-zoom').onclick = () => {
          const z = $('zoom-art');
          const on = z.style.transform === 'scale(1.6)';
          z.style.transform = on ? '' : 'scale(1.6)';
          z.style.transition = 'transform .3s';
          z.style.overflow = 'hidden';
          $('ev-zoom').textContent = on ? 'تكبير' : 'تصغير';
        };
        $('ev-note').onchange = ev => Engine.setNote(id, ev.target.value);
        const lk = $('ev-link');
        if (lk) lk.onclick = () => {
          const to = $('ev-link-to').value;
          if (!to) return toast('اختار دليل الأول');
          openLinkModal(id, to);
        };
        screenEl(); document.querySelectorAll('[data-unlink]').forEach(b => b.onclick = () => {
          Engine.removeLink(Number(b.dataset.unlink)); openEvidence(id);
        });
      }
    });
  }

  function openLinkModal(a, b) {
    const ea = Engine.evidenceDef(a), eb = Engine.evidenceDef(b);
    openModal(`
      <h2 id="modal-title" style="margin-bottom:6px">ربط دليلين</h2>
      <p class="small muted">${ea.id} ${esc(ea.name)} ↔ ${eb.id} ${esc(eb.name)}</p>
      <label class="label" for="link-why">إيه العلاقة بينهم؟ (اختياري)</label>
      <input type="text" id="link-why" placeholder="مثال: نفس الشخص، نفس الوقت، نفس المكان…">
      <div class="btn-row" style="margin-top:12px">
        <button class="btn btn-primary" id="link-ok">اربط</button>
        <button class="btn btn-ghost" id="link-no">إلغاء</button>
      </div>`, {
      after: () => {
        $('link-ok').onclick = () => {
          Engine.addLink(a, b, $('link-why').value.trim());
          closeModal(); toast('الربط اتسجل', 'good'); openEvidence(a);
        };
        $('link-no').onclick = closeModal;
      }
    });
  }

  /* ---------- تصدير ---------- */
  return {
    render, go, toast, openModal, closeModal, renderChrome,
    get interviewId() { return interviewId; }, set interviewId(v) { interviewId = v; },
    get boardSel() { return boardSel; }, set boardSel(v) { boardSel = v; },
    get boardView() { return boardView; }, set boardView(v) { boardView = v; },
    renderMenu, renderCases, renderIntro, renderScene, renderEvidence, openEvidence,
    routes, render, setTop, screenEl,
    esc, ar, storeroomArt, openStoreroom, howToPlay, inspect, openLinkModal
  };
})();
