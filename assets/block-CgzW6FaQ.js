const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./main-D5tcG5a1.js","./modulepreload-polyfill-B5Qt9EMX.js","./main-DvcS_x4d.css"])))=>i.map(i=>d[i]);
import{_ as ge,t as D}from"./main-D5tcG5a1.js";import{w as ye}from"./glWatch-D0zH_2zX.js";import"./modulepreload-polyfill-B5Qt9EMX.js";const e=(p,h)=>({en:p,bg:h}),k=e("Across","Напречно"),I=e("Along","Надлъжно"),v=e("Oblique","Косо"),L=e("Parallel to the surface","Успоредно на повърхността"),T=e("At right angles to the surface","Перпендикулярно на повърхността"),xe=`
float gId; uniform float uSlide;
const vec3 EOS=vec3(.91,.62,.75), EOSD=vec3(.80,.42,.60), EOSL=vec3(.96,.82,.89), NUC=vec3(.27,.15,.48), NUCL=vec3(.50,.37,.70), RBC=vec3(.85,.20,.30), CLR=vec3(.985,.965,.98);
float h1(float n){ return fract(sin(n)*43758.5453); }
float h2(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.y); }
float h3(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
vec2 h22(vec2 p){ float n=h2(p); return vec2(n,h2(p+n*17.3+3.1)); }
vec3 h33(vec3 p){ float n=h3(p); return vec3(n,h3(p+n*13.7+1.7),h3(p+n*7.9+5.3)); }
float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ return .5*vn(p)+.25*vn(p*2.03+7.)+.125*vn(p*4.1+3.)+.0625*vn(p*8.3+1.); }
// Cells: distance to the wall (x), random number of the cell (y), and from its centre to p (gC).
vec3 gC; vec2 gC2;
vec2 vor3(vec3 x,float jit){ vec3 n=floor(x),f=x-n; float a=9.,b=9.,id=0.; vec3 ra=vec3(0);
  for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec3 g=vec3(i,j,k); vec3 o=.5+jit*(h33(n+g)-.5); vec3 r=g+o-f; float d=dot(r,r);
    if(d<a){ b=a; a=d; ra=r; id=h3(n+g+91.7); } else if(d<b) b=d; }
  gC=-ra; return vec2((sqrt(b)-sqrt(a))*.5,id); }
vec2 vor2(vec2 x,float jit){ vec2 n=floor(x),f=x-n; float a=9.,b=9.,id=0.; vec2 ra=vec2(0);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 g=vec2(i,j); vec2 o=.5+jit*(h22(n+g)-.5); vec2 r=g+o-f; float d=dot(r,r);
    if(d<a){ b=a; a=d; ra=r; id=h2(n+g+47.3); } else if(d<b) b=d; }
  gC2=-ra; return vec2((sqrt(b)-sqrt(a))*.5,id); }
vec3 nuc(vec3 p,float id){ return mix(NUC,NUCL,.25+.5*vn(p*1.7+id*40.)); }
// Loose connective tissue: pink wavy bundles, a few nuclei, pale between.
vec3 loose(vec3 p,float dens){ float w=fbm(p*.09); vec3 q=p+9.*vec3(w,fbm(p*.09+11.),fbm(p*.09+23.));
  float f=smoothstep(.40,.62,vn(q*vec3(.09,.42,.42)))+.8*smoothstep(.5,.68,vn(q.yzx*vec3(.42,.10,.40)+9.));
  vec3 c=mix(EOSL,mix(EOS,EOSD,.35*vn(p*.6)),clamp(f*dens,0.,1.));
  vec2 v=vor3(p*.085,1.); if(v.y>.55 && length(gC*vec3(.55,1.5,1.4))<.13) c=nuc(p,v.y);
  return c; }
// One layer of tall or cubic cells on a surface: q the point pushed onto the surface, s its height 0 (base) .. 1 (top).
vec3 epi(vec3 q,float s,float w,float nh,float nr){ vec2 v=vor3(q/w,.75); vec3 c=mix(EOS,EOSL,.25+.35*s+.25*vn(q*1.3)); c=mix(EOSD*.9,c,smoothstep(.02,.09,v.x));
  float d=length(vec2(length(gC)*w,(s-nh-(v.y-.5)*.12)*nr*2.)); if(d<nr*.62) c=nuc(q*2.+s*9.,v.y); return c; }
float seg(vec3 p,vec3 a,vec3 b){ vec3 d=b-a; return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.)); }
`,le=`
// Layers of cells from the basal one (h=0) to the surface (h=1).
vec3 strat(vec3 p,float h,float thick,bool ker,out float zone){ float L=h*thick*(.6+.55*h); L+=.35*(vn(p*.12)-.5); float k=floor(L); float n=floor(thick*1.15); float u=clamp(k/n,0.,1.);
  float w=mix(5.2,17.,u*u*.9+u*.1); vec2 v=vor2(p.xz/w+k*vec2(3.7,1.9),.85); float fl=fract(L);
  vec3 c=mix(mix(EOSD,EOS,.45),EOSL,smoothstep(.0,.8,u)); if(k<1.) c=mix(c,NUCL,.28); c*=.95+.1*vn(p*1.1);
  float wall=min(v.x*w*.55,min(fl,1.-fl)*mix(6.,2.6,u)); c=mix(mix(c,EOSD,.75),c,smoothstep(.15,.75,wall));
  float r=length(vec2(length(gC2)*w,(fl-.5)*mix(6.5,3.4,u)*1.0)); float R=mix(2.35,2.0,u);
  if(length(vec2(length(gC2)*w/mix(1.,2.1,u),(fl-.5)*mix(5.5,4.6,u)))<R*.85 && (v.y>.12||k<1.)) c=nuc(p,v.y);
  zone=k<1.?1.:u<.6?2.:3.; return c; }
`,ee={epithelium:[{id:"ss",name:"ss-nonkeratinized",parts:[e("basal layer: cuboidal cells","базален слой: кубични клетки"),e("middle layers: polyhedral cells","средни слоеве: многоъгълни клетки"),e("surface: flat cells with nuclei","повърхност: плоски клетки с ядра"),"lamina-propria",e("vessel in a papilla","съд в папила")],planes:[{id:"cross",name:T,says:e("All the layers are seen, from the cuboidal cells at the base to the flat ones on top. This is how it is usually cut.","Виждат се всички слоеве: от кубичните клетки в основата до плоските отгоре. Така се реже обикновено.")},{id:"flat",at:.4,name:L,says:e("Low down, islands of connective tissue appear among the cells: papillae cut across. They are not separate from the rest.","Ниско долу между клетките се появяват острови съединителна тъкан: папили, срязани напречно. Те не са отделени от останалата тъкан.")},{id:"oblique",name:v,says:e("The epithelium looks thicker and with more layers than it is.","Епителът изглежда по-дебел и с повече слоеве, отколкото е.")}],glsl:`${le}
float base(vec2 q){ return -14.+13.*sin(q.x*.115+.6*sin(q.y*.07))*sin(q.y*.105+1.); }
float top(vec2 q){ return 41.+1.6*sin(q.x*.09+q.y*.05)+1.2*vn(vec3(q*.25,3.)); }
float gap(vec3 p){ return (p.y-top(p.xz))*.8; }
vec3 tis(vec3 p){ float b=base(p.xz), t=top(p.xz), h=(p.y-b)/(t-b);
  if(h>0.){ float z; vec3 c=strat(p,h,12.,false,z); gId=z; if(h*(t-b)<.5) c=EOSD*.85; return c; }
  gId=4.; vec3 c=loose(p,.95); vec2 id=floor(vec2(p.x*.115,p.z*.105)/3.1416+.5); vec3 q=p; q.x+=2.*sin(p.y*.2); float r=1e3;
  for(int i=0;i<3;i++){ float a=float(i)*2.1; r=min(r,length(vec2(mod(q.x+a*9.+27.3,54.6)-27.3,mod(q.z+a*17.+30.,60.)-30.))); }
  if(r<3.4&&p.y>-46.){ gId=5.; c=r<2.2?mix(RBC,CLR,.35*vn(p)):EOSD; }
  return c; }`},{id:"sk",name:"ss-keratinized",parts:[e("basal layer: cuboidal cells","базален слой: кубични клетки"),e("middle layers: polyhedral cells","средни слоеве: многоъгълни клетки"),e("upper living layers: flattened cells","горни живи слоеве: сплескани клетки"),"lamina-propria","keratin"],planes:[{id:"cross",name:T,says:e("On top lies the cornified layer: plates of keratin without nuclei.","Най-отгоре е роговият слой: кератинови пластинки без ядра.")},{id:"flat",at:.36,name:L,says:e("Each depth shows a different layer. In the cornified one there are only plates without nuclei.","На всяка дълбочина се вижда друг слой. В роговия има само пластинки без ядра.")},{id:"oblique",name:v,says:e("The papillae are cut at an angle and look longer.","Папилите са срязани под ъгъл и изглеждат по-дълги.")}],glsl:`${le}
float base(vec2 q){ return -18.+14.*sin(q.x*.13+.6*sin(q.y*.07))*sin(q.y*.12+1.); }
float top(vec2 q){ return 24.+2.*sin(q.x*.08+q.y*.06); }
float gap(vec3 p){ float t=46.+2.4*vn(vec3(p.xz*.12,1.))+1.4*sin(p.x*.16); return (p.y-t)*.8; }
vec3 tis(vec3 p){ float b=base(p.xz), t=top(p.xz), h=(p.y-b)/(t-b);
  if(h>1.){ gId=5.; float L=(p.y-t)*.62+.9*vn(p*vec3(.08,.2,.08)); float k=floor(L); vec2 v=vor2(p.xz/13.+k*2.3,.9); float f=fract(L); float cr=smoothstep(.62,.8,f)*smoothstep(.35,.6,vn(vec3(p.xz*.1,k))); vec3 c=mix(vec3(.90,.50,.58),vec3(.95,.70,.74),vn(p*.8)); c=mix(c*.85,c,smoothstep(.0,.12,min(v.x*1.5,f))); return mix(c,CLR,cr); }
  if(h>0.){ float z; vec3 c=strat(p,h,10.,true,z); gId=z; if(z>2.5) c=mix(c,NUCL,.35*smoothstep(.45,.7,vn(p*2.2))); if(h*(t-b)<.5) c=EOSD*.85; return c; }
  gId=4.; return loose(p,1.15); }`},{id:"villi",name:"simple-columnar",parts:["simple-columnar","microvilli","goblet","lamina-propria",e("capillary","капиляр"),e("gland between the villi","жлеза между въсите")],planes:[{id:"cross",at:.5,name:T,says:e("The villi are cut along: fingers of connective tissue covered by one layer of tall cells.","Въсите са срязани по дължина: „пръсти“ от съединителна тъкан, покрити с един слой високи клетки.")},{id:"flat",at:.58,name:L,says:e("High up the villi are separate discs in an empty space. Lower down it turns round: round holes, the glands, in a solid tissue.","Горе въсите са отделни кръгове в празно пространство. По-долу е обратното: кръгли отвори, жлезите, в плътна тъкан.")},{id:"oblique",name:v,says:e("Where the plane runs along the epithelium, one layer looks like several.","Където равнината върви покрай епитела, един слой изглежда като няколко.")}],glsl:`
vec4 vil(vec3 p){ vec2 g=vec2(p.x/34.,p.z/34.); float row=floor(g.y+.5); g.x+=.5*mod(row,2.); vec2 id=floor(g+.5); vec2 c=(id-vec2(.5*mod(row,2.),0.))*34.; vec2 j=(h22(id+5.)-.5)*5.;
  float hgt=28.+10.*h2(id); vec3 a=vec3(c.x+j.x+2.5*sin(p.y*.06+id.x),0.,c.y+j.y+2.*cos(p.y*.05+id.y)); vec3 ax=vec3(a.x,min(p.y,hgt),a.z); return vec4(ax,length(p-ax)); }
vec3 cry(vec3 p){ vec2 g=p.xz/13.; vec2 id=floor(g+.5); vec2 c=id*13.+(h22(id)-.5)*2.; vec4 u=vil(vec3(c.x,-17.,c.y)); return vec3(c,length(p.xz-c)+(u.w<13.5?40.:0.)); }
float gap(vec3 p){ vec4 v=vil(p); float sv=v.w-12.5; float fl=p.y+17.; vec3 k=cry(p); float bot=-41.; float kr=max(k.z-2.6,bot-p.y); float s=min(sv,fl); return max(s,min(-kr,1.-fl))*.85; }
vec3 tis(vec3 p){ vec4 v=vil(p); float dv=12.5-v.w; vec3 k=cry(p); float dk=length(vec2(max(k.z,0.),min(p.y+41.,0.)))-2.6;
  if(p.y>-17.){ if(dv<7.){ vec3 q=v.xyz+normalize(p-v.xyz)*9.; float s=clamp(1.-dv/7.,0.,1.); vec2 c=vor3(q/3.3,.75); gId=1.; vec3 col=epi(q,s,3.3,.3,2.5);
      if(c.y>.80&&s>.42&&length(gC)*3.3<1.75){ gId=3.; col=mix(vec3(.80,.80,.95),CLR,.55*vn(p*2.)); } if(s>.9){ gId=2.; col=mix(vec3(.83,.47,.66),vec3(.90,.62,.76),smoothstep(.03,.14,c.x))*(.93+.12*vn(p*3.)); } if(s<.05) col=EOSD; return col; }
    float r=length((p-v.xyz).xz-vec2(2.6,.6)); if(r<1.6){ gId=5.; return r<1.05?RBC:EOSD; } gId=4.; return loose(p,.8); }
  if(dk<5.2){ gId=6.; vec3 q=vec3(k.xy,max(p.y,-41.)).xzy; q=q+normalize(p-q)*5.; float s=clamp(1.-dk/5.2,0.,1.); vec3 col=epi(q,s,3.,.3,2.3); vec2 c=vor3(q/3.,.75); if(c.y>.82&&s>.5) col=mix(vec3(.80,.80,.95),CLR,.4); return col; }
  gId=4.; if(p.y<-47.) return mix(EOSD,EOS,vn(p*vec3(.1,1.,1.))); return loose(p,.9); }`}],connective:[{id:"tendon",name:"dense-regular",parts:["collagen","fibroblast",e("loose tissue between the bundles","рехава тъкан между сноповете")],planes:[{id:"long",name:I,says:e("Parallel wavy bands. Between them the nuclei of the fibroblasts stand in rows, long and thin.","Успоредни вълнисти ленти. Между тях ядрата на фибробластите са наредени в редици, дълги и тънки.")},{id:"cross",name:k,says:e("The same bundles are now islands, and the nuclei small dots or stars between them.","Същите снопове сега са острови, а ядрата са малки точки или звездички между тях.")},{id:"oblique",name:v,says:e("The bands are short ovals: neither lines nor dots.","Лентите са къси овали: нито линии, нито точки.")}],glsl:`
float gap(vec3 p){ return -1.; }
vec3 tis(vec3 p){ vec2 q=p.yz+vec2(1.7*sin(p.x*.16),1.1*cos(p.x*.16+.5)); vec2 B=vor2(q/34.,.8); float bd=B.x*34.; vec2 v=vor2(q/8.5,.8); float e=v.x*8.5; float n=vn(vec3(p.x*.12,q*2.2));
  if(bd<1.5+.6*vn(p*.2)){ gId=3.; return loose(p,.55); }
  gId=1.; vec3 c=mix(EOS,EOSD,.25+.5*n); c=mix(EOSL,c,smoothstep(.12,.7,e));
  float cell=floor((p.x+v.y*60.)/19.); float x=fract((p.x+v.y*60.)/19.)-.5; float an=h2(vec2(cell,v.y*57.))*6.283, aa=atan(gC2.y,gC2.x), da=abs(atan(sin(aa-an),cos(aa-an))); if(e<1.1&&abs(x)<.30&&h2(vec2(cell,v.y*99.))>.3&&da<.62*sqrt(1.-x*x/.09)){ gId=2.; c=nuc(p,v.y); }
  return c; }`},{id:"fat",name:"white-fat",parts:[e("one large fat droplet","една голяма мастна капка"),e("thin rim of cytoplasm","тънък ръб цитоплазма"),e("nucleus pushed to the side","избутано встрани ядро"),"capillary"],planes:[{id:"cross",name:e("Section","Срез"),says:e("On the section the droplet is left white, so a cell is a thin ring. Most rings show no nucleus: the plane misses it.","В среза капката е оставена бяла, затова клетката е тънък пръстен. В повечето пръстени няма ядро: равнината го пропуска.")},{id:"flat",name:e("Another plane","Друга равнина"),says:e("The cells are balls, so every plane gives rings. A small ring is a cell cut near its edge.","Клетките са топчета, затова всяка равнина дава пръстени. Малък пръстен е клетка, срязана близо до ръба.")}],glsl:`
float gap(vec3 p){ return -1.; }
vec3 tis(vec3 p){ vec2 v=vor3(p/27.,.62); float e=v.x*27.; vec3 c=gC*27.; vec3 d=normalize(h33(vec3(v.y*311.,v.y*77.,3.))-.5); 
  float nn=length(vec3(length(c-d*dot(c,d))*.42,(e-1.05)*1.9,0.)); if(dot(normalize(c),d)>.9&&e<2.4&&nn<2.){ gId=3.; return nuc(p,v.y); }
  if(e<.95){ gId=2.; if(e<.55&&vn(p*.13)>.66){ gId=4.; return mix(RBC,EOSD,step(.35,e)); } return mix(EOSD,EOS,smoothstep(.2,.95,e)); }
  gId=1.; return mix(vec3(.98,.85,.52)*(.92+.12*vn(p*.12)),CLR,uSlide); }`},{id:"node",name:e("Lymph node","Лимфен възел"),parts:[e("capsule and trabeculae","капсула и трабекули"),e("sinus under the capsule","подкапсулен синус"),e("lymphoid follicle (B cells)","лимфен фоликул (B-клетки)"),e("germinal centre","герминативен център"),e("lymphocytes between the follicles","лимфоцити между фоликулите")],planes:[{id:"cross",name:e("Through the capsule","През капсулата"),says:e("Under the capsule is a pale sinus, below it the round follicles. Some have a pale centre, others seem to have none.","Под капсулата е светъл синус, под него кръглите фоликули. Едни имат светъл център, други сякаш нямат.")},{id:"flat",name:L,says:e('Move the plane: a follicle "without" a centre gets one deeper down. It was only cut at its edge.',"Премести равнината: фоликул „без“ център го показва по-надълбоко. Просто е бил срязан в края.")},{id:"oblique",name:v,says:e("The capsule and the sinus look wider than they are.","Капсулата и синусът изглеждат по-широки, отколкото са.")}],glsl:`
float cap(vec3 p){ return 38.-p.y+2.*sin(p.x*.06)*cos(p.z*.07); }
float tra(vec3 p){ vec2 q=p.xz+vec2(4.*sin(p.y*.08),4.*cos(p.y*.07)); vec2 v=vor2(q/74.+.31,.6); return v.x*74.*(1.+max(0.,-p.y)*.03)+.02*max(0.,30.-p.y); }
float gap(vec3 p){ return -min(cap(p)+7.,50.); }
vec3 lym(vec3 p,float s,float dark){ vec2 v=vor3(p/s,.8); float r=length(gC)*s; vec3 c=mix(EOSL,EOS,.4); if(r<s*dark) c=nuc(p,v.y); return c; }
vec3 tis(vec3 p){ float d=cap(p); float t=tra(p); 
  if(d<0.){ gId=1.; vec3 c=mix(EOS,EOSD,.3+.6*vn(p*vec3(.12,1.1,.12))); vec2 v=vor3(p*vec3(.07,.3,.07),.9); if(v.y>.6&&length(gC*vec3(.6,1.,.6))<.2) c=NUC; return c; }
  if(t<1.3){ gId=1.; return mix(EOS,EOSD,.3+.6*vn(p*vec3(1.1,.15,1.1))); }
  float sn=min(d,(t-1.3)*1.2); if(sn<3.2){ gId=2.; vec2 v=vor3(p/3.6,.9); vec3 c=mix(CLR,EOSL,.6*vn(p*.8)); if(v.y>.62&&length(gC)*3.6<1.15) c=nuc(p,v.y); if(v.x*3.6<.18&&v.y>.3) c=EOS; return c; }
  vec3 best=vec3(0); float fd=1e3; for(int i=0;i<7;i++){ float k=float(i); vec3 c=vec3(-36.+36.*mod(k,3.)+8.*h1(k*3.1),mix(13.,20.,h1(k*7.7)),-30.+30.*floor(k/3.)+9.*h1(k*5.3)); float R=12.+3.5*h1(k*9.1); float q=length((p-c)*vec3(1.,.92,1.))-R; if(q<fd){ fd=q; best=vec3(R,0.,0.); } }
  if(fd<0.){ if(-fd>best.x*.27){ gId=4.; return mix(lym(p,3.6,.36),EOSL,.22); } gId=3.; return lym(p,2.15,.5)*.95; }
  gId=5.; return lym(p,3.1,.36); }`}],bonetissue:[{id:"hyaline",name:"hyaline",parts:["perichondrium","chondrocyte",e("darker matrix round the cells","по-тъмен матрикс около клетките"),e("matrix between the groups","матрикс между групите")],planes:[{id:"cross",name:T,says:e("Under the perichondrium the cells are flat and single; deeper they lie in groups in a smooth matrix.","Под перихондъра клетките са плоски и единични; по-надълбоко са на групи в гладък матрикс.")},{id:"flat",name:L,says:e("Move the plane: a group of two cells can turn out to have four. The others were above or below.","Премести равнината: група от две клетки може да се окаже от четири. Другите са били над или под нея.")}],glsl:`
float gap(vec3 p){ return -1.; }
vec3 tis(vec3 p){ float d=37.-p.y+1.5*sin(p.x*.08+p.z*.05);
  if(d<0.){ gId=1.; vec3 c=mix(EOS,EOSD,.2+.6*vn(p*vec3(.1,.9,.12))); vec2 v=vor3(p*vec3(.07,.32,.08),.9); if(v.y>.45&&length(gC*vec3(.55,1.1,.7))<.19) c=NUC; return c; }
  float u=smoothstep(2.,26.,d); vec3 sc=mix(vec3(10.,4.2,10.),vec3(19.),u>.5?1.:0.); bool deep=d>15.; vec3 S=deep?vec3(19.):vec3(11.5,5.6,11.5); vec2 v=vor3(p/S,.7); vec3 c=gC*S; float id=v.y;
  vec3 mat=mix(vec3(.80,.76,.92),vec3(.88,.80,.93),vn(p*.06)); mat=mix(mat,EOSL,(1.-smoothstep(0.,9.,d))*.7);
  int n=deep?(id<.25?1:id<.6?2:4):1; float r=1e3; float R=deep?3.1:2.2; vec3 ce=vec3(0); float ter=1e3; vec3 a=normalize(h33(vec3(id*91.,id*13.,1.))-.5); vec3 b=normalize(cross(a,vec3(.3,1.,.2)));
  for(int i=0;i<4;i++){ if(i>=n) break; float s=i<2?1.:-1.; float t=mod(float(i),2.)<.5?1.:-1.; vec3 o=n==1?vec3(0):n==2?a*3.4*t:a*3.3*t+b*3.3*s; vec3 e=(c-o)*(deep?vec3(1):vec3(.55,1.35,.55)); float q=length(e); if(q<r){ r=q; ce=e; } }
  if(r<R){ gId=2.; if(length(ce-vec3(.5,.3,0.))<R*.36) return nuc(p,id); return r<R*.86?mix(vec3(.90,.84,.94),CLR,.35*vn(p*1.5)):CLR; }
  if(r<R+3.4*(deep?1.:.45)){ gId=3.; return mix(vec3(.60,.52,.82),mat,smoothstep(R,R+3.4*(deep?1.:.45),r)); }
  gId=4.; return mat; }`},{id:"osteon",name:"osteon",parts:["haversian","osteon","osteocyte","canaliculi","volkmann","interstitial"],planes:[{id:"flat",name:k,says:e("Across the bone: rings round a canal. Each ring is a layer of bone, the dark dots are osteocytes.","Напречно на костта: кръгове около канал. Всеки кръг е пластинка кост, тъмните точки са остеоцити.")},{id:"cross",name:I,says:e("Along the bone the same osteons are long bands with a canal down the middle. Here the side canals that join them are seen.","По дължина същите остеони са дълги ивици с канал в средата. Тук се виждат и страничните канали, които ги свързват.")},{id:"oblique",name:v,says:e("The rings become ovals.","Кръговете стават овали.")}],glsl:`
vec2 ost(vec3 p){ vec2 q=p.xz+1.6*vec2(sin(p.y*.035),cos(p.y*.04)); return q; }
float volk(vec3 p){ float y=p.y-9.*sin(p.x*.05)-6.; vec2 q=ost(p); float a=length(vec2(y,q.y-1.5-3.*sin(q.x*.06))); float b=length(vec2(p.y+26.-.25*q.y,q.x-4.)); return min(a,b)-1.7; }
float gap(vec3 p){ vec2 v=vor2(ost(p)/31.,.62); float r=length(gC2)*31.; return max(4.-r,-volk(p))*.8; }
vec3 tis(vec3 p){ vec2 q=ost(p); vec2 v=vor2(q/31.,.62); vec2 c=gC2*31.; float r=length(c), e=v.x*31.; float R=13.5+2.5*v.y; float vk=volk(p);
  vec3 bone=mix(vec3(.93,.70,.72),vec3(.96,.80,.80),vn(p*.1)); if(r<4.7){ gId=1.; return r<4.?RBC:mix(EOSD,NUC,step(.72,vn(p*.5))); } if(vk<.7){ gId=5.; return EOSD; }
  bool in_=r<R&&e>.35; float a=in_?r:dot(q,vec2(.8,.6))+3.*vn(p*.05); float w=2.35; float k=floor(a/w), f=fract(a/w); gId=in_?2.:6.; vec3 col=bone*(.90+.13*smoothstep(.0,.5,abs(f-.5)*2.)+(mod(k,2.)*.045));
  if(in_&&abs(r-R)<.35||(!in_&&e<.35)) col*=.78;
  float ang=in_?atan(c.y,c.x)*k*w:dot(q,vec2(-.6,.8)); vec2 g=vec2(ang/6.2,p.y/8.5+k*.37); vec2 id=floor(g); vec2 u=(fract(g)-.5-(h22(id+k)-.5)*.4)*vec2(6.2,8.5); float dl=length(vec3(u.x*.62,u.y*.36,(f-.5)*w*1.35)); bool has=h2(id+k*7.)>.3;
  if(has&&dl<.92){ gId=3.; return NUC; }
  float ray=abs(fract(ang*1.05+.35*sin(r*1.7+p.y))-.5); if(has&&dl<3.3&&ray<.09){ gId=4.; return mix(col,NUC,.3); }
  return col; }`},{id:"spongy",name:"spongy",parts:[e("trabecula: layered bone","трабекула: пластинчата кост"),"osteocyte","endosteum"],planes:[{id:"cross",name:e("Section","Срез"),says:e("In the section there are separate islands of bone. In the block they are all one net.","В среза се виждат отделни островчета кост. В блока те са една обща мрежа.")},{id:"flat",name:e("Another plane","Друга равнина"),says:e("Move the plane and watch islands join and part. The marrow between them has been left out.","Премести равнината и гледай как островчетата се сливат и разделят. Костният мозък между тях е махнат.")}],glsl:`
float gy(vec3 p){ vec3 q=p*.10+3.4*vec3(vn(p*.034),vn(p*.034+5.),vn(p*.034+9.)); return (abs(dot(sin(q),cos(q.yzx)))-.22-.38*vn(p*.045+3.))/.2; }
float gap(vec3 p){ return gy(p)*.42; }
vec3 tis(vec3 p){ float d=-gy(p); if(d<.42){ gId=3.; vec2 v=vor3(p/4.5,.8); return length(gC)<.27?NUC:EOSD; }
  gId=1.; vec3 c=mix(vec3(.93,.68,.71),vec3(.97,.82,.82),.5+.5*sin(d*5.+vn(p*.2)*2.)); vec2 v=vor3(p/6.5,.8); if(v.y>.35&&length(gC*vec3(1.,1.5,1.))<.15){ gId=2.; return NUC; } return c; }`}],muscletissue:[{id:"skeletal",name:"fibre",parts:["fibre","fibre-nuclei","endomysium","perimysium",e("capillary","капиляр")],planes:[{id:"long",name:I,says:e("Long straight fibres with cross-striations. The nuclei lie at the edge.","Дълги прави влакна с напречна набразденост. Ядрата са в периферията.")},{id:"cross",name:k,says:e("The fibres are polygons, the nuclei at their rim, and the striations are gone: they are seen only along.","Влакната са многоъгълници, ядрата са по ръба, а набраздеността я няма: вижда се само надлъжно.")},{id:"oblique",name:v,says:e("Ovals with slanted striations.","Овали с наклонена набразденост.")}],glsl:`
float gap(vec3 p){ return -1.; }
vec3 tis(vec3 p){ vec2 q=p.yz+vec2(1.2*sin(p.x*.03),1.*cos(p.x*.035)); vec2 F=vor2(q/62.+.23,.7); float fe=F.x*62.; if(fe<2.4){ gId=4.; return loose(p,.8); }
  vec2 v=vor2(q/16.,.72); float e=v.x*16.; vec2 c=gC2; if(e<.55){ gId=3.; float n=vn(vec3(p.x*.12,q*.35)); if(n>.78){ gId=5.; return RBC; } return mix(CLR,EOSL,.5); }
  float s=(p.x+v.y*40.)/17.; float id=floor(s), x=fract(s)-.5; float an=h2(vec2(id,v.y*97.))*6.283; float aa=atan(c.y,c.x); float da=abs(atan(sin(aa-an),cos(aa-an)));
  if(e<1.75&&abs(x)<.24&&da<.42*sqrt(1.-x*x/.0576)&&h2(vec2(id,v.y*31.))>.25){ gId=2.; return nuc(p,v.y); }
  gId=1.; float st=.5+.5*sin(p.x*2.6+v.y*20.); vec3 col=mix(vec3(.95,.70,.76),vec3(.80,.36,.50),mix(smoothstep(.25,.75,st)*.85,.45,abs(uCut.x))); vec2 m=vor2(q*1.15,.9); col*=.90+.16*smoothstep(.02,.2,m.x); return col; }`},{id:"cardiac",name:"cardiomyocyte",parts:["cardiomyocyte",e("nucleus in the middle","ядро в средата"),"intercalated",e("capillary","капиляр"),"endomysium"],planes:[{id:"long",name:I,says:e("Branching striated fibres, the nucleus in the middle, dark intercalated discs across.","Разклонени набраздени влакна, ядро в средата, тъмни вмъкнати дискове напречно.")},{id:"cross",name:k,says:e("Rounded profiles of different size. The nucleus is in the middle, and many profiles have none: the plane missed it.","Заоблени профили с различна големина. Ядрото е в средата, а много профили нямат: равнината го е пропуснала.")},{id:"oblique",name:v,says:e("Short ovals; the branching is hard to see.","Къси овали; разклоненията се виждат трудно.")}],glsl:`
float gap(vec3 p){ return -1.; }
vec3 tis(vec3 p){ vec2 q=p.yz+vec2(5.*sin(p.x*.07+p.z*.10),5.*sin(p.x*.06+p.y*.09+2.)); vec2 v=vor2(q/12.5,.75); float e=v.x*12.5; float r=length(gC2)*12.5;
  if(e<.85){ gId=5.; float n=vor3(vec3(p.x*.045,q*.17),.8).y; if(n>.72&&e<.75){ gId=4.; return mix(RBC,EOSD,step(.5,e)); } return mix(CLR,EOSL,.6+.3*vn(p*.5)); }
  float L=34.; float s=(p.x+v.y*70.)/L; float x=(fract(s)-.5)*L; vec2 sq=q-gC2*12.5; float step_=mod(floor((q.x-sq.x)/3.4+.5)+floor((q.y-sq.y)/3.4+.5),2.)*2.4;
  float dd=abs((fract(s+.5)-.5)*L-step_+1.2); if(dd<.75&&abs(uCut.x)<.9){ gId=3.; return vec3(.55,.16,.36); }
  if(length(vec3(x*.36,gC2*12.5))<1.75){ gId=2.; return nuc(p,v.y); }
  gId=1.; float st=.5+.5*sin(p.x*2.5); vec3 c=mix(vec3(.95,.70,.74),vec3(.82,.40,.50),mix(smoothstep(.2,.8,st)*.75,.35,abs(uCut.x))); if(length(vec3(x*.2,gC2*12.5))<1.9) c=mix(c,EOSL,.6); return c*(.92+.14*vn(vec3(p.x*.1,q*1.6))); }`},{id:"smooth",name:"smooth",parts:["smooth",e("nucleus in the middle","ядро в средата"),e("connective tissue between the cells","съединителна тъкан между клетките")],planes:[{id:"long",name:I,says:e("Long spindles that fit into one another, one nucleus in the middle, no striations.","Дълги вретена, вмъкнати едно между друго, с едно ядро в средата, без набразденост.")},{id:"cross",name:k,says:e("Dots of different size, because each spindle is cut at another place. Only the largest show a nucleus.","Точки с различна големина, защото всяко вретено е срязано на друго място. Само в най-големите има ядро.")},{id:"oblique",name:v,says:e("Short spindles: easy to take for another tissue.","Къси вретена: лесно се бъркат с друга тъкан.")}],glsl:`
float gap(vec3 p){ return -1.; }
vec3 tis(vec3 p){ vec2 q=p.yz+vec2(2.*sin(p.x*.05),2.*cos(p.x*.045+p.y*.04)); vec3 s=vec3(p.x/52.,q/7.2); vec2 v=vor3(s,.85); vec3 c=gC*vec3(52.,7.2,7.2); float e=v.x*7.2;
  if(e<.32){ gId=3.; return mix(EOSL,CLR,.4); } float r=length(vec3(c.x*.15,c.yz)); if(r<1.25){ gId=2.; return nuc(p*vec3(.4,1.,1.),v.y); }
  gId=1.; return mix(vec3(.93,.62,.70),vec3(.84,.46,.57),.25+.6*vn(vec3(p.x*.1,q*1.1))); }`}],blood:[{id:"vessels",name:e("Artery and vein","Артерия и вена"),parts:[e("tunica intima","интима (tunica intima)"),e("internal elastic lamina","вътрешна еластична мембрана"),e("tunica media: smooth muscle","медия (tunica media): гладък мускул"),e("tunica adventitia","адвентиция (tunica adventitia)"),"rbc",e("small vessel of the adventitia","малък съд в адвентицията")],planes:[{id:"cross",name:k,says:e("The artery is round with a thick media. The vein beside it has a thin wall.","Артерията е кръгла, с дебела медия. Вената до нея е с тънка стена.")},{id:"long",at:.32,name:I,says:e("The same wall as two bands with the lumen between them.","Същата стена като две ивици с лумена между тях.")},{id:"oblique",name:v,says:e("The artery looks oval and its wall is not equally thick: that comes from the plane, not from disease.","Артерията изглежда овална, а стената ѝ не е еднакво дебела: това идва от равнината, не от болест.")}],glsl:`
vec3 art(vec3 p){ vec2 c=p.yz-vec2(-6.+3.*sin(p.x*.04),-18.+2.*cos(p.x*.05)); float r=length(c), a=atan(c.y,c.x); return vec3(r-15.-.75*sin(a*17.)*smoothstep(24.,14.,r),a,r); }
vec3 vei(vec3 p){ vec2 c=p.yz-vec2(8.+2.*sin(p.x*.05+1.),27.); c.x*=1.9; c.y+=3.*sin(c.x*.12); float r=length(c*vec2(1.,.95)), a=atan(c.y,c.x); return vec3((r-19.-1.2*sin(a*3.))*.7,a,r); }
bool cel(vec3 p){ vec2 v=vor3(p/6.2,.9); if(v.y<.72) return false; vec3 n=normalize(h33(vec3(v.y*77.,2.,9.))-.5); vec3 c=gC*6.2; float h=dot(c,n), r=length(c-n*h); return r<2.4&&abs(h)<.45+.25*smoothstep(.8,1.8,r); }
float gap(vec3 p){ float d=min(art(p).x,vei(p).x); if(d>0.) return -d; if(d<-1.2&&cel(p)) return -.3; return min(-d,d<-1.2?.9:2.)*.8; }
vec3 wall(vec3 p,vec3 w,float x,bool A,float med){ vec3 cy=vec3(p.x,w.y*w.z,0.);
  if(x<.9){ gId=1.; vec2 v=vor2(vec2(p.x/7.,w.y*4.),.8); return length(gC2*vec2(1.,1.4))<.26?NUC:EOS; }
  if(A&&x<1.9){ gId=2.; return mix(vec3(.93,.36,.50),vec3(1.,.62,.70),.4); }
  if(x<med){ gId=3.; vec3 s=vec3(p.x/4.6,x/2.7,w.y*w.z/24.); vec2 v=vor3(s,.85); vec3 c=gC*vec3(4.6,2.7,24.); if(length(vec3(c.xy,c.z*.17))<.8) return nuc(p,v.y); return mix(EOSD*.95,vec3(.90,.58,.68),smoothstep(.02,.16,v.x))*(.94+.1*vn(p)); }
  gId=4.; return mix(loose(p,1.25),EOSD,.12); }
vec3 tis(vec3 p){ vec3 a=art(p), v=vei(p); if(min(a.x,v.x)<0.){ gId=5.; return RBC*(.9+.2*vn(p)); }
  float m=1e3; for(int i=0;i<3;i++){ float k=float(i); m=min(m,length(vec2(p.y-(-38.+36.*k)-3.*sin(p.x*.05+k),p.z-(8.-6.*k)))); }
  if(a.x<v.x*1.0+4.&&a.x<20.){ if(a.x>=13.&&m<3.){ gId=6.; return m<1.9?RBC:EOSD; } return wall(p,a,a.x,true,13.); }
  if(v.x<9.&&v.x<a.x) return wall(p,v,v.x,false,3.4);
  if(m<3.){ gId=6.; return m<1.9?RBC:EOSD; } gId=4.; return loose(p,.95); }`}],neuron:[{id:"grey",name:e("Nerve cells in grey matter","Нервни клетки в сиво вещество"),parts:["soma","nucleus","nucleolus","nissl","dendrites",e("nucleus of a glial cell","ядро на глиална клетка"),e("network of processes","мрежа от израстъци")],planes:[{id:"cross",name:e("Section","Срез"),says:e("Some cells show a nucleus with a nucleolus, others only a patch of cytoplasm. All of them are whole cells: it depends where the plane passes.","В едни клетки има ядро с ядърце, в други само петно цитоплазма. Всички са цели клетки: зависи откъде минава равнината.")},{id:"flat",name:e("Another plane","Друга равнина"),says:e("Move the plane: processes that seemed separate dots join the body of a cell.","Премести равнината: израстъци, които изглеждат като отделни точки, се свързват с тялото на клетката.")}],glsl:`
float gap(vec3 p){ return -1.; }
vec3 tis(vec3 p){ vec3 NP=mix(vec3(.93,.80,.90),vec3(.87,.72,.86),fbm(p*.5))*(.96+.08*vn(p*1.6)); float S=44.; vec3 x=p/S+.2; vec3 n=floor(x); float best=1e3, bd=1e3; vec3 bc=vec3(0); float bi=0.;
  for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec3 g=n+vec3(i,j,k); float id=h3(g+3.3); vec3 c=(g+.5+.45*(h33(g)-.5)-.2)*S; vec3 q=p-c; float l=length(q); if(l>46.) continue; float R=8.5+4.*id;
    float s=l-R*(1.+.12*sin(q.x*.4+id*9.)*sin(q.y*.35)); float dn=1e3; for(int m=0;m<5;m++){ float f=float(m); vec3 d=normalize(h33(g*1.7+f*5.1)-.5); vec3 e=d*(26.+12.*h1(id*50.+f)); e+=3.*sin(q.yzx*.12+f); float t=clamp(dot(q,e)/dot(e,e),0.,1.); dn=min(dn,length(q-e*t)-mix(R*.42,.7,pow(t,.55))); }
    if(s<best){ best=s; bc=q; bi=id; } bd=min(bd,dn); }
  float l=length(bc-vec3(1.,.5,-.6)); if(best<0.){ if(l<1.35){ gId=3.; return NUC*.8; } if(l<4.6){ gId=2.; return l>4.2?NUCL:mix(vec3(.86,.80,.94),vec3(.80,.72,.92),vn(p)); }
    float ni=vn(p*.95+bi*30.); gId=ni>.52?4.:1.; return mix(vec3(.80,.62,.84),vec3(.42,.28,.64),smoothstep(.44,.62,ni)); }
  if(bd<0.){ gId=5.; return mix(vec3(.80,.63,.84),vec3(.66,.48,.76),vn(p*.8)); }
  vec2 v=vor3(p/12.5,.95); if(v.y>.5&&length(gC)*12.5<2.1){ gId=6.; return nuc(p,v.y); } gId=7.; return NP; }`},{id:"nerve",name:e("Peripheral nerve","Периферен нерв"),parts:["axon","myelin","schwann","nodes",e("connective tissue between the fibres","съединителна тъкан между влакната")],planes:[{id:"cross",name:k,says:e("Each fibre is a ring: a dot, the axon, in a pale myelin sheath.","Всяко влакно е пръстен: точка, аксонът, в светла миелинова обвивка.")},{id:"long",name:I,says:e("Wavy lines. In places the myelin breaks off: a node of Ranvier. Across, a node looks only like a thinner fibre.","Вълнисти линии. На места миелинът прекъсва: възел на Ранвие. При напречен срез възелът изглежда само като по-тънко влакно.")},{id:"oblique",name:v,says:e("The rings turn into ovals.","Пръстените стават овали.")}],glsl:`
float gap(vec3 p){ return -1.; }
vec3 tis(vec3 p){ vec2 q=p.yz+vec2(2.6*sin(p.x*.075),1.6*cos(p.x*.07)); vec2 v=vor2(q/12.,.5); vec2 c=gC2*12.; float R=min(3.2+2.1*v.y,3.2+2.1*v.y); float r=length(c); float L=58.; float s=(p.x+v.y*131.)/L; float x=(fract(s)-.5)*L;
  float nd=smoothstep(.5,3.,abs(x)); float ax=R*.46*mix(.62,1.,nd); float my=mix(ax,R,nd);
  if(r<ax){ gId=1.; return mix(vec3(.72,.42,.62),vec3(.62,.34,.56),vn(vec3(p.x*.2,c*1.6))); }
  if(r<my){ gId=2.; return mix(vec3(.98,.90,.72),CLR*.99,uSlide*.8)*(.95+.05*sin(r*9.)); }
  float an=v.y*40.; vec2 dn=c-vec2(cos(an),sin(an))*(R+.5); float xs=mod(p.x+v.y*131.,L)-L*.5; if(length(vec3(dn*vec2(1.),(abs(xs)-L*.5)*.24))<1.35){ gId=3.; return nuc(p,v.y); }
  if(r<ax+1.&&nd<.5){ gId=4.; return EOSD*.8; }
  if(r<R+.45){ gId=3.; return EOSD; } gId=5.; return mix(EOSL,EOS,.75*vn(vec3(p.x*.12,q*1.3))); }`}],endometrium:[{id:"prolif",name:"proliferative",parts:["epithelium","glands","stroma","spiral","myometrium"],planes:[{id:"cross",at:.627,name:T,says:e("The glands are straight tubes from the surface down.","Жлезите са прави тръбички от повърхността надолу.")},{id:"flat",name:L,says:e("The same tubes are small regular rings.","Същите тръбички са малки правилни пръстени.")},{id:"oblique",name:v,says:e("Ovals: the glands seem short and separate.","Овали: жлезите изглеждат къси и отделни.")}],glsl:"GLANDS(0.)"},{id:"secr",name:"secretory",parts:["epithelium","glands","stroma","spiral","myometrium"],planes:[{id:"cross",at:.627,name:T,says:e("The glands are coiled, wide and saw-toothed. The plane meets the same gland several times on its way down.","Жлезите са извити, разширени и назъбени. Равнината среща една и съща жлеза по няколко пъти надолу.")},{id:"flat",name:L,says:e("Wide lumens of uneven shape. Move the plane: each circles round as it goes down.","Широки лумени с неправилна форма. Премести равнината: всеки обикаля в кръг надолу.")},{id:"oblique",name:v,says:e("One gland is cut several times and looks like several.","Една жлеза е срязана няколко пъти и изглежда като няколко.")}],glsl:"GLANDS(1.)"}],placenta:[{id:"villi",name:"villi",parts:["syncytio","fetal-capillary",e("connective tissue of the villus","съединителна тъкан на въсинката")],planes:[{id:"cross",name:e("Section","Срез"),says:e("The section shows separate round islands. In the block they are branches of one tree.","В среза се виждат отделни кръгли островчета. В блока те са клони на едно дърво.")},{id:"flat",at:.44,name:e("Another plane","Друга равнина"),says:e("The space between the villi is filled with the blood of the mother. Here it is left empty.","Пространството между въсите е пълно с кръв на майката. Тук е оставено празно.")}],glsl:`
vec4 br(vec3 p){ vec3 w=p+4.*sin(p.yzx*.09+vec3(0.,2.,4.)); float P=25.; vec4 b=vec4(0,0,0,1e3);
  for(int i=0;i<3;i++){ vec3 o=vec3(float(i)*11.); vec3 q=w+o; vec2 u; vec3 a;
    if(i==0){ u=q.xz; } else if(i==1){ u=q.xy+8.; } else { u=q.yz+19.; } vec2 id=floor(u/P+.5); vec2 c=u-id*P; float r=length(c)-(i==0?7.6:5.6)-1.6*h2(id+float(i)*9.); if(h2(id*1.3+float(i)*3.7)<(i==0?.08:.28)) r=1e2; if(r<b.w) b=vec4(c,float(i),r); }
  return b; }
float gap(vec3 p){ return br(p).w*.62; }
vec3 tis(vec3 p){ vec4 b=br(p); float s=-b.w; if(s<1.7){ gId=1.; vec2 v=vor3(p/2.5,.9); vec3 c=mix(EOSD*.92,EOS,.3); if(length(gC)<.36&&v.y>.3) c=NUC; if(s<.25) c=EOSD*.8; return c; }
  float al=b.z<.5?p.y:b.z<1.5?p.z:p.x; float m=1e3; for(int i=0;i<4;i++){ float a=float(i)*1.65+al*.05; m=min(m,length(b.xy-vec2(cos(a),sin(a))*3.5*(.9+.3*sin(al*.1+float(i))))); }
  if(m<1.65){ gId=2.; return m<1.25?mix(RBC,vec3(.95,.55,.6),.3*vn(p*1.2)):EOSD; } gId=3.; return loose(p,.6); }`},{id:"cord",name:"cord",parts:["umb-arteries","umb-vein","wharton",e("surface: amnion","повърхност: амнион")],planes:[{id:"cross",name:k,says:e("Two arteries with a narrow lumen and a thick wall, one vein with a wide lumen, in Wharton’s jelly.","Две артерии с тесен лумен и дебела стена, една вена с широк лумен, във Вартонова пихтия.")},{id:"long",name:I,says:e("The arteries wind round the vein, so a plane along the cord meets them, loses them and meets them again.","Артериите се увиват около вената, затова надлъжната равнина ги среща, губи и пак ги среща.")},{id:"oblique",name:v,says:e("One artery can be cut twice: count them only on a cross-section.","Една артерия може да е срязана два пъти: броят се само на напречен срез.")}],glsl:`
float cor(vec3 p){ return length(p.yz)-44.+1.5*sin(p.x*.09+atan(p.z,p.y)*2.); }
vec3 ves(vec3 p){ float a=p.x*.052; vec2 v=p.yz-8.*vec2(cos(a),sin(a)); vec2 a1=p.yz-24.*vec2(cos(a+2.5),sin(a+2.5)), a2=p.yz-24.*vec2(cos(a-2.4),sin(a-2.4)); float dv=length(v*vec2(1.,1.12))-11.; float r=min(length(a1),length(a2)); vec2 m=length(a1)<length(a2)?a1:a2; float da=r-2.6-1.1*cos(atan(m.y,m.x)*3.); return vec3(da,dv,0.); }
float gap(vec3 p){ vec3 v=ves(p); return max(cor(p),max(-v.x,-v.y))*.75; }
vec3 mus(vec3 p,float x){ vec2 v=vor3(p*vec3(.2,.32,.32),.9); return length(gC)<.2?NUC:mix(EOSD,EOS,.35+.5*sin(x*2.2+3.*vn(p*.2))*.5+.25); }
vec3 tis(vec3 p){ vec3 v=ves(p); float c=-cor(p); if(c<1.3){ gId=4.; vec2 w=vor3(p/3.,.8); return length(gC)<.3?NUC:EOSD; } if(v.x<6.4){ gId=1.; return mus(p,v.x); } if(v.y<4.2){ gId=2.; return mus(p,v.y); }
  gId=3.; vec3 k=mix(vec3(.93,.90,.97),EOSL,.8*smoothstep(.45,.65,vn(p*vec3(.12,.2,.2)+3.*vn(p*.05)))); vec2 w=vor3(p/9.,.9); if(length(gC*vec3(.5,1.3,1.3))<.12) k=NUC; return k; }`}]},be=p=>`
const float K=${p};
vec3 gl(vec3 p){ vec2 g=p.xz/25.; vec2 id=floor(g)+.5; float ph=h2(id)*6.28; float d=smoothstep(38.,20.,p.y); vec2 c=(id+(h22(id)-.5)*.2)*25.+K*d*4.2*vec2(sin(p.y*.42+ph),cos(p.y*.42+ph))+1.5*sin(p.y*.05+ph); return vec3(c,length(p.xz-c)); }
float lum(vec3 p){ return mix(2.,3.1+.9*sin(p.y*.9),K); }
float surf(vec3 p){ return 41.+1.5*sin(p.x*.07+1.)*cos(p.z*.08); }
float gap(vec3 p){ vec3 g=gl(p); float t=max(g.z-lum(p),-33.-p.y); return max(p.y-surf(p),-t)*mix(.85,.5,K); }
vec3 tis(vec3 p){ vec3 g=gl(p); float t=length(vec2(max(g.z-lum(p),0.),min(p.y+33.,0.))); float s=surf(p)-p.y; float my=-38.+2.*sin(p.x*.1);
  if(p.y<my){ gId=5.; vec3 q=vec3(p.x/40.,p.yz/5.5); vec2 v=vor3(q,.85); vec3 c=gC*vec3(40.,5.5,5.5); return length(vec3(c.x*.16,c.yz))<1.1?NUC:mix(EOSD,EOS,smoothstep(.02,.12,v.x)); }
  if(t<4.6&&p.y>-39.){ gId=2.; vec3 q=vec3(g.x,p.y,g.y); q+=normalize(vec3(p.x-g.x,0.,p.z-g.y)+1e-4)*5.; vec3 c=epi(q,1.-t/4.6,2.5,mix(.35,.45,K),2.3); if(K>.5&&t/4.6<.4) c=mix(c,CLR,.4*vn(p*2.)); return c; }
  if(s<4.8){ gId=1.; return epi(vec3(p.x,40.,p.z),1.-s/4.8,2.6,.35,2.2); }
  vec2 a=p.xz-vec2(13.+3.*sin(p.y*.5),-12.+3.*cos(p.y*.5)); float r=length(a); vec2 b=p.xz-vec2(-24.+3.*sin(p.y*.5+2.),25.+3.*cos(p.y*.5+2.)); r=min(r,length(b)); if(r<2.6&&p.y<22.){ gId=4.; return r<1.2?RBC:mix(EOSD,NUC,step(.62,vn(p*1.1))); }
  gId=3.; vec2 v=vor3(p/3.9,.9); vec3 c=mix(EOSL,EOS,.55*vn(p*.7)+.1); c=mix(c,CLR,K*.3); if(length(gC*vec3(.8,1.2,1.))<.33) c=nuc(p,v.y); return c; }`;for(const p of ee.endometrium)p.glsl=be(p.id==="secr"?"1.":"0.");const x=(p,h)=>D({en:p,bg:h}),Ee=Object.keys(ee),we={cross:[1,0,0],long:[0,0,1],flat:[0,1,0],oblique:[.62,.35,.7]},qe=`#version 300 es
void main(){ vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); gl_Position=vec4(p,0.,1.); }`,Ce=p=>`#version 300 es
precision highp float; precision highp int;
out vec4 o;
uniform vec4 uView;      // x, y, size of the picture on the canvas
uniform mat3 uCam;       // right, up, back
uniform vec4 uCut;       // normal, distance
uniform mat3 uSec;       // right, up of the section, its middle
uniform float uHi, uAA, uPick;
uniform vec3 uBack;
${xe}
${p}
const float B=50.;
float dens(vec3 p){ return gap(p); }
vec3 lit(vec3 c){ if(uHi>.5&&abs(gId-uHi)>.5) c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.12)*.62+.12; return c; }
vec4 block(vec2 uv){
  vec3 ro=uCam[2]*260., rd=normalize(uCam[0]*uv.x*86.+uCam[1]*uv.y*86.-uCam[2]*260.);
  vec3 m=1./rd, a=-m*ro, k=abs(m)*B; vec3 t1=a-k, t2=a+k; float tn=max(max(t1.x,t1.y),t1.z), tf=min(min(t2.x,t2.y),t2.z);
  if(tn>tf) return vec4(0.);
  vec3 n=-sign(rd)*step(t1.yzx,t1.xyz)*step(t1.zxy,t1.xyz); float face=0.;
  float nd=dot(uCut.xyz,rd), d0=uCut.w-dot(uCut.xyz,ro); float tp=d0/nd;
  // the part in front of the plane is taken away; its outline stays as a faint glass
  float ghost=0.; vec3 pe=ro+rd*tn; if(dot(pe,uCut.xyz)>uCut.w){ vec3 e=step(vec3(B-.55),abs(pe)); ghost=e.x+e.y+e.z>1.5?.5:.07; }
  if(nd<0.){ if(tp>tn){ tn=tp; n=uCut.xyz; face=1.; } } else tf=min(tf,tp);
  if(tn>tf) return vec4(vec3(1.)*ghost,ghost);
  float s=tn+.002; vec3 p=ro+rd*s; float g=dens(p); bool deep=false;
  for(int i=0;i<90;i++){ if(g<=0.02||s>tf) break; deep=true; s+=max(g,.22); p=ro+rd*s; g=dens(p); }
  if(s>tf) return vec4(vec3(1.)*ghost,ghost);
  vec3 L=normalize(uCam[0]*.45+uCam[1]*.75+uCam[2]*.7);
  if(deep){ float e=.35; n=normalize(vec3(dens(p+vec3(e,0,0))-dens(p-vec3(e,0,0)),dens(p+vec3(0,e,0))-dens(p-vec3(0,e,0)),dens(p+vec3(0,0,e))-dens(p-vec3(0,0,e)))+1e-5); }
  vec3 c=lit(tis(p-n*(deep?.12:0.))); float df=max(dot(n,L),0.); float sh=deep?.42+.62*df:face>.5?1.02:.62+.42*df;
  if(deep){ float dp=face>.5?uCut.w-dot(p,uCut.xyz):s-tn; sh*=mix(1.,.45,clamp(dp/55.,0.,1.)); }
  float sp=pow(max(dot(reflect(-L,n),uCam[2]),0.),30.)*(deep?.22:.06); c=c*sh+sp;
  // the rim of the cut
  if(face>.5&&!deep){ vec3 q=abs(p); float w=max(max(q.x,q.y),q.z); if(w>B-.5) c=mix(c,vec3(1.),.55); }
  return vec4(mix(c,vec3(1.),ghost*.35),1.); }
vec4 section(vec2 uv){ float r=length(uv); if(r>1.) return vec4(0.); vec3 p=uSec[2]+(uSec[0]*uv.x+uSec[1]*uv.y)*50.; vec3 q=abs(p); vec3 c;
  if(max(max(q.x,q.y),q.z)>B) c=vec3(.93,.93,.95); else if(gap(p)>0.){ gId=0.; c=CLR; if(uHi>.5) c*=.75; } else { c=tis(p); c=lit(c); }
  c*=1.-.55*smoothstep(.86,1.,r); return vec4(c,1.); }
void main(){
  if(uPick>.5){ vec2 uv=(uView.xy); gId=0.; vec4 c=uSlide>.5?section(uv):block(uv); o=vec4(c.a>.9?gId/255.:0.,0.,0.,1.); return; }
  vec4 c=vec4(0.); float n=uAA; for(float j=0.;j<n;j++)for(float i=0.;i<n;i++){ vec2 uv=((gl_FragCoord.xy+(vec2(i,j)+.5)/n-.5)-uView.xy)/uView.z*2.-1.; gId=0.; c+=uSlide>.5?section(uv):block(uv); }
  c/=n*n; o=vec4(mix(uBack,c.a>0.?c.rgb/max(c.a,1e-3):uBack,c.a),1.); }`;let O=null;async function ze(p){const h=ee[p];if(!h)return;const{TOPIC_LIST:ve}=await ge(async()=>{const{TOPIC_LIST:n}=await import("./main-D5tcG5a1.js").then(a=>a.bn);return{TOPIC_LIST:n}},__vite__mapDeps([0,1,2]),import.meta.url),R=ve.find(n=>n.id===p),H=n=>{var a;return typeof n=="string"?(a=R==null?void 0:R.parts.find(c=>c.id===n))!=null&&a.name?D(R.parts.find(c=>c.id===n).name):n:D(n)};let A=0,q=0,M=.5,N=.62,B=.42,U=0;O==null||O.remove();const u=O=document.createElement("dialog");u.id="tissue-block",u.setAttribute("data-covers-3d",""),u.innerHTML=`<div class="tb">
    <header><b>${x("3D block","3D блок")} · ${h.length>1&&R?D(R.title):H(h[0].name)}</b><button class="tb-x" aria-label="${x("Close","Затвори")}">✕</button></header>
    <div class="tb-row" role="tablist" data-tb-list></div>
    <div class="tb-view"><canvas aria-label="${x("A block of tissue and its section","Блок тъкан и срезът му")}"></canvas>
      <span class="tb-cap tb-c1">${x("The block","Блокът")}</span><span class="tb-cap tb-c2">${x("The section","Срезът")}</span><output class="tb-name" hidden></output></div>
    <label class="tb-cut"><span>${x("Move the cut","Премести среза")}</span><input type="range" min="0" max="1" step="0.002"></label>
    <div class="tb-row" role="group" aria-label="${x("Direction of the cut","Посока на среза")}" data-tb-planes></div>
    <p class="tb-says"></p>
    <div class="tb-row tb-parts" role="group" aria-label="${x("Structures","Структури")}" data-tb-parts></div>
    <p class="tb-note">${x("Drawn and simplified, not to scale. Turn the block with a finger; tap either picture to see what is there.","Нарисувано и опростено, не е в мащаб. Върти блока с пръст; докосни някоя от картинките, за да видиш какво е там.")}</p>
  </div>`,document.body.appendChild(u);const b=n=>u.querySelector(n),s=b("canvas"),K=b(".tb-cut input"),C=b(".tb-name"),t=s.getContext("webgl2",{antialias:!1,alpha:!1,preserveDrawingBuffer:!0}),pe=ye(s),g=()=>h[A],te=new Map,ae=()=>{var c;if(!t)return null;const n=te.get(A);if(n)return n;const a=t.createProgram();for(const[o,i]of[[t.VERTEX_SHADER,qe],[t.FRAGMENT_SHADER,Ce(g().glsl)]]){const r=t.createShader(o);t.shaderSource(r,i),t.compileShader(r),t.attachShader(a,r),t.deleteShader(r)}return t.linkProgram(a),t.getProgramParameter(a,t.LINK_STATUS)?(te.set(A,a),a):(console.error("tissue block",g().id,t.getProgramInfoLog(a),(c=t.getAttachedShaders(a))==null?void 0:c.map(o=>t.getShaderInfoLog(o)).join(`
`)),null)},W=()=>{const n=s.width,a=s.height;if(n>a*1.25){const i=Math.min(a,n/2);return{a:[(n/2-i)/2,(a-i)/2,i],b:[n/2+(n/2-i*.92)/2,(a-i*.92)/2,i*.92]}}const c=Math.min(n,a*.54),o=Math.min(n,a*.44);return{a:[(n-c)/2,a-c,c],b:[(n-o)/2,a*.005,o]}},ne=n=>{const a=t,c=d=>a.getUniformLocation(n,d),o=Math.cos(N),i=Math.sin(N),r=Math.cos(B),w=Math.sin(B),_=[o,0,-i],S=[-i*w,r,-o*w],z=[i*r,w,o*r];a.uniformMatrix3fv(c("uCam"),!1,[..._,...S,...z]);const m=g().planes[q].id,P=we[m],j=Math.hypot(...P),l=P.map(d=>d/j),$=l.reduce((d,F)=>d+Math.abs(F),0)*50,V=m==="oblique"?.62:.985,ie=(M*2-1)*$*V;a.uniform4f(c("uCut"),l[0],l[1],l[2],ie);const re=m==="flat"?[0,0,-1]:[0,1,0],de=re.reduce((d,F,he)=>d+F*l[he],0);let y=re.map((d,F)=>d-de*l[F]);const ue=Math.hypot(...y);y=y.map(d=>d/ue);const me=[y[1]*l[2]-y[2]*l[1],y[2]*l[0]-y[0]*l[2],y[0]*l[1]-y[1]*l[0]];a.uniformMatrix3fv(c("uSec"),!1,[...me,...y,...l.map(d=>d*ie)]),a.uniform1f(c("uHi"),U);const Z=getComputedStyle(u).getPropertyValue("--tb-back").trim().split(/\s+/).map(Number);return a.uniform3f(c("uBack"),(Z[0]??11)/255,(Z[1]??19)/255,(Z[2]??36)/255),c},X=n=>{if(!O||!t)return;const a=Math.min(2,devicePixelRatio||1)*(n?1:.6),c=Math.max(2,Math.round(s.clientWidth*a)),o=Math.max(2,Math.round(s.clientHeight*a));(s.width!==c||s.height!==o)&&(s.width=c,s.height=o);const i=ae();if(!i)return;t.useProgram(i);const r=ne(i);t.uniform1f(r("uPick"),0),t.uniform1f(r("uAA"),n&&a<1.9?2:1);const{a:w,b:_}=W();t.enable(t.SCISSOR_TEST);const S=c>o*1.25;for(const[z,m]of[[w,0],[_,1]])S?t.scissor(m?c>>1:0,0,m?c-(c>>1):c>>1,o):t.scissor(0,m?0:Math.round(o*.46),c,m?Math.round(o*.46):o),t.viewport(0,0,c,o),t.uniform4f(r("uView"),z[0],z[1],z[2],1),t.uniform1f(r("uSlide"),m),t.drawArrays(t.TRIANGLES,0,3)};let G=0,Y=0;const E=(n=!1)=>{clearTimeout(Y),n?(G||(G=requestAnimationFrame(()=>(G=0,X(!1)))),Y=window.setTimeout(()=>X(!0),160)):X(!0)},fe=(n,a)=>{const c=ae();if(!t||!c)return 0;const o=s.width/s.clientWidth,i=n*o,r=s.height-a*o,{a:w,b:_}=W();for(const[S,z]of[[w,0],[_,1]]){const m=(i-S[0])/S[2]*2-1,P=(r-S[1])/S[2]*2-1;if(Math.abs(m)>1||Math.abs(P)>1)continue;const j=t.createTexture(),l=t.createFramebuffer();t.bindTexture(t.TEXTURE_2D,j),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,1,1,0,t.RGBA,t.UNSIGNED_BYTE,null),t.bindFramebuffer(t.FRAMEBUFFER,l),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,j,0),t.useProgram(c);const $=ne(c);t.uniform1f($("uPick"),1),t.uniform1f($("uSlide"),z),t.uniform4f($("uView"),m,P,1,1),t.disable(t.SCISSOR_TEST),t.viewport(0,0,1,1),t.drawArrays(t.TRIANGLES,0,3);const V=new Uint8Array(4);return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,V),t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(l),t.deleteTexture(j),V[0]}return 0},Q=(n,a,c,o)=>`<button type="button" ${n}="${a}" class="${c?"on":""}" aria-pressed="${c}">${o}</button>`,J=()=>{b("[data-tb-list]").innerHTML=h.map((n,a)=>Q("data-tb",a,a===A,H(n.name))).join(""),b("[data-tb-list]").hidden=h.length<2,b("[data-tb-planes]").innerHTML=g().planes.map((n,a)=>Q("data-tb-plane",a,a===q,D(n.name))).join(""),b("[data-tb-parts]").innerHTML=g().parts.map((n,a)=>Q("data-tb-part",a+1,a+1===U,H(n))).join(""),b(".tb-says").textContent=D(g().planes[q].says),K.value=String(M)},ce=()=>{const n=g().planes[q].id;[N,B]=n==="cross"?[.95,.38]:n==="long"?[.45,.38]:n==="flat"?[.6,.82]:[.72,.42]},oe=(n,a=0)=>{A=n,q=a,U=0,M=g().planes[q].at??.6,C.hidden=!0,ce(),J(),E()};u.addEventListener("click",n=>{const a=n.target.closest("button");if(a){if(a.classList.contains("tb-x"))return u.close();if(a.dataset.tb)return oe(Number(a.dataset.tb));if(a.dataset.tbPlane&&(q=Number(a.dataset.tbPlane),M=g().planes[q].at??.6,ce(),C.hidden=!0,J(),E()),a.dataset.tbPart){const c=Number(a.dataset.tbPart);U=U===c?0:c,J(),E()}}}),K.addEventListener("input",()=>{M=Number(K.value),C.hidden=!0,E(!0)});let f=null;s.addEventListener("pointerdown",n=>{const a=s.getBoundingClientRect(),c=s.width/s.clientWidth,{b:o}=W(),i=(n.clientX-a.left)*c,r=s.height-(n.clientY-a.top)*c,w=s.width>s.height*1.25?i>s.width/2:r<o[1]+o[2];f={x:n.clientX,y:n.clientY,yaw:N,pitch:B,far:!1,turn:!w},s.setPointerCapture(n.pointerId)}),s.addEventListener("pointermove",n=>{if(!f)return;const a=n.clientX-f.x,c=n.clientY-f.y;Math.hypot(a,c)>6&&(f.far=!0),!(!f.far||!f.turn)&&(C.hidden=!0,N=f.yaw-a*.008,B=Math.max(-1.3,Math.min(1.45,f.pitch+c*.008)),E(!0))}),s.addEventListener("pointerup",n=>{if(f&&!f.far){const a=s.getBoundingClientRect(),c=n.clientX-a.left,o=n.clientY-a.top,i=fe(c,o);E();const r=i>0?g().parts[i-1]:void 0;C.hidden=!r,r&&(C.textContent=H(r),C.style.left=`${Math.max(70,Math.min(a.width-70,c))}px`,C.style.top=`${Math.max(34,o-12)}px`)}f=null}),s.addEventListener("pointercancel",()=>f=null),u.addEventListener("close",()=>{var n;se.disconnect(),clearTimeout(Y),cancelAnimationFrame(G),pe(),(n=t==null?void 0:t.getExtension("WEBGL_lose_context"))==null||n.loseContext(),u.remove(),O===u&&(O=null)});const se=new ResizeObserver(()=>E());t||(b(".tb-says").textContent=x("This device cannot draw the block.","Това устройство не може да покаже блока.")),u.showModal(),t&&(oe(0),se.observe(s))}export{Ee as BLOCK_TOPICS,Ce as fragment,ze as openBlock};
