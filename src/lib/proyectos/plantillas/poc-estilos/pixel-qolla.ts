// POC pixel art: Qhapaq Qolla. Montera con aqarapi de mostacilla y borlitas, waq'ollo tejido a punto con su nariz larga, ojos y
// boca calados con ojal rojo, la cruz del caporal; lliclla con pallay, chalina, qepi con la vicuña echada y chicote trenzado.
import type { Template } from '../../../botones/templates/kit';
import { grilla, pixeles, piezaPixel, PX } from './_pixel';

const g = grilla(68, 72);
// el qepi a la espalda, con sus listas
g.elipse(55, 45, 9.4, 10.4, 'q');
for (let y = 35; y <= 56; y++) for (let x = 45; x <= 65; x++) if (g.get(x, y) === 'q' && [40, 41, 49, 50].includes(y)) g.set(x, y, 'y');
for (let x = 45; x <= 65; x++) for (const y of [44, 45]) if (g.get(x, y) === 'q') g.set(x, y, 'G');
g.elipse(55, 45, 9.4, 10.4, 'Q', (x, y) => x > 60 && ((x - 55) / 9.4) ** 2 + ((y - 45) / 10.4) ** 2 > 0.7);
// la vicuña echada encima: lomo canela, panza y babero blancos, patas recogidas, cuello, cabeza, orejas y ojo
g.elipse(53.5, 33, 8.6, 3.4, 'V');
for (let x = 47; x <= 60; x++) g.set(x, 35, 'L').set(x, 36, x % 3 ? 'L' : 'X');
for (let y = 22; y <= 32; y++) { const x = 59 + Math.round((32 - y) * 0.35); g.rect(x, y, x + 2, y, 'V'); g.set(x + 3, y, y > 26 ? 'L' : 'V'); }
g.elipse(64, 20.5, 3.1, 2.1, 'V');
g.dibujo(61, 15, ['.V.V..', '.V.V..', 'VV.VV.', '.....']);
g.set(66, 21, 'X').set(67, 21, 'V').set(64, 20, 'K');
// el waq'ollo: lana blanca tejida a punto (una uve cada cuatro píxeles)
g.elipse(33.5, 37.5, 13.2, 16.6, 'L');
for (let y = 22; y <= 54; y += 3) for (let x = 20; x <= 47; x += 4) { const o = (y / 3) % 2 ? 2 : 0; if (g.get(x + o, y) === 'L' && g.get(x + o + 2, y + 1) === 'L') { g.set(x + o, y, 'l').set(x + o + 2, y, 'l').set(x + o + 1, y + 1, 'l'); } }
g.elipse(33.5, 37.5, 13.2, 16.6, 'S', (x, y) => x > 41 && ((x - 33.5) / 13.2) ** 2 + ((y - 37.5) / 16.6) ** 2 > 0.78);
// la cruz del caporal y la greca negra sobre las cejas
g.rect(32, 22, 35, 29, 'r').rect(29, 24, 38, 25, 'r');
for (let x = 21; x <= 29; x++) g.par(x, x % 2 ? 30 : 31, 'K');
// los ojos calados: el hueco negro, el ojal rojo y la cadeneta negra afuera
g.dibujo(23, 31, ['...KKK...', '..rrrrr..', '.rKKKKKr.', 'rKKKKKKKr', '.rKKKKKr.', '..rrrrr..', '...KKK...'], true);
// los rombos de las mejillas
for (const y of [40, 44, 48]) g.dibujo(20, y - 1, ['.r.', 'rrr', '.r.'], true);
// la nariz larga, tejida aparte y cosida: lisa, con su sombra
for (let y = 33; y <= 48; y++) { const w = y > 44 ? 3 : 2; g.rect(33 - (w - 2), y, 34 + (w > 2 ? 1 : 0), y, 'L'); g.set(35 + (w > 2 ? 1 : 0), y, 'S'); }
g.dibujo(31, 49, ['SSSSSS']);
// la boca: ranura negra con su ojal rojo
g.dibujo(27, 50, ['.rrrrrrrrrrrr.', 'rKKKKKKKKKKKKr', '.rrrrrrrrrrrr.']);
// la montera: copa con lentejuelas y trencilla, galón, y el ala con su filo de oro
g.elipse(33.5, 9.5, 13, 7.4, 'v');
g.rect(8, 14, 59, 14, 'v').rect(4, 15, 63, 16, 'v').rect(6, 17, 61, 17, 'o');
for (let x = 21; x <= 46; x++) { g.set(x, 12, 'o'); g.set(x, 13, 'O'); }
for (const x of [23, 29, 35, 41]) g.rect(x, 6, x + 1, 7, 'w');
// el aqarapi: hilos de mostacilla de dos largos y su borlita de lana, turnando colores
const BORLA = ['r', 'y', 'G'];
for (let x = 7, i = 0; x <= 60; x += 2, i++) {
  const largo = i % 2 ? 3 : 5;
  for (let y = 18; y < 18 + largo; y++) g.set(x, y, y % 2 ? 'w' : 'W');
  g.rect(x, 18 + largo, x + 1, 19 + largo, BORLA[i % 3]);
}
// la lliclla con sus listas y su pallay, la ropa negra con lentejuelas
for (let y = 54; y <= 71; y++) {
  const hw = Math.round(20 + (y - 54) * 2.3), x0 = Math.ceil(33.5 - hw), x1 = Math.floor(33.5 + hw);
  for (let x = x0; x <= x1; x++) g.set(x, y, y <= 64 ? ([57, 58].includes(y) ? 'y' : [62, 63].includes(y) ? 'G' : 'v') : 'K');
  if (y === 60) for (let x = x0 + 2; x <= x1 - 2; x += 6) g.dibujo(x - 1, 59, ['.w.', 'www', '.w.']);
  if (y === 68) for (let x = x0 + 2; x <= x1; x += 5) g.set(x, y, 'w');
}
// la chalina al cuello, con su punta que cae, listas rojas y fleco
g.rect(20, 52, 47, 54, 'L').rect(21, 55, 46, 55, 'S');
g.rect(24, 56, 27, 69, 'L');
for (const y of [60, 61, 64, 65]) g.rect(24, y, 27, y, 'r');
for (const x of [24, 26]) g.set(x, 70, 'L').set(x, 71, 'L');
// el chicote: trenza de cuero en dos tonos que sube ondeando, el mango con sus argollas y la mano
for (let y = 10; y <= 54; y++) { const x = 7 + Math.round(Math.sin(y * 0.33) * 1.8); g.set(x, y, (y % 4) < 2 ? 'b' : 'B').set(x + 1, y, (y % 4) < 2 ? 'B' : 'b'); }
for (let y = 55; y <= 71; y++) g.set(9, y, 'M').set(10, y, 'M');
g.rect(9, 58, 10, 58, 'w').rect(9, 61, 10, 61, 'w');
g.dibujo(5, 50, ['..hhhh..', '.hhhhhh.', 'hhhhhhhp', 'hhhhhhpp', 'hhhhhhhp', 'hhhhhhpp', '.hhhhhp.', '..hhhh..']);

const make = () => piezaPixel({
  fondo: '#123a2c', tramado: '#1a4838', nombre: 'QHAPAQ QOLLA', que: 'Arrieros del Qollao',
  figura: (l) => pixeles(l, g, [
    ['q', 'Qepi', '#7e2a3a'], ['Q', 'Qepi, sombra', '#5f1d2b'], ['V', 'Vicuña', '#b77a3f'], ['X', 'Vicuña, sombra', '#7d5530'], ['L', 'Lana', '#f4efe4'], ['l', 'Lana, punto', '#d9cfbd'], ['S', 'Lana, sombra', '#c4b8a2'],
    ['r', 'Rojo', '#c0262d'], ['K', 'Negro', '#221c1e'], ['v', 'Granate', '#8a1c30'], ['o', 'Oro', '#e9b949'], ['O', 'Oro oscuro', '#a8731c'], ['w', 'Blanco', '#ffffff'], ['W', 'Mostacilla', '#cfd6dc'], ['y', 'Amarillo', '#f5c431'], ['G', 'Verde', '#1f7a4c'],
    ['b', 'Trenza', '#4a2b1a'], ['B', 'Trenza, luz', '#8a5a36'], ['M', 'Mango', '#6d4127'], ['h', 'Mano', '#f0c2a4'], ['p', 'Mano, sombra', '#c99a84'],
  ], -34 * PX, -26.4),
});
export default { order: 2, id: 'poc-pixel-qolla', name: 'POC pixel: Qhapaq Qolla', style: 'POC', occasion: 'Virgen del Carmen', fits: ['square'], make } as Template;
