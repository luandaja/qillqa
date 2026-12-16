// Huancayo, flora: el tarwi o chocho (Lupinus mutabilis), que se siembra en la zona alta del valle del Mantaro. La cáscara del mate vista de
// cerca: caramelo, con las franjas que dan la vuelta. Espiga de flores en ruedas, azules con la uña amarilla y la punta todavía blanca;
// hoja en palma de ocho folíolos.
import { bg, type Template } from '../../../botones/templates/kit';
import { ANILINA as T, corte, curva, disco, estrella, FUEGO as F, hojita, letras, mueve, pila, raya, vuelta } from './_mate';
import { pie } from './_pie';
import type { Pt } from './_dibujo';

// flor de perfil, sale del tallo en el origen hacia la derecha: alas abajo, estandarte arriba
const ALAS = curva([0.2, 0.5, 1], [1.3, -0.7], [3, -0.8], [4.4, 0.4], [4.5, 1.8], [3.2, 2.7], [1.6, 2.2]), ESTANDARTE = curva([0.1, 0.5, 1], [0, -1.2], [0.5, -2.8], [1.6, -3.5], [2.5, -2.7], [2.7, -1.2], [2.2, 0.2], [1.2, 0.9]), UNA = curva([1, -0.8, 1], [0.9, -1.9], [1.5, -2.8], [2, -1.9], [1.9, -0.95, 1]), QUILLA = curva([1.7, 1.5], [2.9, 0.9], [3.9, 1.3], [2.9, 2]);
const FRENTE = { alas: curva([0, 0.2, 1], [-1.5, -0.1], [-2.1, 1.3], [-1.3, 2.8], [0, 3.3], [1.3, 2.8], [2.1, 1.3], [1.5, -0.1]), est: curva([-1.7, 0.6, 1], [-1.9, -1.2], [-1, -2.8], [0, -3.2], [1, -2.8], [1.9, -1.2], [1.7, 0.6, 1], [0, 1.1]), una: curva([-0.6, 0.4, 1], [-0.7, -1.4], [0, -2.4], [0.7, -1.4], [0.6, 0.4, 1]) };

export default { order: 18, id: 'lug-huancayo-tarwi', name: 'Huancayo, el tarwi', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = pila(), v = vuelta(0, () => 30, () => 5, 0.8), cr = (fill: string, w = 0.36) => ({ fill, linea: F.crema, w }), solo = (fill: string) => ({ fill });
    // franja de arriba y franja del nombre
    l.pon('Tostado de arriba', solo(F.negro), v.franja(-34, -20.4)); l.pon('Tostado, borde', solo(F.cafe), v.franja(-20.4, -19.4));
    l.pon('Greca de arriba', { linea: F.miel, w: 0.7 }, v.zigzag(-23.4, 1.9, 2.3)); l.pon('Puntos de la greca', solo(F.crema), ...Array.from({ length: 13 }, (_, i) => disco(...v.p([(i - 6) * 4.6, -23.2]), 0.36, 7)));
    // hojas: tallo propio y ocho folíolos en rueda
    const hoja = (x: number, y: number, r: number, g: number, oscura = false) => { const hs: Pt[][] = [], ns: Pt[][] = []; for (let i = 0; i < 8; i++) { const a = ((g + i * 45) * Math.PI) / 180, k = r * (1 - 0.16 * Math.abs(Math.cos((a - ((g + 90) * Math.PI) / 180) / 2)) ** 4), c = Math.cos(a), q = Math.sin(a) * 0.86; hs.push(hojita([x + c * 0.5, y + q * 0.5], [x + c * k, y + q * k], r * 0.36, 0, 0.6, 7)); ns.push(corte([x + c * 1.1, y + q * 1.1], [x + c * k * 0.82, y + q * k * 0.82], r * 0.085, 0.4)); }
      l.pon('Hojas en palma', cr(oscura ? T.monte : T.verde, 0.3), ...hs); l.pon('Hojas, nervio', solo(T.hoja), ...ns); };
    const tallo = (...p: [number, number][]) => { l.pon('Tallos, filo', { linea: F.crema, w: 1.9 }, raya(...p)); l.pon('Tallos', { linea: T.monte, w: 1.2 }, raya(...p)); };
    tallo([-11.6, 12], [-15, 10.6], [-17.6, 9]); tallo([12.2, 12.4], [15.4, 11.4], [17.8, 9.6]); tallo([0.3, 13.4], [-3.4, 12.2], [-5.8, 10]); tallo([0.3, 11.4], [3.8, 10], [6, 8]);
    tallo([-11.6, 17], [-11.8, 4], [-11.6, -11.4]); tallo([12.2, 17], [12.2, 6], [11.8, -8.4]); tallo([0.4, 17.4], [0, 2], [0.1, -16]);
    hoja(-17.8, 8, 5.3, 10, true); hoja(18, 8.8, 5.2, 32, true); hoja(-6, 9.4, 5.2, 22); hoja(6.2, 7.4, 5.2, 5);
    // espigas: ruedas de flores, más chicas hacia arriba y en botón blanco la punta
    const espiga = (x: number, y0: number, y1: number, k: number, s: number) => {
      for (let i = 0; i < 3; i++) for (const d of [-1, 1]) l.pon('Botones', cr('#f3efe6', 0.2), mueve(hojita([0, 0.4], [1.5 - i * 0.3, -1.7], 1.1, 0.15, 0.55, 5), x + d * 0.2, y1 - 1 - i * 1.5 * s, 0, s * (1 - i * 0.16), d < 0));
      l.pon('Botones', cr('#f3efe6', 0.2), mueve(hojita([0, 0.6], [0, -1.8], 1, 0, 0.5, 5), x, y1 - 4.6 * s, 0, s * 0.8));
      const unas: Pt[][] = [], frente: [number, number, string][] = [];
      for (let i = k - 1; i >= 0; i--) { const t = i / (k - 1 || 1), y = y0 + (y1 - y0) * t, e = s * (1 - 0.24 * t), c = t > 0.8 ? T.lila : T.azul, lado = (f: readonly Pt[]) => [-1, 1].map((d) => mueve(f, x + d * 0.35, y, d * 4, e, d < 0));
        l.pon('Estandartes', cr(T.lila, 0.26), ...lado(ESTANDARTE)); l.pon('Alas', cr(c, 0.26), ...lado(ALAS)); l.pon('Alas, luz', solo(t > 0.8 ? '#b9aef0' : '#6a73dc'), ...lado(QUILLA)); unas.push(...lado(UNA)); frente.push([y, e, c]); }
      l.pon('Uña amarilla', solo(T.amarillo), ...unas);
      // las flores de frente van al final, sueltas una de otra
      for (const [y, e, c] of frente) { const q = (f: readonly Pt[]) => mueve(f, x, y + 0.2 * e, 0, e * 0.53); l.pon('De frente, estandarte', cr(T.lila, 0.24), q(FRENTE.est)); l.pon('De frente, uña', solo(T.amarillo), q(FRENTE.una)); l.pon('De frente, alas', cr(c, 0.24), q(mueve(FRENTE.alas, 0, 0.5, 0, 0.8))); } };
    espiga(0.1, 2.6, -12.4, 5, 1.06); espiga(-11.6, 3.4, -8.4, 4, 0.94); espiga(11.8, 4.8, -5.6, 4, 0.9);
    l.pon('Estrellitas', solo(F.crema), ...([[-6, -15.6], [6.2, -14.8], [17.6, -12.4], [-17.2, -10.4], [-21.6, -5], [22, -4], [-5.8, 2.8], [6, 1], [19, 0.4], [-19.4, 0.6], [6.6, -8]] as const).map(([x, y], i) => estrella(x, y, 1.1 - (i % 3) * 0.16, i)));
    // franja de abajo
    l.pon('Tostado de abajo', solo(F.negro), v.franja(15.4, 40)); l.pon('Raya de buril', { linea: F.crema, w: 0.6 }, v.aro(15.4), v.aro(-19.4));
    l.pon('Huancayo', solo(F.crema), ...letras('HUANCAYO', 4.5, 0.74, v.letra(19.3)));
    return { bg: bg({ a: F.caramelo }), layers: [...l.capas(), ...pie('Tarwi en flor', F.crema, { cantonera: F.negro, filo: F.crema })] };
  } } satisfies Template;
