import { pon, text } from '../_taller/_b';
import { montera } from '../_taller/_madre-montera';
import { justas } from '../_taller/_justa';
// una tinta: lo que no es cinta, galón ni fleco queda del color de la gorra
const O = '#cfa449', B = '#24272b', M = montera(0, -18.2, 36, -3, 0.17);
export default { order: 23, id: 'amor-madre-gorro-jefa-2', name: 'La jefa (flecos)', style: 'Artesanía', occasion: 'Día de la Madre', product: 'gorro', zone: 'frente', base: B,
  make: () => ({ layers: justas([
    pon('Copa', O, [M.copa, M.equis(0.03)], { holes: true }), pon('Ala', O, [M.plato, M.aro(0.92)], { holes: true }), pon('Cinta', O, [M.franja(0.03, 0.17), ...M.rombos(15, 0.055, 0.145, 0.36)], { holes: true }),
    pon('Flecos', O, M.flecos(21, 0.2, (t) => 0.15 - 0.05 * Math.exp(-(((t + 0.16) * 9) ** 2)), 0.036, 4)),
    text('la jefa', { name: 'Título', font: 'Fraunces Variable', weight: 900, size: 25, color: O, y: 12.9, spacing: -0.2, maxW: 94 }),]) }) };
