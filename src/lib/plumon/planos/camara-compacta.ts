// Cámara compacta de formato completo (la α7C de 2020), A4 vertical en estilo «cartel»: vista superior, frente, lateral
// y posterior a 4:5, el sensor a tamaño real y las piezas con números de referencia.
//
// Medidas: 124,0 × 71,1 × 59,7 mm, 509 g, sensor de 35,6 × 23,8 mm (ficha de Sony). Las posiciones de botones, diales
// y montura salen de medir las fotos ortogonales del fabricante (frente, arriba, atrás y lado), escaladas a esas medidas.
// Sin logo, sin nombre de marca y sin letras del cuerpo: el título se cambia al usar la plantilla.
//
// Coordenadas, en mm: X de izquierda a derecha mirando el frente (0 = lado de la empuñadura), Y hacia arriba (0 = base),
// Z hacia atrás (0 = cara del frente; la empuñadura sale a Z −16,1 y el visor llega a Z 43,6).
import { arco, suavizar } from '../geometria';
import type { Punto } from '../tipos';
import { fmt, Lamina, rectRedondo, type Plano, type Vista } from './kit';

const ANCHO = 124, ALTO = 71.1, BAJO = 66.5, ESCALON = 50.4, FONDO = 37.6, EMPU = -16.1, VISOR = 43.6;
/** Centro de la montura en el frente; radios del aro, de la brida y de la boca (Ø 46,1). */
const C: Punto = [73.6, 35.5], R_ARO = 30.3, R_BRIDA = 29.2, R_BOCA = 23.05, BRIDA = 18, SALE = 6.8;
const SENSOR: [number, number] = [35.6, 23.8];
const DISPARADOR = { x: 20.5, z: -7, collar: 6.6, boton: 5.1 };
const DIAL_EXP = { x: 13, z: 26, r: 9.35, alto: 69.2 }, DIAL_MODO = { x: 39.3, z: 13.2, r: 9.35, alto: 71.5 };
const OJAL_IZQ: Punto = [-2.8, 57.5], OJAL_DER: Punto = [126.8, 66];
/** Rueda de control, en la vista posterior. */
const R_RUEDA: Punto = [95.3, 22.6];
const arc = (c: Punto, r: number, a0: number, a1: number) => arco(c, r, r, a0, a1, 4);
const lejos = (c: Punto, r: number) => (p: Punto) => Math.hypot(p[0] - c[0], p[1] - c[1]) < r;
const enRect = (x0: number, y0: number, x1: number, y1: number) => ([x, y]: Punto) => x > x0 && x < x1 && y > y0 && y < y1;

/** Silueta del frente: base, lado derecho, techo alto, escalón y techo bajo sobre la empuñadura. */
function siluetaFrente(): Punto[] {
  return [
    ...arc([2, 2], 2, 180, 270), ...arc([ANCHO - 3, 3], 3, 270, 360), ...arc([ANCHO - 1.5, ALTO - 1.5], 1.5, 0, 90),
    ...arc([ESCALON + 1.2, ALTO - 1.2], 1.2, 90, 180), ...arc([ESCALON - 1.2, BAJO + 1.2], 1.2, 0, -90),
    ...arc([4, BAJO - 4], 4, 90, 180),
  ];
}

function ojal(v: Vista, c: Punto) { v.circulo(c, 2.3).circulo(c, 0.9, 'fino'); }

function frente(v: Vista, fino: boolean) {
  const s = siluetaFrente();
  v.cerrada(s);
  // empuñadura: costura y punteado de la goma
  const costura: Punto[] = [[31.5, 0.8], [31.5, 61], ...arc([29.5, 61], 2, 0, 90), [4.5, 63], ...arc([4.5, 59.5], 3.5, 90, 180)];
  v.linea(costura, 'fino');
  v.puntos([[1.6, 1.6], [30, 1.6], [30, 61.2], [3, 61.2], [1.6, 58]], 3.2);
  // tapa de arriba, que el aro de la montura tapa
  v.tapada([[31.5, 60.5], [ANCHO, 60.5]], lejos(C, R_ARO + 0.8), 'fino');
  // diales y disparador que asoman sobre el techo bajo
  const tapaDisp = enRect(DISPARADOR.x - DISPARADOR.collar, BAJO - 1, DISPARADOR.x + DISPARADOR.collar, 80);
  v.tapada([[DIAL_EXP.x - DIAL_EXP.r, BAJO], [DIAL_EXP.x - DIAL_EXP.r, DIAL_EXP.alto], [DIAL_EXP.x + DIAL_EXP.r, DIAL_EXP.alto]], tapaDisp);
  for (let x = DIAL_EXP.x - DIAL_EXP.r + 2.2; x < DISPARADOR.x - DISPARADOR.collar - 0.5; x += 2.2) v.linea([[x, BAJO + 0.7], [x, DIAL_EXP.alto - 0.7]], 'fino');
  const d = DISPARADOR;
  v.linea([[d.x - d.collar, BAJO], [d.x - d.collar, BAJO + 1.6], [d.x + d.collar, BAJO + 1.6], [d.x + d.collar, BAJO]]);
  v.linea([[d.x - d.boton, BAJO + 1.6], [d.x - d.boton, 69.1], ...arc([d.x - d.boton + 0.8, 69.1], 0.8, 180, 90), ...arc([d.x + d.boton - 0.8, 69.1], 0.8, 90, 0), [d.x + d.boton, BAJO + 1.6]]);
  const m = DIAL_MODO;
  v.linea([[m.x - m.r, BAJO], [m.x - m.r, m.alto - 0.5], [m.x - m.r + 0.5, m.alto], [m.x + m.r - 0.5, m.alto], [m.x + m.r, m.alto - 0.5], [m.x + m.r, BAJO]]);
  for (let x = m.x - m.r + 2.2; x < m.x + m.r - 1; x += 2.2) v.linea([[x, BAJO + 0.8], [x, m.alto - 0.8]], 'fino');
  // luz de enfoque y micrófonos
  v.circulo([35.4, 54.4], 1.5, 'fino');
  for (const x of [57.7, 88.3]) v.cerrada(rectRedondo(x - 2, 67.1, 4, 1.4, 0.7), 'fino');
  // montura: aro, brida, boca, tornillos, índice y contactos
  v.circulo(C, R_ARO);
  if (fino) v.circulo(C, R_BRIDA, 'fino');
  v.circulo(C, R_BOCA);
  for (const a of [48, 132, 223, 317]) v.circulo([C[0] + 27.4 * Math.cos((a * Math.PI) / 180), C[1] + 27.4 * Math.sin((a * Math.PI) / 180)], 0.9, 'fino');
  v.circulo([C[0] + 26.4 * Math.cos(1), C[1] + 26.4 * Math.sin(1)], 0.5, 'fino');
  for (let i = 0; i < 10; i++) { const a = ((238 + (i * 64) / 9) * Math.PI) / 180; v.linea([[C[0] + 18 * Math.cos(a), C[1] + 18 * Math.sin(a)], [C[0] + 19.2 * Math.cos(a), C[1] + 19.2 * Math.sin(a)]], 'fino'); }
  // las tres orejas de la bayoneta, por dentro de la boca
  for (const a of [90, 210, 330]) v.linea(arc(C, 21.4, a - 24, a + 24), 'fino').linea([arc(C, R_BOCA, a - 24, a - 24)[0], arc(C, 21.4, a - 24, a - 24)[0]], 'fino').linea([arc(C, R_BOCA, a + 24, a + 24)[0], arc(C, 21.4, a + 24, a + 24)[0]], 'fino');
  v.cerrada(rectRedondo(C[0] - SENSOR[0] / 2, C[1] - SENSOR[1] / 2, SENSOR[0], SENSOR[1], 0.6), 'fino');
  // botón para soltar el lente, medio escondido detrás del aro
  v.tapada(arc([45, 19], 3.6, 0, 360), lejos(C, R_ARO + 0.6));
  ojal(v, OJAL_IZQ); ojal(v, OJAL_DER);
}

function superior(v: Vista, fino: boolean) {
  // cuerpo con la empuñadura adelante y la panza del pulgar atrás
  const empu = suavizar([[0, 0], [0.6, -5], [2.5, -9.5], [5.5, -12.8], [10, -15], [15, -15.9], [20, -16.1], [24.5, -15.2], [28.5, -12.3], [31.3, -8], [33, -3.5], [35.5, 0]] as Punto[], { pasos: 6 });
  const panza = suavizar([[35, FONDO], [30, 38.6], [24, 39.6], [16, 39.8], [8, 39.3], [3.5, 38.4], [1.4, FONDO - 0.6]] as Punto[], { pasos: 6 });
  v.cerrada([...empu, ...arc([ANCHO - 2, 2], 2, 270, 360), ...arc([ANCHO - 3, FONDO - 3], 3, 0, 90), ...panza, ...arc([2.2, FONDO - 2.2], 2.2, 135, 180), [0, 1]]);
  // visor, que sale atrás en la esquina
  v.linea([[ANCHO - 27, FONDO], [ANCHO - 27, VISOR - 1.5], ...arc([ANCHO - 25.5, VISOR - 1.5], 1.5, 180, 90), ...arc([ANCHO - 1.5, VISOR - 1.5], 1.5, 90, 0), [ANCHO, FONDO]]);
  // montura que sobresale adelante
  const [a, b] = [C[0] - R_ARO, C[0] + R_ARO];
  v.linea([[a, 0], [a, -SALE + 1], [a + 1, -SALE], [b - 1, -SALE], [b, -SALE + 1], [b, 0]]);
  v.linea([[a + 0.6, -SALE + 1.6], [b - 0.6, -SALE + 1.6]], 'fino');
  // escalón entre el techo bajo y el alto
  v.linea([[ESCALON, 0.6], [ESCALON, FONDO - 0.6]], 'fino');
  // disparador con el collar de encendido y su palanca
  const d = DISPARADOR, P: Punto = [d.x, d.z];
  v.circulo(P, d.collar).circulo(P, d.boton).circulo(P, d.boton - 1.6, 'fino');
  const g = (56.6 * Math.PI) / 180, u: Punto = [Math.cos(g), Math.sin(g)], n: Punto = [-u[1], u[0]];
  const pal = (r: number, s: number): Punto => [P[0] + u[0] * r + n[0] * s, P[1] + u[1] * r + n[1] * s];
  v.linea([pal(d.collar - 0.2, -1.6), pal(d.collar + 2.4, -1.4), pal(d.collar + 2.6, 0), pal(d.collar + 2.4, 1.4), pal(d.collar - 0.2, 1.6)]);
  // diales con moleteado, botón de video, zapata, marca del sensor y parlante
  for (const q of [DIAL_EXP, DIAL_MODO]) {
    const c: Punto = [q.x, q.z];
    v.circulo(c, q.r).circulo(c, q.r - 2.6, 'fino').moleteado(c, q.r - 1.3, q.r, fino ? 36 : 22);
  }
  v.linea([[DIAL_EXP.x + DIAL_EXP.r + 0.8, DIAL_EXP.z], [DIAL_EXP.x + DIAL_EXP.r + 2.6, DIAL_EXP.z]], 'fino');
  v.linea([[DIAL_MODO.x + DIAL_MODO.r + 0.8, DIAL_MODO.z], [DIAL_MODO.x + DIAL_MODO.r + 2.6, DIAL_MODO.z]], 'fino');
  v.circulo([13, 8.4], 2.8).circulo([13, 8.4], 1.6, 'fino');
  v.cerrada(rectRedondo(64, 8.6, 20.4, 18.7, 1));
  v.linea([[66.4, 26.4], [66.4, 11], [82, 11], [82, 26.4]], 'fino');
  v.circulo([74.2, 17.5], 1.7, 'fino');
  v.circulo([C[0] + BRIDA - SALE + 4.8, 11.2], 1.6, 'fino').linea([[C[0] + BRIDA - SALE + 2.2, 11.2], [C[0] + BRIDA - SALE + 7.4, 11.2]], 'fino');
  for (const x of [104.6, 108]) v.cerrada(rectRedondo(x - 1.3, 11, 2.6, 1, 0.5), 'fino');
  // ojales vistos desde arriba
  v.cerrada(rectRedondo(-4.6, 25.5, 4.6, 3, 1)).cerrada(rectRedondo(ANCHO, 14.5, 4.6, 3, 1));
}

function lateral(v: Vista) {
  // de costado, del lado del visor: x = Z (adelante a la izquierda), y = Y
  v.cerrada(rectRedondo(0, 0, FONDO, ALTO, 2));
  v.linea([[FONDO, 53.5], [VISOR - 1.7, 53.5], ...arc([VISOR - 1.7, 55.2], 1.7, 270, 360), [VISOR, ALTO - 3.5], ...arc([VISOR - 3.5, ALTO - 3.5], 3.5, 0, 90), [FONDO, ALTO]]);
  v.linea([[21, 60.5], [21, ALTO]], 'fino');
  // montura de perfil
  const y0 = C[1] - R_ARO, y1 = C[1] + R_ARO;
  v.linea([[0, y0], [-SALE + 1, y0], [-SALE, y0 + 1], [-SALE, y1 - 1], [-SALE + 1, y1], [0, y1]]);
  v.linea([[-SALE + 1.6, y0 + 0.6], [-SALE + 1.6, y1 - 0.6]], 'fino');
  // empuñadura detrás, con el disparador arriba
  const tapaMontura = enRect(-SALE - 0.3, y0 - 0.3, 0, y1 + 0.3);
  v.tapada(suavizar([[-0.5, 0.6], [-13.5, 0.6], [-15.5, 2.5], [-16.1, 6], [-16.1, 56], [-15.3, 61.5], [-13, 65], [-9.5, BAJO], [0, BAJO]] as Punto[], { pasos: 6 }), tapaMontura);
  const d = DISPARADOR;
  v.linea([[d.z - d.collar, BAJO], [d.z - d.collar, BAJO + 1.6], [d.z + d.collar, BAJO + 1.6], [d.z + d.collar, BAJO]]);
  v.linea([[d.z - d.boton, BAJO + 1.6], [d.z - d.boton, 69.1], ...arc([d.z - d.boton + 0.8, 69.1], 0.8, 180, 90), ...arc([d.z + d.boton - 0.8, 69.1], 0.8, 90, 0), [d.z + d.boton, BAJO + 1.6]]);
  // tapas de los conectores y la tarjeta, con la bisagra de la pantalla encima
  const bisagra = enRect(29.6, 18.8, FONDO + 1, 35.4);
  v.cerrada(rectRedondo(3.4, 50, 24.4, 10.5, 1), 'fino');
  v.tapada([...rectRedondo(3.4, 19.4, 28.6, 29.1, 1), rectRedondo(3.4, 19.4, 28.6, 29.1, 1)[0]], bisagra, 'fino');
  v.cerrada(rectRedondo(10.7, 27.8, 7.4, 12.7, 1.5), 'fino');
  v.linea([[12.6, 34.2], [14.4, 36], [16.2, 34.2]], 'fino');
  v.cerrada(rectRedondo(3.4, 1.2, 24.4, 17.1, 1), 'fino');
  v.linea([[29.6, 19], [FONDO + 1.4, 19], [FONDO + 1.4, 35.2], [29.6, 35.2], [29.6, 19]]);
  ojal(v, [13.9, 65.5]);
  v.circulo([4.8, 65.4], 0.9, 'fino');
}

function posterior(v: Vista) {
  // mirada desde atrás: x = 124 − X, el visor queda a la izquierda
  v.cerrada(siluetaFrente().map(([x, y]): Punto => [ANCHO - x, y]));
  const xb = (x: number) => ANCHO - x;
  // lo que asoma arriba: dial de modo, dial de compensación (tapa al disparador) y zapata
  const m = DIAL_MODO;
  v.linea([[xb(m.x + m.r), BAJO], [xb(m.x + m.r), m.alto - 0.5], [xb(m.x + m.r) + 0.5, m.alto], [xb(m.x - m.r) - 0.5, m.alto], [xb(m.x - m.r), m.alto - 0.5], [xb(m.x - m.r), BAJO]]);
  for (let x = xb(m.x + m.r) + 2.2; x < xb(m.x - m.r) - 1; x += 2.2) v.linea([[x, BAJO + 0.8], [x, m.alto - 0.8]], 'fino');
  const e = DIAL_EXP, d = DISPARADOR;
  v.linea([[xb(e.x + e.r), BAJO], [xb(e.x + e.r), e.alto], [xb(e.x - e.r), e.alto], [xb(e.x - e.r), BAJO]]);
  for (let x = xb(e.x + e.r) + 2.2; x < xb(e.x - e.r) - 1; x += 2.2) v.linea([[x, BAJO + 0.7], [x, e.alto - 0.7]], 'fino');
  v.linea([[xb(d.x + d.boton), e.alto], [xb(d.x + d.boton), 69.1], [xb(e.x + e.r), 69.1]]);
  v.linea([[40, ALTO], [40, 64.5], [60, 64.5], [60, ALTO]]).linea([[42.4, ALTO], [42.4, 66.3], [57.6, 66.3], [57.6, ALTO]], 'fino');
  // visor, ojo y dioptrías
  v.cerrada(rectRedondo(0.4, 55.5, 25.2, 14, 3.5));
  v.cerrada(rectRedondo(6, 58.5, 13, 7.5, 1.2), 'fino');
  v.cerrada(rectRedondo(20.3, 61, 2.2, 4, 0.6), 'fino');
  v.circulo([29.8, 61], 3).circulo([29.8, 61], 1.6, 'fino');
  v.cerrada(rectRedondo(49, 60.1, 10, 3.4, 1.7), 'fino');
  // pantalla abatible con su bisagra
  v.cerrada(rectRedondo(7, 1.2, 75, 53.3, 2));
  v.cerrada(rectRedondo(16.5, 5.5, 62, 44.5, 1), 'fino');
  v.cerrada(rectRedondo(0.6, 17, 6.4, 18.5, 1.5));
  // botonera
  v.cerrada(rectRedondo(85, 59.6, 12, 3.4, 1.2));
  for (let x = 87; x < 96; x += 2) v.linea([[x, 60.3], [x, 62.3]], 'fino');
  v.circulo([89.7, 49.7], 3.8).circulo([89.7, 37.5], 3.2);
  const R = R_RUEDA;
  v.circulo(R, 9.5).circulo(R, 7.2, 'fino').circulo(R, 3.9).moleteado(R, 7.9, 9.5, 24);
  v.cerrada(rectRedondo(86.7, 3.1, 6, 6, 1.5)).circulo([101.4, 6.1], 3.2);
  // empuñadura por detrás, punteada
  const goma: Punto[] = [[96.5, 55.7], [120.4, 55.7], [122, 54], [122, 3], [108.6, 3], [108, 18], [107, 27], [104.8, 33.5], [100.6, 40], [97.6, 46.5], [96.5, 52]];
  v.cerrada(suavizar(goma, { esquina: 60, pasos: 4 }), 'fino');
  v.puntos(goma, 3.2, lejos(R, 11));
  ojal(v, [xb(OJAL_DER[0]), OJAL_DER[1]]); ojal(v, [xb(OJAL_IZQ[0]), OJAL_IZQ[1]]);
}

export const camaraCompacta: Plano = {
  id: 'camara-compacta',
  nombre: 'Cámara compacta de formato completo',
  descripcion: 'Una cámara compacta de formato completo en cuatro vistas, con el sensor a tamaño real y sus piezas numeradas.',
  hoja: 'A4',
  orientacion: 'v',
  papel: 'marino',
  rotulo: { dibujo: 'Pierina', fecha: '17.12.2026', titulo: 'CÁMARA COMPACTA', detalle: 'FORMATO COMPLETO · 24,2 MP · 2020' },
  armar(datos = {}) {
    const r = { ...this.rotulo, ...datos };
    const l = new Lamina({ hoja: 'A4', orientacion: 'v', estilo: 'cartel' });
    const fino = l.punta < 0.6, k = 0.75;
    const [ax, , aw] = l.area, derecha = ax + aw;
    const top = l.encabezado(r.titulo ?? 'CÁMARA COMPACTA', r.detalle, ['LÁMINA N.º 01', 'ESC. 3:4']);
    l.franja([
      [['SENSOR', '35,6 × 23,8 mm'], ['RESOLUCIÓN', '24,2 MP'], ['PESO', '509 g'], ['MEDIDAS', '124 × 71,1 × 59,7']],
      [['DIBUJÓ', r.dibujo], ['FECHA', r.fecha], ['MONTURA', `Ø ${fmt(R_BOCA * 2, 1)} · BRIDA ${BRIDA}`], ['UNIDADES', 'mm']],
    ]);

    // columna izquierda: vista superior, frente y posterior, una debajo de otra y alineadas
    const x0 = ax + 15, xd = x0 + (ANCHO + 7) * k + 6;
    const ySup = top + 8 + VISOR * k;
    const sup = l.vista([x0, ySup], k);
    superior(sup, fino);
    sup.titulo([ANCHO / 2, EMPU - 8], 'SUPERIOR');
    sup.cotaV(EMPU, VISOR, 0, 10, '59,7');
    sup.ref([DISPARADOR.x - 2, DISPARADOR.z - 4], [-13, 3], 1).ref([DIAL_EXP.x - 5, DIAL_EXP.z + 6], [-13, -5], 2).ref([DIAL_MODO.x + 3, DIAL_MODO.z + 8], [4, -16], 3)
      .ref([13, 8.4], [-15, 0], 4).ref([69, 24], [-2, -15], 5).ref([C[0] + BRIDA - SALE + 4.8, 12.6], [3, -22.5], 6);

    const yFr = ySup - EMPU * k + 21 + ALTO * k;
    const fr = l.vista([x0, yFr], k);
    frente(fr, fino);
    fr.titulo([ANCHO / 2, -11], 'FRENTE');
    fr.cotaH(0, ANCHO, 0, -5, '124').cotaV(0, ALTO, 0, 10, '71,1');
    fr.ref([35.4, 54.4], [-4, -18], 7).ref([45.5, 15.5], [-6.5, 7], 8).ref([C[0] + R_ARO * Math.cos(0.6), C[1] + R_ARO * Math.sin(0.6)], [13, -12], 9)
      .ref([C[0] + 12, C[1] - 7], [26, 16], 10);

    const lat = l.vista([derecha - VISOR * k - 3, yFr], k);
    lateral(lat);
    lat.titulo([(EMPU + VISOR) / 2, -11], 'LATERAL');
    const yc = ALTO + 7;
    lat.cota([-SALE, yc], [-SALE + BRIDA, yc], 0, String(BRIDA), { linea: false });
    lat.linea([[-SALE, 70.6], [-SALE, yc + 2]], 'fino').linea([[-SALE + BRIDA, ALTO + 0.6], [-SALE + BRIDA, yc + 2]], 'fino');
    lat.ref([20, 55], [8, -17], 11);

    const yPost = yFr + 27 + ALTO * k;
    const post = l.vista([x0, yPost], k);
    posterior(post);
    post.titulo([ANCHO / 2, -11], 'POSTERIOR');
    post.ref([12.6, 62], [-17, -8], 12).ref([R_RUEDA[0] - 6, R_RUEDA[1] - 6], [-10, 14], 13).ref([24, 12], [-24, 10], 14);

    // columna derecha: el sensor a tamaño real arriba y la lista de piezas abajo
    const s = l.vista([xd + 4, top + 12 + SENSOR[1]], 1);
    s.cerrada(rectRedondo(0, 0, SENSOR[0], SENSOR[1], 0.6));
    s.oculta([...rectRedondo((SENSOR[0] - 23.5) / 2, (SENSOR[1] - 15.6) / 2, 23.5, 15.6), [(SENSOR[0] - 23.5) / 2, (SENSOR[1] - 15.6) / 2]]);
    s.cotaH(0, SENSOR[0], SENSOR[1], 4, '35,6').cotaV(0, SENSOR[1], SENSOR[0], -4, '23,8');
    const ys = top + 18 + SENSOR[1];
    l.texto('SENSOR 1:1', [xd + 4, ys], { alto: l.letra, ancla: 'arriba' });
    l.texto('PUNTEADO: APS-C', [xd + 4, ys + l.letra * 1.7], { alto: l.letra * 0.75, ancla: 'arriba' });

    l.leyenda([xd - 2, yPost - ALTO * k - 2], [
      'DISPARADOR', 'COMPENSACIÓN', 'DIAL DE MODO', 'BOTÓN DE VIDEO', 'ZAPATA', 'PLANO DEL SENSOR', 'LUZ DE ENFOQUE',
      'SOLTAR EL LENTE', 'MONTURA', 'SENSOR', 'CONECTORES', 'VISOR', 'RUEDA DE CONTROL', 'PANTALLA ABATIBLE',
    ], { ancho: derecha - xd + 2, alto: l.letra * 0.8 });
    return { capas: l.capas(), medida: l.medida };
  },
};
