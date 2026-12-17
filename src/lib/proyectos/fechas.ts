// Calendario del año en el Cusco: cuándo cae cada ocasión y cuál viene primero.
import type { Occasion } from './ocasiones';

/** Una fiesta puede tener más de un día (compadres y, a la semana, comadres). */
type Rule = (year: number) => Date | Date[];
const on = (month: number, day: number): Rule => (y) => new Date(y, month - 1, day);
/** El `n`-ésimo domingo del mes. */
const sunday = (n: number, month: number): Rule => (y) => {
  const first = new Date(y, month - 1, 1).getDay();
  return new Date(y, month - 1, 1 + ((7 - first) % 7) + 7 * (n - 1));
};
/** Domingo de Pascua (cómputo gregoriano). */
function easter(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  return new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
}

/** Días contados desde el Domingo de Pascua de ese año. */
const fromEaster = (y: number, days: number) => { const p = easter(y); return new Date(y, p.getMonth(), p.getDate() + days); };

const DATES: Partial<Record<Occasion, Rule>> = {
  Navidad: on(12, 25),
  'Año Nuevo': on(1, 1),
  // los dos jueves antes del domingo de carnaval
  'Compadres y comadres': (y) => [fromEaster(y, -59), fromEaster(y, -52)],
  Carnaval: (y) => fromEaster(y, -49),
  'San Valentín': on(2, 14),
  'Día de la Mujer': on(3, 8),
  // a mediados de marzo: el día exacto lo fija el ministerio cada año
  'Vuelta a clases': (y) => { const first = new Date(y, 2, 1).getDay(); return new Date(y, 2, 1 + ((8 - first) % 7) + 14); },
  'Cruz Velacuy': on(5, 3),
  'Día de la Madre': sunday(2, 5),
  // jueves, sesenta días después de Pascua
  'Corpus Christi': (y) => fromEaster(y, 60),
  'Día del Padre': sunday(3, 6),
  'Día del Cusco': on(6, 24),
  'Día del Maestro': on(7, 6),
  'Virgen del Carmen': on(7, 16),
  'Fiestas Patrias': on(7, 28),
  'Día del Niño': sunday(3, 8),
  // el día 256 del año: lo que cabe en un byte
  Programadores: (y) => new Date(y, 0, 256),
  Primavera: on(9, 23),
  'Halloween y Canción Criolla': on(10, 31),
  'Todos los Santos': on(11, 1),
};

const DAY = 86_400_000;
const midnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export interface Next { date: Date; days: number }
/** La próxima vez que cae, contando hoy. Sin fecha fija (cumpleaños, boda…): nada. */
export function nextOf(occasion: string, today: Date): Next | undefined {
  const rule = DATES[occasion as Occasion], now = midnight(today);
  if (!rule) return;
  const date = [rule(now.getFullYear()), rule(now.getFullYear() + 1)].flat().find((d) => d >= now)!;
  return { date, days: Math.round((date.getTime() - now.getTime()) / DAY) };
}

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
/** «25 dic». */
export const dayLabel = (d: Date) => `${d.getDate()} ${MONTHS[d.getMonth()]}`;
const long = new Intl.DateTimeFormat('es-PE', { weekday: 'long', day: 'numeric', month: 'long' });
/** «viernes 25 de diciembre». */
export const longLabel = (d: Date) => long.format(d).replace(',', '');
/** «Faltan 10 días». */
export const leftLabel = (days: number) =>
  days === 0 ? 'Es hoy' : days === 1 ? 'Es mañana' : days < 60 ? `Faltan ${days} días` : `Faltan ${Math.round(days / 30.4)} meses`;
/** «hoy», «mañana», «en 10 días», «en 2 meses». */
export const waitLabel = (days: number) =>
  days === 0 ? 'hoy' : days === 1 ? 'mañana' : days < 60 ? `en ${days} días` : `en ${Math.round(days / 30.4)} meses`;

/** Primero las que tienen fecha, de la más próxima a la más lejana; las demás quedan en su orden. */
export const byDate = <T>(list: readonly T[], occasionOf: (x: T) => string, today: Date): T[] => {
  const days = (x: T) => nextOf(occasionOf(x), today)?.days ?? Infinity;
  return [...list].sort((a, b) => { const x = days(a), y = days(b); return x === y ? 0 : x - y; });
};
/** En «Se viene»: cuánto falta mientras sea este mes («en 9 días»); más lejos, el día («28 ene»). */
export const soonLabel = ({ date, days }: Next) => (days <= 31 ? waitLabel(days) : dayLabel(date));
