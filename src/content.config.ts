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
    support: z.string(),
    date: z.coerce.date(),
    order: z.number().default(0),
    layers: z.array(z.object({ id: z.string(), label: z.string(), meaning: z.string() })),
    tips: z.array(z.string()).default([]),
  }),
});

export const collections = { designs };
