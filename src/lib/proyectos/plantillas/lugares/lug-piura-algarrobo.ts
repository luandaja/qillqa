// Piura, flora: el algarrobo del bosque seco (Prosopis pallida), visto en foto: copa ancha de follaje menudo, hojas en pluma, vainas largas y
// amarillas que cuelgan en racimo (de ellas sale la algarrobina) y tronco oscuro que se tuerce y se abre bajo. Es además la leña del horno de
// Chulucanas (Fujii, p. 49). En la rama, la soña (Mimus longicaudatus): ceja blanca, raya negra en el ojo, cola larga de punta clara.
// La copa son lomos de humo, uno sobre otro; las hojas, lo que se tapó.
import { bg } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { BARRO as B, bola, dentro, hilo, llena, pieza, poner, raya, rollo, trazo, union, vasija, type Curva, type Masa } from './_negativo';
import type { Nodo, Pt } from './_dibujo';
import { enRedondo } from './_redondo';

const pasos = (a: number, b: number, k: number) => Array.from({ length: k + 1 }, (_, i) => a + ((b - a) * i) / k);
/** Rama de hojas en pluma que cae por un meridiano de la copa: raquis y pares de folíolos que se angostan hacia el borde. */
const pluma = (en: Curva, u: number, v0: number, v1: number, k: number, l: number): Masa[] => { const e = (v: number) => en(u * (0.35 + 0.65 * Math.min(1, v * 1.5)), v), ancho = Math.cos((u * Math.PI) / 2) * 0.62 + 0.38;
  return [raya(pasos(v0, v1, 8).map(e), 0.26), ...pasos(v0 + 0.07, v1 - 0.02, k).flatMap((v) => { const [x, y] = e(v), [a, b] = e(v + 0.02), g = Math.atan2(b - y, a - x), s = l * (1 - 0.35 * v); return [1, -1].map((d) => { const t = g + d * 0.98, q = s * ancho; const c = Math.cos(t), z = Math.sin(t), a = s * 0.23, P = (h: number, w: number): Pt => [x + c * q * h - z * a * w, y + z * q * h + c * a * w]; return [[P(0.06, 0), P(0.52, -1), P(1.16, 0), P(0.52, 1)]]; }); })]; };
/** Vaina: larga, apenas arqueada, con el bulto de cada semilla. */
const vaina = (x: number, y: number, l: number, comba: number): Masa => { const k = 24, p = pasos(0, 1, k), w = (t: number) => (0.62 + 0.1 * Math.cos(t * l * 5)) * Math.min(1, 0.35 + t * 5, 0.2 + (1 - t) * 6), cx = (t: number) => x + comba * 4 * t * (1 - t); return [[...p.map((t): Pt => [cx(t) + w(t), y + l * t]), ...[...p].reverse().map((t): Pt => [cx(t) - w(t), y + l * t])]]; };

export default enRedondo({ order: 11, id: 'lug-piura-algarrobo', name: 'Piura, el algarrobo', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const p = pieza(0.83, 14.6, 12.4);
    // arena del bosque seco, en ondas
    const suelo = (y: number, a: number, f: number): Masa => [[...pasos(-32, 32, 40).map((x): Pt => [x, y + a * Math.sin(x * 0.17 + f)]), [32, 30], [-32, 30]]];
    p.reserva('Arena', B.ocre, [suelo(11.4, 0.8, 0.4)], 0.3).echa('Arena, ondas', B.terracota, [13, 14.4].map((y, i) => raya(pasos(-32, 32, 40).map((x): Pt => [x, y + 0.5 * Math.sin(x * 0.17 + 0.4) + 0.28 * Math.sin(x * 1.1 + i * 2)]), 0.34)));
    // tronco y ramas: rollos torcidos, con anillos que siguen el giro
    const tronco = rollo([[4.4, 12.6, 3], [3.6, 10, 2.6], [1.6, 7, 2.3], [2.2, 3, 2.2], [4.6, -0.6, 2], [5.6, -4.6, 1.7], [4, -9, 1.3]], 0.5);
    const ramas = [rollo([[2.2, 5.6, 1.7], [-2.6, 2.8, 1.6], [-7.6, 2.2, 1.35], [-12.6, 0, 1.1], [-16, -4, 0.8]], 0.45), rollo([[4, -0.4, 1.5], [8.4, -2.2, 1.3], [12.4, -2, 1.1], [16.4, -5, 0.8]], 0.45), rollo([[0, 4.2, 1.2], [-1.6, 0, 1.1], [-4, -4, 0.9], [-4.4, -9, 0.7]], 0.45)];
    const raices: Masa[] = [llena([[1.2, 11.6], [4.4, 10], [7.4, 11.8], [10.4, 14.2, 1], [6.8, 13.9], [4.6, 14.5], [2, 13.9], [-1.8, 14.4, 1]], 6)];
    p.reserva('Tronco', B.siena, [...ramas.map((r) => r.silueta), tronco.silueta, ...raices], 0.34, B.humo);
    const veta = (en: Curva, k: number, w: number): Masa[] => pasos(0.06, 0.94, k).map((v, i) => hilo(en, pasos(-0.82, 0.82, 4).map((u): [number, number] => [u, v + u * 0.035 * (i % 2 ? 1 : 0.6)]), w, w * 0.7));
    p.echa('Anillos del tronco', B.ocre, [...veta(tronco.en, 12, 0.46), ...veta(ramas[0].en, 9, 0.38), ...veta(ramas[1].en, 8, 0.32), ...veta(ramas[2].en, 7, 0.28)]);
    // vainas, en racimos bajo la copa
    const racimos: readonly (readonly [number, number, number, number])[] = [[-19, -5, 7, 0.5], [-17.1, -4, 7.4, -0.4], [9.6, -4, 9, 0.5], [11.6, -3.4, 10.6, -0.4], [13.6, -4, 8.8, -0.6], [17.2, -4.4, 10, 0.5], [19.2, -5, 8.6, -0.5]];
    p.reserva('Vainas de atrás', B.arena, racimos.filter((_, i) => i % 2 === 0).map(([x, y, l, c]) => vaina(x, y, l, c)), 0.28, B.siena).reserva('Vainas', B.ocre, racimos.filter((_, i) => i % 2).map(([x, y, l, c]) => vaina(x, y, l, c)), 0.28, B.siena);
    // copa: lomos de humo
    const lomos = [[-13.8, -20 + 4.6, 8, 12.2], [14.2, -20 + 4.4, 7.8, 11.8], [-6.6, -22, 8.8, 12.6], [7.6, -22.2, 8.8, 12.6], [0.4, -17.2, 9, 12.4]] as const;
    const cuerpos = lomos.map(([x, y, r, h]) => vasija(x, [[y, 0.6], [y + h * 0.07, r * 0.5], [y + h * 0.24, r * 0.82], [y + h * 0.5, r], [y + h * 0.74, r * 0.97], [y + h * 0.86, r * 0.8]], 0.2));
    cuerpos.forEach((l, i) => {
      // el borde de abajo cae en puntas de hoja
      const flecos = pasos(-0.86, 0.86, 7).map((u, j) => { const [a, b] = l.en(u, 0.93); return bola(a, b + 0.5, 1.15, 1.5 + (j % 2) * 0.5, 14, -u * 0.5); });
      p.reserva(`Copa ${i + 1}`, B.humo, [l.silueta, ...flecos], 0.36, B.ocre);
      p.echa(`Hojas ${i + 1}`, i % 2 ? B.arena : B.crema, ([[-0.74, 0.36, 0.9, 4], [-0.4, 0.2, 0.97, 5], [0, 0.1, 0.92, 6], [0.4, 0.2, 0.97, 5], [0.74, 0.36, 0.9, 4]] as const).flatMap(([u, v0, v1, k]) => pluma(l.en, u, v0, v1, k, 2.15)).filter(([m]) => m.length > 4 || (m.every((q) => dentro(q, l.silueta[0])) && !cuerpos.slice(i + 1).some((c) => m.every((q) => dentro(q, c.silueta[0])))))); });
    // la soña, en la arena: el lomo lo pone el humo, el pecho se tapó
    const q = (ms: readonly Masa[]) => ms.map((m) => poner(m, -1.7, 1.9)), sona = { echa: (n: string, c: string, ms: readonly Masa[]) => p.echa(n, c, q(ms)), reserva: (n: string, c: string, ms: readonly Masa[], f: number, h: string) => p.reserva(n, c, q(ms), f, h) };
    const cuerpo: Nodo[] = [[-9.2, 2.9], [-7.8, 3.1], [-7, 4.2], [-7.4, 6], [-8, 8], [-10, 9.8], [-12.8, 10], [-14.6, 9.6], [-13.4, 7.4], [-11.4, 5.4], [-10.4, 3.6]];
    sona.echa('Soña, patas', B.humo, [raya([[-10.6, 9.4], [-10, 12.2], [-8.6, 12.5]], 0.36), raya([[-11.8, 9.4], [-11.6, 12.4], [-10.2, 12.8]], 0.36), raya([[-10, 12.2], [-10.8, 12.5]], 0.34), raya([[-11.6, 12.4], [-12.4, 12.7]], 0.34)]);
    sona.reserva('Soña, cola', B.humo, [llena([[-13, 8.4, 1], [-16.6, 8.9], [-20, 9.9, 1], [-19.8, 11, 1], [-16.6, 10.6], [-13, 10, 1]], 4)], 0.24, B.siena);
    sona.reserva('Soña, pecho', B.crema, [llena(cuerpo, 6)], 0.4, B.siena);
    sona.echa('Soña, lomo', B.humo, [llena([[-9.2, 2.8], [-7.9, 2.95], [-7.4, 3.5, 1], [-8.8, 3.5], [-9.9, 4.4], [-10.2, 5.6], [-10, 7.4], [-11.6, 9], [-14.6, 9.7, 1], [-13.6, 7.4], [-11.5, 5.3], [-10.4, 3.5]], 6), trazo([[-9.4, 4.45], [-8.2, 4.1], [-7, 4.15]], 0.42, 0.5), llena([[-7.2, 3.7, 1], [-5.6, 4.1], [-4.5, 4.9, 1], [-5.8, 4.8], [-7.1, 4.7, 1]], 4)]);
    sona.echa('Soña, barras y punta', B.crema, [raya([[-10.6, 6.2], [-12.4, 8]], 0.4, 0.24), raya([[-10.5, 7.4], [-12.2, 9]], 0.4, 0.24), llena([[-18.9, 9.6, 1], [-20, 9.9, 1], [-19.8, 11, 1], [-18.7, 10.8, 1]], 1), bola(-7.95, 4.1, 0.17, 0.17, 8)]);
    return { bg: bg({ a: B.ocre }), layers: [...p.capas(0.055), ...union(), ...pie('Algarrobo y soña', B.humo, { corre: 1 })] };
  } });
