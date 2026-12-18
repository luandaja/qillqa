// Las plantillas de fábrica fuera de Vite (tests y herramientas): mismo orden que templates/index.ts.
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { AnyTemplate } from '../src/lib/botones/templates/kit';

const TEMPLATE_DIRS = ['../src/lib/botones/templates', '../src/lib/proyectos/plantillas'].map((d) => join(import.meta.dirname, d));

/** Todas, o solo las de los archivos o carpetas pedidos. Sin `privadas`, las mismas que salen en el sitio. */
export async function loadTemplates(only: string[] = [], { privadas = true } = {}): Promise<AnyTemplate[]> {
  return (await Promise.all(TEMPLATE_DIRS.map((d) => loadFrom(d, only, privadas)))).flat();
}

/** `make` da siempre lo mismo para la misma medida (lo cuida plantillas-personalizables.test.ts): se arma una vez y se entrega una copia. */
const once = <A, R>(make: (arg: A) => R) => {
  const had = new Map<string, R>();
  return (arg: A): R => { const key = JSON.stringify(arg); if (!had.has(key)) had.set(key, make(arg)); return structuredClone(had.get(key)!); };
};
const eachOnce = (makers: object) => Object.fromEntries(Object.entries(makers).map(([k, make]) => [k, once(make)]));
const remembered = new WeakMap<AnyTemplate, AnyTemplate>();
/** Las mismas plantillas, para recorrerlas muchas veces en los tests: cada una se arma una sola vez por medida de referencia. */
export async function loadRemembered(only: string[] = []): Promise<AnyTemplate[]> {
  return (await loadTemplates(only)).map((t) => {
    if (!remembered.has(t)) remembered.set(t, { ...t, make: once(t.make as (arg: unknown) => unknown), ...('variants' in t && t.variants ? { variants: eachOnce(t.variants) } : {}), ...('vias' in t && t.vias ? { vias: eachOnce(t.vias) } : {}) } as AnyTemplate);
    return remembered.get(t)!;
  });
}
async function loadFrom(dir: string, only: string[], privadas: boolean): Promise<AnyTemplate[]> {
  const folders = readdirSync(dir).filter((f) => statSync(join(dir, f)).isDirectory()).sort();
  const files = folders.flatMap((f) => readdirSync(join(dir, f)).filter((x) => x.endsWith('.ts') && !x.startsWith('_') && (privadas || !x.startsWith('privada-'))).map((x) => join(dir, f, x)));
  const picked = only.length ? files.filter((p) => only.some((o) => p.includes(o))) : files;
  const all = await Promise.all(picked.map(async (p) => ({ p, folder: p.split('/').at(-2)!, t: ((await import(pathToFileURL(p).href)) as { default: AnyTemplate }).default })));
  return all.sort((a, b) => a.folder.localeCompare(b.folder) || (a.t.order ?? 0) - (b.t.order ?? 0) || a.p.localeCompare(b.p)).map((x) => x.t);
}
