// Una plantilla con opciones: todas se dibujan bien, y cambiar una no le quita a la persona ni su foto ni sus textos.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contrast } from '../src/lib/botones/color';
import { search } from '../src/lib/botones/estantes';
import { fitted, type Design, type ImageLayer, type ShapeLayer, type TextLayer } from '../src/lib/botones/model';
import { decodeDesigns, encodeDesigns } from '../src/lib/botones/share';
import { fromTemplate } from '../src/lib/botones/templates/engine';
import { review } from '../src/lib/productos/revision';
import { completos, limpiarAjustes, pedidos } from '../src/lib/proyectos/ajustes';
import { configurable, configurar, viaDe, type ConAjustes } from '../src/lib/proyectos/configurar';
import { armado, esRuta } from '../src/lib/proyectos/armado';
import { openPiece, openProject, type Project } from '../src/lib/proyectos/proyecto';
import { isSerie, nextPiece, type SerieProject } from '../src/lib/proyectos/serie';
import { viasOf } from '../src/lib/proyectos/serie';
import { VIAS } from '../src/lib/proyectos/vias';
import series from '../src/lib/proyectos/colecciones/series';
import '../tools/engine-node';
import { loadTemplates } from '../tools/load-templates';

const all = await loadTemplates(), find = (id: string) => all.find((t) => t.id === id), t = find('col-ruta-viaje') as ConAjustes;
const { lista } = t.ajustes, ids = (a: string) => lista.find((x) => x.id === a)!.opciones.map((o) => o.id);
const capa = <T = TextLayer>(d: Design, name: string) => d.layers.find((l) => l.name === name && !l.hidden) as T | undefined;
const abre = (ajustes = {}, via = viasOf(t)[0]) => openPiece(t, { ajustes, via });

test('toda opción se dibuja: nombres únicos, trazos livianos, letra que se lee y nada que frene la impresión', () => {
  const casos = [
    ...ids('paisaje').flatMap((paisaje) => ids('lleva').map((lleva) => ({ paisaje, lleva }))), ...ids('paisaje').flatMap((paisaje) => ids('clima').map((clima) => ({ paisaje, clima }))),
    ...ids('clima').flatMap((clima) => ids('hora').flatMap((hora) => ids('estilo').flatMap((estilo) => ['nombre', 'foto'].map((lleva) => ({ clima, hora, estilo, lleva }))))),
    ...ids('camino').flatMap((camino) => ids('ancho').map((ancho) => ({ camino, ancho }))), ...ids('letrero').flatMap((letrero) => ids('lleva').map((lleva) => ({ letrero, lleva }))),
  ];
  for (const a of casos) for (const via of 'ancho' in a || 'letrero' in a ? viasOf(t) : [viasOf(t)[0]]) {
    const d = abre(a, via), que = JSON.stringify({ ...a, via });
    assert.equal(new Set(d.layers.map((l) => l.name)).size, d.layers.length, `${que}: ${d.layers.map((l) => l.name)}`);
    for (const l of d.layers) if (l.type === 'shape' && l.drawing) { assert.ok(l.drawing.d.length < 8000, `${que}, ${l.name}: ${l.drawing.d.length}`); assert.ok(!/NaN|Infinity/.test(l.drawing.d), `${que}, ${l.name}`); }
    assert.deepEqual(review({ ...d, layers: d.layers.filter((l) => l.type !== 'image') }, fitted, () => 1), [], que);
    const lugar = capa(d, 'Lugar'), sobre = (capa<ShapeLayer>(d, 'Tablero')?.fill ?? d.bg.a);
    if (lugar) assert.ok(contrast(lugar.color, sobre) >= 3, `${que}: el nombre no se lee (${contrast(lugar.color, sobre).toFixed(1)})`);
    assert.equal(Boolean(d.layers.some((l) => l.type === 'image')), String(d.ajustes!.v.lleva).startsWith('foto'), que);
  }
});

test('los especiales se dibujan en todos los recorridos y sus originales no salen sueltos, pero se abren', () => {
  const especiales = lista.find((a) => a.id === 'paisaje')!.opciones.filter((o) => o.tipo === 'Especiales').map((o) => o.id);
  assert.equal(especiales.length, 14);
  const vistos = new Set<string>();
  for (const paisaje of especiales) for (const via of viasOf(t)) for (const lleva of ['tramo', 'foto']) for (const ancho of ids('ancho')) {
    const d = abre({ paisaje, lleva, ancho }, via), que = `${paisaje}, ${via}, ${lleva}, ${ancho}`;
    assert.equal(new Set(d.layers.map((l) => l.name)).size, d.layers.length, que);
    for (const l of d.layers) if (l.type === 'shape') { assert.ok([l.x, l.y, l.w, l.h].every(Number.isFinite), `${que}, ${l.name}`); if (l.drawing) assert.ok(l.drawing.d.length < 8000 && !/NaN|Infinity/.test(l.drawing.d), `${que}, ${l.name}`); }
    if (via === viasOf(t)[0] && ancho === ids('ancho')[0]) vistos.add(JSON.stringify(d.layers.map((l) => [l.name, l.x, l.y, l.type === 'shape' && l.drawing?.d])));
  }
  assert.equal(vistos.size, especiales.length * 2, 'cada uno se distingue, también con foto');
  const originales = all.filter((x) => 'dentro' in x && x.dentro === t.id);
  assert.equal(originales.length, 14);
  const molds = (series.find((x) => x.id === 'col-rutas') as SerieProject).serie.molds.map((m) => m.template).sort();
  assert.deepEqual(originales.map((x) => x.id).sort(), molds, 'siguen en su colección');
  assert.deepEqual(pedidos(t.ajustes, 'puente de ichu').paisaje, 'soga');
});

test('el túnel va en cualquier paisaje menos en los puentes, con la roca del lugar, también cuando el camino baja', () => {
  const tunel = lista.find((a) => a.id === 'tunel')!, rocas = new Set<string>(), puentes = ['colgante', 'arco', 'fierro', 'piedra', 'soga'];
  for (const paisaje of ids('paisaje')) for (const id of ids('tunel').slice(1)) for (const lleva of ['nombre', 'foto']) for (const ancho of ids('ancho')) for (const via of viasOf(t)) {
    const d = abre({ paisaje, tunel: id, lleva, ancho }, via), que = [paisaje, id, lleva, ancho, via].join(', '), hay = !puentes.includes(paisaje) && via !== 'aba-der', cerro = capa<ShapeLayer>(d, 'Cerro del túnel');
    assert.equal(Boolean(cerro), hay, que);
    if (lleva === 'nombre') assert.equal(Boolean(capa(d, 'Parada')), !hay, `${que}: donde hay túnel no va el punto`);
    assert.equal(new Set(d.layers.map((l) => l.name)).size, d.layers.length, que);
    for (const l of d.layers) if (l.type === 'shape' && l.drawing) assert.ok(l.drawing.d.length < 8000 && !/NaN|Infinity/.test(l.drawing.d), `${que}, ${l.name}: ${l.drawing.d.length}`);
    if (cerro) rocas.add(cerro.fill);
    if (cerro && (VIAS[via].lados as readonly string[]).includes('izq')) assert.ok(cerro.y + cerro.h / 2 > 30, `${que}: el cerro llega hasta lo que se dobla`);
  }
  assert.ok(rocas.size >= 5, 'cada bioma tiene su roca');
  for (const paisaje of ids('paisaje')) assert.equal(tunel.si!({ paisaje }), !puentes.includes(paisaje), paisaje);
  assert.deepEqual(pedidos(t.ajustes, 'túnel de concreto en los nevados'), { paisaje: 'nevado', tunel: 'concreto' });
  assert.deepEqual(pedidos(t.ajustes, 'puente de piedra'), { paisaje: 'piedra' });
});

test('cambiar una opción deja lo de la persona: textos, letra, colores, foto, lo que movió, lo que borró y lo que agregó', () => {
  const d = abre({ paisaje: 'andenes' }), lugar = capa(d, 'Lugar')!;
  Object.assign(lugar, { text: 'TARMA', font: 'Bebas Neue', x: 3 });
  capa<ShapeLayer>(d, 'Camino')!.fill = '#112233';
  d.layers = d.layers.filter((l) => l.name !== 'Parada, centro');
  d.layers.push({ ...structuredClone(lugar), id: 'mia', name: 'Mi frase', text: 'hola' });
  assert.ok(configurar(d, t, { clima: 'nevada', paisaje: 'puna' }));
  const l = capa(d, 'Lugar')!;
  assert.deepEqual([l.text, l.font, l.x], ['TARMA', 'Bebas Neue', 3]);
  assert.equal(capa<ShapeLayer>(d, 'Camino')!.fill, '#112233');
  assert.ok(!capa(d, 'Parada, centro') && capa(d, 'Mi frase') && d.layers.some((x) => x.name === 'Nieve que cae'));
  assert.deepEqual(d.ajustes!.v, completos(t.ajustes, { paisaje: 'puna', clima: 'nevada' }));
  assert.equal(configurar(d, t, { clima: 'nevada' }), false, 'lo mismo no es un cambio');
  // gira el camino sin perder nada
  assert.ok(configurar(d, t, {}, 'izq-arr'));
  assert.equal(viaDe(d), 'izq-arr');
  assert.equal(capa(d, 'Lugar')!.text, 'TARMA');
});

test('la foto sobrevive a pasar por una parada, y el nombre a pasar por una foto', () => {
  const d = abre({ lleva: 'foto-nombre' }), foto = d.layers.find((l) => l.type === 'image') as ImageLayer;
  Object.assign(foto, { photo: 'mi-foto', x: 4, w: 71 });
  capa(d, 'Lugar')!.text = 'JUNÍN';
  configurar(d, t, { clima: 'sol' }); configurar(d, t, { lleva: 'nombre' });
  assert.ok(!d.layers.some((l) => l.type === 'image' && !l.hidden) && d.layers.some((l) => l.type === 'image' && l.hidden), 'guardada sin verse');
  assert.equal(capa(d, 'Lugar')!.text, 'JUNÍN');
  configurar(d, t, { lleva: 'foto' });
  assert.ok(!capa(d, 'Lugar'));
  configurar(d, t, { lleva: 'foto-nombre', paisaje: 'selva' });
  const otra = d.layers.filter((l) => l.type === 'image') as ImageLayer[];
  assert.deepEqual(otra.map((l) => [l.photo, l.x, l.w, l.hidden]), [['mi-foto', 4, 71, false]]);
  assert.equal(capa(d, 'Lugar')!.text, 'JUNÍN');
  assert.equal(new Set(d.layers.map((l) => l.id)).size, d.layers.length);
});

test('lo elegido viaja en un enlace y en la copia; lo que no existe toma lo de siempre', async () => {
  const d = abre({ paisaje: 'puna', clima: 'lluvia' }, 'arr-der'), [otro] = (await decodeDesigns(await encodeDesigns([d]))).designs;
  assert.deepEqual(otro.ajustes, d.ajustes);
  assert.ok(configurable(otro, find));
  assert.equal(limpiarAjustes({ de: 'x'.repeat(80), v: {} }), undefined); assert.equal(limpiarAjustes('x'), undefined);
  assert.deepEqual(limpiarAjustes({ de: 'a', via: {}, v: { clima: 'sol', malo: { x: 1 }, 'con espacio': 'x', otro: '<b>' } }), { de: 'a', v: { clima: 'sol' } });
  assert.deepEqual(completos(t.ajustes, { clima: 'granizada', toString: 'x' }), completos(t.ajustes));
  otro.shape = 'round'; assert.equal(configurable(otro, find), undefined, 'en otra medida ya no se configura');
  assert.equal(configurable(fromTemplate(find('col-ruta-recta')!, 'square'), find), undefined);
});

test('el letrero verde va pieza por pieza, en todos los recorridos, y también solo', () => {
  const letrero = lista.find((a) => a.id === 'letrero')!;
  assert.deepEqual([Boolean(letrero.todas), letrero.si!({ lleva: 'nombre' }), letrero.si!({ lleva: 'foto' })], [false, true, false]);
  for (const id of ['senal', 'flecha']) for (const lleva of ids('lleva').filter((x) => x !== 'foto')) for (const ancho of ids('ancho')) for (const via of viasOf(t)) {
    const d = abre({ letrero: id, lleva, ancho }, via), que = [id, lleva, ancho, via].join(', '), verde = capa<ShapeLayer>(d, 'Tablero')!;
    assert.ok(verde && capa<ShapeLayer>(d, 'Filo del tablero'), que);
    const xs = verde.drawing ? [...verde.drawing.d.matchAll(/[ML](-?[\d.]+)/g)].map((m) => Number(m[1])) : [verde.x - verde.w / 2, verde.x + verde.w / 2];
    assert.ok(Math.min(...xs) > -24.5 && Math.max(...xs) < 24.5, `${que}: entra en la cara (${xs})`);
  }
  const p = series.find((x) => x.id === 'col-ruta-fotos') as SerieProject, list = openProject(p, find); list.forEach((d) => configurar(d, t, { letrero: 'senal' }));
  assert.equal(nextPiece(list, p, find, t.id, { Lugar: 'Pozuzo' }).ajustes!.v.letrero, 'grande', 'se elige en la que se agrega');
  for (const [id, formas] of [['col-letrero', ['square', 'round']], ['col-letrero-stk', [undefined]]] as const) for (const on of formas) {
    const d = openPiece(find(id)!, on ? { on } : {});
    assert.deepEqual(['Lugar', 'Distancia', 'Altura'].map((n) => capa(d, n)?.text), ['CANTA', '105 km', '2850 m'], id);
    assert.ok(!d.layers.some((l) => /Asfalto|Pista|Parada/.test(l.name)), id);
    assert.deepEqual(review(d, fitted, () => 1), [], `${id}, ${on}`);
  }
  for (const q of ['letrero', 'letrero de ciudad']) assert.ok(search(all, q).some((x) => x.id === 'col-letrero'), q);
  assert.deepEqual(pedidos(t.ajustes, 'letrero verde en la puna'), { letrero: 'senal', paisaje: 'puna' });
});

test('el punto de la parada se puede quitar, y vale para toda la ruta', () => {
  const punto = lista.find((a) => a.id === 'punto')!;
  assert.deepEqual([punto.todas, punto.opciones[0].id], [true, 'si'], 'lo guardado sigue con su punto');
  for (const via of viasOf(t)) for (const lleva of ['nombre', 'foto-nombre']) assert.deepEqual(['si', 'no'].map((x) => Boolean(capa(abre({ punto: x, lleva }, via), 'Parada'))), [true, false], `${via}, ${lleva}`);
});

test('el letrero al centro: el camino da la vuelta entera, calza en cada borde y cada pieza lleva su foto', () => {
  for (const [id, c, f] of [['col-letrero-fotos', 3, 3], ['col-letrero-fotos-5x3', 5, 3], ['col-letrero-fotos-3x5', 3, 5]] as const) {
    const p = (series as Project[]).find((x) => x.id === id)!, list = openProject(p, find), a = armado(list)!;
    assert.deepEqual([list.length, p.cuadro, a.columnas], [c * f, c, c], id);
    assert.deepEqual(a.casillas, list.map((_, i) => ({ x: i % c, y: Math.floor(i / c) })), id);
    assert.equal(capa(list[(c * f - 1) / 2], 'Lugar')?.text, 'CANTA', 'el letrero va justo al medio');
    const en = (x: number, y: number) => (x >= 0 && x < c && y >= 0 && y < f && esRuta(list[y * c + x]) ? (VIAS[viaDe(list[y * c + x])].lados as readonly string[]) : []);
    for (let y = 0; y < f; y++) for (let x = 0; x < c; x++) for (const [lado, frente, dx, dy] of [['der', 'izq', 1, 0], ['aba', 'arr', 0, 1], ['izq', 'der', -1, 0], ['arr', 'aba', 0, -1]] as const)
      if (en(x, y).includes(lado)) assert.ok(en(x + dx, y + dy).includes(frente), `${id}: se corta en ${x}, ${y}, ${lado}`);
    const fotos = list.filter((d) => d.layers.some((l) => l.type === 'image'));
    assert.ok(fotos.length > list.length / 2, id); assert.ok(list.every((d) => d.layers.every((l) => !l.link)), 'nada se comparte');
    for (const d of list) assert.deepEqual(review({ ...d, layers: d.layers.filter((l) => l.type !== 'image') }, fitted, () => 1), [], `${id}: ${d.name}`);
  }
});

test('se encuentra por sus opciones y sale con la que se buscó', () => {
  for (const q of ['lluvia', 'puna', 'cactus', 'tren', 'noche']) assert.ok(search(all, q).some((x) => x.id === t.id), q);
  assert.deepEqual(pedidos(t.ajustes, 'lluvia en la puna'), { paisaje: 'puna', clima: 'lluvia' });
  assert.deepEqual(pedidos(t.ajustes, 'cumpleaños'), {});
});

test('otra parada sigue el camino y el estilo de las demás; con un solo dato, va al centro', () => {
  const p = series.find((x) => x.id === 'col-ruta-fotos') as SerieProject; assert.ok(isSerie(p));
  const list = openProject(p, find); list.forEach((d) => configurar(d, t, { camino: 'trocha', estilo: 'retro' }));
  const d = nextPiece(list, p, find, t.id, { Lugar: 'Pozuzo', Distancia: '651 km' }, 'arr-aba', { paisaje: 'selva', clima: 'lluvia' });
  assert.deepEqual([d.ajustes!.v.camino, d.ajustes!.v.estilo, d.ajustes!.v.paisaje, d.ajustes!.v.clima, viaDe(d)], ['trocha', 'retro', 'selva', 'lluvia', 'arr-aba']);
  assert.deepEqual([capa(d, 'Lugar')!.text, capa(d, 'Distancia')!.align, Boolean(capa(d, 'Punto'))], ['POZUZO', undefined, false]);
  assert.equal(d.project!.mold, t.id);
});
