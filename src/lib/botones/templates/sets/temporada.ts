// Temporada: Navidad, Año Nuevo, Halloween y Canción Criolla (31 de octubre).
// Todo en mm, origen al centro. Con marco, el contenido vive dentro de la ventana (`inside()`).
import { CURVE_K, frameWidth, newFilter, type Filter, type Frame, type Layer, type TextLayer } from '../../model';
import { bg, dims, frame, inside, onBand, photo, shape, text, type Template } from '../kit';

const look = (o: Partial<Filter>): Filter => ({ ...newFilter(), ...o });

/** Sombra desplazada nítida (de imprenta). */
const crisp = (d: number, color: string): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: color });

/** Alto de mayúscula por mm de `size` (medido con la fuente del render). */
const CAP: Record<string, number> = { Anton: 0.86, 'Bebas Neue': 0.7 };

/**
 * Como `onBand`, pero sin salirse de la zona segura: la letra queda ≥ 2,1 mm dentro de la cara aunque
 * la banda sea angosta (si hace falta, el texto se corre hacia la ventana en vez de quedar centrado).
 */
const bandText = (s: Parameters<typeof dims>[0], fr: Frame, t: string, where: 'top' | 'bottom', o: Partial<TextLayer>): TextLayer => {
  const { R, round } = dims(s);
  const l = onBand(s, fr, t, where, o);
  const cap = l.size * (CAP[l.font] ?? 0.72);
  const mid = R - Math.max(frameWidth(s, fr) / 2, 2.1 + cap / 2), up = where === 'top';
  return { ...l, y: up ? -mid : mid, curve: round ? (up ? 1 : -1) * (CURVE_K / mid) : 0 };
};

/** Gira un punto (x, y) `deg` grados alrededor de (cx, cy). */
const turn = (x: number, y: number, deg: number, cx = 0, cy = 0): [number, number] => {
  const a = (deg * Math.PI) / 180, dx = x - cx, dy = y - cy;
  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
};

/** Racimo de uvas (3-2-1) con tallo y hoja; (cx, cy) = centro de la fila de arriba, `d` = diámetro de cada uva, `cut` = contorno de separación. */
const racimo = (cx: number, cy: number, d: number, grape: string, stem: string, cut: string): Layer[] => {
  const s = d * 0.92, h = d * 0.8;
  const pts: [number, number][] = [[-s, 0], [0, 0], [s, 0], [-s / 2, h], [s / 2, h], [0, 2 * h]];
  return [
    shape('rect', d * 0.22, { h: d * 0.9, x: cx, y: cy - d * 0.85, rot: 12, fill: stem, name: 'Tallo' }),
    shape('gota', d * 0.9, { x: cx - d * 0.75, y: cy - d * 0.95, rot: -60, fill: grape, name: 'Hoja' }),
    ...pts.map(([x, y]) => shape('circle', d, { x: cx + x, y: cy + y, fill: grape, stroke: d * 0.14, strokeColor: cut, name: 'Uva' })),
  ];
};

const TEMPORADA: Template[] = [
  /* ---------- Navidad ---------- */
  {
    // foto dentro del marco de acebo; el saludo va escrito en los tramos lisos de la banda
    style: 'Fotos', occasion: 'Navidad', id: 'temporada-navidad-foto', name: 'Jo jo jo (foto con acebo)',
    make: (s) => {
      const fr = frame('acebo', { width: 8.5, gap: 'top' });
      const w = inside(s, fr);
      return {
        bg: bg({ a: '#FFFFFF' }),
        layers: [
          photo(w.w + 2, { x: w.x, y: w.y, filter: look({ contrast: 8, sat: 8 }) }),
          bandText(s, fr, 'JO JO JO', 'top', { font: 'Anton', size: 5.4, spacing: 0.6, color: '#D62828' }),
        ],
        frame: fr,
      };
    },
  },
  {
    // panetón dibujado (cúpula dorada + papel) con la palabra en el papel; azul y oro, nada de rojo/verde
    style: 'Retro', occasion: 'Navidad', id: 'temporada-paneton-lover', name: 'Panetón lover',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      const navy = '#2A4D85', gold = '#F2CC6B', cream = '#FFF4E0';
      const pw = 36 * k, ph = 15 * k, py = (round ? 0 : 1) + ph / 2 - 6; // papel
      const dw = pw + 3, dh = 14 * k, dy = py - ph / 2 - dh / 2 + 0.01; // cúpula
      // pasas sobre la cúpula (x relativa al ancho, altura sobre la base)
      const pasas: [number, number][] = [[-0.3, 0.35], [-0.05, 0.62], [0.22, 0.3], [0.36, 0.62], [-0.33, 0.72], [0.02, 0.22]];
      return {
        bg: bg({ kind: 'pattern', pattern: 'estrellas', a: gold, b: navy, c: cream, tile: 10, alpha: 0.28 }),
        layers: [
          shape('semicirculo', dw, { h: dh, y: dy, fill: gold, name: 'Cúpula' }),
          ...pasas.map(([fx, fy]) => shape('circle', 2.2 * k, { h: 1.7 * k, x: fx * dw * 0.9, y: dy + dh / 2 - fy * dh, fill: navy, name: 'Pasa' })),
          shape('rect', pw, { h: ph, y: py, fill: cream, name: 'Papel' }),
          text('PANETÓN', { font: 'Anton', size: 9.5 * k, color: navy, spacing: 0.3, y: py }),
          text('lover', { font: 'Pacifico', size: 8.5 * k, color: gold, y: py + ph / 2 + 7 * k, rot: -4 }),
        ],
      };
    },
  },
  {
    // taza de chocolate con crema bajo las luces rosadas; «CHOCOLATADA» en el tramo liso de arriba
    style: 'Fiesta', occasion: 'Navidad', id: 'temporada-chocolatada', name: 'Chocolatada 2026',
    make: (s) => {
      const fr = frame('luces', { width: 7.2, a: '#D6336C', b: '#FFFFFF', c: '#BFEEDB', d: '#FFFFFF', gap: 'top' });
      const w = inside(s, fr);
      const k = w.r / 18.5;
      const brown = '#7A3E26', mint = '#BFEEDB';
      const mx = w.x - 2 * k, my = w.y + 4.5 * k, mw = 20 * k, mh = 16 * k;
      return {
        bg: bg({ a: mint }),
        layers: [
          shape('circle', 9 * k, { x: mx + mw / 2, y: my, filled: false, stroke: 2.6 * k, strokeColor: brown, name: 'Asa' }),
          shape('rounded', mw, { h: mh, x: mx, y: my, fill: brown, name: 'Taza' }),
          shape('nube', mw + 3 * k, { x: mx, y: my - mh / 2 - 2.2 * k, fill: '#FFFFFF', name: 'Crema' }),
          text('2026', { font: 'Bungee', size: 5.2 * k, color: '#FFFFFF', x: mx, y: my + 1.5 * k }),
          bandText(s, fr, 'CHOCOLATADA', 'top', { font: 'Bebas Neue', size: 5.4, spacing: 0.4, color: '#FFFFFF' }),
        ],
        frame: fr,
      };
    },
  },
  /* ---------- Año Nuevo ---------- */
  {
    // serpentinas alrededor, ventana dorada con el año grande
    style: 'Fiesta', occasion: 'Año Nuevo', id: 'temporada-feliz-2027', name: '¡Feliz 2027!',
    make: (s) => {
      const fr = frame('serpentinas', { b: '#FF1F8E', c: '#1D3557', d: '#FFD23F' });
      const w = inside(s, fr);
      const { round } = dims(s);
      const navy = '#1D3557';
      const big = round ? 13 : 11;
      return {
        bg: bg({ a: '#FFD23F' }),
        layers: [
          text('feliz', { font: 'Pacifico', size: big * 0.5, color: navy, x: w.x, y: w.y - big * 0.62 }),
          text('2027', { font: 'Titan One', size: big, color: navy, x: w.x, y: w.y + big * 0.3, ...crisp(0.9, '#FF1F8E') }),
        ],
        frame: fr,
      };
    },
  },
  {
    // «12» gigante con un racimo de uvas verdes que se le apoya encima
    style: 'Gráfico', occasion: 'Año Nuevo', id: 'temporada-12-uvas', name: '12 uvas',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      const purple = '#5A2D8C', lilac = '#E6DAFA', green = '#6BAF3A';
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#D7C4F5', b: lilac, tile: 9 }),
        layers: [
          text('12', { font: 'Titan One', size: 27 * k, color: purple, x: round ? -6.5 : -5, y: 0, ...crisp(1, green) }),
          ...racimo(round ? 12.5 : 12.5, round ? -14.5 : -13.5, 5 * k, green, purple, lilac),
          text('UVAS', { font: 'Archivo Black', size: 6 * k, spacing: 1.2, color: purple, y: 15.5 * k }),
        ],
      };
    },
  },
  {
    // calzón amarillo dibujado (cintura + piernas recortadas) entre dos líneas de texto
    style: 'Chicha', occasion: 'Año Nuevo', id: 'temporada-calzon-amarillo', name: 'Calzón amarillo',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.06 : 1;
      const mag = '#E4007C', yellow = '#FFE500', ink = '#111111';
      const cw = 28 * k, top = -8.5 * k, bh = 13 * k;
      const leg = 19 * k;
      const t: Partial<TextLayer> = { font: 'Anton', size: 9.5, color: '#FFFFFF', spacing: 0.4, ...crisp(0.8, ink) };
      return {
        bg: bg({ a: mag }),
        layers: [
          shape('rect', cw, { h: 3.4 * k, y: top + 1.7 * k, fill: yellow, name: 'Elástico' }),
          shape('rect', cw, { h: bh, y: top + 4.6 * k + bh / 2, fill: yellow, name: 'Calzón' }),
          shape('circle', leg, { x: -cw / 2 - 1 * k, y: top + 4.6 * k + bh + 1.5 * k, fill: mag, name: 'Pierna' }),
          shape('circle', leg, { x: cw / 2 + 1 * k, y: top + 4.6 * k + bh + 1.5 * k, fill: mag, name: 'Pierna' }),
          text('CALZÓN', { ...t, y: round ? -16.5 : -15.5 }),
          text('AMARILLO', { ...t, y: round ? 16.5 : 17, ...(round ? { size: 9.2, spacing: 0.2 } : {}) }),
        ],
      };
    },
  },
  /* ---------- Halloween ---------- */
  {
    // calabazas y velas alrededor; «¿DULCE O TRUCO?» en el tramo liso de abajo
    style: 'Fiesta', occasion: 'Halloween', id: 'temporada-modo-bruja', name: 'Modo bruja (calabazas)',
    make: (s) => {
      const fr = frame('halloween', { width: 7.2, gap: 'bottom', a: '#5E3A87' });
      const w = inside(s, fr);
      const k = w.r / 18.5;
      return {
        bg: bg({ a: '#F7E9C8' }),
        layers: [
          text('MODO\nBRUJA', { font: 'Anton', size: 10 * k, color: '#4B2A6B', spacing: 0.4, x: w.x, y: w.y - 1 * k, ...crisp(0.8, '#F28C28') }),
          bandText(s, fr, '¿DULCE O TRUCO?', 'bottom', { font: 'Bebas Neue', size: 5.4, spacing: 0.3, color: '#F7E9C8' }),
        ],
        frame: fr,
      };
    },
  },
  {
    // fantasma que se asoma desde abajo (sangra al corte), «¡BU!» arriba
    style: 'Kawaii', occasion: 'Halloween', id: 'temporada-fantasma-bu', name: 'Fantasma ¡bu!',
    make: (s) => {
      const { side, round } = dims(s);
      const k = round ? 1.12 : 1;
      const purple = '#3B1F5C';
      const gw = 32 * k, gtop = -5 * k, gh = side / 2 - gtop + 2;
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#F59A3A', b: '#EE8420', tile: 9 }),
        layers: [
          shape('arch', gw, { h: gh, y: gtop + gh / 2, fill: '#FFF8EC', name: 'Fantasma' }),
          shape('circle', 4.4 * k, { h: 6.4 * k, x: -5.2 * k, y: gtop + 11 * k, fill: purple, name: 'Ojo' }),
          shape('circle', 4.4 * k, { h: 6.4 * k, x: 5.2 * k, y: gtop + 11 * k, fill: purple, name: 'Ojo' }),
          shape('circle', 3.4 * k, { h: 4.4 * k, y: gtop + 18.5 * k, fill: purple, name: 'Boca' }),
          text('¡BU!', { font: 'Titan One', size: 13 * k, color: purple, y: -15 * k, ...crisp(0.8, '#FFF8EC') }),
        ],
      };
    },
  },
  /* ---------- Canción Criolla ---------- */
  {
    // foto en sepia dentro de una guirnalda de claveles rojos; banda roja con «¡JARANA!»
    style: 'Fotos', occasion: 'Canción Criolla', id: 'temporada-jarana-foto', name: '¡Jarana! (foto con claveles)',
    make: (s) => {
      const fr = frame('flores', { a: '#FFF4E0', b: '#C1121F', c: '#2D6A4F', d: '#F2B705' });
      const w = inside(s, fr);
      const { round } = dims(s);
      const size = round ? 5.7 : 5.4, cap = size * 0.78;
      const ty = w.y + (round ? 12 : 12.5);
      const top = ty - cap / 2 - 2.6, bottom = w.y + w.r + 3; // la banda baja hasta debajo del marco
      return {
        bg: bg({ a: '#FFF4E0' }),
        layers: [
          photo(w.w + 2, { x: w.x, y: w.y, filter: look({ mode: 'sepia', contrast: 12 }) }),
          shape('rect', w.w + 4, { h: bottom - top, y: (top + bottom) / 2, fill: '#C1121F', name: 'Banda' }),
          text('¡JARANA!', { font: 'Alfa Slab One', size, color: '#FFF4E0', spacing: 0.3, x: w.x, y: ty }),
        ],
        frame: fr,
      };
    },
  },
  {
    // cajón peruano inclinado que sale por abajo; «A MOVER EL» arriba y «CAJÓN» en la tapa
    style: 'Retro', occasion: 'Canción Criolla', id: 'temporada-a-mover-el-cajon', name: 'A mover el cajón',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.1 : 1;
      const red = '#C1121F', wood = '#E3B47A', dark = '#4A2511', cream = '#FFF4E0';
      const rot = -6, cx = 0, cy = 14 * k, cw = 32 * k, ch = 46 * k, edge = 2.4 * k;
      const at = (x: number, y: number) => turn(cx + x, cy + y, rot, cx, cy);
      const [tx, ty] = at(0, -8 * k);
      const screw = (sx: number) => {
        const [x, y] = at(sx * (cw / 2 - edge - 2 * k), -ch / 2 + edge + 2 * k);
        return shape('circle', 1.8 * k, { x, y, fill: dark, name: 'Tornillo' });
      };
      return {
        bg: bg({ a: red }),
        layers: [
          shape('rect', cw, { h: ch, x: cx + 3.2 * k, y: cy - 1.4 * k, rot, fill: dark, name: 'Fondo' }),
          shape('rect', cw, { h: ch, x: cx, y: cy, rot, fill: dark, name: 'Cajón' }),
          shape('rect', cw - 2 * edge, { h: ch - 2 * edge, x: cx, y: cy, rot, fill: wood, name: 'Tapa' }),
          screw(-1), screw(1),
          text('CAJÓN', { font: 'Anton', size: 10 * k, color: dark, spacing: 0.4, x: tx, y: ty, rot }),
          text('A MOVER EL', { font: 'Bebas Neue', size: 7.5 * k, color: cream, spacing: 0.6, y: -17.5 * k }),
        ],
      };
    },
  },
];

export default TEMPORADA;
