// La línea «Calibrado…» de los diálogos de imprimir y cortar.
import { calibration } from '../../lib/calibracion/guardado';
import { describe } from '../../lib/calibracion/palabras';

export function showCalibration(dlg: ParentNode) {
  const on = describe(calibration());
  dlg.querySelector('[data-calibration-text]')!.textContent = on ? `Con tu calibración: ${on}` : '¿Lo impreso no cae donde corta la Cricut?';
  dlg.querySelector('[data-calibration-link]')!.textContent = on ? 'Cambiarla' : 'Calibrar';
}
// se calibra en otra pestaña: al guardar allá, aquí se entera
addEventListener('storage', () => document.querySelectorAll('dialog[open]:has([data-calibration])').forEach(showCalibration));
