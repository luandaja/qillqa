import { azar, boton, cada, curva, hoja, n, ov, pincelada, text, type Layer, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
import { lienzo } from '../../../proyectos/plantillas/lugares/_retablo';
const C = { papa: '#f4b92f', papa2: '#d8932a', papa3: '#ffd764', palta: '#9dba45', palta2: '#6f9133', palta3: '#c6d877', may: '#fdf0d2', pollo: '#f3ddbb', pollo2: '#d3ac7c', clara: '#fffaf0', clara2: '#e6dcc8', yema: '#f7a823', yema2: '#ffc95a', ace: '#3d2233', ace2: '#7a4d68', aji: '#d9341f', lec: '#79a93f', lec2: '#b7cf72', plato: '#e8e0cc', plato2: '#b9c6b4' };
const X0 = -23, X1 = 2.6;
let r = azar(6);
// canto de una capa: desigual, como sale del molde
const lado = (y: number, g: number, s: number): Nodo[] => { const q = azar(s); return cada(9, (i): Nodo => { const x = X0 + ((X1 - X0) * i) / 8; return i === 0 || i === 8 ? [x + (i ? -0.2 : 0.2), y + q(-g, g) * 0.4] : [x, y + q(-g, g)]; }); };
const capa = (y0: number, y1: number, g0: number, g1: number, s: number, panza = 0.5) => { const a = lado(y0, g0, s), b = lado(y1, g1, s + 9).reverse(); return curva([...a, [X1 + panza, (y0 + y1) / 2], ...b, [X0 - panza, (y0 + y1) / 2]]); };
export default { order: 10, id: 'familia-mi-causita-2', name: 'Mi causita (causa limeña)', style: 'Gráfico', occasion: 'Amistad',
  make: (s: any) => (r = azar(6), boton(s, '#12402f', () => { const l = lienzo();
    l.pinta('Plato, sombra', '#0b2a1f', ov(-9.6, 18.8, 22, 3.6)); l.pinta('Plato', C.plato, ov(-10, 16.8, 21.4, 4.2)); l.pinta('Plato, hondo', C.plato2, ov(-10, 16.2, 17.6, 2.7)); l.pinta('Lechuga', C.lec, curva([[-25.4, 15.2], [-22.4, 12.6], [-18, 14], [-13, 12.8], [-8, 14], [-3, 12.8], [1, 12.9], [5, 14.4], [4.6, 17.2], [1.4, 16.8], [-4.6, 17], [-9.4, 18.2], [-14.4, 17], [-19.4, 18], [-23.4, 16.8]]));
    // de abajo hacia arriba: papa, palta, pollo, papa
    l.pinta('Papa amarilla', C.papa, capa(6.4, 15.2, 0.5, 0.35, 11)); l.pinta('Palta', C.palta, capa(1.2, 8, 0.5, 0.75, 23, 0.9)); l.pinta('Pollo con mayonesa', C.pollo, capa(-5, 2.6, 0.6, 0.8, 37, 1)); l.pinta('Papa amarilla, arriba', C.papa, capa(-13, -3.8, 0.4, 0.8, 41));
    l.pinta('Papa, sombra', C.papa2, capa(13.4, 15.2, 0.3, 0.35, 11, 0.1), curva([...lado(-5.2, 0.35, 43), ...lado(-3.8, 0.7, 50).reverse()])); l.pinta('Papa, luz', C.papa3, curva([...lado(-13.1, 0.3, 41), ...lado(-11.9, 0.35, 70).reverse()]));
    for (let i = 0; i < 26; i++) { const ar = i % 2, y = ar ? r(-10.8, -6) : r(8.4, 12.8), x = r(X0 + 2, X1 - 2); l.pinta(i % 3 ? 'Papa, grumos' : 'Papa, ají', i % 3 ? C.papa2 : C.aji, ov(x, y, r(0.2, 0.5), r(0.16, 0.34))); }
    l.pinta('Palta, sombra', C.palta2, curva([...lado(5.2, 0.5, 61), ...lado(6.5, 0.5, 70).reverse()])); for (let i = 0; i < 8; i++) { const x = X0 + 2 + i * 3.1; l.pinta('Palta, luz', C.palta3, pincelada([[x - 1.6, 3.5 + r(-0.6, 0.6), 0.15], [x, 3.1 + r(-0.5, 0.5), 0.8], [x + 1.4, 3.7, 0.2]])); }
    for (let i = 0; i < 14; i++) { const x = X0 + 1.4 + i * 1.82, y = -1.1 + r(-1.6, 1.6), g = r(-0.9, 0.9); l.pinta(i % 3 ? 'Pollo, hilachas' : 'Pollo, mayonesa', i % 3 ? C.pollo2 : C.may, pincelada([[x - 1.5, y - g, 0.15], [x, y + r(-0.4, 0.4), 0.75], [x + 1.6, y + g, 0.15]])); }
    // encima: huevo, aceituna y su rodajita de ají
    const H = (p: Nodo[], dx: number) => curva(p.map(([x, y]): Nodo => [x * 0.94 + dx, y + 0.6]));
    l.pinta('Huevo, sombra', C.papa2, ov(-13.6, -12.2, 7.4, 1)); l.pinta('Huevo, canto', C.clara2, H([[-19.4, -13.4], [-18.2, -18.6], [-11.6, -21.2], [-5, -18.8], [-3.6, -13.4], [-11.6, -11.8]], -2.8)); l.pinta('Huevo', C.clara, H([[-19, -15], [-17.4, -19], [-11.6, -21.2], [-5.8, -19.2], [-4, -15.2], [-11.6, -13]], -2.8)); l.pinta('Yema', C.yema, ov(-13.6, -16.4, 4, 2.6)); l.pinta('Yema, luz', C.yema2, ov(-14.4, -17.2, 2.3, 1.15));
    l.pinta('Aceituna', C.ace, H([[-2.4, -15.4], [0.4, -18.4], [4.2, -18], [6, -15.2], [4.4, -12.6], [0.6, -12.2]], -4)); l.pinta('Aceituna, luz', C.ace2, H([[-0.6, -15.6], [1, -17.4], [3.2, -17.3], [1.4, -16.3]], -4)); l.pinta('Aceituna, hueco', '#1a0d16', ov(0.3, -14.6, 0.75, 0.95));
    return [...l.capas(), text('mi', { name: 'Frase', font: 'Fraunces Variable', weight: 900, size: 6.2, color: '#f8efd9', x: 9.1, y: -5.6, maxW: 13 }), text('causita', { name: 'Frase, segunda línea', font: 'Fraunces Variable', weight: 900, size: 6.2, color: '#f8efd9', x: 15.6, y: 1, maxW: 22 })] as Layer[]; })) };
