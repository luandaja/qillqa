// fiesta: Fotos, eventos y fiestas: cumpleaños, promo, baby shower, Navidad, mamá, credenciales.
import { bg, dims, shape, text, type Template } from '../kit';
import { look, fullPhoto } from './_comun';

const plantilla: Template = {
  order: 2,
  style: 'Fotos', id: 'foto-mi-gente', name: '¡Esa es mi gente! duotono',
  make: (s) => {
    const { side, round } = dims(s);
    const y = round ? 12 : 13.5;
    return {
      bg: bg({ a: '#662D91' }),
      layers: [
        fullPhoto(s, { filter: look({ mode: 'duo', dark: '#662D91', light: '#F49AC1', contrast: 15 }) }),
        shape('rect', side * 1.4, { name: 'Banda', h: 17, y: y + 0.4, rot: -6, fill: '#FFE500' }),
        text('¡ESA ES\nMI GENTE!', { font: 'Bungee', size: round ? 6.2 : 6.2, color: '#662D91', y, rot: -6, shadowX: 0.6, shadowY: 0.6, shadowBlur: 0, shadowColor: '#F06EAA' }),
      ],
    };
  },
};

export default plantilla;
