// Achica y corre un grupo de capas entero (dibujo y letra), sin volver a escribir sus coordenadas.
import type { Layer } from './_b';
export const escala = (ls: Layer[], k: number, dx = 0, dy = 0): Layer[] => ls.map((l) => {
  const b = { ...l, x: l.x * k + dx, y: l.y * k + dy } as any;
  if (l.type === 'shape') return { ...b, w: l.w * k, h: l.h * k, stroke: l.stroke * k };
  return l.type === 'text' ? { ...b, size: l.size * k, spacing: l.spacing * k, ...(l.maxW ? { maxW: l.maxW * k } : {}), ...(l.curve ? { curve: l.curve / k } : {}) } : b;
});
