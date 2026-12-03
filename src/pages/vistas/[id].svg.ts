// Vistas previas estáticas (texto en curvas) que la galería usa como máscara de color.
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { previewDesign } from '../../lib/design-files';

export const getStaticPaths: GetStaticPaths = async () =>
  (await getCollection('designs')).map((d) => ({ params: { id: d.id }, props: { svg: d.data.svg } }));

export const GET: APIRoute = ({ props }) =>
  new Response(previewDesign(props.svg as string), { headers: { 'Content-Type': 'image/svg+xml' } });
