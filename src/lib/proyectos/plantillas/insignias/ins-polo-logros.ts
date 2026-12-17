import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { nevado } from './_dibujos';
import { bordada, curva, grueso, mover, parche } from './_parche';

const TELA = '#d6c59c', HILO = '#2f3d2a', ROJO = '#b1452e';
const R = 37;
/** Un parche del polo: el número grande y debajo qué es. */
const uno = (x: number, cifra: string, que: string, n: number) => mover([
  ...parche(R, { tela: TELA, pespunte: R - 4.4, ancho: 3.8, paso: 1.8 }),
  bordada(cifra, { name: `Cifra ${n}`, font: 'Alfa Slab One', size: 17, color: ROJO, y: -2.4, maxW: 50 }),
  curva(que, R - 10, 'bottom', { name: `Logro ${n}`, size: 5.4, spacing: 0.5, color: HILO }),
], x, 0, n);

export default {
  order: 20,
  id: 'ins-polo-logros', name: 'Logros del año (tres parches)', style: 'Insignia', occasion: 'Insignias y medallas',
  product: 'polo', zone: 'frente', base: '#24272b', tech: 'impreso',
  make: () => ({
    layers: grueso([
      text('LOGROS 2027', { name: 'Título', font: 'Archivo Black', size: 17, spacing: 1.4, color: '#f1e9d2', y: -66, maxW: 220 }),
      ...uno(-82, '10K', 'PRIMERA CARRERA', 1),
      ...mover([
        ...parche(R, { tela: TELA, pespunte: R - 4.4, ancho: 3.8, paso: 1.8 }),
        ...nevado(1.25, HILO, '#ffffff', -4.4),
        curva('AUSANGATE', R - 10, 'bottom', { name: 'Logro 2', size: 5.4, spacing: 0.5, color: HILO }),
      ], 0, 0, 2),
      ...uno(82, '12', 'LIBROS LEÍDOS', 3),
      text('y vamos por más', { name: 'Remate', font: 'Caveat Variable', weight: 700, size: 16, color: '#f1e9d2', y: 62, maxW: 200 }),
    ]),
  }),
} satisfies AreaTemplate;
