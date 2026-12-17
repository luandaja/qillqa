// Cohete genérico de dos etapas, A4 vertical: elevación 1:300, vista inferior y sección de la cofia a 1:100 y
// media sección de una tobera a 1:40. Proporciones de un lanzador orbital de ≈ 68 m y Ø 3,7 m (del orden de los
// de hoy, ver docs/v2/dibujo-con-plumon.md); es un modelo propio, sin nombre ni marca.
import { Lamina, rectRedondo, type Plano } from './kit';
import type { Punto } from '../tipos';

const R = 1.85, RC = 2.5;
const Y = { base: 0, inter: 40, segunda: 46.5, cono: 53.5, cofia: 54.7, ojiva: 60.7, punta: 67 };

/** Ojiva tangente de radio `r` y largo `L`, de la base (y0) a la punta, del lado derecho (x ≥ 0). */
function ojiva(r: number, L: number, y0: number, n = 16): Punto[] {
  const rho = (r * r + L * L) / (2 * r);
  return Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * L; return [Math.sqrt(rho * rho - t * t) + r - rho, y0 + t] as Punto; });
}
const espejo = (ps: Punto[]): Punto[] => ps.map(([x, y]): Punto => [-x, y]).reverse();

export const cohete: Plano = {
  id: 'cohete',
  nombre: 'Cohete de dos etapas',
  descripcion: 'Un lanzador genérico: elevación con sus etapas, vista desde abajo con los motores, la cofia en corte y una tobera.',
  hoja: 'A4',
  orientacion: 'v',
  rotulo: { dibujo: 'Kenneth', fecha: '17.12.2026' },
  armar(datos = {}) {
    const l = new Lamina({ hoja: 'A4', orientacion: 'v' });
    const k = 1000 / 300, v = l.vista([46, 24 + Y.punta * k], k, { dec: 1 });

    // ── elevación ──
    const derecha: Punto[] = [[R, Y.base], [R, Y.cono], [RC, Y.cofia], [RC, Y.ojiva], ...ojiva(RC, Y.punta - Y.ojiva, Y.ojiva).slice(1)];
    v.cerrada([...espejo(derecha), ...derecha.slice(0, -1)]);
    for (const y of [Y.inter, Y.segunda, Y.cofia, Y.ojiva]) v.linea([[-(y >= Y.cofia ? RC : R), y], [y >= Y.cofia ? RC : R, y]], y === Y.inter || y === Y.segunda ? 'grueso' : 'fino');
    v.linea([[-RC, Y.cofia], [RC, Y.cofia]], 'fino');
    // tablero de la interetapa y paneles de la primera etapa
    for (let y = Y.inter + 1.6; y < Y.segunda; y += 1.6) v.linea([[-R, y], [R, y]], 'fino');
    for (const y of [8, 22, 31]) v.linea([[-R, y], [R, y]], 'fino');
    // canaleta de cables a un costado
    v.linea([[R - 0.35, 2], [R - 0.35, Y.inter - 0.5]], 'fino');
    // aletas y toberas
    v.cerrada([[R, 0.2], [R + 1.3, -0.4], [R + 1.3, 1.2], [R, 4.6]]).cerrada([[-R, 0.2], [-R - 1.3, -0.4], [-R - 1.3, 1.2], [-R, 4.6]]);
    v.linea([[0, 0.3], [0, 4.4]], 'fino');
    for (const x of [-1.15, 0, 1.15]) v.cerrada([[x - 0.18, 0], [x + 0.18, 0], [x + 0.5, -1], [x - 0.5, -1]]);
    v.eje([0, -1.3], [0, Y.punta + 0.6]);
    // cotas a la izquierda; nombres a la derecha
    v.cotaV(-1, Y.punta, -R - 1.3, 16, '68').cotaV(Y.base, Y.inter, -R - 1.3, 8, '40').cotaV(Y.segunda, Y.punta, -R, 8, '20,5');
    v.cotaH(-R, R, Y.inter - 6, 0, 'Ø 3,7').cotaH(-RC, RC, Y.cofia + 4.6, 0, 'Ø 5');
    v.nota([RC - 0.1, Y.ojiva + 2.5], [16, 0], 'COFIA');
    v.nota([R, (Y.segunda + Y.cono) / 2], [17, 0], '2.ª ETAPA');
    v.nota([R, Y.inter + 3], [17, 0], 'INTERETAPA');
    v.nota([R, 20], [17, 0], '1.ª ETAPA');
    v.nota([R + 1.2, 0.8], [13, -6], 'ALETAS (4)');
    v.marcaCorte([-RC - 0.6, Y.cofia + 1.6], [RC + 0.6, Y.cofia + 1.6], 'B');
    v.titulo([0, -4], 'ELEVACIÓN', 'ESC. 1:300');
    v.libre(-RC - 6, -6, RC + 14, Y.punta + 2);

    // ── vista inferior 1:100 ──
    const a = l.vista([140, 58], 10, { dec: 1 });
    a.circulo([0, 0], R);
    for (const [x, y] of [[0, 0], [1.15, 0], [-1.15, 0], [0, 1.15], [0, -1.15]] as Punto[]) a.circulo([x, y], 0.5).circulo([x, y], 0.18, 'fino');
    for (const g of [45, 135, 225, 315]) {
      const c = Math.cos((g * Math.PI) / 180), s = Math.sin((g * Math.PI) / 180), p = (r: number, d: number): Punto => [c * r - s * d, s * r + c * d];
      a.cerrada([p(R, -0.12), p(R + 1.3, -0.08), p(R + 1.3, 0.08), p(R, 0.12)]);
    }
    a.centro([0, 0], R + 0.4);
    a.cotaH(-R, R, R, 8, 'Ø 3,7').radio([1.15, 0], 0.5, -40, 'Ø 1 (5)', 9);
    a.titulo([0, -R - 2], 'VISTA INFERIOR', 'ESC. 1:100');
    a.libre(-R - 1.6, -R - 1.6, R + 2.5, R + 1.8);

    // ── sección B–B de la cofia 1:100 ──
    const b = l.vista([140, 140], 8, { dec: 1 });
    b.circulo([0, 0], RC).circulo([0, 0], RC - 0.08, 'fino');
    b.linea([[-RC - 0.25, 0], [-RC + 0.35, 0]]).linea([[RC - 0.35, 0], [RC + 0.25, 0]]);
    b.oculta(Array.from({ length: 61 }, (_, i) => { const t = (i / 60) * 2 * Math.PI; return [2.25 * Math.cos(t), 2.25 * Math.sin(t)] as Punto; }));
    b.cerrada(rectRedondo(-0.8, -0.8, 1.6, 1.6, 0.8), 'fino').centro([0, 0], 0.9);
    b.cotaH(-RC, RC, RC, 6, 'Ø 5').radio([0, 0], 2.25, 210, 'CARGA Ø 4,5', 6);
    b.nota([RC + 0.1, 0], [8, 9], 'UNIÓN DE MITADES', 26);
    b.titulo([0, -RC - 1.5], 'SECCIÓN B–B', 'ESC. 1:125');
    b.libre(-RC - 1.4, -RC - 1.4, RC + 1.4, RC + 1.6);

    // ── tobera en media sección 1:40 ──
    const t = l.vista([140, 238], 40, { dec: 2 });
    // contorno de campana: garganta Ø 0,30 a 0,62 m de la salida… se dibuja de arriba (cámara) a la salida (abajo)
    const perfil: Punto[] = [[0.3, 1.35], [0.3, 1.05], [0.15, 0.82], [0.17, 0.74]];
    for (let i = 1; i <= 10; i++) { const u = i / 10; perfil.push([0.17 + 0.33 * Math.sqrt(u), 0.74 - 0.74 * u]); }
    const pared = perfil.map(([x, y]): Punto => [x + 0.045, y]);
    // a la izquierda la vista; a la derecha el corte: pared delgada, rellena (ISO 128 deja llenar las secciones finas)
    t.linea(espejo(pared)).linea(perfil).linea(pared);
    t.rayado([...perfil, ...[...pared].reverse()], l.punta * 0.9, 45);
    t.linea([[-0.34, 1.35], [0.34, 1.35]]);
    t.eje([0, -0.1], [0, 1.45]);
    t.cotaH(-0.54, 0.54, 0, -5, 'Ø 1,08');
    t.nota([-0.2, 0.76], [-12, 3], 'GARGANTA Ø 0,34', 26);
    t.cotaV(0, 1.35, 0.54, -7, '1,35');
    l.titulo([96, 224], 'TOBERA', 'MEDIA SECCIÓN · 1:25');
    t.libre(-0.6, -0.3, 0.7, 1.45);

    l.rotulo({
      titulo: 'COHETE DE DOS ETAPAS', detalle: 'LANZADOR GENÉRICO · ELEVACIÓN Y DETALLES', escala: 'INDICADA', numero: 'QL-002', unidades: 'm',
      ...cohete.rotulo, ...datos,
    });
    return { capas: l.capas(), medida: l.medida };
  },
};
