// Qhapaq Ch'unchu: los guerreros de la selva de Kosñipata, guardianes de la Virgen. Máscara de malla metálica fina, clara, de
// rasgos finos y ojos siempre azules con una línea roja en el párpado; algunos le ponen un lunar y una monedita en la punta de la
// nariz (Kawsay Ukhunchay, OSU). Cabellera larga, el ch'uku, un tocado redondo de plumas de colores, el unku y la lanza de chonta
// (Andina 2015). Las plumas se dibujan con su cañón y en capas de largos distintos, como se arma el tocado.
import { H, curva, danza, hoja, n, punto, puno, rostro, traje, vara, type Lienzo, type Pt } from './_paucartambo';

/** Una pluma: el vexilo que se angosta en la punta, el cañón al medio y dos cortes en el borde. */
const pluma = (a: Pt, b: Pt, w: number) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, at = (t: number, o: number): Pt => [a[0] + ux * L * t - uy * o, a[1] + uy * L * t + ux * o];
  return {
    vexilo: hoja(a, b, w, 0, 0.72),
    canon: `M${at(0.02, 0).map(n).join(' ')}L${at(0.93, 0).map(n).join(' ')}`,
    cortes: `M${at(0.55, w / 2).map(n).join(' ')}L${at(0.47, w * 0.12).map(n).join(' ')}M${at(0.72, -w * 0.42).map(n).join(' ')}L${at(0.64, -w * 0.08).map(n).join(' ')}`,
  };
};
/** El ch'uku: una corona alta de plumas de guacamayo paradas sobre la vincha, casi paralelas, que se abren apenas hacia los lados;
 *  tres capas de largos distintos, de afuera hacia adentro, y la vincha bordada con espejos y chaquira. */
const chuku = (l: Lienzo) => {
  const CAPAS = [
    { nombre: 'de afuera', L: 12.4, k: 17, w: 1.55, abre: 0.52, colores: [H.rojo, H.azul, H.rojo, H.amarillo] },
    { nombre: 'del medio', L: 10, k: 14, w: 1.45, abre: 0.42, colores: [H.amarillo, H.rojo] },
    { nombre: 'de adentro', L: 7.4, k: 11, w: 1.3, abre: 0.32, colores: [H.azul] },
  ];
  CAPAS.forEach(({ nombre, L, k, w, abre, colores }, c) => {
    const canones: string[] = [], cortes: string[] = [];
    for (let i = 0; i < k; i++) {
      const t = (i / (k - 1)) * 2 - 1, x = t * (6.2 - c * 0.5), y = -11.6 - (1 - t * t) * 1.4, ang = -Math.PI / 2 + t * abre, largo = L * (0.86 + 0.14 * Math.cos(t * 1.4)) * (0.95 + 0.05 * Math.sin(i * 2.3 + c)), color = colores[i % colores.length];
      const p = pluma([x, y], [x + Math.cos(ang) * largo, y + Math.sin(ang) * largo], w);
      l.pinta(`Plumas ${nombre}${colores.length > 1 ? ` ${(colores as readonly string[]).indexOf(color)}` : ''}`, color, p.vexilo);
      canones.push(p.canon); cortes.push(p.cortes);
    }
    // el cañón y los cortes del borde, solo donde la pluma no queda tapada por la capa de adelante
    if (c < 2) l.raya(`Plumas ${nombre}, cañones`, H.blanco, 0.14, ...canones);
    if (c === 0) l.raya(`Plumas ${nombre}, cortes`, FONDO, 0.16, ...cortes);
    else if (c === 2) l.raya('Plumas de adentro, cañones', H.blanco, 0.14, ...canones);
  });
  // la vincha: terciopelo con galón, espejos y chaquira, que se curva con la frente
  l.pinta('Vincha', H.granate, curva([[-6.9, -10.4], [-6.6, -12.4], [0, -14.2], [6.6, -12.4], [6.9, -10.4], [0, -12]]));
  l.raya('Vincha, galón', H.oro, 0.4, curva([[-6.7, -12], [0, -13.8], [6.7, -12]], true), curva([[-6.8, -10.6], [0, -12.3], [6.8, -10.6]], true));
  l.pinta('Vincha, espejos', H.espejo, ...[-4, 0, 4].map((x) => punto(x, -12.2 - (4 - Math.abs(x)) * 0.2, 0.62)));
  l.pinta('Vincha, chaquiras', H.blanco, ...[-5.4, -2.6, -1.3, 1.3, 2.6, 5.4].map((x) => punto(x, -12 - (5.4 - Math.abs(x)) * 0.16, 0.32)), ...[-3, -1.8, -0.6, 0.6, 1.8, 3].map((x) => punto(x, -10.95 - (3 - Math.abs(x)) * 0.18, 0.22)));
};
const FONDO = '#3d1a4f';

export default danza({
  id: 'qhapaq-chuncho', nombre: 'Qhapaq Ch’unchu', orden: 1, que: 'Guardianes de la Virgen', fondo: 0, pie: { corre: -2.2 },
  dibujo: (l) => {
    // la cabellera larga, negra, que cae a los hombros en mechones
    l.pinta('Cabellera', '#151214', curva([[-6.4, -9.4], [0, -12.4], [6.4, -9.4], [7.6, -2], [8, 4.8], [7, 7.2], [5, 5.2], [3.6, 2.2], [0, 1], [-3.6, 2.2], [-5, 5.2], [-7, 7.2], [-8, 4.8], [-7.6, -2]]));
    l.raya('Cabellera, mechones', '#36303a', 0.22, ...[-1, 1].flatMap((s) => [`M${s * 6.4} -6Q${s * 7.4} 0 ${s * 7} 6`, `M${s * 5.6} -4Q${s * 6.2} 1 ${s * 5.4} 4.6`]));
    // las cintas de colores que cuelgan del tocado por detrás, sobre los hombros
    for (const [i, c] of [[0, H.rojo], [1, H.amarillo], [2, H.verde]] as const) l.raya(`Cintas ${i}`, c, 0.75, ...[-1, 1].map((s) => `M${n(s * (6.9 + i * 0.75))} -9.6Q${n(s * (8.4 + i * 0.9))} -2 ${n(s * (8.2 + i * 1.1))} ${n(5.5 - i * 0.6)}`));
    chuku(l);
    traje(l, { ropa: '#c42b2f', sombra: '#8f1d22', pecho: (l) => {
      // el unku tejido: una franja de rombos escalonados que sigue la curva del pecho
      const cae = (x: number) => (x * x) / 40;
      const franja = (y0: number) => Array.from({ length: 9 }, (_, i) => [-8 + i * 2, y0 + cae(-8 + i * 2)] as const);
      l.pinta('Unku, franja', H.negro, curva([...franja(7.2), ...franja(10.2).reverse()].map(([x, y], i) => (i === 8 || i === 9 || i === 0 || i === 17 ? [x, y, 1] as [number, number, 1] : [x, y]))));
      const rombos = Array.from({ length: 10 }, (_, i) => -7.2 + i * 1.6);
      l.pinta('Unku, rombos', H.amarillo, ...rombos.map((x) => `M${n(x)} ${n(7.55 + cae(x))}l0.75 1.15l-0.75 1.15l-0.75 -1.15Z`));
      l.pinta('Unku, rombos de adentro', H.rojo, ...rombos.map((x) => `M${n(x)} ${n(8.2 + cae(x))}l0.32 0.5l-0.32 0.5l-0.32 -0.5Z`));
      // los filos del unku y el collar de chaquira, en una capa
      l.raya('Collares', H.blanco, 0.3, curva(franja(7.4).map(([x, y]) => [x, y]), true), curva(franja(10).map(([x, y]) => [x, y]), true), curva([[-5, 2.6], [0, 5.2], [5, 2.6]], true));
      l.pinta('Unku, rombos de adentro', H.rojo, ...[-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6].map((x) => punto(x, 5.15 - (x * x) / 6.2, 0.42)));
    } });
    rostro(l, { tecnica: 'malla', piel: '#f3d9c8', sombra: '#d7b4a2', ojos: { iris: '#3c86d1', parpado: H.rojo }, cejas: { color: H.rasgo, forma: 'arco' }, lunar: true, boca: 'chica', filo: '#9aa3ae', y0: -11.2, y1: 2.6, ancho: 5.5 });
    // la lanza de chonta, de pie, con su punta tallada y un penacho, empuñada
    l.pinta('Chonta', '#2a1a12', vara(14.8, 12.6, 15.9, -17.4, 0.95));
    // la chonta labrada: muescas en espiga a lo largo del asta, y una cinta roja amarrada bajo el penacho
    l.raya('Chonta, labrado', '#5b3b26', 0.14, ...Array.from({ length: 14 }, (_, i) => { const y = -13.5 + i * 1.7, x = 15.9 - ((y + 17.4) / 30) * 1.1; return `M${n(x - 0.42)} ${n(y)}l0.42 0.4l0.42 -0.4`; }));
    l.raya('Chonta, cinta', H.rojo, 0.5, 'M15.3 -14.4L16.4 -14.6', 'M16 -14.5Q17.4 -12.6 16.9 -9.8');
    l.pinta('Chonta', '#3d2a1d', curva([[15.4, -17.2, 1], [16.5, -17.1, 1], [16, -21.6, 1]]));
    // el penacho de la lanza va en las capas de las plumas del tocado: cae detrás del asta
    l.pinta('Plumas de afuera 0', H.rojo, hoja([15.8, -15.6], [18.2, -11.6], 1, 0, 0.7), hoja([15.8, -15.4], [13.8, -11.8], 1, 0, 0.7));
    l.pinta('Plumas del medio 0', H.amarillo, hoja([15.9, -15.4], [16.6, -11], 0.8, 0, 0.7));
    puno(l, 15.45, 3.6, H.piel, 'Manos', 1);
  },
});
