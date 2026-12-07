// reacciones: Reacciones: memes hechos solo con la biblioteca libre (caras Fluent, iconos teñidos), amistad,
import { asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

/* ---------- Deportes ---------- */
const plantilla: Template = {
  order: 12,
  // pelota de vóley gigante que sangra por la esquina; consigna apilada
  id: 'reacciones-voley', name: 'Vóley es vida', style: 'Varsity', occasion: 'Deportes',
  make: (s) => {
    const { round } = dims(s);
    return {
      bg: bg({ a: '#1E5AA8' }),
      layers: [
        asset('voley', round ? 42 : 40, { x: round ? 16 : 15, y: round ? 18 : 16, rot: 15 }),
        text('VÓLEY', { font: 'Anton', size: 12, color: '#FFFFFF', spacing: 0.4, x: round ? -5 : -7, y: round ? -11 : -12.5, ...drop('#0B2A5B', 0.8) }),
        text('ES VIDA', { font: 'Archivo Black', size: 5, color: '#FFD100', spacing: 0.5, x: round ? -10 : -10, y: round ? -3 : -3 }),
      ],
    };
  },
};

export default plantilla;
