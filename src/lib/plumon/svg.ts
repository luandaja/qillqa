// SVG para Design Space con capas separadas: dibujar (Pen), cortar (Basic Cut) y marcar (Score), en mm.
// Design Space sube todo como «Cortar»: el SVG deja cada capa lista para cambiarle la operación de un toque
// (un grupo por capa, con su nombre y su color) y cada trazo abierto escrito de ida y vuelta, para que al
// cerrarlo Design Space no agregue una raya recta del final al principio. Ver docs/v2/dibujo-con-plumon.md.
import { paralela } from './geometria';
import { PLUMONES, type Capa, type Punto, type Trazo } from './tipos';

export interface OpcionesSvg {
  titulo: string;
  /**
   * 'ida-y-vuelta' (por defecto): M a L b L c L b Z. El plumón repasa la línea y no hay raya de cierre.
   * 'abierto': M a L b L c, para programas que respetan los trazos abiertos (Inkscape, AxiDraw, LightBurn).
   */
  abiertos?: 'ida-y-vuelta' | 'abierto';
  /** Fondo de vista previa (solo para mirar; Design Space lo subiría como otra capa de corte, así que va aparte). */
  fondo?: string;
  /** Si va, todo entra en un grupo `<g id="{pieza}" data-pieza>`, como las piezas de las cartas. */
  pieza?: string;
  /** Corrección de tamaño del corte (calibración), como en `corte/svg.ts`. */
  escala?: Readonly<Punto>;
}

const n = (v: number) => String(Math.round(v * 100) / 100);
const xml = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const COLOR = { cortar: '#111111', marcar: '#8a8f98' } as const;
/**
 * Design Space separa las capas por color de relleno (lee `fill`, no `stroke` ni su grosor): cada capa de dibujo lleva
 * un color propio para llegar como su propia capa. El color del plumón se elige después, al poner «Pen».
 */
const PARA_DIBUJAR = ['#2a6f97', '#c2410c', '#7c3aed', '#15803d', '#be185d', '#a16207'];

/** Un trazo en `d`. Los cerrados (primer punto = último) se escriben con Z; los abiertos según `abiertos`. */
export function dDe(t: Trazo, abiertos: OpcionesSvg['abiertos'] = 'ida-y-vuelta'): string {
  if (t.length < 2) return '';
  const p = ([x, y]: Punto) => `${n(x)} ${n(y)}`;
  const cerrado = Math.hypot(t[0][0] - t.at(-1)![0], t[0][1] - t.at(-1)![1]) < 0.01;
  if (cerrado) return `M${t.slice(0, -1).map(p).join('L')}Z`;
  if (abiertos === 'abierto') return `M${t.map(p).join('L')}`;
  return `M${[...t, ...t.slice(1, -1).reverse()].map(p).join('L')}Z`;
}

/** Líneas que van «dobles»: la misma, corrida a un lado, para engrosar con el mismo plumón. */
const doblar = (ts: Trazo[], d: number): Trazo[] => ts.flatMap((t) => [t, paralela(t, d)]);

export function svgDesignSpace(capas: Capa[], [w, h]: readonly [number, number], { titulo, abiertos = 'ida-y-vuelta', fondo, pieza, escala = [1, 1] }: OpcionesSvg): string {
  const [kx, ky] = escala, W = w * kx, H = h * ky;
  let i = 0;
  // el corte va primero (debajo): en Design Space y en el navegador el dibujo queda encima
  capas = [...capas].sort((a, b) => +(b.operacion === 'cortar') - +(a.operacion === 'cortar'));
  const grupos = capas.filter((c) => c.trazos.length).map((c) => {
    const ts = c.doble ? doblar(c.trazos, c.doble) : c.trazos;
    const d = ts.map((t) => dDe(t.map(([x, y]): Punto => [x * kx, y * ky]), abiertos)).join('');
    const pen = c.plumon ? PLUMONES[c.plumon] : undefined;
    const color = c.operacion === 'dibujar' ? PARA_DIBUJAR[i++ % PARA_DIBUJAR.length] : COLOR[c.operacion];
    // Relleno y trazo del mismo color: Design Space toma el relleno para separar capas; los trazos de ida y vuelta no
    // encierran área, así que en un navegador se ven como líneas. El corte, cerrado, se ve lleno (como en Design Space).
    const relleno = c.operacion === 'cortar' ? `${color}" fill-opacity="0.08` : color;
    return `<g id="${xml(c.nombre)}" data-operacion="${c.operacion}"${pen ? ` data-plumon="${pen.id}"` : ''}>`
      + `<path id="${xml(c.nombre)}-trazos" d="${d}" fill="${relleno}" fill-rule="evenodd" stroke="${color}" stroke-width="${n(c.operacion === 'dibujar' ? pen?.punta ?? 0.4 : 0.25)}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${n(W)}mm" height="${n(H)}mm" viewBox="0 0 ${n(W)} ${n(H)}"><title>${xml(titulo)}</title>`
    + (fondo ? `<rect id="vista-previa" width="${n(W)}" height="${n(H)}" fill="${fondo}"/>` : '')
    + (pieza ? `<g id="${xml(pieza)}" data-pieza="${xml(pieza)}">${grupos.join('')}</g>` : grupos.join('')) + '</svg>';
}
