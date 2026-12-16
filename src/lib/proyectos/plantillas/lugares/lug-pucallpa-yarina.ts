// Pucallpa, flora: la yarina (Phytelephas macrocarpa), la palmera que le da nombre a Yarinacocha. Tronco corto y grueso, hojas
// larguísimas que nacen casi del suelo y, pegadas a él, cabezas leñosas erizadas de puntas; adentro, semillas blancas y duras como
// marfil. Cada hoja es un abanico de tablillas encajadas a los dos lados de un listón.
import { bg, type Template } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { banco, caja, espina, nombre, ovalo, type Especie } from './_parque';

export default { order: 24, id: 'lug-pucallpa-yarina', name: 'Pucallpa, la yarina', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const b = banco(41);
    espina(b, 'Piso', 3.6, (i, j, s) => s ? 'capirona' : (i + j) % 3 ? 'marupa' : 'capirona', 16);
    b.pieza('Banda', 'estoraque', caja(-28, 15.4, 28, 28), { tipo: 'recta', g: 0, paso: 1.5 });
    // hojas: listón doblado y tablillas a los dos lados
    const pluma = (grupo: string, pts: Nodo[], an: number, k: number, A: Especie, B: Especie) => {
      const c = contorno(pts, true, 16), q = c.length - 1, en = (t: number): [Pt, Pt] => { const i = Math.min(q - 1, Math.floor(t * q)), a = c[i], d = c[i + 1], f = t * q - i, l = Math.hypot(d[0] - a[0], d[1] - a[1]) || 1; return [[a[0] + (d[0] - a[0]) * f, a[1] + (d[1] - a[1]) * f], [(d[0] - a[0]) / l, (d[1] - a[1]) / l]]; };
      const w = (t: number) => an * Math.min(1, 0.45 + 2.4 * t) * Math.sqrt(Math.max(0.02, 1 - t ** 2.4));
      for (const s of [1, -1]) for (let i = 0; i < k; i++) { const t0 = 0.16 + (0.84 * i) / k, t1 = 0.16 + (0.84 * (i + 1)) / k, [p, u] = en(t0), [o, v] = en(Math.min(1, t1)), g = w((t0 + t1) / 2), ad = g * 0.62, z = (P: Pt, U: Pt, d: number, f: number): Pt => [P[0] - U[1] * s * d + U[0] * f, P[1] + U[0] * s * d + U[1] * f];
        const m = z(p, u, g, ad + 0.25), e = z(o, v, g * 0.8, ad * 0.82); b.pieza(grupo, (i + (s > 0 ? 0 : 1)) % 2 ? A : B, [[p[0], p[1], 1], [m[0], m[1], 1], [e[0], e[1], 1], [o[0], o[1], 1]], { tipo: 'recta', g: (Math.atan2(m[1] - p[1], m[0] - p[0]) * 180) / Math.PI, paso: 1.2 }); }
      const izq: Nodo[] = [], der: Nodo[] = []; for (let i = 0; i <= 5; i++) { const [p, u] = en(i / 5 * 0.999), g = 0.5 * (1 - 0.75 * i / 5); izq.push([p[0] - u[1] * g, p[1] + u[0] * g]); der.push([p[0] + u[1] * g, p[1] - u[0] * g]); }
      b.pieza(`${grupo}, listón`, 'amarillo', [[izq[0][0], izq[0][1], 1], ...izq.slice(1), ...der.reverse().slice(0, -1), [der[5][0], der[5][1], 1]]);
    };
    const par = (g: string, pts: Nodo[], an: number, k: number, A: Especie, B: Especie) => { pluma(g, pts, an, k, A, B); pluma(g, pts.map(([x, y, e]): Nodo => e ? [-x, y, 1] : [-x, y]), an, k, A, B); };
    pluma('Hoja del medio', [[0, 6], [0.2, -6], [-0.2, -20.8]], 3.6, 10, 'tahuariOscuro', 'tahuari');
    par('Hojas altas', [[1, 6], [5.4, -6], [10, -13], [15, -15.6]], 3.6, 10, 'tahuari', 'tahuariOscuro');
    par('Hojas bajas', [[1.6, 6.4], [9.4, -1.6], [16, -4], [21.6, 0.6]], 3.3, 10, 'tahuariOscuro', 'tahuari');
    // cabezas erizadas
    const cabeza = (x: number, y: number, R: number, f: number) => { const k = 17; b.pieza('Cabezas', 'estoraque', Array.from({ length: k * 2 }, (_, i): Nodo => { const a = (i / (k * 2)) * 2 * Math.PI + f, q = i % 2 ? R : R * 1.24; return [x + Math.cos(a) * q, y + Math.sin(a) * q, 1]; }), null);
      for (const [q, m] of [[0.78, 10], [0.4, 5]] as const) for (let i = 0; i < m; i++) { const a = (i / m) * 2 * Math.PI + q * 3 + f, X = x + Math.cos(a) * R * q, Y = y + Math.sin(a) * R * q, u = R * 0.2; b.pieza('Cabezas, puntas', 'caoba', [[X - u * 0.8, Y + u * 0.7, 1], [X, Y - u * 1.1, 1], [X + u * 0.8, Y + u * 0.7, 1], [X, Y + u * 0.3, 1]]); } };
    cabeza(-6.9, 8.6, 4.3, 0.1);
    // la de la derecha, partida: cáscara, pulpa y cinco semillas
    const k = 17, X = 7, Y = 8.6; b.pieza('Cabezas', 'estoraque', Array.from({ length: k * 2 }, (_, i): Nodo => { const a = (i / (k * 2)) * 2 * Math.PI, q = i % 2 ? 4.5 : 5.6; return [X + Math.cos(a) * q, Y + Math.sin(a) * q, 1]; }));
    b.pieza('Corte', 'amarillo', ovalo(X, Y, 3.9, 3.9, 10, 9), { tipo: 'anillo', x: X, y: Y, paso: 0.8 });
    for (let i = 0; i < 5; i++) { const a = -90 + i * 72, c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180); b.pieza('Semillas', 'marupa', ovalo(X + c * 2.15, Y + s * 2.15, 1.3, 1.05, a, 7), { tipo: 'recta', g: a, paso: 0.6 }); }
    // tronco corto, con las huellas de las hojas caídas
    b.pieza('Tronco', 'caoba', [[-2.9, 15.4, 1], [-2.5, 10], [-2.9, 5, 1], [0, 3.6], [2.9, 5, 1], [2.5, 10], [2.9, 15.4, 1]], { tipo: 'arco', g: -90, paso: 0.9, agudo: 0.5 });
    nombre(b, 17.2, 4.4, 1, 'estoraque');
    return { bg: bg({ a: '#7c2a20' }), layers: [...b.capas(), ...pie('Yarina', '#f4e6c3', { cantonera: '#7c2a20', filo: '#24100b' })] };
  } } satisfies Template;
