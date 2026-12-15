// Octógono de advertencia, como pin: negro hasta el borde, filete claro y dos líneas. Una sola plantilla: se cambia «DRAMA».
import { bg, dims, drawing, text, type Template } from '../kit';

const NEGRO = '#0f0f0f', PLATA = '#e6e4dc';

/** Octógono regular de `w` mm de ancho. */
const octogono = (w: number) => {
  const r = w / 2, c = r * Math.tan(Math.PI / 8), p = [[-c, -r], [c, -r], [r, -c], [r, c], [c, r], [-c, r], [-r, c], [-r, -c]];
  return `M${p.map((xy) => xy.map((n) => n.toFixed(2)).join(' ')).join('L')}Z`;
};

const plantilla: Template = {
  order: 1,
  style: 'Gráfico', occasion: 'Memes', id: 'reacciones-octogono', name: 'Alto en… (octógono)',
  make: (s) => {
    const { F, round } = dims(s);
    // en el redondo mandan las puntas, que no pueden pasar del borde; en el cuadrado, los lados
    const w = F * (round ? 0.87 : 0.91), k = w / 50;
    const placa = (size: number, fill: string, name: string) => drawing(octogono(size), [size, size], { name, fill, group: 'octogono' });
    const letra = { font: 'Fredoka Variable', weight: 600, color: PLATA } as const;
    return {
      bg: bg({ a: NEGRO }),
      layers: [
        placa(w, PLATA, 'Filete'), placa(w - 6 * k, NEGRO, 'Centro'),
        text('ALTO EN', { ...letra, name: 'Alto en', size: 6.8 * k, spacing: 0.35 * k, y: -4.9 * k, maxW: 36 * k }),
        text('DRAMA', { ...letra, name: 'Qué', size: 10.6 * k, spacing: 0.45 * k, y: 4.1 * k, maxW: 39 * k }),
      ],
    };
  },
};

export default plantilla;
