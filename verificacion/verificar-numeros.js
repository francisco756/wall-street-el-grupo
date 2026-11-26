/* =====================================================================
   Verificación de números
   Compara los datos y los textos de la página con la tabla del brief.
   Uso:  node verificacion/verificar-numeros.js
   ===================================================================== */
const fs = require('fs');
const path = require('path');

const SITIO = path.join(__dirname, '..', 'sitio');
global.window = {};
for (const f of ['datos/datos.js', 'textos/es.js', 'textos/en.js']) {
  eval(fs.readFileSync(path.join(SITIO, f), 'utf8'));
}
const D = window.DATOS, ES = window.TEXTOS.es, EN = window.TEXTOS.en;

let ok = 0, fallas = 0;
const bien = msg => { ok++; };
const mal = msg => { fallas++; console.log('  ✗ ' + msg); };
const titulo = t => console.log('\n' + t);

/* ---------- 1. Tabla del brief (sección 8), copiada tal cual ---------- */
// [día, S&P, var%, Nasdaq, var%, Dow, var%]
const TABLA = [
  ['09', 7549.94, null, 25253.13, null, 52389.75, null],
  ['10', 7520.93, -0.38, 25065.87, -0.74, 52231.89, -0.30],
  ['11', 7619.38, 1.31, 25466.19, 1.60, 52486.49, 0.49],
  ['12', 7592.40, -0.35, 25366.09, -0.39, 52297.09, -0.36],
  ['13', 7561.67, -0.40, 25136.27, -0.91, 52347.55, 0.10],
  ['16', 7416.59, -1.92, 24510, -2.49, 51608.17, -1.41],
  ['17', 7340.53, -1.03, 24328.39, -0.74, 50759.42, -1.64],
  ['18', 7323.63, -0.23, 24429.89, 0.42, 50198.17, -1.11],
  ['19', 7175.83, -2.02, 23879.20, -2.25, 49097.06, -2.19],
  ['20', 6910.39, -3.70, 22617.73, -5.28, 48147.33, -1.93],
  ['23', 7237.17, 4.73, 24089.56, 6.51, 49595.31, 3.01],
  ['24', 7201.09, -0.50, 23733.54, -1.48, 50018.70, 0.85],
  ['25', 7182.78, -0.25, 23585.80, -0.62, 50182.95, 0.33]
];
// Variación del S&P en el mensaje de cierre del chat (1 decimal), según el guion del brief
const CHAT_BRIEF = { '10': -0.4, '11': 1.3, '12': -0.4, '13': -0.4, '16': -1.9, '17': -1.0, '18': -0.2, '19': -2.0, '20': -3.7, '23': 4.7, '24': -0.5, '25': -0.3 };

const r2 = v => Math.round(v * 100) / 100;
const r1 = v => Math.round(v * 10) / 10;
const chg = (ix, i) => (D.dias[i][ix] / D.dias[i - 1][ix] - 1) * 100;

titulo('1. Cierres de datos/datos.js contra la tabla del brief');
TABLA.forEach((t, i) => {
  const d = D.dias[i];
  if (!d || d.id !== t[0]) { mal(`fila ${i}: se esperaba el día ${t[0]}`); return; }
  [['sp', 1], ['nasdaq', 3], ['dow', 5]].forEach(([ix, c]) => {
    if (Math.abs(d[ix] - t[c]) < 0.005) bien(); else mal(`${t[0]}/11 ${ix}: datos ${d[ix]} ≠ tabla ${t[c]}`);
  });
});
console.log(`  ${D.dias.length} días × 3 índices revisados`);

titulo('2. Variaciones diarias calculadas por la página contra la tabla');
TABLA.slice(1).forEach((t, k) => {
  const i = k + 1;
  [['sp', 2], ['nasdaq', 4], ['dow', 6]].forEach(([ix, c]) => {
    const v = r2(chg(ix, i));
    if (Math.abs(v - t[c]) < 0.001) bien(); else mal(`${t[0]}/11 ${ix}: página ${v}% ≠ tabla ${t[c]}%`);
  });
});
console.log('  12 días × 3 índices revisados');

titulo('3. Cierre del S&P en el chat (1 decimal) contra el guion del brief');
Object.entries(CHAT_BRIEF).forEach(([id, v]) => {
  const i = D.dias.findIndex(d => d.id === id);
  const p = r1(chg('sp', i));
  if (Math.abs(p - v) < 0.001) bien(); else mal(`${id}/11: chat ${p}% ≠ guion ${v}%`);
});

titulo('4. Afirmaciones del brief que se pueden calcular con la tabla');
const sp = D.dias.map(d => d.sp);
const idx = id => D.dias.findIndex(d => d.id === id);
const pct = (a, b) => (b / a - 1) * 100;
const afirmaciones = [
  ['Pico del período: 11/11 en 7.619', sp.indexOf(Math.max(...sp)) === idx('11') && Math.round(Math.max(...sp)) === 7619],
  ['Piso del período: 20/11 en 6.910', sp.indexOf(Math.min(...sp)) === idx('20') && Math.round(Math.min(...sp)) === 6910],
  ['Del pico al piso, el S&P cayó 9,3%', r1(pct(sp[idx('11')], sp[idx('20')])) === -9.3],
  ['Cerró el 25/11 en 7.183', Math.round(sp[idx('25')]) === 7183],
  ['Todavía 4,9% abajo del 9/11', r1(pct(sp[0], sp[idx('25')])) === -4.9],
  ['Dow: −8% en la semana del 16 al 20', Math.round(pct(D.dias[idx('13')].dow, D.dias[idx('20')].dow)) === -8],
  ['Nasdaq: −10% en la semana del 16 al 20', Math.round(pct(D.dias[idx('13')].nasdaq, D.dias[idx('20')].nasdaq)) === -10],
  ['18/11: quinto día seguido en baja del S&P', ['12', '13', '16', '17', '18'].every(id => chg('sp', idx(id)) < 0) && chg('sp', idx('11')) > 0],
  ['19/11: sexto día seguido en baja (panel)', chg('sp', idx('19')) < 0],
  ['20/11: séptimo día seguido en baja (análisis)', chg('sp', idx('20')) < 0 && chg('sp', idx('23')) > 0],
  ['20/11: el peor día del período (S&P −3,7%)', Math.min(...D.dias.slice(1).map((d, k) => chg('sp', k + 1))) === chg('sp', idx('20'))],
  ['23/11: el mejor día del período (S&P +4,7%)', Math.max(...D.dias.slice(1).map((d, k) => chg('sp', k + 1))) === chg('sp', idx('23'))],
  ['24/11: el Dow volvió arriba de 50.000', D.dias[idx('24')].dow > 50000 && D.dias[idx('23')].dow < 50000],
  ['25/11: el Dow cerró en verde', chg('dow', idx('25')) > 0],
  ['20/11: el Nasdaq perdió 5,3% (panel)', r1(chg('nasdaq', idx('20'))) === -5.3],
  ['13/11: el Nasdaq cayó 0,9% (panel)', r1(chg('nasdaq', idx('13'))) === -0.9],
  ['16/11: el Nasdaq cayó cerca de 2,5% (panel)', Math.abs(chg('nasdaq', idx('16')) + 2.5) < 0.1],
  ['19/11: el S&P cayó 2% (panel)', Math.round(chg('sp', idx('19'))) === -2],
  ['24/11: el S&P bajó 0,5% (lecciones)', r1(chg('sp', idx('24'))) === -0.5],
  ['Del 9 al 25, el Nasdaq fue el que más cayó y el Dow el que menos', pct(D.dias[0].nasdaq, D.dias[idx('25')].nasdaq) < pct(sp[0], sp[idx('25')]) && pct(sp[0], sp[idx('25')]) < pct(D.dias[0].dow, D.dias[idx('25')].dow)]
];
afirmaciones.forEach(([txt, cond]) => { if (cond) bien(); else mal(txt); });
console.log(`  ${afirmaciones.length} afirmaciones revisadas`);

titulo('5. Mismos números en español y en inglés (cada texto, uno por uno)');
const numsES = s => (String(s).replace(/(\d{1,2})\/11\b/g, '$1').match(/\d+(?:[.,]\d+)*/g) || [])
  .map(n => n.replace(/\.(?=\d{3}\b)/g, '').replace(',', '.')).map(Number).sort((a, b) => a - b).join(' ');
const numsEN = s => (String(s).match(/\d+(?:[.,]\d+)*/g) || [])
  .map(n => n.replace(/,(?=\d{3}\b)/g, '')).map(Number).sort((a, b) => a - b).join(' ');
let textos = 0;
function comparar(a, b, ruta) {
  if (ruta[0] === 'fuentes' || ruta[0] === 'meta' || ruta.join('.') === 'fechaNum') return;
  if (typeof a === 'string') {
    textos++;
    const x = numsES(a), y = numsEN(b);
    if (x === y) bien(); else mal(`${ruta.join('.')}\n      ES: [${x}]  «${a}»\n      EN: [${y}]  «${b}»`);
    return;
  }
  if (a && typeof a === 'object') {
    for (const k of Object.keys(a)) {
      if (!b || !(k in b)) { if (ruta[0] !== 'glosario') mal(`${[...ruta, k].join('.')}: falta en inglés`); continue; }
      comparar(a[k], b[k], [...ruta, k]);
    }
  }
}
comparar(ES, EN, []);
// El glosario tiene claves distintas en cada idioma: se compara por orden
Object.values(ES.glosario).forEach((v, i) => {
  const w = Object.values(EN.glosario)[i];
  if (numsES(v) === numsEN(w)) bien(); else mal(`glosario #${i + 1}: ES [${numsES(v)}] ≠ EN [${numsEN(w)}]`);
});
console.log(`  ${textos} textos comparados`);

titulo('6. Estructura del chat: un texto por mensaje en cada idioma');
Object.keys(D.chat).forEach(id => {
  const n = D.chat[id].length;
  if (ES.chat[id].length === n && EN.chat[id].length === n) bien();
  else mal(`día ${id}: datos ${n}, es ${ES.chat[id].length}, en ${EN.chat[id].length}`);
});

console.log(`\nResultado: ${ok} controles bien, ${fallas} con diferencias.`);
process.exit(fallas ? 1 : 0);
