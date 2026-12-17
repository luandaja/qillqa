import { boton, text } from '../../../proyectos/plantillas/_taller/_b';
// Puro texto: la proclama enorme y, en chico, la encuesta que la respalda. Sirve para tío, madrina o abuela cambiando dos palabras.
export default { order: 3.5, id: 'foto-mejor-tia-texto', name: 'La mejor tía, según encuesta', style: 'Frases', occasion: 'Amistad',
  make: (s: any) => boton(s, '#ffc81f', () => [
    text('LA MEJOR', { name: 'La mejor', font: 'Alfa Slab One', size: 7, color: '#1b1512', y: -17, maxW: 36 }),
    text('TÍA', { name: 'Quién es', font: 'Alfa Slab One', size: 25, color: '#d81f26', y: 3.4, maxW: 51 }),
    text('encuesta hecha\na un solo sobrino', { name: 'El remate', font: 'Space Grotesk Variable', weight: 700, size: 3.5, color: '#1b1512', y: 19.6, maxW: 32 }),
  ]) };
