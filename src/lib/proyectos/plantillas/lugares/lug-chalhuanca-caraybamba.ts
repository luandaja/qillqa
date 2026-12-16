// Chalhuanca, turismo: los andenes de Caraybamba, en la quebrada de ese río: franjas angostas de muro de piedra que siguen la curva de
// las dos laderas y bajan en V hasta el agua. Cada andén es una dedada. La gente va chica y en fila, como en los abrigos.
import { bg, type Template } from '../../../botones/templates/kit';
import { PARED, pared, TAKU, type Dedada } from './_taku';
import type { Nodo } from './_dibujo';
import { pie } from './_pie';

const { granate, rojo, naranja, ocre, blanco, verde, musgo } = TAKU;

export default { order: 2, id: 'lug-chalhuanca-caraybamba', name: 'Chalhuanca, los andenes de Caraybamba', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const p = pared(PARED.gris, 23);
    p.fondo([[-10, -20, 18, 6, 1]], [[12, -29, 15, 2.2], [15.4, -29, 10, 1.4]], [[[-30, 14.6], [-12, 13.8], [6, 14.8], [30, 13.8]]]);
    const r = [ocre, verde, rojo, ocre, granate, verde, naranja], por = new Map<string, Dedada[]>(), echa = (c: string, d: Dedada) => { if (!por.has(c)) por.set(c, []); por.get(c)!.push(d); };
    // río: angosto al fondo, ancho al llegar; las dos laderas bajan hasta él
    const rio = (y: number) => 1.6 + Math.sin((y + 9) * 0.42) * 1.3, medio = (y: number) => 0.45 + (y + 9) * 0.075, ys = Array.from({ length: 13 }, (_, i) => -8.4 + i * 1.8);
    for (let i = 0; i < 9; i++) { const y = -9.4 + i * 2.62, z = Math.min(13, y + 4.6 - i * 0.16); echa(r[i % 7], [[[-29, y - 3.6 + i * 0.3], [-20, y - 1.6 + i * 0.2], [-11, y + 1.5], [rio(z) - medio(z) - 1.9, z]] as Nodo[], 1.95, 0.9]); }
    for (let i = 0; i < 9; i++) { const y = -10.2 + i * 2.62, z = Math.min(13, y + 4.4 - i * 0.12); echa(r[(i + 3) % 7], [[[29, y - 4.4 + i * 0.4], [21, y - 2.4 + i * 0.25], [12.6, y + 0.6], [rio(z) + medio(z) + 1.9, z]] as Nodo[], 1.95, 0.9]); }
    let k = 0; for (const [c, d] of por) p.dedadas(`Andenes ${++k}`, c, d, 0.14);
    p.mancha('Río Caraybamba', blanco, [[...ys.map((y): Nodo => [rio(y) - medio(y), y]), ...[...ys].reverse().map((y): Nodo => [rio(y) + medio(y), y])]], 0.1, 0.9);
    p.yemas('Árboles', musgo, [[-17.4, -11.6, 1.4], [-15.4, -12.8, 1.6], [-13.8, -11, 1.3], [20.6, -14.6, 1.4], [18.6, -13.6, 1.5], [16.8, -12, 1.2]]);
    p.gente('Gente', granate, [[-9, -8, 0.62, 1], [-5.2, -6, 0.62, 1, 'alza'], [12.2, -9.2, 0.62, -1], [8.2, -7.4, 0.62, -1]]);
    p.nombre(15.9, granate);
    return { bg: bg({ a: p.piedra }), layers: [...p.capas(), ...pie('Andenes de Caraybamba', granate, { corre: 8.8 })] };
  } } satisfies Template;
