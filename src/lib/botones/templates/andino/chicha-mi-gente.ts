// andino: Andino (tocapu, chakana, grada, kené) y Chicha (afiche flúor peruano en colores que sí salen en impresora casera).
import { newFilter, type Layer } from '../../model';
import { bg, dims, photo, shape, type Template } from '../kit';
import { punch, sq } from './_comun';

const plantilla: Template = {
  order: 5,
  style: 'Chicha', id: 'chicha-mi-gente', name: 'Mi gente',
  make: (s) => {
    const { side } = dims(s);
    const k = sq(s) ? 1 : 1.12;
    const rot = -7;
    const by = sq(s) ? 11.5 : 9.5; // centro de la franja
    const p = photo(side);
    p.filter = { ...newFilter(), mode: 'duo', dark: '#5B0E6B', light: '#FFE500' };
    return {
      bg: bg({ a: '#FFE500' }),
      layers: [
        p,
        shape('rect', side * 1.5, { h: 13 * k, rot, y: by + 2, fill: '#FFE500', name: 'Franja sombra' }),
        shape('rect', side * 1.5, { h: 12 * k, rot, y: by, fill: '#E4007C', name: 'Franja' }),
        punch('MI GENTE', 'Bungee', sq(s) ? 8 : 8.4, by, { rot, color: '#FFFFFF', shadowX: 0.7, shadowY: 0.7, shadowColor: '#5B0E6B' }),
      ] as Layer[],
    };
  },
};

export default plantilla;
