// «Cortar» un producto: revisión, archivos para la Cricut o la imprenta, y los pasos. Los botones usan «Imprimir».
import { fitted, techOf, type Design } from '../../lib/botones/model';
import { cutSvg } from '../../lib/corte/svg';
import { cutScale } from '../../lib/calibracion/ajuste';
import { calibration } from '../../lib/calibracion/guardado';
import { separate } from '../../lib/corte/tintas';
import { TECHS } from '../../lib/productos/catalogo';
import { guideFor } from '../../lib/productos/guia';
import { review } from '../../lib/productos/revision';
import { areaOf, extent, shapeOf, type Area } from '../../lib/productos/superficies';
import { S, downloadBlob, esc, select, flatSources } from './state';
import { aspectOf } from './ops';
import { showCalibration } from './calibracion';
import { busy, downloadPng, ready, fileName } from './downloads';
import { bajarCarta, dibujarEnCortar } from './carta';
import { seCala } from '../../lib/cartas/carta';
import { laminaEnCortar, svgLamina } from './plumon';
import { esLamina } from '../../lib/plumon/lamina';

const dlg = document.querySelector<HTMLDialogElement>('[data-make]')!;
const $ = <T extends Element = HTMLElement>(s: string) => dlg.querySelector<T>(s)!;

export function openMake() {
  const area = areaOf(S.d.shape);
  if (!area) return;
  draw(area);
  dlg.showModal();
  void ready([S.d]).then(() => { if (dlg.open) { drawIssues(); drawInks(); } });
}

function draw(area: Area) {
  const tech = techOf(S.d), t = TECHS[tech], guide = guideFor(area, tech);
  $('[data-make-title]').textContent = `${area.product.label} ${area.size.label} · ${area.product.zones[area.zoneId]}`;
  $('[data-make-facts]').innerHTML = guide.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  $('[data-make-steps]').innerHTML = guide.steps.map((s) => `<li>${esc(s)}</li>`).join('');
  $('[data-make-cut]').hidden = !t.flat;
  $('[data-make-mirror]').hidden = !t.mirror;
  $('[data-make-png]').className = `boton ${t.flat ? 'secundario' : 'acento'}`;
  $('[data-make-carta]').hidden = true;
  // una carta calada no se imprime: el PNG no le sirve
  $('[data-make-png]').hidden = seCala(S.d);
  if (seCala(S.d)) dibujarEnCortar(dlg);
  laminaEnCortar(dlg);
  showCalibration(dlg);
  drawIssues();
  $('[data-make-inks]').replaceChildren();
}

function drawIssues() {
  const issues = review(S.d, fitted, aspectOf), box = $('[data-make-issues]');
  box.innerHTML = issues.length
    ? issues.map((i) => `<li data-level="${i.level}"><span>${esc(i.text)}</span>${i.layer ? `<button type="button" class="enlace" data-fix="${i.layer}">Ver capa</button>` : ''}</li>`).join('')
    : '<li data-level="ok"><span>Listo para hacer: medidas, trazos y colores están bien.</span></li>';
  $<HTMLButtonElement>('[data-make-cut]').disabled = issues.some((i) => i.level === 'stop');
}
dlg.addEventListener('click', (e) => {
  const fix = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-fix]');
  if (!fix) return;
  dlg.close();
  select(fix.dataset.fix!);
});

const canvas = (width: number, height: number) => Object.assign(document.createElement('canvas'), { width, height });
export const inksOf = (d: Design, detail?: number) => separate(d, canvas, flatSources, detail);

/** Cuántas pasadas de corte son y de qué color (con pocos píxeles: aquí no importa el trazo). */
function drawInks() {
  if (!TECHS[techOf(S.d)].flat || seCala(S.d) || esLamina(S.d)) return;
  $('[data-make-inks]').innerHTML = inksOf(S.d, 3).map((i) => `<li><span class="color-producto" style="--c:${i.color}"></span>${esc(i.name)}</li>`).join('');
}

$('[data-make-cut]').addEventListener('click', (e) => busy(e.currentTarget as HTMLButtonElement, 'Trazando…', async () => {
  if (seCala(S.d)) return bajarCarta();
  if (esLamina(S.d)) return downloadBlob(new Blob([await svgLamina(S.d, $<HTMLInputElement>('[data-make-hoja-corte]').checked)], { type: 'image/svg+xml' }), `${fileName(S.d.name)}-plumon.svg`);
  await ready([S.d]);
  const svg = cutSvg(inksOf(S.d), extent(shapeOf(S.d.shape)), { title: S.d.name, mirror: TECHS[techOf(S.d)].mirror, scale: cutScale(calibration().cut) });
  downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), `${fileName(S.d.name)}-corte.svg`);
}));
$('[data-make-png]').addEventListener('click', (e) => busy(e.currentTarget as HTMLButtonElement, 'Creando…', downloadPng));
dlg.querySelector('[data-make-hoja-corte]')!.addEventListener('change', () => laminaEnCortar(dlg));
