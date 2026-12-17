// Una figura del editor en puntos, sin lienzo: hace de `CanvasRenderingContext2D` para `figurePath` y anota cada
// movimiento. Así lo que dibuja el plumón es la misma figura que se ve, también en las pruebas (Node no tiene canvas).
import type { Punto, Trazo } from './tipos';

type M = [number, number, number, number, number, number];
const TAU = Math.PI * 2;

export class Grabadora {
  readonly trazos: Trazo[] = [];
  private actual: Trazo = [];
  private m: M = [1, 0, 0, 1, 0, 0];
  private pila: M[] = [];
  /** Puntos por vuelta en los arcos. */
  constructor(private readonly finura = 96) {}

  private p(x: number, y: number): Punto { const [a, b, c, d, e, f] = this.m; return [a * x + c * y + e, b * x + d * y + f]; }
  private suelta() { if (this.actual.length > 1) this.trazos.push(this.actual); this.actual = []; }
  /** El último punto en coordenadas de la figura (antes de la transformación). */
  private local: Punto = [0, 0];

  save() { this.pila.push([...this.m]); }
  restore() { this.m = this.pila.pop() ?? [1, 0, 0, 1, 0, 0]; }
  scale(x: number, y: number) { const [a, b, c, d, e, f] = this.m; this.m = [a * x, b * x, c * y, d * y, e, f]; }
  translate(x: number, y: number) { const [a, b, c, d, e, f] = this.m; this.m = [a, b, c, d, a * x + c * y + e, b * x + d * y + f]; }
  rotate(t: number) { const [a, b, c, d, e, f] = this.m, co = Math.cos(t), si = Math.sin(t); this.m = [a * co + c * si, b * co + d * si, c * co - a * si, d * co - b * si, e, f]; }

  beginPath() { this.suelta(); }
  moveTo(x: number, y: number) { this.suelta(); this.actual = [this.p(x, y)]; this.local = [x, y]; }
  lineTo(x: number, y: number) { if (!this.actual.length) return this.moveTo(x, y); this.actual.push(this.p(x, y)); this.local = [x, y]; }
  closePath() {
    const a = this.actual[0];
    if (a && this.actual.length > 1) { this.actual.push(a); this.suelta(); }
  }
  bezierCurveTo(x1: number, y1: number, x2: number, y2: number, x: number, y: number) {
    const [x0, y0] = this.local, n = 16;
    for (let i = 1; i <= n; i++) {
      const t = i / n, u = 1 - t;
      this.lineTo(u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y);
    }
  }
  quadraticCurveTo(x1: number, y1: number, x: number, y: number) {
    const [x0, y0] = this.local, n = 12;
    for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t; this.lineTo(u * u * x0 + 2 * u * t * x1 + t * t * x, u * u * y0 + 2 * u * t * y1 + t * t * y); }
  }
  ellipse(cx: number, cy: number, rx: number, ry: number, giro: number, a0: number, a1: number, contra = false) {
    let da = a1 - a0;
    if (!contra) da = da >= TAU ? TAU : ((da % TAU) + TAU) % TAU;
    else da = -da >= TAU ? -TAU : -((((a0 - a1) % TAU) + TAU) % TAU);
    const n = Math.max(2, Math.ceil((Math.abs(da) / TAU) * this.finura)), co = Math.cos(giro), si = Math.sin(giro);
    for (let i = 0; i <= n; i++) {
      const a = a0 + (da * i) / n, ex = rx * Math.cos(a), ey = ry * Math.sin(a), x = cx + ex * co - ey * si, y = cy + ex * si + ey * co;
      if (i === 0 && !this.actual.length) this.moveTo(x, y);
      else this.lineTo(x, y);
    }
  }
  arc(cx: number, cy: number, r: number, a0: number, a1: number, contra = false) { this.ellipse(cx, cy, r, r, 0, a0, a1, contra); }
  rect(x: number, y: number, w: number, h: number) { this.moveTo(x, y); this.lineTo(x + w, y); this.lineTo(x + w, y + h); this.lineTo(x, y + h); this.closePath(); }
  roundRect(x: number, y: number, w: number, h: number, radio: number | number[] = 0) {
    const r = Math.max(0, Math.min(Array.isArray(radio) ? radio[0] ?? 0 : radio, w / 2, h / 2));
    if (!r) return this.rect(x, y, w, h);
    this.moveTo(x + r, y);
    this.lineTo(x + w - r, y); this.arc(x + w - r, y + r, r, -Math.PI / 2, 0);
    this.lineTo(x + w, y + h - r); this.arc(x + w - r, y + h - r, r, 0, Math.PI / 2);
    this.lineTo(x + r, y + h); this.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
    this.lineTo(x, y + r); this.arc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
    this.closePath();
  }
  /** Lo anotado, con el último trazo si quedó abierto. */
  fin(): Trazo[] { this.suelta(); return this.trazos; }
  // lo que `figurePath` no usa para el contorno, pero un contexto tiene
  fill() {}
  stroke() {}
}
