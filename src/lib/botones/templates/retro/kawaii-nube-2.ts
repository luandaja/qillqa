import { boton, cada, curva, linea, text, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
// una sola línea: se enrula haciendo la nube y, sin levantar la mano, baja y subraya
const rizo = cada(150, (i): Nodo => { const t = i / 149, a = 0.62 - t * (Math.PI + 1.17), q = t * Math.PI * 2 * 10 + 6.1, A = 20.8, B = 13.4, g = 4.1 + 0.6 * Math.sin(t * 9); return [A * Math.cos(a) + Math.cos(q) * g * -1, -8.6 + B * Math.sin(a) + Math.sin(q) * g]; });
const COLA: Nodo[] = [[-21.4, 3.6], [-22.4, 9], [-19.4, 15.4], [-12, 19.6], [-2, 21.4], [6, 20.8], [12, 18.4], [13.4, 20.4], [10.8, 21.8], [9.8, 19.8], [13.4, 17.6], [17.6, 16.4]];
const C = '#fff6e4';
export default { order: 8, id: 'kawaii-nube-2', name: 'Tranqui (nube de un trazo)', style: 'Kawaii',
  make: (s: any) => boton(s, '#8ec9e0', () => [
    linea('Nube', C, 1.5, curva([...rizo, ...COLA], true)), text('tranqui', { name: 'Palabra', font: 'Pacifico', size: 14, color: C, x: 0.4, y: 10.4, maxW: 38 }),
  ]) };
