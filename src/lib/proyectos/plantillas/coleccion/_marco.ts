// El marco de un juego: paspartú, línea, pista, sobre de carta o greca, y adentro, si se quiere, una carretera que rodea lo del medio. Va a la misma distancia del borde en todas las piezas y su dibujo
// entra a medio paso, así que sigue de una a otra. Las esquinas de un botón son redondas: lo que cruza de una pieza a la otra va a más de 5 mm.
import type { Layer } from '../../../botones/model';
import { bg, drawing, text, type Made } from '../../../botones/templates/kit';
import { slot } from '../../../botones/templates/fotos/_comun';
import type { Ajuste, Opcion, Valores } from '../../ajustes';
import { PUESTOS, ladosDe, type Puesto } from '../../borde';
import type { Lado, Via } from '../../vias';
import { claro, dato, tierra } from '../_coleccion';
import { n, poly, type Pt } from '../_trazos';
import { MONTE, ROJA } from './_biomas';
import { ANCHOS, CRUCE, EJES, pista, type Camino } from './_pista';

/** Por dónde rodea la carretera lo del medio: siempre por el lado de adentro, así que es un recorrido en espejo. */
const RODEA: Partial<Record<Puesto, readonly [Via, Pt]>> = {
  'arr-izq': ['aba-der', [1, 1]], arr: ['izq-der', [1, 1]], 'arr-der': ['aba-der', [-1, 1]], izq: ['arr-aba', [1, 1]], der: ['arr-aba', [-1, 1]], 'aba-izq': ['aba-der', [1, -1]], aba: ['izq-der', [1, -1]], 'aba-der': ['aba-der', [-1, -1]],
};

export const MARCO: readonly Ajuste[] = [
  { id: 'marco', label: 'Marco', grupo: 'Marco', cara: true, todas: true, opciones: [{ id: 'liso', label: 'Paspartú' }, { id: 'doble', label: 'Doble filo' }, { id: 'linea', label: 'Solo la línea' }, { id: 'pista', label: 'Pista' }, { id: 'sobre', label: 'Sobre de carta' }, { id: 'greca', label: 'Escalonado' }] },
  { id: 'color', label: 'Color', grupo: 'Marco', cara: true, todas: true, si: (v) => v.marco !== 'sobre', salvo: 'el sobre de carta', opciones: [{ id: 'noche', label: 'Azul noche' }, { id: 'verde', label: 'Verde' }, { id: 'rojo', label: 'Rojo' }, { id: 'crema', label: 'Crema' }, { id: 'negro', label: 'Negro' }, { id: 'mostaza', label: 'Mostaza' }] },
  { id: 'ancho', label: 'Ancho', grupo: 'Marco', todas: true, opciones: [{ id: 'media', label: 'Medio' }, { id: 'ancha', label: 'Ancho' }, { id: 'delgada', label: 'Delgado' }] },
  { id: 'camino', label: 'Carretera alrededor del medio', grupo: 'Carretera', cara: true, todas: true, si: (v) => v.lugar === 'medio' || Boolean(RODEA[v.lugar as Puesto]), salvo: 'una pieza sola ni una sola fila o columna', opciones: [{ id: 'no', label: 'Sin carretera' }, { id: 'asfalto', label: 'Pista' }, { id: 'trocha', label: 'Trocha' }, { id: 'tren', label: 'Tren' }, { id: 'piedra', label: 'Camino inca' }] },
  { id: 'lleva', label: 'Qué lleva', grupo: 'Pieza', cara: true, opciones: [{ id: 'foto', label: 'Tu foto' }, { id: 'dato', label: 'Un dato' }] },
  { id: 'lugar', label: 'Dónde va en el juego', grupo: 'Pieza', cara: true, opciones: Object.entries(PUESTOS).map(([id, p]): Opcion => ({ id, label: p.label, ...('tipo' in p ? { tipo: p.tipo } : {}) })) },
];
const COLOR: Record<string, readonly [fondo: string, filo: string]> = { noche: [tierra, claro], verde: [MONTE, claro], rojo: ['#a83a2f', claro], crema: [claro, tierra], negro: ['#1c1b1a', claro], mostaza: ['#e0a63a', tierra] };
const ANCHO: Record<string, number> = { delgada: 0.7, media: 1, ancha: 1.35 };

const AFUERA = 32, M = 25, GIRO = 14, PASO = 6.25;
const RUEDA: readonly Lado[] = ['arr', 'der', 'aba', 'izq'];

/** Lo que queda adentro a `d` mm del borde, con la esquina redonda donde se juntan dos lados. Por los lados sin marco sigue de largo. */
function adentro(lados: readonly Lado[], d: number): string {
  const hay = (l: Lado) => lados.includes(l), x0 = hay('izq') ? -M + d : -AFUERA, x1 = hay('der') ? M - d : AFUERA, y0 = hay('arr') ? -M + d : -AFUERA, y1 = hay('aba') ? M - d : AFUERA, r = (a: Lado, b: Lado) => (hay(a) && hay(b) ? Math.max(0.6, GIRO - d) : 0);
  const a = r('arr', 'izq'), b = r('arr', 'der'), c = r('aba', 'der'), e = r('aba', 'izq'), arco = (q: number, x: number, y: number) => (q ? `A${n(q)} ${n(q)} 0 0 1 ${n(x)} ${n(y)}` : '');
  return `M${n(x0 + a)} ${n(y0)}H${n(x1 - b)}${arco(b, x1, y0 + b)}V${n(y1 - c)}${arco(c, x1 - c, y1)}H${n(x0 + e)}${arco(e, x0, y1 - e)}V${n(y0 + a)}${arco(a, x0 + a, y0)}Z`;
}
const TODO = `M${-AFUERA} ${-AFUERA}H${AFUERA}V${AFUERA}H${-AFUERA}Z`;

/** Repite un dibujo por el marco, en el sentido del reloj. `pinta` recibe el número de orden, para alternar, y da sus formas en [a lo largo, desde el borde]. */
function repetir(lados: readonly Lado[], pinta: (k: number, esquina?: boolean) => readonly (readonly Pt[])[]): string {
  const en = (i: number, s: number, d: number): Pt => ([[s, -M + d], [M - d, s], [-s, M - d], [-M + d, -s]] as const)[i];
  return RUEDA.flatMap((l, i) => {
    if (!lados.includes(l)) return [];
    const antes = lados.includes(RUEDA[(i + 3) % 4]), sigue = lados.includes(RUEDA[(i + 1) % 4]), recto = M - GIRO;
    const van = Array.from({ length: (2 * M) / PASO }, (_, j) => ({ j, s: -M + PASO * (j + 0.5) })).filter(({ s }) => (!antes || s > -recto) && (!sigue || s < recto));
    return [
      ...van.flatMap(({ j, s }) => pinta(j + i).map((p) => poly(p.map(([u, d]) => en(i, s + u, d))))),
      // en la esquina, uno solo, al medio de la curva
      ...(sigue ? pinta(i, true).map((p) => poly(p.map(([u, d]) => { const t = Math.PI / 4 + u / (GIRO - 7.5), q = GIRO - d; return en(i, recto + q * Math.sin(t), GIRO - q * Math.cos(t)); }))) : []),
    ];
  }).join('');
}

export function marcoDe(v: Valores): Made {
  const lados = ladosDe(v.lugar), [fondo, filo] = v.marco === 'sobre' ? [claro, tierra] : (COLOR[v.color] ?? COLOR.noche), w = ANCHO[v.ancho] ?? 1, layers: Layer[] = [];
  const pon = (name: string, fill: string, d: string, holes = false) => { if (d) layers.push(drawing(d, [2 * AFUERA, 2 * AFUERA], { name, fill, ...(holes ? { holes: true } : {}) })); };
  const aro = (name: string, fill: string, de: number, hasta: number) => pon(name, fill, adentro(lados, de) + adentro(lados, hasta), true), lleno = (d: number) => pon('Marco', fondo, TODO + adentro(lados, d), true);
  // con paspartú la foto va solo en lo que se ve, para que quede centrada ahí
  const suelta = v.marco === 'linea' || v.marco === 'pista', D = v.marco === 'greca' || v.marco === 'sobre' ? 6.4 + 3.6 * w : 6 + 3 * w, e = suelta ? 0 : D - 1;
  const rodea = v.camino === 'no' ? undefined : RODEA[v.lugar as Puesto], cruza = ANCHOS[v.ancho as keyof typeof ANCHOS] ?? ANCHOS.media;
  // la carretera recta también le quita sitio a la foto: termina debajo de ella
  const frena = (l: Lado) => rodea && lados.length === 1 && ({ arr: 'aba', aba: 'arr', izq: 'der', der: 'izq' } as const)[lados[0]] === l, lado = (l: Lado, s: number) => s * (lados.includes(l) ? M - e : frena(l) ? CRUCE : AFUERA);
  const de = [lado('izq', -1), lado('arr', -1), lado('der', 1), lado('aba', 1)] as const;
  if (v.lleva === 'dato') {
    // al medio de lo que queda libre entre el marco y la carretera
    const borde = suelta ? (v.marco === 'pista' ? 5 + 5.6 * w : 6.4 + 1.9 * w) : D, va = (l: Lado) => (lados.includes(l) ? M - borde : frena(l) ? CRUCE - cruza / 2 : rodea && lados.length === 2 ? 19 : M), x = (va('der') - va('izq')) / 2, y = (va('aba') - va('arr')) / 2, maxW = va('der') + va('izq') - (va('der') === M || va('izq') === M ? 8 : 5.5), letra = fondo === claro ? claro : filo === tierra ? tierra : fondo;
    layers.push(text('3 DÍAS', { name: 'Dato', font: 'Anton', size: 10.4, spacing: 0.3, color: letra, x, y: y - 2.2, maxW }), dato('de camino', { name: 'Qué es', size: 4.1, color: letra, x, y: y + 6.2, maxW }));
  } else layers.push(slot(...de));
  if (rodea) {
    const [via, [sx, sy]] = rodea, eje = EJES[via].map(([px, py]): Pt => [px * sx, py * sy]), fin = ([px, py]: Pt): Pt => (Math.abs(px) >= M ? [Math.sign(px) * AFUERA, py] : [px, Math.sign(py) * AFUERA]), a = fin(eje[0]), z = fin(eje.at(-1)!);
    // del otro lado de la carretera, el color del marco: el letrero queda en su propio campo
    const cierra: Pt[] = via === 'aba-der' ? [[sx * AFUERA, sy * AFUERA]] : via === 'izq-der' ? [[AFUERA, sy * AFUERA], [-AFUERA, sy * AFUERA]] : [[sx * AFUERA, AFUERA], [sx * AFUERA, -AFUERA]];
    pon('Adentro', fondo, poly([a, ...eje, z, ...cierra]));
    layers.push(...pista(v.camino as Camino, via, cruza, [sx, sy]));
  }
  if (lados.length) {
    if (v.marco === 'linea') { const g = 1.9 * w; aro('Filo del marco', filo, 5.2, 6.4 + g); aro('Marco', fondo, 5.8, 5.8 + g); }
    else if (v.marco === 'pista') {
      const g = 5.6 * w, c = 5 + g / 2;
      aro('Marco', fondo, 5, 5 + g);
      pon('Filo del marco', filo, [5.35, 5 + g - 0.75].map((x) => adentro(lados, x) + adentro(lados, x + 0.4)).join(''), true);
      pon('Dibujo del marco', filo, repetir(lados, () => [[[-1.55, c - 0.28 * w], [0, c - 0.28 * w], [1.55, c - 0.28 * w], [1.55, c + 0.28 * w], [0, c + 0.28 * w], [-1.55, c + 0.28 * w]]]));
    } else {
      lleno(D);
      if (v.marco === 'sobre') {
        const franja = (que: number) => repetir(lados, (k, esquina) => (k % 2 === que ? [esquina ? [[-1.3, D - 0.9], [-1.3, 5.6], [1.3, 5.6], [1.3, D - 0.9]] : [[-2.35, D - 0.9], [-0.75, 5.6], [2.35, 5.6], [0.75, D - 0.9]]] : []));
        pon('Franjas rojas', ROJA, franja(0)); pon('Franjas azules', tierra, franja(1));
      } else if (v.marco === 'greca') {
        const h = (D - 1 - 5.7) / 3;
        pon('Dibujo del marco', filo, repetir(lados, () => [[[-2.6, 5.7], [0, 5.7], [2.6, 5.7], [2.6, 5.7 + h], [1.55, 5.7 + h], [1.55, 5.7 + 2 * h], [0.55, 5.7 + 2 * h], [0.55, 5.7 + 3 * h], [-0.55, 5.7 + 3 * h], [-0.55, 5.7 + 2 * h], [-1.55, 5.7 + 2 * h], [-1.55, 5.7 + h], [-2.6, 5.7 + h]]]));
      } else {
        aro('Filo del marco', filo, D - 1.45, D - 1);
        if (v.marco === 'doble') aro('Otro filo del marco', filo, D - 3.1, D - 2.05);
      }
    }
  }
  return { bg: bg({ a: v.lleva === 'dato' ? (fondo === claro ? tierra : claro) : fondo }), layers };
}
