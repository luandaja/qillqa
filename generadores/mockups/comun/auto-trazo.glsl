// Trazador: un rayo primario contra la piel (campo de alturas) y rebotes contra la piel, el interior y el entorno.
uniform sampler2D uZ, uId, uN;
uniform vec4 uCampo;      // x0, y0, mm por texel
uniform vec4 uVista;      // x0, y1 (arriba), mm por px en z = 0
uniform vec3 uCam;
uniform uint uCuadro;
layout(location = 0) out vec4 o0;   // E, cuenta S/B, pintura, zona
layout(location = 1) out vec4 o1;   // B rgb, cuenta fijo
layout(location = 2) out vec4 o2;   // fondo claro rgb, cuenta fondo
layout(location = 3) out vec4 o3;   // fondo polarizado rgb, sombra en el piso
layout(location = 4) out vec4 o4;   // fijo rgb, cuenta afuera

uint sem;
float azar() { sem = sem * 747796405u + 2891336453u; uint w = ((sem >> ((sem >> 28) + 4u)) ^ sem) * 277803737u; return float((w >> 22) ^ w) / 4294967296.; }
const float PI = 3.14159265;
const vec3 SOL = normalize(vec3(-.5, .78, .62));
const float SOL_COS = .975;
const float SOL_E = .74;                         // lo que suma el sol a una cara de frente

float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float ruido(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float nube(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * ruido(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s; }

// Calle abierta con cielo claro: franja de árboles y casas en el horizonte.
vec3 cielo(vec3 w) {
  float el = asin(clamp(w.y, -1., 1.)) * 57.2958, az = atan(w.x, w.z) * 57.2958;
  vec3 c = mix(vec3(1.22, 1.24, 1.25), vec3(.36, .53, .86), pow(clamp(el / 90., 0., 1.), .55));
  float n = nube(w.xz / (w.y + .25) * 2.6 + 1.);
  c = mix(c, vec3(1.28, 1.27, 1.25), smoothstep(.46, .64, n) * .85 * smoothstep(2., 16., el));
  c += vec3(2.2, 2., 1.7) * exp((dot(w, SOL) - 1.) * 26.);
  vec2 h = normalize(w.xz + 1e-6);                                         // sin costura al dar la vuelta
  float alto = 3.5 + 8. * ruido(h * 3.4 + 40.) + 2.6 * ruido(h * 28. + 4.) + .9 * ruido(h * 120. + 9.);
  alto *= mix(1., .16, smoothstep(.2, -.8, h.y));
  vec3 fr = mix(vec3(.06, .075, .05), vec3(.42, .37, .32), smoothstep(.5, .62, ruido(h * 5. + 11.))) * (.65 + .7 * ruido(vec2(az * .8, el * .8)));
  c = mix(c, fr, smoothstep(alto + .9, alto - .9, el));
  return c;
}
vec3 entorno(vec3 p, vec3 w) {
  if (w.y > -.004) return cielo(normalize(vec3(w.x, max(w.y, 0.), w.z)));
  vec3 g = p + w * (p.y / -w.y);
  float d = length(g.xz);
  vec3 c = vec3(.30, .295, .285) * (.9 + .2 * nube(g.xz * .0012));
  c = mix(c, vec3(.52, .51, .49), smoothstep(3400., 3500., g.z) * smoothstep(4700., 4600., g.z));      // vereda
  c = mix(c, vec3(.16, .16, .165), smoothstep(4700., 4800., g.z));
  c *= mix(.22, 1., smoothstep(-200., 1100., g.z + max(abs(g.x) - 900., 0.)));   // la sombra del propio auto
  return mix(c, vec3(.36, .36, .355), smoothstep(1e4, 6e4, d));
}

vec2 aUV(vec2 q) { return (q - uCampo.xy) / uCampo.z / vec2(textureSize(uZ, 0)); }
float alt(vec2 q) { vec2 u = aUV(q); if (u != clamp(u, 0., 1.)) return -1e5; return texture(uZ, u).x; }
vec3 dato(vec2 q) { return texelFetch(uId, clamp(ivec2((q - uCampo.xy) / uCampo.z), ivec2(0), textureSize(uId, 0) - 1), 0).xyz; }
vec4 norma(vec2 q) { vec4 n = texture(uN, aUV(q)); return vec4(normalize(n.xyz), n.w); }

vec3 coseno(vec3 n) { float a = azar() * 2. * PI, u = azar() * 2. - 1.; return normalize(n + .9995 * vec3(sqrt(1. - u * u) * vec2(cos(a), sin(a)), u)); }
vec3 cono(vec3 d, float c) { float z = mix(c, 1., azar()), a = azar() * 2. * PI, s = sqrt(1. - z * z); vec3 u = normalize(cross(abs(d.y) < .9 ? vec3(0, 1, 0) : vec3(1, 0, 0), d)); return d * z + s * (u * cos(a) + cross(d, u) * sin(a)); }
// Lóbulo rugoso barato alrededor del reflejo.
vec3 rugoso(vec3 r, float a, vec3 n) { float t = azar() * 2. * PI, k = a * sqrt(-2. * log(max(azar(), 1e-5))); vec3 u = normalize(cross(abs(r.y) < .9 ? vec3(0, 1, 0) : vec3(1, 0, 0), r)); vec3 w = normalize(r + k * (u * cos(t) + cross(r, u) * sin(t))); return dot(w, n) < 0. ? reflect(w, n) : w; }
float fres(float c, float f0) { return f0 + (1. - f0) * pow(clamp(1. - c, 0., 1.), 5.); }

// Rayo que sale de la piel: pasos crecientes sobre el campo de alturas.
bool choca(vec3 p, vec3 w, out vec3 h) {
  float t = .9 + .7 * azar(), ta = 0.;
  for (int i = 0; i < 36; i++) {
    h = p + w * t;
    if (h.z > 90. || h.y < 0. || abs(h.x) > 1000. || h.y > 1700.) return false;
    float z = alt(h.xy);
    if (h.z < z && (h.z > z - 420. || z < -5e3)) {
      for (int k = 0; k < 4; k++) { float m = (ta + t) * .5; h = p + w * m; if (h.z < alt(h.xy)) t = m; else ta = m; }
      h = p + w * ta; return alt(h.xy) > -5e3;
    }
    ta = t; t = t * 1.24 + .4;
  }
  return false;
}
vec3 albedo(int id) {
  if (id == M_PINTURA) return vec3(.38); if (id == M_PLASTICO) return vec3(.035); if (id == M_PLACA) return vec3(.8);
  if (id == M_FARO || id == M_FRENO || id == M_REFLECTOR) return vec3(.2, .01, .01); if (id == M_SATIN) return vec3(.12); return vec3(.015);
}
float sol(vec3 p, vec3 n) { vec3 s = cono(SOL, SOL_COS), h; float c = dot(n, s); return c <= 0. || choca(p + n * .6, s, h) ? 0. : c * SOL_E; }
vec3 luz(vec3 p, vec3 w, bool seguir) {
  vec3 h; if (!choca(p, w, h)) return entorno(p, w);
  vec3 n = norma(h.xy).xyz; int id = int(dato(h.xy).x);
  vec3 q = h + n * .6, a = albedo(id), w2 = coseno(n), h2;
  vec3 L = choca(q, w2, h2) ? vec3(.06) : entorno(q, w2);
  vec3 c = a * (L + sol(q, n));
  if (seguir && (id == M_PINTURA || id == M_VIDRIO || id == M_NEGRO || id == M_FARO)) { vec3 r = reflect(w, n); if (!choca(q, r, h2)) c += fres(dot(r, n), .04) * entorno(q, r); }
  return c;
}

// Lo que se ve al otro lado del parabrisas, fuera de foco: calle, árboles y cielo.
vec3 frente(vec3 p) {
  float h = (p.y - PB.x + PB.y) / PB.y * .51, b = .42 + .16 * ruido(vec2(p.x * .006, 3.)) + .05 * ruido(vec2(p.x * .03, 8.));
  vec3 c = mix(vec3(.2, .2, .195), vec3(.1, .12, .085), smoothstep(b - .3, b - .16, h));
  return mix(c, vec3(.92, .97, 1.02), smoothstep(b - .06, b + .09, h)) * .8;
}
// Cabina: caja con ventanas y asientos. Devuelve lo que llega al ojo por la luneta.
vec3 cabina(vec3 p, vec3 w) {
  vec3 peso = vec3(1.), L = vec3(0.);
  for (int b = 0; b < 6; b++) {
    vec3 iw = 1. / w;
    float tx = ((w.x > 0. ? CAB_X : -CAB_X) - p.x) * iw.x, ty = ((w.y > 0. ? CAB_Y1 : CAB_Y0) - p.y) * iw.y, tz = ((w.z > 0. ? 400. : CAB_Z0) - p.z) * iw.z;
    float T = min(min(tx, ty), tz), t = 1.; bool obj = false;
    for (int i = 0; i < 56 && t < T; i++) { float d = interior(p + w * t); if (d < .6) { obj = true; break; } t += d; }
    vec3 n, a;
    if (obj) { p += w * t; vec2 e = vec2(1., 0.); n = normalize(vec3(interior(p + e.xyy) - interior(p - e.xyy), interior(p + e.yxy) - interior(p - e.yxy), interior(p + e.yyx) - interior(p - e.yyx))); a = vec3(.032, .032, .034); }
    else {
      p += w * T;
      if (T == tz) { if (w.z > 0.) { if (luneta(p.xy) < -50.) return L + peso * .6 * entorno(p, w); n = vec3(0, 0, -1); a = vec3(.08); } else { if (parabrisas(p)) return L + peso * frente(p); n = vec3(0, 0, 1); a = vec3(.05); } }
      else if (T == tx) { if (ventanaLado(p)) return L + peso * .6 * entorno(p, w); n = vec3(-sign(w.x), 0, 0); a = vec3(.1); }
      else { n = vec3(0, -sign(w.y), 0); a = w.y > 0. ? vec3(.3, .295, .28) : vec3(.03); }
      // por encima de la luneta inclinada, la piel cierra el techo
    }
    peso *= a; p += n * 1.5; w = coseno(n);
    if (b > 1) { float s = min(1., max(peso.x, peso.y) * 8.); if (azar() > s) break; peso /= s; }
  }
  return L;
}

vec3 colorFaro(vec3 p, vec3 rd, vec3 n, int id) {
  vec3 t = refract(rd, n, 1. / 1.5); t /= max(-t.z, .2);
  vec2 q1 = p.xy + t.xy * 9., q2 = p.xy + t.xy * 36.;
  float d1 = norma(q1).w, d2 = norma(q2).w;
  vec3 tinte = vec3(.50, .010, .014);
  if (id == M_FRENO) { float c = .5 + .5 * cos(q1.x * 2. * PI / 22.); return vec3(.2, .006, .008) + vec3(.22, .01, .012) * c * smoothstep(0., -5., d1); }
  if (id == M_REFLECTOR) { vec2 c = fract(vec2(p.x + p.y * .58, p.y * 1.16) / 9.) - .5; return vec3(.3, .008, .012) * (.55 + .9 * smoothstep(.5, .1, length(c))); }
  // guía de luz que sigue el contorno
  float g = guia(q1, d1), barra = smoothstep(3.9, 2.3, g);
  vec3 L = vec3(0.);
  // fondo: reflector facetado, rojo, hundido
  float cx = sin(q2.x * 2. * PI / 8.5), cy = fract((q2.y - q2.x * sign(q2.x) * .04) / 19.) - .5;
  vec3 nf = normalize(vec3(cx * .5, cy * .9 + .1, 1.)), r = reflect(normalize(t), nf);
  float hondo = smoothstep(2., -20., d2);
  L = tinte * (.06 + .46 * cielo(normalize(vec3(r.x, abs(r.y) + .02, abs(r.z))))) * mix(.1, .8, hondo);
  // costilla horizontal que parte la lámpara en dos
  float co = smoothstep(7., 4.5, nervio(q1)) * smoothstep(-16., -22., d1);
  L = mix(L, vec3(.035, .004, .005), co);
  // reversa: un tramo de mica transparente
  float rv = smoothstep(2., 0., caja(vec2(abs(q2.x) - REVERSA.x, q2.y - REVERSA.y), REVERSA.zw, 5.));
  L = mix(L, vec3(.12) + .55 * cielo(normalize(vec3(r.x, abs(r.y) + .05, abs(r.z)))), rv * (1. - barra));
  L = mix(L, vec3(.82, .045, .04), barra);
  L += vec3(.10, .002, .003) * exp(-g * g / 90.);
  return L;
}

bool tapaAuto(vec3 p, vec3 w) {       // volumen simple del auto, para la sombra del piso
  vec3 c = vec3(0, 640, -2200), b = vec3(850, 380, 2130), iw = 1. / w;
  vec3 t0 = (c - b - p) * iw, t1 = (c + b - p) * iw, a = min(t0, t1), z = max(t0, t1);
  if (max(a.x, max(a.y, a.z)) < min(z.x, min(z.y, z.z)) && min(z.x, min(z.y, z.z)) > 0.) return true;
  for (int i = 0; i < 4; i++) {
    vec3 o = vec3(i % 2 == 0 ? RUEDA.x : -RUEDA.x, RUEDA.y, i < 2 ? RUEDA.z : RUEDA.z - 2650.);
    vec3 d = p - o; float A = dot(w.yz, w.yz), B = dot(d.yz, w.yz), C = dot(d.yz, d.yz) - RUEDA.y * RUEDA.y, D = B * B - A * C;   // cilindro
    if (D < 0.) continue;
    D = sqrt(D); float x0 = (-RUEDA.w + 8. - d.x) * iw.x, x1 = (RUEDA.w - 8. - d.x) * iw.x;
    if (max(min(x0, x1), (-B - D) / A) < min(max(x0, x1), (-B + D) / A) && (-B + D) / A > 0.) return true;
  }
  return false;
}
float llanta(vec3 p) {
  p.x = abs(p.x) - RUEDA.x; p.y -= RUEDA.y; p.z -= RUEDA.z;
  float ra = length(p.yz), d = caja(vec2(p.x, ra - RUEDA.y * .75), vec2(RUEDA.w, RUEDA.y * .25), 30.);
  if (d > 12.) return d;
  float an = atan(p.y, p.z) * RUEDA.y, g = min(abs(abs(p.x) - 22.), abs(abs(p.x) - 68.));
  float s = abs(fract((an + abs(p.x) * .45) / 31.) - .5) * 31.;
  float surco = max(smoothstep(6.5, 4., g), smoothstep(2.6, 1.4, s) * step(26., abs(p.x)));
  return d + 5. * surco * smoothstep(-20., -4., ra - RUEDA.y);
}

void main() {
  sem = uint(gl_FragCoord.x) * 1973u + uint(gl_FragCoord.y) * 9277u + uCuadro * 26699u; azar(); sem ^= uCuadro * 1664525u; azar();
  o0 = o1 = o2 = o3 = o4 = vec4(0.);
  vec2 j = vec2(azar() + azar(), azar() + azar()) * .75 - .25;          // filtro de carpa angosto
  vec2 px = floor(gl_FragCoord.xy) + j;
  vec3 ro = uCam, rd = normalize(vec3(uVista.x + px.x * uVista.z, uVista.y + px.y * uVista.z, 0.) - uCam);
  // Primario: avanza en z hasta cruzar la piel.
  float z0 = 100., z1 = Z_FONDO, za = z0; bool dio = false; vec3 p = vec3(0.);
  for (int i = 1; i <= PASOS; i++) {
    float z = mix(z0, z1, float(i) / float(PASOS)); p = ro + rd * ((z - ro.z) / rd.z);
    if (z < alt(p.xy)) {
      float zb = z;
      for (int k = 0; k < 14; k++) { float m = (za + zb) * .5; p = ro + rd * ((m - ro.z) / rd.z); if (m < alt(p.xy)) zb = m; else za = m; }
      p = ro + rd * ((zb - ro.z) / rd.z); dio = true; break;
    }
    za = z;
  }
  if (dio && int(dato(p.xy).x) != M_NADA) {
    vec3 da = dato(p.xy); int id = int(da.x); vec4 nn = norma(p.xy); vec3 n = nn.xyz; float aux = nn.w;
    if (dot(n, rd) > -.02) n = normalize(n - rd * (dot(n, rd) + .03));
    float c = -dot(n, rd); vec3 q = p + n * .7, r = reflect(rd, n);
    vec3 Ld = luz(q, coseno(n), false) + sol(q, n);
    if (id == M_PINTURA || id == M_VIDRIO || id == M_PLASTICO) {
      bool pint = id == M_PINTURA;
      float F = min(fres(c, .042), .34);      // tope: que el techo claro no se funda con el fondo
      vec3 esp = F * luz(q, rugoso(r, pint ? .004 : .07, n), true);
      vec3 perla = .007 * luz(q, rugoso(r, .42, n), false);
      o0 = vec4(dot(Ld, vec3(.3, .55, .15)) * (1. - F), 1., pint ? 1. : 0., da.z);
      o1.rgb = pint ? esp + perla : esp * .7;
    }
    if (id == M_VIDRIO) {
      float F = fres(c, .042); F = 2. * F / (1. + F);
      vec3 refl = F * luz(q, r, true);
      float ry = (p.y - p.x * p.x * CURVA_HILO) * ESTIRA;
      // serigrafía: banda negra y puntos que se van achicando
      vec2 g = vec2(p.x, p.y * ESTIRA) / 5.2; g.x += .5 * mod(floor(g.y), 2.); float pt = length(fract(g) - .5), dentro = -aux - MARCO;
      bool negro = dentro < 0. || (dentro < 17. && pt < .52 * (1. - dentro / 17.));
      vec3 T = vec3(0.);
      if (!negro) {
        vec3 w = normalize(rd + (refract(rd, n, 1. / 1.5) - rd) * .04);
        T = cabina(p - n * 6., w);
        float hilo = abs(fract(ry / PASO_HILO) - .5) * PASO_HILO;     // desempañador
        if (hilo < .75 && dentro > 22.) T = mix(T, .11 * Ld, .55);
      } else T = Ld * .006;
      o2 = vec4(refl + T * vec3(.70, .76, .72), 1.); o3.rgb = refl + T * vec3(.075, .078, .082);
      o0.w = smoothstep(-4., 2., dentro);
      return;
    }
    if (id == M_PINTURA) return;
    vec3 C; float F = fres(c, .042);
    if (id == M_PLASTICO) { float gr = ruido(p.xy * .9); C = vec3(.026, .027, .029) * Ld * (.9 + .2 * gr) + fres(c, .035) * .55 * luz(q, rugoso(r, .28, n), false); }
    else if (id == M_SATIN) C = vec3(.15, .153, .16) * Ld + .07 * luz(q, rugoso(r, .22, n), false);
    else if (id == M_NEGRO) C = vec3(.008) * Ld + F * luz(q, rugoso(r, .01, n), true);
    else if (id == M_LIMPIA) C = vec3(.016) * Ld + F * .8 * luz(q, rugoso(r, .2, n), false);
    else if (id == M_PLACA) C = aux > 0. ? vec3(.25) * Ld + .3 * luz(q, rugoso(r, .15, n), false) : vec3(.80, .80, .79) * Ld + F * .7 * luz(q, rugoso(r, .12, n), false);
    else C = colorFaro(p, rd, n, id) * (.35 + .65 * min(dot(Ld, vec3(.33)), 1.4)) + F * (id == M_FRENO ? .4 : 1.) * luz(q, r, true);
    bool fijo = id == M_LIMPIA || id == M_PLACA || id == M_FARO || id == M_FRENO || id == M_REFLECTOR;
    if (fijo) { o4.rgb = C; o1.w = 1.; } else { o2 = vec4(C, 1.); o3.rgb = C; }
    return;
  }
  // Por debajo: llantas, bajos y piso.
  float t = 7600., tp = rd.y < 0. ? -ro.y / rd.y : 1e6; bool goma = false;
  if (p.y < 900. || rd.y < 0.) for (int i = 0; i < 90 && t < 11000.; i++) { float d = llanta(ro + rd * t); if (d < .4) { goma = true; break; } t += d * .8; }
  if (goma && t < tp) {
    p = ro + rd * t; vec2 e = vec2(.8, 0.);
    vec3 n = normalize(vec3(llanta(p + e.xyy) - llanta(p - e.xyy), llanta(p + e.yxy) - llanta(p - e.yxy), llanta(p + e.yyx) - llanta(p - e.yyx)));
    vec3 w = coseno(n); p += n;
    // el paso de rueda y el parachoques le tapan casi todo el cielo
    float ve = w.z > .05 && (p + w * ((0. - p.z) / w.z)).y < 270. ? 1. : w.x * sign(p.x) > .55 && abs(p.x) > 850. ? .6 : .06;
    vec3 C = vec3(.045) * entorno(p, w) * ve + .012 * ve;
    o2 = vec4(C, 1.); o3.rgb = C; return;
  }
  // bajos del auto: negro mate
  float tb = (-160. - ro.z) / rd.z; vec3 b = ro + rd * tb;
  if (abs(b.x) < 800. && b.y > ALTO_PISO && b.y < 700. || caja(vec2(b.x + 330., b.y - ALTO_PISO), vec2(170., 26.), 24.) < 0.) { o2 = vec4(vec3(.004), 1.); o3.rgb = vec3(.004); return; }
  o4.w = 1.;
  if (tp < 1e5) {
    vec3 g = ro + rd * tp; vec3 w = coseno(vec3(0, 1, 0)), s = cono(SOL, SOL_COS); g.y = .5;
    float a = .62 * (tapaAuto(g, w) ? 1. : 0.) + .38 * (tapaAuto(g, s) ? 1. : 0.);
    a = max(a, smoothstep(-900., -1400., g.z) * smoothstep(900., 840., abs(g.x)));
    o3.w = a * .88 * smoothstep(0., 95., px.y * uVista.z) * mix(smoothstep(-2600., -500., g.z) * smoothstep(0., -250., abs(uVista.x + px.x * uVista.z) + uVista.x), 1., smoothstep(900., 780., abs(g.x)));
  }
}
