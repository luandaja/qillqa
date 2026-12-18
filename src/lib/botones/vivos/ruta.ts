// El dato vivo «ruta»: qué dibuja, qué textos da y cómo se lee de vuelta lo que llega de afuera.
import type { ShapeLayer } from '../model';
import type { Calculada, DatosRuta, Lugar, VivoRuta } from './tipos';
import type { Tipo } from './registro';
import { trazar, type Trazar } from './trazado';

const mm = (l: ShapeLayer, minimo: number): Trazar => ({ w: l.w, h: l.h, grosor: Math.max(l.stroke, 0.1), minimo, puntas: l.vivo?.tipo === 'ruta' && l.vivo.puntas });
export const trazoDe = (l: ShapeLayer, v: VivoRuta, minimo: number) => trazar(v.datos, v.dibujo, mm(l, minimo));

/** Lo que se puede escribir en un texto: `{origen}`, `{destino}`, `{km}`, `{altura}`. Sin valor: no se sabe. */
export function valoresRuta(d: DatosRuta): Record<string, string | undefined> {
  const c = d.modo === 'calculada' ? d.calculada : undefined, num = (v?: number) => (v === undefined ? undefined : String(v).replace('.', ','));
  return c ? { origen: c.de.name, destino: c.a.name, km: num(c.km), altura: num(c.altura) } : { origen: d.de.name || undefined, destino: d.a.name || undefined, km: num(d.km), altura: num(d.altura) };
}

/** Un número corto que cambia si cambia la lista. */
const huella = (v: readonly number[] = []) => v.reduce((h, x) => (Math.imul(h, 31) + x) | 0, v.length).toString(36);

export const RUTA: Tipo<VivoRuta> = {
  firma(l, v) {
    const c = v.datos.modo === 'calculada' ? v.datos.calculada : undefined, r = (x: number) => x.toPrecision(2);
    return [v.dibujo, v.puntas ? 'p' : '', c ? `${huella(c.planta)}.${huella(c.perfil)}` : 'generica', r(l.w / l.h), r(l.w / Math.max(l.stroke, 0.1))].join('|');
  },
  dibujar(l, v, minimo) { l.drawing = { d: trazoDe(l, v, minimo).d, box: [l.w, l.h] }; },
  valores: (v) => valoresRuta(v.datos),
  clave: (v) => v.clave,
  limpiar(x, { num, str, obj }) {
    const datos = obj(x.datos);
    if (!datos || !/^[\w-]{1,40}$/.test(str(x.clave, 40))) return;
    return { tipo: 'ruta', clave: str(x.clave, 40), dibujo: x.dibujo === 'perfil' ? 'perfil' : 'planta', ...(x.puntas === true ? { puntas: true } : {}), datos: datosDe(datos, { num, str, obj }) };
  },
};

type Lee = Parameters<Tipo<VivoRuta>['limpiar']>[1];
function datosDe(x: Record<string, unknown>, lee: Lee): DatosRuta {
  const c = calculadaDe(lee.obj(x.calculada), lee), km = lee.num(x.km, 0, 50_000), altura = lee.num(x.altura, -500, 9000);
  return {
    modo: x.modo === 'calculada' && c ? 'calculada' : 'generica', de: { name: lee.str(lee.obj(x.de)?.name, 80) }, a: { name: lee.str(lee.obj(x.a)?.name, 80) },
    ...(km !== undefined ? { km } : {}), ...(altura !== undefined ? { altura } : {}), ...(c ? { calculada: c } : {}),
  };
}
function calculadaDe(x: Record<string, unknown> | undefined, { num, str, obj }: Lee): Calculada | undefined {
  const list = (v: unknown, max: number, lo: number, hi: number) => (Array.isArray(v) && v.length <= max && v.every((n) => num(n, lo, hi) === n) ? (v as number[]) : undefined);
  const place = (v: unknown): Lugar | undefined => {
    const o = obj(v), lat = num(o?.lat, -90, 90), lon = num(o?.lon, -180, 180);
    return o && { name: str(o.name, 80), ...(lat !== undefined && lon !== undefined ? { lat, lon } : {}) };
  };
  const de = place(x?.de), a = place(x?.a), km = num(x?.km, 0, 50_000), altura = num(x?.altura, -500, 9000), planta = list(x?.planta, 800, -10, 1010), perfil = list(x?.perfil, 400, -500, 9000);
  if (!de || !a || km === undefined || !planta || planta.length < 4 || planta.length % 2) return;
  // un camino tiene al menos dos puntos distintos
  if (!planta.some((v, i) => v !== planta[i % 2])) return;
  return { de, a, km, planta, ...(altura !== undefined ? { altura } : {}), ...(perfil && perfil.length > 1 ? { perfil } : {}) };
}
