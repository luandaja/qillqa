// La mesa de las herramientas fuera del navegador: el diseño vive en un archivo de `.render/agente/` y se pinta con el canvas de Node.
// La usan el comando (`pnpm agente`) y el servidor MCP local. Solo lee el repo y solo escribe en esa carpeta.
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { createHash } from 'node:crypto';
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadPictures, root, sourcesFrom } from './engine-node';
import { loadTemplates } from './load-templates';
import { assetOf, isAssetRef, type Asset } from '../src/lib/botones/assets';
import { composeIllo, fillOf, illoDark, illoFrom, paintGuides, plainFilter, applyFilter, surfaceFill, surfaced, upgrade, type Design, type IlloParts, type ImageLayer, type Layer, type Sources } from '../src/lib/botones/model';
import { cutSize, isSticker, outlineOf, paintPiece } from '../src/lib/botones/pieza';
import { falla } from '../src/lib/agente/fallas';
import { cleanLayer, shareable } from '../src/lib/botones/share';
import { GROUPS, packCopy } from '../src/lib/botones/respaldo';
import { FONDOS, MARCO, caja, escribirGrupos, type FondoId, type Medida } from '../src/lib/botones/grupos';
import { grupoDe, lugares } from '../src/lib/agente/juego';
import { refrescar } from '../src/lib/botones/vivos';
import { inkPaths } from '../src/lib/corte/svg';
import { isButton, isSurface, shapeOf, faceBox } from '../src/lib/productos/superficies';
import { shapePath } from '../src/lib/botones/config';
import { spread } from '../src/lib/proyectos/maestro';
import type { Project } from '../src/lib/proyectos/proyecto';
import type { Mesa } from '../src/lib/agente/mesa';

export const CARPETA = join(root, '.render', 'agente');
const GUARDADO_MAX = 8 * 1024 * 1024, PIEZAS_MAX = 24;
/** El nombre de una mesa es solo un nombre: ni carpetas ni puntos. */
export const esNombre = (s: string) => /^[a-z0-9][a-z0-9-]{0,39}$/.test(s);

async function proyectos(): Promise<Project[]> {
  const dir = join(root, 'src/lib/proyectos/colecciones');
  return (await Promise.all(readdirSync(dir).filter((f) => f.endsWith('.ts')).sort().map(async (f) => ((await import(pathToFileURL(join(dir, f)).href)) as { default: Project[] }).default))).flat();
}

/** Cómo se llama la mesa con lo de antes; a un nombre largo se le pone una marca, para que dos parecidos no se pisen. */
const anteriorDe = (s: string) => `${s.length > 31 ? `${s.slice(0, 26)}-${createHash('sha256').update(s).digest('hex').slice(0, 4)}` : s}-anterior`;

interface Estado { piezas: Design[]; en: number }

/** `archivo`: con qué nombre se guarda entre una llamada y otra; sin él, solo vive en memoria. `privadas`: suma las plantillas que no salen en el sitio. */
export async function mesaLocal({ archivo, privadas = false, base = 'https://qillqa.luandaja.dev/botones/' }: { archivo?: string; privadas?: boolean; base?: string } = {}): Promise<Mesa & { estado: Estado }> {
  if (archivo !== undefined && !esNombre(archivo)) throw new Error('El nombre lleva solo minúsculas, números y guiones.');
  const [plantillas, lista] = await Promise.all([loadTemplates([], { privadas }), proyectos()]);
  const ruta = archivo && join(CARPETA, `${archivo}.json`), estado: Estado = ruta ? leer(ruta) : { piezas: [], en: 0 };
  const enDisco = () => (ruta && existsSync(ruta) ? readFileSync(ruta, 'utf8') : '');
  let leido = enDisco();
  /** Guarda si nadie más tocó la mesa; si no, se queda con lo que hay en el archivo y lo dice. `aparte`: dónde dejar lo que había. */
  const guardar = (aparte?: string) => {
    if (!ruta) return;
    mkdirSync(CARPETA, { recursive: true });
    const turno = `${ruta}.turno`, texto = JSON.stringify(estado);
    // un turno viejo es de un proceso que se cortó
    if (existsSync(turno) && Date.now() - statSync(turno).mtimeMs > 5000) rmSync(turno, { force: true });
    let mio = false;
    try {
      closeSync(openSync(turno, 'wx'));
      mio = true;
      if (enDisco() !== leido) throw new Error('otro');
      if (aparte) renameSync(ruta, aparte);
      // entero o nada: un corte a la mitad no deja el archivo roto
      writeFileSync(`${ruta}.tmp`, texto);
      renameSync(`${ruta}.tmp`, ruta);
      leido = texto;
    } catch (e) {
      if (mio && (e as Error).message !== 'otro') throw e;
      Object.assign(estado, leer(ruta));
      leido = enDisco();
      falla('Otra llamada cambió esta mesa al mismo tiempo: esto no se guardó. Vuelve a leer y repítelo, de a una llamada por vez.', 'version');
    } finally { if (mio) rmSync(turno, { force: true }); }
  };
  const aspecto = (l: Layer) => { const a = l.type === 'image' && isAssetRef(l.photo) ? assetOf(l.photo) : undefined; return a ? a.w / a.h : 1; };
  return {
    estado, plantillas, proyectos: lista, base, aspecto,
    piezas: () => estado.piezas,
    abierta: () => estado.piezas[estado.en],
    elegir(id) { const i = estado.piezas.findIndex((d) => d.id === id); if (i >= 0) { estado.en = i; guardar(); } },
    abrir(piezas, _tocado) {
      // lo que había no se pierde: queda al lado, y se abre con su nombre
      const habia = ruta && estado.piezas.length && leido ? anteriorDe(archivo!) : undefined;
      Object.assign(estado, { piezas: sanas(structuredClone(piezas)), en: 0 });
      guardar(habia && join(CARPETA, `${habia}.json`));
      return habia && `Lo que había en la mesa quedó en la mesa «${habia}» (solo la última). Para conservar un diseño, usa «compartir» antes de abrir otro.`;
    },
    aplicar(next, _que, cambiadas = []) {
      for (const c of cambiadas) { const i = estado.piezas.findIndex((d) => d.id === c.id); if (i >= 0 && i !== estado.en) estado.piezas[i] = { ...structuredClone(c), updated: Date.now() }; }
      const was = estado.piezas[estado.en], now = refrescar({ ...structuredClone(next), updated: Date.now() });
      estado.piezas[estado.en] = now;
      const otras = estado.piezas.filter((d) => d !== now);
      if (otras.length) { spread(was, now, otras, aspecto); otras.forEach((d) => refrescar(d)); }
      estado.piezas = sanas(estado.piezas);
      guardar();
    },
    svg: (a: Asset) => Promise.resolve(readFileSync(join(root, 'public/botones/assets', a.file), 'utf8')),
    async ver(o) { return o.juego ? pintarJuego(estado.piezas, o.ancho, o.juego) : pintar(estado.piezas[estado.en], o); },
    async archivo({ columnas, superficie }) {
      const list = estado.piezas.map((d) => shareable(d)).map((d, i) => ({ ...d, id: estado.piezas[i].id, updated: Date.now() - i, project: estado.piezas[i].project }) as Design);
      const kind = superficie ?? 'tapete', grupo = grupoDe(list, kind, list[0].project?.name ?? 'Mi juego', lugares(list, columnas, await medidas(estado.piezas)));
      const hecho = join(CARPETA, `${archivo ?? `juego-${Date.now()}`}.qillqa`);
      mkdirSync(CARPETA, { recursive: true });
      writeFileSync(hecho, packCopy({ designs: list, photos: new Map(), library: [], settings: { [GROUPS]: escribirGrupos([grupo]) } }));
      return hecho;
    },
  };
}

/** El archivo lo pudo tocar cualquiera: sus capas pasan por el mismo filtro que un enlace, sin perder el id ni lo común del proyecto. */
function leer(ruta: string): Estado {
  let raw: unknown;
  try {
    if (statSync(ruta).size > GUARDADO_MAX) throw new Error(`${ruta} es demasiado grande.`);
    raw = JSON.parse(readFileSync(ruta, 'utf8'));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return { piezas: [], en: 0 };
    throw e;
  }
  const { piezas, en } = raw as Partial<Estado>;
  if (!Array.isArray(piezas) || piezas.length > PIEZAS_MAX) throw new Error(`${ruta} no es un diseño guardado.`);
  const limpias = sanas(piezas);
  return { piezas: limpias, en: typeof en === 'number' && limpias[en] ? en : 0 };
}
/** También al guardar: así lo que se responde es lo mismo que se leerá después, y la `version` no cambia sola. */
function sanas(piezas: Design[]): Design[] {
  const id = (v: unknown) => (typeof v === 'string' && /^[\w-]{1,40}$/.test(v) ? v : undefined);
  return piezas.flatMap((d) => {
    if (typeof d !== 'object' || d === null || !Array.isArray(d.layers) || !isSurface(d.shape) || !id(d.id)) return [];
    const layers = d.layers.slice(0, 400).flatMap((l: Layer) => { const c = cleanLayer(l, new Set()); return c ? [{ ...c, id: id(l.id) ?? c.id, ...(id(l.link) ? { link: l.link } : {}), ...(l.own === true ? { own: true } : {}), ...(l.locked === true ? { locked: true } : {}) } as Layer] : []; });
    return [refrescar(upgrade({ ...d, layers }))];
  });
}

/* ---------- pintar ---------- */

const partes = new Map<string, IlloParts>();
async function partesDe(a: Asset): Promise<IlloParts> {
  const had = partes.get(a.id);
  if (had) return had;
  const k = 1024 / Math.max(a.w, a.h), W = Math.round(a.w * k), H = Math.round(a.h * k), svg = readFileSync(join(root, 'public/botones/assets', a.file), 'utf8');
  const una = async (linea: boolean) => {
    const only = svg.replace(/<svg\b([^>]*)>/, (_m, at: string) => `<svg${at.replace(/\s(width|height)="[^"]*"/g, '')} width="${W}" height="${H}">`)
      .replace(/\b(fill|stroke)="([^"]*)"/g, (m, at: string, v: string) => (v === 'none' ? m : `${at}="${illoDark(v) === linea ? '#000' : 'none'}"`));
    const c = createCanvas(W, H);
    c.getContext('2d').drawImage(await loadImage(Buffer.from(only)), 0, 0, W, H);
    return c as unknown as HTMLCanvasElement;
  };
  const p = illoFrom(await una(true), await una(false));
  partes.set(a.id, p);
  return p;
}

/** Las imágenes como las pinta el editor: con las partes de una ilustración y los rellenos de un dibujo teñido. */
async function fuentes(d: Design): Promise<Sources> {
  const pics = await loadPictures([d]), simple = sourcesFrom(pics) as unknown as Sources, listas = new Map<string, Awaited<ReturnType<typeof partesDe>>>();
  for (const l of d.layers) { const a = l.type === 'image' && l.illo ? assetOf(l.photo) : undefined; if (a) listas.set(a.id, await partesDe(a)); }
  const image = (l: ImageLayer) => {
    const a = assetOf(l.photo), p = l.illo && a ? listas.get(a.id) : undefined;
    if (!p && !(l.tint && (l.surface || l.grain))) return simple.image(l);
    const raw = pics.get(l.photo), img = p ? composeIllo(p, l.illo!, l.w, () => undefined) : raw && surfaced(raw, l.surface ? surfaceFill(l.surface, l.tint!) : fillOf({}, 'solid', l.tint!), l.w, () => undefined, l.grain);
    return !img || plainFilter(l.filter) ? img : applyFilter(img, l.filter);
  };
  return {
    ...simple, image,
    contorno(l) {
      const img = image(l);
      if (!img) return;
      const h = (l.w * img.height) / img.width, k = Math.min(12, 1600 / Math.max(l.w, h)), W = Math.ceil(l.w * k) + 2, H = Math.ceil(h * k) + 2, c = createCanvas(W, H), ctx = c.getContext('2d');
      ctx.drawImage(img as never, 1, 1, W - 2, H - 2);
      const px = ctx.getImageData(0, 0, W, H).data, at = new Float32Array(W * H).map((_, i) => px[i * 4 + 3] / 255), path = new Path2D();
      for (const loop of inkPaths({ w: W, h: H, at }, k)) { loop.forEach(([x, y], i) => (i ? path.lineTo(x - W / k / 2, y - H / k / 2) : path.moveTo(x - W / k / 2, y - H / k / 2))); path.closePath(); }
      return path;
    },
  };
}

/** Lo que mide cada pieza ya cortada, en mm. */
const medidas = async (list: readonly Design[]) => Promise.all(list.map(async (d): Promise<Medida> => (isSticker(d.shape) ? [...cutSize(d, await fuentes(d))] as Medida : [...faceBox(shapeOf(d.shape))] as Medida)));

/** Todas las piezas en su lugar, sobre el color de la superficie. Un cuadro sale con su marco; de una refri, solo el pedazo que ocupan. */
async function pintarJuego(list: readonly Design[], ancho: number, { columnas, superficie }: { columnas?: number; superficie?: FondoId }) {
  const cajas = lugares(list, columnas, await medidas(list)), b = caja(cajas), marco = (superficie && MARCO[superficie]) ?? 0, aire = 15 + marco;
  const w = b.w + 2 * aire, h = b.h + 2 * aire, k = Math.min(ancho / w, 2400 / h), W = Math.round(w * k), H = Math.round(h * k), c = createCanvas(W, H), ctx = c.getContext('2d');
  const color = superficie ? FONDOS[superficie]!.colors[0][0] : '#e9ebe4';
  ctx.fillStyle = marco ? '#8a5f3b' : color; ctx.fillRect(0, 0, W, H);
  if (marco) { ctx.fillStyle = color; ctx.fillRect(marco * k, marco * k, W - 2 * marco * k, H - 2 * marco * k); }
  for (const [i, d] of list.entries()) {
    const { png } = await pintar(d, { guias: false, ancho: Math.max(200, Math.round(cajas[i].w * k)), limpia: true });
    ctx.drawImage(await loadImage(Buffer.from(png)), (cajas[i].x - b.x + aire) * k, (cajas[i].y - b.y + aire) * k, cajas[i].w * k, cajas[i].h * k);
  }
  return { png: new Uint8Array(await c.encode('png')), ancho: W, alto: H, nota: `Juntas ocupan ${Math.round(b.w)} × ${Math.round(b.h)} mm.` };
}

/** La pieza en PNG. `limpia`: un sticker justo a su borde y sin el gris de atrás. `guias`: un botón con lo que se dobla en velo claro; sin ellas, como queda. */
export async function pintar(d: Design, { guias, ancho, limpia = false }: { guias: boolean; ancho: number; limpia?: boolean }) {
  const src = await fuentes(d), s = shapeOf(d.shape), [fw, fh] = faceBox(s), boton = isButton(d.shape), suelto = isSticker(d.shape);
  // lo que entra en la imagen, en mm: la pieza entera con guías o el sticker con su borde; si no, solo la cara
  const [w, h] = suelto ? cutSize(d, src).map((v) => v + (limpia ? 0 : 4)) : boton && guias ? [s.side, s.side] : [fw, fh];
  const k = ancho / w, alto = Math.min(2400, Math.max(1, Math.round(h * k))), c = createCanvas(ancho, alto), ctx = c.getContext('2d') as unknown as CanvasRenderingContext2D;
  // gris medio detrás de un sticker: así se ve su borde blanco
  if (suelto && !limpia) { ctx.fillStyle = '#b9bfba'; ctx.fillRect(0, 0, ancho, alto); }
  if (boton && !guias) { ctx.beginPath(); shapePath(ctx, s, s.face, ancho / 2, alto / 2, k); ctx.clip(); }
  if (suelto) { const { x0, x1, y0, y1 } = outlineOf(d, src).box; ctx.translate((-(x0 + x1) / 2) * k, (-(y0 + y1) / 2) * k); }
  ctx.translate(ancho / 2 - (s.side * k) / 2, alto / 2 - (s.side * k) / 2);
  paintPiece(ctx, d, k, src);
  if (guias && boton) paintGuides(ctx, d, k);
  const nota = suelto ? 'Se corta por el borde de la pieza; el gris es solo el fondo de la vista.' : boton && guias ? 'El velo claro se dobla hacia atrás; la línea punteada de adentro es la zona segura.' : !boton ? 'El color de atrás es el del producto, no se corta ni se imprime.' : undefined;
  return { png: new Uint8Array(await c.encode('png')), ancho, alto, ...(nota ? { nota } : {}) };
}
