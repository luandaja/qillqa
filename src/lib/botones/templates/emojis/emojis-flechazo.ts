// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { arc, asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 8,
  // complementaria dividida: corazón rojo sobre verde azulado profundo; amarillo solo en la sombra del texto
  id: 'emojis-flechazo', name: '¡Flechazo! (corazón con flecha)', style: 'Gráfico', occasion: 'San Valentín',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    return {
      bg: bg({ kind: 'pattern', pattern: 'diagonal', a: '#1F7D72', b: '#1B7469', tile: 8 }),
      layers: [
        asset('corazon-flecha', 37 * k, { y: -4 * k, rot: -6 }),
        round
          ? arc(s, '¡FLECHAZO!', 'bottom', { font: 'Bungee', size: 6, color: '#FFFFFF', spacing: 0.3, ...drop('#0F4A43', 0.8) })
          : text('¡FLECHAZO!', { font: 'Bungee', size: 5.6, color: '#FFFFFF', spacing: 0.2, y: 18.5, ...drop('#0F4A43', 0.8) }),
      ],
    };
  },
};

export default plantilla;
