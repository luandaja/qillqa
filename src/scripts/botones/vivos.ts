// Datos vivos en el editor: los grupos «Ruta» y «QR» del inspector, y las funciones para agregarlos.
// Lo que se calcula y se dibuja está en `lib/botones/vivos`; aquí solo se pregunta, se avisa y se confirma.
import { newText, type Layer, type ShapeLayer, type TextLayer } from '../../lib/botones/model';
import { contrast, luminance } from '../../lib/botones/color';
import { faceBox } from '../../lib/productos/superficies';
import { avisosDe, capasRuta, dichoEn, esRuta, refrescar, rutasDe, soltar, tocados, type DatosRuta } from '../../lib/botones/vivos';
import { QR_MAX, detras, moduloMinimo } from '../../lib/botones/vivos/codigo';
import { acomodar, anclas } from '../../lib/botones/vivos/acomodar';
import { FUENTES, MENSAJE, RutaError, buscarLugar, calcularRuta, llano, type Sitio } from '../../lib/botones/vivos/consulta';
import { qr, ruta } from '../../lib/botones/vivos/plantilla';
import { tienePerfil } from '../../lib/botones/vivos/trazado';
import { TECHS } from '../../lib/productos/catalogo';
import { techOf } from '../../lib/botones/model';
import { S, commit, esc, on, say, shape } from './state';
import { addLayer, boxOf, nameOf } from './ops';
import { palette } from './paleta';
import type { Group } from './inspector';

/* ---------- ruta: lo escrito y lo que se está buscando ---------- */

type Punta = 'de' | 'a';
interface Panel {
  modo: DatosRuta['modo']; de: string; a: string;
  aviso: string; buscando: boolean;
  /** Los datos del diseño que el panel ya mostró: si cambian por fuera (deshacer, otra pieza), el panel los sigue. */
  visto: string;
  /** Lugares encontrados con ese nombre y el elegido. */
  sitios: Partial<Record<Punta, Sitio[]>>; elegido: Record<Punta, number>;
}
const paneles = new Map<string, Panel>();
const datosDe = (clave: string) => capasRuta(S.d, clave)[0]?.vivo.datos;
const nombres = (d: DatosRuta): [string, string] => (d.modo === 'calculada' && d.calculada ? [d.calculada.de.name, d.calculada.a.name] : [d.de.name, d.a.name]);
const huella = (d: DatosRuta) => [d.modo, ...nombres(d)].join('|');
function panelDe(clave: string): Panel {
  const id = `${S.d.id}:${clave}`;
  let p = paneles.get(id);
  const d = datosDe(clave), visto = huella(d);
  if (!p || (p.visto !== visto && !p.buscando)) {
    const [de, a] = nombres(d);
    paneles.set(id, (p = { modo: d.modo, de, a, aviso: '', buscando: false, visto, sitios: {}, elegido: { de: 0, a: 0 } }));
  }
  return p;
}
on('open', () => paneles.clear());

/** Cambia los datos de la ruta en todas sus capas; los textos que quedaron mal puestos buscan sitio. */
function cambiar(clave: string, change: (d: DatosRuta, l: ShapeLayer) => void, group = '') {
  const antes = anclas(S.d, clave);
  for (const l of capasRuta(S.d, clave)) change(l.vivo.datos, l);
  refrescar(S.d);
  acomodar(S.d, clave, boxOf, antes);
  const p = paneles.get(`${S.d.id}:${clave}`);
  if (p) p.visto = huella(datosDe(clave));
  commit(group);
}

/** El servicio de caminos pide no más de un pedido por segundo. */
let ultimo = 0;
const turno = async () => { const left = ultimo + 1100 - Date.now(); if (left > 0) await new Promise((ok) => setTimeout(ok, left)); ultimo = Date.now(); };

async function calcular(clave: string) {
  const p = panelDe(clave), d = S.d, before = datosDe(clave)?.calculada;
  if (p.buscando) return;
  if (!p.de.trim() || !p.a.trim()) { p.aviso = 'Escribe de dónde sale y a dónde llega.'; return pintar(clave); }
  p.buscando = true; p.aviso = 'Buscando…';
  pintar(clave);
  const here = () => S.d.id === d.id && paneles.get(`${d.id}:${clave}`) === p && Boolean(datosDe(clave));
  try {
    if (!navigator.onLine) throw new RutaError('sin-conexion');
    const lugar = async (k: Punta): Promise<Sitio | undefined> => {
      if (p.sitios[k]) return p.sitios[k]![p.elegido[k]];
      // el que ya se usó no se vuelve a preguntar
      const known = [before?.de, before?.a].find((x) => x && x.name === p[k].trim() && x.lat !== undefined && x.lon !== undefined);
      if (known) return { ...known, donde: '' } as Sitio;
      const typed = p[k], list = await buscarLugar(typed);
      if (p[k] !== typed) return;
      p.sitios[k] = list; p.elegido[k] = 0;
      if (list.length === 1 || list[0].claro) return list[0];
    };
    const de = await lugar('de'), a = await lugar('a');
    if (!here()) return;
    if (!de || !a) { p.aviso = [p.sitios.de, p.sitios.a].some((x) => x && x.length > 1 && !x[0].claro) ? 'Hay más de un lugar con ese nombre: elige cuál y vuelve a tocar el botón.' : ''; return; }
    p.aviso = 'Trazando el camino…';
    pintar(clave);
    await turno();
    const got = await calcularRuta(de, a);
    if (!here()) return;
    cambiar(clave, (x) => { x.modo = 'calculada'; x.calculada = structuredClone(got); });
    // los nombres repetidos quedan a mano, por si era el otro
    Object.assign(p, { modo: 'calculada', aviso: got.perfil ? 'Ruta lista.' : 'Ruta lista, pero no llegaron las alturas: se dibuja desde arriba.' });
  } catch (e) {
    if (!(e instanceof RutaError)) console.error(e);
    p.aviso = e instanceof RutaError ? MENSAJE[e.motivo](e.lugar) : MENSAJE.servicio('');
  } finally {
    p.buscando = false;
    if (here()) { pintar(clave); say(p.aviso); }
  }
}

/* ---------- ruta: el grupo ---------- */

const segmento = (clave: string, name: string, label: string, list: [string, string][], now: string, off: string[] = []) => `<fieldset class="eleccion segment"><legend>${label}</legend>
  <div class="eleccion-opciones" role="radiogroup" aria-label="${label}">${list.map(([v, t]) => `<label><input type="radio" name="vivo-${clave}-${name}" value="${v}" data-vivo-op="${name}" ${v === now ? 'checked' : ''} ${off.includes(v) ? 'disabled' : ''} /><span class="eti">${t}</span></label>`).join('')}</div></fieldset>`;
const campo = (id: string, label: string, value: string, more = '') => `<div class="campo"><label for="${id}">${label}</label><input id="${id}" type="text" value="${esc(value)}" autocomplete="off" spellcheck="false" ${more} /></div>`;
const aviso = (text: string) => (text ? `<p class="vivo-aviso" role="status">${esc(text)}</p>` : '');

function sitiosHtml(clave: string, p: Panel, k: Punta) {
  const list = p.sitios[k];
  if (!list || list.length < 2) return '';
  const radios = list.map((s, i) => `<label><input type="radio" name="vivo-${clave}-${k}" value="${i}" data-vivo-sitio="${k}" ${i === p.elegido[k] ? 'checked' : ''} /><span>${esc(s.donde)}</span></label>`).join(''), name = esc(p[k].trim());
  // la ciudad que todos esperan ya va elegida; las otras quedan guardadas
  return list[0].claro ? `<details class="vivo-otros" ${p.elegido[k] ? 'open' : ''}><summary>No es ese «${name}»</summary><fieldset class="vivo-sitios"><legend class="visually-hidden">¿Cuál «${name}»?</legend>${radios}</fieldset></details>`
    : `<fieldset class="vivo-sitios"><legend>¿Cuál «${name}»?</legend>${radios}</fieldset>`;
}

function rutaHtml(clave: string) {
  const d = datosDe(clave);
  if (!d) return '';
  const p = panelDe(clave), l = capasRuta(S.d, clave), c = d.modo === 'calculada' ? d.calculada : undefined, real = p.modo === 'calculada', id = `vivo-${clave}`;
  const coma = (v?: number) => (v === undefined ? '' : String(v).replace('.', ','));
  const hand = tocados(S.d, clave);
  return `${segmento(clave, 'modo', 'Tipo de ruta', [['calculada', 'Calculada'], ['generica', 'Ruta genérica']], p.modo)}
    ${campo(`${id}-de`, 'Origen', p.de, 'data-vivo-campo="de" maxlength="80"')}${real ? sitiosHtml(clave, p, 'de') : ''}
    ${campo(`${id}-a`, 'Destino', p.a, 'data-vivo-campo="a" maxlength="80"')}${real ? sitiosHtml(clave, p, 'a') : ''}
    ${real ? `<button type="button" class="boton chico subir" data-vivo-act="calcular" ${p.buscando ? 'aria-disabled="true"' : ''}>${p.buscando ? 'Calculando…' : 'Calcular ruta'}</button>
    <p class="nota">Al tocarlo salen a internet los dos lugares y puntos del camino entre ellos, nada más de tu diseño.</p>`
    : `<div class="vivo-par">${campo(`${id}-km`, 'Kilómetros', coma(d.km), 'data-vivo-campo="km" inputmode="decimal" placeholder="no va"')}${campo(`${id}-altura`, 'Altura máxima (m)', coma(d.altura), 'data-vivo-campo="altura" inputmode="decimal" placeholder="no va"')}</div>
    <p class="nota">Es una forma de adorno, no el camino real. Los datos que dejes vacíos no salen en el diseño.</p>`}
    ${real ? aviso(p.aviso) : ''}
    ${c && real ? `<p class="info"><span>${esc(c.de.name)} – ${esc(c.a.name)}</span><strong>${coma(c.km)} km${c.altura === undefined ? '' : ` · ≈ ${coma(c.altura)} m`}</strong></p>` : ''}
    ${hand.map(({ capa, dice }) => `<p class="vivo-aviso">Cambiaste a mano «${esc(capa.text.replace(/\s+/g, ' '))}» y se queda así. <button type="button" class="enlace" data-vivo-soltar="${capa.id}">Poner «${esc(dice)}»</button></p>`).join('')}
    ${l.length === 1 ? segmento(clave, 'dibujo', 'Cómo se ve', [['planta', 'Desde arriba'], ['perfil', 'Subidas y bajadas']], tienePerfil(d) ? l[0].vivo.dibujo : 'planta', tienePerfil(d) ? [] : ['perfil']) : ''}
    <label class="check"><input type="checkbox" data-vivo-op="puntas" ${l.some((x) => x.vivo.puntas) ? 'checked' : ''} /> Un punto en la salida y en la llegada</label>
    ${real ? `<p class="nota vivo-fuentes">${FUENTES.map((f) => `${f.que}: <a href="${f.url}" target="_blank" rel="noopener">${esc(f.quien)}</a>`).join(' · ')}</p>` : ''}`;
}

const cajaDe = (clave: string) => document.querySelector<HTMLElement>(`[data-inspector] [data-vivo-ruta="${CSS.escape(clave)}"]`);
/** Se rehace solo si cambió algo que se ve. */
function pintar(clave: string) {
  const el = cajaDe(clave), html = el ? rutaHtml(clave) : '';
  if (el && dibujado.get(el) !== html) rehacer(el, html);
}
const dibujado = new WeakMap<HTMLElement, string>();
function rehacer(el: HTMLElement, html: string) {
  const now = document.activeElement, input = now instanceof HTMLInputElement || now instanceof HTMLTextAreaElement ? now : undefined, inside = now && el.contains(now);
  const hook = inside ? [...now.attributes].find((a) => a.name.startsWith('data-vivo')) : undefined, value = now instanceof HTMLInputElement && now.type === 'radio' ? `[value="${CSS.escape(now.value)}"]` : '';
  dibujado.set(el, html);
  // mientras se escribe, ese campo no se toca (una tilde a medio poner se perdería): solo cambia lo de alrededor
  if (hook && input && (input.type === 'text' || input.type === 'textarea')) {
    const fresh = document.createElement('div');
    fresh.innerHTML = html;
    const twin = [...fresh.children].find((c) => c.querySelector(`[${hook.name}="${CSS.escape(hook.value)}"]`)), mine = [...el.children].find((c) => c.contains(input));
    if (twin && mine) {
      const kids = [...fresh.childNodes], i = kids.indexOf(twin);
      while (mine.previousSibling) mine.previousSibling.remove();
      while (mine.nextSibling) mine.nextSibling.remove();
      mine.before(...kids.slice(0, i));
      mine.after(...kids.slice(i + 1));
      return;
    }
  }
  el.innerHTML = html;
  if (!hook) return;
  el.querySelector<HTMLElement>(`[${hook.name}="${CSS.escape(hook.value)}"]${value}`)?.focus({ preventScroll: true });
}

/* ---------- QR: el grupo ---------- */

type CapaQR = ShapeLayer & { vivo: { tipo: 'qr'; text: string } };
const esQR = (l: Layer): l is CapaQR => l.type === 'shape' && l.vivo?.tipo === 'qr';
const capaQR = (id: string) => S.d.layers.find((l): l is CapaQR => l.id === id && esQR(l));

function qrHtml(id: string) {
  const l = capaQR(id);
  if (!l) return '';
  const said = dichoEn(S.d)(l.vivo.text), texts = S.d.layers.filter((x): x is TextLayer => x.type === 'text' && !x.hidden && Boolean(x.text.trim()) && !(x.dato && l.vivo.text.includes(`{${x.dato}}`)));
  const issues = avisosDe(S.d, l), fix: Record<string, string> = { fondo: 'Ponerle fondo claro', chico: 'Agrandar' };
  return `<div class="campo"><label for="vivo-${id}">Qué dice (un texto o un enlace)</label><textarea id="vivo-${id}" rows="3" maxlength="${QR_MAX}" data-vivo-qr="${id}">${esc(l.vivo.text)}</textarea></div>
    ${said !== l.vivo.text ? `<p class="info"><span>Se lee</span><strong>${esc(said)}</strong></p>` : ''}
    ${texts.length ? `<div class="vivo-datos" role="group" aria-label="Usar un texto del diseño"><span>Usar un texto del diseño:</span>${texts.slice(0, 6).map((x) => `<button type="button" class="boton chico secundario" data-vivo-dato="${x.id}">${esc(corto(nameOf(x)))}</button>`).join('')}</div>` : ''}
    ${issues.map((i) => `<p class="vivo-aviso" role="status">${esc(i.text)} ${fix[i.que] && !(i.que === 'fondo' && claro(l)) ? `<button type="button" class="enlace" data-vivo-arreglo="${i.que}">${fix[i.que]}</button>` : ''}</p>`).join('')}
    <label class="check"><input type="checkbox" data-vivo-op="fondo" ${l.drawing?.fondo ? 'checked' : ''} /> Fondo claro detrás</label>
    <p class="nota">Lo que va entre llaves { } sale de ese texto y cambia con él. Prueba el QR con tu teléfono antes de hacer varios.</p>`;
}
const corto = (s: string) => (s.length > 18 ? `${s.slice(0, 17)}…` : s);
const claro = (l: ShapeLayer) => { const f = l.drawing?.fondo; return Boolean(f && luminance(f) > 0.6); };
/** El color más claro y el más oscuro de la paleta, si sirven para leerse. */
const tintas = (): [claro: string, oscuro: string] => { const p = [...palette()].sort((a, b) => luminance(b) - luminance(a)), a = luminance(p[0]) > 0.7 ? p[0] : '#ffffff', b = p[p.length - 1]; return [a, contrast(a, b) >= 4.5 ? b : '#18211d']; };

function arreglar(l: CapaQR, que: string) {
  if (que === 'sin-fondo') delete l.drawing!.fondo;
  else if (que === 'fondo') {
    const [light, dark] = tintas();
    l.drawing!.fondo = light;
    Object.assign(l, { filled: true, gradient: false, ...(contrast(l.fill, light) < 4.5 ? { fill: dark } : {}) });
    delete l.surface; delete l.grain;
  } else l.w = l.h = Math.ceil(moduloMinimo(TECHS[techOf(S.d)]) * l.drawing!.box[0]);
  commit();
}
/** Pone `{nombre}` donde está el cursor y marca esa capa para que el QR la siga. */
function usarTexto(l: CapaQR, src: TextLayer, area: HTMLTextAreaElement | null) {
  if (!src.dato) {
    const used = new Set(S.d.layers.map((x) => x.dato)), base = llano(src.name || src.text).replace(/[^a-z0-9]+/g, '-').slice(0, 30).replace(/^-|-$/g, '') || 'texto';
    let k = base;
    for (let i = 2; used.has(k); i++) k = `${base}-${i}`;
    src.dato = k;
  }
  const all = l.vivo.text, start = area?.selectionStart ?? all.length, end = area?.selectionEnd ?? all.length;
  const put = `{${src.dato}}`, whole = all === EJEMPLO;
  if (!whole && all.length - (end - start) + put.length > QR_MAX) return say('No cabe más texto en este QR.');
  // sobre el texto de ejemplo, lo reemplaza
  l.vivo.text = whole ? put : all.slice(0, start) + put + all.slice(end);
  // sin el foco, el campo se rehace con lo nuevo; luego el cursor queda después de lo puesto
  area?.blur();
  commit();
  const again = root.querySelector<HTMLTextAreaElement>(`[data-vivo-qr="${l.id}"]`), at = (whole ? 0 : start) + put.length;
  again?.focus({ preventScroll: true });
  again?.setSelectionRange(at, at);
}

/* ---------- lo que pide el inspector ---------- */

const claves = (l?: Layer) => (!l ? rutasDe(S.d) : esRuta(l) ? [l.vivo.clave] : l.vivo?.tipo === 'dato' && datosDe(l.vivo.de) ? [l.vivo.de] : []);
const codigos = (l?: Layer) => (!l ? S.d.layers.filter(esQR) : esQR(l) ? [l] : []);
/** Los grupos de la capa elegida o, sin nada elegido, los de todo el diseño. */
export function vivoGroups(l?: Layer): Group[] {
  const block = (attr: string, id: string, html: () => string): Group['fields'] => [{
    t: 'propio', html: () => `<div class="vivo-bloque" ${attr}="${esc(id)}"></div>`,
    sync: (el) => { const box = el.firstElementChild as HTMLElement, now = html(); if (dibujado.get(box) !== now) rehacer(box, now); },
  }];
  return [
    ...claves(l).map((c): Group => ({ title: 'Ruta', fields: block('data-vivo-ruta', c, () => rutaHtml(c)) })),
    ...codigos(l).map((q): Group => ({ title: 'QR', fields: block('data-vivo-codigo', q.id, () => qrHtml(q.id)) })),
  ];
}
/** Cambia cuando hay que rearmar el inspector. */
export const vivoKey = (l?: Layer) => [...claves(l), ...codigos(l).map((q) => q.id)].join();

const root = document.querySelector<HTMLElement>('[data-inspector]')!;
const hostOf = (el: Element) => {
  const r = el.closest<HTMLElement>('[data-vivo-ruta]'), q = el.closest<HTMLElement>('[data-vivo-codigo]');
  return { clave: r?.dataset.vivoRuta, codigo: q ? capaQR(q.dataset.vivoCodigo!) : undefined };
};
const numero = (s: string, max: number) => { const n = Number(s.trim().replace(/\s/g, '').replace(',', '.')); return s.trim() && Number.isFinite(n) && n >= 0 ? Math.min(max, n) : undefined; };

/** Rearma el inspector sin soltar el campo donde se escribe (un texto que aparece o se va cambia sus grupos). */
export function sinSoltar(build: () => void) {
  const now = document.activeElement, hook = root.contains(now) ? [...now!.attributes].find((a) => a.name === 'data-vivo-campo' || a.name === 'data-vivo-qr') : undefined;
  if (!hook) return build();
  const { value, selectionStart, selectionEnd } = now as HTMLInputElement, where = now!.closest<HTMLElement>('[data-vivo-ruta]')?.dataset.vivoRuta;
  build();
  const again = root.querySelector<HTMLInputElement>(`${where === undefined ? '' : `[data-vivo-ruta="${CSS.escape(where)}"] `}[${hook.name}="${CSS.escape(hook.value)}"]`);
  if (!again) return;
  again.value = value;
  again.focus({ preventScroll: true });
  again.setSelectionRange(selectionStart, selectionEnd);
}

const escribir = (e: Event) => {
  // una tilde a medio poner (´ y luego a) espera a estar completa
  if ((e as InputEvent).isComposing) return;
  const el = e.target as HTMLInputElement, { clave, codigo } = hostOf(el);
  if (codigo && el.dataset.vivoQr) { codigo.vivo.text = el.value; return commit(`qr:${codigo.id}`); }
  const k = el.dataset.vivoCampo;
  if (!clave || !k) return;
  const p = panelDe(clave);
  if (k === 'de' || k === 'a') {
    p[k] = el.value;
    delete p.sitios[k];
    p.aviso = '';
    // en la genérica el nombre es solo un texto; en la calculada espera al botón
    if (p.modo === 'generica') cambiar(clave, (d) => { d[k] = { name: el.value.trim() }; }, `ruta:${k}`);
    else pintar(clave);
  } else cambiar(clave, (d) => { const v = numero(el.value, k === 'km' ? 50_000 : 9000); if (v === undefined) delete d[k as 'km' | 'altura']; else d[k as 'km' | 'altura'] = v; }, `ruta:${k}`);
};
root.addEventListener('input', escribir);
root.addEventListener('compositionend', escribir);
root.addEventListener('change', (e) => {
  const el = e.target as HTMLInputElement, { clave, codigo } = hostOf(el), op = el.dataset.vivoOp, s = el.dataset.vivoSitio as Punta | undefined;
  if (codigo && op === 'fondo') return arreglar(codigo, el.checked ? 'fondo' : 'sin-fondo');
  if (!clave) return;
  const p = panelDe(clave);
  if (s) { p.elegido[s] = Number(el.value); return pintar(clave); }
  if (op === 'puntas') return cambiar(clave, (_d, l) => { if (l.vivo?.tipo === 'ruta') { if (el.checked) l.vivo.puntas = true; else delete l.vivo.puntas; } });
  if (op === 'dibujo') return cambiar(clave, (_d, l) => { if (l.vivo?.tipo === 'ruta') l.vivo.dibujo = el.value === 'perfil' ? 'perfil' : 'planta'; });
  if (op !== 'modo') return;
  p.modo = el.value as Panel['modo'];
  p.aviso = '';
  const d = datosDe(clave)!;
  if (p.modo === 'generica') cambiar(clave, (x) => { x.modo = 'generica'; x.de = { name: p.de.trim() }; x.a = { name: p.a.trim() }; });
  else if (d.calculada) { cambiar(clave, (x) => { x.modo = 'calculada'; }); [p.de, p.a] = [d.calculada.de.name, d.calculada.a.name]; pintar(clave); }
  // sin una ruta traída, el dibujo sigue igual hasta tocar «Calcular ruta»
  else pintar(clave);
});
root.addEventListener('keydown', (e) => {
  const k = (e.target as HTMLElement).dataset.vivoCampo, { clave } = hostOf(e.target as HTMLElement);
  if (e.key !== 'Enter' || !clave || (k !== 'de' && k !== 'a') || panelDe(clave).modo !== 'calculada') return;
  e.preventDefault();
  void calcular(clave);
});
root.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
  if (!b) return;
  const { clave, codigo } = hostOf(b);
  if (clave && b.dataset.vivoAct === 'calcular') return void calcular(clave);
  if (clave && b.dataset.vivoSoltar) { const hit = tocados(S.d, clave).find((x) => x.capa.id === b.dataset.vivoSoltar); if (hit) { soltar(hit.capa, hit.dice); acomodar(S.d, clave, boxOf, anclas(S.d, clave)); commit(); } return; }
  if (!codigo) return;
  if (b.dataset.vivoArreglo) return arreglar(codigo, b.dataset.vivoArreglo);
  const src = S.d.layers.find((x): x is TextLayer => x.id === b.dataset.vivoDato && x.type === 'text');
  if (src) usarTexto(codigo, src, root.querySelector<HTMLTextAreaElement>(`[data-vivo-qr="${codigo.id}"]`));
});

/* ---------- agregar ---------- */

const EJEMPLO = 'Escribe tu mensaje o pega un enlace';
/** Suma un QR al diseño, con el color de su paleta y fondo claro si hace falta. Para el panel «Elementos». */
export function agregarQR(dice = EJEMPLO) {
  const [light, dark] = tintas(), face = Math.min(...faceBox(shape())), l = qr(dice, Math.round(face * 0.5), { fill: dark });
  refrescar({ ...S.d, layers: [...S.d.layers, l] });
  const min = Math.ceil(moduloMinimo(TECHS[techOf(S.d)]) * l.drawing!.box[0]), back = detras({ ...S.d, layers: [...S.d.layers, l] }, l);
  l.w = l.h = Math.min(Math.max(l.w, min), Math.floor(face * 0.9));
  if (!back || contrast(dark, back) < 4.5 || luminance(back) < luminance(dark)) l.drawing!.fondo = light;
  addLayer(l);
  say('QR agregado. Escribe qué dice en el panel de la derecha.');
}
/** Suma una ruta genérica con sus textos, lista para calcular la propia. Para el panel «Elementos». */
export function agregarRuta() {
  const [W, H] = faceBox(shape()), face = Math.min(W, H), [, dark] = tintas(), back = detras({ ...S.d, layers: S.d.layers }, { ...qr('', 1) }) ?? '#ffffff';
  const ink = [...palette(), dark, '#ffffff'].reduce((m, c) => (contrast(c, back) > contrast(m, back) ? c : m)), grosor = Math.max(face * 0.03, TECHS[techOf(S.d)].line);
  let n = 1; const used = rutasDe(S.d);
  while (used.includes(n > 1 ? `ruta-${n}` : 'ruta')) n++;
  const clave = n > 1 ? `ruta-${n}` : 'ruta', r = ruta({ de: 'Salida', a: 'Llegada', clave }), font = { ...newText(), font: 'Space Grotesk Variable', weight: 700, size: Math.max(face * 0.08, 3), color: ink, maxW: W * 0.45 };
  const texts = ([['{origen}', 'inicio'], ['{destino}', 'fin'], ['{km} km', undefined]] as const).map(([f, en]) => { const { id: _i, type: _t, text: _x, name: _n, ...look } = font; return r.texto(f, { ...look, en }); });
  const line = r.linea('planta', Math.round(W * 0.6), Math.round(H * 0.5), { stroke: Math.round(grosor * 10) / 10, strokeColor: ink, puntas: true });
  texts[0].x = -W * 0.2; texts[0].y = H * 0.36; texts[1].x = W * 0.2; texts[1].y = -H * 0.36; texts[2].y = H * 0.36; texts[2].x = W * 0.2;
  S.d.layers.push(...texts);
  addLayer(line);
  acomodar(S.d, clave, boxOf);
  commit();
  say('Ruta agregada. Escribe origen y destino en el panel de la derecha.');
}
