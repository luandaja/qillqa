import { corre, enCaja } from '../_taller/_area';
import { linea } from '../_taller/_b';
// de un tirón: el Ausangate, Sacsayhuamán y la Catedral. Trazo de 4 mm, 58 cm
const B = '#f8f8f6', torre = (x: number) => `V-10H${x - 13}V-15H${x - 9}V-25A9 9.5 0 0 1 ${x + 9} -25V-15H${x + 13}V-10H${x + 10}`;
const sierra = 'M-288 24H-262L-238 8L-226 12L-202 -16L-192 -10L-170 -38L-154 -22L-145 -27L-122 2L-112 -2L-88 24H-74V11H-58V-2H-42V-15H42V-2H58V11H74V24H88V10L101 1L114 10V24H136' + torre(146) + 'V-3H166C170 -20 198 -20 202 -3H212' + torre(222) + 'V24H246V12L258 3L270 12V24H288';
export default { order: 8, id: 'peru-cusco-auto-banda-2', name: 'El horizonte de Cusco', style: 'Andino', occasion: 'Día del Cusco', product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({ layers: enCaja(576, 74, [
    linea('Horizonte', B, 4, corre(sierra, 0, 11.5)),
    linea('Nieve y piedra', B, 4, ['M-208 1L-196 9L-184 -3L-172 9L-158 -5L-146 7L-134 -3', 'M-34 -4L-25.5 -11L-17 -4L-8.5 -11L0 -4L8.5 -11L17 -4L25.5 -11L34 -4', 'M-50 10L-41.7 3L-33.4 10L-25 3L-16.7 10L-8.4 3L0 10L8.4 3L16.7 10L25 3L33.4 10L41.7 3L50 10', 'M-66 24L-57.7 17L-49.5 24L-41.2 17L-33 24L-24.7 17L-16.5 24L-8.2 17L0 24L8.2 17L16.5 24L24.7 17L33 24L41.2 17L49.5 24L57.7 17L66 24'].map((d) => corre(d, 0, 11.5))),
    linea('Catedral', B, 4, ['M146 -36V-47M141.5 -42.5H150.5', 'M222 -36V-47M217.5 -42.5H226.5', 'M184 -18V-29M179.5 -24.5H188.5', 'M146 -15V-22', 'M222 -15V-22', 'M175 24V13A9 9 0 0 1 193 13V24', 'M154 24V12', 'M214 24V12'].map((d) => corre(d, 0, 11.5))),
  ]) }) };
