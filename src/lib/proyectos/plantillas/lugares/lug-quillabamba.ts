import { cerca, claro, fondoCerca, fondoLejos, lejos, onda, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { arco, caja, cinta, dib, linea, lugar, simetrico } from './_lugar';

const FRUTOS = [[6.6, -5.4], [17.4, -0.6], [8.6, 3.6]] as const;
const fruto = ([x, y]: readonly [number, number]) => `M${x - 0.5} ${y - 5.2}h1V${y - 4.4}Q${x + 5.6} ${y - 1} ${x} ${y + 4.8}Q${x - 5.6} ${y - 1} ${x - 0.5} ${y - 4.4}Z`;
const hoja = (x: number, y: number, a: number) => { const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r), p = (u: number, v: number) => `${(x + u * c - v * s).toFixed(2)} ${(y + u * s + v * c).toFixed(2)}`; return `M${p(0, 0)}Q${p(4, -3)} ${p(9.5, 0)}Q${p(4, 3)} ${p(0, 0)}Z`; };
export default lugar({
  id: 'quillabamba', order: 6, nombre: 'Quillabamba', dato: 'Tierra del eterno verano', tono: 3,
  dibujo: () => [
    fondoLejos([[-19, -8], [-12, -12], [-4, -7], [2, -10], [9, -14], [17, -9], [21, -5]]),
    dib('Torre', claro, simetrico(-13, [[3, 5], [3, -4.4], [3.6, -4.4], [3.6, -5.4], [2.7, -5.4], [2.7, -8.8], [3.2, -8.8], [3.2, -9.6], [1.8, -9.6], [1.1, -11.2], [0.3, -11.6], [0.3, -13.2], [0, -13.2]]), caja(-10.2, 0, 9, 5)),
    dib('Vanos', tierra, arco(-13, -5.9, 2.4, 2.5), arco(-13, 3.8, 2, 3.8), ...[-8.4, -5.9, -3.4].map((x) => arco(x, 3.8, 1.5, 2.6)), poly([[-10.2, 0], [-9.6, -1.6], [-1, -1.6], [-0.4, 0]])),
    fondoCerca(onda(-25, 25, 48, (t) => 4 - 1.6 * Math.abs(Math.sin(6 * Math.PI * t)) * Math.sin(Math.PI * t) ** 0.5)),
    // el cacao cuelga del tronco
    dib('Tronco', tierra, cinta([[13, -15.6, 1], [12.4, -11, 1.2], [12.8, -4, 1.4], [12, 3, 1.7], [12.4, 9, 2.3]])),
    dib('Hojas', cerca, hoja(12.8, -13, -172), hoja(13, -13.6, 14), hoja(12.6, -11, 152), hoja(12.8, -9.4, 20)),
    dib('Cacao', claro, ...FRUTOS.map(fruto)),
    linea('Surcos', lejos, 0.45, ...FRUTOS.map(([x, y]) => `M${x} ${y - 3.9}V${y + 4}M${x - 0.5} ${y - 3.7}Q${x - 2.5} ${y} ${x - 0.4} ${y + 3.9}M${x + 0.5} ${y - 3.7}Q${x + 2.5} ${y} ${x + 0.4} ${y + 3.9}`)),
  ],
});
