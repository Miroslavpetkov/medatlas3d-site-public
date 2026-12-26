import{p as y,i as s,k as d,c as p,d as k,e as r,f as $,j as h,l as a,t as m}from"./main-D5tcG5a1.js";import"./modulepreload-polyfill-B5Qt9EMX.js";const t=(l,o)=>m({en:l,bg:o}),v=l=>`./art/${l}.webp`,e=(l,o,c)=>`
  <section class="kp-ex">
    <div class="kp-head"><b>${l}</b><code>${o}</code></div>
    ${c}
  </section>`;function g(){return`
  <header class="kp-top">
    <button type="button" class="k-round" data-kpclose aria-label="${t("Close","Затвори")}">${s("close")}</button>
    <span class="k-over">${t("Design kit","Комплект елементи")}</span>
  </header>
  <div class="kp-body">
    <h2 class="k-title" tabindex="-1" autofocus>${t("Kit","Елементи")}</h2>
    <p class="k-lead">${t("Direction B „Atlas“ (DESIGN.md). Every screen uses these pieces; src/ui/kit.css.","Посока B „Атлас“ (DESIGN.md). Всеки екран ползва тези части; src/ui/kit.css.")}</p>

    <h3 class="k-h">${t("Text","Текст")}</h3>
    ${e(t("Titles","Заглавия"),".k-title · .k-h · .k-over · .k-lat · .k-lead · .k-note",`
      <span class="k-over">3D ${t("atlas","атлас")}</span>
      <p class="k-title">${t("Heart","Сърце")}</p><i class="k-lat">Cor</i>
      <p class="k-lead">${t("One line of grey text under a title.","Един ред сив текст под заглавие.")}</p>
      <p class="k-note">${t("A note: small, grey, between blocks.","Бележка: малка, сива, между блоковете.")}</p>`)}

    <h3 class="k-h">${t("Buttons","Бутони")}</h3>
    ${e(t("Main, second, quiet","Основен, втори, тих"),".k-btn.primary · .k-btn · .k-btn.quiet · .sm · .block · :disabled",`
      <div class="kp-line">
        <button type="button" class="k-btn primary">${s("learn")}${t("Learn","Научи")}</button>
        <button type="button" class="k-btn">${t("All topics","Всички теми")}</button>
        <button type="button" class="k-btn quiet">${t("Show all","Покажи всички")}</button>
      </div>
      <div class="kp-line">
        <button type="button" class="k-btn primary sm">${t("Small","Малък")}</button>
        <button type="button" class="k-btn sm">${t("Small","Малък")}</button>
        <button type="button" class="k-btn danger sm">${t("Delete","Изтрий")}</button>
        <button type="button" class="k-btn sm" disabled>${t("Off","Изключен")}</button>
      </div>
      <button type="button" class="k-btn primary block">${t("Start the test","Започни теста")}</button>`)}
    ${e(t("Round","Кръгли"),".k-round · .big · .over · .on",`
      <div class="kp-line kp-3d">
        <button type="button" class="k-round" aria-label="search">${s("search")}</button>
        <button type="button" class="k-round" aria-label="profile">${s("profile")}</button>
        <button type="button" class="k-round over" aria-label="back">${s("back")}</button>
        <button type="button" class="k-round over on" aria-label="x-ray">${s("xray")}</button>
        <button type="button" class="k-round big" aria-label="open">${s("next")}</button>
      </div>`)}

    <h3 class="k-h">${t("Cards","Карти")}</h3>
    ${e(t("Card","Карта"),".k-card · .k-card.row · a.k-card",`
      <div class="k-card"><b>${t("My progress","Моят напредък")}</b>
        <div class="k-prog"><span>${t("Anatomy","Анатомия")}</span><small>12 ${t("of","от")} 40</small>${d(12,40)}</div>
        <div class="k-prog"><span>${t("Histology","Хистология")}</span><small>3 ${t("of","от")} 25</small>${d(3,25)}</div>
      </div>
      <div class="k-card row"><b>${t("Language","Език")}</b><div class="k-seg fit"><button type="button" class="on">БГ</button><button type="button">EN</button></div></div>`)}
    ${e(t("Numbers","Числа"),".k-stats",`
      <div class="k-stats"><div><b>24</b><small>${t("parts seen","видени части")}</small></div><div><b>3</b><small>${t("models learned","научени модела")}</small></div><div><b class="hi">5</b><small>${t("to review","за преговор")}</small></div></div>`)}

    <h3 class="k-h">${t("List rows","Редове на списък")}</h3>
    ${e(t("Grouped rows","Групирани редове"),".k-row · .k-pic · .k-ico · .k-row-txt · .k-go · .k-tag · .k-row-val · .big · .serif",`
      ${p("#kit",`${k(v("topics/heart"))}${r(t("Heart","Сърце"),`${t("Anatomy","Анатомия")} · 12 ${t("of","от")} 40 ${t("parts","части")}${d(12,40)}`)}${$()}`,"big")}
      <div style="height:12px"></div>
      ${p("#kit",`${k(v("subjects/micro"),!0)}${r(t("Microbiology","Микробиология"),`4 ${t("sections","раздела")}`)}${$()}`,"serif")}
      ${p("#kit",`${k(v("subjects/histology"),!0)}${r(t("Histology","Хистология"),`${t("microscope","микроскоп")}`)}${$()}`,"serif")}
      <div class="k-row static">${h(s("joints"),"var(--k)")}${r(t("Joint movements","Движения в ставите"))}<span class="k-tag">${t("Soon","Скоро")}</span></div>
      <div class="k-row static">${h(s("lang"),"var(--muted)")}${r(t("Language","Език"))}<span class="k-row-val">БГ</span></div>`)}
    ${e(t("Settings card","Карта с настройки"),".k-card.set · .k-set · .k-set.wide · .k-switch",`
      <div class="k-card set">
        <div class="k-set"><b>${t("Vibration","Вибрация")}<small>${t("A short note under the name","Кратка бележка под името")}</small></b><button type="button" class="k-switch" role="switch" aria-checked="true" aria-label="${t("Vibration","Вибрация")}" data-kpswitch></button></div>
        <div class="k-set"><b>${t("3D quality","Качество на 3D")}</b><div class="k-seg fit"><button type="button" class="on">${t("Auto","Авто")}</button><button type="button">${t("High","Високо")}</button><button type="button">${t("Low","Ниско")}</button></div></div>
        <div class="k-set wide"><b>${t("What I study now","Какво уча сега")}</b><div class="k-chips">${a(t("Anatomy","Анатомия"),!0)}${a(t("Physiology","Физиология"),!1)}${a(t("Histology","Хистология"),!1)}</div></div>
        <button type="button" class="k-row">${h(s("sun"),"var(--muted)")}${r(t("Light mode","Светъл режим"))}</button>
      </div>`)}
    ${e(t("Search","Търсене"),".k-search",`<button type="button" class="k-search">${s("search")}<span>${t("Search a topic, organ, process…","Търси тема, орган, процес…")}</span></button>`)}

    <h3 class="k-h">${t("Segmented tabs","Сегментирани табове")}</h3>
    ${e(t("Text","Текст"),".k-seg[role=radiogroup] > button[role=radio].on | [aria-checked]",`
      <div class="k-seg" role="radiogroup" data-kpseg><button type="button" role="radio" class="on">${t("3D model","3D модел")}</button><button type="button" role="radio">${t("Parts","Части")}</button><button type="button" role="radio">${t("Test","Тест")}</button></div>`)}
    ${e(t("With icons","С иконки"),".k-seg.icons",`
      <div class="k-seg icons" role="radiogroup" data-kpseg><button type="button" role="radio" class="on">${s("layers")}${t("Systems","Системи")}</button><button type="button" role="radio">${s("group")}${t("Tree","Дърво")}</button><button type="button" role="radio">${s("star")}${t("Saved","Избрано")}</button><button type="button" role="radio">${s("find3d")}${t("Find","Намери")}</button></div>`)}

    <h3 class="k-h">${t("Sliders","Плъзгачи")}</h3>
    ${e(t("Slider","Плъзгач"),"label.k-slider > span + output + input[type=range] (data-unit)",`
      <label class="k-slider"><span>${t("Heart rate","Сърдечна честота")} <output>72 /min</output></span><input type="range" min="40" max="180" value="72" data-unit=" /min" /><small><span>40</span><span>180</span></small></label>
      <label class="k-slider"><span>${t("Depth","Дълбочина")} <output>30%</output></span><input type="range" min="0" max="100" value="30" data-unit="%" /></label>`)}

    <h3 class="k-h">${t("Chips","Чипове")}</h3>
    ${e(t("Chips","Чипове"),".k-chips · .k-chips.scroll · .k-chip.on · .k-dot",`
      <div class="k-chips" data-kpchips>${a(t("Skin","Кожа"),!1)}${a(t("Muscles","Мускули"),!1)}${a(t("Skeleton","Скелет"),!0)}${a(t("Organs","Органи"),!1)}</div>
      <div class="k-chips scroll" style="margin-top:12px">${["var(--artery)","var(--vein)","var(--nerve)","var(--hormone)"].map((l,o)=>`<button type="button" class="k-chip"><span class="k-dot" style="--c:${l}"></span>${[t("Arteries","Артерии"),t("Veins","Вени"),t("Nerves","Нерви"),t("Lymph","Лимфа")][o]}</button>`).join("")}${a(t("Ligaments","Връзки"),!1)}${a(t("Cartilage","Хрущяли"),!1)}</div>`)}

    <h3 class="k-h">${t("Bottom panel","Панел отдолу")}</h3>
    ${e(t("Sheet over the 3D","Лист над 3D"),".k-sheet (.peek | .half | .full) · .k-handle · .k-sheet-name",`
      <div class="kp-stage">
        <div class="k-sheet">
          <button type="button" class="k-handle" aria-label="${t("Pull up","Издърпай")}"></button>
          <h4 class="k-sheet-name">${t("Heart","Сърце")}</h4>
          <i class="k-lat">Cor · Heart</i>
          <p>${t("Two or three lines of text go here; the full text opens with the main button.","Тук стоят два-три реда текст; пълният текст се отваря с основния бутон.")}</p>
          <div class="k-chips">${a(t("Parts","Части"),!1)}${a(t("Vessels","Съдове"),!1)}${a(t("Test","Тест"),!1)}</div>
          <button type="button" class="k-btn primary">${s("learn")}${t("Learn","Научи")}</button>
        </div>
      </div>`)}
  </div>`}let n=null;function S(){n||(n=document.createElement("dialog"),n.id="kit-page",n.addEventListener("close",()=>{location.hash==="#kit"&&history.replaceState(history.state,"","#profile")}),n.addEventListener("click",l=>{const o=l.target;if(o.closest("[data-kpclose]"))return n.close();const c=o.closest("[data-kpswitch]");if(c)return c.setAttribute("aria-checked",String(c.getAttribute("aria-checked")!=="true"));const u=o.closest(".k-seg > button");if(u){u.parentElement.querySelectorAll("button").forEach(i=>{i.classList.toggle("on",i===u),i.setAttribute("aria-checked",String(i===u))});return}const b=o.closest(".k-chip");if(b){const i=!b.classList.contains("on");b.classList.toggle("on",i),b.setAttribute("aria-pressed",String(i))}o.closest('a[href="#kit"]')&&l.preventDefault()}),document.body.appendChild(n)),n.innerHTML=g(),n.querySelectorAll(".k-slider input").forEach(y),n.open||n.showModal()}export{S as openKit};
