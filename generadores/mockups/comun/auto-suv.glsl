// SUV compacta: 1800 × 1610 mm.
const float ALTO_PISO = 232., Z_FONDO = -900., ESTIRA = 1.12;   // bajos, hasta dónde busca el primario, largo real del vidrio por mm de alto
const vec3 W_CUERPO[10] = vec3[10](vec3(200, 800, 1), vec3(330, 842, 40), vec3(530, 878, 50), vec3(790, 900, 45), vec3(930, 888, 30), vec3(1010, 862, 22), vec3(1075, 800, 20), vec3(1200, 640, 20), FIN, FIN);
const vec3 Z_CUERPO[10] = vec3[10](vec3(200, -62, 1), vec3(650, -12, 30), vec3(700, -14, 20), vec3(868, -22, 7), vec3(912, 4, 5), vec3(1000, -8, 22), vec3(1066, -40, 14), vec3(1090, -110, 10), vec3(1200, -640, 10), FIN);
const vec3 Z_PARA[10] = vec3[10](vec3(200, -70, 1), vec3(292, 4, 14), vec3(400, 34, 16), vec3(500, 50, 8), vec3(606, 55, 8), vec3(652, 44, 10), vec3(900, 8, 20), FIN, FIN, FIN);
const vec3 W_CABINA[10] = vec3[10](vec3(1000, 812, 1), vec3(1100, 783, 40), vec3(1300, 716, 60), vec3(1500, 652, 50), vec3(1640, 600, 20), FIN, FIN, FIN, FIN, FIN);
const vec3 Z_CABINA[10] = vec3[10](vec3(900, -190, 1), vec3(1058, -44, 14), vec3(1300, -152, 90), vec3(1520, -268, 60), vec3(1640, -340, 20), FIN, FIN, FIN, FIN, FIN);
const vec3 X_PORTON[10] = vec3[10](vec3(600, 590, 1), vec3(700, 612, 25), vec3(860, 655, 40), vec3(990, 690, 30), vec3(1100, 690, 40), vec3(1520, 628, 20), FIN, FIN, FIN, FIN);
const vec2 FARO[6] = vec2[6](vec2(350, 951), vec2(1100, 1000), vec2(1100, 868), vec2(760, 868), vec2(640, 884), vec2(520, 937));

float faro(vec2 q) {
  q.x = abs(q.x);
  float d = poligono(q, FARO) - 2.;
  return smin(d, abs(q.y - 951.) - 13., 26.);
}
float guia(vec2 q, float d) { return abs(d + 13.); }
float nervio(vec2 q) { return abs(q.y - 925. - abs(q.x) * .012); }
float luneta(vec2 q) {
  float x = abs(q.x), y = q.y - x * x * 3.6e-5;
  float lado = (x - mix(628., 566., (y - 1080.) / 430.)) * .99;
  float d = smax(lado, max(1082. - y, y - 1530.), 70.);
  return d;
}
float fuera(float xa, float W, float n, float p, float D) { float e = pow(xa / W, n); return e >= 1. ? 1e5 : D * (1. - pow(1. - e, 1. / p)); }

float zCuerpo(vec2 q) {
  float xa = abs(q.x), y = q.y + 1.7e-5 * q.x * q.x;
  return perfil(y, Z_CUERPO) - q.x * q.x / 7600. - fuera(xa, perfil(q.y, W_CUERPO), 3.6, 2.3, 430.);
}
#define TOPE(xa) (651. + 225. * suave(586., 690., xa))
float zPara(vec2 q) {
  float xa = abs(q.x), y = q.y + 1.7e-5 * q.x * q.x;
  float tope = TOPE(xa);
  float z = perfil(min(y, 690.), Z_PARA) - q.x * q.x / 7600. - fuera(xa, perfil(q.y, W_CUERPO) + 2., 3.6, 2.3, 430.);
  z = mix(z, zCuerpo(q) + 9., suave(575., 790., xa) * suave(525., 750., y));
  return z - 190. * suave(-3., 7., y - tope);
}
float zLuneta(vec2 q) {
  float xa = abs(q.x), e = pow(xa / perfil(q.y, W_CABINA), 4.2) + pow(max(q.y - 1400., 0.) / 212., 3.2);
  if (e >= 1.) return -1e5;
  return perfil(q.y, Z_CABINA) - q.x * q.x / 6800. - 330. * (1. - pow(1. - e, 1. / 2.3));
}
float zAleron(vec2 q) {
  float xa = abs(q.x), y = q.y, e = pow(xa / 604., 5.) + pow(max(y - 1490., 0.) / 112., 3.2);
  if (e >= 1.) return -1e5;
  float borde = 1513. - 2.4e-5 * xa * xa - 62. * suave(480., 606., xa);
  float z = -158. - .22 * (y - 1510.) - q.x * q.x / 6000. - 150. * (1. - pow(1. - e, 1. / 2.4));
  z += 9. * (1. - suave(-2., 5., y - borde - 40.));
  return y < borde ? -1e5 : z - 14. * exp(-(y - borde) / 4.);
}

Piel piel(vec2 q) {
  float x = q.x, y = q.y, xa = abs(x);
  Piel r = Piel(-1e5, M_NADA, 0., 0.);
  float inferior = 250. + 30. * suave(420., 860., xa);
  float cuerpo = y > inferior ? zCuerpo(q) : -1e5, cab = zLuneta(q);
  float z = y > 950. ? smax(cuerpo, cab, 16.) : cuerpo;
  if (z > -3e3) { r.z = z; r.id = M_PINTURA; }

  // Luneta: vidrio pegado, un pelo hundido, con su junta.
  float dl = luneta(q);
  if (dl < 6. && r.id > 0) {
    r.z = mix(r.z, cab - 3., suave(8., -4., dl)) + junta(dl, 5.);
    if (dl < 0.) { r.id = M_VIDRIO; r.aux = dl; }
  }
  // Portón: la junta que lo separa del costado.
  float xs = perfil(y, X_PORTON), dp = (xa - xs) * .985;
  if (y > 872. && y < 1540. && r.id == M_PINTURA) r.z += junta(dp, 4.5);
  else if (y > 640. && y <= 872. && r.id == M_PINTURA) {
    float tp = (TOPE(xa + .5) - TOPE(xa - .5)), dt = (y - TOPE(xa)) / sqrt(1. + tp * tp);   // junta con el parachoques
    r.z += 2.2 * junta(dt - 3.5, 7.) * suave(800., 700., xa);
  }

  // Nicho de la placa.
  float dn = caja(vec2(x, y - 766.), vec2(292. + (y - 766.) * .16, 92.), 22.);
  if (r.id == M_PINTURA) {
    float base = -62. - x * x / 14000.;
    r.z = mix(r.z, min(r.z, base), suave(5., -9., dn));
  }
  // Moldura negra sobre la placa, con el tirador.
  float dm = caja(vec2(x, y - 852.), vec2(262., 9.), 6.);
  if (dm < 0.) { r.z += 16. * suave(0., -5., dm); r.id = M_NEGRO; }
  // Placa en blanco.
  float dpl = caja(vec2(x, y - 757.), vec2(168., 77.), 9.);
  if (dpl < 3.) { r.z = -48. + 1.6 * suave(-4.5, -7., dpl) - 1.2 * suave(-7., -9.5, dpl) - 7. * suave(-1.5, 3., dpl); r.id = dpl < 0. ? M_PLACA : M_NEGRO; r.aux = dpl;
    vec2 t = vec2(xa - 105., y - 815.); float dt = length(t); if (dt < 6.) { r.z += 2.5 * sqrt(max(1. - dt * dt / 36., 0.)); r.aux = 5.; } }

  // Faros y barra de luz.
  float df = faro(q);
  if (r.id == M_PINTURA && y > 850. && y < 1020.) {
    r.z += 3. * suave(4., -8., df) + junta(df, 4.);
    if (df < 0.) { r.id = M_FARO; r.aux = df; if (xa > 455.) r.z += junta(dp, 3.5) * .45; }
  }

  // Parachoques.
  if (y > inferior && y < 900.) {
    float zp = zPara(q);
    if (zp > r.z && zp > -3e3) {
      r.z = zp; r.id = M_PINTURA; r.aux = 0.;
      float corte = 492. + 64. * suave(520., 760., xa);       // pintura arriba, plástico abajo
      if (y < corte + 3.) r.z += junta(y - corte, 4.);
      if (y < corte) {
        r.id = M_PLASTICO;
        r.z -= 7.;
        // Reflectores
        float dr = caja(vec2(xa - 655. - (y - 440.) * .5, y - 440.), vec2(88., 13.), 6.);
        r.z += junta(dr, 4.) * .5 - 16. * suave(16., 4., dr) ;
        if (dr < 0.) { r.id = M_REFLECTOR; r.z += 9.; r.aux = dr; }
        // Hueco central y difusor
        float dd = caja(vec2(x, y - 318.), vec2(400. + (y - 318.) * .7, 52.), 24.);
        if (dd < 0.) { r.z -= 46. * suave(0., -16., dd); r.id = M_SATIN;
          float al = min(min(abs(xa - 110.), abs(xa - 235.)), abs(xa - 350.)); r.z += 42. * suave(8., 3.5, al) * suave(0., -20., dd); }
        else r.z += junta(dd, 4.) * .4;
        // Línea de estilo en el plástico
        r.z -= 9. * suave(398., 388., y) * suave(-4., 20., dd);
      }
      // sensores y tapa del gancho de remolque
      if (y < corte) { float ds = min(length(vec2(xa - 215., y - 468.)), length(vec2(xa - 500., y - 474.))); if (ds < 14.) r.z += junta(ds - 10.5, 2.5) * .35; }
      else r.z += junta(caja(vec2(x - 452., y - 575.), vec2(33., 33.), 9.), 2.2) * .5;
      if (xa < 600. && y > 500. && y < 636.) r.zona = 1.;
    }
  }

  // Alerón con la tercera luz de freno.
  float za = zAleron(q);
  if (za > -3e3) {
    r.z = za; r.id = M_PINTURA; r.aux = 0.;
    float d3 = caja(vec2(x, y - 1533.), vec2(165., 8.), 6.);
    r.z += junta(d3, 3.) * .6;
    if (d3 < 0.) { r.id = M_FRENO; r.aux = d3; }
  }

  // Limpiaparabrisas: pivote, brazo y escobilla.
  vec2 piv = vec2(34., 1096.), pun = vec2(-205., 1142.);
  float lz = zLuneta(vec2(x, max(y, 1060.)));
  float da = tramo(q, piv, pun), largo = clamp(dot(q - piv, pun - piv) / dot(pun - piv, pun - piv), 0., 1.);
  float ga = mix(15., 6.5, suave(0., .75, largo));
  float de = tramo(q, vec2(-395., 1139.), vec2(8., 1136.)), dc = length(q - piv);
  if (de < 5.5) { r.z = lz + 13. + 6. * sqrt(max(1. - de * de / 31., 0.)); r.id = M_LIMPIA; }
  if (da < ga) { r.z = max(r.id == M_LIMPIA ? r.z : -1e5, lz + 20. + 11. * pow(max(1. - da * da / ga / ga, 0.), .4)); r.id = M_LIMPIA; }
  if (dc < 25.) { r.z = max(r.id == M_LIMPIA ? r.z : -1e5, lz + 22. + 16. * pow(max(1. - dc * dc / 625., 0.), .35)); r.id = M_LIMPIA; }

  if (r.id == M_NADA) {
    // Antena de aleta y espejos, muy atrás: solo asoman.
    float f = max(abs(x) - 9. * pow(clamp((1672. - y) / 70., 0., 1.), .7) - 3., y - 1668.);
    if (f < 0. && y > 1560.) return Piel(-560. - x * x * .9, M_NEGRO, 0., 0.);
    vec2 m = vec2(xa - 772., y - 1150. - (xa - 772.) * .12); float dm2 = caja(m, vec2(62., 45.) , 30.);
    if (dm2 < 0.) return Piel(-840. - 60. * pow(clamp(1. + dm2 / 30., 0., 1.), 3.), m.y < -12. ? M_PLASTICO : M_PINTURA, 0., 0.);
  }
  return r;
}

// Interior: lo que se adivina por la luneta.
const float CURVA_HILO = 3.6e-5;
#define PASOS 100
const vec2 PB = vec2(1250., 200.);   // parabrisas: centro y medio alto
const float CAB_X = 700., CAB_Y0 = 985., CAB_Y1 = 1525., CAB_Z0 = -3150.;
float bloque(vec3 p, vec3 b, float r) { vec3 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - r; }
float interior(vec3 p) {
  float xa = abs(p.x);
  float d = bloque(p - vec3(0, 900, -930), vec3(640, 190, 80), 50.);                         // respaldo trasero
  d = min(d, bloque(vec3(xa - 400., p.y - 1150. + (xa - 400.) * (xa - 400.) * .0012, p.z + 940.), vec3(112, 62, 45), 42.));        // apoyacabezas traseros
  d = min(d, bloque(vec3(p.x, p.y - 1130., p.z + 940.), vec3(105, 45, 40), 36.));
  d = min(d, bloque(vec3(xa - 375., p.y - 930., p.z + 1900.), vec3(215, 246, 70), 60.));       // asientos delanteros
  d = min(d, bloque(vec3((xa - 375.) * (1. + (1262. - p.y) * .0012), p.y - 1262. + (xa - 375.) * (xa - 375.) * .0014, p.z + 1890.), vec3(112, 68, 42), 40.) * .85);
  d = min(d, bloque(p - vec3(0, 980, -2850), vec3(700, 95, 200), 60.));                        // tablero
  d = min(d, bloque(p - vec3(0, 1405, -2480), vec3(120, 33, 12), 12.));                        // retrovisor
  return d;
}
bool ventanaLado(vec3 p) { return p.y > 1075. && p.y < 1440. && (p.z > -1850. && p.z < -1000. || p.z > -2750. && p.z < -1990.); }
bool parabrisas(vec3 p) { return caja(vec2(abs(p.x) + (p.y - PB.x) * .42, p.y - PB.x), vec2(620., PB.y), 60.) < 0.; }
const vec4 RUEDA = vec4(758., 345., -800., 106.);
const vec4 REVERSA = vec4(640., 903., 46., 11.);  // x, radio, z, medio ancho
