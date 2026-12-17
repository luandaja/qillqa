// Virgen Purificada, la Candelaria de San Pedro, «la millonaria» por sus joyas: el Niño en el brazo izquierdo, el cetro en la
// mano derecha y un ángel que le sostiene el quitasol; lleva dos tórtolas en una canastita (Congreso; Andina 2019).
import { angelito, cetro, cur, nino, rot } from './_atributos';
import { P, CUERPO, corona, curva, gota, mano, n, punto, santo, vestido, type Lienzo } from './_corpus';

/** Quitasol de seda con flecos y varillas, abierto. */
const quitasol = (l: Lienzo, x: number, y: number, r: number) => {
  l.pinta('Quitasol', P.carmin, curva([[x - r, y + 0.6, 1], [x - r * 0.8, y - r * 0.38], [x, y - r * 0.56], [x + r * 0.8, y - r * 0.38], [x + r, y + 0.6, 1], [x + r * 0.5, y + 0.2], [x, y + 0.6], [x - r * 0.5, y + 0.2]]));
  l.raya('Quitasol, varillas', P.oro, 0.22, ...[-0.6, -0.2, 0.2, 0.6].map((t) => `M${n(x)} ${n(y - r * 0.56)}Q${n(x + t * r * 0.7)} ${n(y - r * 0.4)} ${n(x + t * r * 1.15)} ${n(y + 0.3)}`));
  l.pinta('Quitasol, flecos', P.oro, ...Array.from({ length: 13 }, (_, i) => { const t = -1 + i / 6, xx = x + t * r * 0.96; return `M${n(xx - 0.16)} ${n(y + 0.3)}h0.32v1h-0.32Z`; }), punto(x, y - r * 0.6, 0.45));
};
/** Canastita con dos tórtolas blancas. */
const tortolas = (l: Lienzo, x: number, y: number) => {
  const e = rot(x, y, 0);
  l.pinta('Canastita', P.ocre, cur(e, [[-1.8, -0.9, 1], [1.8, -0.9, 1], [1.3, 0.6], [-1.3, 0.6]]));
  l.raya('Canastita, tejido', '#8a5620', 0.18, ...[-1, -0.3, 0.4, 1.1].map((u) => `M${e(u, -0.85).join(' ')}L${e(u * 0.8, 0.5).join(' ')}`));
  for (const s of [-1, 1]) l.pinta('Tórtolas', P.blanco, cur(e, [[s * 0.1, -0.9], [s * 0.3, -1.9], [s * 0.9, -2.4], [s * 1.4, -2.15], [s * 1.2, -1.7], [s * 1.6, -1.2], [s * 1.6, -0.9]]));
  l.pinta('Tórtolas, ojo', P.rasgo, punto(...e(-1, -2.05), 0.1), punto(...e(1, -2.05), 0.1));
};

export default santo({
  id: 'purificada', nombre: 'Virgen Purificada', orden: 13, sale: 'Parroquia de San Pedro', fondo: 0,
  dibujo: (l) => {
    // el ángel, detrás y a la derecha de la imagen, sube el quitasol por encima de la corona
    l.raya('Quitasol, vara', P.oro, 0.35, `M-7.3 -3.6L-1.4 -19.4`);
    quitasol(l, -1.2, -19.6, 5.6);
    angelito(l, -7.6, -3.2, 1, 1.25, P.rosa, ' de atrás');
    vestido(l, { forma: 'campana', tunica: P.blanco, tunicaSombra: P.blancoSombra, manto: P.carmin, mantoSombra: P.carminOscuro, brocado: 'flor', manos: [null, null] });
    corona(l, CUERPO.cabeza[0], CUERPO.cabeza[1] - 2.7, 1);
    l.pinta('Perlas', P.blanco, ...[-1.4, -0.7, 0, 0.7, 1.4].map((u) => punto(u, -10.8 + Math.abs(u) * -0.25 + 0.4, 0.3)));
    cetro(l, -2.6, -3.8, -4.2, -11.2);
    mano(l, -2.5, -4.8, -40, 1, 'Mano con el cetro');
    nino(l, 3.1, -7.2, 'brazos', 1.05, P.blanco);
    mano(l, 2.2, -4.5, -150, 1, 'Mano que lo sostiene');
  },
  delante: (l) => tortolas(l, 5.6, 5.4),
});
