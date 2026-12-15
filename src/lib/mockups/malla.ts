// Deforma una imagen según una malla, con WebGL (un solo contexto para toda la página).

/** Grilla de `nx × ny` puntos en px, por filas, que cubre `domain` en unidades del producto. */
export interface Mesh { domain: [u0: number, v0: number, u1: number, v1: number]; grid: [nx: number, ny: number]; points: number[] }

const VERT = `attribute vec2 p; attribute vec2 t; uniform vec2 size; varying vec2 uv;
void main() { uv = t; gl_Position = vec4(p.x / size.x * 2. - 1., 1. - p.y / size.y * 2., 0., 1.); }`;
const FRAG = `precision highp float; uniform sampler2D img; varying vec2 uv;
void main() { if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) discard; gl_FragColor = texture2D(img, uv, -0.6); }`;

interface Engine { gl: WebGL2RenderingContext; size: WebGLUniformLocation; p: WebGLBuffer; t: WebGLBuffer }
let engine: Engine | undefined;

function start(): Engine {
  const gl = document.createElement('canvas').getContext('webgl2', { premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) throw new Error('sin WebGL 2');
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.bindAttribLocation(prog, 0, 'p');
  gl.bindAttribLocation(prog, 1, 't');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? 'shader');
  gl.useProgram(prog);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  return { gl, size: gl.getUniformLocation(prog, 'size')!, p: gl.createBuffer()!, t: gl.createBuffer()! };
}

/** Dibuja `img` en `out`. `uv` dice qué punto de la imagen (0–1) cae en cada punto de la malla; `scale`, px de malla → px de `out`. */
export function warp(img: HTMLCanvasElement, mesh: Mesh, uv: (u: number, v: number) => [number, number], scale: [number, number], out: HTMLCanvasElement) {
  // el navegador puede soltar el contexto (pestaña dormida, GPU ocupada): se arma otro
  if (!engine || engine.gl.isContextLost()) engine = start();
  const { gl, size, p, t } = engine, view = gl.canvas as HTMLCanvasElement;
  if (view.width !== out.width || view.height !== out.height) { view.width = out.width; view.height = out.height; }
  const [nx, ny] = mesh.grid, [u0, v0, u1, v1] = mesh.domain, at: number[] = [], tex: number[] = [];
  const corner = (i: number, j: number) => {
    const k = (j * nx + i) * 2;
    at.push(mesh.points[k] * scale[0], mesh.points[k + 1] * scale[1]);
    tex.push(...uv(u0 + ((u1 - u0) * i) / (nx - 1), v0 + ((v1 - v0) * j) / (ny - 1)));
  };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    corner(i, j); corner(i + 1, j); corner(i, j + 1);
    corner(i + 1, j); corner(i + 1, j + 1); corner(i, j + 1);
  }
  [[p, at], [t, tex]].forEach(([buf, data], i) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buf as WebGLBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data as number[]), gl.STREAM_DRAW);
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 2, gl.FLOAT, false, 0, 0);
  });
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.viewport(0, 0, out.width, out.height);
  gl.uniform2f(size, out.width, out.height);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.TRIANGLES, 0, at.length / 2);
  out.getContext('2d')!.drawImage(view, 0, 0);
  return out;
}
