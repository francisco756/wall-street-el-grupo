/* =====================================================================
   Wall Street, el grupo · comportamiento
   Lee los datos (datos/datos.js) y los textos (textos/es.js, textos/en.js)
   y arma: el chat que se reproduce solo, el panel del día, el análisis
   con animaciones al hacer scroll y la sección del proceso.
   ===================================================================== */
(() => {
  'use strict';

  const D = window.DATOS;
  const TX = window.TEXTOS;
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const DIAS = D.dias;
  const LAST = DIAS.length - 1;
  // ALL: los 12 días. PLAY: solo los días que se cuentan en el chat; cada uno
  // lleva en "skip" los días salteados que vienen justo antes (se muestran como ⏩).
  const ALL = DIAS.slice(1).map((d, k) => ({ si: k + 1, id: d.id }));
  const CHAT_IDS = D.diasEnChat || ALL.map(p => p.id);
  const PLAY = [];
  (() => {
    let pend = [];
    ALL.forEach(p => {
      if (CHAT_IDS.includes(p.id)) { PLAY.push({ si: p.si, id: p.id, skip: pend }); pend = []; }
      else pend.push(p.si);
    });
  })();
  const ORDER = ['sp', 'nq', 'dj', 'nv', 'fed', 'inf', 'ant', 'tar'];
  const IXS = ['sp', 'nasdaq', 'dow'];

  /* ---------------- idioma ---------------- */
  // Idioma inicial: español. Si el visitante ya eligió otro, se respeta su elección.
  let lang = 'es';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    const s = localStorage.getItem('ws-lang');
    lang = (q === 'es' || q === 'en') ? q : (s === 'es' || s === 'en') ? s : 'es';
  } catch (e) { /* sin almacenamiento: queda en español */ }
  let T = TX[lang];

  /* ---------------- utilidades ---------------- */
  const loc = () => (lang === 'es' ? 'es-AR' : 'en-US');
  const nf = dec => new Intl.NumberFormat(loc(), { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const fmtN = (v, dec = 2) => nf(dec).format(v);
  const fmtP = (c, dec = 2) => (c < 0 ? '−' : '+') + nf(dec).format(Math.abs(c)) + '%';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const rich = t => esc(t || '').replace(/\[\[(.+?)\]\]/g, (m, w) => `<span class="gl" role="button" tabindex="0" data-g="${w}">${w}</span>`);
  const plain = t => String(t || '').replace(/\[\[(.+?)\]\]/g, '$1').replace('{cierre}', '');
  const fill = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o[k] != null ? o[k] : m));
  const get = (path, o = T) => path.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  const chg = (ix, i) => (DIAS[i][ix] / DIAS[i - 1][ix] - 1) * 100;
  const total = ix => (DIAS[LAST][ix] / DIAS[0][ix] - 1) * 100;
  const dnum = id => String(Number(id));
  const fechaNum = id => fill(T.fechaNum, { d: dnum(id) });
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function h(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function av(k, s) {
    const c = D.personajes[k];
    const inner = k === 'tar'
      ? `<svg width="${Math.round(s * .52)}" height="${Math.round(s * .52)}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 5l6-3 6 3v6l-6 3-6-3z M2 5l6 3 6-3 M8 8v6"/></svg>`
      : esc(c.iniciales);
    return `<span class="av" style="width:${s}px;height:${s}px;background:${c.fondo};color:${c.letra};font-size:${Math.max(7, Math.round(s * .36))}px" aria-hidden="true">${inner}</span>`;
  }
  function bump(node) {
    if (RM || !node) return;
    node.classList.remove('bump');
    void node.offsetWidth;
    node.classList.add('bump');
  }
  function events(id) {
    const st = D.chat[id] || [];
    const tx = (T.chat && T.chat[id]) || [];
    if (st.length !== tx.length) console.warn(`[textos] El día ${id} tiene ${st.length} mensajes en datos.js y ${tx.length} en textos/${lang}.js`);
    return st.map((e, j) => Object.assign({}, e, { text: tx[j] || '' }));
  }

  /* ---------------- elementos ---------------- */
  const el = {
    chat: $('#chat'), feed: $('#feed'), feedIn: $('#feedIn'), gname: $('#gname'), gsub: $('#gsub'),
    pinned: $('#pinned'), pinTxt: $('#pinTxt'), phoneWrap: $('#phoneWrap'),
    glowN: $('#glowN'), glowR: $('#glowR'), glowG: $('#glowG'), ghost: $('#ghost'),
    panel: $('#panel'), drawerH: $('#drawerH'), dhNum: $('#dhNum'),
    pDate: $('#pDate'), pHead: $('#pHead'), pBig: $('#pBig'), pSub: $('#pSub'), pSeg: $('#pSeg'),
    pChart: $('#pChart'), pTxt: $('#pTxt'), pQue: $('#pQue'), pPor: $('#pPor'),
    pp: $('#pp'), nx: $('#nx'), tl: $('#tl'), skip: $('#skip'), pop: $('#pop')
  };

  /* ---------------- estado ---------------- */
  const S = {
    day: 0, ev: 0, revealed: 0,
    playing: false, started: false, ended: false, autoPaused: false,
    speed: 1, ix: 'sp',
    gname: '', members: [], lastWho: null,
    mode: 'intro', panelSi: 0, panelClosed: false
  };

  /* =====================================================================
     MOTOR DEL CHAT
     ===================================================================== */
  let gen = 0;
  const ABORT = {};
  function sleep(ms) {
    const g = gen;
    return new Promise((res, rej) => {
      let left = RM ? ms * .3 : ms;
      const t = setInterval(() => {
        if (g !== gen) { clearInterval(t); rej(ABORT); return; }
        if (S.playing) left -= 40 * S.speed;
        if (left <= 0) { clearInterval(t); res(); }
      }, 40);
    });
  }
  // Ritmo: "escribiendo…" según el largo del mensaje, y después tiempo para leerlo.
  const typeDur = t => clamp(450 + plain(t).length * 12, 700, 1500);
  const readDur = t => clamp(500 + plain(t).length * 32, 1100, 3600);

  async function playEv(e, d) {
    if (e.tipo === 'msg') {
      typing(e.quien); await sleep(typeDur(e.text)); typing(null);
      const node = addMsg(e, false);
      await sleep(350);
      if (e.reaccion) addReact(node, e.reaccion, false);
      await sleep(readDur(e.text));
    } else if (e.tipo === 'sistema') {
      await sleep(400); applySys(e); addSys(e, false); await sleep(readDur(e.text));
    } else if (e.tipo === 'visto') {
      typing(e.quien); await sleep(1500); typing(null); await sleep(300);
      addSeen(e, false); await sleep(1500);
    } else if (e.tipo === 'cierre') {
      typing('sp'); await sleep(typeDur(e.text || 'xxxxxxxxxxxxxxxxxx')); typing(null);
      S.revealed = d.si; addClose(e, d, false); syncCtl();
      await sleep(readDur(e.text) + 2200); // tiempo extra para mirar el panel
    }
  }
  async function playDay(k, from) {
    const d = PLAY[k];
    S.day = k;
    if (from === 0) {
      S.ev = 0;
      if (d.skip.length) { addSkip(d, false); await sleep(readDur(skipText(d)) + 1600); }
      dayStart(d, false); syncCtl(); await sleep(1000);
    }
    const evs = events(d.id);
    for (let j = from; j < evs.length; j++) {
      S.ev = j;
      await playEv(evs[j], d);
      S.ev = j + 1;
    }
    await sleep(1400);
  }
  async function runFrom(k, from) {
    const g = ++gen;
    S.ended = false;
    syncCtl();
    try {
      for (let i = k; i < PLAY.length; i++) await playDay(i, i === k ? from : 0);
      if (g === gen) finish(false);
    } catch (e) {
      if (e !== ABORT) console.error(e);
    }
  }
  function instantDay(i, upto) {
    const d = PLAY[i];
    if (d.skip.length) addSkip(d, true);
    dayStart(d, true);
    const evs = events(d.id);
    const n = Math.min(upto, evs.length);
    for (let j = 0; j < n; j++) {
      const e = evs[j];
      if (e.tipo === 'msg') { const node = addMsg(e, true); if (e.reaccion) addReact(node, e.reaccion, true); }
      else if (e.tipo === 'sistema') { applySys(e); addSys(e, true); }
      else if (e.tipo === 'visto') addSeen(e, true);
      else if (e.tipo === 'cierre') { S.revealed = d.si; addClose(e, d, true); }
    }
  }
  // Redibuja todo hasta el día k (sin incluirlo) y, si from > 0, el día k hasta el mensaje from.
  function rebuild(k, from) {
    resetChat();
    for (let i = 0; i < Math.min(k, PLAY.length); i++) instantDay(i, Infinity);
    if (k < PLAY.length && from > 0) { S.day = k; instantDay(k, from); }
    el.feed.scrollTop = el.feed.scrollHeight;
  }
  function goTo(k) {
    gen++;
    S.started = true; S.playing = true; S.autoPaused = false; S.ended = false;
    S.day = k; S.ev = 0;
    rebuild(k, 0);
    runFrom(k, 0);
  }
  function start() {
    if (S.started) return;
    goTo(0);
  }
  function next() {
    if (!S.started) { goTo(0); return; }
    if (S.ended) return;
    if (S.day < PLAY.length - 1) { goTo(S.day + 1); return; }
    gen++;
    rebuild(PLAY.length, 0);
    finish(true);
  }
  function finish(inst) {
    S.ended = true; S.playing = false;
    el.pinned.setAttribute('aria-expanded', 'true');
    if (!inst && !RM) { el.pinned.classList.remove('flash'); void el.pinned.offsetWidth; el.pinned.classList.add('flash'); }
    addSysText(T.chatUi.fijo, inst);
    if (!inst) scrollFeed();
    panelSummary(inst);
    el.skip.classList.add('hint');
    syncCtl();
  }

  /* =====================================================================
     CHAT: mensajes
     ===================================================================== */
  function nearBottom() { return el.feed.scrollHeight - el.feed.scrollTop - el.feed.clientHeight < 160; }
  function scrollFeed() {
    requestAnimationFrame(() => el.feed.scrollTo({ top: el.feed.scrollHeight, behavior: RM ? 'auto' : 'smooth' }));
  }
  function append(node, inst) {
    const stick = !inst && nearBottom();
    if (!inst) node.classList.add('anim');
    el.feedIn.append(node);
    if (stick) scrollFeed();
    return node;
  }
  function resetChat() {
    el.feedIn.innerHTML = '';
    typingEl = null;
    S.revealed = 0; S.lastWho = null;
    S.gname = T.chatUi.grupo;
    S.members = D.miembrosIniciales.slice();
    S.mode = 'intro';
    el.pinned.setAttribute('aria-expanded', 'false');
    el.skip.classList.remove('hint');
    renderHeader();
    panelIntro();
  }
  function renderHeader() {
    el.gname.textContent = S.gname;
    if (!typingEl) {
      el.gsub.classList.remove('typing');
      el.gsub.textContent = S.members.map(k => T.personajes[k].nombre).join(', ');
    }
  }
  function applySys(e) {
    if (e.entra && !S.members.includes(e.entra)) S.members.push(e.entra);
    if (e.nombre) S.gname = e.nombre;
  }
  function dayStart(d, inst) {
    append(h('div', 'm-date', esc(T.dias[d.id].fecha)), inst);
    S.lastWho = null;
    panelDay(d);
  }
  function whoLine(k) {
    return `<div class="who" style="color:${D.personajes[k].nombre}">${esc(T.personajes[k].nombre)}</div>`;
  }
  function addMsg(e, inst) {
    const cont = S.lastWho === e.quien;
    const node = h('div', 'm' + (cont ? ' cont' : ''), `${av(e.quien, 26)}<div class="bub">${cont ? '' : whoLine(e.quien)}<div>${rich(e.text)}</div></div>`);
    S.lastWho = e.quien;
    return append(node, inst);
  }
  function addReact(node, r, inst) {
    const stick = !inst && nearBottom();
    node.querySelector('.bub').append(h('span', 'react' + (inst ? '' : ' bump'), `${esc(r[0])} <b>${r[1]}</b>`));
    node.classList.add('has-r');
    if (stick) scrollFeed();
  }
  function addSys(e, inst) {
    append(h('div', 'm-sys', esc(e.text)), inst);
    S.lastWho = null;
    renderHeader();
    if (e.nombre && !inst) bump(el.gname);
  }
  function addSysText(text, inst) {
    append(h('div', 'm-sys', esc(text)), inst);
    S.lastWho = null;
    if (inst) el.feed.scrollTop = el.feed.scrollHeight;
  }
  function addSeen(e, inst) {
    append(h('div', 'm-seen', `${av(e.quien, 15)}${esc(fill(T.chatUi.visto, { n: T.personajes[e.quien].nombre }))}`), inst);
    S.lastWho = null;
  }
  function splitClose(t) {
    t = t || '{cierre}';
    const i = t.indexOf('{cierre}');
    if (i < 0) return ['', t];
    return [t.slice(0, i).trim(), t.slice(i + 8).replace(/^[\s.·:,—-]+/, '').trim()];
  }
  function addClose(e, d, inst) {
    const c = chg('sp', d.si);
    const dn = c < 0;
    const [antes, despues] = splitClose(e.text);
    const cont = S.lastWho === 'sp';
    const node = h('div', 'm' + (cont ? ' cont' : ''),
      `${av('sp', 26)}<div class="bub">${cont ? '' : whoLine('sp')}` +
      (antes ? `<div>${rich(antes)}</div>` : '') +
      `<div class="tick"><span aria-hidden="true">📊</span><span class="n">${fmtN(DIAS[d.si].sp)}</span><span class="chip ${dn ? 'dn' : 'up'}">${fmtP(c, 1)}</span></div>` +
      (despues ? `<div>${rich(despues)}</div>` : '') + `</div>`);
    S.lastWho = 'sp';
    append(node, inst);
    panelClose(d, inst, inst ? null : d.si - 1);
    if (!inst) fx(e.efecto, node.querySelector('.chip'));
  }

  // Salto (⏩): resume los días que no se cuentan completos en el chat
  function skipText(d) {
    const first = DIAS[d.skip[0]].id;
    return (T.saltos && T.saltos[first]) || '';
  }
  function addSkip(d, inst) {
    const a = d.skip[0], b = d.skip[d.skip.length - 1];
    const idA = DIAS[a].id, idB = DIAS[b].id;
    const c = (DIAS[b].sp / DIAS[a - 1].sp - 1) * 100;
    const label = a === b ? T.dias[idA].corta : `${T.dias[idA].corta} → ${T.dias[idB].corta}`;
    const text = skipText(d);
    append(h('div', 'm-skip',
      `<div class="sk-h"><span>⏩ ${esc(label)}</span><span class="chip ${c < 0 ? 'dn' : 'up'}">S&amp;P ${fmtP(c, 2)}</span></div>` +
      (text ? `<div class="sk-t">${rich(text)}</div>` : '')), inst);
    S.lastWho = null;
    const prev = S.revealed;
    S.revealed = b;
    panelDay({ id: idB, si: b });
    panelClose({ id: idB, si: b }, inst, inst ? null : prev);
    if (!inst) syncCtl();
  }

  let typingEl = null;
  function typing(k) {
    if (typingEl) { typingEl.remove(); typingEl = null; }
    if (k) {
      const stick = nearBottom();
      typingEl = h('div', 'm m-typing', `${av(k, 26)}<div class="bub"><span class="dots"><i></i><i></i><i></i></span></div>`);
      el.feedIn.append(typingEl);
      if (stick) scrollFeed();
      el.gsub.classList.add('typing');
      el.gsub.textContent = fill(T.chatUi.escribiendo, { n: T.personajes[k].nombre });
    } else {
      renderHeader();
    }
  }

  /* efectos: temblor del 20/11 y festejo del 23/11 */
  function fx(kind, anchor) {
    if (RM || !kind) return;
    if (kind === 'temblor') {
      el.phoneWrap.classList.remove('shaking');
      void el.phoneWrap.offsetWidth;
      el.phoneWrap.classList.add('shaking');
      setTimeout(() => el.phoneWrap.classList.remove('shaking'), 700);
    }
    if (kind === 'festejo' && anchor) {
      const go = () => {
        const sr = el.chat.getBoundingClientRect(), r = anchor.getBoundingClientRect();
        burst(r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2, ['#4FD69C', '#FFD84D', '#FFFFFF', '#8FB4FF']);
      };
      go(); setTimeout(go, 260);
    }
  }
  function burst(x, y, colors) {
    for (let i = 0; i < 18; i++) {
      const p = h('i', 'sparkle');
      const a = Math.random() * Math.PI * 2, dist = 36 + Math.random() * 60;
      p.style.left = x + 'px'; p.style.top = y + 'px';
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', Math.cos(a) * dist + 'px');
      p.style.setProperty('--dy', Math.sin(a) * dist + 'px');
      p.style.animationDelay = (Math.random() * .15) + 's';
      el.chat.append(p);
      setTimeout(() => p.remove(), 1500);
    }
  }

  /* =====================================================================
     PANEL DEL DÍA
     ===================================================================== */
  function mood(c) {
    const a = Math.abs(c);
    el.glowR.style.opacity = c < 0 ? Math.min(1, a / 3.6) : 0;
    el.glowG.style.opacity = c > 0 ? Math.min(1, a / 3.6) : 0;
    el.glowN.style.opacity = Math.max(.2, 1 - a / 2.2);
  }
  function ghost(c) {
    if (c == null) { el.ghost.classList.remove('on'); return; }
    el.ghost.textContent = fmtP(c, 1);
    el.ghost.className = 'ghost on ' + (c < 0 ? 'dn' : 'up');
  }
  function setTxt(que, por, intro) {
    el.pQue.innerHTML = rich(que);
    el.pPor.innerHTML = rich(por);
    el.pTxt.classList.toggle('intro', !!intro);
    el.pTxt.classList.remove('off');
  }
  function panelIntro() {
    S.mode = 'intro'; S.panelSi = 0; S.panelClosed = false;
    el.pDate.className = 'p-date';
    el.pDate.textContent = T.panel.inicioFecha;
    el.pHead.textContent = T.panel.inicioTitular;
    showNum(true);
    setTxt(T.panel.inicioTexto, T.panel.inicioTexto2, true);
    drawChart(null);
    mood(0); ghost(null);
  }
  function panelDay(d) {
    S.mode = 'day'; S.panelSi = d.si; S.panelClosed = false;
    el.pDate.className = 'p-date';
    el.pDate.textContent = fill(T.panel.dia, { fecha: T.dias[d.id].fecha, n: d.si });
    el.pHead.textContent = T.dias[d.id].titular;
    showNum(true);
    el.pTxt.classList.add('off');
    drawChart(null);
    mood(0); ghost(null);
  }
  // animFrom: desde qué día se anima la línea (null = sin animación)
  function panelClose(d, inst, animFrom) {
    S.panelClosed = true;
    const c = chg('sp', d.si);
    el.pDate.className = 'p-date ' + (c < 0 ? 'dn' : 'up');
    showNum(inst);
    setTxt(T.dias[d.id].que, T.dias[d.id].porque, false);
    drawChart(animFrom);
    mood(c); ghost(c);
  }
  function panelSummary(inst) {
    S.mode = 'summary';
    const c = total('sp');
    el.pDate.className = 'p-date dn';
    el.pDate.textContent = T.panel.resumenFecha;
    el.pHead.textContent = T.panel.resumenTitular;
    showNum(inst);
    setTxt(T.resumen[0], T.resumen[1], false);
    drawChart(null);
    mood(c); ghost(c);
  }
  // Número grande del panel según el modo y el índice elegido
  function showNum(inst) {
    const ix = S.ix, name = T.indices[ix];
    if (S.mode === 'intro') {
      el.pBig.className = 'p-big';
      el.pBig.textContent = fmtN(DIAS[0][ix]);
      el.pSub.textContent = fill(T.panel.inicioSub, { ix: name });
      el.dhNum.className = 'dh-num'; el.dhNum.textContent = '';
      return;
    }
    if (S.mode === 'day' && !S.panelClosed) {
      el.pBig.className = 'p-big wait'; el.pBig.textContent = '—';
      el.pSub.textContent = name;
      el.dhNum.className = 'dh-num'; el.dhNum.textContent = '…';
      return;
    }
    const si = S.mode === 'summary' ? LAST : S.panelSi;
    const c = S.mode === 'summary' ? total(ix) : chg(ix, si);
    const ap = S.mode === 'day' && ix === 'nasdaq' && DIAS[si].nasdaqAprox;
    el.pSub.textContent = `${name} · ${ap ? '≈ ' : ''}${fmtN(DIAS[si][ix])}`;
    countTo(el.pBig, c, inst, ap ? '≈ ' : '');
    el.dhNum.className = 'dh-num ' + (c < 0 ? 'dn' : 'up');
    el.dhNum.textContent = (ap ? '≈ ' : '') + fmtP(c, 2);
  }
  function countTo(node, c, inst, pre) {
    node.className = 'p-big ' + (c < 0 ? 'dn' : 'up');
    const out = v => pre + fmtP(v, 2);
    if (inst || RM) { node.textContent = out(c); return; }
    const t0 = performance.now(), dur = 900;
    const step = t => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      node.textContent = out(k < 1 ? c * e : c);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  // Mini gráfico del panel: se dibuja hasta el día revelado
  function drawChart(animFrom) {
    const W = 440, H = 170, pl = 8, pr = 10, pt = 22, pb = 26;
    const vals = DIAS.map(d => d[S.ix]);
    const mn = Math.min(...vals), mx = Math.max(...vals), span = mx - mn;
    const lo = mn - span * .1, hi = mx + span * .1;
    const x = i => pl + i * (W - pl - pr) / LAST;
    const y = v => pt + (hi - v) / (hi - lo) * (H - pt - pb);
    const n = S.revealed;
    const cur = S.mode === 'day' ? S.panelSi : (S.mode === 'summary' ? LAST : 0);
    let s = `<line x1="${pl}" x2="${W - pr}" y1="${y(vals[0])}" y2="${y(vals[0])}" stroke="rgba(255,255,255,.18)" stroke-dasharray="2 4"/>`;
    s += `<text x="${W - pr}" y="${y(vals[0]) - 7}" text-anchor="end" class="c-lbl">${esc(T.panel.base)} ${fmtN(vals[0], 0)}</text>`;
    DIAS.forEach((d, i) => {
      s += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" class="c-ax${i === cur ? ' cur' : ''}${i > n && i !== cur ? ' fut' : ''}">${dnum(d.id)}</text>`;
    });
    const anim = animFrom != null && animFrom < n && !RM;
    const upto = anim ? animFrom : n;
    if (upto >= 1) s += `<polyline class="c-line" points="${vals.slice(0, upto + 1).map((v, i) => `${x(i)},${y(v)}`).join(' ')}"/>`;
    if (anim) s += `<path class="c-line draw" pathLength="1" d="M${vals.slice(upto, n + 1).map((v, i) => `${x(upto + i)} ${y(v)}`).join(' L')}"/>`;
    s += `<circle cx="${x(0)}" cy="${y(vals[0])}" r="2.6" class="c-dot base"/>`;
    for (let i = 1; i <= n; i++) {
      const dn = vals[i] < vals[i - 1];
      const ap = S.ix === 'nasdaq' && DIAS[i].nasdaqAprox;
      const last = i === n;
      const fresh = anim && i > upto;
      if (last && S.mode !== 'intro') s += `<circle cx="${x(i)}" cy="${y(vals[i])}" r="5" opacity=".35" class="c-pulse${fresh ? ' fadein' : ''}" fill="${dn ? '#FF6B6B' : '#4FD69C'}"/>`;
      s += `<circle cx="${x(i)}" cy="${y(vals[i])}" r="${last ? 4.2 : 2.6}" class="c-dot ${dn ? 'dn' : 'up'}${ap ? ' ap' : ''}${fresh ? ' fadein' : ''}"/>`;
      if (ap) s += `<text x="${x(i)}" y="${y(vals[i]) + 16}" text-anchor="middle" class="c-lbl">≈</text>`;
    }
    el.pChart.innerHTML = s;
  }

  /* =====================================================================
     CONTROLES
     ===================================================================== */
  const ICON = {
    pause: '<svg width="13" height="13" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="1.5" y="1" width="3" height="10" rx="1"/><rect x="7.5" y="1" width="3" height="10" rx="1"/></svg>',
    play: '<svg width="13" height="13" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z"/></svg>',
    replay: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.6-3.7"/><path d="M3 2.5v2.8h2.8"/></svg>'
  };
  function buildTimeline() {
    el.tl.innerHTML = ALL.map(p => `<button type="button" data-si="${p.si}" aria-label="${esc(fill(T.ctl.dia, { fecha: T.dias[p.id].fecha }))}">${dnum(p.id)}</button>`).join('');
  }
  function syncCtl() {
    $('#phIntro').hidden = S.started;
    const playingNow = S.playing && S.started && !S.ended;
    el.pp.innerHTML = S.ended ? ICON.replay : (playingNow ? ICON.pause : ICON.play);
    el.pp.setAttribute('aria-label', S.ended ? T.ctl.repetir : (playingNow ? T.ctl.pausa : T.ctl.play));
    $$('#spd button').forEach(b => b.classList.toggle('on', Number(b.dataset.spd) === S.speed));
    el.nx.style.visibility = S.ended ? 'hidden' : 'visible';
    const cur = S.started && !S.ended ? PLAY[S.day].si : -1;
    $$('#tl button').forEach(b => {
      const si = Number(b.dataset.si);
      b.className = '';
      if (!PLAY.some(p => p.si === si)) b.classList.add('sk');
      if (si <= S.revealed) b.classList.add(chg('sp', si) < 0 ? 'dn' : 'up');
      if (si === cur) {
        b.classList.add('cur');
        const tl = el.tl, left = b.offsetLeft - tl.offsetLeft - tl.clientWidth / 2 + b.offsetWidth / 2;
        if (tl.scrollWidth > tl.clientWidth) tl.scrollTo({ left, behavior: RM ? 'auto' : 'smooth' });
      }
    });
  }
  el.pp.addEventListener('click', () => {
    if (!S.started) { start(); return; }
    if (S.ended) { goTo(0); return; }
    S.playing = !S.playing; S.autoPaused = false;
    syncCtl();
  });
  $$('#spd button').forEach(b => b.addEventListener('click', () => { S.speed = Number(b.dataset.spd); syncCtl(); }));
  el.nx.addEventListener('click', next);
  el.tl.addEventListener('click', e => {
    const b = e.target.closest('button[data-si]');
    if (!b) return;
    // Un día salteado lleva al día del chat que lo resume (el siguiente)
    const si = Number(b.dataset.si);
    const k = PLAY.findIndex(p => p.si === si || p.skip.includes(si));
    if (k >= 0) goTo(k);
  });
  el.pSeg.addEventListener('click', e => {
    const b = e.target.closest('button[data-ix]');
    if (!b) return;
    S.ix = b.dataset.ix;
    $$('#pSeg button').forEach(x => x.classList.toggle('on', x === b));
    showNum(true);
    drawChart(null);
  });
  el.pinned.addEventListener('click', () => {
    el.pinned.setAttribute('aria-expanded', el.pinned.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
  });
  el.drawerH.addEventListener('click', () => {
    const open = el.panel.classList.toggle('open');
    el.drawerH.setAttribute('aria-expanded', String(open));
  });
  function openChat() {
    el.chat.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
    setTimeout(start, RM ? 0 : 700);
  }
  $('#abrir').addEventListener('click', openChat);
  $('#phIntroBtn').addEventListener('click', start);
  $('#heroPhone').addEventListener('click', openChat);
  $('#heroPhone').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openChat(); } });

  // Arranca solo cuando el chat entra en pantalla; se pausa si salís y sigue si volvés.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      entries.forEach(en => {
        const r = en.intersectionRatio;
        document.body.classList.toggle('en-chat', r >= .55);
        if (r >= .55) {
          if (!S.started) start();
          else if (S.autoPaused && !S.ended) { S.playing = true; S.autoPaused = false; syncCtl(); }
        } else if (r < .15 && S.playing && !S.ended) {
          S.playing = false; S.autoPaused = true; syncCtl();
        }
      });
    }, { threshold: [0, .15, .55] }).observe(el.chat);
  }

  /* =====================================================================
     GLOSARIO
     ===================================================================== */
  function openGloss(g) {
    const term = g.dataset.g, def = T.glosario[term];
    if (!def) return;
    const r = g.getBoundingClientRect();
    el.pop.innerHTML = `<b>${esc(term.charAt(0).toUpperCase() + term.slice(1))}:</b> ${esc(def)}`;
    el.pop.hidden = false;
    const pw = el.pop.offsetWidth, ph = el.pop.offsetHeight;
    let left = r.left + window.scrollX + r.width / 2 - pw / 2;
    left = clamp(left, 8 + window.scrollX, window.scrollX + document.documentElement.clientWidth - pw - 8);
    let top = r.bottom + window.scrollY + 8;
    if (r.bottom + ph + 16 > window.innerHeight) top = r.top + window.scrollY - ph - 8;
    el.pop.style.left = left + 'px';
    el.pop.style.top = top + 'px';
  }
  const closeGloss = () => { el.pop.hidden = true; };
  document.addEventListener('click', e => {
    const g = e.target.closest('.gl');
    if (g) openGloss(g); else if (!e.target.closest('#pop')) closeGloss();
  });
  document.addEventListener('keydown', e => {
    const g = e.target.closest && e.target.closest('.gl');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openGloss(g); }
    if (e.key === 'Escape') closeGloss();
  });
  el.feed.addEventListener('scroll', closeGloss, { passive: true });
  window.addEventListener('resize', closeGloss);

  /* =====================================================================
     PORTADA
     ===================================================================== */
  function renderHero() {
    $('#brand').innerHTML = `${esc(T.marca1)} <span>${esc(T.marca2)}</span>`;
    $('#heroT').innerHTML = `${esc(T.hero.titulo1)}<span>${esc(T.hero.titulo2)}</span>`;
    $('#cast').innerHTML = ORDER.map(k => `<li>${av(k, 32)}<span>${esc(T.personajes[k].nombre)}<small>${esc(T.personajes[k].rol)}</small></span></li>`).join('');
    const items = ALL.map(p => {
      const c = chg('sp', p.si);
      return `<span class="ti"><b>${esc(fechaNum(p.id))}</b>S&amp;P ${fmtN(DIAS[p.si].sp)} <span class="${c < 0 ? 'dn' : 'up'}">${c < 0 ? '▼' : '▲'} ${nf(2).format(Math.abs(c))}%</span></span>`;
    }).join('');
    $('#tape').innerHTML = items + items;
    $('#heroPhone').setAttribute('aria-label', T.hero.abrirTel);
    updateClock();
    fillNotifs();
  }

  /* iPhone de la portada: barra de estado, fondo y notificaciones del grupo */
  const STATUS_ICONS =
    '<svg width="17" height="11" viewBox="0 0 17 11" fill="#fff"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg>' +
    '<svg width="15" height="11" viewBox="0 0 15 11" fill="#fff"><path d="M7.5 2.3c2.3 0 4.4.9 5.9 2.4l1.2-1.2A10 10 0 0 0 7.5.6 10 10 0 0 0 .4 3.5l1.2 1.2c1.5-1.5 3.6-2.4 5.9-2.4zm0 3.3c1.4 0 2.6.5 3.6 1.4l1.2-1.2a6.8 6.8 0 0 0-9.6 0L3.9 7c1-.9 2.2-1.4 3.6-1.4zm0 3.3c.5 0 1 .2 1.4.6L7.5 11 6.1 9.5c.4-.4.9-.6 1.4-.6z"/></svg>' +
    '<svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x=".5" y=".5" width="21" height="11" rx="3.2" stroke="#fff" stroke-opacity=".45"/><rect x="2" y="2" width="15.5" height="8" rx="1.8" fill="#fff"/><path d="M23 4.2v3.6c.8-.3 1.3-1 1.3-1.8S23.8 4.5 23 4.2z" fill="#fff" fill-opacity=".45"/></svg>';
  $$('.ip-icons').forEach(n => { n.innerHTML = STATUS_ICONS; });

  (function drawLockArt() {
    const v = DIAS.map(d => d.sp), mn = Math.min(...v), mx = Math.max(...v);
    const x = i => i * 300 / LAST, y = val => 40 + (mx - val) / (mx - mn) * 130;
    const pts = v.map((val, i) => `${x(i)},${y(val)}`).join(' ');
    $('#lockArt').innerHTML =
      `<polygon points="0,200 ${pts} 300,200" fill="rgba(143,180,255,.06)"/>` +
      `<polyline points="${pts}" fill="none" stroke="rgba(143,180,255,.38)" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`;
  })();

  // Fecha y hora reales del momento, como en un teléfono de verdad
  function clockText(d) {
    const p = new Intl.DateTimeFormat(loc(), { hour: 'numeric', minute: '2-digit', hour12: lang !== 'es' }).formatToParts(d);
    const part = t => (p.find(x => x.type === t) || {}).value || '';
    return `${part('hour')}:${part('minute')}`;
  }
  function updateClock() {
    const now = new Date();
    const t = clockText(now);
    $$('.ip-time').forEach(n => { n.textContent = t; });
    $('#lockTime').textContent = t;
    $('#lockDate').textContent = new Intl.DateTimeFormat(loc(), { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  }
  setInterval(updateClock, 15000);

  const NT = D.notificaciones || [];
  const appIcon = s => `<svg width="${s}" height="${s}" viewBox="0 0 20 20" fill="none" stroke="#C9D0DC" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15l4-5 3 3 6-8"/></svg>`;
  let ntIdx = 0, ntTimer = null;
  function notifHTML(id, j) {
    const e = events(id)[j];
    if (!e) return '';
    let who = e.quien, text = e.text;
    if (e.tipo === 'cierre') {
      who = 'sp';
      const si = DIAS.findIndex(d => d.id === id);
      const [a, b] = splitClose(e.text);
      text = [a, `📊 ${fmtN(DIAS[si].sp)} (${fmtP(chg('sp', si), 1)})`, b].filter(Boolean).join(' ');
    }
    const sys = e.tipo === 'sistema';
    const name = sys ? T.chatUi.grupo : T.personajes[who].nombre;
    const avatar = sys ? `<span class="av nt-gav" aria-hidden="true">${appIcon(16)}</span>` : av(who, 34);
    return `<div class="nt-av">${avatar}<span class="nt-badge">${appIcon(9)}</span></div>` +
      `<div class="nt-b"><div class="nt-h"><b>${esc(name)}</b><span class="nt-ago"></span></div><div class="nt-x">${esc(plain(text))}</div></div>`;
  }
  function pushNotif(animate) {
    if (!NT.length) return;
    const [id, j] = NT[ntIdx % NT.length];
    ntIdx++;
    const box = $('#notifs');
    box.prepend(h('div', 'nt' + (animate ? ' nt-in' : ''), notifHTML(id, j)));
    while (box.children.length > 4) box.lastElementChild.remove();
    $$('.nt-ago', box).forEach((s, i) => { s.textContent = i === 0 ? T.hero.ahora : fill(T.hero.hace, { n: [2, 5, 9][i - 1] || 12 }); });
  }
  function fillNotifs() {
    $('#notifs').innerHTML = '';
    ntIdx = 0;
    for (let i = 0; i < 3; i++) pushNotif(false);
  }
  function heroPlay(on) {
    if (on && !ntTimer && !RM) ntTimer = setInterval(() => { if (!document.hidden) pushNotif(true); }, 2800);
    if (!on && ntTimer) { clearInterval(ntTimer); ntTimer = null; }
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(en => heroPlay(en[0].isIntersecting), { threshold: .15 }).observe($('#inicio'));
  } else heroPlay(true);

  /* =====================================================================
     ANÁLISIS
     ===================================================================== */
  const revealed = new Set();
  let revealIO = null;
  function watchEl(n) {
    if (RM || revealed.has(n.dataset.rv)) { n.classList.add('in'); return; }
    if (revealIO) revealIO.observe(n); else n.classList.add('in');
  }
  function watch(root) { $$('[data-rv]', root).forEach(n => watchEl(n)); }
  if ('IntersectionObserver' in window) {
    revealIO = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const n = en.target;
        n.classList.add('in');
        revealed.add(n.dataset.rv);
        revealIO.unobserve(n);
        if (n.dataset.count != null) countStat(n);
        $$('[data-count]', n).forEach(countStat);
      });
    }, { threshold: .22, rootMargin: '0px 0px -8% 0px' });
    // Solo si se pueden revelar, las secciones arrancan escondidas (ver estilos.css)
    if (!RM) document.documentElement.classList.add('rv-on');
  }

  function peakTrough(ix) {
    const v = DIAS.map(d => d[ix]);
    let pk = 0;
    v.forEach((x, i) => { if (x > v[pk]) pk = i; });
    let tr = pk;
    for (let i = pk; i < v.length; i++) if (v[i] < v[tr]) tr = i;
    return { pk, tr, pct: (v[tr] / v[pk] - 1) * 100 };
  }
  function computeStats() {
    const ch = ALL.map(p => chg('sp', p.si));
    let worst = 0, best = 0;
    ch.forEach((c, k) => { if (c < ch[worst]) worst = k; if (c > ch[best]) best = k; });
    let run = 0, bestRun = 0, runEnd = 0;
    ch.forEach((c, k) => { if (c < 0) { run++; if (run > bestRun) { bestRun = run; runEnd = k; } } else run = 0; });
    const runStart = runEnd - bestRun + 1;
    const pt = peakTrough('sp');
    return [
      { v: pt.pct, f: 'p1', cls: 'dn', t: fill(T.ana.stats[0], { a: fechaNum(DIAS[pt.pk].id), b: fechaNum(DIAS[pt.tr].id) }) },
      { v: ch[worst], f: 'p1', cls: 'dn', t: fill(T.ana.stats[1], { a: T.dias[ALL[worst].id].corta }) },
      { v: ch[best], f: 'p1', cls: 'up', t: fill(T.ana.stats[2], { a: T.dias[ALL[best].id].corta }) },
      { v: bestRun, f: 'int', cls: '', t: fill(T.ana.stats[3], { a: fechaNum(ALL[runStart].id), b: fechaNum(ALL[runEnd].id) }) }
    ];
  }
  const fmtStat = (v, f) => (f === 'int' ? String(Math.round(v)) : fmtP(v, 1));
  function countStat(n) {
    const target = Number(n.dataset.count), f = n.dataset.fmt;
    if (RM || n.dataset.done) { n.textContent = fmtStat(target, f); return; }
    n.dataset.done = '1';
    const t0 = performance.now(), dur = 1100;
    const step = t => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      n.textContent = fmtStat(k < 1 ? target * e : target, f);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function renderStats() {
    $('#stats').innerHTML = computeStats().map((s, i) =>
      `<div class="stat" data-rv="stat-${i}"><div class="stat-v ${s.cls}" data-count="${s.v}" data-fmt="${s.f}">${fmtStat(s.v, s.f)}</div><p class="stat-t">${esc(s.t)}</p></div>`).join('');
    watch($('#stats'));
  }

  function drawIdx() {
    const W = 720, H = 340, pl = 34, pr = 140, pt = 26, pb = 30;
    const norm = ix => DIAS.map(d => d[ix] / DIAS[0][ix] * 100);
    const series = ['dow', 'sp', 'nasdaq'].map(ix => ({ ix, v: norm(ix) }));
    const all = series.flatMap(s => s.v);
    const lo = Math.floor(Math.min(...all) - 1), hi = Math.ceil(Math.max(...all) + 1);
    const x = i => pl + i * (W - pl - pr) / LAST;
    const y = v => pt + (hi - v) / (hi - lo) * (H - pt - pb);
    const pk = peakTrough('sp');
    let s = `<rect x="${x(pk.pk)}" y="${pt - 18}" width="${x(pk.tr) - x(pk.pk)}" height="${H - pt - pb + 18}" class="i-band"/>`;
    s += `<text x="${(x(pk.pk) + x(pk.tr)) / 2}" y="${pt - 5}" text-anchor="middle" class="i-lbl">${esc(T.ana.b1.banda)}</text>`;
    for (let v = Math.ceil(lo / 2) * 2; v <= hi; v += 2) {
      s += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" class="i-grid${v === 100 ? ' base' : ''}"/>`;
      s += `<text x="${pl - 8}" y="${y(v) + 4}" text-anchor="end" class="i-ax">${v}</text>`;
    }
    DIAS.forEach((d, i) => { s += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" class="i-ax">${dnum(d.id)}</text>`; });
    series.forEach((se, k) => {
      s += `<path class="i-line" pathLength="1" style="stroke:${D.indices[se.ix].color};animation-delay:${.15 + k * .3}s" d="M${se.v.map((v, i) => `${x(i)} ${y(v)}`).join(' L')}"/>`;
    });
    const ai = DIAS.findIndex(d => d.nasdaqAprox);
    if (ai > 0) s += `<circle cx="${x(ai)}" cy="${y(norm('nasdaq')[ai])}" r="3.6" class="i-ap"/>`;
    const labels = series.map(se => ({ ix: se.ix, y: y(se.v[LAST]), txt: `${T.indices[se.ix]} ${fmtP(se.v[LAST] - 100, 1)}` })).sort((a, b) => a.y - b.y);
    for (let i = 1; i < labels.length; i++) if (labels[i].y - labels[i - 1].y < 17) labels[i].y = labels[i - 1].y + 17;
    labels.forEach(l => { s += `<text x="${x(LAST) + 12}" y="${l.y + 4}" class="i-end" style="fill:${D.indices[l.ix].color}">${esc(l.txt)}</text>`; });
    series.forEach(se => { s += `<circle cx="${x(LAST)}" cy="${y(se.v[LAST])}" r="3.6" class="i-dot" style="fill:${D.indices[se.ix].color}"/>`; });
    $('#idxChart').innerHTML = s;

    $('#idxLegend').innerHTML = ['nasdaq', 'sp', 'dow'].map(ix => {
      const p = peakTrough(ix);
      return `<div class="lg" style="--c:${D.indices[ix].color}"><b>${esc(T.indices[ix])}</b><span>${esc(T.ana.b1.periodo)}: <em>${fmtP(total(ix), 1)}</em><br>${esc(T.ana.b1.pico)}: <em>${fmtP(p.pct, 1)}</em></span></div>`;
    }).join('');
    watchEl($('#blkIdx'));
  }

  function hexA(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }
  function renderMotores() {
    $('#motores').innerHTML = D.motores.map((m, i) => {
      const t = T.ana.motores[i], c = D.personajes[m.quien].nombre;
      return `<div class="mot" data-rv="mot-${i}" style="--c:${c};--cg:${hexA(c, .16)};transition-delay:${(i % 2) * .12}s">
        <span class="mot-glow" aria-hidden="true"></span>
        <div class="mot-h">${av(m.quien, 36)}<h4>${esc(t.titulo)}</h4></div>
        <p>${rich(t.texto)}</p>
        <div class="mot-days">${ALL.map(p => `<span class="${m.dias.includes(p.id) ? 'on' : ''}">${dnum(p.id)}</span>`).join('')}</div>
      </div>`;
    }).join('');
    watch($('#motores'));
  }
  function renderLecciones() {
    $('#lecciones').innerHTML = T.ana.lecciones.map((l, i) =>
      `<li class="lec" data-rv="lec-${i}"><span class="lec-n">0${i + 1}</span><div><h4>${rich(l.titulo)}</h4><p>${rich(l.texto)}</p></div></li>`).join('');
    watch($('#lecciones'));
  }

  /* =====================================================================
     CÓMO LO HICE CON CLAUDE · FUENTES
     ===================================================================== */
  function renderProceso() {
    $('#draft').hidden = !T.proc.borrador;
    $('#steps').innerHTML = T.proc.pasos.map((p, i) =>
      `<li class="step" data-rv="step-${i}"><span class="step-n">0${i + 1}</span><h4>${esc(p.titulo)}</h4><p>${rich(p.texto)}</p>` +
      (p.img ? `<figure><img src="img/${esc(p.img)}" alt="${esc(p.pie || '')}" loading="lazy" onerror="this.closest('figure').remove()"><figcaption>${esc(p.pie || '')}</figcaption></figure>` : '') +
      `</li>`).join('');
    watch($('#steps'));
  }
  function renderFuentes() {
    $('#fuentesList').innerHTML = T.fuentes.grupos.map(g =>
      `<div class="src-g"><b>${esc(g.medio)}</b><div>${esc(g.tema)}<br>${g.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.t)}</a>`).join(' ')}</div></div>`).join('');
  }

  /* =====================================================================
     SCROLL: inclinación 3D del gráfico y línea del proceso
     ===================================================================== */
  const progEls = $$('[data-progress]');
  const stepsWrap = $('#stepsWrap'), stepsFill = $('#stepsFill');
  let ticking = false;
  function onScroll() {
    ticking = false;
    const vh = window.innerHeight;
    progEls.forEach(n => {
      const r = n.getBoundingClientRect();
      const p = RM ? 1 : clamp((vh - r.top) / (vh * .62), 0, 1);
      n.style.setProperty('--p', p.toFixed(3));
    });
    const sw = stepsWrap.getBoundingClientRect();
    const p2 = RM ? 1 : clamp((vh * .62 - sw.top) / sw.height, 0, 1);
    stepsFill.style.setProperty('--p', p2.toFixed(3));
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);

  /* =====================================================================
     IDIOMA
     ===================================================================== */
  function applyLang() {
    T = TX[lang];
    document.documentElement.lang = lang;
    document.title = T.meta.titulo;
    const md = $('meta[name="description"]');
    if (md) md.setAttribute('content', T.meta.descripcion);
    $$('[data-t]').forEach(n => { const v = get(n.dataset.t); if (typeof v === 'string') n.textContent = v; });
    $$('.lang button').forEach(b => {
      b.classList.toggle('on', b.dataset.lang === lang);
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    $$('#pSeg button').forEach(b => b.classList.toggle('on', b.dataset.ix === S.ix));
    el.pinTxt.innerHTML = `${esc(T.resumen[0])}<em>${esc(T.resumen[1])}</em>`;
    renderHero();
    buildTimeline();
    renderStats();
    drawIdx();
    renderMotores();
    renderLecciones();
    renderProceso();
    renderFuentes();
    try { localStorage.setItem('ws-lang', lang); } catch (e) { /* nada */ }
  }
  function setLang(l) {
    if (l === lang || !TX[l]) return;
    closeGloss();
    const k = S.day, f = S.ev, wasPlaying = S.playing, ended = S.ended, started = S.started;
    gen++;
    lang = l;
    try {
      const u = new URL(location.href);
      if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); history.replaceState(null, '', u.pathname + u.search + u.hash); }
    } catch (e) { /* nada */ }
    applyLang();
    if (!started) { resetChat(); syncCtl(); return; }
    if (ended) { rebuild(PLAY.length, 0); finish(true); return; }
    rebuild(k, f);
    S.playing = wasPlaying;
    runFrom(k, f);
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------------- arranque ---------------- */
  applyLang();
  resetChat();
  syncCtl();
  onScroll();
})();
