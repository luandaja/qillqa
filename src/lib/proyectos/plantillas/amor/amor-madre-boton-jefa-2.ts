import { boton, n, pon, linea, text, type Layer, type Pt } from '../_taller/_b';
import { HILO, hebras, lentejuelas, pasos } from '../lugares/_bordado';
import { montera } from '../_taller/_madre-montera';
export default { order: 20, id: 'amor-madre-boton-jefa-2', name: 'La jefa (montera)', style: 'Artesanía', occasion: 'Día de la Madre',
  make: (s: any) => boton(s, '#f6ead2', () => { const M = montera(0, -10.4, 24.6, -6), az = '#1f2f86', azO = '#141e5c', ro = '#b4182c', roO = '#7c0f22', oro = '#f0b836';
    const arco = (k: number): Pt[] => [...M.anillo(k), M.anillo(k)[0]].map(M.m), Q = (...p: [number, number][]) => { const q = p.map((v) => M.m(v).map(n).join(' ')); return `M${q[0]}Q${q[1]} ${q[2]}`; };
    // cintas del plato: de la copa al canto, como rayos de rueda; y sobre la copa, la cruz
    const radios = [-155, -118, -62, -25, 25, 62, 118, 155].map((g) => { const c = Math.cos((g * Math.PI) / 180), v = Math.sin((g * Math.PI) / 180); return Q([c * 0.42, v * 0.13 + 0.01], [c * 0.6, v * 0.175], [c * 0.8, v * 0.215 + 0.05 * Math.abs(c * 0.8) ** 2.4]); });
    return [
      text('la jefa', { name: 'Título', font: 'Fraunces Variable', weight: 900, size: 15.4, color: '#2a1230', x: 0.4, y: 13.6, spacing: -0.4, maxW: 45 }),
      pon('Flecos, sombra', roO, M.franja(0.1, 0.33)), pon('Flecos', '#e0263a', M.flecos(38, 0.12, (t) => 0.25 + 0.05 * Math.abs(t), 0.036, 4)),
      pon('Ala', roO, [M.franja(-0.02, 0.14), M.plato]), pon('Terciopelo rojo', ro, M.aro(0.975)), pon('Terciopelo azul', az, M.aro(0.8)),
      linea('Cintas del plato', '#e0263a', 1.5, radios), linea('Cintas del plato, oro', oro, 0.45, radios),
      ...hebras('Galón de oro', oro, 0.62, [arco(0.8)]), ...hebras('Galón de oro, filo', '#ffe596', 0.3, [arco(0.955)]),
      ...lentejuelas('Lentejuelas', pasos(arco(0.882), 1.9).slice(0, -1).map((p): Pt => [p.x, p.y]), 0.95, '#ffe596', '#7c0f22'),
      pon('Cinta tejida', '#151238', M.franja(0, 0.14)), pon('Cinta, rombos', oro, M.rombos(23, 0.016, 0.124, 0.46)), pon('Cinta, ojos', '#e0263a', M.rombos(23, 0.046, 0.094, 0.24)), pon('Cinta, orillos', '#2f9a6a', [M.franja(-0.012, 0.012), M.franja(0.128, 0.15)]),
      pon('Copa, sombra', azO, M.C(M.COPA.map(([u, v, e]) => (e ? [u * 1.1, v * 1.1 + 0.02, 1] : [u * 1.1, v * 1.12 + 0.02])))), pon('Copa', '#2a3ea6', M.copa),
      pon('Cruz de la copa', '#e0263a', M.equis(0.045)), pon('Cruz de la copa, oro', oro, M.equis(0.014)),
    ] as Layer[]; }) };
