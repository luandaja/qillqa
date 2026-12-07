// logros: Logros y ocasiones: cumpleaños, graduación, Día del Maestro, Día del Niño, deportes y memes.
import { bg, frame, inside, onBand, type Template } from '../kit';
import { look, slot, MEME } from './_comun';

/* ---------- Memes (formatos con tu foto) ---------- */
const plantilla: Template = {
  order: 9,
  // dos cuadros de película: arriba la expectativa, abajo la realidad
  id: 'logros-meme-expectativa', name: 'Expectativa / Realidad', style: 'Fotos', occasion: 'Memes',
  make: (s) => {
    const fr = frame('pelicula', { width: 6, gap: 'both', a: '#3A3A3A' });
    const v = inside(s, fr);
    // dos huecos recortados, separados por la tira oscura del medio (2,6 mm); por fuera entran bajo el marco
    const e = v.r + 1, d = 1.3;
    return {
      bg: bg({ a: '#3A3A3A' }),
      frame: fr,
      layers: [
        slot(-e, -e, e, -d, { name: 'Foto expectativa', filter: look({ sat: 15 }) }),
        slot(-e, d, e, e, { name: 'Foto realidad', filter: look({ mode: 'bn', contrast: 10 }) }),
        onBand(s, fr, 'EXPECTATIVA', 'top', { ...MEME, size: 5, outline: 0 }),
        onBand(s, fr, 'REALIDAD', 'bottom', { ...MEME, size: 5, outline: 0, color: '#FFE500' }),
      ],
    };
  },
};

export default plantilla;
