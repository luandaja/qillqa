// Madrid, turismo: el edificio Metrópolis (Jules y Raymond Février, 1907-1910), en la esquina de Alcalá y Gran Vía. Se dibuja la rotonda de
// frente: basamento con tres arcos de puerta, un orden gigante de columnas corintias pareadas (cuatro pares a la vista) con dos pisos de ventanas,
// cornisa con las cuatro esculturas encima de los pares, ático con óculos, la cúpula de pizarra con sus relieves dorados (más de 30.000 panes
// de oro, según Time Out y esMadrid) y, arriba, la Victoria alada de Federico Coullaut-Valera (desde 1977). El número de pares y de óculos
// es de mirar fotos, no de una fuente; las esculturas son cuatro (Wikipedia), pero aquí solo se ven como bultos.
// En vidrio dorado: piedra de esmalte marfil con filete de oro, huecos de esmalte negro, la cúpula negra con sus nervios, guirnaldas y
// lucarnas de oro, y la Victoria en pan de oro con su sombra. Fondo verde botella; «qué es» arriba a la izquierda.
import { bg } from '../../../botones/templates/kit';
import { arco, ovalo, rotulo, union, VIDRIO as V, type Pt } from './_rotulo';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

/** La rotonda: radio, y cuánto se comba cada hilada hacia el medio. */
const R = 12, COMBA = 0.5;
const comba = (x: number, r = R) => COMBA * Math.sqrt(Math.max(0, 1 - (x / r) ** 2));
/** Una hilada de la rotonda, entre dos alturas, con las dos orillas combadas. */
const banda = (r: number, y0: number, y1: number): Pt[] => { const xs = Array.from({ length: 13 }, (_, i) => -r + (2 * r * i) / 12); return [...xs.map((x): Pt => [x, y0 + comba(x, r)]), ...[...xs].reverse().map((x): Pt => [x, y1 + comba(x, r)])]; };
const caja = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Hueco de arco de medio punto: de `y1` (abajo) al arranque `y0`, y el medio círculo encima. */
const arcada = (x: number, w: number, y0: number, y1: number): Pt[] => [[x - w / 2, y1], ...arco(x, y0, w / 2, w / 2, 180, 360, 12), [x + w / 2, y1]];
/** Pares de columnas: centro del par, ancho de cada fuste y aire entre los dos. */
const PARES = [[-9.7, 0.8, 0.35], [-3.8, 1.05, 0.5], [3.8, 1.05, 0.5], [9.7, 0.8, 0.35]] as const;
const fustes = PARES.flatMap(([x, w, g]) => [x - g / 2 - w / 2, x + g / 2 + w / 2].map((c) => [c, w] as const));
/** Alturas, de abajo arriba: basamento, imposta, orden gigante, cornisa, ático, cúpula, linterna. */
const IMPOSTA = 4, MURO = 2.8, CORNISA = -5.4, ATICO = -7, BASE = -9.4, RX = 9.8, RY = 6, PIES = BASE - RY - 1.05;

export default enRedondo({ order: 40, id: 'lug-madrid-metropolis', name: 'Madrid, el edificio Metrópolis', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const r = rotulo(V.botella);
    // basamento: tres arcos con su abanico de montante
    const arcos = [[-7.1, 3.3], [0, 4.6], [7.1, 3.3]] as const, arranque = (x: number) => 7.7 + comba(x);
    r.esmalte('Basamento', V.marfil, [banda(R, IMPOSTA, 12)]);
    r.esmalte('Puertas', V.negro, arcos.map(([x, w]) => arcada(x, w, arranque(x), 12)));
    r.filete('Montantes', 0.22, arcos.flatMap(([x, w]) => { const y = arranque(x), k = w / 2 - 0.3; return [[[x - w / 2, y], [x + w / 2, y]] as Pt[], ...[200, 235, 270, 305, 340].map((g): Pt[] => [[x, y], [x + Math.cos((g * Math.PI) / 180) * k, y + Math.sin((g * Math.PI) / 180) * k]])]; }));
    r.perlas('Montantes, botón', 0.75, arcos.map(([x]): Pt => [x, arranque(x)]));
    // imposta y el muro del orden gigante
    r.esmalte('Imposta', V.marfil, [banda(R + 0.6, MURO, IMPOSTA)]);
    r.esmalte('Muro', V.marfil, [banda(R, CORNISA, MURO)]);
    // ventanas, dos pisos, con balcón de hierro dorado
    const vanos = [[-6.75, 2.1], [0, 3.3], [6.75, 2.1]] as const, pisos = [[-4.3, -1.7], [-0.7, 1.7]] as const;
    r.esmalte('Ventanas', V.negro, vanos.flatMap(([x, w]) => pisos.map(([a, b]) => caja(x - w / 2, a + comba(x), x + w / 2, b + comba(x)))), 0.36);
    r.filete('Balcones', 0.26, vanos.flatMap(([x, w]) => pisos.flatMap(([, b]): Pt[][] => { const y = b + comba(x) - 0.8; return [[[x - w / 2 - 0.25, y], [x + w / 2 + 0.25, y]], ...[-0.3, -0.1, 0.1, 0.3].map((t): Pt[] => [[x + t * w, y], [x + t * w, y + 0.75]])]; })));
    // columnas: fuste de marfil; capitel y basa de oro mate, que van pegados a la piedra
    r.esmalte('Columnas', V.marfil, fustes.map(([x, w]) => caja(x - w / 2, CORNISA + 0.85 + comba(x), x + w / 2, MURO - 0.45 + comba(x))), 0.28);
    r.oro('Capiteles', fustes.map(([x, w]): Pt[] => { const y = CORNISA + 0.85 + comba(x); return [[x - w / 2, y], [x + w / 2, y], [x + w / 2 + 0.3, y - 0.6], [x + w / 2 + 0.4, y - 0.8], [x - w / 2 - 0.4, y - 0.8], [x - w / 2 - 0.3, y - 0.6]]; }), { mate: true, sombra: false });
    r.oro('Basas', fustes.map(([x, w]): Pt[] => { const y = MURO - 0.45 + comba(x); return caja(x - w / 2 - 0.25, y, x + w / 2 + 0.25, y + 0.45); }), { mate: true, sombra: false });
    // ático con sus óculos, y la cornisa
    r.esmalte('Ático', V.marfil, [banda(R - 1.6, BASE, ATICO)]);
    r.esmalte('Óculos', V.negro, [-5.2, 0, 5.2].map((x) => ovalo(x, (BASE + ATICO) / 2 + comba(x, R - 1.6), x ? 0.62 : 0.8, 0.8, 16)), 0.32);
    r.esmalte('Cornisa', V.marfil, [banda(R + 0.9, ATICO, CORNISA)]);
    r.filete('Cornisa, friso', 0.26, [Array.from({ length: 13 }, (_, i): Pt => { const x = -R - 0.4 + ((2 * R + 0.8) * i) / 12; return [x, (ATICO + CORNISA) / 2 + comba(x, R + 0.9)]; })]);
    // las cuatro esculturas sobre los pares, de oro mate
    r.oro('Esculturas', PARES.flatMap(([x], i): Pt[][] => { const y = ATICO - 0.05 + comba(x, R + 0.9), s = i < 2 ? -1 : 1, h = Math.abs(x) > 8 ? 0.78 : 0.9;
      return [[[x - 0.85 * h, y], [x + 0.85 * h, y], [x + 0.55 * h, y - 1.4 * h], [x + 0.35 * h, y - 2.4 * h], [x - 0.35 * h, y - 2.4 * h], [x - 0.55 * h, y - 1.4 * h]], ovalo(x, y - 2.85 * h, 0.42 * h, 0.48 * h, 12),
        [[x + s * 0.25 * h, y - 2.2 * h], [x + s * 1.2 * h, y - 3.3 * h], [x + s * 1.45 * h, y - 3.1 * h], [x + s * 0.5 * h, y - 1.7 * h]]]; }), { mate: true, sombra: false });
    // la cúpula de pizarra, con nervios, guirnaldas y lucarnas de oro
    const cupula: Pt[] = [...arco(0, BASE, RX, RY, 180, 360, 24), [RX, BASE + 0.25], [-RX, BASE + 0.25]];
    r.esmalte('Cúpula', V.negro, [cupula], 0.5);
    const nervio = (t: number): Pt[] => Array.from({ length: 10 }, (_, i): Pt => { const a = (i / 9) * (Math.PI / 2) * 0.93; return [Math.cos(a) * RX * t, BASE - Math.sin(a) * RY]; });
    r.filete('Cúpula, nervios', 0.4, [-0.87, -0.5, 0, 0.5, 0.87].map(nervio));
    r.filete('Cúpula, guirnaldas', 0.46, [-0.87, -0.5, 0, 0.5].map((t, i) => { const a = t * RX, b = [-0.5, 0, 0.5, 0.87][i] * RX; return Array.from({ length: 9 }, (_, j): Pt => { const u = j / 8; return [a + (b - a) * u, BASE - 2.6 + Math.sin(u * Math.PI) * 1.1]; }); }));
    r.oro('Lucarnas', [-0.69, -0.25, 0.25, 0.69].map((t) => ovalo(t * RX * 0.98, BASE - 1.05, 0.55, 0.48, 14)), { sombra: false });
    r.filete('Cúpula, cresta', 0.5, [[[-RX + 0.4, BASE + 0.05], [RX - 0.4, BASE + 0.05]]]);
    // linterna y la Victoria alada: alas abiertas y la corona de laurel en alto
    r.oro('Linterna', [[[-1.6, BASE - RY + 0.3], [1.6, BASE - RY + 0.3], [1.1, BASE - RY - 0.55], [-1.1, BASE - RY - 0.55]], ovalo(0, PIES + 0.4, 0.62, 0.48, 14)]);
    const v = (f: readonly Pt[]): Pt[] => f.map(([x, y]): Pt => [x * 0.82, PIES - y * 0.8]), ala: Pt[] = [[0.25, 2.4], [1.1, 3.0], [2.2, 4.1], [3.1, 5.0], [2.9, 4.0], [3.2, 3.6], [2.6, 3.0], [2.7, 2.4], [1.6, 2.0], [0.5, 1.7]];
    r.oro('Victoria alada', [v(ala), v(ala.map(([x, y]): Pt => [-x, y])), v([[-0.75, 0], [0.75, 0], [0.48, 1.4], [0.52, 2.55], [-0.52, 2.55], [-0.48, 1.4]]), v(ovalo(0, 3.0, 0.42, 0.46, 12)),
      v([[0.35, 2.4], [0.7, 3.4], [1.0, 4.2], [0.72, 4.25], [0.44, 3.5], [0.1, 2.55]])]);
    r.raya('Victoria, plumas', 0.18, ...[-1, 1].flatMap((s) => ([[[1.3, 2.4], [2.6, 3.6]], [[1.0, 2.75], [2.4, 4.1]]] as Pt[][]).map((l) => v(l.map(([x, y]): Pt => [s * x, y])))));
    r.filete('Corona de laurel', 0.28, [v([...ovalo(1.0, 4.75, 0.5, 0.45, 12), ovalo(1.0, 4.75, 0.5, 0.45, 12)[0]])]);
    return { bg: bg({ a: V.botella }), layers: [...r.capas(), ...union(), ...pie('Edificio Metrópolis', V.oro, { esquina: 'arriba-izquierda', letra: { font: 'Fraunces Variable', weight: 700 } })] };
  } });
