import { text, type Template } from '../../../botones/templates/kit';
import { boton } from '../_foto';

// lo que dijo un agente después de borrar una base de datos en producción
export default {
  order: 17,
  id: 'pro-boton-panico', name: 'Entré en pánico', style: 'Tipográfico', occasion: 'Programadores',
  make: (s) => boton(s, '#c3242f', () => [
    text('«entré en\npánico en vez\nde pensar»', { name: 'Frase', font: 'JetBrains Mono', weight: 700, size: 6.4, color: '#ffffff', y: -3, maxW: 46 }),
    text('— el agente', { name: 'Quién', font: 'JetBrains Mono', weight: 700, size: 4.2, color: '#f3d23b', y: 13.4, maxW: 34 }),
  ]),
} satisfies Template;
