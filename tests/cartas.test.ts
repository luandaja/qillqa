// Cartas sin goma: cada armado encaja (ranuras, lengüeta, caja, sobre), el SVG sale con una capa por operación,
// y las tres cartas que eran páginas fijas se abren como plantillas y se cortan.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCanvas } from '@napi-rs/canvas';
import { ARMADO_IDS, HOLGURA, armar, caja, lenguetaDe, opcionesDe, solapaDe, sobre, tapeteDe, type Pieza } from '../src/lib/cartas/armado';
import { cartaSvg } from '../src/lib/cartas/svg';
import { carasDe, coloresDe, otraCara, piezasDe } from '../src/lib/cartas/carta';
import { guiaCarta } from '../src/lib/cartas/guia';
import { decodeDesigns, encodeDesigns } from '../src/lib/botones/share';
import { newDesign, type Design, type Sources } from '../src/lib/botones/model';
import { separate } from '../src/lib/corte/tintas';
import type { Point } from '../src/lib/corte/trazo';
import { PRODUCTS } from '../src/lib/productos/catalogo';
import { areaIn, areaOf } from '../src/lib/productos/superficies';
import { openProject, type Project } from '../src/lib/proyectos/proyecto';
import cartas from '../src/lib/proyectos/colecciones/cartas';
import { loadRemembered } from '../tools/load-templates';
import '../tools/engine-node';

const W = 108, H = 139.7;
const pieza = (list: Pieza[], id: Pieza['id']) => list.find((p) => p.id === id)!;
const lineas = (p: Pieza) => p.cortar.filter((l) => l.length === 2);
const mid = ([a, b]: Point[]): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const inRect = ([x, y]: Point, x0: number, y0: number, w: number, h: number) => x > x0 && x < x0 + w && y > y0 && y < y0 + h;
const box = (loop: Point[]) => [Math.min(...loop.map((p) => p[0])), Math.min(...loop.map((p) => p[1])), Math.max(...loop.map((p) => p[0])), Math.max(...loop.map((p) => p[1]))];

test('con inserto: las cuatro ranuras van en el frente y abrazan las esquinas del inserto', () => {
  const list = armar({ w: W, h: H, opts: { armado: 'inserto' } }), t = pieza(list, 'tarjeta'), ins = pieza(list, 'inserto'), m = HOLGURA.inserto;
  assert.deepEqual([t.w, t.h], [2 * W, H]);
  assert.deepEqual([ins.w, ins.h], [W - 2 * m, H - 2 * m]);
  const slits = lineas(t);
  assert.equal(slits.length, 4);
  for (const s of slits) {
    // en el frente (a la izquierda, visto de adentro): el centro cae dentro del inserto y las puntas, fuera
    assert.ok(s.every(([x]) => x > 0 && x < W), 'en el frente');
    assert.ok(inRect(mid(s), m, m, W - 2 * m, H - 2 * m), 'el centro, sobre el inserto');
    assert.ok(s.every((p) => !inRect(p, m, m, W - 2 * m, H - 2 * m)), 'las puntas, más allá del borde del inserto');
  }
  // el doblez al medio, y el inserto lleva el dibujo
  assert.deepEqual(t.marcar.map((x) => x.line), [[[W, 0], [W, H]]]);
});

test('con pestaña: la lengüeta cabe en su ranura y la ranura cae donde llega la solapa', () => {
  const t = pieza(armar({ w: W, h: H, opts: { armado: 'pestana' } }), 'tarjeta'), f = solapaDe(W), tw = lenguetaDe(H);
  const [x0, , x1] = box(t.cortar[0]);
  assert.equal(x0, 0);
  assert.ok(Math.abs(x1 - (2 * W + HOLGURA.lomo + f + 8)) < 0.01, 'tapa + lomo + solapa + lengüeta');
  const [slot] = lineas(t);
  assert.ok(Math.abs(slot[0][0] - (f + 0.5)) < 0.01, 'a una solapa del borde abierto del frente');
  assert.ok(Math.abs(slot[1][1] - slot[0][1]) > tw, 'más larga que la lengüeta');
  assert.equal(t.marcar.length, 3, 'el doblez de la carta y los dos del lomo');
  assert.ok(t.en && t.en[0] === W, 'el plumón escribe en la contratapa');
});

test('pop-up: la caja se levanta con dos cortes y su doblez al revés sale punteado, porque la Cricut marca solo desde arriba', () => {
  const list = armar({ w: W, h: H, opts: { armado: 'popup' } }), hoja = pieza(list, 'hoja'), m = HOLGURA.inserto;
  assert.deepEqual([hoja.w, hoja.h], [2 * W - 2 * m, H - 2 * m]);
  assert.ok(hoja.marcar.every((x) => !x.monte));
  const { cortar, marcar } = caja(hoja.w, hoja.h);
  assert.equal(cortar.filter((l) => l.length === 2).length, 2, 'los dos cortes de la caja');
  assert.equal(marcar.filter((x) => x.monte).length, 1);
  assert.ok(lineas(hoja).length > 2, 'el tramo al revés, en guiones');
  assert.equal(lineas(pieza(list, 'tarjeta')).length, 4, 'la tapa traba la hoja por sus cuatro esquinas');
});

test('el sobre se cierra solo: la lengüeta llega a su ranura, la carta entra y cabe en un tapete', () => {
  for (const s of PRODUCTS.carta.sizes.filter((x) => x.id !== 'tapa' && x.id !== 'a9')) {
    const { w, h } = s.zones.frente, env = sobre(w, h), [, slot] = env.cortar;
    const [L, T] = [env.marcar[3].line[0][0], env.marcar[0].line[0][1]], [R, B] = [env.marcar[1].line[1][0], env.marcar[1].line[1][1]];
    assert.ok(R - L >= Math.max(w, h) && B - T >= Math.min(w, h), `${s.id}: la carta entra`);
    // la ranura está en la solapa de abajo, dentro del contorno
    const [bx0, by0, bx1, by1] = box(env.cortar[0]);
    assert.ok(slot.every(([x, y]) => x > bx0 && x < bx1 && y > B && y < by1), `${s.id}: ranura en la solapa de abajo`);
    assert.ok(by0 === 0 && bx0 === 0);
    assert.ok(tapeteDe(env), `${s.id}: el sobre entra en un tapete`);
  }
});

test('punteado: los dobleces pasan a guiones de corte y no queda nada por marcar', () => {
  for (const armado of ARMADO_IDS) {
    const list = armar({ w: W, h: H, opts: { armado, doblez: 'punteado', sobre: true } });
    assert.ok(list.every((p) => p.marcar.length === 0), armado);
    const t = pieza(list, 'tarjeta');
    if (armado !== 'plana') assert.ok(lineas(t).filter((l) => Math.abs(l[0][0] - W) < 0.01).length >= Math.floor(H / (HOLGURA.guion + HOLGURA.puente)), `${armado}: guiones en el doblez`);
  }
});

test('la tarjeta de Cricut ya hecha: solo se cala el frente (y el inserto se dibuja aparte)', () => {
  const calado = [[[10, 10], [20, 10], [20, 20]]] as Point[][];
  assert.deepEqual(armar({ w: W, h: H, opts: { hecha: true }, calado }).map((p) => p.id), ['frente']);
  const list = armar({ w: W, h: H, opts: { hecha: true, sobre: true }, calado, dibujo: ['M0 0L10 10'] });
  assert.deepEqual(list.map((p) => p.id), ['frente', 'inserto', 'sobre']);
  assert.deepEqual(pieza(list, 'frente').cortar, calado, 'visto de afuera, sin voltear');
  assert.equal(pieza(list, 'inserto').cortar.length, 0, 'el inserto ya viene cortado');
});

test('lo calado se voltea en la tapa: se corta por adentro', () => {
  const calado = [[[10, 10], [30, 10], [30, 40]]] as Point[][];
  const t = pieza(armar({ w: W, h: H, calado }), 'tarjeta');
  assert.ok(t.cortar.some((l) => l.length === 3 && l.some(([x, y]) => x === W - 30 && y === 10)));
});

test('opciones raras o viejas vuelven a lo de siempre, también al compartir', async () => {
  assert.deepEqual(opcionesDe({ armado: 'origami' as never, doblez: 'x' as never }), { armado: 'inserto', doblez: 'marcar', sobre: false, hecha: false });
  const d: Design = { ...newDesign(areaIn('carta', 'r20', 'frente')), carta: { armado: 'popup', sobre: true, doblez: 'punteado' } };
  const back = (await decodeDesigns(await encodeDesigns([d]))).designs[0];
  assert.deepEqual(back.carta, { armado: 'popup', doblez: 'punteado', sobre: true });
  const raro = (await decodeDesigns(await encodeDesigns([{ ...d, carta: { armado: 'nada', hecha: 'sí' } as never }]))).designs[0];
  assert.deepEqual(raro.carta, { armado: 'inserto', doblez: 'marcar', hecha: true });
});

test('el SVG: una pieza por papel y, dentro, una capa por operación con su nombre para Design Space', () => {
  const list = armar({ w: W, h: H, opts: { armado: 'inserto', sobre: true }, calado: [[[10, 10], [30, 10], [30, 40]]], dibujo: ['M10 10L60 10'] });
  const svg = cartaSvg(list, { title: 'Prueba', colores: { tarjeta: '#e9b9c4', inserto: '#f3d23b' } });
  assert.match(svg, /^<svg [^>]*width="[\d.]+mm" height="[\d.]+mm" viewBox="0 0 [\d.]+ [\d.]+"/);
  for (const id of ['tarjeta', 'inserto', 'sobre']) assert.match(svg, new RegExp(`<g id="${id}" data-pieza="${id}">`));
  for (const [id, op] of [['tarjeta-cortar', 'cortar'], ['tarjeta-marcar', 'marcar'], ['inserto-dibujar', 'dibujar'], ['sobre-marcar', 'marcar']]) assert.match(svg, new RegExp(`<g id="${id}" data-operacion="${op}">`));
  // lo que se marca o se dibuja es una línea suelta, con relleno de su color: Design Space separa las capas por relleno
  // y, si cerrara una línea de dos puntos, el cierre cae encima
  assert.match(svg, /<path id="tarjeta-doblez" fill="#[0-9a-f]{6}"[^>]*d="M108 0L108 139.7"/);
  assert.match(svg, /<path id="inserto-trazos" transform="translate\([\d.-]+ [\d.-]+\)" fill="#[0-9a-f]{6}"[^>]*d="M10 10L60 10"/);
  assert.match(svg, /<path id="tarjeta-contorno" fill="#e9b9c4" fill-rule="evenodd"/);
  assert.doesNotMatch(svg, /fill="none"/);
  // ranuras, guiones y dobleces: segmentos de dos puntos
  for (const p of list) for (const l of [...p.cortar.filter((x) => x.length < 3), ...p.marcar.map((x) => x.line)]) assert.equal(l.length, 2);
  assert.doesNotMatch(svg, /<g id="tarjeta-dibujar"/, 'sin dibujo, sin capa');
});

test('la guía dice en qué tapete va cada pieza y avisa si no entra', () => {
  const r20 = PRODUCTS.carta.sizes.find((s) => s.id === 'r20')!, o = opcionesDe({ armado: 'pestana' });
  // una carta abierta de 60 cm no entra ni en el tapete largo
  assert.match(Object.fromEntries(guiaCarta(r20, o, { dibujo: false }, armar({ w: 300, h: 300, opts: o })).facts).Tapete, /no entra/);
  assert.match(Object.fromEntries(guiaCarta(r20, opcionesDe({}), { dibujo: true }, armar({ w: W, h: H })).facts).Tapete, /12 × 12 in/);
});

const none: Sources = { image: () => undefined, photo: () => undefined };
const canvas = (w: number, h: number) => createCanvas(w, h) as unknown as HTMLCanvasElement;
const trazar = (d: Design) => separate(d, canvas, none, 6).flatMap((i) => i.paths);

test('las cartas que eran páginas fijas se abren con frente e interior y se cortan', async () => {
  const all = await loadRemembered(['proyectos/plantillas/']), find = (id: string) => all.find((t) => t.id === id);
  for (const p of cartas as Project[]) {
    const [frente, interior] = openProject(p, find);
    assert.equal(areaOf(frente.shape)!.zoneId, 'frente', p.id);
    assert.equal(otraCara(frente), interior.shape, p.id);
    const caras = carasDe(frente, [frente, interior]);
    assert.equal(caras.interior, interior);
    const list = piezasDe(caras, trazar), t = pieza(list, 'tarjeta');
    // el contorno y lo calado (el kantu solo es una silueta: un lazo largo)
    const lazos = t.cortar.filter((l) => l.length > 2);
    assert.ok(lazos.length > 1 && lazos.slice(1).some((l) => l.length > 50), `${p.id}: se cala`);
    assert.ok(pieza(list, 'inserto').dibujar.length > 0, `${p.id}: la dedicatoria se dibuja`);
    const colores = coloresDe(caras);
    assert.equal(colores.inserto, interior.base);
  }
  const tapa = find('carta-tapa-adviento')!;
  assert.ok('size' in tapa && tapa.size === 'tapa');
});

test('frente e interior se emparejan por su medida, no por el nombre de la talla', () => {
  const frente = newDesign(areaIn('carta', 'r20', 'frente')), interior = newDesign(areaIn('carta', 'r20', 'interior'));
  const otra = newDesign(areaIn('carta', 'r40', 'interior'));
  assert.deepEqual(carasDe(frente, [frente, otra, interior]), { frente, interior });
  assert.deepEqual(carasDe(frente, [frente, otra]), { frente, interior: undefined });
});

test('el interior se dibuja como se ve: letra de un trazo y figuras por su línea; una letra de contorno, hueca', async () => {
  const { dibujoDe } = await import('../src/lib/cartas/dibujo');
  const { newShape, newText } = await import('../src/lib/botones/model');
  const d = newDesign(areaIn('carta', 'r20', 'interior')), { w, h } = areaOf(d.shape)!.zone;
  d.layers = [{ ...newText('Feliz día'), font: 'plumon:hershey-script', size: 10, x: 0, y: -10 }];
  let contornos = 0;
  const pide = () => { contornos++; return [[[0, 0], [5, 0], [5, 5]]] as [number, number][][]; };
  const solo = dibujoDe(d, pide);
  assert.equal(contornos, 0, 'la letra de un trazo no pide contorno');
  assert.ok(solo.length > 2, 'cada pasada del plumón es un trazo');
  const xs = solo.flatMap((s) => [...s.matchAll(/([\d.-]+) ([\d.-]+)/g)].map((m) => [+m[1], +m[2]]));
  const cx = xs.reduce((a, [x]) => a + x, 0) / xs.length, cy = xs.reduce((a, [, y]) => a + y, 0) / xs.length;
  assert.ok(Math.abs(cx - w / 2) < 6 && Math.abs(cy - (h / 2 - 10)) < 6, `centrado donde está la capa (${cx}, ${cy})`);
  d.layers.push(newShape('heart'));
  const conFigura = dibujoDe(d, pide);
  assert.equal(contornos, 0, 'la figura se dibuja por su propia línea');
  assert.ok(conFigura.length > solo.length);
  d.layers.push({ ...newText('Hola'), font: 'Pacifico', size: 10, y: 20 });
  const conHueca = dibujoDe(d, pide);
  assert.equal(contornos, 1, 'una letra de contorno sale hueca: se pide su contorno');
  assert.equal(conHueca.length, conFigura.length + 1);
});
