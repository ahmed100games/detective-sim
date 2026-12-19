/* ===== engine.js — الحالة، الحفظ، الحساب، التلميحات، الصوت ===== */

const Engine = (() => {
  const KEY = 'detective-sim-v1';
  const LAST = 'detective-sim-last';

  const REG = {
    'locked-room': () => ({ case: window.CASE_LOCKED_ROOM, suspects: window.SUSPECTS }),
    'last-train': () => ({ case: window.CASE_LAST_TRAIN, suspects: window.SUSPECTS_LAST_TRAIN })
  };
  const caseIds = () => Object.keys(REG).filter(id => REG[id]().case);

  function entry(id) {
    const e = REG[id] ? REG[id]() : null;
    if (e && e.case) return e;
    return REG['locked-room']();
  }
  const CASE = () => entry(state.caseId).case;
  const SUSPECTS = () => entry(state.caseId).suspects;

  const fresh = (difficulty = 'intermediate', caseId = 'locked-room') => ({
    v: 1,
    caseId,
    difficulty,
    screen: 'menu',
    collected: [],
    examined: [],
    statements: [],
    timelineSeen: entry(caseId).case.timeline.filter(t => t.unlock === 'start').map(t => t.id),
    location: Object.keys(entry(caseId).case.locations)[0],
    corridorUnlocked: false,
    storeroomOpen: false,
    notes: {},
    important: [],
    links: [],
    board: {},
    contradictionsFound: [],
    hints: { '1': 0, '2': 0, '3': 0 },
    hintLog: [],
    sequence: [],
    accusation: { explanation: null, suspect: null, evidence: [], contradiction: null, submitted: false, result: null },
    sound: false,
    reduceMotion: false,
    startedAt: Date.now(),
    finishedAt: null,
    interviews: {}
  });

  let state = fresh();

  /* ---------- الحفظ ---------- */
  function save() {
    try {
      localStorage.setItem(KEY + ':' + state.caseId, JSON.stringify(state));
      localStorage.setItem(LAST, state.caseId);
    } catch (e) { /* الوضع الخاص */ }
  }
  function loadOne(caseId) {
    try {
      const raw = localStorage.getItem(KEY + ':' + caseId);
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (!s || s.v !== 1 || s.caseId !== caseId) return null;
      return Object.assign(fresh(s.difficulty, caseId), s);
    } catch (e) { return null; }
  }
  function lastCaseId() {
    try { const id = localStorage.getItem(LAST); if (id && REG[id] && REG[id]().case) return id; } catch (e) {}
    return 'locked-room';
  }
  function load() { return loadOne(lastCaseId()); }
  function loadCase(caseId) { return loadOne(caseId); }
  function hasSave(caseId) {
    const s = loadOne(caseId);
    return !!(s && (s.examined.length || s.collected.length));
  }
  function startCase(caseId, difficulty) {
    const saved = loadOne(caseId);
    const meaningful = !!(saved && (saved.examined.length || saved.collected.length || (saved.accusation && saved.accusation.submitted)));
    state = meaningful ? saved : fresh(difficulty || (saved && saved.difficulty) || 'intermediate', caseId);
    save();
    return meaningful;
  }
  function reset() {
    const cid = state.caseId || 'locked-room';
    try { localStorage.removeItem(KEY + ':' + cid); } catch (e) {}
    state = fresh(state.difficulty || 'intermediate', cid);
    save();
  }
  function setState(s) { state = s; save(); }

  /* ---------- استعلامات ---------- */
  const diff = () => CASE().difficulties[state.difficulty] || CASE().difficulties.intermediate;
  const evidenceDef = id => CASE().evidence.find(e => e.id === id);
  const suspectDef = id => SUSPECTS().find(s => s.id === id);
  const allObjects = () => Object.entries(CASE().locations).flatMap(([loc, l]) => l.objects.map(o => ({ ...o, loc })));
  const objDef = id => allObjects().find(o => o.id === id);

  function hiddenEvidence(id) {
    const d = diff();
    return (d.decoyHide || []).includes(id);
  }

  function visibleObjects() {
    const loc = state.location;
    const objs = CASE().locations[loc].objects;
    return objs.filter(o => !(diff().decoyHide || []).includes(o.evidence || '') || !o.evidence);
  }

  function has(id) { return state.collected.includes(id); }

  function corridorUnlocked() {
    const loc = CASE().locations.corridor;
    if (!loc || !loc.unlock) return false;
    return loc.unlock.evidence.every(has) || state.corridorUnlocked;
  }

  /* ---------- أفعال ---------- */
  function examine(objId) {
    if (!state.examined.includes(objId)) state.examined.push(objId);
    const o = objDef(objId);
    if (o && o.evidence && !has(o.evidence) && !hiddenEvidence(o.evidence)) {
      state.collected.push(o.evidence);
      unlockFromEvidence(o.evidence);
      save();
      return { evidence: evidenceDef(o.evidence), isNew: true };
    }
    save();
    return { evidence: o && o.evidence ? evidenceDef(o.evidence) : null, isNew: false };
  }

  function unlockFromEvidence(id) {
    const e = evidenceDef(id);
    if (e) e.rel.forEach(r => {
      const t = CASE().timeline.find(x => x.unlock === r);
      if (t && !state.timelineSeen.includes(t.id)) state.timelineSeen.push(t.id);
    });
    const t = CASE().timeline.find(x => x.unlock === id);
    if (t && !state.timelineSeen.includes(t.id)) state.timelineSeen.push(t.id);
    if (id === 'E06' || id === 'E07') {
      if (corridorUnlocked()) state.corridorUnlocked = true;
    }
    autoContradictions();
  }

  function collect(id) {
    if (has(id)) return false;
    state.collected.push(id);
    unlockFromEvidence(id);
    save();
    return true;
  }

  function hear(st) {
    if (!st || state.statements.includes(st)) return false;
    state.statements.push(st);
    save();
    autoContradictions();
    return true;
  }

  function revealTimeline(ids) {
    (ids || []).forEach(t => { if (!state.timelineSeen.includes(t)) state.timelineSeen.push(t); });
    save();
  }

  function setNote(id, text) { state.notes[id] = text; save(); }
  function toggleImportant(id) {
    const i = state.important.indexOf(id);
    if (i >= 0) state.important.splice(i, 1); else state.important.push(id);
    save();
  }

  function addLink(a, b, text) {
    if (a === b) return false;
    if (state.links.some(l => (l.a === a && l.b === b) || (l.a === b && l.b === a))) return false;
    state.links.push({ a, b, text: text || '' });
    save();
    return true;
  }
  function removeLink(i) { state.links.splice(i, 1); save(); }

  function boardPos(id, x, y) {
    state.board[id] = { x, y };
    save();
  }

  /* ---------- التناقضات ---------- */
  const CONTRA_NEEDS = {
    C1: { st: ['h1s'], ev: ['E09'] },
    C2: { st: ['h2s', 't2s'], ev: [] },
    C3: { st: ['t1s'], ev: ['E11'] },
    C4: { st: ['s1s'], ev: ['E13'] },
    C5: { st: ['m1s'], ev: ['E14'] }
  };

  function contradictionAvailable(id) {
    const c = CASE().contradictions.find(x => x.id === id);
    const n = (c && c.needs) || CONTRA_NEEDS[id];
    if (!n) return false;
    return n.st.every(s => state.statements.includes(s)) && n.ev.every(e => has(e));
  }
  function autoContradictions() {
    if (!diff().autoContradiction) return;
    CASE().contradictions.forEach(c => {
      if (contradictionAvailable(c.id) && !state.contradictionsFound.includes(c.id)) {
        state.contradictionsFound.push(c.id);
      }
    });
  }
  function toggleContradiction(id) {
    const i = state.contradictionsFound.indexOf(id);
    if (i >= 0) state.contradictionsFound.splice(i, 1); else state.contradictionsFound.push(id);
    save();
  }

  /* ---------- الأسئلة ---------- */
  function questionAvailable(q) {
    if (!q.unlock || !q.unlock.length) return true;
    return q.unlock.every(has);
  }
  function asked(qid) { return !!state.interviews[qid]; }
  function markAsked(qid) { state.interviews[qid] = true; save(); }

  /* ---------- التلميحات ---------- */
  function hintsLeft(level) {
    const max = diff().hints;
    return max - (state.hints[level] || 0);
  }
  function takeHint(level) {
    if (hintsLeft(level) <= 0) return null;
    const pool = CASE().hints[String(level)] || [];
    const used = state.hintLog.filter(h => h.level === level).length;
    const text = pool[Math.min(used, pool.length - 1)];
    state.hints[level] = (state.hints[level] || 0) + 1;
    state.hintLog.push({ level, text, at: Date.now() });
    save();
    return text;
  }

  /* ---------- التقدم ---------- */
  function progress() {
    const objs = allObjects().length;
    const ex = state.examined.length;
    const ev = CASE().evidence.length;
    const col = state.collected.length;
    const sus = SUSPECTS().filter(s => Object.keys(state.interviews).some(q => s.questions.some(x => x.id === q))).length;
    let done = (ex / objs) * 0.3 + (col / ev) * 0.4 + (sus / Math.max(1, SUSPECTS().length)) * 0.2 + (state.contradictionsFound.length / 5) * 0.1;
    if (!isFinite(done)) done = 0;
    return Math.max(0, Math.min(1, done));
  }

  /* ---------- حساب النتيجة ---------- */
  function score() {
    const acc = state.accusation;
    const sol = CASE().solution;
    const parts = [];

    const expl = CASE().explanations.find(e => e.id === acc.explanation);
    const explOk = !!(expl && expl.correct);
    parts.push({ key: 'explanation', label: 'التفسير الصح', got: explOk ? 25 : 0, max: 25,
      note: explOk ? 'التفسير اللي اخترته هو الوحيد اللي بيتفق مع كل اللي لقيته.'
        : (expl ? expl.why : 'مختارتش تفسير.') });

    const susOk = acc.suspect === sol.culprit;
    parts.push({ key: 'suspect', label: 'الشخص المسؤول', got: susOk ? 20 : 0, max: 20,
      note: susOk ? 'الشخص صح.' : 'الشخص اللي اخترته مش هو اللي الأدلة بتشاور عليه.' });

    const keys = sol.keyEvidence;
    const picks = acc.evidence || [];
    const cfg = CASE().scoreConfig || { evidencePerHit: 7.5, maxPicks: 5 };
    const hits = picks.filter(id => keys.includes(id)).length;
    const wrong = picks.filter(id => !keys.includes(id));
    const evScore = Math.max(0, Math.min(30, hits * cfg.evidencePerHit - wrong.length * 4));
    parts.push({ key: 'evidence', label: 'الأدلة الداعمة', got: Math.round(evScore), max: 30,
      note: hits ? `${hits} دليل من الأدلة اللي بتحمل الاستنتاج.` : 'مفيش دليل داعم من اللي اخترتهم.',
      extra: wrong.length ? `افتراضات غير مدعومة: ${wrong.map(id => (evidenceDef(id) || {}).name).join('، ')}` : '' });

    const seq = acc.sequence || state.sequence || [];
    let correct = 0;
    const steps = CASE().sequence.steps;
    steps.forEach((s, i) => { if (seq[i] === s.id) correct++; });
    const seqUnit = 15 / Math.max(1, steps.length);
    parts.push({ key: 'sequence', label: 'ترتيب الأحداث', got: Math.round(correct * seqUnit), max: 15,
      note: `${correct} من ${CASE().sequence.steps.length} في مكانهم الصح.` });

    const cid = acc.contradiction;
    const c = CASE().contradictions.find(x => x.id === cid);
    const second = CASE().contradictions.find(x => x.id !== sol.bestContradiction && x.weight >= 5);
    const cScore = cid === sol.bestContradiction ? 10 : (second && cid === second.id ? 5 : (c ? 2 : 0));
    parts.push({ key: 'contradiction', label: 'أهم تناقض', got: cScore, max: 10,
      note: c ? c.why : 'محددتش تناقض.' });

    const total = parts.reduce((a, p) => a + p.got, 0);
    const grade = total >= 90 ? 'محقق من الطراز الأول' : total >= 75 ? 'تحقيق قوي' :
      total >= 55 ? 'قربت، بس فيه فجوات' : total >= 30 ? 'تحقيق ناقص' : 'تخمين';

    return { total, grade, parts, hintsUsed: state.hintLog.length, hintsByLevel: state.hints };
  }

  function submitAccusation() {
    state.accusation.submitted = true;
    state.accusation.result = score();
    state.finishedAt = Date.now();
    save();
    return state.accusation.result;
  }

  /* ---------- الصوت ---------- */
  let ac = null;
  function tone(freq = 440, dur = 0.12, type = 'sine', gain = 0.05) {
    if (!state.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(0, ac.currentTime);
      g.gain.linearRampToValueAtTime(gain, ac.currentTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + dur + 0.02);
    } catch (e) {}
  }
  const sfx = {
    tap: () => tone(320, 0.06, 'triangle', 0.03),
    clue: () => { tone(520, 0.1, 'sine', 0.05); setTimeout(() => tone(780, 0.16, 'sine', 0.04), 90); },
    open: () => tone(240, 0.18, 'sine', 0.04),
    wrong: () => tone(150, 0.2, 'sawtooth', 0.03),
    solve: () => { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.3, 'sine', 0.045), i * 140)); }
  };

  return {
    get state() { return state; }, setState, fresh, save, load, loadCase, hasSave, startCase, reset, lastCaseId, caseIds,
    get suspects() { return SUSPECTS(); },
    get caseData() { return CASE(); },
    diff, evidenceDef, suspectDef, objDef, allObjects, visibleObjects, has, corridorUnlocked,
    examine, collect, hear, revealTimeline, setNote, toggleImportant, addLink, removeLink, boardPos,
    contradictionAvailable, toggleContradiction, autoContradictions, CONTRA_NEEDS,
    questionAvailable, asked, markAsked, hintsLeft, takeHint, progress, score, submitAccusation, sfx, tone
  };
})();
