/* Arma la versión para Artifact de Claude a partir de sitio/index.html.
   Claude agrega solo el esqueleto HTML (doctype, head, body) al publicar,
   así que acá se deja el título, las tipografías, el CSS y el contenido.
   Uso:  node herramientas/armar-artifact.js  →  artifact/wall-street.html */
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(raiz, 'sitio', 'index.html'), 'utf8');

const cuerpo = html.split(/<body[^>]*>/)[1].split('</body>')[0].trim();
const fuentes = html.match(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/)[0];

const pagina = [
  '<title>Wall Street, the group chat</title>',
  '<!-- Generado por herramientas/armar-artifact.js a partir de sitio/index.html. No editar a mano. -->',
  '<link rel="preconnect" href="https://fonts.googleapis.com">',
  '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
  fuentes,
  '<link rel="stylesheet" href="estilos.css">',
  '',
  cuerpo,
  ''
].join('\n');

fs.mkdirSync(path.join(raiz, 'artifact'), { recursive: true });
fs.writeFileSync(path.join(raiz, 'artifact', 'wall-street.html'), pagina);
console.log(`artifact/wall-street.html listo (${(pagina.length / 1024).toFixed(1)} KB)`);
