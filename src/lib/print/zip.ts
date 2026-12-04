export interface ZipFile {
  readonly name: string;
  readonly bytes: Uint8Array;
}

type Field = readonly [number, 2 | 4];

const LOCAL = 0x04034b50;
const CENTRAL = 0x02014b50;
const END = 0x06054b50;
const VERSION = 20;
const UTF8 = 0x0800;
const DAY_ONE = 0x21;
const POLY = 0xedb88320;

const encoder = new TextEncoder();

const step = (value: number): number => (value & 1 ? POLY ^ (value >>> 1) : value >>> 1);

const TABLE = Uint32Array.from({ length: 256 }, (_, index) => Array.from({ length: 8 }).reduce<number>((value) => step(value), index));

export const crc32 = (bytes: Uint8Array): number => (bytes.reduce((crc, byte) => (TABLE[(crc ^ byte) & 0xff] as number) ^ (crc >>> 8), 0xffffffff) ^ 0xffffffff) >>> 0;

const written = (view: DataView) => (at: number, [value, size]: Field): number => {
  if (size === 2) view.setUint16(at, value, true);
  else view.setUint32(at, value, true);
  return at + size;
};

const packed = (fields: readonly Field[]): Uint8Array => {
  const view = new DataView(new ArrayBuffer(fields.reduce((sum, [, size]) => sum + size, 0)));
  fields.reduce(written(view), 0);
  return new Uint8Array(view.buffer);
};

const joined = (chunks: readonly Uint8Array[]): Uint8Array => {
  const whole = new Uint8Array(chunks.reduce((sum, { length }) => sum + length, 0));
  chunks.reduce((at, chunk) => (whole.set(chunk, at), at + chunk.length), 0);
  return whole;
};

const shared = (name: Uint8Array, { bytes }: ZipFile): Field[] => [[VERSION, 2], [UTF8, 2], [0, 2], [0, 2], [DAY_ONE, 2], [crc32(bytes), 4], [bytes.length, 4], [bytes.length, 4], [name.length, 2], [0, 2]];

const localOf = (file: ZipFile): Uint8Array => {
  const name = encoder.encode(file.name);
  return joined([packed([[LOCAL, 4], ...shared(name, file)]), name, file.bytes]);
};

const centralOf = (file: ZipFile, offset: number): Uint8Array => {
  const name = encoder.encode(file.name);
  return joined([packed([[CENTRAL, 4], [VERSION, 2], ...shared(name, file), [0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]]), name]);
};

export const zipBytes = (files: readonly ZipFile[]): Uint8Array => {
  const locals = files.map(localOf);
  const offsets = locals.reduce<number[]>((known, _, index) => [...known, index === 0 ? 0 : (known[index - 1] as number) + (locals[index - 1] as Uint8Array).length], []);
  const central = joined(files.map((file, index) => centralOf(file, offsets[index] as number)));
  const start = locals.reduce((sum, { length }) => sum + length, 0);
  return joined([...locals, central, packed([[END, 4], [0, 2], [0, 2], [files.length, 2], [files.length, 2], [central.length, 4], [start, 4], [0, 2]])]);
};
