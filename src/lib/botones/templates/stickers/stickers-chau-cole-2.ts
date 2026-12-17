import { boton, caja, curva, linea, ov, pincelada, pon, text, type Layer, type TextLayer } from '../../../proyectos/plantillas/_taller/_b';
import { escudo } from '../../../proyectos/plantillas/_taller/_estudio-escudo';
// la camisa del último día: bolsillo, botones y todos los plumones del salón
const AZ = '#1f3fa8', RO = '#cf2436', VE = '#1d7a4a', MO = '#7a2f9c', NE = '#22222c', NA = '#e2641c';
const f = (name: string, maxW: number, t: string, font: string, size: number, color: string, x: number, y: number, rot: number, o: Partial<TextLayer> = {}) => text(t, { name, font, size, color, x, y, rot, maxW, ...o });
export default { order: 13, id: 'stickers-chau-cole-2', name: 'Camisa firmada', style: 'Ilustrado', occasion: 'Graduación',
  make: (s: any) => boton(s, '#f7f7f2', () => [
    pon('Pliegues', '#e6e8e8', [pincelada([[-27, -40, 1], [-24, -16, 3], [-28, 10, 2], [-25, 40, 1]]), pincelada([[26, -10, 0.5], [24, 10, 2.6], [27, 40, 2]]), pincelada([[-6, 26, 0.4], [-9, 33, 2.4], [-8, 42, 2]])]),
    pon('Pechera', '#eceeee', caja(7.4, -40, 7.6, 80)), linea('Pechera, costuras', '#c9cdd0', 0.3, ['M8.3 -40V40', 'M14.1 -40V40'], { dash: 0.8 } as any),
    pon('Cuello', '#ffffff', curva([[-12, -40, 1], [-13.6, -27, 1], [-1.6, -17.6, 1], [11.2, -28, 1], [22.6, -18.4, 1], [33, -29, 1], [30, -40, 1]])), linea('Cuello, canto', '#c3c8cc', 0.5, 'M-13.6 -27L-1.6 -17.6L11.2 -28L22.6 -18.4L33 -29'),
    pon('Botones', '#ffffff', [ov(11.2, -14, 1.5), ov(11.2, 2, 1.5), ov(11.2, 18, 1.5)]), linea('Botones, canto', '#a9b0b6', 0.35, [-14, 2, 18].map((y) => ov(11.2, y, 1.5))), pon('Ojales', '#8a9299', [-14, 2, 18].flatMap((y) => [ov(10.75, y, 0.26), ov(11.65, y, 0.26)])),
    pon('Bolsillo', '#fdfdfa', curva([[-22, 2, 1], [3, 2, 1], [3, 22, 1], [-9.5, 27, 1], [-22, 22, 1]])), linea('Bolsillo, costura', '#b9bfc4', 0.35, ['M-22 2H3V22L-9.5 27L-22 22Z', 'M-22 5H3'], { dash: 0.9 } as any),
    ...escudo('#2a4a9c', 0.2, -15, 13.4),
    f('Frase', 53, 'chau, cole', 'Permanent Marker', 13.4, AZ, -1, -6.4, -9),
    f('Mensaje 1', 21.8, 'no cambies', 'Caveat Variable', 5.6, RO, -14.6, -15.4, -14, { weight: 700 }), f('Firma 1', 17, 'Kenneth', 'Pacifico', 4.6, VE, 2.6, -22.4, 8),
    f('Mensaje 2', 30, 'me debes 5 soles', 'Caveat Variable', 5.4, NE, -4.6, 7.6, 4, { weight: 700 }), f('Firma 2', 18, 'Amaru', 'Permanent Marker', 5.4, NA, -3, 15.2, -12), f('Mensaje 3', 11.4, 'suerte', 'Pacifico', 4.2, RO, 20.4, 7.8, -12), f('Firma 3', 10.6, 'Remy', 'Caveat Variable', 5.6, VE, 17.9, 14.2, 5, { weight: 700 }), f('Firma 4', 10, 'Raúl', 'Permanent Marker', 4.2, MO, -23.4, 7.4, -72), f('Mensaje 4', 27, '5.º B por siempre', 'Caveat Variable', 4.5, AZ, -2.6, 20.8, -5, { weight: 700 }),
    linea('Rúbricas', NE, 0.45, ['M15.6 -0.8C18 -4.8 20 -3.4 18.6 0C17.6 2.6 20.4 -3 22 -1.8C23.4 -0.8 20 2.2 23 0.8C25 -0.2 25.6 -1.4 27 -0.6M15.4 3C19 1.6 23 1.6 26.6 2.2']),
  ] as Layer[]) };
