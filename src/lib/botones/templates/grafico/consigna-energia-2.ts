import { boton, pon, text } from '../../../proyectos/plantillas/_taller/_b';
// el rayo pasa por encima de la palabra: su filo del color del fondo la parte donde caiga, diga lo que diga
const RAYO = 'M14.6 -40L-0.6 -0.5L2.4 -0.9L-13 40L-15.4 40L-2.4 2.5L-5.4 2.9L11.2 -40Z', F = '#ffd400';
export default { order: 6, id: 'consigna-energia-2', name: 'Energía partida', style: 'Consignas',
  make: (s: any) => boton(s, F, () => [
    text('energía', { name: 'Palabra', font: 'Archivo Black', size: 14.6, color: '#111111', x: 1, rot: -7, maxW: 47 }),
    pon('Corte', F, RAYO, { stroke: 0.7, strokeColor: F }), pon('Rayo', '#ffffff', RAYO),
  ]) };
