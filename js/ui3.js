/* ===== ui3.js — الشاشات (٣): لوحة التحقيق، الاتهام، النتيجة، التشغيل ===== */

(() => {
  const S = () => Engine.state;
  const CASE = () => Engine.caseData;
  const { esc, ar, openModal, closeModal, toast } = UI;
  const $ = id => document.getElementById(id);
  const screenEl = UI.screenEl;

  /* ================= لوحة التحقيق ================= */
  function nodeList() {
    const s = S();
    const evs = s.collected.map(id => {
      const e = Engine.evidenceDef(id);
      return { id, kind: 'ev', name: e ? e.name : id, art: () => EvidenceArt.get(e.art), cap: `${id} · ${e.name}` };
    });
    const sus = Engine.suspects.map(su => ({ id: su.id, kind: 'sus', name: su.name, art: () => Art.person(su.portrait), cap: su.name }));
    return [...sus, ...evs];
  }

  function defaultPos(i, total) {
    const cols = window.innerWidth < 520 ? 2 : 3;
    const col = i % cols, row = Math.floor(i / cols);
    return { x: 24 + col * 150, y: 24 + row * 148 };
  }

  function renderBoard() {
    const s = S();
    UI.setTop('لوحة التحقيق', CASE().number);
    screenEl().className = 'screen';
    const nodes = nodeList();
    nodes.forEach((n, i) => { if (!s.board[n.id]) s.board[n.id] = defaultPos(i, nodes.length); });
    Engine.save();

    screenEl().innerHTML = `
      <div class="scene-toolbar">
        <div>
          <p class="eyebrow">لوحة التحقيق</p>
          <h2 style="font-size:1.2rem">اربط اللي بينهم علاقة</h2>
        </div>
        <span class="chip">${ar(s.links.length)} ربط</span>
      </div>
      <div class="board-tools">
        <button class="btn btn-sm btn-primary" id="b-link" disabled>اربط المحدد</button>
        <button class="btn btn-sm btn-ghost" id="b-clear">إلغاء التحديد</button>
        <button class="btn btn-sm btn-ghost" id="b-zoom-in">+</button>
        <button class="btn btn-sm btn-ghost" id="b-zoom-out">−</button>
        <button class="btn btn-sm btn-ghost" id="b-reset">رتّب اللوحة</button>
      </div>
      <div class="board-shell" id="board-shell">
        <div class="board-stage" id="board-stage">
          <svg class="board-lines" id="board-lines"></svg>
          ${nodes.map(n => `
            <div class="node ${n.kind}" data-node="${n.id}" style="left:${s.board[n.id].x}px;top:${s.board[n.id].y}px">
              <div class="n-art">${n.art()}</div>
              <div class="n-cap">${esc(n.cap)}</div>
            </div>`).join('')}
        </div>
        ${s.links.length === 0 ? `<div class="board-empty"><p>دوس على عنصرين عشان تربطهم.</p><p class="tiny">اسحب العناصر لترتيبها، واسحب الخلفية لتحريك اللوحة.</p></div>` : ''}
      </div>
      <p class="board-hint" style="margin-top:8px">الروابط اللي تعملها هنا بتتحفظ مع تقدمك. الربط مش بينقص ولا بيزوّد الدرجة — بس بيساعدك تشوف الصورة.</p>
      ${s.links.length ? `<div class="conn-list" style="margin-top:10px">
        ${s.links.map((l, i) => {
          const a = nodes.find(n => n.id === l.a), b = nodes.find(n => n.id === l.b);
          return `<div class="conn-item"><span><b>${esc(a ? a.name : l.a)}</b> ↔ <b>${esc(b ? b.name : l.b)}</b>${l.text ? ` — <span class="muted">${esc(l.text)}</span>` : ''}</span>
            <button class="btn btn-sm btn-ghost" data-del="${i}">احذف</button></div>`;
        }).join('')}
      </div>` : ''}`;

    const stage = $('board-stage');
    const shell = $('board-shell');
    const lines = $('board-lines');
    const v = UI.boardView;
    stage.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.k})`;

    function center(id) {
      const p = s.board[id] || { x: 0, y: 0 };
      return { x: p.x + 59, y: p.y + 58 };
    }
    function drawLines() {
      lines.innerHTML = s.links.map(l => {
        const a = center(l.a), b = center(l.b);
        return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`;
      }).join('');
      lines.setAttribute('viewBox', `0 0 ${Math.max(shell.clientWidth, 400)} ${Math.max(shell.clientHeight, 400)}`);
      lines.style.width = Math.max(shell.clientWidth, 400) + 'px';
      lines.style.height = Math.max(shell.clientHeight, 400) + 'px';
    }
    drawLines();
    window.addEventListener('resize', drawLines, { once: true });

    // تحديد + سحب
    screenEl().querySelectorAll('[data-node]').forEach(node => {
      const id = node.dataset.node;
      let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0, moved = false;
      node.addEventListener('pointerdown', e => {
        e.stopPropagation();
        node.setPointerCapture(e.pointerId);
        dragging = true; moved = false;
        sx = e.clientX; sy = e.clientY; ox = s.board[id].x; oy = s.board[id].y;
        node.classList.add('dragging');
      });
      node.addEventListener('pointermove', e => {
        if (!dragging) return;
        const dx = (e.clientX - sx) / v.k, dy = (e.clientY - sy) / v.k;
        if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
        s.board[id].x = Math.round(ox + dx);
        s.board[id].y = Math.round(oy + dy);
        node.style.left = s.board[id].x + 'px';
        node.style.top = s.board[id].y + 'px';
        drawLines();
      });
      node.addEventListener('pointerup', e => {
        if (!dragging) return;
        dragging = false;
        node.classList.remove('dragging');
        Engine.boardPos(id, s.board[id].x, s.board[id].y);
        if (!moved) {
          const sel = UI.boardSel;
          const i = sel.indexOf(id);
          if (i >= 0) sel.splice(i, 1); else sel.push(id);
          if (sel.length > 2) sel.shift();
          screenEl().querySelectorAll('[data-node]').forEach(n => n.classList.toggle('sel', sel.includes(n.dataset.node)));
          $('b-link').disabled = sel.length !== 2;
          $('b-link').textContent = sel.length === 2 ? 'اربط المحدد' : 'اربط المحدد';
        }
      });
    });

    // تحريك اللوحة
    let panning = false, px = 0, py = 0;
    shell.addEventListener('pointerdown', e => {
      if (e.target.closest('[data-node]')) return;
      panning = true; px = e.clientX; py = e.clientY;
      shell.classList.add('panning');
      shell.setPointerCapture(e.pointerId);
    });
    shell.addEventListener('pointermove', e => {
      if (!panning) return;
      v.x += e.clientX - px; v.y += e.clientY - py;
      px = e.clientX; py = e.clientY;
      stage.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.k})`;
    });
    shell.addEventListener('pointerup', () => { panning = false; shell.classList.remove('panning'); });

    const setZoom = k => {
      v.k = Math.max(.5, Math.min(1.6, k));
      stage.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.k})`;
    };
    $('b-zoom-in').onclick = () => setZoom(v.k + .15);
    $('b-zoom-out').onclick = () => setZoom(v.k - .15);
    $('b-reset').onclick = () => {
      nodeList().forEach((n, i) => s.board[n.id] = defaultPos(i, nodeList().length));
      v.x = 0; v.y = 0; v.k = 1; Engine.save(); renderBoard();
    };
    $('b-clear').onclick = () => {
      UI.boardSel = [];
      screenEl().querySelectorAll('[data-node]').forEach(n => n.classList.remove('sel'));
      $('b-link').disabled = true;
    };
    $('b-link').onclick = () => {
      const [a, b] = UI.boardSel;
      if (!a || !b) return;
      UI.openLinkModal(a, b);
    };
    screenEl().querySelectorAll('[data-del]').forEach(x => x.onclick = () => {
      Engine.removeLink(Number(x.dataset.del));
      renderBoard();
    });
  }

  /* ================= الاتهام ================= */
  function renderAccuse() {
    const s = S();
    UI.setTop('الاتهام النهائي', CASE().number);
    screenEl().className = 'screen narrow';
    const acc = s.accusation;
    const evOptions = s.collected.map(id => Engine.evidenceDef(id)).filter(Boolean);
    const availContra = CASE().contradictions.filter(c => Engine.contradictionAvailable(c.id));
    if (!s.sequence.length) {
      const ids = CASE().sequence.steps.map(x => x.id);
      for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
      s.sequence = ids;
      Engine.save();
    }
    const seq = s.sequence;

    const missing = [];
    if (!acc.explanation) missing.push('اختار تفسير');
    if (!acc.suspect) missing.push('اختار شخص');
    if ((acc.evidence || []).length < 2) missing.push('اختار دليلين على الأقل');
    if (!acc.contradiction) missing.push('حدد أهم تناقض');
    if (seq.length !== 5) missing.push('رتّب الأحداث');

    screenEl().innerHTML = `
      <p class="eyebrow">الخطوة الأخيرة</p>
      <h2 style="font-size:1.3rem">إيه اللي حصل فعلًا؟</h2>
      <p class="small muted">الدرجة بتتحسب على الاستنتاج كله: التفسير، الشخص، الأدلة، الترتيب، والتناقض. اسم صح لوحده مش كفاية.</p>

      <div class="acc-step">
        <h3><span class="num-tag">١</span>التفسير</h3>
        <p class="tiny muted">اختار التفسير اللي بيتفق مع كل حاجة لقيتها.</p>
        ${CASE().explanations.map(x => `
          <div class="opt radio ${acc.explanation === x.id ? 'sel' : ''}" data-expl="${x.id}">
            <span class="mark"></span><span class="o-txt">${esc(x.text)}</span>
          </div>`).join('')}
      </div>

      <div class="acc-step">
        <h3><span class="num-tag">٢</span>الشخص المسؤول</h3>
        <div class="sus-grid" style="grid-template-columns:repeat(2,1fr)">
          ${Engine.suspects.map(su => `
            <button class="sus-card ${acc.suspect === su.id ? 'sel' : ''}" data-acc-sus="${su.id}" style="${acc.suspect === su.id ? 'border-color:var(--amber);box-shadow:0 0 0 2px rgba(217,162,74,.35)' : ''}">
              <span class="por">${Art.person(su.portrait)}</span>
              <span class="sus-meta" style="display:block"><h4>${esc(su.name)}</h4><span class="role">${esc(su.role)}</span></span>
            </button>`).join('')}
        </div>
      </div>

      <div class="acc-step">
        <h3><span class="num-tag">٣</span>الأدلة اللي بتدعم استنتاجك</h3>
        <p class="tiny muted">اختار لحد ${ar(CASE().scoreConfig ? CASE().scoreConfig.maxPicks : 5)}. الاختيار الغلط بيتحسب افتراض غير مدعوم. <b id="ev-count">${ar((acc.evidence || []).length)}/${ar(CASE().scoreConfig ? CASE().scoreConfig.maxPicks : 5)}</b></p>
        ${evOptions.length ? evOptions.map(e => `
          <div class="opt ${(acc.evidence || []).includes(e.id) ? 'sel' : ''}" data-acc-ev="${e.id}">
            <span class="mark"></span><span class="o-txt"><b>${e.id}</b> ${esc(e.name)} <span class="o-sub" style="display:block">${esc(e.cat)}</span></span>
          </div>`).join('') : '<p class="small muted">لسه مفيش أدلة مجمّعة.</p>'}
      </div>

      <div class="acc-step">
        <h3><span class="num-tag">٤</span>ترتيب الأحداث</h3>
        <div class="order-list" id="acc-order">
          ${seq.map((id, i) => {
            const st = CASE().sequence.steps.find(x => x.id === id);
            return `<div class="order-item" data-step="${id}">
              <span class="num">${ar(i + 1)}</span><span class="oi-txt">${esc(st.text)}</span>
              <span class="mv"><button class="btn btn-sm btn-ghost" data-up="${id}">▲</button><button class="btn btn-sm btn-ghost" data-down="${id}">▼</button></span>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="acc-step">
        <h3><span class="num-tag">٥</span>أهم تناقض</h3>
        ${availContra.length ? availContra.map(c => `
          <div class="opt radio ${acc.contradiction === c.id ? 'sel' : ''}" data-acc-contra="${c.id}">
            <span class="mark"></span><span class="o-txt"><b>${c.id}</b> ${esc(c.a)} <span class="o-sub" style="display:block">↔ ${esc(c.b)}</span></span>
          </div>`).join('') : '<p class="small muted">لسه مفيش تناقض كامل عندك. ارجع قابل الناس تاني.</p>'}
        <div class="opt radio ${acc.contradiction === 'none' ? 'sel' : ''}" data-acc-contra="none">
          <span class="mark"></span><span class="o-txt">مش متأكد من أي تناقض</span>
        </div>
      </div>

      <div id="missing" class="note-box" style="margin-bottom:10px">${missing.length ? 'فاضل: ' + missing.join(' · ') : 'كل حاجة جاهزة.'}</div>
      <button class="btn btn-primary btn-wide" id="submit-acc" ${missing.length ? 'disabled' : ''}>اعلن استنتاجك</button>
      <p class="tiny muted center" style="margin-top:8px">مش هينفع ترجع في الاستنتاج بعد الإعلان.</p>`;

    const save = () => Engine.save();
    screenEl().querySelectorAll('[data-expl]').forEach(b => b.onclick = () => {
      acc.explanation = b.dataset.expl; save(); renderAccuse();
    });
    screenEl().querySelectorAll('[data-acc-sus]').forEach(b => b.onclick = () => {
      acc.suspect = b.dataset.accSus; save(); renderAccuse();
    });
    screenEl().querySelectorAll('[data-acc-ev]').forEach(b => b.onclick = () => {
      const id = b.dataset.accEv;
      const arr = acc.evidence || (acc.evidence = []);
      const i = arr.indexOf(id);
      if (i >= 0) arr.splice(i, 1);
      else if (arr.length < (CASE().scoreConfig ? CASE().scoreConfig.maxPicks : 5)) arr.push(id);
      else return toast('كفاية كده — اختار اللي بيثبت أكتر');
      save(); renderAccuse();
    });
    screenEl().querySelectorAll('[data-acc-contra]').forEach(b => b.onclick = () => {
      acc.contradiction = b.dataset.accContra; save(); renderAccuse();
    });

    const list = $('acc-order');
    function persist() {
      s.sequence = [...list.querySelectorAll('[data-step]')].map(n => n.dataset.step);
      save();
    }
    list.querySelectorAll('[data-up]').forEach(b => b.onclick = () => {
      const item = b.closest('.order-item'), prev = item.previousElementSibling;
      if (prev) { list.insertBefore(item, prev); renum(); persist(); }
    });
    list.querySelectorAll('[data-down]').forEach(b => b.onclick = () => {
      const item = b.closest('.order-item'), next = item.nextElementSibling;
      if (next) { list.insertBefore(next, item); renum(); persist(); }
    });
    function renum() { list.querySelectorAll('.num').forEach((n, i) => n.textContent = ar(i + 1)); }
    persist();

    $('submit-acc').onclick = () => {
      acc.sequence = s.sequence;
      Engine.submitAccusation();
      Engine.sfx.solve();
      UI.go('results');
    };
  }

  /* ================= النتيجة ================= */
  function renderResults() {
    const s = S();
    const r = s.accusation.result || Engine.score();
    UI.setTop('نتيجة التحقيق', CASE().number);
    screenEl().className = 'screen narrow';
    const C = 2 * Math.PI * 70;
    const dash = (r.total / 100) * C;

    screenEl().innerHTML = `
      <div class="score-hero">
        <div class="score-ring">
          <svg viewBox="0 0 170 170" width="170" height="170">
            <circle cx="85" cy="85" r="70" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="12"/>
            <circle id="ring" cx="85" cy="85" r="70" fill="none" stroke="var(--amber)" stroke-width="12"
              stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" style="transition:stroke-dashoffset 1.4s cubic-bezier(.22,.61,.36,1)"/>
          </svg>
          <div class="val">${ar(r.total)}<small>من ١٠٠</small></div>
        </div>
        <p class="grade">${esc(r.grade)}</p>
        <p class="small muted">${s.accusation.suspect === CASE().solution.culprit ? 'الشخص صح' : 'الشخص مش دقيق'} · ${ar(r.hintsUsed)} تلميح مستخدم</p>
      </div>

      <div class="brk">
        ${r.parts.map(p => `
          <div class="brk-row">
            <span>${esc(p.label)}</span><span><b>${ar(p.got)}</b> / ${ar(p.max)}</span>
            <span class="bar"><i style="width:${(p.got / p.max) * 100}%"></i></span>
            <span class="tiny muted" style="grid-column:1/-1">${esc(p.note)}${p.extra ? ' — ' + esc(p.extra) : ''}</span>
          </div>`).join('')}
      </div>

      <div class="reveal">
        <p class="eyebrow">الحقيقة الكاملة</p>
        <h3>اللي حصل في المكتب</h3>
        ${CASE().solution.narrative.map(p => `<p class="small">${esc(p)}</p>`).join('')}
        <p class="small" style="color:var(--amber-2)">${esc(CASE().solution.epilogue)}</p>
      </div>

      <div class="card" style="padding:14px;margin-top:14px">
        <h3 style="font-size:1rem">التناقض الحاسم</h3>
        ${(() => { const c = CASE().contradictions.find(x => x.id === CASE().solution.bestContradiction); return `<p class="small">${esc(c.a)} ↔ ${esc(c.b)}</p><p class="small muted">${esc(c.why)}</p>`; })()}
      </div>

      <div class="note-box" style="margin-top:14px">
        التلميحات: ${ar(r.hintsUsed)} — مستخدمة في ${Object.entries(r.hintsByLevel).filter(([, v]) => v > 0).map(([k, v]) => `مستوى ${ar(k)}: ${ar(v)}`).join(' · ') || 'مفيش'}. التلميحات مش بتنقص الدرجة.
      </div>

      <div class="btn-row" style="margin-top:16px">
        <button class="btn btn-primary" id="r-again">العب القضية تاني</button>
        <button class="btn btn-ghost" id="r-menu">القائمة</button>
      </div>`;

    requestAnimationFrame(() => {
      const ring = $('ring');
      if (ring) ring.setAttribute('stroke-dashoffset', String(C - dash));
    });

    $('r-again').onclick = () => {
      Engine.reset();
      UI.boardSel = [];
      UI.go('intro');
    };
    $('r-menu').onclick = () => UI.go('menu');
  }

  Object.assign(UI.routes, { board: renderBoard, accuse: renderAccuse, results: renderResults });
  UI.renderBoard = renderBoard; UI.renderAccuse = renderAccuse; UI.renderResults = renderResults;

  /* ================= التشغيل ================= */
  function init() {
    const saved = Engine.load();
    if (saved) Engine.setState(saved);
    else { Engine.reset(); Engine.state.screen = 'menu'; }

    // الشريط العلوي
    $('btn-menu').onclick = () => {
      if (Engine.state.screen === 'menu') return;
      openModal(`<h2 id="modal-title" style="margin-bottom:8px">ترجع للقائمة؟</h2>
        <p class="small muted">تقدمك محفوظ، وتقدر تكمل من نفس المكان.</p>
        <div class="btn-row" style="margin-top:12px">
          <button class="btn btn-primary" id="m-yes">القائمة الرئيسية</button>
          <button class="btn btn-ghost" id="m-no">أكمل</button>
        </div>`, { after: () => {
          $('m-yes').onclick = () => { closeModal(); UI.go('menu'); };
          $('m-no').onclick = closeModal;
        } });
    };
    $('btn-sound').onclick = () => {
      Engine.state.sound = !Engine.state.sound;
      Engine.save(); UI.renderChrome();
      if (Engine.state.sound) Engine.sfx.clue();
      toast(Engine.state.sound ? 'الصوت اتفتح' : 'الصوت اتقفل');
    };
    $('btn-hint').onclick = openHints;
    $('btn-drawer-close').onclick = closeDrawer;
    $('scrim').onclick = closeDrawer;
    $('modal-x').onclick = closeModal;
    $('modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeModal(); closeDrawer(); }
    });
    document.querySelectorAll('[data-nav]').forEach(t => t.onclick = () => {
      if (t.disabled) return;
      const nav = t.dataset.nav;
      if (nav === 'suspects') UI.go('suspects');
      else UI.go(nav);
    });

    $('boot').hidden = true;
    $('app').hidden = false;
    UI.render();
  }

  function openHints() {
    const s = Engine.state;
    const body = $('hint-body');
    body.innerHTML = [1, 2, 3].map(l => {
      const left = Engine.hintsLeft(l);
      const used = s.hintLog.filter(h => h.level === l);
      return `<div class="hint-lvl">
        <div class="hl-head">
          <span class="hl-lbl">مستوى ${ar(l)} — ${['اتجاه عام', 'دليل بعينه', 'علاقة بين دليلين'][l - 1]}</span>
          <button class="btn btn-sm ${left ? '' : 'btn-ghost'}" data-hint="${l}" ${left ? '' : 'disabled'}>${left ? 'تلميح' : 'خلص'}</button>
        </div>
        ${used.map(h => `<p class="hl-txt">${esc(h.text)}</p>`).join('') || '<p class="tiny muted" style="margin:0">لسه مستخدمتش المستوى ده.</p>'}
        <p class="tiny muted" style="margin:6px 0 0">فاضل ${left > 90 ? 'مفتوح' : ar(left)}</p>
      </div>`;
    }).join('');
    body.querySelectorAll('[data-hint]').forEach(b => b.onclick = () => {
      const t = Engine.takeHint(Number(b.dataset.hint));
      if (t) { Engine.sfx.tap(); openHints(); UI.renderChrome(); }
    });
    $('drawer').classList.add('open');
    $('drawer').setAttribute('aria-hidden', 'false');
    $('scrim').hidden = false;
  }
  function closeDrawer() {
    $('drawer').classList.remove('open');
    $('drawer').setAttribute('aria-hidden', 'true');
    $('scrim').hidden = true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
