// Recursos: los dibujos de las plantillas, sueltos. Cada uno existe, pesa poco, entra como capas editables y sale en el corte.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DOMMatrix, Path2D, createCanvas } from '@napi-rs/canvas';
import { readFileSync, readdirSync } from 'node:fs';
import { ASSETS, assetOf, assetRef } from '../src/lib/botones/assets';
import { RECURSOS, RECURSO_CATEGORIES } from '../src/lib/botones/recursos';
import { layersOfRecurso } from '../src/lib/botones/recurso-capas';
import { newDesign, newShape, type Design } from '../src/lib/botones/model';
import { decodeDesigns, encodeDesigns } from '../src/lib/botones/share';
import { setScope, spread } from '../src/lib/proyectos/maestro';
import { moveLayer, rotateLayer, scaleLayer } from '../src/lib/botones/group';
import { separate } from '../src/lib/corte/tintas';
import { LISTA } from '../tools/recursos-lista';

Object.assign(globalThis, { DOMMatrix, Path2D });
const DIR = new URL('../public/botones/assets/', import.meta.url);
const svgOf = (file: string) => readFileSync(new URL(file, DIR), 'utf8');

test('cada recurso tiene su archivo, su id y su categoría, y ningún archivo está suelto', () => {
  assert.ok(RECURSOS.length >= 80 && RECURSOS.length <= 400, `${RECURSOS.length} recursos`);
  assert.equal(new Set(ASSETS.map((a) => a.id)).size, ASSETS.length, 'ids repetidos en la biblioteca');
  assert.deepEqual(readdirSync(new URL('recursos/', DIR)).sort(), RECURSOS.map((r) => r.file.split('/')[1]).sort());
  // el registro es lo que sale de la lista: si se agrega una receta, hay que correr tools/recursos.ts
  assert.deepEqual(RECURSOS.map((r) => [r.id, r.label, r.category]), LISTA.map((r) => [`recurso-${r.id}`, r.nombre, r.categoria]));
  for (const c of RECURSO_CATEGORIES) assert.ok(RECURSOS.some((r) => r.category === c), `«${c}» está vacía`);
  for (const r of RECURSOS) {
    assert.match(r.file, /^recursos\/[a-z0-9-]+\.svg$/);
    assert.equal(assetOf(assetRef(r)), r, `${r.id}: no se encuentra por su referencia`);
    assert.ok(r.tags.length >= 2, `${r.id}: sin etiquetas para buscarlo`);
  }
  assert.equal(new Set(RECURSOS.map((r) => r.label)).size, RECURSOS.length, 'dos recursos con el mismo nombre');
});

test('cada SVG pesa poco y es plano: un trazo por color, sin nada que el editor no sepa leer', () => {
  let total = 0;
  for (const r of RECURSOS) {
    const svg = svgOf(r.file);
    total += svg.length;
    assert.ok(svg.length <= 35_000, `${r.id} pesa ${svg.length}`);
    assert.deepEqual([...new Set([...svg.matchAll(/<([a-z]\w*)/g)].map((m) => m[1]))].sort(), ['path', 'svg'], r.id);
    assert.ok(!/transform|style=|url\(|NaN|undefined/.test(svg), r.id);
    assert.ok(svg.includes(`viewBox="${-r.w / 2} ${-r.h / 2} ${r.w} ${r.h}"`), `${r.id}: la caja del archivo no es la del registro`);
  }
  // se guardan todos para usar el sitio sin conexión; pasado este peso conviene guardarlos recién al usarse
  assert.ok(total <= 2_500_000, `todos juntos pesan ${total}`);
});

test('un recurso entra como un grupo de capas que se mueven, giran y escalan sin desarmarse', () => {
  for (const r of RECURSOS) {
    const svg = svgOf(r.file), layers = layersOfRecurso(svg, { long: 26, x: 3, y: -4.5 });
    assert.equal(layers.length, svg.match(/<path/g)!.length, `${r.id}: perdió capas`);
    assert.ok(layers.length <= 40, `${r.id}: ${layers.length} capas`);
    assert.equal(new Set(layers.map((l) => l.id)).size, layers.length);
    for (const l of layers) {
      assert.ok(l.filled || l.stroke > 0, `${r.id}: «${l.name}» no se ve`);
      for (const c of [l.filled ? l.fill : undefined, l.stroke ? l.strokeColor : undefined]) if (c) assert.match(c, /^#[0-9a-f]{6}$/, r.id);
      assert.ok(Math.abs(Math.max(l.w, l.h) - 26) < 0.01, r.id);
    }
    const from = structuredClone(layers);
    layers.forEach((l, i) => scaleLayer(l, from[i], 1.37, [7, 2]));
    const then = structuredClone(layers);
    layers.forEach((l, i) => { rotateLayer(l, then[i], 33, [1, 1]); moveLayer(l, 1.234, 5.678); });
    assert.equal(new Set(layers.map((l) => [l.group, l.x, l.y, l.rot, l.w, l.h].join())).size, 1, `${r.id}: una capa se corrió`);
  }
});

test('un diseño con varios recursos se comparte y vuelve idéntico, sin depender del archivo', async () => {
  const heavy = [...RECURSOS].sort((a, b) => svgOf(b.file).length - svgOf(a.file).length).slice(0, 4);
  const each = RECURSOS.map((r) => ({ ...newDesign('round'), layers: layersOfRecurso(svgOf(r.file), { long: 24 }) }));
  const full = { ...newDesign('round'), layers: heavy.flatMap((r) => layersOfRecurso(svgOf(r.file), { long: 24 })) };
  const bare = (list: typeof full.layers) => list.map(({ id: _, ...l }) => l);
  for (const d of [full, ...each]) {
    const { designs, notes } = await decodeDesigns(await encodeDesigns([d]));
    assert.deepEqual(notes, []);
    assert.deepEqual(bare(designs[0].layers as typeof full.layers), bare(d.layers));
  }
  assert.ok(!JSON.stringify(full).includes('asset:'));
});

test('en el corte salen todos los colores de un recurso, y uno cambiado sale con el nuevo', () => {
  const canvas = (w: number, h: number) => createCanvas(w, h) as never;
  for (const id of ['llama', 'chakana-tejida', 'marco-merengue', 'corazon-costura']) {
    const d = { ...newDesign('round'), layers: layersOfRecurso(svgOf(`recursos/${id}.svg`), { long: 40 }) };
    const used = () => new Set(d.layers.flatMap((l) => [...(l.filled ? [l.fill] : []), ...(l.stroke ? [l.strokeColor] : [])]));
    assert.deepEqual(new Set(separate(d, canvas, {} as never, 8).map((i) => i.color)), used(), id);
    const l = d.layers[0];
    if (l.filled) l.fill = '#12ab34'; else l.strokeColor = '#12ab34';
    assert.ok(separate(d, canvas, {} as never, 8).some((i) => i.color === '#12ab34'), id);
  }
});

test('en un proyecto, un recurso entra a todas las piezas entero, en orden y agrupado', () => {
  const pieces = [0, 1, 2].map((at) => Object.assign(newDesign('round'), { project: { id: 'p', name: 'P', at } }) as Design);
  pieces.forEach((d) => { const t = { ...newShape('star'), link: 'comun' }; d.layers = [t]; });
  const was = structuredClone(pieces[0]), list = layersOfRecurso(svgOf('recursos/llama.svg'), { long: 24 });
  list.forEach((l) => setScope(l, 'master'));
  pieces[0].layers.push(...list);
  spread(was, pieces[0], pieces.slice(1));
  for (const d of pieces) {
    assert.deepEqual(d.layers.slice(1).map((l) => l.name), list.map((l) => l.name));
    assert.equal(new Set(d.layers.slice(1).map((l) => [l.group, l.x, l.y].join())).size, 1);
    assert.ok(d.layers[1].group);
  }
});

test('buscar «navidad» y elegir su ocasión muestran lo mismo: todos los dibujos de Navidad', () => {
  const drafts = /^(temp-nav|nav|temp-vec-nav)-|^stickers-me-derrito$/, ids = LISTA.filter((r) => drafts.test(r.de)).map((r) => `recurso-${r.id}`);
  assert.ok(ids.length >= 15);
  assert.deepEqual(RECURSOS.filter((r) => r.tags.includes('navidad')).map((r) => r.id), ids);
});
