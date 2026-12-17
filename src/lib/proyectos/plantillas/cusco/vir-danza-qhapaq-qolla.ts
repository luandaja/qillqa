// Qhapaq Qolla: los arrieros de llamas del Qollao, mitad hombre y mitad llama, que le cantan a la Virgen en quechua (Tello 2020).
// La cara se cubre con el waq'ollo, máscara tejida de lana blanca, del cuello hacia la cara, con bordados rojos y negros; el caporal
// lleva una cruz bordada en la frente (RVM 084-2018; Tello 2020). Montera con aqarapi, los flecos que son la granizada del camino
// (Martínez-Sagredo y Pino-Vergara 2025); lliclla, chalina, a la espalda el qepi con una vicuña disecada (Andina 2015) y en la mano
// el chicote wichu wichu. Los rasgos del waq'ollo son bordado y calado, no pintura.
import { H, caraDe, curva, danza, dentro, gota, n, par, pincelada, punto, puno, sim, traje, type Lienzo, type Pt } from './_paucartambo';

const LANA = '#f4efe4', LANA_SOMBRA = '#d9cfbd', ROJO = '#c0262d', NEGRO = '#221c1e';
const ROSTRO = { tecnica: 'cara', piel: LANA, y0: -12.2, y1: 3, ancho: 6 } as const;

/** El waq'ollo: toda la cabeza tejida a punto, con los ojos y la boca calados y su bordado alrededor. */
const waqollo = (l: Lienzo) => {
  const pol = caraDe(ROSTRO);
  l.pinta('Waq’ollo', LANA, curva(pol.map((p) => p)));
  l.pinta('Waq’ollo, sombra', LANA_SOMBRA, par((s) => curva(sim([[4.4, -10.6], [6, -6], [5.4, -0.4], [3.4, 2.4], [4.4, -1.6], [4.9, -6.2]], s))));
  // el punto: hileras de uves de arriba abajo en toda la cara
  const uves: string[] = [];
  for (let y = -11.6; y < 2.6; y += 0.7) for (let x = -5.8 + (Math.round(y / 0.7) % 2 ? 0.34 : 0); x < 5.8; x += 0.68) if (dentro(pol, x, y) && dentro(pol, x, y + 0.4)) uves.push(`M${n(x - 0.24)} ${n(y)}l0.24 0.3l0.24 -0.3`);
  l.raya('Waq’ollo, punto', LANA_SOMBRA, 0.1, ...uves);
  // bordado: una greca de rombos que baja por las mejillas, una línea en zigzag sobre las cejas y la nariz en punto atrás
  const zig = (x0: number, x1: number, y: number, h: number) => `M${n(x0)} ${n(y)}` + Array.from({ length: Math.round((x1 - x0) / 0.5) }, (_, i) => `l0.5 ${i % 2 ? h : -h}`).join('');
  l.raya('Waq’ollo, bordado negro', NEGRO, 0.26, zig(-4.6, -0.6, -8.9, 0.45), zig(0.6, 4.6, -8.9, 0.45));
  l.pinta('Waq’ollo, bordado', ROJO, ...[-1, 1].flatMap((s) => [-5, -3.4, -1.8].map((y) => `M${n(s * 4.35)} ${n(y - 0.6)}l0.55 0.6l-0.55 0.6l-0.55 -0.6Z`)));
  // la cruz del caporal, bordada en la frente
  l.pinta('Waq’ollo, cruz', ROJO, 'M-0.45 -11.5h0.9v1.4h1.4v0.9h-1.4v1.6h-0.9v-1.6h-1.4v-0.9h1.4Z');
  l.raya('Waq’ollo, cadeneta', NEGRO, 0.16, 'M-0.45 -11.5h0.9v1.4h1.4v0.9h-1.4v1.6h-0.9v-1.6h-1.4v-0.9h1.4Z');
  // ojos calados: la abertura oscura y el ojal bordado en rojo, con puntadas negras alrededor
  l.pinta('Waq’ollo, ojos', NEGRO, par((s) => curva(sim([[1.3, -6.5], [2.4, -7.15], [3.6, -6.5], [2.4, -6.05]], s))));
  l.raya('Waq’ollo, ojales', ROJO, 0.42, par((s) => curva(sim([[1.1, -6.5], [2.4, -7.4], [3.8, -6.5], [2.4, -5.8], [1.1, -6.5]], s), true)));
  // por fuera del ojal, una segunda vuelta en cadeneta negra
  l.raya('Waq’ollo, cadeneta', NEGRO, 0.16, par((s) => curva(sim([[0.75, -6.5], [2.4, -7.75], [4.15, -6.5], [2.4, -5.45], [0.75, -6.5]], s), true)));
  // la boca: una ranura con su ojal rojo, sin labios
  l.pinta('Waq’ollo, ojos', NEGRO, curva([[-1.9, 1.95], [0, 1.78], [1.9, 1.95], [0, 2.1]]));
  l.raya('Waq’ollo, ojales', ROJO, 0.42, curva([[-2.05, 1.95], [0, 1.68], [2.05, 1.95], [0, 2.2], [-2.05, 1.95]], true));
  // la nariz larga, tejida aparte y cosida: baja del entrecejo hasta pasar la boca, con su sombra a un lado y el punto en hileras
  const NARIZ = [[-0.55, -8.2], [0.55, -8.2], [0.95, -3], [1.35, 0.4, 1], [0.2, 1.2], [-0.95, 0.5, 1], [-0.85, -3]] as const;
  l.pinta('Waq’ollo, sombra', LANA_SOMBRA, curva([[0.5, -7.6], [1.6, -2.6], [2, 0.9], [0.4, 1.7], [1.1, 0.2]]));
  l.pinta('Waq’ollo, nariz', LANA, curva(NARIZ.map(([x, y, q]) => (q ? [x, y, 1] : [x, y]) as [number, number] | [number, number, 1])));
};
/** Montera de copa baja y ala ancha, con el aqarapi: flecos de lana blanca que caen del ala como granizo, con su borla roja. */
const montera = (l: Lienzo) => {
  const ala = (x: number) => -12.2 - Math.cos((x / 12) * 1.5) * 1.7;
  l.pinta('Montera', H.granate, curva([[-12, -12.4], [0, -15.2], [12, -12.4], [11.6, -11.1], [0, -12.9], [-11.6, -11.1]]), curva([[-5.6, -14], [-5.1, -18], [0, -19.2], [5.1, -18], [5.6, -14]]));
  l.raya('Montera, galón', H.oro, 0.5, curva([[-12, -12.3], [0, -15.1], [12, -12.3]], true), curva([[-5.5, -15], [0, -16], [5.5, -15]], true), curva([[-5.3, -16.6], [0, -17.6], [5.3, -16.6]], true));
  l.raya('Montera, trencilla', H.granate, 0.14, ...Array.from({ length: 14 }, (_, i) => { const x = -4.9 + i * 0.75; return `M${n(x)} ${n(-16.55 - (25 - x * x) * 0.04)}l0.35 0.3`; }));
  l.pinta('Montera, lentejuelas', H.plata, ...[-3.6, -1.8, 0, 1.8, 3.6].map((x) => punto(x, -17 + Math.abs(x) * 0.12, 0.42)), ...[-10, -7.5, -5, 5, 7.5, 10].map((x) => punto(x, ala(x) - 0.55, 0.32)));
  // aqarapi: flecos tupidos, cada 0,7 mm, de largos que se turnan
  const flecos = Array.from({ length: 33 }, (_, i) => -11.2 + i * 0.7);
  // hilos de mostacilla blanca que terminan en borlitas de lana de colores, turnándose
  l.raya('Aqarapi', H.blanco, 0.16, ...flecos.map((x, i) => `M${n(x)} ${n(ala(x) + 0.1)}v${n(1.9 + (i % 3) * 0.55)}`));
  for (const [j, c] of [[0, ROJO], [1, H.amarillo], [2, H.verde]] as const) l.pinta(`Aqarapi, borlas ${j}`, c, ...flecos.map((x, i) => [x, i] as const).filter(([, i]) => i % 3 === j).map(([x, i]) => gota([x, ala(x) + 1.7 + (i % 3) * 0.55], [x, ala(x) + 2.9 + (i % 3) * 0.55], 0.62)));
};
/** El qepi a la espalda: un atado de manta con su nudo, que asoma sobre el hombro izquierdo y se carga con una soga que cruza el
 *  pecho; encima va echada la vicuña disecada: lomo canela, vientre y babero blancos, cuello corto, ojo de vidrio. */
const qepi = (l: Lienzo) => {
  l.pinta('Qepi', '#7e2a3a', curva([[7.4, -1.6], [9.4, -5.2], [13.6, -6], [16.6, -3.4], [16.4, 2.6], [12.6, 4.8], [8.6, 3.6]]));
  // la manta del atado: listas tejidas que siguen el bulto, y el nudo con sus dos puntas arriba
  l.raya('Qepi, listas', H.amarillo, 0.42, 'M8.2 -2.4Q12.4 -4.6 16.2 -2.2', 'M8.3 1.2Q12.6 -0.6 16.5 1.4');
  l.pinta('Qepi, nudo', '#5f1d2b', punto(9.2, -3.4, 0.8, 0.65), gota([8.6, -3.2], [7.3, -2.4], 0.7), gota([9.8, -3.2], [11.2, -2.6], 0.7));
  // la vicuña echada a lo largo del atado, la cabeza hacia afuera y las patas recogidas
  const V = '#b77a3f', V_LUZ = '#f1e6d2', V_SOMBRA = '#7d5530';
  l.pinta('Vicuña', V, curva([[9.6, -5.4], [11.2, -7.2], [14, -7.4], [15.6, -6.9], [16.2, -8.6], [16.8, -10], [18.2, -10.4], [19.2, -9.7], [18.9, -9.2], [18, -9], [17.5, -7.4], [17, -5.6], [15.2, -5], [12, -5], [10.4, -4.6]]));
  l.pinta('Vicuña, orejas', V, gota([17.2, -10], [16.8, -11.6], 0.55, -0.2), gota([17.7, -10.1], [17.8, -11.7], 0.55, 0.2));
  l.pinta('Vicuña, pecho', V_LUZ, curva([[11, -5.1], [14.5, -5.2], [16.6, -5.7], [17.2, -7.6], [17.6, -8.9], [18.3, -9.1], [17.7, -7.2], [17.1, -5.3], [15, -4.7], [11.6, -4.7]]));
  l.pinta('Vicuña, sombra', V_SOMBRA, gota([12.6, -4.9], [11.2, -3.9], 0.7), gota([15.2, -4.9], [14.2, -3.8], 0.7), punto(19.05, -9.55, 0.18), punto(17.95, -9.75, 0.24));
};

export default danza({
  id: 'qhapaq-qolla', nombre: 'Qhapaq Qolla', orden: 2, que: 'Arrieros del Qollao', fondo: 1,
  dibujo: (l) => {
    qepi(l);
    traje(l, { ropa: NEGRO, sombra: '#000000', pecho: (l) => {
      // la lliclla tejida sobre los hombros, con sus franjas de pallay
      l.pinta('Lliclla', H.granate, curva([[-14, 4.4], [0, 2.2], [14, 4.4], [16.6, 9.2], [0, 6.2], [-16.6, 9.2]]));
      for (const [d, c] of [[0, H.amarillo], [1, H.verde], [2, H.amarillo]] as const) l.raya(`Lliclla, pallay ${c === H.verde ? 'verde' : 'amarillo'}`, c, 0.32, curva([[-14.6, 5.6 + d * 0.95], [0, 3.1 + d * 0.95], [14.6, 5.6 + d * 0.95]], true));
      l.pinta('Lliclla, rombos', H.blanco, ...[-9, -6, -3, 0, 3, 6, 9].map((x) => { const y = 4.1 + (x * x) / 82 + 0.95; return `M${n(x)} ${n(y - 0.42)}l0.42 0.42l-0.42 0.42l-0.42 -0.42Z`; }));
      // la soga del qepi, que cruza el pecho en diagonal
      l.raya('Qepi, soga', '#8c6a44', 0.4, 'M8.8 2.6Q0 5.6 -9.6 12.8');
      // la chalina al cuello, con una punta que cae por delante
      l.pinta('Chalina', LANA, curva([[-4.8, 2], [0, 3.4], [4.8, 2], [5.2, 3.6], [0, 5.4], [-5.2, 3.6]]), curva([[-2.6, 4.4], [-4.6, 3.8], [-5.6, 11.6, 1], [-3.2, 12, 1]]));
      l.raya('Chalina, listas', ROJO, 0.32, 'M-5 7.2L-2.8 7.6', 'M-5.2 8.8L-3 9.2');
      l.pinta('Chalina, fleco', LANA, ...Array.from({ length: 4 }, (_, i) => `M${n(-5.4 + i * 0.6)} ${n(11.7 + i * 0.1)}h0.3v1.2h-0.3Z`));
    } });
    waqollo(l);
    montera(l);
    // el chicote wichu wichu: mango de madera con argollas, la trenza de cuero que sube y se curva, y la presilla a la muñeca
    l.pinta('Chicote', '#6d4127', `M-15.2 12.6L-14.2 12.8L-16.4 2.4L-17.4 2.6Z`);
    l.pinta('Chicote, argollas', H.plata, 'M-16.9 4.2l1 -0.2l0.12 0.55l-1 0.2Z', 'M-17.2 2.7l1 -0.2l0.12 0.55l-1 0.2Z');
    l.pinta('Chicote, trenza', '#4a2b1a', pincelada([[-17, 2.4, 0.7], [-18.1, -2, 0.6], [-16.6, -6.4, 0.48], [-17.5, -10.6, 0.32], [-16.7, -13.2, 0.1]]));
    l.raya('Chicote, trenza, cruces', '#8a5a36', 0.13, ...Array.from({ length: 16 }, (_, i) => { const t = i / 15, y = 2 - t * 14.4, x = -17.2 - Math.sin(t * 5.2) * 0.75; return `M${n(x - 0.28)} ${n(y + 0.2)}l0.56 -0.3`; }));
    l.pinta('Chicote, trenza', '#4a2b1a', pincelada([[-15.6, 11.6, 0.26], [-13.7, 11, 0.26], [-13.7, 9.5, 0.26], [-15.2, 9.4, 0.26]]));
    puno(l, -16.6, 6.2, H.piel, 'Manos', -1);
  },
});
