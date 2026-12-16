// Colecciones que crecen: la pieza que sigue trae su número, otro tono, lo escrito y lo que ya se cambió en las demás.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCanvas } from '@napi-rs/canvas';
import { paintPiece } from '../src/lib/botones/pieza';
import { fitted, type Design, type ShapeLayer, type TextLayer } from '../src/lib/botones/model';
import { colorsOf } from '../src/lib/botones/recolor';
import { review } from '../src/lib/productos/revision';
import series from '../src/lib/proyectos/colecciones/series';
import lugares from '../src/lib/proyectos/colecciones/lugares';
import { hasPair, isOwn, isPair, isSerie, nextPiece, paceOf, pairPiece, pairsOf, placeOf, serieLabel, toneOf, type SerieProject } from '../src/lib/proyectos/serie';
import { scopeOf, spread } from '../src/lib/proyectos/maestro';
import { fromTemplate } from '../src/lib/botones/templates/engine';
import { homeOf, openProject, type Project } from '../src/lib/proyectos/proyecto';
import { loadTemplates } from '../tools/load-templates';
import { loadPictures, sourcesFrom } from '../tools/engine-node';

const all = await loadTemplates();
const find = (id: string) => all.find((t) => t.id === id);
const projects = (series as Project[]).filter(isSerie);
const get = (id: string) => projects.find((p) => p.id === id) as SerieProject;
const start = (p: Project) => openProject(p, find).slice(0, 1);
const text = (d: Design, name: string) => (d.layers.find((l) => l.name === name) as TextLayer | undefined)?.text;

test('cada colección tiene moldes que existen, preguntas que alguno responde y tonos completos', () => {
  for (const p of projects) {
    assert.ok(isSerie(p), p.id);
    const { molds, ask, tones, count } = p.serie;
    for (const x of molds.flatMap((m) => m.place ?? [])) assert.ok(find(x.template), x.template);
    const made = molds.filter((m) => !m.place).map((m) => { const t = find(m.template); assert.ok(t, m.template); return fromTemplate(t, homeOf(t)); });
    for (const name of [...ask.map((a) => a.layer), ...(count ? [count] : [])]) assert.ok(made.some((d) => text(d, name) !== undefined), `${p.id}: ${name}`);
    // toda la pieza cambia de tono: no queda un color suelto del primero
    for (const d of made) assert.deepEqual(colorsOf(d).filter((c) => !tones[toneOf(d, tones)].includes(c) && c !== '#ffffff'), [], d.name);
    for (const t of tones) { assert.equal(new Set(t).size, tones[0].length); }
  }
});

test('agregar diez seguidas: números corridos, tonos que se turnan y nada que frene la impresión', () => {
  for (const p of projects as SerieProject[]) {
    const list = start(p);
    for (let i = 0; i < 10; i++) {
      const mold = p.serie.molds[i % p.serie.molds.length].template;
      list.push(nextPiece(list, p, find, mold, Object.fromEntries(p.serie.ask.map((a) => [a.layer, a.hint]))));
    }
    const tones = list.map((d) => d.project!.tone!);
    tones.slice(1).forEach((t, i) => assert.notEqual(t, tones[i], `${p.id}: dos tonos iguales seguidos`));
    assert.equal(new Set(tones.slice(0, p.serie.tones.length)).size, p.serie.tones.length, p.id);
    assert.equal(new Set(list.map((d) => d.id)).size, list.length);
    assert.equal(new Set(list.map((d) => d.project!.id)).size, 1);
    for (const d of list) assert.deepEqual(review({ ...d, layers: d.layers.filter((l) => l.type !== 'image') }, fitted, () => 1), [], `${p.id}: ${d.name}`);
    if (p.serie.count) { list.forEach((d, i) => { const said = text(d, p.serie.count!)?.match(/\d+/)?.[0]; if (said) assert.equal(Number(said), i + Number(text(list[0], p.serie.count!)?.match(/\d+/)?.[0] ?? 1), p.id); }); }
  }
});

test('lo escrito va en su lugar; lo vacío no sale, y el lugar sigue en mayúsculas', () => {
  const p = get('col-viajes'), list = start(p);
  const d = nextPiece(list, p, find, 'col-viaje-playa', { Lugar: 'Paracas', Dato: '' });
  assert.deepEqual([text(d, 'Lugar'), text(d, 'Dato'), text(d, 'Número')], ['PARACAS', '', 'N.º 2']);
  assert.equal(d.name, 'Imanes de mis viajes · Paracas');
});

test('lo que se cambió en la colección llega a la pieza nueva, y sus datos son propios', () => {
  const p = get('col-viajes'), list = start(p);
  const name = list[0].layers.find((l) => l.name === 'Lugar') as TextLayer;
  Object.assign(name, { font: 'Bebas Neue', color: '#00aa55' });
  const same = nextPiece(list, p, find, 'col-viaje-montana', { Lugar: 'Salkantay' }), other = nextPiece(list, p, find, 'col-viaje-selva', { Lugar: 'Manu' });
  for (const d of [same, other]) assert.equal((d.layers.find((l) => l.name === 'Lugar') as TextLayer).font, 'Bebas Neue');
  const runs = get('col-carreras'), big = nextPiece(start(runs), runs, find, 'col-dorsal-tiempo', { Tiempo: '52:10' });
  assert.equal((big.layers.find((l) => l.name === 'Tiempo') as TextLayer).font, 'Anton');
  // un color que eligió la persona no lo pisa el tono
  assert.equal((same.layers.find((l) => l.name === 'Lugar') as TextLayer).color, '#00aa55');
  for (const d of [same, other]) for (const l of d.layers) assert.equal(scopeOf(l) === 'own', isOwn(l.name, p.serie) || l.type === 'image', l.name);
  // y después siguen unidas: un cambio común pasa, el tono de cada una queda
  const was = structuredClone(list[0]), tierra = (d: Design) => d.layers.find((l) => l.name === 'Tierra') as ShapeLayer, color = tierra(other).fill;
  tierra(list[0]).fill = '#111111';
  (list[0].layers.find((l) => l.name === 'Fecha') as TextLayer).size += 1;
  spread(was, list[0], [same, other]);
  assert.equal(tierra(other).fill, color);
});

test('los imanes que siguen de borde a borde llegan a los lados a la misma altura', () => {
  const edge = (id: string, layer: string) => {
    const t = find(id)!, l = fromTemplate(t, 'square').layers.find((x) => x.name === layer) as ShapeLayer;
    return [...l.drawing!.d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]).filter(([x]) => Math.abs(Math.abs(x) - 25) < 0.01).map(([, y]) => y).sort((a, b) => a - b).join();
  };
  const land = [...get('col-viajes').serie.molds.filter((m) => !m.place), ...get('col-termas').serie.molds, ...get('col-viajes').serie.pair!].map((m) => m.template).filter((m) => m !== 'col-viaje-foto');
  for (const id of land) for (const [layer, y] of [['Lejos', '-1'], ['Cerca', '4']]) {
    if (id === 'col-par-foto' && layer === 'Lejos') continue; // ahí va la foto
    const at = edge(id, layer).split(',');
    assert.ok(at.length >= 2 && at.every((v) => Math.abs(Number(v) - Number(y)) < 0.02), `${id}, ${layer}: ${at}`);
  }
  // el asfalto cruza cada lado entre y = 4 e y = 14, y entra derecho
  for (const m of ['recta', 'curvas', 'abra', 'lago']) {
    const l = fromTemplate(find(`col-ruta-${m}`)!, 'square').layers.find((x) => x.name === 'Asfalto') as ShapeLayer;
    const near = [...l.drawing!.d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((x) => [Number(x[1]), Number(x[2])]).filter(([x]) => Math.abs(Math.abs(x) - 25) < 0.4);
    assert.ok(near.length >= 4 && near.every(([, y]) => Math.min(Math.abs(y - 4), Math.abs(y - 14)) < 0.12), `${m}: ${near}`);
  }
});

test('ritmo: sale de la distancia y el tiempo, y no se inventa si falta uno', () => {
  assert.equal(paceOf('21,1 km', '1:58:40'), '5:37');
  assert.equal(paceOf('10K', '52:10'), '5:13');
  assert.equal(paceOf('42.195', '4:26:00'), '6:18');
  for (const [d, t] of [['', '52:10'], ['10 km', ''], ['10 km', '52 min'], ['0', '52:10']]) assert.equal(paceOf(d, t), undefined);
});

test('la foto va pegada a su dibujo: mismo lugar, mismo tono, y la cuenta sigue', () => {
  const p = get('col-viajes'), list = start(p);
  const nazca = nextPiece(list, p, find, 'lug-nazca-colibri', { Lugar: 'Nazca', Dato: '520 m' });
  list.push(nazca);
  const foto = pairPiece(list, p, find, 'col-par-sol', nazca);
  list.push(foto, nextPiece([...list, foto], p, find, 'col-viaje-montana', { Lugar: 'Cusco' }));
  assert.ok(isPair(foto, p.serie) && hasPair(list, nazca, p.serie) && !hasPair(list, list[0], p.serie));
  assert.deepEqual([foto.project!.tone, text(foto, 'Lugar'), serieLabel(foto, p.serie)], [nazca.project!.tone, 'NAZCA', 'Foto, NAZCA']);
  assert.ok(colorsOf(foto).every((c) => c === '#ffffff' || p.serie.tones[nazca.project!.tone!].includes(c)));
  assert.equal(text(list.at(-1)!, 'Número'), 'N.º 3');
  // el dibujo de un lugar no se pinta del tono ni comparte capas con otra pieza
  assert.deepEqual(colorsOf(nazca), colorsOf(fromTemplate(find('lug-nazca-colibri')!, 'square')));
  assert.ok(nazca.layers.every((l) => l.link && !list.some((d) => d !== nazca && d.layers.some((x) => x.link === l.link))));
  // ordenadas por `at`, la foto queda entre su dibujo y el que sigue
  assert.deepEqual([...list].sort((a, b) => a.project!.at - b.project!.at).map((d) => d.id), list.map((d) => d.id));
  // otra foto del mismo molde no arrastra la de la anterior
  (foto.layers.find((l) => l.type === 'image') as { photo: string }).photo = 'abc';
  const otra = pairPiece(list, p, find, 'col-par-sol', list.at(-1)!);
  assert.equal((otra.layers.find((l) => l.type === 'image') as { photo: string }).photo, '');
});

test('road trip: abre las nueve paradas con su foto al lado y la ruta al final', () => {
  const p = get('col-roadtrip'), list = openProject(p, find);
  assert.equal(list.length, 19);
  assert.deepEqual(list.map((d) => d.project!.at), [...Array.from({ length: 9 }, (_, i) => [i, i + 0.5]).flat(), 9]);
  for (let i = 0; i < 18; i += 2) assert.deepEqual([list[i + 1].project!.tone, text(list[i + 1], 'Lugar')], [list[i].project!.tone, serieLabel(list[i], p.serie).toLocaleUpperCase('es')]);
  assert.equal(text(nextPiece(list, p, find, 'col-viaje-playa', { Lugar: 'Puno' }), 'Número'), 'N.º 10');
});

test('cada ciudad trae cuatro dibujos, cada punto especial uno, y dice en chico qué es lo que se ve', () => {
  const places = get('col-viajes').serie.molds.filter((m) => m.place);
  assert.ok(places.length >= 20);
  for (const m of places) {
    assert.equal(m.place!.length, m.special ? 1 : 4, m.label);
    assert.equal(m.place![0].template, m.template);
    for (const x of m.place!) assert.ok((text(fromTemplate(find(x.template)!, 'square'), 'Qué es') ?? '').length >= 4, x.template);
    assert.equal(placeOf(get('col-viajes').serie, m.place!.at(-1)!.template), m);
  }
});

test('en un set de lugar, mover o borrar una capa no toca los otros dibujos', () => {
  const p = (lugares as Project[]).find((x) => x.id === 'lug-set-ayacucho')!, list = openProject(p, find), was = structuredClone(list[0]);
  const others = JSON.stringify(list.slice(1));
  list[0].layers = list[0].layers.filter((l) => l.name !== 'Hojas');
  list[0].layers[3].x += 6;
  spread(was, list[0], list.slice(1));
  assert.equal(JSON.stringify(list.slice(1)), others);
});

test('los imanes de un lugar encajan como rompecabezas: misma unión en todos, y lo que sale por un costado entra por el otro', async () => {
  const { serie } = get('col-viajes'), united = serie.molds.filter((m) => m.photo);
  assert.ok(united.length >= 3);
  const bare = (l: Design['layers'][number]) => JSON.stringify({ ...l, id: '', link: '' });
  for (const m of united) {
    const foto = fromTemplate(find(m.photo!)!, 'square'), union = foto.layers.filter((l) => l.type === 'shape' && !l.name.startsWith('Cantonera')).map(bare);
    assert.ok(union.length >= 4, m.label);
    for (const { template } of m.place!) { const has = fromTemplate(find(template)!, 'square').layers.map(bare); for (const l of union) assert.ok(has.includes(l), `${template}: le falta ${JSON.parse(l).name}`); }
    // 20 px por mm, pieza de 56 con el corte a 3 mm del borde: la última columna de una sigue en la primera de la otra
    const k = 20, c = createCanvas(56 * k, 56 * k), ctx = c.getContext('2d'), d = { ...foto, layers: foto.layers.filter((l) => l.type !== 'image') };
    paintPiece(ctx as never, d, k, sourcesFrom(await loadPictures([d])) as never);
    const col = (x: number) => ctx.getImageData(x, 28 * k, 1, 22 * k).data, a = col(53 * k), b = col(3 * k);
    let off = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 150) off++;
    assert.ok(off < 8, `${m.label}: ${off} px no calzan`);
  }
});

test('la foto de una ciudad con rompecabezas es la suya, no se pinta y queda pegada a su dibujo', () => {
  const p = get('col-viajes'), list = start(p), d = nextPiece(list, p, find, 'lug-huanuco-locro', { Lugar: 'Huánuco' });
  assert.deepEqual(pairsOf(p.serie, 'lug-huanuco-locro').map((x) => x.template), ['lug-huanuco-foto']);
  assert.equal(pairsOf(p.serie, 'lug-puno-rana').length, 2);
  const foto = pairPiece([...list, d], p, find, 'lug-huanuco-foto', d);
  assert.ok(isPair(foto, p.serie) && hasPair([...list, d, foto], d, p.serie));
  assert.deepEqual([foto.project!.at, serieLabel(foto, p.serie)], [d.project!.at + 0.5, 'Foto, Huánuco']);
  assert.deepEqual(colorsOf(foto), colorsOf(fromTemplate(find('lug-huanuco-foto')!, 'square')));
});
