import { azar, boton, caja, n, pon, text } from '../../../proyectos/plantillas/_taller/_b';
const r = azar(77); let x = 0; const barras: string[] = []; while (x < 40) { const a = [0.35, 0.35, 0.7, 1.1][Math.floor(r(0, 4))]; barras.push(caja(16.6, -20.6 + x, 8.6, a)); x += a + [0.4, 0.4, 0.75, 1][Math.floor(r(0, 4))]; }
// la etiqueta que le ponen a la maleta
export default { order: 6, id: 'emojis-modo-avion-2', name: 'Modo avión', style: 'Retro', occasion: 'Memes',
  make: (s: any) => boton(s, '#f7f7f4', () => [
    pon('Franja', '#ff6a13', caja(-40, -40, 80, 24.4)), text('CUZ', { name: 'Destino', font: 'Archivo Black', size: 23, color: '#111111', x: -6.6, y: -1.8, maxW: 39 }),
    pon('Filetes', '#111111', [caja(-40, 8.4, 54.6, 0.5), caja(14.6, -15.6, 0.5, 60)]), pon('Código de barras', '#111111', barras.filter((_, i) => i > 4)),
    text('modo avión', { name: 'Modo', font: 'JetBrains Mono', weight: 700, size: 4.4, color: '#111111', x: -5.6, y: 12.6, maxW: 36 }), text('16 dic 2026', { name: 'Fecha', font: 'JetBrains Mono', weight: 500, size: 3.2, color: '#111111', x: -5.6, y: 18, maxW: 26 }),
    text('equipaje', { name: 'Franja, texto', font: 'JetBrains Mono', weight: 700, size: 3.6, color: '#111111', x: 0, y: -19, maxW: 34 }),
  ]) };
