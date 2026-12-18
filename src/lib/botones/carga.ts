// Cuánto cuesta pintar un diseño, a grandes rasgos y en milisegundos. Un enlace corto puede pedir un trabajo enorme (cientos de QR o de
// tejidos diminutos) y trabar la página: lo que pasa del tope no se abre. La plantilla de fábrica más pesada anda por 25.
import type { Design, Layer } from './model';

export const TRABAJO_MAX = 2000;

const TEJIDO = 5e-5, QR = 25, LETRA = 0.01, LETRA_SOMBRA = 0.08;
const tejido = (f: { kind?: string; tile?: number } | undefined, w: number, h: number) => (f?.kind === 'pattern' ? ((w * h) / Math.max(f.tile || 6, 0.1) ** 2) * TEJIDO : 0);

function trabajoDe(l: Layer): number {
  const vivo = l.vivo?.tipo === 'qr' ? QR : 0;
  if (l.type === 'text') return l.text.length * (l.shadow || l.shadowBlur ? LETRA_SOMBRA : LETRA);
  if (l.type === 'shape') return vivo + tejido(l.surface, l.w, l.h);
  return vivo + tejido(l.surface, l.w, l.w) + tejido(l.illo?.accent, l.w, l.w) + tejido(l.illo?.body, l.w, l.w);
}
export const trabajo = (d: Pick<Design, 'layers'>) => d.layers.reduce((n, l) => n + trabajoDe(l), 0);
