// Sedán compacto: 1820 × 1460 mm.
const float ALTO_PISO = 226., Z_FONDO = -2300., ESTIRA = 1.9;
const float CURVA_HILO = 3.2e-5;
#define PASOS 170
const vec3 W_CUERPO[10] = vec3[10](vec3(200, 800, 1), vec3(330, 856, 40), vec3(540, 890, 50), vec3(800, 910, 45), vec3(905, 903, 30), vec3(992, 868, 20), vec3(1052, 790, 14), vec3(1120, 660, 20), FIN, FIN);
const vec3 Z_CUERPO[10] = vec3[10](vec3(200, -62, 1), vec3(650, -18, 30), vec3(700, -20, 20), vec3(836, -30, 7), vec3(870, -6, 5), vec3(994, 6, 14), vec3(1030, 20, 5), vec3(1041, 6, 2), vec3(1066, -420, 3), vec3(1084, -1200, 1));
const vec3 Z_PARA[10] = vec3[10](vec3(200, -70, 1), vec3(286, 6, 14), vec3(400, 34, 16), vec3(480, 44, 10), vec3(604, 46, 8), vec3(646, 34, 10), vec3(900, 0, 20), FIN, FIN, FIN);
const vec3 W_CABINA[10] = vec3[10](vec3(960, 866, 1), vec3(1072, 782, 30), vec3(1230, 706, 50), vec3(1400, 634, 40), vec3(1500, 570, 20), FIN, FIN, FIN, FIN, FIN);
const vec3 Z_CABINA[10] = vec3[10](vec3(960, -900, 1), vec3(1058, -398, 4), vec3(1230, -660, 60), vec3(1404, -960, 12), vec3(1444, -1480, 12), vec3(1500, -3000, 10), FIN, FIN, FIN, FIN);
const vec3 X_PORTON[10] = vec3[10](vec3(600, 560, 1), vec3(700, 590, 25), vec3(880, 628, 40), vec3(970, 640, 30), vec3(1076, 652, 20), vec3(1300, 652, 20), FIN, FIN, FIN, FIN);
const vec2 FARO[6] = vec2[6](vec2(392, 970), vec2(1100, 1000), vec2(1100, 852), vec2(800, 850), vec2(560, 866), vec2(440, 910));

float faro(vec2 q) { q.x = abs(q.x); return poligono(q, FARO) - 7.; }
// Firma de luz: filo superior que baja por la punta y una segunda barra más corta.
float guia(vec2 q, float d) {
  float xa = abs(q.x), y2 = 908. + (xa - 500.) * .022;
  return min(max(abs(d + 15.), 928. + (xa - 500.) * .03 - q.y), max(abs(q.y - y2), (560. - xa) * .4));
}
float nervio(vec2 q) { return abs(q.y - 932. - (abs(q.x) - 500.) * .028); }
float luneta(vec2 q) {
  float x = abs(q.x), y = (q.y - x * x * CURVA_HILO - 1082.) * ESTIRA;
  float lado = (x - mix(632., 520., y / 620.)) * .985;
  return smax(lado, max(-y, (q.y + x * x * 4e-5 - 1408.) * ESTIRA), 110.);
}
float fuera(float xa, float W, float n, float p, float D) { float e = pow(xa / W, n); return e >= 1. ? 1e5 : D * (1. - pow(1. - e, 1. / p)); }

float zCuerpo(vec2 q) {
  float xa = abs(q.x), y = q.y + 3.2e-5 * q.x * q.x;
  return perfil(y, Z_CUERPO) - q.x * q.x / 7000. - fuera(xa, perfil(q.y, W_CUERPO), 3.5, 2.3, 450.);
}
#define TOPE(xa) (646. + 212. * suave(560., 668., xa))
float zPara(vec2 q) {
  float xa = abs(q.x), y = q.y + 1.7e-5 * q.x * q.x;
  float z = perfil(min(y, 690.), Z_PARA) - q.x * q.x / 7000. - fuera(xa, perfil(q.y, W_CUERPO) + 2., 3.5, 2.3, 450.);
  z = mix(z, zCuerpo(q) + 8., suave(550., 780., xa) * suave(515., 740., y));
  return z - 190. * suave(-3., 7., y - TOPE(xa));
}
float zLuneta(vec2 q) {
  float xa = abs(q.x), e = pow(xa / perfil(q.y, W_CABINA), 3.8) + pow(max(q.y - 1345., 0.) / 142., 3.6);
  if (e >= 1.) return -1e5;
  return perfil(q.y, Z_CABINA) - q.x * q.x / 4200. - 360. * (1. - pow(1. - e, 1. / 2.2));
}

Piel piel(vec2 q) {
  float x = q.x, y = q.y, xa = abs(x);
  Piel r = Piel(-1e5, M_NADA, 0., 0.);
  float inferior = 246. + 22. * suave(420., 860., xa);
  float cuerpo = y > inferior ? zCuerpo(q) : -1e5, cab = zLuneta(q);
  float z = y > 1015. ? smax(cuerpo, cab, 26.) : cuerpo;
  if (z > -4e3) { r.z = z; r.id = M_PINTURA; }

  // Luneta, con la tercera luz pegada por dentro, arriba.
  float dl = luneta(q);
  if (dl < 6. && r.id > 0 && cab > cuerpo - 30.) {
    r.z = mix(r.z, cab - 4., suave(8., -4., dl)) + junta(dl, 6.);
    if (dl < 0.) { r.id = M_VIDRIO; r.aux = dl; float d3 = caja(vec2(x, (y - 1396.) * ESTIRA), vec2(120., 9.), 6.); if (d3 < 0.) { r.id = M_FRENO; r.aux = d3; } }
  }
  // Tapa de la maletera.
  float xs = perfil(y, X_PORTON), dp = (xa - xs) * .985;
  if (y > 858. && cab < cuerpo - 40. && r.id == M_PINTURA) r.z += junta(dp, 4.5);
  else if (y > 630. && y <= 858. && r.id == M_PINTURA) {
    float tp = (TOPE(xa + .5) - TOPE(xa - .5)), dt = (y - TOPE(xa)) / sqrt(1. + tp * tp);
    r.z += 2.2 * junta(dt - 3.5, 7.) * suave(790., 690., xa);
  }

  // Nicho de la placa, con moldura brillante arriba.
  float dn = caja(vec2(x, y - 748.), vec2(272. + (y - 748.) * .2, 84.), 24.);
  if (r.id == M_PINTURA) r.z = mix(r.z, min(r.z, -66. - x * x / 14000.), suave(5., -9., dn));
  float dm = caja(vec2(x, y - 843. - xa * xa * 6e-5), vec2(372., 10.), 8.);
  if (dm < 4. && r.id == M_PINTURA) { r.z += junta(dm, 3.) * .4; if (dm < 0.) { r.z += 12. * suave(0., -7., dm); r.id = M_NEGRO; } }
  float dpl = caja(vec2(x, y - 744.), vec2(168., 77.), 9.);
  if (dpl < 3.) { r.z = -52. + 1.6 * suave(-4.5, -7., dpl) - 1.2 * suave(-7., -9.5, dpl) - 7. * suave(-1.5, 3., dpl); r.id = dpl < 0. ? M_PLACA : M_NEGRO; r.aux = dpl;
    float dt = length(vec2(xa - 105., y - 802.)); if (dt < 6.) { r.z += 2.5 * sqrt(max(1. - dt * dt / 36., 0.)); r.aux = 5.; } }

  // Faros.
  float df = faro(q);
  if (r.id == M_PINTURA && y > 830. && y < 1035.) {
    r.z += 3. * suave(4., -8., df) + junta(df, 4.);
    if (df < 0.) { r.id = M_FARO; r.aux = df; r.z += junta(dp, 3.5) * .45; }
  }

  // Parachoques: pintado casi entero, con inserto negro y salidas de escape.
  if (y > inferior && y < 900.) {
    float zp = zPara(q);
    if (zp > r.z && zp > -3e3) {
      r.z = zp; r.id = M_PINTURA; r.aux = 0.;
      float di = caja(vec2(x, y - 318.), vec2(600. - (y - 318.) * .75, 108.), 26.);
      r.z += junta(di, 4.);
      if (di < 0.) {
        r.id = M_PLASTICO; r.z -= 22. * suave(0., -18., di);
        float al = min(min(abs(xa - 70.), abs(xa - 190.)), abs(xa - 310.));
        r.z += 34. * suave(7., 3.5, al) * suave(352., 318., y);
        r.z -= 14. * suave(362., 352., y) * suave(0., -20., di);
        // escape rectangular con filo metálico
        float de = caja(vec2(xa - 458. + (y - 305.) * .25, y - 305.), vec2(74., 27.), 14.);
        r.z += 20. * suave(5., -2., de); if (de < 0.) r.id = M_SATIN;
        if (de < -7.) { r.id = M_NEGRO; r.z -= 75. * suave(-7., -11., de); }
      }
      // reflectores verticales en la esquina
      float dr = caja(vec2(xa - 742. - (y - 430.) * .1, y - 430.), vec2(52., 11.), 6.);
      r.z += junta(dr, 4.) * .5; if (dr < 0.) { r.id = M_REFLECTOR; r.aux = dr; }
      if (y > 440.) r.z += junta(caja(vec2(x - 470., y - 560.), vec2(33., 33.), 9.), 2.2) * .5;
      float ds = min(length(vec2(xa - 225., y - 462.)), length(vec2(xa - 600., y - 474.))); if (ds < 14.) r.z += junta(ds - 10.5, 2.2) * .35;
      if (xa < 600. && y > 492. && y < 632.) r.zona = 1.;
    }
  }

  if (r.id == M_NADA) {
    float f = max(abs(x) - 9. * pow(clamp((1474. - y) / 60., 0., 1.), .7) - 3., y - 1470.);
    if (f < 0. && y > 1380.) return Piel(-1500. - x * x * .9, M_NEGRO, 0., 0.);
    vec2 m = vec2(xa - 792., y - 1090. - (xa - 792.) * .12); float dm2 = caja(m, vec2(66., 44.), 30.);
    if (dm2 < 0. && y > 1030.) return Piel(-1140. - 60. * pow(clamp(1. + dm2 / 30., 0., 1.), 3.), m.y < -12. ? M_PLASTICO : M_PINTURA, 0., 0.);
  }
  return r;
}

// Interior: bandeja, apoyacabezas, asientos y tablero.
const vec4 REVERSA = vec4(640., 881., 52., 11.);
const vec2 PB = vec2(1212., 168.);
const float CAB_X = 690., CAB_Y0 = 1050., CAB_Y1 = 1440., CAB_Z0 = -3250.;
float bloque(vec3 p, vec3 b, float r) { vec3 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - r; }
float interior(vec3 p) {
  float xa = abs(p.x);
  float d = bloque(vec3(xa - 380., p.y - 1098. + (xa - 380.) * (xa - 380.) * .0012, p.z + 1060.), vec3(122, 66, 50), 44.);
  d = min(d, bloque(p - vec3(0, 1080, -1060), vec3(100, 40, 45), 34.));
  d = min(d, bloque(vec3(xa - 372., p.y - 890., p.z + 2050.), vec3(215, 246, 70), 60.));
  d = min(d, bloque(vec3((xa - 372.) * (1. + (1212. - p.y) * .0012), p.y - 1212. + (xa - 372.) * (xa - 372.) * .0014, p.z + 2040.), vec3(112, 66, 42), 40.) * .85);
  d = min(d, bloque(p - vec3(0, 970, -2950), vec3(700, 112, 200), 60.));
  d = min(d, bloque(p - vec3(0, 1352, -2560), vec3(115, 30, 12), 12.));
  return d;
}
bool ventanaLado(vec3 p) { return p.y > 1100. && p.y < 1370. && (p.z > -2000. && p.z < -1150. || p.z > -2850. && p.z < -2120.); }
bool parabrisas(vec3 p) { return caja(vec2(abs(p.x) + (p.y - PB.x) * .5, p.y - PB.x), vec2(620., PB.y), 60.) < 0.; }
const vec4 RUEDA = vec4(768., 326., -930., 104.);
