// La pieza de un viaje, armada con lo que se elija: paisaje, qué lleva, clima, hora, camino, recorrido, estilo y letrero.
import { mix, luma } from '../../../botones/color';
import type { Layer, ShapeLayer } from '../../../botones/model';
import { bg, shape, text, type Made } from '../../../botones/templates/kit';
import { look, slot } from '../../../botones/templates/fotos/_comun';
import type { Ajuste, Valores } from '../../ajustes';
import { VIAS, type Via } from '../../vias';
import { claro, dato, tierra } from '../_coleccion';
import { ROJA, capa } from './_biomas';
import { ESPECIALES } from './_especiales';
import { NUBARRON, clima, hora, tenir, tintaDe } from './_clima';
import { BIOMAS, loma, type Bioma, type En } from './_orilla';
import { flecha, punta, tablero } from './_letrero';
import { ANCHOS, CRUCE, pista, type Camino } from './_pista';
import { CON_TUNEL, ROCAS, TUNELES } from './_tunel';
import type { Pt } from '../_trazos';

/** Las opciones. La primera de cada una es la de siempre. Agregar al final; no quitar ni cambiar un `id`. */
export const AJUSTES: readonly Ajuste[] = [
  { id: 'lleva', label: 'Qué lleva', grupo: 'Paisaje', opciones: [{ id: 'nombre', label: 'El nombre' }, { id: 'foto', label: 'Tu foto' }, { id: 'foto-nombre', label: 'Foto y nombre' }, { id: 'titulo', label: 'El título' }, { id: 'tramo', label: 'El tramo' }, { id: 'dato', label: 'Un dato' }] },
  // en cada pieza el suyo: un letrero verde en la parada que se quiera. En una foto sola no hay nada que escribir
  { id: 'letrero', label: 'Letrero', grupo: 'Paisaje', cara: true, si: (v) => v.lleva !== 'foto', salvo: 'una foto sola', opciones: [{ id: 'grande', label: 'Letra grande' }, { id: 'senal', label: 'Letrero verde' }, { id: 'flecha', label: 'Flecha verde' }] },
  { id: 'paisaje', label: 'Paisaje', grupo: 'Paisaje', cara: true, opciones: [
    { id: 'costa', label: 'Costa y mar' }, { id: 'lomas', label: 'Lomas' }, { id: 'cactus', label: 'Valle de cactus' }, { id: 'seco', label: 'Bosque seco' }, { id: 'manglar', label: 'Manglar' },
    { id: 'andenes', label: 'Andenes' }, { id: 'valle', label: 'Valle de flores' }, { id: 'quenual', label: 'Queñuales' }, { id: 'puna', label: 'Puna' }, { id: 'laguna', label: 'Laguna de altura' },
    { id: 'nevado', label: 'Nevados' }, { id: 'totoral', label: 'Totoral' }, { id: 'nubes', label: 'Bosque de nubes' }, { id: 'selva', label: 'Selva alta' }, { id: 'aguajal', label: 'Selva baja' }, { id: 'ninguno', label: 'Ninguno' },
    ...([['volcan', 'Volcán'], ['abra', 'Abra'], ['altiplano', 'Altiplano'], ['canon', 'Cañón'], ['oasis', 'Oasis y dunas'], ['nazca', 'Líneas de Nazca'], ['paracas', 'Paracas'], ['algarrobos', 'Algarrobos'], ['catarata', 'Catarata'],
      ['colgante', 'Puente colgante'], ['arco', 'Puente de arco'], ['fierro', 'Puente de fierro'], ['piedra', 'Puente de piedra'], ['soga', 'Puente de ichu']] as const).map(([id, label]) => ({ id, label, tipo: 'Especiales' })),
  ] },
  { id: 'tunel', label: 'Túnel', grupo: 'Paisaje', cara: true, si: (v) => Boolean(ROCAS[v.paisaje]), salvo: 'los puentes ni sin paisaje', opciones: [{ id: 'no', label: 'Sin túnel' }, { id: 'roca', label: 'Túnel en la roca' }, { id: 'piedra', label: 'Túnel de piedra' }, { id: 'concreto', label: 'Túnel de concreto' }] },
  { id: 'clima', label: 'Clima', grupo: 'Clima', cara: true, opciones: [
    { id: 'despejado', label: 'Despejado' }, { id: 'sol', label: 'Sol' }, { id: 'nublado', label: 'Nublado' }, { id: 'neblina', label: 'Neblina' }, { id: 'lluvia', label: 'Lluvia' }, { id: 'tormenta', label: 'Tormenta' }, { id: 'nevada', label: 'Nevada' }, { id: 'arcoiris', label: 'Arcoíris' },
  ] },
  { id: 'hora', label: 'Hora', grupo: 'Clima', opciones: [{ id: 'dia', label: 'De día' }, { id: 'atardecer', label: 'Atardecer' }, { id: 'noche', label: 'De noche' }] },
  { id: 'camino', label: 'Tipo de camino', grupo: 'Camino', cara: true, todas: true, opciones: [{ id: 'asfalto', label: 'Pista' }, { id: 'trocha', label: 'Trocha' }, { id: 'tren', label: 'Tren' }, { id: 'piedra', label: 'Camino inca' }] },
  { id: 'ancho', label: 'Ancho', grupo: 'Camino', todas: true, opciones: [{ id: 'media', label: 'Medio' }, { id: 'ancha', label: 'Ancho' }, { id: 'delgada', label: 'Delgado' }] },
  { id: 'punto', label: 'Punto de la parada', grupo: 'Camino', todas: true, opciones: [{ id: 'si', label: 'Con punto' }, { id: 'no', label: 'Sin punto' }] },
  { id: 'estilo', label: 'Colores', grupo: 'Estilo', cara: true, todas: true, opciones: [{ id: 'color', label: 'A todo color' }, { id: 'retro', label: 'Postal antigua' }, { id: 'tinta', label: 'Una tinta' }] },
];

/* ---------- estilo ---------- */

/** Pasa cada color a su lugar en una escala, de oscuro a claro: lo que se distinguía por claridad se sigue distinguiendo. */
const escala = (tonos: readonly string[]) => (c: string) => { const t = Math.min(1, Math.max(0, (luma(c) - 30) / 215)) * (tonos.length - 1), i = Math.min(tonos.length - 2, Math.floor(t)); return mix(tonos[i], tonos[i + 1], Math.round((t - i) * 8) / 8); };
const ESTILOS: Record<string, ((c: string) => string) | undefined> = { retro: escala(['#3a2a33', '#8d4a3a', '#cf8a4e', '#ecc988', '#f8efd8']), tinta: escala(['#1d2c55', '#5a6b93', '#aeb8cd', '#fbf6e9']) };

/* ---------- letrero ---------- */

const sube = (via: Via) => (VIAS[via].lados as readonly string[]).includes('arr');
const letra = (t: string, name: string, size: number, color: string, x: number, y: number, maxW: number) => text(t, { name, font: 'Anton', size, spacing: 0.3, color, x, y, maxW });
/** Lo que va en dos renglones: el grande y el chico, con el nombre de su capa. */
const DOS: Record<string, readonly [string, string, string, string] | undefined> = { titulo: ['ROAD TRIP', 'Título', 'Lima a Prusia', 'Tramo'], tramo: ['389 km', 'Distancia', 'Cusco a Puno', 'Tramo'], dato: ['3 DÍAS', 'Dato', 'de camino', 'Qué es'] };
/** El nombre del lugar y sus datos. Si el camino sube por la derecha, quedan a su izquierda. */
function letrero(v: Valores, via: Via, tinta: string, a: number): Layer[] {
  const alto = sube(via), x = alto ? -(a + 25 - CRUCE) / 2 : 0, w = alto ? 36.5 - a : 40, foto = v.lleva === 'foto-nombre', verde = v.letrero !== 'grande', apunta = v.letrero === 'flecha';
  // en la flecha, lo escrito se corre para dejar libre la punta
  const pon = (px: number, y: number, pw: number, h: number) => ({ placa: apunta ? flecha(px, y, pw, h) : tablero(px, y, pw, h), cx: px - (apunta ? punta(h) * 0.42 : 0), cw: pw - (apunta ? punta(h) * 1.05 : 0) });
  // el título; de dónde a dónde y cuánto, para un imán por tramo; o un dato cualquiera del viaje
  const par = DOS[v.lleva];
  if (par) {
    const [arriba, name, abajo, abajoName] = par, q = pon(x, -14.4, w + 2, 15.6);
    if (!verde) return [letra(arriba, name, 9.4, tinta, x, -15, w), dato(abajo, { name: abajoName, size: 3.9, color: tinta, x, y: -7.4, maxW: w })];
    return [...q.placa, letra(arriba, name, v.lleva === 'titulo' ? 8 : 7.6, claro, q.cx, -15.3, q.cw - 5), dato(abajo, { name: abajoName, size: 3.9, color: claro, x: q.cx, y: -9.8, maxW: q.cw - 5 })];
  }
  const datos = (cx: number, y: number, color: string, size: number, max: number): Layer[] => [
    dato('105 km', { name: 'Distancia', size, color, align: 'right', x: cx - 1.7, y, maxW: max }), dato('2850 m', { name: 'Altura', size, color, align: 'left', x: cx + 1.7, y, maxW: max }), shape('circle', 0.9, { name: 'Punto', x: cx, y, fill: verde || foto ? claro : ROJA }),
  ];
  if (foto) { const q = verde ? pon(apunta ? -5.6 : -7.4, -17.4, apunta ? 31 : 27, 10) : { placa: tablero(-7.4, -17.4, 27, 10, tierra, false), cx: -7.4, cw: 27 }; return [...q.placa, letra('CANTA', 'Lugar', 5.2, claro, q.cx, -17.8, q.cw - 3), ...datos(q.cx, -14.3, claro, 2.6, 10)]; }
  if (verde) { const q = pon(x, -14, apunta ? w + 2 : w, 15.4); return [...q.placa, letra('CANTA', 'Lugar', 7.8, claro, q.cx, -15.1, q.cw - 5), ...datos(q.cx, -9.6, claro, 3.3, q.cw / 2 - 3.6)]; }
  return [letra('CANTA', 'Lugar', 9.8, tinta, x, -14.8, w), ...datos(x, -7.4, tinta, 3.7, w / 2 - 3)];
}
const postes = (x: number, w: number): Layer => capa('Postes', NUBARRON, [-1, 1].map((s): Pt[] => { const p = x + s * w * 0.3; return [[p - 0.36, -8], [p + 0.36, -8], [p + 0.36, 16], [p - 0.36, 16]]; }));

/** La marca de la parada, sobre el camino. */
const marca = (via: Via, a: number): Layer[] => {
  const [x, y] = ({ 'izq-der': [0, CRUCE], 'arr-aba': [CRUCE, 0], 'izq-aba': [-2, CRUCE], 'aba-der': [18.9, 18.9], 'izq-arr': [-4, CRUCE], 'arr-der': [CRUCE, 0] } as const)[via], r = Math.max(5.6, a * 2 * 0.84);
  return [shape('circle', r, { name: 'Parada', x, y, fill: claro }), shape('circle', r * 0.64, { name: 'Parada, centro', x, y, fill: ROJA })];
};

/* ---------- la pieza ---------- */

const correr = (layers: Layer[], dy: number): Layer[] => (dy ? layers.map((l) => ({ ...l, y: l.y + dy })) : layers);
/** Cada capa con su nombre, también si un adorno repite el de otro. */
const nombres = (layers: Layer[]): Layer[] => {
  const veces = new Map<string, number>();
  return layers.map((l) => { const k = (veces.get(l.name) ?? 0) + 1; veces.set(l.name, k); return k > 1 ? { ...l, name: `${l.name} ${k}` } : l; });
};
const PAISAJES: Record<string, Bioma> = { ...BIOMAS, ...ESPECIALES };
const SUELO: readonly Pt[] = [[-15, 14.2], [0, 14.8], [14, 14.2]];

export function viaje(v: Valores, via: Via): Made {
  const b: Bioma = PAISAJES[v.paisaje] ?? BIOMAS.costa, c = clima(v.clima), h = hora(v.hora), ancho = ANCHOS[v.ancho as keyof typeof ANCHOS] ?? ANCHOS.media, a = ancho / 2;
  const foto = v.lleva.startsWith('foto'), nombre = v.lleva === 'nombre' || v.lleva === 'foto-nombre', oscuro = Boolean(c.oscuro || h.oscuro), k = foto ? 1 : 1.3;
  // un camino más ancho empuja el paisaje para arriba y lo de adelante para abajo
  const d = a - 2, tinte = (x: string) => { const y = c.tinte?.(x) ?? x; return h.tinte?.(y) ?? y; }, pinta = (l: Layer[]) => tenir(l, c.tinte || h.tinte ? tinte : undefined);
  // donde hay un túnel, él ya dice dónde es: no va la marca de la parada
  const roca = ROCAS[v.paisaje], tunel = roca && CON_TUNEL.includes(via) ? TUNELES[v.tunel] : undefined, en: En = { via, a, foto, tunel: Boolean(tunel) };
  const suelo = capa('Suelo', b.suelo, [loma((b.loma ?? SUELO).map(([x, y]): Pt => [x, y - d]), CRUCE - d)]);
  // sin paisaje quedan la foto (o el cielo) y el camino
  const pelado = v.paisaje === 'ninguno', bajo: Layer[] = pelado ? [] : [...correr([...b.borde(k, en), ...(tunel && roca ? tunel.falda(en, roca, b.suelo) : [])], -d), suelo, ...correr(b.pie(en), d * 0.45)];
  const conPostes = v.letrero !== 'grande' && !foto, px = sube(via) ? -(a + 25 - CRUCE) / 2 : 0, pw = sube(via) ? 36.5 - a : 40;
  let layers: Layer[] = [
    ...(foto ? [slot(-32, -32, 32, 32, v.estilo === 'tinta' ? { filter: look({ mode: 'duo', dark: '#1d2c55', light: '#fbf6e9' }) } : v.estilo === 'retro' ? { filter: look({ mode: 'vintage' }) } : {})] : []),
    ...(!foto && h.luces ? h.luces() : []), ...(h.oscuro && v.clima === 'sol' ? [] : (c.atras?.(foto) ?? []).map((l) => (h.oscuro ? tenir([l], (x) => mix(x, '#2b3763', 0.5))[0] : l))),
    ...pinta(foto || pelado ? [] : correr(b.fondo(en), b.fijo ? 0 : -d * 0.6)), ...(c.medio?.(foto) ?? []), ...(conPostes ? [postes(px, pw)] : []), ...pinta(bajo), ...(c.delante?.(foto) ?? []),
    ...tenir(pista(v.camino as Camino, via, ancho), h.oscuro ? (x) => mix(x, '#0f1735', x === claro ? 0.12 : 0.4) : undefined), ...pinta([...(pelado ? [] : b.encima?.(en) ?? []), ...(tunel && roca ? tunel.encima(en, roca) : [])]), ...(nombre && !tunel && v.punto !== 'no' ? marca(via, a) : []), ...(c.cae?.(foto) ?? []),
    ...(nombre || DOS[v.lleva] ? letrero(v, via, tintaDe(oscuro), a) : []),
  ];
  const cielo = c.cielo ?? b.cielo, dos = h.cielo && c.oscuro && !h.oscuro ? [mix(cielo, '#7c3a5a', 0.4), mix(cielo, '#e39a6c', 0.55)] : h.cielo?.(cielo), estilo = ESTILOS[v.estilo];
  if (estilo) layers = tenir(layers.map((l) => (l.type === 'shape' ? { ...l } as ShapeLayer : l)), (x) => estilo(x));
  const e = (x: string) => estilo?.(x) ?? x;
  return { bg: dos ? bg({ kind: 'gradient', a: e(dos[0]), b: e(dos[1]), angle: 180 }) : bg({ a: e(cielo) }), layers: nombres(layers) };
}
