// logros: Logros y ocasiones: cumpleaños, graduación, Día del Maestro, Día del Niño, deportes y memes.
import { type TextLayer } from '../../model';
import { bg, dims, shape, text, type Template } from '../kit';
import { look, slot, MEME } from './_comun';

const plantilla: Template = {
  order: 10,
  // reacción en dos tiempos: tu cara a la izquierda, NO / SÍ a la derecha
  id: 'logros-meme-no-si', name: 'No / Sí (reacción)', style: 'Fotos', occasion: 'Memes',
  make: (s) => {
    const { side, round } = dims(s);
    const E = side / 2 + 1; // hasta pasado el corte
    const xs = round ? 2 : 3, g = 0.8; // la columna de fotos es más ancha; g = media línea blanca
    const cx = round ? 13.6 : 13.4, cy = round ? 12.6 : 12; // centro de cada celda de texto
    const t: Partial<TextLayer> = { ...MEME, size: round ? 13.5 : 15, outline: 0.6 };
    const cell = (y0: number, y1: number) => ({ w: E - xs - g, h: y1 - y0, x: (xs + g + E) / 2, y: (y0 + y1) / 2 });
    return {
      bg: bg({ a: '#FFFFFF' }),
      layers: [
        slot(-E, -E, xs - g, -g, { name: 'Foto no', filter: look({ mode: 'bn' }) }),
        slot(-E, g, xs - g, E, { name: 'Foto sí', filter: look({ sat: 15 }) }),
        shape('rect', 1, { ...cell(-E, -g), fill: '#D90429', name: 'Celda no' }),
        shape('rect', 1, { ...cell(g, E), fill: '#1B7F3B', name: 'Celda sí' }),
        text('NO', { ...t, x: cx, y: -cy }),
        text('SÍ', { ...t, x: cx, y: cy }),
      ],
    };
  },
};

export default plantilla;
