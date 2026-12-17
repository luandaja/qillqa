import { pon, text } from '../_taller/_b';
import { enCaja } from '../_taller/_area';
import { ligero } from '../lugares/_retablo';
import { trenza } from '../_taller/_verano-trenza';
// la trenza entra por un costado y sale por el otro a la misma altura: en fila, sigue de comadre en comadre
const T = trenza(-125, 125, 0, 21, 23, 150, 1.7).map((d) => ligero(d, 10)), cabos = [0, 1, 2].map((i) => T.slice(Math.round((i * T.length) / 3), Math.round(((i + 1) * T.length) / 3)));
export default { order: 1, id: 'com-polo-comadre-2', name: 'Comadres (trenza)', style: 'Gráfico', occasion: 'Compadres y comadres', product: 'polo', zone: 'frente', base: '#e9b9c4',
  make: () => ({ layers: [
    ...enCaja(250, 70, cabos.map((d, i) => pon(`Trenza, cabo ${i + 1}`, '#1f2b4d', d, { y: -84 }))),
    text('Marcela', { name: 'Nombre', font: 'DM Serif Display', size: 56, color: '#c3242f', y: -12, maxW: 230 }),
  ] }) };
