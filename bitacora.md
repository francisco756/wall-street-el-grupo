# Bitácora del proceso

Registro de cómo se hizo el proyecto con Claude: qué pediste, qué propuso Claude y qué decidiste. Sirve como material para la sección "Cómo lo hice con Claude" y para contarlo en la entrevista.

---

## Jueves 26 de noviembre de 2026

**1. El brief.**
Escribiste un brief completo (concepto, personajes, guion, datos verificados, fuentes) y pediste un plan antes de cualquier código, con las decisiones técnicas explicadas en criollo.

**2. Verificación de los datos.**
Claude recalculó todas las variaciones diarias de los tres índices a partir de los cierres y coincidieron con la tabla. También coincidieron los resúmenes (−9,3% del pico al piso, −4,9% al final, −8% del Dow y −10% del Nasdaq en la semana del 16 al 20).
Marcó dos frases del guion que no coincidían con los datos:
- 13/11, "semana +2,5%": el gráfico arranca el 9/11 y del 9 al 13 el S&P casi no se movió (+0,2%). La suba de la semana pasó el lunes 9 y no se vería.
- 18/11, el Nasdaq dice "ya está en rojo otra vez", pero ese día cerró en verde (+0,42%).

**3. Primera propuesta visual.**
Claude propuso un chat estilo celular con azul marino y amarillo resaltador.
Tu respuesta: no te cerraba; querías una sensación premium o innovadora.

**4. Tres direcciones.**
Claude armó tres alternativas, todas mostrando el mismo día (20/11):
- A · Edición especial: premium clásico, estilo suplemento de diario financiero.
- B · De noche: cinematográfico; la luz de fondo cambia con el mercado.
- C · Sobre el gráfico: los mensajes cuelgan de la línea del S&P.
Claude recomendó la C.

**5. Demo funcionando.**
Pediste ver algo de las tres para poder decidir. Claude armó una demo animada con tres días reales (19, 20 y 23/11) en los tres estilos, con un botón para cambiar entre ellos.

**6. Volver a la consigna.**
Compartiste el mail original. Claude lo leyó así: lo que se evalúa es cómo trabajás con IA y cómo comunicás. Propuso que la sección del proceso tenga peso propio y que el resumen quede fijado arriba del chat.

**7. Elección: dirección B.**
La C te pareció chata. Elegiste la B. Claude propuso sumarle a la B el gráfico que se dibuja junto con el chat, para no perder la relación causa-efecto.

**8. Estructura final.**
Preguntaste si un solo chat no quedaba corto. Decidiste:
1. El chat primero, como gancho.
2. Más abajo, un análisis fácil de leer, con animaciones al hacer scroll.
3. La sección "Cómo lo hice con Claude", con la misma lógica.

Sobre "los últimos 15 días": se va a explicar el criterio en la página. Queda la opción de sumar el viernes 27 como epílogo.

**9. El stack.**
Antes de construir preguntaste qué tecnología se iba a usar. Claude propuso HTML, CSS y JavaScript sin frameworks, explicó por qué no React ni Next.js para una sola página estática, y vos aprobaste.

**10. La página completa.**
Claude construyó la versión final en la dirección B:
- Portada con el resumen "en 30 segundos" y los integrantes del grupo.
- El chat de los 12 días, con el gráfico que se dibuja junto con cada cierre, la luz que cambia con el mercado, el temblor del 20 y el festejo del 23.
- El análisis con animaciones al hacer scroll: cifras clave, los tres índices comparados en 3D, los cuatro motores y las cuatro lecciones.
- "Cómo lo hice con Claude", con capturas reales de cada etapa (texto provisorio, para que lo reescribas).
- Inglés por defecto y español con un botón; versión para celular con el análisis en un cajón.

Decisión de diseño: solo modo oscuro, porque la dirección B es "de noche" por concepto.

Las cifras del análisis (caída del pico al piso, peor y mejor día, racha de bajas) se calculan solas a partir de los cierres, para que no puedan contradecir los datos. Así apareció un dato nuevo: el S&P bajó **7 días seguidos**, del 12 al 20/11.

**11. Primera revisión tuya.**
Marcaste tres cosas:
- La portada quedaba vacía a la derecha.
- El celular parecía "petiso".
- Con tantos días, el chat iba rápido y no se podía leer.

Claude te dio opciones y elegiste:
- **Portada:** un iPhone inclinado con la pantalla bloqueada, donde van apareciendo las notificaciones del grupo.
- **Celular del chat:** con proporciones de iPhone (isla, botones laterales, barra de estado).
- **Chat:** 8 días clave (10, 11, 12, 16, 19, 20, 23 y 25). Los otros 4 aparecen como un "salto" corto (⏩) y el gráfico los dibuja igual. El ritmo ahora depende del largo de cada mensaje, para que se pueda leer: el chat completo dura unos 2,8 minutos a velocidad normal.

De paso, quedaron fuera del chat las dos frases con dudas: la de la semana +2,5% (13/11) y la del Nasdaq "en rojo" (18/11).

**12. Fecha y hora reales.**
Pediste que el iPhone de la portada mostrara la fecha y la hora del momento. Ahora las toma del reloj de quien mira la página, en el formato de cada idioma.

**13. Revisión final de números.**
Se hizo en tres pasos:

1. **Un script que se puede volver a correr** (`verificacion/verificar-numeros.js`). Hace 360 controles:
   - los cierres de los 3 índices contra la tabla del brief;
   - las variaciones diarias;
   - los cierres del chat contra el guion;
   - 20 afirmaciones del brief que se pueden calcular: pico, piso, −9,3%, −4,9%, el −8% del Dow, el −10% del Nasdaq, las rachas en baja, el Dow arriba de 50.000…;
   - que los números sean los mismos en español y en inglés, en 236 textos;
   - que haya un texto por cada mensaje del chat.

   Resultado: 0 diferencias. Para comprobar que el script realmente detecta errores, se metió uno a propósito y lo marcó.
2. **Lo que se ve en pantalla.** Con el chat reproducido entero se revisaron el panel de cada día en los 3 índices, los cierres del chat, los saltos, el resumen, la cinta de la portada, las cifras del análisis, la leyenda y el gráfico. Fueron 132 controles entre español e inglés: 0 diferencias.
3. **A mano, los números que no salen de la tabla** (vienen de las fuentes del brief). Todos coinciden con el brief. Se corrigió una frase escrita por Claude: el panel del 11/11 decía "algunas más de 10%" y el brief dice "+10%". Quedó "algunas subieron 10%".

**14. Publicación.**
Elegiste publicar con GitHub + Vercel y guardar el proyecto en Documentos. Para hacerlo:
- Claude preparó el repositorio: README, `.gitignore` y un `vercel.json` que publica solo la carpeta `sitio/`. Los cambios figuran con tu usuario de GitHub y un email anónimo.
- Lo subió a github.com/francisco756/wall-street-el-grupo.
- Vos lo importaste en Vercel con 4 clics, porque autorizar el acceso a tu GitHub es un permiso que solo podés dar vos. El conector oficial de Vercel solo permite consultar, no publicar.

La página quedó en **https://wall-street-el-grupo.vercel.app**. Claude la revisó publicada: carga todo, sin errores, y los archivos del proceso no quedan expuestos.

**15. Vista previa para compartir el link.**
Se agregó una imagen de 1200×630 con el título y dos mensajes del chat, para que aparezca al pegar el link en WhatsApp, LinkedIn o un mail. Se genera desde una plantilla HTML con Edge sin ventana (`herramientas/`).

**16. También como Artifact de Claude.**
Preguntaste si se podía publicar como Artifact. La recomendación de Claude fue sumarlo como complemento y dejar Vercel como link principal, porque es público y no pide iniciar sesión. Vos lo aprobaste.

Para publicarlo hubo que adaptar tres cosas:
- La página va sin el esqueleto HTML, que Claude agrega solo. Un script la arma a partir de `sitio/index.html`, así que hay una sola página que mantener.
- La barra de arriba deja lugar a la isla del iPhone.
- Las secciones con animación al hacer scroll solo se esconden si el navegador puede revelarlas; si no, se ven desde el principio.

Los dos últimos ajustes también mejoraron la versión de Vercel. Además, el último paso de "Cómo lo hice" ahora menciona que la página está publicada dentro de Claude.

## Viernes 27 de noviembre de 2026

**17. Lista para enviar.**
Pediste dejarla lista para mandarla. Claude cerró el texto de "Cómo lo hice con Claude" a partir de esta bitácora, en primera persona y en los dos idiomas, y le sumó dos pasos: tu revisión con la página ya armada y la revisión final de números. Se sacó la etiqueta "Texto provisorio" y se publicó en Vercel y en el Artifact. El guion para presentarla en la entrevista queda para después.

**18. Chat más claro en el celular.**
Marcaste que en el celular el chat no se notaba. Claude le sumó un fondo propio con dibujitos, burbujas con más contraste y letra más grande. También hizo que el chat ocupe toda la pantalla al llegar y puso una tarjeta de bienvenida en lugar de la pantalla vacía.

## Jueves 3 de diciembre de 2026

**19. Español primero.**
Pediste que la página arranque en español. Ahora abre en español, con el botón EN para pasarla a inglés; si alguien ya eligió un idioma, se respeta. La vista previa del link (título, descripción e imagen) también pasó a español. El Artifact ahora se publica con los mismos archivos de `sitio/`, así que se eliminó la copia adaptada.
