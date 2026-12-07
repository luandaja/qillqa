// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 5,
  // tríada: amarillo de la cara + libros rojo/verde/azul sobre cuaderno cuadriculado celeste; texto azul marino
  id: 'emojis-modo-chancon', name: 'Modo chancón (nerd y libros)', style: 'Gráfico', occasion: 'Graduación',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    const navy = '#1D3557';
    return {
      bg: bg({ kind: 'pattern', pattern: 'cuadricula', a: '#7FB2E5', b: '#FFFDF5', tile: 6, alpha: 0.5 }),
      layers: [
        asset('libros', 13 * k, { x: -14 * k, y: -15 * k, rot: -12 }),
        asset('nerd', round ? 28 : 27, { y: round ? -9.5 : -8 }),
        text('MODO', { font: 'Archivo Black', size: 5, color: navy, spacing: 0.8, y: round ? 7.5 : 8.5 }),
        text('CHANCÓN', { font: 'Anton', size: round ? 9.5 : 10, color: navy, spacing: 0.4, y: round ? 17.5 : 18.5, ...drop('#F2B705', 0.8) }),
      ],
    };
  },
};

export default plantilla;
