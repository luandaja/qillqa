// Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
// Cada plantilla anota su armonía de color: el fondo acompaña al amarillo/rojo/verde propio del emoji sin competir.
// Todo en mm, origen al centro. Cuadrado: cara 50 (±25), corte 60. Círculo: cara 58 (R 29), corte 69.
import type { TextLayer } from '../../model';
import { arc, asset, bg, dims, frame, inside, onBand, shape, text, type Template } from '../kit';

/** Sombra desplazada nítida (de imprenta). */
const drop = (c: string, d = 0.8): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: c });

const EMOJIS: Template[] = [
  /* ---------- Estados de ánimo y jerga ---------- */
  {
    // complementaria: cabeza amarilla-naranja sobre violeta con rayos; magenta solo en la sombra (chicha)
    id: 'emojis-asu-mare', name: '¡Asu mare! (cabeza que explota)', style: 'Chicha', occasion: 'Memes',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#6E3A9E', b: '#662D91', tile: 10 }),
        layers: [
          asset('mente-explota', 33 * k, { y: 6 * k }),
          round
            ? arc(s, '¡ASU MARE!', 'top', { font: 'Anton', size: 9.5, color: '#FFE500', spacing: 0.5, inset: 7, ...drop('#E4007C', 0.8) })
            : text('¡ASU MARE!', { font: 'Anton', size: 9, color: '#FFE500', spacing: 0.5, y: -17, ...drop('#E4007C', 0.8) }),
        ],
      };
    },
  },
  {
    // análoga cálida: cara roja sobre semitono coral; el negro y el rojo de la cara cierran la paleta (punk)
    id: 'emojis-estoy-asado', name: 'Estoy asado (cara furiosa)', style: 'Punk', occasion: 'Memes',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      return {
        bg: bg({ kind: 'pattern', pattern: 'semitono', a: '#FF8A65', b: '#FFF1E8', tile: 7, alpha: 0.55 }),
        layers: [
          asset('furioso', round ? 31 : 28, { y: round ? -11.5 : -10.5 }),
          text('ESTOY', { font: 'Archivo Black', size: 5, color: '#1A1A1A', spacing: 0.6, y: round ? 6.5 : 6, rot: -4 }),
          text('ASADO', { font: 'Anton', size: 12, color: '#1A1A1A', spacing: 0.4, y: round ? 18.5 : 17.5, rot: -4, ...drop('#E4002B', 0.9) }),
        ],
      };
    },
  },
  {
    // complementaria: palta verde sobre rosado; el texto en verde hoja la amarra (kawaii, sin script)
    id: 'emojis-que-palta', name: '¡Qué palta! (palta avergonzada)', style: 'Kawaii', occasion: 'Memes',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#FFC2D1', b: '#FFDCE5', tile: 9 }),
        layers: [
          asset('palta', 31 * k, { x: -2 * k, y: -5 * k, rot: -12 }),
          asset('sorpresa-mano', 13 * k, { x: 11.5 * k, y: -13 * k, rot: 10 }),
          round
            ? arc(s, '¡QUÉ PALTA!', 'bottom', { font: 'Titan One', size: 6.6, color: '#1F5132', spacing: 0.4, ...drop('#FFFFFF', 0.6) })
            : text('¡QUÉ PALTA!', { font: 'Titan One', size: 6.4, color: '#1F5132', spacing: 0.2, y: 17.5, ...drop('#FFFFFF', 0.6) }),
        ],
      };
    },
  },
  {
    // complementaria suave: cara amarilla dormida sobre lavanda; ciruela oscuro para el texto
    id: 'emojis-5-minutitos', name: '5 minutitos más (dormido)', style: 'Kawaii', occasion: 'Memes',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      const plum = '#3A3042';
      return {
        bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#E4D3EE', b: '#CDB4DB', c: '#E4D3EE', tile: 10 }),
        layers: [
          asset('dormido', 29 * k, { y: 0 }),
          asset('reloj', 12 * k, { x: -14 * k, y: 10 * k, rot: -15 }),
          ...(round
            ? [
                arc(s, '5 MINUTITOS', 'top', { font: 'Anton', size: 7.5, color: plum, spacing: 0.5 }),
                arc(s, 'MÁS', 'bottom', { font: 'Anton', size: 7.5, color: plum, spacing: 0.5 }),
              ]
            : [
                text('5 MINUTITOS', { font: 'Anton', size: 7, color: plum, spacing: 0.4, y: -18.5 }),
                text('MÁS', { font: 'Anton', size: 8.5, color: plum, spacing: 0.6, y: 19.5, ...drop('#FFFFFF', 0.7) }),
              ]),
        ],
      };
    },
  },
  {
    // tríada: amarillo de la cara + libros rojo/verde/azul sobre cuaderno cuadriculado celeste; texto azul marino
    id: 'emojis-modo-chancon', name: 'Modo chancón (nerd y libros)', style: 'Gráfico', occasion: 'Graduación',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      const navy = '#1D3557';
      return {
        bg: bg({ kind: 'pattern', pattern: 'cuadricula', a: '#7FB2E5', b: '#FFFDF5', tile: 6, alpha: 0.5 }),
        layers: [
          asset('libros', 13 * k, { x: -14 * k, y: -15 * k, rot: -12 }),
          asset('nerd', round ? 28 : 27, { y: round ? -9.5 : -8 }),
          text('MODO', { font: 'Archivo Black', size: 5, color: navy, spacing: 0.8, y: round ? 7.5 : 8.5 }),
          text('CHANCÓN', { font: 'Anton', size: round ? 9.5 : 10, color: navy, spacing: 0.4, y: round ? 17.5 : 18.5, ...drop('#F2B705', 0.8) }),
        ],
      };
    },
  },
  {
    // complementaria: avión azul-gris sobre durazno, dentro de un sello postal; azul profundo para el texto
    id: 'emojis-modo-avion', name: 'Modo avión (sello postal)', style: 'Retro', occasion: 'Memes',
    make: (s) => {
      const fr = frame('sello', { b: '#1D4E89', c: '#E07A5F' });
      const w = inside(s, fr);
      const { round } = dims(s);
      const blue = '#1D4E89';
      return {
        bg: bg({ a: '#FFE0C7' }),
        frame: fr,
        layers: [
          asset('avion', round ? 24 : 21, { x: w.x, y: w.y + (round ? -10 : -9.5) }),
          text('MODO', { font: 'Archivo Black', size: 4.9, color: blue, spacing: 1, x: w.x, y: w.y + (round ? 4.5 : 4) }),
          text('AVIÓN', { font: 'Anton', size: round ? 10 : 8.5, color: blue, spacing: 0.5, x: w.x, y: w.y + (round ? 15 : 12.8), ...drop('#F4A48A', 0.8) }),
        ],
      };
    },
  },

  /* ---------- Ocasiones ---------- */
  {
    // tríada: amarillo (cara) + magenta + cian de las serpentinas; fondo cian claro para que la cara salte
    id: 'emojis-hoy-cumplo', name: '¡Hoy cumplo! (serpentinas)', style: 'Fiesta', occasion: 'Cumpleaños',
    make: (s) => {
      const fr = frame('serpentinas', { width: 8.5, gap: 'top' });
      const w = inside(s, fr);
      return {
        bg: bg({ a: '#C6F1F2' }),
        frame: fr,
        layers: [
          asset('fiesta-cara', w.w * 0.78, { x: w.x, y: w.y + w.r * 0.08 }),
          onBand(s, fr, '¡HOY CUMPLO!', 'top', { font: 'Anton', size: 6, spacing: 0.5, color: '#C2005F' }),
        ],
      };
    },
  },
  {
    // complementaria dividida: corazón rojo sobre verde azulado profundo; amarillo solo en la sombra del texto
    id: 'emojis-flechazo', name: '¡Flechazo! (corazón con flecha)', style: 'Gráfico', occasion: 'San Valentín',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      return {
        bg: bg({ kind: 'pattern', pattern: 'diagonal', a: '#1F7D72', b: '#1B7469', tile: 8 }),
        layers: [
          asset('corazon-flecha', 37 * k, { y: -4 * k, rot: -6 }),
          round
            ? arc(s, '¡FLECHAZO!', 'bottom', { font: 'Bungee', size: 6, color: '#FFFFFF', spacing: 0.3, ...drop('#0F4A43', 0.8) })
            : text('¡FLECHAZO!', { font: 'Bungee', size: 5.6, color: '#FFFFFF', spacing: 0.2, y: 18.5, ...drop('#0F4A43', 0.8) }),
        ],
      };
    },
  },
  {
    // complementaria: gorro rojo y barba blanca sobre menta, marco de acebo (verde + rojo)
    id: 'emojis-jo-jo-jo', name: '¡Jo jo jo! (Papá Noel)', style: 'Fiesta', occasion: 'Navidad',
    make: (s) => {
      const fr = frame('acebo', { width: 8.5, gap: 'bottom' });
      const w = inside(s, fr);
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#BFE3C8', b: '#D8F0DE', tile: 8 }),
        frame: fr,
        layers: [
          asset('papa-noel', w.w * 0.9, { x: w.x, y: w.y - w.r * 0.04 }),
          onBand(s, fr, '¡JO JO JO!', 'bottom', { font: 'Anton', size: 6, spacing: 0.8, color: '#C1121F' }),
        ],
      };
    },
  },
  {
    // análoga fría + acento: botella verde y dorada sobre azul petróleo con confeti; dorado en el texto
    id: 'emojis-que-venga-2027', name: '¡Que venga el 2027! (champán)', style: 'Fiesta', occasion: 'Año Nuevo',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      const gold = '#FFD23F';
      return {
        bg: bg({ kind: 'pattern', pattern: 'confeti', a: gold, b: '#1F5373', c: '#FF8FAB', tile: 10, alpha: 0.3 }),
        layers: [
          asset('champagne', 36 * k, { x: -10 * k, y: 4 * k }),
          round
            ? arc(s, '¡QUE VENGA', 'top', { font: 'Archivo Black', size: 5, color: '#FFFFFF', spacing: 0.5 })
            : text('¡QUE VENGA', { font: 'Archivo Black', size: 5, color: '#FFFFFF', spacing: 0.4, y: -19 }),
          text('2027', { font: 'Anton', size: round ? 12.5 : 12, color: gold, spacing: 0.5, x: round ? 10 : 8.5, y: round ? 11 : 12, ...drop('#8E1048', 0.9) }),
        ],
      };
    },
  },
  {
    // complementaria: fantasma blanco sobre naranja calabaza dentro del marco morado de Halloween
    id: 'emojis-buu', name: '¡Buu! (fantasma)', style: 'Kawaii', occasion: 'Halloween',
    make: (s) => {
      const fr = frame('halloween', { width: 8.5, gap: 'bottom', a: '#5E3A87' });
      const w = inside(s, fr);
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#F59A3E', b: '#F28C28', tile: 9 }),
        frame: fr,
        layers: [
          asset('fantasma', w.w * 0.8, { x: w.x, y: w.y, rot: -8 }),
          onBand(s, fr, '¡BUU!', 'bottom', { font: 'Titan One', size: 6, spacing: 1.2, color: '#F7E9C8' }),
        ],
      };
    },
  },
  {
    // análoga de cielo (celeste → crema de amanecer); cóndor negro y blanco, nevado de base, texto azul andino
    id: 'emojis-vuela-alto', name: 'Vuela alto (cóndor y nevado)', style: 'Andino', occasion: 'Día del Cusco',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      return {
        bg: bg({ kind: 'gradient', a: '#A9DBF0', b: '#FCE9C8', angle: 90 }),
        layers: [
          asset('montana-nevada', 54 * k, { x: -6 * k, y: 27 * k }),
          asset('condor', round ? 31 : 33, { x: 2, y: round ? 3.5 : -1, rot: -6 }),
          round
            ? arc(s, 'VUELA ALTO', 'top', { font: 'Anton', size: 8.5, color: '#1D3557', spacing: 0.6, inset: 6.5 })
            : text('VUELA ALTO', { font: 'Anton', size: 9, color: '#1D3557', spacing: 0.6, y: -18 }),
        ],
      };
    },
  },
  {
    // complementaria: gato naranja sobre azul aciano con lunares; azul marino para el texto
    id: 'emojis-team-michi', name: 'Team michi (gato)', style: 'Varsity', occasion: 'Mascotas',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      const navy = '#1B2F6B';
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#9DBEF2', b: '#BCD3F8', tile: 9 }),
        layers: [
          asset('gato', 28 * k, { y: -3 * k }),
          asset('huellitas', 9 * k, { x: 13 * k, y: -13 * k, rot: 20 }),
          text('TEAM', { font: 'Archivo Black', size: 5, color: navy, spacing: 1, y: -20 * k }),
          text('MICHI', { font: 'Alfa Slab One', size: round ? 10.5 : 9.5, color: navy, spacing: 0.5, y: round ? 19 : 17, ...drop('#FFFFFF', 0.7) }),
        ],
      };
    },
  },
  {
    // análoga cálida: pierna dorada sobre mantel a cuadros rojo y crema; rojo vino para el texto
    id: 'emojis-domingo-pollito', name: 'Domingo de pollito (a la brasa)', style: 'Retro', occasion: 'Comida',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      const wine = '#9B1B1F';
      return {
        bg: bg({ kind: 'pattern', pattern: 'cuadros', a: '#E63946', b: '#FFF4E6', tile: 9, alpha: 0.28 }),
        layers: [
          asset('pollo', 30 * k, { x: 3 * k, y: -2 * k, rot: -10 }),
          round
            ? arc(s, 'DOMINGO DE', 'top', { font: 'Archivo Black', size: 5, color: wine, spacing: 0.5 })
            : text('DOMINGO DE', { font: 'Archivo Black', size: 5, color: wine, spacing: 0.4, y: -19.5 }),
          text('POLLITO', { font: 'Shrikhand', size: round ? 7.5 : 8, color: wine, y: round ? 17 : 18, ...drop('#F2B705', 0.8) }),
        ],
      };
    },
  },
  {
    // complementaria: alien verde sobre violeta con cuadrícula neón; lima en el texto pixelado
    id: 'emojis-otra', name: '¡Otra! (gamer)', style: 'Chicha', occasion: 'Memes',
    make: (s) => {
      const fr = frame('neon', { a: '#46308C' });
      const w = inside(s, fr);
      return {
        bg: bg({ kind: 'pattern', pattern: 'cuadricula', a: '#00AEEF', b: '#5B3A99', tile: 7, alpha: 0.3 }),
        frame: fr,
        layers: [
          asset('alien', w.w * 0.62, { x: w.x, y: w.y - w.r * 0.16 }),
          text('¡OTRA!', { font: 'Press Start 2P', size: 5, color: '#C8F000', spacing: 0.3, x: w.x, y: w.y + w.r * 0.66, ...drop('#2A1B5E', 0.6) }),
        ],
      };
    },
  },
  {
    // análoga verde-amarilla: pelota blanca y azul sobre césped a rayas; amarillo solo en la sombra
    id: 'emojis-gol', name: '¡Gooool! (pelota)', style: 'Varsity', occasion: 'Deportes',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayas', a: '#2E8540', b: '#267A38', tile: 10 }),
        layers: [
          asset('pelota-futbol', 40 * k, { x: 13 * k, y: 13 * k, rot: 15 }),
          text('¡GOOOL!', { font: 'Anton', size: round ? 12.5 : 12, color: '#FFFFFF', spacing: 0.4, x: round ? -1 : -2, y: round ? -12 : -12, rot: -6, ...drop('#14532D', 0.9) }),
        ],
      };
    },
  },
];

export default EMOJIS;
