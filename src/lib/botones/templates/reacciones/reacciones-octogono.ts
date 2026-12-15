// Octógono de advertencia de los envases peruanos: una sola plantilla, se le cambia el texto («CHISME», «SUEÑO»…).
import { bg, dims, drawing, shape, text, type Template } from '../kit';
import { scaleMade } from '../engine';

/** Octógono regular de `w` mm de ancho. */
const octogono = (w: number) => {
  const r = w / 2, c = r * Math.tan(Math.PI / 8), p = [[-c, -r], [c, -r], [r, -c], [r, c], [c, r], [-c, r], [-r, c], [-r, -c]];
  return `M${p.map((xy) => xy.map((n) => n.toFixed(2)).join(' ')).join('L')}Z`;
};
const placa = (w: number, fill: string, name: string) => drawing(octogono(w), [w, w], { name, fill, y: -5, group: 'octogono' });

const plantilla: Template = {
  order: 1,
  style: 'Gráfico', occasion: 'Memes', id: 'reacciones-octogono', name: 'Alto en… (octógono)',
  make: (s) => scaleMade({
    bg: bg({ a: '#ffffff' }),
    layers: [
      placa(40, '#111111', 'Octógono'), placa(37.6, '#ffffff', 'Filete'), placa(36, '#111111', 'Centro'),
      text('ALTO EN', { name: 'Alto en', font: 'Archivo Black', size: 5.6, color: '#ffffff', y: -11.4, maxW: 27 }),
      text('DRAMA', { name: 'Qué', font: 'Archivo Black', size: 9.4, color: '#ffffff', y: -2, maxW: 32.5 }),
      shape('rect', 35, { name: 'Franja', h: 5.6, y: 19.2, fill: '#111111' }),
      text('EVITAR SU CONSUMO EXCESIVO', { name: 'Advertencia', font: 'Archivo Black', size: 2.1, color: '#ffffff', y: 19.2, maxW: 32.6 }),
    ],
  }, dims(s).F / 58),
};

export default plantilla;
