// Plantillas de fábrica: todas se arman en ambas formas y sobreviven a compartirse sin perder nada.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { SHAPES, type ShapeId } from '../src/lib/botones/config';
import type { Template } from '../src/lib/botones/templates/kit';
import { decodeDesigns, encodeDesigns, shareable } from '../src/lib/botones/share';
import { uid, type Design } from '../src/lib/botones/model';

const dir = join(import.meta.dirname, '../src/lib/botones/templates/sets');
const all: Template[] = [];
for (const f of readdirSync(dir).filter((x) => x.endsWith('.ts')).sort()) {
  all.push(...((await import(pathToFileURL(join(dir, f)).href)) as { default: Template[] }).default);
}
const plain = (d: Design) => JSON.parse(JSON.stringify(shareable(d)));
const build = (t: Template, shape: ShapeId): Design => ({ id: uid(), name: t.name, qty: 1, updated: 0, ...t.make(shape), shape });

test('hay plantillas y sus ids no se repiten', () => {
  assert.ok(all.length >= 100, `${all.length} plantillas`);
  const ids = all.map((t) => t.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('cada plantilla se arma en círculo y en cuadrado con capas válidas', () => {
  for (const t of all) for (const shape of Object.keys(SHAPES) as ShapeId[]) {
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
  const list = all.flatMap((t) => (Object.keys(SHAPES) as ShapeId[]).map((s) => build(t, s)));
  for (let i = 0; i < list.length; i += 20) {
    const chunk = list.slice(i, i + 20);
    const { designs } = await decodeDesigns(await encodeDesigns(chunk));
    designs.forEach((d, k) => assert.deepEqual(plain(d), plain(chunk[k]), `«${chunk[k].name}» (${chunk[k].shape}) cambió al compartirse`));
  }
});
