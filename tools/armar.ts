// Pone imanes cuadrados pegados unos a otros, recortados a lo que se ve (50 mm), para revisar que las uniones sigan de una pieza a la otra.
//   pnpm tsx tools/armar.ts id,id,id/id,id --out ruta.png [--size 320] [--nombre id]      «/» baja a la fila siguiente; «--nombre» deja el de la ciudad solo en esa pieza
import { createCanvas } from '@napi-rs/canvas';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { loadPictures, root, shapePath, sourcesFrom, surfaces } from './engine-node';
import { loadTemplates } from './load-templates';
import { paintPiece } from '../src/lib/botones/pieza';

const args = process.argv.slice(2), flag = (k: string) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const { fromTemplate } = await import('../src/lib/botones/templates/engine');
const size = Number(flag('--size') ?? 320), out = resolve(flag('--out') ?? `${root}/.render/armado.png`), all = await loadTemplates();
const rows = args[0].split('/').map((r) => r.split(',').map((id) => { const t = all.find((x: { id: string }) => x.id === id); if (!t) throw new Error(`No existe ${id}`); return fromTemplate(t, 'square'); }));
const solo = flag('--nombre');
if (solo) { const { putName } = await import('../src/lib/proyectos/rotulo'), i = args[0].split(/[,/]/).indexOf(solo); putName(rows.flat(), rows.flat()[i]); }
const sources = sourcesFrom(await loadPictures(rows.flat())), pad = 24, c = createCanvas(size * Math.max(...rows.map((r) => r.length)) + pad * 2, size * rows.length + pad * 2), ctx = c.getContext('2d');
ctx.fillStyle = '#d9dcd6'; ctx.fillRect(0, 0, c.width, c.height);
rows.forEach((r, j) => r.forEach((d, i) => {
  const sh = surfaces.shapeOf(d.shape), k = size / sh.face, over = (-(sh.side - sh.face) / 2) * k;
  ctx.save(); ctx.translate(pad + i * size, pad + j * size); ctx.beginPath(); shapePath(ctx as never, sh, sh.face, size / 2, size / 2, k); ctx.clip();
  ctx.translate(over, over); paintPiece(ctx as never, d, k, sources as never); ctx.restore();
}));
mkdirSync(dirname(out), { recursive: true }); writeFileSync(out, c.toBuffer('image/png'));
console.log(out);
