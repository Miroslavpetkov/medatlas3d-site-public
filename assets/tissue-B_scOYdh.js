import{R as it,_ as st}from"./main-D5tcG5a1.js";import{V as M,l as k,a as E,a6 as I,a7 as lt,a8 as G,g as Q,a9 as tt,aa as et,ab as ct}from"./three-Bp2Qfj2H.js";import{B as _}from"./tissueKinds-Bb6uLiA9.js";import{l as ut}from"./hq-level-CROAiA8v.js";import{t as ft,T as mt}from"./realOrgans-DtKqeTix.js";const Ct={myocardium:"muscle",muscle:"muscle",artery:"vessel",vein:"vessel",wall:"vessel",tendon:"fibrous",nerve:"nerve",fat:"fat",bone:"bone",cartilage:"smooth",meniscus:"fibrous",lung:"lung",airway:"airway",sclera:"smooth",cornea:"smooth",lens:"smooth",vitreous:"smooth",iris:"organ",retina:"organ",vessel:"vessel",fibrous:"fibrous",organ:"organ",brain:"brain",smooth:"smooth",enamel:"enamel",capsule:"capsule",gland:"gland",gut:"gut"},A={muscle:{detail:.3,bump:.4,rough:.52,coat:.55,coatRough:.28,tiles:7},fat:{detail:.3,bump:.6,rough:.42,coat:.6,coatRough:.22,tiles:9},vessel:{detail:.14,bump:.12,rough:.4,coat:.65,coatRough:.2,tiles:5},fibrous:{detail:.28,bump:.35,rough:.48,coat:.45,coatRough:.3,tiles:8},bone:{detail:.32,bump:.45,rough:.62,coat:.12,coatRough:.45,tiles:6},organ:{detail:.3,bump:.3,rough:.42,coat:.6,coatRough:.22,tiles:5},lung:{detail:.3,bump:.45,rough:.55,coat:.4,coatRough:.3,tiles:9},brain:{detail:.26,bump:.3,rough:.5,coat:.45,coatRough:.28,tiles:6},smooth:{detail:.08,bump:.08,rough:.35,coat:.7,coatRough:.18,tiles:4},enamel:{detail:.06,bump:.1,rough:.28,coat:1,coatRough:.06,tiles:10},airway:{detail:.22,bump:.55,rough:.4,coat:.6,coatRough:.2,tiles:8},capsule:{detail:.22,bump:.16,rough:.34,coat:.8,coatRough:.12,tiles:6},gland:{detail:.34,bump:.7,rough:.46,coat:.5,coatRough:.24,tiles:10},gut:{detail:.24,bump:.35,rough:.36,coat:.75,coatRough:.14,tiles:7},nerve:{detail:.3,bump:.45,rough:.38,coat:.7,coatRough:.16,tiles:14}},dt={lung:[.56,.54,.68,.75],airway:[1.02,.72,.72,.6],capsule:[.74,.66,.82,.55],gland:[1.16,1.06,.84,.6],gut:[1.08,1,.82,.3],brain:[.88,.88,.94,.5],nerve:[1.12,1.1,1.04,.6],vessel:[1.12,1.08,1.1,.35]},F={muscle:{sss:.6,wrap:.35,depth:.009,col:[1.6,.55,.45],vein:.35,veinCol:4856364,wet:.5},fat:{sss:.8,wrap:.45,depth:.014,col:[1.4,1,.55],vein:.55,veinCol:9054756,wet:.6},vessel:{sss:.4,wrap:.3,depth:.006,col:[1.5,.6,.55],vein:.2,veinCol:5904934,wet:.6},fibrous:{sss:.3,wrap:.2,depth:.003,col:[1.3,1.05,.9],vein:.1,veinCol:9058874,wet:.35},bone:{sss:.12,wrap:.12,depth:.0025,col:[1.3,1.05,.8],vein:0,veinCol:9064512,wet:0},organ:{sss:.5,wrap:.32,depth:.01,col:[1.6,.6,.5],vein:.32,veinCol:4856362,wet:.6},lung:{sss:.65,wrap:.42,depth:.012,col:[1.5,.8,.78],vein:.4,veinCol:5909062,wet:.45},brain:{sss:.32,wrap:.24,depth:.004,col:[1.25,.9,.84],vein:.9,veinCol:8000544,wet:.5},smooth:{sss:.65,wrap:.4,depth:.01,col:[1,1.08,1.2],vein:0,veinCol:9067114,wet:.7},enamel:{sss:.3,wrap:.2,depth:.004,col:[1.2,1.1,.95],vein:0,veinCol:9075296,wet:0},airway:{sss:.55,wrap:.35,depth:.006,col:[1.3,.8,.75],vein:.3,veinCol:9054774,wet:.6},capsule:{sss:.45,wrap:.3,depth:.01,col:[1.6,.6,.5],vein:.22,veinCol:3806240,wet:.75},gland:{sss:.55,wrap:.36,depth:.008,col:[1.45,.85,.6],vein:.3,veinCol:8006186,wet:.55},gut:{sss:.6,wrap:.4,depth:.006,col:[1.5,.75,.65],vein:.65,veinCol:6951974,wet:.7},nerve:{sss:.45,wrap:.3,depth:.004,col:[1.3,1.1,.8],vein:.25,veinCol:10103338,wet:.5}},ot=.012;function pt(){const e=typeof location<"u"?new URLSearchParams(location.search).get("live"):null;if(e==="0"||e==="1"||e==="2")return["off","on","wet"][+e];const o=it();return o==="low"?"off":o==="high"?"wet":typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820||(ut()??3)<3?"on":"wet"}const nt={value:0};function _t(e){nt.value=e%1e3}function Ft(e){if(e.getAttribute("aThick"))return;const o=e.getAttribute("position"),r=e.index?e.index.array:Array.from({length:o.count},(s,u)=>u);e.setAttribute("aThick",new k(ft(o.array,r,mt),1))}const ht=13145919,K=new Map;let C,gt=0;const D=new Map;function vt(){if(C!==void 0)return C;try{C=typeof Worker>"u"?null:new Worker(new URL(""+new URL("tissueWorker-BJnOzTm5.js",import.meta.url).href,import.meta.url),{type:"module"})}catch{C=null}return C&&(C.onmessage=e=>{var o;(o=D.get(e.data.id))==null||o({D:e.data.D,N:e.data.N}),D.delete(e.data.id)},C.onerror=()=>{C=null;for(const e of D.values())e(null);D.clear()}),C}const j=(e,o)=>st(()=>import("./tissuePixels-Dekz28Q_.js"),[],import.meta.url).then(r=>r.drawTissue(e,o));function at(e,o){const r=`${e}:${o}`;let s=K.get(r);if(!s){const u=vt();s=u?new Promise(i=>{const m=++gt;D.set(m,i),u.postMessage({id:m,kind:e,size:o})}).then(i=>i??j(e,o)):j(e,o),K.set(r,s)}return s}const J=new Set;function It(e){return J.add(e),()=>J.delete(e)}function R(e,o){const r=new Uint8Array(e*e*4);return new Uint32Array(r.buffer).fill(new Uint32Array(new Uint8Array(o?[128,128,255,255]:[100,100,100,128]).buffer)[0]),r}const Y=new Map;function Z(e,o){const r=`${e}:${o}`,s=Y.get(r);if(s)return s;const u=m=>{const a=new lt(m,o,o,G);return a.wrapS=a.wrapT=Q,a.magFilter=tt,a.minFilter=et,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a},i={detail:u(R(o,!1)),normal:u(R(o,!0))};return Y.set(r,i),at(e,o).then(({D:m,N:a})=>{i.detail.image.data=m,i.normal.image.data=a,i.detail.needsUpdate=!0,i.normal.needsUpdate=!0;for(const h of J)h()}),i}async function At(e){const o=_.length+1,r=new Uint8Array(e*e*4*o),s=new Uint8Array(e*e*4*o),u=e*e*4;r.set(R(e,!1)),s.set(R(e,!0)),(await Promise.all(_.map(n=>at(n,e)))).forEach((n,c)=>{r.set(n.D,u*(c+1)),s.set(n.N,u*(c+1))});const m=n=>{const c=new ct(n,e,e,o);return c.format=G,c.wrapS=c.wrapT=Q,c.magFilter=tt,c.minFilter=et,c.generateMipmaps=!0,c.needsUpdate=!0,c},a=[new I(1,0,0,.52),..._.map(n=>new I(A[n].tiles/.15,A[n].detail,A[n].bump,A[n].rough))],h=[new I(0,0,0,0),..._.map(n=>new I(F[n].sss,F[n].wrap,Math.exp(-ot/F[n].depth),F[n].vein))],f=[new M(1,1,1),..._.map(n=>new M(...F[n].col))],l=[new E(0,0,0),..._.map(n=>new E(F[n].veinCol))],g=[new I(1,1,1,0),..._.map(rt)];return{detail:m(r),normal:m(s),params:a,live:h,scatter:f,veinCol:l,tint:g}}function rt(e){const o=dt[e];return o?new I(...o):new I(1,1,1,0)}const wt=14673898;function Mt(e,o){const r=A[o.kind],s=Z(o.kind,o.size),u=o.fat?Z("fat",o.size):null;e.roughness=r.rough;const i=e;i.isMeshPhysicalMaterial&&(i.clearcoat=r.coat,i.clearcoatRoughness=r.coatRough);const m=o.live??pt(),a=F[o.kind],h=m!=="off"&&!!o.thick,f=m==="wet"&&a.wet>0&&i.isMeshPhysicalMaterial;m!=="off"&&i.isMeshPhysicalMaterial&&(i.clearcoatRoughness=r.coatRough*.8);const l={tDetail:{value:s.detail},tBump:{value:s.normal},tFatD:{value:(u==null?void 0:u.detail)??s.detail},tFatN:{value:(u==null?void 0:u.normal)??s.normal},uTri:{value:r.tiles/Math.max(1e-6,o.organSize)},uDetail:{value:r.detail},uTint:{value:rt(o.kind)},uBump:{value:o.bump?r.bump:0},uFatCol:{value:new E(ht)},uFatBump:{value:o.bump?A.fat.bump:0},uJointCol:{value:new E(wt)},uSss:{value:a.sss},uWrap:{value:a.wrap},uSssDepth:{value:a.depth},uSssCol:{value:new M(...a.col)},uThick0:{value:ot},uVein:{value:a.vein},uVeinCol:{value:new E(a.veinCol)},uWet:{value:a.wet},uTime:nt},g=(o.fat?`#define TISSUE_FAT
`:"")+(o.rest?`#define TISSUE_REST
`:"")+(o.joint?`#define TISSUE_JOINT
`:"")+(m!=="off"?`#define TISSUE_LIVE
`:"")+(h?`#define TISSUE_THICK
`:"")+(f?`#define TISSUE_WET
`:"");e.customProgramCacheKey=()=>`tissue-${o.kind}-${o.fat?1:0}-${o.bump?1:0}-${o.rest?1:0}-${o.joint?1:0}-${m}-${h?1:0}`,e.userData.wetTissue=f,e.onBeforeCompile=n=>{Object.assign(n.uniforms,l),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${g}varying vec3 vTriP;
varying vec3 vTriN;
attribute float aCav;
varying float vCav;
#ifdef TISSUE_FAT
attribute float aFat;
varying float vFat;
#endif
#ifdef TISSUE_JOINT
attribute float aJoint;
varying float vJoint;
#endif
#ifdef TISSUE_REST
attribute vec3 aRest;
#endif
#ifdef TISSUE_THICK
attribute float aThick;
varying float vThick;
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
#endif
#ifdef TISSUE_JOINT
vJoint = aJoint;
#endif
#ifdef TISSUE_THICK
vThick = aThick;
#endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${g}varying vec3 vTriP;
varying vec3 vTriN;
varying float vCav;
#ifdef TISSUE_FAT
varying float vFat;
uniform sampler2D tFatD;
uniform sampler2D tFatN;
uniform vec3 uFatCol;
uniform float uFatBump;
#endif
#ifdef TISSUE_JOINT
varying float vJoint;
uniform vec3 uJointCol;
#endif
#ifdef TISSUE_LIVE
uniform float uSss;
uniform float uWrap;
uniform float uSssDepth;
uniform vec3 uSssCol;
uniform float uThick0;
uniform float uVein;
uniform vec3 uVeinCol;
#endif
#ifdef TISSUE_THICK
varying float vThick;
#endif
#ifdef TISSUE_WET
uniform float uWet;
uniform float uTime;
#endif
uniform mat3 normalMatrix;
uniform sampler2D tDetail;
uniform sampler2D tBump;
uniform float uTri;
uniform float uDetail;
uniform float uBump;
uniform vec4 uTint;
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
diffuseColor.rgb *= mix(vec3(1.0), uTint.rgb, triD.g * uTint.a);
// Furrows: darker and deeper in colour (pow raises the saturation); ridges a touch paler.
{
  float cv = clamp(vCav, -1.0, 1.0);
  vec3 deep = pow(max(diffuseColor.rgb, vec3(0.0)), vec3(1.7)) * 0.8;
  diffuseColor.rgb = mix(diffuseColor.rgb, deep, max(cv, 0.0) * 0.9 + (1.0 - triD.a) * 0.18);
  diffuseColor.rgb *= 1.0 + max(-cv, 0.0) * 0.12;
}
// Living tissue: how much light gets through here (thin = 1), and the small vessels that show through.
float triTrans = 0.0;
#ifdef TISSUE_LIVE
#ifdef TISSUE_THICK
triTrans = exp(-max(vThick, 0.0) / uSssDepth);
#else
triTrans = exp(-uThick0 / uSssDepth);
#endif
{
  float vein = triSample(tDetail, triP * 0.45, triWt).b * uVein * (0.7 + 0.5 * triTrans);
  // Deeper vessels are fainter and bluer; the tissue's own colour still tints them.
  diffuseColor.rgb = mix(diffuseColor.rgb, uVeinCol * (0.6 + 0.6 * diffuseColor.rgb), clamp(vein, 0.0, 0.85));
}
#endif
float triFat = 0.0;
#ifdef TISSUE_FAT
vec4 fatD = triSample(tFatD, triP * 1.7, triWt);
triFat = smoothstep(0.3, 0.75, vFat + (fatD.a - 0.5) * 0.5);
diffuseColor.rgb = mix(diffuseColor.rgb, uFatCol * mix(1.0, fatD.r * 1.6, 0.35), triFat);
#endif
float triJoint = 0.0;
#ifdef TISSUE_JOINT
triJoint = smoothstep(0.15, 0.85, vJoint);
diffuseColor.rgb = mix(diffuseColor.rgb, uJointCol * mix(1.0, triD.r * 1.6, 0.08), triJoint);
#endif`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (0.5 - triD.a) * 0.25 - triFat * 0.1 - triJoint * 0.3, 0.05, 1.0);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{
  vec3 triNo = triNormal(tBump, triP, triN0, triWt, uBump * (1.0 - triJoint * 0.85));
  #ifdef TISSUE_FAT
  vec3 fatNo = triNormal(tFatN, triP * 1.7, triN0, triWt, uFatBump);
  triNo = normalize(mix(triNo, fatNo, triFat));
  #endif
  normal = normalize(normalMatrix * triNo) * faceDirection;
}`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
#if defined(TISSUE_WET) && defined(USE_CLEARCOAT)
// The wet film: two slowly drifting ripple layers on the clear coat only, breathing in and out.
{
  vec3 r1 = triNormal(tBump, triP * 0.37 + uTime * vec3(0.021, 0.013, 0.017), triN0, triWt, 1.0) - triN0;
  vec3 r2 = triNormal(tBump, triP * 0.61 - uTime * vec3(0.012, 0.019, 0.009), triN0, triWt, 1.0) - triN0;
  float breath = 0.75 + 0.25 * sin(uTime * 0.9);
  clearcoatNormal = normalize(clearcoatNormal + normalMatrix * (r1 + r2) * (uWet * 0.35 * breath) * faceDirection);
}
#endif`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#ifdef TISSUE_LIVE
// Fake subsurface scattering (after three's SubsurfaceScatteringShader): light wraps softly past the
// shadow line, and comes through thin tissue lit from behind (the rim light) in the tissue's own
// deep red-pink, so organ edges glow like real tissue held against a lamp.
#if NUM_DIR_LIGHTS > 0
{
  vec3 sN = normal;
  vec3 sV = normalize(vViewPosition);
  vec3 sCol = material.diffuseColor * uSssCol;
  // Seen edge-on, the eye looks through only a sliver of tissue: the outline lets light through too.
  float sEdge = mix(triTrans, 1.0, pow(1.0 - abs(dot(sN, sV)), 4.0) * 0.5);
  vec3 sss = vec3(0.0);
  for (int i = 0; i < NUM_DIR_LIGHTS; i++) {
    vec3 sL = directionalLights[i].direction;
    float ndl = dot(sN, sL);
    float wrapped = max(0.0, (ndl + uWrap) / (1.0 + uWrap)) - max(ndl, 0.0);
    float back = pow(saturate(dot(sV, -normalize(sL + sN * 0.4))), 3.0) * sEdge;
    sss += directionalLights[i].color * (wrapped * 0.5 + back * uSss * 3.0);
  }
  reflectedLight.directDiffuse += sss * sCol * RECIPROCAL_PI;
}
#endif
#endif`)},e.needsUpdate=!0}function q(e,o,r,s){const u=e.getAttribute("position"),i=s,m=new Map,a=[];for(const f of o)for(let l=0;l<f.length;l+=3){const g=`${Math.floor(f[l]/i)},${Math.floor(f[l+1]/i)},${Math.floor(f[l+2]/i)}`;let n=m.get(g);n||m.set(g,n=[]),n.push(a.length),a.push(f[l],f[l+1],f[l+2])}const h=new Float32Array(u.count);for(let f=0;f<u.count;f++){const l=u.getX(f),g=u.getY(f),n=u.getZ(f),c=Math.floor(l/i),v=Math.floor(g/i),y=Math.floor(n/i);let T=s*s;for(let S=-1;S<=1;S++)for(let t=-1;t<=1;t++)for(let d=-1;d<=1;d++){const p=m.get(`${c+S},${v+t},${y+d}`);if(p)for(const w of p){const x=(a[w]-l)**2+(a[w+1]-g)**2+(a[w+2]-n)**2;x<T&&(T=x)}}const b=Math.sqrt(T);h[f]=b<=r?1:b>=s?0:1-(b-r)/(s-r)}return h}function Dt(e){const o=e.getAttribute("position"),r=e.getAttribute("normal");if(!r)return;const s=o.count;e.computeBoundingBox();const u=1e4/(e.boundingBox.getSize(new M).length()||1),i=new Int32Array(s),m=new Map;for(let t=0;t<s;t++){const d=`${Math.round(o.getX(t)*u)},${Math.round(o.getY(t)*u)},${Math.round(o.getZ(t)*u)}`;let p=m.get(d);p===void 0&&m.set(d,p=m.size),i[t]=p}const a=m.size,h=new Float32Array(a*3),f=new Float32Array(a*3);for(let t=0;t<s;t++){const d=i[t]*3;h[d]=o.getX(t),h[d+1]=o.getY(t),h[d+2]=o.getZ(t),f[d]+=r.getX(t),f[d+1]+=r.getY(t),f[d+2]+=r.getZ(t)}const l=new Float32Array(a*3),g=new Float32Array(a),n=new Float32Array(a),c=e.index,v=c?c.count:s,y=(t,d)=>{const p=h[d*3]-h[t*3],w=h[d*3+1]-h[t*3+1],x=h[d*3+2]-h[t*3+2];l[t*3]+=p,l[t*3+1]+=w,l[t*3+2]+=x,g[t]++,n[t]+=Math.hypot(p,w,x)};for(let t=0;t+2<v;t+=3){const d=i[c?c.getX(t):t],p=i[c?c.getX(t+1):t+1],w=i[c?c.getX(t+2):t+2];y(d,p),y(p,d),y(p,w),y(w,p),y(w,d),y(d,w)}let T=new Float32Array(a);for(let t=0;t<a;t++){if(!g[t])continue;const d=Math.hypot(f[t*3],f[t*3+1],f[t*3+2])||1,p=(l[t*3]*f[t*3]+l[t*3+1]*f[t*3+1]+l[t*3+2]*f[t*3+2])/d/g[t];T[t]=p/(n[t]/g[t]||1)}const b=Array.from({length:a},()=>[]);for(let t=0;t+2<v;t+=3){const d=i[c?c.getX(t):t],p=i[c?c.getX(t+1):t+1],w=i[c?c.getX(t+2):t+2];b[d].push(p,w),b[p].push(w,d),b[w].push(d,p)}for(let t=0;t<2;t++){const d=new Float32Array(a);for(let p=0;p<a;p++){let w=T[p]*2;for(const x of b[p])w+=T[x];d[p]=w/(b[p].length+2)}T=d}const S=new Float32Array(s);for(let t=0;t<s;t++)S[t]=Math.max(-1,Math.min(1,T[i[t]]*4));e.setAttribute("aCav",new k(S,1))}function Et(e,o,r,s,u){const i=q(e,o,s*.008,s*.032),m=q(e,r,s*.003,s*.012),a=e.getAttribute("position"),h=e.getAttribute("normal"),f=new Float32Array(a.count),l=new M,g=new M;for(let n=0;n<a.count;n++){l.fromBufferAttribute(a,n).sub(u).normalize(),g.fromBufferAttribute(h,n);const c=Math.min(1,Math.max(0,(g.dot(l)-.05)/.3));f[n]=Math.max(i[n],m[n]*.55)*c}e.setAttribute("aFat",new k(f,1))}function Nt(e,o,r,s){const u=r,i=new Map,m=[],a=[];e.forEach((h,f)=>{const l=h.getAttribute("position"),g=s(h),n=[],c=new Map;for(let v=0;v<l.count;v++){const y=g?g[v]:0;let T=c.get(y);T===void 0&&c.set(y,T=c.size),n.push(f*1048576+T)}a.push(n);for(let v=0;v<l.count;v+=2){const y=l.getX(v),T=l.getY(v),b=l.getZ(v),S=`${Math.floor(y/u)},${Math.floor(T/u)},${Math.floor(b/u)}`;let t=i.get(S);t||i.set(S,t=[]),t.push(m.length/4),m.push(y,T,b,n[v])}}),e.forEach((h,f)=>{const l=h.getAttribute("position"),g=h.getAttribute("normal"),n=a[f],c=new Float32Array(l.count);for(let v=0;v<l.count;v++){const y=l.getX(v),T=l.getY(v),b=l.getZ(v),S=Math.floor(y/u),t=Math.floor(T/u),d=Math.floor(b/u);let p=r*r,w=0,x=0,O=0;for(let L=-1;L<=1;L++)for(let $=-1;$<=1;$++)for(let z=-1;z<=1;z++){const X=i.get(`${S+L},${t+$},${d+z}`);if(X)for(const U of X){if(m[U*4+3]===n[v])continue;const P=m[U*4]-y,W=m[U*4+1]-T,B=m[U*4+2]-b,H=P*P+W*W+B*B;H<p&&(p=H,w=P,x=W,O=B)}}if(p>=r*r)continue;const N=Math.sqrt(p);let V=N<=o?1:1-(N-o)/(r-o);g&&N>1e-6&&(V*=Math.min(1,Math.max(0,((g.getX(v)*w+g.getY(v)*x+g.getZ(v)*O)/N+.2)/.6))),c[v]=V}h.setAttribute("aJoint",new k(c,1))})}export{wt as C,Ct as T,Mt as a,At as b,Dt as c,Ft as d,Et as e,Nt as j,It as o,_t as t};
