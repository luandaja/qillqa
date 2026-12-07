// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { arc, asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 10,
  // análoga fría + acento: botella verde y dorada sobre azul petróleo con confeti; dorado en el texto
  id: 'emojis-que-venga-2027', name: '¡Que venga el 2027! (champán)', style: 'Fiesta', occasion: 'Año Nuevo',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    const gold = '#FFD23F';
    return {
      bg: bg({ kind: 'pattern', pattern: 'confeti', a: gold, b: '#1F5373', c: '#FF8FAB', tile: 10, alpha: 0.3 }),
      layers: [
        asset('champagne', 36 * k, { x: -10 * k, y: 4 * k }),
        round
          ? arc(s, '¡QUE VENGA', 'top', { font: 'Archivo Black', size: 5, color: '#FFFFFF', spacing: 0.5 })
          : text('¡QUE VENGA', { font: 'Archivo Black', size: 5, color: '#FFFFFF', spacing: 0.4, y: -19 }),
        text('2027', { font: 'Anton', size: round ? 12.5 : 12, color: gold, spacing: 0.5, x: round ? 10 : 8.5, y: round ? 11 : 12, ...drop('#8E1048', 0.9) }),
      ],
    };
  },
};

export default plantilla;
