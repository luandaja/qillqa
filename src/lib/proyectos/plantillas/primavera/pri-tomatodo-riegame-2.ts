import { curva, lleva, ov, pon, redonda, text, type Nodo } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// la estaca de vivero: cartel arriba, punta abajo; el vaso queda de maceta. La ventana va al aire: es un solo vinil
const V = '#1f8a4c';
const EST: Nodo[] = [[-35, -50, 1], [-33.4, -53.4], [-30, -54.6, 1], [30, -54.6, 1], [33.4, -53.4], [35, -50, 1], [35, 9, 1], [12, 26, 1], [8.6, 33, 1], [1.6, 54, 1], [0, 55], [-1.6, 54, 1], [-8.6, 33, 1], [-12, 26, 1], [-35, 9, 1]];
export default { order: 1, id: 'pri-tomatodo-riegame-2', name: 'Riégame cada dos horas', style: 'Gráfico', occasion: 'Primavera', product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: () => ({ layers: justas([ pon('Estaca de vivero', V, [curva(EST), redonda(-31.6, -51.2, 63.2, 59, 2.4), ov(0, -44, 2.6)], { holes: true }),
    text('Riégame', { name: 'Título', font: 'DM Serif Display', size: 17.4, color: V, y: -31, maxW: 57 }), text('cada dos horas.\nSol directo, no.', { name: 'Cuidados', font: 'Space Grotesk Variable', weight: 700, size: 8.6, spacing: -0.45, color: V, y: -7.4, maxW: 59 }) ]) }) };
