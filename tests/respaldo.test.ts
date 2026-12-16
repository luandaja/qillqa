// La copia en archivo: lo que sale vuelve igual, con fotos y proyectos, y lo raro no entra.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newDesign, newImage, newShape, newText, type Design } from '../src/lib/botones/model';
import { CopyError, mergeCopy, packCopy, photosOf, planCopy, readCopy, settingsFrom, settingsInto } from '../src/lib/botones/respaldo';
import { deflateRawSync } from 'node:zlib';
import { crc32, unzip, zipBytes } from '../src/lib/print/zip';

const JPG = { bytes: new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]), type: 'image/jpeg' };
const PNG = { bytes: new Uint8Array([0x89, 0x50, 0x4e, 0x47, 9, 9]), type: 'image/png' };
function piece(name: string, at: number): Design {
  const d = newDesign('square');
  const art = Object.assign(newShape('star'), { surface: { kind: 'photo', photo: 'foto-b', b: '#ffffff', angle: 0, pattern: 'lunares', tile: 4 }, link: 'm1', locked: true });
  d.layers = [newImage('foto-a', 40, 1.5), art as Design['layers'][number], newText('¡<Hola> "tú"!')];
  return Object.assign(d, { name, qty: 3, back: 'iman', updated: 1000 + at, project: { id: 'viaje', name: 'Viaje', at, from: 'col-rutas', mold: 'col-ruta-abra', tone: 2, via: 'izq-aba' } });
}
const copy = (designs: Design[]) => ({ designs, photos: new Map([['foto-a', JPG], ['foto-b', PNG]]), library: ['foto-b', 'foto-a'], settings: { 'qillqa:calibracion': '{"sheet":{"dx":1.5}}' } });
const index = (x: object) => zipBytes([{ name: 'qillqa.json', bytes: new TextEncoder().encode(JSON.stringify({ app: 'qillqa', v: 1, ...x })) }]);

test('una copia vuelve igual: diseños, proyecto, copias, fotos y ajustes', async () => {
  const list = [piece('Uno', 0), piece('Dos', 1)], back = await readCopy(packCopy(copy(list), 42));
  assert.deepEqual(back.designs, list);
  assert.deepEqual([...back.photos.keys()], ['foto-a', 'foto-b']);
  assert.deepEqual([...back.photos.get('foto-a')!.bytes], [...JPG.bytes]);
  assert.equal(back.photos.get('foto-b')!.type, 'image/png');
  assert.deepEqual(back.library, ['foto-b', 'foto-a']);
  assert.deepEqual(back.settings, { 'qillqa:calibracion': '{"sheet":{"dx":1.5}}' });
  assert.deepEqual([back.made, back.notes], [42, []]);
});

test('encuentra las fotos estén donde estén y no las confunde con los elementos', () => {
  const d = piece('Uno', 0);
  d.layers.push(newImage('asset:emoji/aji.svg', 10, 1), { ...newImage('asset:doodles/amor.svg', 10, 1), illo: { accent: { kind: 'photo', photo: 'foto-c' } } });
  assert.deepEqual([...photosOf([d])], ['foto-a', 'foto-b', 'foto-c']);
});

test('un dato que esta versión no conoce se conserva', async () => {
  const d = { ...piece('Uno', 0), brillo: { nivel: 3 } } as Design;
  assert.deepEqual((await readCopy(packCopy(copy([d])))).designs[0], d);
});

test('lo dañado, lo ajeno y lo más nuevo se rechaza con su motivo', async () => {
  const bad = async (b: Uint8Array, problem: string) => assert.rejects(readCopy(b), (e) => e instanceof CopyError && e.problem === problem);
  await bad(new Uint8Array([1, 2, 3]), 'broken');
  await bad(packCopy(copy([piece('Uno', 0)])).slice(0, -40), 'broken');
  await bad(index({ app: 'otra', designs: [] }), 'broken');
  await bad(index({ v: 2, designs: [] }), 'newer');
  const bytes = packCopy(copy([piece('Uno', 0)]));
  bytes[200] ^= 1;
  await bad(bytes, 'broken');
});

test('nada de afuera se cuela en la página ni rompe el dibujo', async () => {
  const evil = { id: '"><img>', name: '<b>ok</b>', shape: 'nave', bg: { a: '"/><script>', pattern: 'x' }, layers: [{ type: 'shape', figure: 'x', fill: "red'", w: 'ancho' }, { type: 'raro' }, { type: 'image', mask: 3 }] };
  const { designs: [d], notes, settings, photos } = await readCopy(index({ designs: [evil, 7, null], photos: [{ id: 'a', file: 'no-esta.png' }], settings: { 'qillqa:x': '{"a":"<i>"}', otra: '1', 'qillqa:botones:abierto': 'z' } }));
  assert.match(d.id, /^[\w-]+$/);
  assert.equal(d.name, '<b>ok</b>');
  assert.deepEqual([d.shape, d.bg.a, d.bg.pattern], ['square', '#b3124c', 'rombos']);
  assert.equal(d.layers.length, 2);
  const [s, i] = d.layers;
  assert.ok(s.type === 'shape' && s.figure === 'circle' && typeof s.w === 'number' && /^#/.test(s.fill));
  assert.ok(i.type === 'image' && i.mask.shape === 'none');
  assert.equal(notes.length, 2);
  assert.equal(photos.size, 0);
  assert.deepEqual(settings, { 'qillqa:x': '{}' });
});

test('al juntar: lo igual no se repite, lo nuevo entra y lo que cambió no se pierde', () => {
  const mine = [piece('Uno', 0), piece('Dos', 1)], other = newDesign('round'), edited = structuredClone(mine);
  assert.equal(planCopy(structuredClone(mine), mine).same.length, 1);
  edited[0].name = 'Uno editado';
  edited[0].updated = 9000;
  const plan = planCopy([...edited, other], mine);
  assert.deepEqual([plan.fresh.length, plan.same.length, plan.changed.length], [1, 0, 1]);
  const both = mergeCopy(plan, 'ambos');
  assert.equal(both.add.length, 3);
  assert.equal(both.drop.length, 0);
  const copies = both.add.filter((d) => d.project);
  assert.equal(new Set(copies.map((d) => d.project!.id)).size, 1);
  assert.notEqual(copies[0].project!.id, 'viaje');
  assert.ok(copies.every((d) => !mine.some((m) => m.id === d.id)));
  const last = mergeCopy(plan, 'reciente');
  assert.deepEqual(last.drop.map((d) => d.id), mine.map((d) => d.id));
  // la de aquí es más nueva: se queda
  assert.deepEqual(mergeCopy(planCopy(mine, edited), 'reciente'), { add: [], drop: [] });
});

test('los ajustes no pisan los de aquí y las paletas propias se suman', () => {
  const store = (o: Record<string, string>) => ({ o, get length() { return Object.keys(o).length; }, key: (i: number) => Object.keys(o)[i], getItem: (k: string) => o[k] ?? null, setItem: (k: string, v: string) => { o[k] = v; } });
  const from = settingsFrom(store({ 'qillqa:botones:panel': 'fotos', 'qillqa:rollo': '60', 'qillqa:botones:paletas': '[{"id":"a"},{"id":"b"}]', ajena: '1' }));
  assert.deepEqual(Object.keys(from), ['qillqa:rollo', 'qillqa:botones:paletas']);
  const here = store({ 'qillqa:rollo': '30', 'qillqa:botones:paletas': '[{"id":"a","mia":1}]' });
  settingsInto(here, { ...from, 'qillqa:calibracion': '{}' });
  assert.deepEqual(here.o, { 'qillqa:rollo': '30', 'qillqa:botones:paletas': '[{"id":"a","mia":1},{"id":"b"}]', 'qillqa:calibracion': '{}' });
});

test('abre también un zip comprimido por otro programa', async () => {
  const raw = new TextEncoder().encode('hola '.repeat(50)), z = zipBytes([{ name: 'a.txt', bytes: deflateRawSync(raw) }]), v = new DataView(z.buffer);
  const central = v.getUint32(z.length - 6, true);
  for (const at of [8, central + 10]) { v.setUint16(at, 8, true); v.setUint32(at + 6, crc32(raw), true); v.setUint32(at + 14, raw.length, true); }
  assert.deepEqual([...(await unzip(z)).get('a.txt')!], [...raw]);
});
