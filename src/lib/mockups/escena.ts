// Pone un diseño sobre el render de un producto. Las capas y la malla salen de generadores/mockups (contrato en su README):
// fondo → [color del producto + diseño deformado] × sombra + brillo → fijo.
import type { Size, Zone } from '../productos/catalogo';
import { warp, type Mesh } from './malla';

export interface Scene extends Mesh {
  capas: string[];
  size: [w: number, h: number];
  /** Mallas de otras partes (el parachoques). */
  mallas?: Record<string, Mesh>;
}
export interface Shot {
  scene: Scene;
  /** Las capas ya cargadas. */
  layers: Record<string, CanvasImageSource>;
  /** Color del producto. */
  base: string;
  zone: Zone;
  ref: Size['ref'];
  /** El diseño de la zona, sin fondo. */
  design: HTMLCanvasElement;
}

const canvas = (w: number, h: number) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const ctxOf = (c: HTMLCanvasElement) => { const x = c.getContext('2d')!; x.imageSmoothingQuality = 'high'; return x; };

export const sceneSize = (scene: Scene, width: number) => [Math.round(width), Math.round((width * scene.size[1]) / scene.size[0])] as const;

/** Compone la escena a `width` px de ancho. */
export function compose({ scene, layers, base, zone, ref, design }: Shot, width: number): HTMLCanvasElement {
  const [w, h] = sceneSize(scene, width);
  const put = (c: CanvasRenderingContext2D, name: string, mode: GlobalCompositeOperation = 'source-over') => {
    if (!layers[name]) return;
    c.globalCompositeOperation = mode;
    c.drawImage(layers[name], 0, 0, w, h);
    c.globalCompositeOperation = 'source-over';
  };

  const group = canvas(w, h), g = ctxOf(group);
  put(g, 'tinte');
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'source-over';
  const worn = wear(scene, zone, ref, design, w, h);
  put(ctxOf(worn), layers.zona ? 'zona' : 'tinte', 'destination-in');
  g.drawImage(worn, 0, 0);

  // sombra y brillo solo donde hay producto o diseño
  const silhouette = canvas(w, h);
  ctxOf(silhouette).drawImage(group, 0, 0);
  put(g, 'sombra', 'multiply');
  put(g, 'brillo', 'screen');
  g.globalCompositeOperation = 'destination-in';
  g.drawImage(silhouette, 0, 0);

  const out = canvas(w, h), o = ctxOf(out);
  put(o, 'fondo');
  o.drawImage(group, 0, 0);
  put(o, 'fijo');
  return out;
}

/** El diseño llevado a la superficie: de mm del área a píxeles de la escena. */
function wear(scene: Scene, zone: Zone, ref: Size['ref'], design: HTMLCanvasElement, w: number, h: number) {
  const key = zone.mesh ?? 'main', mesh = key === 'main' ? scene : scene.mallas?.[key];
  if (!mesh) throw new Error(`la escena no tiene la malla ${key}`);
  const unit = ref[key], a = (-(zone.rot ?? 0) * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
  const uv = (u: number, v: number): [number, number] => {
    const x = u * unit - zone.x, y = v * unit - zone.y;
    return [(x * cos - y * sin) / zone.w + 0.5, (x * sin + y * cos) / zone.h + 0.5];
  };
  return warp(design, mesh, uv, [w / scene.size[0], h / scene.size[1]], canvas(w, h));
}
