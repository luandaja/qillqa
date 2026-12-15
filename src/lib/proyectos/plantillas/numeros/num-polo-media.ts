import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { VINYLS } from '../../../productos/catalogo';

const dato = (rotulo: string, valor: string, x: number) => [
  text(valor, { name: rotulo, font: 'Anton', size: 36, color: VINYLS.blanco, x, y: 72, maxW: 78 }),
  text(rotulo, { name: `Rótulo ${rotulo}`, font: 'Space Grotesk Variable', weight: 700, size: 13.5, color: VINYLS.blanco, x, y: 102, maxW: 78 }),
];
export default {
  order: 1,
  id: 'num-polo-media', name: 'La media, en números', style: 'Números', occasion: 'Números y récords',
  product: 'polo', zone: 'espalda', base: '#1f3b6e',
  make: () => ({
    layers: [
      text('21,1', { name: 'Kilómetros', font: 'Anton', size: 150, color: VINYLS.amarillo, y: -70, maxW: 256 }),
      text('kilómetros, Cusco', { name: 'Dónde', font: 'Space Grotesk Variable', weight: 700, size: 22, color: VINYLS.blanco, y: 18, maxW: 250 }),
      shape('rect', 256, { name: 'Raya', h: 3, y: 40, fill: VINYLS.blanco }),
      ...dato('tiempo', '1:58:40', -88), ...dato('por km', '5:37', 0), ...dato('dorsal', '1287', 88),
    ],
  }),
} satisfies AreaTemplate;
