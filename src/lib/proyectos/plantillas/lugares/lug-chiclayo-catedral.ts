// Chiclayo, turismo: Santa María Catedral, de frente, como está hoy: amarilla y blanca. Contado en fotos (Commons, Chiclayo-Peru4.jpg; Andina,
// nov. 2026): dos pisos de seis columnas blancas, tres puertas abajo y cinco vanos arriba, frontón bajo con estatua, dos torres iguales de
// campanario ochavado, cúpula y linterna de casquete rojo. El reloj es uno solo, en la torre derecha; la izquierda lleva ventana de arco.
// En la lámina, el amarillo es oro, el blanco es concha y el reloj es turquesa.
import { bg, type Template } from '../../../botones/templates/kit';
import { copa, type Nodo, type Pt } from './_dibujo';
import { CINABRIO, cinta, CONCHA, LAPIS, ORO, RESINA, rueda, SPONDYLUS, taller, TURQUESA, vano } from './_orfebre';
import { pie } from './_pie';
import { bloque, figura, lleva } from './_sillar';

export default { order: 10, id: 'lug-chiclayo-catedral', name: 'Chiclayo, la Catedral', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = taller(17), LADOS = [-1, 1] as const, T = 15.9;
    const concha = (n: string, f: readonly (readonly Pt[])[], paso = 0, cama = 0.2) => t.incrusta(n, f, CONCHA, { paso, cama });
    // cielo de lapislázuli en plaquitas a escuadra, como el mosaico de las orejeras, y al pie el cinabrio con su filete y sus discos
    t.plaquitas('Lapislázuli', [-28, -28, 28, 14.4], 4.4, 2.5, LAPIS, (x, y) => (Math.abs(x) < 13.6 && y > -1.6) || (Math.abs(x) < 7 && y > -6) || (x < -22 && y < -11) || (x < -9 && y < -22));
    t.echa('Cinabrio', CINABRIO, [bloque(-29, 14.4, 29, 29)]);
    t.encaja(0.83, 0, 14);
    // toda la lámina de oro de atrás: muro alto, torres, campanarios, cúpulas, linternas
    t.repuja('Lámina', [bloque(-12.4, -13, 12.4, -8), ...LADOS.flatMap((s) => [bloque(s * T - 4.5, 1.2, s * T + 4.5, 14.4), bloque(s * T - 4.2, -9.4, s * T + 4.2, 1), bloque(s * T - 3.5, -16.2, s * T + 3.5, -10), bloque(s * T - 0.85, -21.5, s * T + 0.85, -19.75)])], { w: 0.5 });
    t.repuja('Cúpulas', LADOS.map((s) => figura([[s * T - 2.95, -16.7, 1], [s * T - 2.7, -18], [s * T - 1.6, -19.3], [s * T, -19.8], [s * T + 1.6, -19.3], [s * T + 2.7, -18], [s * T + 2.95, -16.7, 1]], 5)), { w: 0.7 });
    t.surco('Gajos', LADOS.flatMap((s) => [-1, 1].map((d): Pt[] => [[s * T + d * 0.4, -19.5], [s * T + d * 1, -18.4], [s * T + d * 1.25, -17]])), 0.2);
    t.incrusta('Casquetes', LADOS.map((s) => figura([[s * T - 1.15, -21.4, 1], [s * T - 0.85, -22.3], [s * T, -22.75], [s * T + 0.85, -22.3], [s * T + 1.15, -21.4, 1]], 4)), [SPONDYLUS[0], SPONDYLUS[0], SPONDYLUS[0]], { paso: 0, cama: 0.18 });
    const cruces = (e: number) => LADOS.flatMap((s) => [bloque(s * T - 0.17 - e, -24.1 - e, s * T + 0.17 + e, -22.7), bloque(s * T - 0.6 - e, -23.65 - e, s * T + 0.6 + e, -23.3 + e)]); t.echa('Resina', RESINA, cruces(0.2)); t.echa('Cruces', ORO[1], cruces(0));
    // galerías hundidas: cinco vanos arriba, tres puertas abajo, cada cual entre dos columnas
    t.echa('Galerías', ORO[4], [bloque(-11.3, 1.8, 11.3, 14.4), bloque(-11.6, -8.2, 11.6, 0)]);
    t.echa('Galerías, muro del fondo', ORO[3], [bloque(-11.3, 3.7, 11.3, 14.4), bloque(-11.6, -6.8, 11.6, 0)]);
    const arcos = [-8.48, -4.24, 0, 4.24, 8.48].map((x) => [x, -0.6, 1.5, 4.5] as const), puertas = [[-8.48, 14.4, 1.5, 6.6], [0, 14.4, 1.9, 8.6], [8.48, 14.4, 1.5, 6.6]] as const, vanos = [...arcos, ...puertas];
    t.echa('Arcos, aro', ORO[1], vanos.map(([x, y, w, h]) => vano(x, y, w + 0.8, h + 0.4)));
    t.echa('Huecos', RESINA, [...vanos.map(([x, y, w, h]) => vano(x, y, w, h)), vano(-T, -0.9, 2.7, 5.8), ...LADOS.flatMap((s) => [vano(s * T, -10.7, 1.9, 4.6), vano(s * T - 2.75, -10.7, 0.75, 4.1, 5), vano(s * T + 2.75, -10.7, 0.75, 4.1, 5), vano(s * T, -20, 0.6, 1.2, 4)])]);
    t.echa('Hojas de puerta', ORO[3], [...puertas.flatMap(([x, , w, h]) => LADOS.map((s) => bloque(x + (s < 0 ? -w / 2 + 0.2 : 0.1), 14.4 - h * 0.66, x + (s < 0 ? -0.1 : w / 2 - 0.2), 14.4))), bloque(-T - 0.14, -6.6, -T + 0.14, -0.9), bloque(-T - 1.35, -3.9, -T + 1.35, -3.62)]);
    t.surco('Sillería', LADOS.flatMap((s) => [7.6, 9.6, 11.6].map((y): Pt[] => [[s * T - 1.8, y], [s * T + 1.8, y]])), 0.24);
    // lo blanco: baranda, seis columnas por piso, cornisas, frontón, estatua
    const X = [-10.6, -6.36, -2.12, 2.12, 6.36, 10.6], aro = (x: number, y: number, w: number, h: number, g: number) => [...vano(x, y, w, h, 10), ...vano(x, y, w - g * 2, h - g, 10).reverse()];
    concha('Concha', [...X.slice(0, 5).flatMap((x) => [0.95, 1.7, 2.45, 3.2].map((d) => bloque(x + d - 0.1, -1.4, x + d + 0.24, -0.2))), bloque(-10.6, -1.95, 10.6, -1.4)], 0, 0.08);
    concha('Columnas', X.flatMap((x) => [figura([[x - 0.42, -7.2, 1], [x + 0.42, -7.2, 1], [x + 0.5, 0, 1], [x - 0.5, 0, 1]], 1), figura([[x - 0.95, -8.3, 1], [x + 0.95, -8.3, 1], [x + 0.45, -7.4, 1], [x - 0.45, -7.4, 1]], 1),
      figura([[x - 0.72, 3.3, 1], [x + 0.72, 3.3, 1], [x + 0.95, 13.3, 1], [x - 0.95, 13.3, 1]], 1), bloque(x - 1.1, 2.2, x + 1.1, 3.1), bloque(x - 1.2, 13.5, x + 1.2, 14.3)]));
    concha('Torres, concha', [...LADOS.map((s) => aro(s * T, 13.7, 5, 9, 0.8)), aro(-T, -0.9, 4, 6.5, 0.6), [...rueda(T, -4.3, 2.6, 22), [T + 2.6, -4.3], [T + 1.75, -4.3], ...rueda(T, -4.3, 1.75, 18).reverse()] as Pt[],
      ...LADOS.flatMap((s) => [...[-3.6, -1.75, 1.75, 3.6].map((d) => bloque(s * T + d - 0.3, -15.7, s * T + d + 0.3, -10.4)), bloque(s * T - 4.3, -16.9, s * T + 4.3, -16)])], 0, 0.16);
    concha('Cornisas', [[[-21.3, 0.2], [21.3, 0.2], [20.6, 1.9], [-20.6, 1.9]], [[-20.9, -10.1], [-11.6, -10.1], [-11.2, -8.4], [-20.3, -8.4]], [[20.9, -10.1], [11.6, -10.1], [11.2, -8.4], [20.3, -8.4]]] as Pt[][], 4.6, 0.25);
    t.incrusta('Reloj', [rueda(T, -4.3, 1.7, 18)], TURQUESA, { paso: 0, cama: 0.16 }); t.echa('Agujas', RESINA, [cinta([[T, -4.2], [T, -5.6]], 0.34), cinta([[T - 0.1, -4.3], [T + 0.95, -3.8]], 0.34)]);
    t.repuja('Frontón', [[[-11.4, -8.5], [0, -12.1], [11.4, -8.5]]], { w: 0.6 });
    concha('Frontón, filo', [cinta([[-12, -8.8], [0, -12.6], [12, -8.8]], 0.75)], 3.6, 0.2);
    t.repuja('Pedestal', [bloque(-3, -14.1, 3, -12.8), bloque(-1.4, -15.3, 1.4, -14)], { w: 0.35 });
    concha('Estatua', [figura([[-1.35, -15.4, 1], [-1.2, -16.6], [-1.5, -18], [-1.1, -19.3], [-0.95, -20.4], [0, -21.1], [0.95, -20.4], [1.1, -19.3], [1.5, -18], [1.2, -16.6], [1.35, -15.4, 1]], 4)], 0, 0.22);
    t.echa('Estatua, pliegues', CONCHA[1], [figura([[-0.55, -19.9], [0, -20.5], [0.55, -19.9], [0.45, -19.2], [0, -18.9], [-0.45, -19.2]], 3)]); t.echa('Estatua, surcos', ORO[3], [cinta([[-1.3, -18], [-0.3, -17.6], [0, -15.5]], 0.2), cinta([[1.3, -18], [0.3, -17.6], [0.2, -17.2]], 0.2), cinta([[0.8, -17], [0.75, -15.5]], 0.18)]);
    // árboles del parque, en turquesa
    const HOJITA: Nodo[] = [[-0.95, -0.5, 1], [0.95, -0.5, 1], [0.8, 0.4], [0, 1], [-0.8, 0.4]], AR = LADOS.map((s) => [s * 27.2, 5.4] as const);
    t.repuja('Troncos', AR.map(([x]) => bloque(x - 0.7, 9, x + 0.7, 14.2)), { w: 0.35 });
    t.engasta('Árboles del parque', AR.map(([x, y], i) => copa(x, y, 4.7, 5.6, 5 + i * 4, 9, 0.09)), TURQUESA[1], { aro: 0.34 });
    t.echa('Árboles, hojas', TURQUESA[2], AR.flatMap(([x, y]) => [[0, -4], [-1.7, -2.2], [1.7, -2.2], [-3, -0.2], [0, -0.2], [3, -0.2], [-1.7, 1.8], [1.7, 1.8], [0, 3.7]].map(([a, b]) => figura(lleva(HOJITA, x + a, y + b, 0, 0.95), 2))));
    t.encaja(1);
    // zócalo: filete de doble línea con puntos, discos que penden y el nombre recortado
    t.lamina([bloque(-29, 14, 29, 15.9)], 0.62); t.puntos(Array.from({ length: 33 }, (_, i): Pt => [-24 + i * 1.5, 14.95]), 0.27);
    t.letrero('CHICLAYO', 0, 20.1, 3.9, 1);
    return { bg: bg({ a: RESINA }), layers: [...t.capas(), ...pie('Catedral de Chiclayo', ORO[0], { cantonera: CINABRIO, filo: ORO[1] })] };
  } } satisfies Template;
