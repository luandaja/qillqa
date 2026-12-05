// Retro, Varsity, Premios y Kawaii: soles setenteros, insignias de equipo, rosetas y caritas.
// Todo en mm, origen al centro. Cada plantilla se arma para cuadrado (cara 50) y círculo (cara 58).
import type { Layer } from '../../model';
import { arc, band, bg, dims, photo, ring, shape, text, type Template } from '../kit';

/** Carita kawaii: ojos con brillo, cachetes y sonrisa. `k` = escala (1 ≈ cara de 20 mm). */
const carita = (cx: number, cy: number, k: number, ink: string, blush: string): Layer[] => [
  shape('circle', 4.4 * k, { h: 2.6 * k, x: cx - 7 * k, y: cy + 2.6 * k, fill: blush, name: 'Cachete' }),
  shape('circle', 4.4 * k, { h: 2.6 * k, x: cx + 7 * k, y: cy + 2.6 * k, fill: blush, name: 'Cachete' }),
  shape('circle', 3 * k, { x: cx - 4.6 * k, y: cy, fill: ink, name: 'Ojo' }),
  shape('circle', 3 * k, { x: cx + 4.6 * k, y: cy, fill: ink, name: 'Ojo' }),
  shape('circle', 1.1 * k, { x: cx - 4.1 * k, y: cy - 0.6 * k, fill: '#ffffff', name: 'Brillo' }),
  shape('circle', 1.1 * k, { x: cx + 5.1 * k, y: cy - 0.6 * k, fill: '#ffffff', name: 'Brillo' }),
  shape('arcoiris', 5 * k, { h: 2.5 * k, inner: 0.5, rot: 180, y: cy + 2.4 * k, fill: ink, name: 'Sonrisa' }),
];

const RETRO: Template[] = [
  {
    // sol saliendo del borde de abajo, rodeado de arcoíris; palabra gorda arriba
    id: 'retro-sol', name: 'Buena onda', style: 'Retro',
    make: (s) => {
      const { side, round } = dims(s);
      const k = round ? 1.1 : 1;
      const base = side / 2; // los arcos nacen en el borde del corte
      const rings: [number, string][] = [[27, '#6A040F'], [23.5, '#E85D04'], [20, '#FFBA08'], [16.5, '#FFF3B0'], [14.5, '#E85D04']];
      return {
        bg: bg({ a: '#FFF3B0' }),
        layers: [
          ...rings.map(([r0, fill]) => {
            const r = r0 * k;
            return shape('semicirculo', 2 * r, { h: r, y: base - r / 2, fill, name: 'Arco' });
          }),
          text('BUENA\nONDA', { font: 'Shrikhand', size: 10.5, color: '#6A040F', y: round ? -8 : -10, shadowX: 0.8, shadowY: 0.8, shadowBlur: 0, shadowColor: '#E85D04' }),
        ],
      };
    },
  },
  {
    // margarita gigante que sale por una esquina y palabra inclinada
    id: 'retro-margarita', name: 'Chévere', style: 'Retro',
    make: (s) => {
      const { F, round } = dims(s);
      const k = F / 50;
      const big = 42 * k, small = round ? 12 : 13;
      // la grande sale por la esquina de abajo (en el círculo se asoma más para que se vea el centro)
      const [bx, by] = round ? [14, 15] : [17, 19];
      const [sx, sy] = round ? [-12, -18] : [-15, -17];
      return {
        bg: bg({ a: '#F2CC8F' }),
        layers: [
          shape('margarita', big, { points: 18, inner: 0.34, fill: '#ffffff', x: bx, y: by, name: 'Margarita' }),
          shape('circle', big * 0.27, { fill: '#E07A5F', x: bx, y: by, name: 'Centro' }),
          shape('margarita', small, { points: 14, inner: 0.36, fill: '#ffffff', x: sx, y: sy, name: 'Margarita chica' }),
          shape('circle', small * 0.28, { fill: '#E07A5F', x: sx, y: sy, name: 'Centro' }),
          text('chévere', { font: 'Shrikhand', size: round ? 10.6 : 9.6, color: '#3D405B', y: -5 * k, rot: -7, shadowX: 0.9, shadowY: 0.9, shadowBlur: 0, shadowColor: '#E07A5F' }),
        ],
      };
    },
  },
  {
    // foto en arco sobre rayos de sol, banda sólida abajo con el texto
    id: 'retro-foto', name: 'Ya fue (foto)', style: 'Retro',
    make: (s) => {
      const { F, side, round } = dims(s);
      const k = F / 50;
      const m = round ? 40 : 36;
      const top = (round ? 11 : 10);
      const p = photo(m + 2, { y: -1 });
      p.mask = { shape: 'arch', size: m, stroke: 1.2, color: '#F7E7CE' };
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#E89B4A', b: '#D9822B', tile: 7 }),
        layers: [
          p,
          shape('rect', side, { h: side / 2 - top, y: (side / 2 + top) / 2, fill: '#8C3B1F', name: 'Banda' }),
          text('YA FUE', { font: 'Shrikhand', size: 10 * k, color: '#F7E7CE', y: top + 6.5 * k, shadowX: 0.8, shadowY: 0.8, shadowBlur: 0, shadowColor: '#D9822B' }),
        ],
      };
    },
  },
  {
    // inicial gigante con doble contorno, costura y nombre en arco
    id: 'varsity-inicial', name: 'Inicial varsity', style: 'Varsity',
    make: (s) => {
      const { F, round } = dims(s);
      const k = F / 50;
      return {
        bg: bg({ a: '#23704F' }),
        layers: [
          ring(round ? 'circle' : 'rounded', F - 7, 0.6, '#F5F0E1', { dash: 1.2, name: 'Costura' }),
          text('M', { font: 'Alfa Slab One', size: 30, color: '#F5F0E1', y: round ? -2 : -3, outline: 1, outlineColor: '#E0B43A', shadowX: 1, shadowY: 1, shadowBlur: 0, shadowColor: '#0E3B29' }),
          arc(s, 'MARTINA', 'bottom', { font: 'Alfa Slab One', size: 5, color: '#F5F0E1', spacing: 0.5, inset: 6.6 }),
        ],
      };
    },
  },
  {
    // insignia de equipo: banda con texto en aro y número grande al centro
    id: 'varsity-equipo', occasion: 'Deportes', name: 'Equipo 07', style: 'Varsity',
    make: (s) => {
      const { F, R } = dims(s);
      const size = 4.2, inset = 3.5, width = size + 2.8;
      const inner = R - inset - width;
      return {
        bg: bg({ kind: 'pattern', pattern: 'diagonal', a: '#ffffff', b: '#E84A27', alpha: 0.16, tile: 8 }),
        layers: [
          shape('circle', inner * 2, { fill: '#FFF5E6', name: 'Centro' }),
          ...band(s, 'EQUIPO', 'CAMPEONES', { inset, size, color: '#1D3557', ink: '#FFF5E6', font: 'Alfa Slab One', spacing: 0.5 }),
          shape('star', 3.4, { x: -(R - inset - width / 2), fill: '#E84A27', name: 'Estrella' }),
          shape('star', 3.4, { x: R - inset - width / 2, fill: '#E84A27', name: 'Estrella' }),
          text('07', { font: 'Alfa Slab One', size: inner * 0.95, color: '#1D3557', y: 0.5, shadowX: 0.8, shadowY: 0.8, shadowBlur: 0, shadowColor: '#E84A27' }),
        ],
      };
    },
  },
  {
    // roseta: sello festoneado con costura y cinta a sangre
    id: 'premio-roseta', name: '1.er puesto', style: 'Premios',
    make: (s) => {
      const { F } = dims(s);
      const k = F / 50;
      const w = 36 * k, cy = -5 * k;
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#F3E1B6', b: '#FFF8E7', tile: 6 }),
        layers: [
          shape('sello', w, { points: 20, inner: 0.9, fill: '#E9C46A', y: cy, name: 'Sello' }),
          ring('circle', w * 0.76, 0.6, '#7A0019', { dash: 1, y: cy, name: 'Costura' }),
          text('1.er', { font: 'Abril Fatface', size: 12 * k, color: '#7A0019', y: cy - 1 * k }),
          shape('cinta', F * 1.12, { h: F * 0.34, y: 15 * k, fill: '#7A0019', name: 'Cinta' }),
          text('PUESTO', { font: 'Alfa Slab One', size: 5.4 * k, color: '#FFF8E7', spacing: 0.5, y: 15 * k - F * 0.34 * 0.125 }),
        ],
      };
    },
  },
  {
    // laurel con nota 20 al centro y texto en aro arriba y abajo
    id: 'premio-laurel', occasion: 'Día del Maestro', name: 'Mejor profe', style: 'Premios',
    make: (s) => {
      const { round } = dims(s);
      const lw = round ? 46 : 38, ly = 3;
      return {
        bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#FFF8E7', b: '#1E6F66', alpha: 0.14, tile: 9 }),
        layers: [
          shape('laurel', lw, { fill: '#E9C46A', y: ly, name: 'Laurel' }),
          text('20', { font: 'Abril Fatface', size: round ? 13 : 11.2, color: '#FFF8E7', y: ly - 0.8, shadowX: 0.7, shadowY: 0.7, shadowBlur: 0, shadowColor: '#C9962E' }),
          arc(s, 'MEJOR PROFE', 'top', { font: 'Alfa Slab One', size: 4.8, color: '#FFF8E7', spacing: 0.4 }),
        ],
      };
    },
  },
  {
    // nubecita con carita y palabra redonda
    id: 'kawaii-nube', name: 'Tranqui', style: 'Kawaii',
    make: (s) => {
      const { F } = dims(s);
      const k = F / 50;
      const cw = 38 * k, cy = -5 * k;
      return {
        bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#ffffff', b: '#CDB4DB', c: '#FFC8DD', alpha: 0.7, tile: 9 }),
        layers: [
          shape('nube', cw, { fill: '#ffffff', stroke: 0.8, strokeColor: '#3A3042', y: cy, name: 'Nube' }),
          ...carita(0, cy + 2 * k, 1.05 * k, '#3A3042', '#FFC8DD'),
          text('tranqui', { font: 'Fredoka Variable', weight: 700, size: 10 * k, color: '#3A3042', y: 15 * k }),
        ],
      };
    },
  },
  {
    // carita de flor festoneada, palabra en quechua
    id: 'kawaii-kusi', name: 'Kusi', style: 'Kawaii',
    make: (s) => {
      const { F } = dims(s);
      const k = F / 50;
      const w = 34 * k, cy = -4 * k;
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#FF8FAB', b: '#FFD6E0', alpha: 0.45, tile: 9 }),
        layers: [
          shape('sello', w, { points: 12, inner: 0.84, fill: '#ffffff', stroke: 0.8, strokeColor: '#5B3A29', y: cy, name: 'Carita' }),
          ...carita(0, cy, 1.15 * k, '#5B3A29', '#FF8FAB'),
          text('¡KUSI!', { font: 'Titan One', size: 7.5 * k, color: '#5B3A29', spacing: 0.4, y: cy + w / 2 + 5 * k }),
        ],
      };
    },
  },
];

export default RETRO;
