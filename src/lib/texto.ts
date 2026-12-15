// Texto sin tildes ni mayúsculas: para buscar, para ids y para nombres de archivo.

export const plain = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
/** «Día de la Madre» → `dia-de-la-madre`. */
export const slug = (s: string) => plain(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
