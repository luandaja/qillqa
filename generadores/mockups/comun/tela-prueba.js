// Prueba de las capas: blanco, negro y azul marino con un gráfico a dos tintas puesto por la malla (orden del README).
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };

function grafico(tA, tB) {   // 250 × 300 mm
  const [c, x] = lienzo(1000, 1200);
  x.fillStyle = tA; x.beginPath(); x.arc(500, 430, 400, 0, 7); x.fill();
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 6; i++) x.fillRect(0, 500 + i * 58, 1000, 10 + i * 6);
  x.globalCompositeOperation = 'source-over'; x.fillStyle = tB;
  x.beginPath(); x.moveTo(60, 800); x.lineTo(360, 330); x.lineTo(500, 540); x.lineTo(640, 400); x.lineTo(940, 800); x.fill();
  x.font = '900 250px "Arial Black", Arial'; x.textAlign = 'center'; x.fillText('ANDES', 500, 1060, 1000); x.fillStyle = tA; x.fillRect(0, 1110, 1000, 50);
  return c;
}

// Triángulo con textura (afín) sobre canvas 2D
function deformar(x, img, me, u0, v0, u1, v1) {
  const [nx, ny] = me.grid, [a, b, c, d] = me.domain, K = 2, ver = [];
  const P = (u, v) => { const f = ((u - a) / (c - a)) * (nx - 1), g = ((v - b) / (d - b)) * (ny - 1), i = Math.min(nx - 2, Math.max(0, Math.floor(f))), j = Math.min(ny - 2, Math.max(0, Math.floor(g))), s = f - i, t = g - j, q = (p, r, k) => me.points[2 * ((j + r) * nx + i + p) + k]; return [0, 1].map((k) => (q(0, 0, k) * (1 - s) + q(1, 0, k) * s) * (1 - t) + (q(0, 1, k) * (1 - s) + q(1, 1, k) * s) * t); };
  const n = nx * K, m = ny * K, W = img.width, H = img.height;
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) ver.push([...P(u0 + ((u1 - u0) * i) / n, v0 + ((v1 - v0) * j) / m), (W * i) / n, (H * j) / m]);
  const tri = (p, q, r) => {
    const D = (q[2] - p[2]) * (r[3] - p[3]) - (r[2] - p[2]) * (q[3] - p[3]), A = ((q[0] - p[0]) * (r[3] - p[3]) - (r[0] - p[0]) * (q[3] - p[3])) / D, C = ((r[0] - p[0]) * (q[2] - p[2]) - (q[0] - p[0]) * (r[2] - p[2])) / D, B = ((q[1] - p[1]) * (r[3] - p[3]) - (r[1] - p[1]) * (q[3] - p[3])) / D, E = ((r[1] - p[1]) * (q[2] - p[2]) - (q[1] - p[1]) * (r[2] - p[2])) / D;
    const mx = (p[0] + q[0] + r[0]) / 3, my = (p[1] + q[1] + r[1]) / 3;
    x.save(); x.beginPath(); [p, q, r].forEach((s) => { const l = Math.hypot(s[0] - mx, s[1] - my); x.lineTo(s[0] + ((s[0] - mx) / l) * 0.7, s[1] + ((s[1] - my) / l) * 0.7); }); x.clip();
    x.setTransform(A, B, C, E, p[0] - A * p[2] - C * p[3], p[1] - B * p[2] - E * p[3]); x.drawImage(img, 0, 0); x.restore();
  };
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const q = j * (n + 1) + i; tri(ver[q], ver[q + 1], ver[q + n + 2]); tri(ver[q], ver[q + n + 2], ver[q + n + 1]); }
}

export function telaPrueba(capas, me, op) {
  const [w, h] = me.size, casos = [['#f7f6f3', '#d8452e', '#1d2b4f'], ['#17171a', '#f2c14e', '#f4f1ea'], ['#1c2a4a', '#f3efe6', '#ef6f53']];
  const [c, x] = lienzo(w * casos.length, h); x.fillStyle = '#e9e7e4'; x.fillRect(0, 0, c.width, h);
  casos.forEach(([col, a, b], i) => {
    const [g, y] = lienzo(w, h), [d, z] = lienzo(w, h);
    y.drawImage(capas.tinte, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = col; y.fillRect(0, 0, w, h);
    if (!op.sinDiseno) { deformar(z, grafico(a, b), me, -0.25, 0.15, 0.25, 0.75); z.globalCompositeOperation = 'destination-in'; z.drawImage(capas.zona, 0, 0); }
    y.globalCompositeOperation = 'source-atop'; y.drawImage(d, 0, 0);
    y.globalCompositeOperation = 'multiply'; y.drawImage(capas.sombra, 0, 0);
    y.globalCompositeOperation = 'screen'; y.drawImage(capas.brillo, 0, 0);
    y.globalCompositeOperation = 'destination-in'; y.drawImage(capas.tinte, 0, 0);
    x.drawImage(capas.fondo, i * w, 0); x.drawImage(g, i * w, 0);
  });
  return c.toDataURL('image/png');
}
