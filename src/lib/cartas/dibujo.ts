// Lo que dibuja el plumón en una carta: la única puerta entre el diseño del interior y la capa «dibujar» del SVG.
// Los textos derechos se escriben con letra de un solo trazo (`lib/plumon`): el plumón pasa una vez por cada línea,
// no por los dos bordes de la letra. Lo demás (figuras, dibujos, texto en curva) sigue saliendo como contorno.
import type { Design, Layer, TextLayer } from '../botones/model';
import type { Point } from '../corte/trazo';
import { areaOf } from '../productos/superficies';
import { escribir, escribirEn } from '../plumon/fuente';
import { girar } from '../plumon/geometria';
import { FUENTES } from '../plumon/letras';
import { dDe } from '../plumon/svg';
import type { Trazo } from '../plumon/tipos';

const n = (v: number) => String(Math.round(v * 100) / 100);
export const lazosAD = (loops: Point[][]) => loops.map((l) => `M${l.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`);

/** Alto de la mayúscula frente al tamaño de la letra en el editor (las de qillqa rondan el 70 %). */
const MAYUSCULA = 0.7;
/** Letras de mano en el editor → la cursiva de un trazo; las demás, el rótulo técnico. */
const A_MANO = /pacifico|caveat|permanent marker|shrikhand|dancing|satisfy|script/i;

const visible = (l: Layer) => !l.hidden && l.opacity > 0;
/** Un texto que el plumón puede escribir: derecho (la curva no tiene trazo propio todavía) y con algo escrito. */
export const escribible = (l: Layer): l is TextLayer => l.type === 'text' && visible(l) && !l.curve && l.text.trim() !== '';

/** Un texto del editor en trazos de un solo pase, en mm con el origen arriba a la izquierda de una cara de `w × h`. */
export function trazosDeTexto(l: TextLayer, w: number, h: number): Trazo[] {
  const fuente = FUENTES[A_MANO.test(l.font) ? 'hershey-script' : 'rotulo'];
  const alinear = l.align === 'left' ? 'izquierda' : l.align === 'right' ? 'derecha' : 'centro';
  let alto = l.size * MAYUSCULA;
  // como en el editor: si no cabe en su ancho, la letra se achica
  if (l.maxW) { const ancho = escribir(l.text, fuente, { alto, alinear }).ancho; if (ancho > l.maxW) alto *= l.maxW / ancho; }
  const centro: [number, number] = [w / 2 + l.x, h / 2 + l.y];
  const { trazos } = escribirEn(l.text, fuente, centro, { alto, alinear, ancla: 'centro' });
  return l.rot ? girar(trazos, l.rot, centro) : trazos;
}

/**
 * Los trazos del plumón para la cara `d`, en mm con el origen arriba a la izquierda de la cara.
 * `contorno` devuelve el contorno de lo que se ve (lo da quien tiene lienzo: el navegador o las pruebas).
 */
export function dibujoDe(d: Design | undefined, contorno: (d: Design) => Point[][]): string[] {
  if (!d || !d.layers.some(visible)) return [];
  const zone = areaOf(d.shape)?.zone;
  if (!zone) return lazosAD(contorno(d));
  const escritos = d.layers.filter(escribible);
  const resto = d.layers.filter((l) => !escritos.includes(l as TextLayer));
  const trazos = escritos.flatMap((l) => trazosDeTexto(l, zone.w, zone.h)).map((t) => dDe(t));
  return resto.some(visible) ? [...trazos, ...lazosAD(contorno({ ...d, layers: resto }))] : trazos;
}
