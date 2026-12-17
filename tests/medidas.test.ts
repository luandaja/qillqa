// Medidas a mano y medidas guardadas: el id lleva los números, así que un diseño se abre igual aunque la medida guardada
// se borre; lo que ya no existe cae a la más cercana; la guía y la revisión usan la medida real.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newDesign, newText, upgrade, type Design, type TextLayer } from '../src/lib/botones/model';
import { packCopy, readCopy } from '../src/lib/botones/respaldo';
import { decodeDesigns, encodeDesigns } from '../src/lib/botones/share';
import { PRODUCTS } from '../src/lib/productos/catalogo';
import { guideFor, matFor } from '../src/lib/productos/guia';
import { avisos, cleanOwn, medidaOf, ownSizes, setOwnSizes, type OwnSize } from '../src/lib/productos/medidas';
import { review } from '../src/lib/productos/revision';
import { AREA_IDS, areaAt, areaIn, areaOf, areaOfMedida, extent, isCustom, isSurface, medidaIn, nearestSurface, ownArea, shapeOf, zoneIn, type SurfaceId } from '../src/lib/productos/superficies';
import '../tools/engine-node';

const yaris: OwnSize = { id: 'yaris01', name: 'Mi Yaris', product: 'auto', from: 'coolray', ref: 1120, zones: { ...medidaOf('auto', PRODUCTS.auto.sizes[0], 1120).zones, banda: [600, 110], esquina: [170, 170] } };
const on = (shape: SurfaceId): Design => ({ ...newDesign(shape), layers: [{ ...newText('HOLA'), size: 30, maxW: 200 } as TextLayer] });
const check = (d: Design) => review(d, (l) => l, () => 1);

test('una medida igual a la de fábrica es la de fábrica; una a mano lleva sus números y se mide con ellos', () => {
  assert.equal(areaAt('polo', 'm', 'frente', 500, [250, 300]), 'polo:m:frente');
  const id = areaAt('polo', 'm', 'frente', 520, [260, 310]);
  assert.equal(id, 'polo:m@520:frente@260x310');
  assert.ok(isSurface(id));
  const a = areaOf(id)!;
  assert.deepEqual(extent(shapeOf(id)), [260, 310]);
  assert.deepEqual([a.size.from, a.size.ref.main, a.size.scene.frente, isCustom(a)], ['m', 520, 'polo-frente', true]);
  // el frente se mide desde el cuello: crece hacia abajo
  const m = areaOf('polo:m:frente')!.zone;
  assert.equal(a.zone.y - a.zone.h / 2, (m.y - m.h / 2) * 520 / 500);
  // solo la medida del producto: las zonas crecen igual, y las demás referencias del auto también
  const big = areaOf(areaAt('auto', 'coolray', 'maletera', 1188))!, coolray = PRODUCTS.auto.sizes[0];
  assert.deepEqual([big.zone.w, big.size.ref.maletera], [Math.round(coolray.zones.maletera.w * 1.1), coolray.ref.maletera * 1.1]);
  assert.equal(big.id, 'auto:coolray@1188:maletera');
  // las de fábrica siguen siendo las mismas, y solo ellas son las que miden las plantillas
  assert.ok(AREA_IDS.every((x) => !areaOf(x)!.size.from));
  assert.equal(areaOf('polo:m:frente'), areaOf('polo:m:frente'));
});

test('ids a medida mal escritos, fuera de rango o no en su forma corta no son superficies', () => {
  for (const id of ['polo:m@500:frente', 'polo:m:frente@250x300', 'polo:m@9999:frente', 'polo:m:frente@2x300', 'polo:zz@500:frente@1x1', 'sticker:m@70:contorno', 'polo:m@520:nada@10x10', 'polo:m@520.25:frente'])
    assert.ok(!isSurface(id), id);
  assert.ok(isSurface('sticker:m:contorno@70x50'));
  assert.equal(areaOf('sticker:m:contorno@70x50')!.size.label, '7 × 5 cm');
});

test('una medida guardada se nombra, guarda el área de cada zona y se sigue abriendo aunque se borre', async () => {
  setOwnSizes([yaris]);
  const id = ownArea(yaris, 'banda'), a = areaOf(id)!;
  assert.equal(id, 'auto:coolray@1120:banda@600x110');
  assert.deepEqual([a.size.label, a.size.own], ['Mi Yaris', 'yaris01']);
  // cambiar de zona usa la que se le puso a esa zona, no la de fábrica escalada
  assert.deepEqual(extent(shapeOf(zoneIn(a, 'esquina'))), [170, 170]);
  assert.deepEqual(medidaIn(a).zones.esquina, [170, 170]);

  const d = on(id);
  const [shared] = (await decodeDesigns(await encodeDesigns([d]))).designs;
  const copy = await readCopy(packCopy({ designs: [d], photos: new Map(), library: [], settings: {} }));
  setOwnSizes([]);
  for (const back of [shared, copy.designs[0], upgrade(structuredClone(d))]) {
    assert.equal(back.shape, id);
    const b = areaOf(back.shape)!;
    assert.deepEqual([b.zone.w, b.zone.h, b.size.ref.main, b.size.label, b.size.own], [600, 110, 1120, 'A medida', undefined]);
  }
  assert.equal(copy.notes.length, 0);
});

test('lo que ya no existe cae a la más cercana del mismo producto', async () => {
  // una talla que se quitó, con su medida a mano: se conserva la zona y el área
  assert.equal(nearestSurface('polo:xxl@600:espalda@330x420'), 'polo:xl@600:espalda@330x420');
  assert.equal(nearestSurface('polo:xxl:frente'), 'polo:m:frente');
  assert.equal(nearestSurface('polo:m@520:capucha@10x10'), 'polo:m@520:frente');
  assert.equal(nearestSurface('taza:s:frente'), undefined);
  const odd = { ...on('polo:m:frente'), shape: 'polo:xxl@600:espalda@330x420' as SurfaceId };
  const got = await decodeDesigns(await encodeDesigns([odd]));
  assert.equal(got.designs[0].shape, 'polo:xl@600:espalda@330x420');
  assert.match(got.notes.join(), /la más cercana/);
  // guardado en este navegador con una versión que tenía esa medida
  assert.equal(upgrade({ ...odd }).shape, 'polo:xl@600:espalda@330x420');
});

test('las guardadas se limpian al leerlas: sin nombre o de algo que no existe no entran, y una zona que falta sale de la de fábrica', () => {
  const got = cleanOwn([
    { ...yaris, zones: { banda: [600, 110] } },
    { ...yaris, id: 'yaris01' },
    { ...yaris, id: 'otra02', name: '  ' },
    { ...yaris, id: 'otra03', from: 'yaris' },
    { ...yaris, id: 'otra04', product: 'taza' },
    { id: 'stick5', name: 'Laptop', product: 'sticker', from: 'm', ref: 999, zones: { contorno: [80, 50] } },
    'basura',
  ]);
  assert.deepEqual(got.map((o) => o.id), ['yaris01', 'stick5']);
  assert.deepEqual(got[0].zones.esquina, medidaOf('auto', PRODUCTS.auto.sizes[0], 1120).zones.esquina);
  // el sticker no tiene medida de producto: queda la de fábrica
  assert.equal(got[1].ref, 60);
  setOwnSizes(got);
  assert.equal(ownSizes('sticker').length, 1);
  assert.equal(areaOf(areaOfMedida(got[1]))!.size.label, 'Laptop');
  setOwnSizes([]);
});

test('los avisos: números imposibles no se usan; lo raro se avisa', () => {
  const m = medidaOf('tomatodo', PRODUCTS.tomatodo.sizes[0]);
  assert.deepEqual(avisos(m), []);
  assert.equal(avisos({ ...m, ref: NaN })[0].level, 'stop');
  assert.equal(avisos({ ...m, zones: { ...m.zones, frente: [2, 110] } })[0].level, 'stop');
  assert.match(avisos({ ...m, ref: 300 })[0].text, /Diámetro de 30 cm/);
  const wide = avisos({ ...m, zones: { ...m.zones, frente: [200, 110] } });
  assert.deepEqual([wide[0].level, wide[0].zone], ['warn', 'frente']);
  assert.match(avisos({ ...medidaOf('polo', PRODUCTS.polo.sizes[1]), zones: { ...medidaOf('polo', PRODUCTS.polo.sizes[1]).zones, pecho: [20, 20] } })[0].text, /muy chica/);
});

test('la guía y la revisión usan la medida real', () => {
  const preset = guideFor(areaOf('polo:m:frente')!, 'textil').facts.find(([k]) => k === 'Mide antes')![1];
  assert.match(preset, /^M: área de ≈ 25 × 30 cm/);
  const id = areaAt('polo', 'm', 'frente', 520, [260, 310]), custom = guideFor(areaOf(id)!, 'textil').facts;
  assert.match(custom.find(([k]) => k === 'Mide antes')![1], /^A medida: área de 26 × 31 cm, en 52 cm de pecho/);
  // el tapete sale de la medida: la espalda XL no entra a lo ancho del de 12 in
  assert.match(matFor(areaOf('polo:xl:espalda')!, 'textil'), /vinil Smart/);
  assert.equal(matFor(areaOf('polo:m:pecho')!, 'textil'), '');
  assert.match(matFor(areaOf('polo:m:frente')!, 'textil'), /30 cm de largo: usa el tapete de 12 × 24/);
  assert.match(guideFor(areaOf(areaIn('auto', 'coolray', 'banda'))!, 'exterior').facts[1][1], /12 × 24 in/);
  assert.match(matFor(areaOf('sticker:m:contorno@200x200')!, 'adhesivo'), /Imprimir y cortar/);

  const plain = check(on('tomatodo:q40:frente'));
  assert.ok(!plain.some((i) => /Medida a mano/.test(i.text)));
  const odd = check(on(areaAt('tomatodo', 'q40', 'frente', undefined, [200, 110])));
  assert.ok(odd.some((i) => /^Medida a mano\. Frente/.test(i.text)), odd.map((i) => i.text).join(' | '));
  assert.ok(check(on('sticker:m:contorno@200x200')).some((i) => /Imprimir y cortar/.test(i.text)));
});
