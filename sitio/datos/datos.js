/* =====================================================================
   DATOS DEL MERCADO Y ESTRUCTURA DEL CHAT
   ---------------------------------------------------------------------
   · Cierres en puntos. Las variaciones (%) se calculan solas a partir
     de estos números: si corregís un cierre, todo se actualiza.
   · El lunes 9/11 es el punto de partida (no aparece en el chat).
   · Los textos de cada mensaje están en textos/es.js y textos/en.js,
     en el mismo orden que la lista "chat" de abajo.
   ===================================================================== */
window.DATOS = {

  dias: [
    { id: '09', fecha: '2026-11-09', sp: 7549.94, nasdaq: 25253.13, dow: 52389.75 },
    { id: '10', fecha: '2026-11-10', sp: 7520.93, nasdaq: 25065.87, dow: 52231.89 },
    { id: '11', fecha: '2026-11-11', sp: 7619.38, nasdaq: 25466.19, dow: 52486.49 },
    { id: '12', fecha: '2026-11-12', sp: 7592.40, nasdaq: 25366.09, dow: 52297.09 },
    { id: '13', fecha: '2026-11-13', sp: 7561.67, nasdaq: 25136.27, dow: 52347.55 },
    // Nasdaq del 16/11: aproximado, calculado a partir de la variación del 17/11.
    { id: '16', fecha: '2026-11-16', sp: 7416.59, nasdaq: 24510.00, dow: 51608.17, nasdaqAprox: true },
    { id: '17', fecha: '2026-11-17', sp: 7340.53, nasdaq: 24328.39, dow: 50759.42 },
    { id: '18', fecha: '2026-11-18', sp: 7323.63, nasdaq: 24429.89, dow: 50198.17 },
    { id: '19', fecha: '2026-11-19', sp: 7175.83, nasdaq: 23879.20, dow: 49097.06 },
    { id: '20', fecha: '2026-11-20', sp: 6910.39, nasdaq: 22617.73, dow: 48147.33 },
    { id: '23', fecha: '2026-11-23', sp: 7237.17, nasdaq: 24089.56, dow: 49595.31 },
    { id: '24', fecha: '2026-11-24', sp: 7201.09, nasdaq: 23733.54, dow: 50018.70 },
    { id: '25', fecha: '2026-11-25', sp: 7182.78, nasdaq: 23585.80, dow: 50182.95 }
  ],

  // Colores de cada índice en los gráficos
  indices: {
    sp:     { color: '#EEF1F6' },
    nasdaq: { color: '#B796FF' },
    dow:    { color: '#6FD3A6' }
  },

  // Personajes: iniciales del avatar, color de fondo, color de la letra
  // y color del nombre en el chat.
  personajes: {
    sp:  { iniciales: 'S&P', fondo: '#2563EB', letra: '#FFFFFF', nombre: '#8FB4FF' },
    nq:  { iniciales: 'NQ',  fondo: '#7C3AED', letra: '#FFFFFF', nombre: '#B796FF' },
    dj:  { iniciales: 'DJ',  fondo: '#1F6E4A', letra: '#FFFFFF', nombre: '#6FD3A6' },
    nv:  { iniciales: 'NV',  fondo: '#8DB51F', letra: '#1D2700', nombre: '#B7E05C' },
    fed: { iniciales: 'FED', fondo: '#5B6577', letra: '#FFFFFF', nombre: '#A6B0C2' },
    inf: { iniciales: '%',   fondo: '#D42020', letra: '#FFFFFF', nombre: '#FF7B7B' },
    ant: { iniciales: 'A',   fondo: '#E07A5F', letra: '#FFFFFF', nombre: '#FF9B7D' },
    tar: { iniciales: '',    fondo: '#E0A100', letra: '#3A2800', nombre: '#F4BA43' }  // usa un ícono de caja
  },

  // Quiénes están en el grupo al empezar (Anthropic y Aranceles se suman después)
  miembrosIniciales: ['sp', 'nq', 'dj', 'nv', 'fed', 'inf'],

  // Días que se cuentan completos en el chat. Los demás aparecen como un
  // "salto" corto (⏩) y el gráfico los dibuja igual. Para sumar un día,
  // agregalo a esta lista.
  diasEnChat: ['10', '11', '12', '16', '19', '20', '23', '25'],

  // Notificaciones que pasan en el iPhone de la portada: [día, n.º de mensaje]
  // (el n.º de mensaje es la posición en la lista "chat" de ese día, empezando en 0)
  notificaciones: [
    ['10', 0], ['11', 0], ['12', 0], ['16', 2], ['19', 1], ['20', 0], ['20', 2], ['23', 1], ['25', 0]
  ],

  /* -------------------------------------------------------------------
     ESTRUCTURA DEL CHAT, día por día
     tipo: 'msg' (mensaje) · 'sistema' (aviso amarillo) · 'visto' (solo
           deja el visto) · 'cierre' (el S&P informa el cierre del día)
     quien: sp, nq, dj, nv, fed, inf, ant, tar
     reaccion: [emojis, cantidad]
     entra: personaje que se suma al grupo
     nombre: nuevo nombre del grupo
     efecto: 'temblor' o 'festejo' (en el mensaje de cierre)
     ------------------------------------------------------------------- */
  chat: {
    '10': [
      { tipo: 'msg', quien: 'inf' },
      { tipo: 'msg', quien: 'fed', reaccion: ['😬', 3] },
      { tipo: 'msg', quien: 'nq' },
      { tipo: 'cierre' }
    ],
    '11': [
      { tipo: 'msg', quien: 'nq', reaccion: ['🚀🔥', 4] },
      { tipo: 'msg', quien: 'nv' },
      { tipo: 'msg', quien: 'dj', reaccion: ['🙄', 1] },
      { tipo: 'cierre' }
    ],
    '12': [
      { tipo: 'sistema' },
      { tipo: 'msg', quien: 'nq', reaccion: ['😱', 3] },
      { tipo: 'msg', quien: 'nv' },
      { tipo: 'cierre' }
    ],
    '13': [
      { tipo: 'msg', quien: 'dj' },
      { tipo: 'cierre' },
      { tipo: 'msg', quien: 'nq', reaccion: ['🤔', 2] }
    ],
    '16': [
      { tipo: 'msg', quien: 'nq' },
      { tipo: 'msg', quien: 'dj' },
      { tipo: 'msg', quien: 'nq', reaccion: ['😬', 2] },
      { tipo: 'cierre' }
    ],
    '17': [
      { tipo: 'msg', quien: 'sp' },
      { tipo: 'msg', quien: 'dj' },
      { tipo: 'msg', quien: 'nv', reaccion: ['👀', 4] },
      { tipo: 'cierre' }
    ],
    '18': [
      { tipo: 'msg', quien: 'nv' },
      { tipo: 'msg', quien: 'nq', reaccion: ['🎉', 2] },
      { tipo: 'msg', quien: 'nq' },
      { tipo: 'msg', quien: 'fed' },
      { tipo: 'cierre' }
    ],
    '19': [
      { tipo: 'sistema', entra: 'ant' },
      { tipo: 'msg', quien: 'ant', reaccion: ['👋🎉', 4] },
      { tipo: 'msg', quien: 'nq' },
      { tipo: 'msg', quien: 'nq', reaccion: ['😬', 2] },
      { tipo: 'cierre' }
    ],
    '20': [
      { tipo: 'msg', quien: 'nq', reaccion: ['😱😬', 3] },
      { tipo: 'visto', quien: 'nv' },
      { tipo: 'cierre', efecto: 'temblor' },
      { tipo: 'sistema', nombre: 'Wall Street 📉' },
      { tipo: 'msg', quien: 'dj' },
      { tipo: 'msg', quien: 'nq', reaccion: ['🫠', 2] }
    ],
    '23': [
      { tipo: 'sistema' },
      { tipo: 'msg', quien: 'nq', reaccion: ['🙌🔥', 5] },
      { tipo: 'msg', quien: 'nv' },
      { tipo: 'cierre', efecto: 'festejo' },
      { tipo: 'sistema', nombre: 'Wall Street 📈' },
      { tipo: 'msg', quien: 'dj', reaccion: ['😂', 2] }
    ],
    '24': [
      { tipo: 'msg', quien: 'nq' },
      { tipo: 'msg', quien: 'ant', reaccion: ['🫂', 2] },
      { tipo: 'msg', quien: 'dj', reaccion: ['👏', 3] },
      { tipo: 'cierre' }
    ],
    '25': [
      { tipo: 'msg', quien: 'inf' },
      { tipo: 'sistema', entra: 'tar' },
      { tipo: 'msg', quien: 'tar', reaccion: ['😩', 3] },
      { tipo: 'msg', quien: 'fed' },
      { tipo: 'msg', quien: 'nq' },
      { tipo: 'cierre' },
      { tipo: 'msg', quien: 'dj', reaccion: ['🦃', 4] }
    ]
  },

  // Los cuatro motores del análisis: quién los representa y en qué días pegaron
  motores: [
    { quien: 'nv',  dias: ['11', '12', '16', '17', '18', '19', '20', '23', '24'] },
    { quien: 'inf', dias: ['10', '18', '25'] },
    { quien: 'ant', dias: ['19', '24'] },
    { quien: 'tar', dias: ['25'] }
  ]
};
