// fiesta: Fotos, eventos y fiestas: cumpleaños, promo, baby shower, Navidad, mamá, credenciales.
import { bg, dims, shape, text, type Template } from '../kit';
import { look, fullPhoto } from './_comun';

/* ---------- Fotos ---------- */
const plantilla: Template = {
  order: 1,
  style: 'Fotos', id: 'foto-cumple', occasion: 'Cumpleaños', name: '¡Feliz cumple! con foto',
  make: (s) => {
    const { F, side, round } = dims(s);
    const top = round ? 6 : 11; // borde de arriba de la banda
    const ty = round ? 12.6 : 17.8; // línea media del texto
    const st = round ? 13.5 : 14.5; // centro del estallido
    return {
      bg: bg({ a: '#D62839' }),
      layers: [
        fullPhoto(s, { filter: look({ contrast: 10, sat: 10 }) }),
        shape('rect', side + 4, { name: 'Banda', h: side / 2 - top + 2, y: (top + side / 2 + 2) / 2, fill: '#D62839' }),
        text('¡FELIZ CUMPLE!', { font: 'Anton', size: round ? 6.8 : 7, color: '#FFFFFF', spacing: 0.15, y: ty, shadowX: 0.7, shadowY: 0.7, shadowBlur: 0, shadowColor: '#1D3557' }),
        shape('estallido', 16, { name: 'Estallido', points: 18, inner: 0.8, fill: '#FFD23F', x: st, y: -st, rot: 10 }),
        text('32', { font: 'Bungee', size: 6.6, color: '#1D3557', x: st, y: -st + 0.3, rot: 10 }),
      ],
    };
  },
};

export default plantilla;
