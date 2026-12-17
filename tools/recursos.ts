// Saca de las plantillas los dibujos que se sostienen solos y los deja como recursos de «Elementos».
//   pnpm tsx tools/recursos.ts                 → saca los que falten y rehace el registro
//   pnpm tsx tools/recursos.ts trompo,condor   → vuelve a sacar esos (pisa lo que se haya retocado a mano)
//   pnpm tsx tools/recursos.ts --todos         → vuelve a sacar todos
//   … --hoja ruta.png                          → además, una lámina con cada uno chico y grande, sobre claro y oscuro
//
// MANDAN los SVG de public/botones/assets/recursos/. Las plantillas de donde salieron (`.render/rehechas/`) son borradores que
// no están en git: sirven para sacar un dibujo la primera vez y pueden no estar. Un recurso se retoca en su SVG.
//
// Cada SVG es plano a propósito: un <path> por color, sin grupos, estilos ni transform, con el origen en el centro y el lado
// largo en 200. Así `src/lib/botones/recurso-capas.ts` lo vuelve capas del editor sin calcular nada.
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { root, surfaces } from './engine-node';
import { boxOf, clamp, move, parse, subpaths, write, type Box, type Matrix, type Seg } from './recursos-trazo';
import { LISTA, type Extra, type Receta } from './recursos-lista';
import { fromTemplate, fitsOf } from '../src/lib/botones/templates/engine';
import type { ShapeLayer } from '../src/lib/botones/model';

const SOURCES = join(root, '.render/rehechas'), OUT = join(root, 'public/botones/assets/recursos'), REGISTRY = join(root, 'src/lib/botones/recursos.ts');
const LONG = 200, MAX_BYTES = 35_000;
const PUBLISHED = ['src/lib/botones/templates', 'src/lib/proyectos/plantillas'].map((d) => join(root, d));

interface Part { name: string; segs: Seg[]; fill?: string; holes: boolean; stroke: number; ink?: string; dash: number; opacity: number }

/** Las capas de la receta: «Nombre», «Nombre*» (empieza así), «Una … Otra» (de una a otra) y, con «-» delante, las que no van. */
function choose(layers: ShapeLayer[], recipe: string, id: string) {
  const want = new Set<ShapeLayer>();
  for (const raw of recipe.split('|').map((x) => x.trim())) {
    const out = raw.startsWith('-'), q = out ? raw.slice(1) : raw, [from, to] = q.split(' … ');
    const is = (l: ShapeLayer, n: string) => (n.endsWith('*') ? l.name.startsWith(n.slice(0, -1)) : l.name === n);
    let list: ShapeLayer[];
    if (to) {
      const a = layers.findIndex((l) => is(l, from)), b = layers.findLastIndex((l) => is(l, to));
      list = a >= 0 && b >= a ? layers.slice(a, b + 1) : [];
    } else list = layers.filter((l) => is(l, q));
    if (!list.length) throw new Error(`${id}: la plantilla no tiene la capa «${q}»`);
    list.forEach((l) => (out ? want.delete(l) : want.add(l)));
  }
  return layers.filter((l) => want.has(l));
}

/** Color de seis cifras; si trae transparencia («#f0cf7acc»), va aparte. */
const alpha = (c: string) => (c.length === 9 ? parseInt(c.slice(7), 16) / 255 : 1);
const hex = (c: string) => { const h = c.toLowerCase(); return h.length === 4 ? `#${[...h.slice(1)].map((x) => x + x).join('')}` : h.slice(0, 7); };

async function partsOf(r: Receta): Promise<Part[]> {
  // primero el borrador; si no hay, la plantilla publicada (`src/lib/…/<carpeta>/<id>.ts`)
  const file = [SOURCES, ...PUBLISHED.flatMap((d) => readdirSync(d).map((f) => join(d, f)))].map((d) => join(d, `${r.de}.ts`)).find(existsSync);
  if (!file) throw new Error(`${r.id}: no está ${r.de}.ts ni en ${SOURCES} ni entre las plantillas`);
  const t = (await import(pathToFileURL(file).href)).default;
  const at = r.forma ?? (t.product ? surfaces.areaIn(t.product, undefined, t.zone) : ['round', 'square', 'heart', 'round25'].find((z) => fitsOf(t).includes(z as never)));
  const layers = fromTemplate(t, at).layers.filter((l): l is ShapeLayer => l.type === 'shape' && Boolean(l.drawing));
  const parts = choose(layers, r.capas, r.id).flatMap((l, i) => {
    const [bw, bh] = l.drawing!.box, a = (l.rot * Math.PI) / 180, sx = l.w / bw, sy = l.h / bh;
    const m: Matrix = [Math.cos(a) * sx, Math.sin(a) * sx, -Math.sin(a) * sy, Math.cos(a) * sy, l.x, l.y];
    let segs = move(parse(l.drawing!.d), m);
    if (r.caja || r.radio) {
      const [x0, y0, x1, y1] = r.caja ?? [-Infinity, -Infinity, Infinity, Infinity], R = r.radio ?? Infinity;
      segs = subpaths(segs).filter((p) => { const b = boxOf(p), x = (b[0] + b[2]) / 2, y = (b[1] + b[3]) / 2; return x >= x0 && x <= x1 && y >= y0 && y <= y1 && Math.hypot(x, y) <= R; }).flat();
    }
    if (r.hueco && !i) segs = [...segs, ...parse(`M${-r.hueco} 0a${r.hueco} ${r.hueco} 0 1 1 ${2 * r.hueco} 0a${r.hueco} ${r.hueco} 0 1 1 ${-2 * r.hueco} 0z`)];
    if (r.gira) { const g = (r.gira * Math.PI) / 180; segs = move(segs, [Math.cos(g), Math.sin(g), -Math.sin(g), Math.cos(g), 0, 0]); }
    if (r.recorta) segs = clamp(segs, r.recorta, !l.filled);
    if (!segs.length) return [];
    if (l.surface || l.gradient) console.warn(`${r.id}: «${l.name}» tiene un relleno que no pasa; queda en color liso`);
    const ink = (c: string) => hex(r.tintas?.[l.name] ?? r.tintas?.[hex(c)] ?? c);
    return [{ name: l.name, segs, holes: Boolean(l.drawing!.holes || (r.hueco && !i)), fill: l.filled ? ink(l.fill) : undefined, stroke: l.stroke, ink: l.stroke ? ink(l.strokeColor) : undefined, dash: l.dash ?? 0, opacity: l.opacity * alpha(l.filled ? l.fill : l.strokeColor) }];
  });
  const plain = ([name, fill, d]: Extra): Part => {
    if (d !== 'fondo') return { name, fill, segs: parse(d), holes: true, stroke: 0, dash: 0, opacity: 1 };
    const b = parts.map((p) => boxOf(p.segs)), x0 = Math.min(...b.map((q) => q[0])), y0 = Math.min(...b.map((q) => q[1])), x1 = Math.max(...b.map((q) => q[2])), y1 = Math.max(...b.map((q) => q[3]));
    return { name, fill, segs: parse(`M${x0} ${y0}H${x1}V${y1}H${x0}Z`), holes: false, stroke: 0, dash: 0, opacity: 1 };
  };
  return [...(r.debajo ? [plain(r.debajo)] : []), ...parts, ...(r.encima ? [plain(r.encima)] : [])];
}

/* ---------- juntar colores ---------- */

const PX = 420;
function picture(parts: Part[], box: Box) {
  const k = PX / Math.max(box[2] - box[0], box[3] - box[1]), c = createCanvas(Math.ceil((box[2] - box[0]) * k) + 4, Math.ceil((box[3] - box[1]) * k) + 4), x = c.getContext('2d');
  // sobre un color que nadie usa: en lo transparente no hay color que comparar
  x.fillStyle = '#7f92a8'; x.fillRect(0, 0, c.width, c.height);
  x.setTransform(k, 0, 0, k, 2 - box[0] * k, 2 - box[1] * k);
  for (const p of parts) {
    const path = new Path2D(write(p.segs, 4)) as never;
    x.globalAlpha = p.opacity;
    if (p.fill) { x.fillStyle = p.fill; x.fill(path, p.holes ? 'evenodd' : 'nonzero'); }
    if (p.ink) { Object.assign(x, { strokeStyle: p.ink, lineWidth: p.stroke, lineJoin: 'round', lineCap: 'round' }); x.setLineDash(p.dash ? [p.dash, p.dash + p.stroke] : []); x.stroke(path); }
  }
  return x.getImageData(0, 0, c.width, c.height).data;
}
/** Cuántos píxeles cambian de verdad (no los del borde suavizado). */
function off(a: Uint8ClampedArray, b: Uint8ClampedArray, far: number) {
  let off = 0;
  for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) + Math.abs(a[i + 3] - b[i + 3]) > far) off++;
  return off;
}
const same = (a: Uint8ClampedArray, b: Uint8ClampedArray) => off(a, b, 45) <= 4;
const look = (p: Part) => [p.fill, p.ink, p.stroke.toFixed(2), p.dash, p.opacity].join();
const area = (p: Part) => { const b = boxOf(p.segs); return (b[2] - b[0]) * (b[3] - b[1]); };

/** Un color, una capa: se juntan las del mismo color siempre que el dibujo quede igual. Menos capas que editar y que pesar. */
function merge(parts: Part[], box: Box) {
  const goal = picture(parts, box);
  let list = parts;
  for (let j = 1; j < list.length; j++) {
    for (let i = j - 1; i >= 0; i--) {
      const a = list[i], b = list[j];
      if (look(a) !== look(b) || a.opacity < 1) continue;
      const joined = { ...a, name: area(b) > area(a) * 1.5 ? b.name : a.name, segs: [...a.segs, ...b.segs] };
      const tries = [...new Set([a.holes, b.holes])].flatMap((holes) => [
        list.toSpliced(j, 1).with(i, { ...joined, holes }), // lo de arriba baja
        list.with(j, { ...joined, holes }).toSpliced(i, 1), // lo de abajo sube
      ]);
      const ok = tries.find((t) => same(goal, picture(t, box)));
      if (ok) { list = ok; j--; break; }
    }
  }
  return list;
}

/* ---------- escribir ---------- */

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const n2 = (v: number) => String(Math.round(v * 100) / 100);
async function extract(r: Receta) {
  const raw = await partsOf(r);
  if (!raw.length) throw new Error(`${r.id}: no quedó nada`);
  const all = raw.map((p) => { const b = boxOf(p.segs), e = p.stroke / 2; return [b[0] - e, b[1] - e, b[2] + e, b[3] + e]; });
  const box: Box = [Math.min(...all.map((b) => b[0])), Math.min(...all.map((b) => b[1])), Math.max(...all.map((b) => b[2])), Math.max(...all.map((b) => b[3]))];
  const w = box[2] - box[0], h = box[3] - box[1], k = LONG / Math.max(w, h), W = Math.ceil(w * k * 10) / 10, H = Math.ceil(h * k * 10) / 10;
  const parts = merge(raw, box);
  const last = parts.map((p) => ({ ...p, stroke: p.stroke * k, dash: p.dash * k, segs: move(p.segs, [k, 0, 0, k, (-(box[0] + box[2]) / 2) * k, (-(box[1] + box[3]) / 2) * k]) }));
  // lo que se va a escribir, con sus números redondeados y de vuelta a su lugar, contra la plantilla
  const back: Matrix = [1 / k, 0, 0, 1 / k, (box[0] + box[2]) / 2, (box[1] + box[3]) / 2];
  const bad = off(picture(raw, box), picture(last.map((p, i) => ({ ...parts[i], segs: move(parse(write(p.segs)), back) })), box), 160);
  if (bad > 12) console.warn(`${r.id}: ${bad} píxeles distintos a la plantilla`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n2(-W / 2)} ${n2(-H / 2)} ${n2(W)} ${n2(H)}">\n${last.map((p) => {
    const d = write(p.segs);
    return `<path data-capa="${esc(p.name)}" fill="${p.fill ?? 'none'}"${p.holes ? ' fill-rule="evenodd"' : ''}${p.ink ? ` stroke="${p.ink}" stroke-width="${n2(p.stroke)}" stroke-linecap="round" stroke-linejoin="round"${p.dash ? ` stroke-dasharray="${n2(p.dash)} ${n2(p.dash + p.stroke)}"` : ''}` : ''}${p.opacity < 1 ? ` opacity="${n2(p.opacity)}"` : ''} d="${d}"/>`;
  }).join('\n')}\n</svg>\n`;
  if (svg.length > MAX_BYTES) console.warn(`${r.id}: pesa ${(svg.length / 1000).toFixed(1)} KB`);
  writeFileSync(join(OUT, `${r.id}.svg`), svg);
  console.log(`${r.id}: ${raw.length} → ${parts.length} capas, ${(svg.length / 1000).toFixed(1)} KB`);
}

/** El registro sale de la lista (nombre, categoría, etiquetas) y del viewBox de cada SVG. */
function register() {
  const rows = LISTA.map((r) => {
    const [, , w, h] = /viewBox="([^"]+)"/.exec(readFileSync(join(OUT, `${r.id}.svg`), 'utf8'))![1].split(' ').map(Number);
    const s = (v: string) => `'${v.replace(/'/g, "\\'")}'`;
    return `  { id: ${s(`recurso-${r.id}`)}, pack: 'recursos', category: ${s(r.categoria)}, label: ${s(r.nombre)}, tags: [${r.etiquetas.map(s).join(', ')}], file: ${s(`recursos/${r.id}.svg`)}, w: ${w}, h: ${h}, recolor: false },`;
  });
  writeFileSync(REGISTRY, `// Generado por tools/recursos.ts a partir de tools/recursos-lista.ts y de los SVG de public/botones/assets/recursos/ (esos mandan).
// No se edita a mano. Un id o un archivo publicado no se renombra ni se borra: hay diseños guardados y enlaces que los nombran.
import type { Asset } from './assets';

/** Las categorías, en el orden en que se ofrecen. */
export const RECURSO_CATEGORIES = ['Perú', 'Animales', 'Comida', 'Fiestas', 'Naturaleza', 'Tejidos y marcos', 'Objetos'] as const;
export type RecursoCategory = (typeof RECURSO_CATEGORIES)[number];
/** Un dibujo hecho para las plantillas: entra al diseño como un grupo de capas, una por color (\`recurso-capas.ts\`). */
export type Recurso = Asset & { category: RecursoCategory };

export const RECURSOS: Recurso[] = [
${rows.join('\n')}
];
`);
}

/* ---------- revisar ---------- */

async function sheet(to: string, list: Receta[]) {
  const T = 250, S = 44, cols = 10, cw = T + 10, ch = T + S + 34, rows = Math.ceil(list.length / cols), c = createCanvas(cols * cw + 10, rows * ch + 10), x = c.getContext('2d');
  x.fillStyle = '#ccc'; x.fillRect(0, 0, c.width, c.height);
  for (const [i, r] of list.entries()) {
    const svg = readFileSync(join(OUT, `${r.id}.svg`), 'utf8'), [, , w, h] = /viewBox="([^"]+)"/.exec(svg)![1].split(' ').map(Number), k = 4;
    const img = await loadImage(Buffer.from(svg.replace('<svg ', `<svg width="${w * k}" height="${h * k}" `)));
    const X = 10 + (i % cols) * cw, Y = 10 + Math.floor(i / cols) * ch, put = (cx: number, cy: number, size: number) => { const f = size / Math.max(w, h); x.drawImage(img, cx - (w * f) / 2, cy - (h * f) / 2, w * f, h * f); };
    // grande: mitad de arriba sobre claro, mitad de abajo sobre oscuro; abajo, el tamaño de la miniatura
    x.fillStyle = '#fbfaf6'; x.fillRect(X, Y, T / 2, T); x.fillStyle = '#1b1d1c'; x.fillRect(X + T / 2, Y, T / 2, T);
    put(X + T / 2, Y + T / 2, T - 16);
    ['#fbfaf6', '#1b1d1c', '#25594b', '#b3124c'].forEach((bg, j) => { x.fillStyle = bg; x.fillRect(X + j * (S + 4), Y + T + 4, S, S); put(X + j * (S + 4) + S / 2, Y + T + 4 + S / 2, S * 0.84); });
    x.fillStyle = '#111'; x.font = '600 13px "JetBrains Mono"'; x.fillText(r.id, X, Y + T + S + 20, T);
  }
  writeFileSync(resolve(to), c.toBuffer('image/png'));
}

const args = process.argv.slice(2), at = args.indexOf('--hoja'), to = at >= 0 ? args.splice(at, 2)[1] : undefined;
const redo = args.includes('--todos') ? LISTA.map((r) => r.id) : (args[0]?.split(',') ?? []);
const unknown = redo.filter((id) => !LISTA.some((r) => r.id === id));
if (unknown.length) throw new Error(`no están en la lista: ${unknown.join(', ')}`);
mkdirSync(OUT, { recursive: true });
let failed = 0;
for (const r of LISTA) if (redo.includes(r.id) || !existsSync(join(OUT, `${r.id}.svg`))) await extract(r).catch((e) => { failed++; console.error(`FALLA ${e.message}`); });
const loose = readdirSync(OUT).filter((f) => !LISTA.some((r) => `${r.id}.svg` === f));
if (loose.length) console.warn(`sin lista: ${loose.join(', ')}`);
if (!failed) register();
if (to) await sheet(to, redo.length && !args.includes('--todos') ? LISTA.filter((r) => redo.includes(r.id)) : LISTA.filter((r) => existsSync(join(OUT, `${r.id}.svg`))));
process.exitCode = failed ? 1 : 0;
