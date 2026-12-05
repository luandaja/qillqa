// Todas las plantillas de fábrica. Cada archivo de estilo exporta un arreglo; aquí se juntan.
import type { ShapeId } from '../config';
import { uid, type Design } from '../model';
import type { Template } from './kit';

const files = import.meta.glob<{ default: Template[] }>('./sets/*.ts', { eager: true });

export const TEMPLATES: Template[] = Object.keys(files).sort().flatMap((k) => files[k].default);

/** Diseño nuevo a partir de una plantilla de fábrica o de una guardada. */
export function fromTemplate(t: Template | Design, shape: ShapeId): Design {
  const made = 'make' in t
    ? { ...t.make(shape), shape }
    : structuredClone({ bg: t.bg, layers: t.layers, shape: t.shape, ...(t.frame ? { frame: t.frame } : {}) });
  made.layers.forEach((l) => (l.id = uid()));
  return { id: uid(), name: t.name, qty: 1, updated: Date.now(), ...made };
}

export type { Template };
