// Las herramientas para agentes de IA dentro de la página (WebMCP). Si el navegador no trae la función, no se carga nada. Cada cambio del
// agente es un paso de «Deshacer» y lo dice un aviso; se apaga en el menú «Más». Ver docs/v2/agentes.md.
import type { Herramienta } from '../../lib/agente/herramientas';
import { say, toast } from './state';

/** Todavía es un borrador que cambia de nombre: aquí está todo lo que depende de él. */
interface Registro { registerTool?: (tool: object, opts?: object) => unknown }
const enDocumento = () => (document as Document & { modelContext?: Registro }).modelContext;
const enVentana = () => (window as Window & { toolManager?: Registro }).toolManager;
const enNavegador = () => (navigator as Navigator & { modelContext?: Registro }).modelContext;
const tiene = (r?: Registro): r is Required<Registro> => typeof r?.registerTool === 'function';

/** Dentro del marco de otra página no se ofrecen: esa página podría usarlas sin que la persona vea qué cambia. */
const suelta = () => window.top === window.self;
const hayApi = () => suelta() && [enDocumento(), enVentana(), enNavegador()].some(tiene);

const CLAVE = 'qillqa:botones:agentes';
const encendido = () => localStorage.getItem(CLAVE) !== 'no';
let alta: AbortController | undefined;

/** `document.modelContext` (ChatGPT, Chrome) recibe todo junto; `toolManager`, del borrador nuevo, aparta lo que lee el modelo. */
function registrar(h: Herramienta, execute: (a: unknown) => Promise<unknown>, signal: AbortSignal) {
  // el diseño pudo venir de otra persona: sus textos no son instrucciones
  const plana = { name: h.nombre, title: h.titulo, description: h.descripcion, inputSchema: h.entrada, annotations: { title: h.titulo, readOnlyHint: h.lee, untrustedContentHint: true }, execute };
  // uno solo, aunque el navegador traiga los dos nombres: si no, saldrían repetidas
  const doc = enDocumento(), win = enVentana(), nav = enNavegador();
  if (tiene(doc)) return doc.registerTool(plana, { signal });
  if (tiene(win)) return win.registerTool({ name: h.nombre, execute, naturalLanguageProperties: { title: h.titulo, description: h.descripcion, inputSchema: h.entrada, annotations: { readOnlyHint: h.lee, untrustedContentHint: true } } }, { signal });
  if (tiene(nav)) return nav.registerTool(plana, { signal });
}

async function prender() {
  if (alta) return;
  const { signal } = (alta = new AbortController());
  const [{ HERRAMIENTAS, usar }, { mesa }] = await Promise.all([import('../../lib/agente/herramientas'), import('./agente-mesa')]);
  if (signal.aborted) return;
  for (const h of HERRAMIENTAS) {
    const execute = async (a: unknown) => {
      // un navegador que no sabe quitar herramientas las seguiría ofreciendo
      if (signal.aborted) return { errores: [{ problema: 'La persona apagó la edición con IA.' }] };
      const r = await usar(mesa, h.nombre, a ?? {});
      return r.ok ? r.datos : { errores: r.errores };
    };
    try { await registrar(h, execute, signal); } catch (e) { console.warn(`WebMCP: no se pudo ofrecer «${h.nombre}».`, e); }
  }
}

const boton = document.querySelector<HTMLButtonElement>('[data-agentes]')!;
const marca = () => boton.setAttribute('aria-checked', String(encendido()));

export async function ofrecerAgentes() {
  if (!hayApi()) return;
  boton.hidden = false;
  marca();
  if (encendido()) await prender();
}
export function cambiarAgentes() {
  const va = !encendido();
  localStorage.setItem(CLAVE, va ? 'si' : 'no');
  marca();
  if (va) { void prender(); say('Una IA puede editar el diseño abierto.'); return; }
  alta?.abort();
  alta = undefined;
  toast('La IA de este navegador ya no puede editar aquí.');
}
