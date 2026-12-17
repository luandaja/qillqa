import { linea, pincelada, pon, redonda, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// se pide volteándose: la pregunta en la espalda y las dos respuestas posibles
const A = '#1f2b4d', O = '#cfa449', F = { font: 'Instrument Serif', color: A };
export default { order: 14, id: 'amor-boda-polo-tecasas-2', name: '¿Te casas conmigo?, en la espalda', style: 'Tipográfico', occasion: 'Boda', product: 'polo', zone: 'espalda', base: '#f4f2ec',
  make: () => ({ layers: justas([
    text('¿te', { x: -135, align: 'left', ...F, name: 'Pregunta 1', size: 83, y: -136, maxW: 87 }), text('casas', { x: -135, align: 'left', ...F, name: 'Pregunta 2', size: 83, y: -66, maxW: 155 }), text('conmigo?', { x: -135, align: 'left', ...F, name: 'Pregunta 3', size: 82, y: 4, maxW: 272 }),
    linea('Casillas', A, 2.6, [redonda(-132, 78, 25, 25, 1.5), redonda(-38, 78, 25, 25, 1.5)]),
    text('sí', { x: -97, align: 'left', ...F, name: 'Respuesta 1', size: 40, y: 89, maxW: 37 }), text('obvio', { x: -3, align: 'left', ...F, name: 'Respuesta 2', size: 40, y: 89, maxW: 86 }),
    pon('Marca', O, pincelada([[-35, 86, 1.6], [-30, 91, 6], [-25.6, 97.6, 7], [-18, 84, 6], [-6, 68, 4], [2, 60, 1.4]])),
  ]) }) };
