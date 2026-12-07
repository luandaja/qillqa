// reacciones: Reacciones: memes hechos solo con la biblioteca libre (caras Fluent, iconos teñidos), amistad,
import { asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

/* ---------- Mascotas ---------- */
const plantilla: Template = {
  order: 8,
  id: 'reacciones-perro-jefe', name: 'Mi perro es mi jefe', style: 'Varsity', occasion: 'Mascotas',
  make: (s) => {
    const { round } = dims(s);
    return {
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#F2B705', b: '#FFD166', tile: 9, alpha: 0.5 }),
      layers: [
        asset('perro', round ? 32 : 30, { y: round ? -3 : -2.5 }),
        text('MI PERRO ES', { font: 'Archivo Black', size: round ? 4 : 4.2, color: '#13294B', spacing: 0.5, y: round ? -19.5 : -19.5 }),
        text('MI JEFE', { font: 'Anton', size: round ? 11 : 11.5, color: '#13294B', spacing: 0.4, y: round ? 16 : 16.5, ...drop('#FFFFFF', 0.7) }),
      ],
    };
  },
};

export default plantilla;
