import{ac as it,_ as st}from"./main-D1F2dKTF.js";import{V as I,l as k,a as E,a5 as A,a6 as lt,a7 as G,g as Q,a8 as tt,a9 as et,aa as ct}from"./three-B2nJ7DWL.js";import{B as _}from"./tissueKinds-Bb6uLiA9.js";import{l as ut}from"./hq-level-CROAiA8v.js";import{t as ft,T as mt}from"./realOrgans-Cqo-fDH4.js";const Ct={myocardium:"muscle",muscle:"muscle",artery:"vessel",vein:"vessel",wall:"vessel",tendon:"fibrous",nerve:"nerve",fat:"fat",bone:"bone",cartilage:"smooth",meniscus:"fibrous",lung:"lung",airway:"airway",sclera:"smooth",cornea:"smooth",lens:"smooth",vitreous:"smooth",iris:"organ",retina:"organ",vessel:"vessel",fibrous:"fibrous",organ:"organ",brain:"brain",smooth:"smooth",enamel:"enamel",capsule:"capsule",gland:"gland",gut:"gut"},D={muscle:{detail:.3,bump:.4,rough:.52,coat:.55,coatRough:.28,tiles:7},fat:{detail:.3,bump:.6,rough:.42,coat:.6,coatRough:.22,tiles:9},vessel:{detail:.14,bump:.12,rough:.4,coat:.65,coatRough:.2,tiles:5},fibrous:{detail:.28,bump:.35,rough:.48,coat:.45,coatRough:.3,tiles:8},bone:{detail:.32,bump:.45,rough:.62,coat:.12,coatRough:.45,tiles:6},organ:{detail:.3,bump:.3,rough:.42,coat:.6,coatRough:.22,tiles:5},lung:{detail:.3,bump:.45,rough:.55,coat:.4,coatRough:.3,tiles:9},brain:{detail:.26,bump:.3,rough:.5,coat:.45,coatRough:.28,tiles:6},smooth:{detail:.08,bump:.08,rough:.35,coat:.7,coatRough:.18,tiles:4},enamel:{detail:.06,bump:.1,rough:.28,coat:1,coatRough:.06,tiles:10},airway:{detail:.22,bump:.55,rough:.4,coat:.6,coatRough:.2,tiles:8},capsule:{detail:.22,bump:.16,rough:.34,coat:.8,coatRough:.12,tiles:6},gland:{detail:.34,bump:.7,rough:.46,coat:.5,coatRough:.24,tiles:10},gut:{detail:.24,bump:.35,rough:.36,coat:.75,coatRough:.14,tiles:7},nerve:{detail:.3,bump:.45,rough:.38,coat:.7,coatRough:.16,tiles:14}},dt={lung:[.56,.54,.68,.75],airway:[1.02,.72,.72,.6],capsule:[.74,.66,.82,.55],gland:[1.16,1.06,.84,.6],gut:[1.08,1,.82,.3],brain:[.88,.88,.94,.5],nerve:[1.12,1.1,1.04,.6],vessel:[1.12,1.08,1.1,.35]},F={muscle:{sss:.6,wrap:.35,depth:.009,col:[1.6,.55,.45],vein:.35,veinCol:4856364,wet:.5},fat:{sss:.8,wrap:.45,depth:.014,col:[1.4,1,.55],vein:.55,veinCol:9054756,wet:.6},vessel:{sss:.4,wrap:.3,depth:.006,col:[1.5,.6,.55],vein:.2,veinCol:5904934,wet:.6},fibrous:{sss:.3,wrap:.2,depth:.003,col:[1.3,1.05,.9],vein:.1,veinCol:9058874,wet:.35},bone:{sss:.12,wrap:.12,depth:.0025,col:[1.3,1.05,.8],vein:0,veinCol:9064512,wet:0},organ:{sss:.5,wrap:.32,depth:.01,col:[1.6,.6,.5],vein:.32,veinCol:4856362,wet:.6},lung:{sss:.65,wrap:.42,depth:.012,col:[1.5,.8,.78],vein:.4,veinCol:5909062,wet:.45},brain:{sss:.32,wrap:.24,depth:.004,col:[1.25,.9,.84],vein:.9,veinCol:8000544,wet:.5},smooth:{sss:.65,wrap:.4,depth:.01,col:[1,1.08,1.2],vein:0,veinCol:9067114,wet:.7},enamel:{sss:.3,wrap:.2,depth:.004,col:[1.2,1.1,.95],vein:0,veinCol:9075296,wet:0},airway:{sss:.55,wrap:.35,depth:.006,col:[1.3,.8,.75],vein:.3,veinCol:9054774,wet:.6},capsule:{sss:.45,wrap:.3,depth:.01,col:[1.6,.6,.5],vein:.22,veinCol:3806240,wet:.75},gland:{sss:.55,wrap:.36,depth:.008,col:[1.45,.85,.6],vein:.3,veinCol:8006186,wet:.55},gut:{sss:.6,wrap:.4,depth:.006,col:[1.5,.75,.65],vein:.65,veinCol:6951974,wet:.7},nerve:{sss:.45,wrap:.3,depth:.004,col:[1.3,1.1,.8],vein:.25,veinCol:10103338,wet:.5}},ot=.012;function pt(){const t=typeof location<"u"?new URLSearchParams(location.search).get("live"):null;if(t==="0"||t==="1"||t==="2")return["off","on","wet"][+t];const o=it();return o==="low"?"off":o==="high"?"wet":typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820||(ut()??3)<3?"on":"wet"}const nt={value:0};function _t(t){nt.value=t%1e3}function Ft(t){if(t.getAttribute("aThick"))return;const o=t.getAttribute("position"),i=t.index?t.index.array:Array.from({length:o.count},(s,l)=>l);t.setAttribute("aThick",new k(ft(o.array,i,mt),1))}const ht=13939302,At=.0035,Y=new Map;let C,gt=0;const M=new Map;function vt(){if(C!==void 0)return C;try{C=typeof Worker>"u"?null:new Worker(new URL(""+new URL("tissueWorker-BJnOzTm5.js",import.meta.url).href,import.meta.url),{type:"module"})}catch{C=null}return C&&(C.onmessage=t=>{var o;(o=M.get(t.data.id))==null||o({D:t.data.D,N:t.data.N}),M.delete(t.data.id)},C.onerror=()=>{C=null;for(const t of M.values())t(null);M.clear()}),C}const K=(t,o)=>st(()=>import("./tissuePixels-Dekz28Q_.js"),[],import.meta.url).then(i=>i.drawTissue(t,o));function at(t,o){const i=`${t}:${o}`;let s=Y.get(i);if(!s){const l=vt();s=l?new Promise(n=>{const c=++gt;M.set(c,n),l.postMessage({id:c,kind:t,size:o})}).then(n=>n??K(t,o)):K(t,o),Y.set(i,s)}return s}const J=new Set;function Dt(t){return J.add(t),()=>J.delete(t)}function R(t,o){const i=new Uint8Array(t*t*4);return new Uint32Array(i.buffer).fill(new Uint32Array(new Uint8Array(o?[128,128,255,255]:[100,100,100,128]).buffer)[0]),i}const Z=new Map;function j(t,o){const i=`${t}:${o}`,s=Z.get(i);if(s)return s;const l=c=>{const r=new lt(c,o,o,G);return r.wrapS=r.wrapT=Q,r.magFilter=tt,r.minFilter=et,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r},n={detail:l(R(o,!1)),normal:l(R(o,!0))};return Z.set(i,n),at(t,o).then(({D:c,N:r})=>{n.detail.image.data=c,n.normal.image.data=r,n.detail.needsUpdate=!0,n.normal.needsUpdate=!0;for(const h of J)h()}),n}async function It(t){const o=_.length+1,i=new Uint8Array(t*t*4*o),s=new Uint8Array(t*t*4*o),l=t*t*4;i.set(R(t,!1)),s.set(R(t,!0)),(await Promise.all(_.map(a=>at(a,t)))).forEach((a,f)=>{i.set(a.D,l*(f+1)),s.set(a.N,l*(f+1))});const c=a=>{const f=new ct(a,t,t,o);return f.format=G,f.wrapS=f.wrapT=Q,f.magFilter=tt,f.minFilter=et,f.generateMipmaps=!0,f.needsUpdate=!0,f},r=[new A(1,0,0,.52),..._.map(a=>new A(D[a].tiles/.15,D[a].detail,D[a].bump,D[a].rough))],h=[new A(0,0,0,0),..._.map(a=>new A(F[a].sss,F[a].wrap,Math.exp(-ot/F[a].depth),F[a].vein))],m=[new I(1,1,1),..._.map(a=>new I(...F[a].col))],u=[new E(0,0,0),..._.map(a=>new E(F[a].veinCol))],g=[new A(1,1,1,0),..._.map(rt)];return{detail:c(i),normal:c(s),params:r,live:h,scatter:m,veinCol:u,tint:g}}function rt(t){const o=dt[t];return o?new A(...o):new A(1,1,1,0)}const wt=14673898;function Mt(t,o){const i=D[o.kind],s=j(o.kind,o.size),l=o.fat?j("fat",o.size):null;t.roughness=i.rough;const n=t;n.isMeshPhysicalMaterial&&(n.clearcoat=i.coat,n.clearcoatRoughness=i.coatRough);const c=o.live??pt(),r=F[o.kind],h=c!=="off"&&!!o.thick,m=c==="wet"&&r.wet>0&&n.isMeshPhysicalMaterial;c!=="off"&&n.isMeshPhysicalMaterial&&(n.clearcoatRoughness=i.coatRough*.8);const u={tDetail:{value:s.detail},tBump:{value:s.normal},tFatD:{value:(l==null?void 0:l.detail)??s.detail},tFatN:{value:(l==null?void 0:l.normal)??s.normal},uTri:{value:i.tiles/Math.max(1e-6,o.organSize)},uDetail:{value:i.detail},uTint:{value:rt(o.kind)},uBump:{value:o.bump?i.bump:0},uFatCol:{value:new E(ht)},uFatBump:{value:o.bump?D.fat.bump:0},uJointCol:{value:new E(wt)},uSss:{value:r.sss},uWrap:{value:r.wrap},uSssDepth:{value:r.depth},uSssCol:{value:new I(...r.col)},uThick0:{value:ot},uVein:{value:r.vein},uVeinCol:{value:new E(r.veinCol)},uWet:{value:r.wet},uTime:nt},g=(o.fat?`#define TISSUE_FAT
`:"")+(o.rest?`#define TISSUE_REST
`:"")+(o.joint?`#define TISSUE_JOINT
`:"")+(c!=="off"?`#define TISSUE_LIVE
`:"")+(h?`#define TISSUE_THICK
`:"")+(m?`#define TISSUE_WET
`:"");t.customProgramCacheKey=()=>`tissue-${o.kind}-${o.fat?1:0}-${o.bump?1:0}-${o.rest?1:0}-${o.joint?1:0}-${c}-${h?1:0}`,t.userData.wetTissue=m,t.onBeforeCompile=a=>{Object.assign(a.uniforms,u),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
#endif`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
// The lobules make the edge of the fat irregular, but only near it: no loose yellow flecks out on the bare muscle.
triFat = smoothstep(0.32, 0.68, vFat + (fatD.a - 0.5) * 0.45 * smoothstep(0.12, 0.4, vFat));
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
#endif`)},t.needsUpdate=!0}function q(t,o,i,s){const l=t.getAttribute("position"),n=s,c=new Map,r=[];for(const m of o)for(let u=0;u<m.length;u+=3){const g=`${Math.floor(m[u]/n)},${Math.floor(m[u+1]/n)},${Math.floor(m[u+2]/n)}`;let a=c.get(g);a||c.set(g,a=[]),a.push(r.length),r.push(m[u],m[u+1],m[u+2])}const h=new Float32Array(l.count);for(let m=0;m<l.count;m++){const u=l.getX(m),g=l.getY(m),a=l.getZ(m),f=Math.floor(u/n),v=Math.floor(g/n),b=Math.floor(a/n);let T=s*s;for(let S=-1;S<=1;S++)for(let e=-1;e<=1;e++)for(let d=-1;d<=1;d++){const p=c.get(`${f+S},${v+e},${b+d}`);if(p)for(const w of p){const x=(r[w]-u)**2+(r[w+1]-g)**2+(r[w+2]-a)**2;x<T&&(T=x)}}const y=Math.sqrt(T);h[m]=y<=i?1:y>=s?0:1-(y-i)/(s-i)}return h}function Et(t){const o=t.getAttribute("position"),i=t.getAttribute("normal");if(!i)return;const s=o.count;t.computeBoundingBox();const l=1e4/(t.boundingBox.getSize(new I).length()||1),n=new Int32Array(s),c=new Map;for(let e=0;e<s;e++){const d=`${Math.round(o.getX(e)*l)},${Math.round(o.getY(e)*l)},${Math.round(o.getZ(e)*l)}`;let p=c.get(d);p===void 0&&c.set(d,p=c.size),n[e]=p}const r=c.size,h=new Float32Array(r*3),m=new Float32Array(r*3);for(let e=0;e<s;e++){const d=n[e]*3;h[d]=o.getX(e),h[d+1]=o.getY(e),h[d+2]=o.getZ(e),m[d]+=i.getX(e),m[d+1]+=i.getY(e),m[d+2]+=i.getZ(e)}const u=new Float32Array(r*3),g=new Float32Array(r),a=new Float32Array(r),f=t.index,v=f?f.count:s,b=(e,d)=>{const p=h[d*3]-h[e*3],w=h[d*3+1]-h[e*3+1],x=h[d*3+2]-h[e*3+2];u[e*3]+=p,u[e*3+1]+=w,u[e*3+2]+=x,g[e]++,a[e]+=Math.hypot(p,w,x)};for(let e=0;e+2<v;e+=3){const d=n[f?f.getX(e):e],p=n[f?f.getX(e+1):e+1],w=n[f?f.getX(e+2):e+2];b(d,p),b(p,d),b(p,w),b(w,p),b(w,d),b(d,w)}let T=new Float32Array(r);for(let e=0;e<r;e++){if(!g[e])continue;const d=Math.hypot(m[e*3],m[e*3+1],m[e*3+2])||1,p=(u[e*3]*m[e*3]+u[e*3+1]*m[e*3+1]+u[e*3+2]*m[e*3+2])/d/g[e];T[e]=p/(a[e]/g[e]||1)}const y=Array.from({length:r},()=>[]);for(let e=0;e+2<v;e+=3){const d=n[f?f.getX(e):e],p=n[f?f.getX(e+1):e+1],w=n[f?f.getX(e+2):e+2];y[d].push(p,w),y[p].push(w,d),y[w].push(d,p)}for(let e=0;e<2;e++){const d=new Float32Array(r);for(let p=0;p<r;p++){let w=T[p]*2;for(const x of y[p])w+=T[x];d[p]=w/(y[p].length+2)}T=d}const S=new Float32Array(s);for(let e=0;e<s;e++)S[e]=Math.max(-1,Math.min(1,T[n[e]]*4));t.setAttribute("aCav",new k(S,1))}function Nt(t,o,i,s,l){const n=q(t,o,s*.008,s*.032),c=q(t,i,s*.003,s*.012),r=t.getAttribute("position"),h=t.getAttribute("normal"),m=new Float32Array(r.count),u=new I,g=new I;for(let a=0;a<r.count;a++){u.fromBufferAttribute(r,a).sub(l).normalize(),g.fromBufferAttribute(h,a);const f=Math.min(1,Math.max(0,(g.dot(u)-.05)/.3));m[a]=Math.max(n[a],c[a]*.55)*f}t.setAttribute("aFat",new k(m,1))}function Ut(t,o){const i=t.getAttribute("aFat"),s=t.getAttribute("position"),l=t.getAttribute("normal");if(!(!i||!l||t.userData.fatRaised)){for(let n=0;n<s.count;n++){const c=i.getX(n),r=o*c*c*(3-2*c);s.setXYZ(n,s.getX(n)+l.getX(n)*r,s.getY(n)+l.getY(n)*r,s.getZ(n)+l.getZ(n)*r)}s.needsUpdate=!0,t.userData.fatRaised=!0}}function Rt(t,o,i,s){const l=i,n=new Map,c=[],r=[];t.forEach((h,m)=>{const u=h.getAttribute("position"),g=s(h),a=[],f=new Map;for(let v=0;v<u.count;v++){const b=g?g[v]:0;let T=f.get(b);T===void 0&&f.set(b,T=f.size),a.push(m*1048576+T)}r.push(a);for(let v=0;v<u.count;v+=2){const b=u.getX(v),T=u.getY(v),y=u.getZ(v),S=`${Math.floor(b/l)},${Math.floor(T/l)},${Math.floor(y/l)}`;let e=n.get(S);e||n.set(S,e=[]),e.push(c.length/4),c.push(b,T,y,a[v])}}),t.forEach((h,m)=>{const u=h.getAttribute("position"),g=h.getAttribute("normal"),a=r[m],f=new Float32Array(u.count);for(let v=0;v<u.count;v++){const b=u.getX(v),T=u.getY(v),y=u.getZ(v),S=Math.floor(b/l),e=Math.floor(T/l),d=Math.floor(y/l);let p=i*i,w=0,x=0,O=0;for(let L=-1;L<=1;L++)for(let P=-1;P<=1;P++)for(let $=-1;$<=1;$++){const X=n.get(`${S+L},${e+P},${d+$}`);if(X)for(const U of X){if(c[U*4+3]===a[v])continue;const z=c[U*4]-b,W=c[U*4+1]-T,B=c[U*4+2]-y,H=z*z+W*W+B*B;H<p&&(p=H,w=z,x=W,O=B)}}if(p>=i*i)continue;const N=Math.sqrt(p);let V=N<=o?1:1-(N-o)/(i-o);g&&N>1e-6&&(V*=Math.min(1,Math.max(0,((g.getX(v)*w+g.getY(v)*x+g.getZ(v)*O)/N+.2)/.6))),f[v]=V}h.setAttribute("aJoint",new k(f,1))})}export{wt as C,At as F,Ct as T,Mt as a,It as b,Et as c,Ft as d,Nt as e,Rt as j,Dt as o,Ut as r,_t as t};
