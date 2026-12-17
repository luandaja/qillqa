import { pon, text } from '../_taller/_b';
import { montera } from '../_taller/_madre-montera';
import { justas } from '../_taller/_justa';
const O = '#cfa449', M = montera(0, -34, 35, -5, 0.22);
export default { order: 24, id: 'amor-madre-tomatodo-jefa-2', name: 'La jefa (flecos largos)', style: 'Artesanía', occasion: 'Día de la Madre', product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({ layers: justas([
    text('la', { name: 'Palabra chica', font: 'Fraunces Variable', weight: 900, size: 17, color: '#f8f8f6', x: 24.4, y: 7.6, maxW: 24 }),
    text('jefa', { name: 'Título', font: 'Fraunces Variable', weight: 900, size: 36, color: '#f8f8f6', y: 30, spacing: -0.6, maxW: 74 }),
    pon('Copa', O, [M.copa, M.equis(0.026)], { holes: true }), pon('Ala', O, [M.plato, M.aro(0.92)], { holes: true }), pon('Cinta', O, [M.franja(0.03, 0.17), ...M.rombos(17, 0.055, 0.145, 0.36)], { holes: true }),
    pon('Flecos', O, M.flecos(25, 0.2, (t) => 0.36 + 0.62 / (1 + Math.exp((t + 0.42) * 14)), 0.036, 4)),]) }) };
