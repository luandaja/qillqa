// Portada inca trapezoidal de doble jamba (aparejo imperial de sillares en hiladas), A5 vertical: alzado 1:50 y
// planta cortada a 1 m. Jambas a 87°–88° y muros a ≈ 86° (Puelles, «Ingeniería inka de Machupijchu», Ministerio de
// Cultura, 2020); muro de 0,90 m como en el Qorikancha. La profundidad de la doble jamba (≈ 0,30) es aproximada.
import { Lamina, type Plano } from './kit';
import { azar, cara, semiplano } from './piedras';
import type { Punto } from '../tipos';

const ANCHO = 3.0, ALTO = 3.52, ESPESOR = 0.9;
const tg = (g: number) => Math.tan(((90 - g) * Math.PI) / 180);
/** Vano interior y exterior: base, alto y lo que se cierra cada jamba (87,5°). */
const INT = { base: 1.0, alto: 2.4 }, EXT = { base: 1.5, alto: 2.68 };
const cierre = (h: number) => h * tg(87.5);
const vano = (v: { base: number; alto: number }): Punto[] => {
  const c = ANCHO / 2, b = v.base / 2, t = b - cierre(v.alto);
  return [[c - b, 0], [c + b, 0], [c + t, v.alto], [c - t, v.alto]];
};
const DINTEL = { alto: 0.46, sobra: 0.38 };

export const portada: Plano = {
  id: 'portada-trapezoidal',
  nombre: 'Portada trapezoidal de doble jamba',
  descripcion: 'La puerta inca: alzado con sus hiladas de sillares y dintel, y la planta con la doble jamba.',
  hoja: 'A5',
  orientacion: 'v',
  rotulo: { dibujo: 'Ximena', fecha: '17.12.2026' },
  armar(datos = {}) {
    const l = new Lamina({ hoja: 'A5', orientacion: 'v' });
    const e = l.vista([22, 106], 25, { dec: 2 });
    const ext = vano(EXT), int = vano(INT), r = azar(5);

    // ── hiladas: más altas abajo, partidas donde empieza el dintel ──
    const filas: [number, number][] = [];
    for (let y = 0; y < ALTO - 0.05;) {
      let h = (0.44 - 0.13 * (y / ALTO)) * (0.92 + r() * 0.16);
      if (y < EXT.alto && y + h > EXT.alto - 0.08) h = EXT.alto - y;
      if (Math.abs(y - EXT.alto) < 1e-6) h = DINTEL.alto;
      const y1 = Math.abs(y - EXT.alto) > 1e-6 && ALTO - (y + h) < 0.2 ? ALTO : Math.min(ALTO, y + h);
      filas.push([y, y1]); y = y1;
    }
    const [, , d0, d1] = [0, 0, ext[3][0] - DINTEL.sobra, ext[2][0] + DINTEL.sobra];
    filas.forEach(([y0, y1], i) => {
      let x = i % 2 ? -0.35 - r() * 0.3 : 0;
      while (x < ANCHO - 0.02) {
        const L = 0.55 + r() * 0.75, a = Math.max(0, x), b = Math.min(ANCHO, x + L); x += L;
        if (b - a < 0.1) continue;
        let piezas: Punto[][] = [[[a, y0], [b, y0], [b, y1], [a, y1]]];
        if (y1 <= EXT.alto + 1e-6) {
          // a los costados del vano: se recorta con la jamba inclinada
          const izq = semiplano(piezas[0], [EXT.alto, -(ext[3][0] - ext[0][0])], EXT.alto * ext[0][0]);
          const der = semiplano(piezas[0], [-EXT.alto, ext[2][0] - ext[1][0]], -EXT.alto * ext[1][0]);
          piezas = [izq, der];
        } else if (y0 < EXT.alto + DINTEL.alto - 1e-6) {
          piezas = [semiplano(piezas[0], [1, 0], d0), semiplano(piezas[0], [-1, 0], -d1)];
        }
        for (const p of piezas) if (p.length > 2) e.cerrada(cara(p, 0.016, 0.07));
      }
    });
    // dintel de una sola piedra, el vano exterior y, adentro, el interior con su propio dintel
    e.cerrada(cara([[d0, EXT.alto], [d1, EXT.alto], [d1, EXT.alto + DINTEL.alto], [d0, EXT.alto + DINTEL.alto]], 0.018, 0.05));
    const di0 = int[3][0] - 0.12, di1 = int[2][0] + 0.12;
    e.linea([ext[0], ext[3], ext[2], ext[1]]);
    e.linea([int[0], int[3], int[2], int[1]]);
    e.cerrada([[di0, INT.alto], [di1, INT.alto], [di1 + 0.02, EXT.alto], [di0 - 0.02, EXT.alto]], 'fino');
    // la cara de la segunda jamba, entre los dos vanos, en hiladas finas
    for (let y = 0.4; y < INT.alto; y += 0.4) {
      const xi = (p: Punto[], lado: 0 | 1) => (lado ? p[1][0] + (p[2][0] - p[1][0]) * (y / p[2][1]) : p[0][0] + (p[3][0] - p[0][0]) * (y / p[3][1]));
      e.linea([[xi(ext, 0), y], [xi(int, 0), y]], 'fino').linea([[xi(int, 1), y], [xi(ext, 1), y]], 'fino');
    }
    e.linea([[-0.3, 0], [ANCHO + 0.3, 0]]);
    e.rotura([0, -0.15], [0, ALTO + 0.1]).rotura([ANCHO, -0.15], [ANCHO, ALTO + 0.1]);
    e.eje([ANCHO / 2, -0.2], [ANCHO / 2, ALTO + 0.1]);
    e.cotaH(int[0][0], int[1][0], 0, -6, '1,00').cotaH(ext[0][0], ext[1][0], 0, -12, '1,50');
    e.cotaH(int[3][0], int[2][0], INT.alto, -5, `≈ ${(INT.base - 2 * cierre(INT.alto)).toFixed(2).replace('.', ',')}`);
    e.cota([ANCHO / 2 - 0.22, 0], [ANCHO / 2 - 0.22, INT.alto], 0, '2,40', { linea: false }).cotaV(0, EXT.alto, ANCHO, -7, '2,68');
    e.nota([ext[1][0] + (ext[2][0] - ext[1][0]) * 0.55 - 0.02, EXT.alto * 0.55], [32, -16], 'JAMBAS A 87°–88°', 22);
    l.titulo([123, 62], 'ALZADO', 'ESC. 1:40');
    e.libre(-0.4, -0.7, ANCHO + 0.6, ALTO + 0.2);

    // ── planta cortada a 1 m: la doble jamba en el espesor del muro ──
    const p = l.vista([22, 152], 25, { dec: 2 });
    const a1 = (b: number) => (b - 2 * cierre(1)) / 2, c = ANCHO / 2, hondo = 0.3, E = ESPESOR;
    const xo = a1(EXT.base), xi = a1(INT.base);
    // afuera arriba (del lado del alzado): primero el rebaje de la jamba exterior, después el vano interior
    const izq: Punto[] = [[0, E], [c - xo, E], [c - xo, E - hondo], [c - xi, E - hondo], [c - xi, 0], [0, 0]];
    const der = izq.map(([x, y]): Punto => [ANCHO - x, y]);
    for (const m of [izq, der]) { p.linea(m); p.rayado(m, 0, 45); }
    p.linea([[0, -0.1], [0, E + 0.1]], 'fino').linea([[ANCHO, -0.1], [ANCHO, E + 0.1]], 'fino');
    p.eje([c, -0.25], [c, E + 0.15]);
    p.cotaV(0, E, ANCHO, -6, '0,90').cotaV(E - hondo, E, c - xo, (c - xo) * 25 + 3.5, '≈ 0,30');
    p.cotaH(c - xi, c + xi, 0, -5, (2 * xi).toFixed(2).replace('.', ','));
    l.texto('AFUERA', p.h([0.08, E + 0.12]), { alto: l.letra * 0.8 });
    l.texto('ADENTRO', p.h([0.08, -0.42]), { alto: l.letra * 0.8, ancla: 'arriba' });
    l.titulo([123, 133], 'PLANTA', 'CORTE A 1 m · 1:40');
    p.libre(-0.4, -0.7, ANCHO + 0.6, E + 0.3);

    l.rotulo({
      titulo: 'PORTADA INCA', detalle: 'TRAPEZOIDAL DE DOBLE JAMBA', escala: '1:40', numero: 'QL-INK-02', unidades: 'm',
      ...portada.rotulo, ...datos,
    });
    return { capas: l.capas(), medida: l.medida };
  },
};
