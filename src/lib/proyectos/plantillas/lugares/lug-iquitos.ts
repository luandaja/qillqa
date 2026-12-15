import { cerca, cielo, claro, fondoCerca, fondoLejos, onda, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { caja, dib, linea, lugar, raya } from './_lugar';

const CASAS = [[-11, 5.4, 4.6], [8.6, 6, 5.4]] as const;
export default lugar({
  id: 'iquitos', order: 20, nombre: 'Iquitos', dato: 'Río Amazonas, 105 m', tono: 3,
  dibujo: () => [
    fondoLejos(onda(-25, 25, 60, (t) => -1 - (5 + 3 * Math.sin(9 * t)) * Math.abs(Math.sin(6 * Math.PI * t)) ** 0.5 * Math.sin(Math.PI * t) ** 0.4)),
    dib('Río', cielo, caja(-32, 1.4, 64, 8)),
    // palafitos de Belén
    linea('Pilotes', tierra, 0.6, ...CASAS.flatMap(([x, w]) => [-0.8, -0.3, 0.3, 0.8].map((k) => `M${x + k * w} -0.4V6.6`))),
    dib('Casas', claro, ...CASAS.map(([x, w, h]) => caja(x - w, -0.4 - h, 2 * w, h))),
    dib('Techos', cerca, ...CASAS.map(([x, w, h]) => poly([[x - w - 1.4, -0.2 - h], [x - w * 0.5, -5.4 - h], [x + w * 0.5, -5.4 - h], [x + w + 1.4, -0.2 - h]]))),
    dib('Vanos', tierra, ...CASAS.map(([x, , h]) => caja(x - 2.6, -0.4 - h + 1.2, 1.8, h - 1.2) + caja(x + 0.8, -0.4 - h + 1.4, 2, 1.6)), ...CASAS.map(([x, w]) => raya(x, -0.6, 2 * w + 2, 0.8))),
    fondoCerca(onda(-25, 25, 30, (t) => 4 + 3.4 * Math.sin(Math.PI * t) ** 0.6)),
    dib('Canoa', claro, 'M2 4.4Q10 6.6 18 4.2Q16 7.4 10 7.4Q4 7.4 2 4.4Z'),
  ],
});
