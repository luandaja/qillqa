import { boton, text, type Layer } from '../../../proyectos/plantillas/_taller/_b';
import { LANA, tejido, telar } from '../../../proyectos/plantillas/_taller/_cusco-tela';
// media lliklla: tres pallay (t'ika, la flor; ñawi, el ojo; q'enqo, el zigzag) y debajo la pampa lisa
const FLOR = ['....c....', '.cc.c.cc.', '.ccc.ccc.', '..c.r.c..', 'cc.rrr.cc', '..c.r.c..', '.ccc.ccc.', '.cc.c.cc.', '....c....'];
export default { order: 8, style: 'Andino', id: 'andino-franja-sumaq-2', name: 'Sumaq tejido',
  make: (s: any) => boton(s, LANA.s, () => { const t = telar('s');
    const orilla = (y: number, a: any, b: any) => { t.franja(y, 1, a); t.franja(y + 1, 1, b); };
    // flor
    t.franja(0, 5, 'v'); t.donde(1, 4, (x, y) => (x + (y - 1)) % 6 < 2 && 'c'); orilla(5, 'c', 'r');
    t.franja(7, 11, 'a'); for (let x = -5; x < 84; x += 14) { t.figura(x + 1, 8, FLOR); t.figura(x + 12, 11, ['.r.', 'rcr', '.r.']); } orilla(18, 'r', 'c');
    // ojo
    t.franja(20, 2, 's'); t.franja(22, 11, 'c'); for (let x = -1; x < 90; x += 12) { t.rombo(x, 27, ['r', 'r', 'c', 'a', 'a', 'c']); t.p(x, 27, 'r'); t.rombo(x + 6, 22, ['v', 'v', 'v']); t.rombo(x + 6, 32, ['v', 'v', 'v']); } t.franja(21, 1, 's'); t.franja(33, 2, 's'); orilla(35, 'c', 'r');
    // zigzag
    t.franja(37, 10, 'v'); t.donde(37, 47, (x, y) => { const m = ((x % 12) + 12) % 12, z = m < 6 ? m : 11 - m, d = y - 38 - z; return d >= 0 && d < 2 ? 'c' : d === 3 ? 'r' : null; }); orilla(47, 'r', 'c'); t.cerros(50, 'c');
    return [...tejido(t), text('SUMAQ', { name: 'Palabra', font: 'Alfa Slab One', size: 12.4, color: LANA.c, y: 14.6, maxW: 43 })] as Layer[]; }) };
