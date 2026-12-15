// Motor de paletas: leer códigos, armar cinco colores que combinan, y que todo el color del editor salga de ahí.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { OWN_RULES, SCHEMES, TAKES, build, combos, dull, faults, fromColor, inTune, inkFrom, readHex, relatives, tuneTo, type SchemeId } from '../src/lib/botones/armonia';
import { contrast, deltaE, fromOklch, oklch } from '../src/lib/botones/color';
import { FRAMES, type FrameId } from '../src/lib/botones/frames';
import { newDesign, newText } from '../src/lib/botones/model';
import { PALETTES } from '../src/lib/botones/palettes';
import { colorsOf, frameIn, paletteOf, recolor } from '../src/lib/botones/recolor';
import { decodeDesigns, encodeDesigns } from '../src/lib/botones/share';

const fine = (cs: string[], why: string) => {
  assert.equal(cs.length, 5, why);
  assert.deepEqual(faults(cs, OWN_RULES), [], `${why}: ${cs}`);
  assert.ok(inTune(cs), `${why}: los tonos chocan ${cs}`);
};

test('lee códigos como los pegue la gente', () => {
  const five = ['#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51'];
  assert.deepEqual(readHex('https://coolors.co/palette/264653-2a9d8f-e9c46a-f4a261-e76f51'), five);
  assert.deepEqual(readHex('#264653, #2A9D8F\n#E9C46A;F4A261 e76f51'), five);
  assert.deepEqual(readHex('--rojo: #f00; --mitad: #ff000080; --rojo2: #FF0000'), ['#ff0000']);
  assert.deepEqual(readHex('60 mm, 123, 2026, hola'), []);
});

test('una paleta que ya combina queda con sus códigos exactos', () => {
  const b = build(['#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51']);
  assert.deepEqual([b.changed, b.added, b.dropped], [[], [], []]);
  assert.deepEqual(b.colors, ['#264653', '#2a9d8f', '#e76f51', '#f4a261', '#e9c46a']);
});

test('completa, ajusta o recorta hasta cinco colores que se leen y combinan', () => {
  let s = 11;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 120; i++) {
    const given = Array.from({ length: 1 + (i % 7) }, () => `#${Math.floor(rnd() * 0xffffff).toString(16).padStart(6, '0')}`);
    fine(build(given).colors, given.join());
  }
  for (const given of [['#000000'], ['#ffffff'], ['#808080'], ['#ff0000', '#00ff00', '#0000ff'], ['#111', '#222', '#333', '#444', '#555']]) fine(build(given).colors, given.join());
});

test('«exacto» no toca ningún código', () => {
  const given = ['#111111', '#222222', '#333333', '#444444', '#555555'];
  assert.deepEqual(build(given, true).colors, given);
  assert.ok(build(['#ff00ff', '#00ff00'], true).colors.includes('#ff00ff'));
});

test('desde un color: cada forma de combinar y cada versión sale bien', () => {
  for (const c of ['#b3124c', '#25594b', '#f4cc2e', '#2763b3', '#808080', '#111111', '#fdf6e3']) for (const id of Object.keys(SCHEMES) as SchemeId[]) for (let t = 0; t < TAKES; t++) {
    const { colors } = fromColor(c, id, t);
    fine(colors, `${c} ${id} ${t}`);
  }
  assert.ok(fromColor('#b3124c', 'triada').colors.includes('#b3124c'));
});

test('lo que se sugiere combina con la paleta, y lo que choca se gira hasta que combine', () => {
  for (const p of PALETTES) {
    for (const c of relatives(p.colors)) assert.ok(deltaE(tuneTo(c, p.colors), c) < 6, `${p.id}: ${c}`);
    for (const c of p.colors) assert.equal(tuneTo(c, p.colors), c.toLowerCase());
  }
  const blues = fromColor('#2763b3', 'tono').colors, tuned = tuneTo('#3fae2a', blues);
  assert.notEqual(tuned, '#3fae2a');
  assert.equal(tuneTo(tuned, blues), tuned);
  assert.ok(Math.abs(oklch(tuned).l - oklch('#3fae2a').l) < 0.03, 'misma claridad');
});

test('oklch va y vuelve', () => {
  for (const c of ['#b3124c', '#ffffff', '#000000', '#2a9d8f', '#f4cc2e']) assert.ok(deltaE(fromOklch(oklch(c)), c) < 0.5, c);
});

test('marcos y fondos se reparten la paleta con el motivo visible', () => {
  for (const p of PALETTES) {
    const own = new Set(p.colors.map((c) => c.toLowerCase()));
    for (const c of combos(p.colors)) {
      assert.ok([c.a, c.b, c.c, c.d].every((x) => own.has(x)), `${p.id} ${c.id}`);
      assert.ok(contrast(c.a, c.b) >= 1.5, `${p.id} ${c.id}: ${c.a} y ${c.b}`);
    }
    // la wiphala conserva sus colores: son los suyos
    for (const id of (Object.keys(FRAMES) as FrameId[]).filter((x) => (['a', 'b'] as const).every((i) => (FRAMES[x].inks as readonly string[]).includes(i)))) { const f = frameIn(id, p.colors); assert.ok(own.has(f.a) && own.has(f.b) && f.a !== f.b, `${p.id} ${id}`); }
    for (const ground of p.colors) assert.ok(contrast(inkFrom(p.colors, ground), ground) >= 4.2, `${p.id}: tinta sobre ${ground}`);
  }
});

test('una paleta también pinta el borde del sticker, no el color de una prenda', () => {
  const p = PALETTES[2].colors, own = new Set(p.map((c) => c.toLowerCase()));
  const s = newDesign('sticker:m:contorno');
  s.base = '#ffffff';
  assert.ok(own.has(recolor(s, p).base!));
  const polo = newDesign('polo:m:frente'), was = polo.base;
  assert.equal(recolor(polo, p).base, was);
  // en un polo negro, ninguna tinta queda negra sobre negro
  for (const pal of PALETTES) for (let v = 0; v < 4; v++) {
    const d = { ...newDesign('polo:m:frente'), base: '#26272b' };
    d.layers = ['#e5762c', '#ffffff'].map((color) => Object.assign(newText('Hola'), { color }));
    for (const c of colorsOf(recolor(d, pal.colors, v))) assert.ok(contrast(c, d.base) >= 1.8, `${pal.id} v${v}: ${c}`);
  }
});

test('la paleta del diseño sale de sus colores, y si se eligió una, viaja en el enlace', async () => {
  const d = newDesign('round');
  d.layers = [Object.assign(newText('Hola'), { color: '#ffffff' })];
  const auto = paletteOf(d);
  assert.equal(auto.length, 5);
  for (const c of colorsOf(d)) assert.ok(auto.includes(c), c);
  d.palette = PALETTES[0].colors;
  const { designs: [back] } = await decodeDesigns(await encodeDesigns([d]));
  assert.deepEqual(back.palette, d.palette);
});

test('las paletas de fábrica cumplen las reglas estrictas', () => {
  for (const p of PALETTES) { assert.deepEqual(faults(p.colors), [], p.id); assert.deepEqual(p.colors.filter(dull), [], p.id); }
});
