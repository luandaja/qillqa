// Ayacucho, turismo: un cajón de dos pisos, como los de San Marcos: arriba, el Arco del Triunfo del jirón 28 de Julio con sus cerros;
// abajo, la gente de fiesta, en figuras de pasta: tinya, wakrapuku y baile. En el cielo, los claveles de las puertas.
import { bg } from '../../../botones/templates/kit';
import { poly, type Nodo } from './_dibujo';
import { acanto, ANILINA as C, cabeza, cajon, curva, espejo, gota, hombre, lienzo, mujer, pelos, petalo, PIEL, punto, union, zarcillo } from './_retablo';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const caja = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;

export default enRedondo({ order: 14, id: 'lug-ayacucho-arco', name: 'Ayacucho, el Arco del Triunfo en su retablo', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = lienzo(), P = 2.6, S = 12.2; // P: piso de arriba; S: el de abajo
    l.pinta('Piso de abajo', C.amarillo, caja(-21, P, 42, 11)); l.pinta('Entrepiso', C.rojo, caja(-21, P, 42, 1.2));
    l.pinta('Cerros', C.bosque, curva([[-21, P, 1], [-21, -7.6, 1], [-17.6, -9.6], [-13, -8.2], [-8, -5], [0, -4], [8, -6], [13, -9.4], [17, -11], [21, -9, 1], [21, P, 1]]));
    // flores del cielo
    espejo((s) => { const cx = 15 * s, cy = -11.9;
      espejo((w) => { const [o, c] = acanto([cx + 0.2 * w, cy + 0.4], [cx + 3.9 * w, cy - 4], 1.5, 1 * w, 3, -w as 1 | -1); l.pinta('Hojas', C.verde, o); l.pinta('Hojas, luz', '#a5d35c', c); });
      for (const d of [-0.55, 0.55, 0]) { const a = d - Math.PI / 2; l.pinta('Clavel', C.rojo, petalo(cx, cy, a, 0, 6.2 - Math.abs(d), 2.9, 'onda')); l.pinta('Clavel, pelos', C.rosa, pelos(cx, cy, a, 0.4, 4.1, 1.8, 3, 5 + d * 4)); }
      for (const [x, y] of [[10.4, -17.8], [19.2, -12.6], [9.6, -12.2]]) l.raya('Cielo, puntos', C.celeste, 0.84, `M${x * s} ${y}h0.01`); });
    // casas con teja a los lados de la calle
    for (const [x, y] of [[-19.4, -2.6], [-14.6, -1.8], [15, -2.6], [10.4, -1.8]] as const) { const w = 4; l.pinta('Casas', '#ffe08a', caja(x, y, w, P - y)); l.pinta('Casas, teja', C.naranja, poly([[x - 0.3, y + 0.2], [x, y - 1.4], [x + w, y - 1.4], [x + w + 0.3, y + 0.2]])); l.pinta('Casas, huecos', C.marino, caja(x + 0.7, y + 0.9, 0.9, 1.2), caja(x + 2.4, y + 0.9, 0.9, 1.2), caja(x + 1.4, P - 1.8, 1.2, 1.8)); }
    // el arco: un vano, dos pilastras por lado, parapeto, ático con reloj, frontón partido y pináculos. Se dibuja con el piso en `Q`; `K` lo ajusta a la caja
    const B = C.blanco, K = 1.08, Q = 4.6, q = (x: number, y: number): [number, number] => [x * K, P + (y - Q) * K], bloque = (x: number, y: number, w: number, h: number) => poly([q(x, y), q(x + w, y), q(x + w, y + h), q(x, y + h)]);
    const vano = (a: number): Nodo[] => [[...q(-a, Q), 1], [...q(-a, 0.4), 1], q(-a * 0.93, -1.1), q(-a * 0.62, -2.5 - (a - 3.7) * 0.8), q(0, -3.3 - (a - 3.7)), q(a * 0.62, -2.5 - (a - 3.7) * 0.8), q(a * 0.93, -1.1), [...q(a, 0.4), 1], [...q(a, Q), 1]];
    l.pinta('Arco, muro', C.rojo, bloque(-8, -5.4, 16, Q + 5.4), bloque(-4.4, -10.2, 8.8, 4.2), bloque(-7.8, -6.6, 15.6, 1.2));
    l.pinta('Arco, molduras', B, curva(vano(4.6)), bloque(-8.6, -5.5, 17.2, 0.9), bloque(-8.2, -7.1, 3.8, 0.6), bloque(4.4, -7.1, 3.8, 0.6), bloque(-5, -10.7, 10, 0.8));
    espejo((s) => {
      const cono = (x: number, y: number, w: number, h: number) => poly([q(x * s - w, y), q(x * s - 0.12, y - h), q(x * s + 0.12, y - h), q(x * s + w, y)]);
      for (const x of [5.3, 7.1]) l.pinta('Arco, molduras', B, bloque(s > 0 ? x : -x - 0.95, -4.6, 0.95, Q + 4.6));
      l.pinta('Arco, molduras', B, bloque(s > 0 ? 2.5 : -3.4, -10, 0.9, 3.8), curva([[...q(5 * s, -10.6), 1], [...q(1.5 * s, -10.6), 1], [...q(1.5 * s, -12.3), 1]]), cono(7.7, -7, 0.5, 2), cono(6.4, -7, 0.5, 2), cono(5.2, -7, 0.55, 3), cono(2.3, -11.4, 0.4, 2.3));
    });
    l.pinta('Arco, molduras', B, bloque(-0.5, -11.8, 1, 1.4), punto(0, q(0, -12)[1], 0.72, 0.4), poly([q(-0.45, -12.2), q(-0.12, -14.2), q(0.12, -14.2), q(0.45, -12.2)]));
    const ry = q(0, -8.1)[1]; l.pinta('Arco, molduras', B, punto(0, ry, 1.35)); l.pinta('Arco, reloj', C.marino, punto(0, ry, 0.98)); 
    // por el vano: cielo, cerro y la calle que se va
    l.pinta('Vano, cielo', C.celeste, curva(vano(3.7))); l.pinta('Cerros, luz', '#7dbb4c', curva([[...q(-3.7, Q), 1], [...q(-3.7, 0.2), 1], q(-1.8, -1.2), q(0.4, -0.2), q(2.2, -0.9), [...q(3.7, 0.6), 1], [...q(3.7, Q), 1]])); l.pinta('Vano, calle', C.tierra, poly([q(-3.2, Q), q(-0.5, 0.9), q(0.7, 0.9), q(3.2, Q)]));
    l.pinta('Vano, casas', B, poly([q(-3.7, 3.2), q(-3.7, 0.4), q(-1, 0.8), q(-1, 1.6)]), poly([q(3.7, 3.2), q(3.7, 0.6), q(1.2, 0.8), q(1.2, 1.6)]));
    l.raya('Arco, agujas', B, 0.22, `M0 ${ry - 0.7}V${ry}L0.5 ${ry + 0.2}`);
    for (const [x, y, h] of [[-18.6, -8.8, 1], [-16.2, -8.8, 1.1], [-13.6, -7.4, 0.9], [13.4, -8.6, 1], [16, -10, 1.15], [18.6, -9.2, 0.9]] as const) l.pinta('Cerros, luz', '#7dbb4c', gota([x - 0.9 * h, y + 4.2 * h], [x, y], 1.15 * h, 0.4));
    // la fiesta, en el piso de abajo
    l.pinta('Gente, piel', PIEL); for (const c of ['verde', 'rosa', 'azul', 'morado', 'rojo', 'blanco', 'marino'] as const) l.pinta(`Ropa ${c}`, C[c]);
    hombre(l, -16.4, S, 'rojo'); cabeza(l, -16.4, S - 6.1, 'marino');
    mujer(l, -7.6, S, 1, 'azul', 'blanco'); cabeza(l, -7.6, S - 6.1, 'blanco', true);
    hombre(l, 0, S, 'morado'); cabeza(l, 0, S - 6.1, 'marino');
    mujer(l, 7.6, S, -1, 'verde', 'rojo'); cabeza(l, 7.6, S - 6.1, 'blanco', true);
    mujer(l, 15.6, S, -1, 'rosa', 'azul'); cabeza(l, 15.6, S - 6.1, 'blanco', true);
    l.pinta('Wakrapuku', C.naranja, zarcillo(-16.1, S - 5.5, 24, 8, -60, -400, 0.8, 0)); l.pinta('Wakrapuku, anillos', C.guinda, punto(-14.9, S - 5, 0.3, 0.42), punto(-13.4, S - 5.3, 0.3, 0.36));
    l.pinta('Cintas y tinya', C.rojo, punto(-7.3, S - 3.9, 1.15)); l.pinta('Tinya, cuero', C.blanco, punto(-7.3, S - 3.9, 0.78));
    cajon(l);
    return { bg: bg({ a: C.azul }), layers: [...l.capas(), ...union(), ...pie('Arco del Triunfo', C.blanco, { entra: 2.6 })] };
  } }, { k: 0.94, ancho: /^(Piso|Entrepiso|Cerros$)/ });
