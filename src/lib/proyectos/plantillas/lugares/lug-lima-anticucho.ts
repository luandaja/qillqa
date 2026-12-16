// Lima, gastronomía: anticuchos, la comida de carretilla de la ciudad: corazón de res en palito de caña, con papa dorada y choclo.
// Servidos en un plato vidriado sobre un paño de cobalto con la flor de cuatro losetas, la manera en que se alfombraban los claustros.
import { bg, type Template } from '../../../botones/templates/kit';
import { bola, brocha, cortes, letras, llena, losetas, mueve, pano, perfil, poner, una, VIDRIO as V, type Masa } from './_azulejo';
import { pie } from './_pie';
import type { Nodo } from './_dibujo';

const PX = 0, PY = -3.8, G = -40, SG = Math.sin((G * Math.PI) / 180), CG = Math.cos((G * Math.PI) / 180);
/** `u` a lo largo del palito y `v` a través, desde el centro del plato. */
const en = (f: readonly Nodo[], u: number, v: number, g = 0, s = 1) => mueve(f, PX + CG * u - SG * v, PY + SG * u + CG * v, G + g, s);
// lonja de corazón doblada: cara de arriba y canto; cuatro distintas
const LONJA: Nodo[][] = [
  [[-3.6, -2.9], [-1, -3.6], [1.6, -3], [3.4, -3.5], [4, -1], [3.2, 1.2], [3.7, 3], [1, 3.3], [-1.4, 2.7], [-3.4, 3.2], [-3.8, 0.4]],
  [[-3.4, -3.6], [-0.6, -2.9], [2.2, -3.8], [3.8, -2], [3.4, 0.6], [3.9, 2.6], [1.8, 3.7], [-1, 3], [-3.6, 3.4], [-3.2, 0.6], [-4, -1.4]],
  [[-3.8, -2], [-2.2, -3.5], [0.8, -3.1], [3.2, -3.8], [3.8, -0.6], [3, 2], [0.8, 2.9], [-1.4, 3.7], [-3.6, 2.8], [-3.3, 0.2]],
  [[-3.2, -3.1], [0, -3.7], [2.6, -2.8], [3.9, -1.4], [3.3, 0.8], [3.4, 3.1], [0.6, 3.5], [-2, 2.8], [-3.9, 2.2], [-3.4, -0.6]]];
const PLIEGUE: Nodo[][] = [[[-2.7, 1.4], [-0.8, 0.2], [1.2, 1], [2.6, -0.6]], [[-2.4, -0.4], [-0.6, 0.9], [1.4, -0.2], [2.6, 1]], [[-2.6, 1.2], [-1, -0.4], [1, 0.4], [2.5, -1]], [[-2.4, 0.2], [-0.4, 1.2], [1, 0], [2.4, 0.6]]];
const SITIO = [-10.4, -3.4, 3.5, 10.5].flatMap((u, i) => [[u, -4.3, i], [u - 0.6, 4, (i + 2) % 4]] as const);
const PAPA: Nodo[] = [[-4.3, -0.4], [-3.2, -2.8], [0.4, -3.6], [3.6, -2.6], [4.4, 0.4], [3, 2.8], [-0.6, 3.4], [-3.6, 2.4]];
const PAPAS = [[-4.6, -11.2, 10], [4, -11, -14]] as const, CHOCLO: Nodo[] = [[-6, -2.4], [-4, -3.4], [0, -3.2], [4, -3.5], [6.2, -2.2], [6.6, 0.2], [6, 2.5], [3.6, 3.3], [0, 3.1], [-4, 3.4], [-6.2, 2.2], [-6.6, 0]];

export default { order: 1, id: 'lug-lima-anticucho', name: 'Lima, anticuchos', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const x8 = cortes(-28, 8, 7), p = pano([...una(losetas(x8, cortes(-31, 8, 6), V.cobalto), -28, -31, 16, 24, V.cobalto), ...losetas([-28, -16, -8, 0, 8, 16, 28], [17, 24.6], (i) => i > 0 && i < 5 ? V.blanco : V.cobalto), ...losetas(x8, [24.6, 28], V.cobalto)], 67);
    const corrido = [0.2, 0.16] as const, campo = { solo: (l: { y: number }) => l.y < 16.5 }, cruces = x8.flatMap((x, i) => cortes(-31, 8, 6).flatMap((y, j) => (i + j) % 2 === 0 && Math.hypot(x - PX, y - PY) > 15 && (x > -12 || y > -15) ? [[x, y] as const] : []));
    const aro = (a: number, k = 48) => Array.from({ length: k }, (_, i): Nodo => { const t = (i / k) * 6.2832; return [PX + Math.cos(t) * a, PY + Math.sin(t) * a]; });
    const lonjas = SITIO.map(([u, v, i]) => en(LONJA[i], u, v)), papas = PAPAS.map(([u, v, g]) => en(PAPA, u, v, g)), choclo = en(CHOCLO, 0.6, 11.4);
    const granos: Masa[] = [-1, 0, 1].flatMap((j) => [0, 1, 2, 3, 4].map((i) => llena(en([[-1, -0.8], [0, -0.98], [1, -0.8], [0.95, 0.8], [0, 0.95], [-1, 0.8]], 0.6 + (i - 2) * 2.42 + (j ? 0 : 0.3), 11.4 + j * 2.08), 2)));
    p.pinta('Flor de cuatro losetas', V.celeste, cruces.flatMap(([x, y]) => [0, 90, 180, 270].map((g) => poner(llena([[0.7, 0, 1], [2, -1.5], [4, -0.9], [5, 0, 1], [4, 0.9], [2, 1.5]], 3), x, y, g + 45))), campo).pinta('Corazón de la flor', V.amarillo, cruces.map(([x, y]) => bola(x, y, 1, 1, 8)), campo)
      .pinta('Plato', V.blanco, [llena(aro(19.2), 1)]).pinta('Plato, sombra', V.celeste, [perfil(aro(14.4), 0.5, 1), brocha(aro(17).slice(3, 25), 1.5, 0.1, 1)])
      .pinta('Plato, hojitas', V.verde, Array.from({ length: 24 }, (_, i) => { const t = i * 15, a = (t * Math.PI) / 180; return poner(llena([[-1.3, 0, 1], [0, -0.75], [1.3, 0, 1], [0, 0.75]], 2), PX + Math.cos(a) * 16.4, PY + Math.sin(a) * 16.4, t + 62); }))
      .pinta('Plato, filo', V.cobalto, [perfil(aro(18.5), 0.9, 1)]).pinta('Contorno del plato', V.manganeso, [perfil(aro(19.2), 0.42, 1)])
      .pinta('Papa', V.amarillo, papas.map((f) => llena(f)), { corrido }).pinta('Papa, tostado', V.ocre, PAPAS.map(([u, v, g]) => brocha(en([[-3.4, 1.2], [-1, 2.4], [2, 1.9], [3.4, 0.2]], u, v, g), 1, 0.2)))
      .pinta('Papa, luz', '#fbdf76', PAPAS.map(([u, v, g]) => brocha(en([[-2.6, -1.4], [0.2, -2.2], [2.6, -1.4]], u, v, g), 1, 0.3))).pinta('Contorno de la papa', V.manganeso, papas.map((f) => perfil(f, 0.46)))
      .pinta('Choclo', V.ocre, [llena(choclo)]).pinta('Choclo, granos', '#f9e6a4', granos).pinta('Contorno del choclo', V.manganeso, [perfil(choclo, 0.46)])
      .pinta('Palitos', V.amarillo, [-4.3, 4].map((v) => llena(en([[-22, -0.75, 1], [21, -0.55, 1], [22.6, 0.05, 1], [21, 0.65, 1], [-22, 0.8, 1]], 0, v)))).pinta('Contorno de palitos', V.manganeso, [-4.3, 4].map((v) => perfil(en([[-22, -0.75, 1], [21, -0.55, 1], [22.6, 0.05, 1], [21, 0.65, 1], [-22, 0.8, 1]], 0, v), 0.38)))
      .pinta('Corazón', V.hierro, lonjas.map((t) => llena(t)), { corrido }).pinta('Corazón, tostado', '#6b2420', SITIO.map(([u, v, i]) => llena(en([...PLIEGUE[i], [3.3, 2.2], [0.6, 3], [-3, 2.6]], u, v), 3)))
      .pinta('Corazón, adobo', V.ocre, SITIO.map(([u, v, i]) => brocha(en([[-2.4, -1.7 - (i % 2) * 0.4], [-0.4, -2.1], [1.8, -1.9 + (i % 2) * 0.3]], u, v), 0.8, 0.2)))
      .pinta('Contorno del corazón', V.manganeso, [...lonjas.map((t) => perfil(t, 0.52)), ...SITIO.map(([u, v, i]) => brocha(en(PLIEGUE[i], u, v), 0.42, 0.3))])
      .pinta('Lima', V.cobalto, letras('LIMA', [[-12, 20.8], [-4, 20.8], [4, 20.8], [12, 20.8]], 4.8));
    return { bg: bg({ a: V.junta }), layers: [...p.capas, ...pie('Anticuchos', V.blanco, { corre: 0.9, letra: { font: 'Fraunces Variable', weight: 700 } })] };
  } } satisfies Template;
