// Las plantillas de fábrica fuera de Vite (tests y herramientas): mismo orden que templates/index.ts.
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Template } from '../src/lib/botones/templates/kit';

export const TEMPLATE_DIR = join(import.meta.dirname, '../src/lib/botones/templates');

/** Todas, o solo las de los archivos o carpetas pedidos. */
export async function loadTemplates(only: string[] = []): Promise<Template[]> {
  const folders = readdirSync(TEMPLATE_DIR).filter((f) => statSync(join(TEMPLATE_DIR, f)).isDirectory()).sort();
  const files = folders.flatMap((f) => readdirSync(join(TEMPLATE_DIR, f)).filter((x) => x.endsWith('.ts') && !x.startsWith('_')).map((x) => join(TEMPLATE_DIR, f, x)));
  const picked = only.length ? files.filter((p) => only.some((o) => p.includes(o))) : files;
  const all = await Promise.all(picked.map(async (p) => ({ p, folder: p.split('/').at(-2)!, t: ((await import(pathToFileURL(p).href)) as { default: Template }).default })));
  return all.sort((a, b) => a.folder.localeCompare(b.folder) || (a.t.order ?? 0) - (b.t.order ?? 0) || a.p.localeCompare(b.p)).map((x) => x.t);
}
