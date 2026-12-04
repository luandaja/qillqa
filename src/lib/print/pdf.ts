export interface PdfPage {
  readonly jpeg: Uint8Array;
  readonly width: number;
  readonly height: number;
}

type Part = string | Uint8Array;
type Millimetres = readonly [number, number];

const POINTS = 72 / 25.4;
const HEAD = '%PDF-1.4\n';
const PER_PAGE = 3;
const FIRST = 3;

const encoder = new TextEncoder();

const bytesOf = (part: Part): Uint8Array => (typeof part === 'string' ? encoder.encode(part) : part);

const points = (millimetres: number): string => (millimetres * POINTS).toFixed(2);

const pageParts = (page: PdfPage, index: number, [width, height]: Millimetres): Part[][] => {
  const [content, image, draw] = [FIRST + index * PER_PAGE + 1, FIRST + index * PER_PAGE + 2, `q ${points(width)} 0 0 ${points(height)} 0 0 cm /Im0 Do Q`];
  return [
    [`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${points(width)} ${points(height)}] /Resources << /XObject << /Im0 ${image} 0 R >> >> /Contents ${content} 0 R >>`],
    [`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`],
    [`<< /Type /XObject /Subtype /Image /Width ${page.width} /Height ${page.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${page.jpeg.length} >>\nstream\n`, page.jpeg, '\nendstream'],
  ];
};

const objectsOf = (pages: readonly PdfPage[], paper: Millimetres): Part[][] => [
  ['<< /Type /Catalog /Pages 2 0 R >>'],
  [`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, index) => `${FIRST + index * PER_PAGE} 0 R`).join(' ')}] >>`],
  ...pages.flatMap((page, index) => pageParts(page, index, paper)),
];

const joined = (chunks: readonly Uint8Array[]): Uint8Array => {
  const whole = new Uint8Array(chunks.reduce((sum, { length }) => sum + length, 0));
  chunks.reduce((at, chunk) => (whole.set(chunk, at), at + chunk.length), 0);
  return whole;
};

const tailOf = (offsets: readonly number[], end: number): string =>
  [`xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n`, ...offsets.map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`), `trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R >>\nstartxref\n${end}\n%%EOF\n`].join('');

export const pdfBytes = (pages: readonly PdfPage[], paper: Millimetres): Uint8Array => {
  const bodies = objectsOf(pages, paper).map((parts, index) => joined([`${index + 1} 0 obj\n`, ...parts, '\nendobj\n'].map(bytesOf)));
  const offsets = bodies.reduce<number[]>((known, _, index) => [...known, index === 0 ? HEAD.length : (known[index - 1] as number) + (bodies[index - 1] as Uint8Array).length], []);
  const end = (offsets.at(-1) as number) + (bodies.at(-1) as Uint8Array).length;
  return joined([bytesOf(HEAD), ...bodies, bytesOf(tailOf(offsets, end))]);
};
