// «Abrir» una plantilla, un proyecto o una pieza en blanco con sus textos y colores. Es el formato de la herramienta `abrir` y el del
// enlace `#d=`: lo escribe un agente (o una persona) a mano, así que se valida y lo que no existe se dice.
import { newDesign, type Design } from '../botones/model';
import { colorsOf } from '../botones/recolor';
import { fitsIn, fitsOf, isAreaTemplate, stickerSize, type AnyTemplate } from '../botones/templates/engine';
import { escritos, ponEscrito, refrescar } from '../botones/vivos';
import { PRODUCT_IDS, type ProductId } from '../productos/catalogo';
import { areaIn, areaOf, isSurface, type SurfaceId } from '../productos/superficies';
import { homeOf, openPiece, openProject } from '../proyectos/proyecto';
import { isSerie } from '../proyectos/serie';
import { MEDIDAS, cambiar } from './cambios';
import { corto, esObj, falla, parecidas, sano, soloClaves, texto, type Obj } from './fallas';
import type { Mesa } from './mesa';

const LLEVA = ['plantilla', 'proyecto', 'medida', 'corte', 'textos', 'colores', 'nombre', 'operaciones'] as const;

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
  list.forEach((d) => refrescar(d));
}

export async function armar(pedido: unknown, mesa: Pick<Mesa, 'plantillas' | 'proyectos' | 'aspecto' | 'svg'>): Promise<Design[]> {
  sano(pedido);
  if (!esObj(pedido)) return falla('Tiene que ser un objeto, por ejemplo {"medida": "round"}.');
  soloClaves(pedido, LLEVA, 'Abrir');
  const { plantilla, proyecto, medida, corte, textos, colores, nombre, operaciones } = pedido;
  if (plantilla !== undefined && proyecto !== undefined) falla('Es una plantilla o un proyecto, no los dos.', 'proyecto');
  if (plantilla === undefined && proyecto === undefined && medida === undefined) falla('Falta decir qué: «plantilla», «proyecto» o «medida» para empezar en blanco.', 'medida');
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
    list = [openPiece(t, { on })];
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
