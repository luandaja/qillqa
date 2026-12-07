// reacciones: Reacciones: memes hechos solo con la biblioteca libre (caras Fluent, iconos teñidos), amistad,
import { arc, asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

/* ---------- Memes ---------- */
const plantilla: Template = {
  order: 1,
  // cielo tranquilo, la cara sonríe con lagrimita mientras todo arde abajo
  id: 'reacciones-estoy-bien', name: 'Estoy bien (fuego)', style: 'Gráfico', occasion: 'Memes',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    const fy = round ? 24 : 20.5;
    return {
      bg: bg({ a: '#CFE8FF' }),
      layers: [
        asset('fuego', 27 * k, { x: -17 * k, y: fy + 1.5, rot: -8, name: 'Fuego' }),
        asset('fuego', 27 * k, { x: 17 * k, y: fy + 1.5, rot: 8, name: 'Fuego' }),
        asset('fuego', 32 * k, { x: 0, y: fy - 1, name: 'Fuego' }),
        asset('sonrisa-lagrima', 27 * k, { y: round ? 1 : 1.5 }),
        round
          ? arc(s, 'ESTOY BIEN', 'top', { font: 'Anton', size: 9.5, color: '#1D3557', spacing: 0.5, inset: 2.6 + 4, ...drop('#FFFFFF', 0.7) })
          : text('ESTOY BIEN', { font: 'Anton', size: 9.6, color: '#1D3557', spacing: 0.4, y: -16.5, ...drop('#FFFFFF', 0.7) }),
      ],
    };
  },
};

export default plantilla;
