import { cada, pon, pincelada, poly, text, type Pt } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// la de Belén, con cola; lo demás es para el que viene atrás
const B = '#f8f8f6', X = 40, Y = -48;
const LARGO = [25, 12, 20, 11, 26, 11, 15, 11];
const estrella = poly(cada(16, (i): Pt => { const a = ((i * 22.5 - 90 + 12) * Math.PI) / 180, r = i % 2 ? 7.4 : LARGO[i / 2]; return [X + Math.cos(a) * r, Y + Math.sin(a) * r]; }));
const f = (t: string, name: string, y: number) => text(t, { name, font: 'Anton', size: 30, color: B, y, maxW: 146 });
export default { order: 8, id: 'temp-nav-auto-estrella-2', name: 'Sigo a la estrella', style: 'Tipográfico', occasion: 'Navidad', product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => ({ layers: justas([
    pon('Estrella', B, estrella),
    pon('Cola', B, [pincelada([[17, -52, 7], [-8, -54, 6], [-36, -49, 4.4], [-68, -36, 0.6]]), pincelada([[20, -40, 6], [0, -40.6, 5], [-24, -35, 4], [-48, -25, 0.6]]), pincelada([[20, -63, 5.4], [-4, -67, 4.6], [-26, -66, 3.6], [-52, -59, 0.6]])]),
    f('no me sigas,', 'Frase 1', -3), f('sigo a', 'Frase 2', 28), f('la estrella', 'Frase 3', 59),
  ]) }) };
