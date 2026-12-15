import { text, type AreaTemplate } from '../../../botones/templates/kit';

/** Tiembla: cada letra por su lado. */
const LETRAS = [['a', -37, 2, -7], ['l', -23.5, -2, 6], ['a', -10, 1.5, -5], ['l', 3.5, -1.5, 7], ['a', 17, 2, -6], ['u', 35, -1, 6]] as const;
export default {
  order: 21,
  id: 'cus-gorro-alalau', name: 'Alalau', style: 'Tipográfico', occasion: 'Día del Cusco',
  product: 'gorro', zone: 'frente', base: '#1f3b6e',
  make: () => ({
    layers: LETRAS.map(([t, x, y, rot], i) => text(t, { name: `Letra ${i + 1}`, font: 'Titan One', size: 29, color: '#f8f8f6', x, y, rot })),
  }),
} satisfies AreaTemplate;
