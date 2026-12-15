#version 300 es
// Trazador de caminos de los gorros. Salen dos texturas que se acumulan:
//   tela (luz difusa, luz de brillo, cobertura, zona)   y   piso (luz con gorro, luz sin gorro, cobertura, –).
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D uNodos, uTri, uAtt;
uniform vec3 uOjo, uX, uY, uZ, uLuz[6];   // cada luz: centro, medio lado a, medio lado b
uniform float uLuzK[2], uPiso, uRebote;   // el piso solo ve la caja principal, atenuada
uniform vec2 uTam, uMedio;
uniform int uCuadro;
uniform uint uSemilla;
layout(location = 0) out vec4 oTela;
layout(location = 1) out vec4 oPiso;
const float PI = 3.14159265;

// ---- azar: Sobol 2D con revoltura de Owen (Burley 2020), por píxel y por dimensión
uint hashU(uint x) { x ^= x >> 16; x *= 0x21f0aaadu; x ^= x >> 15; x *= 0x735a2d97u; x ^= x >> 15; return x; }
uint rev(uint x) { x = ((x >> 1) & 0x55555555u) | ((x & 0x55555555u) << 1); x = ((x >> 2) & 0x33333333u) | ((x & 0x33333333u) << 2); x = ((x >> 4) & 0x0f0f0f0fu) | ((x & 0x0f0f0f0fu) << 4); x = ((x >> 8) & 0x00ff00ffu) | ((x & 0x00ff00ffu) << 8); return (x >> 16) | (x << 16); }
uint lk(uint x, uint s) { x += s; x ^= x * 0x6c50b47cu; x ^= x * 0xb82f1e52u; x ^= x * 0xc7afe638u; x ^= x * 0x8d22f6e6u; return x; }
uint owen(uint x, uint s) { return rev(lk(rev(x), s)); }
uint gPix; uint gDim;
vec2 azar2() {
  uint s = hashU(gPix + 0x9e3779b9u * (++gDim)), i = owen(uint(uCuadro), s), x = rev(i), y = 0u, v = 0x80000000u;
  for (uint k = i; k != 0u; k >>= 1) { if ((k & 1u) != 0u) y ^= v; v ^= v >> 1; }
  return vec2(owen(x, hashU(s ^ 0x51633e2du)) >> 8, owen(y, hashU(s ^ 0x68bc21ebu)) >> 8) / 16777216.0;
}
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float rui(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }

// ---- tejidos: alto del relieve (mm) en coordenadas de tela (mm)
float sarga(vec2 p) {
  float w = rui(p * vec2(1.7, .22)) * .22 + rui(p * vec2(.24, 1.5) + 9.) * .16;
  float k = dot(p, vec2(.82, .57)) / .72 + w, l = dot(p, vec2(-.57, .82));
  float canal = .5 - .5 * cos(6.2832 * k), hilo = .5 + .5 * cos(6.2832 * (l / .66 + floor(k) * .37));
  return .062 * pow(canal, .75) * (.70 + .30 * hilo) + .022 * rui(p * 3.1);
}
float lona(vec2 p) {
  p += .10 * vec2(rui(p * vec2(.3, 1.3)), rui(p * vec2(1.3, .3) + 7.));
  vec2 q = p / .62, c = floor(q), f = fract(q) - .5; float s = mod(c.x + c.y, 2.);
  f = s < .5 ? f : f.yx; float gordo = mix(.8, 1.15, rui(vec2(s < .5 ? c.y : c.x, 3.) * 1.7 + (s < .5 ? p.x : p.y) * .12));
  return .075 * gordo * sqrt(max(0., 1. - 3.2 * f.y * f.y)) * (.62 + .38 * cos(3.1416 * f.x)) + .015 * rui(p * 4.);
}
float espuma(vec2 p) { vec2 q = p / vec2(.62, .5); q.x += .5 * mod(floor(q.y), 2.); vec2 f = fract(q) - .5; return .022 * (1. - 2.6 * dot(f, f)) + .05 * rui(p * .9) + .02 * rui(p * 2.7); }
// Malla plástica: agujeros en panal.
const vec2 PASO = vec2(2.9, 2.5);
float alHueco(vec2 p) { vec2 a = (fract(p / PASO / vec2(1, 2)) - .5) * PASO * vec2(1, 2), b = (fract(p / PASO / vec2(1, 2) + .5) - .5) * PASO * vec2(1, 2); return min(length(a * vec2(1., .92)), length(b * vec2(1., .92))); }
const float RH = .98;
float red(vec2 p) { float d = alHueco(p) - RH; return .34 * sqrt(clamp(d / .55, 0., 1.)) + .03 * rui(p * 4.); }
float hilo(vec2 p) { return .05 * abs(sin((p.x * 2.6 + p.y * 2.2) * 3.1416)); }
float ojal(vec2 p) { return .16 * abs(sin(p.x * 5.6 + rui(p * 2.))) ; }
float relieve(int m, vec2 p) { return m == 1 ? sarga(p) : m == 6 ? lona(p) : m == 5 ? espuma(p) : m == 4 ? red(p) : m == 2 ? hilo(p) : m == 7 ? ojal(p) : 0.; }
float cavidad(int m, float h) { return m == 1 ? mix(.74, 1.04, smoothstep(.0, .07, h)) : m == 6 ? mix(.68, 1.05, smoothstep(.015, .08, h)) : m == 5 ? mix(.93, 1.02, smoothstep(.0, .08, h)) : m == 4 ? mix(.55, 1., smoothstep(.0, .3, h)) : m == 2 ? mix(.80, 1.10, smoothstep(0., .05, h)) : m == 7 ? mix(.55, 1.05, smoothstep(0., .14, h)) : .06; }

// ---- BVH
ivec2 tx(int i) { return ivec2(i & 4095, i >> 12); }
struct Golpe { float t; int tri; vec2 b; int mat; };
bool traza(vec3 o, vec3 d, float tmax, bool basta, out Golpe g) {
  g.t = tmax; g.tri = -1; g.mat = 0; vec3 inv = 1. / d; int pila[40]; int n = 0, nodo = 0;
  for (int pasos = 0; pasos < 900; pasos++) {
    vec4 A = texelFetch(uNodos, tx(nodo * 2), 0), B = texelFetch(uNodos, tx(nodo * 2 + 1), 0);
    int cnt = int(B.w), ini = int(A.w);
    if (cnt > 0) {
      for (int i = ini; i < ini + cnt; i++) {
        vec4 v = texelFetch(uTri, tx(i * 3), 0); vec3 e1 = texelFetch(uTri, tx(i * 3 + 1), 0).xyz, e2 = texelFetch(uTri, tx(i * 3 + 2), 0).xyz;
        vec3 P = cross(d, e2); float det = dot(e1, P); if (abs(det) < 1e-12) continue;
        float k = 1. / det; vec3 s = o - v.xyz; float u = dot(s, P) * k; if (u < 0. || u > 1.) continue;
        vec3 Q = cross(s, e1); float w = dot(d, Q) * k; if (w < 0. || u + w > 1.) continue;
        float t = dot(e2, Q) * k; if (t < 1e-4 || t >= g.t) continue;
        int m = int(v.w) & 15;
        if (m == 4) {
          vec2 a = texelFetch(uAtt, tx(i * 3), 0).zw, b = texelFetch(uAtt, tx(i * 3 + 1), 0).zw, c = texelFetch(uAtt, tx(i * 3 + 2), 0).zw;
          if (alHueco(a + (b - a) * u + (c - a) * w) < RH) continue;
        }
        g.t = t; g.tri = i; g.b = vec2(u, w); g.mat = int(v.w); if (basta) return true;
      }
    } else {
      vec4 a0 = texelFetch(uNodos, tx(ini * 2), 0), a1 = texelFetch(uNodos, tx(ini * 2 + 1), 0), b0 = texelFetch(uNodos, tx(ini * 2 + 2), 0), b1 = texelFetch(uNodos, tx(ini * 2 + 3), 0);
      vec3 p = (a0.xyz - o) * inv, q = (a1.xyz - o) * inv, r = min(p, q), s = max(p, q); float an = max(max(r.x, r.y), max(r.z, 0.)), af = min(min(s.x, s.y), min(s.z, g.t));
      p = (b0.xyz - o) * inv; q = (b1.xyz - o) * inv; r = min(p, q); s = max(p, q); float bn = max(max(r.x, r.y), max(r.z, 0.)), bf = min(min(s.x, s.y), min(s.z, g.t));
      bool ha = an <= af, hb = bn <= bf;
      if (ha && hb) { bool c = an < bn; nodo = c ? ini : ini + 1; if (n < 40) pila[n++] = c ? ini + 1 : ini; continue; }
      if (ha) { nodo = ini; continue; } if (hb) { nodo = ini + 1; continue; }
    }
    if (n == 0) break; nodo = pila[--n];
  }
  return g.tri >= 0;
}
vec3 oct(vec2 e) { vec3 v = vec3(e, 1. - abs(e.x) - abs(e.y)); if (v.z < 0.) v.xy = (1. - abs(v.yx)) * vec2(v.x < 0. ? -1. : 1., v.y < 0. ? -1. : 1.); return normalize(v); }

// Normal suave (y con tejido si se pide), normal de la cara y cavidad del tejido.
void superficie(Golpe g, vec3 d, bool fino, out vec3 ng, out vec3 n, out float cav) {
  int i = g.tri * 3; vec3 e1 = texelFetch(uTri, tx(i + 1), 0).xyz, e2 = texelFetch(uTri, tx(i + 2), 0).xyz;
  vec4 a = texelFetch(uAtt, tx(i), 0), b = texelFetch(uAtt, tx(i + 1), 0), c = texelFetch(uAtt, tx(i + 2), 0);
  ng = cross(e1, e2); float la = dot(ng, ng); ng = la > 1e-20 ? ng / sqrt(la) : -d; if (dot(ng, d) > 0.) ng = -ng;
  n = normalize(oct(a.xy) * (1. - g.b.x - g.b.y) + oct(b.xy) * g.b.x + oct(c.xy) * g.b.y); if (dot(n, ng) < 0.) n = -n;
  cav = 1.; if (!fino) return;
  int m = g.mat & 15; vec2 q1 = b.zw - a.zw, q2 = c.zw - a.zw, p = a.zw + q1 * g.b.x + q2 * g.b.y;
  float h = relieve(m, p); cav = cavidad(m, h);
  float det = q1.x * q2.y - q2.x * q1.y; if (abs(det) < 1e-9) return;
  vec3 T = (e1 * q2.y - e2 * q1.y) / det, B = (e2 * q1.x - e1 * q2.x) / det; T = normalize(T - n * dot(T, n)); B = normalize(B - n * dot(B, n));
  const float e = .05; float hu = (relieve(m, p + vec2(e, 0)) - h) / e, hv = (relieve(m, p + vec2(0, e)) - h) / e;
  vec2 gr = vec2(hu, hv); gr *= min(1., 1.1 / max(length(gr), 1e-4));
  n = normalize(n - T * gr.x - B * gr.y); if (dot(n, -d) < .03) n = normalize(n + (-d) * (.04 - dot(n, -d)));
}

// Estudio: cúpula suave, más clara arriba y al frente.
float cupula(vec3 d) { return .13 + .29 * smoothstep(-.1, 1., d.y) + .10 * max(d.z, 0.); }
// Brillo de tela: pelusa (Charlie) + un especular muy abierto + un piso difuso (lo que se ve en el negro).
float pelusa(int m, vec3 n, vec3 v, vec3 l) {
  float nl = max(dot(n, l), 0.), nv = max(dot(n, v), .05); if (nl <= 0.) return 0.; vec3 h = normalize(v + l); float nh = clamp(dot(n, h), 0., 1.), vh = max(dot(v, h), 0.);
  bool pl = m == 4 || m == 2 || m == 7;
  float a = .42, s = sqrt(max(0., 1. - nh * nh)), ch = (2. + 1. / a) * pow(s, 1. / a) / (2. * PI) / (4. * (nl + nv - nl * nv));
  float r = pl ? .34 : .52, r2 = r * r, dd = nh * nh * (r2 - 1.) + 1., D = r2 / (PI * dd * dd), k = r * .5, G = 1. / ((nl * (1. - k) + k) * (nv * (1. - k) + k)) * .25, F = .04 + .96 * pow(1. - vh, 5.);
  return (pl ? .04 : .05) * ch + (pl ? 1.5 : .6) * D * G * F + .006 / PI;
}
void directa(vec3 p, vec3 ng, vec3 n, vec3 v, int m, bool brilla, bool suelo, out float E, out float S, out float libre) {
  E = 0.; S = 0.; libre = 0.;
  for (int i = 0; i < (suelo ? 1 : 2); i++) {
    vec2 r = azar2() * 2. - 1.; vec3 a = uLuz[i * 3 + 1], b = uLuz[i * 3 + 2], q = uLuz[i * 3] + a * r.x + b * r.y, l = q - p; float d2 = dot(l, l), d = sqrt(d2); l /= d;
    vec3 c = cross(a, b); float A = 4. * length(c), cl = abs(dot(normalize(c), l)), nl = dot(n, l); if (nl <= 0.) continue;
    float w = (suelo ? .30 : 1.) * uLuzK[i] * A * cl / d2 * nl; libre += w / PI; if (dot(ng, l) <= 0.) continue;
    Golpe g; if (traza(p + ng * .03, l, d, true, g)) continue;
    E += w / PI; if (brilla) S += w * pelusa(m, n, v, l);
  }
}
vec3 coseno(vec3 n) { vec2 r = azar2(); float z = 1. - 2. * r.x, a = 2. * PI * r.y, s = sqrt(max(0., 1. - z * z)); return normalize(n * 1.0001 + vec3(s * cos(a), s * sin(a), z)); }

void main() {
  oTela = vec4(0); oPiso = vec4(0); gDim = 0u; gPix = hashU(uint(gl_FragCoord.x) + 8192u * uint(gl_FragCoord.y) + uSemilla);
  vec2 j = azar2(), t = vec2(j.x < .5 ? sqrt(2. * j.x) - 1. : 1. - sqrt(2. - 2. * j.x), j.y < .5 ? sqrt(2. * j.y) - 1. : 1. - sqrt(2. - 2. * j.y));
  vec2 s = (floor(gl_FragCoord.xy) + .5 + t * .72) / uTam * 2. - 1.; vec3 d = normalize(uZ + uX * s.x * uMedio.x + uY * s.y * uMedio.y), o = uOjo;
  Golpe g; bool tela = traza(o, d, 1e5, false, g); float tp = d.y < 0. ? (uPiso - o.y) / d.y : 1e9;
  if (!tela && tp > 9e3) return;
  vec3 ng = vec3(0, 1, 0), n = ng, p, v = -d; float cav = 1.; int m = 0;
  if (tela) { p = o + d * g.t; superficie(g, d, true, ng, n, cav); m = g.mat & 15; } else p = o + d * tp;
  float E, S, L0; directa(p, ng, n, v, m, tela, !tela, E, S, L0);
  // Rebotes: coseno, hasta tres.
  float ind = 0., cielo = 0., thr = 1.; vec3 l0 = vec3(0), q = p, qg = ng, qn = n;
  for (int b = 0; b < 3; b++) {
    vec3 l = coseno(qn); if (b == 0) { l0 = l; cielo = cupula(l); } if (dot(l, qg) <= 0.) l = reflect(l, qg);
    Golpe h; bool dio = traza(q + qg * .03, l, 1e5, false, h); float tq = l.y < -1e-4 ? (uPiso - q.y) / l.y : 1e9;
    if (!dio && tq > 6e3) { ind += thr * cupula(l); break; }
    if (dio) { q += l * h.t; float c; superficie(h, l, false, qg, qn, c); thr *= (h.mat & 15) == 3 ? .05 : uRebote; } else { q += l * tq; qg = qn = vec3(0, 1, 0); thr *= .78; }
    float e, x, y; directa(q, qg, qn, -l, 1, false, !dio, e, x, y); ind += thr * e;
  }
  if (!(E + ind >= 0. && E + ind < 1e4 && S >= 0. && S < 1e4)) { E = ind = S = 0.; l0 = n; }   // caras sin área
  if (tela) oTela = vec4((E + ind) * cav, (S + ind * PI * pelusa(m, n, v, l0)) * cav, 1., (g.mat & 16) != 0 ? 1. : 0.);
  else oPiso = vec4(E + ind, L0 + cielo, 1., 0.);
}
