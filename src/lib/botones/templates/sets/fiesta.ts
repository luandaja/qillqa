// Fotos, eventos y fiestas: cumpleaños, promo, baby shower, Navidad, mamá, credenciales.
// Las fotos son huecos (`photo()`): la dueña pone la suya y el filtro ya viene puesto.
import type { ShapeId } from '../../config';
import { newFilter, type Filter, type ImageLayer } from '../../model';
import { bg, dims, photo, shape, text, type Template } from '../kit';

/** Gira un punto local (x, y) `deg` grados: para mover piezas junto con un marco girado. */
const turn = (x: number, y: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};

const look = (o: Partial<Filter>): Filter => ({ ...newFilter(), ...o });

/** Foto a sangre: cubre toda la pieza (corte incluido). */
const fullPhoto = (s: ShapeId, o: Partial<ImageLayer> = {}) => photo(dims(s).side + 2, o);

const FIESTA: Template[] = [
  /* ---------- Fotos ---------- */
  {
    style: 'Fotos', id: 'foto-cumple', occasion: 'Cumpleaños', name: '¡Feliz cumple! con foto',
    make: (s) => {
      const { F, side, round } = dims(s);
      const top = round ? 6 : 11; // borde de arriba de la banda
      const ty = round ? 12.6 : 17.8; // línea media del texto
      const st = round ? 13.5 : 14.5; // centro del estallido
      return {
        bg: bg({ a: '#E63946' }),
        layers: [
          fullPhoto(s, { filter: look({ contrast: 10, sat: 10 }) }),
          shape('rect', side + 4, { name: 'Banda', h: side / 2 - top + 2, y: (top + side / 2 + 2) / 2, fill: '#E63946' }),
          text('¡FELIZ CUMPLE!', { font: 'Anton', size: round ? 6.8 : 7, color: '#FFFFFF', spacing: 0.15, y: ty, shadowX: 0.7, shadowY: 0.7, shadowBlur: 0, shadowColor: '#1D3557' }),
          shape('estallido', 16, { name: 'Estallido', points: 18, inner: 0.8, fill: '#FFD23F', x: st, y: -st, rot: 10 }),
          text('32', { font: 'Bungee', size: 6.6, color: '#1D3557', x: st, y: -st + 0.3, rot: 10 }),
        ],
      };
    },
  },
  {
    style: 'Fotos', id: 'foto-mi-gente', name: '¡Esa es mi gente! duotono',
    make: (s) => {
      const { side, round } = dims(s);
      const y = round ? 12 : 13.5;
      return {
        bg: bg({ a: '#3A0CA3' }),
        layers: [
          fullPhoto(s, { filter: look({ mode: 'duo', dark: '#3A0CA3', light: '#FF9BCB', contrast: 15 }) }),
          shape('rect', side * 1.4, { name: 'Banda', h: 17, y: y + 0.4, rot: -6, fill: '#FFE500' }),
          text('¡ESA ES\nMI GENTE!', { font: 'Bungee', size: round ? 6.2 : 6.2, color: '#3A0CA3', y, rot: -6, shadowX: 0.6, shadowY: 0.6, shadowBlur: 0, shadowColor: '#F72585' }),
        ],
      };
    },
  },
  {
    style: 'Fotos', id: 'foto-mejor-tia', occasion: 'Amistad', name: 'La mejor tía (rayos)',
    make: (s) => {
      const { F, round } = dims(s);
      const p = photo(F * 0.72, { y: -1, filter: look({ sat: 10 }) });
      p.mask = { shape: 'circle', size: F * 0.7, stroke: 1.6, color: '#FFF3B0' };
      const w = round ? 58 : 46;
      const cy = round ? 14.5 : 13.5; // centro de la cinta (la banda queda un poco más arriba)
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#E85D04', b: '#FFBA08', tile: 9 }),
        layers: [
          p,
          shape('cinta', w, { name: 'Cinta', y: cy, fill: '#9D0208' }),
          text('LA MEJOR TÍA', { font: 'Bebas Neue', size: round ? 8 : 7.3, color: '#FFF3B0', spacing: 0.3, y: cy - (w * 0.34) * 0.125 + 0.3 }),
        ],
      };
    },
  },
  {
    style: 'Fotos', id: 'foto-mama', occasion: 'Día de la Madre', name: 'Te amo, mamá',
    make: (s) => {
      const { F, round } = dims(s);
      const a = round ? 40 : 38;
      const p = photo(a + 2, { filter: look({ mode: 'sepia', contrast: 10 }) });
      p.mask = { shape: 'arch', size: a, stroke: 0, color: '#8C3B1F' };
      const top = round ? 8 : 7;
      return {
        bg: bg({ a: '#F7E7CE' }),
        layers: [
          shape('arch', a, { name: 'Sombra', x: 1.6, y: 1.6, fill: '#D9822B' }),
          p,
          shape('rect', 80, { name: 'Banda', h: 40, y: top + 20, fill: '#8C3B1F' }),
          text('TE AMO', { font: 'Bebas Neue', size: 5.4, color: '#F7E7CE', spacing: 1, y: top + 5 }),
          text('mamá', { font: 'Pacifico', size: round ? 10.5 : 10, color: '#FFFFFF', y: top + 12.5 }),
        ],
      };
    },
  },
  {
    style: 'Fiesta', id: 'fiesta-baby-shower', occasion: 'Baby shower', name: 'Baby shower en nube',
    make: (s) => {
      const { F, round } = dims(s);
      const w = F * 1.15;
      const y = round ? 18 : 16;
      return {
        bg: bg({ a: '#A9D6F5' }),
        layers: [
          fullPhoto(s, { filter: look({ bright: 5 }) }),
          shape('nube', w, { name: 'Nube sombra', x: 1.2, y: y - 1.2, fill: '#A9D6F5' }),
          shape('nube', w, { name: 'Nube', y, fill: '#FFF9EC' }),
          text('BABY\nSHOWER', { font: 'Fredoka Variable', weight: 700, size: 6.4, color: '#2D3142', spacing: 0.3, y: y - 1.5 }),
        ],
      };
    },
  },
  {
    style: 'Fiesta', id: 'fiesta-promo', occasion: 'Graduación', name: 'Promo 2026 (polaroid)',
    make: (s) => {
      const { round } = dims(s);
      const W = round ? 36.5 : 37, H = W * 1.17, rot = -5;
      const ph = W - 6;
      const [px, py] = turn(0, -H / 2 + 3 + ph / 2, rot);
      const [cx, cy] = turn(0, H / 2 - (H - ph - 6) / 2 - 0.6, rot);
      const [tx, ty] = turn(0, -H / 2, rot);
      return {
        bg: bg({ kind: 'pattern', pattern: 'confeti', a: '#F5F0E1', b: '#1F6B4F', c: '#E9C46A', tile: 9, alpha: 0.9 }),
        layers: [
          shape('rect', W, { name: 'Sombra', h: H, x: 1.4, y: 1.4, rot, fill: '#123F2E' }),
          shape('rect', W, { name: 'Polaroid', h: H, rot, fill: '#FFFDF5' }),
          photo(ph, { x: px, y: py, rot, filter: look({ contrast: 8 }) }),
          text('PROMO 2026', { font: 'Permanent Marker', size: 5.2, color: '#1F6B4F', x: cx, y: cy, rot }),
          shape('cinta-adhesiva', 15, { name: 'Cinta', h: 5, x: tx + 1, y: ty, rot: rot + 9, fill: '#E9C46A', opacity: 0.92 }),
        ],
      };
    },
  },
  /* ---------- Eventos ---------- */
  {
    style: 'Eventos', id: 'evento-hola-soy', name: 'Hola, soy (etiqueta)',
    make: (s) => {
      const { F, side, round } = dims(s);
      const bandEnd = round ? -10 : -9;
      return {
        bg: bg({ a: '#FFFFFF' }),
        layers: [
          shape('rect', side + 4, { name: 'Banda', h: side / 2 + bandEnd + 2, y: (bandEnd - side / 2 - 2) / 2, fill: '#E63946' }),
          text('HOLA, SOY', { font: 'Bungee', size: 6.4, color: '#FFFFFF', y: round ? -17 : -16, shadowX: 0.7, shadowY: 0.7, shadowBlur: 0, shadowColor: '#1D3557' }),
          text('Lucía', { font: 'Permanent Marker', size: 14, color: '#1D3557', y: round ? 5 : 6.5, rot: -3 }),
          shape('rect', side + 4, { name: 'Franja', h: 14, y: (round ? 19 : 20) + 7, fill: '#E63946' }),
        ],
      };
    },
  },
  {
    style: 'Eventos', id: 'evento-staff', name: 'Staff',
    make: (s) => {
      const { side, round } = dims(s);
      return {
        bg: bg({ kind: 'pattern', pattern: 'diagonal', a: '#FFD100', b: '#FFFFFF', tile: 9 }),
        layers: [
          shape('rect', side + 4, { name: 'Banda', h: 27, fill: '#0057B8' }),
          text('STAFF', { font: 'Bebas Neue', size: 21, color: '#FFFFFF', spacing: 0.6, y: -2.5, shadowX: 1, shadowY: 1, shadowBlur: 0, shadowColor: '#FFD100' }),
          text('ACCESO TOTAL', { font: 'Bebas Neue', size: 5.4, color: '#FFD100', spacing: 1.2, y: 8.5 }),
        ],
      };
    },
  },
  /* ---------- Fiesta ---------- */
  {
    style: 'Fiesta', id: 'fiesta-navidad', occasion: 'Navidad', name: 'Feliz Navidad',
    make: (s) => {
      const { F, round } = dims(s);
      return {
        bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#FFF4E0', b: '#1E6B45', c: '#F2B705', tile: 10, alpha: 0.22 }),
        layers: [
          shape('star', 11, { name: 'Estrella', fill: '#F2B705', y: round ? -15 : -13.5 }),
          text('Feliz', { font: 'Shrikhand', size: 8.5, color: '#F2B705', y: round ? -3 : -2.5 }),
          text('NAVIDAD', { font: 'Bebas Neue', size: round ? 14 : 12.5, color: '#FFF4E0', spacing: 0.6, y: round ? 9 : 9, shadowX: 0.9, shadowY: 0.9, shadowBlur: 0, shadowColor: '#D62828' }),
        ],
      };
    },
  },
];

export default FIESTA;
