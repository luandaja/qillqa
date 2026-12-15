import { cerca, claro, fondoCerca, fondoLejos, lejos, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { caja, calado, dib, linea, lugar } from './_lugar';

const CASAS = [[-11, 3.4], [0.4, 3], [11.4, 3.6]] as const;
export default lugar({
  id: 'chachapoyas', order: 23, nombre: 'Chachapoyas', dato: 'Kuélap, Amazonas', tono: 0,
  dibujo: () => [
    fondoLejos([[-20, -5], [-13, -8], [-4, -5], [5, -9], [14, -6], [20, -7]]),
    // casas redondas y la muralla con su entrada angosta
    dib('Casas', claro, ...CASAS.map(([x, w]) => caja(x - w, -9, 2 * w, 5))),
    dib('Techos', tierra, ...CASAS.map(([x, w]) => poly([[x - w - 1.2, -8.6], [x, -16], [x + w + 1.2, -8.6]]))),
    calado('Muralla', cerca, poly([[-21, 6], [-19.6, -4.4], [19.6, -4.4], [21, 6]]), poly([[-2.6, 6], [-0.9, -4.4], [0.9, -4.4], [2.6, 6]])),
    dib('Entrada', tierra, poly([[-2.6, 6], [-0.9, -4.4], [0.9, -4.4], [2.6, 6]])),
    linea('Hiladas', lejos, 0.4, ...[-2.4, -0.4, 1.6, 3.6].map((y) => `M-20 ${y}H-2.6M2.6 ${y}H20`)),
    dib('Rombos', claro, ...[-15, -12, -9, -6, 6, 9, 12, 15].map((x) => poly([[x - 1.1, -1.4], [x, -2.5], [x + 1.1, -1.4], [x, -0.3]]))),
    fondoCerca([[-20, 5], [-8, 6.6], [8, 6.6], [20, 5]]),
  ],
});
