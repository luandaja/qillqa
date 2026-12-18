// Las operaciones con que un agente cambia un diseño. Trabajan sobre una copia: si una falla, no queda nada a medias.
import { assetOf, assetRef, ASSETS, type Asset } from '../botones/assets';
import type { Valores } from '../proyectos/ajustes';
import { configurable, configurar } from '../proyectos/configurar';
import { viasOf } from '../proyectos/serie';
import { norm } from '../botones/color';
import { build } from '../botones/armonia';
import { FRAMES, framesFit, newFrame, type FrameId } from '../botones/frames';
import { boundsOf, moveLayer, rotateLayer, scaleLayer } from '../botones/group';
import { MUESTRAS } from '../botones/muestras';
import { EDGE, FIGURES, MASKS, coverWidth, figureSize, inkOn, groundOf, layerBox, newImage, newShape, newText, type Cut, type Design, type Layer } from '../botones/model';
import { PALETTES } from '../botones/palettes';
import { painted } from '../botones/pintar';
import { VARIANTS, colorsOf, mapColors } from '../botones/recolor';
import { layersOfRecurso } from '../botones/recurso-capas';
import { recut, reshape } from '../botones/reshape';
import { cleanFrame, cleanLayer } from '../botones/share';
import { ownCut, ownFor, type AnyTemplate } from '../botones/templates/engine';
import { TRABAJO_MAX, trabajo } from '../botones/carga';
import { CUTS } from '../botones/troquel';
import { admiteDibujo, opDeSiempre } from '../plumon/capa';
import { AREA_IDS, areaOf, faceBox, isSurface, shapeOf, type SurfaceId } from '../productos/superficies';
import { SHAPES } from '../botones/config';
import { setScope } from '../proyectos/maestro';
import { CAMPOS, parchar, parcharFondo } from './campos';
import { Fallas, color, corto, esObj, falla, numero, parecidas, soloClaves, texto, unaDe, type Falla, type Obj } from './fallas';
import type { Mesa } from './mesa';

export const OPERACIONES_MAX = 80, CAPAS_MAX = 400;
export const MEDIDAS: string[] = [...Object.keys(SHAPES), ...AREA_IDS];

/** Qué lleva cada operación. Las opciones de aquí salen tal cual en `opciones` («operaciones»). */
export const OPERACIONES: Record<string, { lleva: readonly string[]; es: string; ejemplo: Obj }> = {
  editar: { lleva: ['capa', 'cambios', 'solo_esta_pieza'], es: 'Cambia campos de una capa o de varias. Los campos por tipo están en el tema «campos».', ejemplo: { hacer: 'editar', capa: 'Nombre', cambios: { text: 'Ximena', size: 8 } } },
  agregar: { lleva: ['tipo', 'cambios', 'dibujo', 'largo', 'forma', 'w', 'h', 'muestra', 'debajo_de', 'encima_de', 'solo_esta_pieza'], es: 'tipo: texto | figura | dibujo (dibujo: id de «buscar»; largo: su lado más largo, en mm) | foto (hueco: forma, w, h en mm). Lo demás va en «cambios». Queda encima de todo salvo que digas dónde; un hueco de foto, debajo de los textos.', ejemplo: { hacer: 'agregar', tipo: 'dibujo', dibujo: 'dibujo-llama', largo: 22, cambios: { x: 0, y: -6 } } },
  quitar: { lleva: ['capa'], es: 'Quita una capa, varias o un grupo entero.', ejemplo: { hacer: 'quitar', capa: ['id1', 'id2'] } },
  mover: { lleva: ['capa', 'dx', 'dy', 'a', 'escala', 'giro'], es: 'Mueve (dx, dy en mm), lleva su centro a un punto (a: [x, y]), escala (1 = igual) o gira (grados enteros que se suman) una capa, varias o un grupo, sin desarmarlo.', ejemplo: { hacer: 'mover', capa: 'id-del-grupo', a: [0, -8], escala: 0.8 } },
  ordenar: { lleva: ['capa', 'a', 'encima_de', 'debajo_de'], es: 'a: frente | fondo, o justo encima_de / debajo_de otra capa.', ejemplo: { hacer: 'ordenar', capa: 'Nombre', a: 'frente' } },
  fondo: { lleva: ['cambios'], es: 'Fondo de la pieza. kind: none | solid | gradient | pattern.', ejemplo: { hacer: 'fondo', cambios: { kind: 'solid', a: '#b3124c' } } },
  marco: { lleva: ['id', 'cambios', 'quitar'], es: 'Marco de un botón redondo o cuadrado, o de un sticker con esa forma. Con quitar: true se quita.', ejemplo: { hacer: 'marco', id: 'tocapu', cambios: { width: 6 } } },
  paleta: { lleva: ['id', 'colores', 'variante'], es: `Recolorea todo el diseño con una paleta: id de «buscar», o tus colores. variante: 0 a ${VARIANTS - 1} reparte distinto. Alcanza también a las capas con candado, como en el editor.`, ejemplo: { hacer: 'paleta', id: 'cantuta', variante: 1 } },
  colores: { lleva: ['cambios'], es: 'Cambia un color por otro en todo el diseño, también en las capas con candado.', ejemplo: { hacer: 'colores', cambios: { '#b3124c': '#1d3557' } } },
  configurar: { lleva: ['cambios', 'via', 'solo_esta_pieza'], es: 'En una plantilla que se configura («col-ruta-viaje»), cambia sus opciones sin perder textos ni fotos: las del tema «viaje». via: por dónde va el camino. En un juego, el camino y el estilo cambian en todas las piezas. Va en una llamada aparte de las otras operaciones.', ejemplo: { hacer: 'configurar', cambios: { paisaje: 'puna', clima: 'nevada' } } },
  medida: { lleva: ['id', 'corte'], es: 'Pasa el diseño a otra medida o producto y lo acomoda. corte (solo stickers): round | square | heart | dibujo.', ejemplo: { hacer: 'medida', id: 'round25' } },
  pieza: { lleva: ['nombre', 'color', 'borde', 'tecnica'], es: 'Datos de la pieza: nombre, color del producto (en un sticker, el de su borde), borde del sticker en mm, técnica.', ejemplo: { hacer: 'pieza', nombre: 'Polo de Piero', color: '#24272b' } },
};

/* ---------- a qué capa ---------- */

const listaDe = (d: Design) => { const t = d.layers.slice(0, 30).map((l) => `${l.id} (${l.name.slice(0, 30)})`).join(', '); return d.layers.length > 30 ? `${t}… Usa «leer».` : t; };
function una(d: Design, ref: unknown, campo: string): Layer[] {
  if (typeof ref !== 'string' || !ref) return falla(`«${campo}» tiene que ser el id o el nombre de una capa; llegó ${corto(ref)}.`, campo, listaDe(d));
  const id = d.layers.find((l) => l.id === ref);
  if (id) return [id];
  const grupo = d.layers.filter((l) => l.group === ref);
  if (grupo.length) return grupo;
  const nombre = d.layers.filter((l) => l.name === ref);
  if (nombre.length > 1) return falla(`Hay ${nombre.length} capas que se llaman ${corto(ref)}: usa el id.`, campo, nombre.slice(0, 20).map((l) => `${l.id}${l.type === 'text' ? ` (${corto(l.text)})` : ''}`).join(', '));
  return nombre.length ? nombre : falla(`No hay ninguna capa ${corto(ref)}.`, campo, listaDe(d));
}
function capas(d: Design, ref: unknown, { tocar = true, campo = 'capa' } = {}): Layer[] {
  const refs = Array.isArray(ref) ? ref : [ref];
  if (!refs.length || refs.length > 100) falla(`«${campo}» va de 1 a 100 capas.`, campo);
  const list = [...new Set(refs.flatMap((r) => una(d, r, campo)))], fija = tocar && list.find((l) => l.locked);
  if (fija) falla(`«${fija.name.slice(0, 40)}» tiene candado: la persona la fijó y solo ella lo quita.`, campo);
  // en el orden de la pila
  return d.layers.filter((l) => list.includes(l));
}

/* ---------- cada operación ---------- */

export interface Contexto { mesa: Pick<Mesa, 'aspecto' | 'svg' | 'plantillas'>; /** La pieza comparte capas con otras de su proyecto. */ unida: boolean }
type Hace = (d: Design, op: Obj, c: Contexto) => void | Promise<void>;
const objeto = (v: unknown, campo: string): Obj => (v === undefined ? {} : esObj(v) ? v : falla(`«${campo}» tiene que ser un objeto; llegó ${corto(v)}.`, campo));
const siNo = (v: unknown, campo: string) => (v === undefined || typeof v === 'boolean' ? Boolean(v) : falla(`«${campo}» es true o false.`, campo));

/** Opciones de una plantilla que se configura; una que no existe se dice, con las que hay. */
export function ajustesDe(t: AnyTemplate, v: unknown, campo: string): Valores {
  if (!('ajustes' in t) || !t.ajustes) return falla(`«${t.id}» no se configura.`, campo);
  if (!esObj(v)) return falla(`«${campo}» es un objeto: {"paisaje": "puna"}.`, campo);
  const { lista } = t.ajustes;
  soloClaves(v, lista.map((a) => a.id), `«${campo}»`);
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, unaDe(x, lista.find((a) => a.id === k)!.opciones.map((o) => o.id), k)]));
}
const HACER: Record<string, Hace> = {
  configurar(d, op, { mesa }) {
    const t = configurable(d, (id) => mesa.plantillas.find((x) => x.id === id));
    if (!t) return falla('Esta pieza no se configura: no sale de una plantilla con opciones, o ya se pasó a otra medida.', 'hacer');
    siNo(op.solo_esta_pieza, 'solo_esta_pieza');
    if (op.cambios === undefined && op.via === undefined) falla('Falta «cambios» o «via».', 'cambios');
    configurar(d, t, ajustesDe(t, objeto(op.cambios, 'cambios'), 'cambios'), op.via === undefined ? undefined : unaDe(op.via, viasOf(t), 'via'));
  },
  editar(d, op) {
    const cambios = objeto(op.cambios, 'cambios'), aqui = siNo(op.solo_esta_pieza, 'solo_esta_pieza');
    if (!Object.keys(cambios).length && !aqui) falla('Falta «cambios».', 'cambios');
    for (const l of capas(d, op.capa)) {
      if (aqui && l.link) setScope(l, 'own');
      if (Object.keys(cambios).length) parchar(d, l, cambios);
    }
  },
  quitar(d, op) { const fuera = new Set(capas(d, op.capa)); d.layers = d.layers.filter((l) => !fuera.has(l)); },
  ordenar(d, op) {
    const list = capas(d, op.capa), queda = d.layers.filter((l) => !list.includes(l));
    if (op.encima_de === undefined && op.debajo_de === undefined) { const a = unaDe(op.a, ['frente', 'fondo'] as const, 'a'); d.layers = a === 'frente' ? [...queda, ...list] : [...list, ...queda]; return; }
    queda.splice(lugar(d, queda, op), 0, ...list);
    d.layers = queda;
  },
  mover(d, op, { mesa }) {
    const list = capas(d, op.capa), caja = (l: Layer) => layerBox(l, mesa.aspecto(l));
    if (['dx', 'dy', 'a', 'escala', 'giro'].every((k) => op[k] === undefined)) falla('Falta decir cómo: dx, dy, a, escala o giro.');
    let b = boundsOf(list, caja);
    if (op.escala !== undefined) { const k = numero(op.escala, 'escala', 0.05, 20); for (const l of list) scaleLayer(l, structuredClone(l), k, [b.cx, b.cy]); }
    if (op.giro !== undefined) { const g = numero(op.giro, 'giro', -360, 360); if (!Number.isInteger(g)) falla('«giro» va en grados enteros.', 'giro'); for (const l of list) rotateLayer(l, structuredClone(l), g, [b.cx, b.cy]); }
    let dx = op.dx === undefined ? 0 : numero(op.dx, 'dx', -500, 500), dy = op.dy === undefined ? 0 : numero(op.dy, 'dy', -500, 500);
    if (op.a !== undefined) {
      const a = op.a;
      if (!Array.isArray(a) || a.length !== 2) return falla('«a» es un punto: [x, y] en mm desde el centro.', 'a');
      b = boundsOf(list, caja);
      dx += numero(a[0], 'a', -500, 500) - b.cx; dy += numero(a[1], 'a', -500, 500) - b.cy;
    }
    for (const l of list) moveLayer(l, dx, dy);
  },
  fondo(d, op) { const c = objeto(op.cambios, 'cambios'); if (!Object.keys(c).length) falla('Falta «cambios».', 'cambios'); parcharFondo(d, c); },
  marco(d, op) {
    if (siNo(op.quitar, 'quitar')) { delete d.frame; return; }
    if (!framesFit(d.cut ?? d.shape)) falla('Aquí no va marco: solo en botones redondos o cuadrados y en stickers con esa forma.');
    const id = op.id === undefined && d.frame ? d.frame.id : unaDe(op.id, Object.keys(FRAMES) as FrameId[], 'id'), cambios = objeto(op.cambios, 'cambios');
    soloClaves(cambios, ['width', 'a', 'b', 'c', 'd', 'gap', 'gapSize', 'dens', 'line', 'lineColor', 'shade', 'alpha'], 'Un marco');
    const quiere = { ...(d.frame?.id === id ? d.frame : newFrame(id)), ...cambios }, queda = cleanFrame(quiere) as unknown as Obj;
    const malas = Object.keys(cambios).filter((k) => JSON.stringify(cambios[k]) !== JSON.stringify(queda[k]));
    if (malas.length) throw new Fallas(malas.map((campo) => ({ campo, problema: `«${campo}» del marco no acepta ${corto(cambios[campo])}.`, opciones: `un valor como ${corto(queda[campo])}` })));
    d.frame = queda as unknown as Design['frame'];
  },
  paleta(d, op) {
    const variante = op.variante === undefined ? 0 : numero(op.variante, 'variante', 0, VARIANTS - 1);
    let colores: string[];
    if (op.id !== undefined) colores = PALETTES.find((p) => p.id === unaDe(op.id, PALETTES.map((x) => x.id), 'id'))!.colors;
    else if (Array.isArray(op.colores) && op.colores.length && op.colores.length <= 12) colores = build(op.colores.map((c) => color(c, 'colores')), true).colors;
    else return falla('Falta «id» de una paleta o «colores» (de 1 a 12).', 'colores');
    Object.assign(d, painted(d, colores, Math.round(variante)));
  },
  colores(d, op) {
    const c = objeto(op.cambios, 'cambios'), hay = colorsOf(d), mapa = new Map(Object.entries(c).map(([de, a]) => [norm(color(de, 'cambios')), color(a, 'cambios')]));
    if (!mapa.size) falla('Falta «cambios».', 'cambios');
    const otro = [...mapa.keys()].find((x) => !hay.includes(x));
    if (otro) falla(`El diseño no tiene ${otro}.`, 'cambios', hay.join(', '));
    mapColors(d, (x) => mapa.get(norm(x)) ?? x);
  },
  medida(d, op, { mesa, unida }) {
    if (op.id === undefined && op.corte === undefined) falla('Falta «id» o «corte».', 'id');
    if (op.id !== undefined) {
      const id = op.id;
      if (!isSurface(id)) return falla(`No hay una medida ${corto(id)}.`, 'id', parecidas(id, MEDIDAS));
      if (id !== d.shape) {
        const propia = ownFor(d, id, mesa.plantillas);
        if (propia) Object.assign(d, { shape: id, bg: propia.bg, layers: propia.layers }); else reshape(d, id, mesa.aspecto);
      }
    }
    if (op.corte === undefined) return;
    const corte = unaDe(op.corte, [...Object.keys(CUTS), 'dibujo'], 'corte');
    if (!areaOf(d.shape)?.product.contour) falla('«corte» es solo para stickers.', 'corte');
    const cut = corte === 'dibujo' ? undefined : (corte as Cut), propia = cut && cut !== d.cut && !unida ? ownCut(d, cut, mesa.plantillas) : undefined;
    if (propia) Object.assign(d, { cut, bg: propia.bg, layers: propia.layers }); else recut(d, cut, mesa.aspecto);
  },
  pieza(d, op) {
    const a = areaOf(d.shape);
    if (op.nombre !== undefined) { const n = texto(op.nombre, 'nombre', 80).trim(); if (!n) falla('El nombre no puede quedar vacío.', 'nombre'); d.name = n; }
    if (op.color !== undefined) { if (!a) falla('Un botón no tiene color de producto: cambia el fondo.', 'color'); d.base = color(op.color, 'color'); }
    if (op.borde !== undefined) { if (!a?.product.contour) falla('Solo un sticker tiene borde.', 'borde'); d.edge = numero(op.borde, 'borde', 0, EDGE.max); }
    if (op.tecnica !== undefined) { if (!a) return falla('Un botón siempre va impreso.', 'tecnica'); d.tech = unaDe(op.tecnica, a.product.techs, 'tecnica'); }
  },
  async agregar(d, op, c) {
    const tipo = unaDe(op.tipo, ['texto', 'figura', 'dibujo', 'foto'] as const, 'tipo'), cambios = { ...objeto(op.cambios, 'cambios') };
    const sobra = (claves: string[]) => { const x = claves.filter((k) => op[k] !== undefined); if (x.length) falla(`Para agregar ${tipo}, «${x[0]}» no va ahí.`, x[0], tipo === 'figura' ? 'w, h y figure van dentro de «cambios»' : OPERACIONES.agregar.es); };
    const list = tipo === 'texto' ? [(sobra(['dibujo', 'largo', 'forma', 'w', 'h', 'muestra']), nuevoTexto(d, cambios))]
      : tipo === 'figura' ? [(sobra(['dibujo', 'largo', 'forma', 'w', 'h', 'muestra']), nuevaFigura(d, cambios))]
      : tipo === 'dibujo' ? (sobra(['forma', 'w', 'h', 'muestra']), await nuevoDibujo(d, op, cambios, c))
      : [(sobra(['dibujo', 'largo']), nuevoHueco(d, op, cambios))];
    if (c.unida) for (const l of list) if (!siNo(op.solo_esta_pieza, 'solo_esta_pieza')) setScope(l, 'master');
    const texto1 = d.layers.findIndex((l) => l.type === 'text'), arriba = tipo === 'foto' && texto1 >= 0 ? texto1 : d.layers.length;
    d.layers.splice(op.encima_de === undefined && op.debajo_de === undefined ? arriba : lugar(d, d.layers, op), 0, ...list);
  },
};

/** En qué puesto de `list` va lo que se puso «encima de» o «debajo de» otra. */
function lugar(d: Design, list: Layer[], op: Obj): number {
  const campo = op.encima_de !== undefined ? 'encima_de' : 'debajo_de', en = capas(d, op[campo], { tocar: false, campo }).filter((l) => list.includes(l));
  if (!en.length) return falla('Esa capa es una de las que se mueven.', campo);
  return campo === 'encima_de' ? list.indexOf(en[en.length - 1]) + 1 : list.indexOf(en[0]);
}

function nuevoTexto(d: Design, cambios: Obj): Layer {
  if (typeof cambios.text !== 'string' || !cambios.text.trim()) falla('Falta «cambios.text».', 'text');
  const l = newText(), chico = Math.min(...faceBox(shapeOf(d.shape)));
  Object.assign(l, { size: Math.round(chico * 1.6) / 10, color: inkOn(groundOf(d)) });
  // en lo que se dibuja con plumón, una letra de contorno saldría hueca
  if (admiteDibujo(d) && opDeSiempre(d) === 'dibujar' && cambios.font === undefined) l.font = 'plumon:rotulo';
  parchar(d, l, cambios);
  return l;
}
function nuevaFigura(d: Design, cambios: Obj): Layer {
  const figura = unaDe(cambios.figure, Object.keys(FIGURES) as (keyof typeof FIGURES)[], 'figure'), l = newShape(figura, Math.min(...faceBox(shapeOf(d.shape))) * 0.4);
  if (typeof cambios.w === 'number' && cambios.h === undefined) l.h = (cambios.w * l.h) / l.w;
  if (typeof cambios.h === 'number' && cambios.w === undefined) l.w = (cambios.h * l.w) / l.h;
  parchar(d, l, cambios);
  return l;
}
function nuevoHueco(d: Design, op: Obj, cambios: Obj): Layer {
  const cara = faceBox(shapeOf(d.shape)), forma = op.forma === undefined ? 'circle' : unaDe(op.forma, Object.keys(MASKS) as (keyof typeof MASKS)[], 'forma');
  const w = op.w === undefined ? Math.min(...cara) * 0.6 : numero(op.w, 'w', 2, 1000), h = op.h === undefined ? w : numero(op.h, 'h', 2, 1000), l = newImage('', w, 1);
  l.name = 'Foto';
  if (forma !== 'none') l.mask = { ...l.mask, shape: forma, size: w, ...(h !== w ? { h } : {}) };
  l.w = coverWidth(l.mask, 1, w);
  if (op.muestra !== undefined) l.muestra = unaDe(op.muestra, MUESTRAS, 'muestra');
  if (cambios.mask !== undefined || cambios.w !== undefined) falla('El tamaño y la forma del hueco van fuera de «cambios»: forma, w, h.', cambios.w !== undefined ? 'w' : 'mask');
  parchar(d, l, cambios);
  return l;
}
async function nuevoDibujo(d: Design, op: Obj, cambios: Obj, { mesa }: Contexto): Promise<Layer[]> {
  const a: Asset | undefined = typeof op.dibujo === 'string' && op.dibujo.length < 120 ? assetOf(op.dibujo) : undefined;
  if (!a) return falla(`No hay un dibujo ${corto(op.dibujo)}. Búscalo con «buscar».`, 'dibujo', parecidas(op.dibujo, ASSETS.map((x) => x.id)));
  const largo = op.largo === undefined ? Math.min(...faceBox(shapeOf(d.shape))) * 0.45 : numero(op.largo, 'largo', 1, 1000), k = a.w / a.h;
  if (cambios.w !== undefined) falla('El tamaño de un dibujo va en «largo» (su lado más largo, en mm).', 'w');
  if (a.pack !== 'recursos') {
    const l = { ...newImage(assetRef(a), largo, k), name: a.label, w: k >= 1 ? largo : largo * k };
    parchar(d, l, cambios);
    return [l];
  }
  // un recurso entra como grupo de capas: solo se dice dónde va; sus colores se cambian después
  soloClaves(cambios, ['x', 'y', 'rot'], 'Al agregar este dibujo, «cambios»');
  const en = (v: string, r: number) => (cambios[v] === undefined ? 0 : numero(cambios[v], v, -r, r));
  const list = layersOfRecurso(await mesa.svg(a), { long: largo, x: en('x', 500), y: en('y', 500), rot: en('rot', 360) });
  return list.length ? list : falla(`No se pudo traer el dibujo «${a.label}».`, 'dibujo');
}

/* ---------- todas juntas ---------- */

/** Una copia de `d` con todas las operaciones hechas; si algo falla, `Fallas` con todo lo que hay que corregir. */
export async function cambiar(d: Design, ops: unknown, c: Contexto): Promise<Design> {
  if (!Array.isArray(ops) || !ops.length) return falla('Falta «operaciones»: una lista con al menos una.', 'operaciones', JSON.stringify(OPERACIONES.editar.ejemplo));
  if (ops.length > OPERACIONES_MAX) falla(`Son ${ops.length} operaciones: manda hasta ${OPERACIONES_MAX} por vez.`, 'operaciones');
  const copia = structuredClone(d), malas: Falla[] = [];
  for (const [i, op] of ops.entries()) {
    try {
      if (!esObj(op)) falla(`Cada operación es un objeto con «hacer»; llegó ${corto(op)}.`);
      const hacer = unaDe((op as Obj).hacer, Object.keys(OPERACIONES), 'hacer');
      soloClaves(op as Obj, ['hacer', ...OPERACIONES[hacer].lleva], `«${hacer}»`);
      const antes = new Map(copia.layers.map((l) => [l.id, JSON.stringify(l)]));
      await HACER[hacer](copia, op as Obj, c);
      if (copia.layers.length > CAPAS_MAX) falla(`Quedarían ${copia.layers.length} capas: el máximo es ${CAPAS_MAX}.`);
      sinDesborde(copia, antes);
    } catch (e) {
      if (!(e instanceof Fallas)) throw e;
      malas.push(...e.lista.map((f) => ({ op: i, ...f })));
    }
  }
  if (malas.length) throw new Fallas(malas.slice(0, 20));
  return copia;
}
/** Lo que no se nota, en mm. Lo que se achicó de más sube a su mínimo (una letra de 0,4 se guarda de 0,5); lo que se agrandó de más sí se dice. */
const LEJOS = 0.1, MINIMO = 0.5;
const cerca = (v: number, queda: number) => Math.abs(v - queda) <= (Math.abs(v) < Math.abs(queda) ? MINIMO : LEJOS);
/** El primer número de `a` que el filtro de siempre dejaría distinto, con lo que quedaría. */
function corregido(a: Obj, b: Obj, en = ''): [string, number, unknown] | undefined {
  for (const [k, v] of Object.entries(a)) {
    if (k === 'drawing' || k === 'vivo') continue;
    if (typeof v === 'number' && !(typeof b[k] === 'number' && cerca(v, b[k] as number))) { if (b[k] !== undefined) return [en + k, v, b[k]]; }
    if (esObj(v) && esObj(b[k])) { const x = corregido(v, b[k] as Obj, `${en}${k}.`); if (x) return x; }
  }
}
/** Lo que la operación tocó tiene que caber en lo que un diseño guarda y comparte: si no, al compartirlo cambiaría en silencio. */
function sinDesborde(d: Design, antes: Map<string, string>) {
  for (const l of d.layers) {
    if (antes.get(l.id) === JSON.stringify(l)) continue;
    const limpia = cleanLayer(l, new Set()), mal = limpia && corregido(l as unknown as Obj, limpia as unknown as Obj);
    if (mal) falla(`«${l.name.slice(0, 40)}» quedaría demasiado grande, chica o lejos: ${mal[0]} sería ${corto(mal[1])}.`, mal[0], `hasta ${corto(mal[2])}`);
  }
  if (trabajo(d) > TRABAJO_MAX) falla('Son demasiados tejidos, sombras o códigos QR: el navegador se trabaría al pintarlos. Usa menos, o un tejido más grande.');
}
export { CAMPOS };
