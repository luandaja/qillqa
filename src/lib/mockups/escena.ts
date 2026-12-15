// Pone un diseño sobre el render de un producto. Las capas y la malla salen de generadores/mockups (contrato en su README):
// fondo → [color del producto + diseño deformado] × sombra + brillo → fijo.
import type { Size, Zone } from '../productos/catalogo';
import { warp, type Mesh } from './malla';

export interface Scene extends Mesh {
  capas: string[];
  size: [w: number, h: number];
  /** Mallas de otras partes (el parachoques). `sobre`: la capa que recorta el diseño, si no es `zona`. */
  mallas?: Record<string, Mesh & { sobre?: string }>;
}
/** Un pedazo de la escena, en sus px. */
export interface View { x: number; y: number; w: number; h: number }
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
  /** Lo que se ve; las capas ya vienen recortadas igual. Sin esto, la escena entera. */
  view: View;
}

const canvas = (w: number, h: number) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const ctxOf = (c: HTMLCanvasElement) => { const x = c.getContext('2d')!; x.imageSmoothingQuality = 'high'; return x; };

export const whole = (scene: Scene): View => ({ x: 0, y: 0, w: scene.size[0], h: scene.size[1] });
export const viewSize = (view: View, width: number) => [Math.round(width), Math.round((width * view.h) / view.w)] as const;

function meshOf(scene: Scene, zone: Zone) {
  const key = zone.mesh ?? 'main', mesh = key === 'main' ? scene : scene.mallas?.[key];
  if (!mesh) throw new Error(`la escena no tiene la malla ${key}`);
  return { key, mesh };
}

/** La escena de cerca: la zona y lo justo alrededor (`air` veces su tamaño), con la proporción de siempre o la pedida (ancho / alto). */
export function closeUp(scene: Scene, zone: Zone, ref: Size['ref'], air: number, shape?: number): View {
  const { key, mesh } = meshOf(scene, zone), [nx, ny] = mesh.grid, [u0, v0, u1, v1] = mesh.domain, unit = ref[key];
  const a = ((zone.rot ?? 0) * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
  const at = (sx: number, sy: number) => {
    const x = (sx * zone.w) / 2, y = (sy * zone.h) / 2;
    const u = (zone.x + x * cos - y * sin) / unit, v = (zone.y + x * sin + y * cos) / unit;
    const i = Math.round(((u - u0) / (u1 - u0)) * (nx - 1)), j = Math.round(((v - v0) / (v1 - v0)) * (ny - 1));
    const k = (Math.min(ny - 1, Math.max(0, j)) * nx + Math.min(nx - 1, Math.max(0, i))) * 2;
    return [mesh.points[k], mesh.points[k + 1]];
  };
  const pts = [at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)], xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const [W, H] = scene.size, left = Math.min(...xs), right = Math.max(...xs), top = Math.min(...ys), bottom = Math.max(...ys);
  const ratio = shape ?? W / H, w = Math.max((right - left) * air, (bottom - top) * air * ratio, W * 0.22);
  if (w > W * 0.85 || w / ratio > H) return whole(scene);
  const h = w / ratio, fit = (c: number, len: number, max: number) => Math.min(max - len, Math.max(0, c - len / 2));
  return { x: fit((left + right) / 2, w, W), y: fit((top + bottom) / 2, h, H), w, h };
}

/** Compone lo que se ve a `width` px de ancho. */
export function compose({ scene, layers, base, zone, ref, design, view }: Shot, width: number): HTMLCanvasElement {
  const [w, h] = viewSize(view, width);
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
  const worn = wear(scene, zone, ref, design, view, w, h);
  put(ctxOf(worn), scene.mallas?.[zone.mesh ?? '']?.sobre ?? (layers.zona ? 'zona' : 'tinte'), 'destination-in');
  g.drawImage(worn, 0, 0);

  // sombra y brillo solo donde hay producto o diseño
  const silhouette = canvas(w, h);
  ctxOf(silhouette).drawImage(group, 0, 0);
  put(g, 'sombra', 'multiply');
  put(g, 'brillo', 'screen');
  g.globalCompositeOperation = 'destination-in';
  g.drawImage(silhouette, 0, 0);

  const out = canvas(w, h), o = ctxOf(out);
  // el vinil va sobre vidrio oscuro, y así se lee igual que en la calle
  put(o, layers['fondo-polarizado'] ? 'fondo-polarizado' : 'fondo');
  o.drawImage(group, 0, 0);
  put(o, 'fijo');
  return out;
}

/** El diseño llevado a la superficie: de mm del área a píxeles de la escena. */
function wear(scene: Scene, zone: Zone, ref: Size['ref'], design: HTMLCanvasElement, view: View, w: number, h: number) {
  const { key, mesh } = meshOf(scene, zone);
  const seen = { ...mesh, points: mesh.points.map((p, i) => p - (i % 2 ? view.y : view.x)) };
  const unit = ref[key], a = (-(zone.rot ?? 0) * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
  const uv = (u: number, v: number): [number, number] => {
    const x = u * unit - zone.x, y = v * unit - zone.y;
    return [(x * cos - y * sin) / zone.w + 0.5, (x * sin + y * cos) / zone.h + 0.5];
  };
  return warp(design, seen, uv, [w / view.w, h / view.h], canvas(w, h));
}
