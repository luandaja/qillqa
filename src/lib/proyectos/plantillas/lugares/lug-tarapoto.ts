import { cerca, cielo, claro, fondoCerca, fondoLejos, lejos, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { dib, disco, linea, lugar } from './_lugar';

export default lugar({
  id: 'tarapoto', order: 22, nombre: 'Tarapoto', dato: 'Catarata de Ahuashiyacu', tono: 3,
  dibujo: () => [
    fondoLejos([[-20, -9], [-12, -14], [-5, -15.6], [6, -15.6], [13, -13], [20, -8]]),
    dib('Peña', cerca, poly([[-25, 0], [-18, -5], [-9, -11.6], [-3.4, -13], [-2.8, 6], [-25, 7]]), poly([[25, 0], [18, -4], [10, -10], [4.4, -13], [4, 6], [25, 7]])),
    dib('Caída', claro, poly([[-3, -15.6], [3.6, -15.6], [4.4, -8], [4, -2], [5.4, 5.6], [-4.2, 5.6], [-2.8, -2], [-3.2, -8]])),
    linea('Agua', lejos, 0.5, 'M-1.2 -14V-5M1.4 -12.6V-1M-0.8 -2V4M2.8 -8V2.6M2 2V5'),
    dib('Helechos', tierra, ...[[-9, 3, -1], [-14, 0, -1], [10, 3.4, 1], [15.4, 0.4, 1]].map(([x, y, s]) => [0, 1, 2, 3].map((i) => `M${x} ${y}Q${x + s * (1 + i * 1.4)} ${y - 6 + i} ${x + s * (4.6 + i * 0.6)} ${y - 4.4 + i * 2}Q${x + s * (1.4 + i)} ${y - 4 + i} ${x} ${y}Z`).join(''))),
    fondoCerca([[-19, 4.4], [-10, 5], [10, 5], [19, 4.4]], { fill: tierra }),
    dib('Poza', cielo, disco(0.6, 6.6, 12, 1.9)),
    dib('Espuma', claro, disco(0.6, 5.8, 6.4, 1)),
  ],
});
