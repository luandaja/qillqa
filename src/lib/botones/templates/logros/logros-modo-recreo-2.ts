import { boton, cada, curva, hebras2, linea, lleva, ov, pon, text, type Layer, type Nodo } from '../../../proyectos/plantillas/_taller/_estudio-pita';
// el trompo baila y la pita, al soltarse, da tres vueltas y acaba subrayando lo que se escriba
const G = 13, X = 1.5, Y = -14.4, K = 0.98, q = (p: Nodo[]) => curva(lleva(p, X, Y, K, G));
const CUERPO: Nodo[] = [[-3, -13.4], [0, -14.2], [3, -13.4], [3.4, -11.4], [2.8, -9.8, 1], [8.6, -8], [12.2, -3.4], [11.6, 1.4], [7.6, 7], [2.8, 12], [1.5, 14.4, 1], [-1.5, 14.4, 1], [-2.8, 12], [-7.6, 7], [-11.6, 1.4], [-12.2, -3.4], [-8.6, -8], [-2.8, -9.8, 1], [-3.4, -11.4]];
const anillo = (y: number, w: number, h: number): Nodo[] => [[-w, y, 1], [-w * 0.5, y + 1.5], [0, y + 2], [w * 0.5, y + 1.5], [w, y, 1], [w * 0.985, y + h, 1], [w * 0.5, y + h + 1.5], [0, y + h + 2], [-w * 0.5, y + h + 1.5], [-w * 0.985, y + h, 1]];
const vuelta = cada(19, (i): Nodo => { const a = 2.2 + i * 0.62, k = 1 - i * 0.012; return [-1.8 + Math.cos(a) * (17 - i * 0.3) * k, 1.6 + i * 0.06 + Math.sin(a) * (4.2 - i * 0.05) * k]; });
// la punta suelta baja por la izquierda y subraya
const COLA: Nodo[] = [[-21.4, 4.5], [-23.2, 7.6], [-20.6, 15.4], [-13, 20.6], [0, 22.2], [10, 21.4], [15.4, 18.8], [18.6, 19.6], [16.8, 21.8], [14.6, 20]];
export default { order: 6, id: 'logros-modo-recreo-2', name: 'Recreo', style: 'Ilustrado', occasion: 'Día del Niño',
  make: (s: any) => boton(s, '#2c7355', () => [
    linea('Cancha', '#4f9474', 1.1, ['M-40 -9L40 -19', 'M14 -40C10 -28 18 -16.2 18 -16.2']), pon('Sombra del trompo', '#1d5740', ov(1.4, 4, 8.6, 1.7)),
    ...hebras2('Pita de atrás', [[...vuelta.slice(0, 17), [-22, 4.6], [-23, 7]] as Nodo[]]),
    pon('Clavo', '#c9d0d6', q([[-1, 14, 1], [1, 14, 1], [0.7, 16.6], [0, 19, 1], [-0.7, 16.6]])), pon('Clavo, filo', '#7f8a93', q([[0.2, 14, 1], [1, 14, 1], [0.7, 16.6], [0, 19, 1]])),
    pon('Madera', '#d48f48', q(CUERPO)), pon('Madera, luz', '#f0bd78', q([[-2.4, -12.8], [-0.8, -13.4], [-1.4, -9.8], [-6.4, -6.8], [-8.6, -2], [-7, 3.4], [-3.4, 9], [-2.2, 12.6, 1], [-7.2, 6.6], [-11, 1.2], [-11.4, -3.4], [-8, -7.4], [-2.6, -9.6]])), pon('Madera, sombra', '#9c5b24', q([[2.8, -13.2], [3.4, -11.4], [2.8, -9.8, 1], [8.6, -8], [12.2, -3.4], [11.6, 1.4], [7.6, 7], [2.8, 12], [1.5, 14.4, 1], [0.6, 14.4, 1], [3.4, 8.6], [7, 2.4], [8, -2.6], [5.4, -7], [1.4, -9.2, 1], [2, -11.4]])),
    pon('Franja roja', '#c8321f', q(anillo(-3.6, 12.1, 2.9))), pon('Franja crema', '#fbe9c6', q(anillo(0.6, 11.7, 1.2))), pon('Franjas en sombra', '#000000', q([[7.2, -2, 1], [12.1, -3.6, 1], [11.4, 1.9, 1], [7.4, 3, 1]]), { opacity: 0.15 }),
    linea('Torneado', '#9c5b24', 0.45, [q([[-8.6, 6, 1], [-4, 7.6], [0, 8.1], [4, 7.6], [8.6, 6, 1], [4, 7.65], [0, 8.15], [-4, 7.65]]), q([[-3, -9.6, 1], [0, -9], [3, -9.6, 1], [0, -9.05]])]),
    ...hebras2('Pita', [COLA]),
    text('recreo', { name: 'Palabra', font: 'Pacifico', size: 16.4, color: '#fbe9c6', y: 12.8, maxW: 41, outline: 0.6, outlineColor: '#123f2c' }),
  ] as Layer[]) };
