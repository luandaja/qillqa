// «Abrir» una plantilla, un proyecto, un juego de piezas elegidas o una pieza en blanco con sus textos y colores. Es el formato de la herramienta `abrir` y el del
// enlace `#d=`: lo escribe un agente (o una persona) a mano, así que se valida y lo que no existe se dice.
import { TRABAJO_MAX, trabajo } from '../botones/carga';
import { newDesign, uid, type Design } from '../botones/model';
import { colorsOf } from '../botones/recolor';
import { fitsIn, fitsOf, isAreaTemplate, stickerSize, type AnyTemplate } from '../botones/templates/engine';
import { escritos, ponEscrito, refrescar } from '../botones/vivos';
import { PRODUCT_IDS, type ProductId } from '../productos/catalogo';
import { areaIn, areaOf, isSurface, type SurfaceId } from '../productos/superficies';
import { acomodarDatos } from '../proyectos/configurar';
import { borde } from '../proyectos/borde';
import { homeOf, openPiece, openProject } from '../proyectos/proyecto';
import { isSerie, toneOf, viasOf } from '../proyectos/serie';
import { RECTA, serpentina, viaOf, vuelta, type Via } from '../proyectos/vias';
import { MEDIDAS, ajustesDe, cambiar } from './cambios';
import { Fallas, corto, esObj, falla, parecidas, sano, soloClaves, texto, type Obj } from './fallas';
import type { Mesa } from './mesa';

const DE_PIEZA = ['plantilla', 'medida', 'corte', 'textos', 'colores', 'nombre', 'operaciones', 'via', 'ajustes'] as const, LLEVA = [...DE_PIEZA, 'proyecto', 'piezas', 'columnas'] as const;
export const JUEGO_MAX = 24;

/** `sticker`, `polo`… a secas: la medida de siempre de ese producto. */
function medidaDe(v: unknown, t?: AnyTemplate): SurfaceId {
  if ((PRODUCT_IDS as string[]).includes(v as string)) return t && !isAreaTemplate(t) && v === 'sticker' ? stickerSize(t) : areaIn(v as ProductId, undefined, t && isAreaTemplate(t) ? t.zone : undefined);
  return isSurface(v) ? v : falla(`No hay una medida ${corto(v)}.`, 'medida', parecidas(v, MEDIDAS));
}

/** Una medida puesta a mano de la misma zona del producto de la plantilla. */
const aMano = (t: AnyTemplate, on: SurfaceId) => { const a = areaOf(on); return Boolean(a?.size.from && isAreaTemplate(t) && a.product.id === t.product && a.zoneId === t.zone); };

/** Textos por su rótulo, en todas las piezas que lo tengan. Uno que no existe se dice, con los que hay. */
function ponTextos(list: Design[], textos: unknown) {
  if (textos === undefined) return;
  if (!esObj(textos)) return falla('«textos» es un objeto: {"Nombre": "Ximena"}.', 'textos');
  const hay = [...new Set(list.flatMap((d) => escritos(d).map((e) => e.rotulo)))];
  for (const [rotulo, v] of Object.entries(textos)) {
    if (!hay.includes(rotulo)) falla(`No hay un texto «${rotulo.slice(0, 40)}».`, 'textos', hay.map((x) => corto(x)).join(', ') || 'ninguno');
    for (const d of list) for (const e of escritos(d)) if (e.rotulo === rotulo) ponEscrito(d, e.capa, texto(v, rotulo, e.max ?? 400));
  }
  // sin kilómetros o sin altura, el que queda va al centro y sin el punto que los separa
  for (const d of list) { acomodarDatos(d); refrescar(d); }
}

type Catalogo = Pick<Mesa, 'plantillas' | 'proyectos' | 'aspecto' | 'svg'>;

/** Por dónde va la carretera si nadie lo dijo: llena el cuadro o, si adentro hay piezas sin camino, les da la vuelta. */
function caminos(llevan: readonly boolean[], columnas: number): readonly (Via | undefined)[] {
  if (llevan.every(Boolean)) return serpentina(llevan.length, columnas);
  const filas = llevan.length / columnas, v = columnas >= 3 && filas >= 3 && Number.isInteger(filas) ? vuelta(columnas, filas) : [];
  return v.length && v.every((x, i) => Boolean(x) === llevan[i]) ? v : [];
}
/** Un juego a medida: cada pieza es un pedido, y todas quedan en un mismo proyecto. */
async function armarJuego(pedido: Obj, mesa: Catalogo): Promise<Design[]> {
  const { piezas, columnas, nombre, textos, colores } = pedido;
  const sobra = ['plantilla', 'proyecto', 'medida', 'corte', 'operaciones', 'via', 'ajustes'].find((k) => pedido[k] !== undefined);
  if (sobra) falla(`Con «piezas», «${sobra}» va dentro de cada una.`, sobra);
  if (!Array.isArray(piezas) || !piezas.length || piezas.length > JUEGO_MAX) return falla(`«piezas» es una lista de 1 a ${JUEGO_MAX}.`, 'piezas');
  if (columnas !== undefined && !(Number.isInteger(columnas) && (columnas as number) >= 1 && (columnas as number) <= 12)) falla('«columnas» es un entero.', 'columnas', 'de 1 a 12');
  const plantillaDe = (p: unknown) => (esObj(p) ? mesa.plantillas.find((t) => t.id === p.plantilla) : undefined);
  // la carretera da la vuelta sola para llenar el cuadro, si nadie dijo por dónde va
  const solas = columnas === undefined || piezas.some((p) => esObj(p) && p.via !== undefined) ? [] : caminos(piezas.map((p) => viasOf(plantillaDe(p)).length > 0), columnas as number);
  // y a cada pieza con marco, los lados que quedan afuera
  const filas = piezas.length / ((columnas as number | undefined) ?? 1), marcos = columnas !== undefined && Number.isInteger(filas) ? borde(columnas as number, filas) : [];
  const conMarco = (p: Obj, i: number): Obj => (marcos[i] && p.plantilla === 'col-marco-foto' && (p.ajustes === undefined || (esObj(p.ajustes) && p.ajustes.lugar === undefined)) ? { ...p, ajustes: { ...(p.ajustes as Obj | undefined), lugar: marcos[i] } } : p);
  const list: Design[] = [], vias: Via[] = [];
  for (const [i, p] of piezas.entries()) {
    const en = `piezas[${i + 1}]`;
    if (!esObj(p)) return falla('Cada pieza es un objeto: {"plantilla": "…", "textos": {…}}.', en);
    soloClaves(p, DE_PIEZA, `La pieza ${i + 1}`);
    const una: Obj = conMarco(solas[i] ? { ...p, via: solas[i] } : p, i);
    try { list.push((await armar(una, mesa))[0]); } catch (e) { if (e instanceof Fallas) throw new Fallas(e.lista.map((f) => ({ ...f, campo: f.campo ? `${en}.${f.campo}` : en }))); throw e; }
    vias.push(viaOf(una.via as string | undefined));
  }
  if (list.reduce((n, d) => n + trabajo(d), 0) > TRABAJO_MAX) falla('Entre todas son demasiados tejidos, sombras o códigos QR.', 'piezas');
  if (textos !== undefined) ponTextos(list, textos);
  const id = uid(), name = nombre === undefined ? 'Mi juego' : texto(nombre, 'nombre', 80).trim() || 'Mi juego';
  // si todas son de una colección que crece, el juego también: «Otro tramo», «Otra ciudad»
  const serie = mesa.proyectos.find((x) => isSerie(x) && piezas.every((p) => x.serie.molds.some((m) => m.template === (p as Obj).plantilla)));
  const suyas = colores === undefined ? list : await Promise.all(list.map((d) => { const c = soloLosSuyos(d, list, colores); return esObj(c) && !Object.keys(c).length ? d : cambiar(d, [{ hacer: 'colores', cambios: c }], { mesa, unida: false }); }));
  return suyas.map((d, i) => ({ ...d, project: { id, name, at: i, ...(serie ? { from: serie.id, mold: (piezas[i] as Obj).plantilla as string, tone: toneOf(d, serie.serie!.tones) } : {}), ...(vias[i] !== RECTA && !d.ajustes ? { via: vias[i] } : {}) } }));
}

export async function armar(pedido: unknown, mesa: Catalogo): Promise<Design[]> {
  sano(pedido);
  if (!esObj(pedido)) return falla('Tiene que ser un objeto, por ejemplo {"medida": "round"}.');
  soloClaves(pedido, LLEVA, 'Abrir');
  if (pedido.piezas !== undefined) return armarJuego(pedido, mesa);
  if (pedido.columnas !== undefined) falla('«columnas» va con «piezas».', 'columnas');
  const { via, ajustes, plantilla, proyecto, medida, corte, textos, colores, nombre, operaciones } = pedido;
  if (plantilla !== undefined && proyecto !== undefined) falla('Es una plantilla o un proyecto, no los dos.', 'proyecto');
  if (plantilla === undefined && proyecto === undefined && medida === undefined) falla('Falta decir qué: «plantilla», «proyecto», «piezas» para un juego, o «medida» para empezar en blanco.', 'medida');
  if (via !== undefined && plantilla === undefined) falla('«via» va con una plantilla de ruta.', 'via');
  if (ajustes !== undefined && plantilla === undefined) falla('«ajustes» va con una plantilla que se configura, como «col-ruta-viaje».', 'ajustes');
  let list: Design[];
  if (proyecto !== undefined) {
    const p = mesa.proyectos.find((x) => x.id === proyecto);
    if (!p) return falla(`No hay un proyecto ${corto(proyecto)}.`, 'proyecto', parecidas(proyecto, mesa.proyectos.map((x) => x.id)));
    if (medida !== undefined || corte !== undefined) falla('Un proyecto trae sus propias medidas.', medida !== undefined ? 'medida' : 'corte');
    const todas = openProject(p, (id) => mesa.plantillas.find((t) => t.id === id));
    list = isSerie(p) && !p.serie.whole ? todas.slice(0, 1) : todas;
  } else if (plantilla !== undefined) {
    const t = mesa.plantillas.find((x) => x.id === plantilla);
    if (!t) return falla(`No hay una plantilla ${corto(plantilla)}. Búscala con «buscar».`, 'plantilla', parecidas(plantilla, mesa.plantillas.map((x) => x.id)));
    const on = medida === undefined ? homeOf(t) : medidaDe(medida, t);
    // a otro producto se pasa con la operación «medida», que lo acomoda
    if (!fitsIn(t, on) && !aMano(t, on)) falla(`«${t.id}» no está hecha para ${on}.`, 'medida', `${fitsOf(t).join(', ')}. O ábrela ahí y usa la operación «medida».`);
    const vias = viasOf(t);
    if (via !== undefined && !vias.includes(via as Via)) falla(vias.length ? `«${t.id}» no tiene ese recorrido.` : `«${t.id}» no lleva carretera.`, 'via', vias.join(', ') || undefined);
    list = [openPiece(t, { on, via: via as Via | undefined, ...(ajustes === undefined ? {} : { ajustes: ajustesDe(t, ajustes, 'ajustes') }) })];
  } else {
    const d = newDesign(medidaDe(medida));
    d.layers = [];
    list = [d];
  }
  if (!list.length) falla('No se pudo armar.');
  ponTextos(list, textos);
  if (operaciones !== undefined && !Array.isArray(operaciones)) falla('«operaciones» es una lista.', 'operaciones');
  if (operaciones !== undefined && list.length > 1) falla('En un proyecto, cambia cada pieza después de abrirlo.', 'operaciones');
  const unida = list.length > 1;
  list = await Promise.all(list.map((d) => {
    const suyos = colores === undefined ? undefined : unida ? soloLosSuyos(d, list, colores) : colores;
    const ops: Obj[] = [
      ...(corte !== undefined ? [{ hacer: 'medida', corte }] : []),
      ...(suyos !== undefined && !(unida && esObj(suyos) && !Object.keys(suyos).length) ? [{ hacer: 'colores', cambios: suyos }] : []),
      ...(nombre !== undefined ? [{ hacer: 'pieza', nombre }] : []),
    ];
    return ops.length ? cambiar(d, ops, { mesa, unida }) : d;
  }));
  if (Array.isArray(operaciones) && operaciones.length) list = [await cambiar(list[0], operaciones, { mesa, unida })];
  list.forEach((d) => refrescar(d));
  return list;
}

/** En un proyecto, a cada pieza los cambios de color que le tocan; uno que no está en ninguna se deja para que se diga. */
function soloLosSuyos(d: Design, todas: Design[], colores: unknown): unknown {
  if (!esObj(colores)) return colores;
  const suyos = colorsOf(d), alguno = new Set(todas.flatMap((x) => colorsOf(x)));
  return Object.fromEntries(Object.entries(colores).filter(([c]) => suyos.includes(c.toLowerCase()) || !alguno.has(c.toLowerCase())));
}
