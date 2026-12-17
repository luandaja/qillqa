import { arco, azar, boton, cada, curva, linea, ov, pon, type Layer } from '../../../proyectos/plantillas/_taller/_b';
import { ligero } from '../../../proyectos/plantillas/lugares/_retablo';
import { anillo, en, gajo, tela, varillas } from '../../../proyectos/plantillas/_taller/_navidad-sombrilla';
// diciembre en Cusco desde arriba: el paraguas, la lluvia y los adoquines mojados
const X = 0, Y = 0, R = 23.5, G = 11, r = azar(77);
const piedras: [string, number][] = []; for (let j = 0, y = -35.6; y < 35; j++, y += 5.9) for (let x = -40 + (j % 2) * 4; x < 38;) {  const w = r(7, 10.4), q = () => r(-0.35, 0.35); piedras.push([curva([[x + 0.4 + q(), y + 0.5], [x + w / 2, y + 0.25 + q()], [x + w - 0.5 + q(), y + 0.6], [x + w - 0.3, y + 2.6], [x + w - 0.6 + q(), y + 5.2], [x + w / 2, y + 5.4 + q()], [x + 0.5 + q(), y + 5.1], [x + 0.3, y + 2.6]]), r()]); x += w; }
const p = en(X, Y), salpica = [[17, 25.5], [52, 27], [101, 26.6], [139, 26], [171, 26.5], [207, 25.8], [243, 27], [286, 25.4], [322, 26.6], [45, 36], [135, 37], [225, 36], [315, 37]];
const gotas = cada(18, (i) => { const [x, y] = p(i * 20 + r(-6, 6), i % 2 ? r(5, 9.6) : r(19.6, 20.6)); return ov(x, y, r(0.3, 0.6)); });
export default { id: 'stickers-me-derrito-2', name: 'Navidad con lluvia', style: 'Ilustrado', occasion: 'Navidad',
  make: (s: any) => boton(s, '#1d3338', () => [
    pon('Adoquines', '#3a565b', piedras.filter((q) => q[1] <= 0.6).map((q) => ligero(q[0], 10))), pon('Adoquines mojados', '#4e6f74', piedras.filter((q) => q[1] > 0.6).map((q) => ligero(q[0], 10))),
    linea('Gotas en el suelo', '#b9d3d3', 0.35, salpica.map(([g, d]) => { const [x, y] = p(g, d); return ov(x, y, 1.5) + ov(x, y, 0.6); })),
    pon('Sombra', '#0e1f23', tela(X + 1.4, Y + 2, R, 8, 0.07, G), { opacity: 0.6 }),
    pon('Paraguas', '#c81f26', tela(X, Y, R, 8, 0.07, G)), pon('Paraguas, gajos en sombra', '#a5141d', [2, 3, 4].map((i) => gajo(X, Y, R, 8, 0.07, i, G))), pon('Paraguas, gajo con luz', '#dd3a34', [6, 7].map((i) => gajo(X, Y, R, 8, 0.07, i, G))),
    linea('Varillas', '#7d0d16', 0.4, varillas(X, Y, R, 8, G)),
    pon('Faja', '#fff3dc', anillo(X, Y, 11.4, 18.6), { holes: true }),
    pon('Puntera', '#1b1416', ov(X, Y, 1.5)), pon('Puntera, luz', '#f3ead9', ov(X - 0.4, Y - 0.4, 0.45)),
    pon('Gotas que resbalan', '#ffd9cf', gotas),
    arco('Navidad con lluvia', 15, 'arriba', { name: 'Frase', font: 'Fraunces Variable', weight: 900, size: 5, color: '#a5141d', maxW: 46 }, Y), arco('Cusco', 15, 'abajo', { name: 'Lugar', font: 'Fraunces Variable', weight: 900, size: 5, color: '#a5141d', maxW: 30 }, Y),
  ] as Layer[]) };
