// Iquitos, gastronomía: el juane de la fiesta de San Juan (24 de junio), pintado con tintes sobre llanchama. Uno cerrado, en su hoja
// de bijao fruncida y amarrada, y otro abierto: arroz amarillo, presa de gallina, huevo y aceituna. Los nervios apretados del bijao
// son los que llenan el dibujo.
import { bg, type Template } from '../../../botones/templates/kit';
import { azar, n, type Nodo, type Pt } from './_dibujo';
import { curva, lienzo, pincelada, punto } from './_retablo';
import { linea, llanchama, margen, perfil, puntos, TINTE as T } from './_llanchama';
import { pie } from './_pie';

export default { order: 23, id: 'lug-iquitos-juane', name: 'Iquitos, el juane', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = lienzo(), r = azar(19);
    /** Hoja ancha de bijao: nervio grueso y venas paralelas, muy juntas, que se curvan hacia la punta. */
    const bijao = ([ax, ay]: Pt, [bx, by]: Pt, w: number, comba: number, tinte: string) => {
      const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, en = (t: number, v: number): Pt => { const h = 4 * t * (1 - t) * comba + v * w; return [ax + ux * L * t - uy * h, ay + uy * L * t + ux * h]; };
      const borde: Nodo[] = [[...en(0, 0), 1], en(0.1, 0.6), en(0.32, 1), en(0.62, 0.95), en(0.86, 0.5), [...en(1, 0), 1], en(0.86, -0.5), en(0.62, -0.95), en(0.32, -1), en(0.1, -0.6)];
      l.pinta('Bijao', tinte, curva(borde)); const k = Math.round(L / 0.95), an = (t: number) => perfil([[0, 0], [0.1, 0.6], [0.32, 1], [0.62, 0.95], [0.86, 0.5], [1, 0]], Math.min(0.99, t));
      l.raya('Bijao, venas', T.monte, 0.24, ...Array.from({ length: k - 1 }, (_, i) => { const t = 0.06 + (i / k) * 0.82; return [1, -1].map((s) => { const a = en(t, 0), b = en(t + 0.03, s * 0.5 * an(t + 0.03)), c = en(Math.min(0.97, t + 0.1), s * 0.86 * an(t + 0.1)); return `M${n(a[0])} ${n(a[1])}Q${n(b[0])} ${n(b[1])} ${n(c[0])} ${n(c[1])}`; }).join(''); }));
      l.raya('Bijao, huito', T.huito, 0.42, curva(borde)); l.pinta('Bijao, nervio', T.guisador, pincelada([[...en(0.02, 0), 0.4], [...en(0.1, 0), 0.7], [...en(0.4, 0), 0.6], [...en(0.96, 0), 0.15]]));
    };
    bijao([19.8, -6.4], [1, -19.2], 4.3, 1, T.hoja); bijao([-19.6, 1.2], [-16.8, -19.8], 2.8, 0.9, T.hoja);
    // el abierto: la hoja extendida en puntas
    const ox = 9.4, oy = 6.6, aleta = (g: number, largo: number, w: number, i: number) => { const a = (g * Math.PI) / 180, p = (u: number, v: number): Pt => [ox + (u * Math.cos(a) - v * Math.sin(a)) * 1.06, oy + (u * Math.sin(a) + v * Math.cos(a)) * 0.74];
      const b: Nodo[] = [[...p(2, -w * 0.8), 1], p(largo * 0.5, -w), p(largo * 0.84, -w * 0.7), [...p(largo * 0.96, -w * 0.3), 1], [...p(largo * 0.88, 0), 1], [...p(largo, w * 0.3), 1], p(largo * 0.8, w * 0.8), p(largo * 0.5, w), [...p(2, w * 0.8), 1]];
      l.pinta(`Hoja abierta ${i % 2 ? 'b' : 'a'}`, i % 2 ? T.monte : '#456b35', curva(b)); l.raya(`Hoja abierta ${i % 2 ? 'b' : 'a'}, venas`, i % 2 ? '#86a04a' : T.monte, 0.24, ...[-0.72, -0.48, -0.24, 0, 0.24, 0.48, 0.72].map((v) => curva([p(3, v * w * 0.8), p(largo * 0.5, v * w), p(largo * (0.86 - Math.abs(v) * 0.1), v * w * 0.85)], true))); l.raya(`Hoja abierta ${i % 2 ? 'b' : 'a'}, huito`, T.huito, 0.42, curva(b)); };
    [[-150, 10.6, 4.4], [-30, 10.4, 4.4], [-90, 11.2, 4.4], [30, 10.6, 4.6], [150, 10.8, 4.6], [90, 8.4, 5]].forEach(([g, la, w], i) => aleta(g, la, w, [0, 0, 1, 1, 1, 0][i]));
    // el arroz y lo que trae adentro
    const arroz: Nodo[] = [[ox - 7.2, oy + 1.6], [ox - 6.4, oy - 2.4], [ox - 3.4, oy - 5.2], [ox + 0.6, oy - 5.8], [ox + 4.6, oy - 4.4], [ox + 6.8, oy - 1.2], [ox + 6.9, oy + 2], [ox + 4, oy + 4.2], [ox - 0.6, oy + 4.8], [ox - 5, oy + 3.9]];
    l.pinta('Arroz', T.guisador, curva(arroz));
    for (let i = 0; i < 74; i++) { const a = i * 2.39996, d = Math.sqrt((i + 0.5) / 74), x = ox - 0.1 + Math.cos(a) * d * 6.1, y = oy - 0.4 + Math.sin(a) * d * 4.4, g = r(0, 3.14); l.raya('Arroz, grano', T.clara, 0.36, `M${n(x - Math.cos(g) * 0.42)} ${n(y - Math.sin(g) * 0.42)}l${n(Math.cos(g) * 0.84)} ${n(Math.sin(g) * 0.84)}`); }
    l.raya('Arroz, huito', T.huito, 0.46, curva(arroz));
    // la presa de gallina: un trozo con su pellejo, hundido en el arroz, que le tapa el pie
    const presa: Nodo[] = [[ox - 5.4, oy + 0.6], [ox - 5.5, oy - 1.8], [ox - 4.1, oy - 3.9], [ox - 1.4, oy - 4.7], [ox + 1.4, oy - 4.4], [ox + 2.9, oy - 2.9], [ox + 2.3, oy - 1], [ox + 0.4, oy + 0.6], [ox - 2.4, oy + 1.7]];
    const tapa: Nodo[] = [[ox - 5.45, oy, 1], [ox - 4.9, oy - 0.3], [ox - 3.9, oy + 0.5], [ox - 2.6, oy - 0.1], [ox - 1.3, oy + 0.4], [ox - 0.1, oy - 0.8], [ox + 1.2, oy - 0.8], [ox + 1.9, oy - 1.8], [ox + 2.65, oy - 1.9, 1]], pie0: Nodo[] = [[ox + 2.4, oy + 1], [ox - 0.6, oy + 2.4], [ox - 4.6, oy + 2.4]];
    l.pinta('Presa', '#a8552a', curva(presa)); l.raya('Presa, pellejo', T.guisador, 0.26, ...[[-4.6, -1.2, -3.2, -3.2], [-3.2, -0.9, -1.7, -3.6], [-1.7, -0.8, -0.1, -3.7], [-0.1, -1.5, 1.3, -3.4]].map(([a, b, c, d]) => curva([[ox + a, oy + b], [ox + (a + c) / 2 - 0.35, oy + (b + d) / 2 - 0.2], [ox + c, oy + d]], true))); l.raya('Presa, huito', T.huito, 0.46, curva(presa));
    l.pinta('Arroz, delante', T.guisador, curva([...tapa, ...pie0])); l.raya('Arroz, delante, huito', T.huito, 0.3, curva(tapa, true));
    for (const [x, y, g] of [[-4.9, 0.6, 0.5], [-3.6, 1.3, 2.4], [-2.4, 0.7, 0.2], [-1.1, 1.3, 1.1], [0, 0.2, 2.6], [1.2, 0.1, 0.7], [0.9, 1.2, 0.1], [-4.8, 1.8, 1.4], [-2.4, 2, 2.9]] as const) l.raya('Arroz, grano de adelante', T.clara, 0.36, `M${n(ox + x - Math.cos(g) * 0.42)} ${n(oy + y - Math.sin(g) * 0.42)}l${n(Math.cos(g) * 0.84)} ${n(Math.sin(g) * 0.84)}`);
    l.pinta('Huevo, huito', T.huito, punto(ox + 3.6, oy + 1.2, 2.35, 1.9)); l.pinta('Huevo', T.clara, punto(ox + 3.6, oy + 1.2, 1.95, 1.5)); l.pinta('Huevo, yema', T.achiote, punto(ox + 3.7, oy + 1.2, 1.05, 0.85)); l.pinta('Huevo, huito', T.huito, punto(ox - 1.6, oy + 2.9, 1.25, 0.9));
    // el cerrado: bolsa fruncida
    const cx = -8.9, bolsa: Nodo[] = [[cx - 1.7, -5.6], [cx - 3.4, -2.6], [cx - 7.2, 1.6], [cx - 9.2, 6.6], [cx - 7.8, 10.9], [cx - 3.6, 12.9], [cx + 1, 13.1], [cx + 5.4, 12.2], [cx + 8.6, 9.4], [cx + 8.6, 5], [cx + 6, 0.6], [cx + 3, -2.8], [cx + 1.7, -5.6]];
    const penacho: [Nodo[], string][] = [[[[cx - 1.2, -5.8, 1], [cx - 3.6, -10], [cx - 7, -12.8], [cx - 6.6, -14.6, 1], [cx - 4, -14.4], [cx - 1.6, -11], [cx, -6, 1]], T.monte], [[[cx + 1.2, -5.8, 1], [cx + 3.2, -10], [cx + 6.6, -12.2], [cx + 6.8, -14, 1], [cx + 4, -14.4], [cx + 1.4, -11], [cx, -6, 1]], T.monte], [[[cx - 1.4, -5.8, 1], [cx - 3, -11], [cx - 3.2, -16], [cx - 1.6, -17.4, 1], [cx - 0.2, -15.6, 1], [cx + 1.4, -17.8, 1], [cx + 2.8, -15.4], [cx + 2.6, -10.6], [cx + 1.4, -5.8, 1]], T.hoja]];
    penacho.forEach(([p, c], i) => { l.pinta(i < 2 ? 'Penacho' : 'Penacho, frente', c, curva(p)); l.pinta(i < 2 ? 'Penacho, huito' : 'Penacho, frente, huito', T.huito, linea(p, 0.44, 40 + i, true)); if (i === 1) l.raya('Penacho, venas', T.huito, 0.2, ...[[-5.6, -13.4], [-4.2, -12.6], [5.4, -13], [4, -12.4]].map(([u, v]) => curva([[cx + Math.sign(u) * 0.7, -6.6], [cx + u * 0.5, -10], [cx + u, v]], true))); });
    l.raya('Penacho, frente, venas', T.huito, 0.2, ...[[-2, -15], [-1.1, -15.6], [0, -14.4], [1.1, -15.8], [1.9, -15]].map(([u, v]) => curva([[cx + u * 0.4, -6.4], [cx + u * 0.9, -11], [cx + u, v]], true)));
    l.pinta('Juane', T.monte, curva(bolsa));
    // pliegues: gajos claros entre gajos oscuros, todos corren al amarre
    const TS = [0.02, 0.15, 0.3, 0.45, 0.6, 0.78, 0.95], gajo = (a: number, t: number): Pt => { const y = -5.4 + t * (17.7 - Math.abs(a) * 0.36), k = Math.pow(Math.sin(Math.min(1, t * 0.92 + 0.06) * Math.PI * 0.5), 1.15); return [cx + a * (0.14 + 0.86 * k) * (t > 0.75 ? 1 - (t - 0.75) * 0.7 : 1), y]; };
    for (const [a, b] of [[-7.4, -4.8], [-1.6, 1.8], [5, 7.4]] as const) { l.pinta('Juane, pliegue', T.hoja, curva([...TS.map((t) => gajo(a, t)), ...[...TS].reverse().map((t) => gajo(b, t))]));
      l.raya('Juane, venas', T.monte, 0.26, ...Array.from({ length: 15 }, (_, i) => { const t = 0.16 + i * 0.053, p = gajo(a, t), q = gajo(b, t), m = gajo((a + b) / 2, t + 0.045); return `M${n(p[0])} ${n(p[1])}Q${n(m[0])} ${n(m[1])} ${n(q[0])} ${n(q[1])}`; })); }
    l.raya('Juane, huito', T.huito, 0.36, ...[-7.4, -4.8, -1.6, 1.8, 5, 7.4].map((a) => curva([...TS.map((t) => gajo(a, t))], true)));
    l.raya('Juane, puntos', T.guisador, 0.52, ...[-3.2, 3.4].map((a) => puntos([gajo(a, 0.3), gajo(a, 0.6), gajo(a, 0.92)], 1.1)));
    l.pinta('Juane, contorno', T.huito, linea(bolsa, 0.6, 60));
    // ajíes charapita, redondos y chiquitos, para el que quiera
    for (const [x, y, t, g] of [[1.4, -9.4, 1.35, 0.5], [5.2, -6.6, 1.2, -0.4], [1.9, -3.6, 1.1, 0.2]] as const) { l.pinta('Ají, huito', T.huito, pincelada([[x, y, 0.9], [x + g, y - t - 0.5, 0.6], [x + g * 2.4, y - t - 1.5, 0.5]])); l.pinta('Ají, huito', T.huito, punto(x, y, t + 0.3)); l.pinta('Ají', T.guisador, punto(x, y, t)); }
    // el amarre
    l.pinta('Amarre, huito', T.huito, pincelada([[cx - 2.6, -5.2, 2], [cx, -4.7, 2.1], [cx + 2.6, -5.2, 2]]), pincelada([[cx + 1.6, -4.8, 1.2], [cx + 4.4, -3.6, 1.2], [cx + 5.4, -0.8, 1.2]]), pincelada([[cx + 1.6, -5.2, 1.2], [cx + 4.6, -6.4, 1.2], [cx + 6.6, -5.6, 1.2]])); l.pinta('Amarre', T.clara, pincelada([[cx - 2.4, -5.2, 1.2], [cx, -4.7, 1.3], [cx + 2.4, -5.2, 1.2]]), pincelada([[cx + 1.6, -4.8, 0.55], [cx + 4.4, -3.6, 0.55], [cx + 5.3, -1, 0.5]]), pincelada([[cx + 1.6, -5.2, 0.55], [cx + 4.6, -6.4, 0.55], [cx + 6.4, -5.65, 0.5]]));
    return { bg: bg({ a: T.fibra }), layers: [...llanchama(47, -40), ...margen(14, '#8f3018', 15.6, 'linea', 22.8, { lado: 'derecha', arriba: 11, costado: 8, radio: 14.6 }), ...l.capas(), ...pie('Juane', T.clara, { esquina: 'arriba-derecha', entra: 2.6 })] };
  } } satisfies Template;
