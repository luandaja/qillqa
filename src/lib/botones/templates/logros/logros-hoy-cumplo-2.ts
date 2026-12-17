import { boton, cada, text, type Layer } from '../../../proyectos/plantillas/_taller/_b';
import { CURVE_K } from '../../model';
// la frase da vueltas y se achica hasta la edad: medias vueltas que se empalman, cada una con sus frases enteras. La letra se
// acomoda al largo de su media vuelta, así se cambian una por una sin que se salgan ni se monten
const R0 = 24.7, Q = 0.86, radio = (k: number) => R0 * Q ** k;
let c = 0; const CENTRO = cada(6, (k) => (k ? (c += (k % 2 ? 1 : -1) * (radio(k - 1) - radio(k))) : c));
const vueltas = cada(6, (k): Layer => { const R = radio(k), abajo = k % 2;
  return text('hoy cumplo hoy cumplo', { name: `Media vuelta ${k + 1}`, font: 'Space Grotesk Variable', weight: 700, size: R * 0.262, color: '#211430', curve: CURVE_K / R, x: CENTRO[k], y: abajo ? R : -R, rot: abajo ? 180 : 0, maxW: Math.round(Math.PI * R * 9.75) / 10 }); });
export default { order: 1, id: 'logros-hoy-cumplo-2', name: 'Hoy cumplo, en espiral', style: 'Tipográfico', occasion: 'Cumpleaños',
  make: (s: any) => boton(s, '#ffcd2b', () => [ ...vueltas.map((l) => ({ ...l })), text('30', { name: 'Edad', font: 'Abril Fatface', size: 14, color: '#d62f1f', x: 2, y: 0.4, maxW: 15 }) ]) };
