import{l as b,a as g,c as v,P as x}from"./learn-DzeTb9wC.js";import{ab as k}from"./main-D1F2dKTF.js";import"./modulepreload-polyfill-B5Qt9EMX.js";async function A(d){const s=await k(),e=s.byId.get(d);if(e===void 0)return null;const a=await b(s.data.nodes),t=g(a,s.data.nodes,s.children,e);if(!t.patch)return null;const p=s.data.nodes[e];return{learn:t,name:{en:p.en,bg:p.bg||p.en},side:p.s}}const n=d=>d.replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]);function B(d,s,e,a){const{learn:t,name:p}=d,o=t.patch,i=$=>$?`<p>${n(s($))}</p>`:"",r=($,m)=>m?`<div class="sec"><h5>${n($)}</h5>${m}</div>`:"",c=t.text,u=c?`${i(c.d)}${r(a.origin,i(c.o))}${r(a.insertion,i(c.i))}${r(a.fn,i(c.f))}${r(a.nerve,i(c.n))}
       <p class="muted small">${n(a.source)}: ${n(v(c.src,e))}. ${n(a.check)}</p>`:"",h=t.parts.map(({topic:$,topicTitle:m,part:l})=>`${t.parts.length>1?`<h4>${n(s(l.name))}</h4>`:""}${i(l.description)}${l.fn?r(a.fn,i(l.fn)):""}
      <a class="pc-topic" href="#${n($)}/${n(l.id)}">${n(a.open)} „${n(s(m))}“ ›</a>`).join(""),f=e==="bg"?o.name.en:o.name.bg;return`<div class="patch-card pc-${o.kind}">
    <p class="pc-kind"><span class="pc-dot"></span>${n(s(p))}</p>
    <h2>${n(s(o.name))}</h2>
    <div class="names">${f?`<span><b>${e==="bg"?"EN":"БГ"}</b> ${n(f)}</span>`:""}${o.latin?`<span><b>LAT</b> <i>${n(o.latin)}</i></span>`:""}</div>
    <p class="pc-note">${n(s(x[o.kind]))}</p>
    ${u}${c?"":h}${!c&&!h?`<p class="muted">${n(a.none)}</p>`:""}
  </div>`}export{A as patchCard,B as patchHtml};
