var N=Object.defineProperty;var V=(x,t,i)=>t in x?N(x,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):x[t]=i;var d=(x,t,i)=>V(x,typeof t!="symbol"?t+"":t,i);import{at as C,s as M,aT as E,aU as q,aw as H,aQ as D,c as S,ao as L,_ as T,aC as g,o as $,m as w,aV as Y,a7 as Q,a8 as X,a as b,M as J,b as Z,h as G,J as ee,N as te,V as _,as as ae,aW as ie,aX as F}from"./three-Bp2Qfj2H.js";import{B as k}from"./tissueKinds-Bb6uLiA9.js";const B=4096,K=7,U={none:.45,muscle:.46,fat:.2,vessel:.5,fibrous:.5,bone:.96,organ:.5,lung:.05,brain:.44,smooth:.6,airway:.07,capsule:.5,gland:.5,gut:.47,nerve:.44},R=.2,I=220,A=`
#include <common>
#include <clipping_planes_pars_vertex>
attribute vec2 meshId;
uniform sampler2D uState;
uniform sampler2D uMask;
varying float vId;
varying float vMat;
varying float vKind;
varying float vFill;
void main() {
  #include <begin_vertex>
  #include <project_vertex>
  #include <clipping_planes_vertex>
  vec4 st = texelFetch(uState, ivec2(int(meshId.x), 0), 0) * 255.0;
  vId = meshId.x;
  vMat = meshId.y;
  vKind = st.a;
  vFill = texelFetch(uMask, ivec2(int(meshId.x), 0), 0).r;
  // Every structure that is drawn (solid, see-through, fading, or under an entered organ) is cut.
  if (st.r < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,se=`
#include <common>
#include <clipping_planes_pars_fragment>
varying float vId;
varying float vMat;
varying float vKind;
varying float vFill;
void main() {
  #include <clipping_planes_fragment>
  float id = floor(vId + 0.5);
  float hi = floor(id / 256.0);
  float lo = id - hi * 256.0;
  // 64: something is here; 128: not inside a structure (a front face, or the skin's shell).
  float flags = 64.0 + ((gl_FrontFacing || vFill > 0.5) ? 128.0 : 0.0);
  gl_FragColor = vec4(lo / 255.0, (hi + flags) / 255.0, floor(vMat + 0.5) / 255.0, floor(vKind + 0.5) / 255.0);
}`,ne=`
#include <common>
#include <clipping_planes_pars_fragment>
varying float vId;
varying float vMat;
varying float vKind;
varying float vFill;
void main() {
  #include <clipping_planes_fragment>
  gl_FragColor = gl_FrontFacing ? vec4(0.0, 1.0 / 255.0, 0.0, 0.0) : vec4(1.0 / 255.0, 0.0, 0.0, 0.0);
}`,re=`
#include <common>
#include <clipping_planes_pars_fragment>
uniform sampler2D uPrev;
uniform vec2 uSize;
uniform float uPeel;
uniform float uBack;
varying float vId;
varying float vMat;
varying float vKind;
varying float vFill;
void main() {
  #include <clipping_planes_fragment>
  if (uPeel > 0.5 && gl_FragCoord.z <= texture2D(uPrev, gl_FragCoord.xy / uSize).r + 1e-7) discard;
  float id = floor(vId + 0.5);
  float hi = floor(id / 256.0);
  float lo = id - hi * 256.0;
  // three.js draws a BackSide material by flipping the winding, so gl_FrontFacing is true there too.
  float flags = 64.0 + ((uBack < 0.5 || vFill > 0.5) ? 128.0 : 0.0);
  gl_FragColor = vec4(lo / 255.0, (hi + flags) / 255.0, floor(vMat + 0.5) / 255.0, floor(vKind + 0.5) / 255.0);
}`,oe=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,le=`
uniform sampler2D uF0; uniform sampler2D uF1;
uniform sampler2D uB0; uniform sampler2D uB1; uniform sampler2D uB2;
uniform sampler2D uDF0; uniform sampler2D uDF1;
uniform sampler2D uDB0; uniform sampler2D uDB1; uniform sampler2D uDB2;
varying vec2 vUv;
float idOf(vec4 c) { vec4 s = floor(c * 255.0 + 0.5); return s.r + mod(s.g, 64.0) * 256.0; }
bool hit(vec4 c) { return floor(c.g * 255.0 + 0.5) >= 64.0; }
void main() {
  vec4 f0 = texture2D(uF0, vUv), f1 = texture2D(uF1, vUv);
  vec4 b0 = texture2D(uB0, vUv), b1 = texture2D(uB1, vUv), b2 = texture2D(uB2, vUv);
  float df0 = hit(f0) ? texture2D(uDF0, vUv).r : 2.0;
  float df1 = hit(f1) ? texture2D(uDF1, vUv).r : 2.0;
  float db0 = hit(b0) ? texture2D(uDB0, vUv).r : 2.0;
  float db1 = hit(b1) ? texture2D(uDB1, vUv).r : 2.0;
  float db2 = hit(b2) ? texture2D(uDB2, vUv).r : 2.0;
  float open0 = -1.0;
  float open1 = -1.0;
  int f = 0;
  int b = 0;
  vec4 outC = vec4(0.0);
  bool found = false;
  for (int k = 0; k < 5; k++) {
    float df = f == 0 ? df0 : f == 1 ? df1 : 2.0;
    float db = b == 0 ? db0 : b == 1 ? db1 : b == 2 ? db2 : 2.0;
    if (df >= 2.0 && db >= 2.0) break;
    if (df < db) {
      if (f == 0) open0 = idOf(f0); else open1 = idOf(f1);
      f++;
    } else {
      vec4 c = b == 0 ? b0 : b == 1 ? b1 : b2;
      float id = idOf(c);
      if (abs(id - open0) > 0.5 && abs(id - open1) > 0.5) {
        outC = c;
        found = true;
        break;
      }
      b++;
    }
  }
  if (!found) {
    // No containing structure among the layers: the nearest surface, as filler.
    vec4 n = df0 <= db0 ? f0 : b0;
    if (hit(n)) {
      vec4 s = floor(n * 255.0 + 0.5);
      s.g = mod(s.g, 64.0) + 192.0;
      outC = s / 255.0;
    }
  }
  gl_FragColor = outC;
}`,P=`
uniform sampler2D uId;
uniform sampler2D uCount;
uniform sampler2D uPalette;
uniform vec2 uTexel;
uniform vec3 uFill;
uniform float uKindLung;
uniform float uKindFat;
uniform sampler2D uState;
uniform vec3 uMark;
uniform float uMarkOn;
varying vec4 vCapClip;
float capIdAt(vec2 uv) {
  vec4 s = texture2D(uId, uv) * 255.0;
  float g = floor(s.g + 0.5);
  if (g < 64.0 || g >= 128.0) return -1.0;
  return floor(s.r + 0.5) + (g - 64.0) * 256.0;
}`,O=`
  vec2 capUv = vCapClip.xy / vCapClip.w * 0.5 + 0.5;
  vec4 capS = texture2D(uId, capUv) * 255.0;
  float capG = floor(capS.g + 0.5);
  float capId = capIdAt(capUv);
  vec4 capC = texture2D(uCount, capUv) * 255.0;
  bool capInside = capC.r - capC.g > 0.5;
  if (capId < 0.0 && !capInside) discard;
  vec3 capCol = uFill;
  float capKind = 0.0;
  if (capId >= 0.0) {
    capCol = texelFetch(uPalette, ivec2(int(floor(capS.b + 0.5)), 0), 0).rgb;
    capKind = floor(capS.a + 0.5);
    // The lungs' own colour is close to the muscles' and the heart's: on the cut they are pale and
    // spongy, so the eye finds them at once. Fat as fat.
    if (abs(capKind - uKindLung) < 0.5) capCol = vec3(0.80, 0.40, 0.35);
    else if (abs(capKind - uKindFat) < 0.5) capCol = vec3(0.76, 0.51, 0.19);
  }
  // A thin dark line where two structures (or a structure and the filler) meet.
  float capEdge = 0.0;
  capEdge += capIdAt(capUv + vec2(uTexel.x, 0.0)) != capId ? 1.0 : 0.0;
  capEdge += capIdAt(capUv - vec2(uTexel.x, 0.0)) != capId ? 1.0 : 0.0;
  capEdge += capIdAt(capUv + vec2(0.0, uTexel.y)) != capId ? 1.0 : 0.0;
  capEdge += capIdAt(capUv - vec2(0.0, uTexel.y)) != capId ? 1.0 : 0.0;
  capEdge = min(capEdge, 1.0);
  // The selected structure in the accent colour (the question of "Which is it on the section?").
  bool capSel = uMarkOn > 0.5 && capId >= 0.0 && texelFetch(uState, ivec2(int(capId), 0), 0).g > 127.0 / 255.0;
  // A ring around it, so a small section (the oesophagus, a nerve) is found at a glance.
  bool capNear = false;
  if (uMarkOn > 0.5 && !capSel) {
    for (int k = 0; k < 12; k++) {
      vec2 d = vec2(cos(float(k) * 0.5236), sin(float(k) * 0.5236)) * uTexel;
      for (int r = 1; r <= 2; r++) {
        float nid = capIdAt(capUv + d * float(r) * 3.0);
        if (nid >= 0.0 && texelFetch(uState, ivec2(int(nid), 0), 0).g > 127.0 / 255.0) capNear = true;
      }
    }
  }`;class he{constructor(t,i,e){d(this,"idRT",new T(1,1,{minFilter:g,magFilter:g,depthBuffer:!0,generateMipmaps:!1}));d(this,"layers",[]);d(this,"peelU",{uPrev:{value:null},uSize:{value:new $(1,1)},uPeel:{value:0},uBack:{value:0}});d(this,"peelMat");d(this,"combine");d(this,"combineScene",new w);d(this,"quadCam",new Y(-1,1,1,-1,0,1));d(this,"settled",!1);d(this,"settleTimer",0);d(this,"capLit");d(this,"capCT");d(this,"ct",null);d(this,"countRT",new T(1,1,{minFilter:g,magFilter:g,depthBuffer:!1,generateMipmaps:!1}));d(this,"labelRT",new T(I,1,{minFilter:g,magFilter:g,depthBuffer:!0,generateMipmaps:!1}));d(this,"maskData",new Uint8Array(B*4));d(this,"maskTex",new Q(this.maskData,B,1,X));d(this,"idScene",new w);d(this,"countScene",new w);d(this,"idMat");d(this,"countMat");d(this,"proxies",new Map);d(this,"cap");d(this,"capU",{uId:{value:this.idRT.texture},uCount:{value:this.countRT.texture},uPalette:{value:null},uTexel:{value:new $(1,1)},uFill:{value:new b(13215612)},uKindLung:{value:k.indexOf("lung")+1},uKindFat:{value:k.indexOf("fat")+1},uState:{value:null},uMark:{value:new b(1,.12,.1)},uMarkOn:{value:0}});d(this,"seen","");d(this,"disposed",!1);this.v=t,this.B=i,this.opts=e;const a=i.byId.get("regions");if(a!==void 0)for(const p of i.meshesOf(a))p<B&&(this.maskData[p*4]=255);this.maskTex.needsUpdate=!0;const l=t.sliceTextures,c={uState:{value:l.state},uMask:{value:this.maskTex}},f=t.sliceClip;this.idMat=new C({vertexShader:A,fragmentShader:se,uniforms:c,side:M,clipping:!0,clippingPlanes:f}),this.countMat=new C({vertexShader:A,fragmentShader:ne,uniforms:c,side:M,clipping:!0,clippingPlanes:f,depthTest:!1,depthWrite:!1,blending:H,blendEquation:q,blendSrc:E,blendDst:E}),this.peelMat=new C({vertexShader:A,fragmentShader:re,uniforms:{...c,...this.peelU},side:D,clipping:!0,clippingPlanes:f}),this.combine=new S(new L(2,2),new C({vertexShader:oe,fragmentShader:le,uniforms:Object.fromEntries(["uF0","uF1","uB0","uB1","uB2","uDF0","uDF1","uDB0","uDB1","uDB2"].map(p=>[p,{value:null}])),depthTest:!1,depthWrite:!1})),this.combine.frustumCulled=!1,this.combineScene.add(this.combine),this.capU.uPalette.value=l.palette,this.capU.uState.value=l.state,this.capLit=this.capMaterial(),this.capCT=this.capCtMaterial(),this.cap=new S(new L(1,1),this.capLit),this.cap.layers.enable(K),this.cap.frustumCulled=!1,this.cap.renderOrder=-1,this.cap.userData.aoMaterial=this.capAoMaterial(),this.cap.visible=!1,t.scene.add(this.cap),t.sliceHook=()=>this.beforeRender(),t.invalidate()}capMaterial(){const t=new J({color:16777215,roughness:.78,metalness:0,side:M});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,this.capU),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec4 vCapClip;`).replace("#include <project_vertex>",`#include <project_vertex>
vCapClip = gl_Position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
${P}`).replace("#include <color_fragment>",`#include <color_fragment>
${O}
 // With the mark on, the rest steps back (paler, a little darker) so the asked one stands out.
 if (uMarkOn > 0.5) capCol = capSel ? uMark : capNear ? mix(uMark, vec3(1.0), 0.45) : mix(capCol, vec3(dot(capCol, vec3(0.3, 0.59, 0.11))), 0.45) * 0.72;
 diffuseColor.rgb = capCol * (1.0 - 0.55 * capEdge);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.42;`)},t}capCtMaterial(){const t=new Z({color:16777215,side:M,toneMapped:!1}),i=["none",...k].map(a=>new b().setRGB(U[a]??.45,U[a]??.45,U[a]??.45,G)),e=new b().setRGB(R,R,R,G);return t.onBeforeCompile=a=>{Object.assign(a.uniforms,this.capU,{uGrey:{value:i},uCtFill:{value:e}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec4 vCapClip;`).replace("#include <project_vertex>",`#include <project_vertex>
vCapClip = gl_Position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${P}
uniform vec3 uGrey[${i.length}];
uniform vec3 uCtFill;`).replace("#include <color_fragment>",`#include <color_fragment>
          ${O}
          vec3 ctG = capId >= 0.0 ? uGrey[int(capKind)] : uCtFill;
          if (capSel) ctG = mix(ctG, uMark, 0.85);
          else if (capNear) ctG = mix(uMark, vec3(1.0), 0.45);
          float grain = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
          diffuseColor.rgb = max(ctG * (1.0 + grain * 0.12), vec3(0.0));`)},t}setCT(t){if(t===!!this.ct)return;const i=this.v.camera;t?(this.ct={layers:i.layers.mask,bg:this.v.scene.background},i.layers.set(K),this.v.scene.background=new b(0),this.cap.material=this.capCT):(i.layers.mask=this.ct.layers,this.v.scene.background=this.ct.bg,this.ct=null,this.cap.material=this.capLit),this.seen="",this.v.invalidate()}get ctOn(){return!!this.ct}setMark(t){this.capU.uMarkOn.value!==(t?1:0)&&(this.capU.uMarkOn.value=t?1:0,this.v.invalidate())}idAt(t,i){if(!this.v.sectionPlane||!this.cap.visible)return-2;const e=this.idRT.width,a=this.idRT.height,l=Math.min(e-1,Math.max(0,Math.floor((t+1)/2*e))),c=Math.min(a-1,Math.max(0,Math.floor((i+1)/2*a))),f=new Uint8Array(4);this.v.renderer.readRenderTargetPixels(this.idRT,l,c,1,1,f);const p=f[1];if(p<64){const h=new Uint8Array(4);return this.v.renderer.readRenderTargetPixels(this.countRT,l,c,1,1,h),h[0]>h[1]?-1:-2}return p>=128?-1:f[0]+(p-64)*256}capAoMaterial(){const t=new ee({blending:te,side:M});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,this.capU),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec4 vCapClip;`).replace("#include <project_vertex>",`#include <project_vertex>
vCapClip = gl_Position;`),i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
${P}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
${O}`)},t}syncProxies(){const t=this.v.sliceSources(),i=new Set(t.map(e=>e.geometry));for(const[e,a]of this.proxies){const l=i.has(e);a.id.visible=a.count.visible=l}for(const e of t){if(this.proxies.has(e.geometry))continue;const a=new S(e.geometry,this.idMat),l=new S(e.geometry,this.countMat);for(const c of[a,l])c.matrixAutoUpdate=!1,c.matrix.copy(e.matrixWorld),c.matrixWorld.copy(e.matrixWorld),c.frustumCulled=!1;this.idScene.add(a),this.countScene.add(l),this.proxies.set(e.geometry,{id:a,count:l})}}placeCap(t){const i=this.v.bodyBounds,e=i.getSize(new _).length()*1.2,a=i.getCenter(new _),l=t.projectPoint(a,new _).addScaledVector(t.normal,-4e-4);this.cap.position.copy(l),this.cap.quaternion.setFromUnitVectors(new _(0,0,1),t.normal),this.cap.scale.setScalar(e),this.cap.updateMatrixWorld(!0)}render(t,i,e=this.v.camera){const a=this.v.renderer,l=e.layers.mask;e.layers.enableAll();const c=a.getRenderTarget(),f=a.getClearColor(new b),p=a.getClearAlpha();a.setRenderTarget(t),a.setClearColor(0,0),a.clear(!0,!0,!1),a.render(i,e),a.setRenderTarget(c),a.setClearColor(f,p),e.layers.mask=l}idSize(){const{w:t,h:i}=this.v.viewSize,e=Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(12e5/Math.max(1,t*i)));return[Math.max(1,Math.round(t*e)),Math.max(1,Math.round(i*e))]}beforeRender(){if(this.disposed)return;const t=this.v.sectionPlane,i=!!t&&!this.v.exploded;if(this.cap.visible=i,!i){this.seen="",this.hideLabels();return}this.syncProxies(),this.placeCap(t);const[e,a]=this.idSize();if(this.idRT.width!==e||this.idRT.height!==a){this.idRT.setSize(e,a),this.countRT.setSize(e,a);for(const h of this.layers)h.dispose();this.layers=[]}this.capU.uTexel.value.set(1/e,1/a);const l=this.v.camera,{w:c,h:f}=this.v.viewSize,p=`${l.matrixWorld.elements.map(h=>h.toFixed(4)).join(",")}|${l.projectionMatrix.elements[0].toFixed(4)}|${t.normal.toArray().join(",")},${t.constant.toFixed(4)}|${this.v.sliceTextures.state.version}|${c}x${f}|${this.proxies.size}`;p!==this.seen?(this.seen=p,this.settled=!1,this.hideLabels(),this.render(this.idRT,this.idScene),this.render(this.countRT,this.countScene),clearTimeout(this.settleTimer),this.settleTimer=window.setTimeout(()=>{this.settled=!0,this.v.invalidate()},260)):this.settled&&(this.settled=!1,this.peel(),this.combineInto(this.idRT),this.makeLabels())}peel(){const[t,i]=this.idSize();if(!this.layers.length)for(let o=0;o<5;o++){const v=new ae(t,i,ie);this.layers.push(new T(t,i,{minFilter:g,magFilter:g,depthBuffer:!0,depthTexture:v,generateMipmaps:!1}))}this.peelU.uSize.value.set(t,i),this.idScene.overrideMaterial=this.peelMat;const e=(o,v,m)=>{this.peelMat.side=v,this.peelU.uPeel.value=m?1:0,this.peelU.uBack.value=v===F?1:0,this.peelU.uPrev.value=(m==null?void 0:m.depthTexture)??null,this.render(this.layers[o],this.idScene)},[a,l,c,f,p]=this.layers;e(0,D,null),e(1,D,a),e(2,F,null),e(3,F,c),e(4,F,f),this.idScene.overrideMaterial=null;const h=this.combine.material.uniforms;[h.uF0.value,h.uF1.value,h.uB0.value,h.uB1.value,h.uB2.value]=[a,l,c,f,p].map(o=>o.texture),[h.uDF0.value,h.uDF1.value,h.uDB0.value,h.uDB1.value,h.uDB2.value]=[a,l,c,f,p].map(o=>o.depthTexture)}combineInto(t){this.render(t,this.combineScene,this.quadCam)}hideLabels(){this.opts.onLabels(null,null)}makeLabels(){if(this.disposed||!this.v.sectionPlane||!this.layers.length)return;const{w:t,h:i}=this.v.viewSize,e=I,a=Math.max(1,Math.round(I*i/Math.max(1,t)));this.labelRT.height!==a&&this.labelRT.setSize(e,a),this.combineInto(this.labelRT);const l=new Uint8Array(e*a*4);this.v.renderer.readRenderTargetPixels(this.labelRT,0,0,e,a,l);const c=new Int32Array(e*a).fill(-1),f=new Map;let p=0;for(let n=0;n<e*a;n++){const r=l[n*4+1];if(r<64||(p++,r>=128))continue;const s=l[n*4]+(r-64)*256,u=this.B.nodeOfMesh[s]??-1;u<0||(c[n]=u,f.set(u,(f.get(u)??0)+1))}const h=this.levelOf(f);if(!p){this.opts.onLabels([],h);return}const o=new Float32Array(e*a),v=(n,r)=>c[r]===c[n];for(let n=0;n<a;n++)for(let r=0;r<e;r++){const s=n*e+r;if(c[s]<0)continue;let u=r>0&&n>0&&r<e-1&&n<a-1?1e9:3;r>0&&(u=Math.min(u,v(s,s-1)?o[s-1]+3:3)),n>0&&(u=Math.min(u,v(s,s-e)?o[s-e]+3:3)),r>0&&n>0&&(u=Math.min(u,v(s,s-e-1)?o[s-e-1]+4:4)),r<e-1&&n>0&&(u=Math.min(u,v(s,s-e+1)?o[s-e+1]+4:4)),o[s]=u}for(let n=a-1;n>=0;n--)for(let r=e-1;r>=0;r--){const s=n*e+r;if(c[s]<0)continue;let u=o[s];r<e-1&&(u=Math.min(u,v(s,s+1)?o[s+1]+3:3)),n<a-1&&(u=Math.min(u,v(s,s+e)?o[s+e]+3:3)),r<e-1&&n<a-1&&(u=Math.min(u,v(s,s+e+1)?o[s+e+1]+4:4)),r>0&&n<a-1&&(u=Math.min(u,v(s,s+e-1)?o[s+e-1]+4:4)),o[s]=u}const m=new Map;for(let n=0;n<e*a;n++){const r=c[n];if(r<0)continue;const s=m.get(r);(!s||o[n]>s.d)&&m.set(r,{i:n,d:o[n]})}const y=n=>{var s;const r=(s=this.B.data.nodes[this.B.systemOf(n)])==null?void 0:s.i;return r==="visceral"||r==="cardiovascular"||r==="nervous"||r==="lymphoid"?5:r==="skeletal"?1.5:.6},j=Math.max(6,p*.002),z=[...f.entries()].filter(([n,r])=>{var s;return r>=j&&(((s=m.get(n))==null?void 0:s.d)??0)>=3}).sort((n,r)=>r[1]*y(r[0])-n[1]*y(n[0])).slice(0,this.opts.maxLabels()*3).map(([n,r])=>{const s=m.get(n).i,u=s%e,W=Math.floor(s/e);return{node:n,x:(u+.5)/e*t,y:(1-(W+.5)/a)*i,share:r/p}});this.opts.onLabels(z,h)}levelOf(t){var c;const i=this.v.sectionPlane;if(!i||Math.abs(i.normal.y)<.9)return null;let e=-1,a=0,l="";for(const[f,p]of t){const h=((c=this.B.data.nodes[f])==null?void 0:c.i)??"",o=/^skeletal\.vertebra_([ctl])(\d+)$/.exec(h)??/^joints\.intervertebral_disc_([ctl])(\d+)_([ctls])(\d+)$/.exec(h);if(!o||p<=a)continue;a=p,e=f;const v=(m,y)=>`${m==="t"?"Th":m.toUpperCase()}${y}`;l=o.length>3?`${v(o[1],o[2])}–${v(o[3],o[4])}`:v(o[1],o[2])}return e>=0?l:null}refresh(){this.seen="",this.v.invalidate()}dispose(){var t;this.setCT(!1),this.disposed=!0,clearTimeout(this.settleTimer),this.v.sliceHook&&(this.v.sliceHook=null),this.v.scene.remove(this.cap),this.cap.geometry.dispose(),this.capLit.dispose(),this.capCT.dispose(),this.cap.userData.aoMaterial.dispose(),this.idMat.dispose(),this.countMat.dispose(),this.idRT.dispose(),this.countRT.dispose(),this.labelRT.dispose();for(const i of this.layers)(t=i.depthTexture)==null||t.dispose(),i.dispose();this.peelMat.dispose(),this.combine.material.dispose(),this.combine.geometry.dispose(),this.maskTex.dispose(),this.v.invalidate()}}export{he as BodySlice};
