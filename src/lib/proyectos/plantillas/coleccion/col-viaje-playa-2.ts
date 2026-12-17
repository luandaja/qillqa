import { cada, curva, gota, lleva, linea, n, ov, pincelada, pon, type Nodo, type Pt } from '../_taller/_b';
import { cerca, cielo, claro, fondoCerca, fondoLejos, horizonte, lejos, tierra } from '../_coleccion';
// caballito de totora parado en la arena: dos atados que se juntan y se levantan en la proa, popa cortada a machete
const CAB = (x: number, y: number, k: number, g: number) => { const q = (p: Nodo[]) => curva(lleva(p, x, y, k, g)); 
  const cuerda = (v: number, w: number, c: number): string => curva(lleva([[-w, v - 0.35, 1], [0, v - 0.35 + c], [w, v - 0.35, 1], [w, v + 0.35, 1], [0, v + 0.35 + c], [-w, v + 0.35, 1]], x, y, k, g));
  return { cuerpo: q([[-2.9, 11, 1], [-3.3, 6], [-3.2, 0], [-2.4, -6], [-1.2, -11.6], [0.2, -16.4, 1], [1, -11.6], [2.2, -6], [3, 0], [3.2, 6], [3, 11, 1], [0.2, 10.4]]), sombra: q([[0.2, -16.4, 1], [1, -11.6], [2.2, -6], [3, 0], [3.2, 6], [3, 11, 1], [1.4, 10.8, 1], [1.6, 4], [1.2, -4], [0.4, -11]]), medio: q([[-0.18, 10.4, 1], [0.12, -11, 1], [0.32, -11, 1], [0.3, 10.4, 1]]), cuerdas: [cuerda(8.4, 3.3, 0.7), cuerda(5.2, 3.35, 0.7), cuerda(1.6, 3.2, 0.7), cuerda(-2, 2.95, 0.6), cuerda(-5.6, 2.45, 0.5), cuerda(-9, 1.75, 0.4)], cana: [-2.1, -1, 1.2, 2.3].map((u) => { const a = lleva([[u, 9.8], [u * 0.92, 2], [u * 0.55, -7]], x, y, k, g); return `M${n(a[0][0])} ${n(a[0][1])}Q${n(a[1][0])} ${n(a[1][1])} ${n(a[2][0])} ${n(a[2][1])}`; }).join('') }; };
const a = CAB(-13.2, -2.4, 0.98, -9), b = CAB(-6.2, -0.4, 0.84, 7);
const esp = (y: number, f: number, g: number) => pincelada(cada(15, (i) => { const t = i / 14, x = -32 + t * 64; return [x, y + Math.sin(t * 8 + f) * 0.55, g * (0.45 + 0.55 * Math.abs(Math.sin(t * 11 + f)))] as const; }));
const P = (p: Nodo[], x = 13.4, y = -0.4) => curva(lleva(p, x, y, 0.8, 0));
export default { order: 3, id: 'col-viaje-playa-2', name: 'Imán de viaje: caballito de totora', style: 'Colección', occasion: 'Viajes', fits: ['square'],
  make: () => horizonte([
    fondoLejos([]), linea('Mar, reflejos', cielo, 0.45, ['M-2 0.8H6M9 0.8H11M1 2H4.6M17 1.6H23M19.6 2.8H22M-24 1H-20']),
    pon('Espuma', claro, [esp(3.1, 0.4, 0.8), esp(4.5, 2.2, 1.5)]),
    fondoCerca([[-18, 4.9], [-9, 5.5], [0, 5], [9, 5.6], [18, 4.6]]),
    // pelícano en su poste
    pon('Poste', tierra, 'M12.2 2.2L14.5 2.2L14.9 8.6L11.7 8.6Z'), pon('Poste, guano', claro, 'M12.2 2.2L14.5 2.2L14.6 4L14 3.4L13.7 4.8L13.1 3.5L12.7 4.2L12.15 3.2Z'),
    pon('Pelícano, buche', lejos, P([[-3.2, -11.8, 1], [-5.8, -9.4], [-8.6, -6], [-10.8, -2.6, 1], [-7.2, -3.4], [-3.8, -5.6], [-2.2, -9]])), pon('Pelícano, pico', tierra, P([[-3.2, -12.2, 1], [-6, -9.8], [-8.8, -6.2], [-10.9, -2.2, 1], [-8, -5.8], [-5.4, -8.6], [-3, -10.8, 1]])),
    pon('Pelícano', tierra, P([[-1.2, -13.6], [0.6, -13], [1.2, -11], [0.6, -8.8], [0.6, -7], [3.4, -5.4], [6.4, -2], [8.4, 2.6], [9.4, 5.4, 1], [6.6, 4.4], [4.4, 3.6], [2.6, 3.4, 1], [2.4, 2.8], [0, 3], [-2, 1.2], [-2.8, -1.8], [-2.4, -4.8], [-1.4, -7.2], [-1.4, -9], [-2.6, -9.8], [-3.6, -11.4], [-2.8, -13]])),
    pon('Pelícano, cabeza y cuello', claro, P([[-1.2, -13.6], [0.6, -13], [1.2, -11], [0.5, -8.6], [0, -6.4], [-1.4, -6.4], [-1.4, -9], [-2.6, -9.8], [-3.6, -11.4], [-2.8, -13]])), pon('Pelícano, ojo', tierra, ov(13.4 - 1.5 * 0.8, -0.4 - 11.9 * 0.8, 0.36)),
    pon('Pelícano, ala', cerca, [P([[0.6, -4.2], [3.6, -3], [6, 0.6], [7.8, 4, 1], [4.6, 2.6], [1.6, 0.6], [0.2, -1.8]])]), pon('Pelícano, patas', cielo, 'M13.1 1.4h.6v1h-.6ZM14.3 1.4h.6v1h-.6Z'),
    // los caballitos parados, secándose
    ...[b, a].flatMap((c, i) => [pon(`Caballito ${i + 1}`, claro, c.cuerpo, { stroke: 0.45, strokeColor: tierra }), pon(`Caballito ${i + 1}, sombra`, cielo, c.sombra), linea(`Caballito ${i + 1}, cañas`, lejos, 0.28, c.cana), pon(`Caballito ${i + 1}, juntura`, tierra, c.medio), pon(`Caballito ${i + 1}, amarras`, tierra, c.cuerdas)]),
    pon('Arena, pie', cerca, curva([[-20, 8.9, 1], [-17, 7.6], [-10, 8], [-3, 7.5], [0, 8.9, 1]])),
  ], { lugar: 'HUANCHACO', dato: 'Trujillo, Perú', fecha: 'ene 2027', numero: 'N.º 3' }) };
