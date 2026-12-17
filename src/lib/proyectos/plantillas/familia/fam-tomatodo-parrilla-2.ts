import { cada, caja, curva, ov, pon, redonda, text, type Layer } from '../_taller/_b';
// termómetro de carne clavado de punta; la columna ya pasó «suela» y marca «otra chela»
const W = '#f8f8f6', N = '#ea7b2e', X = -22, Y = [-38, -9.4, 6.2, 21.8];
const dato = (name: string, t: string, y: number, c = W, size = 8.4) => text(t, { name, font: 'Archivo Black', size, color: c, x: 0, y, maxW: 46 });
const izq = (name: string, t: string, y: number, c: string, size: number) => ({ ...dato(name, t, y, c, size), x: -5.6, align: 'left' as const, maxW: 43 });
export default { order: 7, id: 'fam-tomatodo-parrilla-2', name: 'Punto de cocción', style: 'Gráfico', occasion: 'Día del Padre', product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({ layers: [
    pon('Termómetro', W, [curva([[X - 10, -47, 1], [X - 7, -52.4], [X, -54], [X + 7, -52.4], [X + 10, -47, 1], [X + 10, 24, 1], [X + 6, 28.4], [X + 3, 30, 1], [X + 2.4, 46, 1], [X, 54, 1], [X - 2.4, 46, 1], [X - 3, 30, 1], [X - 6, 28.4], [X - 10, 24, 1]]), redonda(X - 4.6, -48, 6, 72, 3), ...cada(13, (i) => caja(X + 3.4, -41.4 + i * 5.2, i % 3 === 0 ? 6.6 : 3.6, 1.1))], { holes: true }),
    pon('Columna', N, [redonda(X - 3.4, -40, 3.6, 62.8, 1.8)]), pon('Aguja', N, curva([[X + 11.6, Y[0] - 0.2, 1], [X + 17.6, Y[0] - 4.4, 1], [X + 17.6, Y[0] + 4, 1]])),
    { ...dato('Frase', 'otra\nchela', -38, N, 13), x: 15.6, maxW: 43 }, izq('Punto 1', 'suela', Y[1], W, 9), izq('Punto 2', 'a punto', Y[2], W, 9), izq('Punto 3', 'jugoso', Y[3], W, 9),
  ] as Layer[] }) };
