// Reacciones: memes hechos solo con la biblioteca libre (caras Fluent, iconos teñidos), amistad,
// mascotas, comida y deporte. Un asset grande y confiado + tipografía fuerte; nada de imágenes de memes ajenos.
// Todo en mm, origen al centro. Cuadrado: cara 50 (±25). Círculo: cara 58 (R 29). Zona segura 2 mm.
import type { TextLayer } from '../../model';
import { arc, asset, band, bg, dims, frame, inside, onBand, shape, text, type Template } from '../kit';

/** Sombra desplazada nítida (look de impresión). */
const drop = (c: string, d = 0.8): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: c });

const REACCIONES: Template[] = [
  /* ---------- Memes ---------- */
  {
    // cielo tranquilo, la cara sonríe con lagrimita mientras todo arde abajo
    id: 'reacciones-estoy-bien', name: 'Estoy bien (fuego)', style: 'Gráfico', occasion: 'Memes',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      const fy = round ? 24 : 20.5;
      return {
        bg: bg({ a: '#CFE8FF' }),
        layers: [
          asset('fuego', 27 * k, { x: -17 * k, y: fy + 1.5, rot: -8, name: 'Fuego' }),
          asset('fuego', 27 * k, { x: 17 * k, y: fy + 1.5, rot: 8, name: 'Fuego' }),
          asset('fuego', 32 * k, { x: 0, y: fy - 1, name: 'Fuego' }),
          asset('sonrisa-lagrima', 27 * k, { y: round ? 1 : 1.5 }),
          round
            ? arc(s, 'ESTOY BIEN', 'top', { font: 'Anton', size: 9.5, color: '#1D3557', spacing: 0.5, inset: 2.6 + 4, ...drop('#FFFFFF', 0.7) })
            : text('ESTOY BIEN', { font: 'Anton', size: 9.6, color: '#1D3557', spacing: 0.4, y: -16.5, ...drop('#FFFFFF', 0.7) }),
        ],
      };
    },
  },
  {
    // insignia: banda con «lunes / otra vez» y la cara derretida gigante al centro; rayas en las esquinas
    id: 'reacciones-lunes', name: 'Lunes otra vez', style: 'Gráfico', occasion: 'Memes',
    make: (s) => {
      const { round, R } = dims(s);
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayas', a: '#B8C7E0', b: '#D6E0F0', tile: 8, rot: 45 }),
        layers: [
          ...band(s, 'LUNES', 'OTRA VEZ', { inset: round ? 2 : 0.5, size: round ? 6 : 5.2, color: '#3D5A80', ink: '#FFFFFF', font: 'Anton', spacing: 0.6 }),
          asset('derretido', (R - (round ? 10 : 8.5)) * 2 * 0.92, { y: 1 }),
        ],
      };
    },
  },
  {
    // mirada de lado gigante que sangra por abajo; «alerta de / CHISME» en chicha
    id: 'reacciones-chisme', name: 'Alerta de chisme', style: 'Chicha', occasion: 'Memes',
    make: (s) => {
      const { round } = dims(s);
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FFF27A', b: '#FFE500', tile: 9 }),
        layers: [
          asset('mirada-lado', round ? 38 : 34, { y: round ? 14 : 13 }),
          text('ALERTA DE', { font: 'Archivo Black', size: 4.6, color: '#111111', spacing: 0.5, y: round ? -19.5 : -19.5 }),
          text('CHISME', { font: 'Anton', size: round ? 12 : 11.5, color: '#B0005E', spacing: 0.4, rot: -4, y: round ? -8.5 : -8.5, ...drop('#111111', 0.9) }),
        ],
      };
    },
  },
  {
    // café gigante que sangra por la esquina; consigna apilada a la izquierda
    id: 'reacciones-cafe', name: 'No me hablen (café)', style: 'Retro', occasion: 'Memes',
    make: (s) => {
      const { round } = dims(s);
      return {
        bg: bg({ a: '#F7E7CE' }),
        layers: [
          asset('cafe', round ? 30 : 32, { x: round ? 15 : 13, y: round ? 19 : 17, rot: -10 }),
          text('ANTES DEL CAFÉ', { font: 'Archivo Black', size: 3.4, color: '#8C3B1F', spacing: 0.3, x: round ? 0 : -3, y: round ? -17.5 : -19.5 }),
          text('NO ME\nHABLEN', { font: 'Anton', size: 10, color: '#8C3B1F', spacing: 0.3, x: -6, y: round ? -2.5 : -5, ...drop('#D9822B', 0.8) }),
        ],
      };
    },
  },
  {
    // mono que no quiere ver; «ROCHE» de pegatina cruzado encima
    id: 'reacciones-roche', name: '¡Qué roche!', style: 'Punk', occasion: 'Memes',
    make: (s) => {
      const { round } = dims(s);
      return {
        bg: bg({ kind: 'pattern', pattern: 'semitono', a: '#FF5FA2', b: '#F2F2F2', tile: 7, alpha: 0.55 }),
        layers: [
          asset('mono-no-ver', round ? 40 : 36, { y: round ? -2 : -2 }),
          text('¡QUÉ', { font: 'Anton', size: 7.5, color: '#111111', spacing: 0.4, x: round ? -10 : -11, y: round ? 5 : 3.5, rot: -6, outline: 0.9, outlineColor: '#FFFFFF' }),
          text('ROCHE!', { font: 'Anton', size: round ? 14 : 13, color: '#111111', spacing: 0.4, rot: -6, y: round ? 17 : 15.5, outline: 0.9, outlineColor: '#FFFFFF', ...drop('#FF5FA2', 0.9) }),
        ],
      };
    },
  },

  /* ---------- Amistad ---------- */
  {
    // sello postal: apretón de manos y «somos YUNTA»
    id: 'reacciones-yunta', name: 'Somos yunta', style: 'Retro', occasion: 'Amistad',
    make: (s) => {
      const fr = frame('sello', { b: '#2A9D8F', c: '#264653' });
      const win = inside(s, fr);
      const { round } = dims(s);
      return {
        bg: bg({ a: '#F4EDE1' }),
        frame: fr,
        layers: [
          asset('apreton', win.w * 0.66, { y: win.y - (round ? 1 : 1.5) }),
          text('SOMOS', { font: 'Archivo Black', size: 4.2, color: '#264653', spacing: 0.6, y: win.y - win.r + 5.5 }),
          text('YUNTA', { font: 'Anton', size: round ? 11 : 10.5, color: '#264653', spacing: 0.4, y: win.y + win.r - 7.5, ...drop('#E76F51', 0.8) }),
        ],
      };
    },
  },
  {
    // Bauhaus: mano con corazón teñida, cuarto de círculo en la esquina y «te banco»
    id: 'reacciones-te-banco', name: 'Te banco', style: 'Gráfico', occasion: 'Amistad',
    make: (s) => {
      const { round, side } = dims(s);
      return {
        bg: bg({ a: '#F1FAEE' }),
        layers: [
          shape('cuarto', side * 0.62, { x: -side / 2 + side * 0.31, y: -side / 2 + side * 0.31, rot: 0, fill: '#F7B801', name: 'Cuarto' }),
          asset('mano-corazon', round ? 34 : 30, { tint: '#D62828', x: round ? 2 : 3, y: round ? -4 : -4 }),
          text('TE BANCO', { font: 'Archivo Black', size: round ? 6 : 7, color: '#003049', spacing: 0.4, y: round ? 16 : 17 }),
        ],
      };
    },
  },

  /* ---------- Mascotas ---------- */
  {
    id: 'reacciones-perro-jefe', name: 'Mi perro es mi jefe', style: 'Varsity', occasion: 'Mascotas',
    make: (s) => {
      const { round } = dims(s);
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#F2B705', b: '#FFD166', tile: 9, alpha: 0.5 }),
        layers: [
          asset('perro', round ? 32 : 30, { y: round ? -3 : -2.5 }),
          text('MI PERRO ES', { font: 'Archivo Black', size: round ? 4 : 4.2, color: '#13294B', spacing: 0.5, y: round ? -19.5 : -19.5 }),
          text('MI JEFE', { font: 'Anton', size: round ? 11 : 11.5, color: '#13294B', spacing: 0.4, y: round ? 16 : 16.5, ...drop('#FFFFFF', 0.7) }),
        ],
      };
    },
  },
  {
    // silueta de gato gigante teñida que sube desde abajo; «cat mom» en serif gorda
    id: 'reacciones-cat-mom', name: 'Cat mom', style: 'Kawaii', occasion: 'Mascotas',
    make: (s) => {
      const { round } = dims(s);
      return {
        bg: bg({ a: '#FFC8DD' }),
        layers: [
          asset('gato-icono', round ? 46 : 42, { tint: '#4A3B6B', y: round ? 15 : 14 }),
          text('cat mom', { font: 'Shrikhand', size: round ? 8.6 : 8.2, color: '#4A3B6B', y: round ? -15 : -14.5, ...drop('#FFFFFF', 0.7) }),
          asset('patita-icono', 6, { tint: '#E4007C', x: round ? 0 : 0, y: round ? -22.5 : -21.5, rot: 0 }),
        ],
      };
    },
  },

  /* ---------- Comida ---------- */
  {
    // pescado gigante sobre ondas; «CEVICHE» y «lover» en una palabra de script
    id: 'reacciones-ceviche', name: 'Ceviche lover', style: 'Retro', occasion: 'Comida',
    make: (s) => {
      const { round } = dims(s);
      return {
        bg: bg({ kind: 'pattern', pattern: 'ondas', a: '#BFE6DC', b: '#EAF7F3', tile: 9 }),
        layers: [
          asset('pescado', round ? 34 : 31, { y: round ? -7 : -6.5, rot: -10 }),
          text('CEVICHE', { font: 'Anton', size: round ? 11.5 : 11, color: '#B5370A', spacing: 0.4, y: round ? 10 : 10, ...drop('#264653', 0.8) }),
          text('lover', { font: 'Pacifico', size: 6.5, color: '#264653', x: round ? 8 : 8, y: round ? 19 : 18.5, rot: -8 }),
        ],
      };
    },
  },
  {
    // marco escalonado andino; papa gigante y «¡más papa!»
    id: 'reacciones-mas-papa', name: '¡Más papa!', style: 'Andino', occasion: 'Comida',
    make: (s) => {
      const fr = frame('grada', { width: 8, gap: 'bottom' });
      const win = inside(s, fr);
      const { round } = dims(s);
      return {
        bg: bg({ a: '#F2B705' }),
        frame: fr,
        layers: [
          asset('papa', win.w * 0.86, { x: win.x, y: win.y + 1, rot: -20 }),
          onBand(s, fr, 'MÁS PAPA', 'bottom', { font: 'Anton', spacing: 0.6, size: round ? 7.8 : 6.6 }),
        ],
      };
    },
  },

  /* ---------- Deportes ---------- */
  {
    // pelota de vóley gigante que sangra por la esquina; consigna apilada
    id: 'reacciones-voley', name: 'Vóley es vida', style: 'Varsity', occasion: 'Deportes',
    make: (s) => {
      const { round } = dims(s);
      return {
        bg: bg({ a: '#2463B4' }),
        layers: [
          asset('voley', round ? 42 : 40, { x: round ? 16 : 15, y: round ? 18 : 16, rot: 15 }),
          text('VÓLEY', { font: 'Anton', size: 12, color: '#FFFFFF', spacing: 0.4, x: round ? -5 : -7, y: round ? -11 : -12.5, ...drop('#0B2A5B', 0.8) }),
          text('ES VIDA', { font: 'Archivo Black', size: 5, color: '#FFD100', spacing: 0.5, x: round ? -10 : -10, y: round ? -3 : -3 }),
        ],
      };
    },
  },
];

export default REACCIONES;
