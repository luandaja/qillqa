// La calibración vive en este navegador y la leen todas las descargas. No guarda nada si está en cero.
import { NONE, clean, type Calibration } from './ajuste';

const KEY = 'qillqa:calibracion';
/** Hasta la versión 2 el desfase se ponía a mano en «Imprimir» y vivía junto a las opciones de la hoja. */
const OLD = 'qillqa:botones:hoja';

const read = (key: string) => { try { return JSON.parse(localStorage.getItem(key) ?? 'null'); } catch { return null; } };

export function calibration(): Calibration {
  const saved = read(KEY);
  if (saved) return clean(saved);
  const [dx, dy] = read(OLD)?.shift ?? [0, 0];
  return clean({ sheet: { ...NONE.sheet, dx, dy } });
}
export const saveCalibration = (c: Calibration) => localStorage.setItem(KEY, JSON.stringify(clean(c)));

// con qué corrección se descargó cada hoja de prueba: al medir su foto hay que partir de ahí, no de la de hoy
const testKey = (id: string) => `${KEY}:${id}`;
export const rememberTest = (id: string, c: Calibration) => localStorage.setItem(testKey(id), JSON.stringify(c));
export const testCalibration = (id: string): Calibration => { const c = read(testKey(id)); return c ? clean(c) : calibration(); };
