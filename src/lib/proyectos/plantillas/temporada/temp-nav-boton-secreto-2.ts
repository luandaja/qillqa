import { boton, caja, pon, text } from '../_taller/_b';
// la etiqueta de «hola, mi nombre es», delatando a quien la lleva puesta
const V = '#12613f', C = '#fff6e2';
export default { order: 41, id: 'temp-nav-boton-secreto-2', name: 'Amigo secreto (etiqueta)', style: 'Tipográfico', occasion: 'Navidad',
  make: (s: any) => boton(s, V, () => [
    pon('Papel', C, caja(-40, -6.2, 80, 22.4)),
    text('HOLA,', { name: 'Saludo', font: 'Anton', size: 11, color: C, y: -19, spacing: 0.4 }), text('soy el amigo secreto de', { name: 'Frase', font: 'Bricolage Grotesque Variable', weight: 700, size: 4, color: C, y: -10.2, maxW: 46 }),
    text('Ximena', { name: 'Nombre', font: 'Permanent Marker', size: 16, color: '#1a2350', y: 5, rot: -4, maxW: 47 }),
    text('no le digas', { name: 'Remate', font: 'Bricolage Grotesque Variable', weight: 700, size: 4, color: C, y: 20.6, maxW: 32 }),
  ]) };
