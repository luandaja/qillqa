// Pucallpa, gastronomía: patarashca, pescado de río entero, sazonado y asado a la brasa dentro de hojas de bijao. Aquí recién abierta:
// una palometa con sus cortes, tomate, cebolla, ají dulce y, al lado, plátano sancochado, como la sirve el recetario del INS
// para Ucayali. La hoja es una chapa abierta en libro: dos mitades en espejo, en bandas que siguen las venas.
import { bg, type Template } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { banco, caja, espina, gira, nombre, ovalo, type Especie } from './_parque';

export default { order: 24, id: 'lug-pucallpa-patarashca', name: 'Pucallpa, la patarashca', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const b = banco(53), PISO: Especie[] = ['shihuahuaco', 'quinilla', 'estoraque'];
    espina(b, 'Mesa', 3.6, (i, j, s) => PISO[(((i + j * 2 + s) % 3) + 3) % 3], 16);
    b.pieza('Banda', 'shihuahuaco', caja(-28, 15.4, 28, 28), { tipo: 'recta', g: 0, paso: 1.5 });
    // hoja de bijao: de la punta (-1) al pecíolo (1), inclinada
    const G = -14, H = (u: number, v: number): Pt => { const w = 12.8 * Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 2.3)) * (1 - 0.1 * u), x = u * 20.6, y = v * w + 0.8 * Math.sin(u * 2); const a = (G * Math.PI) / 180; return [x * Math.cos(a) - y * Math.sin(a) - 0.4, x * Math.sin(a) + y * Math.cos(a) - 3.4]; };
    const K = 11; for (const s of [1, -1]) for (let i = 0; i < K; i++) { const u0 = -1 + (2 * i) / K, u1 = -1 + (2 * (i + 1)) / K, d = -0.14, q = (u: number, v: number): Nodo => { const [x, y] = H(Math.max(-1, Math.min(1, u + d * v * (1 - u * u))), s * v); return [x, y]; }, e = ([x, y]: Nodo): Nodo => [x, y, 1];
      b.pieza('Hoja', (i + (s > 0 ? 1 : 0)) % 2 ? 'tahuari' : 'tahuariOscuro', [e(q(u0, 0)), q(u0, 0.5), e(q(u0, 1)), q((u0 + u1) / 2, 1), e(q(u1, 1)), q(u1, 0.5), e(q(u1, 0))], { tipo: 'guia', curvas: [0.25, 0.5, 0.75].map((f) => contorno([q(u0 + (u1 - u0) * f, 0), q(u0 + (u1 - u0) * f, 0.5), q(u0 + (u1 - u0) * f, 1)], true, 6)) }); }
    b.pieza('Nervio', 'amarillo', [[...H(-1, 0), 1], H(-0.5, -0.03), H(0, -0.035), H(0.5, -0.045), [...H(0.995, 0), 1], H(0.5, 0.045), H(0, 0.035), H(-0.5, 0.03)]);
    // palometa: cuerpo alto, cabeza chica, aleta de la panza larga
    const P = (pts: Nodo[]) => gira(pts, -0.6, -3.6, -14);
    b.pieza('Aletas', 'caoba', P([[-2.4, -7.2, 1], [-0.4, -10.6], [1.6, -10.4], [3.4, -8.2], [5.6, -6.2, 1]]), { tipo: 'recta', g: 50, paso: 0.75 });
    b.pieza('Aletas', 'caoba', P([[0.6, 7.6, 1], [2.6, 10.2], [5, 8.8], [8.4, 5], [11, 2, 1], [6, 4]]), { tipo: 'recta', g: 46, paso: 0.75 });
    b.pieza('Aletas', 'caoba', P([[10.6, -1.6, 1], [12.8, -3.8], [15.6, -5.6, 1], [15, -2.4], [14.6, 0], [15.1, 2.6], [15.8, 5.6, 1], [12.8, 3.8], [10.6, 1.8, 1]]), { tipo: 'recta', g: -14, paso: 0.8 });
    const V = [-1, -0.36, 0.3, 1], arriba = (x: number) => -7.9 * Math.max(0, 1 - Math.abs((x + 0.6) / 13) ** 2.1) ** 0.75 - 1.2 * (x > 7 ? 1 : 0.3), abajo = (x: number) => 8.4 * Math.max(0, 1 - Math.abs((x + 0.4) / 12.8) ** 2) ** 0.8 + 1.2 * (x > 7 ? 1 : 0.2);
    const XS = [-8, -4.5, -1, 2.5, 6, 9, 11.4], at = (x: number, v: number): Nodo => [x, v < 0 ? -v * arriba(x) : v * abajo(x)];
    const tira = (v0: number, v1: number): Nodo[] => P([...XS.map((x, i): Nodo => i === 0 || i === 6 ? [...at(x, v0).slice(0, 2) as unknown as Pt, 1] : at(x, v0)), ...[...XS].reverse().map((x, i): Nodo => i === 0 || i === 6 ? [...at(x, v1).slice(0, 2) as unknown as Pt, 1] : at(x, v1))]);
    const lineas = (v0: number, v1: number, k: number): Pt[][] => Array.from({ length: k }, (_, i) => contorno(P(XS.map((x) => at(x, v0 + ((v1 - v0) * (i + 0.5)) / k))), true, 5));
    (['amarillo', 'capirona', 'marupa'] as Especie[]).forEach((m, i) => b.pieza('Palometa', m, tira(V[i], V[i + 1]), { tipo: 'guia', curvas: lineas(V[i], V[i + 1], i === 2 ? 5 : 4) }));
    b.pieza('Cabeza', 'amarillo', P([[...at(-7.6, -1).slice(0, 2) as unknown as Pt, 1], [-10.4, -4.6], [-12.8, -2.4], [-13.7, -0.8, 1], [-13.3, 0], [-13.6, 0.8, 1], [-11.8, 3.4], [...at(-7.6, 1).slice(0, 2) as unknown as Pt, 1], [-6.4, 3], [-6, 0], [-6.6, -3.4]]), { tipo: 'arco', g: -14, paso: 0.95, agudo: 0.8 });
    b.pieza('Boca', 'estoraque', P([[-13.3, 0, 1], [-11.6, 0.5], [-13.6, 0.8, 1]]));
    b.pieza('Ojo', 'marupa', P(ovalo(-10.4, -1.6, 1.15))); b.pieza('Pupila', 'shihuahuaco', P(ovalo(-10.4, -1.6, 0.62)));
    // cortes de la brasa
    for (const x of [-2.6, 1.6, 5.8]) b.pieza('Cortes', 'estoraque', P([[x + 1.5, -4.6 + Math.abs(x) * 0.16, 1], [x + 0.6, -0.4], [x - 1.4, 4.4 - Math.abs(x) * 0.2, 1], [x - 0.5, -0.2]]));
    b.pieza('Aleta del pecho', 'caoba', P([[-5.6, 1.4, 1], [-3.2, 1.2], [-1.2, 3.6], [-3.6, 4], [-5.4, 2.8, 1]]), { tipo: 'recta', g: 20, paso: 0.6 });
    // tomate, cebolla, ají dulce, plátano
    const tomate = (x: number, y: number, g: number) => { b.pieza('Tomate', 'pumaquiro', ovalo(x, y, 2.5, 2.4, g)); for (let i = 0; i < 4; i++) { const a = g + i * 90, t = (a * Math.PI) / 180; b.pieza('Tomate, gajos', 'amarillo', ovalo(x + Math.cos(t) * 1.25, y + Math.sin(t) * 1.25, 0.6, 0.75, a, 6)); } };
    tomate(-14.6, 7.8, 20);
    for (const [x, y, g] of [[-7.4, 11.2, 12], [-2.4, 12, -20]] as const) { b.pieza('Plátano', 'capirona', ovalo(x, y, 2.5, 1.9, g)); b.pieza('Plátano, corazón', 'amarillo', ovalo(x, y, 1.5, 0.8, g, 6)); }
    b.pieza('Ají', 'pumaquiro', [[4.6, -18.4], [6.6, -19.6], [9.2, -19], [9.8, -16.8], [8.4, -15.2], [6.8, -14], [5.8, -15.2], [4.4, -16.4]], { tipo: 'recta', g: 70, paso: 0.9 }); b.pieza('Ají, rabo', 'tahuari', [[6.8, -19], [7.6, -20.6], [9.4, -21.4, 1], [8.8, -20.2], [8.4, -18.7], [7.4, -18.2]]);
    for (const [x, y, R] of [[-9.4, -13.6, 2.3], [11.6, 6.4, 2.2]] as const) { b.pieza('Cebolla', 'marupa', ovalo(x, y, R, R * 0.92, 0, 9)); b.pieza('Cebolla, aro', 'cedro', ovalo(x, y, R * 0.68, R * 0.62, 0, 9)); b.pieza('Cebolla, centro', 'marupa', ovalo(x, y, R * 0.42, R * 0.38, 0, 8)); }
    nombre(b, 17.2, 4.4, 1);
    return { bg: bg({ a: '#4a2618' }), layers: [...b.capas(), ...pie('Patarashca', '#f4e6c3', { cantonera: '#4a2618', filo: '#24100b' })] };
  } } satisfies Template;
