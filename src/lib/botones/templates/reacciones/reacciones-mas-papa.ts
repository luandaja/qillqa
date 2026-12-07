// reacciones: Reacciones: memes hechos solo con la biblioteca libre (caras Fluent, iconos teñidos), amistad,
import { asset, bg, dims, frame, inside, onBand, type Template } from '../kit';

const plantilla: Template = {
  order: 11,
  // marco escalonado andino; papa gigante y «¡más papa!»
  id: 'reacciones-mas-papa', name: '¡Más papa!', style: 'Andino', occasion: 'Comida',
  make: (s) => {
    const fr = frame('grada', { width: 8, gap: 'bottom' });
    const win = inside(s, fr);
    const { round } = dims(s);
    return {
      bg: bg({ a: '#F2B705' }),
      frame: fr,
      layers: [
        asset('papa', win.w * 0.86, { x: win.x, y: win.y + 1, rot: -20 }),
        onBand(s, fr, 'MÁS PAPA', 'bottom', { font: 'Anton', spacing: 0.6, size: round ? 7.8 : 6.6 }),
      ],
    };
  },
};

export default plantilla;
