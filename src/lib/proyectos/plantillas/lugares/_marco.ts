// La foto de una ciudad, con marco, que es de la técnica de ahí. Sale sin texto; si se escribe la «Frase», va en el travesaño de arriba y
// su borde, del color del fondo, tapa el adorno que queda debajo.
// El molde solo hace cuadrados de 50 mm: una foto horizontal son dos imanes de lado y una vertical, dos apilados, con un solo marco y
// una sola foto partida (`part`): al moverla o agrandarla en una mitad, la otra la sigue.
// Orden de las capas: adorno del marco, unión de la ciudad, filo, foto, frase. La foto va encima para que al
// tocarla se elija ella. La unión es la misma que en los dibujos; lo que cae donde sigue la foto queda tapado por ella.
import { text } from '../../../botones/templates/kit';
import { slot } from '../../../botones/templates/fotos/_comun';
import type { ImageLayer, TextLayer } from '../../../botones/model';
import type { Pt } from './_dibujo';

export type Pieza = 'sola' | 'izquierda' | 'derecha' | 'arriba' | 'abajo';
const LADO = 19.6, TECHO = -17.6, PISO = 12.05, FUERA = 29;

/** La foto entera, aunque de esta pieza solo se vea su parte. Baja hasta la línea del zócalo. */
export const foto = (p: Pieza): ImageLayer => {
  const l = slot(-LADO - (p === 'derecha' ? 50 : 0), TECHO - (p === 'abajo' ? 50 : 0), LADO + (p === 'izquierda' ? 50 : 0), PISO + (p === 'arriba' ? 50 : 0), { name: p === 'sola' ? 'Foto' : p === 'arriba' || p === 'abajo' ? 'Foto vertical' : 'Foto horizontal' });
  if (p !== 'sola') l.part = p === 'izquierda' ? [-25, 0] : p === 'derecha' ? [25, 0] : p === 'arriba' ? [0, -25] : [0, 25];
  return l;
};
/** El contorno de la foto, `k` mm más afuera. Donde sigue en la otra mitad, sale del imán. */
export const contornoFoto = (p: Pieza, k: number): Pt[][] => {
  const i = p === 'derecha' ? -FUERA : -LADO - k, d = p === 'izquierda' ? FUERA : LADO + k, t = TECHO - k, piso = p === 'arriba' ? FUERA : PISO;
  if (p === 'abajo') return [[[i, -FUERA], [i, piso]], [[d, -FUERA], [d, piso]]];
  const iz: Pt[] = p === 'derecha' ? [[i, t]] : [[i, piso], [i, t]], de: Pt[] = p === 'izquierda' ? [[d, t]] : [[d, t], [d, piso]];
  return [[...iz, ...de]];
};
/** Sitios para un adorno repetido cada 2,5 mm a `k` mm de la foto: `g` es hacia dónde avanza, del medio a los lados y hacia abajo. El
 *  paso entra justo en los 50 mm, así que la cuenta sigue en la otra mitad. Las esquinas van en diagonal. */
export const alrededor = (p: Pieza, k: number): { x: number; y: number; g: number; esquina?: true }[] => {
  const PASO = 2.5, out: ReturnType<typeof alrededor> = [], x = LADO + k, y = TECHO - k, i = p !== 'derecha', d = p !== 'izquierda';
  if (p !== 'abajo') for (let a = -28.75; a < FUERA; a += PASO) {
    if ((a < -LADO && i) || (a > LADO && d)) continue;
    out.push({ x: a, y, g: i && (p === 'izquierda' || a < 0) ? 180 : 0 });
  }
  for (const s of [...(i ? [-1] : []), ...(d ? [1] : [])]) {
    if (p !== 'abajo') out.push({ x: s * (x - 0.5), y: y + 0.5, g: s > 0 ? 45 : 135, esquina: true });
    for (let b = p === 'abajo' ? -28.75 : -16.25; b < (p === 'arriba' ? FUERA : PISO); b += PASO) out.push({ x: s * x, y: b, g: 90 });
  }
  return out;
};
/** Vacía: el marco se ve entero. Va en la mitad que tiene travesaño, o en la primera si son dos. */
export const frase = (p: Pieza, color: string, fondo: string): TextLayer[] => p === 'derecha' || p === 'abajo' ? []
  : [text('', { name: 'Frase', font: 'Bricolage Grotesque Variable', weight: 700, size: 2.9, color, spacing: 0.06, y: TECHO - 2.9, outline: 1.5, outlineColor: fondo, maxW: 32 })];
/** Nombre de la plantilla según la pieza. */
export const NOMBRE: Record<Pieza, string> = { sola: 'tu foto', izquierda: 'foto horizontal, izquierda', derecha: 'foto horizontal, derecha', arriba: 'foto vertical, arriba', abajo: 'foto vertical, abajo' };
