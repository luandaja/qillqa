// El escudo de la promo: un solo dibujo, a una tinta, para el botón y para el polo. Patio con arcos, campanario y el cerro detrás.
// Mide 42 × 50 (centro en el origen). Todo lo calado es hueco de verdad y ningún puente baja de 0,85.
import { cada, caja, curva, n, pon, type Layer, type Nodo } from './_b';
const F: Nodo[] = [[-20, -20.6, 1], [-10.6, -21.2], [0, -25, 1], [10.6, -21.2], [20, -20.6, 1], [20.9, -5], [19.6, 8], [12.6, 18.4], [0, 25, 1], [-12.6, 18.4], [-19.6, 8], [-20.9, -5]];
const anillo = (a: number, b: number) => [a, b].map((r) => curva(F.map(([x, y, e]): Nodo => { const k = 1 - r / 21, v = y * (1 - r / 24); return e ? [x * k, v, 1] : [x * k, v]; }))).join('');
const arcoP = (x: number, y: number, w: number, h: number) => `M${n(x - w / 2)} ${n(y)}V${n(y - h + w / 2)}A${n(w / 2)} ${n(w / 2)} 0 0 1 ${n(x + w / 2)} ${n(y - h + w / 2)}V${n(y)}Z`;
// el cerro: dos hombros con su nieve, cortado un milímetro antes del colegio
const CERRO = [ 'M-16.6 -4.4L-13.4 -8.6L-12 -7.6L-9 -12.6L-5.7 -9.4V-4.4Z', 'M5.7 -4.4V-11.6L9.6 -16.6L12.4 -12.4L13.5 -13.2L16.8 -7.4L16.7 -4.4Z' ];
const NIEVE = ['M-9 -11L-10.5 -8.4L-9.4 -8.9L-8.6 -7.7L-7.8 -8.8L-7 -8.2L-7.5 -9.6Z', 'M9.6 -14.8L7.4 -11.4L8.8 -12L9.8 -10.2L10.8 -11.6L11.9 -10.9Z'];
const COLEGIO = [ // torre con espadaña, dos alas con teja, galería alta y portales
  'M-4.7 -3.2V-12.4H-3.4V-15.6L0 -19.2L3.4 -15.6V-12.4H4.7V-3.2H15.9L17.2 -0.9V0.2H16V10.8H-16V0.2H-17.2V-0.9L-15.9 -3.2Z',
  arcoP(0, -11.4, 3.2, 4.4), caja(-3.4, -10.1, 6.8, 0.95), 'M0 -7.9A2.1 2.1 0 1 1 0 -3.7A2.1 2.1 0 1 1 0 -7.9Z',
  caja(-15.2, -0.2, 30.4, 0.95), ...cada(8, (i) => { const x = -13 + i * 3.714; return arcoP(x, 4.9, 1.9, 3); }), ...cada(6, (i) => { const x = -12.6 + i * 5.04; return Math.abs(x) < 3 ? '' : arcoP(x, 10.8, 3.5, 4.9); }), arcoP(0, 10.8, 4.6, 5.2) ];
const PATIO = [caja(-14, 12, 28, 1.2), caja(-11.4, 14.4, 22.8, 1.2), caja(-8.2, 16.8, 16.4, 1.2), caja(-4.6, 19.2, 9.2, 1.2)];
const BADAJO = 'M0 -14.2C0.9 -14.2 1 -13.2 1.1 -12.3H-1.1C-1 -13.2 -0.9 -14.2 0 -14.2Z', RELOJ = 'M-0.5 -7.1H0.5V-6.1L1.3 -5.6L0.7 -4.7L-0.5 -5.4Z';
export const escudo = (oro: string, k = 1, dx = 0, dy = 0, campo?: string): Layer[] => {
  const q = (nombre: string, color: string, d: string[], a = 1) => { const l = pon(nombre, color, d, { holes: true }) as any; return { ...l, w: 80 * k * a, h: 80 * k, x: dx, y: dy } as Layer; };
  return [ ...(campo ? [q('Esmalte', campo, [curva(F)])] : []), q('Filo del escudo', oro, [anillo(0, 1.5), anillo(2.6, 3.5)]), q('Cerro', oro, [...CERRO, ...NIEVE], 0.87), q('Colegio', oro, COLEGIO, 0.87), q('Campana y reloj', oro, [BADAJO, RELOJ], 0.87), q('Gradas del patio', oro, PATIO, 0.95) ]; };
