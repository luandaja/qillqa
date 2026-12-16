// Cajamarca, turismo: las Ventanillas de Otuzco, nichos funerarios que la cultura Cajamarca talló en un farallón volcánico, siglos antes
// de que esa misma cultura pintara esta loza. Mirado en dos fotos de Commons: nichos de esquinas redondas, negros por dentro, en filas de dos a
// seis, varios dentro de un paño rebajado; peña clara con líquenes naranjas; pencas al pie. Compuesto en bandas, como la pared del
// cuenco, con el cielo en el engobe naranja que esa loza también usa.
import { bg, type Template } from '../../../botones/templates/kit';
import { alfar, coma, enlazada, espiral, LOZA, mancha, pincel } from './_cursivo';
import { azar, type Pt } from './_dibujo';
import { pie } from './_pie';

export default { order: 19, id: 'lug-cajamarca-ventanillas', name: 'Cajamarca, las Ventanillas de Otuzco', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const c = alfar(), r = azar(23);
    // cielo: espirales enlazadas
    c.pinta('Cielo', 'rojo', [pincel(enlazada(5.4, -17.1, 2.7, 10), 0.75, { sale: 0.5 }), pincel(espiral(16.6, -14, 2, 2, 200), 0.7, { sale: 0.5 })]);
    // el farallón, de una carga, con sus grietas
    c.pinta('Farallón', 'crudo', [mancha([-30, -15, 1], [-24, -17.6], [-19, -20.4], [-14.6, -20], [-12.4, -18], [-8.6, -17.2], [-4, -14.6], [1, -14], [6, -12], [11, -11.6], [15, -9], [20, -8.6], [24, -6], [30, -5.4, 1], [30, 30, 1], [-30, 30, 1])]);
    c.pinta('Líquenes', 'naranja', Array.from({ length: 22 }, () => { const x = r(-24, 22); return coma(x, r(-13 + (x + 20) * 0.22, 9), r(60, 120), r(2.4, 4.6), r(1, 1.9)); }));
    c.pinta('Filo de la peña', 'negro', [pincel([[-30, -15], [-24, -17.6], [-19, -20.4], [-14.6, -20], [-12.4, -18], [-8.6, -17.2], [-4, -14.6], [1, -14], [6, -12], [11, -11.6], [15, -9], [20, -8.6], [24, -6], [30, -5.4]], 1.1, { sale: 0.6 }),
      pincel([[-12.8, -18], [-11.6, -12], [-12.4, -5], [-11, 2], [-11.8, 8]], 0.8), pincel([[5, -12], [6.2, -7], [5.2, -1], [6.4, 5], [5.8, 10]], 0.85), pincel([[15.6, -8.6], [16.4, -3], [15.6, 3]], 0.7)]);
    // paños rebajados y nichos: ninguno igual a otro
    const filas: [number, number, number, number, number][] = [[-22.6, -14.4, 3, 2.7, 2.6], [-22.4, -9.6, 2, 3.2, 2.9], [-22.8, -4.6, 3, 2.6, 2.6], [-22.2, 0.4, 3, 2.7, 2.7], [-9.4, -12.4, 3, 3, 2.8], [-9.6, -7.2, 4, 2.7, 2.7], [-9.2, -2.2, 4, 2.6, 2.9], [-9.8, 3.2, 3, 3.1, 2.8], [8, -7.4, 2, 2.6, 2.6], [7.8, -2.2, 2, 2.8, 2.7], [8.2, 3, 2, 2.6, 2.6], [17.6, -4.2, 1, 3.2, 2.9], [17.4, 1.2, 1, 3, 2.7]];
    const panos: Pt[][] = [], nichos: Pt[][] = [], luces: Pt[][] = [];
    for (const [x, y, k, w, h] of filas) { const an = k * (w + 0.95) + 0.75, dy = r(-0.2, 0.3); panos.push(mancha([x - 0.2, y - 0.5 + dy], [x + an / 2, y - 0.9], [x + an, y - 0.6 - dy], [x + an + 0.3, y + h / 2], [x + an, y + h + 0.8], [x + an / 2, y + h + 1], [x, y + h + 0.8], [x - 0.4, y + h / 2]));
      for (let i = 0; i < k; i++) { const a = x + 0.8 + i * (w + 0.95) + r(-0.15, 0.15), b = y + r(-0.1, 0.35), W = w * r(0.88, 1.04), H = h * r(0.86, 1.06);
        nichos.push(mancha([a + 0.35, b], [a + W / 2, b - 0.15], [a + W - 0.35, b + 0.05], [a + W, b + 0.5], [a + W + 0.05, b + H * 0.6], [a + W - 0.2, b + H - 0.1], [a + W / 2, b + H], [a + 0.2, b + H], [a - 0.05, b + H * 0.6], [a, b + 0.4])); luces.push(pincel([[a + 0.5, b + H - 0.55], [a + W * 0.55, b + H - 0.45], [a + W - 0.5, b + H - 0.7]], 0.5, { fino: 3 })); } }
    c.pinta('Paños rebajados', 'marron', panos); c.pinta('Nichos', 'negro', nichos); c.pinta('Nichos, piso', 'marron', luces);
    // ladera y pencas: cada hoja, una pincelada
    c.pinta('Ladera', 'rojo', [mancha([-30, 11, 1], [-20, 10.4], [-8, 11.8], [6, 11], [18, 12.4], [30, 11.4, 1], [30, 30, 1], [-30, 30, 1])]);
    const penca = (x: number, y: number, l: number, k: number) => Array.from({ length: k }, (_, i) => { const a = -168 + (i * 156) / (k - 1) + r(-4, 4), d = Math.abs(a + 90) / 78, L = l * (1.06 - d * 0.22), co = Math.cos(a * 0.01745), si = Math.sin(a * 0.01745); return pincel([[x + co * 0.6, y], [x + co * L * 0.5, y + si * L * 0.56], [x + co * L, y + si * L * (1 - d * 0.1)]], l * 0.2, { entra: 0.7, sale: 0.04, panza: 0.4 }); });
    const P: [number, number, number, number][] = [[-16.6, 14.8, 9.4, 9], [15.4, 15, 10.4, 9], [0.6, 14.6, 6.4, 7]];
    c.pinta('Pencas', 'negro', P.flatMap((p) => penca(...p)));
    c.pinta('Franja', 'caolin', [mancha([-30, 14.4, 1], [-10, 14.1], [12, 14.5], [30, 14.2, 1], [30, 30, 1], [-30, 30, 1])]);
    c.pinta('Líneas paralelas', 'negro', [pincel([[-29, 14.4], [-10, 14.1], [12, 14.5], [29, 14.2]], 1, { sale: 0.8 })]); c.pinta('Líneas paralelas', 'rojo', [pincel([[-29, 15.7], [-8, 15.5], [14, 15.8], [29, 15.5]], 0.45, { sale: 0.8 })]);
    c.nombre('CAJAMARCA', 0, 19.2, 3.9, 0.85, 'negro');
    return { bg: bg({ a: LOZA.naranja }), layers: [...c.capas(), ...pie('Ventanillas de Otuzco', LOZA.negro, { esquina: 'arriba-derecha', corre: -3 })] };
  } } satisfies Template;
