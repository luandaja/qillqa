// Chachapoyas, gastronomía: la pitahaya amarilla (Selenicereus megalanthus), que en la región Amazonas crece silvestre y se siembra (guía del INIA). Fruto ovalado de cáscara
// amarilla con mamelones; adentro, pulpa blanca con semillas negras repartidas. Sale de un cacto trepador de tallo de tres aristas.
// Los mamelones van en rombo uno tras otro: la fruta entera se arma con el friso de rombos de las casas, y la partida, con hiladas.
import { bg, type Template } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { caja, cantera, curva, lleva, P } from './_lajas';
import type { Nodo, Pt } from './_dibujo';

export default { order: 26, id: 'lug-chachapoyas-pitahaya', name: 'Chachapoyas, la pitahaya', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = cantera(37).gasta('#3c536c', 16, -26, -26, 26, 14), r = l.r;
    // el cacto: tallo de tres aristas con los bordes en onda
    // se ven dos caras, una clara y una oscura, y la arista del medio
    const tallo = (nm: string, e: readonly (readonly [number, number, number])[]) => { for (const s of [-1, 1]) l.hilera(`${nm}, cara ${s < 0 ? 'clara' : 'oscura'}`, [{ eje: e.map(([x, y, w], i): Nodo => { const a = e[Math.max(0, i - 1)], b = e[Math.min(e.length - 1, i + 1)], m = Math.hypot(b[0] - a[0], b[1] - a[1]); return [x - (s * (b[1] - a[1]) * w) / m, y + (s * (b[0] - a[0]) * w) / m]; }), ancho: (t) => (0.12 + 1.05 * Math.min(1, (1 - t) * 5)) * (1 + 0.16 * Math.sin(t * e.length * 5)), paso: 2.6 }], s < 0 ? [P.musgo[2], P.musgo[0]] : [P.musgo[1], '#6a7938'], 0.24, 0.6); };
    tallo('Tallo que cuelga', [[20.6, -18, 1.1], [21.6, -12, 1.1], [20.4, -5, 1.1], [21.4, 2, 1.1], [20.4, 9, 0.2]]);
    // la fruta entera: mamelones en rombo sobre un huevo
    const FX = -8.6, FY = 0.7, G = (-16 * Math.PI) / 180, RY = 13.4, perfil = (v: number) => 9.3 * Math.sqrt(Math.max(0, 1 - v * v)) * (1 + 0.1 * v) , S = (a: number, v: number): Pt => { const x = perfil(v) * Math.sin(a), y = RY * v; return [FX + x * Math.cos(G) - y * Math.sin(G), FY + x * Math.sin(G) + y * Math.cos(G)]; };
    const borde = Array.from({ length: 64 }, (_, i): Pt => { const t = (i / 64) * 2 * Math.PI, v = Math.sin(t), s = Math.cos(t) >= 0 ? 1 : -1, b = 1.015, [x, y] = S((s * Math.PI) / 2, v * 0.999); return [FX + (x - FX) * b, FY + (y - FY) * b]; });
    l.echa('Pitahaya, barro', P.barro, [borde], 0.9);
    const DA = 0.62, DV = 0.23, brazo: Pt[][] = [], ojo: Pt[][] = [], punta: Pt[][] = [];
    for (let j = -5; j <= 5; j++) for (let i = -3; i <= 3; i++) { const a = (i + (Math.abs(j) % 2 ? 0.5 : 0)) * DA, v = (j * DV) / 1.16; if (Math.abs(a) > 1.6 || Math.abs(v) > 1.04) continue;
      const q = (u: number, w: number): Pt => S(Math.max(-1.57, Math.min(1.57, a + u * DA * 0.5)), Math.max(-1, Math.min(1, v + w * DV * 0.86))), g = 0.6;
      for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const e = (t: number, s: number) => q(sx * s * (1 - t), sy * s * t); const f = [e(0.02, 0.97), e(0.98, 0.97), e(0.98, g), e(0.02, g)]; brazo.push(f); }
      ojo.push([q(0, -0.48), q(0.48, 0), q(0, 0.48), q(-0.48, 0)]); punta.push([q(0, -0.2), q(0.2, 0.02), q(0, 0.24), q(-0.2, 0.02)]); }
    const vale = (f: readonly Pt[]) => Math.abs(f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0)) > 0.16;
    l.reparte('Mamelones', P.amarillo, brazo.filter(vale)); l.echa('Mamelones, piedra', P.ocre[3], ojo.filter(vale)); l.echa('Puntas verdes', P.musgo[2], punta.filter(vale));
    // el cabito
    l.hilera('Cabo', [{ eje: [[-12.2, -11.4], [-12.6, -13.2], [-11.8, -15.4]], ancho: (t) => 1.3 - 0.3 * t, paso: 1.2 }], P.musgo, 0.2, 0.7);
    tallo('Tallo', [[29, -14.6, 1.2], [21, -18, 1.2], [12, -18.6, 1.2], [3, -16.6, 1.2], [-6, -17, 1.2], [-15, -14.6, 0.2]]);
    // la partida: cáscara de lajas paradas, pulpa en hiladas y semillas
    const C: Nodo[] = [[0, -11.6], [2.3, -10.4], [4.6, -9.2], [6.4, -6.6], [7.6, -3.4], [7.9, 0.4], [7.4, 4], [5.8, 7.2], [3.4, 9.6], [0, 10.6], [-3.4, 9.6], [-5.8, 7.2], [-7.4, 4], [-7.9, 0.4], [-7.6, -3.4], [-6.4, -6.6], [-4.6, -9.2], [-2.3, -10.4]], en = (q: readonly Nodo[], s = 1) => lleva(q, 8, 3.2, 14, s * 1.02);
    const fuera = curva(en(C), 4), dentro = curva(en(C.map(([x, y]): Nodo => [x * 0.83, y * 0.86 + 0.1])), 4), N = fuera.length, cas: Pt[][] = [];
    l.echa('Partida, barro', P.barro, [fuera], 1); for (let i = 0; i < N; i += 3) { const a = fuera[i], b = fuera[(i + 3) % N], c = dentro[(i + 3) % N], d = dentro[i], m = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; const k = i % 6 ? 0 : -0.09; cas.push([m(m(a, b, 0.06), d, k), m(m(a, b, 0.94), c, k), m(m(d, c, 0.94), b, 0.1), m(m(d, c, 0.06), a, 0.1)]); }
    l.reparte('Cáscara', P.amarillo, cas);
    l.arma('Pulpa', [curva(en(C.map(([x, y]): Nodo => [x * 0.74, y * 0.79 + 0.1])), 4)], { tonos: P.crema, giro: 14, alto: [1.5, 2], largo: [2.2, 4], junta: 0.18, base: '#cdb78c', filo: 0.3 });
    const sem: Pt[][] = []; for (let i = 0; i < 46; i++) { const t = i * 2.39996, R = Math.sqrt((i + 0.5) / 46) * 0.66, [x, y] = en([[Math.cos(t) * R * 7.9, Math.sin(t) * R * 10.6 + 0.1]])[0], g = r(0, 3), s = r(0.36, 0.48); sem.push([0, 1, 2, 3].map((j): Pt => { const a = g + j * 1.571, k = j % 2 ? s * 0.62 : s; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; })); } l.echa('Semillas', P.barro, sem);
    l.echa('Faja del nombre', P.enlucido, [caja(-30, 16, 30, 30)]); l.hilera('Cornisa de la faja', [{ eje: [[-29, 16.2], [0, 16.2], [29, 16.2]], ancho: () => 0.5, paso: 4.6 }], P.ocre, 0.22, 0.5);
    l.nombre(20.6, 4, P.rojo, P.ocre[1]);
    return { bg: bg({ a: P.pizarra }), layers: [...l.capas, ...pie('Pitahaya amarilla', P.enlucido)] };
  } } satisfies Template;
