// Lo común de las superficies del grupo (escenas/superficie-*.html): ruido, la luz del cuarto y pintar un shader a un lienzo.
// Cada capa es un pase de un fragment shader sobre un triángulo que cubre todo; `uModo` elige qué capa sale.
export const comun = /* glsl */ `
uniform vec2 uPx; uniform float uK; uniform int uModo;
out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ruido(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * ruido(p); p = p * 2.03 + 17.0; a *= 0.5; } return s; }
// ruido que se repite cada \`per\` (para la baldosa)
float ruidoP(vec2 p, vec2 per) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  #define H(q) hash(mod(q, per))
  return mix(mix(H(i), H(i + vec2(1, 0)), f.x), mix(H(i + vec2(0, 1)), H(i + vec2(1, 1)), f.x), f.y); }
const vec3 LUZ = normalize(vec3(-0.9, -1.1, 1.55));   // de arriba a la izquierda (y crece hacia abajo, z sale del cuadro)
`;


/** Pinta `frag` (con lo común delante) en un lienzo 2D de w × h px, a k px por mm. */
export function pintar(frag, w, h, k, modo) {
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const gl = c.getContext('webgl2', { premultipliedAlpha: false, preserveDrawingBuffer: true, antialias: false });
  const pr = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, 'void main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0,1);}'], [gl.FRAGMENT_SHADER, comun + frag]]) {
    const sh = gl.createShader(t); gl.shaderSource(sh, `#version 300 es\nprecision highp float;\n${s}`); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
    gl.attachShader(pr, sh);
  }
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.uniform2f(gl.getUniformLocation(pr, 'uPx'), w, h);
  gl.uniform1f(gl.getUniformLocation(pr, 'uK'), k);
  gl.uniform1i(gl.getUniformLocation(pr, 'uModo'), modo);
  gl.viewport(0, 0, w, h); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.finish();
  // a un 2D normal: así sale el webp con su alfa tal cual
  const out = Object.assign(document.createElement('canvas'), { width: w, height: h });
  out.getContext('2d').drawImage(c, 0, 0);
  return out;
}

