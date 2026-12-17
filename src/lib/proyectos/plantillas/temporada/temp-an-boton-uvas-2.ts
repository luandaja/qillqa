import { boton, curva, lleva, pincelada, pon, text, type Nodo } from '../_taller/_b'; import { hora, luz, uva } from '../_taller/_uva';
const R = 19.6, K = 4.7;
// van siete campanadas: de esas uvas quedan las pepas; las cinco que faltan siguen enteras
const pepa = (x: number, y: number, g: number) => curva(lleva([[0, -1.6, 1], [0.8, 0.2], [0, 1.3], [-0.8, 0.2]] as Nodo[], x, y, 1.05, g));
const IDAS = [1, 2, 3, 4, 5, 6, 7], QUEDAN = [8, 9, 10, 11, 12], d = (f: (x: number, y: number, i: number) => string, l: number[]) => l.map((i) => { const [x, y] = hora(i, R); return f(x, y, i); });
export default { id: 'temp-an-boton-uvas-2', name: 'Doce deseos', style: 'Ilustrado', occasion: 'Año Nuevo',
  make: (s: any) => boton(s, '#f4e8cf', () => [
    pon('Uvas que quedan', '#8fae3c', d((x, y, i) => uva(x, y, K, i * 30), QUEDAN)), pon('Uvas, sombra', '#6c8c27', d((x, y) => curva([[x + K * 0.96, y - K * 0.2], [x + K * 0.82, y + K * 0.62], [x, y + K * 1.04], [x - K * 0.72, y + K * 0.74], [x, y + K * 0.74], [x + K * 0.62, y + K * 0.36]]), QUEDAN)),
    pon('Uvas, transparencia', '#b9cf6a', d((x, y) => curva([[x - 2.2, y + 1.6], [x - 0.4, y + 0.4], [x + 1.8, y + 0.8], [x + 0.6, y + 2.4]]), QUEDAN)), pon('Uvas, luz', '#f1f6cf', d((x, y) => luz(x, y, K, 8), QUEDAN)),
    pon('Pepas', '#8a5a34', d((x, y, i) => pepa(x - 1.5, y + 0.5, 20 + i * 14) + pepa(x + 1.6, y - 0.5, -24 + i * 9) + (i % 3 ? '' : pepa(x + 0.2, y + 2.6, 60)), IDAS)), pon('Cabitos', '#7d8f4a', d((x, y, i) => pincelada([[x + (i % 2 ? 3 : -3), y + 2.2, 0.5], [x + (i % 2 ? 3.8 : -3.8), y + 0.8, 0.45], [x + (i % 2 ? 3.5 : -3.5), y - 0.6, 0.8]]), [2, 4, 5, 7])),
    text('12', { name: 'Número', font: 'Abril Fatface', size: 16, color: '#3a2a1c', y: -2, maxW: 20 }), text('deseos', { name: 'Frase', font: 'Abril Fatface', size: 6.2, color: '#3a2a1c', y: 8.4, maxW: 20 }),
  ]) };
