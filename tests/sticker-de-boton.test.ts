// Una plantilla de botón como sticker: la forma de la pieza, con su fondo adentro y el borde alrededor, siempre de una parte.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newDesign, newShape, newText, type Cut, type Design, type Sources } from '../src/lib/botones/model';
import { cutSize, outlineOf, stickerCanvas } from '../src/lib/botones/pieza';
import { recut, reshape } from '../src/lib/botones/reshape';
import { contrast } from '../src/lib/botones/color';
import { decodeDesigns, encodeDesigns, shareable } from '../src/lib/botones/share';
import { build, buttonsOf, cutsOf, fitsIn, fitsLabel, fitsOf, fromTemplate, isAreaTemplate, legible, ownCut, ownFor, stickerSize, type Template } from '../src/lib/botones/templates/engine';
import { review } from '../src/lib/productos/revision';
import { areaIn, areaOf, type SurfaceId } from '../src/lib/productos/superficies';
import { spread, linkPieces } from '../src/lib/proyectos/maestro';
import { inkCanvas } from './ayuda-lienzo';
import { loadRemembered } from '../tools/load-templates';
import '../tools/engine-node';

const none: Sources = { image: () => undefined, photo: () => undefined };
const all = (await loadRemembered()).filter((t): t is Template => !isAreaTemplate(t));
const M: SurfaceId = 'sticker:m:contorno';
const near = (a: number, b: number, tol: number, say = '') => assert.ok(Math.abs(a - b) <= tol, `${say} ${a} ≠ ${b}`);
const plain = (d: Design) => JSON.parse(JSON.stringify(shareable(d)));
const places = (d: Design) => d.layers.map((l) => [l.name, l.x, l.y, l.type === 'text' ? l.size : l.w]);

test('toda plantilla de botón sale en sticker, con la forma para la que se hizo y de una sola pieza', () => {
  for (const [i, t] of all.entries()) {
    assert.ok(fitsIn(t, M), `${t.id} no sale en el sticker de siempre`);
    const fits = fitsOf(t).filter((s) => areaOf(s)), heart = buttonsOf(t).join() === 'heart';
    assert.ok(fits.every((s) => areaOf(s)!.product.id === 'sticker'), t.id);
    assert.deepEqual(cutsOf(t).includes('heart'), buttonsOf(t).includes('heart'), t.id);
    if (heart) assert.deepEqual(cutsOf(t), ['heart']);
    // en las otras medidas es el mismo diseño a escala: basta una de cada siete
    for (const on of i % 7 ? [M] : fits) for (const cut of cutsOf(t)) {
      const d = fromTemplate(t, on, cut), { loops } = outlineOf(d, none), [w, h] = cutSize(d, none), face = areaOf(on)!.zone.w;
      assert.equal(d.cut, cut); assert.equal(loops.length, 1); assert.match(d.base!, /^#[0-9a-f]{6}$/);
      near(w, face + 2 * d.edge!, 0.3, `${t.id} ${on} ${cut}`);
      if (cut !== 'heart') near(h, w, 0.1);
      if (on === areaIn('sticker', 's') && cut === 'round') assert.ok(t.fits || t.variants?.round37 || legible(d), `${t.id}: letra chica en 4 cm`);
    }
  }
  const minis = all.filter((t) => t.style === 'Mini');
  assert.ok(minis.length >= 6 && minis.every((t) => fitsIn(t, areaIn('sticker', 's')) && !fitsIn(t, areaIn('sticker', 'xl'))));
});

test('lo que el botón dobla no asoma en el borde', () => {
  const d: Design = { ...newDesign(M), cut: 'round', edge: 4, base: '#ffffff', bg: { ...newDesign('round').bg, kind: 'solid', a: '#b3124c' }, layers: [newShape('rect', 200, '#0000ff')] };
  for (const cut of ['round', 'square', 'heart'] as const) {
    const c = stickerCanvas({ ...d, cut }, 5, none), px = c.getContext('2d')!.getImageData(0, Math.round(c.height * 0.45), c.width, 1).data, at = (x: number) => [...px.slice(x * 4, x * 4 + 4)];
    const first = Array.from({ length: c.width }, (_, x) => x).find((x) => at(x)[3] === 255)!;
    assert.deepEqual(at(first + 8), [255, 255, 255, 255], `${cut}: el borde es blanco`);
    assert.deepEqual(at(Math.round(c.width / 2)), [0, 0, 255, 255]);
  }
});

test('se comparte y vuelve igual; una forma que no existe, o en un botón, se quita', async () => {
  const list = all.filter((_, i) => i % 25 === 0).map((t) => ({ ...fromTemplate(t, M) }));
  const { designs } = await decodeDesigns(await encodeDesigns(list.slice(0, 20)));
  designs.forEach((d, i) => assert.equal(d.cut, list[i].cut));
  const odd = async (d: object) => (await decodeDesigns(await encodeDesigns([d as Design]))).designs[0];
  assert.equal((await odd({ ...newDesign(M), cut: 'estrella' })).cut, undefined);
  assert.equal((await odd({ ...newDesign('round'), cut: 'round' })).cut, undefined);
  assert.equal(plain(list[0]).cut, list[0].cut);
});

const filled = (): Design => ({ ...newDesign('round'), layers: [newShape('rect', 69), { ...newText('HOLA'), color: '#18211d', y: 10 }, newShape('circle', 30)] });
test('de una forma a otra, a otra medida y de vuelta al botón: conserva el fondo y el lugar de todo', () => {
  const was = filled(), d = structuredClone(was);
  reshape(d, M);
  assert.equal(d.bg.kind, 'none');
  d.base = '#f4cc2e'; d.edge = 3;
  recut(d, 'round');
  assert.deepEqual([d.shape, d.cut, d.bg.kind, d.base, d.edge, d.button], [M, 'round', 'solid', '#f4cc2e', 3, undefined]);
  near(d.layers[0].type === 'shape' ? d.layers[0].w : 0, 69 * (60 / 58), 0.05, 'lo que sangraba sigue sangrando:');
  reshape(d, areaIn('sticker', 'xl'));
  near(d.edge!, 7, 0.01);
  reshape(d, 'round');
  assert.deepEqual([d.cut, d.base, d.edge, d.tech], [undefined, undefined, undefined, undefined]);
  places(d).forEach(([, ...p], i) => p.forEach((v, k) => near(v as number, places(was)[i][k + 1] as number, 0.11)));
});

test('con forma fija a «La del dibujo» y de vuelta no pierde el fondo; a otro producto va sin él', () => {
  const d = structuredClone(filled());
  reshape(d, M); recut(d, 'square');
  const ready = structuredClone(d);
  recut(d, undefined);
  assert.ok(d.bg.kind === 'none' && !d.cut && outlineOf(d, none).loops.length === 1);
  recut(d, 'square');
  assert.deepEqual([d.bg, places(d)], [ready.bg, places(ready)]);
  reshape(d, 'polo:m:frente');
  assert.deepEqual([d.bg.kind, d.cut, d.edge], ['none', undefined, undefined]);
});

test('un sticker que nació como sticker entra entero en la forma que se le elija', () => {
  for (const cut of ['round', 'square', 'heart'] as Cut[]) {
    const d: Design = { ...newDesign(M), layers: [newShape('rect', 60)] };
    recut(d, cut);
    const l = d.layers[0];
    assert.ok(d.bg.kind === 'solid' && l.type === 'shape');
    assert.ok(cut === 'round' ? Math.hypot(l.w, l.h) / 2 < 33 : l.w < 60);
  }
});

test('una plantilla sin tocar se vuelve a acomodar en la otra forma; con un cambio, no', () => {
  const t = all.find((x) => cutsOf(x).length === 2 && x.variants?.round)!, d = fromTemplate(t, M, 'square');
  const round = ownCut(d, 'round', all)!;
  assert.equal(round.cut, 'round');
  assert.deepEqual(places(round), places(fromTemplate(t, M, 'round')));
  assert.equal(ownFor(d, 'round', all), undefined);
  d.layers[0].x += 1;
  assert.equal(ownCut(d, 'round', all), undefined);
});

test('los huecos de foto, el marco y los datos vivos siguen en el sticker', () => {
  const photo = all.find((t) => fromTemplate(t, 'round').layers.some((l) => l.type === 'image' && !l.photo))!;
  const d = fromTemplate(photo, M);
  assert.ok(review(d, (l) => l, () => 1).some((i) => i.level === 'stop' && i.text.includes('foto')));
  for (const l of d.layers) if (l.type === 'image') l.photo = 'una';
  assert.deepEqual(review(d, (l) => l, () => 1).filter((i) => i.level === 'stop' || /se sale/.test(i.text)), []);
  const alive = all.filter((t) => fromTemplate(t, 'square').layers.some((l) => l.vivo));
  for (const t of alive) assert.ok(fromTemplate(t, M).layers.some((l) => l.vivo), t.id);
  const framed = all.find((t) => fromTemplate(t, 'round').frame)!;
  const px = (x: Design) => inkCanvas(x, none);
  assert.notDeepEqual(px(fromTemplate(framed, M, 'round')), px({ ...fromTemplate(framed, M, 'round'), frame: undefined }));
});

test('la etiqueta dice sticker y sigue siendo corta', () => {
  for (const t of all) { const label = fitsLabel(t); assert.ok(label.length <= 34, `${t.id}: ${label}`); assert.ok(!label || /sticker|también/i.test(label), label); }
});

test('el dibujo de una plantilla viene agrupado; textos, fotos, datos vivos y grupos propios, no', async () => {
  let many = 0;
  for (const t of await loadRemembered()) {
    const on = fitsOf(t)[0], raw = build(t, on).layers, d = fromTemplate(t, on).layers;
    const free = raw.map((l) => l.type === 'shape' && Boolean(l.drawing) && !l.group && !l.vivo && !l.locked), whole = free.filter(Boolean).length >= 3;
    const made = new Set(d.filter((_, i) => free[i]).map((l) => l.group));
    // un imán de rompecabezas trae dos: el dibujo y lo que lo une a los vecinos
    const groups = raw.some((l) => l.name.includes('de unión')) ? 2 : 1;
    assert.ok(whole ? made.size === groups && !made.has(undefined) : made.size === 0 || (made.size === 1 && made.has(undefined)), t.id);
    d.forEach((l, i) => { if (!free[i]) assert.equal(l.group, raw[i].group, `${t.id} «${l.name}»`); });
    if (whole) many++;
  }
  assert.ok(many > 300, String(many));
  const t = all.find((x) => fromTemplate(x, buttonsOf(x)[0]).layers.filter((l) => l.group).length > 20)!, on = buttonsOf(t)[0];
  const [a, b] = [fromTemplate(t, on), fromTemplate(t, on)], group = (d: Design) => d.layers.find((l) => l.group)!.group;
  assert.notEqual(group(a), group(b));
  assert.equal(new Set(fromTemplate(a, a.shape).layers.map((l) => l.group).filter(Boolean)).size, 1, 'una guardada conserva sus grupos');
  const loose = structuredClone(a);
  loose.layers.forEach((l) => delete l.group);
  assert.ok(fromTemplate(loose, loose.shape).layers.every((l) => !l.group), 'lo guardado no se agrupa solo');
  // en un proyecto, desagrupar en una pieza no toca a las demás, y mover el dibujo sí las mueve
  const pair = linkPieces([a, b], 'pareja'), was = structuredClone(pair[0]), mates = pair.slice(1);
  pair[0].layers.forEach((l) => { delete l.group; if (l.type === 'shape') l.x += 2; });
  const x0 = b.layers.map((l) => l.x);
  spread(was, pair[0], mates);
  assert.ok(b.layers.filter((l) => l.group).length > 20);
  assert.ok(b.layers.some((l, i) => l.type === 'shape' && l.link && l.x === x0[i] + 2));
});

test('cambiar la forma de una pieza no mueve las demás del proyecto', () => {
  const [a, b] = linkPieces([0, 1].map(() => ({ ...newDesign(M), bg: { ...newDesign('round').bg }, cut: 'round' as Cut, layers: [newShape('circle', 30), newText('HOLA')] })), 'pareja'), was = structuredClone(a), still = structuredClone(b);
  recut(a, 'square');
  spread(was, a, [b]);
  assert.deepEqual(b, still);
});

test('la miniatura no depende de cuánto dibujo tenga: el contorno no se busca en los píxeles', () => {
  const list = all.slice(0, 200).map((t) => fromTemplate(t, M)), t0 = performance.now();
  for (const d of list) outlineOf(d, none, 'quick');
  assert.ok(performance.now() - t0 < 400);
});

test('sin medida elegida abre donde la letra se lee: las de lugares en 9 cm, casi todas las demás en 6', () => {
  const small = (d: Design) => review(d, (l) => l, () => 1).filter((i) => /mide ≈/.test(i.text));
  const homes = all.map((t) => [t, stickerSize(t)] as const);
  for (const [t, on] of homes) assert.ok(fitsIn(t, on) && !small(fromTemplate(t, on)).length, `${t.id} en ${on}`);
  assert.ok(homes.every(([t, on]) => !t.id.startsWith('lug-') || on === areaIn('sticker', 'l')));
  assert.ok(homes.filter(([t, on]) => !t.id.startsWith('lug-') && on === M).length > 300);
});

test('el borde nace blanco; donde no se vería, con un color del diseño que sí', () => {
  const ink = (a: string, l = newText('HOLA')) => { const d: Design = { ...newDesign('round'), bg: { ...newDesign('round').bg, kind: 'solid', a }, layers: [l] }; return fromTemplate({ id: 'x' + a, name: 'x', style: 'x', make: () => ({ bg: d.bg, layers: d.layers }) } as unknown as Template, M).base!; };
  assert.equal(ink('#b3124c'), '#ffffff');
  assert.equal(ink('#ffe600'), '#ffffff', 'un amarillo fuerte se distingue');
  for (const pale of ['#ffffff', '#f7efe0']) { const got = ink(pale, { ...newText('HOLA'), color: '#1d4fa8', outline: 0, shadow: 0 }); assert.equal(got, '#1d4fa8'); assert.ok(contrast(got, pale) >= 2.6); }
  // al darle forma desde el editor también, pero el color que ya se eligió se queda
  const own = (base: string): Design => ({ ...newDesign(M), base, layers: [{ ...newShape('circle', 30), fill: '#1d4fa8', stroke: 0 }] });
  const a = own('#ffffff'), b = own('#f4cc2e');
  recut(a, 'round'); recut(b, 'round');
  assert.deepEqual([a.base, b.base], ['#1d4fa8', '#f4cc2e']);
});
