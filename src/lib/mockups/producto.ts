// El diseño de un producto, visto en el producto. Carga cada escena una sola vez y solo cuando se pide.
import { baseOf, paint, type Design, type Sources } from '../botones/model';
import { areaOf, extent, shapeOf, type Area } from '../productos/superficies';
import { closeUp, compose, viewSize, whole, type Scene, type View } from './escena';

type Layers = Record<string, CanvasImageSource>;
interface Loaded { scene: Scene; layers: Layers; /** Las capas ya achicadas, por ancho y encuadre: achicarlas es lo que más cuesta. */ sized: Map<string, Layers> }
const scenes = import.meta.glob<Scene>('./escenas/*.json', { import: 'default' });
const loaded = new Map<string, Promise<Loaded>>();

async function load(id: string): Promise<Loaded> {
  const scene = await scenes[`./escenas/${id}.json`]();
  const image = async (name: string) => {
    const res = await fetch(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}mockups/${id}/${name}.webp`);
    if (!res.ok) throw new Error(`falta la capa ${id}/${name}`);
    // y no img.decode(): en una pestaña de fondo no termina nunca
    const img = await createImageBitmap(await res.blob());
    return [name, img] as const;
  };
  return { scene, layers: Object.fromEntries(await Promise.all(scene.capas.map(image))), sized: new Map() };
}
/** Los que se guardan por escena: la vista grande y las miniaturas de sus zonas. */
const KEEP = 5;
function layersAt({ scene, layers, sized }: Loaded, width: number, view: View): Layers {
  const key = [width, view.x, view.y, view.w].map(Math.round).join();
  let got = sized.get(key);
  if (!got) {
    const [w, h] = viewSize(view, width);
    got = Object.fromEntries(Object.entries(layers).map(([name, img]) => {
      const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), ctx = c.getContext('2d')!;
      ctx.imageSmoothingQuality = 'high';
      const k = (img as ImageBitmap).width / scene.size[0];
      ctx.drawImage(img, view.x * k, view.y * k, view.w * k, view.h * k, 0, 0, w, h);
      return [name, c];
    }));
  }
  // la recién usada va al final; sale la más vieja
  sized.delete(key);
  sized.set(key, got);
  if (sized.size > KEEP) sized.delete(sized.keys().next().value!);
  return got;
}
function sceneFor(id: string) {
  let job = loaded.get(id);
  if (!job) {
    loaded.set(id, (job = load(id)));
    // sin conexión: se podrá reintentar
    job.catch(() => loaded.delete(id));
  }
  return job;
}

/** ¿Hay render para esta superficie? (Los botones no: se ven tal cual en el lienzo.) */
export const hasScene = (d: Pick<Design, 'shape'>) => { const a = areaOf(d.shape); return Boolean(a && scenes[`./escenas/${a.size.scene[a.zoneId]}.json`]); };

/** Píxeles del diseño por píxel de la vista: de sobra para que la malla no lo ablande. */
const SHARP = 1.2;

/** Donde el diseño es chico frente al producto, la miniatura se acerca: cuánto se ve alrededor, en veces su tamaño. */
const airOf = ({ product, zoneId }: Area, crop: Crop) => (crop === 'whole' ? 0 : product.id === 'auto' ? 1.3 : zoneId === 'pecho' ? 2.4 : crop === 'place' ? 0 : ({ polo: 1.26, tomatodo: 1.5, gorro: 1.6 } as Record<string, number>)[product.id] ?? 0);

/**
 * Cuánto se ve. `place`: el producto, y más de cerca si el diseño es chico. `close`: el diseño, para que en una miniatura se lea. `tight`: solo lo estampado,
 * parado, para una fila de personas con el mismo producto, donde importa qué cambia de una a otra.
 */
export type Crop = 'whole' | 'place' | 'close' | 'tight';

/** `d` puesto en su producto, a `width` px. */
export async function onProduct(d: Design, width: number, src: Sources, crop: Crop = 'whole'): Promise<HTMLCanvasElement> {
  const area = areaOf(d.shape);
  if (!area) throw new Error('un botón no tiene escena');
  const loaded = await sceneFor(area.size.scene[area.zoneId]), px = Math.round(width);
  const air = airOf(area, crop);
  const view = crop === 'tight' ? closeUp(loaded.scene, area.zone, area.size.ref, 1.16, 0.8) : air ? closeUp(loaded.scene, area.zone, area.size.ref, air, crop === 'close' ? 1 : undefined) : whole(loaded.scene);
  return compose({ scene: loaded.scene, layers: layersAt(loaded, px, view), view, base: baseOf(d), zone: area.zone, ref: area.size.ref, design: flat(d, px * SHARP, src) }, px);
}

/** Solo las capas del diseño, recortadas a su área y sin fondo. `px` = lado largo. */
export function flat(d: Design, px: number, src: Sources) {
  const sh = shapeOf(d.shape), [w, h] = extent(sh), k = px / Math.max(w, h);
  const c = Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(w * k)), height: Math.max(1, Math.round(h * k)) });
  const ctx = c.getContext('2d')!;
  ctx.translate(((w - sh.side) / 2) * k, ((h - sh.side) / 2) * k);
  paint(ctx, d, k, src);
  return c;
}
