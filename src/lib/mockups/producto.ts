// El diseño de un producto, visto en el producto. Carga cada escena una sola vez y solo cuando se pide.
import { baseOf, paint, type Design, type Sources } from '../botones/model';
import { areaOf, extent, shapeOf } from '../productos/superficies';
import { compose, sceneSize, type Scene } from './escena';

type Layers = Record<string, CanvasImageSource>;
interface Loaded { scene: Scene; layers: Layers; /** Las capas ya achicadas, por ancho: achicarlas es lo que más cuesta. */ sized: Map<number, Layers> }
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
/** Anchos que se guardan por escena: la miniatura y la vista grande. */
const KEEP = 2;
function layersAt({ scene, layers, sized }: Loaded, width: number): Layers {
  let got = sized.get(width);
  if (!got) {
    const [w, h] = sceneSize(scene, width);
    got = Object.fromEntries(Object.entries(layers).map(([name, img]) => {
      const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), ctx = c.getContext('2d')!;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, w, h);
      return [name, c];
    }));
  }
  // la recién usada va al final; sale la más vieja
  sized.delete(width);
  sized.set(width, got);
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

/** `d` puesto en su producto, a `width` px. */
export async function onProduct(d: Design, width: number, src: Sources): Promise<HTMLCanvasElement> {
  const area = areaOf(d.shape);
  if (!area) throw new Error('un botón no tiene escena');
  const loaded = await sceneFor(area.size.scene[area.zoneId]), px = Math.round(width);
  return compose({ scene: loaded.scene, layers: layersAt(loaded, px), base: baseOf(d), zone: area.zone, ref: area.size.ref, design: flat(d, px * SHARP, src) }, px);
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
