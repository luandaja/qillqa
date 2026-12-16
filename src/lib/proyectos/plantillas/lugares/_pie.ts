// Qué es lo que se ve («Laguna Huacachina»), en chico, doblando una esquina de la ilustración. Es texto de verdad: se cambia en el editor.
import { text } from '../../../botones/templates/kit';
import { CURVE_K, type Layer, type TextLayer } from '../../../botones/model';
import { capa, n, trazo } from './_dibujo';

/** Esquina que rodea. Arriba la letra mira hacia afuera; abajo, hacia adentro, para que siempre se lea de corrido. */
export type Esquina = 'arriba-izquierda' | 'arriba-derecha' | 'abajo-izquierda' | 'abajo-derecha';
export interface Pie {
  esquina?: Esquina;
  /** Cuánto se corre por el borde, en mm: menos = hacia el comienzo de la lectura. */
  corre?: number;
  /** Del corte (±25) al centro de las letras. */
  entra?: number;
  /** Radio con que dobla. */
  radio?: number;
  /** Cantonera: la esquina entera de un color, del sangrado hacia adentro, cuando el dibujo no deja fondo liso. */
  cantonera?: string;
  /** Filo del lado de adentro de la cantonera. */
  filo?: string;
  letra?: Partial<TextLayer>;
}

/** Largo aproximado de un texto en la letra del pie, en mm. */
const largoDe = (l: TextLayer) => [...l.text].reduce((a, c) => a + (/[ iíljtfrI.,’']/.test(c) ? 0.34 : /[mwMW]/.test(c) ? 0.88 : /[A-ZÁÉÍÓÚÑ]/.test(c) ? 0.68 : 0.57), 0) * l.size + l.text.length * l.spacing;

export const pie = (t: string, color: string, { esquina = 'arriba-izquierda', corre = 0, entra = 2.9, radio = 6.2, cantonera, filo, letra = {} }: Pie = {}): Layer[] => {
  const abajo = esquina.startsWith('abajo'), izq = esquina.endsWith('izquierda'), k = 25 - entra - radio, sx = izq ? -1 : 1, sy = abajo ? 1 : -1, q = Math.SQRT1_2 * radio;
  const l = text(t, { name: 'Qué es', font: 'Bricolage Grotesque Variable', weight: 700, size: 2.2, color, spacing: 0.08, rot: izq !== abajo ? -45 : 45, curve: ((abajo ? -1 : 1) * CURVE_K) / radio, corner: corre, x: sx * (k + q), y: sy * (k + q), ...letra });
  if (!cantonera) return [l];
  // de la esquina para cada lado: medio cuarto de vuelta ya gastado, lo que sobra va recto
  const medio = largoDe(l) / 2 + 1.7 - (Math.PI / 4) * radio, dentro = 25 - entra * 2 + 0.5, r = Math.max(1, dentro - k);
  // la lectura empieza por el costado si la esquina es izquierda, y por arriba (o abajo) si es derecha
  const costado = k - Math.max(0, medio + (izq ? -corre : corre)), plano = k - Math.max(0, medio + (izq ? corre : -corre));
  const p = (x: number, y: number) => `${n(sx * x)} ${n(sy * y)}`, interior = `${p(plano, dentro)}L${p(k, dentro)}A${n(r)} ${n(r)} 0 0 ${sx * sy > 0 ? 0 : 1} ${p(dentro, k)}L${p(dentro, costado)}`;
  return [
    capa('Cantonera', cantonera, `M${p(plano, 28)}L${interior}L${p(28, costado)}L${p(28, 28)}Z`),
    ...(filo ? [trazo('Cantonera, filo', filo, 0.6, `M${p(plano, 28)}L${interior}L${p(28, costado)}`)] : []), l];
};
