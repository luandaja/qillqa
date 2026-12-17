import { text } from '../_taller/_b';
// margen parejo a la izquierda y la firma a la derecha; si cambia la palabra, el margen no se mueve
const f = (t: string, name: string, size: number, y: number) => text(t, { name, font: 'DM Serif Display', size, color: '#161616', x: -122, align: 'left', y, maxW: 244 });
export default { order: 5, id: 'muj-polo-tercas-2', name: 'De una larga línea de mujeres tercas', style: 'Tipográfico', occasion: 'Día de la Mujer', product: 'polo', zone: 'frente', base: '#d9c7a3',
  make: () => ({ layers: [f('de una larga', 'Frase 1', 45, -118), f('línea de', 'Frase 2', 57, -61), f('mujeres', 'Frase 3', 57, -6), f('tercas', 'Frase 4', 57, 49),
    text('Ana, 1948', { name: 'Firma', font: 'DM Serif Display', size: 27, color: '#c3242f', x: 122, align: 'right', y: 108, maxW: 244 })] }) };
