// Teléfono inteligente genérico, a tamaño real (1:1), en A4 horizontal: vista frontal, lateral, posterior a 1:2 y
// dos detalles (cámara a 2:1 y canto inferior con el puerto a 3:1). Medidas de un teléfono de pantalla de 6,2″
// (≈ 147 × 71 × 7,5 mm, como los de gama alta de 2025); sin marca ni modelo.
import { Lamina, rectRedondo, type Plano } from './kit';
import type { Punto } from '../tipos';

const W = 71.5, H = 147, D = 7.8, R = 10.5;
// módulo de cámaras (atrás, arriba a la izquierda mirando la espalda)
const M = { x: 6, y: 100, w: 26, h: 40, r: 8 };
const LENTES: Punto[] = [[15, 131], [15, 110.5], [26.2, 120.75]];

export const telefono: Plano = {
  id: 'telefono',
  nombre: 'Teléfono inteligente',
  descripcion: 'Un teléfono genérico a tamaño real: frente, canto, espalda y detalles de la cámara y el puerto.',
  hoja: 'A4',
  orientacion: 'h',
  rotulo: { dibujo: 'Piero', fecha: '17.12.2026' },
  armar(datos = {}) {
    const l = new Lamina({ hoja: 'A4', orientacion: 'h' });

    // ── vista frontal 1:1 ──
    const f = l.vista([38, 174], 1, { dec: 1 });
    f.cerrada(rectRedondo(0, 0, W, H, R));
    f.cerrada(rectRedondo(1.9, 1.9, W - 3.8, H - 3.8, R - 1.7), 'fino');
    f.circulo([W / 2, H - 6.4], 1.7).centro([W / 2, H - 6.4], 3);
    f.rect(W / 2 - 7, H - 1.25, 14, 0.7, 0.35, 'fino');
    // botones que asoman por los cantos
    f.rect(-0.6, 86, 0.6, 24, 0.3, 'fino').rect(W, 92, 0.6, 15, 0.3, 'fino');
    f.eje([W / 2, -2], [W / 2, H + 2]);
    f.cotaH(0, W, H, 8).cotaV(0, H, 0, 11);
    f.radio([R, H - R], R, 120, 'R 10,5', 5);
    f.nota([W / 2 + 1.2, H - 6.4 + 1.2], [16, -14], 'Ø 3,4 CÁMARA');
    f.cotaV(86, 110, -0.6, 5, '24').cotaV(110, H, -0.6, 5, '37');
    f.detalle([W / 2, 0], 5, 'B', -20);
    f.titulo([W / 2, -7.5], 'VISTA FRONTAL');
    f.libre(-14, -14, W + 2, H + 14);

    // ── vista lateral derecha 1:1 (a la izquierda de la frontal, primer diedro: lo que se ve desde la derecha) ──
    const s = l.vista([131, 174], 1, { dec: 1 });
    s.cerrada(rectRedondo(0, 0, D, H, 2.2));
    s.linea([[0.9, 3], [0.9, H - 3]], 'fino').linea([[D - 0.9, 3], [D - 0.9, H - 3]], 'fino');
    s.rect(D / 2 - 1.4, 92, 2.8, 15, 1.4);
    // el relieve de las cámaras sale por la espalda
    s.cerrada(rectRedondo(D - 0.5, M.y, 2.7, M.h, 0.9));
    s.cotaH(0, D, H, 8);
    s.cotaH(D - 0.5, D + 2.2, M.y + M.h, 5, '2,2');
    s.cotaV(92, 107, D, -14, '15');
    s.titulo([D / 2, -7.5], 'LATERAL');
    s.libre(-4, -12, D + 16, H + 14);

    // ── vista posterior 1:2 ──
    const p = l.vista([164, 106], 0.5, { dec: 1 });
    p.cerrada(rectRedondo(0, 0, W, H, R));
    p.cerrada(rectRedondo(M.x, M.y, M.w, M.h, M.r));
    for (const c of LENTES) p.circulo(c, 5.5);
    p.circulo([27, 134], 2, 'fino');
    p.detalle([M.x + M.w / 2, M.y + M.h / 2], 26, 'A', 40);
    p.eje([W / 2, -2], [W / 2, H + 2]);
    p.titulo([W / 2, -12], 'VISTA POSTERIOR', 'ESC. 1:2');
    p.libre(-6, -30, W + 6, H + 6);

    // ── detalle A 2:1: el módulo de cámaras ──
    const a = l.vista([214 - M.x * 2, 28 + (M.y + M.h) * 2], 2, { dec: 1 });
    a.cerrada(rectRedondo(M.x, M.y, M.w, M.h, M.r));
    a.cerrada(rectRedondo(M.x + 0.8, M.y + 0.8, M.w - 1.6, M.h - 1.6, M.r - 0.8), 'fino');
    for (const c of LENTES) { a.circulo(c, 5.5).circulo(c, 4.6, 'fino').circulo(c, 2.4, 'fino').centro(c, 6.5); }
    a.circulo([27, 134], 2).circulo([27, 134], 1.2, 'fino');
    a.circulo([27, 107], 0.5, 'fino');
    a.cotaH(M.x, M.x + M.w, M.y + M.h, 6, '26').cotaV(M.y, M.y + M.h, M.x + M.w, -9, '40');
    a.cotaV(110.5, 131, M.x, 8, '20,5');
    a.radio(LENTES[2], 5.5, -60, 'Ø 11', 4);
    a.radio([M.x + M.r, M.y + M.r], M.r, 225, 'R 8', 4);
    a.titulo([M.x + M.w / 2, M.y - 4], 'DETALLE A', 'ESC. 2:1');
    a.libre(M.x - 12, M.y - 12, M.x + M.w + 14, M.y + M.h + 12);

    // ── detalle B 3:1: el canto de abajo, con el puerto y el parlante ──
    const x0 = W / 2 - 15, x1 = W / 2 + 15, b = l.vista([150 - x0 * 3, 157], 3, { dec: 1 });
    b.linea([[x0, 0], [x1, 0]]).linea([[x0, D], [x1, D]]);
    b.rotura([x0, -1], [x0, D + 1]).rotura([x1, -1], [x1, D + 1]);
    b.linea([[x0, 0.9], [x1, 0.9]], 'fino').linea([[x0, D - 0.9], [x1, D - 0.9]], 'fino');
    b.cerrada(rectRedondo(W / 2 - 4.2, D / 2 - 1.3, 8.4, 2.6, 1.3));
    b.cerrada(rectRedondo(W / 2 - 3.4, D / 2 - 0.5, 6.8, 1, 0.5), 'fino');
    for (let i = 0; i < 6; i++) b.circulo([W / 2 - 7 - i * 1.4, D / 2], 0.45);
    b.circulo([W / 2 + 9, D / 2], 0.45);
    b.eje([W / 2, -1.5], [W / 2, D + 1.5]);
    b.cotaH(W / 2 - 4.2, W / 2 + 4.2, D, 6, '8,4').cotaV(D / 2 - 1.3, D / 2 + 1.3, W / 2 + 4.2, -14, '2,6');
    b.cotaV(0, D, x0, 6, '7,8');
    b.nota([W / 2 - 13.6, D / 2 + 0.4], [-4, -12], 'PARLANTE 6 × Ø 0,9');
    l.titulo([263, 138], 'DETALLE B', 'ESC. 3:1');
    b.libre(x0 - 6, -14, x1 + 4, D + 8);

    l.rotulo({
      titulo: 'TELÉFONO INTELIGENTE', detalle: 'MODELO GENÉRICO · CUERPO Y CÁMARAS', escala: '1:1', numero: 'QL-001', unidades: 'mm',
      ...telefono.rotulo, ...datos,
    });
    return { capas: l.capas(), medida: l.medida };
  },
};
