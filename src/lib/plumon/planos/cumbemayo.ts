// Canal de Cumbemayo (Cajamarca), A5 horizontal: planta de un tramo tallado en la roca con sus vueltas en ángulo
// recto (1:50) y la sección del canal (1:20). Canal de ≈ 9 km (853 m tallados en roca), 35–50 cm de ancho, pendiente
// ≈ 1,5 mm/m, a ≈ 3 500 m s. n. m.; más de 3 000 años. Fuentes: Deza y Castañeda (2020), en.wikipedia, Andina.
import { paralela } from '../geometria';
import { Lamina, type Plano } from './kit';
import type { Punto } from '../tipos';

const ANCHO = 0.5, HONDO = 0.36;
/** Eje del canal en el tramo: rectas unidas por vueltas de 90°, con las esquinas trazadas a compás (radio chico). */
const EJE: Punto[] = [[0, 1.6], [1.7, 1.6], [1.7, 0.4], [3.1, 0.4], [3.1, 2.0], [4.3, 2.0], [4.3, 0.9], [6.2, 0.9]];
function redondear(ps: Punto[], r: number): Punto[] {
  const out: Punto[] = [ps[0]];
  for (let i = 1; i < ps.length - 1; i++) {
    const [a, b, c] = [ps[i - 1], ps[i], ps[i + 1]];
    const u = [(a[0] - b[0]) / Math.hypot(a[0] - b[0], a[1] - b[1]), (a[1] - b[1]) / Math.hypot(a[0] - b[0], a[1] - b[1])];
    const v = [(c[0] - b[0]) / Math.hypot(c[0] - b[0], c[1] - b[1]), (c[1] - b[1]) / Math.hypot(c[0] - b[0], c[1] - b[1])];
    const s: Punto = [b[0] + u[0] * r, b[1] + u[1] * r], e: Punto = [b[0] + v[0] * r, b[1] + v[1] * r];
    for (let t = 0; t <= 1.001; t += 1 / 6) { const w = 1 - t; out.push([w * w * s[0] + 2 * w * t * b[0] + t * t * e[0], w * w * s[1] + 2 * w * t * b[1] + t * t * e[1]]); }
  }
  out.push(ps.at(-1)!);
  return out;
}

export const cumbemayo: Plano = {
  id: 'cumbemayo',
  nombre: 'Canal de Cumbemayo',
  descripcion: 'El canal tallado en la roca de Cajamarca: un tramo con sus vueltas en ángulo recto y la sección.',
  hoja: 'A5',
  orientacion: 'h',
  rotulo: { dibujo: 'Amaru', fecha: '17.12.2026' },
  armar(datos = {}) {
    const l = new Lamina({ hoja: 'A5', orientacion: 'h' });

    // ── planta 1:50 (1 m = 20 mm) ──
    const p = l.vista([22, 70], 20, { dec: 2 });
    const eje = redondear(EJE, 0.34);
    p.linea(paralela(eje, ANCHO / 2)).linea(paralela(eje, -ANCHO / 2));
    // el fondo del canal (se ve desde arriba) y el borde de la roca tallada, irregular
    p.linea(paralela(eje, ANCHO / 2 - 0.07), 'fino').linea(paralela(eje, -ANCHO / 2 + 0.07), 'fino');
    // el borde de la roca tallada: una sola línea suelta alrededor del tramo
    p.oculta([[-0.1, 2.45], [1.4, 2.5], [2.6, 2.85], [3.9, 2.75], [5.0, 2.55], [6.3, 1.75]]);
    p.oculta([[-0.1, 1.0], [1.0, 0.5], [1.6, -0.35], [3.2, -0.45], [3.9, 0.1], [5.0, 0.2], [6.3, 0.3]]);
    // flechas del agua
    for (const [x, y, dx, dy] of [[0.7, 1.6, 1, 0], [2.4, 0.4, 1, 0], [3.7, 2.0, 1, 0], [5.3, 0.9, 1, 0]] as const) {
      p.linea([[x - 0.25 * dx, y - 0.25 * dy], [x + 0.25 * dx, y + 0.25 * dy]], 'fino').linea([[x + 0.12, y + 0.08], [x + 0.25, y], [x + 0.12, y - 0.08]], 'fino');
    }
    p.marcaCorte([5.4, 0.2], [5.4, 1.65], 'B', 1);
    p.cotaH(1.7 - ANCHO / 2, 3.1 + ANCHO / 2, 0.4 - ANCHO / 2, -8, '1,90');
    p.nota([1.7 - ANCHO / 2 + 0.05, 1.6 + ANCHO / 2 - 0.05], [8, -13], 'VUELTA A 90°, ESQUINA A COMPÁS', 70);
    l.texto('ROCA', p.h([0.1, 2.0]), { alto: l.letra * 0.8 });
    p.titulo([3.1, -0.75], 'PLANTA DE UN TRAMO', 'ESC. 1:50 (≈)');
    p.libre(-0.2, -0.9, 6.4, 3.0);

    // ── sección B–B 1:10 (1 m = 100 mm) ──
    const s = l.vista([40, 100], 50, { dec: 2 });
    const roca: Punto[] = [[-0.42, 0], [-ANCHO / 2, 0], [-ANCHO / 2 + 0.03, -HONDO], [ANCHO / 2 - 0.03, -HONDO], [ANCHO / 2, 0], [0.42, 0]];
    s.linea(roca);
    s.rayado([...roca, [0.42, -HONDO - 0.08], [-0.42, -HONDO - 0.08]], 0, 45);
    s.linea([[-ANCHO / 2 + 0.03, -HONDO + 0.14], [ANCHO / 2 - 0.03, -HONDO + 0.14]], 'fino');
    s.cotaH(-ANCHO / 2, ANCHO / 2, 0, 4, '0,50').cotaV(-HONDO, 0, 0.42, -4, '0,36');
    l.texto('AGUA', s.h([0, -HONDO + 0.05]), { alto: l.letra * 0.8, alinear: 'centro' });
    l.titulo([40, 122], 'SECCIÓN B–B', 'ESC. 1:20');
    s.libre(-0.45, -HONDO - 0.1, 0.65, 0.12);

    // notas
    const notas = ['LARGO ≈ 9 km, 853 m TALLADOS EN LA ROCA', 'ANCHO 35–50 cm', 'PENDIENTE ≈ 1,5 mm/m', 'A ≈ 3 500 m DE ALTURA', 'MÁS DE 3 000 AÑOS'];
    l.texto('NOTAS', [154, 26], { alto: l.letra });
    let y = 33;
    for (const [i, n] of notas.entries()) y += l.texto(`${i + 1}. ${n}`, [154, y], { alto: l.letra * 0.8, ancho: 42 }).alto + 3.2;
    l.reserva(152, 20, 46, y - 18);

    l.rotulo({
      titulo: 'CUMBEMAYO', detalle: 'CANAL TALLADO · CAJAMARCA', escala: 'INDICADA', numero: 'QL-INK-04', unidades: 'm',
      ...cumbemayo.rotulo, ...datos,
    });
    return { capas: l.capas(), medida: l.medida };
  },
};
