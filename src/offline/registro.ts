// Guarda el sitio para usarlo sin conexión y avisa cuando hay una versión nueva. Nunca recarga por su cuenta:
// quien está diseñando decide cuándo.
const notice = document.querySelector<HTMLElement>('[data-nueva]')!;
let waiting: ServiceWorker | null = null, asked = false;

function offer(sw: ServiceWorker | null) {
  // la primera vez no hay nada que actualizar
  if (!sw || !navigator.serviceWorker.controller) return;
  waiting = sw;
  if (!notice.matches(':popover-open')) notice.showPopover();
}
const ready = () => document.querySelectorAll<HTMLElement>('[data-sin-conexion]').forEach((el) => (el.hidden = false));

async function start() {
  const reg = await navigator.serviceWorker.register(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}sw.js`);
  if (reg.active) ready();
  offer(reg.waiting);
  reg.addEventListener('updatefound', () => {
    const sw = reg.installing;
    sw?.addEventListener('statechange', () => {
      if (sw.state === 'installed') offer(sw);
      if (sw.state === 'activated') ready();
    });
  });
  // el editor queda abierto horas: al volver a la pestaña se pregunta si hay algo nuevo, a lo más una vez por hora
  let last = Date.now();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || Date.now() - last < 36e5) return;
    last = Date.now();
    void reg.update().catch(() => {});
  });
}

notice.querySelector('[data-nueva-si]')!.addEventListener('click', () => {
  asked = true;
  notice.hidePopover();
  // lo último que se cambió termina de guardarse antes
  // (si ya se actualizó desde otra pestaña, solo falta recargar esta)
  setTimeout(() => (waiting?.state === 'installed' ? waiting.postMessage('actualizar') : location.reload()), 600);
});
notice.querySelector('[data-nueva-no]')!.addEventListener('click', () => notice.hidePopover());

type Net = Navigator & { connection?: { saveData?: boolean } };
if (import.meta.env.PROD && 'serviceWorker' in navigator && !(navigator as Net).connection?.saveData) {
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (asked) location.reload(); });
  // después de cargar, para no quitarle velocidad a la página
  const go = () => void start().catch(() => {});
  if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
}
