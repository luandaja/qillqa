// Medida a mano, dentro de «Producto y medida»: cambiar el tamaño de una de fábrica y guardarla con nombre («Mi Yaris»).
// Las guardadas viven en el navegador (y salen en la copia de todo, como lo demás de `qillqa:`).
import { PRODUCTS, type ProductId } from '../../lib/productos/catalogo';
import { avisos, medidaOf, type Aviso, ownSizes, presetOf, round1, setOwnSizes, type Medida, type OwnSize } from '../../lib/productos/medidas';
import { areaOf, areaOfMedida, cmBox, medidaIn, type SurfaceId } from '../../lib/productos/superficies';
import { uid } from '../../lib/botones/model';
import { clamp, parseNum } from './controls';
import { S, say, toast } from './state';

const KEY = 'qillqa:medidas';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) ?? '[]'); } catch { return []; } };
setOwnSizes(read());
// otra pestaña guardó o borró una
window.addEventListener('storage', (e) => { if (e.key === KEY || e.key === null) setOwnSizes(read()); });
function store(list: OwnSize[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
  setOwnSizes(list);
}

/** Un producto nuevo sin ejemplo propio usa «Mi medida». */
const NAME_HINT: Partial<Record<ProductId, string>> = { polo: 'Mi talla', gorro: 'Gorra del equipo', tomatodo: 'Tomatodo de la oficina', auto: 'Mi Yaris', sticker: 'Para la laptop' };
// el mm con su décima: 94,5 mm → «9,45»
const cm = (mm: number) => String(Math.round(mm * 10) / 100).replace('.', ',');
const mmOf = (s: string) => { const n = parseNum(s); return Number.isFinite(n) ? round1(n * 10) : NaN; };
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/* ---------- la lista: «Tus medidas» ---------- */

/** Las guardadas de cada producto, debajo de las de fábrica, y la que se está usando sin guardar. */
export function renderOwn(menu: HTMLElement) {
  const area = areaOf(S.d.shape);
  menu.querySelectorAll<HTMLElement>('[data-own]').forEach((box) => {
    const product = box.dataset.own as ProductId, list = ownSizes(product);
    const loose = area?.product.id === product && area.size.from && !area.size.own;
    box.innerHTML = [
      list.length || loose ? `<p class="medidas-titulo">Tus medidas</p>` : '',
      ...list.map((o) => row(`own:${o.id}`, esc(o.name), cmBox(areaOf(areaOfMedida(o))!.zone), `<button type="button" class="medida-editar" data-medida-editar="${o.id}" aria-label="Editar «${esc(o.name)}»">Editar</button>`)),
      loose ? row(`${product}:a-medida`, area!.size.label, `${cmBox(area!.zone)}, sin guardar`, `<button type="button" class="medida-editar" data-medida-editar="" aria-label="Cambiar o guardar esta medida">Guardar…</button>`) : '',
    ].join('');
  });
}
const row = (value: string, name: string, small: string, extra: string) =>
  `<div class="medida-fila"><label class="forma-op"><input type="radio" name="forma" value="${value}" /><span class="forma-texto"><b>${name}</b><small>${small}</small></span></label>${extra}</div>`;

/* ---------- el editor ---------- */

interface Editing { m: Medida; zone: string; own?: string }
let now: Editing | undefined;

/** Abre el editor en `box`: desde la medida que se está usando, desde una guardada (`own`), o desde la de fábrica del producto. */
export function openEditor(box: HTMLElement, product: ProductId, own?: string) {
  const area = areaOf(S.d.shape), here = area?.product.id === product ? area : undefined, saved = ownSizes(product).find((o) => o.id === own);
  const m: Medida = saved ? { product, from: saved.from, ref: saved.ref, zones: { ...saved.zones } } : here ? medidaIn(here) : medidaOf(product, presetOf(product, PRODUCTS[product].defaultSize) ?? PRODUCTS[product].sizes[0]);
  now = { m, zone: here?.zoneId ?? Object.keys(m.zones)[0], own: saved?.id };
  draw(box, saved?.name ?? '');
  box.querySelector<HTMLInputElement>('[data-m-ref], [data-m-w]')?.focus();
}

function draw(box: HTMLElement, name: string) {
  const { m, zone, own } = now!, p = PRODUCTS[m.product];
  const zones = Object.keys(m.zones).sort((a, b) => Number(b === zone) - Number(a === zone));
  box.innerHTML = `
    <div class="medida-cabeza">
      <button type="button" class="medida-volver" data-m-back aria-label="Volver a las medidas"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 4-6 6 6 6"/></svg></button>
      <b id="medida-t">${own ? 'Editar medida' : 'Medida a mano'}</b>
    </div>
    <label class="medida-campo"><span>Parte de</span>
      <select data-m-from>${p.sizes.map((s) => `<option value="${s.id}"${s.id === m.from ? ' selected' : ''}>${esc(s.label)}</option>`).join('')}</select>
    </label>
    ${p.measure ? `
    <div class="medida-campo">
      <label for="m-ref">${p.measure.label}</label>
      <span class="medida-cm"><input id="m-ref" data-m-ref inputmode="decimal" autocomplete="off" value="${cm(m.ref)}" /> cm</span>
      <small>${p.measure.how} Al cambiarla, las áreas crecen igual.</small>
    </div>` : ''}
    <fieldset class="medida-zonas">
      <legend>${p.contour ? 'Hasta dónde llega' : 'Área de cada zona'}</legend>
      ${zones.map((z) => `
      <div class="medida-zona"${z === zone ? ' aria-current="true"' : ''} data-zone="${z}">
        <span>${p.contour ? 'Ancho × alto' : p.zones[z]}${z === zone && zones.length > 1 ? ' <small>la que diseñas</small>' : ''}</span>
        <span class="medida-cm">
          <input data-m-w inputmode="decimal" autocomplete="off" aria-label="${p.zones[z]}: ancho en cm" value="${cm(m.zones[z][0])}" /> ×
          <input data-m-h inputmode="decimal" autocomplete="off" aria-label="${p.zones[z]}: alto en cm" value="${cm(m.zones[z][1])}" /> cm
        </span>
        <ul class="medida-avisos" aria-live="polite"></ul>
      </div>`).join('')}
    </fieldset>
    <ul class="medida-avisos" data-m-avisos aria-live="polite"></ul>
    <label class="medida-campo"><span>Nombre, para guardarla</span>
      <input data-m-name maxlength="40" autocomplete="off" placeholder="${NAME_HINT[m.product] ?? 'Mi medida'}" value="${esc(name)}" />
    </label>
    <div class="medida-acciones">
      <button type="button" class="boton chico secundario" data-m-use>Usar sin guardar</button>
      <button type="button" class="boton chico" data-m-save>${own ? 'Guardar cambios' : 'Guardar y usar'}</button>
    </div>
    ${own ? `<button type="button" class="medida-borrar" data-m-delete>Borrar «${esc(name)}»</button>` : ''}`;
  check(box);
}

/** Los avisos, y si se puede usar. */
function check(box: HTMLElement) {
  const list = avisos(now!.m), stop = list.some((a) => a.level === 'stop');
  const li = (a: Aviso) => `<li class="${a.level === 'stop' ? 'para' : ''}">${esc(a.text)}</li>`;
  // el de una zona va debajo de esa zona, donde se ve al escribir; los demás, juntos
  box.querySelector('[data-m-avisos]')!.innerHTML = list.filter((a) => !a.zone).map(li).join('');
  box.querySelectorAll<HTMLElement>('.medida-zona').forEach((el) => {
    const mine = list.filter((a) => a.zone === el.dataset.zone);
    el.toggleAttribute('data-aviso', mine.length > 0);
    el.querySelector('.medida-avisos')!.innerHTML = mine.map(li).join('');
  });
  box.querySelectorAll<HTMLButtonElement>('[data-m-use], [data-m-save]').forEach((b) => (b.disabled = stop));
}

/** Lo escrito pasa a la medida. Cambiar la del producto hace crecer las áreas igual. */
function input(box: HTMLElement, t: HTMLInputElement | HTMLSelectElement) {
  const m = now!.m;
  if (t.matches('[data-m-from]')) {
    const base = presetOf(m.product, t.value)!;
    now!.m = medidaOf(m.product, base);
    draw(box, box.querySelector<HTMLInputElement>('[data-m-name]')!.value);
    box.querySelector<HTMLSelectElement>('[data-m-from]')!.focus();
    return;
  }
  if (t.matches('[data-m-ref]')) {
    const ref = mmOf(t.value);
    if (Number.isFinite(ref) && ref > 0 && m.ref > 0) {
      const k = ref / m.ref;
      for (const [id, [w, h]] of Object.entries(m.zones)) m.zones[id] = [Math.round(w * k), Math.round(h * k)];
      box.querySelectorAll<HTMLElement>('.medida-zona').forEach((el) => {
        const [w, h] = m.zones[el.dataset.zone!];
        el.querySelector<HTMLInputElement>('[data-m-w]')!.value = cm(w);
        el.querySelector<HTMLInputElement>('[data-m-h]')!.value = cm(h);
      });
    }
    m.ref = ref;
  } else if (t.matches('[data-m-w], [data-m-h]')) {
    const z = t.closest<HTMLElement>('.medida-zona')!.dataset.zone!, i = t.matches('[data-m-w]') ? 0 : 1;
    m.zones[z][i] = mmOf(t.value);
  }
  check(box);
}

/** Lo que se usa: la zona que se está diseñando, con su área. */
const surfaceNow = () => areaOfMedida(now!.m, now!.zone);

function save(box: HTMLElement): SurfaceId | undefined {
  const field = box.querySelector<HTMLInputElement>('[data-m-name]')!, name = field.value.trim();
  if (!name) { field.focus(); say('Ponle un nombre para guardarla: «Mi Yaris», «Tomatodo de la oficina»…'); return; }
  const { m, own } = now!, list = [...ownSizes()];
  // el mismo nombre en el mismo producto es la misma medida: se reemplaza
  const at = list.findIndex((o) => (own ? o.id === own : o.product === m.product && o.name.toLowerCase() === name.toLowerCase()));
  const before = at >= 0 ? list[at] : undefined, next: OwnSize = { id: before?.id ?? uid(), name, ...structuredClone(m) };
  if (at >= 0) list[at] = next; else list.push(next);
  store(list);
  toast(before ? `Se guardaron los cambios de «${name}».` : `«${name}» quedó en tus medidas.`, () => store(before ? list.map((o) => (o.id === next.id ? before : o)) : list.filter((o) => o.id !== next.id)));
  return surfaceNow();
}

function remove() {
  const { own } = now!, list = ownSizes(), gone = list.find((o) => o.id === own);
  if (!gone) return;
  store(list.filter((o) => o.id !== own));
  toast(`Se borró «${gone.name}». Lo que diseñaste con ella no cambia.`, () => store([...ownSizes(), gone]));
}

/** Conecta el editor. `use` pone la superficie y cierra; `back` vuelve a la lista. */
export function wireEditor(box: HTMLElement, { use, back }: { use: (id: SurfaceId) => void; back: () => void }) {
  box.addEventListener('input', (e) => input(box, e.target as HTMLInputElement));
  box.addEventListener('change', (e) => { if ((e.target as Element).matches('select')) input(box, e.target as HTMLSelectElement); });
  // cada número se ordena al salir: «52.3» → «52,3»
  box.addEventListener('focusout', (e) => {
    const t = e.target as HTMLInputElement;
    if (!t.matches('[data-m-ref], [data-m-w], [data-m-h]')) return;
    const v = mmOf(t.value);
    if (Number.isFinite(v)) t.value = cm(clamp(v, 0, 1e5));
  });
  box.addEventListener('click', (e) => {
    const b = (e.target as Element).closest('button');
    if (!b || !now) return;
    if (b.matches('[data-m-back]')) back();
    else if (b.matches('[data-m-use]')) use(surfaceNow());
    else if (b.matches('[data-m-save]')) { const id = save(box); if (id) use(id); }
    else if (b.matches('[data-m-delete]')) { remove(); back(); }
  });
  // Enter usa la medida (o la guarda, desde el nombre); no cierra el menú sin ella
  box.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || !(e.target as Element).matches('input')) return;
    e.preventDefault();
    e.stopPropagation();
    box.querySelector<HTMLButtonElement>((e.target as Element).matches('[data-m-name]') ? '[data-m-save]' : '[data-m-use]')?.click();
  });
}
