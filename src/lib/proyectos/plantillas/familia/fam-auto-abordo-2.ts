import { pon, text } from '../_taller/_b';
import { VENTANA } from '../_taller/_mascotas-cortes';
import { justas } from '../_taller/_justa';
export default { order: 19, id: 'fam-auto-abordo-2', name: 'Perrito asomado', style: 'Gráfico', occasion: 'Mascotas', product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => ({ layers: justas([
    pon('Perro', '#f8f8f6', VENTANA, { holes: true }), text('Nikki', { name: 'Nombre', font: 'Titan One', size: 31, color: '#c3242f', x: -17, y: 54, maxW: 84 }),]) }) };
