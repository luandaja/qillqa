// Familia y ocasiones: San Valentín, Día de la Madre, Día del Padre, baby shower, boda y amistad.
// Mitad con marco (el contenido va dentro de la ventana, ver `inside()`), mitad sin marco.
// Todo en mm, origen al centro. Cara 50 (cuadrado) / 58 (círculo).
import { newFilter, type Filter, type TextLayer } from '../../model';
import { bg, dims, frame, inside, onBand, photo, ring, shape, text, type Template } from '../kit';

const look = (o: Partial<Filter>): Filter => ({ ...newFilter(), ...o });
/** Sombra desplazada nítida (de imprenta). */
const drop = (color: string, d = 0.8): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: color });

/** Texto sobre el tramo liso de una banda de `w` mm: mayúscula de w − 4 mm (2 mm de aire al borde de la cara y a la ventana). */
const bandText = (w: number, font = 'Bebas Neue', cap = 0.7) => ({ font, size: (w - 4) / cap, spacing: 0.35 });

const FAMILIA: Template[] = [
  /* ---------- San Valentín ---------- */
  {
    // anti-cursi: corazón partido por un rayo y la frase que todos conocen
    id: 'familia-en-visto', name: 'Me dejaste en visto', style: 'Punk', occasion: 'San Valentín',
    make: (s) => {
      const { round } = dims(s);
      const hy = round ? -4 : -3.5;
      const hw = round ? 23 : 22;
      return {
        bg: bg({ a: '#F4F1EA', grain: 0.25 }),
        layers: [
          text('ME DEJASTE', { font: 'Archivo Black', size: round ? 4.8 : 5.2, color: '#111111', spacing: 0.35, y: round ? -18 : -17.5 }),
          shape('heart', hw, { fill: '#E4002B', y: hy, rot: -8, name: 'Corazón' }),
          shape('rayo', hw * 0.95, { w: hw * 0.3, x: 0.5, y: hy + 0.5, rot: -8, fill: '#F4F1EA', name: 'Grieta' }),
          text('EN VISTO', { font: 'Anton', size: round ? 11.5 : 10.6, color: '#111111', spacing: 0.3, y: round ? 13 : 14, ...drop('#E4002B', 0.8) }),
        ],
      };
    },
  },
  {
    // cupón: ticket rojo con el tramo liso arriba y abajo
    id: 'familia-vale-beso', name: 'Vale por 1 beso', style: 'Eventos', occasion: 'San Valentín',
    make: (s) => {
      const { round } = dims(s);
      const fr = frame('ticket', { a: '#C8102E', b: '#FFF3E0', width: 8, gap: 'both' });
      const v = inside(s, fr);
      return {
        bg: bg({ a: '#FFF3E0' }),
        frame: fr,
        layers: [
          text('1', { font: 'Alfa Slab One', size: round ? 22 : 19, color: '#C8102E', y: v.y - (round ? 4 : 3.5), ...drop('#2B0D12', 0.9) }),
          text('BESO', { font: 'Alfa Slab One', size: round ? 9 : 8, color: '#2B0D12', spacing: 0.5, y: v.y + (round ? 10 : 8.5) }),
          onBand(s, fr, 'VALE POR', 'top', bandText(8)),
          onBand(s, fr, 'NO CADUCA', 'bottom', bandText(8)),
        ],
      };
    },
  },
  /* ---------- Día de la Madre ---------- */
  {
    // chicha: rayos, MAMÁ gigante con aureola y la banda de consigna
    id: 'familia-mama-modo-dios', name: 'Mamá modo dios', style: 'Chicha', occasion: 'Día de la Madre',
    make: (s) => {
      const { side, round } = dims(s);
      const by = round ? 12 : 11;
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FFC400', b: '#FFE500', tile: 9 }),
        layers: [
          ring('circle', round ? 24 : 22, 1.4, '#E4007C', { h: 5.5, y: round ? -17 : -16, rot: -6, name: 'Aureola' }),
          text('MAMÁ', { font: 'Bungee', size: round ? 13 : 12, color: '#111111', y: -3.5, ...drop('#E4007C', 1) }),
          shape('rect', side + 4, { h: 11, y: by, rot: -4, fill: '#E4007C', name: 'Banda' }),
          text('MODO DIOS', { font: 'Bungee', size: 5.6, color: '#FFFFFF', y: by, rot: -4, spacing: 0.3 }),
        ],
      };
    },
  },
  {
    // guirnalda de flores alrededor de la foto, el nombre en el tramo liso de abajo
    id: 'familia-mama-flores', name: 'Mamá linda (flores y foto)', style: 'Fotos', occasion: 'Día de la Madre',
    make: (s) => {
      const { side } = dims(s);
      const fr = frame('flores', { width: 8, gap: 'bottom' });
      const v = inside(s, fr);
      return {
        bg: bg({ a: '#F7E7CE' }),
        frame: fr,
        layers: [
          photo(side + 2, { x: v.x, y: v.y, filter: look({ sat: 8, contrast: 5 }) }),
          onBand(s, fr, 'MAMÁ LINDA', 'bottom', { ...bandText(8), size: 5.4, spacing: 0.2, color: '#8C3B1F' }),
        ],
      };
    },
  },
  /* ---------- Día del Padre ---------- */
  {
    // trofeo de barrio: laureles dorados, PA/PÁ apilado al centro, la frase en los tramos lisos
    id: 'familia-papa-barrio', name: 'El mejor papá del barrio', style: 'Premios', occasion: 'Día del Padre',
    make: (s) => {
      const { round } = dims(s);
      const fr = frame('laurel', { a: '#2A4F86', b: '#E9C46A', width: 8, gap: 'both' });
      const v = inside(s, fr);
      return {
        bg: bg({ a: '#2A4F86' }),
        frame: fr,
        layers: [
          text('PA\nPÁ', { font: 'Alfa Slab One', size: round ? 14 : 12, color: '#F4EDE1', spacing: 0.4, y: v.y + 0.6, ...drop('#152B4F', 0.9) }),
          onBand(s, fr, 'EL MEJOR', 'top', bandText(8)),
          onBand(s, fr, 'DEL BARRIO', 'bottom', bandText(8)),
        ],
      };
    },
  },
  {
    // camisa de franela a cuadros + banda crema: JEFE gigante
    id: 'familia-papa-parrilla', name: 'Jefe de la parrilla', style: 'Gráfico', occasion: 'Día del Padre',
    make: (s) => {
      const { side, round } = dims(s);
      return {
        bg: bg({ kind: 'pattern', pattern: 'escoces', a: '#6E1414', b: '#C8302C', c: '#F2B705', tile: 16, alpha: 0.75 }),
        layers: [
          shape('rect', side + 4, { h: round ? 27 : 26, fill: '#FFF4E0', name: 'Banda' }),
          text('JEFE', { font: 'Anton', size: round ? 17 : 16, color: '#18211D', spacing: 0.6, y: -2.6, ...drop('#C8302C', 1) }),
          text('DE LA PARRILLA', { font: 'Anton', size: 5, color: '#C8302C', spacing: 0.9, y: round ? 8.4 : 8.2 }),
        ],
      };
    },
  },
  /* ---------- Baby shower ---------- */
  {
    // la ecografía en duotono, luna de adorno y la noticia en una banda
    id: 'familia-ya-viene', name: 'Ya viene el bebé (eco)', style: 'Kawaii', occasion: 'Baby shower',
    make: (s) => {
      const { F, side, round } = dims(s);
      const m = F * 0.62;
      const py = round ? -7 : -6.5;
      const p = photo(m + 2, { y: py, filter: look({ mode: 'duo', dark: '#1E3D40', light: '#CDEDE6', contrast: 10 }) });
      p.mask = { shape: 'circle', size: m, stroke: 1.4, color: '#FFFFFF', x: 0, y: py };
      const top = round ? 8 : 7; // borde de arriba de la banda
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#FFFFFF', b: '#FFE29A', tile: 8, alpha: 0.6 }),
        layers: [
          p,
          shape('luna', 9, { fill: '#2F5D62', stroke: 0.8, strokeColor: '#FFFFFF', x: round ? 15 : 14, y: round ? -16 : -17, rot: -20, name: 'Luna' }),
          shape('rect', side + 4, { h: side / 2 - top + 2, y: (top + side / 2 + 2) / 2, fill: '#2F5D62', name: 'Banda' }),
          text('¡YA VIENE\nEL BEBÉ!', { font: 'Fredoka Variable', weight: 700, size: round ? 6.2 : 6, color: '#FFE29A', spacing: 0.3, y: round ? 16.6 : 15.5 }),
        ],
      };
    },
  },
  /* ---------- Boda ---------- */
  {
    // foto en blanco y negro con borde de encaje, banda verde salvia con la noticia y la fecha en el tramo liso
    id: 'familia-se-casan', name: '¡Se casan! (encaje y foto)', style: 'Fotos', occasion: 'Boda',
    make: (s) => {
      const { side, round } = dims(s);
      const fr = frame('encaje', { a: '#FFFFFF', b: '#A88B5E', width: 7, gap: 'bottom' });
      const v = inside(s, fr);
      const top = v.y + (round ? 3 : 4);
      return {
        bg: bg({ a: '#4F6D5A' }),
        frame: fr,
        layers: [
          photo(side + 2, { filter: look({ mode: 'bn', contrast: 10 }) }),
          shape('rect', side + 4, { h: side / 2 - top + 2, y: (top + side / 2 + 2) / 2, fill: '#4F6D5A', name: 'Banda' }),
          text('¡Se casan!', { font: 'DM Serif Display', size: round ? 7.4 : 6.4, color: '#FFFFFF', y: top + (round ? 6.5 : 5.5) }),
          onBand(s, fr, '12 · 06 · 2027', 'bottom', { ...bandText(7), size: 4, color: '#6E5631' }),
        ],
      };
    },
  },
  /* ---------- Amistad ---------- */
  {
    // polaroid: la foto arriba y la dedicatoria escrita con plumón en el borde ancho de abajo
    id: 'familia-amigas-polaroid', name: 'Amigas x siempre (polaroid)', style: 'Fotos', occasion: 'Amistad',
    make: (s) => {
      const { round } = dims(s);
      const fr = frame('polaroid', { width: 6 });
      const v = inside(s, fr);
      return {
        bg: bg({ a: '#FBFAF6' }),
        frame: fr,
        layers: [
          photo(v.w + 4, { x: v.x, y: v.y, filter: look({ sat: 10, contrast: 6 }) }),
          text('AMIGAS\nX SIEMPRE', { font: 'Permanent Marker', size: round ? 5.2 : 6, color: '#2B59C3', rot: -3, y: round ? 18.4 : 16.9 }),
        ],
      };
    },
  },
  {
    // MI CAUSITA: la palabra y una tajada de causa (papa amarilla, relleno y aceituna)
    id: 'familia-mi-causita', name: 'Mi causita', style: 'Gráfico', occasion: 'Amistad',
    make: (s) => {
      const { round } = dims(s);
      const cw = round ? 26 : 24, ch = cw * 0.7;
      const cy = round ? -12.5 : -11;
      const ink = '#14403A';
      return {
        bg: bg({ a: '#1F7368' }),
        layers: [
          shape('rounded', cw, { h: ch, x: 0.9, y: cy + 0.9, fill: ink, name: 'Sombra' }),
          shape('rounded', cw, { h: ch, y: cy, fill: '#F7C531', name: 'Causa' }),
          shape('rect', cw, { h: ch * 0.16, y: cy - ch * 0.14, fill: '#FFF4D6', name: 'Relleno' }),
          shape('rect', cw, { h: ch * 0.16, y: cy + ch * 0.2, fill: '#FFF4D6', name: 'Relleno' }),
          shape('circle', cw * 0.22, { h: cw * 0.17, y: cy - ch / 2 - 0.4, fill: ink, name: 'Aceituna' }),
          text('MI', { font: 'Archivo Black', size: 6, color: '#FFF4D6', spacing: 0.5, y: round ? 2 : 2.5 }),
          text('CAUSITA', { font: 'Anton', size: round ? 12.5 : 12, color: '#FFF4D6', spacing: 0.4, y: round ? 13 : 13.5, ...drop(ink, 0.9) }),
        ],
      };
    },
  },
];

export default FAMILIA;
