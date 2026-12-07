// reacciones: Reacciones: memes hechos solo con la biblioteca libre (caras Fluent, iconos teñidos), amistad,
import { asset, bg, dims, frame, inside, text, type Template } from '../kit';
import { drop } from './_comun';

/* ---------- Amistad ---------- */
const plantilla: Template = {
  order: 6,
  // sello postal: apretón de manos y «somos YUNTA»
  id: 'reacciones-yunta', name: 'Somos yunta', style: 'Retro', occasion: 'Amistad',
  make: (s) => {
    const fr = frame('sello', { b: '#2A9D8F', c: '#264653' });
    const win = inside(s, fr);
    const { round } = dims(s);
    return {
      bg: bg({ a: '#F4EDE1' }),
      frame: fr,
      layers: [
        asset('apreton', win.w * 0.66, { y: win.y - (round ? 1 : 1.5) }),
        text('SOMOS', { font: 'Archivo Black', size: 4.2, color: '#264653', spacing: 0.6, y: win.y - win.r + 5.5 }),
        text('YUNTA', { font: 'Anton', size: round ? 11 : 10.5, color: '#264653', spacing: 0.4, y: win.y + win.r - 7.5, ...drop('#E76F51', 0.8) }),
      ],
    };
  },
};

export default plantilla;
