// Lo que llega en un enlace lo escribió otra persona: nunca se vuelve HTML que corra.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import '../tools/engine-node';
import { newDesign, newShape, newText, type Design, type Layer } from '../src/lib/botones/model';
import { ShareError, decodeDesigns, encodeDesigns, shareText } from '../src/lib/botones/share';
import { refrescar } from '../src/lib/botones/vivos';
import { TRABAJO_MAX, trabajo } from '../src/lib/botones/carga';
import { loadTemplates } from '../tools/load-templates';
import { openPiece } from '../src/lib/proyectos/proyecto';

const lee = (f: string) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('los rótulos del inspector se escapan: el nombre de una capa puede venir en un enlace', () => {
  assert.doesNotMatch(lee('src/scripts/botones/inspector.ts'), /\$\{[fn]\.label\}/);
});

test('ninguna página ejecuta eventos escritos en el HTML', () => {
  assert.match(lee('src/layouts/Base.astro'), /script-src-attr 'none'/);
  assert.match(lee('public/_headers'), /frame-ancestors 'none'.*script-src-attr 'none'/);
});

const recibe = async (layers: unknown[]) => (await decodeDesigns(shareText(await encodeDesigns([{ ...newDesign('round'), layers: layers as Layer[] }] as Design[])))).designs[0];

test('una ruta dañada en un enlace no impide abrir el diseño', async () => {
  const ruta = (planta: number[]) => ({ ...newShape('circle'), vivo: { tipo: 'ruta', clave: 'r', dibujo: 'planta', datos: { modo: 'calculada', calculada: { de: { name: 'a' }, a: { name: 'b' }, km: 1, planta, perfil: [1, 1] } } } });
  const empieza = performance.now();
  for (const planta of [[5, 5, 5, 5], [5, 5, 5, 5, 5, 5], [0, 0, 0, 1e-9], [0, 0, 0, 1e-300], [0, 0, 1e-5, 0, 0, 1e-5], [-10, -10, 1010, 1010]]) refrescar(await recibe([ruta(planta)]));
  assert.ok(performance.now() - empieza < 3000, 'dos puntos casi iguales tampoco la traban');
  // y si un dibujo fallara igual, queda el que había
  const d = { ...newDesign('round'), layers: [{ ...ruta([0, 0, 9, 9]), vivo: { tipo: 'ruta', clave: 'r', dibujo: 'planta', datos: null } }] } as unknown as Design, error = console.error;
  console.error = () => {};
  try { refrescar(d); } finally { console.error = error; }
});

test('un enlace corto no puede pedir un trabajo que trabe la página', async () => {
  const pesa = (e: unknown) => e instanceof ShareError && e.problem === 'heavy', muchos = (n: number, l: object) => Array.from({ length: n }, () => ({ ...l }));
  await assert.rejects(recibe(muchos(400, { ...newShape('rect'), w: 1000, h: 1000, surface: { kind: 'pattern', b: '#ffffff', angle: 0, pattern: 'lunares', tile: 1 } })), pesa);
  await assert.rejects(recibe(muchos(399, { ...newShape('rect'), vivo: { tipo: 'qr', text: 'hola' } })), pesa);
  await assert.rejects(recibe(muchos(400, { ...newText('a'.repeat(400)), shadow: 3, shadowBlur: 20 })), pesa);
  // las rayas demasiado finas se vuelven línea
  const [l] = (await recibe([{ ...newShape('rect'), stroke: 0.0001, dash: 0.0001 }])).layers;
  assert.ok(l.type === 'shape' && !l.dash);
});

test('ninguna plantilla de fábrica se acerca a ese tope', async () => {
  for (const t of await loadTemplates()) assert.ok(trabajo(openPiece(t, {})) < TRABAJO_MAX / 20, t.id);
});

test('un texto vivo no lee lo que no es un dato', () => {
  const d = { ...newDesign('round'), layers: [{ ...newText('hola'), vivo: { tipo: 'dato', de: 'r', forma: '{constructor}', text: 'hola' } }, { ...newShape('circle'), vivo: { tipo: 'ruta', clave: 'r', dibujo: 'planta', datos: { modo: 'generica', de: { name: 'a' }, a: { name: 'b' } } } }] } as unknown as Design;
  refrescar(d);
  assert.ok(!JSON.stringify(d).includes('native code'));
});
