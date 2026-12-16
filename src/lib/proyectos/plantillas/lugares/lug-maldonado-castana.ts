// Puerto Maldonado, gastronomía: la castaña (Bertholletia excelsa), que en el Perú se cosecha casi solo en Madre de Dios. El coco
// abierto se mira desde arriba, como un cesto: cáscara gruesa, borde claro y adentro los gajos de cáscara arrugada, acomodados en
// rueda. Cada coco trae unas quince a veinte; una ya está pelada.
import { bg, type Template } from '../../../botones/templates/kit';
import type { Nodo, Pt } from './_dibujo';
import { curva, punto } from './_retablo';
import { pie } from './_pie';
import { estera, FIBRA as F, franja, letrero, rueda, tejedora, type Horma, type Tinte } from './_tamshi';

export default { order: 27, id: 'lug-maldonado-castana', name: 'Puerto Maldonado, la castaña', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = tejedora(), X = 0, Y = -4.8, AROS: Tinte[] = ['palillo', 'palillo', 'sanipanga', 'rosado', 'rosado', 'sanipanga', 'palillo', 'palillo', 'verde', 'verde', 'palillo', 'sanipanga', 'sanipanga'];
    // el cesto: filas en rueda
    t.pano('Cesto', (u, v) => rueda(X, Y)(u, v), [14.6, 33, 1.45], [0, 360, 9], (u, _v, x, y) => Math.abs(x) > 26.6 || y < -26.6 || y > 16 ? null : AROS[Math.floor((u - 14.6) / 1.45)] ?? 'palillo', { varilla: F.paja, largo: 0.84 });
    // cáscara del coco
    t.fondo('Coco', '#5a3520', punto(X, Y, 14.7)); t.pano('Coco', rueda(X, Y), [11, 14.5, 1.15], [0, 360, 11.25], () => 'tamshi', { varilla: '#3b2114', largo: 0.86 });
    t.fondo('Borde', F.paja, punto(X, Y, 11)); t.raya('Borde, fibra', F.tamshi, 0.24, ...Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * 2 * Math.PI, r = i % 3 ? 10.3 : 10; return `M${(X + Math.cos(a) * r).toFixed(2)} ${(Y + Math.sin(a) * r).toFixed(2)}L${(X + Math.cos(a) * 10.85).toFixed(2)} ${(Y + Math.sin(a) * 10.85).toFixed(2)}`; }));
    t.fondo('Hueco', '#2c1712', punto(X, Y, 9.7));
    // gajo: lomo curvo afuera, filo adentro; el tejido lo cruza
    const gajo = (cx: number, cy: number, g: number, largo: number, ancho: number, pelada = false, suelta = '') => {
      const a = (g * Math.PI) / 180, en = (u: number, v: number): Pt => { const x = u * largo, w = ancho * Math.sqrt(Math.max(0, 1 - Math.abs(u * 1.02) ** 2.4)) * (1 + 0.22 * u), y = v * w + (1 - u * u) * 0.1 * ancho; return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]; };
      const k = [-0.7, -0.2, 0.3, 0.74], b: Nodo[] = [[...en(-0.98, 0), 1], ...k.map((u): Nodo => en(u, 1)), en(0.98, 0), ...[...k].reverse().map((u): Nodo => en(u, -1))];
      const G = (pelada ? 'Pelada' : 'Gajos') + suelta, crece = (q: number): Nodo[] => b.map(([x, y, e]): Nodo => e ? [cx + (x - cx) * q, cy + (y - cy) * q, 1] : [cx + (x - cx) * q, cy + (y - cy) * q]);
      if (suelta) t.fondo(`${G}, sombra`, F.huito, curva(crece(1.2))); t.fondo(`${G}, orilla`, '#4d2b17', curva(b)); t.fondo(G, pelada ? F.cruda : F.tamshi, curva(crece(0.88)));
      t.pano(`${G}, tejido`, ((u, v) => en(v, u * 0.8)) as Horma, [-0.84, 0.84, 1.5 / ancho / 1.5], [-0.8, 0.8, 1.15 / largo], () => 'paja', { largo: 0.78, grueso: suelta ? 0.55 : 0.5 });
    };
    for (let i = 0; i < 11; i++) { const g = -90 + (i * 360) / 11, r = (g * Math.PI) / 180; gajo(X + Math.cos(r) * 6.2, Y + Math.sin(r) * 6.5, g, 2.9, 1.66); }
    for (let i = 0; i < 4; i++) { const g = -70 + i * 90, r = (g * Math.PI) / 180; gajo(X + Math.cos(r) * 1.75, Y + Math.sin(r) * 1.75, g + 90, 1.75, 1.2, i === 0); }
    // sueltas, sobre el cesto
        gajo(-17, 7.6, 160, 4.1, 2.4, false, ' sueltos'); gajo(17, 7.6, 20, 4.1, 2.4, true, ' suelta');
    franja(t, 14.2, 28, '#243f2c', 'monte'); t.ondas('Franja', 'monte', (u, v) => estera(-u, v), -14.3, 1.5, [-28, 28, 3.5], 0.7);
    letrero(t, 'PUERTO', 15.9, 1.8, 0.8, 0.38, 'cruda', F.tamshi); letrero(t, 'MALDONADO', 19, 3, 0.95, 0.64, 'palillo', F.naranja);
    return { bg: bg({ a: F.tamshi }), layers: [...t.capas(), ...pie('Castaña', F.cruda, { cantonera: '#243f2c', filo: F.palillo })] };
  } } satisfies Template;
