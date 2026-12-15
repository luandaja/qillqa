import { cerca, cielo, claro, fondoCerca, fondoLejos, lejos, onda } from '../_coleccion';
import { dib, disco, linea, lugar, raya } from './_lugar';

/** Caballito de totora parado a secar: popa ancha abajo y proa en punta, doblada hacia un lado. */
const BOTES = [[-15.4, 0.86], [-6.6, 1.06], [2.6, 0.94]] as const;
const en = (x: number, k: number) => (a: number, b: number) => `${(x + a * k).toFixed(2)} ${(5 + b * k).toFixed(2)}`;
const bote = (x: number, k: number) => { const p = en(x, k); return `M${p(-3, 2)}Q${p(-4, -6)} ${p(-1.2, -12.6)}Q${p(0.8, -17.4)} ${p(5, -18.8)}Q${p(2.9, -15.6)} ${p(2.9, -11.6)}Q${p(3.9, -5)} ${p(3, 2)}Z`; };
const juncos = (x: number, k: number) => { const p = en(x, k); return `M${p(-1.2, 2)}Q${p(-1.8, -6)} ${p(0.4, -12.4)}M${p(1, 2)}Q${p(1.2, -6)} ${p(1.6, -12.6)}`; };
export default lugar({
  id: 'trujillo', order: 11, nombre: 'Trujillo', dato: 'Huanchaco, La Libertad', tono: 1,
  dibujo: () => [
    fondoLejos([]),
    dib('Sol', claro, disco(15.4, -10, 4)),
    dib('Olas', cielo, raya(14, 0.2, 13), raya(17, 1.9, 9), raya(-17, 1, 8), raya(-19, 2.8, 5)),
    dib('Caballitos', claro, ...BOTES.map(([x, k]) => bote(x, k))),
    linea('Juncos', lejos, 0.4, ...BOTES.map(([x, k]) => juncos(x, k))),
    dib('Amarres', cerca, ...BOTES.flatMap(([x, k]) => [[-1.6, 6.7], [-6, 6.1], [-10.4, 4.6]].map(([y, w]) => raya(x + (y < -8 ? 0.5 : 0) * k, 5 + y * k, w * k, 0.8)))),
    fondoCerca(onda(-25, 25, 30, (t) => 4 + 1.4 * Math.sin(2 * Math.PI * t))),
  ],
});
