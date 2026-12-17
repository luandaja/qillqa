import { curva, hoja, ov, pincelada, pon, text } from '../_taller/_b';
import { enCaja } from '../_taller/_area';
// el cuy es el plato; lo demás va escrito adentro
const A = '#f3d23b', F = '#24272b';
const CUY = curva([[121, 8], [117, -8], [107, -24], [92, -38], [72, -45], [50, -48], [18, -60], [-26, -66], [-70, -58], [-102, -34], [-117, 0], [-116, 30], [-106, 50], [-99, 58, 1], [-104, 64], [-98, 68], [-62, 68], [-55, 63], [-62, 56], [-58, 52, 1], [-20, 57], [20, 55], [46, 50, 1], [49, 58], [46, 64], [51, 68], [76, 68], [82, 63], [75, 57], [72, 46, 1], [84, 40], [98, 35], [112, 29], [120, 20]]);
const PELO = [[-108, -6, -111, 12], [-106, 18, -107, 34], [-98, -22, -105, -8], [-97, 34, -94, 48], [-84, -44, -93, -35]].map(([a, b, c, d]) => hoja([a, b], [c, d], 2.6, 0.12));
export default { order: 7, id: 'cor-polo-chiriuchu-2', name: 'El chiriuchu, ingredientes', style: 'Tipográfico', occasion: 'Corpus Christi', product: 'polo', zone: 'frente', base: F, tech: 'impreso',
  make: () => ({ layers: [
    ...enCaja(244, 138, [pon('Cuy', A, [CUY, ...PELO,
      // oreja, ojo, hocico, dedos
      curva([[66, -40, 1], [58, -33], [56, -20], [62, -11], [71, -12], [75, -22], [73, -33]]), curva([[92, -13], [97, -16.5], [102, -13], [102, -7], [97, -4], [92, -7]]),
      pincelada([[117.4, 14, 1.2], [110, 18, 2], [102, 17, 1]]), pincelada([[112, -2, 1], [114.6, 2, 2.2], [113, 5, 1]]),
      pincelada([[-84, 64.5, 1.6], [-72, 64.2, 1.8], [-64, 64.6, 1.2]]), pincelada([[60, 64.4, 1.3], [68, 64, 1.8], [74, 64.4, 1.2]]),
      hoja([84, 8], [74, 20], 2.4, 0.3), hoja([90, 14], [82, 27], 2.4, 0.3), hoja([80, -2], [70, 8], 2.2, 0.3),
    ], { holes: true, y: -34 })]),
    pon('Brillo del ojo', A, ov(98.4, -12.4, 1.7), { y: -34 }),
    text('gallina, chorizo,\ncecina, queso,\ncancha, torreja,\ncochayuyo, huevera,\nrocoto y cuy', { name: 'Lista', font: 'Bricolage Grotesque Variable', weight: 800, size: 15.4, color: F, x: -21, y: -38, maxW: 160 }),
    text('chiriuchu', { name: 'Plato', font: 'Instrument Serif', size: 74, color: '#f5ecd6', y: 72, maxW: 238 }),
  ] }) };
