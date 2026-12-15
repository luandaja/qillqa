// Trazador de caminos sobre SDF para las escenas de vaso. La escena aporta `mapa(p, id)`, CAJA0/CAJA1 y sus materiales.
// Medidas en mm, y hacia arriba, piso en y = 0, cámara en +z con el plano de imagen en z = 0 (lente descentrable:
// las verticales salen paralelas, como en foto de producto).
// Salidas (se suman muestra a muestra):
//   o0: luz difusa del cuerpo · reflejo del cuerpo · cobertura del color · cobertura de la zona imprimible
//   o1: color de lo fijo ya multiplicado por su alfa · alfa
//   o2: luz que llega al piso · la que llegaría sin el vaso · cobertura del piso · —
layout(location=0) out vec4 o0;
layout(location=1) out vec4 o1;
layout(location=2) out vec4 o2;
uniform vec2 uTam;      // px
uniform vec4 uCuadro;   // x0, y0, x1, y1 del plano z = 0 (mm)
uniform vec3 uCam;
uniform vec2 uZona;     // alturas de la zona imprimible
uniform uint uMuestra;

const float PI = 3.14159265;
#define CUERPO 1
#define ASA 2
#define GOMA 3
#define ACERO 4
#define TAPA 5
#define OSCURO 6
#define VIDRIO 7
#define TAPA2 8
#define PISO 20
#define CIELO 0

// ---------- azar: sucesión de Richtmyer en las primeras dimensiones, PCG en el resto ----------
uint gSemilla, gPix; int gDim = 0;
uint pcg(uint v) { uint s = v * 747796405u + 2891336453u; uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
const uint ALFA[12] = uint[12](1779033703u, 3144134277u, 1013904242u, 2773480762u, 1359893119u, 2600822924u, 528734635u, 1541459225u, 3418070365u, 1654270250u, 2438529370u, 355462360u);
float azar() {
  if (gDim < 12) { uint h = pcg(gPix + uint(gDim) * 7919u) + uMuestra * ALFA[gDim]; gDim++; return float(h >> 8u) / 16777216.0; }
  gSemilla = pcg(gSemilla); return float(gSemilla >> 8u) / 16777216.0;
}

// ---------- ruido ----------
float h31(vec3 p) { uvec3 q = uvec3(ivec3(p) + 4096); return float(pcg(q.x + pcg(q.y + pcg(q.z))) >> 8u) / 16777216.0; }
float ruido(vec3 p) {
  vec3 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z);
}

// ---------- formas ----------
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float smax(float a, float b, float k) { return -smin(-a, -b, k); }
float esquina(vec2 q, float r) { q += r; return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r; }   // dos caras con canto redondeado
float caja2(vec2 p, vec2 b, float r) { return esquina(abs(p) - b, r); }
float caja3(vec3 p, vec3 b, float r) { vec3 q = abs(p) - b + r; return min(max(q.x, max(q.y, q.z)), 0.0) + length(max(q, 0.0)) - r; }
float torno(vec2 p, float y0, float y1, float R, float r) { return esquina(vec2(p.x - R, abs(p.y - 0.5 * (y0 + y1)) - 0.5 * (y1 - y0)), r); }

bool gSinVidrio = false;   // los rayos de sombra ignoran el sorbete

//ESCENA

// ---------- luces: cajas de luz rectangulares ----------
struct Luz { vec3 c, u, v; float L; };   // centro, semiejes, radiancia
//LUCES
float perfilLuz(vec2 s) { // más viva al centro, con el borde difuminado de la tela
  vec2 a = 1.0 - smoothstep(0.72, 1.0, abs(s)); return a.x * a.y * mix(0.72, 1.0, exp(-dot(s, s) * 1.2)); }
vec3 ambiente(vec3 d) { // estudio: ciclorama claro detrás del vaso, oscuro detrás de la cámara
  float f = 0.09 + 0.24 * smoothstep(0.0, 0.9, d.y) + 0.62 * smoothstep(0.35, 0.95, -d.z) * (1.0 - smoothstep(0.05, 0.75, abs(d.y)));
  return vec3(f); }

// ---------- marcha ----------
bool caja(vec3 o, vec3 d, out float t0, out float t1) {
  vec3 i = 1.0 / d, a = (CAJA0 - o) * i, b = (CAJA1 - o) * i, m = min(a, b), M = max(a, b);
  t0 = max(max(m.x, m.y), max(m.z, 0.0)); t1 = min(M.x, min(M.y, M.z)); return t1 > t0; }
int traza(vec3 o, vec3 d, out float t) { // primer objeto (id), piso o cielo
  float t0, t1; int id;
  float tp = d.y < -1e-5 ? -o.y / d.y : 1e9;
  if (caja(o, d, t0, t1)) {
    t = t0;
    for (int i = 0; i < 170; i++) {
      float s = mapa(o + d * t, id);
      if (s < 0.02) { if (t < tp) return id; break; }
      t += s * 0.95;
      if (t > t1 || t > tp) break;
    }
  }
  t = tp; return tp < 1e8 ? PISO : CIELO;
}
bool tapado(vec3 o, vec3 d, float tm) {
  float t0, t1; int id; bool r = false;
  if (!caja(o, d, t0, t1)) return false;
  t1 = min(t1, tm); float t = t0; gSinVidrio = true;
  for (int i = 0; i < 110; i++) { float s = mapa(o + d * t, id); if (s < 0.02) { r = true; break; } t += s; if (t > t1) break; }
  gSinVidrio = false; return r;
}
vec3 normal(vec3 p) {
  const vec2 e = vec2(1, -1) * 0.04; int k;
  return normalize(e.xyy * mapa(p + e.xyy, k) + e.yyx * mapa(p + e.yyx, k) + e.yxy * mapa(p + e.yxy, k) + e.xxx * mapa(p + e.xxx, k)); }

// ---------- materiales ----------
struct Mat { vec3 dif, f0; vec2 a; float pasa; };
Mat material(int id, vec3 p, inout vec3 n, bool fino) {
  Mat m = Mat(vec3(0.6), vec3(0.04), vec2(0.2), 0.0);
  if (id == CUERPO || id == ASA) { // pintura en polvo: grano muy fino y brillo ancho
    m.a = vec2(RUGOSO);
    if (fino) {
      vec3 g = vec3(0); vec2 e = vec2(0.12, 0);
      for (int k = 0; k < 2; k++) { vec3 q = p * (k == 0 ? 1.6 : 3.1) + 37.0 * float(k);
        g += (k == 0 ? 1.0 : 0.7) * (vec3(ruido(q + e.xyy), ruido(q + e.yxy), ruido(q + e.yyx)) - ruido(q)) / e.x; }
      g -= n * dot(g, n); n = normalize(n - g * GRANO);
    }
  } else if (id == GOMA) { m.dif = vec3(0.45); m.a = vec2(0.38); m.f0 = vec3(0.03); }
  else if (id == ACERO) { // acero cepillado en redondo: rayas finas que abren el reflejo a lo alto
    m.dif = vec3(0.0); m.f0 = vec3(0.66, 0.645, 0.62); m.a = vec2(0.07, 0.22);
    if (fino) { float r = length(p.xz); float h = ruido(vec3(atan(p.z, p.x) * 3.0, p.y * 5.0, r * 5.0)) + 0.6 * ruido(vec3(atan(p.z, p.x) * 9.0, p.y * 11.0, r * 11.0)) - 0.8;
      m.f0 *= 1.0 + 0.16 * h; vec3 q = abs(n.y) < 0.7 ? vec3(0, 1, 0) : vec3(p.x, 0, p.z) / max(r, 1.0); n = normalize(n + q * h * 0.05); }
  } else if (id == TAPA || id == TAPA2) { materialTapa(id, m) }
  else if (id == OSCURO) { m.dif = vec3(0.045); m.a = vec2(0.14); }
  else if (id == PISO) { m.dif = vec3(0.72); m.f0 = vec3(0.0); }
  return m;
}

// ---------- GGX anisótropo (normales visibles de Heitz) ----------
mat3 base(vec3 n, vec3 p) { // tangente alrededor del eje del vaso
  vec3 t = vec3(-p.z, 0, p.x) + vec3(1e-3, 0, 0); t = t - n * dot(t, n);
  if (dot(t, t) < 1e-3) t = abs(n.x) < 0.8 ? cross(n, vec3(1, 0, 0)) : cross(n, vec3(0, 1, 0));
  t = normalize(t); return mat3(t, cross(n, t), n); }
float lam(vec3 w, vec2 a) { vec2 s = w.xy * a; return 0.5 * (sqrt(1.0 + dot(s, s) / max(w.z * w.z, 1e-7)) - 1.0); }
float dggx(vec3 h, vec2 a) { vec3 q = vec3(h.xy / a, h.z); float k = dot(q, q); return 1.0 / (PI * a.x * a.y * k * k); }
vec3 fres(vec3 f0, float c) { return f0 + (1.0 - f0) * pow(clamp(1.0 - c, 0.0, 1.0), 5.0); }
vec3 microcara(vec3 V, vec2 a, vec2 u) {
  vec3 h = normalize(vec3(a * V.xy, V.z)); float l = dot(h.xy, h.xy);
  vec3 t = l > 1e-9 ? vec3(-h.y, h.x, 0) / sqrt(l) : vec3(1, 0, 0), b = cross(h, t);
  float r = sqrt(u.x), f = 2.0 * PI * u.y, x = r * cos(f), y = r * sin(f), s = 0.5 * (1.0 + h.z);
  y = (1.0 - s) * sqrt(max(0.0, 1.0 - x * x)) + s * y;
  vec3 q = x * t + y * b + sqrt(max(0.0, 1.0 - x * x - y * y)) * h;
  return normalize(vec3(a * q.xy, max(1e-6, q.z))); }
// reflejo × coseno, y su densidad
vec3 refl(vec3 V, vec3 L, Mat m, out float pdf) {
  pdf = 0.0; if (L.z <= 0.0 || V.z <= 0.0) return vec3(0);
  vec3 h = normalize(V + L); float D = dggx(h, m.a), lv = lam(V, m.a);
  pdf = D / ((1.0 + lv) * 4.0 * V.z);
  return fres(m.f0, dot(V, h)) * D / ((1.0 + lv + lam(L, m.a)) * 4.0 * V.z); }

float areaLuz(Luz l) { return 4.0 * length(l.u) * length(l.v); }
float emitida(vec3 o, vec3 d, out float pdf) { // radiancia de la caja de luz que cruza el rayo y su densidad
  float tb = 1e9, L = 0.0; pdf = 0.0;
  for (int i = 0; i < NLUZ; i++) { Luz l = LUCES[i]; vec3 n = normalize(cross(l.u, l.v)); float c = dot(d, n);
    if (c > -1e-4) continue; float t = dot(l.c - o, n) / c; if (t < 0.0 || t > tb) continue;
    vec3 q = o + d * t - l.c; vec2 s = vec2(dot(q, l.u) / dot(l.u, l.u), dot(q, l.v) / dot(l.v, l.v));
    if (max(abs(s.x), abs(s.y)) > 1.0) continue;
    tb = t; L = l.L * perfilLuz(s); pdf = PESO[i] * t * t / (areaLuz(l) * -c); }
  return L; }

// luz directa: difusa (sin color) y reflejo; `libre` = la misma difusa sin estorbos
void directa(vec3 p, vec3 ng, mat3 B, vec3 V, Mat m, float pEsp, out float dif, out vec3 esp, out float libre) {
  dif = 0.0; esp = vec3(0); libre = 0.0;
  float u = azar(), a = azar(), b = azar(), w; int i = 0;
  for (; i < NLUZ - 1; i++) { if (u < PESO[i]) break; u -= PESO[i]; }
  Luz l = LUCES[i]; vec2 s = vec2(a, b) * 2.0 - 1.0; vec3 q = l.c + l.u * s.x + l.v * s.y - p; float r2 = dot(q, q), r = sqrt(r2); q /= r;
  float cl = -dot(q, normalize(cross(l.u, l.v))); if (cl <= 0.0) return;
  vec3 L = q * B; if (L.z <= 0.0) return;
  float pl = PESO[i] * r2 / (areaLuz(l) * cl), E = l.L * perfilLuz(s) / pl, pe; vec3 f = refl(V, L, m, pe);
  float pd = L.z / PI;
  libre = E * L.z / PI * pl / (pl + pd);
  if (dot(q, ng) <= 0.0 || tapado(p + ng * 0.08, q, r)) return;
  float pb = mix(pd, pe, pEsp);   // misma mezcla con la que se elige el siguiente rebote
  dif = E * L.z / PI * pl / (pl + pb); esp = f * E * pl / (pl + pb);
}
vec3 coseno(vec2 u) { float r = sqrt(u.x), f = 2.0 * PI * u.y; return vec3(r * cos(f), r * sin(f), sqrt(max(0.0, 1.0 - u.x))); }

float gFondo = 0.0;   // cuánto del camino atravesó el plástico transparente hasta el fondo
vec3 refracta(vec3 d, vec3 n, inout bool dentro) { // dieléctrico liso, elige al azar
  float e = dentro ? 1.5 : 1.0 / 1.5; if (dentro) n = -n;
  float c = -dot(d, n), k = 1.0 - e * e * (1.0 - c * c); if (k < 0.0) return reflect(d, n);
  float ct = sqrt(k), a = (e * c - ct) / (e * c + ct), b = (c - e * ct) / (c + e * ct), F = 0.5 * (a * a + b * b);
  if (azar() < F) return reflect(d, n);
  dentro = !dentro; return normalize(e * d + (e * c - ct) * n); }

// radiancia de un rayo; pdfB < 0: rayo que no compite con el muestreo de luces
vec3 radiancia(vec3 o, vec3 d, float pdfB, int nmax, bool mate) {
  vec3 T = vec3(1), R = vec3(0), d0 = d; bool dentro = false, soloVidrio = mate, fino = mate;
  for (int b = 0; b < nmax; b++) {
    float t; int id;
    if (dentro) { // por dentro del sorbete
      t = 0.05; id = VIDRIO; int k;
      for (int i = 0; i < 60; i++) { float s = -mapa(o + d * t, k); if (s < 0.005 && i > 0) break; t += max(s, 0.02); }
      T *= exp(-ABSORCION * t);
    } else id = traza(o, d, t);
    if (id == CIELO || (id == PISO && soloVidrio && b > 0)) {
      float w = soloVidrio && b > 0 ? smoothstep(0.93, 0.985, dot(d, d0)) : 0.0; gFondo += w * dot(T, vec3(1.0 / 3.0));
      if (id == PISO) return R + T * (1.0 - w) * 0.45;
      float pl, L = emitida(o, d, pl); if (L > 0.0) return R + T * (1.0 - w) * L * (pdfB < 0.0 ? 1.0 : pdfB / (pdfB + pl));
      return R + T * (1.0 - w) * ambiente(d);
    }
    vec3 p = o + d * t;
    if (id == VIDRIO) { vec3 n = normal(p); bool a = dentro; d = refracta(d, n, dentro); o = p + n * (dentro ? -0.03 : 0.05) ; pdfB = -1.0; continue; }
    soloVidrio = false;
    // la mesa es corta por delante (ahí el estudio está oscuro) y atrás sube como ciclorama
    float lejos = id == PISO ? smoothstep(p.z > 0.0 ? 60.0 : 500.0, p.z > 0.0 ? 300.0 : 1300.0, length(p.xz)) : 0.0;
    if (lejos > 0.0) { R += T * lejos * (p.z > 0.0 ? 0.07 : 0.5); T *= 1.0 - lejos; if (lejos > 0.99) return R; }
    vec3 ng = id == PISO ? vec3(0, 1, 0) : normal(p), n = ng; if (dot(ng, d) > 0.0) { ng = normalize(ng - d * 1.05 * dot(ng, d)); n = ng; }
    Mat m = material(id, p, n, fino); fino = false;
    mat3 B = base(n, p); vec3 V = -d * B; V.z = max(V.z, 0.02); V = normalize(V);
    vec3 F = fres(m.f0, V.z); float f = max(F.x, F.z), ds = max(m.dif.x, m.dif.z);
    float pe = ds <= 0.0 ? 1.0 : f <= 0.0 ? 0.0 : clamp(f / (f + ds * (1.0 - f)), 0.15, 0.85);
    vec3 KD = m.dif * (1.0 - F); float nd, libre; vec3 ne;
    directa(p, ng, B, V, m, pe, nd, ne, libre);
    R += T * (KD * (1.0 - m.pasa) * nd + ne);
    float u = azar(); vec2 x = vec2(azar(), azar()); vec3 L;
    if (u < pe) { vec3 h = microcara(V, m.a, x); L = reflect(-V, h); if (L.z <= 0.0) return R; }
    else if (azar() < m.pasa) { // entra al plástico translúcido y sale por otra cara
      T *= KD / (1.0 - pe); vec3 w = B * (-coseno(x)), q = p - ng * 0.15; float s = 0.1, r = 0.0; int k = id;
      for (int i = 0; i < 50; i++) { r = -mapa(q + w * s, k); if (r < 0.03 && s > 0.2) break; if (k != TAPA && k != TAPA2) break; s += max(r, 0.15); }
      T *= exp(-s * vec3(0.022, 0.019, 0.020)); p = q + w * s;
      if (k != TAPA && k != TAPA2) return R + T * 0.45;
      ng = normal(p); n = ng; B = base(n, p); m.pasa = 0.0; V = vec3(0, 0, 1); m.f0 = vec3(0); directa(p, ng, B, V, m, 0.0, nd, ne, libre); R += T * nd;
      L = coseno(vec2(azar(), azar())); pdfB = L.z / PI; o = p + ng * 0.08; d = B * L; continue;
    } else L = coseno(x);
    float pr; vec3 fr = refl(V, L, m, pr); pdfB = mix(L.z / PI, pr, pe);
    T *= (KD * L.z / PI + fr) / pdfB;
    d = B * L; if (dot(d, ng) <= 0.0) return R; o = p + ng * 0.08;
    if (b > 2) { float q = clamp(max(T.x, T.z), 0.05, 0.95); if (azar() > q) return R; T /= q; }
  }
  return R;
}

void main() {
  o0 = o1 = o2 = vec4(0);
  uvec2 px = uvec2(gl_FragCoord.xy); gPix = pcg(px.x + pcg(px.y)); gSemilla = pcg(gPix + pcg(uMuestra + 77u));
  vec2 j = vec2(azar(), azar()); j = mix(sqrt(2.0 * j) - 1.0, 1.0 - sqrt(2.0 * (1.0 - j)), step(0.5, j)); // filtro triangular
  vec2 s = (gl_FragCoord.xy + j * 0.85) / uTam;
  vec3 o = uCam, d = normalize(vec3(mix(uCuadro.xy, uCuadro.zw, s), 0) - o);
  float t; int id = traza(o, d, t);
  if (id == CIELO) return;
  vec3 p = o + d * t;
  if (id == PISO) {
    Mat m = material(PISO, p, d, false); vec3 n = vec3(0, 1, 0); mat3 B = base(n, p + vec3(0.5)); float nd, libre; vec3 ne;
    directa(p, n, B, normalize(-d * B), m, 0.0, nd, ne, libre);
    vec3 L = coseno(vec2(azar(), azar())), w = B * L; float pl, E = emitida(p, w, pl), pd = L.z / PI;
    float l0 = E > 0.0 ? E * pd / (pd + pl) : ambiente(w).x;
    float l = min(radiancia(p + n * 0.05, w, pd, 3, false).x, 12.0);
    o2 = vec4(nd + l, libre + l0, 1, 0); return;
  }
  if (id == CUERPO || id == ASA || id == GOMA) {
    vec3 ng = normal(p), n = ng; Mat m = material(id, p, n, true);
    mat3 B = base(n, p); vec3 V = -d * B; V.z = max(V.z, 0.02); V = normalize(V);
    float nd, libre, F = fres(m.f0, V.z).x, pe = 0.5; vec3 ne; directa(p, ng, B, V, m, pe, nd, ne, libre);
    float tono = id == GOMA ? 0.72 : 1.0;   // la goma toma el mismo color, más apagado
    float D = nd * (1.0 - F) * tono, E = ne.x;
    float u = azar(); vec2 x = vec2(azar(), azar()); vec3 L = u < pe ? reflect(-V, microcara(V, m.a, x)) : coseno(x);
    vec3 w = B * L;
    if (L.z > 0.0 && dot(w, ng) > 0.0) {
      float pr; float fr = refl(V, L, m, pr).x, pb = mix(L.z / PI, pr, pe), r = min(radiancia(p + ng * 0.08, w, pb, 5, false).y, 12.0);
      D += r * (1.0 - F) * tono * L.z / PI / pb; E += r * fr / pb;
    }
    o0 = vec4(D, E, 1, id == CUERPO && p.y > uZona.x && p.y < uZona.y ? 1 : 0); return;
  }
  vec3 c = min(radiancia(o, d, -1.0, 12, true), vec3(14));
  o1 = vec4(c, 1.0 - clamp(gFondo, 0.0, 1.0));
}
