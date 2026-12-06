// Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
// Todo en mm, origen al centro. Cara 50 (cuadrado) / 58 (círculo). Con marco, la foto vive en la ventana (`inside()`).
// Las máscaras se ubican desde el centro de la pieza: por eso `hole()` copia x, y a la máscara.
// Cada plantilla lleva su armonía de color; contraste de texto ≥ 4,5:1 (≥ 3:1 solo en números gigantes).
import type { ShapeId } from '../../config';
import { newFilter, type Filter, type ImageLayer, type MaskId, type TextLayer } from '../../model';
import { asset, bg, dims, frame, inside, onBand, photo, shape, text, type Template } from '../kit';

const look = (o: Partial<Filter> = {}): Filter => ({ ...newFilter(), ...o });

/** Sombra desplazada nítida (de imprenta). */
const drop = (c: string, d = 0.8): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: c });

/** Hueco con máscara centrada en (x, y); `h` solo para el rectángulo. La foto cubre el recorte con 1 mm de sobra. */
const hole = (
  m: MaskId, size: number, x: number, y: number,
  o: { h?: number; stroke?: number; color?: string; filter?: Filter; name?: string } = {},
): ImageLayer => {
  const p = photo(Math.max(size, o.h ?? size) + 2, { x, y, filter: o.filter ?? look(), name: o.name ?? 'Foto' });
  p.mask = { shape: m, size, h: o.h, x, y, stroke: o.stroke ?? 0, color: o.color ?? '#FFFFFF' };
  return p;
};

/** Hueco rectangular de (x0, y0) a (x1, y1) en mm desde el centro (para fotos a sangre partidas). */
const slot = (x0: number, y0: number, x1: number, y1: number, o: { filter?: Filter; name?: string } = {}) =>
  hole('rect', x1 - x0, (x0 + x1) / 2, (y0 + y1) / 2, { h: y1 - y0, ...o });

/** Banda horizontal que sangra hasta el corte: de `top` hacia abajo (o hacia arriba con `up`). */
const bandRect = (s: ShapeId, top: number, fill: string, up = false) => {
  const E = dims(s).side / 2 + 1;
  const [a, b] = up ? [-E, top] : [top, E];
  return shape('rect', 2 * E, { h: b - a, y: (a + b) / 2, fill, name: 'Banda' });
};

const FOTOS: Template[] = [
  /* ---------- Cumpleaños ---------- */
  {
    // tríada: amarillo maíz + rojo teja + turquesa (solo en el confeti). La edad va en un sello que pisa la foto.
    id: 'fotos-cumplo-7', name: 'Cumplo 7 (sello con la edad)', style: 'Fotos', occasion: 'Cumpleaños',
    make: (s) => {
      const { round } = dims(s);
      const d = round ? 40 : 37, c = round ? -4 : -3.5;
      const b = round ? 13 : 12.5, bd = round ? 20 : 19;
      return {
        bg: bg({ kind: 'pattern', pattern: 'confeti', a: '#C8381B', b: '#FFC93C', c: '#1B998B', tile: 10, alpha: 0.55 }),
        layers: [
          hole(round ? 'circle' : 'rounded', d, c, c, { stroke: 1.4, color: '#FFFFFF', filter: look({ sat: 10, contrast: 5 }) }),
          shape('sello', bd, { x: b, y: b, rot: 8, fill: '#C8381B', stroke: 1, strokeColor: '#FFFFFF', name: 'Sello' }),
          text('7', { font: 'Alfa Slab One', size: round ? 15 : 14.5, color: '#FFFFFF', x: b, y: b + 0.3, rot: 8 }),
        ],
      };
    },
  },
  /* ---------- Graduación ---------- */
  {
    // análoga cálida extendida: oro viejo de fondo, vino en la banda y el birrete, crema en la letra.
    id: 'fotos-clase-2026', name: 'Clase 2026 (arco y birrete)', style: 'Varsity', occasion: 'Graduación',
    make: (s) => {
      const { round } = dims(s);
      const top = round ? 11 : 11.5;
      const a = round ? 36 : 33;
      const ay = top + 2 - a / 2;
      return {
        bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#F6D98B', b: '#E3AE3E', c: '#F6D98B', tile: 9, alpha: 0.8 }),
        layers: [
          hole('arch', a, 0, ay, { stroke: 1.4, color: '#FFF4E0', filter: look({ contrast: 6 }) }),
          asset('birrete-icono', round ? 15 : 14, { tint: '#7A1530', x: a / 2 - 2.5, y: ay - a / 2 + 5, rot: 18 }),
          bandRect(s, top, '#7A1530'),
          text('CLASE 2026', { font: 'Anton', size: round ? 7.2 : 7.5, color: '#FFF4E0', spacing: 0.5, y: round ? 17.6 : 18.2 }),
        ],
      };
    },
  },
  /* ---------- Mascotas ---------- */
  {
    // complementaria dividida: índigo (dominante) contra mostaza; crema para leer sobre el índigo.
    id: 'fotos-hijo-4-patas', name: 'Hijo de 4 patas (costura)', style: 'Fotos', occasion: 'Mascotas',
    make: (s) => {
      const fr = frame('puntadas', { a: '#2F4A7A', b: '#F2B705', width: 8, gap: 'both' });
      const v = inside(s, fr);
      const k = v.r * 0.62;
      return {
        bg: bg({ a: '#2F4A7A' }),
        frame: fr,
        layers: [
          photo(v.w + 4, { x: v.x, y: v.y, filter: look({ sat: 8, contrast: 5 }) }),
          shape('circle', 12, { x: k, y: k, fill: '#F2B705', stroke: 0.8, strokeColor: '#2F4A7A', name: 'Sticker' }),
          asset('patita-icono', 7, { tint: '#2F4A7A', x: k, y: k, rot: -12 }),
          onBand(s, fr, 'HIJO DE', 'top', { font: 'Anton', size: 6.6, spacing: 0.5, color: '#FFF4E0' }),
          onBand(s, fr, '4 PATAS', 'bottom', { font: 'Anton', size: 6.6, spacing: 0.5, color: '#FFF4E0' }),
        ],
      };
    },
  },
  /* ---------- Viajes ---------- */
  {
    // rojo andino + azul marino (cálido contra frío) sobre papel blanco de estampilla.
    id: 'fotos-saludos-desde', name: 'Saludos desde… (estampilla)', style: 'Fotos', occasion: 'Viajes',
    make: (s) => {
      const { round } = dims(s);
      const fr = frame('sello', { a: '#FFFFFF', b: '#B3122E', c: '#1D3557' });
      const v = inside(s, fr);
      const top = round ? 5 : 4;
      return {
        bg: bg({ a: '#FFFFFF' }),
        frame: fr,
        layers: [
          photo(v.w + 4, { x: v.x, y: v.y - 4, filter: look({ sat: 12, contrast: 6 }) }),
          bandRect(s, top, '#1D3557'),
          text('SALUDOS DESDE', { font: 'Anton', size: 4.6, spacing: 0.5, color: '#F2B705', y: top + 3.6 }),
          text('CUSCO', { font: 'Anton', size: round ? 9.6 : 9, spacing: 0.8, color: '#FFFFFF', y: top + (round ? 11.4 : 10.8) }),
        ],
      };
    },
  },
  {
    // recuerdo pegado con cinta: kraft + papel blanco + tinta azul de lapicero (contraste cálido/frío).
    id: 'fotos-recuerdo-cinta', name: 'Recuerdo con cinta', style: 'Punk', occasion: 'Viajes',
    make: (s) => {
      const { round } = dims(s);
      const w = round ? 36 : 37, h = round ? 30 : 30, y = round ? -4 : -4.5;
      return {
        bg: bg({ kind: 'pattern', pattern: 'cuadricula', a: '#C49A64', b: '#DDBB8A', tile: 8, alpha: 0.35, grain: 0.35 }),
        layers: [
          hole('rect', w, 0, y, { h, stroke: 2.6, color: '#FFFDF7', filter: look({ sat: -15, bright: 4, contrast: 6 }) }),
          shape('cinta-adhesiva', 15, { y: y - h / 2 - 0.5, x: -6, rot: -9, fill: '#F4EDE1', opacity: 0.88, name: 'Cinta' }),
          text('verano 2026', { font: 'Permanent Marker', size: round ? 6 : 6.4, color: '#22304A', rot: -3, y: round ? 18.6 : 18.2 }),
        ],
      };
    },
  },
  /* ---------- Bebé ---------- */
  {
    // análoga suave: durazno + salmón claro + cacao para la letra (ΔL* ≈ 58). Sin rosado chicle.
    id: 'fotos-hola-mundo', name: 'Hola, mundo (festón)', style: 'Kawaii', occasion: 'Baby shower',
    make: (s) => {
      const fr = frame('feston', { a: '#FFB4A2', b: '#FFF1E6', width: 8, gap: 'both' });
      const v = inside(s, fr);
      return {
        bg: bg({ a: '#FFB4A2' }),
        frame: fr,
        layers: [
          photo(v.w + 4, { x: v.x, y: v.y, filter: look({ bright: 5, contrast: 4, sat: 6 }) }),
          onBand(s, fr, '¡HOLA, MUNDO!', 'top', { font: 'Fredoka Variable', weight: 700, size: 5.6, spacing: 0.4, color: '#4A2C2A' }),
          onBand(s, fr, '03 · 12 · 2026', 'bottom', { font: 'Fredoka Variable', weight: 700, size: 5, spacing: 0.3, color: '#4A2C2A' }),
        ],
      };
    },
  },
  /* ---------- Día de la Madre ---------- */
  {
    // análoga cálida (rojo carmín → ámbar): la foto en duotono con las mismas tintas que la banda.
    id: 'fotos-mama-desde', name: 'Mamá desde 1994 (duotono)', style: 'Retro', occasion: 'Día de la Madre',
    make: (s) => {
      const { side, round } = dims(s);
      const E = side / 2 + 1, top = round ? 4.5 : 5;
      return {
        bg: bg({ a: '#A4161A' }),
        layers: [
          slot(-E, -E, E, top, { filter: look({ mode: 'duo', dark: '#7A1414', light: '#FFD166', contrast: 12 }) }),
          bandRect(s, top, '#A4161A'),
          text('Mamá', { font: 'Shrikhand', size: round ? 12 : 11.5, color: '#FFF3D6', y: top + (round ? 8.6 : 8.2), ...drop('#6A0F12', 0.8) }),
          text('DESDE 1994', { font: 'Anton', size: 5, spacing: 0.9, color: '#FFD166', y: top + (round ? 16.4 : 15.6) }),
        ],
      };
    },
  },
  /* ---------- Día del Padre ---------- */
  {
    // tríada primaria de cómic: azul (dominante, en rayos), amarillo (borde de la estrella) y rojo (banda).
    id: 'fotos-papa-heroe', name: 'Papá héroe (estrella)', style: 'Chicha', occasion: 'Día del Padre',
    make: (s) => {
      const { side, round } = dims(s);
      const st = round ? 47 : 45, sy = round ? -3 : -3.5;
      const by = round ? 15.5 : 15;
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#2E5A96', b: '#24467A', tile: 9 }),
        layers: [
          hole('star', st, 0, sy, { stroke: 1.6, color: '#F2B705', filter: look({ contrast: 10, sat: 12 }) }),
          shape('rect', side + 6, { h: 10.5, y: by, rot: -5, fill: '#D62828', name: 'Banda' }),
          text('PAPÁ HÉROE', { font: 'Bungee', size: round ? 6.2 : 5.8, color: '#FFFFFF', y: by, rot: -5, spacing: 0.3 }),
        ],
      };
    },
  },
  /* ---------- Amistad (2 fotos) ---------- */
  {
    // complementaria: verde azulado profundo + ámbar; las dos fotos separadas por un filete blanco.
    id: 'fotos-complices', name: 'Cómplices (2 fotos)', style: 'Fotos', occasion: 'Amistad',
    make: (s) => {
      const { side, round } = dims(s);
      const E = side / 2 + 1, g = 0.8, top = round ? 9 : 9.5;
      return {
        bg: bg({ a: '#FFFFFF' }),
        layers: [
          slot(-E, -E, -g, top, { name: 'Foto 1', filter: look({ sat: 10 }) }),
          slot(g, -E, E, top, { name: 'Foto 2', filter: look({ sat: 10 }) }),
          bandRect(s, top, '#0F6466'),
          shape('circle', 12, { y: round ? -4 : -3.5, fill: '#F7B32B', stroke: 1, strokeColor: '#FFFFFF', name: 'Insignia' }),
          text('&', { font: 'DM Serif Display', size: 10, color: '#2D1E2F', y: round ? -3.4 : -2.9 }),
          text('CÓMPLICES', { font: 'Anton', size: round ? 7.9 : 8.6, spacing: 0.6, color: '#FFFFFF', y: top + (round ? 7.6 : 7.4) }),
        ],
      };
    },
  },
  /* ---------- Pareja ---------- */
  {
    // análoga cálida suave (crema + tostado) con un solo acento rojo vino en el borde y la cinta; sin rosado ni script.
    id: 'fotos-mi-persona', name: 'Mi persona (corazón)', style: 'Retro', occasion: 'San Valentín',
    make: (s) => {
      const { round } = dims(s);
      const hs = round ? 50 : 46, hy = round ? -2 : -2.5;
      const cy = round ? 15.5 : 15, cw = round ? 46 : 44;
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#E6CFAE', b: '#F8EAD8', tile: 8 }),
        layers: [
          hole('heart', hs, 0, hy, { stroke: 1.4, color: '#9E1B2A', filter: look({ contrast: 6, sat: 6 }) }),
          shape('cinta', cw, { h: cw * 0.3, y: cy, fill: '#9E1B2A', name: 'Cinta' }),
          text('MI PERSONA', { font: 'Archivo Black', size: round ? 4.8 : 4.6, spacing: 0.5, color: '#F8EAD8', y: cy - 0.4 }),
        ],
      };
    },
  },
  /* ---------- Aniversario (2 fotos: antes y ahora) ---------- */
  {
    // análoga cálida: vino + oro viejo; arriba la foto vieja en sepia, abajo la de hoy a color.
    id: 'fotos-antes-ahora', name: '10 años: antes y ahora', style: 'Premios', occasion: 'Aniversario',
    make: (s) => {
      const { side, round } = dims(s);
      const E = side / 2 + 1, b = round ? 8 : 7.5;
      return {
        bg: bg({ a: '#7A1F2B' }),
        layers: [
          slot(-E, -E, E, -b, { name: 'Foto antes', filter: look({ mode: 'sepia', contrast: 10 }) }),
          slot(-E, b, E, E, { name: 'Foto ahora', filter: look({ sat: 10, contrast: 5 }) }),
          shape('rect', side + 4, { h: 0.7, y: -b + 1.4, fill: '#F2CF7A', name: 'Filete' }),
          shape('rect', side + 4, { h: 0.7, y: b - 1.4, fill: '#F2CF7A', name: 'Filete' }),
          text('10 AÑOS', { font: 'Alfa Slab One', size: round ? 8.4 : 8, spacing: 0.6, color: '#F2CF7A', y: 0.2 }),
        ],
      };
    },
  },
  /* ---------- Deportes ---------- */
  {
    // complementaria: naranja (dominante) + azul marino, oro de acento en el número. Foto posterizada.
    id: 'fotos-crack', name: 'Crack de la cancha (número)', style: 'Varsity', occasion: 'Deportes',
    make: (s) => {
      const { round } = dims(s);
      const top = round ? 11 : 12;
      const d = round ? 38 : 34, py = round ? -6 : -5;
      const ty = round ? 17.5 : 18.4;
      return {
        bg: bg({ kind: 'pattern', pattern: 'diagonal', a: '#F06A3F', b: '#E84A27', tile: 8, alpha: 0.7 }),
        layers: [
          hole(round ? 'circle' : 'rounded', d, 0, py, { stroke: 1.6, color: '#FFFFFF', filter: look({ mode: 'poster', levels: 5, contrast: 10, sat: 15 }) }),
          bandRect(s, top, '#13294B'),
          text('CRACK', { font: 'Anton', size: round ? 8.4 : 9, spacing: 0.8, color: '#FFFFFF', x: round ? -6.8 : -7.4, y: ty }),
          text('10', { font: 'Alfa Slab One', size: round ? 8.4 : 9, color: '#FFB000', x: round ? 13.1 : 14, y: ty + 0.2 }),
        ],
      };
    },
  },
  /* ---------- Memes ---------- */
  {
    // análoga terrosa de afiche del oeste: papel, café tabaco y rojo óxido para el remate.
    id: 'fotos-se-busca', name: 'Se busca (recompensa)', style: 'Punk', occasion: 'Memes',
    make: (s) => {
      const { round } = dims(s);
      const w = round ? 35 : 36, h = round ? 23 : 25;
      return {
        bg: bg({ a: '#F1E0C0', grain: 0.45 }),
        layers: [
          text('SE BUSCA', { font: 'Alfa Slab One', size: round ? 7.3 : 7.4, spacing: 0.4, color: '#3B2314', y: round ? -14.2 : -16.8 }),
          hole('rect', w, 0, round ? 1.8 : 0.6, { h, stroke: 0.9, color: '#3B2314', filter: look({ mode: 'sepia', contrast: 14 }) }),
          text('RECOMPENSA: S/ 5', { font: 'Anton', size: 4.3, spacing: 0.4, color: '#A4161A', y: round ? 18.6 : 18.8 }),
        ],
      };
    },
  },
  {
    // acromático + amarillo flúor (máximo contraste): la flecha señala tu foto en blanco y negro.
    id: 'fotos-si-soy-yo', name: '¡Sí, soy yo! (flecha)', style: 'Punk', occasion: 'Memes',
    make: (s) => {
      const { round } = dims(s);
      const d = round ? 35 : 32, px = round ? -5 : -4.5, py = 5;
      const ax = round ? 19.6 : 18.2;
      return {
        bg: bg({ a: '#FFE500' }),
        layers: [
          hole('circle', d, px, py, { stroke: 1.2, color: '#111111', filter: look({ mode: 'bn', contrast: 18 }) }),
          shape('flecha', 11, { x: ax, y: py, rot: 180, fill: '#111111', name: 'Flecha' }),
          text('¡SÍ, SOY YO!', { font: 'Anton', size: round ? 8.4 : 9, spacing: 0.4, color: '#111111', y: round ? -17 : -17.6 }),
        ],
      };
    },
  },
  /* ---------- Navidad ---------- */
  {
    // verde pino + oro viejo (frío contra cálido) con crema: la foto es la bola del árbol.
    id: 'fotos-primera-navidad', name: 'Mi primera Navidad (bola)', style: 'Fiesta', occasion: 'Navidad',
    make: (s) => {
      const { side, round } = dims(s);
      const d = round ? 35 : 32, y = round ? -5.5 : -2.5;
      const capY = y - d / 2 - 1.6;
      return {
        bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#E9C46A', b: '#1E6B3A', c: '#E9C46A', tile: 10, alpha: 0.35 }),
        layers: [
          shape('rect', 0.7, { h: side / 2 + capY, y: (capY - side / 2) / 2, fill: '#E9C46A', name: 'Hilo' }),
          shape('rounded', 8, { h: 4.2, y: capY, fill: '#E9C46A', name: 'Tapita' }),
          hole('circle', d, 0, y, { stroke: 1.6, color: '#E9C46A', filter: look({ sat: 8, contrast: 5, bright: 3 }) }),
          text('MI 1.ª NAVIDAD', { font: 'Anton', size: 5.6, spacing: 0.5, color: '#FFF4E0', y: round ? 17.4 : 19.4 }),
        ],
      };
    },
  },
  /* ---------- Día del Cusco ---------- */
  {
    // tríada andina: carmesí (fondo), oro (inti) y azul tocapu (banda). La foto es la cara del sol.
    id: 'fotos-qosqo-inti', name: 'Qosqo (foto en el inti)', style: 'Andino', occasion: 'Día del Cusco',
    make: (s) => {
      const { round } = dims(s);
      const y = round ? -5 : -4.5, sun = round ? 53 : 48, d = round ? 35 : 32;
      const top = round ? 13 : 13.5;
      return {
        bg: bg({ kind: 'pattern', pattern: 'chakana', a: '#C42A3F', b: '#B3122E', tile: 10, alpha: 0.8 }),
        layers: [
          shape('sol', sun, { y, fill: '#F2B705', name: 'Inti' }),
          hole('circle', d, 0, y, { stroke: 1.4, color: '#1D3557', filter: look({ sat: 10, contrast: 6 }) }),
          bandRect(s, top, '#1D3557'),
          text('QOSQO', { font: 'Anton', size: 9, spacing: 1.6, color: '#F2B705', y: round ? 19.5 : 19.2 }),
        ],
      };
    },
  },
];

export default FOTOS;
