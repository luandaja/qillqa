import { boton, cada, curva, gota, girar, ov, pincelada, pon, text, type Layer, type Nodo, type Pt } from '../../../proyectos/plantillas/_taller/_b';
const C = { rojo: '#d8352b', ama: '#f8c22f', cre: '#fbeccb', turq: '#1f9c94', rosa: '#f0609a', neg: '#140f1f', gui: '#8f1d2c' };
const W = (y: number) => 15.4 * Math.sqrt(Math.max(0, 1 - ((y - 9) / 25.5) ** 2)) ** 0.86, SAG = -2.7;
const p = (u: number, y: number): Pt => { const a = (u * Math.PI) / 2, w = W(y); return [Math.sin(a) * w, y + SAG * Math.cos(a)]; };
const banda = (a: number, b: number) => curva([...cada(13, (i): Nodo => { const [x, y] = p(-1 + i / 6, a); return i % 12 ? [x, y] : [x, y, 1]; }), ...cada(13, (i): Nodo => { const [x, y] = p(1 - i / 6, b); return i % 12 ? [x, y] : [x, y, 1]; })]);
const copa = curva([...cada(13, (i): Nodo => { const [x, y] = p(-1 + i / 6, 9); return i % 12 ? [x, y] : [x, y, 1]; }), ...cada(9, (i): Nodo => { const y = 6 - i * 2.75; return [W(y), y]; }), [0, -17.6], ...cada(9, (i): Nodo => { const y = -16 + i * 2.75; return [-W(y), y]; })]);
const rombos = (y: number, h: number, k: number, f = 0) => cada(k, (i) => { const u = -0.86 + ((i + f) * 1.72) / (k - 1), q = 0.78 / (k - 1); const a = p(u, y - h), b = p(u + q, y), c = p(u, y + h), d = p(u - q, y); return `M${a.map((v) => v.toFixed(2))}L${b.map((v) => v.toFixed(2))}L${c.map((v) => v.toFixed(2))}L${d.map((v) => v.toFixed(2))}Z`; }).join('');
const dientes = (y: number, h: number, k: number) => { const s: Nodo[] = []; cada(k, (i) => { const u0 = -1 + (2 * i) / k, u1 = u0 + 1 / k, u2 = u0 + 2 / k; s.push([...p(u0, y), 1] as Nodo, [...p(u1, y - h), 1] as Nodo); if (i === k - 1) s.push([...p(u2, y), 1] as Nodo); }); return curva([...s, ...cada(9, (i): Nodo => [...p(1 - i / 4, y + 0.9), 1] as Nodo)]); };
const OREJA: Nodo[] = [[14.4, 8.6, 1], [18.4, 6.4], [21.6, 2], [23.4, -4], [22.4, -5.8], [20.6, -4.8], [17.4, -1.6], [14, 0, 1]];
const e = (q: Nodo[]) => q.map(([x, y, z]): Nodo => z ? [-x, y, 1] : [-x, y]);
const dos = (q: Nodo[]) => curva(q) + curva(e(q));
const cordon = (s: number) => pincelada([[s * 22.6, -5, 0.9], [s * 22.6, -8, 0.8], [s * 20, -10.4, 0.8], [s * 19.4, -13, 0.8]]);
const borla = (x: number, y: number, g: number, k = 1) => cada(7, (i) => { const a = ((g - 42 + i * 14) * Math.PI) / 180; return gota([x, y], [x + Math.sin(a) * 5.6 * k, y - Math.cos(a) * 5.6 * k], 1.5 * k); });
// el chullo salió volando: por abajo se ve que ya no hay nadie adentro
export default { order: 1, id: 'emojis-asu-mare-2', name: '¡Asu mare!', style: 'Chicha', occasion: 'Memes',
  make: (s: any) => boton(s, '#26327f', () => [
    ...girar([
      pon('Cordones', C.cre, [cordon(1), cordon(-1)]), pon('Borlas', C.rosa, [...borla(19.4, -12.6, 0, 1), ...borla(-19.4, -12.6, 0, 1)]), pon('Borlas, amarre', C.ama, [ov(19.4, -13, 1.15), ov(-19.4, -13, 1.15)]),
      pon('Orejeras', C.rojo, dos(OREJA)), pon('Orejeras, franja', C.ama, dos([[15.4, 6.8, 1], [18.4, 4.4], [20.4, 0.6], [21.6, -3.4, 1], [19.4, -1.2], [17, 0.8], [15, 1.6, 1]])), pon('Orejeras, centro', C.turq, dos([[15.8, 5.4, 1], [18, 3.4], [19.6, 0.8], [20.2, -0.9, 1], [18.2, 0.9], [15.6, 2.6, 1]])),
      pon('Por dentro', C.neg, ov(0, 9, 15.3, 3.1)), pon('Por dentro, canto', C.cre, ov(0, 9, 15.3, 3.1) + ov(0, 8.7, 14.6, 2.5), { holes: true }), pon('Copa', C.rojo, copa),
      pon('Franja turquesa', C.turq, [banda(0.6, 6.2)]), pon('Hilos amarillos', C.ama, [banda(-0.3, 0.6), banda(6.2, 7.1), banda(-8.6, -7.9), banda(-3.2, -2.5)]), pon('Franja guinda', C.gui, banda(-7.9, -3.2)),
      pon('Dientes', C.cre, [dientes(-0.6, 1.5, 15)]), pon('Pallay grande', C.cre, rombos(3.4, 2.3, 8)), pon('Pallay grande, ojo', C.rosa, rombos(3.4, 1.15, 8)), pon('Pallay chico', C.ama, rombos(-5.55, 1.7, 8)), pon('Pallay chico, ojo', C.rojo, rombos(-5.55, 0.8, 8)), pon('Pallay de la punta', C.cre, rombos(-11.2, 1.1, 5)),
      pon('Canto', C.cre, banda(8.3, 9.2)), pon('Pompón', C.rosa, [...borla(0, -15, 0, 1.15), ...borla(0, -15, -30, 1), ...borla(0, -15, 30, 1)]), pon('Pompón, amarre', C.ama, ov(0, -14.6, 1.5, 1.2)),
    ] as Layer[], -8, 0.2, -1.4),
    text('¡asu mare!', { name: 'Frase', font: 'Bricolage Grotesque Variable', weight: 800, size: 6.6, color: '#fbeccb', y: 19.4, maxW: 34 }),
  ]) };
