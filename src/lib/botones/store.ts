// Todo se guarda en este navegador (IndexedDB): los diseños y las fotos. Nada sale a internet.
import type { Design } from './model';

const DB = 'qillqa-botones';
let db: Promise<IDBDatabase> | undefined;

const open = () =>
  (db ??= new Promise((done, fail) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore('designs', { keyPath: 'id' });
      req.result.createObjectStore('photos');
    };
    req.onsuccess = () => done(req.result);
    req.onerror = () => fail(req.error);
  }));

const run = async <T>(store: 'designs' | 'photos', mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>) => {
  const s = (await open()).transaction(store, mode).objectStore(store);
  return new Promise<T>((done, fail) => {
    const req = fn(s);
    req.onsuccess = () => done(req.result);
    req.onerror = () => fail(req.error);
  });
};

export const allDesigns = () => run<Design[]>('designs', 'readonly', (s) => s.getAll());
export const putDesign = (d: Design) => run('designs', 'readwrite', (s) => s.put(structuredClone(d)));
export const dropDesign = (id: string) => run('designs', 'readwrite', (s) => s.delete(id));

export const getPhoto = (id: string) => run<Blob | undefined>('photos', 'readonly', (s) => s.get(id));
export const putPhoto = (id: string, blob: Blob) => run('photos', 'readwrite', (s) => s.put(blob, id));
export const photoIds = () => run<IDBValidKey[]>('photos', 'readonly', (s) => s.getAllKeys());
export const dropPhoto = (id: string) => run('photos', 'readwrite', (s) => s.delete(id));
