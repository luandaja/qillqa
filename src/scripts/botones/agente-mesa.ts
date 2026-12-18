// La mesa de las herramientas en el editor: el diseño abierto, con el historial, los avisos y el guardado de siempre.
import type { Design } from '../../lib/botones/model';
import { falla } from '../../lib/agente/fallas';
import type { Mesa } from '../../lib/agente/mesa';
import { S, addDesign, commit, crew, emit, ensureFonts, ensurePhotos, open, pasoActual, persist, removeDesigns, select, toast, undo } from './state';
import { fit } from './stage';
import { taller } from './agente-taller';

/** Lo que la persona tiene entre manos: dedos o botón apretados, y cuándo tecleó por última vez. */
const apretados = new Set<number>();
let tecleo = 0;
const TECLEANDO = 2500;
addEventListener('pointerdown', (e) => apretados.add(e.pointerId), true);
for (const fin of ['pointerup', 'pointercancel'] as const) addEventListener(fin, (e) => apretados.delete(e.pointerId), true);
// soltó fuera de la ventana
addEventListener('pointermove', (e) => { if (!e.buttons) apretados.delete(e.pointerId); }, true);
addEventListener('blur', () => apretados.clear());
addEventListener('input', (e) => { if (e.isTrusted) tecleo = Date.now(); }, true);

/** Con un diálogo abierto (imprimir, recibir, borrar), arrastrando o escribiendo, la persona está en lo suyo: no se cambia por debajo. */
const libre = () => {
  if (document.querySelector('dialog[open]')) falla('La persona tiene un diálogo abierto en el editor. Espera a que lo cierre.');
  if (apretados.size) falla('La persona está moviendo algo. Prueba otra vez en un momento.');
  if (Date.now() - tecleo < TECLEANDO) falla('La persona está escribiendo. Prueba otra vez en unos segundos.');
};
/** Un aviso cuyo «Deshacer» vale solo mientras eso sea lo último que pasó. */
const avisa = (text: string, deshacer: () => void) => {
  const paso = pasoActual();
  toast(text, () => (pasoActual() === paso ? deshacer() : toast('Después hiciste otros cambios. Con ⌘Z o Ctrl+Z puedes volver atrás uno por uno.')));
};

export const mesa: Mesa = {
  ...taller,
  base: location.origin + location.pathname,
  piezas: crew,
  abierta: () => S.d,
  elegir(id) { libre(); open(id); },
  async abrir(list, tocado) {
    libre();
    const antes = S.d.draft ? undefined : S.d.id;
    // de un tirón: si se esperara al guardado, la persona podría abrir un diálogo entre medio
    for (const d of list) void addDesign(d, false, true);
    open(list[0].id);
    if (tocado) persist(list.map((d) => d.id));
    fit();
    avisa(`Una IA abrió «${list.length > 1 ? list[0].project?.name ?? list[0].name : list[0].name}».`, () => { void removeDesigns(list.map((d) => d.id)).then(() => { if (antes) open(antes); }); });
    await Promise.all([ensureFonts(list), ensurePhotos(list)]);
    return antes && 'Lo anterior sigue en «Mis diseños».';
  },
  async aplicar(next, que, otras = []) {
    libre();
    const otra = next.shape !== S.d.shape || next.cut !== S.d.cut;
    // en el mismo objeto: los paneles y el historial miran ese
    const poner = (en: Design, trae: Design) => { const d = en as unknown as Record<string, unknown>; for (const k of Object.keys(d)) if (!(k in trae)) delete d[k]; Object.assign(en, trae); };
    poner(S.d, next);
    for (const o of otras) { const en = crew().find((d) => d.id === o.id && d !== S.d); if (en) poner(en, o); }
    if (S.sel && !S.d.layers.some((l) => l.id === S.sel)) S.sel = null;
    S.many = S.many.filter((id) => S.d.layers.some((l) => l.id === id));
    if (S.many.length < 2) S.many = [];
    commit();
    emit('select');
    if (otra) fit();
    avisa(`Una IA hizo ${que}.`, undo);
    await Promise.all([ensureFonts(crew()), ensurePhotos(crew())]);
  },
  // la página no puede saber si al agente le llegan imágenes: se deja la pieza a la vista para que la mire en la pantalla
  async ver({ juego }) {
    libre();
    if (juego) return { nota: 'En esta página se ve una pieza a la vez. Para verlas juntas, la persona toca «Grupo», arriba del lienzo.' };
    select(null);
    fit();
    await Promise.all([ensureFonts([S.d]), ensurePhotos([S.d])]);
    return { nota: 'La pieza quedó entera en la pantalla del editor: mírala con una captura. Lo velado alrededor de un botón se dobla hacia atrás.' };
  },
};
