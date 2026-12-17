// Letras de un solo trazo: el plumón pasa una vez por cada línea de la letra, sin contorno doble.
// Una fuente es un mapa de glifos (`d` de SVG con y hacia arriba, como las fuentes SVG) y unas medidas.
// Otra fuente nueva es un archivo en `letras/` que cumpla `Fuente` y una línea en `letras/index.ts`.
import { caja, mover, simplificar, suavizar, trazosDe } from './geometria';
import type { Punto, Trazo } from './tipos';

export interface Glifo { avance: number; d: string }

export interface Fuente {
  id: string;
  nombre: string;
  /** Alto de una mayúscula, en las unidades de la fuente. */
  mayuscula: number;
  /** Distancia entre renglones, en las mismas unidades. */
  renglon: number;
  /** Espacio extra entre letras (unidades). Las cursivas se tocan: 0. */
  espaciado?: number;
  /** Ancho del espacio. */
  espacio: number;
  /** Las letras Hershey son polilíneas de una cuadrícula gruesa: se suavizan. */
  suave?: boolean;
  /** Si falta la minúscula, se usa la mayúscula (letra técnica). */
  soloMayusculas?: boolean;
  glifos: Record<string, Glifo>;
  /** Créditos y licencia: viajan con los datos. */
  licencia: string;
}

export interface Escrito {
  trazos: Trazo[];
  /** Ancho y alto del bloque, en mm. */
  ancho: number;
  alto: number;
  /** Letras que la fuente no tiene (se dibujó la más parecida o nada). */
  faltan: string[];
  renglones: string[];
}

export interface OpcionesEscribir {
  /** Alto de una mayúscula en mm. */
  alto: number;
  /** Ancho máximo del renglón en mm: las palabras pasan al siguiente. */
  ancho?: number;
  alinear?: 'izquierda' | 'centro' | 'derecha';
  /** Renglón en veces el de la fuente. */
  interlineado?: number;
  /** Espacio entre letras, en veces el alto de la mayúscula (0,1 = 10 %). */
  tracking?: number;
}

const cache = new WeakMap<Fuente, Map<string, { avance: number; trazos: Trazo[] }>>();

/** Glifo listo (en unidades, y hacia abajo, línea base en 0). Sin glifo: la letra sin tilde, o nada. */
function glifo(f: Fuente, c: string): { avance: number; trazos: Trazo[] } | undefined {
  let m = cache.get(f); if (!m) cache.set(f, (m = new Map()));
  if (m.has(c)) return m.get(c);
  const g = f.glifos[c] ?? (f.soloMayusculas ? f.glifos[c.toLocaleUpperCase('es')] : undefined);
  const r = g && {
    avance: g.avance,
    trazos: trazosDe(g.d).map((t) => t.map(([x, y]): Punto => [x, -y])).map((t) => (f.suave ? simplificar(suavizar(t), 0.3) : t)),
  };
  m.set(c, r);
  return r;
}

/**
 * Todo en mayúsculas menos las unidades que siguen a un número («12,5 m», «58 mm»), que en un plano van en minúscula,
 * y la α de los nombres de modelo («α7C»), que en mayúscula sería una A.
 */
export const mayusculas = (s: string) => /^\s*(?:mm|cm|m|km|kg|g|s)\s*$/.test(s) ? s :
  s.split(/(\d[\d.,]*\s?(?:mm|cm|km|kg|m|g|s)(?:\/(?:m|s|h))?\b|\b(?:mm|cm|km|kg)\b)/).map((p, i) => (i % 2 ? p : p.replace(/[^α]+/g, (x) => x.toLocaleUpperCase('es')))).join('');

export const sabe = (f: Fuente, c: string) => c === ' ' || !!glifo(f, c);

/** Una letra suelta (en unidades, y hacia abajo, línea base en 0): la que pide o la misma sin tilde. `falta` si no está tal cual. */
export function letraDe(f: Fuente, c: string): { avance: number; trazos: Trazo[]; falta: boolean } | undefined {
  const g = glifo(f, c) ?? glifo(f, c.normalize('NFD').replace(/\p{Diacritic}/gu, ''));
  return g && { ...g, falta: !glifo(f, c) };
}

/** Texto a trazos de un solo trazo, en mm, desde la esquina de arriba a la izquierda del bloque. */
export function escribir(texto: string, f: Fuente, { alto, ancho, alinear = 'izquierda', interlineado = 1, tracking = 0 }: OpcionesEscribir): Escrito {
  if (f.soloMayusculas) texto = mayusculas(texto);
  const k = alto / f.mayuscula, extra = (f.espaciado ?? 0) + tracking * f.mayuscula, faltan = new Set<string>();
  const letra = (c: string) => {
    if (c === ' ') return undefined;
    const g = glifo(f, c) ?? glifo(f, c.normalize('NFD').replace(/\p{Diacritic}/gu, ''));
    if (!glifo(f, c)) faltan.add(c);
    return g;
  };
  const anchoDe = (s: string) => [...s].reduce((a, c) => a + (c === ' ' ? f.espacio : (letra(c)?.avance ?? 0) + extra), 0) * k;

  // renglones: los saltos del texto y, si hay ancho, las palabras que no caben
  const renglones: string[] = [];
  for (const parrafo of texto.split(/\r?\n/)) {
    if (!ancho) { renglones.push(parrafo); continue; }
    let r = '';
    for (const p of parrafo.split(/ +/)) {
      const prueba = r ? `${r} ${p}` : p;
      if (r && anchoDe(prueba) > ancho) { renglones.push(r); r = p; } else r = prueba;
    }
    renglones.push(r);
  }

  const paso = f.renglon * interlineado * k, trazos: Trazo[] = [];
  const anchos = renglones.map(anchoDe), maximo = Math.max(0, ...anchos);
  renglones.forEach((r, i) => {
    let x = alinear === 'centro' ? (maximo - anchos[i]) / 2 : alinear === 'derecha' ? maximo - anchos[i] : 0;
    const base = alto + i * paso;
    for (const c of r) {
      if (c === ' ') { x += f.espacio * k; continue; }
      const g = letra(c); if (!g) continue;
      for (const t of g.trazos) trazos.push(t.map(([u, v]): Punto => [x + u * k, base + v * k]));
      x += (g.avance + extra) * k;
    }
  });
  return { trazos, ancho: maximo, alto: alto + (renglones.length - 1) * paso, faltan: [...faltan], renglones };
}

/** Escribe con el punto de anclaje en `[x, y]`: `ancla` dice qué punto del bloque cae ahí (la línea base del último renglón para 'base'). */
export function escribirEn(texto: string, f: Fuente, [x, y]: Punto, o: OpcionesEscribir & { ancla?: 'arriba' | 'centro' | 'base' }): Escrito {
  const e = escribir(texto, f, o), ax = o.alinear === 'centro' ? e.ancho / 2 : o.alinear === 'derecha' ? e.ancho : 0;
  const ay = o.ancla === 'centro' ? e.alto / 2 : o.ancla === 'base' ? e.alto : 0;
  return { ...e, trazos: mover(e.trazos, x - ax, y - ay) };
}

export const cajaDe = (e: Escrito) => caja(e.trazos);
