import { asset, bg, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';

/** Ocho cábalas alrededor: dibujo, nombre y color de su ficha. */
const CABALAS = [
  ['maleta', 'Maleta', '#ffe08a'], ['trebol', 'Trébol', '#ffffff'], ['brindis', 'Brindis', '#ff9db5'], ['reloj', 'Doce en punto', '#bfe9e2'],
  ['dos-corazones', 'Amor', '#ffe08a'], ['vela', 'Vela', '#ffffff'], ['fuegos-artificiales', 'Cohetes', '#ff9db5'], ['calzon', 'Calzón amarillo', '#bfe9e2'],
] as const;
const CALZON = 'M-5 -3.4L5 -3.4L5.2 -0.6C3 0 1.8 1.6 1.4 3.6L-1.4 3.6C-1.8 1.6 -3 0 -5.2 -0.6Z';

export default {
  order: 43,
  id: 'temp-vec-an-cabalas', name: 'Mis cábalas', style: 'Ilustrado', occasion: 'Año Nuevo',
  make: (s) => enCara(s, {
    bg: bg({ kind: 'pattern', a: '#f5c24c', b: '#1b2a5c', c: '#ffffff', pattern: 'estrellas', tile: 8, alpha: 0.3 }),
    layers: [
      ...CABALAS.flatMap(([id, name, color], i) => {
        const a = (i * Math.PI) / 4, x = 20 * Math.sin(a), y = -20 * Math.cos(a), g = { group: `cabala-${i + 1}` };
        return [
          shape('circle', 14, { name: `Ficha ${i + 1}`, x, y, fill: color, ...g }),
          id === 'calzon' ? drawing(CALZON, [10.4, 7], { name, x, y: y + 0.2, w: 9.4, h: 6.4, fill: '#f7c600', stroke: 0.5, strokeColor: '#1b2a5c', ...g })
            : asset(id, id === 'fuegos-artificiales' ? 8 : 9, { name, x, y, ...(id === 'vela' ? { tint: '#e6334f' } : {}), ...g }),
        ];
      }),
      text('MIS CÁBALAS', { name: 'Título', font: 'Titan One', size: 4.2, color: '#ffffff', y: -4.8, maxW: 23 }),
      text('2027', { name: 'Año', font: 'Alfa Slab One', size: 9.6, color: '#f5c24c', y: 3.4, maxW: 24 }),
    ],
  }),
} satisfies Template;
