// Letra «para plumón» en el editor: un texto como cualquier otro (se escribe, se mueve, se curva, se achica a su ancho),
// pero en vez de una fuente de contorno usa una de un solo trazo de `letras/`. Lo que se ve en el lienzo y lo que baja a
// Design Space salen de aquí mismo, así que no pueden diferir. Sin lienzo ni navegador.
import { letraDe, mayusculas, type Fuente } from './fuente';
import { caja } from './geometria';
import { FUENTES, type IdFuente } from './letras';
import type { Punto, Trazo } from './tipos';

/** Las fuentes de un trazo se guardan en la capa como `plumon:<id>`: no chocan con ninguna familia de verdad. */
export const PREFIJO = 'plumon:';
export const LETRAS_PLUMON: readonly { family: string; label: string; fuente: IdFuente }[] = [
  { family: 'plumon:hershey-script', label: 'Cursiva de un trazo', fuente: 'hershey-script' },
  { family: 'plumon:rotulo', label: 'Rótulo técnico', fuente: 'rotulo' },
];
export const fuenteDe = (font: string): Fuente | undefined =>
  font.startsWith(PREFIJO) && Object.hasOwn(FUENTES, font.slice(PREFIJO.length)) ? FUENTES[font.slice(PREFIJO.length) as IdFuente] : undefined;
export const esDePlumon = (font: string) => Boolean(fuenteDe(font));

/** Alto de la mayúscula frente al tamaño de la letra (como en las fuentes del editor), y el renglón (igual que `LINE`). */
export const MAYUSCULA = 0.7;
const RENGLON = 1.08;
/** Radio de la curva: el mismo que usa el editor (`CURVE_K` en `botones/model`). */
export const CURVE_K = 2000;

/** Lo que importa de una capa de texto. */
export interface TextoPlumon { text: string; font: string; size: number; spacing: number; curve: number; corner?: number; align?: string; maxW?: number }

const lineas = (l: TextoPlumon, f: Fuente) => (f.soloMayusculas ? mayusculas(l.text) : l.text).split('\n');

/** Ancho de cada letra en mm, con el espaciado después (como `letterSpacing`). */
export function anchosDe(l: TextoPlumon, linea: string, f = fuenteDe(l.font)!): { ch: string; w: number }[] {
  const k = (l.size * MAYUSCULA) / f.mayuscula, extra = f.espaciado ?? 0;
  if (f.soloMayusculas) linea = mayusculas(linea);
  return Array.from(linea).map((ch) => ({ ch, w: (ch === ' ' ? f.espacio : (letraDe(f, ch)?.avance ?? 0) + extra) * k + l.spacing }));
}
const anchoDe = (l: TextoPlumon, linea: string, f: Fuente) => Math.max(0, anchosDe(l, linea, f).reduce((s, c) => s + c.w, 0) - l.spacing);

/** Con `maxW`, la letra se achica hasta caber (como `fitted` en el editor). */
export function ajustado<T extends TextoPlumon>(l: T): T {
  const f = fuenteDe(l.font);
  if (!f || !l.maxW) return l;
  const w = Math.max(0.1, ...lineas(l, f).map((t) => anchoDe(l, t, f))), k = l.maxW / w;
  return k >= 1 ? l : { ...l, size: l.size * k, spacing: l.spacing * k };
}

export interface TextoTrazado {
  /** En mm, con el origen donde el editor pone la capa (su x, y) y sin girar. */
  trazos: Trazo[];
  ancho: number; alto: number;
  /** Centro de la caja respecto del origen (el texto alineado a un lado o en curva no está centrado). */
  cx: number; cy: number;
  /** Letras que la fuente no tiene. */
  faltan: string[];
}

/** El texto de una capa en trazos de un solo pase. Recto, alineado o en curva, como lo pinta el editor. */
export function trazosDeTexto(raw: TextoPlumon): TextoTrazado {
  const f = fuenteDe(raw.font);
  if (!f) return { trazos: [], ancho: 0, alto: 0, cx: 0, cy: 0, faltan: [] };
  const l = ajustado(raw), cap = l.size * MAYUSCULA, k = cap / f.mayuscula, paso = l.size * RENGLON;
  const ls = lineas(l, f), H = ls.length * paso, faltan = new Set<string>(), trazos: Trazo[] = [];
  const letra = (ch: string) => {
    const g = letraDe(f, ch);
    if (!g || g.falta) faltan.add(ch);
    return g;
  };
  // una letra con su centro abajo-al-medio en el origen: el avance a lo ancho y la mayúscula centrada en el renglón
  const pon = (ch: string, x: number, y: number, giro = 0) => {
    const g = letra(ch);
    if (!g) return;
    const c = Math.cos(giro), s = Math.sin(giro), dx = (-g.avance * k) / 2;
    for (const t of g.trazos) trazos.push(t.map(([u, v]): Punto => { const a = dx + u * k, b = cap / 2 + v * k; return [x + a * c - b * s, y + a * s + b * c]; }));
  };
  const lado = !l.curve && (l.align === 'left' || l.align === 'right') ? l.align : undefined;
  let ancho = 0;
  ls.forEach((t, i) => {
    const yo = -H / 2 + (i + 0.5) * paso, cs = anchosDe(l, t, f), total = Math.max(0, cs.reduce((s, c) => s + c.w, 0) - l.spacing);
    ancho = Math.max(ancho, total);
    if (!l.curve) {
      let x = lado === 'left' ? 0 : lado === 'right' ? -total : -total / 2;
      const desde = trazos.length;
      for (const { ch, w } of cs) { if (ch !== ' ') pon(ch, x + (w - l.spacing) / 2, yo); x += w; }
      // las letras de un trazo llevan el aire a un lado: el renglón se alinea por la tinta, no por los avances
      if (trazos.length > desde) {
        const [x0, , x1] = caja(trazos.slice(desde)), dx = lado === 'left' ? -x0 : lado === 'right' ? -x1 : -(x0 + x1) / 2;
        for (let j = desde; j < trazos.length; j++) trazos[j] = trazos[j].map(([a, b]): Punto => [a + dx, b]);
      }
      return;
    }
    // en curva, cada letra va sobre el arco como en `arcPlaces` del editor
    const R = CURVE_K / l.curve, r = R - yo;
    let s = -total / 2 + (l.corner ?? 0);
    for (const { ch, w } of cs) {
      const mid = s + (w - l.spacing) / 2;
      s += w;
      if (ch === ' ') continue;
      const a = l.corner === undefined ? mid / r : Math.max(-Math.PI / 4, Math.min(Math.PI / 4, mid / r)), recto = mid - a * r;
      pon(ch, r * Math.sin(a) + recto * Math.cos(a), R - r * Math.cos(a) + recto * Math.sin(a), a);
    }
  });
  if (l.curve && trazos.length) {
    const [x0, y0, x1, y1] = caja(trazos);
    return { trazos, ancho: x1 - x0, alto: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, faltan: [...faltan] };
  }
  return { trazos, ancho, alto: H, cx: lado === 'left' ? ancho / 2 : lado === 'right' ? -ancho / 2 : 0, cy: 0, faltan: [...faltan] };
}
