// Pucallpa, turismo: un peque-peque en la laguna de Yarinacocha, el brazo viejo del Ucayali a un cuarto de hora de la ciudad. Bote
// largo con techo sobre parantes y, atrás, el motor de eje largo que le da el nombre. El sol es una rodaja de tronco, con su corteza,
// su albura y sus anillos; el agua, tablones puestos en escalera que se aclaran donde cae la luz.
import { bg, type Template } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { banco, caja, nombre, ovalo, type Especie } from './_parque';

export default { order: 24, id: 'lug-pucallpa-yarinacocha', name: 'Pucallpa, laguna de Yarinacocha', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const b = banco(29), r = b.azar;
    // cielo: tablillas paradas, de canto disparejo
    const CIELO: Especie[] = ['amarillo', 'capirona', 'amarillo', 'capirona', 'capirona', 'amarillo'];
    for (let i = 0; i < 12; i++) { const x = -28 + i * 4.7, y = -12 - (i * 7) % 11; b.pieza('Cielo', CIELO[i % 6], caja(x, -28, x + 4.7, y), { tipo: i % 3 ? 'recta' : 'arco', g: 90, paso: 1 }); b.pieza('Cielo', CIELO[(i + 3) % 6] === CIELO[i % 6] ? 'marupa' : CIELO[(i + 3) % 6], caja(x, y, x + 4.7, 2), { tipo: i % 2 ? 'recta' : 'arco', g: 90, paso: 1 }); }
    // sol: rodaja
    const SX = 13, SY = -12.4;
    b.pieza('Sol', 'estoraque', ovalo(SX, SY, 9, 9, 8, 9)); b.pieza('Sol, albura', 'capirona', ovalo(SX, SY, 8.2, 8.2, 8, 9)); b.pieza('Sol, duramen', 'pumaquiro', ovalo(SX + 0.2, SY + 0.1, 6.9, 6.7, 20, 8), { tipo: 'anillo', x: SX + 0.9, y: SY + 0.5, paso: 0.72 });
    // monte de la otra orilla: copas en tablillas
    let x = -29; for (let i = 0; x < 28; i++) { const w = r(3.2, 5), h = [3.4, 5.2, 4, 6.4, 4.4, 3.2, 5, 3.6, 2.8, 4.2, 5.8, 4.4, 5, 3.6][i % 14]; b.pieza('Monte', i % 2 ? 'tahuari' : 'tahuariOscuro', [[x, 0.6, 1], [x, -h + 1.4], [x + w * 0.28, -h], [x + w * 0.72, -h + 0.2], [x + w, -h + 1.5], [x + w, 0.6, 1]], { tipo: 'arco', g: 90, paso: 0.8, agudo: 0.9 }); x += w; }
    // agua en escalera; debajo del sol, madera clara
    const FILAS = [0.6, 2.4, 4.5, 6.9, 9.5, 12.3, 15.4], LUZ = [7.4, 5.6, 4.2, 5, 2.8, 1.8];
    FILAS.slice(0, -1).forEach((y, i) => { const y1 = FILAS[i + 1], L = LUZ[i], cortes = [-28, -28 + r(9, 15), -10 + r(0, 6), SX - L + r(-0.8, 0.8), SX + L + r(-0.8, 0.8), 28], m: Especie[] = i % 2 ? ['quinilla', 'shihuahuaco', 'caoba', i < 4 ? 'amarillo' : 'pumaquiro', 'shihuahuaco'] : ['shihuahuaco', 'caoba', 'quinilla', i < 4 ? 'pumaquiro' : 'pumaquiro', 'quinilla'];
      cortes.slice(0, -1).forEach((a, j) => b.pieza('Agua', m[j], caja(a, y, cortes[j + 1], y1), { tipo: 'recta', g: 0, paso: 0.95 })); });
    b.pieza('Banda', 'shihuahuaco', caja(-28, 15.4, 28, 28), { tipo: 'recta', g: 0, paso: 1.5 });
    const Y = 2.1, en = (g: string, m: Especie, p: Nodo[], v: Parameters<typeof b.pieza>[3] = null) => b.pieza(g, m, p.map(([x, y, e]): Nodo => e ? [x, y + Y, 1] : [x, y + Y]), v && v.tipo === 'guia' ? { tipo: 'guia', curvas: v.curvas.map((c) => c.map(([x, y]): Pt => [x, y + Y])) } : v);
    // motor de eje largo, con la hélice metida en el agua
    // gente: tres pasajeros y el motorista
    const gente = (x: number, y: number, m: Especie, s: number) => { en('Gente', m, [[x - 1.5, y + 4.4, 1], [x - 1.35, y + 1.9], [x - 0.5, y + 1.1], [x + 0.6, y + 1.1], [x + 1.35, y + 1.9], [x + 1.5, y + 4.4, 1]]); en('Caras', 'caoba', ovalo(x + 0.1 * s, y, 0.95, 1.2)); en('Pelo y motor', 'shihuahuaco', [[x - 1.05, y + 0.2, 1], [x - 1.1, y - 0.9], [x, y - 1.5], [x + 1.1, y - 0.9], [x + 1.05, y + 0.1, 1], [x - 0.5 * s, y - 0.5]]); };
    gente(-11.6, -0.2, 'marupa', -1); gente(-6.4, 0.1, 'amarillo', -1); gente(-1.2, -0.2, 'pumaquiro', -1); gente(9.8, 0, 'marupa', -1);
    en('Pelo y motor', 'shihuahuaco', [[14.2, 3.2, 1], [21.4, 8.6, 1], [21, 9.2, 1], [13.7, 4, 1]]); en('Pelo y motor', 'estoraque', [[12.6, 1.2, 1], [15.2, 1.8, 1], [14.8, 4, 1], [12.2, 3.6, 1]]);
    en('Sombrero y parantes', 'capirona', [[7.4, -0.9, 1], [8.7, -1.3], [8.9, -2.6], [9.8, -2.9], [10.7, -2.6], [10.9, -1.3], [12.2, -0.9, 1], [9.8, -0.5]]);
    en('Pelo y motor', 'shihuahuaco', [[10.4, 2.9, 1], [13, 1.9, 1], [13.2, 2.4, 1], [10.6, 3.5, 1]]);
    // casco laminado: borda, costado y quilla
    const borda: Nodo[] = [[-22, 0.4], [-19.6, 2.7], [-12, 3.9], [0, 4.2], [10, 4], [16.4, 3.4]], quilla: Nodo[] = [[-20.9, 2.6], [-19.2, 5.7], [-15.6, 7.8], [-4, 8.5], [8, 8.4], [15.6, 7.4]];
    const entre = (f: number): Nodo[] => borda.map(([x, y], i): Nodo => [x + (quilla[i][0] - x) * f, y + (quilla[i][1] - y) * f]), lon = (a: number, c: number): Nodo[] => { const p = entre(a), q = entre(c).reverse(); return [[p[0][0], p[0][1], 1], ...p.slice(1, 5), [p[5][0], p[5][1], 1], [q[0][0], q[0][1], 1], ...q.slice(1, 5), [q[5][0], q[5][1], 1]]; };
    const G = (a: number, c: number, k: number): Pt[][] => Array.from({ length: k }, (_, i) => contorno(entre(a + ((c - a) * (i + 0.5)) / k), true, 5));
    en('Casco', 'marupa', lon(0, 0.3), { tipo: 'guia', curvas: G(0, 0.3, 1) }); en('Casco', 'pumaquiro', lon(0.3, 0.62), { tipo: 'guia', curvas: G(0.3, 0.62, 2) }); en('Casco', 'capirona', lon(0.62, 1), { tipo: 'guia', curvas: G(0.62, 1, 2) });
    // parantes y techo
    for (const x of [-14.6, -9, -3.8, 1.6, 6.4]) en('Sombrero y parantes', 'capirona', caja(x - 0.28, -4.4, x + 0.28, 4));
    en('Techo', 'estoraque', [[-17, -3.9, 1], [-16.4, -5.3], [-10, -6.2], [-4, -6.4], [3, -6.1], [8, -5.2], [8.6, -3.9, 1], [-4, -4.7]], { tipo: 'recta', g: 0, paso: 0.6 });
    en('Techo', 'marupa', [[-17, -3.9, 1], [-4, -4.7], [8.6, -3.9, 1], [8.5, -3.1, 1], [-4, -3.9], [-16.9, -3.1, 1]]);
    nombre(b, 17.2, 4.4, 1);
    return { bg: bg({ a: '#4a2618' }), layers: [...b.capas(), ...pie('Laguna de Yarinacocha', '#3b1a12', { corre: 3, cantonera: '#f4e6c3', filo: '#24100b' })] };
  } } satisfies Template;
