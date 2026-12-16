// Señor de Huanca, flora: el huaranhuay o waranway (Tecoma stans var. sambucifolia). Con sus ramas los peregrinos arman cruces que se hacen
// bendecir el día de la fiesta (Andina). Flor amarilla en trompeta de cinco lóbulos, en racimo; hoja partida en hojitas aserradas.
// Al pie, las piedras que los peregrinos suben como penitencia. Fondo: tela azul brocateada, sin resplandor: la luz la ponen las flores.
import { bg, type Template } from '../../../botones/templates/kit';
import { azar, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { OLEO as O, brocado, caja, cartela, cinta, curva, filete, hilo, mancha, mueve, nombre, petalo } from './_brocado';

const r = azar(8), CY = -8.4;
/** Hoja compuesta: raquis y pares de hojitas en punta, con el borde aserrado. */
const compuesta = (x: number, y: number, g: number, s: number, pares = 3): { hojitas: Pt[][]; nervios: Pt[][] } => {
  const L = 9.6, una = (a: Pt, b: Pt, w: number): Pt[] => petalo(a, b, w, 0, 0.42).map(([u, v], i): Pt => { const k = i % 2 ? 1.05 : 0.93, m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return [m[0] + (u - m[0]) * k, m[1] + (v - m[1]) * k]; });
  const l: [Pt, Pt, number][] = [[[L * 0.86, 0], [L * 1.34, 0.1], 2]]; for (let i = 0; i < pares; i++) for (const v of [1, -1]) { const t = 0.3 + (i * 0.56) / Math.max(1, pares - 1), e = i === 1 ? 1.08 : 0.94; l.push([[L * t, 0], [L * t + 2.5 * e, v * 3.3 * e], 1.75]); }
  return { hojitas: l.map(([a, b, w]) => mueve(una(a, b, w), x, y, g, s)), nervios: [...l.map(([a, b]): Pt[] => [a, [a[0] + (b[0] - a[0]) * 0.82, a[1] + (b[1] - a[1]) * 0.82]]), [[0, 0], [L * 0.9, 0]] as Pt[]].map((f) => mueve(f, x, y, g, s)) };
};
// flor de costado: cáliz, tubo largo que se abre, la boca oscura y cinco lóbulos (tres atrás, dos caídos adelante); y flor de frente
const TUBO: Nodo[] = [[-0.5, 0.2], [-0.95, -2.6], [-2, -5.4, 1], [2, -5.4, 1], [0.95, -2.6], [0.5, 0.2]];
const ATRAS: Nodo[][] = [[[-1.9, -5.4, 1], [-3.5, -6.6], [-3, -8], [-1.4, -7.8], [-0.4, -5.8, 1]], [[-1.3, -5.6, 1], [-1.5, -8.2], [0, -8.9], [1.5, -8.2], [1.3, -5.6, 1]], [[1.9, -5.4, 1], [3.5, -6.6], [3, -8], [1.4, -7.8], [0.4, -5.8, 1]]];
const BOCA: Nodo[] = [[-2, -5.5], [0, -6.4], [2, -5.5], [0, -4.7]];
const CAIDOS: Nodo[][] = [[[-2, -5.6, 1], [-3.4, -4.9], [-3.3, -3.4], [-1.7, -3.2], [0, -4.8, 1], [-1, -5]], [[2, -5.6, 1], [3.4, -4.9], [3.3, -3.4], [1.7, -3.2], [0, -4.8, 1], [1, -5]]];
type F = [number, number, number, number];
const RAMOS: F[] = [
  [-13.4, CY + 1.4, -152, 0.74], [-13.8, CY - 1.2, -40, 0.7], [-14.6, CY + 0.2, -96, 0.74], [13.4, CY + 1.4, 152, 0.74], [13.8, CY - 1.2, 40, 0.7], [14.6, CY + 0.2, 96, 0.74],
  [-1, -15.6, -66, 0.74], [1, -15.6, 66, 0.74], [0, -16.6, 0, 0.7]];
const FRENTE: [number, number, number, number][] = [[0, CY, 0, 3.3], [-4.3, CY + 3, 30, 2.7], [4.4, CY + 2.8, 12, 2.7], [-12.6, CY - 0.2, 50, 2.3], [12.6, CY, 20, 2.3], [0, -15, 8, 2.3]];
const deFrente = (q: number, k: number, w: number) => FRENTE.map(([x, y, g, s]) => curva(Array.from({ length: 15 }, (_, i): Nodo => { const a = (i / 15) * 6.2832 + g, m = i % 3 === 0 ? 0.66 : 1 + (i % 3 === 1 ? 0.04 : -0.03); return [x + Math.cos(a) * s * q * m, y + Math.sin(a) * s * q * m * w]; }), k));
const HOJAS = [...[-1, 1].flatMap((s) => [compuesta(s * 8, CY - 0.4, s > 0 ? -52 : -128, 0.78), compuesta(s * 8.6, CY + 0.6, s > 0 ? 58 : 122, 0.8), compuesta(s * 0.6, 1, s > 0 ? -2 : 182, 0.92), compuesta(s * 0.6, 5.2, s > 0 ? 24 : 156, 0.82), compuesta(s * 0.7, -13, s > 0 ? -18 : 198, 0.72)])];
const PIEDRAS: [number, number, number, number][] = [[-8.8, 11.9, 3, 1.7], [-2.9, 11.9, 3, 2], [3.5, 11.7, 3.3, 1.9], [9.4, 12, 2.7, 1.6], [-5.8, 9.2, 2.7, 1.7], [0.3, 8.9, 3, 1.9], [6.4, 9.3, 2.6, 1.6]];
const laja = (x: number, y: number, a: number, b: number): Pt[] => { const q = azar(Math.round((x + 40) * 97 + y)); return curva([[-1, 0.2], [-0.72, -0.8], [0.1, -1], [0.84, -0.66], [1, 0.3], [0.6, 0.94], [-0.5, 0.98]].map(([u, v]): Nodo => [x + u * a * q(0.92, 1.06), y + v * b * q(0.92, 1.06)]), 3); };

// la ruma de piedras, en dos filas: la de atrás (0) y la de adelante (1)
const piedras = (i: number) => { const l = i ? PIEDRAS.slice(0, 4) : PIEDRAS.slice(4); return [...mancha(i ? 'Piedras de abajo, sombra' : 'Piedras de arriba, sombra', O.pardo, l.map(([x, y, a, b]) => laja(x + 0.2, y + 0.2, a * 1.07, b * 1.1))), ...mancha(i ? 'Piedras de abajo' : 'Piedras de arriba', O.hueso, l.map((p) => laja(...p))), ...mancha(i ? 'Piedras de abajo, luz' : 'Piedras de arriba, luz', O.piedra, l.map(([x, y, a, b]) => laja(x - a * 0.14, y - b * 0.3, a * 0.7, b * 0.46)))]; };

// esquina sin brocado, para que el letrero la rodee sobre fondo liso
const ESQUINA: Pt[] = [[-26, -26], [-5, -26], [-5, -20.2], [-15.5, -20.2], [-20.2, -15.5], [-20.2, -7], [-26, -7]];

export default { order: 13, id: 'lug-huanca-waranway', name: 'Señor de Huanca, la cruz de waranway', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: O.azul }), layers: [
    ...brocado('Tela azul', caja(-25.4, -25.4, 50.8, 50.8), { paso: 7, w: 0.26, color: '#5d7f8c', dy: CY, tapa: [caja(-19.6, 15.9, 39.2, 5.4)], hueco: ESQUINA }),
    ...hilo('Raquis y nervios, sombra', O.pardo, 0.5, HOJAS.map((h) => h.nervios[h.nervios.length - 1])),
    ...mancha('Hojitas', O.verde, HOJAS.flatMap((h) => h.hojitas)), ...hilo('Nervios', O.oliva, 0.26, HOJAS.flatMap((h) => h.nervios)),
    ...piedras(0),
    // la cruz: dos ramas peladas, amarradas
    ...mancha('Cruz, sombra', O.pardo, [cinta([[0.3, 12], [0.5, 0], [0.2, -9], [0.4, -15.6]], () => 2), cinta([[-12.2, CY + 0.5], [-4, CY + 0.1], [5, CY + 0.6], [12.2, CY + 0.4]], () => 1.9)]),
    ...mancha('Cruz de ramas', O.siena, [cinta([[0, 12], [0.2, 0], [-0.1, -9], [0.1, -15.8]], () => 1.5), cinta([[-12.4, CY + 0.2], [-4, CY - 0.2], [5, CY + 0.3], [12.4, CY]], () => 1.4)]),
    ...hilo('Cruz, luz', O.oro, 0.22, [[[-0.35, 7.6], [-0.15, 0], [-0.45, -4]], [[-11.6, CY - 0.1], [-5, CY - 0.5]], [[5, CY], [11.6, CY - 0.3]]]),
    ...piedras(1), // las de abajo tapan el pie: la cruz queda plantada
    ...mancha('Cálices', O.oliva, RAMOS.map(([x, y, g, s]) => mueve(petalo([0, 1], [0, -2], 1.7, 0, 0.5), x, y, g, s))),
    ...filete('Flores, tubo', O.oro, O.bronce, 0.3, RAMOS.map(([x, y, g, s]) => mueve(curva(TUBO, 3), x, y, g, s))),
    ...filete('Flores', O.amarillo, O.bronce, 0.3, RAMOS.flatMap(([x, y, g, s]) => [...ATRAS, ...CAIDOS].map((f) => mueve(curva(f, 3), x, y, g, s)))), ...mancha('Flores, boca', O.bronce, RAMOS.map(([x, y, g, s]) => mueve(curva(BOCA, 3), x, y, g, s * 0.94))),
    ...filete('Flores de frente', O.amarillo, O.bronce, 0.32, deFrente(1, 3, 1)),
    ...hilo('Flores, luz', O.luz, 0.28, [...RAMOS.flatMap(([x, y, g, s]) => ([[[-2.8, -7.2], [-1.7, -7.3]], [[-0.8, -8], [0.8, -8]], [[1.7, -7.3], [2.8, -7.2]], [[-2.9, -4.1], [-1.8, -3.9]], [[1.8, -3.9], [2.9, -4.1]]] as Pt[][]).map((f) => mueve(f, x, y, g, s))), ...FRENTE.flatMap(([x, y, g, s]) => [0, 1, 2, 3, 4].map((i) => { const a = i * 1.2566 + g + 0.63; return [-0.3, 0, 0.3].map((d): Pt => [x + Math.cos(a + d) * s * 0.78, y + Math.sin(a + d) * s * 0.78]); }))]),
    ...mancha('Garganta', O.bronce, FRENTE.map(([x, y, , s]) => curva([[x - s * 0.3, y], [x, y - s * 0.28], [x + s * 0.3, y], [x, y + s * 0.3]], 3))), ...hilo('Rayitas de la garganta', O.bermellon, 0.2, FRENTE.flatMap(([x, y, g, s]) => [0, 1, 2, 3, 4].map((i): Pt[] => { const a = i * 1.2566 + g + 0.63 + r(-0.05, 0.05); return [[x + Math.cos(a) * s * 0.22, y + Math.sin(a) * s * 0.22], [x + Math.cos(a) * s * 0.6, y + Math.sin(a) * s * 0.6]]; }))),
    ...mancha('Estambres', O.luz, FRENTE.map(([x, y, , s]) => petalo([x, y + s * 0.2], [x + 0.1, y - s * 0.16], 0.5))),
    ...cartela(0, 18.6, 39, 5), ...nombre('SEÑOR DE HUANCA', 0, 17.3, 2.6, { corrida: false }),
    ...pie('Cruz de huaranhuay', O.luz, { corre: 2.4 }),
  ] }) } satisfies Template;
