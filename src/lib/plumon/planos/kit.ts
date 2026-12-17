// Kit para láminas tipo plano (blueprint): hoja con marco, zonas, rótulo (cajetín), cuadrícula de cruces y vistas
// a escala con cotas, ejes, líneas ocultas, cortes rayados y notas. Todo sale en trazos de un solo trazo, para un
// plumón blanco sobre cartulina azul. Una lámina nueva es un archivo en esta carpeta y una línea en `index.ts`.
import { escribirEn } from '../fuente';
import { arco, caja, discontinua, girar, largo, simplificar } from '../geometria';
export { discontinua };
import { FUENTES } from '../letras';
import { medidaDe, PLUMONES, type Capa, type Hoja, type IdPlumon, type Punto, type Trazo } from '../tipos';

/** Grosores: «grueso» (aristas visibles, dibujado dos veces), «fino» (cotas, ejes, rayado) y «texto». */
export type Pluma = 'grueso' | 'fino' | 'texto' | 'cuadricula';

export interface Rotulo {
  titulo: string;
  /** Segunda línea del título, más chica. */
  detalle?: string;
  /** Lo que se escribe en el cajetín: se cambia al usar la plantilla. */
  dibujo: string;
  fecha: string;
  escala: string;
  numero: string;
  hoja?: string;
  /** «COTAS EN mm», «COTAS EN m»… */
  unidades?: string;
  material?: string;
}

export interface OpcionesLamina {
  hoja: Hoja;
  orientacion: 'h' | 'v';
  plumon?: IdPlumon;
  /** Paso de la cuadrícula de cruces, en mm. 0 = sin cuadrícula. */
  cuadricula?: number;
  /**
   * «norma»: hoja técnica con zonas, marcas de centrado y cajetín (ISO 5457 / 7200).
   * «cartel»: lámina para colgar, como las que se venden: marco doble, título grande arriba, franja de datos abajo,
   * sin zonas ni cuadrícula, y las piezas con números de referencia.
   */
  estilo?: 'norma' | 'cartel';
}

/** Un texto de la lámina tal como se pidió: se vuelve una capa de texto editable en el editor. */
export interface TextoLamina {
  s: string; p: Punto; alto: number; alinear: 'izquierda' | 'centro' | 'derecha'; ancla: 'arriba' | 'centro' | 'base'; giro: number; ancho?: number;
  /** La parte de la lámina donde va (una vista, el cajetín…): en el editor se mueve con ella. */
  parte: string;
}
/** Una parte de la lámina (el marco, una vista, el cajetín): sus trazos por pluma. En el editor, un dibujo que se mueve y escala. */
export interface ParteLamina { id: string; nombre: string; trazos: Record<Pluma, Trazo[]> }

/** 147 → «147»; 71.5 → «71,5»: sin decimales de más. */
export const fmt = (v: number, dec = 0) => (Number.isInteger(+v.toFixed(dec)) ? String(+v.toFixed(dec)) : v.toFixed(dec).replace(/0+$/, '')).replace('.', ',');
const R = FUENTES.rotulo;

export class Lamina {
  readonly medida: [number, number];
  readonly plumon: IdPlumon;
  /** Ancho de la línea del plumón, en mm: separa el rayado para que no se empaste. */
  readonly punta: number;
  /** Alto de letra de las cotas, en mm (más chica en A5). */
  readonly letra: number;
  private readonly t: Record<Pluma, Trazo[]> = { grueso: [], fino: [], texto: [], cuadricula: [] };
  private readonly libres: [number, number, number, number][] = [];
  /** Área de dibujo dentro del marco (x, y, ancho, alto). */
  readonly area: [number, number, number, number];
  private readonly paso: number;
  private readonly dobleGrueso: number;

  readonly estilo: 'norma' | 'cartel';

  /** Lo que se recuerda para el editor: cada parte con sus trazos y cada texto sin aplanar. */
  private readonly partes = new Map<string, ParteLamina>();
  readonly textos: TextoLamina[] = [];
  private actual = 'marco';
  /** Textos que quedan como trazo de su parte (las zonas del marco): no se editan uno por uno. */
  private fijo = false;
  private vistas = 0;

  /** Lo que se haga en `fn` va a la parte `id` (la crea con `nombre` si no está). */
  en<T>(id: string, nombre: string, fn: () => T): T {
    if (!this.partes.has(id)) this.partes.set(id, { id, nombre, trazos: { grueso: [], fino: [], texto: [], cuadricula: [] } });
    const antes = this.actual;
    this.actual = id;
    try { return fn(); } finally { this.actual = antes; }
  }
  /** Cambia el nombre de una parte (una vista toma el de su letrero). */
  nombrar(id: string, nombre: string) { const p = this.partes.get(id); if (p) p.nombre = nombre; }
  get parteActual() { return this.actual; }
  /** El nombre de una parte, aunque no tenga trazos propios (la leyenda de un cartel). */
  nombreDeParte(id: string) { return this.partes.get(id)?.nombre ?? id; }

  constructor({ hoja, orientacion, plumon = 'gel-blanco', cuadricula, estilo = 'norma' }: OpcionesLamina) {
    this.estilo = estilo;
    this.partes.set('marco', { id: 'marco', nombre: 'Marco', trazos: { grueso: [], fino: [], texto: [], cuadricula: [] } });
    this.medida = medidaDe(hoja, orientacion);
    this.plumon = plumon;
    this.punta = PLUMONES[plumon].punta;
    const chica = hoja !== 'A4', grueso = PLUMONES[plumon].punta >= 0.8;
    // con punta de 1 mm la letra de 2,5 se empasta: el alto de las cotas sube con el plumón
    this.letra = grueso ? (chica ? 2.8 : 3.2) : chica ? 2.2 : 2.6;
    this.dobleGrueso = grueso ? 0 : 0.3;
    const m = chica ? 7 : 10, z = chica ? 4 : 5;
    const [W, H] = this.medida;
    this.paso = cuadricula ?? (estilo === 'cartel' ? 0 : 10);
    if (estilo === 'cartel') {
      // marco doble: una línea y otra adentro, separadas lo justo para que el plumón no las junte
      const d = Math.max(2, this.punta * 2.2), aire = chica ? 5 : 7;
      const rect = (a: number): Trazo => [[a, a], [W - a, a], [W - a, H - a], [a, H - a], [a, a]];
      this.pon('fino', rect(m));
      this.pon('grueso', rect(m + d));
      this.area = [m + d + aire, m + d + aire, W - 2 * (m + d + aire), H - 2 * (m + d + aire)];
    } else {
      this.area = [m + z, m + z, W - 2 * (m + z), H - 2 * (m + z)];
      this.fijo = true;
      this.marco(m, z, chica);
      this.fijo = false;
    }
  }

  /**
   * Encabezado de cartel: título grande arriba a la izquierda, una línea chica debajo y, a la derecha, datos cortos
   * (número de lámina, escala). Termina con una raya a todo el ancho. Devuelve la y donde empieza el dibujo.
   */
  encabezado(...a: Parameters<Lamina['armarEncabezado']>) { return this.en('encabezado', 'Encabezado', () => this.armarEncabezado(...a)); }
  /** El cuerpo de `encabezado`, en su parte. */
  armarEncabezado(titulo: string, detalle?: string, derecha: string[] = []) {
    const [x, y, w] = this.area, grande = this.medida[0] * this.medida[1] > 50000 ? 7.5 : 6;
    const t = this.texto(titulo, [x, y], { alto: grande, ancla: 'arriba', ancho: w * 0.72 });
    let b = y + t.alto;
    if (detalle) b = y + t.alto + 2.6 + this.texto(detalle, [x, y + t.alto + 2.6], { alto: this.letra, ancla: 'arriba', ancho: w * 0.72 }).alto;
    derecha.forEach((s, i) => this.texto(s, [x + w, y + i * this.letra * 1.7], { alto: this.letra, alinear: 'derecha', ancla: 'arriba' }));
    b = Math.max(b, y + derecha.length * this.letra * 1.7) + 3.5;
    this.pon('grueso', [[x, b], [x + w, b]]);
    return b;
  }

  /**
   * Franja de datos al pie: celdas con una etiqueta chica arriba y el valor debajo, en una o más filas que llenan el
   * ancho. Devuelve la y donde empieza (lo que queda arriba es para dibujar).
   */
  franja(...a: Parameters<Lamina['armarFranja']>) { return this.en('franja', 'Franja de datos', () => this.armarFranja(...a)); }
  /** El cuerpo de `franja`, en su parte. */
  armarFranja(filas: [etiqueta: string, valor: string][][]) {
    const [x, y, w, h] = this.area, L = this.letra * 0.7, alto = L + this.letra + 3.6, y0 = y + h - filas.length * alto;
    this.pon('grueso', [[x, y0], [x + w, y0]]);
    filas.forEach((fila, j) => {
      const fy = y0 + j * alto, cw = w / fila.length;
      if (j) this.pon('fino', [[x, fy], [x + w, fy]]);
      fila.forEach(([et, val], i) => {
        const cx = x + i * cw;
        if (i) this.pon('fino', [[cx, fy + 1], [cx, fy + alto - 1]]);
        this.texto(et, [cx + (i ? 2 : 0), fy + 1.4], { alto: L, ancla: 'arriba', ancho: cw - 3 });
        this.texto(val, [cx + (i ? 2 : 0), fy + 2.4 + L], { alto: this.letra, ancla: 'arriba', ancho: cw - 3 });
      });
    });
    return y0;
  }

  /** Lista numerada de piezas (la leyenda de los números de referencia). Devuelve el alto que ocupó. */
  leyenda(...a: Parameters<Lamina['armarLeyenda']>) { return this.en('leyenda', 'Leyenda', () => this.armarLeyenda(...a)); }
  /** El cuerpo de `leyenda`, en su parte. */
  armarLeyenda([x, y]: Punto, items: string[], { ancho = 60, desde = 1, alto = this.letra * 0.9 } = {}) {
    let yy = y; const num = alto * 2.2;
    items.forEach((s, i) => {
      this.texto(String(desde + i), [x + num - 1.5, yy], { alto, alinear: 'derecha', ancla: 'arriba' });
      yy += this.texto(s, [x + num, yy], { alto, ancla: 'arriba', ancho: ancho - num }).alto + alto * 0.85;
    });
    return yy - y;
  }

  /** Agrega trazos ya en mm de la hoja. */
  pon(p: Pluma, ...ts: Trazo[]) {
    const ok = ts.filter((t) => t.length > 1);
    this.t[p].push(...ok);
    this.partes.get(this.actual)!.trazos[p].push(...ok);
  }
  ponEn(parte: string, p: Pluma, ...ts: Trazo[]) { this.en(parte, parte, () => this.pon(p, ...ts)); }

  /** Un rectángulo donde no van cruces de la cuadrícula (vistas, cajetín, notas). */
  reserva(x: number, y: number, w: number, h: number, holgura = 3) { this.libres.push([x - holgura, y - holgura, x + w + holgura, y + h + holgura]); }

  texto(s: string, p: Punto, { alto = this.letra, alinear = 'izquierda', ancla = 'base', giro = 0, ancho }: { alto?: number; alinear?: 'izquierda' | 'centro' | 'derecha'; ancla?: 'arriba' | 'centro' | 'base'; giro?: number; ancho?: number } = {}) {
    const e = escribirEn(s, R, p, { alto, alinear, ancla, ancho, interlineado: 0.9, tracking: 0.04 });
    const ts = giro ? girar(e.trazos, giro, p) : e.trazos;
    // en el editor cada texto es una capa que se escribe; los fijos (las zonas del marco) van en el dibujo de su parte
    if (this.fijo) this.pon('texto', ...ts);
    else { this.t.texto.push(...ts.filter((t) => t.length > 1)); if (s.trim()) this.textos.push({ s, p, alto, alinear, ancla, giro, ancho, parte: this.actual }); }
    return e;
  }
  textoEn(parte: string, ...a: Parameters<Lamina['texto']>) { return this.en(parte, parte, () => this.texto(...a)); }

  /** Letrero de vista en un punto de la hoja (centro de arriba del letrero). */
  titulo(P: Punto, texto: string, escala?: string) {
    if (this.actual.startsWith('vista-')) this.nombrar(this.actual, texto.charAt(0) + texto.slice(1).toLocaleLowerCase('es'));
    const e = this.texto(texto, P, { alto: this.letra * 1.25, alinear: 'centro', ancla: 'arriba' });
    this.pon('fino', [[P[0] - e.ancho / 2, P[1] + e.alto + 1.2], [P[0] + e.ancho / 2, P[1] + e.alto + 1.2]]);
    if (escala) this.texto(escala, [P[0], P[1] + e.alto + 2.6], { alto: this.letra * 0.85, alinear: 'centro', ancla: 'arriba' });
    this.reserva(P[0] - e.ancho / 2, P[1], e.ancho, e.alto + (escala ? 6 : 2));
  }

  /** Escala gráfica: barra de `tramos` × `paso` unidades del objeto, alternando llena (rayada) y vacía. */
  escalaGrafica(...a: Parameters<Lamina['armarEscalaGrafica']>) { return this.en('escalaGrafica', 'Escala gráfica', () => this.armarEscalaGrafica(...a)); }
  /** El cuerpo de `escalaGrafica`, en su parte. */
  armarEscalaGrafica([x, y]: Punto, mmPorUnidad: number, paso: number, tramos: number, unidad: string) {
    const L = paso * mmPorUnidad, h = 1.6;
    for (let i = 0; i < tramos; i++) {
      const a = x + i * L;
      this.pon('fino', [[a, y], [a + L, y], [a + L, y + h], [a, y + h], [a, y]]);
      if (i % 2 === 0) this.pon('fino', ...rayar([[a, y], [a + L, y], [a + L, y + h], [a, y + h]], 0.55, 0));
      this.texto(fmt(i * paso), [a, y - 1.2], { alto: this.letra * 0.8, alinear: 'centro' });
    }
    this.texto(`${fmt(tramos * paso)} ${unidad}`, [x + tramos * L, y - 1.2], { alto: this.letra * 0.8, alinear: 'centro' });
    this.reserva(x - 3, y - this.letra - 2, tramos * L + 10, h + this.letra + 3);
  }

  /** Flecha del norte: un círculo, la aguja y la N. `giro` en grados (0 = arriba de la hoja). */
  norte(...a: Parameters<Lamina['armarNorte']>) { return this.en('norte', 'Norte', () => this.armarNorte(...a)); }
  /** El cuerpo de `norte`, en su parte. */
  armarNorte([x, y]: Punto, r = 6, giro = 0) {
    const c = arco([x, y], r, r, 0, 360, 6), g = (t: Trazo) => girar([t], giro, [x, y])[0];
    this.pon('fino', c);
    this.pon('grueso', g([[x, y - r * 1.25], [x + r * 0.38, y + r * 0.6], [x, y + r * 0.25], [x - r * 0.38, y + r * 0.6], [x, y - r * 1.25]]));
    this.pon('fino', g([[x, y - r * 1.25], [x, y + r * 0.25]]));
    const a = ((giro - 90) * Math.PI) / 180;
    this.texto('N', [x + Math.cos(a) * (r * 1.25 + 3.2), y + Math.sin(a) * (r * 1.25 + 3.2)], { alto: this.letra * 1.2, alinear: 'centro', ancla: 'centro' });
    this.reserva(x - r - 2, y - r * 1.25 - 8, 2 * r + 4, 2 * r + 12);
  }

  /** Vista a escala: `origen` es dónde cae el (0, 0) del objeto en la hoja; `escala` = mm de hoja por unidad del objeto. */
  vista(origen: Punto, escala: number, o: { flecha?: 'flecha' | 'tilde'; dec?: number } = {}) {
    // cada vista es una parte: lo que se dibuje después con la lámina (un letrero suelto) también va en ella
    const id = `vista-${++this.vistas}`;
    this.partes.set(id, { id, nombre: `Vista ${this.vistas}`, trazos: { grueso: [], fino: [], texto: [], cuadricula: [] } });
    this.actual = id;
    return new Vista(this, origen, escala, o.flecha ?? 'flecha', o.dec ?? 0, id);
  }

  private marco(m: number, z: number, chica: boolean) {
    const [W, H] = this.medida, x0 = m, y0 = m, x1 = W - m, y1 = H - m;
    const rect = (a: number, b: number, c: number, d: number): Trazo => [[a, b], [c, b], [c, d], [a, d], [a, b]];
    this.pon('grueso', rect(x0 + z, y0 + z, x1 - z, y1 - z));
    this.pon('fino', rect(x0, y0, x1, y1));
    // zonas: números arriba y abajo, letras a los lados, como en las hojas normalizadas (ISO 5457)
    const nx = Math.round((x1 - x0) / 50), ny = Math.round((y1 - y0) / 50), alto = Math.min(z * 0.6, this.letra * 0.8);
    for (let i = 0; i <= nx; i++) {
      const x = x0 + ((x1 - x0) * i) / nx;
      if (i && i < nx) for (const [a, b] of [[y0, y0 + z], [y1 - z, y1]]) this.pon('fino', [[x, a], [x, b]]);
      if (i < nx) for (const y of [y0 + z / 2, y1 - z / 2]) this.texto(String(i + 1), [x + (x1 - x0) / nx / 2, y], { alto, alinear: 'centro', ancla: 'centro' });
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + ((y1 - y0) * j) / ny;
      if (j && j < ny) for (const [a, b] of [[x0, x0 + z], [x1 - z, x1]]) this.pon('fino', [[a, y], [b, y]]);
      if (j < ny) for (const x of [x0 + z / 2, x1 - z / 2]) this.texto('ABCDEFGH'[j], [x, y + (y1 - y0) / ny / 2], { alto, alinear: 'centro', ancla: 'centro' });
    }
    // marcas de centrado: desde un poco afuera del marco (la hoja entera, 297 mm, no entra en los 292 que dibuja la Maker)
    for (const [a, b] of [[[W / 2, y0 - 3], [W / 2, y0 + z + 3]], [[W / 2, y1 + 3], [W / 2, y1 - z - 3]], [[x0 - 3, H / 2], [x0 + z + 3, H / 2]], [[x1 + 3, H / 2], [x1 - z - 3, H / 2]]] as [Punto, Punto][])
      this.pon('grueso', [a, b]);
  }

  /** Cajetín en la esquina de abajo a la derecha. Devuelve su rectángulo. */
  rotulo(...a: Parameters<Lamina['armarRotulo']>) { return this.en('rotulo', 'Cajetín', () => this.armarRotulo(...a)); }
  /** El cuerpo de `rotulo`, en su parte. */
  armarRotulo(r: Rotulo) {
    const [ax, ay, aw, ah] = this.area, chica = this.medida[0] * this.medida[1] < 50000;
    const w = chica ? 100 : 130, h = chica ? 27 : 33, x = ax + aw - w, y = ay + ah - h;
    const L = this.letra * 0.7, V = this.letra;
    this.pon('grueso', [[x, y + h], [x, y], [x + w, y], [x + w, y + h]]);
    const c1 = x + w * 0.3, fila = h / 3;
    this.pon('fino', [[c1, y], [c1, y + h]], [[x, y + fila], [c1, y + fila]], [[x, y + 2 * fila], [x + w, y + 2 * fila]]);
    const celda = (lab: string, val: string, cx: number, cy: number, cw: number) => {
      this.texto(lab, [cx + 1.2, cy + L + 1], { alto: L });
      this.texto(val, [cx + 1.2, cy + fila - 1.4], { alto: V, ancho: cw - 2 });
    };
    celda('DIBUJÓ', r.dibujo, x, y, c1 - x);
    celda('FECHA', r.fecha, x, y + fila, c1 - x);
    // título
    this.texto(r.titulo, [c1 + 2, y + (r.detalle ? fila * 1.15 : fila * 1.45)], { alto: this.letra * 1.5, ancho: x + w - c1 - 4 });
    if (r.detalle) this.texto(r.detalle, [c1 + 2, y + fila * 1.85], { alto: L });
    // abajo: escala, número, hoja
    const cols = [c1, c1 + (x + w - c1) * 0.3, c1 + (x + w - c1) * 0.72, x + w];
    for (const cx of cols.slice(1, -1)) this.pon('fino', [[cx, y + 2 * fila], [cx, y + h]]);
    celda('ESCALA', r.escala, x, y + 2 * fila, c1 - x);
    celda('PLANO N.º', r.numero, cols[0], y + 2 * fila, cols[1] - cols[0]);
    celda('UNIDADES', r.unidades ?? 'mm', cols[1], y + 2 * fila, cols[2] - cols[1]);
    celda('HOJA', r.hoja ?? '1 / 1', cols[2], y + 2 * fila, cols[3] - cols[2]);
    this.reserva(x, y, w, h, 4);
    if (r.material) this.texto(r.material, [x, y - 2.5], { alto: L });
    return [x, y, w, h] as const;
  }

  /** Las capas para exportar. La cuadrícula va en su propia capa: se puede ocultar en Design Space. */
  private cruces(): Trazo[] {
    const [ax, ay, aw, ah] = this.area, cruces: Trazo[] = [], s = 1.2;
    if (this.paso) for (let x = ax + this.paso; x < ax + aw - 1; x += this.paso) for (let y = ay + this.paso; y < ay + ah - 1; y += this.paso)
      if (!this.libres.some(([a, b, c, d]) => x > a && x < c && y > b && y < d)) cruces.push([[x - s, y], [x + s, y]], [[x, y - s], [x, y + s]]);
    return cruces;
  }

  /** Las partes para el editor, con la cuadrícula aparte (se oculta o se borra sola). Sin las vacías. */
  partesParaEditor(): ParteLamina[] {
    const cruces = this.cruces();
    const todas = [...this.partes.values(), ...(cruces.length ? [{ id: 'cuadricula', nombre: 'Cuadrícula', trazos: { grueso: [], fino: [], texto: [], cuadricula: cruces } }] : [])];
    return todas.filter((p) => Object.values(p.trazos).some((t) => t.length));
  }
  /** El grosor doble de las aristas con un plumón fino (0 si no hace falta). */
  get doble() { return this.dobleGrueso; }

  /** Lo que devuelve `armar`: las capas para el SVG y la lámina misma, para pasarla al editor. */
  salida() { return { capas: this.capas(), medida: this.medida, lamina: this as Lamina }; }

  capas(): Capa[] {
    const cruces = this.cruces();
    return [
      { nombre: 'dibujar-cuadricula', operacion: 'dibujar', plumon: this.plumon, trazos: cruces },
      { nombre: 'dibujar-fino', operacion: 'dibujar', plumon: this.plumon, trazos: this.t.fino },
      { nombre: 'dibujar-grueso', operacion: 'dibujar', plumon: this.plumon, doble: this.dobleGrueso || undefined, trazos: this.t.grueso },
      { nombre: 'dibujar-letras', operacion: 'dibujar', plumon: this.plumon, trazos: this.t.texto },
    ];
  }
}

/** Una vista: coordenadas del objeto con y hacia arriba, en sus unidades (mm, m). */
export class Vista {
  constructor(readonly l: Lamina, readonly o: Punto, readonly k: number, readonly flecha: 'flecha' | 'tilde', readonly dec: number, readonly parte: string) {}

  /** De objeto a hoja. */
  h = ([x, y]: Punto): Punto => [this.o[0] + x * this.k, this.o[1] - y * this.k];
  private pts = (ps: Punto[]) => ps.map(this.h);

  linea(ps: Punto[], p: Pluma = 'grueso') { this.l.ponEn(this.parte, p, this.pts(ps)); return this; }
  cerrada(ps: Punto[], p: Pluma = 'grueso') { return this.linea([...ps, ps[0]], p); }
  rect(x: number, y: number, w: number, h: number, r = 0, p: Pluma = 'grueso') { return this.cerrada(rectRedondo(x, y, w, h, r), p); }
  circulo(c: Punto, r: number, p: Pluma = 'grueso') { return this.linea(arco(c, r, r, 0, 360, 4), p); }
  arco(c: Punto, r: number, a0: number, a1: number, p: Pluma = 'grueso') { return this.linea(arco(c, r, r, a0, a1, 4), p); }

  /** Línea oculta (trazos cortos). */
  oculta(ps: Punto[]) { this.l.ponEn(this.parte, 'fino', ...discontinua(this.pts(ps), [3, 1.5])); return this; }
  /** Eje o línea de centro (trazo largo y punto). */
  eje(a: Punto, b: Punto, sobra = 3) {
    const [p, q] = [this.h(a), this.h(b)], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L;
    this.l.ponEn(this.parte, 'fino', ...discontinua([[p[0] - ux * sobra, p[1] - uy * sobra], [q[0] + ux * sobra, q[1] + uy * sobra]], [9, 1.5, 1, 1.5]));
    return this;
  }
  /** Cruz de centro de un círculo. */
  centro(c: Punto, r: number) { this.eje([c[0] - r, c[1]], [c[0] + r, c[1]], 2); this.eje([c[0], c[1] - r], [c[0], c[1] + r], 2); return this; }

  /** Rayado de corte (45°, cada `paso` mm de hoja) dentro de un polígono. */
  rayado(poli: Punto[], paso = 0, angulo = 45) { this.l.ponEn(this.parte, 'fino', ...rayar(this.pts(poli), Math.max(paso, this.l.punta * 2.6), angulo)); return this; }

  /**
   * Cota lineal entre `a` y `b`, separada `sep` mm de hoja (positivo: a la izquierda yendo de a a b; en una cota
   * horizontal de izquierda a derecha, arriba). El texto es la distancia en unidades del objeto, salvo que se dé.
   */
  cota(a: Punto, b: Punto, sep: number, texto?: string, { linea = true }: { linea?: boolean } = {}) {
    const A = this.h(a), B = this.h(b), L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 0.5) return this;
    const ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, nx = uy, ny = -ux; // normal a la izquierda en la hoja
    const s = Math.sign(sep) || 1, d = Math.abs(sep), off = (P: Punto, t: number): Punto => [P[0] + nx * t * s, P[1] + ny * t * s];
    const a1 = off(A, d), b1 = off(B, d);
    if (linea) this.l.ponEn(this.parte, 'fino', [off(A, 1), off(A, d + 1.5)], [off(B, 1), off(B, d + 1.5)]);
    this.l.ponEn(this.parte, 'fino', [a1, b1]);
    this.l.ponEn(this.parte, 'fino', ...(this.flecha === 'tilde' ? [tilde(a1, ux, uy), tilde(b1, ux, uy)] : [punta(a1, ux, uy), punta(b1, -ux, -uy)]));
    const v = texto ?? fmt(Math.hypot(b[0] - a[0], b[1] - a[1]), this.dec);
    // el texto se lee desde abajo o desde la derecha (ISO 129): giro en [-90, 90)
    let giro = (Math.atan2(uy, ux) * 180) / Math.PI; if (giro >= 89.5) giro -= 180; if (giro < -90.5) giro += 180;
    const g = (giro * Math.PI) / 180, m: Punto = [(a1[0] + b1[0]) / 2, (a1[1] + b1[1]) / 2];
    // el texto, encima de la línea de cota (del lado de arriba según se lee)
    const arriba: Punto = [Math.sin(g), -Math.cos(g)];
    this.l.textoEn(this.parte, v, [m[0] + arriba[0] * 1.2, m[1] + arriba[1] * 1.2], { alinear: 'centro', ancla: 'base', giro });
    return this;
  }
  cotaH(x0: number, x1: number, y: number, sep: number, texto?: string) { return this.cota([x0, y], [x1, y], sep, texto); }
  cotaV(y0: number, y1: number, x: number, sep: number, texto?: string) { return this.cota([x, y0], [x, y1], sep, texto); }

  /** Radio o diámetro con flecha desde el centro hacia afuera, en el ángulo dado; el texto sale afuera. */
  radio(c: Punto, r: number, ang: number, texto: string, largoFuera = 8) {
    const a = (ang * Math.PI) / 180, p = this.h([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]), C = this.h(c);
    const ux = (p[0] - C[0]) / Math.hypot(p[0] - C[0], p[1] - C[1]), uy = (p[1] - C[1]) / Math.hypot(p[0] - C[0], p[1] - C[1]);
    const q: Punto = [p[0] + ux * largoFuera, p[1] + uy * largoFuera], codo: Punto = [q[0] + (ux >= 0 ? 4 : -4), q[1]];
    this.l.ponEn(this.parte, 'fino', [C, q, codo], punta(p, -ux, -uy));
    this.l.textoEn(this.parte, texto, [codo[0] + (ux >= 0 ? 1 : -1), codo[1] - 0.8], { alinear: ux >= 0 ? 'izquierda' : 'derecha' });
    return this;
  }

  /** Nota con flecha: de `a` (en el objeto) a un texto en `[dx, dy]` mm de hoja. */
  nota(a: Punto, [dx, dy]: Punto, texto: string, ancho?: number) {
    const P = this.h(a), Q: Punto = [P[0] + dx, P[1] + dy], izq = dx < 0, codo: Punto = [Q[0] + (izq ? -3 : 3), Q[1]];
    const L = Math.hypot(dx, dy) || 1;
    this.l.ponEn(this.parte, 'fino', [P, Q, codo], punta(P, dx / L, dy / L));
    this.l.textoEn(this.parte, texto, [codo[0] + (izq ? -1 : 1), codo[1] + this.l.letra / 2], { alinear: izq ? 'derecha' : 'izquierda', ancla: 'centro', ancho });
    return this;
  }

  /** Letrero de vista: «VISTA FRONTAL» subrayado y la escala debajo, centrado bajo el punto dado (en el objeto). */
  titulo(p: Punto, texto: string, escala?: string) { this.l.en(this.parte, this.parte, () => this.l.titulo(this.h(p), texto, escala)); return this; }

  /** Corte A–A: trazo de eje con extremos gruesos, flechas hacia donde se mira y las letras. */
  marcaCorte(a: Punto, b: Punto, letra: string, lado = 1) {
    const A = this.h(a), B = this.h(b), L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L;
    const nx = -uy * lado, ny = ux * lado;
    this.l.ponEn(this.parte, 'grueso', [A, [A[0] + ux * 5, A[1] + uy * 5]], [B, [B[0] - ux * 5, B[1] - uy * 5]]);
    for (const P of [A, B]) {
      const Q: Punto = [P[0] + nx * 6, P[1] + ny * 6];
      this.l.ponEn(this.parte, 'fino', [P, Q], punta(Q, -nx, -ny));
      this.l.textoEn(this.parte, letra, [Q[0] + nx * 2.5, Q[1] + ny * 2.5], { alto: this.l.letra * 1.3, alinear: 'centro', ancla: 'centro' });
    }
    this.l.ponEn(this.parte, 'fino', ...discontinua([A, B], [9, 1.5, 1, 1.5]));
    return this;
  }

  /** Círculo de detalle con su letra (el detalle se dibuja aparte, más grande). */
  detalle(c: Punto, r: number, letra: string, ang = 45) {
    this.l.ponEn(this.parte, 'fino', ...discontinua(arco(this.h(c), r * this.k, r * this.k, 0, 360, 4), [6, 1.5]));
    const a = (ang * Math.PI) / 180, P = this.h([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]);
    this.l.textoEn(this.parte, letra, [P[0] + 2.5 * Math.cos(a), P[1] - 2.5 * Math.sin(a)], { alto: this.l.letra * 1.4, alinear: 'centro', ancla: 'centro' });
    return this;
  }

  /** Línea de rotura (pieza cortada a mano alzada): una Z entre `a` y `b`. */
  rotura(a: Punto, b: Punto) {
    const m: Punto = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], A = this.h(a), B = this.h(b), M = this.h(m);
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, d = 2;
    this.l.ponEn(this.parte, 'fino', [[A[0] - ux * 2, A[1] - uy * 2], [M[0] - ux * d, M[1] - uy * d], [M[0] - ux * d + uy * d * 1.2, M[1] - uy * d - ux * d * 1.2],
      [M[0] + ux * d - uy * d * 1.2, M[1] + uy * d + ux * d * 1.2], [M[0] + ux * d, M[1] + uy * d], [B[0] + ux * 2, B[1] + uy * 2]]);
    return this;
  }

  /**
   * Número de referencia, como en las láminas de patente: un punto sobre la pieza, una línea guía y el número en
   * `[dx, dy]` mm de hoja desde el punto.
   */
  ref(a: Punto, [dx, dy]: Punto, n: number | string) {
    const P = this.h(a), Q: Punto = [P[0] + dx, P[1] + dy], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const alto = this.l.letra, s = String(n), media = (s.length * alto * 0.48) + 1.2;
    // la guía para antes del número, del lado de donde viene
    const fin: Punto = [Q[0] - ux * media, Q[1] - uy * (alto * 0.5 + 1.2)];
    this.l.ponEn(this.parte, 'fino', [P, fin], arco(P, 0.35, 0.35, 0, 360, 60));
    this.l.textoEn(this.parte, s, Q, { alto, alinear: 'centro', ancla: 'centro' });
    return this;
  }

  /** Punteado (textura de goma, de cuero): puntos en tresbolillo cada `paso` mm del objeto, dentro del polígono. */
  puntos(poli: Punto[], paso: number, fuera?: (p: Punto) => boolean) {
    const [x0, y0, x1, y1] = caja([poli]), out: Trazo[] = [];
    for (let y = y0 + paso / 2, j = 0; y < y1; y += paso * 0.866, j++) for (let x = x0 + (j % 2 ? paso : paso / 2); x < x1; x += paso) {
      if (!dentro([x, y], poli) || fuera?.([x, y])) continue;
      const P = this.h([x, y]); out.push([P, [P[0] + 0.15, P[1]]]);
    }
    this.l.ponEn(this.parte, 'fino', ...out);
    return this;
  }

  /** Moleteado de un dial: rayitas radiales entre `r0` y `r1`, `n` en la vuelta (o en el arco de `a0` a `a1`). */
  moleteado(c: Punto, r0: number, r1: number, n: number, a0 = 0, a1 = 360) {
    const paso = (a1 - a0) / n;
    for (let i = 0; i < n + (a1 - a0 < 360 ? 1 : 0); i++) {
      const a = ((a0 + i * paso) * Math.PI) / 180;
      this.linea([[c[0] + r0 * Math.cos(a), c[1] + r0 * Math.sin(a)], [c[0] + r1 * Math.cos(a), c[1] + r1 * Math.sin(a)]], 'fino');
    }
    return this;
  }

  /** Dibuja una polilínea quitando lo que cae donde `tapa` dice (lo que está detrás de otra pieza). */
  tapada(ps: Punto[], tapa: (p: Punto) => boolean, p: Pluma = 'grueso') {
    for (const t of recortar(ps, tapa)) this.linea(t, p);
    return this;
  }

  /** Reserva el rectángulo del objeto (con lo que sobresalga) para que no caigan cruces encima. */
  libre(x0: number, y0: number, x1: number, y1: number, holgura = 6) {
    const [a, b] = this.h([x0, y1]), [c, d] = this.h([x1, y0]);
    this.l.reserva(a, b, c - a, d - b, holgura);
    return this;
  }
}

/** Punto dentro de un polígono (par-impar). */
export function dentro([x, y]: Punto, poli: Punto[]) {
  let c = false;
  for (let i = 0, j = poli.length - 1; i < poli.length; j = i++) {
    const [xi, yi] = poli[i], [xj, yj] = poli[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

/** Parte una polilínea y se queda con los tramos donde `tapa` es falso (muestreo cada 0,2 mm). */
export function recortar(ps: Punto[], tapa: (p: Punto) => boolean): Punto[][] {
  const out: Punto[][] = []; let cur: Punto[] = [];
  const corta = () => { if (cur.length > 1) out.push(simplificar(cur, 0.01)); cur = []; };
  const mira = (p: Punto) => { if (tapa(p)) corta(); else cur.push(p); };
  for (let i = 0; i + 1 < ps.length; i++) {
    const a = ps[i], b = ps[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.2));
    for (let k = 0; k < n; k++) mira([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
  }
  if (ps.length) mira(ps[ps.length - 1]);
  corta();
  return out;
}

export function rectRedondo(x: number, y: number, w: number, h: number, r = 0): Punto[] {
  if (!r) return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  r = Math.min(r, w / 2, h / 2);
  return [...arco([x + w - r, y + r], r, r, -90, 0, 6), ...arco([x + w - r, y + h - r], r, r, 0, 90, 6), ...arco([x + r, y + h - r], r, r, 90, 180, 6), ...arco([x + r, y + r], r, r, 180, 270, 6)];
}

/** Punta de flecha cerrada (un triángulo angosto, en un solo trazo) en `P`, apuntando a `-u`. */
function punta(P: Punto, ux: number, uy: number, L = 2.4, w = 0.55): Trazo {
  const b: Punto = [P[0] + ux * L, P[1] + uy * L];
  return [[b[0] - uy * w, b[1] + ux * w], P, [b[0] + uy * w, b[1] - ux * w], [b[0] - uy * w, b[1] + ux * w]];
}
/** Tilde oblicua de arquitectura. */
function tilde(P: Punto, ux: number, uy: number, L = 1.6): Trazo {
  const dx = (ux - uy) * Math.SQRT1_2 * L, dy = (uy + ux) * Math.SQRT1_2 * L;
  return [[P[0] - dx, P[1] - dy], [P[0] + dx, P[1] + dy]];
}

/** Líneas paralelas que llenan un polígono (par-impar), en mm de hoja; alternan el sentido para no levantar de más. */
export function rayar(poli: Punto[], paso: number, angulo: number): Trazo[] {
  const a = (angulo * Math.PI) / 180, co = Math.cos(a), si = Math.sin(a);
  const rot = poli.map(([x, y]): Punto => [x * co + y * si, -x * si + y * co]);
  const [, y0, , y1] = caja([rot]), out: Trazo[] = [];
  for (let y = y0 + paso / 2, n = 0; y < y1; y += paso, n++) {
    const xs: number[] = [];
    for (let i = 0; i < rot.length; i++) {
      const [ax, ay] = rot[i], [bx, by] = rot[(i + 1) % rot.length];
      if ((ay <= y) !== (by <= y)) xs.push(ax + ((y - ay) / (by - ay)) * (bx - ax));
    }
    xs.sort((p, q) => p - q);
    if (n % 2) xs.reverse();
    for (let i = 0; i + 1 < xs.length; i += 2) out.push([[xs[i], y], [xs[i + 1], y]].map(([u, v]): Punto => [u * co - v * si, u * si + v * co]));
  }
  return out;
}

export const total = (ts: Trazo[]) => ts.reduce((s, t) => s + largo(t), 0);

/** Lo que exporta cada lámina. */
export interface Plano {
  id: string;
  nombre: string;
  /** Una línea para el catálogo. */
  descripcion: string;
  hoja: Hoja;
  orientacion: 'h' | 'v';
  /** Para la vista previa: el azul del cianotipo o una cartulina azul marino. */
  papel?: 'cianotipo' | 'marino';
  /** Lo que se puede cambiar: va al cajetín. */
  rotulo: Pick<Rotulo, 'dibujo' | 'fecha'> & Partial<Rotulo>;
  armar(datos?: Partial<Rotulo>): { capas: Capa[]; medida: [number, number]; lamina?: Lamina };
}
