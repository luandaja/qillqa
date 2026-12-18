// Todas las plantillas (botones y productos): salen igual cada vez, viajan enteras al compartirse, y un número que crece no se sale.
// Cada prueba recorre todas y al final lista las que fallan, para arreglarlas de una vez.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCanvas } from '@napi-rs/canvas';
import { areaOf, shapeOf } from '../src/lib/productos/superficies';
import { SHAPES, shapePath } from '../src/lib/botones/config';
import { fitsOf, fromTemplate } from '../src/lib/botones/templates/engine';
import { paint, type Design, type Sources } from '../src/lib/botones/model';
import { decodeDesigns, encodeDesigns, shareable } from '../src/lib/botones/share';
import { loadRemembered, loadTemplates } from '../tools/load-templates';
import '../tools/engine-node';

const all = await loadRemembered();
const pieces = all.flatMap((t) => fitsOf(t).map((on) => ({ id: t.id, on, d: fromTemplate(t, on) })));
const none = (bad: Map<string, string>, what: string) => assert.equal(bad.size, 0, `${bad.size} ${what}:\n${[...bad].map(([id, why]) => `  ${id}: ${why}`).join('\n')}`);

/** Dónde difieren dos diseños, dicho con el nombre de la capa: «Número».size 250 → 200. */
function changes(a: unknown, b: unknown, at = ''): string[] {
  if (Object.is(a, b)) return [];
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return [`${at} ${String(JSON.stringify(a)).slice(0, 40)} → ${String(JSON.stringify(b)).slice(0, 40)}`];
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  return [...keys].flatMap((k) => {
    const x = (a as Record<string, unknown>)[k], y = (b as Record<string, unknown>)[k], name = (x as { name?: string } | undefined)?.name;
    return changes(x, y, name ? `«${name}»` : at ? `${at}.${k}` : k);
  });
}

test('toda plantilla se comparte y vuelve idéntica, en cada medida', async () => {
  const bad = new Map<string, string>(), plain = (d: Design) => JSON.parse(JSON.stringify(shareable(d)));
  for (let i = 0; i < pieces.length; i += 20) {
    const chunk = pieces.slice(i, i + 20);
    const { designs } = await decodeDesigns(await encodeDesigns(chunk.map((p) => p.d)));
    chunk.forEach(({ id, on, d }, k) => {
      const diff = designs[k] ? changes(plain(d), plain(designs[k])) : ['no volvió'];
      if (diff.length && !bad.has(id)) bad.set(id, `(${on}) ${diff.slice(0, 3).join('; ')}`);
    });
  }
  none(bad, 'plantillas cambian al compartirse');
});

// El azar se reinicia dentro de `make`; si queda suelto en el archivo, la segunda vez sale otro dibujo y la plantilla sin tocar ya no se reconoce.
// `pieces` ya trae la primera vez; la segunda se arma de nuevo, con las plantillas tal cual (sin recordar).
test('armar una plantilla dos veces da lo mismo', async () => {
  const again = new Map((await loadTemplates()).map((t) => [t.id, t]));
  const bad = new Map<string, string>();
  // los ids nacen nuevos cada vez: los grupos se comparan por su orden
  const plain = (d: Design) => { const groups: string[] = []; return { bg: d.bg, layers: d.layers.map((l) => ({ ...l, id: '', group: l.group && (groups.includes(l.group) ? groups : (groups.push(l.group), groups)).indexOf(l.group) })) }; };
  for (const { id, on, d } of pieces) {
    if (bad.has(id)) continue;
    const one = plain(d), two = plain(fromTemplate(again.get(id)!, on));
    const other = [...new Set(one.layers.filter((l, i) => JSON.stringify(l) !== JSON.stringify(two.layers[i])).map((l) => `«${l.name}»`))];
    if (other.length || JSON.stringify(one) !== JSON.stringify(two)) bad.set(id, `(${on}) ${other.slice(0, 4).join(', ') || 'el fondo o el número de capas'}${other.length > 4 ? ` y ${other.length - 4} más` : ''}`);
  }
  none(bad, 'plantillas cambian cada vez que se arman');
});

/** Un número de una cifra suelto: «7», «Piero, 5 años», «3.º B». */
const ONE = /(?<![\d.,])\d(?![\d]|[.,]\d)/g;
const sources: Sources = { image: () => undefined, photo: () => undefined };
/** Cuánta tinta de un solo texto cae fuera de la cara o del área (con 2 mm de aire en las áreas, como la revisión), en mm². */
function outside(d: Design, layer: Design['layers'][number]) {
  const sh = shapeOf(d.shape), air = sh.family === 'area' ? 2 : 0, room = sh.side * 1.5, k = 420 / room;
  const c = createCanvas(420, 420), ctx = c.getContext('2d') as unknown as CanvasRenderingContext2D;
  // se pinta en un lienzo más grande que la pieza: `paint` no recorta, y así se ve lo que se sale
  ctx.translate(210 - (sh.side / 2) * k, 210 - (sh.side / 2) * k);
  paint(ctx, { ...d, frame: undefined, bg: { ...d.bg, kind: 'none', grain: 0 }, layers: [{ ...layer, hidden: false, opacity: 1 }] }, k, sources);
  ctx.resetTransform();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  // un sticker de forma fija se corta por esa forma; los demás, por su cara o su área
  if (d.cut) { const of = SHAPES[d.cut]; shapePath(ctx, of, of.face, 210, 210, (sh.face / of.face) * k); }
  else if (sh.family === 'area') ctx.rect(210 - (sh.face / 2 + air) * k, 210 - ((sh.face * (sh.tall ?? 1)) / 2 + air) * k, (sh.face + 2 * air) * k, (sh.face * (sh.tall ?? 1) + 2 * air) * k);
  else shapePath(ctx, sh, sh.face, 210, 210, k);
  ctx.fill();
  const { data } = ctx.getImageData(0, 0, 420, 420);
  let n = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] > 128) n++;
  return n / (k * k);
}

test('un número de una cifra se puede cambiar por uno de dos sin que el texto se salga', () => {
  const bad = new Map<string, string>();
  let seen = 0;
  for (const { id, on, d } of pieces) for (const l of d.layers) {
    if (l.type !== 'text' || l.hidden || !l.text.match(ONE)) continue;
    seen++;
    const grown = { ...l, text: l.text.replace(ONE, '48') }, was = outside(d, l), now = outside(d, grown);
    // si ya salía a propósito (un número a sangre), lo que cuenta es que no se salga más
    const limit = areaOf(d.shape) ? 2 : 0.1;
    if (now > was + limit && !bad.has(id)) bad.set(id, `(${on}) «${l.name}» con «${grown.text.replace(/\n/g, ' / ')}» se sale ${Math.round(now - was)} mm²`);
  }
  assert.ok(seen > 20, `solo ${seen} textos con un número de una cifra`);
  none(bad, 'plantillas no aguantan dos cifras');
});
