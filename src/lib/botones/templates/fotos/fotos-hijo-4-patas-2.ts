import { hueco, boton, curva, girar, linea, ov, pon, redonda, text, type Layer } from '../../../proyectos/plantillas/_taller/_b';
// el aro es el collar: cuero, hebilla a la derecha y la chapita con el nombre colgando abajo
const R0 = 19.4, R1 = 27, aro = (a: number, b: number) => ov(0, 0, b) + ov(0, 0, a);
const en = (g: number, r: number) => [Math.cos((g * Math.PI) / 180) * r, Math.sin((g * Math.PI) / 180) * r] as const;
export default { order: 3, id: 'fotos-hijo-4-patas-2', name: 'Hijo de 4 patas (collar)', style: 'Fotos', occasion: 'Mascotas',
  make: (s: any) => boton(s, '#1f4a45', () => [
    { ...hueco('circle', 40, 0, 0), w: 44, y: 0, photo: '', muestra: 'perro@500,390,600,390' },
    pon('Cuero', '#7a3f1e', aro(R0, R1), { holes: true }), pon('Cuero, luz', '#95542b', aro(R1 - 1.2, R1), { holes: true }), pon('Cuero, sombra', '#54280f', aro(R0, R0 + 1.2), { holes: true }),
    pon('Ojales', '#2c1408', [-62, -48, -34, 34].map((g) => { const [x, y] = en(g, 23.3); return ov(x, y, 0.95); })),
    // hebilla
    ...girar([
      pon('Punta del collar', '#95542b', curva([[-2.7, -13, 1], [0, -14.6], [2.7, -13, 1], [3.1, -3, 1], [-3.1, -3, 1]])),
      pon('Hebilla', '#e0ac3c', redonda(-5.2, -5.2, 10.4, 9.6, 2) + redonda(-3.3, -3.3, 6.6, 5.8, 0.8), { holes: true }), linea('Hebilla, canto', '#8d6216', 0.3, redonda(-5.2, -5.2, 10.4, 9.6, 2)), pon('Clavillo', '#f2cd6c', curva([[-0.8, 4.2, 1], [0.8, 4.2, 1], [0.6, -5.6], [0, -6.4], [-0.6, -5.6]])), linea('Clavillo, canto', '#8d6216', 0.25, curva([[-0.8, 4.2, 1], [0.8, 4.2, 1], [0.6, -5.6], [0, -6.4], [-0.6, -5.6]])),
      pon('Pasador', '#54280f', redonda(-4, 7.4, 8, 2.8, 0.7)),
    ], -4, 22.9, 1.2).map((l) => l),
    linea('Argolla', '#8d6216', 1.5, ov(0, 16.6, 2.3)), linea('Argolla, luz', '#f2cd6c', 0.8, ov(0, 16.6, 2.3)),
    pon('Chapita', '#e0ac3c', ov(0, 21.4, 5.9)), linea('Chapita, canto', '#8d6216', 0.35, ov(0, 21.4, 5.2)), text('Moyo', { name: 'Nombre', font: 'DM Serif Display', size: 4.6, color: '#3d240a', y: 21.5, maxW: 8.8 }),
  ] as Layer[]) };
