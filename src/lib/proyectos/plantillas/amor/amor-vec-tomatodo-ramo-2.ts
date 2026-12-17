import { pincelada, hoja, text, type Layer, type Pt } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { lienzo } from '../lugares/_retablo';
import { capullo, qantu } from '../_taller/_madre-flores';
const R = '#c3242f', W = '#f8f8f6', c = { tubo: R, luz: W, boca: R, filo: W, caliz: W, calizLuz: R, hilo: W };
export default { order: 42, id: 'amor-vec-tomatodo-ramo-2', name: 'Vara de qantu', style: 'Ilustrado', occasion: 'Día de la Madre', product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => { const l = lienzo();
    l.pinta('Vara', W, pincelada([[23.4, -54, 2.4], [20, -38, 2.2], [11, -20, 2], [-2, -6, 1.8], [-10, 6, 1.5], [-12, 14, 1.2]]), pincelada([[17, -30, 1.8], [23, -24, 1.5], [24, -19, 1.2]]), pincelada([[4, -12, 1.6], [12, -7, 1.4], [14, -1, 1.2]]));
    l.pinta('Hojas', W, ...([[22, -46, 200, 12], [20, -38, -20, 11], [14, -25, 190, 13], [2, -10, 200, 12], [-6, 0, 170, 10]] as const).map(([x, y, g, L]) => { const a = (g * Math.PI) / 180; return hoja([x, y], [x + Math.cos(a) * L, y + Math.sin(a) * L] as Pt, L * 0.36, L * 0.05); }));
    qantu(l, 24, -20, -6, 1.5, c); qantu(l, 14, -2, 4, 1.9, c); qantu(l, -12, 13, 8, 2.05, c); capullo(l, -2, -6, 30, 1.1, c);
    return { layers: [...justas(l.capas()).map((q): Layer => (q.type === 'shape' && q.stroke ? { ...q, stroke: Math.max(0.9, q.stroke) } : q)), text('Marcela', { name: 'Nombre', font: 'Pacifico', size: 15, color: W, x: -15, y: -30, rot: -52, maxW: 52 })] }; } };
