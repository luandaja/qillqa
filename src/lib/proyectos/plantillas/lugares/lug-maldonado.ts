import { cielo, claro, fondoCerca, fondoLejos, onda, tierra } from '../_coleccion';
import { caja, dib, linea, lugar, raya } from './_lugar';

export default lugar({
  id: 'maldonado', order: 25, nombre: 'Puerto Maldonado', dato: 'Puente Continental', tono: 1,
  dibujo: () => [
    fondoLejos(onda(-25, 25, 60, (t) => -1 - 3.6 * Math.abs(Math.sin(7 * Math.PI * t)) ** 0.5 * Math.sin(Math.PI * t) ** 0.4)),
    dib('Río', cielo, caja(-32, 1.8, 64, 8)),
    dib('Reflejo', claro, raya(-5, 4, 10, 0.6), raya(5, 5.6, 8, 0.6)),
    linea('Cables', tierra, 0.5, 'M-32 -3.6Q-18 -6 -11 -15.4Q0 5.4 11 -15.4Q18 -6 32 -3.6', ...[-8, -5.4, -2.7, 0, 2.7, 5.4, 8].map((x) => `M${x} ${(-5 - 10.4 * (Math.abs(x) / 11) ** 2).toFixed(2)}V0`), ...[-19, -16, -13.4, 13.4, 16, 19].map((x) => `M${x} ${(-15.4 + (Math.abs(x) - 11) * 1.12).toFixed(2)}V0`)),
    dib('Torres', claro, ...[-11, 11].map((x) => `${caja(x - 1.9, -16.4, 1.2, 23)}${caja(x + 0.7, -16.4, 1.2, 23)}${raya(x, -15, 2.6, 1)}${raya(x, -8, 2.6, 1)}`)),
    dib('Tablero', tierra, caja(-32, -0.8, 64, 1.7)),
    fondoCerca([[-19, 5], [-13, 8.7], [13, 8.7], [19, 5]]),
  ],
});
