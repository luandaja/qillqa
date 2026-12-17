// Cámara sin espejo genérica de formato completo, A4 horizontal: frente y lateral a 1:1, vista superior a 1:2.
// Cuerpo de ≈ 132 × 97 × 80 mm y montura de Ø 50 con distancia de brida de 18 mm, entre las de los sistemas de hoy
// (Ø 46–55, 16–20 mm; ver docs/v2/dibujo-con-plumon.md). Sin marca, logo ni modelo.
import { arco } from '../geometria';
import { Lamina, rectRedondo, type Plano } from './kit';
import type { Punto } from '../tipos';

const W = 132, H = 80, JOROBA = 97, FONDO = 50, BRIDA = 18;
const C: Punto = [76, 42];

export const camara: Plano = {
  id: 'camara',
  nombre: 'Cámara sin espejo',
  descripcion: 'Una cámara de formato completo genérica: frente con la montura y el sensor, lateral con la brida y vista superior.',
  hoja: 'A4',
  orientacion: 'h',
  rotulo: { dibujo: 'Pierina', fecha: '17.12.2026' },
  armar(datos = {}) {
    const l = new Lamina({ hoja: 'A4', orientacion: 'h' });

    // ── frente 1:1 ──
    const f = l.vista([32, 132], 1, { dec: 0 });
    const joroba: Punto[] = [[54, H], [60, JOROBA - 2], [62, JOROBA], [90, JOROBA], [92, JOROBA - 2], [98, H]];
    f.cerrada(rectRedondo(0, 0, W, H, 5));
    f.linea(joroba);
    f.cerrada(rectRedondo(3, 4, 34, 72, 10), 'fino');
    f.circulo([21, 66], 2.6, 'fino');
    f.rect(12, H, 16, 3, 1.2).rect(15, H + 3, 10, 2.2, 1.1);
    f.rect(104, H, 24, 8, 1.5).linea([[108, H + 2], [108, H + 8]], 'fino').linea([[112, H + 2], [112, H + 8]], 'fino').linea([[116, H + 2], [116, H + 8]], 'fino').linea([[120, H + 2], [120, H + 8]], 'fino').linea([[124, H + 2], [124, H + 8]], 'fino');
    f.rect(-3, 62, 3, 9, 1).rect(W, 62, 3, 9, 1);
    // montura: brida, bayoneta con tres orejas, contactos y el sensor que se ve por dentro
    f.circulo(C, 31).circulo(C, 29.2, 'fino').circulo(C, 25);
    for (const a of [30, 150, 270]) f.linea(arco(C, 26.6, 26.6, a - 22, a + 22, 4), 'fino').linea([arco(C, 25, 25, a - 22, a - 22)[0], arco(C, 26.6, 26.6, a - 22, a - 22)[0]], 'fino').linea([arco(C, 25, 25, a + 22, a + 22)[0], arco(C, 26.6, 26.6, a + 22, a + 22)[0]], 'fino');
    for (let a = 248; a <= 292; a += 5.5) { const [p] = arco(C, 23, 23, a, a); f.rect(p[0] - 0.7, p[1] - 0.9, 1.4, 1.8, 0, 'fino'); }
    f.rect(C[0] - 18, C[1] - 12, 36, 24, 0.6, 'fino');
    f.circulo([113, 24], 4.2).circulo([113, 24], 3, 'fino');
    f.centro(C, 34);
    f.cotaH(0, W, JOROBA, 8).cotaV(0, JOROBA, 0, 12).cotaV(0, H, 0, 5);
    f.radio(C, 25, 205, 'Ø 50', 6).radio(C, 31, 120, 'Ø 62', 4);
    f.nota([C[0] + 18, C[1] + 12], [34, -42], 'SENSOR 36 × 24', 50);
    f.titulo([W / 2, -6], 'FRENTE');
    f.libre(-16, -4, W + 4, JOROBA + 14);

    // ── lateral izquierdo 1:1 (a la derecha del frente) ──
    const s = l.vista([206, 132], 1, { dec: 0 });
    s.cerrada(rectRedondo(0, 0, FONDO, H, 4));
    s.linea([[6, H], [10, JOROBA - 1], [12, JOROBA], [40, JOROBA], [44, H]]);
    s.cerrada(rectRedondo(FONDO, 78, 12, 18, 4)).cerrada(rectRedondo(FONDO + 2, 81, 8, 12, 3), 'fino');
    s.cerrada(rectRedondo(-6, C[1] - 31, 6, 62, 1.5));
    s.linea(rectRedondo(-20, 4, 22, 72, 10).filter(([x]) => x <= 0.2));
    s.rect(18, 20, 22, 34, 3, 'fino');
    s.oculta([[-6 + BRIDA, C[1] - 18], [-6 + BRIDA, C[1] + 18]]);
    s.eje([-9, C[1]], [FONDO + 3, C[1]]);
    s.cotaH(-6, -6 + BRIDA, JOROBA, 8, String(BRIDA)).cotaH(0, FONDO, 0, -8).cotaH(-20, 0, 4, -14, '20');
    s.nota([29, 40], [8, 34], 'PUERTOS', 20);
    // símbolo del plano focal (un círculo cortado), sobre la línea del sensor
    const pf = s.h([-6 + BRIDA, JOROBA + 3]);
    l.pon('fino', arco([pf[0], pf[1] - 3], 2.2, 2.2, 0, 360, 10), [[pf[0], pf[1] - 6.2], [pf[0], pf[1] + 0.2]]);
    s.titulo([FONDO / 2 - 4, -16], 'LATERAL');
    s.libre(-22, -18, FONDO + 14, JOROBA + 16);

    // ── vista superior 1:2 ──
    const t = l.vista([36, 179], 0.5, { dec: 0 });
    t.cerrada(rectRedondo(0, 0, W, FONDO, 6));
    t.cerrada(rectRedondo(0, -20, 38, 26, 10));
    t.cerrada(rectRedondo(C[0] - 31, -6, 62, 7, 1.5));
    t.cerrada(rectRedondo(60, FONDO, 32, 12, 4));
    t.circulo([117, 28], 13).circulo([117, 28], 10, 'fino').circulo([19, -6], 5).rect(66, 20, 20, 22, 1.5, 'fino');
    t.cerrada(rectRedondo(56, 4, 40, 46, 4), 'fino');
    t.eje([C[0], -10], [C[0], FONDO + 15]);
    l.texto('FRENTE', t.h([W - 2, -3]), { alto: l.letra * 0.8, alinear: 'derecha', ancla: 'arriba' });
    l.titulo([128, 147], 'VISTA SUPERIOR', 'ESC. 1:2');
    t.libre(-4, -24, W + 4, FONDO + 14);

    l.rotulo({
      titulo: 'CÁMARA SIN ESPEJO', detalle: 'FORMATO COMPLETO · MONTURA GENÉRICA', escala: '1:1', numero: 'QL-003', unidades: 'mm',
      ...camara.rotulo, ...datos,
    });
    return { capas: l.capas(), medida: l.medida };
  },
};
