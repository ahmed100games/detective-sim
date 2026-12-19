/* ===== ui2.js — الشاشات (٢): المشتبهون، المقابلات، التايم لاين ===== */

(() => {
  const S = () => Engine.state;
  const CASE = () => Engine.caseData;
  const { esc, ar, openModal, closeModal, toast } = UI;
  const $ = id => document.getElementById(id);
  const screenEl = UI.screenEl;

  /* ---------- المشتبهون ---------- */
  function renderSuspects() {
    const s = S();
    UI.setTop('المشتبهون', CASE().number);
    screenEl().className = 'screen';
    const cards = Engine.suspects.map(su => {
      const asked = su.questions.filter(q => s.interviews[q.id]).length;
      const total = su.questions.filter(q => Engine.questionAvailable(q)).length;
      return `<button class="sus-card" data-sus="${su.id}">
        <span class="seen">${asked ? ar(asked) + ' سؤال' : 'لسه'}</span>
        <span class="por">${Art.person(su.portrait)}</span>
        <span class="sus-meta" style="display:block">
          <h4>${esc(su.name)}</h4>
          <span class="role">${esc(su.role)}</span>
        </span>
      </button>`;
    }).join('');

    screenEl().innerHTML = `
      <p class="eyebrow">٤ أشخاص ليهم وصول للمكان</p>
      <h2 style="font-size:1.25rem;margin-bottom:4px">مين كان هنا؟</h2>
      <p class="small muted">كل واحد بيحكي حكاية. بعض الأسئلة مش هتتفتح غير لما تلاقي حاجة تسأله عنها.</p>
      <div class="sus-grid" style="margin-top:12px">${cards}</div>
      <div class="note-box" style="margin-top:14px">
        ${ar(s.statements.length)} تصريح مسجّل · ${ar(s.interviews && Object.keys(s.interviews).length ? Object.keys(s.interviews).length : 0)} سؤال اتسأل
      </div>`;

    screenEl().querySelectorAll('[data-sus]').forEach(b => b.onclick = () => {
      UI.interviewId = b.dataset.sus;
      Engine.sfx.tap();
      UI.go('interview');
    });
  }

  /* ---------- المقابلة ---------- */
  function renderInterview() {
    const s = S();
    const su = Engine.suspectDef(UI.interviewId) || Engine.suspects[0];
    UI.setTop(su.name, CASE().number);
    screenEl().className = 'screen';
    const available = su.questions.filter(q => Engine.questionAvailable(q));
    const locked = su.questions.filter(q => !Engine.questionAvailable(q));

    screenEl().innerHTML = `
      <div class="iv-head">
        <div class="por">${Art.person(su.portrait)}</div>
        <div style="flex:1">
          <p class="eyebrow">${esc(su.role)} · ${ar(su.age)} سنة</p>
          <h2>${esc(su.name)}</h2>
          <p class="tiny muted" style="margin:2px 0 0">${esc(su.personality)}</p>
        </div>
      </div>
      <div class="btn-row" style="margin:10px 0">
        <button class="btn btn-sm btn-ghost" id="iv-file">ملف الشخصية</button>
        <button class="btn btn-sm btn-ghost" id="iv-back">رجوع للمشتبهين</button>
      </div>
      <div class="q-list" id="q-list">
        ${available.map(q => qBtn(q, su)).join('')}
        ${locked.map(q => `<button class="q-btn" disabled>
          <span class="q-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span>
          <span class="q-txt">${esc(q.text)}<span class="q-lock" style="display:block">بيتفتح لما تلاقي دليل يخص السؤال</span></span>
        </button>`).join('')}
      </div>
      <div id="answer-slot" style="margin-top:14px"></div>
      <div class="note-box" style="margin-top:14px">
        ${ar(su.questions.filter(q => s.interviews[q.id]).length)} من ${ar(su.questions.length)} سؤال اتسأل
      </div>`;

    $('iv-back').onclick = () => UI.go('suspects');
    $('iv-file').onclick = () => showFile(su);
    screenEl().querySelectorAll('[data-q]').forEach(b => b.onclick = () => ask(su, b.dataset.q));

    const last = s.lastAnswer && s.lastAnswer.sus === su.id ? s.lastAnswer : null;
    if (last) ask(su, last.q, true);
  }

  function qBtn(q, su) {
    const done = S().interviews[q.id];
    return `<button class="q-btn ${done ? 'done' : ''}" data-q="${q.id}">
      <span class="q-ico">${done ? '✓' : '؟'}</span>
      <span class="q-txt">${esc(q.text)}</span>
    </button>`;
  }

  function ask(su, qid, silent) {
    const s = S();
    const q = su.questions.find(x => x.id === qid);
    if (!q) return;
    Engine.markAsked(qid);
    s.lastAnswer = { sus: su.id, q: qid };
    if (q.st) Engine.hear(q.st);
    if (q.evidence) { const added = Engine.collect(q.evidence); if (added) toast('دليل جديد: ' + (Engine.evidenceDef(q.evidence) || {}).name, 'good'); }
    Engine.revealTimeline(q.reveal);
    if (!silent) Engine.sfx.tap();

    const slot = $('answer-slot');
    slot.innerHTML = `
      <div class="answer">
        <div class="who"><b>${esc(su.name)}</b><span class="muted tiny">— إجابة</span></div>
        <p class="say">${esc(q.answer)}</p>
        ${q.flag ? `<div class="flag"><b>ملاحظة:</b> ${esc(q.flag)}</div>` : ''}
        <div class="followups">
          ${(q.follow || []).map((f, i) => `<button class="btn btn-sm btn-ghost" data-f="${i}">${esc(f.text)}</button>`).join('')}
        </div>
        <div id="follow-slot" style="margin-top:10px"></div>
      </div>`;
    slot.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
      const f = q.follow[Number(b.dataset.f)];
      if (f.st) Engine.hear(f.st);
      Engine.revealTimeline(f.reveal);
      const fs = $('follow-slot');
      fs.insertAdjacentHTML('beforeend', `
        <div class="answer" style="margin-top:8px">
          <div class="who"><b>${esc(su.name)}</b></div>
          <p class="say">${esc(f.answer)}</p>
          ${f.flag ? `<div class="flag"><b>ملاحظة:</b> ${esc(f.flag)}</div>` : ''}
        </div>`);
      Engine.sfx.tap();
    });
    slot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    screenEl().querySelectorAll('[data-q]').forEach(b => {
      if (b.dataset.q === qid) { b.classList.add('done'); b.querySelector('.q-ico').textContent = '✓'; }
    });
    UI.renderChrome();
  }

  function showFile(su) {
    openModal(`
      <p class="eyebrow">ملف شخصية</p>
      <h2 id="modal-title" style="margin:4px 0 10px">${esc(su.name)}</h2>
      <div style="display:flex;gap:12px;align-items:flex-start">
        <div style="width:96px;flex:none;border-radius:10px;overflow:hidden;border:1px solid var(--line-2)">${Art.person(su.portrait)}</div>
        <div class="small">
          <p><b>الدور:</b> ${esc(su.role)}</p>
          <p><b>الطبع:</b> ${esc(su.personality)}</p>
        </div>
      </div>
      <div class="divider"></div>
      <p class="small"><b>الخلفية:</b> ${esc(su.background)}</p>
      <p class="small"><b>الدافع المحتمل:</b> ${esc(su.motive)}</p>
      <p class="small"><b>الوصول للمكان:</b> ${esc(su.access)}</p>
      <p class="small"><b>روايته:</b> <span class="muted">«${esc(su.claim)}»</span></p>
      <div class="divider"></div>
      <p class="small"><b>بيعرف:</b> ${su.knows.map(esc).join('، ')}</p>
      <p class="small"><b>مش بيعرف:</b> ${su.notKnows.map(esc).join('، ')}</p>
      <button class="btn btn-wide btn-primary" id="file-close">تمام</button>`,
      { after: () => { $('file-close').onclick = closeModal; } });
  }

  /* ---------- التايم لاين ---------- */
  function renderTimeline() {
    const s = S();
    UI.setTop('التايم لاين', CASE().number);
    screenEl().className = 'screen';
    const events = CASE().timeline.filter(t => s.timelineSeen.includes(t.id));
    const contra = CASE().contradictions;
    const seq = s.sequence.length ? s.sequence : shuffle(CASE().sequence.steps.map(x => x.id));

    screenEl().innerHTML = `
      <p class="eyebrow">إعادة بناء اللي حصل</p>
      <h2 style="font-size:1.25rem;margin-bottom:4px">التايم لاين</h2>
      <p class="small muted">الأحداث اللي عرفتها من المشهد والشهادات. الحدث بيتضاف لوحده لما تلاقي اللي بيثبته.</p>
      <div class="tl" style="margin-top:14px">
        ${events.map(t => `<div class="tl-item ${t.type}">
          <div class="tl-time">${esc(t.time)}</div>
          <div class="tl-txt">${esc(t.text)}</div>
          <div class="tl-src">المصدر: ${esc(t.src)}</div>
        </div>`).join('')}
      </div>

      <div class="card" style="padding:14px;margin-top:18px">
        <h3 style="font-size:1.02rem">رتّب اللي حصل</h3>
        <p class="small muted">حرّك الخطوات فوق وتحت لحد ما الترتيب يبقى منطقي. الترتيب بيدخل في تقييم استنتاجك.</p>
        <div class="order-list" id="order-list">
          ${seq.map((id, i) => {
            const st = CASE().sequence.steps.find(x => x.id === id);
            return `<div class="order-item" data-step="${id}">
              <span class="num">${ar(i + 1)}</span>
              <span class="oi-txt">${esc(st.text)}</span>
              <span class="mv">
                <button class="btn btn-sm btn-ghost" data-up="${id}" aria-label="فوق">▲</button>
                <button class="btn btn-sm btn-ghost" data-down="${id}" aria-label="تحت">▼</button>
              </span>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="card" style="padding:14px;margin-top:14px">
        <h3 style="font-size:1.02rem">تناقضات لاحظتها</h3>
        <p class="small muted">${Engine.diff().autoContradiction ? 'في المستوى ده التناقضات بتتعلّم لوحدها لما الطرفين يتوفرا.' : 'حدد التناقضات اللي شوفتها بنفسك. ده بيدخل في التقييم.'}</p>
        ${contra.map(c => {
          const avail = Engine.contradictionAvailable(c.id);
          const found = s.contradictionsFound.includes(c.id);
          return `<div class="opt ${found ? 'sel' : ''}" data-contra="${c.id}" style="${avail ? '' : 'opacity:.55'}">
            <span class="mark"></span>
            <span class="o-txt"><b>${c.id}</b> ${esc(c.a)} <span class="o-sub" style="display:block">↔ ${esc(c.b)}</span></span>
          </div>`;
        }).join('')}
      </div>`;

    const list = $('order-list');
    function persist() {
      s.sequence = [...list.querySelectorAll('[data-step]')].map(n => n.dataset.step);
      Engine.save();
    }
    list.querySelectorAll('[data-up]').forEach(b => b.onclick = () => {
      const item = b.closest('.order-item');
      const prev = item.previousElementSibling;
      if (prev) { list.insertBefore(item, prev); renumber(); persist(); Engine.sfx.tap(); }
    });
    list.querySelectorAll('[data-down]').forEach(b => b.onclick = () => {
      const item = b.closest('.order-item');
      const next = item.nextElementSibling;
      if (next) { list.insertBefore(next, item); renumber(); persist(); Engine.sfx.tap(); }
    });
    function renumber() {
      list.querySelectorAll('.order-item .num').forEach((n, i) => n.textContent = ar(i + 1));
    }
    persist();

    screenEl().querySelectorAll('[data-contra]').forEach(b => b.onclick = () => {
      const id = b.dataset.contra;
      if (!Engine.contradictionAvailable(id)) return toast('لسه مش عندك طرفي التناقض');
      Engine.toggleContradiction(id);
      Engine.sfx.tap();
      renderTimeline();
    });
  }

  function shuffle(a) {
    const arr = [...a];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  Object.assign(UI.routes, { suspects: renderSuspects, interview: renderInterview, timeline: renderTimeline });
  UI.renderSuspects = renderSuspects;
  UI.renderInterview = renderInterview;
  UI.renderTimeline = renderTimeline;
})();
