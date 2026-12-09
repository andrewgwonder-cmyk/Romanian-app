'use strict';
const APP_VERSION = '1.0';
const STORE_KEY = 'ro_app_v1';

/* ───────── Хранилище ───────── */
const DEF = () => ({ v: 1, cards: {}, pool: [], lessons: {}, sections: {}, test: false,
  settings: { rate: 0.9, auto: true, typing: true }, days: {} });
let S;
try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem(STORE_KEY) || '{}')); }
catch (e) { S = DEF(); }
S.settings = Object.assign(DEF().settings, S.settings || {});
let saveWarned = false;
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { if (!saveWarned) { saveWarned = true; toast('Прогресс не сохраняется в этом режиме'); } } }

const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 60000) / 86400000); };

/* ───────── Утилиты ───────── */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

function norm(s) {
  return String(s).toLowerCase().replace(/ş/g, 'ș').replace(/ţ/g, 'ț').replace(/[……]/g, '')
    .replace(/[-–]/g, ' ').replace(/[.,!?;:«»"„”()]/g, '').replace(/\s+/g, ' ').trim();
}
const strip = s => norm(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
// 2 — точно, 1 — верно без диакритики, 0 — неверно
function check(input, answers) {
  const n = norm(input); if (!n) return 0;
  if (answers.some(a => norm(a) === n)) return 2;
  if (answers.some(a => strip(a) === strip(input))) return 1;
  return 0;
}
// Варианты ответа для карточки: «a lucra (lucrez)» → a lucra, lucra; «nou / nouă» → nou, nouă
function accepted(ro) {
  const out = new Set([ro]);
  const base = ro.replace(/\s*\(.*?\)\s*/g, ' ').trim();
  out.add(base);
  base.split(' / ').forEach(p => { out.add(p.trim()); if (p.trim().startsWith('a ')) out.add(p.trim().slice(2)); });
  if (base.startsWith('a ')) out.add(base.slice(2));
  return [...out];
}

let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400); }
function copy(text, msg) {
  const done = () => toast(msg || 'Скопировано');
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
  else fallbackCopy(text, done);
}
function fallbackCopy(text, done) { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { toast('Не получилось скопировать'); } ta.remove(); }
function report(ctx, text) { copy(`Romanian-app, ошибка?\n[${ctx}]\n${text}`, 'Скопировано — пришли это мне в чат'); }

/* ───────── Озвучка ───────── */
let roVoice = null;
function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices();
  roVoice = vs.find(v => /^ro([-_]|$)/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function say(text) {
  if (!('speechSynthesis' in window)) { toast('Озвучка недоступна в этом браузере'); return; }
  const u = new SpeechSynthesisUtterance(String(text).replace(/\s*\(.*?\)/g, '').replace(/…/g, ''));
  u.lang = 'ro-RO'; if (roVoice) u.voice = roVoice; u.rate = S.settings.rate;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
const sayBtn = t => `<button class="say" data-say="${esc(t)}" aria-label="Озвучить">🔊</button>`;

/* ───────── Карточки ───────── */
const CARDS = {}; // base id → {ro, ru, note, group, phrase}
for (const [g, list] of Object.entries(VOCAB)) for (const [ro, ru, note] of list) CARDS[g + '|' + ro] = { ro, ru, note, group: g };
for (const p of PACKS) for (const s of p.sections) for (const [ro, ru] of s.phrases) CARDS['p_' + s.id + '|' + ro] = { ro, ru, group: 'p_' + s.id, phrase: true };

function addGroup(g) {
  let n = 0;
  // одно и то же слово из разных разделов не дублируем
  const have = new Set([...S.pool, ...Object.keys(S.cards).map(k => k.split('#')[0])].map(id => CARDS[id] ? CARDS[id].ro : ''));
  for (const id of Object.keys(CARDS)) if (CARDS[id].group === g && !S.cards[id + '#f'] && !S.pool.includes(id) && !have.has(CARDS[id].ro)) { S.pool.push(id); have.add(CARDS[id].ro); n++; }
  save(); return n;
}
const groupAdded = g => Object.keys(CARDS).some(id => CARDS[id].group === g && (S.pool.includes(id) || S.cards[id + '#f']));
function introduce(id) {
  const t = today();
  S.cards[id + '#f'] = { d: t, i: 0, e: 2.5, r: 0, l: 0 };
  S.cards[id + '#r'] = { d: t + 1, i: 0, e: 2.5, r: 0, l: 0 };
}
function nextInterval(c, g) {
  if (g === 0) return 0;
  if (g === 1) return c.r === 0 ? 1 : Math.max(1, Math.round(c.i * 1.2));
  if (g === 2) return c.r === 0 ? 1 : c.r === 1 ? 3 : Math.max(c.i + 1, Math.round(c.i * c.e));
  return c.r === 0 ? 3 : c.r === 1 ? 5 : Math.max(c.i + 2, Math.round(c.i * c.e * 1.3));
}
function grade(key, g) {
  const c = S.cards[key]; const t = today();
  if (g === 0) { c.l++; c.r = 0; c.i = 0; c.e = Math.max(1.3, c.e - 0.2); c.d = t; }
  else {
    c.i = nextInterval(c, g);
    if (g === 1) c.e = Math.max(1.3, c.e - 0.15);
    if (g === 3) c.e = Math.min(3.2, c.e + 0.15);
    c.r++; c.d = t + c.i;
  }
  S.days[t] = (S.days[t] || 0) + 1;
  save();
}
const dueKeys = () => { const t = today(); return Object.keys(S.cards).filter(k => S.cards[k].d <= t).sort((a, b) => S.cards[a].d - S.cards[b].d); };
const ivLabel = n => n === 0 ? 'сейчас' : n === 1 ? '1 д' : n < 30 ? n + ' д' : Math.round(n / 30) + ' мес';

/* ───────── Навигация ───────── */
let TAB = 'today';
const TABS = [['today', '🏠', 'Сегодня'], ['course', '📘', 'Курс'], ['packs', '🧭', 'Темы'], ['gym', '🏋️', 'Тренажёры'], ['more', '⚙️', 'Ещё']];
function renderTabs() {
  $('#tabs').innerHTML = TABS.map(([id, ic, name]) => `<button class="${TAB === id ? 'on' : ''}" data-act="tab" data-arg="${id}"><span>${ic}</span>${name}</button>`).join('');
}
function go(tab) { TAB = tab; renderTabs(); VIEWS[tab](); window.scrollTo(0, 0); }
function view(html, back) {
  $('#main').innerHTML = (back ? `<button class="back" data-act="${back.act || 'tab'}" data-arg="${back.arg || ''}">‹ ${esc(back.label || 'Назад')}</button>` : '') + html;
  window.scrollTo(0, 0);
}

/* ───────── Сегодня ───────── */
const LIMITS = { 5: [20, 4], 15: [50, 8], 30: [100, 14] };
function nextLesson() { return LESSONS.find(l => !(S.lessons[l.id] && S.lessons[l.id].done)); }
const VIEWS = {};
VIEWS.today = () => {
  const due = dueKeys().length, pool = S.pool.length, nl = nextLesson();
  const learned = Object.keys(S.cards).filter(k => S.cards[k].r > 0).length;
  const empty = !due && !pool;
  view(`
  <h1>Bună ziua!</h1>
  <div class="stats">
    <div><b>${due}</b><span>повторить</span></div>
    <div><b>${pool}</b><span>новых в очереди</span></div>
    <div><b>${learned}</b><span>карточек изучено</span></div>
  </div>
  ${!S.test ? `<div class="card hint"><p>Ты уже немного знаешь румынский. Пройди короткий тест — уроки, которые сдашь, отметятся как пройденные.</p><button class="btn" data-act="test">Тест уровня · 16 вопросов</button></div>` : ''}
  ${empty ? `<div class="card"><p>Карточек пока нет. Пройди урок или раздел темы — слова сами появятся здесь.</p></div>` : `
  <h2>Сколько у тебя времени?</h2>
  <div class="row3">
    <button class="btn big" data-act="session" data-arg="5">5<small>минут</small></button>
    <button class="btn big" data-act="session" data-arg="15">15<small>минут</small></button>
    <button class="btn big" data-act="session" data-arg="30">30<small>минут</small></button>
  </div>
  <p class="muted small">Сначала повторение, потом новые слова. На 15 и 30 минут после карточек предложу урок.</p>`}
  <h2>Дальше по плану</h2>
  ${nl ? `<button class="item" data-act="lesson" data-arg="${nl.id}"><span class="lv">${nl.level}</span><span>${esc(nl.title)}</span><span class="go">›</span></button>` : '<p class="muted">Все уроки v1 пройдены. Новые добавлю партиями.</p>'}
  ${PACKS.map(p => { const s = p.sections.find(s => !(S.sections[p.id + '/' + s.id] || {}).done); return s ? `<button class="item" data-act="section" data-arg="${p.id}/${s.id}"><span class="lv">${p.icon}</span><span>${esc(s.title)}</span><span class="go">›</span></button>` : ''; }).join('')}
  `);
};

/* ───────── Сессия карточек ───────── */
let SES = null;
function startSession(min) {
  const [lr, ln] = LIMITS[min];
  const due = dueKeys().slice(0, lr);
  const fresh = S.pool.splice(0, ln); fresh.forEach(introduce); save();
  const freshKeys = fresh.map(id => id + '#f');
  const q = due.filter(k => !freshKeys.includes(k));
  // новые карточки вставляем равномерно
  freshKeys.forEach((k, i) => q.splice(Math.min(q.length, Math.round((i + 1) * (q.length / (freshKeys.length + 1))) + i), 0, k));
  if (!q.length) { toast('Сейчас нечего повторять'); return go('today'); }
  SES = { q, pos: 0, min, done: 0, wrong: 0, total: q.length };
  showCard();
}
function cardMode(key) {
  const [id, dir] = key.split('#'); const c = CARDS[id];
  if (dir === 'f') return 'flip-f';
  if (S.settings.typing && !c.phrase && c.ro.length <= 28) return 'type';
  return 'flip-r';
}
function showCard() {
  if (SES.pos >= SES.q.length) return endSession();
  const key = SES.q[SES.pos]; const [id] = key.split('#'); const c = CARDS[id];
  if (!c) { SES.pos++; return showCard(); }
  const mode = cardMode(key); SES.mode = mode; SES.state = 'front';
  const prog = `<div class="prog"><i style="width:${Math.round(SES.pos / SES.q.length * 100)}%"></i></div><p class="muted small center">${SES.pos + 1} / ${SES.q.length}${S.cards[key].r === 0 && S.cards[key].l === 0 ? ' · новое' : ''}</p>`;
  let body;
  if (mode === 'flip-f') body = `<div class="fc"><div class="big-ro">${esc(c.ro)} ${sayBtn(c.ro)}</div><div id="back"></div></div><button class="btn wide" data-act="reveal">Показать перевод</button>`;
  else if (mode === 'type') body = `<div class="fc"><div class="big-ru">${esc(c.ru)}</div>${c.note ? `<p class="muted small center">${esc(c.note)}</p>` : ''}
    <input id="ans" class="inp" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="по-румынски…">
    ${diaBar()}<div id="back"></div></div>
    <div id="cbtns"><button class="btn wide" data-act="ccheck">Проверить</button><button class="btn ghost wide" data-act="cskip">Не знаю</button></div>`;
  else body = `<div class="fc"><div class="big-ru">${esc(c.ru)}</div><p class="muted small center">Скажи по-румынски вслух, потом проверь</p><div id="back"></div></div><button class="btn wide" data-act="reveal">Показать ответ</button>`;
  view(prog + body + `<button class="flag" data-act="flag">⚑ ошибка в карточке?</button>`, { act: 'quit', label: 'Закончить' });
  if (mode === 'flip-f' && S.settings.auto) say(c.ro);
  if (mode === 'type') { const a = $('#ans'); a.focus(); a.addEventListener('keydown', e => { if (e.key === 'Enter') ACT.ccheck(); }); }
}
function gradeBtns(key, onlyPass) {
  const c = S.cards[key];
  const b = (g, name, cls) => `<button class="btn g${g} ${cls || ''}" data-act="cgrade" data-arg="${g}">${name}<small>${ivLabel(nextInterval(c, g))}</small></button>`;
  return `<div class="grades">${onlyPass ? '' : b(0, 'Не помню')}${b(1, 'Трудно')}${b(2, 'Помню')}${b(3, 'Легко')}</div>`;
}
function revealBack() {
  const key = SES.q[SES.pos]; const [id] = key.split('#'); const c = CARDS[id];
  SES.state = 'back';
  $('#back').innerHTML = SES.mode === 'flip-f'
    ? `<div class="big-ru">${esc(c.ru)}</div>${c.note ? `<p class="muted small center">${esc(c.note)}</p>` : ''}`
    : `<div class="big-ro">${esc(c.ro)} ${sayBtn(c.ro)}</div>`;
  if (SES.mode === 'flip-r' && S.settings.auto) say(c.ro);
  const btn = document.querySelector('[data-act="reveal"]'); btn.outerHTML = gradeBtns(key);
}
function endSession() {
  const s = SES; SES = null;
  const nl = nextLesson();
  view(`<h1>Готово 👏</h1><div class="card"><p>Карточек пройдено: <b>${s.done}</b>${s.wrong ? `, ошибок: ${s.wrong}` : ''}.</p></div>
  ${s.min >= 15 && nl ? `<h2>Дальше</h2><button class="item" data-act="lesson" data-arg="${nl.id}"><span class="lv">${nl.level}</span><span>${esc(nl.title)}</span><span class="go">›</span></button>` : ''}
  ${s.min >= 30 ? `<button class="item" data-act="tab" data-arg="gym"><span class="lv">🏋️</span><span>Тренажёр грамматики</span><span class="go">›</span></button>` : ''}
  <button class="btn ghost wide" data-act="tab" data-arg="today">На главную</button>`);
}

/* ───────── Упражнения (общий движок) ───────── */
// Элемент: {kind:'choice'|'input'|'order', q, o, a (строка верного / массив допустимых), say, ctx}
let EX = null;
function normEx(e, ctx) {
  if (e.t === 'c') return { kind: 'choice', q: e.q, o: e.o, a: e.o[e.a], ctx };
  if (e.t === 'i') return { kind: 'input', q: e.q, a: e.a, ctx };
  return { kind: 'order', q: e.q, a: e.a, ctx };
}
function runEx(items, title, onDone, back) {
  EX = { items, pos: 0, ok: 0, title, onDone, back, res: [] };
  showEx();
}
function showEx() {
  const it = EX.items[EX.pos]; EX.answered = false;
  const prog = `<div class="prog"><i style="width:${Math.round(EX.pos / EX.items.length * 100)}%"></i></div><p class="muted small center">${esc(EX.title)} · ${EX.pos + 1} / ${EX.items.length}</p>`;
  let body = `<div class="q">${esc(it.q)}</div>`;
  if (it.kind === 'choice') {
    body += `<div class="opts">${shuffle(it.o).map(o => `<button class="opt" data-act="exopt" data-arg="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  } else if (it.kind === 'input') {
    body += `<input id="ans" class="inp" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="ответ по-румынски…">${diaBar()}
    <button class="btn wide" id="exgo" data-act="exinput">Проверить</button>`;
  } else {
    const words = it.a.split(' ').map(w => w.replace(/[.,!?;:]+$/, ''));
    // первое слово с маленькой буквы, чтобы не подсказывать порядок (кроме имён и аббревиатур)
    if (/^[A-ZĂÂÎȘȚ][a-zăâîșț]/.test(words[0]) && !/^(Land|Rover|WhatsApp|România|București|Germania)/.test(words[0])) words[0] = words[0][0].toLowerCase() + words[0].slice(1);
    EX.order = { pool: shuffle(words.map((w, i) => ({ w, i }))), built: [] };
    body += `<div class="built" id="built"></div><div class="wpool" id="wpool"></div><button class="btn wide" id="exgo" data-act="exorder">Проверить</button>`;
  }
  body += `<div id="fb"></div><button class="flag" data-act="exflag">⚑ ошибка в задании?</button>`;
  view(prog + body, { act: 'exquit', label: 'Выйти' });
  if (it.kind === 'order') drawOrder();
  if (it.kind === 'input') { const a = $('#ans'); a.focus(); a.addEventListener('keydown', e => { if (e.key === 'Enter') ACT.exinput(); }); }
}
function drawOrder() {
  const o = EX.order;
  $('#built').innerHTML = o.built.map((x, k) => `<button class="w on" data-act="wout" data-arg="${k}">${esc(x.w)}</button>`).join('') || '<span class="muted small">нажимай на слова по порядку</span>';
  $('#wpool').innerHTML = o.pool.map((x, k) => `<button class="w" data-act="win" data-arg="${k}">${esc(x.w)}</button>`).join('');
}
function exFeedback(result, correct) {
  EX.answered = true; const it = EX.items[EX.pos];
  if (result > 0) EX.ok++;
  EX.res.push(result > 0);
  const ro = Array.isArray(correct) ? correct[0] : correct;
  const sayable = /[a-zăâîșț]/i.test(ro) && !/^[а-яё]/i.test(ro);
  $('#fb').innerHTML = `<div class="fb ${result > 0 ? 'ok' : 'bad'}">${result === 2 ? '✓ Верно' : result === 1 ? '✓ Верно, но с диакритикой так:' : '✗ Правильно:'}
    ${result !== 2 ? `<b>${esc(ro)}</b>` : ''} ${sayable ? sayBtn(ro) : ''}</div>
    <button class="btn wide" data-act="exnext">${EX.pos + 1 < EX.items.length ? 'Дальше' : 'Результат'}</button>`;
  const go = $('#exgo'); if (go) go.remove();
  if (sayable && S.settings.auto && result > 0) say(ro);
}
function endEx() {
  const e = EX; EX = null;
  const pct = Math.round(e.ok / e.items.length * 100);
  e.onDone(pct, e.res);
}

const DIA = ['ă', 'â', 'î', 'ș', 'ț'];
const diaBar = () => `<div class="dia">${DIA.map(d => `<button data-act="dia" data-arg="${d}">${d}</button>`).join('')}</div>`;

/* ───────── Курс ───────── */
VIEWS.course = () => {
  view(`<h1>Курс</h1>
  ${!S.test ? `<button class="btn wide" data-act="test">Тест уровня</button>` : ''}
  <h2>A1</h2>
  ${LESSONS.map((l, i) => { const st = S.lessons[l.id] || {}; return `<button class="item" data-act="lesson" data-arg="${l.id}"><span class="lv ${st.done ? 'done' : ''}">${st.done ? '✓' : i + 1}</span><span>${esc(l.title)}${st.score != null ? `<small>${st.score}%</small>` : ''}</span><span class="go">›</span></button>`; }).join('')}
  <h2 class="muted">A2, B1</h2><p class="muted small">Будут добавляться партиями.</p>`);
};
function showLesson(id) {
  const l = LESSONS.find(x => x.id === id);
  const words = VOCAB[l.vocab] || [];
  view(`<p class="muted small">${l.level} · урок ${LESSONS.indexOf(l) + 1}</p><h1>${esc(l.title)}</h1>
  <div class="card lesson">${l.intro}</div>
  <h2>Примеры</h2><div class="card list">${l.examples.map(([ro, ru]) => `<div class="ex"><div><b>${esc(ro)}</b><span>${esc(ru)}</span></div>${sayBtn(ro)}</div>`).join('')}</div>
  <h2>Слова урока</h2><div class="card list">${words.map(([ro, ru, n]) => `<div class="ex"><div><b>${esc(ro)}</b><span>${esc(ru)}${n ? ` · <i>${esc(n)}</i>` : ''}</span></div>${sayBtn(ro)}</div>`).join('')}</div>
  <button class="btn wide" data-act="lessonex" data-arg="${l.id}">Упражнения · ${l.ex.length}</button>
  <p class="muted small center">Слова урока попадут в карточки после упражнений.</p>`, { act: 'tab', arg: 'course', label: 'Курс' });
}
function lessonEx(id) {
  const l = LESSONS.find(x => x.id === id);
  runEx(l.ex.map(e => normEx(e, l.id)), l.title, pct => {
    const n = addGroup(l.vocab);
    const st = S.lessons[id] = S.lessons[id] || {};
    st.score = Math.max(st.score || 0, pct); if (pct >= 70) st.done = true; save();
    view(`<h1>${pct >= 70 ? 'Урок пройден ✓' : 'Почти'}</h1><div class="card"><p>Результат: <b>${pct}%</b>${pct < 70 ? ' — для зачёта нужно 70%. Можно повторить упражнения.' : ''}</p>${n ? `<p>В карточки добавлено слов: <b>${n}</b>.</p>` : ''}</div>
    ${pct < 70 ? `<button class="btn wide" data-act="lessonex" data-arg="${id}">Ещё раз</button>` : ''}
    <button class="btn ghost wide" data-act="tab" data-arg="today">На главную</button>`);
  }, { act: 'lesson', arg: id });
}
function startTest() {
  const items = [];
  LESSONS.forEach(l => l.ex.filter(e => e.test).forEach(e => items.push(normEx(e, l.id))));
  runEx(items, 'Тест уровня', (pct, res) => {
    const byL = {};
    items.forEach((it, k) => { byL[it.ctx] = byL[it.ctx] !== false && res[k]; });
    const passed = LESSONS.filter(l => byL[l.id]);
    passed.forEach(l => { const st = S.lessons[l.id] = S.lessons[l.id] || {}; st.done = true; st.score = Math.max(st.score || 0, 100); addGroup(l.vocab); });
    S.test = true; save();
    view(`<h1>Тест пройден</h1><div class="card"><p>Верно: <b>${pct}%</b>.</p>
    ${passed.length ? `<p>Отмечены как пройденные:</p><ul>${passed.map(l => `<li>${esc(l.title)}</li>`).join('')}</ul><p class="small muted">Их слова добавлены в карточки — повторишь в разделе «Сегодня».</p>` : '<p>Начнём с первого урока.</p>'}</div>
    <button class="btn wide" data-act="tab" data-arg="course">К курсу</button>`);
  }, { act: 'tab', arg: 'today' });
}

/* ───────── Темы ───────── */
VIEWS.packs = () => {
  view(`<h1>Темы</h1>${PACKS.map(p => `<div class="card"><h2>${p.icon} ${esc(p.title)}</h2><p class="muted small">${esc(p.desc)}</p>
  ${p.sections.map(s => { const st = S.sections[p.id + '/' + s.id] || {}; return `<button class="item" data-act="section" data-arg="${p.id}/${s.id}"><span class="lv ${st.done ? 'done' : ''}">${st.done ? '✓' : '•'}</span><span>${esc(s.title)}</span><span class="go">›</span></button>`; }).join('')}</div>`).join('')}
  <p class="muted small">Следующие темы: «Учреждения» (ANC, primărie, ANAF) и «Быт».</p>`);
};
function findSection(arg) { const [pid, sid] = arg.split('/'); const p = PACKS.find(x => x.id === pid); return { p, s: p.sections.find(x => x.id === sid) }; }
function showSection(arg) {
  const { p, s } = findSection(arg);
  const words = VOCAB[s.vocab] || [];
  const added = groupAdded('p_' + s.id) && groupAdded(s.vocab);
  view(`<p class="muted small">${p.icon} ${esc(p.title)}</p><h1>${esc(s.title)}</h1>
  <div class="card lesson">${s.intro}</div>
  <h2>Фразы</h2><div class="card list">${s.phrases.map(([ro, ru]) => `<div class="ex"><div><b>${esc(ro)}</b><span>${esc(ru)}</span></div>${sayBtn(ro)}</div>`).join('')}</div>
  <h2>Слова</h2><div class="card list">${words.map(([ro, ru]) => `<div class="ex"><div><b>${esc(ro)}</b><span>${esc(ru)}</span></div>${sayBtn(ro)}</div>`).join('')}</div>
  <button class="btn wide" data-act="sectionex" data-arg="${arg}">Тренировать</button>
  ${added ? '<p class="muted small center">Фразы и слова уже в карточках.</p>' : `<button class="btn ghost wide" data-act="sectionadd" data-arg="${arg}">Только добавить в карточки</button>`}`, { act: 'tab', arg: 'packs', label: 'Темы' });
}
function sectionItems(s) {
  const items = [];
  const ph = shuffle(s.phrases);
  ph.slice(0, 5).forEach(([ro, ru]) => {
    const others = shuffle(s.phrases.filter(x => x[0] !== ro)).slice(0, 3).map(x => x[0]);
    items.push({ kind: 'choice', q: ru, o: [ro, ...others], a: ro, ctx: s.id });
  });
  ph.filter(([ro]) => ro.split(' ').length <= 9).slice(0, 3).forEach(([ro, ru]) => items.push({ kind: 'order', q: ru, a: ro, ctx: s.id }));
  const w = shuffle(VOCAB[s.vocab] || []);
  w.slice(0, 4).forEach(([ro, ru]) => {
    const others = shuffle(w.filter(x => x[0] !== ro)).slice(0, 3).map(x => x[1]);
    items.push({ kind: 'choice', q: ro, o: [ru, ...others], a: ru, ctx: s.vocab });
  });
  return shuffle(items);
}
function sectionEx(arg) {
  const { s } = findSection(arg);
  runEx(sectionItems(s), s.title, pct => {
    const n = addGroup('p_' + s.id) + addGroup(s.vocab);
    const st = S.sections[arg] = S.sections[arg] || {}; st.done = true; st.score = Math.max(st.score || 0, pct); save();
    view(`<h1>Раздел пройден ✓</h1><div class="card"><p>Результат: <b>${pct}%</b>.</p>${n ? `<p>В карточки добавлено: <b>${n}</b>.</p>` : ''}<p class="small muted">Задания каждый раз собираются заново — можно тренировать сколько угодно.</p></div>
    <button class="btn wide" data-act="sectionex" data-arg="${arg}">Ещё раз</button>
    <button class="btn ghost wide" data-act="tab" data-arg="packs">К темам</button>`);
  }, { act: 'section', arg });
}

/* ───────── Тренажёры ───────── */
const U = ['', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă'];
const UF = ['', 'una', 'două', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă'];
const TEEN = ['zece', 'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece'];
const TENS = ['', '', 'douăzeci', 'treizeci', 'patruzeci', 'cincizeci', 'șaizeci', 'șaptezeci', 'optzeci', 'nouăzeci'];
function u100(n, f) {
  if (n < 10) return (f ? UF : U)[n];
  if (n < 20) return n === 12 && f ? 'douăsprezece' : TEEN[n - 10];
  const t = Math.floor(n / 10), u = n % 10;
  return TENS[t] + (u ? ' și ' + (f ? UF : U)[u] : '');
}
function u1000(n, f) {
  const h = Math.floor(n / 100), r = n % 100, p = [];
  if (h) p.push(h === 1 ? 'o sută' : (h === 2 ? 'două' : U[h]) + ' sute');
  if (r) p.push(u100(r, f));
  return p.join(' ');
}
const needDe = n => { const r = n % 100; return r === 0 || r >= 20; };
function roNum(n, f) {
  const T = Math.floor(n / 1000), rest = n % 1000, p = [];
  if (T === 1) p.push('o mie'); else if (T) p.push(u1000(T, true) + (needDe(T) ? ' de mii' : ' mii'));
  if (rest) p.push(u1000(rest, f));
  return p.join(' ');
}
const withNoun = (n, noun, f) => roNum(n, f) + (needDe(n) ? ' de ' : ' ') + noun;
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
function genNumber() {
  const type = pick(['price', 'price', 'km', 'year']);
  let n, words, label;
  const okK = k => !(k % 10 === 1 && k !== 11);
  if (type === 'price') { n = rnd(50, 199) * 100; words = withNoun(n, 'euro'); label = fmt(n) + ' €'; }
  else if (type === 'km') { let k; do { k = rnd(30, 199); } while (!okK(k % 100)); n = k * 1000; words = withNoun(n, 'kilometri'); label = fmt(n) + ' km'; }
  else { n = rnd(2010, 2022); words = roNum(n, false); label = 'год ' + n; }
  return { type, n, words, label };
}
function numItem() {
  const a = genNumber(); const opts = [a];
  let guard = 0;
  while (opts.length < 4 && guard++ < 50) { const b = genNumber(); if (b.type === a.type && !opts.some(o => o.n === b.n)) opts.push(b); }
  if (Math.random() < 0.6) return { kind: 'choice', q: a.label, o: opts.map(o => o.words), a: a.words, ctx: 'num' };
  return { kind: 'choice', q: a.words, o: opts.map(o => o.label), a: a.label, ctx: 'num', sayQ: a.words };
}
// Детали автомобиля из пакета «Устройство автомобиля»
const TECH = () => PACKS.find(p => p.id === 'tech').sections;
function partItem() {
  const sec = pick(TECH()); const list = VOCAB[sec.vocab]; const [ro, ru] = pick(list);
  const others = shuffle(list.filter(x => x[0] !== ro)).slice(0, 3);
  if (Math.random() < 0.5) return { kind: 'choice', q: ro, o: [ru, ...others.map(x => x[1])], a: ru, ctx: 'parts ' + ro, sayQ: ro };
  return { kind: 'choice', q: ru, o: [ro, ...others.map(x => x[0])], a: ro, ctx: 'parts ' + ro };
}
function sysItem() {
  const secs = TECH(); const sec = pick(secs); const [ro, ru] = pick(VOCAB[sec.vocab]);
  const others = shuffle(secs.filter(x => x !== sec)).slice(0, 3).map(x => x.title);
  return { kind: 'choice', q: ro + ' — ' + ru, o: [sec.title, ...others], a: sec.title, ctx: 'sys ' + ro };
}
const vForm = (v, i) => v[2][i];
function conjForm(v, i) { if (v[5]) return v[5][i].replace(/^să /, ''); return (i === 2 || i === 5) ? v[3].replace(/^să /, '') : v[2][i]; }
const PI = i => PRONOUNS[i];
const TRAINERS = [
  ['gender', 'Род: un или o', 'Определи род существительного', () => { const n = pick(NOUNS); return { kind: 'choice', q: '___ ' + n[0] + ' (' + n[5] + ')', o: ['un', 'o'], a: n[1] === 'f' ? 'o' : 'un', ctx: 'gender ' + n[0] }; }],
  ['art', 'Артикль: mașina, motorul', 'Определённый артикль в ед. числе', () => { const n = pick(NOUNS); return { kind: 'input', q: n[0] + ' → с артиклем (' + n[5] + ')', a: [n[2]], ctx: 'art ' + n[0] }; }],
  ['plural', 'Множественное число', 'mașină → mașini, motor → motoare', () => { const n = pick(NOUNS); return { kind: 'input', q: n[0] + ' → мн. число (' + n[5] + ')', a: [n[3]], ctx: 'plural ' + n[0] }; }],
  ['artpl', 'Мн. число с артиклем', 'mașinile, prietenii', () => { const n = pick(NOUNS); return { kind: 'input', q: n[3] + ' → с артиклем (' + n[5] + ')', a: [n[4]], ctx: 'artpl ' + n[0] }; }],
  ['pres', 'Спряжение: настоящее время', '31 глагол', () => { const v = pick(VERBS), i = rnd(0, 5); return { kind: 'input', q: PI(i) + ' — ' + v[0] + ' (' + v[1] + ')', a: [vForm(v, i)], ctx: 'pres ' + v[0] }; }],
  ['pc', 'Прошедшее: am cumpărat', 'perfect compus', () => { const v = pick(VERBS), i = rnd(0, 5); return { kind: 'input', q: PI(i) + ' — ' + v[0] + ' (' + v[1] + '), прошедшее', a: [AUX[i] + ' ' + v[4]], ctx: 'pc ' + v[0] }; }],
  ['conj', 'Конъюнктив: să cumpere', 'после vreau / trebuie / pot', () => { const v = pick(VERBS.filter(x => x[0] !== 'a vrea')), i = rnd(0, 5); return { kind: 'input', q: PI(i) + ': trebuie să ___ (' + v[0] + ')', a: [conjForm(v, i)], ctx: 'conj ' + v[0] }; }],
  ['parts', 'Детали автомобиля: перевод', 'двигатель, подвеска, тормоза…', partItem],
  ['sys', 'Какая система?', 'к чему относится деталь', sysItem],
  ['num', 'Числа: цены, пробег, годы', '11 500 € → unsprezece mii cinci sute de euro', numItem]
];
VIEWS.gym = () => {
  view(`<h1>Тренажёры</h1><p class="muted small">10 заданий за подход, каждый раз новые.</p>
  ${TRAINERS.map(([id, name, desc]) => `<button class="item" data-act="gymrun" data-arg="${id}"><span class="lv">›</span><span>${esc(name)}<small>${esc(desc)}</small></span><span class="go">›</span></button>`).join('')}`);
};
function runTrainer(id) {
  const t = TRAINERS.find(x => x[0] === id); const items = []; const seen = new Set();
  let g = 0;
  while (items.length < 10 && g++ < 100) { const it = t[3](); if (!seen.has(it.q)) { seen.add(it.q); items.push(it); } }
  runEx(items, t[1], pct => {
    view(`<h1>${pct >= 80 ? 'Отлично' : pct >= 50 ? 'Неплохо' : 'Надо потренироваться'}</h1><div class="card"><p>Результат: <b>${pct}%</b></p></div>
    <button class="btn wide" data-act="gymrun" data-arg="${id}">Ещё 10</button><button class="btn ghost wide" data-act="tab" data-arg="gym">К тренажёрам</button>`);
  }, { act: 'tab', arg: 'gym' });
}

/* ───────── Ещё ───────── */
VIEWS.more = () => {
  const keys = Object.keys(S.cards);
  const learned = keys.filter(k => S.cards[k].r > 0).length, mature = keys.filter(k => S.cards[k].i >= 21).length;
  const ld = LESSONS.filter(l => (S.lessons[l.id] || {}).done).length;
  const secs = PACKS.reduce((a, p) => a + p.sections.length, 0), sd = Object.values(S.sections).filter(x => x.done).length;
  const last7 = [...Array(7)].map((_, k) => S.days[today() - k] || 0).reduce((a, b) => a + b, 0);
  view(`<h1>Ещё</h1>
  <div class="card"><h2>Прогресс</h2>
    <p>Уроков: <b>${ld} / ${LESSONS.length}</b> · Разделов тем: <b>${sd} / ${secs}</b></p>
    <p>Карточек: <b>${keys.length}</b>, изучено <b>${learned}</b>, закреплено надолго <b>${mature}</b></p>
    <p>Ответов за 7 дней: <b>${last7}</b> · Новых в очереди: <b>${S.pool.length}</b></p></div>
  <div class="card"><h2>Озвучка</h2>
    <p class="small">${'speechSynthesis' in window ? (roVoice ? `Румынский голос найден: <b>${esc(roVoice.name)}</b>.` : 'Румынский голос пока не найден. На iPhone: Настройки → Универсальный доступ → Устная речь → Голоса → Румынский — скачай голос.') : 'Браузер не поддерживает озвучку.'}</p>
    <p class="small muted">Проверь в авиарежиме: если звук есть — озвучка работает офлайн.</p>
    <button class="btn wide" data-act="testvoice">🔊 Проверить голос</button>
    <label class="set">Скорость <input type="range" min="0.6" max="1.1" step="0.05" value="${S.settings.rate}" data-set="rate"><span>${S.settings.rate}</span></label>
    <label class="set"><input type="checkbox" ${S.settings.auto ? 'checked' : ''} data-set="auto"> Произносить автоматически</label></div>
  <div class="card"><h2>Карточки</h2>
    <label class="set"><input type="checkbox" ${S.settings.typing ? 'checked' : ''} data-set="typing"> Вписывать перевод на румынский (короткие слова)</label></div>
  <div class="card"><h2>Резервная копия</h2>
    <p class="small muted">Прогресс хранится только на этом телефоне. Время от времени копируй его и сохраняй, например, в Заметки.</p>
    <button class="btn wide" data-act="backup">Скопировать прогресс</button>
    <textarea id="restore" class="inp" rows="3" placeholder="Вставь сюда сохранённую копию…"></textarea>
    <button class="btn ghost wide" data-act="restore">Восстановить из копии</button></div>
  <div class="card"><h2>Нашёл ошибку?</h2><p class="small">В каждой карточке и задании есть кнопка ⚑ — она копирует текст. Пришли его мне в чат, исправлю.</p></div>
  <p class="muted small center">Română · версия ${APP_VERSION}</p>
  <button class="btn danger wide" data-act="reset">Сбросить весь прогресс</button>`);
};

/* ───────── Обработчики ───────── */
const ACT = {
  tab: a => go(a || 'today'),
  test: () => startTest(),
  session: a => startSession(+a),
  lesson: a => showLesson(a),
  lessonex: a => lessonEx(a),
  section: a => showSection(a),
  sectionex: a => sectionEx(a),
  sectionadd: a => { const { s } = findSection(a); const n = addGroup('p_' + s.id) + addGroup(s.vocab); toast('Добавлено в карточки: ' + n); showSection(a); },
  gymrun: a => runTrainer(a),
  reveal: () => revealBack(),
  cgrade: a => {
    const key = SES.q[SES.pos]; const g = +a; grade(key, g); SES.done++;
    if (g === 0) { SES.wrong++; SES.q.splice(Math.min(SES.q.length, SES.pos + 5), 0, key); }
    SES.pos++; showCard();
  },
  ccheck: () => {
    if (SES.state !== 'front') return;
    const key = SES.q[SES.pos]; const [id] = key.split('#'); const c = CARDS[id];
    const r = check($('#ans').value, accepted(c.ro)); SES.state = 'back';
    $('#ans').disabled = true;
    $('#back').innerHTML = `<div class="fb ${r ? 'ok' : 'bad'}">${r === 2 ? '✓ Верно' : r === 1 ? '✓ Верно, с диакритикой:' : '✗ Правильно:'} <b>${esc(c.ro)}</b> ${sayBtn(c.ro)}</div>`;
    if (S.settings.auto) say(c.ro);
    $('#cbtns').innerHTML = r ? gradeBtns(key, true) : `<div class="grades"><button class="btn g0" data-act="cgrade" data-arg="0">Дальше</button><button class="btn ghost" data-act="cgrade" data-arg="2">Я ответил верно</button></div>`;
  },
  cskip: () => { $('#ans').value = ''; ACT.ccheck(); },
  quit: () => { SES = null; go('today'); },
  flag: () => { const [id] = SES.q[SES.pos].split('#'); const c = CARDS[id]; report('карточка ' + c.group, c.ro + ' — ' + c.ru); },
  dia: a => { const i = $('#ans'); if (!i || i.disabled) return; const s = i.selectionStart ?? i.value.length, e = i.selectionEnd ?? s; i.value = i.value.slice(0, s) + a + i.value.slice(e); i.focus(); i.setSelectionRange(s + 1, s + 1); },
  exopt: (a, el) => {
    if (EX.answered) return; const it = EX.items[EX.pos]; const ok = a === it.a;
    document.querySelectorAll('.opt').forEach(b => { if (b.dataset.arg === it.a) b.classList.add('right'); else if (b === el) b.classList.add('wrong'); b.disabled = true; });
    exFeedback(ok ? 2 : 0, it.a);
  },
  exinput: () => { if (EX.answered) return; const it = EX.items[EX.pos]; const v = $('#ans').value; if (!v.trim()) return; $('#ans').disabled = true; exFeedback(check(v, it.a), it.a); },
  exorder: () => {
    if (EX.answered) return; const it = EX.items[EX.pos];
    if (EX.order.pool.length) { toast('Используй все слова'); return; }
    const r = check(EX.order.built.map(x => x.w).join(' '), [it.a]);
    document.querySelectorAll('.w').forEach(b => b.disabled = true);
    exFeedback(r, it.a);
  },
  win: a => { if (EX.answered) return; const o = EX.order; o.built.push(o.pool.splice(+a, 1)[0]); drawOrder(); },
  wout: a => { if (EX.answered) return; const o = EX.order; o.pool.push(o.built.splice(+a, 1)[0]); drawOrder(); },
  exnext: () => { EX.pos++; if (EX.pos >= EX.items.length) endEx(); else showEx(); },
  exquit: () => { const b = EX.back; EX = null; ACT[b.act](b.arg); },
  exflag: () => { const it = EX.items[EX.pos]; report('задание ' + it.ctx, it.q + ' → ' + (Array.isArray(it.a) ? it.a.join(' | ') : it.a)); },
  testvoice: () => say('Bună ziua! Aceasta este o probă de voce în limba română.'),
  backup: () => copy(JSON.stringify(S), 'Прогресс скопирован — сохрани его в Заметки'),
  restore: () => {
    try { const d = JSON.parse($('#restore').value); if (!d || !d.cards) throw 0; S = Object.assign(DEF(), d); save(); toast('Прогресс восстановлен'); go('today'); }
    catch (e) { toast('Это не похоже на копию прогресса'); }
  },
  reset: () => { if (confirm('Удалить весь прогресс? Это нельзя отменить.')) { S = DEF(); save(); go('today'); } }
};
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]'); if (s) { e.preventDefault(); say(s.dataset.say); return; }
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const f = ACT[b.dataset.act]; if (f) f(b.dataset.arg, b);
});
document.addEventListener('input', e => {
  const k = e.target.dataset.set; if (!k) return;
  S.settings[k] = e.target.type === 'checkbox' ? e.target.checked : +e.target.value;
  if (k === 'rate') e.target.nextElementSibling.textContent = e.target.value;
  save();
});

renderTabs(); go('today');
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
