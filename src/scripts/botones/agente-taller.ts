// Lo que el editor le presta a las herramientas para agentes: su catálogo, sus dibujos y sus medidas.
import { assetUrl, type Asset } from '../../lib/botones/assets';
import { TEMPLATES } from '../../lib/botones/templates';
import { PROJECTS } from '../../lib/proyectos';
import type { Mesa } from '../../lib/agente/mesa';
import { aspectOf } from './ops';

const svgs = new Map<string, Promise<string>>();
function svg(a: Asset) {
  const ya = svgs.get(a.file);
  if (ya) return ya;
  const p = fetch(assetUrl(a.file)).then((r) => (r.ok ? r.text() : ''), () => '');
  svgs.set(a.file, p);
  // sin conexión: el próximo intento lo vuelve a pedir
  void p.then((s) => { if (!s) svgs.delete(a.file); });
  return p;
}
export const taller: Pick<Mesa, 'plantillas' | 'proyectos' | 'aspecto' | 'svg'> = { plantillas: TEMPLATES, proyectos: PROJECTS, aspecto: aspectOf, svg };
