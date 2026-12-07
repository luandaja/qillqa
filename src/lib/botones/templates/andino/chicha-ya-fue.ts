// andino: Andino (tocapu, chakana, grada, kené) y Chicha (afiche flúor peruano en colores que sí salen en impresora casera).
import { bg, shape, type Template } from '../kit';
import { punch, sq } from './_comun';

const plantilla: Template = {
  order: 4,
  style: 'Chicha', id: 'chicha-ya-fue', name: '¡Ya fue!',
  make: (s) => {
    const w = sq(s) ? 40 : 46;
    const z = sq(s) ? 11 : 12.5;
    const star = { points: 18, inner: 0.85 };
    return {
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#6DCFF6', b: '#00AEEF', tile: 8 }),
      layers: [
        shape('estallido', w + 2.6, { ...star, x: 1, y: 1, fill: '#662D91', name: 'Sombra' }),
        shape('estallido', w + 2.6, { ...star, fill: '#FFFFFF', name: 'Borde' }),
        shape('estallido', w, { ...star, fill: '#662D91', name: 'Sticker' }),
        punch('¡YA\nFUE!', 'Bungee', z, 0, { color: '#FFE500', shadowX: 0.8, shadowY: 0.8, shadowColor: '#E4007C' }),
      ],
    };
  },
};

export default plantilla;
