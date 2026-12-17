import { boton, pincelada, pon, text } from '../_taller/_b';
// el estado civil, corregido a mano
const C = '#f6ecd6', F = { font: 'Instrument Serif', size: 18.4 };
export default { order: 13, id: 'amor-boda-boton-recien-2', name: 'Solteros, casados', style: 'Tipográfico', occasion: 'Boda',
  make: (s: any) => boton(s, '#1f2b4d', () => [
    text('solteros', { ...F, name: 'Antes', color: '#7f8bad', y: -8, maxW: 49 }),
    text('casados', { ...F, name: 'Ahora', color: C, y: 8, maxW: 49 }),
    pon('Tachado', C, pincelada([[-26, -5.4, 0.5], [-14, -6.7, 1.1], [0, -7, 1.2], [14, -8.2, 1], [26, -8.4, 0.3]])),
    text('12.06.2027', { name: 'Fecha', font: 'Instrument Serif', size: 4, color: C, x: 19.9, align: 'right', y: 17.4, maxW: 19 }),
  ]) };
