import { boton, caja, pon, text, type Layer } from '../../../proyectos/plantillas/_taller/_b';
// la bandera es el botón; la frase vive en la banda blanca
export default { order: 10, id: 'stickers-contigo-peru-2', name: 'Contigo, Perú', style: 'Varsity', occasion: 'Fiestas Patrias',
  make: (s: any) => boton(s, '#c8202c', () => [
    pon('Banda blanca', '#fbf6ea', caja(-9.6, -40, 19.2, 80)),
    text('contigo, Perú', { name: 'Frase', font: 'DM Serif Display', size: 9.6, color: '#c8202c', x: -0.3, y: 0, rot: -90, maxW: 49 }),
  ] as Layer[]) };
