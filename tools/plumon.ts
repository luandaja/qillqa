// Vista previa de lo que dibuja la Cricut con plumón, y los SVG para Design Space.
//   pnpm tsx tools/plumon.ts dedicatoria [--out .render/plumon]
//   pnpm tsx tools/plumon.ts planos [id ...] [--out .render/plumon]
// Cada lámina sale como PNG (cómo se vería sobre la cartulina) y como SVG (lo que se sube a Design Space).
import { createCanvas } from '@napi-rs/canvas';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { armarDedicatoria, rectangulo } from '../src/lib/plumon/dedicatoria';
import { PLANOS } from '../src/lib/plumon/planos';
import { svgDesignSpace } from '../src/lib/plumon/svg';
import { paralela } from '../src/lib/plumon/geometria';
import { AREA_TAPETE, PLUMONES, type Capa } from '../src/lib/plumon/tipos';

const args = process.argv.slice(2), flag = (k: string) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const out = resolve(flag('--out') ?? '.render/plumon'), ppmm = Number(flag('--ppmm') ?? 6);
const [que, ...ids] = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
mkdirSync(out, { recursive: true });

/** Papel: cianotipo (azul de Prusia con fibra y bordes más oscuros) o cartulina. */
function png(capas: Capa[], [w, h]: [number, number], papel: 'cianotipo' | 'marino' | 'cartulina', archivo: string, guias = true) {
  const c = createCanvas(Math.round(w * ppmm), Math.round(h * ppmm)), g = c.getContext('2d');
  const W = c.width, H = c.height;
  if (papel === 'cianotipo') {
    g.fillStyle = '#1d4f91'; g.fillRect(0, 0, W, H);
    let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < W * H / 60; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '10,30,70' : '120,170,230'},${0.05 + rnd() * 0.06})`; g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 3, 1); }
    const v = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.75);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(5,20,50,0.35)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  } else if (papel === 'marino') {
    // cartulina azul marino: pareja, con un poco de fibra
    g.fillStyle = '#1c2b47'; g.fillRect(0, 0, W, H);
    let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < W * H / 80; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '8,16,32' : '90,120,170'},${0.04 + rnd() * 0.05})`; g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 2, 1); }
  } else { g.fillStyle = '#f3ede0'; g.fillRect(0, 0, W, H); }
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (const capa of capas) {
    if (capa.operacion !== 'dibujar' && !guias) continue;
    const pen = capa.plumon ? PLUMONES[capa.plumon] : undefined;
    g.strokeStyle = capa.operacion === 'dibujar' ? pen!.tinta : capa.operacion === 'cortar' ? 'rgba(200,40,40,.7)' : 'rgba(60,120,220,.7)';
    g.globalAlpha = capa.operacion === 'dibujar' && papel !== 'cartulina' ? 0.9 : 1;
    g.lineWidth = (capa.operacion === 'dibujar' ? pen!.punta : 0.3) * ppmm;
    g.setLineDash(capa.operacion === 'marcar' ? [3 * ppmm, 2 * ppmm] : []);
    const ts = capa.doble ? capa.trazos.flatMap((t) => [t, paralela(t, capa.doble!)]) : capa.trazos;
    g.beginPath();
    for (const t of ts) t.forEach(([x, y], i) => (i ? g.lineTo(x * ppmm, y * ppmm) : g.moveTo(x * ppmm, y * ppmm)));
    g.stroke();
  }
  g.globalAlpha = 1;
  writeFileSync(join(out, archivo), c.toBuffer('image/png'));
  return join(out, archivo);
}

if (que === 'dedicatoria') {
  const a = armarDedicatoria({ ancho: 210, alto: 148, doblez: 'vertical', esquinas: 3 }, {
    texto: 'Ximena:\nque este año te encuentre\ncaminando sin apuro,\ncon el Ausangate de frente\ny chocolate caliente en la mano.\n¡Feliz cumpleaños!',
    firma: 'Amaru', alto: 5.5,
  });
  if (a.escrito.faltan.length) console.warn('faltan:', a.escrito.faltan.join(' '));
  console.log(png(a.capas, a.medida, 'cartulina', 'dedicatoria.png'));
  writeFileSync(join(out, 'dedicatoria.svg'), svgDesignSpace(a.capas, a.medida, { titulo: 'Dedicatoria (tarjeta A5 doblada)', pieza: 'tarjeta' }));
  // la misma, con los trazos abiertos: para comparar en Design Space qué pasa con un trazo sin cerrar
  writeFileSync(join(out, 'dedicatoria-trazos-abiertos.svg'), svgDesignSpace(a.capas, a.medida, { titulo: 'Dedicatoria (trazos abiertos)', pieza: 'tarjeta', abiertos: 'abierto' }));
  console.log(join(out, 'dedicatoria.svg'));
} else if (que === 'planos') {
  for (const p of PLANOS.filter((p) => !ids.length || ids.includes(p.id))) {
    const l = p.armar();
    console.log(png(l.capas, l.medida, p.papel ?? 'cianotipo', `${p.id}.png`, false));
    writeFileSync(join(out, `${p.id}.svg`), svgDesignSpace(l.capas, l.medida, { titulo: p.nombre }));
    // en A5 (y más chico) la hoja entra en el tapete: se puede dibujar y después cortar de una cartulina de 12 × 12 in
    if (Math.max(...l.medida) <= AREA_TAPETE) writeFileSync(join(out, `${p.id}-con-corte.svg`), svgDesignSpace(
      [...l.capas, { nombre: 'hoja-cortar', operacion: 'cortar', trazos: [rectangulo(0, 0, ...l.medida)] }], l.medida, { titulo: `${p.nombre} (con corte de la hoja)` }));
  }
} else console.error('uso: pnpm tsx tools/plumon.ts dedicatoria | planos [id ...]');
