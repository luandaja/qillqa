import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const designs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/designs' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    svg: z.string(),
    size: z.object({ w: z.number(), h: z.number() }),
    material: z.enum(['cartulina', 'vinilo-dorado', 'vinilo-negro']),
    support: z.string().optional(),
    date: z.coerce.date(),
    layers: z.array(z.object({ id: z.string(), label: z.string(), meaning: z.string().default('') })),
    tips: z.array(z.string()).default([]),
    /** Dónde se edita ahora, en el editor: `proyecto=<id>` o `plantilla=<id>` (ver lib/proyectos). */
    editor: z.string().regex(/^(proyecto|plantilla)=[a-z0-9-]+$/).optional(),
  }),
});

export const collections = { designs };
