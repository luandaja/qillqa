// Londres, gastronomía: fish and chips, servido en papel. Se cuentan: el pescado apanado, con la orilla en bultitos del apanado y su cola de
// dos puntas, echado encima; ocho papas fritas en bastón que salen del papel y se meten debajo; y el cucurucho de periódico, con la esquina
// doblada en diagonal y los renglones de letra paralelos al pliegue. El apanado va en nácar rosado con pedacitos crema, las papas en crema, el papel en blanco con la letra en ahumado y el revés de la esquina doblada, en crema.
import { bg } from '../../../botones/templates/kit';
import { aBorde, cerrada, conUnion, dentro, mueve, NACAR, PANO, pano, type Pt } from './_nacar';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const dibujo = () => {
  const p = pano();
  // el pescado apanado, grande y echado encima: el apanado hace la orilla con bultitos
  const lomo = Array.from({ length: 15 }, (_, i): [number, number] => { const x = -12 + i * 1.6; return [x, -4.3 - 0.35 * Math.sin(i * 2.1)]; });
  const panza = Array.from({ length: 15 }, (_, i): [number, number] => { const x = 10.4 - i * 1.6; return [x, 4.1 + 0.35 * Math.sin(i * 1.7)]; });
  const pescado = mueve(cerrada([-15.2, 0.2, 1], ...lomo.map(([x, y]): [number, number] => [x, y * (1 - Math.max(0, (x - 6) / 9))]), [11.2, -1.2, 1], [15.4, -4.8, 1], [14.0, 0, 1], [15.4, 4.8, 1], [11.2, 1.2, 1],
    ...panza.map(([x, y]): [number, number] => [x, y * (1 - Math.max(0, (x - 6) / 9))])), 0.3, -11.2, -9);
  p.hilera('Pescado', 'blanco', 1.15, pescado, { cierra: true });
  for (const [x, y] of [[-8.6, -9.6], [-4.8, -11.6], [-0.4, -9.4], [3.6, -12.4], [7.2, -11.4], [-2.6, -13.2]] as const) p.boton('Pescado', 'crema', 1.15, x, y, true);
  p.rellena('Pescado', 'rosa', 0.95, pescado, { orilla: 0.72 });
  // el papel de periódico en cucurucho, con la esquina de la derecha doblada hacia adentro en diagonal
  const A: Pt = [4.2, -1.1], B: Pt = [7.13, 5.67], C: Pt = [-2.86, 5.98], cono: Pt[] = [[-14, -1.0], A, B, [1.8, 11.0]], doblez: Pt[] = [A, B, C];
  p.hilera('Papel', 'blanco', 1.15, cono, { cierra: true });
  p.hilera('Doblez', 'crema', 1.0, [B, C, A], { mira: true });
  // los renglones siguen el pliegue: van paralelos a él, cortados en palabras
  const u = [(B[0] - A[0]) / 7.38, (B[1] - A[1]) / 7.38], renglones: Pt[][] = [];
  for (let k = 1; k <= 9; k++) {
    const c: Pt = [(A[0] + B[0]) / 2 - u[1] * k * 2.25, (A[1] + B[1]) / 2 + u[0] * k * 2.25], pts: Pt[] = [];
    for (let s = -16; s <= 16; s += 0.2) { const q: Pt = [c[0] + u[0] * s, c[1] + u[1] * s]; if (dentro(q, cono) && aBorde(q, cono) > 1.55 && !dentro(q, doblez) && aBorde(q, doblez) > 1.3) pts.push(q); }
    for (let i = 0, j = 0; i < pts.length; i = j) { j = i + 1; while (j < pts.length && Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]) < 0.3) j++; const run = pts.slice(i, j); if (run.length < 6) continue;
      const n = run.length, cortes = n > 34 ? [0.55] : []; let a0 = 0; for (const f of [...cortes, 1]) { const tr = run.slice(Math.round(a0 * n) + (a0 ? 4 : 0), Math.round(f * n)); if (tr.length > 4) renglones.push([tr[0], tr[tr.length - 1]]); a0 = f; } }
  }
  for (const r of renglones) p.hilera('Papel, letra', 'ahumado', 0.85, r, { aire: 0.16, mira: true });
  p.rellena('Doblez', 'crema', 0.95, doblez, { orilla: 0.65, filas: true });
  p.rellena('Papel', 'blanco', 0.95, cono, { orilla: 0.72, menos: [doblez, ...renglones.map(([[x0, y0], [x1, y1]]) => { const nx = -u[1] * 0.45, ny = u[0] * 0.45; return [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]] as Pt[]; })] });
  // las papas en bastón, que salen del papel y se meten debajo del pescado
  for (const [x, g, n] of [[-12.2, -116, 4], [-9.8, -100, 4], [-7.4, -84, 4], [-5.0, -96, 4], [-2.6, -80, 4], [-0.2, -94, 4], [2.2, -104, 4], [4.0, -78, 4]] as const)
    p.hilera('Papas', 'crema', 1.2, [[x, -2.0], [x + Math.cos((g * Math.PI) / 180) * (n * 1.36), -2.0 + Math.sin((g * Math.PI) / 180) * (n * 1.36)]], { aire: 0.16, mira: true });
  return p.capas();
};

export default enRedondo({ order: 40, id: 'lug-londres-fish-chips', name: 'Londres, fish and chips', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => ({ bg: bg({ a: PANO.negro }), layers: conUnion(dibujo(), pie('Fish and chips', NACAR.blanco)) }) });
