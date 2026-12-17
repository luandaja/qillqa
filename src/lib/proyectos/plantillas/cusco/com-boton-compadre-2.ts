import { arco, girar } from '../_taller/_b';
import { brindis } from '../_taller/_verano-brindis';
// el otro botón (el de la comadre) es el espejo: _verano-comadre.ts
export default { order: 2, id: 'com-boton-compadre-2', name: 'Brindis de compadres', style: 'Ilustrado', occasion: 'Compadres y comadres',
  make: brindis('#1f4a43', '#f3ead6', '#c3242f', '#a9663f', '#7f4528', '#c98a5f', '#e0ac85', false, girar([arco('Padrino de Amaru', 23, 'arriba', { name: 'De quién', font: 'Alfa Slab One', size: 4.8, color: '#fbeccb', maxW: 56 })], -27)) };
