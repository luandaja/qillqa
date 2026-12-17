// Venecia: el vidrio de Murano. No el soplado con brillos de vitrina, sino las dos maneras de armar dibujos con cañas de vidrio de color:
// la murrina (la caña se corta en rodajas y el dibujo está en el corte) y la filigrana (la caña va a lo largo, como hilo blanco). Lo leído:
//   · Rosa Barovier Mentasti, «"La foggia de l'antiquità". Vetri del Rinascimento veneziano», en Il dono di Altino, Edizioni Ca' Foscari,
//     2019, pp. 327–348: las canne a «rosette» tienen «un motivo di stelle o fiori concentrici di differenti colori»; macizas, se cortan y
//     se funden en la pared del vaso; huecas, se tallan como perlas. Los «paternostri a rosete» entran como «lavori trovadi nuovamente» en
//     la Mariegola de los vidrieros en 1482, y en 1496 llenan el almacén de Giovanni y Marietta Barovier. Que Marietta la inventara es una
//     hipótesis de Luigi Zecchin, «ancora oggi in attesa di conferme»: no se afirma. Sabellico, historiador oficial de la República, alaba a
//     Murano por meter en una esferita «omnium florum genera». La filigrana a retortoli («a facete con retortoli a fil») la patentan en 1527
//     Filippo y Bernardo Cattani, los Serena, y luego la adoptan todas las buenas vidrierías de Murano;
//   · Museo del Vetro di Murano (Fondazione Musei Civici), salas «From mosaic glass to millefiori: murrine» y «Venetian beads»: la caña de
//     millefiori se arma con capas concéntricas, se estira y se corta en rodajas; por dentro era tradicionalmente en estrella, hecha en moldes.
//     La rosetta (chevron) son cañas «de varias capas de colores, como las murrine»;
//   · UNESCO, «Art of glass beads» (Italia y Francia, Patrimonio Inmaterial, 2020): las perlas «da canna», de caña hueca cortada, como
//     identidad colectiva de quienes las hacen. Junto con lo de arriba, es lo que sostiene la murrina como lenguaje de Venecia;
//   · Wikipedia, «Chevron bead» (solo para la forma): el molde tiene de 5 a 15 puntas y la clásica, 12; casi todas, en rojo, azul y blanco;
//   · Courtauld Gallery, copa O.1966.GP.179: la filigrana son cañas de lattimo puestas en ranuras sobre una mesa, que levanta una burbuja de
//     vidrio que rueda encima.
// Las fuentes académicas sobre el vidrio de Murano en el turismo (tesis de Ca' Foscari e IUAV) no se pudieron abrir: no se citan.
// No se encontró el nombre de cada color en un catálogo de Murano: los de abajo son los colores de la rosetta y del vidrio en pasta.
// Reglas, para que las cuatro piezas salgan de la misma mano:
//   · todo es vidrio en pasta, de color plano: ni brillo, ni reflejo blanco, ni sombra. El vidrio se dice con la murrina y la filigrana;
//   · la línea es la «camisa»: la capa de afuera de la caña, de ancho parejo (0,45 mm), de lattimo sobre vidrio oscuro y de noche sobre el claro;
//   · las masas grandes llevan un corazón más claro o más oscuro, una capa adentro de la otra, como el corte de una caña;
//   · el ojo es una murrina: anillos uno dentro de otro, del borde al centro. Las flores y los adornos, también: millefiori de 5 o 6 pétalos;
//   · el agua, el pelo de una hoja o un borde se hacen con hilos de lattimo (filigrana), nunca con rayado de sombra;
//   · el fondo es un solo vidrio de color, y la rosetta, que es lo más veneciano de todo, va en la unión.
import type { Layer } from '../../../botones/model';
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { azar, type Pt } from './_dibujo';
import { disco, mueve, pila } from './_mate';
import { alrededor, contornoFoto, foto, frase, type Pieza } from './_marco';

/** Vidrios en pasta. La noche es la del zócalo en las diez piezas. */
export const VETRO = {
  notte: '#18204d', cobalto: '#2747a6', acquamare: '#55b4c0', rubino: '#b4173e', ametista: '#5a2272', viola: '#9a5bb0', smeraldo: '#1f7d55',
  oliva: '#62803a', salvia: '#9db57a', giallo: '#f3bd2e', paglia: '#f5e2a8', ambra: '#c9832c', rame: '#7f3f1c', rosa: '#e8a39d',
  fume: '#98a3b3', nero: '#15121a', lattimo: '#f8f3e8',
} as const;
const V = VETRO;

export const cierra = (f: readonly Pt[]): Pt[] => [...f, f[0]];
export const caja = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Estrella de `n` puntas, como sale del molde de la rosetta. */
export const stella = (x: number, y: number, R: number, r: number, n: number, g = -90): Pt[] => Array.from({ length: n * 2 }, (_, i): Pt => { const a = ((g + (i * 180) / n) * Math.PI) / 180, q = i % 2 ? r : R; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });
/** Cuadrifolio: cuatro lóbulos, el calado gótico. */
export const lobi = (x: number, y: number, r: number, n = 4, g = 45): Pt[] => Array.from({ length: 48 }, (_, i): Pt => { const t = (i / 48) * 6.2832, q = r * (0.72 + 0.28 * Math.abs(Math.cos((n / 2) * (t - (g * Math.PI) / 180)))); return [x + Math.cos(t) * q, y + Math.sin(t) * q]; });
const dentro = ([x, y]: Pt, f: readonly Pt[]) => { let d = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j]; if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) d = !d; } return d; };
/** Lo de una línea que cae dentro de `f`, en tramos. */
export const taglia = (linea: readonly Pt[], f: readonly Pt[]): Pt[][] => { const out: Pt[][] = []; let t: Pt[] | null = null;
  for (let i = 0; i < linea.length; i++) { const a = linea[i], b = linea[i + 1] ?? a, k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.25));
    for (let j = 0; j < (i === linea.length - 1 ? 1 : k); j++) { const p: Pt = [a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]; if (dentro(p, f)) (t ??= (out.push([]), out[out.length - 1])).push(p); else t = null; } }
  return out.filter((x) => x.length > 2); };
/** Hilo de filigrana: una onda suave de lado a lado. */
export const onda = (y: number, x0: number, x1: number, alto: number, paso: number, fase = 0): Pt[] => Array.from({ length: Math.ceil((x1 - x0) / 0.5) + 1 }, (_, i): Pt => { const x = x0 + i * 0.5; return [x, y + Math.sin(((x - x0) / paso) * 6.2832 + fase) * alto]; });

/** El horno: cada figura se echa con su estilo y las que no se pisan se juntan en una capa. */
/** `talla` achica todo el dibujo hacia (cx, cy), sin tocar el grosor de las líneas. */
export const forno = (semilla = 1, talla = 1, cx = 0, cy = 0) => {
  const l = pila(talla, cx, cy), r = azar(semilla);
  const f = {
    r, capas: () => l.capas(),
    /** Vidrio de un color, sin camisa. */
    pasta: (name: string, color: string, ...fs: (readonly Pt[])[]) => { l.pon(name, { fill: color }, ...fs); return f; },
    /** Vidrio con su camisa de otro color. */
    camisa: (name: string, color: string, borde: string, w: number, ...fs: (readonly Pt[])[]) => { l.pon(name, { fill: color, linea: borde, w }, ...fs); return f; },
    /** Hilo de lattimo o de color. */
    filo: (name: string, color: string, w: number, ...fs: (readonly Pt[])[]) => { l.pon(name, { linea: color, w }, ...fs); return f; },
    /** Rodaja de murrina: capas de afuera hacia adentro; `n` puntas si la capa es estrella, 0 si es lisa. */
    murrina: (name: string, x: number, y: number, capas: readonly (readonly [color: string, R: number, r?: number, n?: number])[], g = -90) => {
      for (const [color, R, q, n] of capas) l.pon(name, { fill: color }, n ? stella(x, y, R, q ?? R * 0.8, n, g) : disco(x, y, R, Math.max(14, Math.round(R * 9))));
      return f; },
    /** Millefiori: un disco con `n` pétalos redondos alrededor de un corazón. */
    fiore: (name: string, x: number, y: number, R: number, c: { fondo: string; petalo: string; cuore: string; borde?: string }, n = 6, g = -90) => {
      if (c.borde) l.pon(name, { fill: c.borde }, disco(x, y, R + 0.32, 20));
      l.pon(name, { fill: c.fondo }, disco(x, y, R, 20));
      // chica, los pétalos son una sola estrella redondeada; grande, uno por uno
      l.pon(`${name}, pétalos`, { fill: c.petalo }, ...(R < 1.5 ? [Array.from({ length: n * 6 }, (_, i): Pt => { const u = (i / (n * 6)) * 6.2832, a = u + (g * Math.PI) / 180, q = R * (0.28 + 0.6 * Math.abs(Math.cos((n * u) / 2))); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; })]
        : Array.from({ length: n }, (_, i) => { const a = ((g + (i * 360) / n) * Math.PI) / 180; return disco(x + Math.cos(a) * R * 0.55, y + Math.sin(a) * R * 0.55, R * 0.32, 10); })));
      l.pon(`${name}, corazón`, { fill: c.cuore }, disco(x, y, R * 0.24, 10));
      return f; },
  };
  return f;
};
type Forno = ReturnType<typeof forno>;

/** La rosetta de 12 puntas: azul, blanco y rojo, con su camisa negra y el centro blanco. */
export const rosetta = (o: Forno, name: string, x: number, y: number, R: number) => o.murrina(name, x, y, [[V.nero, R + 0.6], [V.cobalto, R], [V.lattimo, R * 0.9, R * 0.66, 12], [V.rubino, R * 0.68, R * 0.42, 12], [V.lattimo, R * 0.22]]);
/** El ojo: la murrina de un iris, con su anillo y la niña. */
export const occhio = (o: Forno, name: string, x: number, y: number, R: number, iris: string, anello: string) => o.murrina(name, x, y, [[anello, R], [iris, R * 0.72], [V.nero, R * 0.34]]);

// ---- letras: caña de lattimo con alma de color, de puntas redondas
const P = (...p: Pt[]) => p;
const C = (w: number) => Array.from({ length: 15 }, (_, i): Pt => { const a = ((-50 - (i / 14) * 260) * Math.PI) / 180; return [w * 0.68 + Math.cos(a) * w * 0.68, 0.5 + Math.sin(a) * 0.5]; });
const L: Record<string, { w: number; t: Pt[][] }> = {
  V: { w: 0.74, t: [P([0, 0], [0.37, 1], [0.74, 0])] }, E: { w: 0.56, t: [P([0.56, 0], [0, 0], [0, 1], [0.56, 1]), P([0, 0.5], [0.46, 0.5])] },
  N: { w: 0.7, t: [P([0, 1], [0, 0], [0.7, 1], [0.7, 0])] }, C: { w: 0.7, t: [C(0.7).map(([x, y]): Pt => [x * 1.03, y])] }, I: { w: 0, t: [P([0, 0], [0, 1])] },
  A: { w: 0.78, t: [P([0, 1], [0.39, 0], [0.78, 1]), P([0.17, 0.64], [0.61, 0.64])] },
};
export const letras = (s: string, cx: number, y: number, h: number, aire: number): Pt[][] => {
  const ancho = [...s].reduce((a, c) => a + L[c].w * h + aire, -aire), out: Pt[][] = []; let x = cx - ancho / 2;
  for (const c of s) { const g = L[c]; out.push(...g.t.map((t) => t.map(([a, b]): Pt => [x + a * h, y + b * h]))); x += g.w * h + aire; }
  return out;
};

/** Lo que se repite igual en las diez piezas de Venecia para que encajen en cualquier orden: el zócalo de vidrio noche con su hilo torcido
 *  (el paso, 2,5 mm, entra justo en los 50), el nombre a la misma altura, media rosetta en cada costado y, arriba y abajo, medio
 *  trío de millefiori: la otra mitad está en la pieza vecina. */
export const UNION_Y = -1;
export const union = (): Layer[] => {
  const o = forno(1), lados = [-25, 25];
  for (const x of lados) rosetta(o, 'Murrina de unión', x, UNION_Y, 5.3);
  o.pasta('Zócalo', V.notte, caja(-29, 12.4, 29, 29));
  o.filo('Zócalo, filo', V.lattimo, 0.5, [[-29, 12.75], [0, 12.76], [29, 12.75]]);
  o.filo('Zócalo, hilo torcido', V.giallo, 0.32, onda(14.15, -30, 30, 0.42, 2.5)); o.filo('Zócalo, hilo torcido blanco', V.lattimo, 0.32, onda(14.15, -30, 30, 0.42, 2.5, Math.PI));
  for (const y of lados) for (const x of [-5, 0, 5]) o.fiore('Millefiori de unión', x, y, 2.1, { fondo: V.rubino, petalo: V.lattimo, cuore: V.giallo, borde: V.nero }, 6);
  const t = letras('VENECIA', 0, 15.95, 4.1, 1.55); o.filo(NOMBRE, V.lattimo, 1.25, ...t); o.filo(`${NOMBRE}, alma`, V.rubino, 0.36, ...t);
  // en su lugar, una hilera de millefiori, ocho por pieza: el corte pasa entre dos
  const b = forno(1);
  for (let i = 0; i < 10; i++) b.fiore(FRANJA, -28.125 + i * 6.25, 18, 2.2, { fondo: V.giallo, petalo: V.lattimo, cuore: V.rubino, borde: V.nero }, 5);
  return [...o.capas(), ...b.capas().map((x) => ({ ...x, hidden: true }))];
};

/** La foto con marco: una hilera de millefiori, una flor cada 2,5 mm, que sigue en la otra mitad. */
export const conFoto = (p: Pieza): Made => {
  const marco = forno(1), filo = forno(1);
  for (const { x, y } of alrededor(p, 2.45)) marco.fiore('Marco', x, y, 1.08, { fondo: V.rubino, petalo: V.lattimo, cuore: V.giallo }, 5);
  filo.filo('Marco, filo', V.lattimo, 0.5, ...contornoFoto(p, 0.3)); filo.filo('Marco, filo de afuera', V.giallo, 0.4, ...contornoFoto(p, 4.3));
  return { bg: bg({ a: V.notte }), layers: [...marco.capas(), ...union(), ...filo.capas(), foto(p), ...frase(p, V.lattimo, V.notte)] };
};

/** Solo el título: VENE / CIA, en cañas gruesas de tres capas, lattimo, rubí y un alma amarilla. */
export const titulo = (): Made => {
  const o = forno(31), t = [...letras('VENE', 0, -17.6, 9.6, 2.7), ...letras('CIA', 0, -4.6, 10.4, 3.4)];
  o.filo(TITULO, V.lattimo, 3.2, ...t); o.filo(`${TITULO}, rubí`, V.rubino, 2.1, ...t); o.filo(`${TITULO}, alma`, V.giallo, 0.55, ...t);
  return { bg: bg({ a: V.cobalto }), layers: [...o.capas(), ...conTitulo(union())] };
};

export { mueve };
