// familia: Familia y ocasiones: San Valentín, Día de la Madre, Día del Padre, baby shower, boda y amistad.
import { bg, dims, photo, shape, text, type Template } from '../kit';
import { look } from './_comun';

/* ---------- Baby shower ---------- */
const plantilla: Template = {
  order: 7,
  // la ecografía en duotono, luna de adorno y la noticia en una banda
  id: 'familia-ya-viene', name: 'Ya viene el bebé (eco)', style: 'Kawaii', occasion: 'Baby shower',
  make: (s) => {
    const { F, side, round } = dims(s);
    const m = F * 0.62;
    const py = round ? -7 : -6.5;
    const p = photo(m + 2, { y: py, filter: look({ mode: 'duo', dark: '#1E3D40', light: '#CDEDE6', contrast: 10 }) });
    p.mask = { shape: 'circle', size: m, stroke: 1.4, color: '#FFFFFF', x: 0, y: py };
    const top = round ? 8 : 7; // borde de arriba de la banda
    return {
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#FFFFFF', b: '#FFE29A', tile: 8, alpha: 0.6 }),
      layers: [
        p,
        shape('luna', 9, { fill: '#2F5D62', stroke: 0.8, strokeColor: '#FFFFFF', x: round ? 15 : 14, y: round ? -16 : -17, rot: -20, name: 'Luna' }),
        shape('rect', side + 4, { h: side / 2 - top + 2, y: (top + side / 2 + 2) / 2, fill: '#2F5D62', name: 'Banda' }),
        text('¡YA VIENE\nEL BEBÉ!', { font: 'Fredoka Variable', weight: 700, size: round ? 6.2 : 6, color: '#FFE29A', spacing: 0.3, y: round ? 16.6 : 15.5 }),
      ],
    };
  },
};

export default plantilla;
