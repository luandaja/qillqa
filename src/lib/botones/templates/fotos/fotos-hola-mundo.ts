// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, frame, inside, onBand, photo, type Template } from '../kit';
import { look } from './_comun';

/* ---------- Bebé ---------- */
const plantilla: Template = {
  order: 6,
  // análoga suave: durazno + salmón claro + cacao para la letra (ΔL* ≈ 58). Sin rosado chicle.
  id: 'fotos-hola-mundo', name: 'Hola, mundo (festón)', style: 'Kawaii', occasion: 'Baby shower',
  make: (s) => {
    const fr = frame('feston', { a: '#FFB4A2', b: '#FFF1E6', width: 8, gap: 'both' });
    const v = inside(s, fr);
    return {
      bg: bg({ a: '#FFB4A2' }),
      frame: fr,
      layers: [
        photo(v.w + 4, { x: v.x, y: v.y, filter: look({ bright: 5, contrast: 4, sat: 6 }) }),
        onBand(s, fr, '¡HOLA, MUNDO!', 'top', { font: 'Fredoka Variable', weight: 700, size: 5.6, spacing: 0.4, color: '#4A2C2A' }),
        onBand(s, fr, '03 · 12 · 2026', 'bottom', { font: 'Fredoka Variable', weight: 700, size: 5, spacing: 0.3, color: '#4A2C2A' }),
      ],
    };
  },
};

export default plantilla;
