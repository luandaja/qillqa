// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { asset, bg, frame, inside, onBand, type Template } from '../kit';

/* ---------- Ocasiones ---------- */
const plantilla: Template = {
  order: 7,
  // tríada: amarillo (cara) + magenta + cian de las serpentinas; fondo cian claro para que la cara salte
  id: 'emojis-hoy-cumplo', name: '¡Hoy cumplo! (serpentinas)', style: 'Fiesta', occasion: 'Cumpleaños',
  make: (s) => {
    const fr = frame('serpentinas', { width: 8.5, gap: 'top' });
    const w = inside(s, fr);
    return {
      bg: bg({ a: '#C6F1F2' }),
      frame: fr,
      layers: [
        asset('fiesta-cara', w.w * 0.78, { x: w.x, y: w.y + w.r * 0.08 }),
        onBand(s, fr, '¡HOY CUMPLO!', 'top', { font: 'Anton', size: 6, spacing: 0.5, color: '#C2005F' }),
      ],
    };
  },
};

export default plantilla;
