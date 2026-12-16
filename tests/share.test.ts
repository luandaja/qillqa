// Compartir: lo que sale se puede volver a abrir igual, sin fotos ni datos locales, y lo raro se rechaza.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ASSET_PREFIX, ASSETS } from '../src/lib/botones/assets';
import { newDesign, newImage, newShape, newText } from '../src/lib/botones/model';
import { newFrame } from '../src/lib/botones/frames';
import {
  CODE_PREFIX, ShareError, decodeDesigns, encodeDesigns, extractCode, hasPhotos, shareLink, shareText, shareable,
} from '../src/lib/botones/share';

function sample() {
  const d = newDesign('round');
  d.name = 'Feliz cumple';
  d.bg = { ...d.bg, kind: 'gradient', a: '#123456', b: '#abcdef', angle: 45 };
  const t = Object.assign(newText('¡Hola!'), { color: '#ff0000', size: 12, curve: 30, corner: 2.5 });
  const s = Object.assign(newShape('star'), { fill: '#00ff00', w: 20, h: 20 });
  const sticker = newImage(ASSET_PREFIX + ASSETS[0].file, 30, 1);
  const photo = newImage('foto-local-123', 40, 1);
  d.layers = [t, s, sticker, photo];
  d.frame = newFrame('liso', { a: '#111111', b: '#eeeeee' });
  return d;
}
const roundTrip = async (list = [sample()]) => decodeDesigns(shareText(await encodeDesigns(list)));

test('un diseño compartido vuelve igual (salvo id, fecha y fotos)', async () => {
  const d = sample();
  const { designs } = await roundTrip([d]);
  assert.equal(designs.length, 1);
  const r = designs[0];
  assert.notEqual(r.id, d.id);
  assert.equal(r.name, 'Feliz cumple');
  assert.equal(r.shape, 'round');
  assert.deepEqual({ kind: r.bg.kind, a: r.bg.a, b: r.bg.b, angle: r.bg.angle }, { kind: 'gradient', a: '#123456', b: '#abcdef', angle: 45 });
  assert.deepEqual(r.layers.map((l) => l.type), ['text', 'shape', 'image', 'image']);
  const t = r.layers[0];
  assert.ok(t.type === 'text' && t.text === '¡Hola!' && t.color === '#ff0000' && t.curve === 30 && t.corner === 2.5);
  assert.equal(r.frame?.id, 'liso');
  assert.equal(r.frame?.a, '#111111');
});

test('los elementos libres viajan; las fotos de la persona no', async () => {
  const d = sample();
  assert.equal(hasPhotos([d]), true);
  const out = shareable(d);
  const imgs = out.layers!.filter((l) => l.type === 'image');
  assert.equal(imgs[0].type === 'image' && imgs[0].photo, ASSET_PREFIX + ASSETS[0].file);
  assert.equal(imgs[1].type === 'image' && imgs[1].photo, '');
  assert.equal('id' in out, false);
  const { designs, notes } = await roundTrip([d]);
  assert.ok(notes.some((n) => /foto/.test(n)));
  assert.equal(hasPhotos(designs), false);
});

test('varios botones en un solo código', async () => {
  const { designs } = await roundTrip([sample(), newDesign('square')]);
  assert.deepEqual(designs.map((d) => d.shape), ['round', 'square']);
  assert.equal(new Set(designs.map((d) => d.id)).size, 2);
});

test('se reconoce el código dentro de un enlace, de un mensaje o solo', async () => {
  const code = await encodeDesigns([sample()]);
  assert.equal(extractCode(shareLink(code, 'https://x.io/qillqa/botones/')), code);
  assert.equal(extractCode(`Mira esto ${shareText(code)} chau`), code);
  assert.equal(extractCode(`  ${code}\n`), code);
  assert.ok(shareText(code).startsWith(CODE_PREFIX));
  assert.equal(extractCode('hola'), null);
});

test('un diseño de un solo botón cabe en un enlace corto', async () => {
  const code = await encodeDesigns([sample()]);
  assert.ok(code.length < 2000, `código de ${code.length} caracteres`);
});

const problem = async (input: string) => {
  try { await decodeDesigns(input); } catch (e) { return e instanceof ShareError ? e.problem : 'otro'; }
  return 'nada';
};

test('códigos vacíos, cortados o de una versión futura se rechazan con su motivo', async () => {
  assert.equal(await problem(''), 'empty');
  const code = await encodeDesigns([sample()]);
  assert.equal(await problem(code.slice(0, code.length / 2)), 'broken');
  assert.equal(await problem('qillqa-botones:1:esto-no-es-un-codigo'), 'broken');
  const future = await deflate(JSON.stringify({ v: 99, d: [] }));
  assert.equal(await problem(future), 'newer');
});

test('lo que llega se limpia: colores, rangos, fuentes y fotos inventadas', async () => {
  const evil = {
    v: 1,
    d: [{
      name: 'x'.repeat(500), shape: 'hexagono', bg: { kind: 'video', a: 'javascript:alert(1)', angle: 1e9 },
      layers: [
        { type: 'text', text: '<img src=x>', font: 'Comic Sans', color: 'red', size: -5 },
        { type: 'image', photo: 'https://evil.example/x.png', w: 1e6 },
        { type: 'script', code: 'alert(1)' },
      ],
      frame: { id: 'no-existe' },
    }],
  };
  const { designs, notes } = await decodeDesigns(await deflate(JSON.stringify(evil)));
  const d = designs[0];
  assert.equal(d.name.length, 80);
  assert.equal(d.shape, 'square');
  assert.equal(d.bg.kind, 'solid');
  assert.match(d.bg.a, /^#[0-9a-f]{6}$/i);
  assert.ok(d.bg.angle <= 720);
  assert.equal(d.layers.length, 2);
  const [t, img] = d.layers;
  assert.ok(t.type === 'text' && t.font !== 'Comic Sans' && /^#/.test(t.color) && t.size >= 0.5);
  assert.ok(img.type === 'image' && img.photo === '' && img.w <= 1000);
  assert.equal(d.frame, undefined);
  assert.ok(notes.some((n) => /Comic Sans/.test(n)));
});

async function deflate(json: string) {
  const s = new Blob([json]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  const bytes = new Uint8Array(await new Response(s).arrayBuffer());
  return Buffer.from(bytes).toString('base64url');
}

test('los colores y rellenos de una ilustración viajan; su foto de relleno no', async () => {
  const d = newDesign('round');
  const ill = newImage(ASSET_PREFIX + ASSETS[0].file, 30, 1);
  ill.illo = {
    line: '#222222',
    accent: { kind: 'gradient', a: '#ff0000', b: '#0000ff', angle: 90, pattern: 'lunares', tile: 6 },
    body: { kind: 'photo', a: '#ffffff', b: '#000000', angle: 0, pattern: 'lunares', tile: 6, photo: 'foto-local' },
  };
  d.layers = [ill];
  assert.equal(hasPhotos([d]), true);
  const { designs } = await roundTrip([d]);
  const r = designs[0].layers[0];
  assert.ok(r.type === 'image' && r.illo);
  assert.equal(r.illo.line, '#222222');
  assert.deepEqual(r.illo.accent, ill.illo.accent);
  assert.equal(r.illo.body?.kind, 'none');
  assert.equal('photo' in (r.illo.body ?? {}), false);
});
