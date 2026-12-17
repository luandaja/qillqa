// El rocoto relleno para cortar en vinil, a dos tintas y visto de costado, como llega a la mesa de la picantería: el rocoto entero
// en rojo, con los surcos de sus lóbulos y la luz calados; el queso gratinado en blanco, que se derrama por la boca; la tapa con
// su pecíolo, puesta de medio lado encima, y el plato debajo, en blanco.
import { cada, curva, pincelada, pon, type Nodo, type Pt } from '../_taller/_b';
import { escala, tomatodoPlato } from './_plato';
import { PLATO } from './_rocoto-relleno';

const ROJO = '#c3242f', W = '#f8f8f6';
/** El cuerpo: la boca cortada arriba y los cuatro lóbulos que se juntan abajo. */
const CUERPO: Nodo[] = [
  [-16.6, -7.6], [-20.2, -1.6], [-21, 5.4], [-19.6, 12], [-16.4, 17.4], [-12.6, 20.6], [-8.6, 21.4], [-5.4, 20.2], [-2.4, 22], [1.6, 22.4], [5.4, 20.8], [8.4, 21.2],
  [11.6, 18.6], [14, 13.4], [15.2, 6], [14.4, -1.4], [11.6, -7.6], [6, -4.6], [-2.4, -3.6], [-10.6, -4.4],
];
/** Los surcos entre lóbulo y lóbulo, y la luz de la izquierda: calados, finos en las puntas. */
const SURCOS = [
  pincelada([[-11.6, -1.6, 0.4], [-14, 5, 1.1], [-13.4, 12, 1.2], [-10.4, 17.4, 0.9], [-8.8, 19.2, 0.4]]),
  pincelada([[-2.8, -0.4, 0.4], [-3.4, 6, 1.2], [-3, 13, 1.2], [-2.4, 18.6, 0.4]]),
  pincelada([[6.6, -1.2, 0.4], [8.4, 5, 1.1], [8.2, 12, 1.1], [6.4, 17.8, 0.4]]),
  pincelada([[-17.4, 1, 0.4], [-18.2, 5.4, 1.5], [-17.4, 10, 0.4]]),
  pincelada([[-15.8, 12.6, 0.4], [-14.6, 15.4, 1.1], [-13.2, 17, 0.4]]),
];
/** El queso: la tapa de queso sobre la boca y sus chorros por el costado. */
const QUESO: Nodo[] = [
  [-17.6, -8.2], [-14, -11.4], [-6, -12.8], [3, -12.4], [10.4, -10.6], [13, -7.6], [12, -5.4], [10.4, -4.8], [9.6, -1.2], [8, 0.6], [6.6, -1.2], [6.2, -3.6],
  [2, -2.8], [-1.6, -2.4], [-2.6, 1.6], [-3.8, 5.2], [-5.4, 4.6], [-6, 0.4], [-6.8, -2.6], [-10.8, -3.2], [-13, -2.6], [-13.6, 0.6], [-15.2, 1.6], [-16.4, -1.8], [-16.4, -5.4],
];
/** Del queso, calado: las burbujas del gratinado, sueltas. */
const QUESO_CALADO = ([[-12.2, -8.6, 1.1], [-7.4, -10.4, 0.9], [-9.6, -6.4, 0.8], [-3.6, -7.2, 1.3]] as const).map(([x, y, w]) => pincelada([[x - w * 0.5, y + 0.1, w], [x + w * 0.5, y - 0.1, w]]));
/** La tapa con su pecíolo, puesta de medio lado encima del queso: un domo ancho con sus lóbulos y el tallo grueso. */
const G = -14, TX = 4.6, TY = -12.6;
const t = ([u, v]: Pt): Pt => { const a = (G * Math.PI) / 180; return [TX + u * Math.cos(a) - v * Math.sin(a), TY + u * Math.sin(a) + v * Math.cos(a)]; };
const va = (p: readonly (readonly [number, number, number])[]) => pincelada(p.map(([u, v, w]) => [...t([u, v]), w] as const));
const TAPA: Nodo[] = ([[-12, 2.6], [-11.6, -0.8], [-9.4, -3.6], [-5.6, -5.4], [-1.6, -6], [2.4, -6], [6.4, -5.2], [9.8, -3.4], [12, -0.6], [12.4, 2.6], [8, 3.8], [4, 3.2], [0, 4], [-4, 3.2], [-8, 3.8]] as Pt[]).map(t);
const TAPA_CALADO = [va([[-8.6, -1.4, 0.4], [-7.2, 0.6, 1], [-6.4, 2, 0.4]]), va([[-1.2, -2.6, 0.4], [-0.8, 0, 1.1], [-0.6, 1.8, 0.4]]), va([[6, -2.2, 0.4], [6.8, 0, 1], [7.2, 1.6, 0.4]])];
const CALIZ = cada(12, (i): Nodo => { const a = (i / 12) * Math.PI * 2, q = i % 2 ? 1.6 : 3; return t([1 + Math.cos(a) * q * 1.4, -5.8 + Math.sin(a) * q * 0.5]); });
const PECIOLO = va([[1, -5.8, 2.6], [1.6, -8.6, 2.2], [0.8, -11.4, 1.9], [-1.2, -13.4, 1.6], [-2.6, -13.8, 0.6]]);

export default tomatodoPlato(PLATO, {
  order: 59, base: '#9ec7c0', tinta: ROJO, frase: 'Pica, pero se repite', firma: 'Arequipa',
  dibujo: () => escala([
    // el plato hondo de costado: el labio y la sombra del borde calada
    pon('Plato', W, [curva(cada(36, (i): Nodo => { const a = (i / 36) * Math.PI * 2; return [Math.cos(a) * 30, 24 + Math.sin(a) * (a < Math.PI ? 9.2 : 6)]; })),
      pincelada(cada(13, (i) => { const a = Math.PI * (0.08 + (i / 12) * 0.84); return [Math.cos(a) * 26.6, 24 + Math.sin(a) * 6.2, i === 0 || i === 12 ? 0.4 : 1] as const; }))], { holes: true }),
    pon('Rocoto', ROJO, [curva(CUERPO), ...SURCOS], { holes: true }),
    pon('Queso gratinado', W, [curva(QUESO), ...QUESO_CALADO], { holes: true }),
    pon('Tapa', ROJO, [curva(TAPA), ...TAPA_CALADO], { holes: true }),
    pon('Pecíolo', ROJO, [curva(CALIZ), PECIOLO]),
  ], 1.14, 0, -2.4),
});
