// Todas las plantillas de fábrica: una por archivo en ./<carpeta>/<id>.ts (los _*.ts son ayudantes de la carpeta).
// Se ordenan por carpeta y por `order`. El escalado y la compatibilidad viven en ./engine.
import type { Template } from './kit';

const files = import.meta.glob<{ default: Template }>(['./*/*.ts', '!./*/_*.ts'], { eager: true });

const folderOf = (k: string) => k.split('/')[1];
export const TEMPLATES: Template[] = Object.keys(files)
  .map((k) => ({ k, t: files[k].default }))
  .sort((a, b) => folderOf(a.k).localeCompare(folderOf(b.k)) || (a.t.order ?? 0) - (b.t.order ?? 0) || a.k.localeCompare(b.k))
  .map(({ t }) => t);

export * from './engine';
