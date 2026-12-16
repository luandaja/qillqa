// Puno, fauna: la rana gigante del Titicaca (Telmatobius culeus), vista desde arriba. Respira por la piel y por eso le sobra en
// pliegues: acá cada pliegue es un cordón acolchado. Cuatro dedos sueltos adelante; atrás, cinco unidos por membrana.
import { bg } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { HILO as H, TELA, achica, aro, cierra, cordoncillo, giro, hebras, hileras, huso, lentejuelas, puntos, raso, tendido, union, type Tira } from './_bordado';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const IZQ: Nodo[] = [[0, -19], [-5.4, -17.4], [-8.2, -12.6], [-7.6, -8], [-9.4, -2], [-8.6, 5], [-4.8, 10.6], [0, 12.6]], DER = IZQ.map(([x, y]): Nodo => [-x, y]);
const ambos = (t: readonly Tira[]): Tira[] => t.flatMap((a) => [a, { ...a, eje: a.eje.map(([x, y, q]): Nodo => q ? [-x, y, 1] : [-x, y]) }]);
const espejo = (p: readonly Pt[][]) => p.flatMap((l) => [l, l.map(([x, y]): Pt => [-x, y])]);
const TOBILLO: Pt = [10.4, 12], DEDOS: Pt[] = [[19.6, -1], [21.8, 3.2], [21.6, 7.6], [19.2, 11.2], [15.6, 13.4]];
const membrana: Pt[] = [TOBILLO, ...DEDOS.flatMap((d, i): Pt[] => { const s = DEDOS[i + 1]; return s ? [d, [TOBILLO[0] + ((d[0] + s[0]) / 2 - TOBILLO[0]) * 0.86, TOBILLO[1] + ((d[1] + s[1]) / 2 - TOBILLO[1]) * 0.86]] : [d]; })];
const rayas = DEDOS.slice(1).flatMap((d, i) => [0.25, 0.5, 0.75].map((f): Pt[] => { const a = DEDOS[i], g = 0.96 - 0.2 * Math.sin(Math.PI * f); return [TOBILLO, [TOBILLO[0] + (a[0] + (d[0] - a[0]) * f - TOBILLO[0]) * g, TOBILLO[1] + (a[1] + (d[1] - a[1]) * f - TOBILLO[1]) * g]]; }));
const DEDO = espejo([...DEDOS.map((d): Pt[] => [TOBILLO, d]), ...([[10.8, -18], [13.6, -19.6], [16.8, -19], [19.2, -16]] as Pt[]).map((d): Pt[] => [[14.6, -12.8], d])]);
const VERDE = ['#0c4a2c', H.verde, '#8fe0a0'] as const, MUSGO = ['#3c5210', H.lima, '#eef7a8'] as const;

export default enRedondo({ order: 15, id: 'lug-puno-rana', name: 'Puno, la rana del Titicaca', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: TELA.noche }), layers: [
    ...achica([
      ...tendido('Membranas', [...membrana], rayas, ['#0d5b64', H.turquesa, ''], 0.5), ...tendido('Otra membrana', membrana.map(([x, y]): Pt => [-x, y]), rayas.map((l) => l.map(([x, y]): Pt => [-x, y])), ['#0d5b64', H.turquesa, ''], 0.5),
      ...cordoncillo('Dedos', DEDO, 1.15, [...MUSGO]).slice(0, 2), ...hebras('Dedos, brillo', MUSGO[2], 0.34, DEDO, 0.7),
      ...raso('Patas', ambos([{ eje: [[4.4, 9.4], [9.4, 6.8], [14, 1.4]], w: (t) => 5.4 - 1.6 * t }, { eje: [[14.4, 0.8], [12.6, 6.6], [10.2, 12.4]], w: huso(3.8, 0.2, 0.3) }, { eje: [[6.6, -7.4], [11, -5.4], [14.6, -6.2]], w: huso(4, 0.1, 0.2) }, { eje: [[14.4, -5], [15.2, -8.8], [14.6, -12.8]], w: huso(3.2, 0.2, 0.2) }]), [...VERDE], 2, 0.65),
      ...tendido('Cuerpo', cierra(IZQ, DER), hileras(IZQ, DER, 17, 2), [...VERDE], 0.82, 1.2),
      ...raso('Pliegues', ambos([{ eje: [[-6.6, -10], [-7, -3], [-6.4, 4], [-2.6, 9.6]], w: huso(1.5) }, { eje: [[-9, -6.4], [-10.4, -0.6], [-9.2, 6], [-5.4, 10.8]], w: huso(1.8) }]), [...MUSGO], 7, 0.57),
      ...lentejuelas('Motas', [[0, -5.4], [-2.6, -2.2], [2.6, -2.2], [0, 0.8], [-2.8, 3.8], [2.8, 3.8], [0, 6.8]], 1.7, H.oro, '#0c4a2c', '#ffffff'),
      ...cordoncillo('Contorno', [contorno([...IZQ, ...[...DER].reverse().slice(1)], true, 4)], 0.8),
      ...hebras('Ojos', H.bronce, 4.6, espejo([[[4.6, -14], [4.65, -14]]])), ...puntos('Iris', H.oro, 4, [[-4.6, -14], [4.6, -14]]), ...puntos('Perlas del ojo', H.perla, 0.75, [-4.6, 4.6].flatMap((x) => aro(x, -14, 1.5, 10))), ...puntos('Pupilas', '#14060c', 1.9, [[-4.6, -14], [4.6, -14]]), ...puntos('Luz del ojo', '#ffffff', 0.55, [[-5, -14.4], [4.2, -14.4]]),
      ...puntos('Narinas', '#0c4a2c', 0.6, [[-1.1, -17.2], [1.1, -17.2]]),
      ...hebras('Burbujas', H.plata, 0.5, [giro(-20.2, -5.6, 1.5, 12), giro(-19.2, -9.6, 0.75, 8), giro(20.4, -8, 1.1, 9)]),
    ], 0.8, 0, -1.6),
    ...union(),
    ...pie('Rana del Titicaca', H.luz, { entra: 2.6 }),
  ] }) });
