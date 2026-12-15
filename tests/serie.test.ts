// Colecciones que crecen: la pieza que sigue trae su número, otro tono, lo escrito y lo que ya se cambió en las demás.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fitted, type Design, type ShapeLayer, type TextLayer } from '../src/lib/botones/model';
import { colorsOf } from '../src/lib/botones/recolor';
import { review } from '../src/lib/productos/revision';
import series from '../src/lib/proyectos/colecciones/series';
import { isOwn, isSerie, nextPiece, paceOf, type SerieProject } from '../src/lib/proyectos/serie';
import { scopeOf, spread } from '../src/lib/proyectos/maestro';
import { fromTemplate } from '../src/lib/botones/templates/engine';
import { homeOf, openProject, type Project } from '../src/lib/proyectos/proyecto';
import { loadTemplates } from '../tools/load-templates';
import '../tools/engine-node';

const all = await loadTemplates();
const find = (id: string) => all.find((t) => t.id === id);
const projects = series as Project[];
const get = (id: string) => projects.find((p) => p.id === id) as SerieProject;
const start = (p: Project) => openProject(p, find).slice(0, 1);
const text = (d: Design, name: string) => (d.layers.find((l) => l.name === name) as TextLayer | undefined)?.text;

test('cada colección tiene moldes que existen, preguntas que alguno responde y tonos completos', () => {
  for (const p of projects) {
    assert.ok(isSerie(p), p.id);
    const { molds, ask, tones, count } = p.serie;
    const made = molds.map((m) => { const t = find(m.template); assert.ok(t, m.template); return fromTemplate(t, homeOf(t)); });
    for (const name of [...ask.map((a) => a.layer), ...(count ? [count] : [])]) assert.ok(made.some((d) => text(d, name) !== undefined), `${p.id}: ${name}`);
    // toda la pieza cambia de tono: no queda un color suelto del primero
    for (const d of made) assert.deepEqual(colorsOf(d).filter((c) => !tones[0].includes(c) && c !== '#ffffff'), [], d.name);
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
    if (p.serie.count) { const n = list.map((d) => Number(text(d, p.serie.count!)!.match(/\d+/)![0])); n.slice(1).forEach((x, i) => assert.equal(x, n[i] + 1, p.id)); }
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
  for (const layer of ['Lejos', 'Cerca']) assert.equal(new Set(['montana', 'ciudad', 'playa', 'selva', 'camino'].map((m) => edge(`col-viaje-${m}`, layer).split(',')[0])).size, 1, layer);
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
