// El clima y la hora de un paisaje. Cada clima tiene su cielo, lo que va detrás de los cerros, lo que cae delante y cómo tiñe el suelo;
// la hora cambia la luz de todo. Sobre una foto solo se pone lo que cae y lo que asoma en la esquina: la foto es la que manda.
import type { Layer } from '../../../botones/model';
import { mix } from '../../../botones/color';
import { mapColors } from '../../../botones/recolor';
import { claro, tierra } from '../_coleccion';
import { n, poly, type Pt } from '../_trazos';
import { AGUA, OXIDO, ROSA, VERDE, azar, capa, nube } from './_biomas';
import { GUALDA } from './_flora';

export const PLOMO = '#b9c8cb', TORMENTA = '#4f6079', NUBARRON = '#7f929c', GOTA = '#e4f1f2', NOCHE = '#2c3a6b';

const disco = (x: number, y: number, r: number) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 1 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 1 ${n(-2 * r)} 0Z`;
const aro = (x: number, y: number, r: number, q: number) => disco(x, y, r) + disco(x, y, q);
/** Gotas sesgadas, repartidas parejo y sin hileras. */
function gotas(s: number, cada: number, largo: number, w: number): string {
  const r = azar(s), out: string[] = [];
  for (let y = -27; y < 26; y += cada) for (let x = -27; x < 28; x += cada) { const u = x + (r() - 0.5) * cada * 0.9, v = y + (r() - 0.5) * cada * 0.9, l = largo * (0.7 + r() * 0.6); out.push(poly([[u, v], [u - l * 0.2 + w / 2, v + l * 0.8], [u - l * 0.28, v + l], [u - l * 0.24 - w / 2, v + l * 0.78]])); }
  return out.join('');
}
const copos = (s: number, cada: number, q: number): string => { const r = azar(s), out: string[] = []; for (let y = -26; y < 26; y += cada) for (let x = -26; x < 27; x += cada) out.push(disco(x + (r() - 0.5) * cada, y + (r() - 0.5) * cada, q * (0.5 + r() * 0.8))); return out.join(''); };
/** Banda de neblina que se deshilacha en los bordes. */
const bruma = (y: number, h: number, s: number): Pt[] => { const r = azar(s), arriba = Array.from({ length: 17 }, (_, i): Pt => [-32 + i * 4, y - h * (0.3 + r() * 0.5)]), abajo = Array.from({ length: 17 }, (_, i): Pt => [32 - i * 4, y + h * (0.3 + r() * 0.5)]); return [...arriba, ...abajo]; };
const suaves = (p: Pt[]): string => { let d = `M${n((p[0][0] + p.at(-1)![0]) / 2)} ${n((p[0][1] + p.at(-1)![1]) / 2)}`; p.forEach(([x, y], i) => { const [a, b] = p[(i + 1) % p.length]; d += `Q${n(x)} ${n(y)} ${n((x + a) / 2)} ${n((y + b) / 2)}`; }); return `${d}Z`; };

interface Clima {
  /** El cielo, si no es el del paisaje. */
  cielo?: string;
  /** El nombre va en claro. */
  oscuro?: boolean;
  /** Detrás de los cerros; con foto, lo que asoma en las esquinas de arriba. */
  atras?: (foto: boolean) => Layer[];
  /** Delante de los cerros y detrás de las plantas. */
  medio?: (foto: boolean) => Layer[];
  /** Delante de las plantas y detrás del camino. */
  delante?: (foto: boolean) => Layer[];
  /** Delante de todo, menos de las letras. */
  cae?: (foto: boolean) => Layer[];
  /** Cómo cambia un color del paisaje. */
  tinte?: (c: string) => string;
}
const sol = (foto: boolean) => (foto ? [capa('Resplandor del sol', GUALDA, disco(-22, -22, 13), { opacity: 0.3 }), capa('Sol', GUALDA, disco(-22, -22, 9))] : [capa('Resplandor del sol', claro, disco(6, 0.8, 7.2), { opacity: 0.42 }), capa('Sol', GUALDA, disco(6, 0.8, 4.9))]);
const nubes = (color: string, foto: boolean) => [capa('Nubes', color, foto ? [nube(-15, -20.4, 27, 5.4, 21), nube(13, -21.8, 30, 4.6, 27)] : [nube(-15, 0.6, 24, 4.2, 21), nube(13, -0.4, 26, 4.8, 27)]), ...(foto ? [] : [capa('Nubes de arriba', color, [nube(-9, -22.6, 34, 3.2, 33), nube(17, -23, 24, 2.8, 35)], { opacity: 0.6 })])];

export const CLIMAS = {
  despejado: {},
  sol: { atras: sol, tinte: (c) => mix(c, GUALDA, 0.07) },
  nublado: { cielo: PLOMO, atras: (f) => nubes(claro, f), tinte: (c) => mix(c, PLOMO, 0.16) },
  neblina: {
    cielo: '#d5dfd6', tinte: (c) => mix(c, '#d5dfd6', 0.2),
    medio: (f) => [capa('Neblina', claro, suaves(bruma(f ? 12 : 9.4, f ? 4.4 : 4, 7)), { opacity: 0.72 }), ...(f ? [] : [capa('Neblina alta', claro, suaves(bruma(2.2, 3.4, 11)), { opacity: 0.6 })])],
    delante: (f) => (f ? [] : [capa('Neblina de adelante', claro, suaves(bruma(11.4, 1.9, 13)), { opacity: 0.45 })]),
  },
  lluvia: { cielo: '#9db6be', atras: (f) => nubes(NUBARRON, f), tinte: (c) => mix(c, '#4d6f7c', 0.2), cae: (f) => [capa('Lluvia', GOTA, gotas(17, f ? 7.4 : 6, 3, 0.3), { opacity: f ? 0.7 : 0.8 })] },
  tormenta: {
    cielo: TORMENTA, oscuro: true, tinte: (c) => mix(c, '#33425f', 0.36),
    medio: (f) => (f ? [] : [capa('Rayo', GUALDA, poly([[3.4, -4.4], [0.4, 2.2], [2.9, 1.9], [0.2, 9.4], [7.2, 0.2], [4.4, 0.5], [7, -4.4]]))]),
    atras: (f) => [...nubes(f ? '#5f7183' : '#6d7f94', f), ...(f ? [capa('Rayo', GUALDA, poly([[-15, -19], [-18, -13], [-16, -13.2], [-18, -7.6], [-12, -14.8], [-14.4, -14.6], [-11.8, -19]]))] : [])],
    cae: (f) => [capa('Lluvia', GOTA, gotas(19, f ? 6.8 : 5.2, 3.8, 0.32), { opacity: f ? 0.6 : 0.7 })],
  },
  nevada: { cielo: '#c3d4de', atras: (f) => nubes(claro, f), tinte: (c) => mix(c, '#ffffff', 0.52), cae: (f) => [capa('Nieve que cae', '#ffffff', copos(23, f ? 6.6 : 5.4, 0.52), { opacity: 0.95 })] },
  arcoiris: {
    medio: (f) => [OXIDO, GUALDA, VERDE, AGUA, ROSA].map((c, i) => { const r = (f ? 19 : 18.6) - i * 1.15, [x, y] = f ? [-25, -25] : [1, 14.6]; return capa(`Arcoíris ${i + 1}`, c, aro(x, y, r, r - 1.2), { opacity: 0.88, holes: true }); }),
  },
} satisfies Record<string, Clima>;
export type ClimaId = keyof typeof CLIMAS;
export const clima = (id: string): Clima => CLIMAS[id as ClimaId] ?? {};

/** La luz de cada hora: un color que se mezcla con todo el paisaje, y el cielo. */
interface Hora { cielo?: (c: string) => [arriba: string, abajo: string]; oscuro?: boolean; tinte?: (c: string) => string; luces?: () => Layer[] }
export const HORAS = {
  dia: {},
  atardecer: { cielo: (c) => [mix(mix('#f0a07c', '#f6b79a', 0.3), c, 0.18), mix('#fbdc9a', c, 0.12)], tinte: (c) => mix(c, '#7c2d4e', 0.24) },
  noche: {
    cielo: (c) => [mix('#1f2a55', c, 0.05), mix('#46558c', c, 0.08)], oscuro: true, tinte: (c) => mix(c, '#1b2a5c', 0.5),
    luces: () => { const r = azar(37); return [capa('Estrellas', claro, Array.from({ length: 46 }, () => disco(-24 + r() * 48, -24 + r() * 26, 0.1 + r() * 0.2)).join('')), capa('Resplandor de la luna', claro, disco(5, 0.4, 6.4), { opacity: 0.16 }), capa('Luna', claro, disco(5, 0.4, 4.3))]; },
  },
} satisfies Record<string, Hora>;
export const hora = (id: string): Hora => HORAS[id as keyof typeof HORAS] ?? {};

/** Cambia todos los colores de unas capas. */
export const tenir = (layers: Layer[], fn: ((c: string) => string) | undefined): Layer[] => (fn ? mapColors({ shape: 'square', layers, bg: { kind: 'none' } } as unknown as Parameters<typeof mapColors>[0], fn).layers : layers);
export const tintaDe = (oscuro: boolean) => (oscuro ? claro : tierra);
