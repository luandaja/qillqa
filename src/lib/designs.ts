// Los diseños de la galería. Los de src/privados.json solo se ven con `pnpm dev`: no se publican.
import { getCollection } from 'astro:content';
import config from '../privados.json';

const PRIVATE = new Set<string>(config.privados);
export const isPrivate = (id: string) => PRIVATE.has(id);

export const designList = async () =>
  (await getCollection('designs', ({ id }) => import.meta.env.DEV || !isPrivate(id)))
    .sort((a, b) => +b.data.date - +a.data.date || a.data.title.localeCompare(b.data.title));
