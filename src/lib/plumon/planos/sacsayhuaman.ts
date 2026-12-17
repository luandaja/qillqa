// Sacsayhuamán (Cusco): planta de los tres muros en zigzag (1:2000), alzado de un tramo del primer muro con su
// aparejo poligonal (1:100) y sección esquemática de las tres terrazas. Datos: en.wikipedia (muro mayor ≈ 400 m,
// muros ≈ 6 m), Andina (bloques hasta 9 m, ≈ 125 t), cuscoperu.com (tres puertas). Ver docs/v2/dibujo-con-plumon.md.
import { paralela } from '../geometria';
import { Lamina, type Plano } from './kit';
import { cara, poligonal } from './piedras';
import type { Punto } from '../tipos';

/** Zigzag de `n` dientes entre x0 y x1, con dientes de `fondo` m; deja un hueco de `puerta` m en el diente `enPuerta`. */
function zigzag(x0: number, x1: number, y: number, n: number, fondo: number): Punto[] {
  const paso = (x1 - x0) / n, out: Punto[] = [];
  for (let i = 0; i <= n; i++) {
    const x = x0 + i * paso;
    out.push([x, y]);
    // el saliente: una cara larga y una corta, como los redientes del muro
    if (i < n) out.push([x + paso * 0.62, y - fondo]);
  }
  return out;
}

export const sacsayhuaman: Plano = {
  id: 'sacsayhuaman',
  nombre: 'Sacsayhuamán: los muros en zigzag',
  descripcion: 'Planta de las tres terrazas, alzado de un tramo de piedras poligonales y la sección escalonada.',
  hoja: 'A4',
  orientacion: 'h',
  rotulo: { dibujo: 'Amaru', fecha: '17.12.2026' },
  armar(datos = {}) {
    const l = new Lamina({ hoja: 'A4', orientacion: 'h' });

    // ── planta 1:2000 (1 m = 0,5 mm) ──
    const k = 0.5, p = l.vista([42, 64], k);
    const muros = [
      { y: 0, x0: 0, x1: 400, n: 22, fondo: 7 },
      { y: 19, x0: 18, x1: 384, n: 20, fondo: 6 },
      { y: 35, x0: 36, x1: 366, n: 18, fondo: 5 },
    ];
    muros.forEach((m, i) => {
      const z = zigzag(m.x0, m.x1, m.y, m.n, m.fondo);
      // la puerta: un hueco en el muro, en distinto diente para cada terraza
      const cortar = 2 * Math.floor(m.n * (0.36 + i * 0.12)) + 1;
      const a = z[cortar], b = z[cortar + 1], f = (t: number): Punto => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      // cada muro con su espesor (≈ 4 m): la cara y el borde de atrás
      for (const t of [[...z.slice(0, cortar + 1), f(0.42)], [f(0.58), ...z.slice(cortar + 1)]] as Punto[][]) p.linea(t).linea(paralela(t, 3), 'fino');
      if (i === 2) p.nota(f(0.5), [-14, -9], 'PUERTAS TRAPEZOIDALES (UNA POR MURO)');
    });
    // la explanada abajo y la Muyuqmarka arriba, detrás de los muros
    p.linea([[-10, -13], [410, -13]], 'fino');
    l.texto('EXPLANADA', p.h([60, -20]), { alinear: 'centro', ancla: 'centro' });
    for (const r of [11, 8, 5]) p.circulo([300, 72], r, r === 11 ? 'grueso' : 'fino');
    p.centro([300, 72], 14);
    p.nota([307.8, 79.8], [14, -6], 'MUYUQMARKA Ø ≈ 22 m');
    p.cotaH(0, 400, -13, -9, '≈ 400 m');
    l.norte([262, 35], 5, -22);
    l.escalaGrafica([34, 91], k, 25, 4, 'm');
    p.titulo([190, -36], 'PLANTA DE LOS TRES MUROS', 'ESC. 1:2000');
    p.libre(-14, -60, 420, 80);

    // ── alzado de un tramo del primer muro, 1:100 (1 m = 10 mm) ──
    const L = 12.4, H = 6, e = l.vista([30, 160], 10, { dec: 1 });
    e.linea([[-0.6, 0], [L + 0.6, 0]]);
    e.rayado([[-0.6, 0], [L + 0.6, 0], [L + 0.6, -0.5], [-0.6, -0.5]], 1.4, 45);
    // el muro se inclina hacia adentro (≈ 4°): el borde de arriba queda corrido
    const talud = Math.tan((4 * Math.PI) / 180) * H;
    const contorno: Punto[] = [[0, 0], [L, 0], [L - talud * 0.2, H], [talud * 0.2, H]];
    // juntas finas y esquinas apenas redondeadas: la piedra inca calza, no es un canto rodado
    for (const piedra of poligonal(L, H, { semilla: 11, base: 0.95, cima: 0.42, contorno })) e.cerrada(cara(piedra, 0.05, 0.2));
    e.cotaV(0, H, 0, 9, '≈ 6 m').cotaH(0, L, 0, -9, '12,4 m');
    e.titulo([L / 2, -1.5], 'ALZADO DE UN TRAMO', 'ESC. 1:100');
    e.libre(-1.5, -2, L + 1, H + 1);

    // ── sección esquemática de las terrazas, 1:400 (1 m = 2,5 mm) ──
    const s = l.vista([176, 128], 2.5, { dec: 0 });
    const perfil: Punto[] = [[-4, 0], [0, 0], [0.42, 6], [12, 6], [12.35, 11], [22, 11], [22.3, 15], [36, 15]];
    s.linea(perfil);
    // el relleno de cada terraza (rayado ancho) y los muros de contención (rayado cruzado al otro lado)
    const muro = [[0, 0, 6], [12, 6, 11], [22, 11, 15]] as const;
    muro.forEach(([x, y0, y1], i) => {
      const fin = i < 2 ? muro[i + 1][0] : 36, base = -1.5;
      s.rayado([[x + 1.9, y1], [fin, y1], [fin, base], [x + 1.6, base]], 3.2, 45);
      s.cerrada([[x, y0], [x + 1.6, y0], [x + 1.9, y1], [x + (y1 - y0) * 0.07, y1]], 'fino');
    });
    s.linea([[-4, -1.5], [36, -1.5]], 'fino');
    s.cotaV(0, 6, -4, 5, '≈ 6');
    s.cotaV(0, 15, 36, -7, '≈ 15');
    for (const [n, x, y] of [[1, 7, 6], [2, 17.2, 11], [3, 29, 15]] as const) l.texto(`TERRAZA ${n}`, s.h([x, y + 1.2]), { alinear: 'centro', alto: l.letra * 0.85 });
    s.titulo([16, -4.5], 'SECCIÓN ESQUEMÁTICA', 'ESC. 1:400 · ALTURAS EN m, APROX.');
    s.libre(-5, -3, 37, 17);

    l.rotulo({
      titulo: 'SACSAYHUAMÁN', detalle: 'MUROS EN ZIGZAG · CUSCO, s. XV', escala: 'INDICADA', numero: 'QL-INK-01', unidades: 'm',
      material: 'CALIZA SIN MORTERO · BLOQUES DE HASTA ≈ 9 m Y ≈ 125 t',
      ...sacsayhuaman.rotulo, ...datos,
    });
    return { capas: l.capas(), medida: l.medida };
  },
};
