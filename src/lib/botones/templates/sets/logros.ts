// Logros y ocasiones: cumpleaños, graduación, Día del Maestro, Día del Niño, deportes y memes.
// Todo en mm, origen al centro. Con marco, el contenido vive en la ventana (`inside()`); el marco tapa lo que sobra.
// Memes: solo el formato (paneles, rótulos con letra de meme) y la foto de la dueña; nada de imágenes ajenas.
import type { ShapeId } from '../../config';
import { newFilter, type Filter, type ImageLayer, type Layer, type TextLayer } from '../../model';
import { bg, dims, frame, inside, onBand, photo, shape, text, type Template } from '../kit';

const look = (o: Partial<Filter> = {}): Filter => ({ ...newFilter(), ...o });

/** Foto a sangre: cubre toda la pieza (el marco o las bandas tapan lo que sobra). */
const fullPhoto = (s: ShapeId, o: Partial<ImageLayer> = {}) => photo(dims(s).side + 2, o);

/**
 * Hueco de foto recortado a un rectángulo propio (x0, y0)–(x1, y1), en mm desde el centro.
 * La foto arranca centrada en su hueco y lo cubre; lo que sobra no se sale (máscara `rect` con centro propio).
 */
const slot = (x0: number, y0: number, x1: number, y1: number, o: Partial<ImageLayer> = {}): ImageLayer => {
  const x = (x0 + x1) / 2, y = (y0 + y1) / 2, w = x1 - x0, h = y1 - y0;
  const p = photo(Math.max(w, h), { x, y, ...o });
  p.mask = { shape: 'rect', size: w, h, x, y, stroke: 0, color: '#ffffff' };
  return p;
};

/** Sombra desplazada nítida (look de impresión). */
const drop = (c: string, d = 0.8): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: c });

/** Letra de meme: condensada, blanca, con contorno negro. */
const MEME: Partial<TextLayer> = { font: 'Anton', color: '#FFFFFF', outline: 0.55, outlineColor: '#111111', spacing: 0.3 };

/** Birrete: tabla en rombo, copa y borla. `k` = escala (1 ≈ 20 mm de ancho). */
const birrete = (cx: number, cy: number, k: number, ink: string, tassel: string): Layer[] => [
  shape('semicirculo', 11 * k, { h: 5.5 * k, rot: 180, x: cx, y: cy + 3.2 * k, fill: ink, name: 'Copa' }),
  shape('rombo', 21 * k, { h: 8 * k, x: cx, y: cy, fill: ink, name: 'Tabla' }),
  shape('rect', 0.7 * k, { h: 6.5 * k, x: cx + 6 * k, y: cy + 3.4 * k, fill: tassel, name: 'Cordón' }),
  shape('gota', 2.4 * k, { h: 3.2 * k, x: cx + 6 * k, y: cy + 7 * k, fill: tassel, name: 'Borla' }),
];

/** Manzana para la profe: cuerpo, rabito y hoja. */
const manzana = (cx: number, cy: number, k: number): Layer[] => [
  shape('rect', 0.8 * k, { h: 3 * k, x: cx + 0.3 * k, y: cy - 4.6 * k, rot: 12, fill: '#6B4423', name: 'Rabito' }),
  shape('gota', 2.6 * k, { h: 4 * k, x: cx + 2.4 * k, y: cy - 5 * k, rot: 60, fill: '#7BC67E', name: 'Hoja' }),
  shape('circle', 5.6 * k, { x: cx - 1.7 * k, y: cy, fill: '#E63946', name: 'Manzana' }),
  shape('circle', 5.6 * k, { x: cx + 1.7 * k, y: cy, fill: '#E63946', name: 'Manzana' }),
  shape('circle', 7 * k, { h: 5 * k, x: cx, y: cy + 1.6 * k, fill: '#E63946', name: 'Manzana' }),
];

const LOGROS: Template[] = [
  /* ---------- Cumpleaños ---------- */
  {
    // estallido chicha a sangre sobre rayos; cada palabra de un color
    id: 'logros-hoy-cumplo', name: '¡Hoy cumplo!', style: 'Chicha', occasion: 'Cumpleaños',
    make: (s) => {
      const { round } = dims(s);
      const w = round ? 62 : 52; // en el círculo los dientes amarillos asoman en el borde
      const z = round ? 12.5 : 11, y = round ? 6.9 : 6.1;
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FFF27A', b: '#FFE500', tile: 9 }),
        layers: [
          shape('estallido', w, { points: 22, inner: 0.84, fill: '#E4007C', rot: 6, name: 'Estallido' }),
          text('¡HOY', { font: 'Anton', size: z, color: '#FFE500', spacing: 0.3, y: -y, ...drop('#111111', 0.9) }),
          text('CUMPLO!', { font: 'Anton', size: z, color: '#FFFFFF', spacing: 0.3, y, ...drop('#111111', 0.9) }),
        ],
      };
    },
  },
  {
    // foto en la ventana de serpentinas; «cumpleañera / oficial» en los tramos lisos
    id: 'logros-cumpleanera', name: 'Cumpleañera oficial (foto)', style: 'Fiesta', occasion: 'Cumpleaños',
    make: (s) => {
      const fr = frame('serpentinas', { width: 7.5, gap: 'both' });
      const { round } = dims(s);
      const band: Partial<TextLayer> = { font: 'Anton', size: 5.3, spacing: 0.3 };
      return {
        bg: bg({ a: '#FF1F8E' }),
        frame: fr,
        layers: [
          fullPhoto(s, { filter: look({ sat: 10 }) }),
          // en el cuadrado la baja 0,6 mm: la tilde de la Ñ queda dentro de la zona segura
          ((t) => (round ? t : { ...t, y: t.y + 0.6 }))(onBand(s, fr, 'CUMPLEAÑERA', 'top', band)),
          onBand(s, fr, 'OFICIAL', 'bottom', { ...band, color: '#00A6D6' }),
        ],
      };
    },
  },

  /* ---------- Graduación ---------- */
  {
    // foto dentro de laureles, el logro en el tramo liso de abajo
    id: 'logros-lo-logre', name: '¡Lo logré! (laurel)', style: 'Premios', occasion: 'Graduación',
    make: (s) => {
      const fr = frame('laurel', { width: 7.5, gap: 'bottom' });
      return {
        bg: bg({ a: '#1D3557' }),
        frame: fr,
        layers: [
          fullPhoto(s, { filter: look({ contrast: 8 }) }),
          onBand(s, fr, '¡LO LOGRÉ!', 'bottom', { font: 'Anton', size: dims(s).round ? 5.4 : 5, spacing: 0.5 }),
        ],
      };
    },
  },
  {
    // papel milimetrado de ingeniería, birrete y la corrección a plumón
    id: 'logros-ingeniera-casi', name: 'Ingeniera (casi)', style: 'Varsity', occasion: 'Graduación',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.1 : 1;
      return {
        bg: bg({ kind: 'pattern', pattern: 'cuadricula', a: '#9CC3E6', b: '#F5F0E1', tile: 6, alpha: 0.7 }),
        layers: [
          ...birrete(0, round ? -14 : -13, k * 0.95, '#13294B', '#E84A27'),
          text('INGENIERA', { font: 'Anton', size: round ? 12 : 10.3, color: '#13294B', spacing: 0.1, y: round ? 3 : 2.5, ...drop('#9CC3E6', 0.8) }),
          text('(casi)', { font: 'Permanent Marker', size: round ? 7.5 : 7, color: '#E84A27', x: round ? 8 : 7, y: round ? 15 : 14, rot: -8 }),
        ],
      };
    },
  },

  /* ---------- Día del Maestro ---------- */
  {
    // pizarra con marco de madera, tiza y manzana
    id: 'logros-gracias-profe', name: 'Gracias, profe (pizarra)', style: 'Gráfico', occasion: 'Día del Maestro',
    make: (s) => {
      const { round } = dims(s);
      const fr = frame('liso', { width: 5, a: '#A86B3C', b: '#E2B07A' });
      const v = inside(s, fr);
      const k = v.r / 20;
      return {
        bg: bg({ a: '#2F5D50', grain: 0.35 }),
        frame: fr,
        layers: [
          text('gracias', { font: 'Caveat Variable', size: 9.5 * k, color: '#FFFFFF', y: -9.5 * k, rot: -4 }),
          text('PROFE', { font: 'Anton', size: 12 * k, color: '#F7E08A', spacing: 0.5, y: 2 * k }),
          ...manzana(0, 14 * k, 0.75 * k),
        ],
      };
    },
  },

  /* ---------- Día del Niño ---------- */
  {
    // «modo» con interruptor encendido y la palabra gorda abajo
    id: 'logros-modo-recreo', name: 'Modo recreo', style: 'Kawaii', occasion: 'Día del Niño',
    make: (s) => {
      const { round } = dims(s);
      const ty = round ? -10 : -9.5;
      const pw = 15, ph = 8, px = 11.4; // fila «MODO + interruptor» centrada (20,3 + 2,5 + 15 mm)
      return {
        bg: bg({ kind: 'pattern', pattern: 'cuadricula', a: '#A9D6F5', b: '#FFF7CC', tile: 6, alpha: 0.8 }),
        layers: [
          text('MODO', { font: 'Titan One', size: 6, color: '#2D3142', spacing: 0.4, x: -8.75, y: ty }),
          shape('circle', ph, { x: px - (pw - ph) / 2, y: ty, fill: '#3BA55C', name: 'Interruptor' }),
          shape('rect', pw - ph, { h: ph, x: px, y: ty, fill: '#3BA55C', name: 'Interruptor' }),
          shape('circle', ph, { x: px + (pw - ph) / 2, y: ty, fill: '#3BA55C', name: 'Interruptor' }),
          shape('circle', ph - 2, { x: px + (pw - ph) / 2, y: ty, fill: '#FFFFFF', name: 'Botón' }),
          text('RECREO', { font: 'Titan One', size: round ? 11 : 9.6, color: '#2D3142', spacing: 0.3, y: round ? 6 : 5.5, ...drop('#FF5FA2', 0.9) }),
        ],
      };
    },
  },

  /* ---------- Deportes ---------- */
  {
    // camiseta blanca con la franja roja en diagonal
    id: 'logros-vamos-peru', name: '¡Vamos Perú! (franja)', style: 'Consignas', occasion: 'Deportes',
    make: (s) => {
      const { round } = dims(s);
      const rot = 38;
      return {
        bg: bg({ a: '#FFFFFF' }),
        layers: [
          shape('rect', 110, { h: round ? 34 : 32, rot, fill: '#D91023', name: 'Franja' }),
          text('¡VAMOS\nPERÚ!', { font: 'Anton', size: round ? 12.5 : 11.5, color: '#FFFFFF', spacing: 0.4, rot }),
        ],
      };
    },
  },
  {
    // banderola dentro de cuadros de meta; la dedicatoria en el tramo liso
    id: 'logros-barra-brava', name: 'Barra brava de mi hijo', style: 'Varsity', occasion: 'Deportes',
    make: (s) => {
      const fr = frame('cuadros', { width: 7.5, gap: 'bottom' });
      const v = inside(s, fr);
      const { round } = dims(s);
      return {
        bg: bg({ kind: 'pattern', pattern: 'diagonal', a: '#F2B705', b: '#E63946', tile: 8, alpha: 0.25 }),
        frame: fr,
        layers: [
          text('BARRA\nBRAVA', { font: 'Anton', size: round ? 11 : 10.5, color: '#FFFFFF', spacing: 0.4, y: v.y - 0.6, ...drop('#18211D', 0.9) }),
          onBand(s, fr, 'DE MI HIJO', 'bottom', { font: 'Anton', size: 5.2, spacing: 0.5 }),
        ],
      };
    },
  },

  /* ---------- Memes (formatos con tu foto) ---------- */
  {
    // dos cuadros de película: arriba la expectativa, abajo la realidad
    id: 'logros-meme-expectativa', name: 'Expectativa / Realidad', style: 'Fotos', occasion: 'Memes',
    make: (s) => {
      const fr = frame('pelicula', { width: 6, gap: 'both' });
      const v = inside(s, fr);
      // dos huecos recortados, separados por la tira oscura del medio (2,6 mm); por fuera entran bajo el marco
      const e = v.r + 1, d = 1.3;
      return {
        bg: bg({ a: '#2B2B2B' }),
        frame: fr,
        layers: [
          slot(-e, -e, e, -d, { name: 'Foto expectativa', filter: look({ sat: 15 }) }),
          slot(-e, d, e, e, { name: 'Foto realidad', filter: look({ mode: 'bn', contrast: 10 }) }),
          onBand(s, fr, 'EXPECTATIVA', 'top', { ...MEME, size: 5, outline: 0 }),
          onBand(s, fr, 'REALIDAD', 'bottom', { ...MEME, size: 5, outline: 0, color: '#FFE500' }),
        ],
      };
    },
  },
  {
    // formato de tuit: «Nadie: / Yo:» arriba y tu foto abajo
    id: 'logros-meme-nadie-yo', name: 'Nadie: / Yo:', style: 'Fotos', occasion: 'Memes',
    make: (s) => {
      const { side, round } = dims(s);
      const edge = round ? -5 : -6; // borde de abajo del panel
      const x0 = round ? -16.5 : -18; // margen izquierdo del texto (anchos medidos: 28,7 y 14,1 mm)
      const t: Partial<TextLayer> = { font: 'Archivo Black', size: 7.5, color: '#111111' };
      return {
        bg: bg({ a: '#FFFFFF' }),
        layers: [
          slot(-side / 2 - 1, edge, side / 2 + 1, side / 2 + 1),
          text('NADIE:', { ...t, color: '#6B6B6B', x: x0 + 14.35, y: edge - 11.8 }),
          text('YO:', { ...t, x: x0 + 7.05, y: edge - 4.4 }),
        ],
      };
    },
  },
  {
    // reacción en dos tiempos: tu cara a la izquierda, NO / SÍ a la derecha
    id: 'logros-meme-no-si', name: 'No / Sí (reacción)', style: 'Fotos', occasion: 'Memes',
    make: (s) => {
      const { side, round } = dims(s);
      const E = side / 2 + 1; // hasta pasado el corte
      const xs = round ? 2 : 3, g = 0.8; // la columna de fotos es más ancha; g = media línea blanca
      const cx = round ? 13.6 : 13.4, cy = round ? 12.6 : 12; // centro de cada celda de texto
      const t: Partial<TextLayer> = { ...MEME, size: round ? 13.5 : 15, outline: 0.6 };
      const cell = (y0: number, y1: number) => ({ w: E - xs - g, h: y1 - y0, x: (xs + g + E) / 2, y: (y0 + y1) / 2 });
      return {
        bg: bg({ a: '#FFFFFF' }),
        layers: [
          slot(-E, -E, xs - g, -g, { name: 'Foto no', filter: look({ mode: 'bn' }) }),
          slot(-E, g, xs - g, E, { name: 'Foto sí', filter: look({ sat: 15 }) }),
          shape('rect', 1, { ...cell(-E, -g), fill: '#D90429', name: 'Celda no' }),
          shape('rect', 1, { ...cell(g, E), fill: '#1B7F3B', name: 'Celda sí' }),
          text('NO', { ...t, x: cx, y: -cy }),
          text('SÍ', { ...t, x: cx, y: cy }),
        ],
      };
    },
  },
];

export default LOGROS;
