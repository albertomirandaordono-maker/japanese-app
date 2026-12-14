'use strict';
// Dojo · app de japonés (N5). Todo vive en el móvil (localStorage) y, con la clave de GitHub,
// se guarda una copia en daily-score-datos y los minutos llegan a Daily Score.
const { CARDS, STAGES, RANKS, GRAMMAR, CONVS, CULTURE, LOGIC, KNOTE, KJ, KANA_ROWS } = JP;
const REPO = 'albertomirandaordono-maker/daily-score-datos';
const API = 'https://api.github.com/repos/' + REPO + '/contents/';
const BACKUP = 'data/japones.json';
const INT = [0, 1, 2, 4, 7, 14, 30, 60, 120]; // días hasta el próximo repaso según la caja
const STREAK_MIN = 10; // minutos para que cuente la racha

// ===== Utilidades =====
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parseD(s); d.setDate(d.getDate() + n); return ymd(d); };
const today = () => ymd(new Date());
const isWeekend = (d = today()) => [0, 6].includes(parseD(d).getDay());
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const WDL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MON = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (_) { return null; } };
const enc = s => btoa(unescape(encodeURIComponent(s)));
const dec = s => decodeURIComponent(escape(atob(s.replace(/\n/g, ''))));
const ICON = {
  x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  ok: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
  au: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2C4770" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>',
  fire: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B8382A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 3 3 3s1-3 0-7z"/></svg>',
  gear: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2C4770" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3 7h7l-5.5 4 2 7-6.5-4.5L5.5 20l2-7L2 9h7z"/></svg>',
  heart: f => `<svg width="22" height="22" viewBox="0 0 24 24" fill="${f ? '#B8382A' : 'none'}" stroke="${f ? '#B8382A' : '#6B635A'}" stroke-width="2" aria-hidden="true"><path d="M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z"/></svg>`
};

// ===== Estado =====
const DEF = () => ({ v: 1, upd: 0, cards: {}, done: {}, won: [], xp: 0, xpd: {}, secs: {}, sent: {},
  st: { n: 0, best: 0, last: null, fr: 0 }, rev: {},
  set: { romaji: 'auto', bossAny: false, goalWk: 18, goalWe: 60, auto: true } });
let S;
try { S = Object.assign(DEF(), JSON.parse(ls('dj-state') || '{}')); } catch (_) { S = DEF(); }
S.set = Object.assign(DEF().set, S.set || {});
S.st = Object.assign(DEF().st, S.st || {});
let tok = ls('dj-key') || '';
let pushT = null;
function save(nosync) {
  S.upd = Date.now();
  ls('dj-state', JSON.stringify(S));
  if (!nosync && tok) { clearTimeout(pushT); pushT = setTimeout(pushBackup, 4000); }
}

// ===== Progreso =====
const rankIdx = () => S.won.length;
const rank = () => RANKS[Math.min(rankIdx(), RANKS.length - 1)];
const curStage = () => STAGES.find(s => !S.won.includes(s.id)) || STAGES[STAGES.length - 1];
const stageItems = s => s.items || [];
const nextItem = s => stageItems(s).find(i => !S.done[i.id]) || null;
const stageProg = s => { const it = stageItems(s); return { d: it.filter(i => S.done[i.id]).length, n: it.length }; };
const unlocked = s => { const i = STAGES.indexOf(s); return i === 0 || S.won.includes(STAGES[i - 1].id); };
const learned = id => !!S.cards[id];
const dueList = () => Object.keys(S.cards).filter(id => CARDS[id] && S.cards[id].due <= today());
const goal = d => isWeekend(d) ? S.set.goalWe : S.set.goalWk;
const mins = d => Math.floor((S.secs[d || today()] || 0) / 60);
const showRomaji = cardId => {
  if (S.set.romaji === 'always') return true;
  if (S.set.romaji === 'never') return false;
  const c = cardId && S.cards[cardId];
  return rankIdx() < 2 || !c || c.b < 3;
};
const showRomajiText = () => S.set.romaji === 'always' || (S.set.romaji === 'auto' && rankIdx() < 3);
function addXp(n) { S.xp += n; S.xpd[today()] = (S.xpd[today()] || 0) + n; }

// Racha: se mantiene con 10 min al día; cada 7 días ganas un comodín (máx. 2)
function checkStreak() {
  const t = today(), y = addDays(t, -1), st = S.st;
  if (st.last && st.last < y) {
    let miss = 0; for (let d = addDays(st.last, 1); d <= y; d = addDays(d, 1)) miss++;
    if (miss <= st.fr) { st.fr -= miss; st.last = y; toast(miss === 1 ? 'Has usado un comodín: tu racha sigue viva' : 'Has usado ' + miss + ' comodines'); }
    else { st.n = 0; }
    save(true);
  }
}
function tickStreak() {
  const t = today(), st = S.st;
  if (st.last === t || mins(t) < STREAK_MIN) return;
  st.n = st.last === addDays(t, -1) ? st.n + 1 : 1;
  st.last = t; st.best = Math.max(st.best, st.n);
  if (st.n % 7 === 0 && st.fr < 2) { st.fr++; toast('¡' + st.n + ' días! Ganas un comodín de racha'); }
  else toast('¡Racha de ' + st.n + (st.n === 1 ? ' día' : ' días') + '!');
  save();
}
const streakNow = () => (S.st.last === today() || S.st.last === addDays(today(), -1)) ? S.st.n : 0;

// ===== SRS =====
function srsLearn(id) { if (!S.cards[id]) S.cards[id] = { b: 1, due: addDays(today(), 1), n: 0, ok: 0, ko: 0 }; }
function srsAnswer(id, good) {
  const c = S.cards[id]; if (!c) return;
  c.n++; S.rev[today()] = (S.rev[today()] || 0) + 1;
  if (good) { c.ok++; c.b = Math.min(8, c.b + 1); c.due = addDays(today(), INT[c.b]); }
  else { c.ko++; c.b = 1; c.due = today(); }
}

// ===== Voz =====
let voice = null;
let jaVoices = [];
function pickVoice() {
  jaVoices = (speechSynthesis.getVoices() || []).filter(v => /^ja/i.test(v.lang));
  const mine = ls('dj-voice'), vs = jaVoices;
  voice = (mine && vs.find(v => v.voiceURI === mine)) || vs.find(v => /premium|enhanced|mejorad|mejorada/i.test(v.name + ' ' + v.voiceURI)) || vs.find(v => /kyoko|otoya|o-ren|hattori/i.test(v.name)) || vs[0] || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
// ===== Voz de IA (ElevenLabs): cada frase se genera una vez y se guarda en el móvil =====
const EL = 'https://api.elevenlabs.io/v1/';
const elKey = () => ls('dj-el-key') || '';
const elVoice = alt => ls(alt ? 'dj-el-vb' : 'dj-el-va') || ls('dj-el-va') || '';
const clean = t => String(t || '').replace(/〜/g, '').trim();
const clipUrl = (vid, t) => 'https://dj-audio.local/' + vid + '/' + encodeURIComponent(t);
async function elClip(t, vid, fetchIt = true) {
  const c = await caches.open('dj-audio'), k = clipUrl(vid, t);
  const hit = await c.match(k); if (hit) return hit.blob();
  if (!fetchIt || !elKey()) return null;
  const r = await fetch(EL + 'text-to-speech/' + vid + '?output_format=mp3_44100_64', { method: 'POST',
    headers: { 'xi-api-key': elKey(), 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
    body: JSON.stringify({ text: t, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.55, similarity_boost: 0.75 } }) });
  if (!r.ok) { let d = ''; try { const j = await r.json(); d = (j.detail && (j.detail.message || j.detail.status)) || j.message || ''; } catch (_) {} throw new Error('el' + r.status + (d ? ' · ' + d : '')); }
  const b = await r.blob(); await c.put(k, new Response(b, { headers: { 'Content-Type': 'audio/mpeg' } }));
  ls('dj-el-used', String(+(ls('dj-el-used') || 0) + t.length));
  return b;
}
// Un único reproductor: en iOS hay que «desbloquearlo» con el primer toque
const player = new Audio(); player.preload = 'auto';
let audioOn = false;
function silentWav() { const n = 800, b = new Uint8Array(44 + n), d = new DataView(b.buffer), w = (o, s) => [...s].forEach((c, i) => b[o + i] = c.charCodeAt(0));
  w(0, 'RIFF'); d.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); w(36, 'data'); d.setUint32(40, n, true); b.fill(128, 44);
  return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); }
addEventListener('pointerdown', () => { if (audioOn) return; audioOn = true; player.src = silentWav(); player.play().catch(() => {}); }, { once: false, passive: true });
let sayTok = 0, lastUrl = null;
function synth(t) {
  return new Promise(res => {
    if (!('speechSynthesis' in window)) return res();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'ja-JP'; try { if (voice) u.voice = voice; } catch (_) {} u.rate = +(ls('dj-rate') || 0.85);
    u.onend = u.onerror = () => res(); speechSynthesis.speak(u);
  });
}
async function say(t, alt) {
  t = clean(t); if (!t) return;
  const my = ++sayTok;
  try { player.pause(); } catch (_) {} if ('speechSynthesis' in window) speechSynthesis.cancel();
  const vid = elVoice(alt);
  if (elKey() && vid) {
    try {
      const b = await elClip(t, vid);
      if (my !== sayTok) return;
      if (b) {
        if (lastUrl) URL.revokeObjectURL(lastUrl);
        lastUrl = URL.createObjectURL(b); player.src = lastUrl; player.playbackRate = Math.max(0.7, +(ls('dj-rate') || 0.85) + 0.15);
        await player.play();
        await new Promise(res => { player.onended = player.onerror = player.onpause = () => res(); });
        return;
      }
    } catch (e) { if (/^el40[13]/.test(e.message)) toast('ElevenLabs no acepta la clave (revísala en Ajustes)'); else if (/^el402/.test(e.message)) toast('Esa voz necesita plan de pago: elige una «predeterminada (gratis)»'); else if (/^el/.test(e.message)) toast('ElevenLabs: ' + e.message.slice(2) + ' · uso la voz del iPhone'); }
  }
  if (my === sayTok) await synth(t);
}
let seqTok = 0, elList = [];
async function elLoadVoices() {
  const r = await fetch(EL + 'voices', { headers: { 'xi-api-key': elKey() } });
  if (!r.ok) throw new Error('el' + r.status);
  const j = await r.json();
  elList = (j.voices || []).map(v => { const l = v.labels || {}; return { id: v.voice_id, name: v.name, ja: /japan|ja/i.test((l.language || '') + ' ' + (l.accent || '') + ' ' + (v.fine_tuning && v.fine_tuning.language || '')), desc: [l.language, l.accent, l.gender, l.age, v.category === 'premade' ? 'predeterminada (gratis)' : 'de la biblioteca'].filter(Boolean).join(' · ') }; })
    .sort((a, b) => b.ja - a.ja);
}
async function sayAll(list) { const my = ++seqTok; for (const [t, alt] of list) { if (my !== seqTok) return; await say(t, alt); if (my !== seqTok) return; await new Promise(r => setTimeout(r, 250)); } }
// Todas las frases de la app (para descargarlas de una vez)
function allClips() {
  const m = new Map(), add = (t, alt) => { t = clean(t); if (t) m.set((alt ? 'B' : 'A') + t, [t, !!alt]); };
  for (const id in CARDS) { const c = CARDS[id]; add(c.t === 'kana' ? c.ch : c.t === 'vocab' ? c.kana : c.wk); }
  for (const id in CARDS) if (CARDS[id].ex && CARDS[id].t === 'kana') add(CARDS[id].ex[0]);
  for (const g of Object.values(GRAMMAR)) g.ex.forEach(e => add(e[0]));
  for (const s of STAGES) for (const i of s.items) if (i.words) i.words.forEach(w => add(w[0]));
  for (const c of Object.values(CONVS)) for (const l of c.lines) { if (l.w === 'me') l.o.forEach(o => add(o[0], 1)); else add(l.jp); }
  add('こんにちは。にほんごを べんきょう しましょう。');
  return [...m.values()];
}

// ===== Tiempo de estudio =====
let inSession = false, lastAct = Date.now();
['pointerdown', 'keydown'].forEach(e => addEventListener(e, () => lastAct = Date.now(), { passive: true }));
setInterval(() => {
  if (!inSession || document.hidden || Date.now() - lastAct > 90000) return;
  const t = today(); S.secs[t] = (S.secs[t] || 0) + 1;
  if (S.secs[t] % 15 === 0) { save(true); tickStreak(); }
}, 1000);

// ===== GitHub (copia de seguridad + Daily Score) =====
function gh(path, opt = {}) {
  return fetch(API + path + (opt.method ? '' : '?t=' + Date.now()), Object.assign({}, opt, {
    headers: { Authorization: 'Bearer ' + tok, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' }, cache: 'no-store' }));
}
async function pullBackup() {
  if (!tok) return;
  try {
    const r = await gh(BACKUP); if (!r.ok) return;
    const j = await r.json(), remote = JSON.parse(dec(j.content));
    if (remote && remote.upd > S.upd) {
      for (const d in S.secs) remote.secs[d] = Math.max(remote.secs[d] || 0, S.secs[d]);
      S = Object.assign(DEF(), remote); S.set = Object.assign(DEF().set, S.set); save(true); render();
    }
  } catch (_) {}
}
async function pushBackup() {
  if (!tok) return;
  try {
    let sha; const r = await gh(BACKUP); if (r.ok) sha = (await r.json()).sha;
    await gh(BACKUP, { method: 'PUT', body: JSON.stringify({ message: 'Dojo: progreso', content: enc(JSON.stringify(S)), ...(sha ? { sha } : {}) }) });
  } catch (_) {}
}
// Envía los minutos de japonés de los últimos días a Daily Score (data/entrada/)
let sending = false;
async function sendMinutes() {
  if (!tok || sending) return;
  sending = true;
  try {
    for (let i = 2; i >= 0; i--) {
      const d = addDays(today(), -i), m = mins(d);
      if (!m || S.sent[d] === m) continue;
      const path = 'data/entrada/dojo-' + d + '.json';
      const body = { fecha: d, estudio: m, idioma: 'japones', app: 'dojo', id: 'dojo-' + d };
      let sha; const g = await gh(path); if (g.ok) sha = (await g.json()).sha;
      const p = await gh(path, { method: 'PUT', body: JSON.stringify({ message: 'Dojo: ' + m + ' min de japonés', content: enc(JSON.stringify(body)), ...(sha ? { sha } : {}) }) });
      if (p.ok) { S.sent[d] = m; save(true); }
    }
  } catch (_) {}
  sending = false;
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { save(true); sendMinutes(); } else { checkStreak(); if (!inSession) render(); } });

// ===== Navegación =====
let tab = 'hoy', view = null; // view = sesión a pantalla completa
const TABS = [['hoy', '今', 'Hoy'], ['mapa', '旅', 'Mapa'], ['repaso', '練', 'Repaso'], ['dojo', '道', 'Dojo']];
function render() {
  const app = $('#app');
  if (view) { app.classList.add('full'); $('#tabs').style.display = 'none'; app.innerHTML = view.render(); view.after && view.after(); return; }
  app.classList.remove('full'); $('#tabs').style.display = '';
  $('#tabs').innerHTML = TABS.map(([k, j, n]) => `<button data-a="tab" data-v="${k}" class="${tab === k ? 'on' : ''}"><b>${j}</b>${n}</button>`).join('');
  app.innerHTML = ({ hoy: vHoy, mapa: vMapa, repaso: vRepaso, dojo: vDojo })[tab]();
  scrollTo(0, 0);
}
function open(v) { view = v; inSession = true; lastAct = Date.now(); render(); }
function close() { view = null; inSession = false; speechSynthesis && speechSynthesis.cancel(); save(); tickStreak(); sendMinutes(); render(); }
let toastT;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2600); }
function sheet(html) { $('#sheetIn').innerHTML = html; $('#sheet').classList.add('on'); }
function unsheet() { $('#sheet').classList.remove('on'); }
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') unsheet(); });

// ===== Pantallas principales =====
function beltSvg(col) {
  return `<svg width="100%" height="26" viewBox="0 0 350 26" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="7" width="350" height="12" rx="3" fill="${col}" stroke="#CFC6B8"/><rect x="150" y="2" width="40" height="22" rx="4" fill="${col}" stroke="#CFC6B8"/></svg>`;
}
function itemIcon(i) { return { kana: 'あ', vocab: '語', kanji: '字', gram: '文', conv: '話', cult: '和', read: '読', krev: '復', logic: '理' }[i.type] || '・'; }
function itemSub(i) {
  if (i.cards) return i.cards.length + (i.type === 'kana' ? ' caracteres' : i.type === 'kanji' ? ' kanji' : ' palabras');
  if (i.type === 'read') return 'Lectura · ' + i.words.length + ' palabras de verdad';
  if (i.type === 'krev') return 'Repaso de todo lo aprendido · ' + Math.min(24, i.pool.length * 2) + ' preguntas';
  return { gram: 'Píldora de gramática', conv: 'Conversación en situación', cult: 'Cápsula de cultura · 2 min', logic: 'Cómo funciona · ' + (LOGIC[i.id.slice(2)] || {}).min + ' min' }[i.type];
}
function vHoy() {
  const t = today(), d = parseD(t), s = curStage(), pr = stageProg(s), r = rank(), nx = nextItem(s), due = dueList().length;
  const m = mins(t), g = goal(t), revToday = S.rev[t] || 0, ready = !nx && !s.soon;
  const bossDay = isWeekend() || S.set.bossAny;
  const hi = d.getHours() < 12 ? 'おはよう' : d.getHours() < 19 ? 'こんにちは' : 'こんばんは';
  const mis = [];
  mis.push({ on: due === 0 && revToday > 0, now: due > 0, t: 'Repaso', s: due ? due + ' tarjetas te esperan' : revToday ? 'Hecho por hoy' : 'Nada pendiente todavía', a: 'review', xp: due ? '+' + Math.min(due, 30) * 5 + ' XP' : '' });
  if (nx) mis.push({ on: false, now: !due, t: 'Siguiente paso', s: nx.title, a: 'next', xp: '' });
  else if (ready) mis.push({ on: false, now: true, t: 'Jefe de ' + s.city, s: bossDay ? '¡Ya puedes luchar!' : 'Disponible el sábado', a: bossDay ? 'boss' : '', xp: '+200 XP' });
  mis.push({ on: m >= g, now: false, t: 'Minutos de hoy', s: m + ' de ' + g + ' min' + (isWeekend() ? ' (fin de semana)' : ''), a: '', xp: '' });
  const startA = due ? 'review' : nx ? 'next' : ready && bossDay ? 'boss' : 'practice';
  return `
  <div class="title"><div><div class="small jp">${hi} · ${WDL[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}</div><h1>Tu dojo hoy</h1></div>
    <span class="pill">${ICON.fire} ${streakNow()} ${streakNow() === 1 ? 'día' : 'días'}</span></div>
  <div class="card dark" style="display:flex;flex-direction:column;gap:12px">
    <div class="row sp"><div><div class="k">Rango actual</div><div style="font-family:var(--hd);font-size:22px;font-weight:700;margin-top:2px">${r.n} · cinturón ${r.belt}</div></div><div class="min" style="font-size:40px;line-height:1">${r.jp}</div></div>
    ${beltSvg(r.col)}
    <div><div class="row sp small" style="color:#CFC6B8;margin-bottom:6px"><span>${esc(s.city)}: ${pr.d} de ${pr.n} pasos</span><span>${S.xp} XP</span></div>
    <div class="bar"><i style="width:${pr.n ? Math.round(pr.d * 100 / pr.n) : 0}%"></i></div></div>
  </div>
  <div class="card" style="display:flex;flex-direction:column;gap:4px">
    <div class="row sp"><h2 style="font-size:18px">Misiones de hoy</h2><span class="small">${m} / ${g} min</span></div>
    ${mis.map(x => `<button class="mis" ${x.a ? `data-a="${x.a}"` : 'disabled'}><span class="dot ${x.on ? 'on' : x.now ? 'now' : ''}">${x.on ? ICON.ok : ''}</span>
      <span style="flex:1"><span style="display:block;font-weight:600">${esc(x.t)}</span><span class="small">${esc(x.s)}</span></span><span style="font-size:13px;font-weight:600;color:var(--ind)">${x.xp}</span></button>`).join('')}
    <button class="btn" data-a="${startA}" style="margin-top:8px">${m ? 'Seguir con la sesión' : 'Empezar la sesión'}</button>
  </div>
  <div class="grid2">
    <button class="card" data-a="${ready ? (bossDay ? 'boss' : 'bossinfo') : 'tab'}" data-v="${ready ? s.id : 'mapa'}" style="text-align:left;display:flex;flex-direction:column;gap:4px">
      <span class="k">${ready ? (bossDay ? '¡Hoy!' : 'Sábado') : 'Jefe de la etapa'}</span><span style="font-weight:700">${esc(s.boss || '—')}</span>
      <span style="font-size:13px;color:var(--red);font-weight:600">${ready ? (bossDay ? 'Ve a por él' : 'Faltan ' + ((6 - d.getDay() + 7) % 7 || 7) + ' días') : 'Faltan ' + (pr.n - pr.d) + ' pasos'}</span></button>
    <button class="card" data-a="settings" style="text-align:left;display:flex;flex-direction:column;gap:4px">
      <span class="k">Daily Score</span><span style="font-weight:700">Estudio: ${m} de ${g} min</span>
      <span style="font-size:13px;font-weight:600;color:${tok ? '#2F7A6E' : 'var(--red)'}">${tok ? (S.sent[t] === m && m ? 'Enviado' : 'Se envía solo') : 'Conéctalo en Ajustes'}</span></button>
  </div>
  <div class="row small" style="padding:0 4px">${ICON.star} ${S.st.fr} ${S.st.fr === 1 ? 'comodín' : 'comodines'} de racha · récord ${S.st.best} días</div>`;
}
function vMapa() {
  const won = S.won.length;
  return `<div><div class="small">Ruta al N5 · 10 etapas</div><div class="title"><h1>Viaje por Japón</h1></div></div>
  <div class="row" style="gap:8px;flex-wrap:wrap"><span class="pill">${won} ${won === 1 ? 'sello' : 'sellos'}</span><span class="pill" style="color:var(--mut)">Etapa ${Math.min(won + 1, 10)} de 10</span></div>
  <div class="route">${STAGES.map((s, i) => {
    const w = S.won.includes(s.id), now = !w && unlocked(s), pr = stageProg(s);
    return `<button class="stop ${w ? 'won' : ''} ${now ? 'now' : ''}" data-a="stage" data-v="${s.id}">
      <span class="dt">${w ? '印' : i + 1}</span>
      <span style="flex:1;min-width:0"><span style="display:block;font-weight:700;color:${w || now ? 'var(--ink)' : 'var(--mut)'}">${s.city} <span class="jp" style="font-weight:400;font-size:12px;color:var(--mut)">${s.jp}</span></span>
      <span class="small" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.topic)} · gana el ${RANKS[s.rank].n}</span></span>
      <span style="font-size:11px;font-weight:700;color:${w ? 'var(--red)' : 'var(--ind)'}">${w ? 'SELLO' : now ? (s.soon ? 'PRONTO' : pr.d + '/' + pr.n) : s.soon ? 'PRONTO' : ''}</span></button>`;
  }).join('')}</div>`;
}
function stageSheet(id) {
  const s = STAGES.find(x => x.id === id), ok = unlocked(s), nx = nextItem(s), done = S.won.includes(s.id);
  const kj = s.kanji ? s.kanji.split('') : stageItems(s).filter(i => i.type === 'kanji').flatMap(i => i.cards.map(c => CARDS[c].k));
  let h = `<div class="row sp"><div><div class="k">${esc(s.topic)}</div><h2 style="font-size:24px">${s.city} <span class="jp" style="font-size:16px;font-weight:400">${s.jp}</span></h2></div><button class="x" data-a="unsheet" aria-label="Cerrar">${ICON.x}</button></div>`;
  if (s.soon) {
    h += `<div class="note">Esta etapa llega en una próxima versión de la app, antes de que la alcances. Aquí aprenderás: <b>${esc(s.topic)}</b>.</div>`;
    if (kj.length) h += `<div class="small">Sus kanji:</div><div class="jp" style="font-size:24px;letter-spacing:6px">${kj.join('')}</div>`;
  } else {
    if (!ok) h += `<div class="note">Vence al jefe de la etapa anterior para abrir ${s.city}.</div>`;
    h += `<div class="list">${stageItems(s).map(i => {
      const d = !!S.done[i.id], n = nx && nx.id === i.id;
      return `<button class="it ${d ? 'done' : ''} ${n && ok ? 'next' : ''} ${!ok ? 'lock' : ''}" ${ok ? `data-a="item" data-v="${s.id}|${i.id}"` : 'disabled'}>
        <span class="ic">${d ? ICON.ok : itemIcon(i)}</span><span style="flex:1;min-width:0"><span style="display:block;font-weight:600">${esc(i.title)}</span><span class="small">${itemSub(i)}</span></span></button>`;
    }).join('')}</div>`;
    const ready = ok && !nx, bossDay = isWeekend() || S.set.bossAny;
    h += `<button class="btn ink" ${ready && bossDay ? `data-a="boss" data-v="${s.id}"` : 'disabled'}>${done ? 'Volver a luchar: ' : 'Jefe: '}${esc(s.boss)}${ready && !bossDay ? ' · el sábado' : ''}</button>`;
  }
  sheet(h);
}
function vRepaso() {
  const due = dueList().length, n = Object.keys(S.cards).length;
  const kanaL = Object.keys(S.cards).filter(id => CARDS[id] && CARDS[id].t === 'kana');
  return `<div><div class="small">Tarjetas con repaso espaciado</div><div class="title"><h1>Repaso</h1></div></div>
  <div class="card dark" style="display:flex;flex-direction:column;gap:12px">
    <div class="row sp"><div><div class="k">Para hoy</div><div style="font-family:var(--hd);font-size:34px;font-weight:700">${due}</div></div>
    <div style="text-align:right" class="small"><span style="color:#CFC6B8">${n} tarjetas aprendidas<br>${Object.values(S.cards).filter(c => c.b >= 4).length} dominadas</span></div></div>
    <button class="btn" data-a="review" ${due ? '' : 'disabled'}>${due ? 'Repasar ahora' : 'Nada pendiente: ¡bien!'}</button>
  </div>
  <div class="card" style="display:flex;flex-direction:column;gap:10px">
    <h2 style="font-size:17px">Práctica libre</h2>
    <p class="small" style="margin:0">Preguntas al azar de lo que ya has aprendido. No cambia tus fechas de repaso, pero da XP y minutos.</p>
    <button class="btn ghost" style="border:2px solid var(--line)" data-a="practice" ${n >= 4 ? '' : 'disabled'}>Practicar 15 preguntas</button>
  </div>
  <div class="card" style="display:flex;flex-direction:column;gap:10px">
    <h2 style="font-size:17px">Escritura</h2>
    <p class="small" style="margin:0">Repasa el trazo de los kana que ya conoces con el dedo.</p>
    <button class="btn ghost" style="border:2px solid var(--line)" data-a="write" ${kanaL.length ? '' : 'disabled'}>Practicar escritura</button>
  </div>`;
}
function vDojo() {
  const ri = rankIdx();
  const belts = [['#FFFFFF', '10–9 kyu', 0], ['#E8C547', '8–7 kyu', 2], ['#E08A3C', '6–5 kyu', 4], ['#4F8F5A', '4–3 kyu', 6], ['#2C4770', '2 kyu', 8], ['#7A5236', '1 kyu', 9], ['#1E1B18', '1.er dan', 10]];
  const cults = Object.values(CULTURE);
  const st = c => { const x = S.cards['j:' + c.k]; return x ? (x.b >= 4 ? 'm' : 'l') : !c.zh ? 'c' : ''; };
  const nk = KJ.filter(c => S.cards[c.id]).length;
  return `<div class="title"><div><div class="small">Tus rangos y tu colección</div><h1>El dojo</h1></div><button class="x" data-a="settings" aria-label="Ajustes">${ICON.gear}</button></div>
  <div class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="font-size:16px">Cinturones</h2>
    <div class="belts">${belts.map(([c, l, at], i) => `<div style="opacity:${ri >= at ? 1 : .4};color:${ri >= at ? 'var(--ink)' : ''}"><i style="background:${c}"></i>${l}</div>`).join('')}</div>
    <div class="small">${rank().n} · ${S.xp} XP en total</div></div>
  <div class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="font-size:16px">Sellos del viaje</h2>
    <div class="stamps">${STAGES.map(s => `<div class="stamp ${S.won.includes(s.id) ? 'pop' : 'off'}" title="${s.city}"><span>${s.jp.slice(0, 2)}</span></div>`).join('')}</div></div>
  <div class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="font-size:16px">Amuletos お守り</h2>
    <div class="row" style="flex-wrap:wrap;gap:10px">${cults.map(c => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><div class="omo ${S.done[c.id] ? '' : 'off'}">守</div><span style="font-size:10px;color:var(--mut)">${c.charm}</span></div>`).join('')}</div></div>
  <div class="card" style="display:flex;flex-direction:column;gap:10px">
    <div class="row sp"><h2 style="font-size:16px">Álbum de kanji N5</h2><span style="font-size:13px;font-weight:600">${nk} / ${KJ.length}</span></div>
    <div class="row small" style="gap:12px;flex-wrap:wrap;font-size:11px"><span class="row" style="gap:4px"><i style="width:10px;height:10px;border-radius:3px;background:var(--ink)"></i>Dominado</span>
      <span class="row" style="gap:4px"><i style="width:10px;height:10px;border-radius:3px;background:var(--card);border:1px solid var(--line)"></i>Aprendiendo</span>
      <span class="row" style="gap:4px"><i style="width:10px;height:10px;border-radius:3px;background:var(--indl);border:1px solid var(--ind)"></i>Igual que en chino</span>
      <span class="row" style="gap:4px"><i style="width:10px;height:10px;border-radius:3px;background:var(--line)"></i>Forma distinta</span></div>
    <div class="kg">${KJ.map(c => `<button class="kc ${st(c)}" data-a="kanji" data-v="${c.k}"><b>${c.k}</b><span>${S.cards[c.id] ? esc(c.kun.split(',')[0].replace(/[()（）]/g, '')) : ''}</span></button>`).join('')}</div>
  </div>`;
}
function kanjiSheet(k) {
  const c = JP.KJ_BY[k], x = S.cards[c.id];
  sheet(`<div class="row sp"><div class="k">Kanji · ${x ? (x.b >= 4 ? 'dominado' : 'aprendiendo') : 'por aprender'}</div><button class="x" data-a="unsheet" aria-label="Cerrar">${ICON.x}</button></div>
  <div style="display:flex;gap:18px;align-items:center"><div class="big" style="font-size:96px">${c.k}</div>
  <div style="display:flex;flex-direction:column;gap:4px"><div style="font-family:var(--hd);font-size:22px;font-weight:700">${esc(c.es)}</div>
  <div class="small">on: <span class="jp">${esc(c.on)}</span></div><div class="small">kun: <span class="jp">${esc(c.kun)}</span></div></div></div>
  <button class="card row" data-a="say" data-v="${esc(c.wk)}" style="text-align:left"><span class="au">${ICON.au}</span><span><span class="jp" style="font-size:22px;font-weight:700">${c.w}</span><br><span class="small jp">${c.wk}</span> · ${esc(c.wes)}</span></button>
  <div class="bridge">${bridge(c)}</div>`);
}
function bridge(c) {
  return c.zh ? `<b>Puente del chino:</b> significa lo mismo que <span class="jp">${c.zh}</span>, pero en japonés se escribe <span class="jp">${c.k}</span>. Lecturas: <span class="jp">${esc(c.on)}</span> (on) y <span class="jp">${esc(c.kun)}</span> (kun).`
    : `<b>Puente del chino:</b> se escribe igual que en chino. Lo nuevo es cómo se lee: <span class="jp">${esc(c.on)}</span> (on) y <span class="jp">${esc(c.kun)}</span> (kun).`;
}

// ===== Preguntas =====
function cardFace(c, big) {
  if (c.t === 'kana') return `<div class="big jp" style="font-family:var(--jp)">${c.ch}</div>`;
  if (c.t === 'kanji') return `<div class="big">${c.k}</div>`;
  const r = showRomaji(c.id);
  return `${c.kana !== c.jp ? `<div class="jp mut" style="font-size:16px">${c.kana}</div>` : ''}<div class="jp" style="font-size:${c.jp.length > 7 ? 30 : c.jp.length > 4 ? 40 : 52}px;font-weight:700;line-height:1.15">${c.jp}</div>${r ? `<div style="color:var(--mut2);letter-spacing:1px">${esc(c.ro)}</div>` : ''}`;
}
let qctx = []; // tarjetas de la lección en curso: se usan primero como opciones falsas
function distract(c, key, n) {
  if (c.t === 'kana') {
    const known = Object.values(CARDS).filter(x => x.t === 'kana' && x.s === c.s && x.id !== c.id && (S.cards[x.id] || qctx.includes(x.id)) && key(x) !== key(c));
    const inLesson = shuffle(known.filter(x => qctx.includes(x.id))), rest = shuffle(known.filter(x => !qctx.includes(x.id)));
    rest.sort((a, b) => (b.ro.length === c.ro.length) - (a.ro.length === c.ro.length));
    return [...new Set([...inLesson, ...rest].map(key))].slice(0, n);
  }
  const near = [...new Set(shuffle(qctx.filter(id => id !== c.id && CARDS[id] && CARDS[id].t === c.t).map(id => key(CARDS[id]))))].filter(v => v !== key(c));
  if (near.length >= n) return near.slice(0, n);
  let pool = Object.values(CARDS).filter(x => x.t === c.t && x.id !== c.id && (c.t !== 'kana' || x.s === c.s));
  if (c.t === 'kana') { const same = pool.filter(x => x.ro.length === c.ro.length); if (same.length > 8) pool = same; }
  const learnedPool = pool.filter(x => S.cards[x.id]);
  const src = learnedPool.length >= n + 2 ? learnedPool : pool;
  const vals = [...new Set(shuffle(src).map(key))].filter(v => v !== key(c) && !near.includes(v));
  return near.concat(vals).slice(0, n);
}
function makeQ(id, mode) {
  const c = CARDS[id]; let q;
  if (c.t === 'kana') {
    if (mode === 'listen') q = { prompt: `<button class="au" data-a="say" data-v="${c.ch}" aria-label="Escuchar otra vez" style="width:84px;height:84px">${ICON.au}</button><div class="small">Escucha y elige el carácter</div>`, ans: c.ch, opts: distract(c, x => x.ch, 3), jpo: true, listen: true, noAu: true };
    else if (mode === 'rev') q = { prompt: `<div style="font-family:var(--hd);font-size:56px;font-weight:700">${c.ro}</div><div class="small">¿Cuál es?</div>`, ans: c.ch, opts: distract(c, x => x.ch, 3), jpo: true };
    else q = { prompt: cardFace(c), ans: c.ro, opts: distract(c, x => x.ro, 3) };
    q.say = c.ch; q.noAu = true; // el audio llega al responder: antes sería chivarse
  } else if (c.t === 'vocab') {
    if (mode === 'rev') q = { prompt: `<div style="font-family:var(--hd);font-size:30px;font-weight:700">${esc(c.es)}</div><div class="small">¿Cómo se dice?</div>`, ans: c.jp, opts: distract(c, x => x.jp, 3), jpo: true };
    else q = { prompt: cardFace(c), ans: c.es, opts: distract(c, x => x.es, 3) };
    q.say = c.kana;
  } else {
    if (mode === 'rev') q = { prompt: `<div class="jp" style="font-size:52px;font-weight:700">${c.w}</div><div class="small">¿Cómo se lee? · ${esc(c.wes)}</div>`, ans: c.wk, opts: distract(c, x => x.wk, 3), jpo: true, say: c.wk };
    else q = { prompt: cardFace(c) + `<div class="small">¿Qué significa?</div>`, ans: c.es, opts: distract(c, x => x.es, 3), sayAfter: c.wk };
  }
  q.id = id; q.opts = shuffle([q.ans, ...q.opts]);
  return q;
}
const autoMode = id => { const x = S.cards[id]; return x && x.b >= 2 && Math.random() < 0.5 ? 'rev' : 'fwd'; };

// Sesión de preguntas genérica (repaso, lección, práctica, jefe)
function quiz(opts) {
  const v = { qs: opts.qs.slice(), i: 0, picked: null, combo: 0, best: 0, right: 0, wrong: 0, lives: opts.lives || 0, hp: 100, retried: {} };
  const total = () => v.qs.length;
  v.render = () => {
    if (v.end) return opts.end(v);
    const q = v.qs[v.i], boss = !!opts.lives;
    const pct = Math.round(v.i * 100 / total());
    if (q.teach) return `<div class="top"><button class="x" data-a="quit" aria-label="Salir">${ICON.x}</button><div class="bar" style="flex:1;height:10px"><i style="width:${pct}%"></i></div><span style="font-weight:600;font-size:14px">${v.i + 1}/${total()}</span></div>
      <div class="small">${esc(opts.label)}${q.kicker ? ' · ' + esc(q.kicker) : ''}</div>
      <div class="q" style="justify-content:flex-start;gap:10px;flex:none">${q.html}</div>
      <button class="btn ink" data-a="nextq">${esc(q.btn || 'Entendido')}</button>`;
    const head = boss
      ? `<div class="top" style="justify-content:space-between"><button class="x dk" data-a="quit" aria-label="Salir">${ICON.x}</button><span class="k">Jefe · ${esc(opts.city)}</span><div class="row" style="gap:4px" role="img" aria-label="${v.lives} de ${opts.lives} vidas">${Array.from({ length: opts.lives }, (_, i) => ICON.heart(i < v.lives)).join('')}</div></div>
         <div style="display:flex;flex-direction:column;align-items:center;gap:6px">${oniSvg(v.hp)}<div style="font-family:var(--hd);font-size:20px;font-weight:700">${esc(opts.bossName)}</div>
         <div style="width:100%"><div class="row sp small" style="color:#CFC6B8;margin-bottom:4px"><span>Vida del jefe</span><span>${v.hp} / 100</span></div><div class="hp"><i style="width:${v.hp}%"></i></div></div></div>`
      : `<div class="top"><button class="x" data-a="quit" aria-label="Salir">${ICON.x}</button><div class="bar" style="flex:1;height:10px"><i style="width:${pct}%"></i></div><span style="font-weight:600;font-size:14px">${v.i + 1}/${total()}</span></div>
         <div class="row sp"><span class="small">${esc(opts.label)}</span>${v.combo >= 3 ? `<span class="combo pop">Combo ×${v.combo}</span>` : ''}</div>`;
    const card = `<div class="q" style="${boss ? 'color:var(--ink);min-height:200px;flex:none' : ''}">${q.prompt}
      ${q.say && !q.noAu && v.picked == null ? `<button class="au" data-a="say" data-v="${esc(q.say)}" aria-label="Escuchar">${ICON.au}</button>` : ''}
      ${v.picked != null ? feedback(q) : ''}</div>`;
    const os = `<div class="opts">${q.opts.map((o, k) => {
      const cls = v.picked == null ? '' : o === q.ans ? 'good' : k === v.picked ? 'bad' : '';
      return `<button class="opt ${q.jpo ? 'jpo' : ''} ${cls}" data-a="ans" data-v="${k}" ${v.picked != null ? 'disabled' : ''}>${esc(o)}</button>`;
    }).join('')}</div>`;
    const nextB = v.picked != null ? `<button class="btn ${boss ? '' : 'ink'}" data-a="nextq">Continuar</button>` : '';
    return `<div style="display:flex;flex-direction:column;gap:14px;flex:1;${boss ? 'background:var(--ink);color:var(--bg);margin:-18px;padding:18px;min-height:100dvh' : ''}">${head}${card}${os}${nextB}</div>`;
  };
  function feedback(q) {
    const c = CARDS[q.id], good = q.opts[v.picked] === q.ans;
    let extra = '';
    if (c && c.t === 'kanji') extra = `<div class="bridge" style="margin-top:6px">${bridge(c)}</div>`;
    else if (c && c.t === 'kana' && !good && (c.mn || c.tip)) extra = `<div class="bridge" style="margin-top:6px">${c.mn ? `<b>Truco:</b> ${esc(c.mn)}` : ''}${c.tip ? `${c.mn ? '<br>' : ''}<b>Pista:</b> ${esc(c.tip)}` : ''}</div>`;
    else if (c && c.tip && !good) extra = `<div class="bridge" style="margin-top:6px"><b>Pista:</b> ${esc(c.tip)}</div>`;
    else if (c && c.t === 'vocab') extra = `<div class="small" style="margin-top:4px"><span class="jp">${c.jp}</span>${c.kana !== c.jp ? ' · <span class="jp">' + c.kana + '</span>' : ''} · ${esc(c.ro)} · ${esc(c.es)}</div>`;
    else if (q.ex) extra = `<div class="small" style="margin-top:4px">${esc(q.ex)}</div>`;
    return `<div style="font-weight:700;color:${good ? 'var(--ind)' : 'var(--red)'};margin-top:6px">${good ? (v.combo >= 5 ? '¡Imparable!' : '¡Bien!') : 'Era: ' + esc(q.ans)}</div>${extra}`;
  }
  v.answer = k => {
    if (v.picked != null) return;
    v.picked = k; const q = v.qs[v.i], good = q.opts[k] === q.ans;
    if (good) { v.right++; v.combo++; v.best = Math.max(v.best, v.combo); addXp(opts.lives ? 10 : 5 + Math.min(5, Math.floor(v.combo / 3))); if (opts.lives) v.hp = Math.max(0, v.hp - Math.ceil(100 / opts.needed)); }
    else {
      v.wrong++; v.combo = 0;
      if (opts.lives) v.lives--;
      else if (!v.retried[q.id + q.mode]) { v.retried[q.id + q.mode] = 1; v.qs.push(Object.assign({}, q, { opts: shuffle(q.opts) })); }
    }
    if (opts.onAnswer) opts.onAnswer(q, good, v);
    if (q.say) say(q.say); else if (q.sayAfter) say(q.sayAfter);
    if (navigator.vibrate && !good) navigator.vibrate(60);
    save(true); render();
    if (!good) { const el = document.querySelector('.q'); el && el.classList.add('shake'); }
  };
  v.after = () => {
    const q = v.qs[v.i]; if (v.end || !q) return;
    if (q.teach) { setupTrace(); if (q.say && v.heard !== v.i) { v.heard = v.i; setTimeout(() => say(q.say), 250); } return; }
    if (q.listen && v.picked == null && v.heard !== v.i) { v.heard = v.i; setTimeout(() => say(q.say), 250); }
  };
  v.next = () => {
    v.picked = null; v.i++;
    if ((opts.lives && (v.lives <= 0 || v.right >= opts.needed)) || v.i >= total()) v.end = true;
    render();
  };
  return v;
}
function oniSvg(hp) {
  const f = hp < 40 ? '#8E2A1F' : '#B8382A';
  return `<svg width="120" height="112" viewBox="0 0 150 140" role="img" aria-label="El jefe"><path d="M42 40 L30 4 L58 30 Z" fill="#E0B44C"/><path d="M108 40 L120 4 L92 30 Z" fill="#E0B44C"/><ellipse cx="75" cy="78" rx="56" ry="56" fill="${f}"/><path d="M44 62 L66 70 M106 62 L84 70" stroke="#1E1B18" stroke-width="6" stroke-linecap="round"/><circle cx="56" cy="80" r="8" fill="#FFFDF8"/><circle cx="94" cy="80" r="8" fill="#FFFDF8"/><circle cx="57" cy="81" r="3.5" fill="#1E1B18"/><circle cx="93" cy="81" r="3.5" fill="#1E1B18"/><path d="${hp < 40 ? 'M50 112 Q75 100 100 112' : 'M50 108 Q75 94 100 108'}" stroke="#1E1B18" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M56 104 L60 114 L64 102 M86 102 L90 114 L94 104" fill="#FFFDF8"/></svg>`;
}
function resultView(title, lines, cta = 'Volver al dojo', extra = '') {
  return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center">
    <div class="min pop" style="font-size:72px;color:var(--red)">${title.k}</div>
    <h1 style="font-size:28px">${esc(title.t)}</h1>
    <div class="card" style="width:100%;display:flex;flex-direction:column;gap:6px;text-align:left">${lines.map(l => `<div class="row sp"><span class="mut">${esc(l[0])}</span><b>${esc(l[1])}</b></div>`).join('')}</div>${extra}</div>
    <button class="btn" data-a="close">${esc(cta)}</button>`;
}

// ===== Sesiones =====
function startReview() {
  const ids = shuffle(dueList()).slice(0, 30); qctx = [];
  if (!ids.length) { toast('No tienes repasos pendientes'); return; }
  const v = quiz({ label: 'Repaso del día', qs: ids.map(id => { const m = autoMode(id); return Object.assign(makeQ(id, m), { mode: m }); }),
    onAnswer: (q, good, vv) => { if (!vv.retried[q.id + q.mode] || !good) srsAnswer(q.id, good && !vv.retried[q.id + q.mode]); },
    end: vv => resultView({ k: '良', t: 'Repaso terminado' }, [['Aciertos', vv.right + ' de ' + (vv.right + vv.wrong)], ['Mejor combo', '×' + vv.best], ['Pendientes', dueList().length + ''], ['Minutos hoy', mins() + ' de ' + goal() + ' min']]) });
  open(v);
}
function startPractice() {
  const ids = pick(Object.keys(S.cards).filter(id => CARDS[id]), 15);
  if (ids.length < 4) return; qctx = [];
  open(quiz({ label: 'Práctica libre', qs: ids.map(id => { const m = Math.random() < .5 ? 'rev' : 'fwd'; return Object.assign(makeQ(id, m), { mode: m }); }),
    end: vv => resultView({ k: '練', t: 'Práctica terminada' }, [['Aciertos', vv.right + ' de ' + (vv.right + vv.wrong)], ['Mejor combo', '×' + vv.best], ['XP total', S.xp + '']]) }));
}
// Lección: fichas para aprender y luego preguntas
// Lección de kana, muy pausada: explicación → cada kana con su ficha y práctica inmediata → resumen → reto final
const para = t => t.split('\n').filter(Boolean).map(l => `<p style="margin:0 0 8px;line-height:1.55;text-align:left;font-size:16px">${esc(l)}</p>`).join('');
const mark = (w, ch) => esc(w).split(ch).join(`<b style="color:var(--red)">${ch}</b>`);
function kanaTeach(c) {
  const row = (lab, t) => `<div class="bridge"><b>${lab}</b> ${t}</div>`;
  return `<div class="big jp" style="font-family:var(--jp);font-size:84px;line-height:1.1">${c.ch}</div>
    <div class="row" style="gap:12px;justify-content:center"><span style="font-family:var(--hd);font-size:28px;font-weight:700">${c.ro}</span><button class="au" data-a="say" data-v="${c.ch}" aria-label="Escuchar">${ICON.au}</button></div>
    <div class="small">Dilo en voz alta: «${esc(c.ro)}»</div>
    ${c.snd ? row('Cómo suena:', esc(c.snd)) : ''}
    ${c.pair ? row('Su pareja en hiragana:', `<span class="jp" style="font-size:20px">${c.pair}</span> · mismo sonido, otra forma.`) : ''}
    ${c.mn ? row('Truco:', esc(c.mn)) : ''}
    ${c.tip ? row('Ojo:', esc(c.tip)) : ''}
    ${c.ex ? `<button class="row card" data-a="say" data-v="${esc(c.ex[0])}" style="background:var(--bg);padding:10px 14px;width:100%;box-shadow:none"><span class="au" style="background:var(--card)">${ICON.au}</span><span style="text-align:left"><span class="small">Lo verás en…</span><br><span class="jp" style="font-size:22px;font-weight:700">${mark(c.ex[0], c.ch)}</span> <span class="small">${esc(c.ex[1])} · ${esc(c.ex[2])}</span></span></button>` : ''}
    <canvas class="trace" id="trace" width="560" height="560" aria-label="Practica el trazo de ${c.ch}"></canvas><div class="row" style="gap:8px"><span class="small">Repásalo con el dedo</span><button class="pill" data-a="clear" style="background:var(--bg)">Borrar</button></div>`;
}
function startKanaLesson(stage, item) {
  const ids = item.cards, c0 = CARDS[ids[0]], sc = c0.s, many = ids.length > 3;
  const Q = (id, m) => Object.assign(makeQ(id, m), { mode: m });
  const key = sc + ':' + ids.map(id => CARDS[id].ro).join('-');
  let note = KNOTE[key];
  if (!note) note = /y[aou]$|^(sh|ch|j)[aou]$/.test(c0.ro) && c0.ro.length > 1 && !['ya', 'yu', 'yo'].includes(c0.ro)
    ? 'Sílabas pegadas: un kana de la columna i (き, し, ち…) + una ゃ, ゅ o ょ pequeña forman una sola sílaba. き + ゃ = きゃ (kya). Fíjate en el tamaño: la pequeña va más baja.\nNo hay formas nuevas: solo hay que leerlas juntas y deprisa.'
    : (sc === 'k' ? 'Katakana: los mismos sonidos que ya conoces, con otra forma. En cada ficha verás su pareja en hiragana para compararlas.' : 'Kana nuevos para tu colección.');
  const steps = [{ teach: 1, kicker: 'antes de empezar', btn: 'Vamos', html: `<div class="k">Hoy aprendes</div><div class="jp" style="font-size:56px;letter-spacing:10px">${ids.map(id => CARDS[id].ch).join('')}</div>${para(note)}
    <div class="small" style="text-align:left">Cómo va: verás ${ids.length === 1 ? 'el carácter' : 'cada carácter'} con su truco, ${ids.length === 1 ? 'lo practicarás' : 'lo practicarás enseguida y luego pasarás al siguiente'}. Al final, un resumen y un reto mezclándolo con lo que ya sabías.</div>` }];
  const seen = [];
  const can = q => q.opts.length >= 2;
  ids.forEach((id, j) => {
    const c = CARDS[id];
    steps.push({ teach: 1, kicker: 'nuevo ' + (j + 1) + ' de ' + ids.length, btn: '¡Lo tengo!', html: kanaTeach(c), say: c.ch });
    seen.push(id); qctx = seen.slice();
    const qs = [Q(id, 'fwd')];
    if (!many) { qs.push(Q(id, 'listen')); if (j) qs.push(Q(seen[Math.floor(Math.random() * j)], 'rev')); }
    steps.push(...qs.filter(can));
  });
  steps.push({ teach: 1, kicker: 'resumen', btn: 'Al reto final', html: `<div class="k">Repasa antes del reto</div>
    <div style="display:flex;flex-direction:column;gap:8px;width:100%">${ids.map(id => { const c = CARDS[id]; return `<button class="row card" data-a="say" data-v="${c.ch}" style="background:var(--bg);box-shadow:none;padding:10px 12px;gap:12px;text-align:left"><span class="jp" style="font-size:38px;min-width:48px;text-align:center">${c.ch}</span><span><b>${c.ro}</b>${c.mn ? `<br><span class="small">${esc(c.mn)}</span>` : ''}</span></button>`; }).join('')}</div>
    <div class="small">Toca cada uno para oírlo otra vez.</div>` });
  qctx = ids;
  const old = pick(Object.keys(S.cards).filter(id => CARDS[id] && CARDS[id].t === 'kana' && CARDS[id].s === sc && !ids.includes(id)), 4);
  const fin = many ? [...ids.map(id => Q(id, 'fwd')), ...ids.map(id => Q(id, Math.random() < .5 ? 'listen' : 'rev'))]
    : [...ids.map(id => Q(id, 'fwd')), ...ids.map(id => Q(id, 'listen')), ...ids.map(id => Q(id, 'rev'))];
  steps.push(...shuffle([...fin, ...old.map(id => Q(id, ['fwd', 'rev', 'listen'][Math.floor(Math.random() * 3)]))]).filter(can));
  open(quiz({ label: item.title, qs: steps, end: vv => {
    if (!S.done[item.id]) { ids.forEach(srsLearn); S.done[item.id] = Date.now(); addXp(20); save(); }
    return resultView({ k: '新', t: 'Lección completada' }, [['Aprendido', ids.map(id => CARDS[id].ch).join(' ')], ['Aciertos', vv.right + ' de ' + (vv.right + vv.wrong)], ['Primer repaso', 'mañana']], 'Volver al dojo', nextLabel(stage));
  } }));
}
function startLesson(stage, item) {
  if (item.type === 'kana') return startKanaLesson(stage, item);
  const ids = item.cards, v = { i: 0 };
  v.render = () => {
    const c = CARDS[ids[v.i]];
    let body = '';
    if (c.t === 'kana') body = `<div class="big jp" style="font-family:var(--jp);font-size:84px">${c.ch}</div><div style="font-family:var(--hd);font-size:26px;font-weight:700">${c.ro}</div>
      <button class="au" data-a="say" data-v="${c.ch}" aria-label="Escuchar">${ICON.au}</button>${c.mn ? `<div class="bridge"><b>Truco:</b> ${esc(c.mn)}</div>` : ''}${c.tip ? `<div class="bridge"><b>Pista:</b> ${esc(c.tip)}</div>` : ''}
      <canvas class="trace" id="trace" width="560" height="560" aria-label="Practica el trazo de ${c.ch}"></canvas><div class="row" style="gap:8px"><span class="small">Repásalo con el dedo</span><button class="pill" data-a="clear" style="background:var(--bg)">Borrar</button></div>`;
    else if (c.t === 'vocab') body = `${cardFace(c)}<div style="font-family:var(--hd);font-size:24px;font-weight:700;margin-top:6px">${esc(c.es)}</div><button class="au" data-a="say" data-v="${esc(c.kana)}" aria-label="Escuchar">${ICON.au}</button>`;
    else body = `<div class="big" style="font-size:110px">${c.k}</div><div style="font-family:var(--hd);font-size:24px;font-weight:700">${esc(c.es)}</div>
      <button class="row card" data-a="say" data-v="${esc(c.wk)}" style="background:var(--bg);padding:10px 14px"><span class="au" style="background:var(--card)">${ICON.au}</span><span style="text-align:left"><span class="jp" style="font-size:22px;font-weight:700">${c.w}</span><br><span class="small"><span class="jp">${c.wk}</span> · ${esc(c.wes)}</span></span></button>
      <div class="bridge">${bridge(c)}</div>`;
    return `<div class="top"><button class="x" data-a="quit" aria-label="Salir">${ICON.x}</button><div class="bar" style="flex:1;height:10px"><i style="width:${Math.round(v.i * 100 / ids.length)}%"></i></div><span style="font-weight:600;font-size:14px">${v.i + 1}/${ids.length}</span></div>
      <div class="small">${esc(item.title)} · nuevo</div>
      <div class="q" style="justify-content:flex-start;gap:10px">${body}</div>
      <div class="row" style="gap:10px">${v.i ? '<button class="btn ghost" data-a="prev" style="flex:1">Atrás</button>' : ''}<button class="btn ink" data-a="nextc" style="flex:2">${v.i < ids.length - 1 ? 'Siguiente' : '¡A practicar!'}</button></div>`;
  };
  v.after = () => { setupTrace(); const c = CARDS[ids[v.i]]; if (v.spoken !== v.i) { v.spoken = v.i; say(c.t === 'kana' ? c.ch : c.t === 'vocab' ? c.kana : c.wk); } };
  v.nextCard = () => {
    if (v.i < ids.length - 1) { v.i++; render(); return; }
    // Fase de preguntas: cada tarjeta una vez en cada sentido
    qctx = ids;
    const Q = (id, m) => Object.assign(makeQ(id, m), { mode: m });
    let qs;
    if (item.type === 'kana') {
      // 5 veces cada kana nuevo (ver, oír, escribir) y unos cuantos de los que ya sabías
      const old = pick(Object.keys(S.cards).filter(id => CARDS[id] && CARDS[id].t === 'kana' && CARDS[id].s === CARDS[ids[0]].s && !ids.includes(id)), 4);
      qs = [...shuffle(ids).map(id => Q(id, 'fwd')), ...shuffle([...ids.map(id => Q(id, 'listen')), ...ids.map(id => Q(id, 'rev'))]),
        ...shuffle([...ids.map(id => Q(id, 'fwd')), ...ids.map(id => Q(id, 'listen')), ...old.map(id => Q(id, ['fwd', 'rev', 'listen'][Math.floor(Math.random() * 3)]))])];
    } else qs = [...shuffle(ids).map(id => Q(id, 'fwd')), ...shuffle(ids).map(id => Q(id, 'rev'))];
    view = quiz({ label: item.title, qs, end: vv => {
      if (!S.done[item.id]) { ids.forEach(srsLearn); S.done[item.id] = Date.now(); addXp(20); save(); }
      return resultView({ k: '新', t: 'Lección completada' }, [['Aprendido', ids.length + ' ' + itemSub(item).split(' ').slice(1).join(' ')], ['Aciertos', vv.right + ' de ' + (vv.right + vv.wrong)], ['Primer repaso', 'mañana']], nextLabel(stage));
    } });
    render();
  };
  open(v);
}
function nextLabel(stage) {
  const nToday = Object.values(S.done).filter(ts => typeof ts === 'number' && ymd(new Date(ts)) === today()).length;
  const pace = nToday >= 4 ? `<div class="note" style="text-align:left">Hoy ya llevas ${nToday} pasos. Para que se quede, mejor parar aquí o hacer el repaso: mañana la app te lo vuelve a preguntar.</div>` : '';
  return pace + nextLabel0(stage);
}
function nextLabel0(stage) { const n = nextItem(stage); return n ? `<div class="small">Siguiente: ${esc(n.title)}</div>` : `<div class="small" style="color:var(--red);font-weight:700">¡Etapa completada! Te espera ${esc(stage.boss)}.</div>`; }
function setupTrace() {
  const cv = $('#trace'); if (!cv) return;
  const ctx = cv.getContext('2d');
  const c = document.querySelector('.big'); const t = c ? c.textContent : '';
  const draw0 = () => { ctx.clearRect(0, 0, 560, 560); ctx.fillStyle = '#E4DCCD'; ctx.font = '400 420px "Noto Sans JP","Hiragino Sans",sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, 280, 300); };
  draw0(); cv._reset = draw0;
  let on = false;
  const P = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 560 / r.width, (e.clientY - r.top) * 560 / r.height]; };
  cv.onpointerdown = e => { on = true; cv.setPointerCapture(e.pointerId); const [x, y] = P(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1E1B18'; };
  cv.onpointermove = e => { if (!on) return; const [x, y] = P(e); ctx.lineTo(x, y); ctx.stroke(); };
  cv.onpointerup = cv.onpointercancel = () => on = false;
}
function startWrite() {
  const ids = pick(Object.keys(S.cards).filter(id => CARDS[id] && CARDS[id].t === 'kana'), 8), v = { i: 0 };
  v.render = () => { const c = CARDS[ids[v.i]];
    return `<div class="top"><button class="x" data-a="quit" aria-label="Salir">${ICON.x}</button><div class="bar" style="flex:1;height:10px"><i style="width:${Math.round(v.i * 100 / ids.length)}%"></i></div><span style="font-weight:600;font-size:14px">${v.i + 1}/${ids.length}</span></div>
    <div class="q" style="gap:10px"><div style="font-family:var(--hd);font-size:34px;font-weight:700">${c.ro}</div><div class="small">${c.s === 'h' ? 'Hiragana' : 'Katakana'} · escríbelo y luego mira la solución</div>
      <canvas class="trace" id="trace" width="560" height="560" aria-label="Zona para escribir"></canvas>
      <div class="row" style="gap:8px"><button class="pill" data-a="clear" style="background:var(--bg)">Borrar</button><button class="pill" data-a="reveal" style="background:var(--bg)">Ver solución</button></div>
      ${v.show ? `<div class="big jp pop" style="font-family:var(--jp)">${c.ch}</div>` : '<div class="big" style="visibility:hidden">・</div>'}</div>
    <button class="btn ink" data-a="nextw">${v.i < ids.length - 1 ? 'Siguiente' : 'Terminar'}</button>`; };
  v.after = () => { const cv = $('#trace'); if (!cv) return; const ctx = cv.getContext('2d'); if (!v.keep) ctx.clearRect(0, 0, 560, 560); v.keep = false;
    let on = false; const P = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 560 / r.width, (e.clientY - r.top) * 560 / r.height]; };
    cv._reset = () => ctx.clearRect(0, 0, 560, 560);
    if (v.img) { ctx.putImageData(v.img, 0, 0); v.img = null; }
    cv.onpointerdown = e => { on = true; cv.setPointerCapture(e.pointerId); const [x, y] = P(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1E1B18'; };
    cv.onpointermove = e => { if (!on) return; const [x, y] = P(e); ctx.lineTo(x, y); ctx.stroke(); };
    cv.onpointerup = cv.onpointercancel = () => on = false; };
  v.reveal = () => { const cv = $('#trace'); v.img = cv && cv.getContext('2d').getImageData(0, 0, 560, 560); v.show = true; say(CARDS[ids[v.i]].ch); render(); };
  v.nextW = () => { if (v.i < ids.length - 1) { v.i++; v.show = false; addXp(3); render(); } else { addXp(3); close(); toast('¡Buen trazo!'); } };
  open(v);
}
// Leer palabras de verdad con los kana que ya sabes
function startRead(stage, item) {
  const W = item.words, all = W.map(w => w[0]);
  const qf = w => ({ id: item.id, mode: 'r' + w[0], prompt: `<div class="jp" style="font-size:${w[0].length > 5 ? 40 : 56}px;font-weight:700">${w[0]}</div><div class="small">¿Cómo se lee?</div>`,
    ans: w[1], opts: shuffle([w[1], ...pick(W.filter(x => x !== w).map(x => x[1]), 3)]), ex: w[0] + ' = ' + w[1] + ' · «' + w[2] + '»', say: w[0], noAu: true });
  const ql = w => ({ id: item.id, mode: 'l' + w[0], prompt: `<button class="au" data-a="say" data-v="${esc(w[0])}" aria-label="Escuchar otra vez" style="width:84px;height:84px">${ICON.au}</button><div class="small">Escucha y elige la palabra</div>`,
    ans: w[0], opts: shuffle([w[0], ...pick(all.filter(x => x !== w[0]), 3)]), jpo: true, listen: true, noAu: true, say: w[0], ex: w[1] + ' · «' + w[2] + '»' });
  qctx = [];
  open(quiz({ label: item.title, qs: [...shuffle(W).map(qf), ...shuffle(W).map(ql)], end: vv => {
    if (!S.done[item.id]) { S.done[item.id] = Date.now(); addXp(20); save(); }
    return resultView({ k: '読', t: '¡Ya lees japonés!' }, [['Palabras leídas', W.length + ''], ['Aciertos', vv.right + ' de ' + (vv.right + vv.wrong)]], 'Volver al dojo', nextLabel(stage));
  } }));
}
// Repaso de todos los kana aprendidos hasta ahora, con más peso para los últimos
function startKrev(stage, item) {
  const pool = item.pool, recent = pool.slice(-8), n = Math.min(24, pool.length * 2);
  const ids = [...shuffle(recent), ...shuffle(pool), ...shuffle(pool)].slice(0, n);
  qctx = pool;
  open(quiz({ label: item.title, qs: ids.map((id, k) => Object.assign(makeQ(id, ['fwd', 'listen', 'rev'][k % 3]), { mode: ['fwd', 'listen', 'rev'][k % 3] })),
    onAnswer: (q, good) => { if (!good && S.cards[q.id]) srsAnswer(q.id, false); },
    end: vv => {
      if (!S.done[item.id]) { S.done[item.id] = Date.now(); addXp(30); save(); }
      return resultView({ k: '復', t: 'Repaso completado' }, [['Aciertos', vv.right + ' de ' + (vv.right + vv.wrong)], ['Mejor combo', '×' + vv.best], ['Fallados', vv.wrong ? 'vuelven mañana' : 'ninguno']], 'Volver al dojo', nextLabel(stage));
    } }));
}
// Píldora de gramática
function startGram(stage, item) {
  const g = GRAMMAR[item.id], v = { step: 0 };
  v.render = () => {
    if (v.step === 0) return `<div class="top"><button class="x" data-a="quit" aria-label="Salir">${ICON.x}</button><span class="k">Píldora de gramática</span></div>
      <h1 style="font-size:26px">${esc(g.t)}</h1><div class="card" style="font-size:16px;line-height:1.5">${esc(g.p)}</div>
      <div class="list">${g.ex.map(e => `<button class="card row" data-a="say" data-v="${esc(e[0])}" style="text-align:left"><span class="au">${ICON.au}</span><span><span class="jp" style="font-size:19px;font-weight:700">${e[0]}</span><br>${showRomajiText() ? `<span class="small">${esc(e[1])}</span><br>` : ''}<span style="font-size:14px">${esc(e[2])}</span></span></button>`).join('')}</div>
      <div style="flex:1"></div><button class="btn ink" data-a="gq">Comprobar (${g.q.length} preguntas)</button>`;
    return '';
  };
  v.go = () => {
    const qs = g.q.map(([s, o, ex]) => ({ id: item.id, mode: 'g', prompt: `<div class="jp" style="font-size:24px;font-weight:700;line-height:1.5">${esc(s)}</div>`, ans: o[0], opts: shuffle(o), jpo: true, ex }));
    view = quiz({ label: g.t, qs, end: vv => {
      if (!S.done[item.id]) { S.done[item.id] = Date.now(); addXp(30); save(); }
      return resultView({ k: '文', t: 'Píldora completada' }, [['Aciertos', vv.right + ' de ' + (vv.right + vv.wrong)], ['XP', '+30']], nextLabel(stage));
    } });
    render();
  };
  open(v);
}
// Conversación en situación
function startConv(stage, item) {
  const c = CONVS[item.id.slice(2)], v = { shown: [], li: 0, bad: {}, err: 0, ro: showRomajiText() };
  const advance = () => { while (v.li < c.lines.length && c.lines[v.li].w !== 'me') { v.shown.push(c.lines[v.li]); v.li++; } };
  advance();
  v.render = () => {
    const cur = c.lines[v.li], done = v.li >= c.lines.length;
    const bub = l => `<button class="bub ${l.me ? 'me' : ''}" data-a="${l.me ? 'say2' : 'say'}" data-v="${esc(l.jp)}"><div class="j">${l.jp}</div>${v.ro ? `<div class="r">${esc(l.ro)}</div>` : ''}${l.es ? `<div class="e">${esc(l.es)}</div>` : ''}</button>`;
    return `<div class="top"><button class="x" data-a="quit" aria-label="Salir">${ICON.back}</button><div style="flex:1"><div class="k">${esc(stage.city)} · conversación</div><h1 style="font-size:22px">${esc(c.t)}</h1></div>
      <button class="pill" data-a="ro" style="font-size:12px">${v.ro ? 'Ocultar' : 'Ver'} romaji</button></div>
      <div class="card small" style="padding:10px 14px;line-height:1.4">Misión: ${esc(c.mission)} Toca cada frase para oírla.</div>
      <div style="display:flex;flex-direction:column;gap:10px;flex:1">${v.shown.map(bub).join('')}</div>
      ${done ? `<div class="note"><b>Nota cultural:</b> ${esc(c.note)}</div><button class="btn" data-a="convdone">¡Conseguido! +50 XP</button>`
        : `<div style="display:flex;flex-direction:column;gap:8px"><div class="small" style="font-weight:600">Tu turno: elige qué dices</div>
          ${cur.o.map((o, k) => `<button class="copt ${v.bad[k] ? 'bad' : ''}" data-a="cpick" data-v="${k}"><div class="j">${o[0]}</div>${v.ro ? `<div class="small">${esc(o[1])}</div>` : ''}${v.bad[k] ? `<div style="font-size:13px;color:var(--red);font-weight:600">${esc(o[2])} · ${esc(o[4])}</div>` : ''}</button>`).join('')}</div>`}`;
  };
  v.after = () => { const el = document.querySelector('#app .bub:last-of-type'); el && el.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
  v.pick = k => {
    const o = c.lines[v.li].o[k];
    if (!o[3]) { v.bad[k] = 1; v.err++; render(); return; }
    v.shown.push({ me: 1, jp: o[0], ro: o[1], es: '' }); v.li++; v.bad = {};
    const before = v.shown.length; advance();
    render();
    sayAll([[o[0], 1], ...v.shown.slice(before).map(l => [l.jp])]);
  };
  v.done = () => {
    if (!S.done[item.id]) { S.done[item.id] = Date.now(); addXp(50); }
    save(); view = { render: () => resultView({ k: '話', t: 'Conversación superada' }, [['Fallos', v.err + ''], ['XP', '+50']], 'Volver al dojo', nextLabel(stage)) }; render();
  };
  open(v);
  setTimeout(() => v.shown.length && sayAll(v.shown.map(l => [l.jp])), 400);
}
// Cápsula de cultura
function startCult(stage, item) {
  const lg = item.type === 'logic', u = lg ? LOGIC[item.id.slice(2)] : CULTURE[item.id.slice(2)], v = { a: null };
  v.render = () => `<div class="top"><button class="x" data-a="quit" aria-label="Salir">${ICON.back}</button><div><div class="k">${lg ? 'Cómo funciona el japonés' : 'Cultura · ' + esc(u.charm)} · ${u.min} min</div><h1 style="font-size:22px">${esc(u.t)}</h1></div></div>
    ${u.s.map(([h, p]) => `<div class="card"><h3 style="font-size:16px;margin-bottom:4px" class="${/[぀-ヿ一-鿿]/.test(h) ? 'jp' : ''}">${esc(h)}</h3><div style="line-height:1.5">${esc(p)}</div></div>`).join('')}
    <div class="card dark" style="display:flex;flex-direction:column;gap:10px"><div style="font-weight:600">Mini-reto: ${esc(u.q[0])}</div>
      ${v.opts.map(k => `<button class="opt" data-a="upick" data-v="${k}" style="background:${v.a === k ? (k === 0 ? 'var(--ind)' : 'var(--red)') : '#3A3530'};border-color:transparent;color:#fff;font-size:15px">${esc(u.q[1][k])}</button>`).join('')}
      ${v.a != null ? `<div class="small" style="color:#CFC6B8">${v.a === 0 ? '¡Exacto! ' : 'Casi. '}${esc(u.q[2])}</div>` : ''}</div>
    ${v.a === 0 ? `<button class="btn" data-a="udone">${lg ? 'Entendido' : 'Ganar el amuleto お守り de ' + esc(u.charm)}</button>` : ''}`;
  v.opts = shuffle(u.q[1].map((o, k) => k));
  v.pickU = k => { v.a = k; render(); };
  v.done = () => {
    const first = !S.done[item.id];
    if (first) { S.done[item.id] = Date.now(); addXp(20); }
    save(); view = { render: () => lg ? resultView({ k: '理', t: 'Ya sabes cómo funciona' }, [['Tema', u.t], ['XP', first ? '+20' : '+0']], 'Volver al dojo', nextLabel(stage))
      : resultView({ k: '守', t: first ? 'Amuleto conseguido' : 'Cápsula repasada' }, [['Amuleto', 'お守り de ' + u.charm], ['XP', first ? '+20' : '+0']], 'Volver al dojo', nextLabel(stage)) }; render();
  };
  open(v);
}
// Jefe del fin de semana
function startBoss(stageId) {
  const s = STAGES.find(x => x.id === stageId) || curStage();
  // El jefe final del Fuji es un simulacro del N5: pregunta de todo el viaje (sin el kana suelto)
  const pool = s.final ? STAGES.filter(x => x.rank >= 3) : [s];
  const its = pool.flatMap(stageItems);
  const ids = its.filter(i => i.cards).flatMap(i => i.cards);
  const grams = its.filter(i => i.type === 'gram').flatMap(i => GRAMMAR[i.id].q.map(([q, o, ex]) => ({ id: i.id, mode: 'g', prompt: `<div class="jp" style="font-size:22px;font-weight:700;line-height:1.5">${esc(q)}</div>`, ans: o[0], opts: shuffle(o), jpo: true, ex })));
  const nG = s.final ? 7 : grams.length ? 3 : 0, nC = s.final ? 17 : grams.length ? 9 : 12;
  const lives = s.final ? 5 : 3, needed = s.final ? 16 : 8;
  const qs = shuffle([...pick(ids, nC).map(id => { const m = Math.random() < .5 ? 'rev' : 'fwd'; return Object.assign(makeQ(id, m), { mode: m }); }), ...pick(grams, nG)]);
  const firstWin = !S.won.includes(s.id); qctx = [];
  open(quiz({ qs, lives, needed, city: s.city, bossName: s.boss,
    end: vv => {
      const win = vv.right >= needed;
      if (win && firstWin) { S.won.push(s.id); addXp(s.final ? 500 : 200); save(); }
      const nx = STAGES[STAGES.indexOf(s) + 1];
      return win ? resultView({ k: s.final ? '段' : '印', t: s.final ? '¡Has conquistado el Fuji!' : '¡Has vencido a ' + s.boss + '!' }, [['Sello', s.city + ' ' + s.jp], ['Nuevo rango', RANKS[s.rank].n + ' · cinturón ' + RANKS[s.rank].belt], ['XP', firstWin ? (s.final ? '+500' : '+200') : '+0']], nx ? 'Seguir el viaje' : 'Volver al dojo', nx ? `<div class="small">Se abre ${nx.city}.</div>` : s.final ? '<div class="small">Has completado el temario del N5. Sigue con el repaso diario para mantenerlo fresco y, cuando quieras, preséntate al examen. がんばって！</div>' : '')
        : resultView({ k: '鬼', t: 'El jefe resiste…' }, [['Aciertos', vv.right + ' de ' + needed + ' necesarios'], ['Consejo', 'Repasa y vuelve a intentarlo']], 'Volver al dojo');
    } }));
}
function startItem(stage, item) {
  ({ kana: startLesson, vocab: startLesson, kanji: startLesson, gram: startGram, conv: startConv, cult: startCult, logic: startCult, read: startRead, krev: startKrev })[item.type](stage, item);
}
function startNext() { const s = curStage(), n = nextItem(s); if (n && unlocked(s)) startItem(s, n); else if (!n) { tab = 'mapa'; render(); stageSheet(s.id); } }

// ===== Ajustes =====
function settingsSheet() {
  const s = S.set;
  sheet(`<div class="row sp"><h2 style="font-size:22px">Ajustes</h2><button class="x" data-a="unsheet" aria-label="Cerrar">${ICON.x}</button></div>
  <div class="card" style="display:flex;flex-direction:column;gap:12px">
    <h3 style="font-size:16px">Daily Score y copia de seguridad</h3>
    <p class="small" style="margin:0">Usa la misma clave de GitHub que en Daily Score. Con ella, tus minutos de japonés llegan solos a Daily Score y tu progreso se guarda en daily-score-datos.</p>
    <label class="fld">Clave de GitHub<input type="password" id="key" value="${esc(tok)}" placeholder="github_pat_…" autocomplete="off"></label>
    <button class="btn ind" data-a="savekey">Guardar y probar</button>
    <div class="small" id="keyMsg">${tok ? 'Conectado.' : 'Sin conectar.'}</div>
  </div>
  <div class="card" style="display:flex;flex-direction:column;gap:12px">
    <h3 style="font-size:16px">Objetivo de minutos</h3>
    <label class="fld">De lunes a viernes<input type="number" inputmode="numeric" data-s="goalWk" value="${s.goalWk}"></label>
    <label class="fld">Sábado y domingo<input type="number" inputmode="numeric" data-s="goalWe" value="${s.goalWe}"></label>
  </div>
  <div class="card" style="display:flex;flex-direction:column;gap:12px">
    <h3 style="font-size:16px">Romaji (letras latinas)</h3>
    <div class="seg">${[['auto', 'Automático'], ['always', 'Siempre'], ['never', 'Nunca']].map(([k, l]) => `<button data-a="romaji" data-v="${k}" class="${s.romaji === k ? 'on' : ''}">${l}</button>`).join('')}</div>
    <p class="small" style="margin:0">Automático: lo ves en lo nuevo y desaparece cuando dominas cada palabra y al avanzar de rango.</p>
  </div>
  <div class="card" style="display:flex;flex-direction:column;gap:12px">
    <h3 style="font-size:16px">Jefe</h3>
    <div class="seg"><button data-a="bossany" data-v="0" class="${!s.bossAny ? 'on' : ''}">Solo fin de semana</button><button data-a="bossany" data-v="1" class="${s.bossAny ? 'on' : ''}">Cualquier día</button></div>
  </div>
  <div class="card" style="display:flex;flex-direction:column;gap:12px">
    <h3 style="font-size:16px">Voz de IA (ElevenLabs)</h3>
    <p class="small" style="margin:0">Voces japonesas que suenan a persona real. La clave solo se guarda en este iPhone. Cada frase se genera una vez y se queda en el móvil, así que gasta muy pocos créditos.</p>
    <label class="fld">Clave de ElevenLabs<input type="password" id="elkey" value="${esc(elKey())}" placeholder="sk_…" autocomplete="off"></label>
    ${elKey() ? `<div style="display:flex;gap:8px"><button class="pill" style="background:var(--bg)" data-a="elshow">Mostrar clave</button><button class="pill" style="background:var(--bg)" data-a="elcopy">Copiar clave</button></div>` : ''}
    <button class="btn ind" data-a="elsave">Guardar y ver voces</button>
    <div class="small" id="elMsg">${elKey() ? (elVoice() ? 'Activada · ' + (+(ls('dj-el-used') || 0)) + ' caracteres usados' : 'Elige una voz abajo') : 'Sin activar: se usa la voz del iPhone.'}</div>
    ${elList.length ? `<div class="small" style="font-weight:600;color:var(--ink)">Elige la voz principal (1) y la tuya en las conversaciones (2):</div>
    <div class="list">${elList.map(v => `<div class="it" style="padding:8px 10px"><span style="flex:1;min-width:0"><span style="display:block;font-weight:600">${esc(v.name)}</span><span class="small">${esc(v.desc)}</span></span>
      <button class="pill" style="background:var(--bg)" data-a="eltest" data-v="${esc(v.id)}">Oír</button>
      <button class="pill" style="${ls('dj-el-va') === v.id ? 'background:var(--ink);color:var(--bg)' : 'background:var(--bg)'}" data-a="elpick" data-v="A|${esc(v.id)}">1</button>
      <button class="pill" style="${ls('dj-el-vb') === v.id ? 'background:var(--ind);color:#fff' : 'background:var(--bg)'}" data-a="elpick" data-v="B|${esc(v.id)}">2</button></div>`).join('')}</div>` : ''}
    ${elKey() && elVoice() ? `<button class="btn ghost" style="border:2px solid var(--line)" data-a="eldl">Descargar todos los audios (${allClips().filter(c => !c[1] || ls('dj-el-vb')).length})</button><div class="small" id="dlMsg">Recomendado con wifi. Así funcionan sin conexión.</div>` : ''}
  </div>
  <div class="card" style="display:flex;flex-direction:column;gap:12px">
    <h3 style="font-size:16px">Voz</h3>
    <p class="small" style="margin:0">Usa la voz japonesa del iPhone. Para que suene más natural: Ajustes → Accesibilidad → Contenido leído → Voces → Japonés, y descarga «Kyoko (mejorada)» u «Otoya (mejorada)».</p>
    <div class="small" style="font-weight:600;color:var(--ink)">Voces japonesas que deja usar tu iPhone (${jaVoices.length}):</div>
    <div class="list">${jaVoices.length ? jaVoices.map(v => `<button class="it ${voice && v.voiceURI === voice.voiceURI ? 'next' : ''}" data-a="voice" data-v="${esc(v.voiceURI)}"><span class="ic">${voice && v.voiceURI === voice.voiceURI ? '✓' : '声'}</span><span style="flex:1;min-width:0"><span style="display:block;font-weight:600">${esc(v.name)}</span><span class="small">${/premium|enhanced|mejorad/i.test(v.name + ' ' + v.voiceURI) ? 'Mejorada' : 'Básica'}${v.localService ? '' : ' · en línea'}</span></span></button>`).join('') : '<div class="small">Ninguna todavía: cierra la app del todo y vuelve a abrirla.</div>'}</div>
    <div class="fld">Velocidad<div class="seg">${[['0.7', 'Lenta'], ['0.85', 'Normal'], ['1', 'Natural']].map(([k, l]) => `<button data-a="rate" data-v="${k}" class="${(ls('dj-rate') || '0.85') === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
    <button class="btn ghost" style="border:2px solid var(--line)" data-a="say" data-v="こんにちは。にほんごを べんきょう しましょう。">Probar voz</button>
  </div>
  <button class="btn ghost" style="color:var(--red);border:2px solid var(--line)" data-a="reset">Borrar todo el progreso</button>
  <div class="small" style="text-align:center">Dojo v8 · 日本語道場</div>`);
}

// ===== Eventos =====
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const a = b.dataset.a, val = b.dataset.v;
  const acts = {
    tab: () => { tab = val; render(); },
    review: startReview, practice: startPractice, write: startWrite, next: startNext,
    boss: () => { unsheet(); startBoss(val || curStage().id); },
    bossinfo: () => toast('El jefe te espera el fin de semana (puedes cambiarlo en Ajustes)'),
    stage: () => stageSheet(val),
    item: () => { const [sid, iid] = val.split('|'), s = STAGES.find(x => x.id === sid); unsheet(); startItem(s, s.items.find(i => i.id === iid)); },
    kanji: () => kanjiSheet(val),
    unsheet, settings: () => { settingsSheet(); if (elKey() && !elList.length) elLoadVoices().then(() => $('#sheet').classList.contains('on') && settingsSheet()).catch(() => {}); },
    say: () => { seqTok++; say(val); }, say2: () => { seqTok++; say(val, 1); },
    quit: () => { if (view && view.qs && view.i > 2 && !confirm('¿Salir? Lo que has respondido ya cuenta.')) return; close(); },
    close,
    ans: () => view.answer(+val), nextq: () => view.next(),
    nextc: () => view.nextCard(), prev: () => { view.i--; render(); },
    clear: () => { const cv = $('#trace'); cv && cv._reset && cv._reset(); },
    reveal: () => view.reveal(), nextw: () => view.nextW(),
    gq: () => view.go(),
    cpick: () => view.pick(+val), ro: () => { view.ro = !view.ro; render(); }, convdone: () => view.done(),
    upick: () => view.pickU(+val), udone: () => view.done(),
    elshow: () => { const i = $('#elkey'); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; const b = document.querySelector('[data-a="elshow"]'); if (b) b.textContent = show ? 'Ocultar clave' : 'Mostrar clave'; },
    elcopy: async () => { try { await navigator.clipboard.writeText(elKey()); toast('Clave copiada'); } catch (_) { const i = $('#elkey'); i.type = 'text'; i.select(); toast('Mantén pulsado el texto y elige Copiar'); } },
    elsave: async () => {
      ls('dj-el-key', $('#elkey').value.trim() || null); const m = $('#elMsg');
      if (!elKey()) { elList = []; settingsSheet(); return; }
      m.textContent = 'Comprobando…';
      try { await elLoadVoices(); if (!elVoice() && elList[0]) ls('dj-el-va', elList[0].id); settingsSheet(); }
      catch (e) { m.textContent = /40[13]/.test(e.message) ? 'La clave no sirve o no tiene permiso para ver voces (activa «Voices: read» al crearla).' : 'No se pudo conectar (' + e.message.slice(2) + ').'; }
    },
    elpick: () => { const [w, id] = val.split('|'); ls(w === 'A' ? 'dj-el-va' : 'dj-el-vb', id); settingsSheet(); say('こんにちは。にほんごを べんきょう しましょう。', w === 'B'); },
    eltest: async () => { const old = ls('dj-el-va'); ls('dj-el-va', val); const tmp = ls('dj-el-vb'); ls('dj-el-vb', val); try { await say('こんにちは。にほんごを べんきょう しましょう。'); } finally { ls('dj-el-va', old); ls('dj-el-vb', tmp); } },
    eldl: async () => {
      const m = $('#dlMsg'), list = allClips().filter(c => !c[1] || ls('dj-el-vb')); let n = 0, fail = 0, i = 0;
      const work = async () => { while (i < list.length) { const [t, alt] = list[i++]; try { await elClip(t, elVoice(alt)); } catch (e) { fail++; if (/40[123]|429/.test(e.message)) { i = list.length; m.textContent = 'ElevenLabs ha dicho que no (' + e.message.slice(2) + ').' + (/^el402/.test(e.message) ? ' Con el plan gratis, elige voces «predeterminada (gratis)» como 1 y 2.' : ''); return; } } n++; if (m.isConnected) m.textContent = 'Descargando… ' + n + ' de ' + list.length; } };
      await Promise.all([work(), work()]);
      if (m.isConnected && !/dicho/.test(m.textContent)) m.textContent = '¡Listo! ' + (n - fail) + ' audios en el móvil' + (fail ? ' (' + fail + ' fallaron: vuelve a pulsar)' : '') + ' · ' + (+(ls('dj-el-used') || 0)) + ' caracteres usados.';
    },
    voice: () => { ls('dj-voice', val); pickVoice(); say('こんにちは。わたしの こえは どうですか。'); settingsSheet(); },
    rate: () => { ls('dj-rate', val); say('こんにちは。にほんごを べんきょう しましょう。'); settingsSheet(); },
    romaji: () => { S.set.romaji = val; save(); settingsSheet(); },
    bossany: () => { S.set.bossAny = val === '1'; save(); settingsSheet(); render(); },
    savekey: async () => {
      tok = $('#key').value.trim(); ls('dj-key', tok || null); const m = $('#keyMsg');
      if (!tok) { m.textContent = 'Sin conectar.'; return; }
      m.textContent = 'Probando…';
      try { const r = await gh('data'); m.textContent = r.ok ? '¡Conectado! Ya se envían tus minutos.' : r.status === 401 || r.status === 403 || r.status === 404 ? 'La clave no tiene acceso a daily-score-datos.' : 'Error ' + r.status; if (r.ok) { await pullBackup(); pushBackup(); sendMinutes(); } }
      catch (_) { m.textContent = 'Sin conexión.'; }
    },
    reset: () => { if (confirm('¿Seguro? Se borra todo tu progreso de japonés.') && confirm('De verdad, ¿todo?')) { S = DEF(); save(); unsheet(); render(); } }
  };
  if (acts[a]) acts[a]();
});
document.addEventListener('change', e => {
  const el = e.target; if (!el.dataset.s) return;
  const n = parseInt(el.value, 10); if (n > 0 && n < 600) { S.set[el.dataset.s] = n; save(); render(); }
});

// ===== Arranque =====
function splash() {
  const sp = $('#splash'), r = rank(), s = curStage();
  $('#splashChips').innerHTML = [r.n, streakNow() + (streakNow() === 1 ? ' día' : ' días') + ' de racha', s.city].map(t => `<span class="pill">${esc(t)}</span>`).join('');
  $('#splashHi').textContent = S.xp ? 'おかえりなさい · bienvenido de nuevo' : 'ようこそ · bienvenido';
  const go = () => { sp.classList.add('out'); setTimeout(() => sp.remove(), 500); };
  $('#enter').onclick = go; setTimeout(go, 2200);
}
checkStreak(); render(); splash();
pullBackup().then(sendMinutes);
// Actualizaciones: busca una versión nueva al abrir y al volver a la app, y recarga sola si llega
if ('serviceWorker' in navigator) {
  const had = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.register('sw.js').then(r => { r.update(); document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update(); }); }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had || reloaded || inSession) return; reloaded = true; location.reload(); });
}
