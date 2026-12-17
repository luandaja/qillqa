import { caja, pon, text } from '../_taller/_b';
// sobre aéreo parado: las rayas corren oblicuas por los cuatro lados
const W = 76, H = 110, B = 6.4, PASO = 10.4, G = 5.2, S = 4;
const raya = (p: [number, number][]) => 'M' + p.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L') + 'Z';
const corta = (a: number, L: number) => Math.max(-L / 2, Math.min(L / 2, a)), rayas: string[] = [];
const nx = 7, px = W / nx, ny = 10, py = H / ny;
for (let i = 0; i < nx; i++) { const x = -W / 2 + px * (i + 0.28); for (const y of [-H / 2, H / 2 - B]) rayas.push(raya([[x + S * 0.4, y], [x + S * 0.4 + G, y], [x + G - S * 0.4, y + B], [x - S * 0.4, y + B]])); }
for (let i = 1; i < ny - 1; i++) { const y = -H / 2 + py * (i + 0.28); for (const x of [-W / 2, W / 2 - B]) rayas.push(raya([[x, y + S * 0.4], [x + B, y - S * 0.4], [x + B, y - S * 0.4 + G], [x, y + S * 0.4 + G]])); }
const A = '#1f2b4d', F = { font: 'Instrument Serif', color: A };
export default { order: 11, id: 'amor-sv-tomatodo-correo-2', name: 'Correo interno', style: 'Retro', occasion: 'San Valentín', product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: () => ({ layers: [
    pon('Rayas del sobre', '#c3242f', rayas),
    text('Andrea,', { ...F, name: 'Nombre', size: 19.4, x: -26, align: 'left', y: -13, maxW: 52 }),
    text('el escritorio', { ...F, name: 'Dirección 1', size: 12.6, x: -26, align: 'left', y: 6, maxW: 52 }), text('de al lado', { ...F, name: 'Dirección 2', size: 12.6, x: -26, align: 'left', y: 20, maxW: 52 }),
    pon('Renglones', A, [caja(-26, -2.4, 52, 0.9), caja(-26, 11.8, 52, 0.9), caja(-26, 25.8, 52, 0.9)]),
  ] }) };
