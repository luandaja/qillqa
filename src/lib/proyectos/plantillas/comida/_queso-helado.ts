// Queso helado: el postre de Arequipa, de leche, coco rallado, clavo y canela, batido en paila sobre hielo. Se llama así porque
// se sirve en tajadas, como un queso; sale en su platito con la canela molida espolvoreada encima.
import { loza, type Plato } from './_plato';
import { azar, cada, curva, hoja, ov, pincelada, pon, linea, type Layer, type Nodo } from '../_taller/_b';

const K = (c: string, w = 0.35) => ({ stroke: w, strokeColor: c });
const C = {
  helado: '#fdf7e8', lado: '#ece2c8', hondo: '#ad9a70', coco: '#ece1c6',
  canela: '#8b4a22', canelaClara: '#b9733f', metal: '#c3c7cc', metalLuz: '#eceef1', metalHondo: '#70757c', rama: '#9a5a2c', ramaHondo: '#55290f',
};
type P = readonly [number, number];
const va = (x: number, y: number, g: number) => { const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return ([u, v]: P): [number, number] => [x + u * c - v * s, y + u * s + v * c]; };
/** Rectángulo de esquinas apenas redondas, como sale del cuchillo. */
const tajada = (f: (p: P) => [number, number], w: number, h: number, dx = 0, dy = 0): Nodo[] => {
  const e = 0.9;
  return ([[-w + e, -h], [w - e, -h], [w, -h + e], [w, h - e], [w - e, h], [-w + e, h], [-w, h - e], [-w, -h + e]] as P[]).map(([u, v]) => [...f([u + dx, v + dy]), 1] as Nodo);
};

export const PLATO: Plato = {
  id: 'queso-helado', nombre: 'Queso helado', region: 'Arequipa', de: 'Arequipa',
  etiquetas: 'queso helado, helado, postre, canela, coco, leche, dulce, arequipa, comida, plato',
  dibujo: () => {
    const r = azar(55);
    // dos tajadas, una recostada sobre la otra
    const T = [{ f: va(-3.8, -4, -24), w: 10.6, h: 6.1 }, { f: va(3.2, 4.4, -8), w: 10.6, h: 6.1 }];
    const polvo = (f: (p: P) => [number, number], w: number, h: number, k: number) => cada(k, () => { const u = r(-w + 1.4, w - 1.4), v = r(-h + 1.2, h - 1.2); const d = Math.hypot(u / w, v / h); return d < 0.9 && r() > d * 0.85 ? ov(...f([u, v]), r(0.13, 0.34)) : ''; }).join('');
    const virutas = (f: (p: P) => [number, number], w: number, h: number) => cada(9, () => { const [u, v] = [r(-w + 1.6, w - 1.6), r(-h + 1.4, h - 1.4)], g = r(0, 3.14); return hoja(f([u - Math.cos(g) * 0.7, v - Math.sin(g) * 0.7]), f([u + Math.cos(g) * 0.7, v + Math.sin(g) * 0.7]), 0.22); }).join('');
    const capas: Layer[] = [...loza(24, '#9b2f3a')];
    T.forEach(({ f, w, h }, i) => {
      const nombre = i ? 'Tajada de adelante' : 'Tajada de atrás';
      capas.push(
        pon(`${nombre}, sombra`, i ? C.hondo : '#cfc3a8', curva(tajada(f, w, h, 0.9, 1.4))),
        pon(`${nombre}, canto`, C.lado, curva(tajada(f, w, h, 0.5, 0.9)), K(C.hondo)),
        pon(nombre, C.helado, curva(tajada(f, w, h)), K(C.hondo)),
        pon(`${nombre}, coco`, C.coco, virutas(f, w, h)),
        pon(`${nombre}, canela molida`, C.canela, polvo(f, w, h, 190)),
      );
    });
    // canela en rama y cucharita
    const cu = va(12, -9.2, -58);
    capas.push(
      pon('Cucharita', C.metal, pincelada([[...cu([-1, 0]), 1.1], [...cu([4, 0]), 0.9], [...cu([7.4, 0]), 1.3]] as [number, number, number][]) + curva([cu([-6.2, 0]), cu([-4.8, -1.9]), cu([-2.2, -2.1]), cu([-0.6, -0.9]), cu([-0.6, 0.9]), cu([-2.2, 2.1]), cu([-4.8, 1.9])]), K(C.metalHondo)),
      pon('Cucharita, luz', C.metalLuz, [hoja(cu([-5, -0.7]), cu([-1.8, -1.1]), 0.35, 0.1), hoja(cu([1.4, -0.2]), cu([7.4, -0.3]), 0.18)]),
    );
    const ra = va(-5.8, 15.4, 8);
    capas.push(
      pon('Rama de canela', C.rama, pincelada([[...ra([-5.4, 0]), 2], [...ra([0, 0]), 2.1], [...ra([5.4, 0]), 2]] as [number, number, number][]), K(C.ramaHondo)),
      linea('Rama, enrollado', C.ramaHondo, 0.3, [`M${ra([-5.6, -0.2]).join(' ')}L${ra([5.6, -0.2]).join(' ')}`, `M${ra([-5.6, 0.5]).join(' ')}L${ra([5.6, 0.5]).join(' ')}`]),
      pon('Rama, punta', C.canelaClara, curva([[...ra([5.6, -1]), 1], ...cada(6, (i): Nodo => { const a = -Math.PI / 2 + (i / 5) * Math.PI; return ra([5.6 + Math.cos(a) * 0.5, Math.sin(a) * 1]); })]), K(C.ramaHondo)),
    );
    return capas;
  },
};
