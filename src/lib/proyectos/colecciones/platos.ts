import { TONOS } from '../plantillas/_coleccion';
import type { Project } from '../proyecto';

/** Los platos con dibujo propio: al escribir el nombre en «Otro plato», se elige solo su dibujo y de dónde es. */
const PLATOS = [
  ['ceviche', 'Ceviche', 'Lima'], ['lomo-saltado', 'Lomo saltado', 'Lima'], ['aji-de-gallina', 'Ají de gallina', 'Lima'], ['causa', 'Causa', 'Lima'],
  ['anticuchos', 'Anticuchos', 'Lima'], ['huancaina', 'Papa a la huancaína', 'Huancayo'],
  ['rocoto-relleno', 'Rocoto relleno', 'Arequipa'], ['adobo-arequipeno', 'Adobo arequipeño', 'Arequipa'], ['chupe-de-camarones', 'Chupe de camarones', 'Arequipa'],
  ['soltero-de-queso', 'Soltero de queso', 'Arequipa'], ['ocopa', 'Ocopa', 'Arequipa'], ['queso-helado', 'Queso helado', 'Arequipa'],
  ['chiriuchu', 'Chiriuchu', 'Cusco'], ['cuy-al-horno', 'Cuy al horno', 'Tipón, Cusco'], ['lechon', 'Lechón', 'Cusco'], ['chicharron', 'Chicharrón', 'Saylla'],
  ['kapchi', 'Kapchi', 'Cusco'], ['adobo-cusqueno', 'Adobo cusqueño', 'Cusco'], ['timpu', 'Timpu', 'Carnaval, Cusco'],
] as const;
const probado = (id: string, n: number, tone: number, fecha: string) => {
  const [, name, about] = PLATOS.find((x) => x[0] === id)!;
  return { template: `col-plato-${id}`, label: name, tone, texts: { Número: `N.º ${n}`, Fecha: fecha, Dónde: about } };
};
const set = (id: string, name: string, about: string, pieces: [string, string][]): Project => ({ id, name, occasion: 'Comida', kind: 'set', about, pieces: pieces.map(([template, label]) => ({ template, label })) });

export default [
  {
    id: 'col-platos', name: 'Platos probados', occasion: 'Comida', kind: 'serie',
    about: 'Un imán por cada plato que probaste donde se hace: el número, dónde y cuándo. Hay 19 con dibujo propio de Perú, Arequipa y el Cusco, y calzan con los imanes de viaje.',
    pieces: [probado('chiriuchu', 1, 0, 'jun 2026'), probado('rocoto-relleno', 2, 1, 'ago 2026'), probado('ceviche', 3, 3, 'oct 2026')],
    serie: {
      add: 'Otro plato', count: 'Número', tones: TONOS,
      ask: [
        { layer: 'Plato', label: '¿Qué probaste?', hint: 'ROCOTO RELLENO' }, { layer: 'Dónde', label: '¿Dónde?', hint: 'Arequipa' }, { layer: 'Fecha', label: '¿Cuándo?', hint: 'ago 2027' },
      ],
      molds: PLATOS.map(([id, label]) => ({ template: `col-plato-${id}`, label })),
      places: PLATOS.map(([id, name, about]) => ({ name, about, mold: `col-plato-${id}` })),
    },
  },
  set('com-set-picanteria', 'Domingo de picantería', 'Los clásicos de la picantería arequipeña en botón, sticker, polo y tomatodo.', [
    ['com-boton-rocoto-relleno', 'Rocoto relleno'], ['com-boton-adobo-arequipeno', 'Adobo'], ['com-boton-chupe-de-camarones', 'Chupe'], ['com-stk-queso-helado', 'Queso helado'],
    ['com-polo-arequipa', 'Polo'], ['com-tomatodo-rocoto-relleno', 'Tomatodo'],
  ]),
  set('com-set-cusco', 'Mesa cusqueña', 'Del chiriuchu del Corpus al timpu de Carnaval: los platos del Cusco para la refri, la laptop y el polo.', [
    ['com-boton-chiriuchu', 'Chiriuchu'], ['com-boton-cuy-al-horno', 'Cuy al horno'], ['com-boton-chicharron', 'Chicharrón'], ['com-stk-kapchi', 'Kapchi'],
    ['com-polo-cusco', 'Polo'], ['com-tomatodo-timpu', 'Tomatodo'],
  ]),
  set('com-set-peru', 'Pa’ chuparse los dedos', 'Ceviche, lomo saltado, ají de gallina, causa, anticuchos y huancaína: el Perú en botones, stickers, polo y tomatodo.', [
    ['com-boton-ceviche', 'Ceviche'], ['com-boton-lomo-saltado', 'Lomo saltado'], ['com-boton-aji-de-gallina', 'Ají de gallina'], ['com-stk-causa', 'Causa'],
    ['com-stk-anticuchos', 'Anticuchos'], ['com-stk-huancaina', 'Huancaína'], ['com-polo-peru', 'Polo'], ['com-tomatodo-ceviche', 'Tomatodo'],
  ]),
] satisfies Project[];
