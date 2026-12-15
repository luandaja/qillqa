import { cerca, claro, fondoCerca, fondoLejos, tierra } from '../_coleccion';
import { dib, linea, lugar } from './_lugar';

const torre = (x: number, w: number, y: number) => `M${x - w} 5L${x - w * 0.72} ${y + 4}Q${x - w * 0.36} ${y + 1} ${x - w * 0.1} ${y}L${x + w * 0.2} ${y + 0.5}Q${x + w * 0.4} ${y + 2} ${x + w * 0.72} ${y + 4}L${x + w} 5Z`;
export default lugar({
  id: 'huancayo', order: 16, nombre: 'Huancayo', dato: 'Torre Torre, Junín', tono: 5,
  dibujo: () => [
    fondoLejos([[-18, -6], [-8, -9], [6, -8], [17, -6]]),
    // las torres de tierra que dejó la lluvia
    dib('Torres', cerca, ...[[-17, 2.4, -5], [-12, 2.8, -11], [-6.6, 2.6, -8], [-1, 3.2, -15], [5, 2.8, -11], [10.4, 3, -13.6], [16, 2.5, -7]].map(([x, w, y]) => torre(x, w, y))),
    linea('Surcos', claro, 0.5, ...[[-12, -7], [-1, -10.6], [5, -7], [10.4, -9.4], [-6.6, -4], [16, -3]].map(([x, y]) => `M${x - 0.9} ${y}V3M${x + 0.9} ${y + 1.6}V3`)),
    fondoCerca([[-19, 4.4], [-10, 3], [0, 4], [10, 3], [19, 4.4]], { fill: tierra }),
  ],
});
