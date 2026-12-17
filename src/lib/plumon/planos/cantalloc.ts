// Puquios de Cantalloc (Nasca), A5 horizontal: un «ojo» en planta y en corte (1:200) y el perfil del puquio.
// Galerías que toman el agua del subsuelo (napa a ≈ 10 m); los ojos son embudos que bajan a la galería cada 10–30 m.
// La espiral de piedra de Cantalloc es de la restauración de 1987, sobre el embudo original. Fuentes: Schreiber y
// Lancho (Latin American Antiquity, 1995), Ministerio de Cultura vía Andina (≈ 7 m de hondo). Ver docs/v2.
import { Lamina, type Plano } from './kit';
import type { Punto } from '../tipos';

const RA = 6, RB = 0.7, HONDO = 7, VUELTAS = 1.75;
/** Espiral del muro de contención: del borde (RA) al fondo (RB) en `VUELTAS` vueltas. */
const espiral = (c: Punto): Punto[] => Array.from({ length: 181 }, (_, i) => {
  const t = i / 180, a = Math.PI / 2 + t * VUELTAS * 2 * Math.PI, r = RA - 0.6 + (RB - RA + 0.6) * t;
  return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Punto;
});

export const cantalloc: Plano = {
  id: 'cantalloc',
  nombre: 'Puquios de Cantalloc',
  descripcion: 'Un ojo del acueducto de Nasca, en planta y en corte, y el perfil de la galería que lleva el agua.',
  hoja: 'A5',
  orientacion: 'h',
  rotulo: { dibujo: 'Kenneth', fecha: '17.12.2026' },
  armar(datos = {}) {
    const l = new Lamina({ hoja: 'A5', orientacion: 'h' });

    // ── planta de un ojo, 1:200 (1 m = 5 mm) ──
    const p = l.vista([42, 44], 4, { dec: 0 });
    p.circulo([0, 0], RA).linea(espiral([0, 0]), 'fino').circulo([0, 0], RB);
    // la galería pasa por el fondo, bajo tierra: oculta salvo en el ojo
    for (const y of [-0.4, 0.4]) { p.oculta([[-RA - 3, y], [-RB, y]]); p.oculta([[RB, y], [RA + 3, y]]); }
    p.marcaCorte([-RA - 1.5, 0], [RA + 1.5, 0], 'A', -1);
    p.cotaH(-RA, RA, RA, 4, '≈ 12');
    p.nota([RA * 0.5, -RA * 0.42], [17, 9], 'RAMPA EN ESPIRAL', 26);
    p.titulo([0, -RA - 1.4], 'PLANTA DE UN OJO', 'ESC. 1:250');
    p.libre(-RA - 4, -RA - 1.5, RA + 4, RA + 3);

    // ── corte A–A, 1:200 ──
    const c = l.vista([130, 26], 4, { dec: 0 });
    const borde: Punto[] = [];
    // el embudo en escalones: cada vuelta de la espiral es un descanso
    const n = 6;
    for (let i = 0; i <= n; i++) { const r = RA + (RB - RA) * (i / n), y = -HONDO * (i / n); borde.push([-r, y]); if (i < n) borde.push([-r, y - HONDO / n]); }
    const der = borde.map(([x, y]): Punto => [-x, y]).reverse();
    c.linea([[-RA - 4, 0], [-RA, 0], ...borde.slice(1), ...der.slice(0, -1), [RA, 0], [RA + 4, 0]]);
    // galería al fondo y la tierra alrededor
    c.rect(-0.4, -HONDO - 1, 0.8, 1, 0, 'grueso');
    c.rayado([[-RA - 4, 0], [-RA, 0], ...borde.slice(1), [-0.4, -HONDO], [-0.4, -HONDO - 1], [0.4, -HONDO - 1], [0.4, -HONDO], ...der.slice(0, -1), [RA, 0], [RA + 4, 0], [RA + 4, -HONDO - 2], [-RA - 4, -HONDO - 2]], 0, 45);
    c.oculta([[-RA - 4, -HONDO - 0.2], [RA + 4, -HONDO - 0.2]]);
    c.cotaV(-HONDO, 0, RA + 4, -4, '≈ 7').cotaH(-RA, RA, 0, 4, '≈ 12');
    c.nota([0.4, -HONDO - 0.5], [12, 5], 'GALERÍA < 1 m', 34);
    c.titulo([0, -HONDO - 2.6], 'CORTE A–A', 'ESC. 1:250');
    c.libre(-RA - 4.5, -HONDO - 2.5, RA + 6, 1.5);

    // ── perfil del puquio, sin escala (alto exagerado): ojos cada ≈ 20 m, la galería baja hacia el reservorio ──
    const f = l.vista([16, 106], 1.3, { dec: 0 }), V = 1.6;
    const largo = 118, suelo = (x: number) => (10 - 0.012 * x) * V, gal = (x: number) => (2.5 - 0.02 * x) * V;
    f.linea(Array.from({ length: 30 }, (_, i) => { const x = (i / 29) * largo; return [x, suelo(x) + Math.sin(i * 1.7) * 0.25] as Punto; }));
    f.linea([[0, gal(0) + 1.8], [largo - 10, gal(largo - 10) + 1.8]], 'fino').linea([[0, gal(0)], [largo - 10, gal(largo - 10)]], 'fino');
    f.oculta([[0, gal(0) + 4.5], [largo, gal(largo) + 2.5]]);
    for (let x = 12; x < largo - 14; x += 20) {
      const y0 = suelo(x), y1 = gal(x) + 1.8;
      f.linea([[x - 4, y0], [x - 0.7, y1]], 'fino').linea([[x + 4, y0], [x + 0.7, y1]], 'fino');
    }
    const yr = gal(largo - 10) + 0.9;
    f.linea([[largo - 10, yr], [largo - 1, yr]], 'fino').linea([[largo - 3.5, yr + 1.4], [largo - 1, yr], [largo - 3.5, yr - 1.4]], 'fino');
    l.texto('AL RESERVORIO', f.h([largo - 6, yr + 2.5]), { alto: l.letra * 0.75, alinear: 'centro' });
    f.libre(0, 0, largo, suelo(0) + 1, 2);
    l.texto('NAPA', f.h([1, gal(0) + 5.2]), { alto: l.letra * 0.75 });
    l.titulo([44, 112], 'PERFIL DEL PUQUIO', 'SIN ESCALA · OJOS CADA 10–30 m');

    l.rotulo({
      titulo: 'CANTALLOC', detalle: 'PUQUIOS · NASCA, ICA', escala: 'INDICADA', numero: 'QL-INK-03', unidades: 'm',
      ...cantalloc.rotulo, ...datos,
    });
    return { capas: l.capas(), medida: l.medida };
  },
};
