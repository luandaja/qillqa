// Iquitos, flora: la victoria regia (Victoria amazonica), pintada con tintes sobre llanchama. Las hojas se ven desde arriba, con sus
// nervios que se parten en dos y el canto levantado; la flor va de perfil y blanca, como en su primera noche. Entre hoja y hoja,
// agua, peces y los botones con espinas.
import { bg, type Template } from '../../../botones/templates/kit';
import { azar, n, type Nodo, type Pt } from './_dibujo';
import { curva, gota, lienzo, pincelada, punto, type Lienzo } from './_retablo';
import { aguas, fondoVivo, llanchama, margen, pececito, TINTE as T } from './_llanchama';
import { pie } from './_pie';

/** Hoja flotante: canto, plato, muesca y nervios. `m` = hacia dónde mira la muesca (grados). */
const plato = (l: Lienzo, x: number, y: number, r: number, m: number, sem: number, nervios: number, color: string) => {
  const a0 = (m * Math.PI) / 180, q = azar(sem), fase = q(0, 6);
  const orilla = (k: number, muesca: number): Nodo[] => [...Array.from({ length: 21 }, (_, i): Nodo => { const t = a0 + 0.1 + (i / 20) * (Math.PI * 2 - 0.2), g = r * k * (1 + 0.018 * Math.sin(t * 3 + fase) + 0.012 * Math.sin(t * 7)); return i === 0 || i === 20 ? [x + Math.cos(t) * g, y + Math.sin(t) * g, 1] : [x + Math.cos(t) * g, y + Math.sin(t) * g]; }), [x + Math.cos(a0) * r * muesca, y + Math.sin(a0) * r * muesca, 1]];
  l.pinta('Hojas, canto', T.achiote, curva(orilla(1, 0.72))); l.raya('Hojas, canto, huito', T.huito, 0.4, curva(orilla(1, 0.72)));
  // las costillas del canto
  l.raya('Hojas, nervios finos', T.huito, 0.24, ...Array.from({ length: Math.round(r * 3.6) }, (_, i) => { const k = Math.round(r * 3.6), t = a0 + 0.16 + (i / (k - 1)) * (Math.PI * 2 - 0.32); return `M${n(x + Math.cos(t) * r * 0.9)} ${n(y + Math.sin(t) * r * 0.9)}L${n(x + Math.cos(t + 0.02) * r * 0.965)} ${n(y + Math.sin(t + 0.02) * r * 0.965)}`; }));
  l.pinta(color === T.hoja ? 'Hojas, plato' : 'Hojas, plato oscuro', color, curva(orilla(0.89, 0.66))); l.raya('Hojas, canto, huito', T.huito, 0.4, curva(orilla(0.89, 0.66)));
  const c: Pt = [x - Math.cos(a0) * r * 0.06, y - Math.sin(a0) * r * 0.06], en = (t: number, k: number): Pt => [c[0] + Math.cos(t) * r * k, c[1] + Math.sin(t) * r * k];
  for (let i = 0; i < nervios; i++) {
    const t = a0 + 0.3 + (i / (nervios - 1)) * (Math.PI * 2 - 0.6), d = (Math.PI * 2) / nervios;
    l.raya('Hojas, nervios', T.huito, 0.4, `M${en(t, 0.07).map(n).join(' ')}L${en(t, 0.48).map(n).join(' ')}`); l.raya('Hojas, nervios finos', T.huito, 0.24, ...[1, -1].map((s) => `M${en(t, 0.48).map(n).join(' ')}Q${en(t + s * d * 0.18, 0.64).map(n).join(' ')} ${en(t + s * d * 0.24, 0.82).map(n).join(' ')}`));
    // el cuero de la hoja: puntos entre nervio y nervio
    if (i < nervios - 1) l.raya('Hojas, puntos', T.guisador, 0.52, ...[0.36, 0.5, 0.64, 0.77].slice(r < 6 ? 1 : 0).map((k) => `M${en(t + d * 0.48, k).map(n).join(' ')}h0.01`));
  }
  l.pinta('Centros y botón', T.achiote, punto(c[0], c[1], r * 0.08)); 
};
/** Botón cerrado, con espinas. */
const boton = (l: Lienzo, x: number, y: number, g: number, s: number) => { const a = (g * Math.PI) / 180, en = (u: number, v: number): [number, number] => [x + (u * Math.cos(a) - v * Math.sin(a)) * s, y + (u * Math.sin(a) + v * Math.cos(a)) * s];
  const b: Nodo[] = [en(0, -0.9), en(1.6, -1.6), en(3.6, -1.1), [...en(5.2, 0), 1], en(3.6, 1.1), en(1.6, 1.6), en(0, 0.9)];
  l.pinta('Tallos y espinas', T.huito, ...[[0.4, -1.1, -0.2, -2], [1.4, -1.5, 1.1, -2.5], [2.5, -1.45, 2.5, -2.4], [3.6, -1, 3.9, -1.9], [0.4, 1.1, -0.2, 2], [1.4, 1.5, 1.1, 2.5], [2.5, 1.45, 2.5, 2.4], [3.6, 1, 3.9, 1.9]].map(([p, q, u, v]) => gota(en(u, v), en(p, q), 0.4 * s)), pincelada([[...en(0.2, 0), 1 * s], [...en(-1, 0.2), 0.9 * s], [...en(-2.2, 0), 0.8 * s]]));
  l.pinta('Centros y botón', T.achiote, curva(b)); l.raya('Botones, huito', T.huito, 0.36, curva(b)); };

export default { order: 23, id: 'lug-iquitos-victoria', name: 'Iquitos, la victoria regia', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = lienzo();
    aguas(l, [[2.4, -15.2, 4], [2.8, -13.9, 4], [-20.4, 4.4, 8], [-20.4, 11, 8], [-20.6, 12.3, 9], [-20, 13.6, 8], [-13, 5, 5], [8.8, 2.4, 5], [9.6, 3.7, 4], [-20.4, 2.9, 5], [-5, 13.4, 4], [4.4, 13.4, 6], [6, 12.1, 4]], T.agua, 0.32);
    fondoVivo(l);
    l.pinta('Tallos y espinas', T.huito); l.pinta('Hojas, canto', T.achiote); l.pinta('Hojas, plato', T.hoja); l.pinta('Hojas, plato oscuro', T.monte);
    plato(l, -11.8, -9.4, 11.8, 118, 5, 14, T.hoja);
    plato(l, 15.7, -8.4, 7.7, 205, 8, 12, T.monte);
    plato(l, 18.2, 8, 5.1, 250, 11, 9, T.hoja);
    pececito(l, -16.4, 7.4, -12, 6.8, 'guisador'); pececito(l, 6, -18, 10, 6, 'achiote'); pececito(l, 15.6, 1.1, 168, 4.6, 'guisador');
    boton(l, -10.9, 12, -80, 0.86);
    // la flor: de perfil; los pétalos de afuera cuelgan, los de adentro se paran
    const fx = 1.2, fy = 8.4, pet = (g: number, largo: number, w: number, sube = 0, u0 = 0.6) => { const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), en = (u: number, v: number): [number, number] => [fx + u * c - v * s, fy - 1.2 + sube + u * s + v * c];
      const b: Nodo[] = [en(u0, -w * 0.2), en(largo * 0.35, -w * 0.46), en(largo * 0.72, -w * 0.5), en(largo * 0.95, -w * 0.22), [...en(largo, 0.02), 1], en(largo * 0.95, w * 0.22), en(largo * 0.72, w * 0.5), en(largo * 0.35, w * 0.46), en(u0, w * 0.2)];
      return { tinte: curva(b), rayas: [-0.16, 0.16].map((v) => curva([en(largo * 0.34, v * w * 0.8), en(largo * 0.6, v * w), en(largo * (0.8 - Math.abs(v) * 0.3), v * w * 0.9)], true)) }; };
    const filas: [string, [number, number, number, number?][]][] = [
      ['Flor, fila de atrás', [[-152, 9.6, 3], [-130, 10.4, 3], [-110, 11, 3], [-90, 11.4, 3.2], [-70, 11, 3], [-50, 10.4, 3], [-28, 9.6, 3]]],
      ['Flor, fila del medio', [[-176, 9.2, 2.8], [-142, 8.6, 2.8], [-118, 8.4, 2.8], [-90, 8, 3], [-62, 8.4, 2.8], [-38, 8.6, 2.8], [-4, 9.2, 2.8]]],
      ['Flor, fila de adelante', [[160, 8.6, 3], [136, 7.2, 3], [110, 6, 3], [70, 6, 3], [44, 7.2, 3], [20, 8.6, 3]]],
      ['Flor, cogollo', [[-128, 5, 2.6], [-52, 5, 2.6], [-90, 4.8, 3]]],
    ];
    l.pinta('Tallos y espinas', T.huito, pincelada([[fx, fy + 1, 1.6], [fx + 0.5, fy + 3.4, 1.4], [fx - 0.2, fy + 5.2, 1.3]]));
    filas.forEach(([nombre, ps], j) => ps.forEach(([g, la, w, sube], k) => { const i = j === 3 ? Math.floor(k / 2) : k; const p = pet(g, la, w, sube, j === 3 && k === 2 ? -1.5 : 0.6); const capa = `${nombre} ${i % 2 ? 'b' : 'a'}`; l.cubre(capa, j % 2 ? '#fff3d8' : T.clara, T.huito, 0.38, p.tinte); if (j < 3 || k === 2) l.raya(`${capa}, rayas`, T.achiote, 0.22, ...p.rayas); }));
    return { bg: bg({ a: T.fibra }), layers: [...llanchama(31, 8), ...margen(9, '#2b4a34', 14.4, 'puntos', 21.2, { lado: 'derecha', arriba: 9.6, costado: 14.4, adentro: 19.5 }), ...l.capas(), ...pie('Victoria regia', T.clara, { esquina: 'arriba-derecha', corre: -3.4 })] };
  } } satisfies Template;
