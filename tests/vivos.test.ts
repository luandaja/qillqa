// Datos vivos: la ruta que se calcula y el QR que se redibuja. Sin red: las respuestas están grabadas (y recortadas a lo que se usa).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { model, root } from '../tools/engine-node';
import { build, fromTemplate, type AreaTemplate, type Template } from '../src/lib/botones/templates/engine';
import { bg, qr, ruta, shape, text } from '../src/lib/botones/templates/kit';
import { newDesign, type Design, type Layer, type ShapeLayer, type TextLayer } from '../src/lib/botones/model';
import { decodeDesigns, encodeDesigns, shareText } from '../src/lib/botones/share';
import { packCopy, readCopy } from '../src/lib/botones/respaldo';
import { another, linkPieces, spread } from '../src/lib/proyectos/maestro';
import { avisosDe, capasRuta, limpiarVivo, refrescar, soltar, tocados } from '../src/lib/botones/vivos';
import { acomodar, anclas } from '../src/lib/botones/vivos/acomodar';
import { RutaError, buscarLugar, calcularRuta, type Motivo, type Pedir } from '../src/lib/botones/vivos/consulta';
import { CUSCO_QUILLABAMBA, LIMA_ICA } from '../src/lib/botones/vivos/ejemplos';
import { MASCARAS, SILENCIO, capacidad, codigoQR, recorrer, trazoQR } from '../src/lib/botones/vivos/qr';
import { apretada, trazar } from '../src/lib/botones/vivos/trazado';

/* ---------- QR ---------- */

/** Lee un QR como lo haría un teléfono, sin usar el codificador: formato, máscara, zigzag, bloques. */
function leer(g: boolean[][]): string {
  const size = g.length, v = (size - 17) / 4, bit = (x: number, y: number) => (g[y][x] ? 1 : 0);
  let format = 0;
  for (const [x, y] of [[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8], [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]].reverse()) format = (format << 1) | bit(x, y);
  format ^= 0x5412;
  assert.equal(format >> 13, 0, 'corrección M');
  const mask = MASCARAS[(format >> 10) & 7], n = v === 1 ? 0 : Math.floor(v / 7) + 2, step = v === 1 ? 0 : Math.floor((v * 8 + n * 3 + 5) / (n * 4 - 4)) * 2;
  const marks = n ? [6, ...Array.from({ length: n - 1 }, (_, i) => size - 7 - (n - 2 - i) * step)] : [];
  const fixed = (x: number, y: number) => x === 6 || y === 6 || (x < 9 && y < 9) || (x >= size - 8 && y < 9) || (x < 9 && y >= size - 8)
    || (v >= 7 && ((x < 6 && y >= size - 11) || (y < 6 && x >= size - 11)))
    || marks.some((a, i) => marks.some((b, j) => !((!i && !j) || (!i && j === n - 1) || (i === n - 1 && !j)) && Math.abs(a - x) <= 2 && Math.abs(b - y) <= 2));
  const bits: number[] = [];
  recorrer(size, (x, y) => { if (!fixed(x, y)) bits.push(bit(x, y) ^ (mask(x, y) ? 1 : 0)); });
  const all = Array.from({ length: bits.length >> 3 }, (_, i) => bits.slice(i * 8, i * 8 + 8).reduce((s, b) => (s << 1) | b, 0));
  // [bloques, corrección] de la norma para M, en las versiones que se prueban
  const [blocks, ec] = ({ 1: [1, 10], 2: [1, 16], 3: [1, 26], 4: [2, 18], 5: [2, 24], 7: [4, 18], 10: [5, 26], 14: [9, 24] } as Record<number, [number, number]>)[v];
  const data = all.length - blocks * ec, short = Math.floor(data / blocks), long = data % blocks, out: number[][] = Array.from({ length: blocks }, () => []);
  let at = 0;
  for (let i = 0; i <= short; i++) for (let b = 0; b < blocks; b++) if (i < short || b >= blocks - long) out[b].push(all[at++]);
  const stream = out.flat().flatMap((b) => Array.from({ length: 8 }, (_, i) => (b >> (7 - i)) & 1)), take = (from: number, len: number) => stream.slice(from, from + len).reduce((s, b) => (s << 1) | b, 0);
  assert.equal(take(0, 4), 4, 'modo bytes');
  const lead = v < 10 ? 8 : 16, len = take(4, lead);
  return new TextDecoder().decode(Uint8Array.from({ length: len }, (_, i) => take(4 + lead + i * 8, 8)));
}

test('QR: lo escrito se vuelve a leer, en varios tamaños y con tildes', () => {
  for (const [v, t] of [[1, 'Amaru'], [3, 'Amaru, primera Navidad, 2026'], [4, 'https://qillqa.luandaja.dev/botones/?x=1&y=2'], [2, 'Ñusta, ¡año nuevo! ♥'], [7, 'a'.repeat(120)], [10, 'Á'.repeat(100)], [14, 'x'.repeat(340)]] as const) {
    const g = codigoQR(t)!;
    assert.equal((g.length - 17) / 4, v, t.slice(0, 20));
    assert.equal(leer(g), t);
  }
  assert.equal(codigoQR('x'.repeat(capacidad(40) + 1)), undefined);
});

test('QR: el contorno cubre justo los módulos, con su zona de silencio y sin repetir lados', () => {
  const g = codigoQR('Amaru, primera Navidad, 2026')!, { d, lado } = trazoQR(g);
  assert.equal(lado, g.length + 2 * SILENCIO);
  // área con signo de los lazos = módulos con tinta
  let area = 0;
  for (const [, x0, y0, steps] of d.matchAll(/M([-\d.]+) ([-\d.]+)([^Z]*)Z/g)) {
    let x = Number(x0), y = Number(y0);
    for (const [, k, n] of steps.matchAll(/([hv])(-?\d+)/g)) { if (k === 'h') { area += -y * Number(n); x += Number(n); } else y += Number(n); }
    assert.deepEqual([x, y], [Number(x0), Number(y0)], 'cada lazo se cierra');
  }
  assert.equal(area, g.flat().filter(Boolean).length);
});

const pulsera: Template = {
  id: 'x', name: 'Primera Navidad', style: 's', fits: ['square', 'round'],
  make: () => ({ bg: bg({ a: '#ffffff' }), layers: [text('Amaru', { name: 'Nombre', dato: 'nombre', color: '#b3121f', y: -18, size: 7 }), qr('{nombre}, primera Navidad, 2026', 26, { fill: '#b3121f', y: 4 })] }),
};
const codigo = (d: Design) => d.layers.find((l): l is ShapeLayer => l.vivo?.tipo === 'qr')!;

test('QR: sigue al texto de otra capa, y solo se redibuja si cambió', () => {
  const d = fromTemplate(pulsera, 'square'), was = codigo(d).drawing!.d;
  assert.equal(codigo(d).vivo!.dice, 'Amaru, primera Navidad, 2026');
  assert.equal(was, trazoQR(codigoQR('Amaru, primera Navidad, 2026')!).d);
  (d.layers[0] as TextLayer).text = 'Ximena';
  refrescar(d);
  assert.equal(codigo(d).vivo!.dice, 'Ximena, primera Navidad, 2026');
  assert.equal(codigo(d).drawing!.d, trazoQR(codigoQR('Ximena, primera Navidad, 2026')!).d);
  const same = codigo(d).drawing;
  refrescar(d);
  assert.equal(codigo(d).drawing, same);
  // estirado de un lado vuelve a ser cuadrado
  codigo(d).w = 40;
  refrescar(d);
  assert.equal(codigo(d).w, codigo(d).h);
});

test('QR: avisa si es muy chico, si contrasta poco o si el fondo no es liso', () => {
  const d = fromTemplate(pulsera, 'square'), l = codigo(d), que = () => avisosDe(d, l).map((a) => a.que);
  assert.deepEqual(que(), []);
  l.w = l.h = 12;
  assert.deepEqual(que(), ['chico']);
  l.w = l.h = 26; l.fill = '#ffd9d9';
  assert.deepEqual(que(), ['fondo']);
  l.fill = '#b3121f'; d.bg.kind = 'pattern';
  assert.deepEqual(que(), ['fondo']);
  l.drawing!.fondo = '#ffffff';
  assert.deepEqual(que(), []);
  // una placa clara detrás también vale
  delete l.drawing!.fondo;
  d.layers.unshift(shape('rounded', 30, { y: 4, fill: '#ffffff' }));
  assert.deepEqual(que(), []);
});

test('QR en un proyecto: cada pieza dice el nombre de su persona', () => {
  const a = { ...fromTemplate(pulsera, 'round'), project: { id: 'p', name: 'Primos', at: 0 } }, b = { ...fromTemplate(pulsera, 'round'), project: { id: 'p', name: 'Primos', at: 1 } };
  (b.layers[0] as TextLayer).text = 'Piero'; refrescar(b);
  linkPieces([a, b], 'grupo' as never);
  const c = another(a, 2, 'Kenneth');
  refrescar(c);
  assert.equal(codigo(c).vivo!.dice, 'Kenneth, primera Navidad, 2026');
  // cambiar el color en una llega a las dos, sin cambiar lo que dicen
  const was = structuredClone(a);
  codigo(a).fill = '#112233';
  spread(was, a, [b]);
  refrescar(b);
  assert.equal(codigo(b).fill, '#112233');
  assert.equal(codigo(b).vivo!.dice, 'Piero, primera Navidad, 2026');
  assert.equal(codigo(b).drawing!.d, trazoQR(codigoQR('Piero, primera Navidad, 2026')!).d);
});

/* ---------- ruta: traerla ---------- */

const CINTA = JSON.parse(readFileSync(`${root}/tests/grabado/ruta.json`, 'utf8')) as Record<string, { status: number; body: unknown }>;
/** Responde con lo grabado y anota lo que se pidió. */
function cinta(change: (url: URL) => Response | undefined = () => undefined) {
  const asked: URL[] = [];
  let heights = 0;
  const pedir: Pedir = async (u) => {
    const url = new URL(u);
    asked.push(url);
    const own = change(url);
    if (own) return own;
    const key = url.pathname.includes('elevation') ? Object.keys(CINTA).filter((k) => k.includes('elevation'))[heights++] : url.searchParams.has('name') ? `${url.origin}${url.pathname}?name=${url.searchParams.get('name')}` : `${url.origin}${url.pathname}`;
    const hit = CINTA[key];
    assert.ok(hit, `sin grabar: ${u}`);
    return Response.json(hit.body, { status: hit.status });
  };
  return { pedir, asked };
}
const motivo = async (p: Promise<unknown>): Promise<Motivo | 'nada'> => { try { await p; } catch (e) { assert.ok(e instanceof RutaError, String(e)); return e.motivo; } return 'nada'; };

test('lugares: se ofrecen los que se llaman igual, el más probable primero, con el nombre como se escribió', async () => {
  const { pedir, asked } = cinta(), cusco = await buscarLugar(' Cusco ', pedir);
  assert.equal(cusco[0].name, 'Cusco');
  assert.match(cusco[0].donde, /Cuzco.*Perú/);
  assert.ok(cusco.length > 1);
  const lima = await buscarLugar('Lima', pedir);
  assert.match(lima[0].donde, /Perú/);
  assert.equal(asked.length, 2);
  assert.equal(new Set(cusco.map((s) => s.donde)).size, cusco.length, 'se distinguen');
  assert.equal(await motivo(buscarLugar('zzqqxx', async () => Response.json({}))), 'sin-lugar');
  assert.equal(await motivo(buscarLugar(' ', pedir)), 'sin-lugar');
});

test('una ciudad que se lleva de lejos a las de su nombre no se pregunta; dos parecidas, sí', async () => {
  const sitio = (admin1: string, population: number, feature_code: string, latitude: number) => ({ name: 'Arequipa', latitude, longitude: -71.5, country: 'Perú', country_code: 'PE', admin1, population, feature_code });
  const con = (...results: unknown[]): Pedir => async () => Response.json({ results });
  const [una, otra] = await buscarLugar('Arequipa', con(sitio('Cajamarca', 0, 'PPL', -5.6), sitio('Arequipa', 841_130, 'PPLA', -16.4)));
  assert.match(una.donde, /^Arequipa/); assert.ok(una.claro); assert.ok(!otra.claro);
  assert.ok((await buscarLugar('Arequipa', con(sitio('A', 80_000, 'PPL', -5), sitio('B', 20_000, 'PPL', -16)))).every((s) => !s.claro));
});

test('Cusco–Quillabamba: km, altura del abra, planta y perfil; solo viajan nombres y coordenadas', async () => {
  const { pedir, asked } = cinta(), [de] = await buscarLugar('Cusco', pedir), [a] = await buscarLugar('Quillabamba', pedir), c = await calcularRuta(de, a, pedir);
  assert.equal(c.km, 203);
  // el abra Málaga está a 4316 m
  assert.ok(Math.abs(c.altura! - 4316) < 40, `${c.altura}`);
  assert.ok(c.planta.length <= 320 && c.perfil!.length === 121);
  assert.ok(Math.max(...c.perfil!) <= c.altura! + 5);
  assert.deepEqual(c, CUSCO_QUILLABAMBA);
  assert.ok(asked.length <= 7);
  for (const u of asked) for (const k of u.searchParams.keys()) assert.ok(['name', 'count', 'language', 'format', 'countryCode', 'latitude', 'longitude', 'overview', 'geometries', 'steps', 'alternatives'].includes(k), k);
});

test('sin carretera, sin internet, con muchos pedidos o con el servicio caído: cada motivo por su nombre', async () => {
  const { pedir } = cinta(), [iquitos] = await buscarLugar('Iquitos', pedir), [lima] = await buscarLugar('Lima', pedir);
  // el servicio arma un viaje en barco de cientos de km: eso no es carretera
  assert.equal(await motivo(calcularRuta(iquitos, lima, pedir)), 'sin-carretera');
  assert.equal(await motivo(calcularRuta(iquitos, lima, async () => Response.json({ code: 'NoRoute' }, { status: 400 }))), 'sin-carretera');
  // otro continente: engancha la carretera más cercana, a miles de km
  assert.equal(await motivo(calcularRuta(iquitos, lima, async () => Response.json({ code: 'Ok', waypoints: [{ distance: 8_854_201 }, { distance: 12 }], routes: [{ distance: 776605, geometry: '', legs: [] }] }))), 'sin-carretera');
  assert.equal(await motivo(calcularRuta(iquitos, lima, async () => { throw new TypeError('Failed to fetch'); })), 'sin-conexion');
  assert.equal(await motivo(calcularRuta(iquitos, lima, async () => { throw new DOMException('', 'TimeoutError'); })), 'lento');
  assert.equal(await motivo(calcularRuta(iquitos, lima, async () => new Response('', { status: 429 }))), 'muchos');
  assert.equal(await motivo(calcularRuta(iquitos, lima, async () => new Response('<html>', { status: 502 }))), 'servicio');
  assert.equal(await motivo(calcularRuta(lima, lima, pedir)), 'mismo');
});

test('sin el servicio de alturas igual hay ruta, vista desde arriba', async () => {
  const { pedir } = cinta((u) => (u.pathname.includes('elevation') ? new Response('', { status: 500 }) : undefined));
  const [de] = await buscarLugar('Cusco', pedir), [a] = await buscarLugar('Quillabamba', pedir), c = await calcularRuta(de, a, pedir);
  assert.equal(c.perfil, undefined);
  assert.equal(c.altura, undefined);
  const datos = { modo: 'calculada' as const, de: { name: '' }, a: { name: '' }, calculada: c }, o = { w: 100, h: 60, grosor: 3, minimo: 1 };
  assert.equal(trazar(datos, 'perfil', o).d, trazar(datos, 'planta', o).d);
});

/* ---------- ruta: dibujarla ---------- */

const datosDe = (calculada = CUSCO_QUILLABAMBA) => ({ modo: 'calculada' as const, de: { name: '' }, a: { name: '' }, calculada });

test('el trazo entra en su caja, y en chico pierde curvas para poder cortarse', () => {
  for (const c of [CUSCO_QUILLABAMBA, LIMA_ICA]) for (const dibujo of ['planta', 'perfil'] as const) for (const [w, h, grosor, minimo] of [[560, 62, 5, 2.5], [132, 124, 6, 2.5], [40, 40, 1.2, 0.4], [90, 60, 2, 0.8]]) {
    const t = trazar(datosDe(c), dibujo, { w, h, grosor, minimo, puntas: true }), id = `${c.a.name} ${dibujo} ${w}`;
    for (const [x, y] of t.linea) assert.ok(Math.abs(x) <= w / 2 + 0.01 && Math.abs(y) <= h / 2 + 0.01, id);
    assert.ok(t.linea.length > 20 && !/NaN|Infinity/.test(t.d), id);
    if (dibujo === 'planta') assert.equal(apretada(t.linea, grosor, minimo), false, id);
  }
  const giros = (w: number) => trazar(datosDe(), 'planta', { w, h: w, grosor: 3, minimo: 1 }).d.split('Q').length;
  assert.ok(giros(300) > giros(30));
});

test('la planta mira al norte y el perfil sube al abra', () => {
  const p = trazar(datosDe(), 'planta', { w: 100, h: 100, grosor: 2, minimo: 0.8 });
  // Quillabamba queda al noroeste del Cusco
  assert.ok(p.fin[0] < p.inicio[0] && p.fin[1] < p.inicio[1]);
  const s = trazar(datosDe(), 'perfil', { w: 560, h: 62, grosor: 5, minimo: 2.5 });
  assert.ok(Math.abs(s.cima[0]) < 60 && s.cima[1] < s.inicio[1] && s.inicio[1] < s.fin[1]);
  // una ruta llana no llena el alto: no parece una cordillera
  const llana = trazar(datosDe({ ...LIMA_ICA, perfil: LIMA_ICA.perfil!.map((v) => v / 10) }), 'perfil', { w: 560, h: 62, grosor: 5, minimo: 2.5 }).linea.map((q) => q[1]);
  assert.ok(Math.max(...llana) - Math.min(...llana) < 20);
});

const luneta: AreaTemplate = {
  id: 'r', name: 'De ruta', style: 's', product: 'auto', zone: 'banda', base: '#25282d',
  make: () => {
    const r = ruta({ de: 'Cusco', a: 'Quillabamba', calculada: CUSCO_QUILLABAMBA });
    return { layers: [r.linea('perfil', 560, 62, { stroke: 5, strokeColor: '#f8f8f6', y: 10 }), r.texto('{origen}', { mayus: true, en: 'inicio', size: 30, x: -220, y: 35 }), r.texto('{altura} m', { en: 'cima', size: 30, y: -35 }), r.texto('{km} km', { size: 20, y: 40 }), r.texto('{destino}', { en: 'fin', size: 30, x: 180, y: -15 })] };
  },
};
const banda = () => fromTemplate(luneta, 'auto:coolray:banda' as never);
const dichos = (d: Design) => d.layers.filter((l): l is TextLayer => l.type === 'text' && !l.hidden).map((l) => l.text);
const poner = (d: Design, change: (x: ReturnType<typeof datosDe> & { modo: string; km?: number }) => void) => { for (const l of capasRuta(d, 'ruta')) change(l.vivo.datos as never); refrescar(d); };

test('una plantilla con ruta: otro destino cambia el dibujo y los textos; lo escrito a mano se queda y se avisa', () => {
  const d = banda(), line = () => capasRuta(d, 'ruta')[0].drawing!.d, was = line();
  assert.deepEqual(dichos(d), ['CUSCO', '4330 m', '203 km', 'Quillabamba']);
  const dest = d.layers.at(-1) as TextLayer;
  dest.text = 'Mi tierra';
  poner(d, (x) => { x.calculada = structuredClone(LIMA_ICA); });
  assert.notEqual(line(), was);
  assert.deepEqual(dichos(d), ['LIMA', '430 m', '301 km', 'Mi tierra']);
  assert.deepEqual(tocados(d, 'ruta').map((t) => t.dice), ['Ica']);
  soltar(dest, 'Ica');
  assert.deepEqual(tocados(d, 'ruta'), []);
  poner(d, (x) => { x.calculada = structuredClone(CUSCO_QUILLABAMBA); });
  assert.equal(dest.text, 'Quillabamba');
  assert.equal(line(), was);
});

test('ruta genérica: sin datos inventados; los que escribe la persona aparecen, y la calculada se recupera sin internet', () => {
  const d = banda(), was = capasRuta(d, 'ruta')[0].drawing!.d;
  poner(d, (x) => { x.modo = 'generica' as never; x.de = { name: 'Puno' }; x.a = { name: 'Juliaca' }; });
  assert.notEqual(capasRuta(d, 'ruta')[0].drawing!.d, was);
  assert.deepEqual(dichos(d), ['PUNO', 'Juliaca']);
  poner(d, (x) => { x.km = 44; });
  assert.deepEqual(dichos(d), ['PUNO', '44 km', 'Juliaca']);
  poner(d, (x) => { x.modo = 'calculada'; });
  assert.equal(capasRuta(d, 'ruta')[0].drawing!.d, was);
  assert.deepEqual(dichos(d), ['CUSCO', '4330 m', '203 km', 'Quillabamba']);
  // una que el dueño ocultó no reaparece
  d.layers[2].hidden = true;
  poner(d, (x) => { x.calculada = structuredClone(LIMA_ICA); });
  assert.equal(d.layers[2].hidden, true);
});

test('al cambiar de ruta, los textos buscan sitio sin pisar la línea; si nada cambió, no se mueven', () => {
  const d = newDesign('auto:coolray:esquina' as never), r = ruta({ de: 'Cusco', a: 'Quillabamba', calculada: CUSCO_QUILLABAMBA }), box = (l: Layer) => model.layerBox(l, 1);
  d.layers = [r.linea('planta', 100, 80, { stroke: 5, puntas: true }), r.texto('{origen}', { en: 'inicio', size: 12, x: 10, y: 44 }), r.texto('{destino}', { en: 'fin', size: 12, x: 8, y: -44 })];
  refrescar(d);
  acomodar(d, 'ruta', box);
  const spot = () => d.layers.map((l) => [l.x, l.y]), was = spot();
  acomodar(d, 'ruta', box, anclas(d, 'ruta'));
  assert.deepEqual(spot(), was);
  const before = anclas(d, 'ruta');
  poner(d, (x) => { x.calculada = structuredClone(LIMA_ICA); });
  acomodar(d, 'ruta', box, before);
  const t = trazar(datosDe(LIMA_ICA), 'planta', { w: 100, h: 80, grosor: 5, minimo: 2.5, puntas: true });
  for (const l of d.layers.slice(1)) {
    const b = model.layerBox(l, 1);
    assert.ok(!t.linea.some(([x, y]) => Math.abs(x - l.x) < b.w / 2 && Math.abs(y - l.y) < b.h * 0.4), `${(l as TextLayer).text} pisa la línea`);
  }
});

/* ---------- a prueba de futuro ---------- */

test('compartir y respaldar conservan los datos vivos; un enlace sigue siendo corto', async () => {
  for (const d of [banda(), fromTemplate(pulsera, 'round')]) {
    const code = await encodeDesigns([d]), { designs: [r] } = await decodeDesigns(shareText(code)), bare = (x: Design) => x.layers.map(({ id: _, ...l }) => l);
    assert.deepEqual(bare(r), JSON.parse(JSON.stringify(bare(d))));
    assert.ok(code.length < 8000, `${code.length}`);
    const copy = await readCopy(packCopy({ designs: [d], photos: new Map(), library: [], settings: {} }));
    assert.deepEqual(copy.designs[0].layers, JSON.parse(JSON.stringify(d.layers)));
  }
});

test('lo de afuera se valida; un dato vivo desconocido deja el dibujo como está', async () => {
  const d = fromTemplate(pulsera, 'round'), l = codigo(d);
  l.vivo = { tipo: 'clima', ciudad: 'Cusco' } as never;
  refrescar(d);
  const { designs: [r] } = await decodeDesigns(shareText(await encodeDesigns([d])));
  assert.equal((r.layers[1] as ShapeLayer).vivo, undefined);
  assert.equal((r.layers[1] as ShapeLayer).drawing!.d, l.drawing!.d);
  // en el respaldo se conserva, para la versión que sí lo entienda
  const copy = await readCopy(packCopy({ designs: [d], photos: new Map(), library: [], settings: {} }));
  assert.deepEqual(copy.designs[0].layers[1].vivo, { tipo: 'clima', ciudad: 'Cusco' });
  assert.equal(limpiarVivo({ tipo: 'ruta', clave: '<b>', dibujo: 'planta', datos: {} }, 'shape'), undefined);
  assert.equal(limpiarVivo({ tipo: 'constructor' }, 'shape'), undefined);
  const bad = limpiarVivo({ tipo: 'ruta', clave: 'ruta', dibujo: 'x', datos: { modo: 'calculada', calculada: { de: {}, a: {}, km: 3, planta: ['1', 2] } } }, 'shape');
  assert.deepEqual(bad, { tipo: 'ruta', clave: 'ruta', dibujo: 'planta', datos: { modo: 'generica', de: { name: '' }, a: { name: '' } } });
});

test('cambiar de medida conserva el dato vivo, y el dibujo se rehace solo si hace falta', () => {
  for (const s of ['square', 'round'] as const) { const m = build(pulsera, s); assert.ok(m.layers[1].type === 'shape' && m.layers[1].drawing!.box[0] === 37); }
  const d = banda(), again = structuredClone(d);
  refrescar(again);
  assert.deepEqual(again, d);
});
