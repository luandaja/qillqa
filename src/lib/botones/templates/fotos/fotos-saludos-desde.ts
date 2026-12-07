// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, dims, frame, inside, photo, text, type Template } from '../kit';
import { look, bandRect } from './_comun';

/* ---------- Viajes ---------- */
const plantilla: Template = {
  order: 4,
  // rojo andino + azul marino (cálido contra frío) sobre papel blanco de estampilla.
  id: 'fotos-saludos-desde', name: 'Saludos desde… (estampilla)', style: 'Fotos', occasion: 'Viajes',
  make: (s) => {
    const { round } = dims(s);
    const fr = frame('sello', { a: '#FFFFFF', b: '#B3122E', c: '#1D3557' });
    const v = inside(s, fr);
    const top = round ? 5 : 4;
    return {
      bg: bg({ a: '#FFFFFF' }),
      frame: fr,
      layers: [
        photo(v.w + 4, { x: v.x, y: v.y - 4, filter: look({ sat: 12, contrast: 6 }) }),
        bandRect(s, top, '#1D3557'),
        text('SALUDOS DESDE', { font: 'Anton', size: 4.6, spacing: 0.5, color: '#F2B705', y: top + 3.6 }),
        text('CUSCO', { font: 'Anton', size: round ? 9.6 : 9, spacing: 0.8, color: '#FFFFFF', y: top + (round ? 11.4 : 10.8) }),
      ],
    };
  },
};

export default plantilla;
