// Pasada 1 (MODO 0): piel del auto a texturas. Pasada 2 (MODO 1): normales a partir de la altura.
uniform int uModo;
uniform sampler2D uZ, uId;
uniform vec4 uCampo;   // x0, y0, mm por texel
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
void main() {
  vec2 q = uCampo.xy + gl_FragCoord.xy * uCampo.z;
  if (uModo == 0) { Piel p = piel(q); o0 = vec4(p.z); o1 = vec4(float(p.id), p.aux, p.zona, 0.); return; }
  if (uModo == 2) { o0 = vec4(zLuneta(q)); o1 = vec4(zPara(q)); return; }
  ivec2 c = ivec2(gl_FragCoord.xy), M = textureSize(uZ, 0) - 1;
  float z0 = texelFetch(uZ, c, 0).x;
  vec2 g = vec2(0.); float w = 0.;
  for (int i = -2; i <= 2; i++) {           // derivada suavizada de 5 × 5
    float k = i == 0 ? 6. : abs(i) == 1 ? 4. : 1.;
    for (int e = 0; e < 2; e++) {
      ivec2 t = e == 0 ? ivec2(0, i) : ivec2(i, 0), u = e == 0 ? ivec2(1, 0) : ivec2(0, 1);
      float a = texelFetch(uZ, clamp(c + t + u, ivec2(0), M), 0).x, b = texelFetch(uZ, clamp(c + t - u, ivec2(0), M), 0).x;
      float z = texelFetch(uZ, clamp(c + t, ivec2(0), M), 0).x;
      if (a < -5e3 || b < -5e3 || z < -5e3) {   // en la silueta, la diferencia del lado que existe
        float s = a < -5e3 ? z - b : a - z; if (abs(s) > 5e3) continue; g[e] += k * s * 2.; } else g[e] += k * (a - b);
      if (e == 0) w += k;
    }
  }
  g /= max(w, 1.) * 2. * uCampo.z;
  o0 = vec4(normalize(vec3(-g, 1.)), texelFetch(uId, c, 0).y);
}
