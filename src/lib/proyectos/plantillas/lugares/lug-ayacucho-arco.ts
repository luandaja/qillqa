// Ayacucho, turismo: un retablo abierto. Dos pisos, como en los cajones de San Marcos: arriba, el Arco del Triunfo del jirón 28 de
// Julio con sus cerros; abajo, la gente de fiesta, en figuras de pasta: tinya, wakrapuku y baile. En las puertas y el frontón,
// flores a pincel que se corresponden a los dos lados.
import { bg, type Template } from '../../../botones/templates/kit';
import { poly, type Nodo } from './_dibujo';
import { acanto, ANILINA as C, cabeza, curva, espejo, flor, gota, hombre, letras, lienzo, mujer, pelos, petalo, PIEL, punto, zarcillo } from './_retablo';
import { pie } from './_pie';

const caja = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;

export default { order: 14, id: 'lug-ayacucho-arco', name: 'Ayacucho, el Arco del Triunfo en su retablo', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = lienzo(), P = 4.6; // P: piso de arriba
    l.pinta('Mesa', C.morado, caja(-28, 13.4, 56, 14.6)); l.pinta('Mesa, filo', C.rosa, caja(-28, 13.2, 56, 0.8));
    // puertas: se abren hacia quien mira, por eso la orilla de afuera es más alta
    espejo((s) => {
      const p = (k: number): Nodo[] => [[(13.8 + k) * s, -13 + k, 1], [(23.4 - k) * s, -15 + k * 1.1, 1], [(23.4 - k) * s, 16.6 - k * 1.1, 1], [(13.8 + k) * s, 14.8 - k, 1]];
      l.pinta('Filo rojo', C.rojo, curva(p(0))); l.pinta('Tablas blancas', C.blanco, curva(p(0.85)));
      const cx = 18.6 * s, cy = 0.8;
      espejo((v) => { // arriba y abajo, en espejo: clavel entre dos hojas
        espejo((w) => { const [o, c] = acanto([cx + 0.1 * w, cy + 2.7 * v], [cx + 2.2 * w, cy + 12.4 * v], 1.6, -0.7 * w * v, 3, (w * v) as 1 | -1); l.pinta('Hojas', C.bosque, o); l.pinta('Hojas, luz', '#7dbb4c', c); });
        for (const d of [-0.55, 0.55, 0]) { const a = (Math.PI / 2 + d) * v; l.pinta('Puertas, clavel', C.rojo, petalo(cx, cy + 7 * v, a, 0, 4.4 - Math.abs(d), 2, 'onda')); l.pinta('Puertas, clavel, pelos', C.rosa, pelos(cx, cy + 7 * v, a, 0.2, 2.9, 1.2, 3, 5 + d * 4)); }
      });
      [0, 1].forEach((f) => flor(l, f ? 'Rosetón azul' : 'Rosetón rojo', cx, cy, [{ k: 4, r0: 0.5, r1: 3.5, w: 2.4, tipo: 'corazon', fase: f / 2, color: f ? C.azul : C.rojo }], []));
      l.pinta('Rosetón azul', C.azul, punto(cx, cy, 1.35)); l.pinta('Ojos de flor', C.amarillo, punto(cx, cy, 0.92));
    });
    // frontón
    l.pinta('Filo rojo', C.rojo, poly([[-14, -14.1], [0, -23.4], [14, -14.1]])); l.pinta('Tablas blancas', C.blanco, poly([[-11.1, -14.2], [0, -21.8], [11.1, -14.2]]));
    flor(l, 'Flor del frontón', 0, -14.4, [{ k: 10, r0: 0.8, r1: 5, w: 3, tipo: 'corazon', color: C.rosa, solo: (a) => Math.sin(a) < 0.1 }, { k: 10, r0: 0.4, r1: 2.8, w: 1.6, fase: 0.5, color: C.morado, solo: (a) => Math.sin(a) < 0.1 }], [[1.3, C.amarillo]]);
    espejo((s) => { const [o, c] = acanto([4.8 * s, -15], [10.6 * s, -14.8], 1.2, 0.5 * s, 3, s > 0 ? -1 : 1); l.pinta('Hojas', C.bosque, o); l.pinta('Hojas, luz', '#7dbb4c', c); });
    // la caja y sus dos pisos
    l.pinta('Caja', C.rojo, caja(-14, -14.2, 28, 29.6)); l.pinta('Cielo', C.celeste, caja(-12.9, -13, 25.8, 17.6)); l.pinta('Piso de abajo', C.amarillo, caja(-12.9, 5.8, 25.8, 8.6));
    l.pinta('Cerros', C.bosque, curva([[-12.9, P, 1], [-12.9, -4.6, 1], [-10.6, -6.4], [-7, -5], [-3, -3], [3, -3.4], [7, -6.2], [10.4, -8], [12.9, -6.2, 1], [12.9, P, 1]]));
    // casas con teja a los lados de la calle
    for (const [x, w, y] of [[-12.9, 3.6, -0.4], [9.3, 3.6, 0]] as const) { l.pinta('Casas', '#ffe08a', caja(x, y, w, P - y)); l.pinta('Casas, teja', C.naranja, poly([[x, y + 0.2], [x, y - 1.3], [x + w, y - 1.3], [x + w, y + 0.2]])); l.pinta('Casas, huecos', C.marino, caja(x + 0.8, y + 1.1, 0.9, 1.3), caja(x + 2.4, y + 1.1, 0.9, 1.3), caja(x + 1.5, y + 3.1, 1.1, P - y - 3.1)); }
    // el arco: un vano, dos pilastras por lado, parapeto, ático con reloj, frontón partido y pináculos. `K` lo ajusta a la caja
    const B = C.blanco, K = 0.9, q = (x: number, y: number): [number, number] => [x * K, P + (y - P) * K], bloque = (x: number, y: number, w: number, h: number) => poly([q(x, y), q(x + w, y), q(x + w, y + h), q(x, y + h)]);
    const vano = (a: number): Nodo[] => [[...q(-a, P), 1], [...q(-a, 0.4), 1], q(-a * 0.93, -1.1), q(-a * 0.62, -2.5 - (a - 3.7) * 0.8), q(0, -3.3 - (a - 3.7)), q(a * 0.62, -2.5 - (a - 3.7) * 0.8), q(a * 0.93, -1.1), [...q(a, 0.4), 1], [...q(a, P), 1]];
    l.pinta('Arco, muro', C.rojo, bloque(-8, -5.4, 16, P + 5.4), bloque(-4.4, -10.2, 8.8, 4.2), bloque(-7.8, -6.6, 15.6, 1.2));
    l.pinta('Arco, molduras', B, curva(vano(4.6)), bloque(-8.6, -5.5, 17.2, 0.9), bloque(-8.2, -7.1, 3.8, 0.6), bloque(4.4, -7.1, 3.8, 0.6), bloque(-5, -10.7, 10, 0.8));
    espejo((s) => {
      const cono = (x: number, y: number, w: number, h: number) => poly([q(x * s - w, y), q(x * s - 0.12, y - h), q(x * s + 0.12, y - h), q(x * s + w, y)]);
      for (const x of [5.3, 7.1]) l.pinta('Arco, molduras', B, bloque(s > 0 ? x : -x - 0.95, -4.6, 0.95, P + 4.6));
      l.pinta('Arco, molduras', B, bloque(s > 0 ? 2.5 : -3.4, -10, 0.9, 3.8), curva([[...q(5 * s, -10.6), 1], [...q(1.5 * s, -10.6), 1], [...q(1.5 * s, -12.3), 1]]), cono(7.7, -7, 0.5, 2), cono(6.4, -7, 0.5, 2), cono(5.2, -7, 0.55, 3), cono(2.3, -11.4, 0.4, 2.3));
    });
    l.pinta('Arco, molduras', B, bloque(-0.5, -11.8, 1, 1.4), punto(0, P + (-12 - P) * K, 0.72, 0.4), poly([q(-0.45, -12.2), q(-0.12, -14.2), q(0.12, -14.2), q(0.45, -12.2)]));
    const ry = P + (-8.1 - P) * K; l.pinta('Arco, molduras', B, punto(0, ry, 1.35)); l.pinta('Arco, reloj', C.marino, punto(0, ry, 0.98)); 
    // por el vano: cielo, cerro y la calle que se va
    l.pinta('Vano, cielo', C.celeste, curva(vano(3.7))); l.pinta('Cerros, luz', '#7dbb4c', curva([[...q(-3.7, P), 1], [...q(-3.7, 0.2), 1], q(-1.8, -1.2), q(0.4, -0.2), q(2.2, -0.9), [...q(3.7, 0.6), 1], [...q(3.7, P), 1]])); l.pinta('Vano, calle', C.tierra, poly([q(-3.2, P), q(-0.5, 0.9), q(0.7, 0.9), q(3.2, P)]));
    l.pinta('Vano, casas', B, poly([q(-3.7, 3.2), q(-3.7, 0.4), q(-1, 0.8), q(-1, 1.6)]), poly([q(3.7, 3.2), q(3.7, 0.6), q(1.2, 0.8), q(1.2, 1.6)]));
    l.raya('Arco, agujas', B, 0.22, `M0 ${ry - 0.7}V${ry}L0.5 ${ry + 0.2}`);
    for (const [x, y, h] of [[-10.9, -5.6, 1], [-9.4, -5.2, 0.8], [10.2, -7, 1.1], [11.6, -6, 0.8], [8.8, -5.6, 0.8]] as const) l.pinta('Cerros, luz', '#7dbb4c', gota([x - 0.9 * h, y + 4.2 * h], [x, y], 1.15 * h, 0.4));
    // la fiesta, en el piso de abajo
    const S = 14.2; l.pinta('Gente, piel', PIEL); for (const c of ['verde', 'rosa', 'azul', 'morado', 'rojo', 'blanco', 'marino'] as const) l.pinta(`Ropa ${c}`, C[c]);
    hombre(l, -10.8, S, 'rojo'); cabeza(l, -10.8, S - 6.1, 'marino');
    mujer(l, -4.6, S, 1, 'azul', 'blanco'); cabeza(l, -4.6, S - 6.1, 'blanco', true);
    hombre(l, 0.2, S, 'morado'); cabeza(l, 0.2, S - 6.1, 'marino');
    mujer(l, 4.8, S, -1, 'verde', 'rojo'); cabeza(l, 4.8, S - 6.1, 'blanco', true);
    mujer(l, 10.3, S, -1, 'rosa', 'azul'); cabeza(l, 10.3, S - 6.1, 'blanco', true);
    l.pinta('Wakrapuku', C.naranja, zarcillo(-10.5, S - 5.5, 24, 8, -60, -400, 0.8, 0)); l.pinta('Wakrapuku, anillos', C.guinda, punto(-9.3, S - 5, 0.3, 0.42), punto(-7.8, S - 5.3, 0.3, 0.36));
    l.pinta('Cintas y tinya', C.rojo, punto(-4.3, S - 3.9, 1.15)); l.pinta('Tinya, cuero', C.blanco, punto(-4.3, S - 3.9, 0.78));
    l.pinta('AYACUCHO', C.blanco, letras('AYACUCHO', 0, 18, 4.2, 0.95, 4.5));
    return { bg: bg({ a: C.amarillo }), layers: [...l.capas(), ...pie('Arco del Triunfo', C.marino, { corre: 4.6 })] };
  } } satisfies Template;
