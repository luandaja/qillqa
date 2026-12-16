// Pinta en redondo, recortadas a lo que se ve (58 mm), las piezas de una o más ciudades: los cuatro dibujos, la foto y el título.
//   pnpm -s tsx tools/redondos.ts <ciudad>[,<ciudad>…] --out ruta.png [--size 300]
import { createCanvas } from '@napi-rs/canvas';
import { writeFileSync } from 'node:fs';
import { loadPictures, shapePath, sourcesFrom, surfaces } from './engine-node';
import { loadTemplates } from './load-templates';
import { paintPiece } from '../src/lib/botones/pieza';
import { uid, type Design } from '../src/lib/botones/model';

const args = process.argv.slice(2), flag = (k: string) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const size = Number(flag('--size') ?? 300), ids = args[0].split(','), bad: string[] = [];
const rows = await Promise.all(ids.map(async (id) => (await loadTemplates([`lug-${id}-`])).filter((t) => !/-foto-/.test(t.id) && Boolean((t as { variants?: object }).variants)).sort((a, b) => Number(/-(foto|titulo)$/.test(a.id)) - Number(/-(foto|titulo)$/.test(b.id))).map((t): Design => {
  const x = t as unknown as { make: (s: string) => never; variants?: { round?: (s: string) => never } }, m = x.variants!.round!('round') as Pick<Design, 'bg' | 'layers'>, d = { id: uid(), name: t.name, shape: 'round', qty: 1, updated: 0, ...m } as Design;
  const kb = JSON.stringify(d).length / 1024, names = d.layers.map((l) => l.name), dos = names.find((n, i) => names.indexOf(n) !== i);
  if (d.layers.length > 60) bad.push(`${t.id}: ${d.layers.length} capas`); if (kb > 40) bad.push(`${t.id}: ${kb.toFixed(1)} KB`); if (dos) bad.push(`${t.id}: dos capas «${dos}»`);
  return d;
})));
const all = rows.flat(), sources = sourcesFrom(await loadPictures(all)), pad = 12, c = createCanvas((size + pad) * Math.max(...rows.map((r) => r.length)) + pad, (size + pad) * rows.length + pad), ctx = c.getContext('2d');
ctx.fillStyle = '#d9dcd6'; ctx.fillRect(0, 0, c.width, c.height);
rows.forEach((r, j) => r.forEach((d, i) => {
  const sh = surfaces.shapeOf('round'), k = size / sh.face, over = (-(sh.side - sh.face) / 2) * k;
  ctx.save(); ctx.translate(pad + i * (size + pad), pad + j * (size + pad)); ctx.beginPath(); shapePath(ctx as never, sh, sh.face, size / 2, size / 2, k); ctx.clip(); ctx.translate(over, over); paintPiece(ctx as never, d, k, sources as never); ctx.restore();
}));
writeFileSync(flag('--out')!, c.toBuffer('image/png'));
console.log(bad.length ? bad.join('\n') : 'Bien.');
