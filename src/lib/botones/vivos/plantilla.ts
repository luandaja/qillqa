// Lo que usa una plantilla para declarar un dato vivo. Sale también por `templates/kit`.
import { newShape, newText, type ShapeLayer, type TextLayer } from '../model';
import type { EstiloId } from './letras';
import type { Ancla, Calculada, DatosRuta, DibujoRuta, VivoDato } from './tipos';
import { valoresRuta } from './ruta';

export interface OpcionesRuta {
  de: string; a: string;
  /** Una ruta ya traída (ver `ejemplos.ts`). Sin ella, la genérica: sin km ni altura hasta que se calculen o se escriban. */
  calculada?: Calculada;
  km?: number; altura?: number;
  /** Si el diseño lleva dos rutas, una clave para cada una. */
  clave?: string;
}
/**
 * Una ruta: `linea` es el dibujo y `texto` cada dato. Con otro origen y destino, todo cambia junto.
 *
 *   const r = ruta({ de: 'Cusco', a: 'Quillabamba', calculada: CUSCO_QUILLABAMBA });
 *   layers: [r.linea('perfil', 560, 62, { stroke: 5, strokeColor: B }), r.texto('{origen}', { en: 'inicio', size: 33 }), r.texto('{altura} m', { en: 'cima' })]
 */
export function ruta({ de, a, calculada, km, altura, clave = 'ruta' }: OpcionesRuta) {
  const datos: DatosRuta = { modo: calculada ? 'calculada' : 'generica', de: { name: de }, a: { name: a }, ...(km !== undefined ? { km } : {}), ...(altura !== undefined ? { altura } : {}), ...(calculada ? { calculada } : {}) };
  const values = valoresRuta(datos);
  return {
    /** El camino, en una caja de `w × h` mm: desde arriba (`planta`) o en subidas y bajadas (`perfil`). `stroke` es su grosor. */
    linea: (dibujo: DibujoRuta, w: number, h: number, { puntas, ...o }: Partial<ShapeLayer> & { puntas?: boolean } = {}): ShapeLayer => ({
      ...newShape('rect', w), name: 'Ruta', w, h, filled: false, stroke: 3, strokeColor: '#18211d', drawing: { d: 'M0 0h0.1', box: [w, h] }, ...o,
      vivo: { tipo: 'ruta', clave, dibujo, ...(puntas ? { puntas } : {}), datos: structuredClone(datos) },
    }),
    /** Un texto con `{origen}`, `{destino}`, `{km}` o `{altura}`. `en`: junto a qué punto va si el dibujo cambia. */
    texto: (forma: string, { en, mayus, ...o }: Partial<TextLayer> & { en?: Ancla; mayus?: boolean } = {}): TextLayer => {
      let gap = false;
      const said = forma.replace(/\{([\w-]+)\}/g, (_w, k: string) => { if (values[k] === undefined) gap = true; return values[k] ?? ''; }), text = mayus ? said.toLocaleUpperCase('es') : said;
      const vivo: VivoDato = { tipo: 'dato', de: clave, forma, text, ...(mayus ? { mayus } : {}), ...(en ? { en } : {}), ...(gap ? { falta: true } : {}) };
      return { ...newText(text), name: text, ...o, ...(gap ? { hidden: true } : {}), vivo };
    },
  };
}

export interface OpcionesLetra {
  /** Lo que se lee junto al campo: «Iniciales». */
  rotulo: string;
  /** Una por palabra del diseño. Sin ella, sale del rótulo. */
  clave?: string;
  /** Cuánto sitio tiene, en casillas (bordado, tejido) o en alturas de la x (cursiva). */
  caja: [number, number];
  /** Lo que mide una casilla, en mm. */
  paso: number;
  x?: number; y?: number; aire?: number;
}
/**
 * Una palabra que se dibuja sola: la persona la escribe como cualquier texto. Cada capa es una parte del mismo dibujo, y van agrupadas.
 *
 *   ...letra('cruz-iniciales', 'E + Y', { rotulo: 'Iniciales', caja: [43, 24], paso: 1.16, y: -2.6 }, [
 *     ['abajo', { name: 'Monograma, puntada de abajo', stroke: 0.5, strokeColor: '#8f1720' }], ['encima', { … }]])
 */
export function letra(estilo: EstiloId, text: string, { rotulo, caja, paso, x = 0, y = 0, aire, clave = rotulo.normalize('NFD').replace(/[^\w]+/g, '').toLowerCase() }: OpcionesLetra, capas: readonly (readonly [parte: string, o: Partial<ShapeLayer>])[]): ShapeLayer[] {
  return capas.map(([parte, o], i) => ({
    ...newShape('rect', 1), name: rotulo, x, y, w: Math.round(caja[0] * paso * 1e4) / 1e4, h: Math.round(caja[1] * paso * 1e4) / 1e4, filled: !o.stroke, drawing: { d: 'M0 0h0.1', box: [1, 1] as [number, number] }, ...(capas.length > 1 ? { group: clave } : {}), ...o,
    vivo: { tipo: 'letra', clave, rotulo, estilo, parte, text, caja, ...(aire !== undefined ? { aire } : {}), ...(i ? {} : { primera: true as const }) },
  }));
}

/**
 * Un QR de `lado` mm, con su zona de silencio incluida; `fill` es su color. `{nombre}` toma el texto de la capa que lleve
 * `dato: 'nombre'`: al cambiar el nombre, cambia el código. Necesita detrás un color liso y claro: el de la pieza o su `fondo`.
 *
 *   text('Amaru', { dato: 'nombre' }), qr('{nombre}, primera Navidad, 2026', 24, { fill: '#b3121f' })
 */
export const qr = (dice: string, lado: number, { fondo, ...o }: Partial<ShapeLayer> & { fondo?: string } = {}): ShapeLayer => ({
  ...newShape('rect', lado), name: 'QR', w: lado, h: lado, fill: '#18211d', drawing: { d: 'M0 0h0.1', box: [1, 1], holes: true, ...(fondo ? { fondo } : {}) }, ...o, vivo: { tipo: 'qr', text: dice },
});
