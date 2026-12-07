// peru: Fechas peruanas: Día del Cusco / Inti Raymi, Fiestas Patrias, Carnaval, Pascua y Primavera.
import { bg, frame, inside, onBand, type Template } from '../kit';
import { cap, crisp, sq } from './_comun';

/* ---------- Carnaval ---------- */
const plantilla: Template = {
  order: 7,
  style: 'Fiesta', occasion: 'Carnaval', id: 'peru-a-jugar', name: '¡A jugar! Carnaval (serpentinas)',
  make: (s) => {
    const fr = frame('serpentinas', { gap: 'bottom', b: '#E4007C', c: '#662D91', d: '#E4007C' });
    const win = inside(s, fr);
    const z = sq(s) ? 10.5 : 12.5;
    const z2 = z * 0.7;
    const hy = sq(s) ? 4 : 4.5;
    // «¡A» alineado a la izquierda de JUGAR!, encima, girando juntos
    const rot = -6, t = (rot * Math.PI) / 180;
    const dx = -(2.616 * z + 1.5) / 2 + (0.712 * z2) / 2, dy = -(0.43 * z + 2 + 0.43 * z2);
    const ax = dx * Math.cos(t) - dy * Math.sin(t), ay = dx * Math.sin(t) + dy * Math.cos(t);
    return {
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#FFF27A', b: '#FFE500', tile: 7 }),
      frame: fr,
      layers: [
        cap('¡A', 'Anton', z2, hy + ay, { x: ax, color: '#662D91', rot, ...crisp(0.8, '#F06EAA') }),
        cap('JUGAR!', 'Anton', z, hy, { color: '#662D91', spacing: 0.3, rot, ...crisp(0.9, '#F06EAA') }),
        onBand(s, fr, 'CARNAVAL', 'bottom', { font: 'Bebas Neue', size: 5, spacing: 0.8, color: '#E4007C' }),
      ].map((l) => ({ ...l, y: l.y + win.y })),
    };
  },
};

export default plantilla;
