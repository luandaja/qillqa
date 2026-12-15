// Utilidades de forma. Todo en mm: x a la derecha, y arriba desde el piso, z hacia la cámara.
#define M_NADA 0
#define M_PINTURA 1
#define M_PLASTICO 2
#define M_NEGRO 3
#define M_VIDRIO 4
#define M_FARO 5
#define M_PLACA 6
#define M_LIMPIA 8
#define M_SATIN 9
#define M_REFLECTOR 10
#define M_FRENO 11
#define M_CLARO 12

struct Piel { float z; int id; float aux; float zona; };

float suave(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0., 1.); return t * t * t * (t * (t * 6. - 15.) + 10.); }
float softplus(float t) { return t > 14. ? t : t < -14. ? 0. : log(1. + exp(t)); }
float smax(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return max(a, b) + h * h * h * k / 6.; }
float smin(float a, float b, float k) { return -smax(-a, -b, k); }
// Polilínea (posición, valor, radio) con cada quiebre redondeado: curvas sin saltos y pliegues tan vivos como se quiera.
float perfil(float t, const vec3 P[10]) {
  float s = (P[1].y - P[0].y) / (P[1].x - P[0].x), v = P[0].y + s * (t - P[0].x);
  for (int i = 1; i < 9; i++) {
    if (P[i + 1].x > 9e4) break;
    float s2 = (P[i + 1].y - P[i].y) / (P[i + 1].x - P[i].x);
    v += (s2 - s) * P[i].z * softplus((t - P[i].x) / P[i].z);
    s = s2;
  }
  return v;
}
#define FIN vec3(1e5, 0., 1.)
float caja(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float tramo(vec2 p, vec2 a, vec2 b) { vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0., 1.)); }
float poligono(vec2 p, const vec2 v[6]) {
  float d = dot(p - v[0], p - v[0]), s = 1.;
  for (int i = 0, j = 5; i < 6; j = i, i++) {
    vec2 e = v[j] - v[i], w = p - v[i], b = w - e * clamp(dot(w, e) / dot(e, e), 0., 1.);
    d = min(d, dot(b, b));
    bvec3 c = bvec3(p.y >= v[i].y, p.y < v[j].y, e.x * w.y > e.y * w.x);
    if (all(c) || all(not(c))) s = -s;
  }
  return s * sqrt(d);
}
// Junta entre paneles: ranura honda con los cantos redondeados.
float junta(float d, float ancho) { d = abs(d); return -16. * (1. - suave(ancho * .5 - .7, ancho * .5 + .9, d)) - 1.3 * exp(-d * d / (ancho * ancho * 1.6)); }
