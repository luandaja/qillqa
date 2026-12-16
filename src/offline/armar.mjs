// Al terminar de armar el sitio: la lista de archivos que se guardan para usarlo sin conexión, dentro de sw.js.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Lo que no hace falta: letras en formato viejo (todos leen woff2), textos sueltos y archivos del servidor. */
const SKIP = /\.(woff|md|txt|map|xml)$|^_(headers|redirects|routes\.json)$|(^|\/)\.|^sw\.js$/;
const huella = (b) => createHash('sha256').update(b).digest('hex').slice(0, 12);

/** `index.html` se pide por su carpeta: así responden los dos servidores, sin redirigir. */
export const addressOf = (file) => file.replace(/(^|\/)index\.html$/, '$1');

export function listOf(dir) {
  const byHash = new Map();
  for (const e of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!e.isFile()) continue;
    const full = join(e.parentPath, e.name), file = relative(dir, full).split(sep).join('/');
    if (SKIP.test(file)) continue;
    const bytes = readFileSync(full), h = huella(bytes), had = byHash.get(h);
    if (had) had.paths.push(addressOf(file)); else byHash.set(h, { paths: [addressOf(file)], size: bytes.length });
  }
  return [...byHash].map(([hash, { paths, size }]) => ({ hash, paths: paths.sort(), size })).sort((a, b) => (a.paths[0] < b.paths[0] ? -1 : 1));
}

export default {
  name: 'qillqa-sin-conexion',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const out = fileURLToPath(dir), list = listOf(out), rows = list.map(({ hash, paths }) => [hash, ...paths]);
      const code = readFileSync(new URL('./sw.js', import.meta.url), 'utf8');
      const version = huella(code + JSON.stringify(rows));
      writeFileSync(join(out, 'sw.js'), code.replace('__VERSION__', version).replace('__LISTA__', () => JSON.stringify(rows)));
      logger.info(`${list.length} archivos, ${(list.reduce((n, f) => n + f.size, 0) / 1e6).toFixed(1)} MB sin comprimir · versión ${version}`);
    },
  },
};
