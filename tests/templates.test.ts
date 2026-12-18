// Plantillas de fábrica: todas se arman en ambas formas y sobreviven a compartirse sin perder nada.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SHAPES, type ShapeId } from '../src/lib/botones/config';
import type { Template } from '../src/lib/botones/templates/kit';
import { build as made, buttonsOf, fromTemplate, isAreaTemplate, legible, ownFor } from '../src/lib/botones/templates/engine';
import { loadRemembered } from '../tools/load-templates';
import { decodeDesigns, encodeDesigns, shareable } from '../src/lib/botones/share';
import { uid, type Design } from '../src/lib/botones/model';

// las de productos se prueban en proyectos.test.ts
const all: Template[] = (await loadRemembered()).filter((t): t is Template => !isAreaTemplate(t));
const plain = (d: Design) => JSON.parse(JSON.stringify(shareable(d)));
const build = (t: Template, shape: ShapeId): Design => ({ id: uid(), name: t.name, qty: 1, updated: 0, ...made(t, shape), shape });

test('hay plantillas y sus ids no se repiten', () => {
  assert.ok(all.length >= 100, `${all.length} plantillas`);
  const ids = all.map((t) => t.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('cada plantilla se arma en las formas donde dice funcionar, con capas válidas', () => {
  for (const t of all) for (const shape of buttonsOf(t)) {
    const d = build(t, shape);
    assert.ok(d.layers.length > 0, `${t.id} sin capas`);
    for (const l of d.layers) {
      assert.ok(['text', 'shape', 'image'].includes(l.type), `${t.id}: capa ${l.type}`);
      assert.ok(Number.isFinite(l.x) && Number.isFinite(l.y), `${t.id}: posición`);
    }
  }
});

// Lo que la validación de «compartir» descarta o corrige delata un campo que falta en su lista blanca.
test('cada plantilla se comparte y vuelve idéntica', async () => {
  const list = all.flatMap((t) => buttonsOf(t).map((s) => build(t, s)));
  for (let i = 0; i < list.length; i += 20) {
    const chunk = list.slice(i, i + 20);
    const { designs } = await decodeDesigns(await encodeDesigns(chunk));
    designs.forEach((d, k) => assert.deepEqual(plain(d), plain(chunk[k]), `«${chunk[k].name}» (${chunk[k].shape}) cambió al compartirse`));
  }
});

test('cambiar de medida una plantilla sin tocar da su diseño propio para esa medida; con un cambio, no', () => {
  const t = all.find((x) => x.id === 'lug-lima-zarcillo')!, d = fromTemplate(t, 'square'), round = ownFor(d, 'round', all)!;
  assert.ok(round.shape === 'round' && round.layers.some((l) => l.name === 'Aro'));
  assert.equal(ownFor(round, 'square', all)!.layers.length, d.layers.length);
  assert.equal(ownFor(d, 'round37', all), undefined);
  d.layers[0].x += 1;
  assert.equal(ownFor(d, 'round', all), undefined);
});

test('medidas: las adaptables se escalan desde 58, y cada exclusiva solo sale donde dice', () => {
  const k = SHAPES.round25.face / SHAPES.round.face;
  for (const t of all) {
    const f = buttonsOf(t);
    if (t.fits) assert.deepEqual([...f].sort(), [...new Set([...t.fits, ...Object.keys(t.variants ?? {})])].sort(), t.id);
    else {
      assert.ok(f.includes('square') && f.includes('round') && !f.includes('heart'), `${t.id}: ${f}`);
      // lo que sale en 25 mm es el diseño de 58 a escala, con letra legible
      if (f.includes('round25')) {
        if (t.variants?.round25) { assert.deepEqual(made(t, 'round25').layers.length, t.variants.round25('round25').layers.length); continue; }
        const big = made(t, 'round'), small = made(t, 'round25');
        big.layers.forEach((l, i) => assert.ok(Math.abs(small.layers[i].x - l.x * k) < 0.06, `${t.id}: x`));
        assert.ok(legible(small), `${t.id}: ilegible a 25 mm`);
      }
    }
  }
  const of = (st: string) => all.filter((t) => t.style === st);
  assert.ok(of('Corazón').length >= 6 && of('Corazón').every((t) => buttonsOf(t).join() === 'heart'));
  assert.ok(of('Mini').length >= 6 && of('Mini').every((t) => buttonsOf(t).join() === 'round37,round25'));
});
