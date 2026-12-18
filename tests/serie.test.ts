// Colecciones que crecen: la pieza que sigue trae su número, otro tono, lo escrito y lo que ya se cambió en las demás.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fitted, type Design, type ImageLayer, type ShapeLayer, type TextLayer } from '../src/lib/botones/model';
import { colorsOf } from '../src/lib/botones/recolor';
import { review } from '../src/lib/productos/revision';
import series from '../src/lib/proyectos/colecciones/series';
import lugares from '../src/lib/proyectos/colecciones/lugares';
import { hasPair, isOwn, isPair, isSerie, nextPiece, paceOf, turnPiece, viasDe, viasOf, pairPiece, pairPieces, pairsOf, placeOf, serieLabel, toneOf, type SerieProject } from '../src/lib/proyectos/serie';
import { scopeOf, spread } from '../src/lib/proyectos/maestro';
import { canName, hasName, middle, onlyOne, putName, samePlace } from '../src/lib/proyectos/rotulo';
import { fromTemplate } from '../src/lib/botones/templates/engine';
import { homeOf, openPiece, openProject, type Project } from '../src/lib/proyectos/proyecto';
import { loadRemembered } from '../tools/load-templates';
import { encaje } from '../tools/encaje';
import { VIAS, plano, recorrido, siguiente, viaOf, type Lado, type Via } from '../src/lib/proyectos/vias';
import { VIA } from '../src/lib/proyectos/plantillas/_coleccion';
import { CRUCE } from '../src/lib/proyectos/plantillas/coleccion/_pista';
import { PROPIOS as DE_BIOMAS } from '../src/lib/proyectos/plantillas/coleccion/_biomas';
import { PROPIOS_FLORA } from '../src/lib/proyectos/plantillas/coleccion/_flora';

const all = await loadRemembered();
const find = (id: string) => all.find((t) => t.id === id);
const projects = (series as Project[]).filter(isSerie);
const get = (id: string) => projects.find((p) => p.id === id) as SerieProject;
const start = (p: Project) => openProject(p, find).slice(0, 1);
const PROPIOS = [...DE_BIOMAS, ...PROPIOS_FLORA];
const text = (d: Design, name: string) => (d.layers.find((l) => l.name === name) as TextLayer | undefined)?.text;

test('cada colección tiene moldes que existen, preguntas que alguno responde y tonos completos', () => {
  for (const p of projects) {
    assert.ok(isSerie(p), p.id);
    const { molds, ask, tones, count } = p.serie;
    for (const x of molds.flatMap((m) => m.place ?? [])) assert.ok(find(x.template), x.template);
    const made = molds.filter((m) => !m.place).map((m) => { const t = find(m.template); assert.ok(t, m.template); return fromTemplate(t, homeOf(t)); });
    for (const name of [...ask.map((a) => a.layer), ...(count ? [count] : [])]) assert.ok(made.some((d) => text(d, name) !== undefined), `${p.id}: ${name}`);
    // toda la pieza cambia de tono: no queda un color suelto del primero (salvo lo que en un paisaje tiene color propio)
    for (const d of made) assert.deepEqual(colorsOf(d).filter((c) => !tones[toneOf(d, tones)].includes(c) && c !== '#ffffff' && !PROPIOS.includes(c)), [], d.name);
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
    // un cuadro lleva un solo tono: ahí todas son iguales
    if (p.serie.tones.length > 1) tones.slice(1).forEach((t, i) => assert.notEqual(t, tones[i], `${p.id}: dos tonos iguales seguidos`));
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
});

/** Dos familias que no se mezclan: la de tramos dibujados y la de paradas y fotos, que cruza más cerca del borde. */
const RUTAS = ([['col-rutas', VIA], ['col-ruta-fotos', { x: CRUCE, y: CRUCE, ancho: 7 }]] as const).flatMap(([p, via]) => get(p).serie.molds.map((m) => [m.template, via] as const));
test('la carretera cruza el borde en el mismo sitio en todos los imanes y en cada recorrido, y no toca los demás lados', () => {
  assert.equal(new Set(RUTAS.map(([id]) => id)).size, RUTAS.length, 'un molde en las dos familias no calzaría con una');
  for (const [id, pista] of RUTAS) {
    const vias = viasOf(find(id));
    assert.ok(vias.includes('izq-der') && vias.includes('arr-aba'), `${id}: al menos derecho, en los dos sentidos`);
    for (const via of vias) {
      const d = openPiece(find(id)!, { via }), { ancho } = pista, road = d.layers.find((x) => x.name === 'Asfalto' || x.name === 'Camino') as ShapeLayer;
      const pts = [...road.drawing!.d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
      // lo que hay justo en cada borde, medido a lo largo de él
      const on: Record<Lado, number[]> = { izq: [], der: [], arr: [], aba: [] };
      for (const [x, y] of pts) {
        if (Math.abs(x + 25) < 0.4) on.izq.push(y); if (Math.abs(x - 25) < 0.4) on.der.push(y);
        if (Math.abs(y + 25) < 0.4) on.arr.push(x); if (Math.abs(y - 25) < 0.4) on.aba.push(x);
      }
      for (const lado of ['izq', 'der', 'arr', 'aba'] as const) {
        const here = (VIAS[via].lados as readonly Lado[]).includes(lado), c = lado === 'izq' || lado === 'der' ? pista.y : pista.x;
        if (!here) { assert.deepEqual(on[lado], [], `${id}, ${via}: toca ${lado}`); continue; }
        assert.ok(on[lado].length >= 2 && on[lado].every((v) => Math.abs(Math.abs(v - c) - ancho / 2) < 0.12), `${id}, ${via}, ${lado}: ${on[lado]}`);
      }
      for (const l of d.layers) if (l.type === 'shape' && l.drawing) assert.ok(l.drawing.d.length < 8000, `${id}, ${via}: ${l.name}`);
      assert.equal(new Set(d.layers.map((l) => l.name)).size, d.layers.length, `${id}, ${via}: capas con el mismo nombre`);
      assert.deepEqual(review(d, fitted, () => 1), [], `${id}, ${via}`);
    }
  }
});

test('tu ruta con paradas: el camino no se corta y deja libre la foto en todos los recorridos, anchos y materiales', () => {
  const p = get('col-ruta-fotos'), list = openProject(p, find), t = find('col-ruta-viaje')!;
  assert.ok(recorrido(viasDe(list)).every((x, i) => !i || x.sigue), 'el camino no se corta');
  assert.ok(list.filter((d) => d.layers.some((l) => l.type === 'image')).length >= list.length / 2, 'la mitad lleva foto');
  for (const camino of ['asfalto', 'trocha', 'tren', 'piedra']) for (const ancho of ['media', 'ancha', 'delgada']) for (const via of viasOf(t)) {
    const road = openPiece(t, { via, ajustes: { lleva: 'foto', camino, ancho } }).layers.find((x) => x.name === 'Camino') as ShapeLayer;
    // un cuadro de unos 35 mm, desde la esquina de arriba a la izquierda, sin camino encima; el ancho come un poco más
    const libre = ancho === 'ancha' ? 9 : 10.5;
    for (const m of road.drawing!.d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)) assert.ok(Number(m[1]) > libre || Number(m[2]) > libre, `${camino}, ${ancho}, ${via}: ${m[0]}`);
  }
});

test('el recorrido se arma en su sitio: sigue, dobla y, si no calza o choca, empieza otra fila', () => {
  const at = (...v: Via[]) => recorrido(v).map((p) => [p.x, p.y, p.sigue]);
  assert.deepEqual(at('izq-der', 'izq-aba', 'izq-arr', 'izq-der'), [[0, 0, false], [1, 0, true], [1, 1, true], [0, 1, true]]);
  assert.deepEqual(at('izq-arr', 'arr-aba'), [[0, 0, false], [0, -1, true]]);
  assert.deepEqual(plano(['izq-arr', 'arr-aba']).casillas.map((p) => p.y), [1, 0]);
  assert.deepEqual(at('izq-der', 'arr-aba').at(-1), [0, 1, false]);
  // una vuelta cerrada no pisa la primera
  const vuelta = at('izq-der', 'izq-aba', 'izq-arr', 'aba-der', 'izq-der');
  assert.equal(new Set(vuelta.map(([x, y]) => `${x},${y}`)).size, vuelta.length);
  assert.deepEqual([siguiente([]), siguiente(['izq-aba']), siguiente(['izq-aba', 'arr-der'])], ['izq-der', 'arr-aba', 'izq-der']);
  // la muestra de la colección calza entera
  const list = openProject(get('col-rutas'), find);
  assert.ok(recorrido(viasDe(list)).every((p, i) => !i || p.sigue));
});

test('un tramo nuevo sale por donde se pide, y uno hecho se gira sin perder lo suyo', () => {
  const p = get('col-rutas'), list = start(p);
  const baja = nextPiece(list, p, find, 'col-ruta-abra', { Tramo: 'Abra Málaga' }, 'izq-aba');
  list.push(baja);
  assert.equal(baja.project!.via, 'izq-aba');
  const derecho = nextPiece(list, p, find, 'col-ruta-arco', { Tramo: 'Pisac' }, 'izq-aba');
  assert.equal(derecho.project!.via, undefined, 'un puente no dobla');
  const d = nextPiece([...list, derecho], p, find, 'col-ruta-oasis', { Tramo: 'Ica', Distancia: '300 km', Fecha: 'ene 2027' });
  const was = { id: d.id, number: text(d, 'Número'), tone: d.project!.tone };
  (d.layers.find((l) => l.name === 'Tramo') as TextLayer).font = 'Bebas Neue';
  (d.layers.find((l) => l.name === 'Distancia') as TextLayer).color = '#00aa55';
  d.layers = d.layers.filter((l) => l.name !== 'Tubular');
  d.layers.push({ ...structuredClone(d.layers.find((l) => l.name === 'Fecha')!), id: 'mia', name: 'Mi frase' });
  turnPiece(d, p, find, 'arr-der');
  assert.deepEqual([d.project!.via, text(d, 'Tramo'), text(d, 'Distancia'), text(d, 'Fecha'), text(d, 'Número'), d.project!.tone, d.id], ['arr-der', 'Ica', '300 km', 'ene 2027', was.number, was.tone, was.id]);
  assert.equal((d.layers.find((l) => l.name === 'Tramo') as TextLayer).font, 'Bebas Neue');
  assert.equal((d.layers.find((l) => l.name === 'Distancia') as TextLayer).color, '#00aa55');
  assert.ok(!d.layers.some((l) => l.name === 'Tubular') && d.layers.at(-1)!.name === 'Mi frase');
  const road = d.layers.find((l) => l.name === 'Asfalto') as ShapeLayer;
  assert.equal(road.fill, p.serie.tones[was.tone!][3]);
  // y de vuelta
  turnPiece(d, p, find, 'izq-der');
  assert.equal(d.project!.via, undefined);
  assert.equal(new Set(d.layers.map((l) => l.id)).size, d.layers.length);
  // una pieza de una versión anterior del dibujo: se cambia el paisaje entero y quedan los textos
  const vieja = structuredClone(derecho);
  vieja.layers = [{ ...structuredClone(vieja.layers.find((l) => l.name === 'Asfalto')!), id: 'v', name: 'Letrero' }, ...vieja.layers.filter((l) => l.type === 'text')];
  turnPiece(vieja, p, find, 'arr-aba');
  assert.ok(text(vieja, 'Tramo') === 'Pisac' && !vieja.layers.some((l) => l.name === 'Letrero') && vieja.layers.some((l) => l.name === 'Río'));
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
  // la foto es la que le toca a ese lugar: la suya si es ciudad, una de la colección si es punto especial
  for (let i = 0; i < 18; i += 2) {
    const [dibujo, foto] = [list[i], list[i + 1]], mold = dibujo.project!.mold;
    assert.ok(pairsOf(p.serie, mold).some((x) => x.template === foto.project!.mold), foto.name);
    assert.equal(foto.project!.tone, dibujo.project!.tone);
    assert.equal(serieLabel(foto, p.serie).toLocaleLowerCase('es'), `foto, ${serieLabel(dibujo, p.serie)}`.toLocaleLowerCase('es'));
  }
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

const CUADROS = (lugares as Project[]).filter((p) => p.cuadro && !p.titulo), TITULOS = (lugares as Project[]).filter((p) => p.titulo);
test('los imanes de un lugar encajan como rompecabezas: misma unión en todos, y lo que sale por un lado entra por el otro', async () => {
  assert.equal(CUADROS.filter((p) => p.occasion !== 'Viajes').length, 25); // las del Perú
  assert.deepEqual(CUADROS.filter((p) => p.occasion === 'Viajes').map((p) => p.name.split(',')[0]).sort(), ['Barcelona', 'Londres', 'Madrid', 'París', 'Venecia']); // las de afuera
  for (const p of CUADROS) {
    const list = openProject(p, find);
    assert.equal(list.length, p.cuadro! ** 2, p.name);
    assert.deepEqual(await encaje(list, list.find((_, i) => p.pieces[i].template.endsWith('-foto'))!), [], p.name);
  }
});

test('la unión va en su propio grupo: mover el dibujo no desarma el rompecabezas', async () => {
  for (const p of [...CUADROS, ...TITULOS]) {
    const list = openProject(p, find), foto = list.find((_, i) => p.pieces[i].template.endsWith('-foto')) ?? fromTemplate(find(`lug-${p.pieces[0].template.split('-')[1]}-foto`)!, 'square');
    const common = new Set(foto.layers.filter((l) => l.type === 'shape' && !l.name.startsWith('Marco')).map((l) => l.name));
    for (const d of list) {
      const joint = new Set(d.layers.filter((l) => common.has(l.name)).map((l) => l.group));
      assert.ok(joint.size === 1 && !joint.has(undefined), `${d.name}: la unión está en ${joint.size} grupos`);
      const art = d.layers.filter((l) => l.group && !joint.has(l.group));
      assert.ok(art.length, `${d.name}: no hay dibujo suelto`);
      assert.deepEqual(d.layers.filter((l) => l.type === 'shape' && !l.group).map((l) => l.name), [], d.name);
      for (const l of art) { l.x += 4; l.y -= 3; }
    }
    if (!p.titulo) assert.deepEqual(await encaje(list, foto), [], p.name);
  }
});

test('una foto partida en dos imanes es una sola: ponerla, moverla o agrandarla en una mitad la cambia en la otra', () => {
  const image = (d: Design) => d.layers.find((l) => l.type === 'image') as ImageLayer;
  const check = (a: Design, b: Design, mates: Design[]) => {
    const x = image(a), y = image(b), [dx, dy] = [x.part![0] - y.part![0], x.part![1] - y.part![1]];
    assert.ok(x.link && x.link === y.link && scopeOf(x) === 'master');
    for (const change of [() => { x.photo = 'abc'; x.w = 120; }, () => { x.x += 7; x.y -= 4; }, () => { x.w *= 1.3; x.filter.bright = 20; }]) {
      const was = structuredClone(a); change(); spread(was, a, mates);
      assert.deepEqual([y.photo, y.w, y.filter.bright], [x.photo, x.w, x.filter.bright]);
      assert.ok(Math.abs(y.x - x.x - dx) < 0.11 && Math.abs(y.y - x.y - dy) < 0.11, `${a.name}: ${[x.x, x.y, y.x, y.y]}`);
    }
  };
  for (const p of CUADROS) {
    const list = openProject(p, find), by = (id: string) => list.find((_, i) => p.pieces[i].template.endsWith(id))!;
    for (const [a, b] of [['izquierda', 'derecha'], ['abajo', 'arriba']]) check(by(a), by(b), list.filter((d) => d !== by(a)));
    assert.equal(image(by('-foto')).photo, '', 'la cuadrada es otra foto');
  }
  // también al agregarla a una colección de viajes, y la de otro viaje no se toca
  const p = get('col-viajes'), list = start(p), d = nextPiece(list, p, find, 'lug-huanuco-locro', { Lugar: 'Huánuco' }), wide = pairsOf(p.serie, 'lug-huanuco-locro').find((x) => x.plus)!;
  const first = pairPieces([...list, d], p, find, wide, d), again = pairPieces([...list, d, ...first], p, find, wide, d);
  assert.ok(first.length === 2 && first.every((x) => isPair(x, p.serie) && placeOf(p.serie, x.project!.mold)) && hasPair(first, d, p.serie));
  check(first[0], first[1], [...list, d, first[1], ...again]);
  assert.equal(image(again[0]).photo, '');
});

test('el nombre de la ciudad va en todas las piezas o solo en una, y un cambio en común no lo mueve', () => {
  for (const p of CUADROS) {
    const list = openProject(p, find), seen = () => list.filter(hasName).length;
    assert.equal(samePlace(list, list[0]).length, list.length);
    assert.equal(seen(), list.filter(canName).length);
    assert.equal(seen(), list.length - 1, 'la mitad de arriba de la foto vertical lo tapa');
    assert.equal(middle(list), list[4]);
    const was = structuredClone(list[0]);
    putName(list, list[4]);
    const base = (d: Design) => d.layers.find((l) => l.type === 'shape' && l.filled && l.name.startsWith('Zócalo')) as ShapeLayer;
    base(list[0]).fill = '#123456';
    spread(was, list[0], list.slice(1));
    assert.deepEqual(list.filter(hasName), [list[4]]);
    // donde no va el nombre, sigue la franja
    for (const d of list) assert.equal(d.layers.filter((l) => l.name.startsWith('Franja sin nombre')).every((l) => l.hidden), d === list[4]);
    assert.equal(base(list[3]).fill, '#123456');
    putName(list);
    assert.equal(seen(), list.length - 1);
  }
  // con una pieza de título, las demás no lo llevan; se puede cambiar, y el título se queda
  assert.equal(TITULOS.length, CUADROS.length);
  for (const p of TITULOS) {
    const list = openProject(p, find);
    assert.deepEqual([list.length, p.pieces[4].template.endsWith('-titulo'), onlyOne(list), samePlace(list, list[0]).length], [9, true, true, 9], p.name);
    assert.deepEqual(list.filter(hasName), [list[4]]);
    const band = () => list[4].layers.filter((l) => l.name.startsWith('Franja sin nombre')).every((l) => !l.hidden);
    assert.ok(band());
    putName(list);
    assert.ok(band() && !onlyOne(list) && list.filter(hasName).length === 8);
  }
  const viajes = openProject(get('col-viajes'), find);
  assert.equal(samePlace(viajes, viajes[0]).length, 0);
});

test('cada ciudad va también en redondo: seis botones sueltos, con la misma letra y el mismo aro, y la foto en su ventana', () => {
  const redondos = (lugares as Project[]).filter((p) => p.id.endsWith('-redondo'));
  assert.deepEqual(redondos.map((p) => p.version!.de), CUADROS.map((p) => p.id));
  for (const p of redondos) {
    const list = openProject(p, find), [a, ...rest] = list.slice(0, 4), one = (d: Design, name: string) => d.layers.find((l) => l.name === name);
    assert.ok(list.length === 6 && list.every((d) => d.shape === 'round'), p.name);
    const tone = (d: Design) => [(one(d, 'Aro') as ShapeLayer).fill, (one(d, 'Qué es') as TextLayer).color, (one(d, 'Qué es') as TextLayer).size];
    for (const d of rest) assert.deepEqual(tone(d), tone(a), `${p.name}: ${d.name}`);
    for (const d of list) {
      const names = d.layers.map((l) => l.name), kb = JSON.stringify({ ...d, layers: d.layers.map((l) => ({ ...l, group: undefined })) }).length / 1024; // lo que pesa el dibujo, sin la marca de grupo que lleva cada parte
      assert.ok(d.layers.length <= 60 && kb < 48, `${d.name}: ${d.layers.length} capas, ${kb.toFixed(1)} KB`);
      assert.equal(new Set(names).size, names.length, `${d.name}: capas con el mismo nombre`);
      assert.ok(!d.layers.some((l) => l.hidden || / de unión/.test(l.name)), `${d.name}: aquí nada se une`);
    }
    assert.equal(list[4].layers.filter((l) => l.type === 'image').length, 1);
    assert.ok(one(list[5], 'Título') && !list[5].layers.some((l) => l.name.startsWith('Nombre de la ciudad')), 'el título no repite el nombre');
  }
  // y las cuadradas siguen abriendo en cuadrado
  for (const p of [...CUADROS, ...TITULOS]) assert.ok(openProject(p, find).every((d) => d.shape === 'square'), p.name);
});

test('la foto de una ciudad con rompecabezas es la suya, no se pinta y queda pegada a su dibujo', () => {
  const p = get('col-viajes'), list = start(p), d = nextPiece(list, p, find, 'lug-huanuco-locro', { Lugar: 'Huánuco' });
  assert.deepEqual(pairsOf(p.serie, 'lug-huanuco-locro').map((x) => x.template), ['lug-huanuco-foto', 'lug-huanuco-foto-izquierda', 'lug-huanuco-foto-arriba']);
  // un punto especial no tiene la suya: usa las dos de la colección
  assert.equal(pairsOf(p.serie, 'lug-huanca-santuario').length, 2);
  const foto = pairPiece([...list, d], p, find, 'lug-huanuco-foto', d);
  assert.ok(isPair(foto, p.serie) && hasPair([...list, d, foto], d, p.serie));
  assert.deepEqual([foto.project!.at, serieLabel(foto, p.serie)], [d.project!.at + 0.5, 'Foto, Huánuco']);
  assert.deepEqual(colorsOf(foto), colorsOf(fromTemplate(find('lug-huanuco-foto')!, 'square')));
});
