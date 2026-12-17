import { azar, boton, cada, curva, duo, lleva, look, penumbra, photo, pincelada, pon, text, type Layer, type Nodo, type Pt } from '../../../proyectos/plantillas/_taller/_b';
// un solo clavel, enorme, recortado en papel y montado sobre el borde: vueltas de pétalos anchos y dentados, cada vez más apretadas
let r = azar(19);
const X = 17.5, Y = 15;
const petalo = (a: number, r0: number, r1: number, w: number): Nodo[] => { const u: Pt = [Math.cos(a), Math.sin(a)], p = (R: number, v: number, e?: 1): Nodo => { const x = X + u[0] * R - u[1] * v, y = Y + u[1] * R + u[0] * v; return e ? [x, y, 1] : [x, y]; }, D = 8;
  return [p(r0, -w * 0.16), p(r0 + (r1 - r0) * 0.55, -w * 0.42), ...cada(D * 2 + 1, (i): Nodo => { const t = i / D - 1, R = r1 - (t * t) * (r1 - r0) * 0.26; return i % 2 ? p(R - (r1 - r0) * r(0.05, 0.13), (t * w) / 2, 1) : p(R + r(-0.2, 0.4), (t * w) / 2, 1); }), p(r0 + (r1 - r0) * 0.55, w * 0.42), p(r0, w * 0.16)]; };
const vuelta = (k: number, r0: number, r1: number, w: number, f: number) => cada(k, (i) => curva(petalo(((i + f) / k) * 6.2832, r0, r1 + r(-0.6, 0.6), w))).join('');
const pliegue = (k: number, r0: number, r1: number, f: number) => cada(k, (i) => { const a = ((i + f) / k) * 6.2832; return pincelada([[X + Math.cos(a) * r0, Y + Math.sin(a) * r0, 0.5], [X + Math.cos(a + 0.05) * (r0 + r1) / 2, Y + Math.sin(a + 0.05) * (r0 + r1) / 2, 0.42], [X + Math.cos(a) * r1, Y + Math.sin(a) * r1, 0.1]]); }).join('');
const capa = (t: string, c: string, d: string) => pon('Clavel, vuelta ' + t, c, d, { stroke: 0.24, strokeColor: '#7d0a18' });
export default { order: 9, id: 'temporada-jarana-foto-2', name: 'Jarana con clavel', style: 'Fotos', occasion: 'Canción Criolla',
  make: (s: any) => (r = azar(19), boton(s, '#2a0710', () => [
    photo(66, { photo: '', muestra: 'amigas@600,330,400,250', y: 0, filter: look(duo('#3a0714', '#eec79a')) }),
    { ...penumbra('#3a0714', 0, 36), x: -17, rot: 90, name: 'Sombra del costado' } as Layer,
    pon('Clavel, sombra', '#1c040b', vuelta(7, 4, 18.6, 17, 0.1), { opacity: 0.53 }), capa('de afuera', '#b01423', vuelta(7, 2, 18, 17, 0)), capa('segunda', '#c71a28', vuelta(6, 1, 14.6, 15, 0.45)), pon('Clavel, pliegues', '#7d0a18', pliegue(13, 7.4, 13.2, 0.3)),
    capa('tercera', '#d9262f', vuelta(6, 0.5, 11, 12.4, 0.1)), pon('Clavel, pliegues de adentro', '#8c0c1a', pliegue(11, 4.6, 9.8, 0.1)), capa('cuarta', '#e83e40', vuelta(5, 0.3, 7.6, 9.4, 0.5)), capa('del corazón', '#d9262f', vuelta(4, 0, 4.6, 6.4, 0.2)), capa('cerrada', '#b01423', vuelta(3, 0, 2.3, 3.4, 0.6)),
    text('Jarana', { name: 'Palabra', font: 'Abril Fatface', size: 12.6, color: '#fbe9c6', x: -17.6, y: -1, rot: -90, maxW: 37 }),
  ] as Layer[])) };
