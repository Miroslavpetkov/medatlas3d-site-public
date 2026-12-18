import{V as _,p as U,a as O,a3 as L,a4 as I,g as E,a5 as X,a6 as W,a7 as C,a8 as Y}from"./three-gl_49KUY.js";import{B as N}from"./tissueKinds-i-aYgvh6.js";const V={myocardium:"muscle",muscle:"muscle",artery:"vessel",vein:"vessel",wall:"vessel",tendon:"fibrous",nerve:"fibrous",fat:"fat",bone:"bone",cartilage:"smooth",meniscus:"fibrous",lung:"lung",airway:"smooth",sclera:"smooth",cornea:"smooth",lens:"smooth",vitreous:"smooth",iris:"organ",retina:"organ",vessel:"vessel",fibrous:"fibrous",organ:"organ",brain:"brain",smooth:"smooth",enamel:"enamel"},D={muscle:{detail:.3,bump:.4,rough:.52,coat:.55,coatRough:.28,tiles:7},fat:{detail:.3,bump:.6,rough:.42,coat:.6,coatRough:.22,tiles:9},vessel:{detail:.14,bump:.12,rough:.4,coat:.65,coatRough:.2,tiles:5},fibrous:{detail:.28,bump:.35,rough:.48,coat:.45,coatRough:.3,tiles:8},bone:{detail:.32,bump:.45,rough:.62,coat:.12,coatRough:.45,tiles:6},organ:{detail:.3,bump:.3,rough:.42,coat:.6,coatRough:.22,tiles:5},lung:{detail:.3,bump:.45,rough:.55,coat:.4,coatRough:.3,tiles:9},brain:{detail:.26,bump:.3,rough:.5,coat:.45,coatRough:.28,tiles:6},smooth:{detail:.08,bump:.08,rough:.35,coat:.7,coatRough:.18,tiles:4},enamel:{detail:.06,bump:.1,rough:.28,coat:1,coatRough:.06,tiles:10}},Z=13145919;function S(u,t,o){let e=u*374761393+t*668265263+o*982451653|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function j(u,t,o,e){const s=Math.floor(u),a=Math.floor(t),m=u-s,r=t-a,i=m*m*(3-2*m),c=r*r*(3-2*r),l=x=>(x%o+o)%o,f=S(l(s),l(a),e),h=S(l(s+1),l(a),e),g=S(l(s),l(a+1),e),b=S(l(s+1),l(a+1),e);return f+(h-f)*i+(g-f)*c+(f-h-g+b)*i*c}function y(u,t,o,e,s){let a=0,m=.5,r=0,i=o;for(let c=0;c<e;c++)a+=m*j(u*i,t*i,i,s+c*17),r+=m,m*=.5,i*=2;return a/r}function A(u,t,o,e){const s=u*o,a=t*o,m=Math.floor(s),r=Math.floor(a);let i=9,c=9;for(let l=-1;l<=1;l++)for(let f=-1;f<=1;f++){const h=m+f,g=r+l,b=(h%o+o)%o,x=(g%o+o)%o,v=h+.15+.7*S(b,x,e),M=g+.15+.7*S(b,x,e+1),F=Math.hypot(v-s,M-a);F<i?(c=i,i=F):F<c&&(c=F)}return[i,c]}function q(u,t,o){switch(u){case"muscle":{const e=y(t,o,3,3,11)-.5,s=(t+o)*.5+e*.08,a=.5+.5*Math.sin(s*Math.PI*2*64+(y(t,o,24,3,5)-.5)*9),m=y(t,o,32,3,7),r=y(t,o,4,4,3);return[a*.3*m+m*.45+r*.25,.8+r*.3+m*.08]}case"fat":{const e=t+(y(t,o,4,3,25)-.5)*.08,s=o+(y(t,o,4,3,27)-.5)*.08,[a,m]=A(e,s,9,21),[r]=A(t,o,23,29),i=Math.min(1,(m-a)*2.5),c=Math.max(0,1-a*1.1),l=y(t,o,16,3,23);return[Math.sqrt(c)*.5*i+(1-r)*.25+l*.25,.8+i*.12+l*.2]}case"vessel":{const e=y(t,o,6,4,31),s=.5+.5*Math.sin((o+(y(t,o,3,2,33)-.5)*.4)*Math.PI*2*9);return[e*.8+s*.2*e,.9+e*.16]}case"bone":{const[e]=A(t,o,40,51),s=Math.max(0,1-e*3.2),a=y(t*.3,o*3,10,3,53),m=y(t,o,3,4,55);return[.6-s*.35+a*.25+m*.15,.86+m*.2+a*.06-s*.1]}case"organ":{const[e,s]=A(t,o,22,61),a=Math.min(1,(s-e)*4),m=y(t,o,4,4,63);return[m*.6+a*.25+y(t,o,24,2,65)*.15,.82+m*.26+a*.06]}case"lung":{const[e,s]=A(t,o,34,71),a=Math.min(1,(s-e)*3),[m,r]=A(t,o,8,73),i=Math.min(1,(r-m)*6),c=y(t,o,5,4,75),l=y(t,o,48,2,77)>.72?1:0;return[a*.55+c*.3+i*.15,.78+a*.12+c*.2+i*.06-l*.18]}case"brain":{const e=y(t,o,8,4,81),s=Math.abs(y(t,o,5,3,83)-.5)<.012?1:0;return[e*.8+y(t,o,32,2,85)*.2,.9+e*.14-s*.22]}case"smooth":{const e=y(t,o,4,3,91);return[e,.94+e*.08]}case"enamel":{const e=.5+.5*Math.sin((o+(y(t,o,3,2,95)-.5)*.08)*Math.PI*2*24),s=y(t,o,6,3,97);return[e*.5+s*.5,.95+s*.06]}case"fibrous":{const e=y(t,o,3,3,41)-.5,s=y(t*.25+e*.1,o*4,8,3,43),a=y(t,o,20,2,47);return[s*.75+a*.25,.86+s*.2]}}}const R=new Map;function B(u,t){const o=`${u}:${t}`,e=R.get(o);if(e)return e;const{D:s,N:a}=k(u,t),m=i=>{const c=new L(i,t,t,I);return c.wrapS=c.wrapT=E,c.magFilter=X,c.minFilter=W,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c},r={detail:m(s),normal:m(a)};return R.set(o,r),r}const $=new Map;function k(u,t){const o=`${u}:${t}`,e=$.get(o);if(e)return e;const s=new Float32Array(t*t),a=new Uint8Array(t*t*4);for(let l=0;l<t;l++)for(let f=0;f<t;f++){const[h,g]=q(u,f/t,l/t),b=l*t+f;s[b]=h;const x=Math.max(0,Math.min(255,Math.round(g*160)));a[b*4]=x,a[b*4+1]=x,a[b*4+2]=x,a[b*4+3]=Math.round(Math.max(0,Math.min(1,h))*255)}const m=new Uint8Array(t*t*4),r=(l,f)=>s[(f+t)%t*t+(l+t)%t],i=t/64;for(let l=0;l<t;l++)for(let f=0;f<t;f++){const h=(r(f+1,l)-r(f-1,l))*i,g=(r(f,l+1)-r(f,l-1))*i,b=Math.hypot(h,g,1),x=(l*t+f)*4;m[x]=Math.round((-h/b*.5+.5)*255),m[x+1]=Math.round((-g/b*.5+.5)*255),m[x+2]=Math.round((1/b*.5+.5)*255),m[x+3]=255}const c={D:a,N:m};return $.set(o,c),c}async function G(u){const t=N.length+1,o=new Uint8Array(u*u*4*t),e=new Uint8Array(u*u*4*t),s=u*u*4;for(let r=0;r<u*u;r++)o.set([100,100,100,128],r*4),e.set([128,128,255,255],r*4);for(let r=0;r<N.length;r++){await new Promise(c=>setTimeout(c,0));const i=k(N[r],u);o.set(i.D,s*(r+1)),e.set(i.N,s*(r+1))}const a=r=>{const i=new Y(r,u,u,t);return i.format=I,i.wrapS=i.wrapT=E,i.magFilter=X,i.minFilter=W,i.generateMipmaps=!0,i.needsUpdate=!0,i},m=[new C(1,0,0,.52),...N.map(r=>new C(D[r].tiles/.15,D[r].detail,D[r].bump,D[r].rough))];return{detail:a(o),normal:a(e),params:m}}function H(u,t){const o=D[t.kind],e=B(t.kind,t.size),s=t.fat?B("fat",t.size):null;u.roughness=o.rough;const a=u;a.isMeshPhysicalMaterial&&(a.clearcoat=o.coat,a.clearcoatRoughness=o.coatRough);const m={tDetail:{value:e.detail},tBump:{value:e.normal},tFatD:{value:(s==null?void 0:s.detail)??e.detail},tFatN:{value:(s==null?void 0:s.normal)??e.normal},uTri:{value:o.tiles/Math.max(1e-6,t.organSize)},uDetail:{value:o.detail},uBump:{value:t.bump?o.bump:0},uFatCol:{value:new O(Z)},uFatBump:{value:t.bump?D.fat.bump:0}},r=(t.fat?`#define TISSUE_FAT
`:"")+(t.rest?`#define TISSUE_REST
`:"");u.customProgramCacheKey=()=>`tissue-${t.kind}-${t.fat?1:0}-${t.bump?1:0}-${t.rest?1:0}`,u.onBeforeCompile=i=>{Object.assign(i.uniforms,m),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
${r}varying vec3 vTriP;
varying vec3 vTriN;
attribute float aCav;
varying float vCav;
#ifdef TISSUE_FAT
attribute float aFat;
varying float vFat;
#endif
#ifdef TISSUE_REST
attribute vec3 aRest;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef TISSUE_REST
vTriP = aRest;
#else
vTriP = position;
#endif
vTriN = normal;
vCav = aCav;
#ifdef TISSUE_FAT
vFat = aFat;
#endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
${r}varying vec3 vTriP;
varying vec3 vTriN;
varying float vCav;
#ifdef TISSUE_FAT
varying float vFat;
uniform sampler2D tFatD;
uniform sampler2D tFatN;
uniform vec3 uFatCol;
uniform float uFatBump;
#endif
uniform mat3 normalMatrix;
uniform sampler2D tDetail;
uniform sampler2D tBump;
uniform float uTri;
uniform float uDetail;
uniform float uBump;
vec3 triW(vec3 n) {
  vec3 w = pow(abs(n), vec3(4.0));
  return w / (w.x + w.y + w.z + 1e-5);
}
vec4 triSample(sampler2D t, vec3 p, vec3 w) {
  return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z;
}
// Whiteout-blended triplanar normal, in the mesh's own space.
vec3 triNormal(sampler2D t, vec3 p, vec3 n, vec3 w, float s) {
  vec3 tx = texture2D(t, p.zy).xyz * 2.0 - 1.0;
  vec3 ty = texture2D(t, p.xz).xyz * 2.0 - 1.0;
  vec3 tz = texture2D(t, p.xy).xyz * 2.0 - 1.0;
  tx.xy *= s; ty.xy *= s; tz.xy *= s;
  tx = vec3(tx.xy + n.zy, abs(tx.z) * n.x);
  ty = vec3(ty.xy + n.xz, abs(ty.z) * n.y);
  tz = vec3(tz.xy + n.xy, abs(tz.z) * n.z);
  return normalize(tx.zyx * w.x + ty.xzy * w.y + tz.xyz * w.z);
}`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 triN0 = normalize(vTriN);
vec3 triWt = triW(triN0);
vec3 triP = vTriP * uTri;
vec4 triD = triSample(tDetail, triP, triWt);
diffuseColor.rgb *= mix(1.0, triD.r * 1.6, uDetail);
// Furrows: darker and deeper in colour (pow raises the saturation); ridges a touch paler.
{
  float cv = clamp(vCav, -1.0, 1.0);
  vec3 deep = pow(max(diffuseColor.rgb, vec3(0.0)), vec3(1.7)) * 0.8;
  diffuseColor.rgb = mix(diffuseColor.rgb, deep, max(cv, 0.0) * 0.9 + (1.0 - triD.a) * 0.18);
  diffuseColor.rgb *= 1.0 + max(-cv, 0.0) * 0.12;
}
float triFat = 0.0;
#ifdef TISSUE_FAT
vec4 fatD = triSample(tFatD, triP * 1.7, triWt);
triFat = smoothstep(0.3, 0.75, vFat + (fatD.a - 0.5) * 0.5);
diffuseColor.rgb = mix(diffuseColor.rgb, uFatCol * mix(1.0, fatD.r * 1.6, 0.35), triFat);
#endif`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (0.5 - triD.a) * 0.25 - triFat * 0.1, 0.05, 1.0);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{
  vec3 triNo = triNormal(tBump, triP, triN0, triWt, uBump);
  #ifdef TISSUE_FAT
  vec3 fatNo = triNormal(tFatN, triP * 1.7, triN0, triWt, uFatBump);
  triNo = normalize(mix(triNo, fatNo, triFat));
  #endif
  normal = normalize(normalMatrix * triNo) * faceDirection;
}`)},u.needsUpdate=!0}function P(u,t,o,e){const s=u.getAttribute("position"),a=e,m=new Map,r=[];for(const c of t)for(let l=0;l<c.length;l+=3){const f=`${Math.floor(c[l]/a)},${Math.floor(c[l+1]/a)},${Math.floor(c[l+2]/a)}`;let h=m.get(f);h||m.set(f,h=[]),h.push(r.length),r.push(c[l],c[l+1],c[l+2])}const i=new Float32Array(s.count);for(let c=0;c<s.count;c++){const l=s.getX(c),f=s.getY(c),h=s.getZ(c),g=Math.floor(l/a),b=Math.floor(f/a),x=Math.floor(h/a);let v=e*e;for(let F=-1;F<=1;F++)for(let n=-1;n<=1;n++)for(let p=-1;p<=1;p++){const d=m.get(`${g+F},${b+n},${x+p}`);if(d)for(const w of d){const T=(r[w]-l)**2+(r[w+1]-f)**2+(r[w+2]-h)**2;T<v&&(v=T)}}const M=Math.sqrt(v);i[c]=M<=o?1:M>=e?0:1-(M-o)/(e-o)}return i}function J(u){const t=u.getAttribute("position"),o=u.getAttribute("normal");if(!o)return;const e=t.count;u.computeBoundingBox();const s=1e4/(u.boundingBox.getSize(new _).length()||1),a=new Int32Array(e),m=new Map;for(let n=0;n<e;n++){const p=`${Math.round(t.getX(n)*s)},${Math.round(t.getY(n)*s)},${Math.round(t.getZ(n)*s)}`;let d=m.get(p);d===void 0&&m.set(p,d=m.size),a[n]=d}const r=m.size,i=new Float32Array(r*3),c=new Float32Array(r*3);for(let n=0;n<e;n++){const p=a[n]*3;i[p]=t.getX(n),i[p+1]=t.getY(n),i[p+2]=t.getZ(n),c[p]+=o.getX(n),c[p+1]+=o.getY(n),c[p+2]+=o.getZ(n)}const l=new Float32Array(r*3),f=new Float32Array(r),h=new Float32Array(r),g=u.index,b=g?g.count:e,x=(n,p)=>{const d=i[p*3]-i[n*3],w=i[p*3+1]-i[n*3+1],T=i[p*3+2]-i[n*3+2];l[n*3]+=d,l[n*3+1]+=w,l[n*3+2]+=T,f[n]++,h[n]+=Math.hypot(d,w,T)};for(let n=0;n+2<b;n+=3){const p=a[g?g.getX(n):n],d=a[g?g.getX(n+1):n+1],w=a[g?g.getX(n+2):n+2];x(p,d),x(d,p),x(d,w),x(w,d),x(w,p),x(p,w)}let v=new Float32Array(r);for(let n=0;n<r;n++){if(!f[n])continue;const p=Math.hypot(c[n*3],c[n*3+1],c[n*3+2])||1,d=(l[n*3]*c[n*3]+l[n*3+1]*c[n*3+1]+l[n*3+2]*c[n*3+2])/p/f[n];v[n]=d/(h[n]/f[n]||1)}const M=Array.from({length:r},()=>[]);for(let n=0;n+2<b;n+=3){const p=a[g?g.getX(n):n],d=a[g?g.getX(n+1):n+1],w=a[g?g.getX(n+2):n+2];M[p].push(d,w),M[d].push(w,p),M[w].push(p,d)}for(let n=0;n<2;n++){const p=new Float32Array(r);for(let d=0;d<r;d++){let w=v[d]*2;for(const T of M[d])w+=v[T];p[d]=w/(M[d].length+2)}v=p}const F=new Float32Array(e);for(let n=0;n<e;n++)F[n]=Math.max(-1,Math.min(1,v[a[n]]*4));u.setAttribute("aCav",new U(F,1))}function Q(u,t,o,e,s){const a=P(u,t,e*.008,e*.032),m=P(u,o,e*.003,e*.012),r=u.getAttribute("position"),i=u.getAttribute("normal"),c=new Float32Array(r.count),l=new _,f=new _;for(let h=0;h<r.count;h++){l.fromBufferAttribute(r,h).sub(s).normalize(),f.fromBufferAttribute(i,h);const g=Math.min(1,Math.max(0,(f.dot(l)-.05)/.3));c[h]=Math.max(a[h],m[h]*.55)*g}u.setAttribute("aFat",new U(c,1))}export{V as T,H as a,J as c,Q as e,G as t};
