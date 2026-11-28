/* =====================================================================
   TEXTOS EN ESPAÑOL
   ---------------------------------------------------------------------
   · Para corregir una frase, cambiá solo lo que está entre comillas.
   · [[palabra]]  = palabra del glosario: aparece subrayada y al tocarla
                    muestra la explicación que está en "glosario".
   · {cierre}     = acá va el cierre del S&P (número y %). Se calcula
                    solo con datos/datos.js: no lo escribas a mano.
   · {n}, {fecha}… = se reemplazan solos. No los borres.
   ===================================================================== */
window.TEXTOS = window.TEXTOS || {};
window.TEXTOS.es = {

  meta: {
    titulo: 'Wall Street, el grupo',
    descripcion: 'Los últimos 15 días de la bolsa de Estados Unidos, contados como un chat grupal entre sus protagonistas.'
  },

  marca1: 'Wall Street,',
  marca2: 'el grupo',
  fechaNum: '{d}/11',

  nav: { chat: 'El chat', analisis: 'El análisis', proceso: 'Cómo lo hice' },

  hero: {
    titulo1: 'Wall Street,',
    titulo2: 'el grupo',
    bajada: 'Los últimos 15 días de la bolsa de Estados Unidos, contados por sus protagonistas.',
    abrir: 'Abrir el chat',
    saltar: 'Ir directo al análisis',
    resumenTitulo: 'En 30 segundos',
    periodo: '12 ruedas de bolsa: del martes 10 al miércoles 25 de noviembre de 2026. El jueves 26 la bolsa cerró por Acción de Gracias.',
    // Pantalla bloqueada del iPhone de la portada (la fecha y la hora son las reales del momento)
    ahora: 'ahora',
    hace: 'hace {n} min',
    abrirTel: 'Abrir el chat'
  },

  // Días que no se cuentan completos en el chat: un resumen corto (⏩).
  // Se indica con el primer día de cada salto.
  saltos: {
    '13': 'otra baja chica para cerrar la semana.',
    '17': 'dos bajas más: el martes cayeron los 11 sectores, y el miércoles ni los buenos resultados de Nvidia alcanzaron.',
    '24': 'el S&P bajó, aunque 7 de cada 10 de sus empresas subieron. Los chips cayeron casi 8%.'
  },

  // El mensaje fijado: el resumen de todo el período
  resumen: [
    '15 días: del pico del 11/11 (7.619) al piso del 20/11 (6.910), el S&P cayó 9,3%. Después rebotó: cerró el 25/11 en 7.183, todavía 4,9% abajo del 9/11.',
    'Qué lo movió: la IA y Nvidia, la inflación y las tasas, la salida a bolsa de Anthropic, y los aranceles.'
  ],

  indices: { sp: 'S&P 500', nasdaq: 'Nasdaq', dow: 'Dow Jones' },

  personajes: {
    sp:  { nombre: 'S&P 500',   rol: 'el termómetro, admin del grupo' },
    nq:  { nombre: 'Nasdaq',    rol: 'el pibe tech' },
    dj:  { nombre: 'Dow Jones', rol: 'el veterano' },
    nv:  { nombre: 'Nvidia',    rol: 'la estrella' },
    fed: { nombre: 'La Fed',    rol: 'la que pone las reglas' },
    inf: { nombre: 'Inflación', rol: 'la que siempre vuelve' },
    ant: { nombre: 'Anthropic', rol: 'se suma el 19' },
    tar: { nombre: 'Aranceles', rol: 'llegan el 25' }
  },

  chatUi: {
    grupo: 'Wall Street',
    introSub: '8 protagonistas · 12 días de mensajes',
    escribiendo: '{n} está escribiendo…',
    visto: 'Visto por {n} · sin respuesta',
    entrada: 'Solo los protagonistas del mercado pueden escribir',
    fijado: 'Mensaje fijado',
    fijo: '📌 S&P 500 fijó un mensaje con el resumen'
  },

  ctl: {
    play: 'Reproducir',
    pausa: 'Pausa',
    repetir: 'Ver de nuevo',
    siguiente: 'Siguiente día',
    saltar: 'Saltar al análisis',
    velocidad: 'Velocidad',
    dia: 'Ir al {fecha}'
  },

  panel: {
    dia: '{fecha} · día {n} de 12',
    que: 'Qué pasó',
    porque: 'Por qué importa',
    base: 'inicio',
    analisisDia: 'Análisis del día',
    inicioFecha: 'Lunes 9 de noviembre · punto de partida',
    inicioTitular: 'Así arranca el grupo',
    inicioSub: '{ix} al cierre',
    inicioTexto: 'Tocá play y mirá cómo se movió la bolsa día por día, contado por sus protagonistas.',
    inicioTexto2: 'Mientras avanza el chat, acá vas a ver qué pasó cada día y por qué importa.',
    resumenFecha: 'Del 10 al 25 de noviembre · 12 ruedas',
    resumenTitular: 'En resumen'
  },

  glosario: {
    'corrección': 'Cuando un índice cae 10% o más desde su récord.',
    'inflación PCE': 'La medida de inflación que más mira la Fed. La "núcleo" deja afuera alimentos y energía, que suben y bajan mucho.',
    'suba de tasas': 'Cuando la Fed sube la tasa de interés para frenar la inflación. Pedir prestado se vuelve más caro y las acciones suelen bajar.',
    'salida a bolsa': 'Cuando una empresa empieza a vender sus acciones al público por primera vez. En inglés se dice IPO.',
    'índice': 'Una canasta de empresas que funciona como termómetro del mercado. El S&P 500 sigue a 500 de las empresas más grandes de Estados Unidos.'
  },

  /* ---------------- Cada día: fecha, titular y panel de análisis ---------------- */
  dias: {
    '10': {
      fecha: 'Martes 10 de noviembre', corta: 'martes 10',
      titular: 'Volvió la inflación',
      que: 'Los precios de octubre subieron más de lo esperado y la Fed dijo que evalúa una [[suba de tasas]] en diciembre, quizás del doble de lo habitual.',
      porque: 'Cuando suben las tasas, pedir prestado cuesta más y los bonos rinden más: las acciones pierden atractivo. Por eso la bolsa reacciona con solo escuchar la posibilidad.'
    },
    '11': {
      fecha: 'Miércoles 11 de noviembre', corta: 'miércoles 11',
      titular: 'La IA levanta a todos',
      que: 'Las acciones de chips volaron (algunas subieron 10%) y el S&P marcó su punto más alto del período: 7.619.',
      porque: 'La inteligencia artificial es hoy el gran motor de la bolsa: cuando a los chips les va bien, arrastran a todo el [[índice]].'
    },
    '12': {
      fecha: 'Jueves 12 de noviembre', corta: 'jueves 12',
      titular: 'Se fue Jensen Huang',
      que: 'Renunció el CEO de Nvidia. La acción abrió con una caída de 14% y terminó cerca de −4%.',
      porque: 'Nvidia es una de las empresas más grandes del [[índice]], así que lo que le pasa mueve a todo el mercado. Que recuperara buena parte en el mismo día mostró que el golpe no fue total.'
    },
    '13': {
      fecha: 'Viernes 13 de noviembre', corta: 'viernes 13',
      titular: 'Buena semana, final flojo',
      que: 'El S&P cerró la semana con +2,5%, la mejor desde agosto, aunque terminó con dos días seguidos en baja.',
      porque: 'El balance de la semana fue positivo, pero el envión de la IA empezaba a perder fuerza: el Nasdaq cayó 0,9% el viernes.'
    },
    '16': {
      fecha: 'Lunes 16 de noviembre', corta: 'lunes 16',
      titular: 'Dudas sobre la IA',
      que: 'Los inversores vendieron tecnología por dudas sobre si las enormes inversiones en IA van a dar resultado. El Nasdaq cayó cerca de 2,5%.',
      porque: 'Buena parte de la suba de la bolsa se apoya en la promesa de la IA. Cuando se duda de esa promesa, cae justo lo que más había subido.'
    },
    '17': {
      fecha: 'Martes 17 de noviembre', corta: 'martes 17',
      titular: 'Todo en rojo',
      que: 'Cayeron 17 de cada 20 acciones del S&P y los 11 sectores terminaron en baja. Empezó a circular que Jensen Huang podría volver a Nvidia.',
      porque: 'Cuando caen todos los sectores, ya no es el problema de una industria: es desconfianza general.'
    },
    '18': {
      fecha: 'Miércoles 18 de noviembre', corta: 'miércoles 18',
      titular: 'Buenos resultados, igual en baja',
      que: 'Nvidia presentó resultados mejores de lo esperado, pero el entusiasmo duró poco. Las minutas de la Fed confirmaron que la [[suba de tasas]] de diciembre sigue en pie.',
      porque: 'Fue el quinto día seguido en baja. Cuando el ánimo es negativo, ni las buenas noticias logran darlo vuelta.'
    },
    '19': {
      fecha: 'Jueves 19 de noviembre', corta: 'jueves 19',
      titular: 'La nueva llegó con todo, pero el resto se hundió',
      que: 'Anthropic debutó con la [[salida a bolsa]] más grande de la historia y subió 17%. El resto de las acciones de IA siguió cayendo.',
      porque: 'Una buena noticia no alcanzó para cambiar el ánimo: el S&P cayó 2% y sumó seis días seguidos en baja.'
    },
    '20': {
      fecha: 'Viernes 20 de noviembre', corta: 'viernes 20',
      titular: 'El día que el grupo entró en pánico',
      que: 'Reuters informó que la SEC estaría revisando posibles problemas contables en Nvidia. Fue la peor caída del período: el Nasdaq perdió 5,3% y el S&P 3,7%.',
      porque: 'El S&P quedó más de 10% abajo de su récord: eso se llama [[corrección]]. Y el Dow cerró su peor semana desde marzo de 2020.'
    },
    '23': {
      fecha: 'Lunes 23 de noviembre', corta: 'lunes 23',
      titular: 'Volvió Jensen y volvió la fiesta',
      que: 'Jensen Huang volvió a Nvidia y la acción subió 31,5%. El S&P tuvo su mejor día desde abril de 2025.',
      porque: 'Muestra cuánto pesan unos pocos gigantes: el día que Nvidia subió 31,5%, el S&P tuvo su mejor día en más de un año y medio.'
    },
    '24': {
      fecha: 'Martes 24 de noviembre', corta: 'martes 24',
      titular: 'Bajó el índice, subió la mayoría',
      que: 'Los chips cayeron casi 8% y Anthropic quedó debajo de su precio de salida. Pero la confianza del consumidor sorprendió (103,3 contra 92,2 esperado) y el Dow volvió arriba de 50.000.',
      porque: 'El S&P bajó aunque 7 de cada 10 de sus empresas subieron: en el [[índice]], las gigantes pesan mucho más que el resto.'
    },
    '25': {
      fecha: 'Miércoles 25 de noviembre', corta: 'miércoles 25',
      titular: 'Inflación, aranceles y un susto',
      que: 'La [[inflación PCE]] de octubre dio 3,8% anual (la núcleo, 3,3%) y se anunciaron nuevos aranceles. El S&P llegó a caer 3,2% en el día, pero recuperó casi todo.',
      porque: 'El mercado ya da casi por hecha la [[suba de tasas]] de diciembre. Con la bolsa cerrada por Acción de Gracias, el período termina 4,9% abajo del punto de partida.'
    }
  },

  /* ---------------- El chat: un texto por mensaje, en el orden de datos.js ---------------- */
  chat: {
    '10': [
      'volví 😈 los precios de octubre subieron más de lo esperado',                                   // Inflación
      'tomo nota. diciembre: [[suba de tasas]] en evaluación. hasta podría ser el doble de lo normal',  // La Fed
      'noooo',                                                                                          // Nasdaq
      '{cierre}'                                                                                        // S&P 500 · cierre
    ],
    '11': [
      'LA IA ESTÁ MÁS VIVA QUE NUNCA 🚀 los chips volaron, algunos +10%',  // Nasdaq
      '😎',                                                                // Nvidia
      'tranquilos, chicos, no festejen antes de tiempo',                   // Dow Jones
      '{cierre}'                                                           // S&P 500 · cierre
    ],
    '12': [
      'Jensen Huang (CEO de Nvidia) salió del grupo',     // Sistema
      'QUÉ 😱',                                           // Nasdaq
      'estamos bien. tenemos CEO interina',               // Nvidia
      'Nvidia abrió −14% y terminó cerca de −4%. Yo: {cierre}'  // S&P 500 · cierre
    ],
    '13': [
      'igual la semana fue buena 💪',                              // Dow Jones
      '{cierre} · semana +2,5%, la mejor desde agosto',           // S&P 500 · cierre
      'algo no me cierra…'                                        // Nasdaq
    ],
    '16': [
      'me están vendiendo todo 📉',                                                  // Nasdaq
      '¿y eso por qué?',                                                             // Dow Jones
      'dudas sobre si toda la plata que se gasta en IA va a dar resultado',          // Nasdaq
      '{cierre}'                                                                     // S&P 500 · cierre
    ],
    '17': [
      'hoy cayeron 17 de cada 20 de mis acciones. los 11 sectores en rojo 🟥',  // S&P 500
      'esto ya no es solo tecnología',                                          // Dow Jones
      'dicen que Jensen podría volver si el directorio lo pide 👀',             // Nvidia
      '{cierre}'                                                                // S&P 500 · cierre
    ],
    '18': [
      'resultados del trimestre: mejores de lo esperado ✅',                // Nvidia
      'VAMOOOS',                                                           // Nasdaq
      'ah no. ya está en rojo otra vez',                                   // Nasdaq  ⚠️ PENDIENTE: ese día el Nasdaq cerró en verde
      'minutas publicadas. la [[suba de tasas]] de diciembre sigue en pie', // La Fed
      '{cierre} · quinto día seguido en baja'                              // S&P 500 · cierre
    ],
    '19': [
      'Anthropic se unió al grupo',                                                                // Sistema
      'hola a todos 👋 hoy debuto en la bolsa. la [[salida a bolsa]] más grande de la historia',  // Anthropic
      'bienvenida!! subiste 17% 🎉',                                                              // Nasdaq
      '…pero el resto de la IA sigue cayendo 😬',                                                 // Nasdaq
      '{cierre}'                                                                                  // S&P 500 · cierre
    ],
    '20': [
      '🚨 Reuters: la SEC estaría revisando posibles problemas contables en Nvidia',          // Nasdaq
      '',                                                                                     // Nvidia (solo deja el visto)
      '{cierre} quedé más de 10% abajo de mi récord: entré en [[corrección]]',               // S&P 500 · cierre
      'S&P 500 cambió el nombre del grupo a “Wall Street 📉”',                                // Sistema
      '−8% en la semana. la peor desde marzo de 2020',                                        // Dow Jones
      'yo −10%. borré todo lo que había ganado en el año 🫠'                                  // Nasdaq
    ],
    '23': [
      'Nvidia agregó a Jensen Huang',                               // Sistema
      'VOLVIÓÓÓ 🔥',                                                // Nasdaq
      '+31,5% hoy',                                                 // Nvidia
      '{cierre} · mi mejor día desde abril de 2025',                // S&P 500 · cierre
      'S&P 500 cambió el nombre del grupo a “Wall Street 📈”',      // Sistema
      'no se emocionen'                                             // Dow Jones
    ],
    '24': [
      'se terminó la fiesta. los chips cayeron casi 8% 😩',                                     // Nasdaq
      'quedé abajo de mi precio de salida 🥲',                                                  // Anthropic
      'yo volví arriba de 50.000 😌 la confianza del consumidor dio 103,3 y esperaban 92,2',    // Dow Jones
      '{cierre} ojo: bajé, pero 7 de cada 10 de mis empresas subieron. los gigantes pesan más que el resto'  // S&P 500 · cierre
    ],
    '25': [
      'otra vez yo 😈 [[inflación PCE]] de octubre: 3,8% anual. la núcleo, 3,3%',  // Inflación
      'Aranceles se unió al grupo',                                                // Sistema
      'llegan nuevos aranceles 📦',                                                // Aranceles
      'el mercado ya da casi por hecha la [[suba de tasas]] de diciembre',         // La Fed
      'a la mañana estábamos −3% 😵',                                              // Nasdaq
      '{cierre} llegué a caer 3,2% en el día y recuperé casi todo',                // S&P 500 · cierre
      'yo cerré en verde. feliz Acción de Gracias 🦃 mañana no abrimos'            // Dow Jones
    ]
  },

  /* ---------------- El análisis ---------------- */
  ana: {
    titulo: 'El análisis',
    bajada: 'Qué dicen los números cuando se apaga el chat.',
    // {a} y {b} son fechas que se calculan solas a partir de los datos
    stats: [
      'del pico del {a} al piso del {b}',
      'el peor día: {a}',
      'el mejor día: {a}, el mejor desde abril de 2025',
      'días seguidos en baja, del {a} al {b}'
    ],
    b1: {
      titulo: 'La caída fue, sobre todo, de la tecnología',
      texto: 'Para compararlos, pusimos a los tres índices en 100 el lunes 9. El Nasdaq, lleno de empresas tecnológicas, fue el que más cayó. El Dow, con más empresas tradicionales, fue el que mejor aguantó.',
      banda: 'del pico al piso',
      periodo: 'del 9 al 25',
      pico: 'del pico al piso',
      nota: 'El cierre del Nasdaq del 16/11 es aproximado: se calculó a partir de la variación del 17/11.'
    },
    b2: {
      titulo: 'Los cuatro motores',
      bajada: 'Qué movió a la bolsa y en qué días pegó cada cosa.'
    },
    motores: [
      { titulo: 'La IA y Nvidia', texto: 'El tema que dominó todo: la euforia por los chips, las dudas sobre si la inversión en IA va a rendir, la salida y la vuelta de Jensen Huang, y la noticia de la SEC.' },
      { titulo: 'La inflación y las tasas', texto: 'Cada dato de precios alto acercó una [[suba de tasas]] en diciembre. Al final del período, el mercado ya la daba casi por hecha.' },
      { titulo: 'La salida a bolsa de Anthropic', texto: 'La [[salida a bolsa]] más grande de la historia: subió 17% el primer día, pero el 24 ya estaba debajo de su precio de salida.' },
      { titulo: 'Los aranceles', texto: 'Llegaron últimos, el 25: ese día se anunciaron nuevos aranceles y el S&P llegó a caer 3,2%, aunque recuperó casi todo.' }
    ],
    b3: { titulo: 'Lo que nos dejan estos 15 días' },
    lecciones: [
      { titulo: 'Unos pocos gigantes mueven todo el índice.', texto: 'El 23, Nvidia subió 31,5% y el S&P tuvo su mejor día desde abril de 2025.' },
      { titulo: 'Una buena noticia no siempre alcanza.', texto: 'Nvidia superó lo esperado el 18 y Anthropic debutó con +17% el 19. Aun así, el S&P cayó los dos días.' },
      { titulo: 'La inflación es la música de fondo.', texto: 'Cada dato alto acercó una [[suba de tasas]]: el 10, los precios de octubre; el 25, una [[inflación PCE]] de 3,8%.' },
      { titulo: 'El índice no es todo el mercado.', texto: 'El 24, el S&P bajó 0,5% aunque 7 de cada 10 de sus empresas subieron.' }
    ]
  },

  /* ---------------- Cómo lo hice con Claude ----------------
     Si alguna vez querés marcarlo como borrador otra vez, cambiá
     borrador: false  por  borrador: true  (aparece la etiqueta "Texto provisorio"). */
  proc: {
    titulo: 'Cómo lo hice con Claude',
    bajada: 'La consigna pedía usar exclusivamente Claude. Este es el recorrido, con las decisiones que tomé en cada paso.',
    borrador: false,
    borradorEtiqueta: 'Texto provisorio',
    pasos: [
      { titulo: 'Primero, un brief', texto: 'Antes de pedir nada, escribí un brief con el concepto, los personajes, el guion y los datos. Le pedí a Claude un plan y que me explicara cada decisión técnica en criollo.' },
      { titulo: 'Verificar, no creer', texto: 'Claude recalculó todas las variaciones a partir de los cierres. Coincidían, y además encontró dos frases del guion que no cerraban con los datos.' },
      { titulo: 'Una propuesta que no me convenció', texto: 'La primera propuesta visual era prolija, pero no sorprendía. Le pedí algo más premium.', img: 'proceso-1.jpg', pie: 'La primera propuesta: un chat claro, estilo celular.' },
      { titulo: 'Tres caminos', texto: 'Claude armó tres direcciones distintas sobre el mismo día: edición especial, de noche y sobre el gráfico.', img: 'proceso-2.jpg', pie: 'Las tres direcciones, mostrando el viernes 20.' },
      { titulo: 'Decidir viendo, no imaginando', texto: 'Para elegir, pedí una demo de las tres funcionando. Elegí "De noche", aunque Claude recomendaba otra.', img: 'proceso-3.jpg', pie: 'La demo animada con los tres estilos.' },
      { titulo: 'Volver a la consigna', texto: 'Releímos el mail: el tema era una excusa para ver cómo trabajo con IA y cómo comunico. Por eso sumé el análisis y esta sección.' },
      { titulo: 'Mirarla como alguien de afuera', texto: 'Con la página armada, marqué lo que no funcionaba: la portada quedaba vacía, el celular no parecía real y el chat iba demasiado rápido para leerlo. Claude me dio opciones y elegí un iPhone con notificaciones, 8 días clave con saltos y un ritmo pensado para leer.' },
      { titulo: 'Revisar cada número', texto: 'Antes de publicar, pedí revisar todos los números. Claude armó un script que compara la página con los datos verificados: 360 controles, más 132 sobre lo que se ve en pantalla, en los dos idiomas. Encontró una frase suya que exageraba un dato y la corregimos.' },
      { titulo: 'Cómo está hecha', texto: 'HTML, CSS y JavaScript, sin frameworks: carga rápido y no depende de nada externo. Los textos en español y en inglés están en archivos separados del código. Publicada en Vercel y también como Artifact dentro de Claude.' }
    ]
  },

  /* ---------------- Fuentes ---------------- */
  fuentes: {
    titulo: 'Fuentes',
    grupos: [
      { medio: 'AP', tema: 'Cierres diarios ("How major US stock indexes fared")', links: [
        { t: '10/11', url: 'https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-tuesday-11102026-nid10112026/' },
        { t: '12/11', url: 'https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-thursday-11122026-nid12112026/' },
        { t: '17/11', url: 'https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-tuesday-11172026-nid17112026/' },
        { t: '18/11', url: 'https://wtop.com/national/2026/11/how-major-us-stock-indexes-fared-wednesday-11-18-2026' },
        { t: '20/11', url: 'https://finance.yahoo.com/markets/stocks/articles/major-us-stock-indexes-fared-213016263.html' },
        { t: '25/11', url: 'https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-wednesday-11252026-nid25112026/' }
      ] },
      { medio: 'Reuters', tema: 'La renuncia de Jensen Huang', links: [
        { t: '12/11', url: 'https://www.nst.com.my/amp/business/corporate/2026/11/1576568/wall-street-ends-lower-nvidia-ceo-resigns-us-yields' }
      ] },
      { medio: 'CNBC', tema: 'La semana del 13/11 y la corrección del 20/11', links: [
        { t: '13/11', url: 'https://www.cnbc.com/2026/11/12/stock-market-today-live-updates.html' },
        { t: '20/11', url: 'https://www.cnbc.com/2026/11/19/stock-market-today-live-updates.html' }
      ] },
      { medio: 'The Glass Desk', tema: 'Resumen semanal: Nvidia, Anthropic y la SEC', links: [
        { t: '20/11', url: 'https://theglassdesk.substack.com/p/weekly-market-review-nov-20-2026' }
      ] },
      { medio: 'Yahoo Finance', tema: 'El rebote del 23/11; la inflación PCE y la suba de tasas del 25/11', links: [
        { t: '23/11', url: 'https://finance.yahoo.com/markets/stocks/articles/stock-market-news-nov-24-080800306.html' },
        { t: '25/11', url: 'https://finance.yahoo.com/markets/live/stock-market-today-wednesday-november-25-dow-sp-500-nasdaq-pce-inflation-data-091428237.html' }
      ] },
      { medio: 'GSM Global News', tema: 'El cierre del 24/11: chips y confianza del consumidor', links: [
        { t: '24/11', url: 'https://gsmglobalnews.com/article/d20261125-gap0220-mktclose1.html' }
      ] },
      { medio: 'Coffee Grounds', tema: 'El 24/11: Nvidia, Anthropic y cuántas acciones subieron', links: [
        { t: '24/11', url: 'https://coffeegroundstrading.substack.com/p/the-coffee-grounds-newsletter-november-d05' }
      ] },
      { medio: 'Blockonomi', tema: 'El 25/11: inflación PCE núcleo y aranceles', links: [
        { t: '25/11', url: 'https://blockonomi.com/stock-market-today-nasdaq-slides-3-5-as-inflation-tariffs-and-chip-losses-hit/' }
      ] }
    ]
  },

  pie: {
    aviso: 'Explica lo que pasó, no es una recomendación de inversión.',
    hecho: 'Hecho con Claude · noviembre de 2026'
  }
};
