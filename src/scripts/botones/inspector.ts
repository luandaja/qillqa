// Inspector: los controles salen de un esquema por tipo de capa. Para un tipo nuevo, basta agregar su esquema.
import { FIGURES, FIGURE_PARAMS, FONTS, MASKS, MODES, PATTERNS, PATTERNS_C, accentOf, mix, type FigureId, type Layer, type LayerType } from '../../lib/botones/model';
import { S, commit, ensureFonts, esc, layer, on, shape } from './state';
import { ACTIONS, nameOf } from './ops';

type Target = Record<string, any>;
type When = (t: Target) => boolean;
type Field =
  | { t: 'range'; k: string; label: string; min: number; max: number | ((t: Target) => number); step: number; unit?: string; when?: When; def?: (t: Target) => number }
  | { t: 'color'; k: string; label: string; when?: When; def?: (t: Target) => string }
  | { t: 'select'; k: string; label: string; options: Record<string, string>; when?: When }
  | { t: 'segment'; k: string; label: string; options: Record<string, string>; when?: When }
  | { t: 'toggle'; k: string; label: string; when?: When }
  | { t: 'textarea'; k: string; label: string; when?: When }
  | { t: 'font'; k: string; label: string; when?: When }
  | { t: 'weight'; k: string; label: string; when?: When }
  | { t: 'text'; k: string; label: string; when?: When }
  | { t: 'number'; k: string; label: string; min: number; max: number; when?: When }
  | { t: 'actions'; items: [string, string][]; when?: When };
interface Group { title: string; fields: Field[]; when?: When; closed?: boolean }

const side = () => shape().side;
const param = (l: Target) => FIGURE_PARAMS[l.figure as FigureId] ?? {};
const isPattern = (d: Target) => d.bg.kind === 'pattern';

const POSITION: Group = {
  title: 'Posición',
  fields: [
    { t: 'range', k: 'x', label: 'X', min: -50, max: 50, step: 0.5, unit: 'mm' },
    { t: 'range', k: 'y', label: 'Y', min: -50, max: 50, step: 0.5, unit: 'mm' },
    { t: 'range', k: 'rot', label: 'Giro', min: -180, max: 180, step: 1, unit: '°' },
    { t: 'range', k: 'opacity', label: 'Opacidad', min: 0, max: 1, step: 0.05, unit: '%' },
    { t: 'actions', items: [['center', 'Centrar'], ['front', 'Al frente'], ['back', 'Al fondo']] },
  ],
};

export const SCHEMA: Record<LayerType, Group[]> = {
  text: [
    {
      title: 'Texto',
      fields: [
        { t: 'textarea', k: 'text', label: 'Frase' },
        { t: 'font', k: 'font', label: 'Fuente' },
        { t: 'weight', k: 'weight', label: 'Grosor' },
        { t: 'range', k: 'size', label: 'Tamaño', min: 1.5, max: 30, step: 0.5, unit: 'mm' },
        { t: 'color', k: 'color', label: 'Color' },
        { t: 'range', k: 'spacing', label: 'Espacio entre letras', min: -1, max: 4, step: 0.1 },
      ],
    },
    {
      title: 'Curva',
      fields: [
        { t: 'actions', items: [['arc-top', 'Arco arriba'], ['arc-bottom', 'Arco abajo'], ['arc-flat', 'Recto']] },
        { t: 'range', k: 'curve', label: 'Curva', min: -200, max: 200, step: 1 },
      ],
    },
    {
      title: 'Borde y sombra',
      closed: true,
      fields: [
        { t: 'range', k: 'outline', label: 'Borde', min: 0, max: 2.5, step: 0.1, unit: 'mm' },
        { t: 'color', k: 'outlineColor', label: 'Color del borde', when: (l) => l.outline > 0 },
        { t: 'range', k: 'shadow', label: 'Sombra', min: 0, max: 3, step: 0.1, unit: 'mm' },
        { t: 'range', k: 'shadowX', label: 'Sombra → X', min: -3, max: 3, step: 0.1, unit: 'mm' },
        { t: 'range', k: 'shadowY', label: 'Sombra → Y', min: -3, max: 3, step: 0.1, unit: 'mm', def: (l) => (l.shadowX !== undefined || l.shadowBlur !== undefined ? l.shadow : 0) },
        { t: 'range', k: 'shadowBlur', label: 'Difuminar sombra', min: 0, max: 3, step: 0.1, unit: 'mm' },
        { t: 'color', k: 'shadowColor', label: 'Color de la sombra', when: (l) => l.shadow > 0 || Boolean(l.shadowX || l.shadowY) },
      ],
    },
    POSITION,
  ],
  image: [
    {
      title: 'Imagen',
      fields: [
        { t: 'actions', items: [['replace-photo', 'Cambiar foto'], ['cutout', 'Quitar fondo…'], ['fit', 'Llenar la cara']] },
        { t: 'range', k: 'w', label: 'Tamaño', min: 5, max: 200, step: 0.5, unit: 'mm' },
        { t: 'toggle', k: 'flip', label: 'Espejo' },
      ],
    },
    {
      title: 'Recorte',
      fields: [
        { t: 'select', k: 'mask.shape', label: 'Forma', options: MASKS },
        { t: 'range', k: 'mask.size', label: 'Tamaño', min: 10, max: () => side(), step: 0.5, unit: 'mm', when: (l) => l.mask.shape !== 'none' },
        { t: 'range', k: 'mask.stroke', label: 'Marco', min: 0, max: 4, step: 0.1, unit: 'mm', when: (l) => l.mask.shape !== 'none' },
        { t: 'color', k: 'mask.color', label: 'Color del marco', when: (l) => l.mask.shape !== 'none' && l.mask.stroke > 0 },
      ],
    },
    {
      title: 'Filtro',
      fields: [
        { t: 'select', k: 'filter.mode', label: 'Estilo', options: MODES },
        { t: 'color', k: 'filter.dark', label: 'Sombras', when: (l) => l.filter.mode === 'duo' },
        { t: 'color', k: 'filter.light', label: 'Luces', when: (l) => l.filter.mode === 'duo' },
        { t: 'range', k: 'filter.levels', label: 'Tonos', min: 2, max: 8, step: 1, when: (l) => l.filter.mode === 'poster' },
        { t: 'range', k: 'filter.bright', label: 'Brillo', min: -100, max: 100, step: 1 },
        { t: 'range', k: 'filter.contrast', label: 'Contraste', min: -100, max: 100, step: 1 },
        { t: 'range', k: 'filter.sat', label: 'Saturación', min: -100, max: 100, step: 1 },
      ],
    },
    POSITION,
  ],
  shape: [
    {
      title: 'Forma',
      fields: [
        { t: 'select', k: 'figure', label: 'Figura', options: FIGURES },
        { t: 'range', k: 'w', label: 'Ancho', min: 1, max: 80, step: 0.5, unit: 'mm' },
        { t: 'range', k: 'h', label: 'Alto', min: 1, max: 80, step: 0.5, unit: 'mm' },
        { t: 'range', k: 'points', label: 'Puntas', min: 3, max: 48, step: 1, when: (l) => param(l).points !== undefined, def: (l) => param(l).points ?? 5 },
        { t: 'range', k: 'inner', label: 'Profundidad', min: 0.05, max: 0.98, step: 0.01, when: (l) => param(l).inner !== undefined, def: (l) => param(l).inner ?? 0.5 },
        { t: 'toggle', k: 'filled', label: 'Relleno' },
        { t: 'color', k: 'fill', label: 'Color', when: (l) => l.filled },
        { t: 'toggle', k: 'gradient', label: 'Degradado', when: (l) => l.filled },
        { t: 'color', k: 'fill2', label: 'Color de abajo', when: (l) => l.filled && l.gradient, def: (l) => mix(l.fill, '#000000', 0.4) },
        { t: 'range', k: 'stroke', label: 'Borde', min: 0, max: 5, step: 0.1, unit: 'mm' },
        { t: 'color', k: 'strokeColor', label: 'Color del borde', when: (l) => l.stroke > 0 },
        { t: 'range', k: 'dash', label: 'Costura (largo del guion)', min: 0, max: 5, step: 0.1, unit: 'mm', when: (l) => l.stroke > 0 },
      ],
    },
    POSITION,
  ],
};

/** Sin selección: el botón y su fondo. */
const DESIGN: Group[] = [
  {
    title: 'Nombre y copias',
    fields: [
      { t: 'text', k: 'name', label: 'Nombre' },
      { t: 'number', k: 'qty', label: 'Copias para imprimir', min: 0, max: 240 },
    ],
  },
  {
    title: 'Fondo',
    fields: [
      { t: 'segment', k: 'bg.kind', label: 'Tipo', options: { solid: 'Liso', gradient: 'Degradado', pattern: 'Tejido' } },
      { t: 'color', k: 'bg.a', label: 'Color' },
      { t: 'color', k: 'bg.b', label: 'Color 2', when: (d) => d.bg.kind !== 'solid' },
      { t: 'range', k: 'bg.angle', label: 'Ángulo', min: 0, max: 360, step: 5, unit: '°', when: (d) => d.bg.kind === 'gradient' },
      { t: 'select', k: 'bg.pattern', label: 'Motivo', options: PATTERNS, when: (d) => d.bg.kind === 'pattern' },
      { t: 'range', k: 'bg.tile', label: 'Tamaño del motivo', min: 3, max: 25, step: 0.5, unit: 'mm', when: (d) => d.bg.kind === 'pattern' },
      { t: 'color', k: 'bg.c', label: 'Color 3 (acento)', when: (d) => isPattern(d) && PATTERNS_C.includes(d.bg.pattern), def: (d) => accentOf(d.bg) },
      { t: 'range', k: 'bg.rot', label: 'Giro del motivo', min: -180, max: 180, step: 5, unit: '°', when: isPattern },
      { t: 'range', k: 'bg.alpha', label: 'Intensidad del motivo', min: 0, max: 1, step: 0.05, unit: '%', when: isPattern, def: () => 1 },
      { t: 'range', k: 'bg.grain', label: 'Textura de impresión', min: 0, max: 1, step: 0.05, unit: '%' },
    ],
  },
];

/* ---------- render ---------- */

const root = document.querySelector<HTMLElement>('[data-inspector]')!;
const title = document.querySelector<HTMLElement>('[data-inspector-title]')!;
const get = (o: Target, path: string) => path.split('.').reduce((v, k) => v?.[k], o);
const set = (o: Target, path: string, v: unknown) => {
  const keys = path.split('.');
  const end = keys.pop()!;
  keys.reduce((x, k) => x[k], o)[end] = v;
};

const target = (): Target => layer() ?? S.d;
const groups = (): Group[] => { const l = layer(); return l ? SCHEMA[l.type] : DESIGN; };

/** Colores que ya usa el diseño, para repetirlos con un toque. */
function docColors(): string[] {
  const out = new Set<string>([S.d.bg.a, S.d.bg.b]);
  if (S.d.bg.c) out.add(S.d.bg.c);
  for (const l of S.d.layers) {
    if (l.type === 'text') out.add(l.color);
    if (l.type === 'shape') { if (l.filled) out.add(l.fill); if (l.filled && l.gradient && l.fill2) out.add(l.fill2); if (l.stroke) out.add(l.strokeColor); }
    if (l.type === 'image' && l.mask.stroke) out.add(l.mask.color);
  }
  ['#ffffff', '#18211d', '#b3124c', '#f4cc2e', '#25594b', '#2e3b7c'].forEach((c) => out.add(c));
  return [...out].slice(0, 10);
}

let fid = 0;
function fieldHtml(f: Field, gi: number, fi: number): string {
  const id = `f${++fid}`;
  const ref = `data-g="${gi}" data-f="${fi}"`;
  if (f.t === 'actions') {
    return `<div class="acciones" ${ref}>${f.items.map(([act, label]) => `<button type="button" class="boton chico secundario" data-act="${act}">${label}</button>`).join('')}</div>`;
  }
  const label = `<label for="${id}">${f.label}</label>`;
  switch (f.t) {
    case 'range':
      return `<div class="campo rango" ${ref}>${label}<output class="mono" data-out></output><input id="${id}" type="range" min="${f.min}" step="${f.step}" data-k="${f.k}" /></div>`;
    case 'color':
      return `<div class="campo color" ${ref}>${label}<div class="color-fila"><input id="${id}" type="color" data-k="${f.k}" /><span class="muestras" data-swatches></span></div></div>`;
    case 'select':
      return `<div class="campo" ${ref}>${label}<select id="${id}" data-k="${f.k}">${Object.entries(f.options).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>`;
    case 'segment':
      return `<fieldset class="segmento" ${ref}><legend>${f.label}</legend>${Object.entries(f.options).map(([v, t]) => `<label><input type="radio" name="${id}" value="${v}" data-k="${f.k}" />${t}</label>`).join('')}</fieldset>`;
    case 'toggle':
      return `<label class="check" ${ref}><input id="${id}" type="checkbox" data-k="${f.k}" /> ${f.label}</label>`;
    case 'textarea':
      return `<div class="campo" ${ref}>${label}<textarea id="${id}" rows="2" data-k="${f.k}"></textarea></div>`;
    case 'text':
      return `<div class="campo" ${ref}>${label}<input id="${id}" type="text" autocomplete="off" data-k="${f.k}" /></div>`;
    case 'number':
      return `<div class="campo" ${ref}>${label}<input id="${id}" type="number" inputmode="numeric" min="${f.min}" max="${f.max}" step="1" data-k="${f.k}" /></div>`;
    case 'font':
      return `<div class="campo" ${ref}>${label}<select id="${id}" data-k="${f.k}" class="fuentes">${FONTS.map((x) => `<option value="${x.family}" style="font-family:'${x.family}'">${x.label}</option>`).join('')}</select></div>`;
    case 'weight':
      return `<div class="campo" ${ref}>${label}<select id="${id}" data-k="${f.k}" data-weights></select></div>`;
  }
}

function build() {
  const l = layer();
  title.textContent = l ? nameOf(l) : 'Botón';
  root.dataset.kind = l?.type ?? 'design';
  root.innerHTML =
    (l ? `<div class="insp-acciones">
        <button type="button" class="icono" data-act="duplicate" aria-label="Duplicar (⌘D)" title="Duplicar (⌘D)"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M3 10.5V3.5A1 1 0 0 1 4 2.5h6.5"/></svg></button>
        <button type="button" class="icono" data-act="remove" aria-label="Borrar (Supr)" title="Borrar (Supr)"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5"/></svg></button>
      </div>` : '') +
    groups()
      .map((g, gi) => `<details class="grupo" ${g.closed ? '' : 'open'} data-g="${gi}"><summary>${esc(g.title)}</summary><div class="grupo-cuerpo">${g.fields.map((f, fi) => fieldHtml(f, gi, fi)).join('')}</div></details>`)
      .join('');
  sync(true);
}

function sync(full = false) {
  const t = target();
  const gs = groups();
  const active = document.activeElement;
  root.querySelectorAll<HTMLElement>('[data-f]').forEach((el) => {
    const f = gs[Number(el.dataset.g)].fields[Number(el.dataset.f)];
    el.hidden = f.when ? !f.when(t) : false;
    if (f.t === 'actions') return;
    const inputs = el.querySelectorAll<HTMLInputElement & HTMLSelectElement>('[data-k]');
    // campos nuevos que un diseño viejo no tiene: se muestra su valor por defecto
    const raw = get(t, f.k);
    const v = raw ?? ('def' in f && f.def ? f.def(t) : f.t === 'range' ? 0 : undefined);
    inputs.forEach((input) => {
      if (!full && input === active && input.type !== 'range') return;
      if (input.type === 'checkbox') input.checked = Boolean(v);
      else if (input.type === 'radio') input.checked = input.value === v;
      else if (v !== undefined) input.value = String(v);
    });
    if (f.t === 'range') {
      const input = inputs[0];
      input.max = String(typeof f.max === 'function' ? f.max(t) : f.max);
      input.value = String(v);
      const out = el.querySelector('output')!;
      const n = Number(v);
      out.textContent = f.k === 'curve' ? (n ? `${n > 0 ? '↑' : '↓'} ${Math.abs(Math.round(n))}` : 'recto')
        : f.unit === '%' ? `${Math.round(n * 100)} %` : f.unit ? `${Math.round(n * 10) / 10} ${f.unit}` : String(Math.round(n * 10) / 10);
    }
    if (f.t === 'font') (inputs[0] as HTMLSelectElement).style.fontFamily = `'${v}'`;
    if (f.t === 'weight' && full) fillWeights(inputs[0] as HTMLSelectElement, t);
    if (f.t === 'color') {
      const box = el.querySelector<HTMLElement>('[data-swatches]')!;
      box.innerHTML = docColors().map((c) => `<button type="button" class="muestra" style="--c:${c}" data-color="${c}" aria-label="Usar ${c}" title="${c}"></button>`).join('');
    }
  });
  if (layer()) title.textContent = nameOf(layer()!);
}

function fillWeights(select: HTMLSelectElement, t: Target) {
  const f = FONTS.find((x) => x.family === t.font) ?? FONTS[0];
  const names: Record<number, string> = { 400: 'Normal', 700: 'Negrita', 800: 'Extra', 900: 'Extra' };
  select.innerHTML = f.weights.map((w) => `<option value="${w}">${names[w]}</option>`).join('');
  select.value = String(t.weight);
  select.disabled = f.weights.length < 2;
}

/* ---------- eventos ---------- */

root.addEventListener('input', (e) => {
  const el = e.target as HTMLInputElement;
  const k = el.dataset.k;
  if (!k) return;
  const t = target();
  let v: unknown = el.type === 'checkbox' ? el.checked : el.type === 'range' || el.type === 'number' || k === 'weight' ? Number(el.value) : el.value;
  if (el.type === 'radio' && !el.checked) return;
  if (k === 'qty') v = Math.max(0, Math.min(240, Math.round(Number(v) || 0)));
  set(t, k, v);
  if (k === 'figure') { delete t.points; delete t.inner; }
  if (k === 'font') {
    const f = FONTS.find((x) => x.family === t.font)!;
    if (!(f.weights as readonly number[]).includes(t.weight)) t.weight = f.weights[f.weights.length - 1];
    fillWeights(root.querySelector<HTMLSelectElement>('[data-weights]')!, t);
    void ensureFonts([S.d]);
  }
  if (k === 'weight') void ensureFonts([S.d]);
  commit(`${k}:${S.sel ?? 'd'}`);
});

root.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
  if (!btn) return;
  if (btn.dataset.color) {
    const input = btn.closest('.color-fila')!.querySelector<HTMLInputElement>('input[type="color"]')!;
    input.value = btn.dataset.color;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    return;
  }
  const act = btn.dataset.act;
  const l = layer();
  if (act === 'cutout') return void document.dispatchEvent(new CustomEvent('qillqa:cutout'));
  if (act && l && ACTIONS[act]) ACTIONS[act](l as Layer);
});

let shown = '';
on(['select', 'open'], () => { shown = `${S.sel}|${layer()?.type}`; build(); });
on('change', () => {
  const now = `${S.sel}|${layer()?.type}`;
  if (now !== shown) { shown = now; build(); } else sync();
});
