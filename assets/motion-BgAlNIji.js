const M=.8571428571428571,F=60/13,R=6,E=[.009,1.335,.08],p=[{key:"ventricles",name:{en:"Ventricles",bg:"Камери"},match:/^cardiovascular\.((left|right)_ventricle|arteries_of_heart|cardiac_veins|.*(papillary|leaflet|coronary|interventricular|circumflex_artery_of_heart|inferolateral_branch|coronary_sinus|cardiac_vein|vein_of_left_ventricle).*)$/,kind:"beat",amp:.12,phase:"ventricle",pivot:"centre",pivotFrom:/^cardiovascular\.(left|right)_(ventricle|atrium)$/,rank:1},{key:"atria",name:{en:"Atria",bg:"Предсърдия"},match:/^cardiovascular\.(left|right)_(atrium|auricle)$/,kind:"beat",amp:.1,phase:"atrium",pivot:"centre",pivotFrom:/^cardiovascular\.(left|right)_(ventricle|atrium)$/,rank:1},{key:"lungs",name:{en:"Lungs",bg:"Бели дробове"},match:/^(visceral\.(.*lobe_of_(left|right)_lung|.*bronch.*|pleura)|cardiovascular\.(.*_of_(left|right)_lung|(left|right)_pulmonary_artery))$/,kind:"breathe",amp:1,scale:[.03,.085,.045],pivot:"top",pivotFrom:/^visceral\..*lobe_of_(left|right)_lung$/,rank:1},{key:"diaphragm",name:{en:"Diaphragm",bg:"Диафрагма"},match:/^muscular\.(diaphragm|diaphragmatic_fascia)$/,kind:"dome",axis:[0,-1,.1],amp:.01,pivot:"centre",rank:1},{key:"ribs",name:{en:"Ribs",bg:"Ребра"},match:/^skeletal\.(ribs|sternum|costal_cartilages)$/,kind:"hinge",axis:[0,.55,.85],toward:[0,0,1],amp:.004,pivot:"back",rank:1},{key:"oesophagus",name:{en:"Oesophagus",bg:"Хранопровод"},match:/^visceral\.oesophagus$/,kind:"wave",axis:[0,-1,0],amp:.003,period:9,wave:.3,sharp:10,pivot:"top",rank:2},{key:"stomach",name:{en:"Stomach",bg:"Стомах"},match:/^visceral\.(stomach|mucosa_of_stomach)$/,kind:"wave",axis:[-.75,-.55,.3],amp:.005,period:20,wave:.1,sharp:6,ride:[0,-.008,0],pivot:"centre",rank:2},{key:"small-bowel",name:{en:"Small intestine",bg:"Тънко черво"},match:/^visceral\.(small_intestine|duodenum|jejunum|ileum)$/,kind:"wave",axis:[.3,-1,.2],amp:.0025,period:5.5,wave:.06,sharp:4,wobble:[40,1.2],ride:[0,-.005,0],pivot:"centre",rank:2},{key:"colon",name:{en:"Large intestine",bg:"Дебело черво"},match:/^visceral\.(colon|large_intestine|taeniae_coli|.*colon|vermiform_appendix)$/,kind:"wave",axis:[-1,.2,0],amp:.002,period:15,wave:.09,sharp:3,wobble:[25,.9],ride:[0,-.005,0],pivot:"centre",rank:2},{key:"peritoneum",name:{en:"Omentum, mesentery",bg:"Оментум, мезентериум"},match:/^visceral\.(greater_omentum|lesser_omentum|mesocolon|meso_appendix|mesentery)$/,kind:"hinge",axis:[0,-1,0],toward:[0,0,0],amp:.005,pivot:"centre",rank:2},{key:"abdomen",name:{en:"Liver, spleen, kidneys",bg:"Черен дроб, слезка, бъбреци"},match:/^(visceral\.(liver|.*segment_of_liver.*|gallbladder|pancreas|kidney_[lr]|suprarenal_gland_[lr])|lymphoid\.spleen)$/,kind:"hinge",axis:[0,-1,.12],toward:[0,0,0],amp:.01,pivot:"centre",rank:2},{key:"blink",name:{en:"Eyelids",bg:"Клепачи"},match:/^(regions\.(eyelashes|orbital_region)_[lr]|muscular\.(superior_tarsus|palpebral_part_of_orbicularis_oculi)_[lr])$/,kind:"blink",amp:.7,period:3.5,radius:.016,pivot:"centre",pivotFrom:/^regions\.eyelashes_l$/,offset:[0,0,-.011],rank:2},{key:"arteries",name:{en:"Arterial pulse",bg:"Артериален пулс"},match:/^cardiovascular\.(arterial_system|.*(arter|aort|_arch|brachiocephalic_trunk|coeliac_trunk|pulmonary_trunk|thyrocervical_trunk|costocervical_trunk).*)$/,kind:"pulse",amp:.1,pivot:"centre",rank:2}],V=16,H={wave:1,breathe:2,dome:3,hinge:4,beat:5,pulse:6,blink:7};function q(e){return e==="low"?1:2}function W(e,a=[],n=2){for(let i=0;i<p.length;i++){const t=p[i];if(!(t.rank>n)&&(t.match.test(e)||a.some(o=>t.match.test(o))))return i}return-1}function I(e){return e.replace(/^re:/,"").replace(/\/\*$/,"").replace(/\[[^\]]*\]/g,"").replace(/[\\^$?*+]/g,"")}function G(e,a=2){const n=e.filter(o=>!o.startsWith("-")).map(I);let i=-1,t=0;return p.forEach((o,s)=>{if(o.rank>a)return;const c=n.filter(r=>o.match.test(r)).length;c>t&&(i=s,t=c)}),i}function X(e,a){const n=p[e],i=n.pivotFrom??n.match;return a.some(t=>i.test(t))}function J(e,a,n){const i=p[e],t=[0,1,2].map(r=>(a[r]+n[r])/2);if(i.pivot==="top"&&(t[1]=n[1]),i.pivot==="back"&&(t[2]=a[2]),i.offset)for(let r=0;r<3;r++)t[r]+=i.offset[r];const o=n[0]-a[0],s=n[2]-a[2],c=i.kind==="dome"?Math.max(o,s)/2:i.kind==="hinge"?Math.max(s,.001):i.kind==="blink"?i.radius??.016:0;return{pivot:t,extent:c}}const K=e=>{const a=Math.hypot(...e)||1;return[e[0]/a,e[1]/a,e[2]/a]};function S(e,a,n=new Float32Array(16),i=0){const t=p[e],o=K(t.axis??[0,-1,0]),s=[H[t.kind],t.amp,t.kind==="pulse"?R:t.period??1,t.kind==="wave"?t.sharp??6:t.phase==="atrium"?1:0],c=[o[0],o[1],o[2],t.wave??1];let r=[0,0,0,a];t.kind==="wave"&&t.wobble&&(r=[t.wobble[0],t.wobble[1],0,a]),t.kind==="breathe"&&(r=[...t.scale??[0,0,0],a]),t.kind==="hinge"&&(r=[...t.toward??[0,0,0],a]);const f=[...t.ride??[0,0,0],0];return n.set([...s,...c,...r,...f],i),n}function Q(e,a,n,i=1){const t=a?a.length:e.length/3;let o=0,s=0,c=0,r=0;for(let l=0;l<t;l++){const m=a?a[l]:l;o+=e[m*3],s+=e[m*3+1],c+=e[m*3+2],r++}if(!r)return .0015;o/=r,s/=r,c/=r;let f=0,u=0;for(let l=0;l+2<t;l+=3){const m=a?a[l]:l,h=a?a[l+1]:l+1,v=a?a[l+2]:l+2,d=e[m*3]-o,k=e[m*3+1]-s,b=e[m*3+2]-c,y=e[h*3]-o,g=e[h*3+1]-s,_=e[h*3+2]-c,L=e[v*3]-o,w=e[v*3+1]-s,x=e[v*3+2]-c,T=g*x-_*w,P=_*L-y*x,D=y*w-g*L;u+=(d*T+k*P+b*D)/6;const A=y-d,z=g-k,C=_-b,B=L-d,$=w-k,O=x-b;f+=Math.hypot(z*O-C*$,C*B-A*O,A*$-z*B)/2}return f<=0?.0015:Math.min(.014,Math.max(4e-4,2*Math.abs(u)/f*i))}const j=e=>(e%1+1)%1;function U(e,a=M){const n=j(e/a);return n<.35?Math.sin(Math.PI*n/.35):0}const N=`
uniform float uLifeT;
uniform float uLifeHeart;
uniform float uLifeBreath;
uniform float uLifeOn;
uniform vec3 uLifeAo;
float lifeBreath() { float ph = fract(uLifeT / uLifeBreath); return ph < 0.4 ? smoothstep(0.0, 1.0, ph / 0.4) : 1.0 - smoothstep(0.0, 1.0, (ph - 0.4) / 0.6); }
float lifeVent() { float ph = fract(uLifeT / uLifeHeart); return smoothstep(0.0, 0.12, ph) * (1.0 - smoothstep(0.3, 0.45, ph)); }
float lifeAtr() { float ph = fract(uLifeT / uLifeHeart); return smoothstep(0.82, 0.9, ph) * (1.0 - smoothstep(0.9, 0.98, ph)); }
float lifePress(float t) { float ph = fract(t / uLifeHeart); return ph < 0.12 ? smoothstep(0.0, 0.12, ph) : exp(-(ph - 0.12) * 4.0); }
float lifeBlink(float period) { float ph = mod(uLifeT, period); return ph < 0.1 ? smoothstep(0.0, 0.1, ph) : 1.0 - smoothstep(0.1, 0.32, ph); }
vec3 lifeMove(vec3 p, vec3 n, vec4 A, vec4 B, vec4 C, vec4 D, vec3 piv, float k) {
  int kind = int(A.x + 0.5);
  vec3 d = p - piv;
  float br = lifeBreath();
  vec3 o = D.xyz * br;
  if (kind == 1) {
    float s = dot(d, B.xyz) / B.w - uLifeT / A.z;
    if (C.x > 0.0) s += C.y * sin(dot(p, vec3(C.x, C.x * 0.71, C.x * 1.37)));
    o -= n * (A.y * pow(0.5 + 0.5 * cos(6.2831853 * s), A.w));
  } else if (kind == 2) {
    vec3 e = d; e.y = min(e.y, 0.0);
    o += e * C.xyz * br;
  } else if (kind == 3) {
    float w = 1.0 - smoothstep(0.3, 1.0, length(d.xz) / C.w);
    o += B.xyz * (A.y * br * w);
  } else if (kind == 4) {
    float w = dot(C.xyz, C.xyz) > 0.0 ? clamp(dot(d, C.xyz) / C.w, 0.0, 1.0) : 1.0;
    o += B.xyz * (A.y * br * w);
  } else if (kind == 5) {
    o -= d * (A.y * (A.w < 0.5 ? lifeVent() : lifeAtr()));
  } else if (kind == 6) {
    o += n * (A.y * k * lifePress(uLifeT - length(p - uLifeAo) / A.z));
  } else if (kind == 7) {
    // One eye places the pivot; the other is its mirror image.
    d = p - vec3(sign(p.x) * abs(piv.x), piv.yz);
    float w = smoothstep(-0.003, 0.002, d.y) * smoothstep(-0.006, 0.0, d.z) * (1.0 - smoothstep(C.w, C.w * 1.7, length(d)));
    float a = A.y * lifeBlink(A.z) * w;
    float c = cos(a), s = sin(a);
    o += vec3(0.0, d.y * c - d.z * s - d.y, d.y * s + d.z * c - d.z);
  }
  return o * uLifeOn;
}`;function Y(e=M,a=F){return{uLifeT:{value:0},uLifeHeart:{value:e},uLifeBreath:{value:a},uLifeOn:{value:1},uLifeAo:{value:[...E]}}}function Z(e,a,n,i,t,o=0){const s=Array.from(S(n,t)),c={uLifeA1:{value:s.slice(0,4)},uLifeB1:{value:s.slice(4,8)},uLifeC1:{value:s.slice(8,12)},uLifeD1:{value:s.slice(12,16)},uLifeP1:{value:[...i]},uLifeK1:{value:o}},r=e.onBeforeCompile,f=e.customProgramCacheKey;e.onBeforeCompile=(u,l)=>{r.call(e,u,l),Object.assign(u.uniforms,a,c),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
${N}
uniform vec4 uLifeA1;
uniform vec4 uLifeB1;
uniform vec4 uLifeC1;
uniform vec4 uLifeD1;
uniform vec3 uLifeP1;
uniform float uLifeK1;`).replace("#include <begin_vertex>",`#include <begin_vertex>
if (uLifeOn > 0.0) transformed += lifeMove(transformed, normalize(objectNormal), uLifeA1, uLifeB1, uLifeC1, uLifeD1, uLifeP1, uLifeK1);`)},e.customProgramCacheKey=()=>`${f.call(e)}|life`}export{F as B,M as H,N as L,p as M,R as P,G as a,Z as b,W as c,U as d,I as e,V as f,X as g,S as h,q as l,Y as m,J as p,Q as t};
