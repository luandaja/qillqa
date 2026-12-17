import { cada, pon, redonda, text, type Layer } from '../_taller/_b';
import { justas } from '../_taller/_justa';
const B = '#f8f8f6', M = '#9ed8c3', MES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
export default { order: 10, id: 'num-tomatodo-anio-2', name: 'Kilómetros, mes a mes', style: 'Números', occasion: 'Números y récords', product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => { const y = (i: number) => -49.6 + i * 9.02; return { layers: justas([
    pon('Casillas para el plumón', B, cada(12, (i) => [redonda(-6, y(i) - 4, 43.4, 8, 1.6), redonda(-5, y(i) - 3, 41.4, 6, 0.8)]).flat(), { holes: true }),
    ...MES.map((m, i): Layer => text(m, { name: `Mes ${i + 1}`, font: 'Bebas Neue', size: 8.6, color: M, x: -13.6, y: y(i) + 0.5, maxW: 13 })),
    text('km 2026', { name: 'Año', font: 'Anton', size: 15.4, color: B, x: -27.4, y: 0, rot: -90, maxW: 108 }),
  ]) }; } };
