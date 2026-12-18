// Panel de una plantilla que se configura: paisaje, clima, camino, recorrido y estilo de la pieza abierta. Lo que tiene que ser igual en
// toda la ruta (el camino y los colores) cambia en todas sus piezas a la vez, en un solo paso de deshacer.
import { configurable, configurar, deTodas, templateById, valoresDe, viaDe, viasOf, type Valores } from '../../lib/proyectos';
import type { Via } from '../../lib/proyectos/vias';
import { controles, pintarControles, tocado } from './ajustes-ui';
import { ways } from './recorridos';
import { S, commit, emit, mates, on, say, select } from './state';

const panel = document.querySelector<HTMLDetailsElement>('[data-config]')!, parts = panel.querySelector<HTMLElement>('[data-config-parts] div')!;
const body = panel.querySelector<HTMLElement>('[data-config-body]')!, road = panel.querySelector<HTMLElement>('[data-config-ways]')!, note = panel.querySelector<HTMLElement>('[data-config-note]')!, same = panel.querySelector<HTMLButtonElement>('[data-config-same]')!;
const titulo = panel.querySelector<HTMLElement>('[data-config-titulo]')!, DE_VIAJE = titulo.textContent!;
const CAMINO = 'Camino';
/** Lo que va pieza por pieza, pero se puede pasar a las demás con un botón. */
const IGUALAR: Record<string, { que: string; ids: string[] } | undefined> = { Paisaje: { que: 'Este letrero', ids: ['letrero'] }, Clima: { que: 'Este clima', ids: ['clima', 'hora'] } };
let part = '', made = '';

/** Las demás piezas de la misma ruta. */
const otras = () => { const t = configurable(S.d, templateById); return t ? mates(S.d).filter((d) => d !== S.d && configurable(d, templateById)?.id === t.id) : []; };
/** Solo se rehace si cambió la pieza, la parte o la cantidad: así no se pierde el foco ni se repinta de más. */
const clave = () => [S.d.id, S.d.updated, JSON.stringify(S.d.ajustes), part, otras().length].join('|');

function draw() {
  const t = configurable(S.d, templateById);
  panel.hidden = !t;
  titulo.textContent = t?.ajustes.titulo ?? DE_VIAJE;
  if (!t || !panel.open || made === clave()) return;
  const { lista } = t.ajustes, grupos = [...new Set(lista.map((a) => a.grupo))], v = valoresDe(S.d, t), en = document.activeElement instanceof HTMLInputElement && panel.contains(document.activeElement) ? document.activeElement : undefined;
  if (!grupos.includes(part)) part = grupos[0];
  made = clave();
  parts.innerHTML = grupos.map((g) => `<label><input type="radio" name="config-parte" value="${g}"${g === part ? ' checked' : ''} />${g}</label>`).join('');
  const suyos = lista.filter((a) => a.grupo === part), hay = otras().length;
  controles(body, suyos, v, 'config');
  const abierta = structuredClone(S.d);
  pintarControles(body, suyos, (cambio) => { const d = structuredClone(abierta); configurar(d, t, cambio); return d; });
  road.hidden = part !== CAMINO;
  if (!road.hidden) ways(road, 'config-via', viasOf(t), viaDe(S.d));
  note.textContent = hay && suyos.every((a) => a.todas) ? `Cambia en las ${hay + 1} piezas, para que calcen.${part === CAMINO ? ' El recorrido, solo en esta.' : ''}` : '';
  note.hidden = !note.textContent;
  const pasa = IGUALAR[part];
  same.hidden = !pasa || otras().every((d) => { const suyo = valoresDe(d, t); return pasa.ids.every((id) => suyo[id] === v[id]); });
  if (pasa) same.textContent = `${pasa.que} en las ${hay + 1} piezas`;
  if (en && !en.isConnected) panel.querySelector<HTMLInputElement>(`input[name="${CSS.escape(en.name)}"][value="${CSS.escape(en.value)}"]`)?.focus({ preventScroll: true });
}
function cambiar(cambios: Valores, via?: Via, enTodas = deTodas(configurable(S.d, templateById)!, cambios)) {
  const t = configurable(S.d, templateById)!, van = Object.keys(enTodas).length ? otras().filter((d) => configurar(d, t, enTodas)).length : 0;
  if (!configurar(S.d, t, cambios, via) && !van) return;
  select(null);
  commit();
  emit('open');
  made = ''; // pudo cambiar solo en las demás
  draw();
  if (van) say(`Cambió en ${van + 1} piezas.`);
}
panel.addEventListener('toggle', () => { made = ''; draw(); });
panel.addEventListener('change', (e) => {
  const el = e.target as HTMLInputElement;
  if (el.name === 'config-parte') { part = el.value; draw(); } else if (el.name === 'config-via') cambiar({}, el.value as Via); else cambiar(tocado(el, 'config'));
});
panel.querySelector('form')!.addEventListener('submit', (e) => e.preventDefault());
same.addEventListener('click', () => {
  const v = valoresDe(S.d, configurable(S.d, templateById)!);
  cambiar({}, undefined, Object.fromEntries((IGUALAR[part]?.ids ?? []).map((id) => [id, v[id]])));
});
let timer = 0;
on(['open', 'library', 'photos', 'change'], () => { clearTimeout(timer); timer = window.setTimeout(draw, 120); });
