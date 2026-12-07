// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { asset, bg, frame, inside, onBand, photo, shape, type Template } from '../kit';
import { look } from './_comun';

/* ---------- Mascotas ---------- */
const plantilla: Template = {
  order: 3,
  // complementaria dividida: índigo (dominante) contra mostaza; crema para leer sobre el índigo.
  id: 'fotos-hijo-4-patas', name: 'Hijo de 4 patas (costura)', style: 'Fotos', occasion: 'Mascotas',
  make: (s) => {
    const fr = frame('puntadas', { a: '#2F4A7A', b: '#F2B705', width: 8, gap: 'both' });
    const v = inside(s, fr);
    const k = v.r * 0.62;
    return {
      bg: bg({ a: '#2F4A7A' }),
      frame: fr,
      layers: [
        photo(v.w + 4, { x: v.x, y: v.y, filter: look({ sat: 8, contrast: 5 }) }),
        shape('circle', 12, { x: k, y: k, fill: '#F2B705', stroke: 0.8, strokeColor: '#2F4A7A', name: 'Sticker' }),
        asset('patita-icono', 7, { tint: '#2F4A7A', x: k, y: k, rot: -12 }),
        onBand(s, fr, 'HIJO DE', 'top', { font: 'Anton', size: 6.6, spacing: 0.5, color: '#FFF4E0' }),
        onBand(s, fr, '4 PATAS', 'bottom', { font: 'Anton', size: 6.6, spacing: 0.5, color: '#FFF4E0' }),
      ],
    };
  },
};

export default plantilla;
