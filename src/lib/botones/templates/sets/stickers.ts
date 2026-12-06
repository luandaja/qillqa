// Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
// Un asset grande y seguro como héroe (o acompañante fuerte) + tipografía corta. Todo en mm, origen al centro.
import { CURVE_K, frameWidth, type Frame, type TextLayer } from '../../model';
import { asset, bg, dims, frame, inside, onBand, shape, text, type Template } from '../kit';

type S = Parameters<typeof dims>[0];

/** Sombra desplazada nítida (de imprenta). */
const crisp = (d: number, color: string): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: color });

/** Alto de mayúscula por mm de `size`. */
const CAP: Record<string, number> = { Anton: 0.86, 'Bebas Neue': 0.7 };

/** Como `onBand`, pero la letra queda ≥ 2,1 mm dentro de la cara aunque la banda sea angosta. */
const bandText = (s: S, fr: Frame, t: string, where: 'top' | 'bottom', o: Partial<TextLayer>): TextLayer => {
  const { R, round } = dims(s);
  const l = onBand(s, fr, t, where, o);
  const cap = l.size * (CAP[l.font] ?? 0.72);
  const mid = R - Math.max(frameWidth(s, fr) / 2, 2.1 + cap / 2), up = where === 'top';
  return { ...l, y: up ? -mid : mid, curve: round ? (up ? 1 : -1) * (CURVE_K / mid) : 0 };
};

const STICKERS: Template[] = [
  /* ---------- Navidad ---------- */
  {
    // arbolito enorme dentro de las luces; «¡FELIZ NAVI!» en el tramo liso de abajo
    style: 'Fiesta', occasion: 'Navidad', id: 'stickers-feliz-navi', name: '¡Feliz Navi! (arbolito con luces)',
    make: (s) => {
      const fr = frame('luces', { width: 8.5, a: '#1E6B3A', b: '#FFFFFF', c: '#FFD23F', d: '#FF8FAB', gap: 'bottom' });
      const w = inside(s, fr);
      return {
        bg: bg({ a: '#FFF4E0' }),
        layers: [
          asset('arbol-navidad', w.w * 1.18, { x: w.x, y: w.y + w.r * 0.14 }),
          bandText(s, fr, '¡FELIZ NAVI!', 'bottom', { font: 'Anton', size: 5.6, spacing: 0.5, color: '#FFFFFF' }),
        ],
        frame: fr,
      };
    },
  },
  {
    // muñeco de nieve en pleno verano limeño: sangra por abajo a la derecha, gotitas de sudor
    style: 'Gráfico', occasion: 'Navidad', id: 'stickers-me-derrito', name: '¡Me derrito! (Navidad en Lima)',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      const navy = '#1D3557';
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FFC94A', b: '#FFB627', tile: 10 }),
        layers: [
          asset('muneco-nieve', 37 * k, { x: 11 * k, y: 15 * k }),
          shape('gota', 4.2 * k, { x: -5 * k, y: 11 * k, rot: -20, fill: '#2F80C0', name: 'Gota' }),
          text('¡ME\nDERRITO!', { font: 'Anton', size: round ? 9.6 : 8.3, color: navy, spacing: 0.3, x: round ? -7.5 : -8, y: round ? -11.5 : -12.5, rot: -6 }),
        ],
      };
    },
  },
  /* ---------- Año Nuevo ---------- */
  {
    // copas chocando grandes arriba, «¡SALUD!» gordo y el año chiquito
    style: 'Fiesta', occasion: 'Año Nuevo', id: 'stickers-salud-2027', name: '¡Salud! 2027 (brindis)',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      const gold = '#FFD23F';
      return {
        bg: bg({ kind: 'pattern', pattern: 'confeti', a: gold, b: '#6A3696', c: '#FF5FA2', tile: 10, alpha: 0.35 }),
        layers: [
          asset('brindis', 26 * k, { y: -8 * k }),
          text('¡SALUD!', { font: 'Anton', size: 12 * k, color: '#FFFFFF', spacing: 0.4, y: 11 * k, ...crisp(0.9, '#E4007C') }),
          text('2027', { font: 'Bungee', size: 4.6 * k, color: gold, spacing: 0.8, y: 20 * k }),
        ],
      };
    },
  },
  /* ---------- San Valentín ---------- */
  {
    // corazón en llamas que sangra por la esquina; consigna apilada, descentrada a propósito
    style: 'Consignas', occasion: 'San Valentín', id: 'stickers-me-gustas-harto', name: 'Me gustas harto',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.1 : 1;
      const yellow = '#FFD23F';
      return {
        bg: bg({ a: '#2B4A8B' }),
        layers: [
          asset('corazon-fuego', 34 * k, { x: 15.5 * k, y: 16.5 * k, rot: 14 }),
          text('ME\nGUSTAS\nHARTO', { font: 'Anton', size: 10 * k, color: yellow, spacing: 0.3, x: -7 * k, y: -6.5 * k }),
        ],
      };
    },
  },
  /* ---------- Cumpleaños ---------- */
  {
    // torta gigante dentro de un marco de estrellas; saludo en el tramo liso de arriba
    style: 'Kawaii', occasion: 'Cumpleaños', id: 'stickers-feliz-cumple-torta', name: 'Feliz cumple (torta y estrellas)',
    make: (s) => {
      const fr = frame('estrellas', { width: 8.5, a: '#D6245C', b: '#FFD23F', c: '#FFFFFF', gap: 'top' });
      const w = inside(s, fr);
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#FFE3A3', b: '#FFF3D6', tile: 8 }),
        layers: [
          asset('torta', w.w * 0.98, { x: w.x, y: w.y + w.r * 0.06 }),
          bandText(s, fr, 'FELIZ CUMPLE', 'top', { font: 'Anton', size: 5.2, spacing: 0.3, color: '#FFFFFF' }),
        ],
        frame: fr,
      };
    },
  },
  {
    // la edad enorme en serif setentera y un globo que se le escapa por la esquina
    style: 'Retro', occasion: 'Cumpleaños', id: 'stickers-30-y-bacan', name: '30 y bacán (globo)',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.1 : 1;
      const brown = '#8C3B1F';
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#F9D9A8', b: '#F7E7CE', tile: 9 }),
        layers: [
          asset('globo', 26 * k, { x: 15 * k, y: -15 * k, rot: -18, flip: true }),
          text('30', { font: 'Shrikhand', size: 26 * k, color: brown, x: -3 * k, y: 0, ...crisp(1, '#E07A5F') }),
          text('Y SIGO BACÁN', { font: 'Anton', size: 5.6 * k, color: brown, spacing: 0.6, y: round ? 16.5 : 16 }),
        ],
      };
    },
  },
  /* ---------- Día del Cusco ---------- */
  {
    // la llama enorme que sangra por abajo, aclarando quién es
    style: 'Andino', occasion: 'Día del Cusco', id: 'stickers-no-soy-alpaca', name: 'No soy alpaca (llama)',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      return {
        bg: bg({ kind: 'pattern', pattern: 'grada', a: '#F2B705', b: '#B3122E', tile: 10, alpha: 0.22 }),
        layers: [
          asset('llama', 36 * k, { x: 4 * k, y: 9 * k }),
          text('NO SOY\nALPACA', { font: 'Anton', size: round ? 9 : 8.4, color: '#F4EDE1', spacing: 0.4, x: round ? 2 : 3, y: round ? -12.5 : -13, ...crisp(0.8, '#1D3557') }),
        ],
      };
    },
  },
  {
    // el inti enorme sale detrás de dos cerros; el nombre de la fiesta va en la falda lisa del cerro
    style: 'Gráfico', occasion: 'Día del Cusco', id: 'stickers-inti-raymi', name: 'Inti Raymi (sol y cerros)',
    make: (s) => {
      const { round, side } = dims(s);
      const k = round ? 1.12 : 1;
      const plum = '#7E1D58';
      const base = 10 * k; // donde empieza la falda lisa
      return {
        bg: bg({ a: '#7CCBE3' }),
        layers: [
          asset('sol', 40 * k, { x: 3 * k, y: -9 * k }),
          shape('triangulo', 40 * k, { h: 26 * k, x: -13 * k, y: base - 12 * k, fill: plum, name: 'Cerro' }),
          shape('triangulo', 34 * k, { h: 20 * k, x: 14 * k, y: base - 9 * k, fill: plum, name: 'Cerro' }),
          shape('rect', side, { h: side / 2 - base + 1, y: (base + side / 2) / 2, fill: plum, name: 'Falda' }),
          text('INTI RAYMI', { font: 'Anton', size: 7.6 * k, color: '#FFD23F', spacing: 0.6, y: base + 6.5 * k }),
        ],
      };
    },
  },
  {
    // choclazo cusqueño dentro del escalonado; QOSQO en la banda
    style: 'Andino', occasion: 'Día del Cusco', id: 'stickers-choclazo', name: '¡Choclazo! (grada)',
    make: (s) => {
      const fr = frame('grada', { width: 8.5, a: '#F4EDE1', b: '#2A9D8F', c: '#264653', gap: 'top' });
      const w = inside(s, fr);
      const green = '#264653';
      return {
        bg: bg({ a: '#F4EDE1' }),
        layers: [
          asset('choclo', w.w * 0.7, { x: w.x - w.r * 0.04, y: w.y - w.r * 0.24, rot: -18 }),
          text('¡CHOCLAZO!', { font: 'Anton', size: 6.6, color: green, spacing: 0.3, x: w.x, y: w.y + w.r * 0.7 }),
          bandText(s, fr, 'QOSQO', 'top', { font: 'Anton', size: 5.6, spacing: 1.2, color: green }),
        ],
        frame: fr,
      };
    },
  },
  /* ---------- Fiestas Patrias ---------- */
  {
    // bandera como sticker inclinado (borde blanco y sombra) entre «CONTIGO» y un «PERÚ» gordo
    style: 'Varsity', occasion: 'Fiestas Patrias', id: 'stickers-contigo-peru', name: 'Contigo, Perú (bandera)',
    make: (s) => {
      const { round } = dims(s);
      const red = '#C20E1F';
      const fw = round ? 32 : 28, fh = fw / 1.5, fy = round ? -2 : -3.5, rot = -7;
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FBE3DF', b: '#FFF6EC', tile: 9 }),
        layers: [
          shape('rect', fw + 3.2, { h: fh + 3.2, x: 1, y: fy + 1, rot, fill: '#8E0B18', name: 'Sombra' }),
          shape('rect', fw + 3.2, { h: fh + 3.2, y: fy, rot, fill: '#FFFFFF', name: 'Borde' }),
          asset('peru', fw, { y: fy, rot }),
          text('CONTIGO', { font: 'Anton', size: 5.6, color: red, spacing: 1.4, y: round ? -19.5 : -19.5 }),
          text('PERÚ', { font: 'Alfa Slab One', size: 9, color: red, spacing: 0.4, y: round ? 19 : 17.5 }),
        ],
      };
    },
  },
  /* ---------- Halloween ---------- */
  {
    // calabaza gigante asomando desde abajo pidiendo lo suyo
    style: 'Fiesta', occasion: 'Halloween', id: 'stickers-y-mis-dulces', name: '¿Y mis dulces? (calabaza)',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      return {
        bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#7A4FB0', b: '#5E3A87', c: '#7A4FB0', tile: 10 }),
        layers: [
          asset('calabaza', 38 * k, { y: 10 * k }),
          text('¿Y MIS\nDULCES?', { font: 'Titan One', size: 8 * k, color: '#FFB627', spacing: 0.2, y: -14 * k, ...crisp(0.8, '#2E1A47') }),
        ],
      };
    },
  },
  /* ---------- Baby shower ---------- */
  {
    // pollito saliendo del huevo dentro del festón
    style: 'Kawaii', occasion: 'Baby shower', id: 'stickers-ya-sale', name: '¡Ya sale! (pollito)',
    make: (s) => {
      const fr = frame('feston', { width: 8, a: '#7CC6B3', b: '#FFFFFF', gap: 'bottom' });
      const w = inside(s, fr);
      return {
        bg: bg({ a: '#FFF6D6' }),
        layers: [
          asset('pollito', w.w * 0.98, { x: w.x, y: w.y - w.r * 0.02 }),
          bandText(s, fr, '¡YA SALE!', 'bottom', { font: 'Anton', size: 5.6, spacing: 0.6, color: '#1D3557' }),
        ],
        frame: fr,
      };
    },
  },
  /* ---------- Graduación ---------- */
  {
    // birrete volando sobre la despedida, entre laureles
    style: 'Premios', occasion: 'Graduación', id: 'stickers-chau-cole', name: '¡Chau, cole! (birrete)',
    make: (s) => {
      const fr = frame('laurel', { width: 6.5, a: '#264A7A', b: '#E9C46A' });
      const w = inside(s, fr);
      const navy = '#264A7A';
      return {
        bg: bg({ a: '#FFF4E0' }),
        layers: [
          asset('birrete', w.w * 0.56, { x: w.x + w.r * 0.14, y: w.y - w.r * 0.48, rot: -14 }),
          text('¡CHAU,\nCOLE!', { font: 'Anton', size: 9.6 * (w.r / 18.5), color: navy, spacing: 0.4, x: w.x, y: w.y + w.r * 0.28, ...crisp(0.8, '#E9C46A') }),
        ],
        frame: fr,
      };
    },
  },
];

export default STICKERS;
