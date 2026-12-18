// Las ocho herramientas con que un agente de IA diseña en el editor. Una sola definición: la usan la página (WebMCP), el comando de
// terminal y el servidor MCP local. Nunca borran diseños, imprimen, descargan ni tocan las fotos de la persona.
import { configurable, configurar, deTodas } from '../proyectos/configurar';
import { ASSETS, PACKS } from '../botones/assets';
import { kindOf, dichoDe, score, search, type Dicho, type Ficha } from '../botones/estantes';
import { PALETTES } from '../botones/palettes';
import { LINK_MAX, encodeDesigns, hasPhotos, shareLink, shareText } from '../botones/share';
import { fitsIn, fitsOf, isAreaTemplate, type AnyTemplate } from '../botones/templates/engine';
import { FIGURES, fitted, techOf, type Design } from '../botones/model';
import { escritos } from '../botones/vivos';
import { PRODUCTS, TECHS } from '../productos/catalogo';
import { review, type Issue } from '../productos/revision';
import { revisarBoton } from '../productos/revision-boton';
import { areaOf, isSurface } from '../productos/superficies';
import { homeOf, openPiece } from '../proyectos/proyecto';
import { pieceLabel } from '../proyectos/maestro';
import { plain } from '../texto';
import { VIAS } from '../proyectos/vias';
import { JUEGO_MAX, armar } from './abrir';
import { MEDIDAS, OPERACIONES, cambiar } from './cambios';
import { Fallas, corto, esObj, falla, numero, parecidas, sano, soloClaves, texto, unaDe, type Falla, type Obj } from './fallas';
import { SUPERFICIES } from './juego';
import type { Mesa, Vista } from './mesa';
import { TEMAS, medidasDe } from './opciones';
import { DATOS, capaDe, capasDe, resumen, version } from './resumen';

export interface Salida { datos: Obj; vista?: Vista }
export interface Herramienta {
  nombre: string; titulo: string; descripcion: string;
  /** JSON Schema de lo que recibe. */
  entrada: Obj;
  /** No cambia nada. */
  lee: boolean;
  usar(m: Mesa, a: Obj): Promise<Salida> | Salida;
}

const cadena = (description: string, mas: Obj = {}): Obj => ({ type: 'string', description, ...mas });
const objeto = (properties: Obj, required: string[] = []): Obj => ({ type: 'object', properties, additionalProperties: false, ...(required.length ? { required } : {}) });
const PIEZA = { pieza: { type: 'integer', minimum: 1, description: 'En un proyecto, qué pieza (desde 1). Sin esto, la que está abierta.' } };
const JUEGO = { columnas: { type: 'integer', minimum: 1, maximum: 12, description: 'De a cuántas van por fila; una ruta sigue su carretera' }, superficie: { type: 'string', enum: SUPERFICIES, description: 'Dónde van a ir todas juntas' } };
function juegoDe(a: Obj) {
  if (a.columnas !== undefined) { numero(a.columnas, 'columnas', 1, 12); if (!Number.isInteger(a.columnas)) falla('«columnas» es un entero.', 'columnas'); }
  return { columnas: a.columnas as number | undefined, superficie: a.superficie === undefined ? undefined : unaDe(a.superficie, SUPERFICIES, 'superficie') };
}
const ENTRADA_MAX = 100_000, HALLADOS = 12;

/** La pieza de que se habla; con `pieza`, la abre, salvo que solo se quiera leer. */
function pieza(m: Mesa, a: Obj, { mostrar = true } = {}): Design {
  const todas = m.piezas();
  if (!todas.length) return falla('No hay nada abierto. Usa «abrir» primero.');
  if (a.pieza === undefined) return m.abierta() ?? todas[0];
  const n = a.pieza;
  if (typeof n !== 'number' || !Number.isInteger(n) || n < 1 || n > todas.length) return falla(`No hay una pieza ${corto(n)}.`, 'pieza', `de 1 a ${todas.length}`);
  if (!mostrar) return todas[n - 1];
  if (todas[n - 1].id !== m.abierta()?.id) m.elegir(todas[n - 1].id);
  return m.abierta() ?? todas[n - 1];
}
const piezasDe = (m: Mesa): Obj => {
  const todas = m.piezas(), abierta = m.abierta()?.id;
  return todas.length < 2 ? {} : { proyecto: todas[0].project?.name, piezas: todas.map((d, i) => ({ pieza: i + 1, es: pieceLabel(d), medida: d.shape, textos: Object.fromEntries(escritos(d).map((e) => [e.rotulo, e.text])), ...(d.id === abierta ? { abierta: true } : {}) })) };
};

export function revisar(d: Design, m: Pick<Mesa, 'aspecto'>): Issue[] {
  const forma = revisarBoton(d), corte = review(d, fitted, (l) => m.aspecto(l)), ya = new Set(corte.map((i) => `${i.layer}|${i.text}`));
  // en un sticker con forma de botón valen las dos; lo del hueco de foto y los datos vivos lo dicen ambas
  return [...corte, ...forma.filter((i) => !ya.has(`${i.layer}|${i.text}`) && !(corte.length && i.text.startsWith('Falta la foto')))];
}
const avisos = (list: Issue[]) => list.slice(0, 20).map((i) => ({ nivel: i.level === 'stop' ? 'grave' : 'aviso', que: i.text, ...(i.layer ? { capa: i.layer } : {}) }));

/* ---------- buscar ---------- */

const dichos = new WeakMap<AnyTemplate, Dicho>();
const dichoPara = (t: AnyTemplate) => dichos.get(t) ?? dichos.set(t, dichoDe(openPiece(t, {}).layers)).get(t)!;

/** Las hechas para una medida exacta o para un producto entero. */
function deMedida(list: readonly AnyTemplate[], medida: unknown): AnyTemplate[] {
  const producto = medida === 'boton' ? 'boton' : typeof medida === 'string' && Object.hasOwn(PRODUCTS, medida) ? medida : undefined;
  if (!producto && !isSurface(medida)) falla(`No hay una medida ${corto(medida)}.`, 'medida', `boton, ${Object.keys(PRODUCTS).join(', ')}, o una exacta: ${parecidas(medida, MEDIDAS)}`);
  return list.filter((t) => (producto === 'boton' ? !isAreaTemplate(t) : producto ? (isAreaTemplate(t) ? t.product === producto : producto === 'sticker') : fitsIn(t, medida as Design['shape'])));
}
function plantillas(m: Mesa, que: string, medida: unknown): Obj {
  // las que ya son una opción de otra no se ofrecen aparte; por su id se abren igual
  const sueltas = m.plantillas.filter((t) => !('dentro' in t && t.dentro)), list = medida === undefined ? sueltas : deMedida(sueltas, medida);
  let hay = search(list, que);
  // lo que dice cada plantilla sale de armarla: se mira solo si por el nombre y la ocasión no alcanzó
  if (que && hay.length < HALLADOS) { const mapa = new Map(list.map((t) => [t.id, dichoPara(t)])); hay = search(list, que, mapa); }
  let cerca = false;
  if (!hay.length && que.includes(' ')) { cerca = true; hay = algunas(list, que); }
  return {
    hay: hay.length, ...(que && !hay.length ? { nota: 'No hay nada con eso. Si es un lugar, no pongas el dibujo de otro: usa una con foto («col-viaje-foto») o «col-ruta-viaje», con su nombre y el paisaje que de verdad hay ahí (tema «viaje»).' } : {}), ...(cerca ? { nota: 'Ninguna tiene todas esas palabras: estas tienen algunas.' } : {}),
    plantillas: hay.slice(0, HALLADOS).map((t) => {
      const d = openPiece(t, {}), medidas = fitsOf(t);
      return { id: t.id, es: t.name, ...(t.occasion ? { ocasion: t.occasion } : {}), estilo: t.style, trae: kindOf(d.layers), textos: Object.fromEntries(escritos(d).slice(0, 12).map((e) => [e.rotulo, e.text])), se_abre_en: homeOf(t), ...('ajustes' in t && t.ajustes ? { se_configura: t.ajustes.lista.map((x) => x.id) } : {}), medidas: medidas.length > 5 ? [...medidas.slice(0, 5), `… ${medidas.length} en total`] : medidas };
    }),
    ...(hay.length > HALLADOS ? { hay_mas: 'Busca con otra palabra o con «medida» para afinar.' } : {}),
  };
}
/** Las que responden a alguna de las palabras, primero las que responden a más. */
function algunas<T extends Ficha>(list: readonly T[], que: string): T[] {
  const ws = que.split(/\s+/).filter((w) => w.length > 2);
  return list.map((t, i) => { const p = ws.map((w) => score(t, w)); return { t, i, n: p.filter(Boolean).length, s: p.reduce((a, b) => a + b, 0) }; }).filter((x) => x.n).sort((a, b) => b.n - a.n || b.s - a.s || a.i - b.i).map((x) => x.t);
}
/** «Chacana» y «chakana», «cuy» y «kuy»: el quechua se escribe de varias formas. */
const igual = (s: string) => plain(s).replace(/qu(?=[ei])|[kq]/g, 'c');
/** Busca por palabras sueltas en el nombre y las etiquetas. */
function porPalabras<T>(list: readonly T[], que: string, dice: (x: T) => string): T[] {
  const ws = igual(que).split(/[^a-z0-9]+/).filter(Boolean).map((w) => (w.length > 4 ? w.replace(/s$/, '') : w));
  if (!ws.length) return [...list];
  const con = list.map((x, i) => { const t = ` ${igual(dice(x)).replace(/[^a-z0-9]+/g, ' ')}`; return { x, i, n: ws.filter((w) => t.includes(` ${w}`)).length }; }).filter((y) => y.n);
  const todas = con.filter((y) => y.n === ws.length);
  return (todas.length ? todas : con).sort((a, b) => b.n - a.n || a.i - b.i).map((y) => y.x);
}

/* ---------- las ocho ---------- */

/** Lo común que cambió en `d` y que en otra pieza tiene candado: el cambio llegaría hasta allá. */
function gemelaFija(d: Design, next: Design, piezas: Design[]) {
  const queda = new Map(next.layers.map((l) => [l.id, l])), van = new Set(d.layers.filter((l) => { const n = queda.get(l.id); return l.link && !l.own && !n?.own && JSON.stringify(n) !== JSON.stringify(l); }).map((l) => l.link));
  return piezas.filter((x) => x.id !== d.id).flatMap((x) => x.layers).find((l) => l.locked && !l.own && van.has(l.link));
}
/** ¿Se están cambiando opciones de la plantilla? Rehace la pieza, así que en un juego no se mezcla con cambios que pasan a las demás. */
function esConfigurar(ops: unknown, unida: boolean): boolean {
  const son = Array.isArray(ops) ? ops.map((o) => esObj(o) && o.hacer === 'configurar') : [];
  if (unida && son.includes(true) && son.includes(false)) falla('En un juego, «configurar» va solo: manda las otras operaciones después, en otra llamada.', 'operaciones');
  return son.includes(true);
}
/** El camino y el estilo son de toda la ruta: las demás piezas de la misma plantilla, con esos cambios. */
function lasDemas(m: Mesa, d: Design, next: Design, ops: readonly Obj[]): Design[] {
  const busca = (id: string) => m.plantillas.find((t) => t.id === id), t = configurable(next, busca), valen = ops.filter((o) => !o.solo_esta_pieza);
  if (!t || !valen.length) return [];
  const todos = deTodas(t, Object.assign({}, ...valen.map((o) => o.cambios ?? {})));
  return m.piezas().filter((x) => x.id !== d.id && configurable(x, busca)?.id === t.id).flatMap((x) => { const c = structuredClone(x); return configurar(c, t, todos) ? [c] : []; });
}
/** Sin la marca de «propia de esta pieza», que el proyecto anota en todas y no se ve. */
const sinMarcas = (d: Design): Design => ({ ...d, layers: d.layers.map((l) => ({ ...l, own: undefined })) });

export const HERRAMIENTAS: readonly Herramienta[] = [
  {
    nombre: 'opciones', titulo: 'Ver qué hay', lee: true,
    descripcion: `Lo que el editor acepta. Empieza por «reglas» y «operaciones». Temas: ${Object.entries(TEMAS).map(([k, t]) => `${k} (${t.es.toLowerCase()})`).join('; ')}.`,
    entrada: objeto({ tema: cadena('Qué tema', { enum: Object.keys(TEMAS) }), producto: cadena('Con «medidas», solo las de uno', { enum: ['boton', ...Object.keys(PRODUCTS)] }) }, ['tema']),
    usar: (_m, a) => { const tema = unaDe(a.tema, Object.keys(TEMAS), 'tema');
      if (a.producto === undefined) return { datos: { [tema]: TEMAS[tema].da() } };
      if (tema !== 'medidas') falla('«producto» solo va con el tema «medidas».', 'producto');
      return { datos: { medidas: medidasDe(unaDe(a.producto, ['boton', ...Object.keys(PRODUCTS)], 'producto')) } }; },
  },
  {
    nombre: 'buscar', titulo: 'Buscar plantillas, proyectos, dibujos o paletas', lee: true,
    descripcion: `Busca en el catálogo, en español: ocasión, tema, lugar, animal, color. Da hasta ${HALLADOS}. Parte de una plantilla cuando haya una que se parezca.`,
    entrada: objeto({ que: cadena('Qué buscas', { enum: ['plantillas', 'proyectos', 'dibujos', 'paletas'] }), texto: cadena('Palabras: «cumpleaños gato»', { maxLength: 120 }), medida: cadena('Solo plantillas o proyectos para esta medida (round25, polo:m:frente) o producto (boton, sticker, polo, gorro, tomatodo, auto, carta, lamina)') }, ['que']),
    usar(m, a) {
      const que = unaDe(a.que, ['plantillas', 'proyectos', 'dibujos', 'paletas'] as const, 'que'), dicho = a.texto === undefined ? '' : texto(a.texto, 'texto', 120).trim();
      if (que !== 'plantillas' && que !== 'proyectos' && a.medida !== undefined) falla('«medida» solo filtra plantillas y proyectos.', 'medida');
      if (que === 'plantillas') return { datos: plantillas(m, dicho, a.medida) };
      if (que === 'proyectos') {
        const van = a.medida === undefined ? undefined : new Set(deMedida(m.plantillas, a.medida).map((t) => t.id));
        const hay = porPalabras(van ? m.proyectos.filter((p) => p.pieces.some((x) => van.has(x.template))) : m.proyectos, dicho, (p) => `${p.name} ${p.occasion} ${(p.also ?? []).join(' ')} ${p.about} ${p.kind}`);
        return { datos: { hay: hay.length, proyectos: hay.slice(0, HALLADOS).map((p) => ({ id: p.id, es: p.name, ocasion: p.occasion, tipo: p.kind, sobre: p.about, piezas: p.pieces.slice(0, 12).map((x) => ({ plantilla: x.template, ...(x.label ? { para: x.label } : {}), ...(x.on ? { medida: x.on } : {}) })) })) } };
      }
      if (que === 'dibujos') {
        const hay = porPalabras(ASSETS, dicho, (x) => `${x.label} ${x.tags.join(' ')} ${'category' in x ? String(x.category) : ''} ${PACKS[x.pack].label}`);
        // una chakana, un sol o un rombo pueden estar como figura y no como dibujo
        const figuras = dicho ? porPalabras(Object.entries(FIGURES), dicho, ([id, es]) => `${id} ${es}`).map(([id, es]) => ({ figure: id, es })) : [];
        return { datos: { ...(figuras.length ? { figuras } : {}), hay: hay.length, dibujos: hay.slice(0, HALLADOS * 2).map((x) => ({ id: x.id, es: x.label, tipo: PACKS[x.pack].label, ancho_entre_alto: Math.round((x.w / x.h) * 100) / 100, ...(x.recolor ? { se_tine: true } : {}) })) } };
      }
      const hay = porPalabras(PALETTES, dicho, (p) => `${p.name} ${p.group}`);
      return { datos: { hay: hay.length, paletas: hay.slice(0, HALLADOS * 2).map((p) => ({ id: p.id, es: p.name, grupo: p.group, colores: p.colors })) } };
    },
  },
  {
    nombre: 'abrir', titulo: 'Abrir una plantilla, un proyecto, un juego o una pieza en blanco', lee: false,
    descripcion: 'Abre algo nuevo, que pasa a ser lo que se edita: una plantilla, un proyecto de varias piezas, un juego con las plantillas que elijas («piezas») o una medida en blanco. Antes de un juego, pregúntale a la persona dónde va, cómo se acomoda y si lleva fotos suyas («opciones» con los temas «preguntas» y «juegos»). «textos» cambia los de la plantilla por su rótulo (en un proyecto, en todas las piezas que lo tengan; para algo distinto en cada una, «cambiar» con «pieza»). «operaciones» (las mismas de «cambiar») permite armar la pieza de una vez.',
    entrada: objeto({
      plantilla: cadena('Id de «buscar»'), proyecto: cadena('Id de un proyecto de «buscar»'), medida: cadena('round (58 mm), square (50), round37, round25, heart, o un producto: sticker, polo, polo:m:frente…'),
      corte: cadena('Solo en un sticker: con forma fija o siguiendo el dibujo', { enum: ['round', 'square', 'heart', 'dibujo'] }),
      textos: { type: 'object', description: 'Rótulo → texto: {"Nombre": "Ximena"}', additionalProperties: { type: 'string' } },
      colores: { type: 'object', description: 'Color → color: {"#b3124c": "#1d3557"}', additionalProperties: { type: 'string' } },
      piezas: { type: 'array', minItems: 1, maxItems: JUEGO_MAX, items: { type: 'object' }, description: 'Un juego: en orden, cada una con plantilla (o medida), textos, colores, nombre, operaciones y, en una de ruta, via y ajustes' },
      columnas: { type: 'integer', minimum: 1, maximum: 12, description: 'Con «piezas»: de a cuántas van por fila. En una ruta, la carretera da la vuelta sola; si adentro hay piezas sin camino («col-letrero» al centro), las rodea. «col-marco-foto» recibe sola la parte del marco que le toca: pide un rectángulo completo' },
      via: cadena('En una plantilla de ruta, por dónde va la carretera', { enum: Object.keys(VIAS) }),
      ajustes: { type: 'object', description: 'Opciones de «col-ruta-viaje» y «col-ruta-foto» (tema «viaje») o de «col-marco-foto» (tema «marco_de_juego»): {"paisaje": "puna", "clima": "lluvia"}', additionalProperties: { type: 'string' } },
      nombre: cadena('Cómo se va a llamar', { maxLength: 80 }), operaciones: { type: 'array', items: { type: 'object' }, description: 'Como en «cambiar»' },
    }),
    async usar(m, a) {
      const list = await armar(a, m);
      const nota = await m.abrir(list, ['textos', 'colores', 'nombre', 'operaciones', 'piezas', 'via', 'ajustes'].some((k) => a[k] !== undefined));
      const d = m.abierta() ?? list[0];
      return { datos: { ...piezasDe(m), ...resumen(d, (l) => m.aspecto(l)), revision: avisos(revisar(d, m)), ...(nota ? { nota } : {}) } };
    },
  },
  {
    nombre: 'leer', titulo: 'Leer el diseño abierto', lee: true,
    descripcion: 'Qué tiene la pieza abierta: medida, fondo, colores, textos y capas de abajo hacia arriba, con su id. Da la «version» que pide «cambiar». Un dibujo de muchas capas sale como un grupo.',
    entrada: objeto({ ...PIEZA, capas: { type: 'array', items: { type: 'string' }, maxItems: 100, description: 'Solo estas capas o grupos (por id), con todos sus campos' } }),
    usar(m, a) {
      const d = pieza(m, a, { mostrar: false }), asp = (l: Design['layers'][number]) => m.aspecto(l);
      if (a.capas === undefined) return { datos: { ...piezasDe(m), ...resumen(d, asp) } };
      if (!Array.isArray(a.capas) || !a.capas.length || a.capas.length > 100) return falla('«capas» es una lista de 1 a 100 ids.', 'capas');
      const ids = new Set(a.capas), list = d.layers.filter((l) => ids.has(l.id) || ids.has(l.group));
      if (!list.length) falla('Ninguna capa tiene esos ids.', 'capas');
      return { datos: { version: version(d), capas: list.slice(0, 150).map((l) => capaDe(d, l, asp)), aviso: DATOS } };
    },
  },
  {
    nombre: 'cambiar', titulo: 'Cambiar el diseño abierto', lee: false,
    descripcion: `Hace varias operaciones a la vez sobre la pieza abierta: ${Object.keys(OPERACIONES).join(', ')}. Son todas o ninguna: si una falla, no cambia nada y dice qué corregir. Pide la «version» de la última lectura o cambio. Ejemplo: {"version": "…", "operaciones": [{"hacer": "editar", "capa": "Nombre", "cambios": {"text": "Ximena"}}]}. El detalle, en «opciones» con el tema «operaciones».`,
    entrada: objeto({
      ...PIEZA, version: cadena('La que dio «leer», «abrir» o el último «cambiar»'),
      operaciones: { type: 'array', minItems: 1, maxItems: 80, items: { type: 'object', properties: { hacer: { type: 'string', enum: Object.keys(OPERACIONES) } }, required: ['hacer'] } },
    }, ['version', 'operaciones']),
    async usar(m, a) {
      const d = pieza(m, a), asp = (l: Design['layers'][number]) => m.aspecto(l);
      const alDia = (x: Design | undefined) => { if (!x || x.id !== d.id || a.version !== version(x)) falla('El diseño cambió desde que lo leíste, o leíste otra pieza y falta «pieza». Vuelve a leerlo.', 'version', x ? 'usa «leer»' : undefined); };
      alDia(d);
      const unida = m.piezas().length > 1 && d.layers.some((l) => l.link), ajusta = esConfigurar(a.operaciones, unida), next = await cambiar(d, a.operaciones, { mesa: m, unida }), otras = ajusta ? lasDemas(m, d, next, a.operaciones as Obj[]) : [];
      // traer un dibujo toma tiempo: la persona pudo cambiar algo mientras tanto
      alDia(m.abierta());
      const fija = ajusta ? undefined : gemelaFija(d, next, m.piezas());
      if (fija) falla(`«${fija.name.slice(0, 40)}» también está en otra pieza del proyecto, y ahí la persona le puso candado. Para tocar solo esta, primero «editar» con solo_esta_pieza: true, en una llamada aparte.`, 'capa');
      const eran = new Set(d.layers.map((l) => l.id)), antes = new Map(m.piezas().map((x) => [x.id, version(sinMarcas(x))])), n = (a.operaciones as unknown[]).length;
      await m.aplicar(next, n === 1 ? '1 cambio' : `${n} cambios`, otras);
      const queda = m.abierta()!, cambiaron = m.piezas().filter((x) => x.id !== queda.id && antes.get(x.id) !== version(sinMarcas(x)));
      const nuevas = { ...queda, layers: queda.layers.filter((l) => !eran.has(l.id)) };
      return { datos: {
        version: version(queda), ...(nuevas.layers.length ? { capas_nuevas: capasDe(nuevas, asp).capas } : {}),
        ...(cambiaron.length ? { cambiaron_otras_piezas: cambiaron.map((x) => pieceLabel(x)), nota: 'Lo común a todas cambia en todas. Para cambiar solo esta, usa solo_esta_pieza: true.' }
          : unida && !JSON.stringify(a.operaciones).includes('solo_esta_pieza') ? { nota: 'Cambió solo esta pieza: lo que tocaste es propio de ella. Para las otras, repite con «pieza».' } : {}),
        revision: avisos(revisar(queda, m)),
      } };
    },
  },
  {
    nombre: 'revisar', titulo: 'Revisar antes de hacerlo', lee: true,
    descripcion: 'Busca problemas: letra que no se lee, textos fuera de lo que se ve, colores que se pierden, demasiados colores para vinil, huecos sin foto. No ve el equilibrio ni el gusto: para eso, «ver».',
    entrada: objeto(PIEZA),
    usar(m, a) {
      const d = pieza(m, a, { mostrar: false }), list = revisar(d, m), t = TECHS[techOf(d)];
      return { datos: { pieza: pieceLabel(d), medida: d.shape, ...(areaOf(d.shape) ? { tecnica: t.label } : {}), revision: avisos(list), listo: !list.some((i) => i.level === 'stop'), ...(list.length ? {} : { nota: 'Sin problemas de medida. Míralo con «ver» antes de darlo por bueno.' }) } };
    },
  },
  {
    nombre: 'ver', titulo: 'Ver la pieza', lee: true,
    descripcion: 'Muestra la pieza o, con juego: true, todas juntas como van a quedar. Con guías (por defecto) se ve qué parte de un botón se dobla hacia atrás, en velo claro, y la zona segura, en línea roja. Míralo siempre antes de terminar.',
    entrada: objeto({ ...PIEZA, ...JUEGO, juego: { type: 'boolean', description: 'true: todas las piezas, en su lugar' }, guias: { type: 'boolean', description: 'false: como queda, sin líneas' }, ancho: { type: 'integer', minimum: 200, maximum: 1200, description: 'Píxeles. 700 si no se dice' } }),
    async usar(m, a) {
      if (a.guias !== undefined && typeof a.guias !== 'boolean') falla('«guias» es true o false.', 'guias');
      const ancho = a.ancho === undefined ? 700 : a.ancho;
      if (typeof ancho !== 'number' || !Number.isInteger(ancho) || ancho < 200 || ancho > 1200) return falla(`«ancho» no puede ser ${corto(ancho)}.`, 'ancho', 'de 200 a 1200');
      if (a.juego !== undefined && typeof a.juego !== 'boolean') falla('«juego» es true o false.', 'juego');
      const juego = juegoDe(a);
      if (a.juego && m.piezas().length < 2) falla('Solo hay una pieza abierta.', 'juego');
      if (a.juego) {
        const vista = await m.ver({ guias: false, ancho, juego });
        return { datos: { ...piezasDe(m), ...(vista.nota ? { nota: vista.nota } : {}) }, vista };
      }
      const d = pieza(m, a), vista = await m.ver({ guias: a.guias !== false, ancho });
      return { datos: { pieza: pieceLabel(d), version: version(d), medida: d.shape, ...(vista.nota ? { nota: vista.nota } : {}) }, vista };
    },
  },
  {
    nombre: 'compartir', titulo: 'Enlace para abrirlo en el editor', lee: true,
    descripcion: 'Da un enlace que lleva el diseño adentro: quien lo abre lo ve antes de guardarlo. Las fotos no viajan: queda su hueco. En un proyecto van todas las piezas. Si no caben en un enlace, o si dices la «superficie», en la computadora queda un archivo .qillqa para abrir en el editor.',
    entrada: objeto({ ...PIEZA, ...JUEGO, solo_esta_pieza: { type: 'boolean', description: 'En un proyecto, solo la abierta' } }),
    async usar(m, a) {
      if (a.solo_esta_pieza !== undefined && typeof a.solo_esta_pieza !== 'boolean') falla('«solo_esta_pieza» es true o false.', 'solo_esta_pieza');
      const d = pieza(m, a, { mostrar: false }), list = a.solo_esta_pieza ? [d] : m.piezas(), code = await encodeDesigns(list), enlace = shareLink(code, m.base);
      const nota = hasPhotos(list) ? { nota: 'Las fotos no van en el enlace: quien lo abra pone las suyas.' } : {};
      const juego = juegoDe(a), pesa = enlace.length > LINK_MAX;
      if (m.archivo && !a.solo_esta_pieza && list.length > 1 && (pesa || juego.superficie)) return { datos: { archivo: await m.archivo(juego), piezas: list.length, ...(pesa ? {} : { enlace }), como: 'Se abre en el editor con «Más» → «Abrir código o archivo…». Trae las piezas en un proyecto y, en «Grupo», ya puestas en su lugar.', ...(hasPhotos(list) ? { nota: 'Las fotos que ya tenía van en el archivo como huecos: la persona pone las suyas.' } : {}) } };
      if (!pesa) return { datos: { enlace, piezas: list.length, ...nota } };
      return { datos: { piezas: list.length, enlace_muy_largo: enlace.length, codigo: shareText(code), como: 'El dibujo pesa mucho para un enlace: guarda «codigo» en un archivo .txt y ábrelo en el editor con «Más» → «Abrir código o archivo…».', ...nota } };
    },
  },
];
const POR_NOMBRE = new Map(HERRAMIENTAS.map((h) => [h.nombre, h]));

/* ---------- la puerta de entrada ---------- */

export type Respuesta = { ok: true; datos: Obj; vista?: Vista } | { ok: false; errores: Falla[] };
const filas = new WeakMap<Mesa, Promise<unknown>>();

/** Usa una herramienta. Nunca tira: lo que salió mal vuelve como datos, porque un navegador puede no pasarle al agente el mensaje de un error. */
export function usar(m: Mesa, nombre: string, entrada: unknown = {}): Promise<Respuesta> {
  // de a una: dos cambios a la vez se pisarían
  const antes = filas.get(m) ?? Promise.resolve(), va = antes.then(() => una(m, nombre, entrada));
  filas.set(m, va);
  return va;
}
async function una(m: Mesa, nombre: string, entrada: unknown): Promise<Respuesta> {
  try {
    const h = POR_NOMBRE.get(nombre);
    if (!h) return { ok: false, errores: [{ problema: `No hay una herramienta ${corto(nombre)}.`, opciones: [...POR_NOMBRE.keys()].join(', ') }] };
    const a = entrada ?? {};
    if (!esObj(a)) return { ok: false, errores: [{ problema: 'La entrada tiene que ser un objeto.' }] };
    sano(a);
    if (JSON.stringify(a).length > ENTRADA_MAX) falla('Es demasiado grande: mándalo en partes.');
    soloClaves(a, Object.keys(h.entrada.properties as Obj), `«${nombre}»`);
    const falta = ((h.entrada.required ?? []) as string[]).find((k) => a[k] === undefined);
    if (falta) { const pide = (h.entrada.properties as Record<string, Obj>)[falta]; falla(`Falta «${falta}».`, falta, Array.isArray(pide.enum) ? pide.enum.join(', ') : (pide.description as string | undefined)); }
    return { ok: true, ...(await h.usar(m, a)) };
  } catch (e) {
    if (e instanceof Fallas) return { ok: false, errores: e.lista };
    // el detalle va a la consola: puede traer rutas o datos de la computadora
    console.error(e);
    return { ok: false, errores: [{ problema: 'Algo falló por dentro y no se cambió nada. Prueba con un cambio más chico.' }] };
  }
}
