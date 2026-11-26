# Wall Street, the group chat · Wall Street, el grupo

The last 15 days of the US stock market (November 10–25, 2026), told as a group chat between the players themselves: the indexes, Nvidia, the Fed, inflation, Anthropic and tariffs. Built entirely with Claude for a job interview assignment.

Los últimos 15 días de la bolsa de Estados Unidos (del 10 al 25 de noviembre de 2026), contados como un chat grupal entre sus protagonistas. Hecho completamente con Claude para una consigna de entrevista laboral.

## Qué hay en este repositorio

| Carpeta | Qué es |
|---|---|
| `sitio/` | La página publicada: HTML, CSS y JavaScript, sin frameworks. |
| `sitio/datos/datos.js` | Los cierres de los índices y la estructura del chat. |
| `sitio/textos/es.js`, `sitio/textos/en.js` | Todos los textos, en español y en inglés. |
| `verificacion/` | Script que compara cada número de la página con los datos verificados. |
| `prototipo/` | La demo con las tres direcciones visuales que se usó para elegir el diseño. |
| `guion/` | El guion en inglés, preparado para revisión. |
| `bitacora.md` | Registro del proceso: qué se pidió, qué propuso Claude y qué se decidió. |
| `herramientas/` | Scripts: la imagen de vista previa (`generar-og.ps1`) y la versión para Artifact de Claude (`armar-artifact.js`). |
| `artifact/` | La página preparada para publicarse como Artifact de Claude (se genera a partir de `sitio/index.html`). |

Publicada en **https://wall-street-el-grupo.vercel.app** y, además, como Artifact dentro de Claude.

## Cómo verla en la compu

Abrí `sitio/index.html` con doble clic.

## Cómo verificar los números

```
node verificacion/verificar-numeros.js
```

## Publicación

En Vercel, sin paso de compilación: `vercel.json` indica que se publica la carpeta `sitio/`.

Explica lo que pasó, no es una recomendación de inversión.
