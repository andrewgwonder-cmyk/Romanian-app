'use strict';
const APP_VERSION = '1.3';
const STORE_KEY = 'ro_app_v1';

/* ───────── Хранилище ───────── */
const DEF = () => ({ v: 1, cards: {}, pool: [], lessons: {}, sections: {}, test: false,
  settings: { rate: 0.9, auto: true, typing: true, theme: 'system', voice: 'rec' }, days: {} });
let S;
try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem(STORE_KEY) || '{}')); }
catch (e) { S = DEF(); }
S.settings = Object.assign(DEF().settings, S.settings || {});
let saveWarned = false;
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { if (!saveWarned) { saveWarned = true; toast('Прогресс не сохраняется в этом режиме'); } } }

const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 60000) / 86400000); };

/* ───────── Тема: день / ночь / система ───────── */
const darkMQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
function applyTheme() {
  const t = S.settings.theme, root = document.documentElement;
  if (t === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', t);
  const dark = t === 'dark' || (t === 'system' && darkMQ && darkMQ.matches);
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', dark ? '#0E1525' : '#FFFFFF');
}
if (darkMQ && darkMQ.addEventListener) darkMQ.addEventListener('change', applyTheme);
applyTheme();

/* ───────── Утилиты ───────── */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const I = (n, s = 20) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const plural = (n, one, few, many) => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many; };

function norm(s) {
  return String(s).toLowerCase().replace(/ş/g, 'ș').replace(/ţ/g, 'ț').replace(/[……]/g, '')
    .replace(/[-–]/g, ' ').replace(/[.,!?;:«»"„”()]/g, '').replace(/\s+/g, ' ').trim();
}
const strip = s => norm(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
// 2 — точно, 1 — верно без диакритики, 0 — неверно
// Местоимение-подлежащее в румынском обычно опускают, но с ним тоже правильно:
// «Eu vreau să cumpăr» засчитывается так же, как «Vreau să cumpăr».
const PRON_RE = /^(eu|tu|el|ea|noi|voi|ei|ele|dumneavoastră|dvs)\s+/;
const dropPron = s => s.replace(PRON_RE, '');
function check(input, answers) {
  const n = norm(input); if (!n) return 0;
  const variants = [n, dropPron(n)];
  const same = (a, f) => variants.some(v => f(v) === f(a) || f(v) === f(dropPron(a)));
  if (answers.some(a => same(norm(a), x => x))) return 2;
  if (answers.some(a => same(norm(a), x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '')))) return 1;
  return 0;
}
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
function report(ctx, text) { copy(`Romanian-app, ошибка?\n[${ctx}]\n${text}`, 'Скопировано. Пришли это мне в чат'); }

/* ───────── Озвучка ───────── */
let roVoice = null;
function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  roVoice = speechSynthesis.getVoices().find(v => /^ro([-_]|$)/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
// Записи голоса Mihai лежат в audio/<хэш>.m4a; для остального — голос iPhone
const AUDIO_CACHE = 'romana-audio-1';
const cleanSay = t => String(t).replace(/\s*\(.*?\)/g, '').replace(/…/g, '').trim();
const fnv = s => { let x = 0x811c9dc5; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(36); };
const AUDIO_ALL = window.AUDIO_H ? [...window.AUDIO_H] : [];
let curAudio = null;
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
function sayTTS(text) {
  if (!('speechSynthesis' in window)) { toast('Озвучка недоступна в этом браузере'); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ro-RO'; if (roVoice) u.voice = roVoice; u.rate = S.settings.rate;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
function say(text) {
  const key = cleanSay(text); if (!key) return;
  if (curAudio) { try { curAudio.pause(); } catch (e) {} curAudio = null; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const h = fnv(key);
  if (S.settings.voice === 'rec' && window.AUDIO_H && AUDIO_H.has(h)) {
    const a = new Audio('audio/' + h + '.m4a');
    a.playbackRate = Math.min(1.25, Math.max(0.6, S.settings.rate / 0.9));
    a.preservesPitch = true; a.webkitPreservesPitch = true;
    let fell = false; const fallback = () => { if (!fell && curAudio === a) { fell = true; curAudio = null; sayTTS(key); } };
    a.onerror = fallback; curAudio = a;
    const p = a.play(); if (p && p.catch) p.catch(fallback);
    return;
  }
  sayTTS(key);
}
// Загрузка всех записей в офлайн-кэш (в фоне, понемногу)
let AUD = { have: null, busy: false, err: 0 };
async function audioCount() {
  if (!('caches' in window)) return null;
  const c = await caches.open(AUDIO_CACHE); const keys = await c.keys();
  const have = new Set(keys.map(r => (r.url.match(/audio\/([^/.]+)\.m4a/) || [])[1]).filter(Boolean));
  AUD.have = have; return have;
}
function audioProgressUI() {
  const el = document.getElementById('audst'); if (!el || !AUD.have) return;
  const n = AUDIO_ALL.filter(h => AUD.have.has(h)).length, all = AUDIO_ALL.length;
  el.innerHTML = n >= all ? `Все записи (${all}) сохранены на телефоне и работают без интернета.`
    : `Сохранено для офлайна: <b>${n} из ${all}</b>${AUD.busy ? '. Скачиваю…' : AUD.err ? '. Часть не скачалась, нужен интернет.' : '.'}`;
  const b = document.getElementById('audbtn'); if (b) b.style.display = n >= all || AUD.busy ? 'none' : '';
}
async function downloadAudio() {
  if (AUD.busy || !('caches' in window) || !AUDIO_ALL.length) return;
  AUD.busy = true; AUD.err = 0;
  try {
    const have = await audioCount(); const c = await caches.open(AUDIO_CACHE);
    const todo = AUDIO_ALL.filter(h => !have.has(h));
    audioProgressUI();
    let i = 0;
    const worker = async () => {
      while (i < todo.length) {
        const h = todo[i++]; const url = 'audio/' + h + '.m4a';
        try { const r = await fetch(url, { cache: 'no-cache' }); if (!r.ok) throw 0; await c.put(url, r); have.add(h); }
        catch (e) { AUD.err++; if (!navigator.onLine) return; }
        if (i % 25 === 0) audioProgressUI();
      }
    };
    await Promise.all([worker(), worker(), worker()]);
  } catch (e) {}
  AUD.busy = false; audioProgressUI();
}
const sayBtn = t => `<button class="say" data-say="${esc(t)}" aria-label="Озвучить">${I('volume-2', 18)}</button>`;

/* ───────── Карточки ───────── */
const CARDS = {};
for (const [g, list] of Object.entries(VOCAB)) for (const [ro, ru, note] of list) CARDS[g + '|' + ro] = { ro, ru, note, group: g };
for (const p of PACKS) for (const s of p.sections) for (const [ro, ru] of s.phrases) CARDS['p_' + s.id + '|' + ro] = { ro, ru, group: 'p_' + s.id, phrase: true };
// Название раздела для метки на карточке
const GROUP_TITLE = {};
LESSONS.forEach((l, i) => { GROUP_TITLE[l.vocab] = 'Урок ' + (i + 1); });
PACKS.forEach(p => p.sections.forEach(s => { GROUP_TITLE[s.vocab] = s.title; GROUP_TITLE['p_' + s.id] = s.title; }));

function addGroup(g) {
  let n = 0;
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
const ivLabel = n => n === 0 ? 'сейчас' : n < 30 ? n + ' д' : Math.round(n / 30) + ' мес';

/* ───────── Каркас экранов ───────── */
const VIEWS = {};
function go(v, arg) { VIEWS[v](arg); }
function view(html) { $('#main').innerHTML = html; window.scrollTo(0, 0); }
const topbar = (back, title, right) => `<div class="top">${back ? `<button class="ib" data-act="${back[0]}" data-arg="${back[1] || ''}" aria-label="Назад">${I('arrow-left')}</button>` : '<span class="ib-sp"></span>'}<span class="top-t">${esc(title || '')}</span>${right || '<span class="ib-sp"></span>'}</div>`;
const row = (act, arg, icon, title, sub, cls) => `<button class="row ${cls || ''}" data-act="${act}" data-arg="${esc(arg || '')}"><span class="sq">${icon}</span><span class="row-t">${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ''}</span><span class="ch">${I('chevron-right')}</span></button>`;
const numSq = (n, done) => done ? `<span class="nb done">${I('check', 18)}</span>` : `<span class="nb">${n}</span>`;

/* ───────── Главная ───────── */
const LIMITS = { 5: [20, 4], 15: [50, 8], 30: [100, 14] };
const nextLesson = () => LESSONS.find(l => !(S.lessons[l.id] && S.lessons[l.id].done));
const packDone = p => p.sections.filter(s => (S.sections[p.id + '/' + s.id] || {}).done).length;
const lessonsDone = () => LESSONS.filter(l => (S.lessons[l.id] || {}).done).length;

VIEWS.home = () => {
  const due = dueKeys().length, pool = S.pool.length, nl = nextLesson();
  const empty = !due && !pool;
  const sub = empty ? 'Пройди урок или раздел темы, и слова появятся здесь.'
    : [due ? `${due} ${plural(due, 'карточка', 'карточки', 'карточек')} повторить` : '', pool ? `${pool} ${plural(pool, 'новое слово', 'новых слова', 'новых слов')}` : ''].filter(Boolean).join(', ');
  const hero = `<div class="hero"><span class="ring"></span><span class="ring r2"></span><span class="glyph" aria-hidden="true">ă</span>
    <div class="hero-t">${empty ? 'С чего начать' : 'Занятие на сегодня'}</div><div class="hero-s">${esc(sub)}</div>
    ${empty
      ? `<div class="pills"><button data-act="${S.test ? 'lesson' : 'test'}" data-arg="${nl ? nl.id : ''}">${S.test ? 'Открыть урок' : 'Тест уровня'}<small>${S.test ? esc(nl ? nl.title : '') : '16 вопросов'}</small></button></div>`
      : `<div class="pills">${[5, 15, 30].map(m => `<button data-act="session" data-arg="${m}">${m}<small>минут</small></button>`).join('')}</div>`}</div>`;
  const car = PACKS.find(p => p.id === 'car'), tech = PACKS.find(p => p.id === 'tech');
  const tile = (act, arg, icon, title, sub) => `<button class="tile" data-act="${act}" data-arg="${arg}"><span class="sq">${I(icon, 21)}</span><span>${title}<small>${sub}</small></span></button>`;
  const next = [];
  if (nl) next.push(row('lesson', nl.id, I('languages'), nl.title, `Урок ${LESSONS.indexOf(nl) + 1}, ${nl.level}`));
  PACKS.forEach(p => { const s = p.sections.find(s => !(S.sections[p.id + '/' + s.id] || {}).done); if (s) next.push(row('section', p.id + '/' + s.id, I(p.icon), s.title, p.title)); });
  view(`<div class="hd"><h1>Română</h1><button class="ib" data-act="stats" aria-label="Прогресс">${I('chart-column')}</button><button class="ib" data-act="settings" aria-label="Настройки">${I('settings')}</button></div>
  ${hero}
  ${!S.test && !empty ? row('test', '', I('clipboard-check'), 'Тест уровня', 'Отметит уроки, которые ты уже знаешь', 'hl') : ''}
  <h2>Учёба</h2><div class="grid">
    ${tile('course', '', 'book-open', 'Курс', `${lessonsDone()} из ${LESSONS.length} уроков`)}
    ${tile('pack', 'car', 'car', 'Машина', `${packDone(car)} из ${car.sections.length} разделов`)}
    ${tile('pack', 'tech', 'wrench', 'Устройство', `${packDone(tech)} из ${tech.sections.length} систем`)}
    ${tile('gym', '', 'dumbbell', 'Тренажёры', `${TRAINERS.length} видов`)}
  </div>
  ${next.length ? `<h2>Дальше по плану</h2>${next.join('')}` : ''}`);
};

/* ───────── Сессия карточек ───────── */
let SES = null;
function startSession(min) {
  const [lr, ln] = LIMITS[min];
  const due = dueKeys().slice(0, lr);
  const fresh = S.pool.splice(0, ln); fresh.forEach(introduce); save();
  const freshKeys = fresh.map(id => id + '#f');
  const q = due.filter(k => !freshKeys.includes(k));
  freshKeys.forEach((k, i) => q.splice(Math.min(q.length, Math.round((i + 1) * (q.length / (freshKeys.length + 1))) + i), 0, k));
  if (!q.length) { toast('Сейчас нечего повторять'); return go('home'); }
  SES = { q, pos: 0, min, done: 0, wrong: 0 };
  showCard();
}
function cardMode(key) {
  const [id, dir] = key.split('#'); const c = CARDS[id];
  if (dir === 'f') return 'flip-f';
  if (S.settings.typing && !c.phrase && c.ro.length <= 28) return 'type';
  return 'flip-r';
}
const progTop = (back, pos, total, flagAct) => topbar(back, `${pos} из ${total}`, `<button class="ib" data-act="${flagAct}" aria-label="Сообщить об ошибке">${I('flag')}</button>`) + `<div class="bar"><i style="width:${Math.round((pos - 1) / total * 100)}%"></i></div>`;
function showCard() {
  if (SES.pos >= SES.q.length) return endSession();
  const key = SES.q[SES.pos]; const [id] = key.split('#'); const c = CARDS[id];
  if (!c) { SES.pos++; return showCard(); }
  const mode = cardMode(key); SES.mode = mode; SES.state = 'front';
  const isNew = S.cards[key].r === 0 && S.cards[key].l === 0;
  const tag = `<span class="tag">${esc(GROUP_TITLE[c.group] || '')}${isNew ? ', новое' : ''}</span>`;
  let box, under;
  if (mode === 'flip-f') {
    box = `${tag}<div class="ro">${esc(c.ro)}</div><button class="play" data-say="${esc(c.ro)}" aria-label="Озвучить">${I('volume-2', 24)}</button><div id="back"></div>`;
    under = `<button class="btn" data-act="reveal">Показать перевод</button>`;
  } else if (mode === 'type') {
    box = `${tag}<div class="ru-q">${esc(c.ru)}</div>${c.note ? `<div class="note">${esc(c.note)}</div>` : ''}
      <input id="ans" class="inp" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="по-румынски">${diaBar()}<div id="back"></div>`;
    under = `<button class="btn" data-act="ccheck">Проверить</button><button class="btn ghost" data-act="cskip">Не знаю</button>`;
  } else {
    box = `${tag}<div class="ru-q">${esc(c.ru)}</div><div class="note">Скажи по-румынски вслух, потом открой ответ</div><div id="back"></div>`;
    under = `<button class="btn" data-act="reveal">Показать ответ</button>`;
  }
  view(progTop(['quit'], SES.pos + 1, SES.q.length, 'flag') + `<div class="box">${box}</div><div class="under">${under}</div>`);
  if (mode === 'flip-f' && S.settings.auto) say(c.ro);
  if (mode === 'type') { const a = $('#ans'); a.focus(); a.addEventListener('keydown', e => { if (e.key === 'Enter') ACT.ccheck(); }); }
}
function gradeBtns(key, onlyPass) {
  const c = S.cards[key];
  const b = (g, name) => `<button class="gb g${g}" data-act="cgrade" data-arg="${g}">${name}<small>${ivLabel(nextInterval(c, g))}</small></button>`;
  return `<div class="grades${onlyPass ? ' three' : ''}">${onlyPass ? '' : b(0, 'Не помню')}${b(1, 'Трудно')}${b(2, 'Помню')}${b(3, 'Легко')}</div>`;
}
function revealBack() {
  const key = SES.q[SES.pos]; const [id] = key.split('#'); const c = CARDS[id];
  SES.state = 'back';
  $('#back').innerHTML = SES.mode === 'flip-f'
    ? `<div class="sep"></div><div class="ru">${esc(c.ru)}</div>${c.note ? `<div class="note">${esc(c.note)}</div>` : ''}`
    : `<div class="sep"></div><div class="ro sm">${esc(c.ro)}</div><button class="play" data-say="${esc(c.ro)}" aria-label="Озвучить">${I('volume-2', 24)}</button>`;
  if (SES.mode === 'flip-r' && S.settings.auto) say(c.ro);
  $('.under').innerHTML = gradeBtns(key);
}
function endSession() {
  const s = SES; SES = null;
  const nl = nextLesson();
  view(topbar(['home'], '') + `<div class="done-hd"><span class="big-ic">${I('circle-check', 44)}</span><h1>Занятие закончено</h1>
  <p class="mu">${s.done} ${plural(s.done, 'ответ', 'ответа', 'ответов')}${s.wrong ? `, ${s.wrong} ${plural(s.wrong, 'карточка вернулась', 'карточки вернулись', 'карточек вернулись')} на повтор` : ', без ошибок'}.</p></div>
  ${s.min >= 15 && nl ? `<h2>Дальше</h2>${row('lesson', nl.id, I('languages'), nl.title, `Урок ${LESSONS.indexOf(nl) + 1}`)}` : ''}
  ${s.min >= 30 ? row('gym', '', I('dumbbell'), 'Тренажёры', 'Ещё 10 минут грамматики') : ''}
  <button class="btn ghost" data-act="home">На главную</button>`);
}

/* ───────── Упражнения ───────── */
let EX = null;
function normEx(e, ctx) {
  if (e.t === 'c') return { kind: 'choice', q: e.q, o: e.o, a: e.o[e.a], ctx };
  if (e.t === 'i') return { kind: 'input', q: e.q, a: e.a, ctx };
  return { kind: 'order', q: e.q, a: e.a, ctx };
}
function runEx(items, title, onDone, back) { EX = { items, pos: 0, ok: 0, title, onDone, back, res: [] }; showEx(); }
function showEx() {
  const it = EX.items[EX.pos]; EX.answered = false;
  let body = `<span class="tag">${esc(EX.title)}</span><div class="q">${esc(it.q)}</div>`;
  let under = '';
  if (it.kind === 'choice') {
    under = `<div class="opts">${shuffle(it.o).map(o => `<button class="opt" data-act="exopt" data-arg="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  } else if (it.kind === 'input') {
    body += `<input id="ans" class="inp" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="ответ по-румынски">${diaBar()}`;
    under = `<button class="btn" data-act="exinput">Проверить</button>`;
  } else {
    const words = it.a.split(' ').map(w => w.replace(/[.,!?;:]+$/, ''));
    if (/^[A-ZĂÂÎȘȚ][a-zăâîșț]/.test(words[0]) && !/^(Land|Rover|WhatsApp|România|București|Germania)/.test(words[0])) words[0] = words[0][0].toLowerCase() + words[0].slice(1);
    EX.order = { pool: shuffle(words.map((w, i) => ({ w, i }))), built: [] };
    body += `<div class="built" id="built"></div>`;
    under = `<div class="wpool" id="wpool"></div><button class="btn" data-act="exorder">Проверить</button>`;
  }
  view(progTop(['exquit'], EX.pos + 1, EX.items.length, 'exflag') + `<div class="box">${body}<div id="fb"></div></div><div class="under">${under}</div>`);
  if (it.kind === 'order') drawOrder();
  if (it.kind === 'input') { const a = $('#ans'); a.focus(); a.addEventListener('keydown', e => { if (e.key === 'Enter') ACT.exinput(); }); }
}
function drawOrder() {
  const o = EX.order;
  $('#built').innerHTML = o.built.map((x, k) => `<button class="w on" data-act="wout" data-arg="${k}">${esc(x.w)}</button>`).join('') || '<span class="mu sm">Нажимай на слова по порядку</span>';
  $('#wpool').innerHTML = o.pool.map((x, k) => `<button class="w" data-act="win" data-arg="${k}">${esc(x.w)}</button>`).join('');
}
function exFeedback(result, correct) {
  EX.answered = true;
  if (result > 0) EX.ok++;
  EX.res.push(result > 0);
  const ro = Array.isArray(correct) ? correct[0] : correct;
  const sayable = /[a-zăâîșț]/i.test(ro) && !/^[а-яё\d]/i.test(ro);
  $('#fb').innerHTML = `<div class="fb ${result > 0 ? 'ok' : 'bad'}"><span>${result === 2 ? 'Верно' : result === 1 ? 'Верно, но с диакритикой так:' : 'Правильно:'}</span>
    ${result !== 2 ? `<b>${esc(ro)}</b>` : ''}${sayable ? sayBtn(ro) : ''}</div>`;
  const u = $('.under'); const keep = u.querySelector('.opts');
  u.innerHTML = (keep ? keep.outerHTML : '') + `<button class="btn" data-act="exnext">${EX.pos + 1 < EX.items.length ? 'Дальше' : 'Результат'}</button>`;
  if (sayable && S.settings.auto && result > 0) say(ro);
}
function endEx() { const e = EX; EX = null; e.onDone(Math.round(e.ok / e.items.length * 100), e.res); }
const DIA = ['ă', 'â', 'î', 'ș', 'ț'];
const diaBar = () => `<div class="dia">${DIA.map(d => `<button data-act="dia" data-arg="${d}">${d}</button>`).join('')}</div>`;
const resultView = (back, title, icon, lines, buttons) => view(topbar(back, '') + `<div class="done-hd"><span class="big-ic">${I(icon, 44)}</span><h1>${esc(title)}</h1>${lines}</div>${buttons}`);

/* ───────── Курс ───────── */
VIEWS.course = () => {
  view(topbar(['home'], 'Курс') + `
  ${!S.test ? row('test', '', I('clipboard-check'), 'Тест уровня', '16 вопросов, отметит знакомые уроки', 'hl') : ''}
  <h2>A1</h2>
  ${LESSONS.map((l, i) => { const st = S.lessons[l.id] || {}; return `<button class="row" data-act="lesson" data-arg="${l.id}">${numSq(i + 1, st.done)}<span class="row-t">${esc(l.title)}${st.score != null ? `<small>Лучший результат ${st.score}%</small>` : ''}</span><span class="ch">${I('chevron-right')}</span></button>`; }).join('')}
  <h2>A2 и B1</h2><p class="mu sm pad">Уроки будут добавляться партиями.</p>`);
};
function showLesson(id) {
  const l = LESSONS.find(x => x.id === id);
  const words = VOCAB[l.vocab] || [];
  view(topbar(['course'], `Урок ${LESSONS.indexOf(l) + 1}, ${l.level}`) + `<h1 class="pg">${esc(l.title)}</h1>
  <div class="panel lesson">${l.intro}</div>
  <h2>Примеры</h2><div class="panel list">${l.examples.map(([ro, ru]) => `<div class="ex"><div><b>${esc(ro)}</b><span>${esc(ru)}</span></div>${sayBtn(ro)}</div>`).join('')}</div>
  <h2>Слова урока</h2><div class="panel list">${words.map(([ro, ru, n]) => `<div class="ex"><div><b>${esc(ro)}</b><span>${esc(ru)}${n ? `, ${esc(n)}` : ''}</span></div>${sayBtn(ro)}</div>`).join('')}</div>
  <button class="btn" data-act="lessonex" data-arg="${l.id}">Начать упражнения (${l.ex.length})</button>
  <p class="mu sm center">Слова урока попадут в карточки после упражнений.</p>`);
}
function lessonEx(id) {
  const l = LESSONS.find(x => x.id === id);
  runEx(l.ex.map(e => normEx(e, l.id)), l.title, pct => {
    const n = addGroup(l.vocab);
    const st = S.lessons[id] = S.lessons[id] || {};
    st.score = Math.max(st.score || 0, pct); if (pct >= 70) st.done = true; save();
    resultView(['course'], pct >= 70 ? 'Урок пройден' : 'Почти получилось', pct >= 70 ? 'circle-check' : 'rotate-ccw',
      `<p class="mu">Результат ${pct}%.${pct < 70 ? ' Для зачёта нужно 70%.' : ''}${n ? ` В карточки добавлено слов: ${n}.` : ''}</p>`,
      `${pct < 70 ? `<button class="btn" data-act="lessonex" data-arg="${id}">Пройти ещё раз</button>` : ''}<button class="btn ghost" data-act="home">На главную</button>`);
  }, ['lesson', id]);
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
    resultView(['home'], 'Тест пройден', 'clipboard-check',
      `<p class="mu">Верных ответов ${pct}%.</p>${passed.length ? `<div class="panel left"><p>Отмечены как пройденные:</p><ul>${passed.map(l => `<li>${esc(l.title)}</li>`).join('')}</ul><p class="mu sm">Их слова добавлены в карточки.</p></div>` : '<p class="mu">Начнём с первого урока.</p>'}`,
      `<button class="btn" data-act="course">Открыть курс</button>`);
  }, ['home']);
}

/* ───────── Темы ───────── */
VIEWS.pack = pid => {
  const p = PACKS.find(x => x.id === pid);
  view(topbar(['home'], p.short) + `<h1 class="pg">${esc(p.title)}</h1><p class="mu pad">${esc(p.desc)}</p>
  ${p.sections.map((s, i) => { const st = S.sections[p.id + '/' + s.id] || {}; return `<button class="row" data-act="section" data-arg="${p.id}/${s.id}">${numSq(i + 1, st.done)}<span class="row-t">${esc(s.title)}<small>${s.phrases.length} фраз, ${(VOCAB[s.vocab] || []).length} слов</small></span><span class="ch">${I('chevron-right')}</span></button>`; }).join('')}`);
};
function findSection(arg) { const [pid, sid] = arg.split('/'); const p = PACKS.find(x => x.id === pid); return { p, s: p.sections.find(x => x.id === sid) }; }
function showSection(arg) {
  const { p, s } = findSection(arg);
  const words = VOCAB[s.vocab] || [];
  const added = groupAdded('p_' + s.id) && groupAdded(s.vocab);
  view(topbar(['pack', p.id], p.short) + `<h1 class="pg">${esc(s.title)}</h1>
  <div class="panel lesson">${s.intro}</div>
  <h2>Фразы</h2><div class="panel list">${s.phrases.map(([ro, ru]) => `<div class="ex"><div><b>${esc(ro)}</b><span>${esc(ru)}</span></div>${sayBtn(ro)}</div>`).join('')}</div>
  <h2>Слова</h2><div class="panel list">${words.map(([ro, ru, n]) => `<div class="ex"><div><b>${esc(ro)}</b><span>${esc(ru)}${n ? `, ${esc(n)}` : ''}</span></div>${sayBtn(ro)}</div>`).join('')}</div>
  <button class="btn" data-act="sectionex" data-arg="${arg}">Тренировать</button>
  ${added ? '<p class="mu sm center">Фразы и слова уже в карточках.</p>' : `<button class="btn ghost" data-act="sectionadd" data-arg="${arg}">Только добавить в карточки</button>`}`);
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
    resultView(['section', arg], 'Раздел пройден', 'circle-check',
      `<p class="mu">Результат ${pct}%.${n ? ` В карточки добавлено: ${n}.` : ''}</p><p class="mu sm">Задания каждый раз собираются заново.</p>`,
      `<button class="btn" data-act="sectionex" data-arg="${arg}">Тренировать ещё</button><button class="btn ghost" data-act="pack" data-arg="${arg.split('/')[0]}">К разделам</button>`);
  }, ['section', arg]);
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
  else { n = rnd(2010, 2022); words = roNum(n, false); label = n + ' год'; }
  return { type, n, words, label };
}
function numItem() {
  const a = genNumber(); const opts = [a];
  let guard = 0;
  while (opts.length < 4 && guard++ < 50) { const b = genNumber(); if (b.type === a.type && !opts.some(o => o.n === b.n)) opts.push(b); }
  if (Math.random() < 0.6) return { kind: 'choice', q: a.label, o: opts.map(o => o.words), a: a.words, ctx: 'num' };
  return { kind: 'choice', q: a.words, o: opts.map(o => o.label), a: a.label, ctx: 'num' };
}
const TECH = () => PACKS.find(p => p.id === 'tech').sections;
function partItem() {
  const sec = pick(TECH()); const list = VOCAB[sec.vocab]; const [ro, ru] = pick(list);
  const others = shuffle(list.filter(x => x[0] !== ro)).slice(0, 3);
  if (Math.random() < 0.5) return { kind: 'choice', q: ro, o: [ru, ...others.map(x => x[1])], a: ru, ctx: 'parts ' + ro };
  return { kind: 'choice', q: ru, o: [ro, ...others.map(x => x[0])], a: ro, ctx: 'parts ' + ro };
}
function sysItem() {
  const secs = TECH(); const sec = pick(secs); const [ro, ru] = pick(VOCAB[sec.vocab]);
  const others = shuffle(secs.filter(x => x !== sec)).slice(0, 3).map(x => x.title);
  return { kind: 'choice', q: ro + ' (' + ru + ')', o: [sec.title, ...others], a: sec.title, ctx: 'sys ' + ro };
}
const vForm = (v, i) => v[2][i];
function conjForm(v, i) { if (v[5]) return v[5][i].replace(/^să /, ''); return (i === 2 || i === 5) ? v[3].replace(/^să /, '') : v[2][i]; }
const PI = i => PRONOUNS[i];
const TRAINERS = [
  ['parts', 'Детали автомобиля', 'Перевод в обе стороны', 'wrench', partItem],
  ['sys', 'Какая система?', 'К чему относится деталь', 'gauge', sysItem],
  ['num', 'Числа', 'Цены, пробег, годы', 'hash', numItem],
  ['gender', 'Род: un или o', 'Мужской, женский, средний', 'shapes', () => { const n = pick(NOUNS); return { kind: 'choice', q: '___ ' + n[0] + ' (' + n[5] + ')', o: ['un', 'o'], a: n[1] === 'f' ? 'o' : 'un', ctx: 'gender ' + n[0] }; }],
  ['art', 'Артикль', 'mașina, motorul', 'languages', () => { const n = pick(NOUNS); return { kind: 'input', q: n[0] + ' с артиклем (' + n[5] + ')', a: [n[2]], ctx: 'art ' + n[0] }; }],
  ['plural', 'Множественное число', 'mașini, motoare', 'layers', () => { const n = pick(NOUNS); return { kind: 'input', q: n[0] + ', мн. число (' + n[5] + ')', a: [n[3]], ctx: 'plural ' + n[0] }; }],
  ['artpl', 'Мн. число с артиклем', 'mașinile, prietenii', 'list-checks', () => { const n = pick(NOUNS); return { kind: 'input', q: n[3] + ' с артиклем (' + n[5] + ')', a: [n[4]], ctx: 'artpl ' + n[0] }; }],
  ['pres', 'Настоящее время', '31 глагол', 'keyboard', () => { const v = pick(VERBS), i = rnd(0, 5); return { kind: 'input', q: PI(i) + ', ' + v[0] + ' (' + v[1] + ')', a: [vForm(v, i)], ctx: 'pres ' + v[0] }; }],
  ['pc', 'Прошедшее время', 'am cumpărat, a fost', 'timer', () => { const v = pick(VERBS), i = rnd(0, 5); return { kind: 'input', q: PI(i) + ', ' + v[0] + ' (' + v[1] + ') в прошедшем', a: [AUX[i] + ' ' + v[4]], ctx: 'pc ' + v[0] }; }],
  ['conj', 'Конъюнктив', 'să cumpere, să plătească', 'graduation-cap', () => { const v = pick(VERBS.filter(x => x[0] !== 'a vrea')), i = rnd(0, 5); return { kind: 'input', q: PI(i) + ': trebuie să ___ (' + v[0] + ')', a: [conjForm(v, i)], ctx: 'conj ' + v[0] }; }]
];
VIEWS.gym = () => {
  view(topbar(['home'], 'Тренажёры') + `<p class="mu pad">10 заданий за подход, каждый раз новые.</p>
  ${TRAINERS.map(([id, name, desc, icon]) => row('gymrun', id, I(icon), name, desc)).join('')}`);
};
function runTrainer(id) {
  const t = TRAINERS.find(x => x[0] === id); const items = []; const seen = new Set();
  let g = 0;
  while (items.length < 10 && g++ < 100) { const it = t[4](); if (!seen.has(it.q)) { seen.add(it.q); items.push(it); } }
  runEx(items, t[1], pct => {
    resultView(['gym'], pct >= 80 ? 'Отлично' : pct >= 50 ? 'Неплохо' : 'Стоит потренироваться', pct >= 50 ? 'circle-check' : 'rotate-ccw',
      `<p class="mu">Результат ${pct}%.</p>`,
      `<button class="btn" data-act="gymrun" data-arg="${id}">Ещё 10 заданий</button><button class="btn ghost" data-act="gym">К тренажёрам</button>`);
  }, ['gym']);
}

/* ───────── Прогресс ───────── */
VIEWS.stats = () => {
  const keys = Object.keys(S.cards);
  const learned = keys.filter(k => S.cards[k].r > 0).length, mature = keys.filter(k => S.cards[k].i >= 21).length;
  const secs = PACKS.reduce((a, p) => a + p.sections.length, 0), sd = Object.values(S.sections).filter(x => x.done).length;
  const week = [...Array(7)].map((_, k) => S.days[today() - 6 + k] || 0);
  const mx = Math.max(1, ...week);
  const wd = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  const dayName = k => wd[new Date(Date.now() - (6 - k) * 86400000).getDay()];
  const stat = (n, t) => `<div class="st"><b>${n}</b><span>${t}</span></div>`;
  view(topbar(['home'], 'Прогресс') + `
  <div class="stgrid">${stat(`${lessonsDone()}/${LESSONS.length}`, 'уроков')}${stat(`${sd}/${secs}`, 'разделов тем')}${stat(learned, 'карточек изучено')}${stat(mature, 'закреплено надолго')}</div>
  <h2>Ответы за неделю</h2>
  <div class="panel"><div class="week">${week.map((v, k) => `<div><b>${v || ''}</b><i style="height:${Math.max(3, Math.round(v / mx * 100))}%"></i><span>${dayName(k)}</span></div>`).join('')}</div></div>
  <p class="mu sm pad">Всего карточек ${keys.length}, новых в очереди ${S.pool.length}.</p>`);
};

/* ───────── Настройки ───────── */
VIEWS.settings = () => {
  const seg = (k, opts) => `<div class="seg">${opts.map(([v, label, icon]) => `<button class="${S.settings[k] === v ? 'on' : ''}" data-act="setv" data-arg="${k}:${v}">${icon ? I(icon, 17) : ''}${label}</button>`).join('')}</div>`;
  view(topbar(['home'], 'Настройки') + `
  <h2>Оформление</h2>${seg('theme', [['light', 'День', 'sun'], ['dark', 'Ночь', 'moon'], ['system', 'Система', 'smartphone']])}
  <p class="mu sm pad">«Система» переключает тему вместе с настройками iPhone.</p>
  <h2>Голос</h2>${seg('voice', [['rec', 'Mihai'], ['ios', 'iPhone']])}
  <div class="panel">
    ${S.settings.voice === 'rec'
      ? `<p class="sm">Mihai — записи, сделанные заранее нейросетью Piper. Звучат одинаково и работают без интернета. Если для какой-то фразы записи нет, её прочитает голос iPhone.</p>
         <p class="sm" id="audst">Проверяю записи…</p><button class="btn ghost" id="audbtn" data-act="auddl" style="display:none">${I('archive-restore', 18)} Скачать все записи (около 8 МБ)</button>`
      : `<p class="sm">${'speechSynthesis' in window ? (roVoice ? `Голос iPhone: <b>${esc(roVoice.name)}</b>.` : 'Румынский голос iPhone не найден.') : 'Браузер не поддерживает озвучку.'}</p>`}
    <button class="btn ghost" data-act="testvoice">${I('volume-2', 18)} Проверить голос</button>
    <label class="set">Скорость <input type="range" min="0.6" max="1.1" step="0.05" value="${S.settings.rate}" data-set="rate"><span>${S.settings.rate}</span></label>
    <label class="set"><input type="checkbox" ${S.settings.auto ? 'checked' : ''} data-set="auto"> Произносить автоматически</label></div>
  <h2>Карточки</h2><div class="panel">
    <label class="set"><input type="checkbox" ${S.settings.typing ? 'checked' : ''} data-set="typing"> Вписывать перевод на румынский (короткие слова)</label></div>
  <h2>Резервная копия</h2><div class="panel">
    <p class="mu sm">Прогресс хранится только на этом телефоне. Время от времени копируй его и сохраняй, например, в Заметки.</p>
    <button class="btn ghost" data-act="backup">${I('copy', 18)} Скопировать прогресс</button>
    <textarea id="restore" class="inp" rows="3" placeholder="Вставь сюда сохранённую копию"></textarea>
    <button class="btn ghost" data-act="restore">${I('archive-restore', 18)} Восстановить из копии</button></div>
  <h2>Ошибки в текстах</h2><div class="panel"><p class="sm">В каждой карточке и задании есть флажок вверху справа. Он копирует текст: пришли его мне в чат, и я исправлю.</p></div>
  <button class="btn danger" data-act="reset">${I('trash-2', 18)} Сбросить весь прогресс</button>
  <p class="mu sm center">Română, версия ${APP_VERSION}</p>`);
  if (S.settings.voice === 'rec') audioCount().then(audioProgressUI);
};

/* ───────── Обработчики ───────── */
const ACT = {
  home: () => go('home'), course: () => go('course'), gym: () => go('gym'), stats: () => go('stats'), settings: () => go('settings'),
  pack: a => go('pack', a),
  test: () => startTest(),
  session: a => startSession(+a),
  lesson: a => showLesson(a),
  lessonex: a => lessonEx(a),
  section: a => showSection(a),
  sectionex: a => sectionEx(a),
  sectionadd: a => { const { s } = findSection(a); const n = addGroup('p_' + s.id) + addGroup(s.vocab); toast('Добавлено в карточки: ' + n); showSection(a); },
  gymrun: a => runTrainer(a),
  auddl: () => { downloadAudio(); setTimeout(audioProgressUI, 300); },
  setv: a => { const [k, v] = a.split(':'); S.settings[k] = v; save(); if (k === 'theme') applyTheme(); go('settings'); },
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
    $('#back').innerHTML = `<div class="fb ${r ? 'ok' : 'bad'}"><span>${r === 2 ? 'Верно' : r === 1 ? 'Верно, с диакритикой:' : 'Правильно:'}</span><b>${esc(c.ro)}</b>${sayBtn(c.ro)}</div>`;
    if (S.settings.auto) say(c.ro);
    $('.under').innerHTML = r ? gradeBtns(key, true) : `<div class="grades two"><button class="gb g0" data-act="cgrade" data-arg="0">Дальше<small>повторю сейчас</small></button><button class="gb" data-act="cgrade" data-arg="2">Я ответил верно<small>была опечатка</small></button></div>`;
  },
  cskip: () => { $('#ans').value = ''; ACT.ccheck(); },
  quit: () => { SES = null; go('home'); },
  flag: () => { const [id] = SES.q[SES.pos].split('#'); const c = CARDS[id]; report('карточка ' + c.group, c.ro + ' = ' + c.ru); },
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
  exquit: () => { const b = EX.back; EX = null; ACT[b[0]](b[1]); },
  exflag: () => { const it = EX.items[EX.pos]; report('задание ' + it.ctx, it.q + ' → ' + (Array.isArray(it.a) ? it.a.join(' | ') : it.a)); },
  testvoice: () => say('Bună ziua! Aceasta este o probă de voce în limba română.'),
  backup: () => copy(JSON.stringify(S), 'Прогресс скопирован. Сохрани его в Заметки'),
  restore: () => {
    try { const d = JSON.parse($('#restore').value); if (!d || !d.cards) throw 0; S = Object.assign(DEF(), d); S.settings = Object.assign(DEF().settings, S.settings || {}); save(); applyTheme(); toast('Прогресс восстановлен'); go('home'); }
    catch (e) { toast('Это не похоже на копию прогресса'); }
  },
  reset: () => { if (confirm('Удалить весь прогресс? Это нельзя отменить.')) { const th = S.settings.theme; S = DEF(); S.settings.theme = th; save(); go('home'); } }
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

go('home');
// Записи докачиваются в фоне через несколько секунд после запуска
setTimeout(() => { if (S.settings.voice === 'rec' && navigator.onLine) downloadAudio(); }, 4000);
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
