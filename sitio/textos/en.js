/* =====================================================================
   TEXTOS EN INGLÉS (idioma por defecto de la página)
   ---------------------------------------------------------------------
   · Para corregir una frase, cambiá solo lo que está entre comillas.
   · [[word]]  = palabra del glosario (subrayada). Su explicación está en
                 "glosario". La palabra tiene que coincidir exactamente.
   · {cierre}  = acá va el cierre del S&P (número y %). Se calcula solo.
   · {n}, {fecha}… = se reemplazan solos. No los borres.
   ===================================================================== */
window.TEXTOS = window.TEXTOS || {};
window.TEXTOS.en = {

  meta: {
    titulo: 'Wall Street, the group chat',
    descripcion: 'The last 15 days of the US stock market, told as a group chat between the players themselves.'
  },

  marca1: 'Wall Street,',
  marca2: 'the group chat',
  fechaNum: 'Nov {d}',

  nav: { chat: 'The chat', analisis: 'The analysis', proceso: 'How I made it' },

  hero: {
    titulo1: 'Wall Street,',
    titulo2: 'the group chat',
    bajada: 'The last 15 days of the US stock market, told by the players themselves.',
    abrir: 'Open the chat',
    saltar: 'Skip to the analysis',
    resumenTitulo: 'In 30 seconds',
    periodo: '12 trading days: from Tuesday, November 10 to Wednesday, November 25, 2026. Markets were closed on Thursday the 26th for Thanksgiving.',
    // iPhone lock screen on the cover (date and time are the real, current ones)
    ahora: 'now',
    hace: '{n}m ago',
    abrirTel: 'Open the chat'
  },

  // Days that aren't told in full in the chat: a short recap (⏩).
  // Keyed by the first day of each skip.
  saltos: {
    '13': 'another small dip to close out the week.',
    '17': 'two more down days: on Tuesday all 11 sectors fell, and on Wednesday not even Nvidia\'s strong earnings were enough.',
    '24': 'the S&P slipped even though 7 in 10 of its companies rose. Chip stocks fell almost 8%.'
  },

  // The pinned message: a summary of the whole period
  resumen: [
    '15 days: from the Nov 11 peak (7,619) to the Nov 20 low (6,910), the S&P fell 9.3%. Then it bounced: it closed Nov 25 at 7,183, still 4.9% below Nov 9.',
    'What moved it: AI and Nvidia, inflation and interest rates, Anthropic\'s IPO, and tariffs.'
  ],

  indices: { sp: 'S&P 500', nasdaq: 'Nasdaq', dow: 'Dow Jones' },

  personajes: {
    sp:  { nombre: 'S&P 500',   rol: 'the thermometer, group admin' },
    nq:  { nombre: 'Nasdaq',    rol: 'the tech kid' },
    dj:  { nombre: 'Dow Jones', rol: 'the veteran' },
    nv:  { nombre: 'Nvidia',    rol: 'the star' },
    fed: { nombre: 'The Fed',   rol: 'makes the rules' },
    inf: { nombre: 'Inflation', rol: 'always comes back' },
    ant: { nombre: 'Anthropic', rol: 'joins on the 19th' },
    tar: { nombre: 'Tariffs',   rol: 'show up on the 25th' }
  },

  chatUi: {
    grupo: 'Wall Street',
    introSub: '8 players · 12 days of messages',
    escribiendo: '{n} is typing…',
    visto: 'Seen by {n} · no reply',
    entrada: 'Only market movers can send messages',
    fijado: 'Pinned message',
    fijo: '📌 S&P 500 pinned a summary'
  },

  ctl: {
    play: 'Play',
    pausa: 'Pause',
    repetir: 'Watch again',
    siguiente: 'Next day',
    saltar: 'Skip to the analysis',
    velocidad: 'Speed',
    dia: 'Go to {fecha}'
  },

  panel: {
    dia: '{fecha} · day {n} of 12',
    que: 'What happened',
    porque: 'Why it matters',
    base: 'start',
    analisisDia: 'Today\'s analysis',
    inicioFecha: 'Monday, November 9 · starting point',
    inicioTitular: 'Meet the group',
    inicioSub: '{ix} at the close',
    inicioTexto: 'Press play to watch the market move day by day, told by the players themselves.',
    inicioTexto2: 'As the chat unfolds, this is where you\'ll see what happened each day and why it matters.',
    resumenFecha: 'November 10 to 25 · 12 trading days',
    resumenTitular: 'In short'
  },

  glosario: {
    'correction': 'When an index falls 10% or more from its record high.',
    'PCE inflation': 'The inflation measure the Fed watches most closely. "Core" leaves out food and energy, which swing a lot.',
    'rate hike': 'When the Fed raises interest rates to cool inflation. Borrowing gets more expensive and stocks tend to fall.',
    'IPO': 'Initial public offering: when a company sells its shares to the public for the first time.',
    'index': 'A basket of companies that works as a thermometer for the market. The S&P 500 tracks 500 of the largest US companies.'
  },

  /* ---------------- Each day: date, headline and analysis panel ---------------- */
  dias: {
    '10': {
      fecha: 'Tuesday, November 10', corta: 'Tuesday, Nov 10',
      titular: 'Inflation is back',
      que: 'October prices rose more than expected, and the Fed said it\'s weighing a [[rate hike]] in December, possibly twice the usual size.',
      porque: 'When rates go up, borrowing costs more and bonds pay more, so stocks lose appeal. That\'s why markets react to the mere possibility.'
    },
    '11': {
      fecha: 'Wednesday, November 11', corta: 'Wednesday, Nov 11',
      titular: 'AI lifts everyone',
      que: 'Chip stocks ripped (some were up 10%) and the S&P hit its high for the period: 7,619.',
      porque: 'AI is the market\'s main engine right now: when chipmakers do well, they pull the whole [[index]] up.'
    },
    '12': {
      fecha: 'Thursday, November 12', corta: 'Thursday, Nov 12',
      titular: 'Jensen Huang steps down',
      que: 'Nvidia\'s CEO resigned. The stock opened down 14% and finished around −4%.',
      porque: 'Nvidia is one of the biggest companies in the [[index]], so whatever happens to it moves the whole market. Clawing back much of the drop the same day showed the damage was contained.'
    },
    '13': {
      fecha: 'Friday, November 13', corta: 'Friday, Nov 13',
      titular: 'Good week, weak finish',
      que: 'The S&P ended the week up 2.5%, its best since August, but closed with two down days in a row.',
      porque: 'The week was positive overall, but the AI rally was starting to lose steam: the Nasdaq fell 0.9% on Friday.'
    },
    '16': {
      fecha: 'Monday, November 16', corta: 'Monday, Nov 16',
      titular: 'Doubts about AI',
      que: 'Investors sold tech on doubts about whether the huge investments in AI will pay off. The Nasdaq fell about 2.5%.',
      porque: 'Much of the market\'s rally rests on the promise of AI. When that promise is questioned, what rose the most falls the hardest.'
    },
    '17': {
      fecha: 'Tuesday, November 17', corta: 'Tuesday, Nov 17',
      titular: 'A sea of red',
      que: '17 out of every 20 S&P stocks fell and all 11 sectors closed lower. Word started to spread that Jensen Huang could return to Nvidia.',
      porque: 'When every sector falls, it\'s no longer one industry\'s problem: it\'s a broad loss of confidence.'
    },
    '18': {
      fecha: 'Wednesday, November 18', corta: 'Wednesday, Nov 18',
      titular: 'Strong earnings, still down',
      que: 'Nvidia reported better-than-expected results, but the excitement didn\'t last. The Fed\'s minutes confirmed the December [[rate hike]] is still on the table.',
      porque: 'It was the fifth straight down day. When the mood is negative, even good news can\'t turn it around.'
    },
    '19': {
      fecha: 'Thursday, November 19', corta: 'Thursday, Nov 19',
      titular: 'The newcomer soared, the rest sank',
      que: 'Anthropic debuted with the biggest [[IPO]] in history and rose 17%. The rest of AI stocks kept falling.',
      porque: 'One piece of good news wasn\'t enough to change the mood: the S&P fell 2%, its sixth straight down day.'
    },
    '20': {
      fecha: 'Friday, November 20', corta: 'Friday, Nov 20',
      titular: 'The day the group panicked',
      que: 'Reuters reported that the SEC may be looking into possible accounting issues at Nvidia. It was the worst drop of the period: the Nasdaq lost 5.3% and the S&P 3.7%.',
      porque: 'The S&P ended more than 10% below its record, which is called a [[correction]]. And the Dow had its worst week since March 2020.'
    },
    '23': {
      fecha: 'Monday, November 23', corta: 'Monday, Nov 23',
      titular: 'Jensen\'s back, and so is the party',
      que: 'Jensen Huang returned to Nvidia and the stock jumped 31.5%. The S&P had its best day since April 2025.',
      porque: 'It shows how much a few giants matter: the day Nvidia rose 31.5%, the S&P had its best day in more than a year and a half.'
    },
    '24': {
      fecha: 'Tuesday, November 24', corta: 'Tuesday, Nov 24',
      titular: 'The index fell, most stocks rose',
      que: 'Chip stocks fell almost 8% and Anthropic slipped below its IPO price. But consumer confidence surprised (103.3 vs. 92.2 expected) and the Dow climbed back above 50,000.',
      porque: 'The S&P fell even though 7 in 10 of its companies rose: in the [[index]], the giants weigh far more than the rest.'
    },
    '25': {
      fecha: 'Wednesday, November 25', corta: 'Wednesday, Nov 25',
      titular: 'Inflation, tariffs, and a scare',
      que: 'October [[PCE inflation]] came in at 3.8% year over year (core: 3.3%) and new tariffs were announced. The S&P fell as much as 3.2% during the day but recovered almost all of it.',
      porque: 'Markets now see a December [[rate hike]] as almost a done deal. With markets closed for Thanksgiving, the period ends 4.9% below where it started.'
    }
  },

  /* ---------------- The chat: one text per message, in the order of datos.js ---------------- */
  chat: {
    '10': [
      'I\'m back 😈 October prices rose more than expected',                                   // Inflation
      'Noted. December: [[rate hike]] under review. Could even be twice the usual size',      // The Fed
      'Noooo',                                                                                 // Nasdaq
      '{cierre}'                                                                               // S&P 500 · close
    ],
    '11': [
      'AI HAS NEVER BEEN MORE ALIVE 🚀 Chip stocks ripped, some up 10%',  // Nasdaq
      '😎',                                                               // Nvidia
      'Easy there, kids. Don\'t pop the champagne yet',                   // Dow Jones
      '{cierre}'                                                          // S&P 500 · close
    ],
    '12': [
      'Jensen Huang (Nvidia\'s CEO) left the group',                        // System
      'WHAT 😱',                                                            // Nasdaq
      'We\'re fine. We have an interim CEO',                                // Nvidia
      'Nvidia opened down 14% and finished around −4%. Me: {cierre}'        // S&P 500 · close
    ],
    '13': [
      'Still, it was a good week 💪',                                  // Dow Jones
      '{cierre} · Up 2.5% on the week, the best since August',        // S&P 500 · close
      'Something feels off…'                                          // Nasdaq
    ],
    '16': [
      'They\'re selling me off 📉',                                                    // Nasdaq
      'And why\'s that?',                                                              // Dow Jones
      'Doubts about whether all the money going into AI will actually pay off',        // Nasdaq
      '{cierre}'                                                                       // S&P 500 · close
    ],
    '17': [
      '17 out of every 20 of my stocks fell today. All 11 sectors in the red 🟥',  // S&P 500
      'This isn\'t just tech anymore',                                             // Dow Jones
      'Word is Jensen could come back if the board asks 👀',                       // Nvidia
      '{cierre}'                                                                   // S&P 500 · close
    ],
    '18': [
      'Quarterly results: better than expected ✅',                          // Nvidia
      'LET\'S GOOOO',                                                        // Nasdaq
      'Oh wait. It\'s back in the red',                                      // Nasdaq  ⚠️ PENDIENTE (ver es.js)
      'Minutes released. The December [[rate hike]] is still on the table',  // The Fed
      '{cierre} · Fifth straight day down'                                   // S&P 500 · close
    ],
    '19': [
      'Anthropic joined the group',                                                        // System
      'Hi everyone 👋 Today\'s my stock market debut. The biggest [[IPO]] in history',     // Anthropic
      'Welcome!! You\'re up 17% 🎉',                                                       // Nasdaq
      '…but the rest of AI is still falling 😬',                                           // Nasdaq
      '{cierre}'                                                                           // S&P 500 · close
    ],
    '20': [
      '🚨 Reuters: the SEC is reportedly looking into possible accounting issues at Nvidia',  // Nasdaq
      '',                                                                                     // Nvidia (seen, no reply)
      '{cierre} I\'m now more than 10% below my record: I\'m in a [[correction]]',            // S&P 500 · close
      'S&P 500 changed the group name to “Wall Street 📉”',                                   // System
      '−8% this week. The worst since March 2020',                                            // Dow Jones
      'Me: −10%. Wiped out everything I\'d gained this year 🫠'                               // Nasdaq
    ],
    '23': [
      'Nvidia added Jensen Huang',                                  // System
      'HE\'S BAAACK 🔥',                                            // Nasdaq
      '+31.5% today',                                               // Nvidia
      '{cierre} · My best day since April 2025',                    // S&P 500 · close
      'S&P 500 changed the group name to “Wall Street 📈”',         // System
      'Don\'t get carried away'                                     // Dow Jones
    ],
    '24': [
      'Party\'s over. Chips fell almost 8% 😩',                                                      // Nasdaq
      'I\'m now below my IPO price 🥲',                                                              // Anthropic
      'I\'m back above 50,000 😌 Consumer confidence came in at 103.3, vs. 92.2 expected',           // Dow Jones
      '{cierre} Heads up: I fell, but 7 in 10 of my companies rose. The giants carry more weight than everyone else'  // S&P 500 · close
    ],
    '25': [
      'Me again 😈 October [[PCE inflation]]: 3.8% year over year. Core: 3.3%',  // Inflation
      'Tariffs joined the group',                                                // System
      'New tariffs incoming 📦',                                                 // Tariffs
      'Markets now see a December [[rate hike]] as almost a done deal',          // The Fed
      'This morning we were down 3% 😵',                                         // Nasdaq
      '{cierre} I was down as much as 3.2% today and clawed back almost all of it',  // S&P 500 · close
      'I closed in the green. Happy Thanksgiving 🦃 We\'re closed tomorrow'      // Dow Jones
    ]
  },

  /* ---------------- The analysis ---------------- */
  ana: {
    titulo: 'The analysis',
    bajada: 'What the numbers say once the chat goes quiet.',
    stats: [
      'from the {a} peak to the {b} low',
      'the worst day: {a}',
      'the best day: {a}, the best since April 2025',
      'straight down days, from {a} to {b}'
    ],
    b1: {
      titulo: 'The drop was mostly about tech',
      texto: 'To compare them, we set all three indexes to 100 on Monday the 9th. The Nasdaq, packed with tech companies, fell the most. The Dow, with more traditional companies, held up best.',
      banda: 'peak to low',
      periodo: 'Nov 9 to 25',
      pico: 'peak to low',
      nota: 'The Nasdaq close for Nov 16 is approximate: it was derived from the Nov 17 change.'
    },
    b2: {
      titulo: 'The four engines',
      bajada: 'What moved the market, and on which days each one hit.'
    },
    motores: [
      { titulo: 'AI and Nvidia', texto: 'The story that dominated everything: the chip frenzy, doubts over whether AI spending will pay off, Jensen Huang\'s exit and return, and the SEC report.' },
      { titulo: 'Inflation and rates', texto: 'Every hot price reading brought a December [[rate hike]] closer. By the end of the period, markets saw it as almost a done deal.' },
      { titulo: 'Anthropic\'s IPO', texto: 'The biggest [[IPO]] in history: up 17% on day one, but below its IPO price by the 24th.' },
      { titulo: 'Tariffs', texto: 'They arrived last, on the 25th: new tariffs were announced and the S&P fell as much as 3.2% before recovering almost all of it.' }
    ],
    b3: { titulo: 'What these 15 days leave us' },
    lecciones: [
      { titulo: 'A few giants move the whole index.', texto: 'On the 23rd, Nvidia rose 31.5% and the S&P had its best day since April 2025.' },
      { titulo: 'Good news isn\'t always enough.', texto: 'Nvidia beat expectations on the 18th and Anthropic debuted up 17% on the 19th. The S&P still fell both days.' },
      { titulo: 'Inflation is the background music.', texto: 'Every hot reading brought a [[rate hike]] closer: on the 10th, October prices; on the 25th, [[PCE inflation]] at 3.8%.' },
      { titulo: 'The index isn\'t the whole market.', texto: 'On the 24th, the S&P fell 0.5% even though 7 in 10 of its companies rose.' }
    ]
  },

  /* ---------------- How I made it with Claude ----------------
     Para marcarlo como borrador otra vez: borrador: true */
  proc: {
    titulo: 'How I made this with Claude',
    bajada: 'The brief said to use Claude exclusively. This is the path, with the decisions I made at each step.',
    borrador: false,
    borradorEtiqueta: 'Draft text',
    pasos: [
      { titulo: 'A brief first', texto: 'Before asking for anything, I wrote a brief with the concept, the characters, the script and the data. I asked Claude for a plan, and to explain every technical decision in plain language.' },
      { titulo: 'Verify, don\'t trust', texto: 'Claude recalculated every change from the closing prices. They matched, and it also caught two lines in the script that didn\'t fit the data.' },
      { titulo: 'A first take that didn\'t land', texto: 'The first visual proposal was clean, but it didn\'t surprise. I asked for something more premium.', img: 'proceso-1.jpg', pie: 'The first proposal: a light, phone-style chat.' },
      { titulo: 'Three directions', texto: 'Claude built three different directions around the same day: special edition, night mode, and on the chart.', img: 'proceso-2.jpg', pie: 'The three directions, all showing Friday the 20th.' },
      { titulo: 'Decide by seeing, not imagining', texto: 'To choose, I asked for a working demo of all three. I picked "Night", even though Claude recommended a different one.', img: 'proceso-3.jpg', pie: 'The animated demo with all three styles.' },
      { titulo: 'Back to the brief', texto: 'We reread the email: the topic was just an excuse to see how I work with AI and how I communicate. That\'s why I added the analysis and this section.' },
      { titulo: 'Seeing it with fresh eyes', texto: 'Once the page was built, I flagged what wasn\'t working: the cover felt empty, the phone didn\'t look real, and the chat moved too fast to read. Claude gave me options, and I chose an iPhone with notifications, 8 key days with skips, and a pace designed for reading.' },
      { titulo: 'Check every number', texto: 'Before publishing, I asked for every number to be checked. Claude wrote a script that compares the page against the verified data: 360 checks, plus 132 on what actually shows on screen, in both languages. It caught one of its own sentences overstating a figure, and we fixed it.' },
      { titulo: 'How it\'s built', texto: 'HTML, CSS and JavaScript, no frameworks: it loads fast and depends on nothing external. The Spanish and English texts live in files separate from the code. Hosted on Vercel, and also published as an Artifact inside Claude.' }
    ]
  },

  /* ---------------- Sources ---------------- */
  fuentes: {
    titulo: 'Sources',
    grupos: [
      { medio: 'AP', tema: 'Daily closes ("How major US stock indexes fared")', links: [
        { t: 'Nov 10', url: 'https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-tuesday-11102026-nid10112026/' },
        { t: 'Nov 12', url: 'https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-thursday-11122026-nid12112026/' },
        { t: 'Nov 17', url: 'https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-tuesday-11172026-nid17112026/' },
        { t: 'Nov 18', url: 'https://wtop.com/national/2026/11/how-major-us-stock-indexes-fared-wednesday-11-18-2026' },
        { t: 'Nov 20', url: 'https://finance.yahoo.com/markets/stocks/articles/major-us-stock-indexes-fared-213016263.html' },
        { t: 'Nov 25', url: 'https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-wednesday-11252026-nid25112026/' }
      ] },
      { medio: 'Reuters', tema: 'Jensen Huang\'s resignation', links: [
        { t: 'Nov 12', url: 'https://www.nst.com.my/amp/business/corporate/2026/11/1576568/wall-street-ends-lower-nvidia-ceo-resigns-us-yields' }
      ] },
      { medio: 'CNBC', tema: 'The week of Nov 13 and the Nov 20 correction', links: [
        { t: 'Nov 13', url: 'https://www.cnbc.com/2026/11/12/stock-market-today-live-updates.html' },
        { t: 'Nov 20', url: 'https://www.cnbc.com/2026/11/19/stock-market-today-live-updates.html' }
      ] },
      { medio: 'The Glass Desk', tema: 'Weekly review: Nvidia, Anthropic and the SEC', links: [
        { t: 'Nov 20', url: 'https://theglassdesk.substack.com/p/weekly-market-review-nov-20-2026' }
      ] },
      { medio: 'Yahoo Finance', tema: 'The Nov 23 rebound; PCE inflation and the rate hike on Nov 25', links: [
        { t: 'Nov 23', url: 'https://finance.yahoo.com/markets/stocks/articles/stock-market-news-nov-24-080800306.html' },
        { t: 'Nov 25', url: 'https://finance.yahoo.com/markets/live/stock-market-today-wednesday-november-25-dow-sp-500-nasdaq-pce-inflation-data-091428237.html' }
      ] },
      { medio: 'GSM Global News', tema: 'The Nov 24 close: chips and consumer confidence', links: [
        { t: 'Nov 24', url: 'https://gsmglobalnews.com/article/d20261125-gap0220-mktclose1.html' }
      ] },
      { medio: 'Coffee Grounds', tema: 'Nov 24: Nvidia, Anthropic and how many stocks rose', links: [
        { t: 'Nov 24', url: 'https://coffeegroundstrading.substack.com/p/the-coffee-grounds-newsletter-november-d05' }
      ] },
      { medio: 'Blockonomi', tema: 'Nov 25: core PCE inflation and tariffs', links: [
        { t: 'Nov 25', url: 'https://blockonomi.com/stock-market-today-nasdaq-slides-3-5-as-inflation-tariffs-and-chip-losses-hit/' }
      ] }
    ]
  },

  pie: {
    aviso: 'This explains what happened. It is not investment advice.',
    hecho: 'Made with Claude · November 2026'
  }
};
