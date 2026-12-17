import { caja, hueco, pon, shape, text, type Layer } from '../_taller/_b';
// Polo de banda: la foto con luz de escenario, el nombre del artista encima, el título de la gira y la tabla de fechas con su estado.
// Cada columna va centrada en su sitio: al cambiar un lugar, la tabla no se descuadra.
const B = '#f6efe2', R = '#ff5a36', N = '#24272b';
const FECHAS = [['VIE 18', 'SOFÁ', 'AGOTADO'], ['SÁB 19', 'PARRILLA', 'AGOTADO'], ['DOM 20', 'COCINA', 'CANCELADO']];
const fila = ([d, l, e]: string[], i: number): Layer[] => { const y = 90.9 + i * 21.5, o = { font: 'Anton', y }; return [
  text(d, { ...o, name: `Fecha ${i + 1}`, size: 15, color: B, x: -94, maxW: 56 }), text(l, { ...o, name: `Lugar ${i + 1}`, size: 15, color: B, x: -8, maxW: 104 }), text(e, { ...o, name: `Estado ${i + 1}`, size: 15, color: R, x: 86, maxW: 68 })]; };
export default { order: 34, id: 'fam-foto-polo-gira', name: 'Papá, gira mundial', style: 'Fotos', occasion: 'Día del Padre', product: 'polo', zone: 'frente', base: N, tech: 'impreso',
  make: () => ({ layers: [
    { ...hueco('rect', 244, 0, -55, { h: 186, filter: { mode: 'duo', dark: '#1a0f12', light: '#ff7a3c', contrast: 60, bright: -14 } }), photo: '', muestra: 'papa@515,420,380,190' },
    shape('rect', 244.4, { name: 'Penumbra', h: 104, y: -13.6, fill: N + '00', fill2: N, gradient: true }),
    text('PAPÁ', { name: 'Artista', font: 'Archivo Black', size: 84, color: B, y: 8, maxW: 244 }),
    text('GIRA MUNDIAL 2027', { name: 'Gira', font: 'Anton', size: 34, color: R, y: 60, maxW: 244 }),
    pon('Rayas de la tabla', B, [78.5, 100, 121.5, 143].map((y) => caja(-122, y, 244, 0.9))),
    ...FECHAS.flatMap(fila),
  ] as Layer[] }) };
