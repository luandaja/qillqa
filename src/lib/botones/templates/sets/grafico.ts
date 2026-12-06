// Gráfico (Swiss/Bauhaus), Minimal, Consignas y Punk.
// El motor centra cada línea de texto: para alinear a la izquierda se calcula el centro con el ancho medido
// de la palabra (anchos por mm de tamaño, medidos con la misma fuente del render).
import type { Layer, TextLayer } from '../../model';
import { bg, dims, photo, shape, text, type Template } from '../kit';

/** Ancho de la palabra por cada mm de `size` (fuente estática, sin espaciado). */
const W: Record<string, number> = {
  estoy: 2.983, aquí: 2.334, lee: 1.667, más: 2.278,
};
/** Centro x para que la palabra empiece en x0. */
const flush = (word: string, size: number, x0: number) => x0 + (W[word] * size) / 2;

/** Sombra desplazada nítida (de imprenta). */
const crisp = (x: number, y: number, color: string): Partial<TextLayer> => ({ shadowX: x, shadowY: y, shadowBlur: 0, shadowColor: color });

const GRAFICO: Template[] = [
  {
    style: 'Gráfico', id: 'grafico-estoy-aqui', name: 'Estoy aquí',
    make: (s) => {
      const { round } = dims(s);
      const ink = '#111111', red = '#e4002b';
      // gran disco rojo que entra desde arriba a la derecha (en el cuadrado, centrado en la esquina del corte)
      const r = round ? 30 : 33, cx = round ? 22 : 30, cy = round ? -36 : -30;
      const size = round ? 13 : 12, x0 = round ? -20 : -21.5;
      const y2 = round ? 14 : 16, y1 = y2 - size * 0.95;
      return {
        bg: bg({ a: '#f2efe6' }),
        layers: [
          shape('circle', 2 * r, { x: cx, y: cy, fill: red, name: 'Disco' }),
          shape('circle', 8, { x: round ? -12 : -13, y: round ? -14 : -13, fill: ink, name: 'Punto' }),
          text('estoy', { font: 'Archivo Black', size, color: ink, x: flush('estoy', size, x0), y: y1 }),
          text('aquí', { font: 'Archivo Black', size, color: ink, x: flush('aquí', size, x0), y: y2 }),
        ],
      };
    },
  },
  {
    style: 'Gráfico', id: 'grafico-lee-mas', name: 'Lee más',
    make: (s) => {
      const { round } = dims(s);
      const blue = '#0057b8', yellow = '#ffd100', red = '#e1251b';
      // medio sol amarillo que sale del borde de abajo, corrido a la derecha
      const d = round ? 60 : 56, dx = round ? 6 : 6, base = round ? 35 : 30;
      const size = round ? 13 : 11.5, x0 = round ? -16 : -21.5;
      const y1 = round ? -15 : -16, y2 = y1 + size * 0.95;
      return {
        bg: bg({ a: blue }),
        layers: [
          shape('semicirculo', d, { w: d, h: d / 2, x: dx, y: base - d / 4, fill: yellow, name: 'Medio sol' }),
          // disco rojo montado sobre el borde del medio sol, a la izquierda
          shape('circle', 13, { x: round ? -14 : -13, y: round ? 10.5 : 9.5, fill: red, name: 'Disco' }),
          text('lee', { font: 'Archivo Black', size, color: '#ffffff', x: flush('lee', size, x0), y: y1 }),
          text('más', { font: 'Archivo Black', size, color: '#ffffff', x: flush('más', size, x0), y: y2 }),
        ],
      };
    },
  },
  {
    style: 'Minimal', id: 'minimal-manyas', name: 'Manyas',
    make: (s) => {
      const { round } = dims(s);
      const size = round ? 15.5 : 13.5, w = 2.659 * size, dot = round ? 5 : 4.4, gap = 1.2;
      const shift = (dot + gap) / 2;
      return {
        bg: bg({ a: '#f2efe9', grain: 0.25 }),
        layers: [
          text('manyas', { font: 'Instrument Serif', size, color: '#141414', x: -shift, y: 0 }),
          shape('circle', dot, { x: -shift + w / 2 + gap + dot / 2, y: 0.262 * size - dot / 2, fill: '#ff5a1f', name: 'Punto' }),
        ],
      };
    },
  },
  {
    style: 'Minimal', id: 'minimal-calma', name: 'Calma',
    make: (s) => {
      const { round } = dims(s);
      const size = round ? 15 : 13, ink = '#141414';
      // un sol que se pone sobre «ma»: el horizonte es la altura x de la palabra (lejos de la «l»)
      const y = round ? 2 : 2.5, sun = round ? 13 : 12, horizon = y - 0.244 * size - 1.6;
      return {
        bg: bg({ a: '#ff5a1f' }),
        layers: [
          shape('semicirculo', sun, { w: sun, h: sun / 2, x: 0.85 * size, y: horizon - sun / 4, fill: ink, name: 'Sol' }),
          text('calma', { font: 'Space Grotesk Variable', weight: 400, size, color: ink, y }),
          text('no me apures', { font: 'Space Grotesk Variable', weight: 400, size: 5, color: ink, spacing: 0.2, y: round ? 15.5 : 14.5 }),
        ],
      };
    },
  },
  {
    style: 'Consignas', id: 'consigna-el-agua-vale', name: 'El agua vale',
    make: (s) => {
      const { round } = dims(s);
      const white = '#ffffff', sky = '#9ed8f5', deep = '#143d73';
      // dos líneas justificadas: mismo ancho, distinto tamaño
      const w1 = round ? 36 : 44, w2 = round ? 42 : 44;
      const s1 = w1 / 2.973, s2 = w2 / 1.743;
      const T = round ? -18.5 : -21.5;
      const T2 = T + 0.859 * s1 + 2.4;
      const bottom = T2 + 0.859 * s2;
      // olas suaves (cresta de 3 mm) y agua lisa hasta el corte
      const waveTop = bottom + 2.2, wh = 6, cut = round ? 34.5 : 30;
      return {
        bg: bg({ a: '#1f5aa6' }),
        layers: [
          text('EL AGUA', { font: 'Anton', size: s1, color: white, y: T + 0.578 * s1, ...crisp(0.8, 0.8, deep) }),
          text('VALE', { font: 'Anton', size: s2, color: white, y: T2 + 0.578 * s2, ...crisp(0.9, 0.9, deep) }),
          shape('ola', 80, { w: 80, h: wh, x: 2, y: waveTop + wh / 2, fill: sky, name: 'Olas' }),
          shape('rect', 80, { w: 80, h: cut - waveTop - wh + 1, y: (waveTop + wh - 0.5 + cut) / 2, fill: sky, name: 'Agua' }),
        ],
      };
    },
  },
  {
    style: 'Consignas', id: 'consigna-energia', name: 'Energía',
    make: (s) => {
      const { round } = dims(s);
      const bh = round ? 18 : 16, by = round ? 2 : 2, size = round ? 16 : 14.2;
      const bolt = round ? 66 : 58;
      return {
        bg: bg({ a: '#f4d03f' }),
        layers: [
          shape('rayo', bolt, { w: bolt / 1.4, h: bolt, rot: 12, x: round ? 1 : 1, fill: '#111111', name: 'Rayo' }),
          shape('rect', 90, { w: 90, h: bh, y: by, fill: '#d90429', name: 'Barra' }),
          text('ENERGÍA', { font: 'Bebas Neue', size, color: '#ffffff', spacing: 0.4, y: by + 0.1 * size, ...crisp(0.8, 0.8, '#111111') }),
        ],
      };
    },
  },
  {
    style: 'Punk', id: 'punk-hazlo-tu', name: 'Hazlo tú',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      return {
        bg: bg({ kind: 'pattern', pattern: 'cuadros', a: '#111111', b: '#f2f2f2', tile: 14 }),
        layers: [
          shape('rect', 66, { w: 66, h: 38 * k, rot: -6, y: 1.5, fill: '#fff200', name: 'Papel' }),
          text('HAZLO', { font: 'Permanent Marker', size: 11 * k, color: '#111111', rot: -6, x: -3 * k, y: -7.5 * k }),
          text('TÚ!', { font: 'Permanent Marker', size: 14 * k, color: '#d4001a', rot: -6, x: 8 * k, y: 9 * k }),
          shape('cinta-adhesiva', 20, { w: 20, h: 6, rot: 8, x: round ? 2 : 3, y: round ? -18.5 : -17, fill: '#f2f2f2', opacity: 0.85, name: 'Cinta' }),
        ],
      };
    },
  },
  {
    style: 'Punk', id: 'punk-rescate', name: 'Nota de rescate',
    make: (s) => {
      const { round } = dims(s);
      const k = round ? 1.12 : 1;
      const ink = '#111111', pink = '#ff5fa2', paper = '#f2f2f2';
      // letra, fuente, tamaño, alto de caja, ancho de caja, ajuste vertical (× tamaño), caja, tinta, giro
      const rows: [string, string, number, number, number, string, string, number][][] = [
        [
          ['L', 'Anton', 11.5, 10, 0.149, ink, paper, -6],
          ['E', 'Abril Fatface', 13.5, 12, 0.068, '#ffffff', ink, 4],
          ['E', 'Bungee', 12.5, 12, 0.095, pink, ink, -3],
        ],
        [
          ['M', 'Special Elite', 13.5, 13, 0.14, '#ffffff', ink, 5],
          ['Á', 'Alfa Slab One', 12, 13, 0.09, ink, pink, -5],
          ['S', 'Bebas Neue', 14, 10, 0.1, pink, ink, 7],
        ],
      ];
      const gap = 1.6, h = 14.5;
      const layers: Layer[] = [];
      rows.forEach((row, j) => {
        const total = row.reduce((t, c) => t + c[3], 0) + gap * (row.length - 1);
        let x = -total / 2;
        const y = (j ? 9.2 : -9.2) * k;
        row.forEach(([ch, font, size, bw, dy, box, color, rot], i) => {
          const cx = (x + bw / 2) * k;
          const cy = y + (i % 2 ? 0.8 : -0.5) * k;
          x += bw + gap;
          layers.push(shape('rect', bw * k, { w: bw * k, h: (ch === 'Á' ? h + 1.5 : h) * k, x: cx, y: cy, rot, fill: box, name: `Caja ${ch}` }));
          layers.push(text(ch, { font, size: size * k, color, x: cx, y: cy + dy * size * k, rot }));
        });
      });
      layers.push(shape('cinta-adhesiva', 14, { w: 14, h: 5, rot: 32, x: -15 * k, y: -16.5 * k, fill: '#fff6c2', opacity: 0.85, name: 'Cinta' }));
      return {
        bg: bg({ kind: 'pattern', pattern: 'semitono', a: pink, b: paper, tile: 7, rot: -45, alpha: 0.75 }),
        layers,
      };
    },
  },
  {
    style: 'Punk', id: 'punk-fotocopia', name: 'Fotocopia',
    make: (s) => {
      const { round, side } = dims(s);
      const p = photo(side, { name: 'Foto' });
      p.filter = { ...p.filter, mode: 'duo', dark: '#161616', light: '#efede6', contrast: 45 };
      const lw = round ? 44 : 40, ly = round ? 14.5 : 13;
      return {
        bg: bg({ a: '#efede6', grain: 0.45 }),
        layers: [
          p,
          shape('rect', lw, { w: lw, h: 11, rot: -4, y: ly, fill: '#efede6', name: 'Etiqueta' }),
          text('MI GENTE', { font: 'Special Elite', size: 7.6, color: '#161616', spacing: 0.3, rot: -4, y: ly + 0.15 * 7.6 }),
          shape('cinta-adhesiva', 22, { w: 22, h: 6.6, rot: round ? 4 : -32, x: round ? 0 : -12, y: round ? -23 : -18, fill: '#d4001a', opacity: 0.8, name: 'Cinta' }),
        ],
      };
    },
  },
];

export default GRAFICO;
