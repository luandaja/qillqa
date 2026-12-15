import { asset, drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { repetir } from '../_piezas';

const B = '#f8f8f6', AZUL = '#2763b3', MENTA = '#9ed8c3', VERDE = '#1f8a4c', MORADO = '#6a3d9a', AMARILLO = '#f3d23b', NARANJA = '#ea7b2e';
/** Ventana en arco de 74 × 160. */
const ARCO = 'M-37 80L-37 -43A37 37 0 0 1 37 -43L37 80Z';
const ventana = (name: string, x: number, fill: string) => drawing(ARCO, [74, 160], { name, x, y: -50, fill });

export default {
  order: 42,
  id: 'peru-vec-polo-regiones', name: 'Tres ventanas del Perú', style: 'Ilustrado', occasion: 'Fiestas Patrias',
  product: 'polo', zone: 'frente', base: '#24272b', tech: 'impreso',
  make: () => ({
    layers: [
      ventana('Costa', -82, AMARILLO), ventana('Sierra', 0, MENTA), ventana('Selva', 82, VERDE),
      shape('circle', 40, { name: 'Sol', x: -82, y: -84, fill: NARANJA }),
      asset('palmera', 60, { name: 'Palmera', tint: VERDE, x: -76, y: -52 }),
      drawing('M-37 -22C-25 -30 -13 -14 0 -22C13 -30 25 -14 37 -22L37 22L-37 22Z', [74, 44], { name: 'Mar', x: -82, y: 8, fill: AZUL }),
      asset('pescado', 34, { name: 'Pescado', x: -82, y: 10 }),
      drawing('M-37 30L-37 -6L-18 -30L-6 -14L10 -44L37 -2L37 30Z', [74, 88], { name: 'Nevado', y: 0, fill: MORADO }),
      drawing('M10 -44L0 -26L6 -29L11 -22L16 -28L22 -25.4ZM-18 -30L-25 -21L-19 -23L-12 -22Z', [74, 88], { name: 'Nieve', y: 0, fill: B }),
      asset('condor', 34, { name: 'Cóndor', x: 4, y: -92, rot: -8 }),
      asset('llama', 42, { name: 'Llama', x: -10, y: 9 }),
      ...repetir('hoja', 'Hoja', [[60, 12, 28, 200], [104, 10, 28, 60], [106, -34, 26, 10], [58, -40, 24, -70], [82, 12, 22, 130]], { tint: MENTA }),
      asset('loro', 46, { name: 'Loro', x: 83, y: -32 }),
      asset('mariposa', 18, { name: 'Mariposa', x: 72, y: -92, rot: -14 }),
      text('PERÚ', { name: 'Palabra', font: 'Alfa Slab One', size: 60, spacing: 8, color: B, x: 4, y: 82, maxW: 236 }),
      text('COSTA · SIERRA · SELVA', { name: 'Regiones', font: 'Archivo Black', size: 15, spacing: 1, color: AMARILLO, y: 126, maxW: 236 }),
    ],
  }),
} satisfies AreaTemplate;
