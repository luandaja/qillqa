// Todo se guarda en este navegador (IndexedDB): los diseños y las fotos. Nada sale a internet.
import type { Design } from './model';

const DB = 'qillqa-botones';
let db: Promise<IDBDatabase> | undefined;

const open = () =>
  (db ??= new Promise((done, fail) => {
    // v2: miniaturas (cara del botón en PNG) para la portada
    const req = indexedDB.open(DB, 2);
    req.onupgradeneeded = () => {
      const names = req.result.objectStoreNames;
      if (!names.contains('designs')) req.result.createObjectStore('designs', { keyPath: 'id' });
      if (!names.contains('photos')) req.result.createObjectStore('photos');
      if (!names.contains('thumbs')) req.result.createObjectStore('thumbs');
    };
    req.onsuccess = () => done(req.result);
    req.onerror = () => fail(req.error);
  }));

const run = async <T>(store: 'designs' | 'photos' | 'thumbs', mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>) => {
  const s = (await open()).transaction(store, mode).objectStore(store);
  return new Promise<T>((done, fail) => {
    const req = fn(s);
    req.onsuccess = () => done(req.result);
    req.onerror = () => fail(req.error);
  });
};

export const allDesigns = () => run<Design[]>('designs', 'readonly', (s) => s.getAll());
/** Los borradores (plantilla o botón nuevo sin tocar) no se guardan. */
export const putDesign = (d: Design) => {
  const { draft: _, ...keep } = d;
  return run('designs', 'readwrite', (s) => s.put(structuredClone(keep)));
};
export const dropDesign = (id: string) => run('designs', 'readwrite', (s) => s.delete(id));

/** Pide que el navegador no borre esto por su cuenta cuando le falte espacio. Algunos lo dan solos; Firefox pregunta. */
export const protect = async () => Boolean(await navigator.storage?.persisted?.().catch(() => false)) || Boolean(await navigator.storage?.persist?.().catch(() => false));
export const isProtected = async () => Boolean(await navigator.storage?.persisted?.().catch(() => false));

export const getPhoto = (id: string) => run<Blob | undefined>('photos', 'readonly', (s) => s.get(id));
export const putPhoto = (id: string, blob: Blob) => run('photos', 'readwrite', (s) => s.put(blob, id));
export const photoIds = () => run<IDBValidKey[]>('photos', 'readonly', (s) => s.getAllKeys());
export const dropPhoto = (id: string) => run('photos', 'readwrite', (s) => s.delete(id));

export const getThumb = (id: string) => run<Blob | undefined>('thumbs', 'readonly', (s) => s.get(id));
export const putThumb = (id: string, blob: Blob) => run('thumbs', 'readwrite', (s) => s.put(blob, id));
export const thumbIds = () => run<IDBValidKey[]>('thumbs', 'readonly', (s) => s.getAllKeys());
export const dropThumb = (id: string) => run('thumbs', 'readwrite', (s) => s.delete(id));
