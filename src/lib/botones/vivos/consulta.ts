// De dos nombres a una ruta. Es lo único de los datos vivos que usa internet, y solo cuando la persona toca «Calcular ruta».
// Salen los dos nombres, sus coordenadas y las de puntos del camino entre ellos; nada del diseño.
// Los servicios son públicos y sin clave, con condiciones: uso no comercial, pocos pedidos y crédito a la vista (`FUENTES`).
import { GUARDA, descomprimir, metros, muestras, plantaDe, type Geo } from './trazado';
import type { Calculada, Lugar } from './tipos';

/** Para cambiar de proveedor (o poner uno propio delante) basta con esto. */
export const SERVICIOS = {
  lugares: 'https://geocoding-api.open-meteo.com/v1/search',
  ruta: 'https://router.project-osrm.org/route/v1/driving',
  altura: 'https://api.open-meteo.com/v1/elevation',
};
/** El crédito que piden los datos. Se muestra junto a la ruta y en «Créditos». */
export const FUENTES: { que: string; quien: string; url: string; licencia: string }[] = [
  { que: 'Camino', quien: '© colaboradores de OpenStreetMap', url: 'https://www.openstreetmap.org/copyright', licencia: 'ODbL' },
  { que: 'Cálculo', quien: 'OSRM', url: 'https://project-osrm.org/', licencia: 'servidor de FOSSGIS' },
  { que: 'Lugares', quien: 'GeoNames', url: 'https://www.geonames.org/', licencia: 'CC BY 4.0' },
  { que: 'Altura', quien: 'Open-Meteo, Copernicus DEM', url: 'https://open-meteo.com/', licencia: 'CC BY 4.0' },
];

export type Motivo = 'sin-conexion' | 'lento' | 'servicio' | 'muchos' | 'sin-lugar' | 'sin-carretera' | 'mismo';
export class RutaError extends Error {
  constructor(public motivo: Motivo, /** El lugar del que se trata, si es uno. */ public lugar = '') { super(motivo); }
}
export const MENSAJE: Record<Motivo, (lugar: string) => string> = {
  'sin-conexion': () => 'No hay conexión. La ruta de antes sigue igual; también puedes usar la genérica.',
  lento: () => 'El servicio tardó demasiado. La ruta de antes sigue igual; prueba de nuevo en un rato.',
  servicio: () => 'El servicio de rutas no respondió. La ruta de antes sigue igual; prueba de nuevo en un rato.',
  muchos: () => 'El servicio recibió muchos pedidos. Espera un minuto y prueba de nuevo; la ruta de antes sigue igual.',
  'sin-lugar': (x) => `No encontré «${x}». Revisa cómo está escrito o agrega el país: «${x}, Perú».`,
  'sin-carretera': () => 'No hay carretera entre esos dos lugares. La ruta de antes sigue igual; la genérica sí sirve.',
  mismo: () => 'El origen y el destino son el mismo lugar.',
};

/** Como `fetch`: en las pruebas, respuestas grabadas. */
export type Pedir = (url: string, init?: RequestInit) => Promise<Response>;
const ESPERA = 20_000;
async function pide<T>(url: string, pedir: Pedir): Promise<T> {
  let res: Response;
  // sin cookies; el navegador manda solo la dirección del sitio (los servicios piden saber quién llama)
  try { res = await pedir(url, { credentials: 'omit', referrerPolicy: 'strict-origin-when-cross-origin', signal: AbortSignal.timeout(ESPERA) }); } catch (e) {
    throw new RutaError((e as Error)?.name === 'TimeoutError' ? 'lento' : 'sin-conexion');
  }
  if (res.status === 429) throw new RutaError('muchos');
  // «NoRoute» y parecidos vienen con 400 y su explicación
  try { const body = await res.json() as T & { code?: string }; if (res.ok || body.code) return body; } catch (e) { if ((e as Error)?.name === 'TimeoutError') throw new RutaError('lento'); }
  throw new RutaError('servicio');
}

/* ---------- lugares ---------- */

export interface Sitio extends Required<Lugar> { /** «Provincia de Cusco, Departamento de Cusco, Perú»: para distinguirlo de otro igual. */ donde: string; /** Es el primero y pesa mucho más que los otros de su nombre: no hace falta preguntar. */ claro?: true }
interface Hallado { name: string; latitude: number; longitude: number; country?: string; country_code?: string; admin1?: string; admin2?: string; feature_code?: string; population?: number; elevation?: number }

export const llano = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
/** Cuánto pesa un lugar al ordenar la lista: gente, si es capital de algo y, a igualdad, los del Perú primero. */
const peso = (r: Hallado) => Math.log10(Math.max(1, r.population ?? 1)) + (r.feature_code === 'PPLC' ? 3 : r.feature_code === 'PPLA' ? 2 : /^PPLA/.test(r.feature_code ?? '') ? 1 : 0) + (r.country_code === 'PE' ? 2 : 0);
const OPCIONES = 8;
/** Cien veces más gente, o capital contra caserío: «Arequipa» es la ciudad. Dos parecidas (San Sebastián) se preguntan. */
const DE_SOBRA = 2;

/** Los lugares que se llaman así, del más probable al menos. El nombre queda como lo escribió la persona. */
export async function buscarLugar(escrito: string, pedir: Pedir = fetch): Promise<Sitio[]> {
  const name = escrito.trim().replace(/\s+/g, ' '), ask = (more: Record<string, string>) =>
    pide<{ results?: Hallado[] }>(`${SERVICIOS.lugares}?${new URLSearchParams({ name, count: '20', language: 'es', format: 'json', ...more })}`, pedir).then((r) => r.results ?? []);
  if (llano(name).length < 2) throw new RutaError('sin-lugar', name);
  const bare = llano(name.split(',')[0]);
  // el servicio también trae los que empiezan igual («Lima» → «Limassol»): solo valen los iguales y el primero, que puede llevar otro nombre oficial («Cusco» → «Cuzco»)
  const fit = (list: Hallado[]) => list.filter((r, i) => !i || llano(r.name) === bare);
  let list = fit(await ask({}));
  // un nombre muy repetido en el mundo puede dejar afuera a los de acá
  if (!name.includes(',') && !list.some((r) => r.country_code === 'PE')) list = [...list, ...fit(await ask({ countryCode: 'PE' })).filter((r) => llano(r.name) === bare)];
  const exact = list.filter((r) => llano(r.name) === bare);
  if (exact.length && list.length > exact.length && peso(list[0]) < peso(exact[0])) list = exact;
  list.sort((a, b) => peso(b) - peso(a));
  const seen = new Set<string>(), dichos = new Set<string>(), claro = list.length > 1 && peso(list[0]) - peso(list[1]) >= DE_SOBRA, out = list.flatMap((r, i): Sitio[] => {
    let donde = [...new Set([llano(r.name) === bare ? '' : r.name, r.admin2, r.admin1, r.country])].filter(Boolean).join(', '), key = `${r.latitude.toFixed(2)},${r.longitude.toFixed(2)}`;
    if (seen.has(key)) return [];
    seen.add(key);
    // dos caseríos iguales en la misma provincia: la altura los distingue
    if (dichos.has(donde) && r.elevation !== undefined) donde += ` · a ${Math.round(r.elevation)} m de altura`;
    dichos.add(donde);
    return [{ name: name.split(',')[0].trim(), lat: r.latitude, lon: r.longitude, donde, ...(claro && !i ? { claro } : {}) }];
  });
  if (!out.length) throw new RutaError('sin-lugar', name);
  return out.slice(0, OPCIONES);
}

/* ---------- camino y altura ---------- */

interface Osrm {
  code: string; waypoints?: { distance: number }[];
  routes?: { distance: number; geometry: string; legs: { steps: { mode: string; distance: number }[] }[] }[];
}
/** Si la carretera más cercana queda más lejos que esto, al lugar no se llega por tierra. */
const LEJOS = 10_000;
/** Un cruce en balsa (Tiquina, el Amazonas en un puerto) es parte del camino; un viaje en barco, no. */
const EN_BARCO = 20_000;

export async function calcularRuta(de: Required<Lugar>, a: Required<Lugar>, pedir: Pedir = fetch): Promise<Calculada> {
  const A: Geo = [de.lat, de.lon], B: Geo = [a.lat, a.lon], air = metros(A, B);
  if (air < 300) throw new RutaError('mismo');
  // en un viaje largo, los detalles de cada curva pesan mucho y no se ven
  const q = new URLSearchParams({ overview: air > 600_000 ? 'simplified' : 'full', geometries: 'polyline', steps: 'true', alternatives: 'false' });
  const got = await pide<Osrm>(`${SERVICIOS.ruta}/${[A, B].map(([lat, lon]) => `${lon.toFixed(5)},${lat.toFixed(5)}`).join(';')}?${q}`, pedir);
  if (got.code === 'NoRoute' || got.code === 'NoSegment') throw new RutaError('sin-carretera');
  const r = got.code === 'Ok' ? got.routes?.[0] : undefined;
  if (!r) throw new RutaError('servicio');
  const barco = r.legs.flatMap((l) => l.steps).reduce((s, x) => s + (x.mode === 'ferry' ? x.distance : 0), 0);
  if (barco > EN_BARCO || got.waypoints?.some((w) => w.distance > LEJOS)) throw new RutaError('sin-carretera');
  const camino = descomprimir(r.geometry);
  if (camino.length < 2 || r.distance < 300) throw new RutaError('mismo');
  const lugar = ({ name, lat, lon }: Lugar): Lugar => ({ name, lat, lon });
  const out: Calculada = { de: lugar(de), a: lugar(a), km: kilometros(r.distance), planta: plantaDe(camino) };
  // sin altura igual hay ruta: se dibuja desde arriba
  try { Object.assign(out, await alturas(camino, r.distance, pedir)); } catch (e) { if (!(e instanceof RutaError)) throw e; }
  return out;
}
const kilometros = (m: number) => (m < 10_000 ? Math.round(m / 100) / 10 : Math.round(m / 1000));

/** Cuántas coordenadas acepta el servicio de altura por pedido. */
const POR_PEDIDO = 100;
/**
 * El perfil y la altura máxima. Primero una pasada a distancias iguales; después otra cerca de lo más alto, para no
 * saltarse el abra entre dos muestras. El modelo de elevación tiene 90 m de detalle: la máxima se redondea a 10 m.
 */
async function alturas(camino: Geo[], largo: number, pedir: Pedir): Promise<Pick<Calculada, 'altura' | 'perfil'>> {
  const ask = async (pts: Geo[]) => {
    const { elevation } = await pide<{ elevation?: number[] }>(`${SERVICIOS.altura}?latitude=${pts.map((p) => p[0].toFixed(4))}&longitude=${pts.map((p) => p[1].toFixed(4))}`, pedir);
    if (elevation?.length !== pts.length || !elevation.every(Number.isFinite)) throw new RutaError('servicio');
    return elevation;
  };
  const n = largo > 60_000 ? POR_PEDIDO * 2 : POR_PEDIDO, pts = muestras(camino, n), gross: number[] = [];
  for (let i = 0; i < n; i += POR_PEDIDO) gross.push(...(await ask(pts.slice(i, i + POR_PEDIDO))));
  const top = gross.indexOf(Math.max(...gross)), f = top / (n - 1), step = 1 / (n - 1);
  const near = await ask(muestras(camino, POR_PEDIDO, Math.max(0, f - step * 1.5), Math.min(1, f + step * 1.5)));
  // el modelo mide el cerro, no la pista: un dato suelto más alto que sus vecinos es la ladera de al lado
  const max = Math.max(...near.map((_, i) => near.slice(Math.max(0, i - 3), i + 4).sort((x, y) => x - y)).map((v) => v[v.length >> 1])), last = GUARDA.perfil - 1;
  const perfil = Array.from({ length: GUARDA.perfil }, (_, i) => { const x = (i / last) * (n - 1), j = Math.min(n - 2, Math.floor(x)); return Math.round(Math.min(max, gross[j] + (gross[j + 1] - gross[j]) * (x - j))); });
  perfil[Math.round(f * last)] = Math.round(max);
  return { altura: Math.round(max / 10) * 10, perfil };
}
