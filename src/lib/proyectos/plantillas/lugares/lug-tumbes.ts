import { cerca, cielo, claro, fondoCerca, fondoLejos, onda, tierra } from '../_coleccion';
import { dib, disco, linea, lugar, raya } from './_lugar';

export default lugar({
  id: 'tumbes', order: 26, nombre: 'Tumbes', dato: 'Manglares, 6 m', tono: 3,
  dibujo: () => [
    fondoLejos([]),
    dib('Sol', claro, disco(-14, -8, 4.2)),
    dib('Reflejo', cielo, raya(-14, 0.8, 10), raya(-16, 2.6, 6), raya(16, 3, 8)),
    linea('Raíces', tierra, 0.95, ...[-9, -6, -3, 3, 6, 9].map((k) => `M5 ${-5 + Math.abs(k) * 0.16}Q${5 + k * 0.95} ${-4.4} ${5 + k} 5.6`), 'M5 -11V5.6M-0.4 -2.4Q-5.6 -2 -6.4 5.6M10.4 -2.4Q15.6 -2 16.4 5.6'),
    dib('Copa', cerca, ...[[5, -11.6, 10, 4.2], [-3, -8.6, 6.4, 3.2], [13.4, -8.8, 6.6, 3.2], [5, -7.6, 9, 2.8], [1, -14, 5, 2.6], [10, -13.6, 5, 2.6]].map(([x, y, a, b]) => disco(x, y, a, b))),
    fondoCerca(onda(-25, 25, 48, (t) => 4 + 0.8 * Math.sin(8 * Math.PI * t) + 1.2 * Math.sin(Math.PI * t))),
  ],
});
