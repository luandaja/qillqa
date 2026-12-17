// Un plano de `plumon/planos` como plantilla de la lámina: se abre ya en capas (cada vista, el cajetín, los textos) y de
// ahí en adelante es un diseño como cualquier otro. El título, el rótulo, las cotas y la fecha se escriben encima.
import type { AreaTemplate } from '../../../botones/templates/kit';
import type { Plano } from '../../../plumon/planos/kit';
import { medidaDePlano, papelDe, planoAlEditor } from '../../../plumon/planos/editor';

export const comoPlantilla = (p: Plano, o: Pick<AreaTemplate, 'order' | 'occasion' | 'also'> & { name?: string }): AreaTemplate => ({
  id: `lamina-${p.id}`, name: p.nombre, ...o, style: 'Plano técnico', product: 'lamina', zone: 'hoja', size: medidaDePlano(p), base: papelDe(p),
  tech: 'plumon',
  make: () => ({ layers: planoAlEditor(p) }),
});
