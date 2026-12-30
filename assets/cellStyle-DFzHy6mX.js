var O=Object.defineProperty;var W=(t,e,a)=>e in t?O(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var c=(t,e,a)=>W(t,typeof e!="symbol"?e+"":e,a);import{Z as G,ay as b,az as P,aA as F,aB as B,aC as $,o as U,aD as E,aE as H,G as K,d as N,a as Q,V as D,aF as A,v as Z,C as j,$ as Y,_ as J,I as X,M as ee,E as te,Q as ae,aG as re}from"./three-B2nJ7DWL.js";const R="ma-cell-look";function se(){if(typeof location<"u"){const t=new URLSearchParams(location.search).get("cell");if(t==="0")return"real";if(t==="1")return"art"}try{return localStorage.getItem(R)==="real"?"real":"art"}catch{return"art"}}function me(t){try{localStorage.setItem(R,t)}catch{}_.value=t==="art"?1:0}const _={value:se()==="art"?1:0},ne=`
  if (uCellArt > 0.0) {
    vec3 nA = normalize(normal);
    vec3 vA = normalize(vViewPosition);
    // One soft light from the top left of the picture, never darker than 55 %.
    float lA = dot(nA, normalize(vec3(-0.45, 0.6, 0.66)));
    float shA = 0.55 + 0.45 * smoothstep(-0.45, 0.85, lA);
    // Round shapes darken a little towards their outline, as in a painted illustration.
    shA *= mix(0.7, 1.0, smoothstep(0.0, 0.6, abs(dot(nA, vA))));
    vec3 baseA = diffuseColor.rgb;
    float yA = dot(baseA, vec3(0.2126, 0.7152, 0.0722));
    baseA = max(mix(vec3(yA), baseA, 1.25), 0.0);
    vec3 artA = baseA * shA * 1.08 + totalEmissiveRadiance;
    outgoingLight = mix(outgoingLight, artA, uCellArt);
  }
`,k=new WeakSet;function oe(t){if(k.has(t))return;const e=t;if(!e.isMeshStandardMaterial&&!e.isMeshLambertMaterial&&!e.isMeshPhongMaterial)return;k.add(t);const a=t.onBeforeCompile,s=`${t.customProgramCacheKey()}|cellArt`;t.onBeforeCompile=(r,i)=>{a.call(t,r,i),r.uniforms.uCellArt=_,r.fragmentShader=r.fragmentShader.replace("void main() {",`uniform float uCellArt;
void main() {`).replace("#include <opaque_fragment>",`${ne}
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>s,t.needsUpdate=!0}function pe(t){return t.traverse(e=>{const a=e.material;if(!(!a||e.isSprite||e.isPoints))for(const s of Array.isArray(a)?a:[a])oe(s)}),t}function ve(t){const e=new Y(t,new G(1,1,{type:J,samples:0,depthTexture:new b(1,1)}));return e.renderTarget2.depthTexture=new b(1,1),e}const q=`
        #include <packing>
        uniform sampler2D tDepth;
        uniform float near, far;
        uniform vec2 step;
        varying vec2 vUv;
        // 1 / view depth: changes linearly across the picture of any flat surface, however tilted.
        float iw(vec2 uv) {
          float d = texture2D(tDepth, uv).x;
          return d >= 1.0 ? 0.0 : 1.0 / max(1e-4, -perspectiveDepthToViewZ(d, near, far));
        }
        // How much this pixel stands in front of the line through its two neighbours on one axis.
        float rise(vec2 o, float w) {
          return (2.0 * w - iw(vUv + o) - iw(vUv - o)) / max(w, 1e-6);
        }
        // The edge of a nearer shape over something behind it (not a tilted or gently curved surface).
        float edge() {
          float w = iw(vUv);
          float k = max(max(rise(vec2(step.x, 0.0), w), rise(vec2(0.0, step.y), w)),
                        max(rise(step, w), rise(vec2(step.x, -step.y), w)) * 0.8);
          return w > 0.0 ? smoothstep(0.06, 0.16, k) : 0.0;
        }
`,ie=`
        ${q}
        uniform sampler2D tDiffuse;
        uniform float amount;
        void main() {
          vec4 c = texture2D(tDiffuse, vUv);
          gl_FragColor = vec4(mix(c.rgb, c.rgb * 0.16, edge() * amount), c.a);
        }`,le=`
        ${q}
        uniform float amount;
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, edge() * amount);
        }`;class ge extends H{constructor(a){super();c(this,"quad");c(this,"mat");this.camera=a,this.mat=new P({uniforms:{tDiffuse:{value:null},tDepth:{value:null},near:{value:.1},far:{value:100},step:{value:new U(1,1)},amount:{value:.88}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:ie,depthTest:!1,depthWrite:!1}),this.quad=new E(this.mat)}setSize(a,s){const r=Math.max(1,Math.round(s/620));this.mat.uniforms.step.value.set(r/Math.max(1,a),r/Math.max(1,s))}render(a,s,r){const i=this.mat.uniforms;i.tDiffuse.value=r.texture,i.tDepth.value=r.depthTexture,i.near.value=this.camera.near,i.far.value=this.camera.far,a.setRenderTarget(this.renderToScreen?null:s),this.clear&&a.clear(),this.quad.render(a)}dispose(){this.mat.dispose(),this.quad.dispose()}}const g={ribosome:"#d56fa4",protein:"#a9b8ec",mitochondrion:"#f0a25a",vesicle:"#f2d572",fibre:"#7fc98c"};function ue(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function ce(t){const e=new A(t,0),a=new A(t*.68,0).translate(t*.55,t*.62,0),s=re([e,a]);return s.computeVertexNormals(),s}function we(t){const e=ue(t.seed),a=new K;a.name="cell-crowd";const s=t.light?.4:1,r=t.unit,[i,d,w]=t.min,[o,l,m]=t.max,y=new ae,M=new te,C=new N,S=new Q,p=new D,L=new D,v=(n,f,z,V,I)=>{const x=Math.round(z*s);if(x<=0)return;const u=new X(n,new ee({color:"#ffffff",roughness:.7}),x);let h=0;for(let T=0;h<x&&T<x*30;T++)p.set(i+e()*(o-i),d+e()*(l-d),w+e()*(m-w)),t.keep(p.x,p.y,p.z,V)&&(M.set(e()*Math.PI*2,e()*Math.PI*2,e()*Math.PI*2),y.setFromEuler(M),L.set(...I(h)),C.compose(p,y,L),u.setMatrixAt(h,C),S.set(f).offsetHSL((e()-.5)*.04,(e()-.5)*.1,(e()-.5)*.12),u.setColorAt(h,S),h++);u.count=h,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.computeBoundingSphere(),a.add(u)};if(t.ribosomes&&v(ce(r),g.ribosome,t.ribosomes,r*1.3,()=>[1,1,1]),t.proteins&&v(new A(r*.55,0),g.protein,t.proteins,r*.6,()=>{const n=.7+e()*.7;return[n,n*(.8+e()*.4),n]}),t.mitochondria){const n=new Z(r*3.2,r*8,4,10);v(n,g.mitochondrion,t.mitochondria,r*8,()=>{const f=.8+e()*.5;return[f,f*(.8+e()*.6),f]})}if(t.vesicles&&v(new A(r*2.2,2),g.vesicle,t.vesicles,r*3,()=>{const n=.6+e()*.8;return[n,n,n]}),t.fibres){const n=new j(r*.4,r*.4,r*18,5,1,!0);v(n,g.fibre,t.fibres,r*12,()=>[1,.6+e()*.7,1])}return a}function de(t){const e=Array.isArray(t)?t:[t];return e.length>0&&e.every(a=>a.transparent&&(a.opacity<1||!a.depthWrite))}class xe{constructor(){c(this,"target",new G(1,1,{depthTexture:new b(1,1)}));c(this,"mat");c(this,"quad");c(this,"muted",[]);c(this,"hidden",[]);this.mat=new P({uniforms:{tDepth:{value:null},near:{value:.1},far:{value:100},step:{value:new U(1,1)},amount:{value:.78}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:le,transparent:!0,blending:$,blendSrc:B,blendDst:F,depthTest:!1,depthWrite:!1}),this.quad=new E(this.mat)}setSize(e,a){this.target.setSize(Math.max(1,e),Math.max(1,a));const s=Math.max(1,Math.round(a/620));this.mat.uniforms.step.value.set(s/Math.max(1,e),s/Math.max(1,a))}render(e,a,s){a.traverseVisible(o=>{const l=o;if(l.isMesh&&!de(l.material))for(const m of Array.isArray(l.material)?l.material:[l.material])m.colorWrite&&(m.colorWrite=!1,this.muted.push(m));else(l.isMesh||o.isPoints||o.isLine||o.isSprite)&&(o.visible=!1,this.hidden.push(o))});const r=a.background;a.background=null;const i=e.getRenderTarget();e.setRenderTarget(this.target),e.clear(),e.render(a,s),a.background=r;for(const o of this.muted)o.colorWrite=!0;for(const o of this.hidden)o.visible=!0;this.muted.length=0,this.hidden.length=0;const d=this.mat.uniforms;d.tDepth.value=this.target.depthTexture,d.near.value=s.near,d.far.value=s.far,e.setRenderTarget(i);const w=e.autoClear;e.autoClear=!1,this.quad.render(e),e.autoClear=w}dispose(){this.target.dispose(),this.mat.dispose(),this.quad.dispose()}}export{_ as CELL_ART,g as CROWD_COLORS,xe as CellOutline,ge as CellStylePass,se as cellLook,we as crowd,ve as depthComposer,pe as illustrate,me as setCellLook};
