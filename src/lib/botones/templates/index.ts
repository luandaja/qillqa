// Todas las plantillas de fábrica: una por archivo en ./<carpeta>/<id>.ts y en proyectos/plantillas/<colección>/<id>.ts
// (los _*.ts son ayudantes de la carpeta). Se ordenan por carpeta y por `order`. El escalado y la compatibilidad viven en ./engine.
import type { AnyTemplate } from './kit';

type Files = Record<string, { default: AnyTemplate }>;
const own: Files = import.meta.glob(['./*/*.ts', '!./*/_*.ts'], { eager: true });
const projects: Files = import.meta.glob(['../../proyectos/plantillas/*/*.ts', '!../../proyectos/plantillas/*/_*.ts'], { eager: true });

const folderOf = (k: string) => k.split('/').at(-2)!;
const sorted = (files: Files) => Object.keys(files)
  .map((k) => ({ k, t: files[k].default }))
  .sort((a, b) => folderOf(a.k).localeCompare(folderOf(b.k)) || (a.t.order ?? 0) - (b.t.order ?? 0) || a.k.localeCompare(b.k))
  .map(({ t }) => t);

export const TEMPLATES: AnyTemplate[] = [...sorted(own), ...sorted(projects)];

export * from './engine';
