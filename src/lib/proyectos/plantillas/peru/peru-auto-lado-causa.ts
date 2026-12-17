import { corre, enCaja } from '../_taller/_area';
import { linea, text } from '../_taller/_b';
// fileteado de camión: letra gorda que se arquea apenas y un solo trazo grueso, de punta redonda, que se enrosca a los dos lados de la ce
const W = '#f8f8f6';
export default { order: 34, id: 'peru-auto-lado-causa', name: 'Gracias, causa', style: 'Tipográfico', occasion: 'Para el auto', product: 'auto', zone: 'lado', base: '#25282d',
  make: () => ({ layers: [
    text('gracias, causa', { name: 'Frase', font: 'Titan One', size: 30.5, color: W, x: 0, y: -13, curve: 2.2, maxW: 250 }),
    ...enCaja(200, 20, [linea('Filete', W, 4.4, ['M22 19C6 30 -22 31 -46 25C-64 20 -80 17 -86 24C-90 30 -82 35 -76 30', 'M34 19C46 30 60 30 72 25C84 20 94 18 99 24C103 30 95 35 89 30'].map((d) => corre(d, -5, -25)), { x: 5, y: 25 })]),
  ] }) };
