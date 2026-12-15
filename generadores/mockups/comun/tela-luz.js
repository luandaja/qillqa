// Trazador de rayos (WebGL2) para la tela: BVH en texturas, luz de estudio, rebotes, y relieve de punto y costuras.
import { MEDIDAS } from './tela-molde.js';

// BVH por SAH con cajas de los hijos guardadas en el padre
function bvh(P, nT) {
  const c = new Float32Array(3 * nT), lo = new Float32Array(3 * nT), hi = new Float32Array(3 * nT), id = new Int32Array(nT);
  for (let t = 0; t < nT; t++) { id[t] = t; for (let k = 0; k < 3; k++) { const a = P[9 * t + k], b = P[9 * t + 3 + k], d = P[9 * t + 6 + k]; lo[3 * t + k] = Math.min(a, b, d); hi[3 * t + k] = Math.max(a, b, d); c[3 * t + k] = (lo[3 * t + k] + hi[3 * t + k]) / 2; } }
  const nodos = [], caja = (i, j) => { const b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (; i < j; i++) for (let k = 0; k < 3; k++) { b[k] = Math.min(b[k], lo[3 * id[i] + k]); b[k + 3] = Math.max(b[k + 3], hi[3 * id[i] + k]); } return b; };
  const sup = (b) => { const x = Math.max(0, b[3] - b[0]), y = Math.max(0, b[4] - b[1]), z = Math.max(0, b[5] - b[2]); return x * y + y * z + z * x; };
  const NB = 14;
  function partir(i, j) {
    let m0 = [1e9, 1e9, 1e9], m1 = [-1e9, -1e9, -1e9];
    for (let q = i; q < j; q++) for (let k = 0; k < 3; k++) { const v = c[3 * id[q] + k]; m0[k] = Math.min(m0[k], v); m1[k] = Math.max(m1[k], v); }
    let mejor = 1e18, eje = -1, corte = 0;
    for (let k = 0; k < 3; k++) {
      const L = m1[k] - m0[k]; if (L < 1e-6) continue;
      const cb = Array.from({ length: NB }, () => [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]), n = new Int32Array(NB);
      for (let q = i; q < j; q++) { const t = id[q], s = Math.min(NB - 1, ((c[3 * t + k] - m0[k]) / L * NB) | 0), b = cb[s]; n[s]++; for (let a = 0; a < 3; a++) { if (lo[3 * t + a] < b[a]) b[a] = lo[3 * t + a]; if (hi[3 * t + a] > b[a + 3]) b[a + 3] = hi[3 * t + a]; } }
      const une = (a, b) => [0, 1, 2].map((q) => Math.min(a[q], b[q])).concat([3, 4, 5].map((q) => Math.max(a[q], b[q])));
      const der = []; let ac = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], na = 0;
      for (let s = NB - 1; s > 0; s--) { ac = une(ac, cb[s]); na += n[s]; der[s] = sup(ac) * na; }
      ac = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; na = 0;
      for (let s = 0; s < NB - 1; s++) { ac = une(ac, cb[s]); na += n[s]; const co = sup(ac) * na + der[s + 1]; if (na && na < j - i && co < mejor) { mejor = co; eje = k; corte = m0[k] + (L * (s + 1)) / NB; } }
    }
    if (eje < 0) return (i + j) >> 1;
    let a = i, b = j - 1;
    while (a <= b) { if (c[3 * id[a] + eje] < corte) a++; else { const t = id[a]; id[a] = id[b]; id[b--] = t; } }
    return a > i && a < j ? a : (i + j) >> 1;
  }
  function hacer(i, j) {
    const me = nodos.length; nodos.push(null);
    const m = partir(i, j), hijos = [[i, m], [m, j]].map(([a, b]) => { const cj = caja(a, b); return b - a <= 3 ? [cj, a, b - a] : [cj, hacer(a, b), 0]; });
    nodos[me] = hijos; return me;
  }
  hacer(0, nT);
  const d = new Float32Array(nodos.length * 16);
  nodos.forEach((h, q) => h.forEach(([b, r, n], s) => d.set([b[0], b[1], b[2], r, b[3], b[4], b[5], n], q * 16 + s * 8)));
  return { d, id };
}

const VS = `#version 300 es
void main(){ vec2 p=vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position=vec4(p*2.-1.,0,1); }`;
const CAB = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`;
const TRAZA = `${CAB}
uniform sampler2D tN,tP,tM,tA; uniform vec2 uRes; uniform vec3 uCam; uniform float uEsc,uPared,uAlb; uniform int uS,uCara; uniform vec3 uL; uniform float uSolo;
uniform vec4 uMed; // largo, dobladillo, mangaLargo, rib
uniform vec4 uHom; // cuelloX, hombro x, hombro y, -
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; layout(location=2) out vec4 o2;
uvec3 pcg(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec2 az(int d){ uvec3 h=pcg(uvec3(gl_FragCoord.xy,uint(d))); vec2 b=vec2(h.xy)/4294967296.; return fract(b+float(uS)*vec2(.7548776662,.5698402910)); }
ivec2 tx(int i){ return ivec2(i%4095,i/4095); } ivec2 tn(int i){ return ivec2(i&4095,i>>12); }
float gT; int gI; vec2 gB;
void tri(int i, vec3 o, vec3 d){
  vec3 a=texelFetch(tP,tx(3*i),0).xyz, e1=texelFetch(tP,tx(3*i+1),0).xyz-a, e2=texelFetch(tP,tx(3*i+2),0).xyz-a, p=cross(d,e2);
  float det=dot(e1,p); if(abs(det)<1e-12) return; det=1./det; vec3 s=o-a; float u=dot(s,p)*det; if(u<0.||u>1.) return;
  vec3 q=cross(s,e1); float v=dot(d,q)*det; if(v<0.||u+v>1.) return; float t=dot(e2,q)*det; if(t>1e-4&&t<gT){ gT=t; gI=i; gB=vec2(u,v); }
}
float caja(vec3 a, vec3 b, vec3 o, vec3 r){ vec3 t0=(a-o)*r,t1=(b-o)*r,m=min(t0,t1),M=max(t0,t1); float n=max(max(m.x,m.y),max(m.z,0.)),f=min(min(M.x,M.y),min(M.z,gT)); return n<=f?n:1e9; }
bool rayo(vec3 o, vec3 d, float tm, bool alguno){
  gT=tm; gI=-1; vec3 r=1./(d+vec3(equal(d,vec3(0)))*1e-9); int pila[40]; int sp=0, n=0;
  for(int k=0;k<4000;k++){
    vec4 a0=texelFetch(tN,tn(4*n),0),a1=texelFetch(tN,tn(4*n+1),0),b0=texelFetch(tN,tn(4*n+2),0),b1=texelFetch(tN,tn(4*n+3),0);
    float ta=caja(a0.xyz,a1.xyz,o,r), tb=caja(b0.xyz,b1.xyz,o,r); int na=int(a0.w), nb=int(b0.w);
    if(ta<1e8&&a1.w>0.){ for(int i=0;i<int(a1.w);i++) tri(na+i,o,d); ta=1e9; }
    if(tb<1e8&&b1.w>0.){ for(int i=0;i<int(b1.w);i++) tri(nb+i,o,d); tb=1e9; }
    if(alguno&&gI>=0) return true;
    if(ta>1e8&&tb>1e8){ if(sp==0) break; n=pila[--sp]; }
    else if(ta<1e8&&tb<1e8){ if(ta<tb){ n=na; pila[sp++]=nb; } else { n=nb; pila[sp++]=na; } }
    else n=ta<tb?na:nb;
  }
  return gI>=0;
}
vec3 normalG(){ int i=3*gI; return normalize(texelFetch(tM,tx(i),0).xyz*(1.-gB.x-gB.y)+texelFetch(tM,tx(i+1),0).xyz*gB.x+texelFetch(tM,tx(i+2),0).xyz*gB.y); }
mat3 base(vec3 n){ float s=n.z>=0.?1.:-1.,a=-1./(s+n.z),b=n.x*n.y*a; return mat3(vec3(1.+s*n.x*n.x*a,s*b,-s*n.x),vec3(b,s+n.y*n.y*a,-n.y),n); }
vec3 disco(vec2 u,float r){ float a=6.2831853*u.x; r*=sqrt(u.y); return vec3(r*cos(a),r*sin(a),0); }
// estudio: techo claro, frente suave, costado derecho apagado
float cielo(vec3 d){ return .62+.42*d.y-.3*d.x+.12*max(d.z,0.); }
const float LLAVE=2.1;
vec3 haciaLuz(vec2 u){ return normalize(uL+base(uL)*disco(u,.24)); }
float llave(vec3 p, vec3 n, vec2 u){ vec3 l=haciaLuz(u); float c=dot(n,l); if(c<=0.) return 0.; return rayo(p+n*.02,l,400.,true)?0.:c; }

// ---- relieve ----
float h1(float x){ uvec3 h=pcg(uvec3(floatBitsToUint(x),7u,3u)); return float(h.x)/4294967296.; }
float h2(vec2 p){ uvec3 h=pcg(uvec3(floatBitsToUint(p.x),floatBitsToUint(p.y),11u)); return float(h.x)/4294967296.; }
float r1(float x){ float i=floor(x),f=x-i; f=f*f*(3.-2.*f); return mix(h1(i),h1(i+1.),f)-.5; }
float r2(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y)-.5; }
float ga(float x,float s){ return exp(-x*x/(s*s)); }
// puntada: surco con hilo encima; s a lo largo, d a través
float punt(float s,float d){ float f=abs(fract(s/.31)-.5); return -.030*ga(d,.085)+.034*ga(d,.04)*(1.-smoothstep(.30,.40,f)); }
float frunce(float s,float d,float a){ return a*exp(-abs(d)/.75)*(r1(s*1.15+d*.35)+.6*r1(s*2.3+9.-d*.5)); }
// at: u, v, distancia a la sisa, distancia al cuello; s: arco de la costura más cercana
float relieve(int pz, bool dentro, vec2 t, float da, float dn, float s, float sn){
  float h=0.;
  if(pz==3){
    float b=smoothstep(0.,.18,t.y); // canalé 1×1
    h+=.026*b*(abs(cos(3.14159*t.x/.25))-.5)+.003*r2(t*vec2(9,7));
    h-=.05*ga(t.y,.07);
    return h;
  }
  h+=.0032*abs(sin(3.14159*t.x/.17+.5*r2(t*1.3)))*(.75+r2(t*vec2(3.,4.)+9.))+.0030*r2(t*vec2(12,6))+.0030*r2(t*vec2(4.6,.55)+31.)+.0035*r2(t*vec2(3.1,2.6)+70.); // punto jersey: columnas finas
  float b=pz==2?t.y+uMed.z:t.y+uMed.x;                       // basta o puño con doble aguja
  if(!dentro){
    h+=.045*(1.-smoothstep(uMed.y-.02,uMed.y+.12,b));
    h+=punt(t.x,b-uMed.y+.12)+punt(t.x+.13,b-uMed.y+.72);
    h+=frunce(t.x,b-uMed.y+.4,.085)*smoothstep(.0,.4,b);
    h-=.02*ga(b,.07);
  }
  // sisa: costura hundida, margen hacia la manga
  h-=.050*ga(da,.11); h+=frunce(s,da,.055);
  if(pz==2) h+=.030*smoothstep(.02,.12,da)*(1.-smoothstep(.5,.75,da));
  if(pz<2){
    vec2 n=uHom.yz-vec2(uHom.x,0), p=vec2(abs(t.x),t.y)-vec2(uHom.x,0); float L=length(n); n/=L;
    float ds=abs(p.x*n.y-p.y*n.x); // hombro
    h-=.06*ga(ds,.065); h+=frunce(p.x,ds,.035)*step(-1.,dot(p,n));
    if(pz==1) h+=.025*smoothstep(.02,.1,ds)*(1.-smoothstep(.6,.8,ds))+punt(p.x,ds-.62);
    if(!dentro){ h+=.030*(1.-smoothstep(.8,.95,dn))*smoothstep(0.,.1,dn)+punt(sn,dn-.22)+punt(sn+.1,dn-.8); h+=frunce(sn,dn,.014); }
    else if(pz==1){ h+=.07*(1.-smoothstep(1.05,1.15,dn)); h+=punt(sn,dn-.98)+punt(sn,dn-.14)+.012*sin(sn*30.+dn*30.)*step(dn,1.1); } // cinta interior
    h-=.06*ga(dn,.06);
  }
  return h;
}
void main(){
  vec2 px=gl_FragCoord.xy-.5+az(0); px.y=uRes.y-px.y;
  vec3 q=vec3(uCam.x+(px.x-uRes.x*.5)/uEsc, uCam.y-(px.y-uRes.y*.5)/uEsc, 0.), d=normalize(q-uCam);
  o0=o1=o2=vec4(0);
  if(uSolo>.5){ // sombra en el piso: luz con prenda / sin prenda
    float t=(uPared-uCam.z)/d.z; vec3 p=uCam+d*t, n=vec3(0,0,1); float L=0.,L0=0.;
    vec3 l=haciaLuz(az(1)); L0+=LLAVE*l.z; if(!rayo(p+n*.01,l,400.,true)) L+=LLAVE*l.z;
    vec2 u=az(2); vec3 w=base(n)*vec3(disco(u,1.).xy,sqrt(1.-u.y)); float c=cielo(w); L0+=c; if(!rayo(p+n*.01,w,400.,false)) L+=c; else L+=.12;
    o0=vec4(L,L0,0,1); return;
  }
  if(!rayo(uCam,d,1000.,false)) return;
  int I=gI,i=3*I; vec2 B=gB; float t0=gT; vec3 p=uCam+d*t0, n=normalG(); vec4 P0=texelFetch(tP,tx(i),0);
  vec3 A=P0.xyz,E1=texelFetch(tP,tx(i+1),0).xyz-A,E2=texelFetch(tP,tx(i+2),0).xyz-A, ng=normalize(cross(E1,E2));
  if(dot(ng,d)>0.) ng=-ng; if(dot(n,ng)<0.) n=n-2.*dot(n,ng)*ng; n=normalize(n+ng*.02);
  if(dot(n,d)>-.02) n=normalize(n-d*(dot(n,d)+.04));
  int cod=int(P0.w+.5), pz=cod&3; bool dentro=(cod&4)!=0, canto=(cod&8)!=0;
  // luz
  vec3 o=p+ng*.015, nn=n; float E=0.,K=0.,T=1.,ao=0.,E0;
  { vec3 l=haciaLuz(az(1)); float c=max(dot(n,l),0.); if(c>0.&&!rayo(o,l,400.,true)) K=c; E=LLAVE*K; }
  for(int b=0;b<3;b++){
    vec2 u=az(2+2*b); vec3 w=base(nn)*vec3(disco(u,1.).xy,sqrt(1.-u.y));
    bool hit=rayo(o,w,400.,false);
    float tw=w.z<0.?(uPared-o.z)/w.z:1e9;
    if(!hit||tw<gT){ float c=tw<1e8?.95:cielo(w); E+=T*c; if(b==0) ao=1.; break; }
    if(b==0) ao=clamp(gT/14.,0.,1.);
    if(b==2) break;
    o=o+w*gT; vec3 m=normalG(); if(dot(m,w)>0.) m=-m; nn=m; o+=m*.02; T*=uAlb; E+=T*LLAVE*llave(o,m,az(3+2*b));
  }
  // relieve fino, aparte del ruido de la luz
  vec4 a0=texelFetch(tA,tx(i),0),a1=texelFetch(tA,tx(i+1),0)-a0,a2=texelFetch(tA,tx(i+2),0)-a0; float s0=texelFetch(tM,tx(i),0).w,s1=texelFetch(tM,tx(i+1),0).w-s0,s2=texelFetch(tM,tx(i+2),0).w-s0;
  vec4 a=a0+a1*B.x+a2*B.y; float s=s0+s1*B.x+s2*B.y; float D=a1.x*a2.y-a1.y*a2.x; D=abs(D)<1e-9?1e-9:D;
  vec4 au=(a1*a2.y-a2*a1.y)/D, av=(a2*a1.x-a1*a2.x)/D; float su=(s1*a2.y-s2*a1.y)/D, sv=(s2*a1.x-s1*a2.x)/D;
  vec3 Tu=normalize((E1*a2.y-E2*a1.y)/D), Tv=normalize((E2*a1.x-E1*a2.x)/D);
  const float e=.03; bool cu=a.w<3.&&pz<2; float n0=cu?s:a.x, nu=cu?su:1., nv=cu?sv:0.;
  float f0=relieve(pz,dentro,a.xy,a.z,a.w,s,n0), fu=relieve(pz,dentro,a.xy+vec2(e,0),a.z+au.z*e,a.w+au.w*e,s+su*e,n0+nu*e), fv=relieve(pz,dentro,a.xy+vec2(0,e),a.z+av.z*e,a.w+av.w*e,s+sv*e,n0+nv*e);
  vec2 g=vec2(fu-f0,fv-f0)/e; g/=max(1.,length(g)/1.2); 
  vec3 nb=canto?n:normalize(n-Tu*g.x-Tv*g.y); // el canto no tiene uv propias
  float luz0=LLAVE*max(dot(n,uL),0.)+cielo(n)*.9+.15, luz1=LLAVE*max(dot(nb,uL),0.)+cielo(nb)*.9+.15;
  float cav=1.; // surcos de costura
  if(pz==3) cav*=1.-.28*ga(a.y,.10)-.10*(1.-smoothstep(.1,.4,abs(cos(3.14159*a.x/.25))))*smoothstep(0.,.2,a.y);
  else { cav*=1.-.22*ga(a.z,.09); if(pz<2) cav*=1.-.26*ga(a.w,.09);
    if(!dentro){ float b=pz==2?a.y+uMed.z:a.y+uMed.x; cav*=1.-.10*ga(b-uMed.y+.12,.10)-.10*ga(b-uMed.y+.72,.10)-.12*ga(b-uMed.y-.14,.08); } }
  float det=clamp(luz1/luz0,.35,1.9)*cav;
  float fr=1.-max(dot(nb,-d),0.); // pelusa del algodón
  float pel=K*pow(max(dot(nb,normalize(uL-d)),0.),5.)*.6+ao*fr*fr*fr*.5*(0.6+.4*nb.y-.25*nb.x);
  float zona=(pz==uCara&&!dentro)?1.:0.;
  o0=vec4(E,K,pel,1); o1=vec4(n,t0); o2=vec4(det,zona,ao,pz==3?1.:0.);
}`;
// Filtro à-trous guiado por normal y profundidad: limpia la luz sin tocar el relieve
const FILTRO = `${CAB}
uniform sampler2D a0,a1; uniform int uP; layout(location=0) out vec4 o0;
void main(){ ivec2 c=ivec2(gl_FragCoord.xy); vec4 v=texelFetch(a0,c,0); vec4 g=texelFetch(a1,c,0); if(v.w<=0.){ o0=vec4(0); return; }
  vec3 s=vec3(0); float W=0.; ivec2 R=textureSize(a0,0); const float k[3]=float[3](.375,.25,.0625);
  for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ ivec2 q=c+ivec2(x,y)*uP; if(any(lessThan(q,ivec2(0)))||any(greaterThanEqual(q,R))) continue; vec4 u=texelFetch(a0,q,0), h=texelFetch(a1,q,0); if(u.w<=0.) continue;
    float w=k[abs(x)]*k[abs(y)]*pow(max(dot(normalize(g.xyz),normalize(h.xyz)),0.),90.)*exp(-abs(g.w-h.w)/(.10*float(uP)))*u.w; s+=u.xyz*w; W+=w; }
  o0=vec4(W>1e-6?s/W:v.xyz,v.w); }`;

export function telaTrazar(ma, { ancho, alto, escala, cam, pared, luz, muestras, albedo, cara }) {
  const cv = document.createElement('canvas'); cv.width = ancho; cv.height = alto;
  const gl = cv.getContext('webgl2', { antialias: false }); if (!gl.getExtension('EXT_color_buffer_float') || !gl.getExtension('EXT_float_blend')) throw new Error('sin texturas flotantes');
  const prog = (fs) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p; };
  const tex = (w, h, d) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, w, h, 0, gl.RGBA, gl.FLOAT, d); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST); return t; };
  const nT = ma.P.length / 9, { d, id } = bvh(ma.P, nT);
  const lleno = (w, n) => new Float32Array(w * Math.ceil(n / w) * 4), tP = lleno(4095, 3 * nT), tM = lleno(4095, 3 * nT), tA = lleno(4095, 3 * nT);
  for (let q = 0; q < nT; q++) { const t = id[q]; for (let k = 0; k < 3; k++) { const o = 4 * (3 * q + k); for (let c = 0; c < 3; c++) { tP[o + c] = ma.P[9 * t + 3 * k + c]; tM[o + c] = ma.N[9 * t + 3 * k + c]; } tP[o + 3] = k ? 0 : ma.cod[t]; tM[o + 3] = ma.S[3 * t + k]; for (let c = 0; c < 4; c++) tA[o + c] = ma.A[12 * t + 4 * k + c]; } }
  const nod = lleno(4096, d.length / 4); nod.set(d);
  const T = [tex(4096, nod.length / 16384, nod), tex(4095, tP.length / 16380, tP), tex(4095, tM.length / 16380, tM), tex(4095, tA.length / 16380, tA)];
  const fbo = (n) => { const f = gl.createFramebuffer(), t = Array.from({ length: n }, () => tex(ancho, alto, null)); gl.bindFramebuffer(gl.FRAMEBUFFER, f); t.forEach((x, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, x, 0)); gl.drawBuffers(t.map((_, i) => gl.COLOR_ATTACHMENT0 + i)); return { f, t }; };
  const unir = (p, n, t) => t.forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(gl.getUniformLocation(p, n[i]), i); });
  const leer = (b, i) => { const r = new Float32Array(4 * ancho * alto); gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); gl.readBuffer(gl.COLOR_ATTACHMENT0 + i); gl.readPixels(0, 0, ancho, alto, gl.RGBA, gl.FLOAT, r); return r; };
  gl.bindVertexArray(gl.createVertexArray()); gl.viewport(0, 0, ancho, alto);
  const p = prog(TRAZA), u = (n) => gl.getUniformLocation(p, n), M = MEDIDAS;
  function pasada(solo, n) {
    const b = fbo(3); gl.useProgram(p); unir(p, ['tN', 'tP', 'tM', 'tA'], T);
    gl.uniform2f(u('uRes'), ancho, alto); gl.uniform3f(u('uCam'), ...cam); gl.uniform1f(u('uEsc'), escala); gl.uniform1f(u('uPared'), pared); gl.uniform1f(u('uAlb'), albedo); gl.uniform1f(u('uSolo'), solo); gl.uniform1i(u('uCara'), cara);
    const l = Math.hypot(...luz); gl.uniform3f(u('uL'), ...luz.map((x) => x / l)); gl.uniform4f(u('uMed'), M.largo, M.dobladillo, M.mangaLargo, M.rib); gl.uniform4f(u('uHom'), M.cuelloX, ...M.hombro, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.enable(gl.SCISSOR_TEST);
    const L = 350, uno = new Float32Array(4);
    for (let s = 0; s < n; s++) { gl.uniform1i(u('uS'), s + 1); for (let y = 0; y < alto; y += L) for (let x = 0; x < ancho; x += L) { gl.scissor(x, y, L, L); gl.drawArrays(gl.TRIANGLES, 0, 3); } gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, uno); }
    gl.disable(gl.BLEND); gl.disable(gl.SCISSOR_TEST); return b;
  }
  const g = pasada(0, muestras), f = prog(FILTRO); let A = g.t[0]; const pp = [fbo(1), fbo(1)];
  // el filtro espera promedios: peso = cobertura
  const norm = prog(`${CAB} uniform sampler2D a0,a1; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; void main(){ ivec2 c=ivec2(gl_FragCoord.xy); vec4 a=texelFetch(a0,c,0),b=texelFetch(a1,c,0); float w=max(a.w,1e-6); o0=vec4(a.xyz/w,a.w/${muestras.toFixed(1)}); o1=b/w; }`);
  const bn = fbo(2); gl.useProgram(norm); unir(norm, ['a0', 'a1'], [g.t[0], g.t[1]]); gl.bindFramebuffer(gl.FRAMEBUFFER, bn.f); gl.drawArrays(gl.TRIANGLES, 0, 3); A = bn.t[0];
  let ult = bn; gl.useProgram(f);
  [1, 2, 4].forEach((q, i) => { ult = pp[i & 1]; unir(f, ['a0', 'a1'], [A, bn.t[1]]); gl.uniform1i(gl.getUniformLocation(f, 'uP'), q); gl.bindFramebuffer(gl.FRAMEBUFFER, ult.f); gl.drawArrays(gl.TRIANGLES, 0, 3); A = ult.t[0]; });
  const luzF = leer(ult, 0), det = leer(g, 2), crudo = leer(g, 0);
  const ps = pasada(1, Math.max(32, muestras >> 1)), sombra = leer(ps, 0);
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  // de abajo-arriba a arriba-abajo
  const R = { E: new Float32Array(ancho * alto), K: new Float32Array(ancho * alto), pel: new Float32Array(ancho * alto), cob: new Float32Array(ancho * alto), det: new Float32Array(ancho * alto), zona: new Float32Array(ancho * alto), ao: new Float32Array(ancho * alto), piso: new Float32Array(ancho * alto) };
  for (let y = 0; y < alto; y++) for (let x = 0; x < ancho; x++) {
    const i = y * ancho + x, j = 4 * ((alto - 1 - y) * ancho + x), w = crudo[j + 3];
    R.piso[i] = sombra[j] / sombra[j + 1]; R.cob[i] = w / muestras; if (!w) continue;
    R.E[i] = luzF[j]; R.K[i] = luzF[j + 1]; R.pel[i] = luzF[j + 2]; R.det[i] = det[j] / w; R.zona[i] = det[j + 1] / w; R.ao[i] = det[j + 2] / w;
  }
  return R;
}
