// Parámetros compartidos de las dos vistas del polo.
export const POLO = {
  paso: 0.55, margen: 6, piso: 4.5, luz: [-0.55, 0.6, 0.75],
  tono: { blanco: 0.75, gama: 0.75, brillo: 0.155, gamaBrillo: 2, llave: 0.85, pelusa: 0.7, base: 0.08, piso: 0.5 },
  sim: {
    semilla: 7, dt: 1 / 1600, tiempo: 2.6, gravedad: 300, flexion: 160, rigCuello: 30, frunce: 0.965, holgura: 0.07, roce: 0.25, pared: -9.5, mecer: 0.3, tiro: [0, 0],
    // y, medio ancho, fondo adelante, fondo atrás, exponente del óvalo
    perfil: [[-84, 21, 6, 5, 2.2], [-64, 21, 6.2, 5, 2.2], [-46, 20.5, 7.6, 5, 2.2], [-22, 21, 9, 6.6, 2.2], [-8, 20.5, 6, 6.2, 2.2], [6, 21, 5, 5.4, 2.2]],
    brazo: { x: 15.5, y: -11.2, a: 6.7, b: 4.6, de: 0.2, hasta: [0.9, 0.84] },
  },
};
