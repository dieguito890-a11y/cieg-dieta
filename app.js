/* ============================================================
   CIEG · App privada offline (fuente de verdad: PDF del plan)
   Plan validado 140 g · 136-149 g prot · 1840-1970 kcal
   ============================================================ */

/* ---------- DATOS (extraídos literalmente del PDF) ---------- */
const TARGET = { protMin:136, protMax:149, kcalMin:1840, kcalMax:1970, protRef:140, kcalRef:1970 };

const DATA = {
  desayuno: [
    { id:1, name:"Whey + avena",            emoji:"🥣", prot:32, kcal:355, prep:"Whey 25 g + avena 35 g + leche desnatada 200 ml + frutos rojos 50 g" },
    { id:2, name:"Queso batido + manzana",  emoji:"🍎", prot:32, kcal:350, prep:"Queso fresco batido 0% 400 g + manzana 150 g + nueces 5 g" },
    { id:3, name:"Huevos + claras",         emoji:"🍳", prot:34, kcal:360, prep:"2 huevos L + claras pasteurizadas 200 g + tomate 200 g + pan integral 40 g" },
    { id:4, name:"Skyr + avena",            emoji:"🫐", prot:35, kcal:360, prep:"Skyr/yogur alto en proteína 350 g + avena 20 g + frutos rojos 100 g" },
    { id:5, name:"Whey + queso batido",     emoji:"🥤", prot:34, kcal:365, prep:"Whey 20 g + queso fresco batido 0% 200 g + plátano 120 g + avena 20 g" },
    { id:6, name:"Pavo + tostadas",         emoji:"🥪", prot:33, kcal:370, prep:"Pavo bajo en grasa 120 g + pan integral 80 g + tomate 150 g" },
    { id:7, name:"Tortilla desayuno",       emoji:"🍳", prot:34, kcal:380, prep:"3 huevos L + claras 100 g + pan integral 40 g + tomate 150 g" },
    { id:8, name:"Requesón + fruta",        emoji:"🧀", prot:32, kcal:360, prep:"Requesón/cottage bajo en grasa 250 g + manzana 150 g + pan integral 30 g" },
    { id:9, name:"Yogur proteico completo", emoji:"🥛", prot:34, kcal:375, prep:"Yogur proteico 300 g + avena 30 g + manzana 150 g" },
    { id:10,name:"Whey rápido",             emoji:"🥤", prot:33, kcal:350, prep:"Whey 30 g + leche desnatada 250 ml + plátano 120 g + tortitas de arroz 20 g" },
  ],
  comida: [
    { id:1, name:"Pollo + arroz",        emoji:"🍗", prot:44, kcal:640, prep:"Pollo crudo 180 g + arroz cocido 250 g + brócoli 250 g + aceite 10 g" },
    { id:2, name:"Pavo + patata",        emoji:"🥔", prot:44, kcal:645, prep:"Pavo crudo 180 g + patata asada/cocida 350 g + judías verdes 250 g + aceite 15 g" },
    { id:3, name:"Ternera + patata",     emoji:"🥩", prot:43, kcal:650, prep:"Ternera magra 180 g + patata 300 g + ensalada 250 g + aceite 10 g" },
    { id:4, name:"Atún + arroz",         emoji:"🐟", prot:43, kcal:640, prep:"Atún natural escurrido 160 g + arroz cocido 250 g + ensalada 250 g + aceite 15 g" },
    { id:5, name:"Lentejas reforzadas",  emoji:"🫘", prot:43, kcal:620, prep:"Lentejas cocidas 300 g + pollo crudo 120 g + zanahoria 100 g + cebolla 80 g + aceite 5 g" },
    { id:6, name:"Pasta + pollo",        emoji:"🍝", prot:42, kcal:650, prep:"Pasta cocida 250 g + pollo crudo 150 g + tomate natural 200 g + aceite 10 g" },
    { id:7, name:"Gambas + arroz",       emoji:"🦐", prot:45, kcal:620, prep:"Gambas 250 g + arroz cocido 250 g + calabacín 250 g + aceite 10 g" },
    { id:8, name:"Merluza + patata",     emoji:"🐟", prot:45, kcal:640, prep:"Merluza 220 g + patata 350 g + ensalada 250 g + aceite 15 g" },
    { id:9, name:"Garbanzos + pavo",     emoji:"🫛", prot:42, kcal:650, prep:"Garbanzos cocidos 250 g + pavo crudo 120 g + verduras 250 g + aceite 10 g" },
    { id:10,name:"Lomo + boniato",       emoji:"🍠", prot:43, kcal:640, prep:"Lomo de cerdo magro 180 g + boniato 300 g + verduras 250 g + aceite 10 g" },
  ],
  merienda: [
    { id:1, name:"Yogur + manzana",       emoji:"🍏", prot:20, kcal:220, prep:"Yogur proteico 200 g + manzana 150 g" },
    { id:2, name:"Queso batido + manzana",emoji:"🧀", prot:16, kcal:190, prep:"Queso fresco batido 0% 200 g + manzana 150 g" },
    { id:3, name:"Whey + plátano",        emoji:"🍌", prot:16, kcal:190, prep:"Whey 20 g + plátano 120 g" },
    { id:4, name:"Pavo + pan",            emoji:"🥪", prot:18, kcal:210, prep:"Pavo bajo en grasa 75 g + pan integral 40 g" },
    { id:5, name:"Atún + manzana",        emoji:"🐟", prot:18, kcal:185, prep:"Atún natural escurrido 80 g + manzana 150 g" },
    { id:6, name:"Skyr + frutos rojos",   emoji:"🫐", prot:18, kcal:180, prep:"Skyr 170 g + frutos rojos 100 g" },
    { id:7, name:"Cottage + tortitas",    emoji:"🍘", prot:17, kcal:210, prep:"Cottage/requesón bajo en grasa 150 g + 2 tortitas de arroz" },
    { id:8, name:"Huevos cocidos",        emoji:"🥚", prot:16, kcal:220, prep:"2 huevos cocidos + zanahoria 200 g" },
    { id:9, name:"Kéfir proteico",        emoji:"🥛", prot:20, kcal:190, prep:"Kéfir/yogur proteico bebible 250 g" },
    { id:10,name:"Mini batido",           emoji:"🥤", prot:18, kcal:180, prep:"Whey 15 g + leche desnatada 250 ml" },
  ],
  cena: [
    { id:1, name:"Tortilla grande",       emoji:"🍳", prot:49, kcal:700, prep:"3 huevos L + claras 200 g + champiñones 250 g + patata 250 g + aceite 10 g" },
    { id:2, name:"Merluza + espárragos",  emoji:"🐟", prot:48, kcal:690, prep:"Merluza 250 g + patata 300 g + espárragos 250 g + aceite 15 g" },
    { id:3, name:"Bacalao + arroz",       emoji:"🐟", prot:49, kcal:700, prep:"Bacalao 250 g + arroz cocido 200 g + ensalada 250 g + aceite 15 g" },
    { id:4, name:"Salmón + patata",       emoji:"🍣", prot:46, kcal:710, prep:"Salmón 200 g + patata 250 g + brócoli 250 g + aceite 5 g" },
    { id:5, name:"Pollo + ensalada + pan",emoji:"🥗", prot:47, kcal:710, prep:"Pollo crudo 180 g + ensalada 300 g + pan integral 80 g + aceite 10 g" },
    { id:6, name:"Pavo + arroz",          emoji:"🦃", prot:49, kcal:710, prep:"Pavo crudo 200 g + arroz cocido 220 g + calabacín 300 g + aceite 15 g" },
    { id:7, name:"Atún + huevos + patata",emoji:"🥚", prot:48, kcal:700, prep:"Atún natural escurrido 160 g + 2 huevos + patata 250 g + ensalada 250 g" },
    { id:8, name:"Gambas + pasta",        emoji:"🦐", prot:48, kcal:700, prep:"Gambas 250 g + pasta cocida 200 g + verduras 300 g + aceite 15 g" },
    { id:9, name:"Ternera + boniato",     emoji:"🥩", prot:46, kcal:720, prep:"Ternera magra 180 g + boniato 250 g + ensalada 250 g + aceite 10 g" },
    { id:10,name:"Lomo + patata",         emoji:"🍠", prot:48, kcal:700, prep:"Lomo de cerdo magro 200 g + patata 250 g + verduras 300 g + aceite 10 g" },
  ],
};

const BLOCKS = ["desayuno","comida","merienda","cena"];
const BLOCK_LABEL = { desayuno:"Desayuno", comida:"Comida", merienda:"Merienda", cena:"Cena" };

/* Menús cerrados (PDF pág. 6) — índices 1-based del PDF */
const MENUS = [
  { name:"Piloto automático", d:1,  c:1,  m:1,  ce:2, prot:144, kcal:1905 },
  { name:"Gimnasio con batido",d:5, c:3,  m:6,  ce:1, prot:144, kcal:1895 },
  { name:"Oficina / tupper",   d:6, c:10, m:2,  ce:5, prot:139, kcal:1910 },
  { name:"Mercadona fácil",    d:2, c:2,  m:10, ce:1, prot:143, kcal:1875 },
  { name:"Hambre máxima",      d:4, c:8,  m:1,  ce:5, prot:147, kcal:1930 },
  { name:"Cero cocina",        d:9, c:4,  m:9,  ce:7, prot:145, kcal:1905 },
  { name:"Más pescado",        d:3, c:8,  m:6,  ce:3, prot:146, kcal:1880 },
  { name:"Día con tortilla",   d:10,c:5,  m:2,  ce:1, prot:141, kcal:1860 },
];

/* Lista de la compra (PDF pág. 7) */
const SHOP = [
  { cat:"Proteínas", emo:"🥩", items:["Pollo 1.8-2.2 kg","Pavo 1.2 kg","Ternera magra 800 g","Lomo magro 800 g","Merluza/bacalao 1.5 kg","Salmón 600 g","Gambas 750 g","Huevos 20","Claras pasteurizadas 2 L","Atún natural 8-10 latas","Whey 500 g"] },
  { cat:"Lácteos proteicos", emo:"🥛", items:["Queso fresco batido 0% 3 kg","Yogur/skyr proteico 2.5-3 kg","Requesón/cottage bajo en grasa 1 kg","Kéfir/yogur bebible proteico (opcional)"] },
  { cat:"Carbohidratos", emo:"🍚", items:["Arroz 1 kg","Pasta 500 g","Patata 3 kg","Boniato 1 kg","Avena 500 g","Pan integral 1 paquete","Tortitas de arroz","Lentejas cocidas 2 botes","Garbanzos cocidos 2 botes"] },
  { cat:"Fruta", emo:"🍎", items:["Manzanas 10-14","Plátanos 7","Frutos rojos 500 g"] },
  { cat:"Verduras", emo:"🥦", items:["Brócoli 1.5 kg","Judías verdes 1 kg","Calabacín 1 kg","Champiñones 1 kg","Espárragos 1 kg","Tomates 2 kg","Ensalada/canónigos 4 bolsas","Zanahoria 1 kg","Cebolla 1 kg"] },
  { cat:"Grasas y sabor", emo:"🫒", items:["Aceite de oliva virgen extra","Sal","Pimienta","Pimentón","Curry","Ajo en polvo","Orégano","Salsa de soja baja en sal (opcional)"] },
];

const CAT_TINT = {
  desayuno:"linear-gradient(135deg,rgba(246,178,75,.22),rgba(246,178,75,.06))",
  comida:"linear-gradient(135deg,rgba(61,220,151,.22),rgba(61,220,151,.06))",
  merienda:"linear-gradient(135deg,rgba(90,168,255,.22),rgba(90,168,255,.06))",
  cena:"linear-gradient(135deg,rgba(150,130,255,.22),rgba(150,130,255,.06))",
};

/* ---------- PERSISTENCIA (segura: localStorage con fallback memoria) ---------- */
const store = (() => {
  let mem = {}, ok = true;
  try { localStorage.setItem("__t","1"); localStorage.removeItem("__t"); }
  catch(e){ ok = false; }
  return {
    get(k){ try { return ok ? localStorage.getItem(k) : (mem[k] ?? null); } catch(e){ return mem[k] ?? null; } },
    set(k,v){ try { ok ? localStorage.setItem(k,v) : (mem[k]=v); } catch(e){ mem[k]=v; } },
  };
})();
const J = {
  get(k,def){ const v = store.get(k); if(v==null) return def; try { return JSON.parse(v); } catch(e){ return def; } },
  set(k,v){ store.set(k, JSON.stringify(v)); },
};

/* ---------- ESTADO ---------- */
const todayKey = () => new Date().toISOString().slice(0,10);
let state = {
  today: J.get("cieg.today", null),            // {date, desayuno, comida, merienda, cena}  (ids 1-based)
  favorites: J.get("cieg.favorites", { desayuno:[], comida:[], merienda:[], cena:[] }),
  history: J.get("cieg.history", []),           // [{date, meals, label}]
  shopping: J.get("cieg.shopping", {}),         // { "0-2": true }
  theme: store.get("cieg.theme") || "dark",
};
/* reset plan si es de otro día (sin rellenos automáticos: empieza vacío) */
if(state.today && state.today.date !== todayKey()){
  state.today = null;
}

const save = {
  today(){ J.set("cieg.today", state.today); },
  fav(){ J.set("cieg.favorites", state.favorites); },
  hist(){ J.set("cieg.history", state.history); },
  shop(){ J.set("cieg.shopping", state.shopping); },
};

// Crea (si hace falta) el molde del día de hoy SIN elegir ninguna comida por ti.
function ensureTodayShell(){
  if(!state.today || state.today.date !== todayKey()){
    state.today = { date:todayKey(), saved:false, desayuno:null, comida:null, merienda:null, cena:null };
  }
  return state.today;
}

/* ---------- UTILIDADES ---------- */
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const item = (block, id) => DATA[block].find(x => x.id === id);
const rand = arr => arr[Math.floor(Math.random()*arr.length)];
const haptic = (ms=12) => { try { navigator.vibrate && navigator.vibrate(ms); } catch(e){} };

function parseIngredients(prep){
  return prep.split("+").map(s => {
    s = s.trim();
    const m = s.match(/^(.*?)(\s+)(\d[\d.\-/]*\s?(?:g|ml|L|kg)?)?$/i);
    const qty = s.match(/(\d[\d.\-]*\s?(?:g|ml|L|kg)\b|\b2 tortitas\b|\b2 huevos\b|\b3 huevos\b)/i);
    if(qty){
      const q = qty[0];
      const name = s.replace(q,"").replace(/\s+/g," ").trim();
      return { name: name || s, qty: q };
    }
    return { name:s, qty:"" };
  });
}

function dayMacros(meals){
  let prot=0, kcal=0;
  BLOCKS.forEach(b => { const it = item(b, meals[b]); if(it){ prot+=it.prot; kcal+=it.kcal; } });
  return { prot, kcal };
}
const isValid = m => m.prot>=TARGET.protMin && m.prot<=TARGET.protMax && m.kcal>=TARGET.kcalMin && m.kcal<=TARGET.kcalMax;

/* ---------- TOAST ---------- */
let toastT;
function toast(msg){
  $("#toast-msg").textContent = msg;
  $("#toast").classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(()=>$("#toast").classList.remove("show"), 2200);
}

/* ============================================================
   PANTALLA HOY
   ============================================================ */
function renderHoy(animateRings=false){
  const dEl = $("#hoy-date");
  dEl.textContent = new Date().toLocaleDateString("es-ES",{ weekday:"long", day:"numeric", month:"long" });

  const meals = state.today;
  const container = $("#meals");
  const count = meals ? BLOCKS.filter(b=>meals[b]).length : 0;

  container.innerHTML = BLOCKS.map((b,i) => {
    const id = meals ? meals[b] : null;
    if(id){
      const it = item(b, id);
      const fav = state.favorites[b].includes(it.id);
      return `
      <div class="meal" style="animation-delay:${i*60}ms" data-block="${b}">
        <div class="thumb" style="background:${CAT_TINT[b]}" data-detail="${b}">${it.emoji}</div>
        <div class="meal-body" data-detail="${b}">
          <div class="meal-tag">${BLOCK_LABEL[b]}</div>
          <div class="meal-name">${it.name}</div>
          <div class="meal-macros">
            <span class="chip p">${it.prot} g</span>
            <span class="chip k">${it.kcal} kcal</span>
          </div>
        </div>
        <div class="meal-actions">
          <button class="fav ${fav?'on':''}" data-fav="${b}" aria-label="Favorito">
            <svg viewBox="0 0 24 24" fill="${fav?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path d="M12 21s-7.5-4.6-10-9.2C.4 8.6 2 5 5.4 5 7.5 5 9 6.3 12 9c3-2.7 4.5-4 6.6-4C22 5 23.6 8.6 22 11.8 19.5 16.4 12 21 12 21Z"/></svg>
          </button>
          <button class="swapbtn" data-swap="${b}">Cambiar</button>
        </div>
      </div>`;
    }
    return `
    <div class="meal slot" style="animation-delay:${i*60}ms" data-slot="${b}">
      <div class="thumb slot-thumb">+</div>
      <div class="meal-body">
        <div class="meal-tag">${BLOCK_LABEL[b]}</div>
        <div class="meal-name slot-name">Elegir ${BLOCK_LABEL[b].toLowerCase()}</div>
        <div class="slot-hint">10 opciones disponibles</div>
      </div>
      <div class="slot-chevron">›</div>
    </div>`;
  }).join("");

  const m = meals ? dayMacros(meals) : {prot:0,kcal:0};
  $("#v-prot").textContent = m.prot;
  animateCount($("#lg-prot"), m.prot);
  animateCount($("#lg-kcal"), m.kcal);
  setRings(m.prot, m.kcal, animateRings);

  const st = $("#ring-status");
  if(count===0){ st.textContent="Elige tus 4 comidas"; st.style.color="var(--text-3)"; }
  else if(count<4){ st.textContent=`${count} de 4 elegidas`; st.style.color="var(--amber)"; }
  else if(isValid(m)){ st.textContent="✓ Dentro del plan"; st.style.color="var(--accent)"; }
  else { st.textContent="Fuera de rango"; st.style.color="var(--amber)"; }

  setSaveBtn(meals, count);
}

function setRings(prot, kcal, animate){
  const rP = $("#ring-prot"), rK = $("#ring-kcal");
  const cP = 2*Math.PI*74, cK = 2*Math.PI*100;
  rP.style.strokeDasharray = cP; rK.style.strokeDasharray = cK;
  const fracP = Math.min(prot/TARGET.protRef,1);
  const fracK = Math.min(kcal/TARGET.kcalRef,1);
  if(!animate){ rP.style.transition="none"; rK.style.transition="none"; }
  rP.style.strokeDashoffset = cP*(1-fracP);
  rK.style.strokeDashoffset = cK*(1-fracK);
  if(!animate){ void rP.offsetWidth; rP.style.transition=""; rK.style.transition=""; }
}

function animateCount(el, to){
  const from = parseInt(el.textContent.replace(/\D/g,""))||0;
  if(from===to){ el.textContent=to; return; }
  const dur=700, t0=performance.now();
  const step = t => {
    const k = Math.min((t-t0)/dur,1);
    const e = 1-Math.pow(1-k,3);
    el.textContent = Math.round(from+(to-from)*e);
    if(k<1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function setSaveBtn(meals, count){
  const btn=$("#btn-save"), lbl=$("#save-lbl");
  btn.classList.remove("saved","incomplete");
  if(meals && meals.saved){
    btn.classList.add("saved"); lbl.textContent="Día completado";
  } else if(count<4){
    btn.classList.add("incomplete");
    lbl.textContent = count===0 ? "Elige tus 4 comidas" : `Faltan ${4-count} comida${4-count===1?'':'s'}`;
  } else {
    lbl.textContent="Completar día";
  }
}

function spawnRipple(btn, e){
  const rect = btn.getBoundingClientRect();
  const x = e && e.clientX != null ? e.clientX-rect.left : rect.width/2;
  const y = e && e.clientY != null ? e.clientY-rect.top : rect.height/2;
  const size = Math.max(rect.width, rect.height) * 1.8;
  const r = document.createElement("span");
  r.className = "ripple";
  r.style.width = r.style.height = size+"px";
  r.style.left = (x - size/2)+"px";
  r.style.top = (y - size/2)+"px";
  btn.appendChild(r);
  setTimeout(()=>r.remove(), 650);
}

function confettiBurst(originEl){
  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width/2, cy = rect.top + rect.height/2;
  const colors = ["#3ddc97","#f6b24b","#5aa8ff","#ff5a7a","#9682ff"];
  for(let i=0;i<16;i++){
    const p = document.createElement("div");
    p.className = "confetti-piece";
    const angle = Math.random()*Math.PI*2, dist = 50+Math.random()*80;
    p.style.setProperty("--dx", (Math.cos(angle)*dist)+"px");
    p.style.setProperty("--dy", (Math.sin(angle)*dist - 36)+"px");
    p.style.setProperty("--rot", (Math.random()*360)+"deg");
    p.style.left = cx+"px"; p.style.top = cy+"px";
    p.style.background = colors[i % colors.length];
    document.body.appendChild(p);
    setTimeout(()=>p.remove(), 950);
  }
}

/* ---------- completar día ---------- */
function completeDay(){
  const count = state.today ? BLOCKS.filter(b=>state.today[b]).length : 0;
  if(count<4){
    haptic(8);
    toast(count===0 ? "Elige tus 4 comidas primero" : `Te faltan ${4-count} comida${4-count===1?'':'s'} por elegir`);
    return;
  }
  haptic(15);
  if(state.today.saved){
    // descompletar
    state.today.saved=false; save.today();
    state.history = state.history.filter(h=>h.date!==state.today.date); save.hist();
    setSaveBtn(state.today, 4); toast("Día desmarcado");
    return;
  }
  state.today.saved=true; save.today();
  const m = dayMacros(state.today);
  const entry = { date:state.today.date, meals:{...state.today}, prot:m.prot, kcal:m.kcal, valid:isValid(m) };
  state.history = state.history.filter(h=>h.date!==entry.date);
  state.history.push(entry);
  state.history.sort((a,b)=>a.date<b.date?1:-1);
  save.hist();
  setSaveBtn(state.today, 4);
  confettiBurst($("#btn-save"));
  toast("✓ Día guardado en tu progreso");
}

/* ============================================================
   SHEET (genérico)
   ============================================================ */
function openSheet(title, html){
  $("#sheet-title").textContent = title;
  $("#sheet-body").innerHTML = html;
  $("#sheet-body").scrollTop = 0;
  $("#scrim").classList.add("open");
  $("#sheet").classList.add("open");
}
function closeSheet(){
  $("#scrim").classList.remove("open");
  $("#sheet").classList.remove("open");
}

/* ---------- cambiar comida ---------- */
function openSwap(block){
  haptic();
  const current = state.today ? state.today[block] : null;
  const favs = state.favorites[block];
  const list = [...DATA[block]].sort((a,b)=>{
    const fa=favs.includes(a.id)?-1:0, fb=favs.includes(b.id)?-1:0;
    return fa-fb;
  });
  const rows = list.map(it=>{
    const fav = favs.includes(it.id);
    return `
    <div class="opt ${it.id===current?'current':''}" data-pick="${it.id}">
      <div class="thumb" style="background:${CAT_TINT[block]}">${it.emoji}</div>
      <div class="opt-body">
        <div class="opt-name">${it.name}${fav?' ❤️':''}</div>
        <div class="opt-macros">${it.prot} g proteína · ${it.kcal} kcal</div>
      </div>
      <button class="mini-fav ${fav?'on':''}" data-minifav="${it.id}">
        <svg viewBox="0 0 24 24" fill="${fav?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path d="M12 21s-7.5-4.6-10-9.2C.4 8.6 2 5 5.4 5 7.5 5 9 6.3 12 9c3-2.7 4.5-4 6.6-4C22 5 23.6 8.6 22 11.8 19.5 16.4 12 21 12 21Z"/></svg>
      </button>
    </div>`;
  }).join("");
  openSheet(`${current?'Cambiar':'Elegir'} ${BLOCK_LABEL[block].toLowerCase()}`, rows);

  $("#sheet-body").onclick = e => {
    const fb = e.target.closest("[data-minifav]");
    if(fb){ e.stopPropagation(); toggleFav(block, +fb.dataset.minifav); openSwap(block); return; }
    const pick = e.target.closest("[data-pick]");
    if(pick){
      ensureTodayShell();
      state.today[block] = +pick.dataset.pick;
      state.today.saved=false; save.today();
      closeSheet(); haptic(12);
      renderHoy(true);
      const el=$(`.meal[data-block="${block}"]`); if(el) el.classList.add("swap");
    }
  };
}

/* ---------- detalle de comida ---------- */
function openDetail(block, id=null, context="today"){
  haptic();
  if(context==="today" && !state.today) return;
  const realId = id ?? state.today[block];
  const it = item(block, realId);
  const fav = state.favorites[block].includes(it.id);
  const ings = parseIngredients(it.prep);
  const ctaHtml = context==="today"
    ? `<button class="btn-soft ${fav?'saved':''}" data-detailfav="${block}|${it.id}">${fav?'❤️ En favoritos':'🤍 Añadir a favoritos'}</button>
       <button class="btn-soft" data-detailswap="${block}">Cambiar</button>`
    : `<button class="btn-soft ${fav?'saved':''}" data-detailfav="${block}|${it.id}">${fav?'❤️ En favoritos':'🤍 Añadir a favoritos'}</button>
       <button class="btn-soft" data-detailuse="${block}|${it.id}">Usar hoy</button>`;
  const html = `
    <div class="detail-hero" style="background:${CAT_TINT[block]}">${it.emoji}</div>
    <div class="meal-tag" style="margin-top:14px">${BLOCK_LABEL[block]}</div>
    <div class="detail-name">${it.name}</div>
    <div class="macro-grid">
      <div class="macro-box p"><div class="v">${it.prot}<small style="font-size:15px"> g</small></div><div class="l">Proteína</div></div>
      <div class="macro-box k"><div class="v">${it.kcal}</div><div class="l">Calorías</div></div>
    </div>
    <div class="section-title" style="margin-left:0">Ingredientes y peso exacto</div>
    <div class="ing-list">
      ${ings.map(g=>`<div class="ing"><span class="ing-name">${g.name}</span><span class="ing-qty">${g.qty||'—'}</span></div>`).join("")}
    </div>
    <div class="prep">
      <b>Cómo prepararla.</b> Pesa cada alimento en el estado indicado: arroz y pasta <b>cocidos</b>, atún <b>escurrido</b>, carnes y pescados <b>en crudo</b> antes de cocinar, y el aceite <b>pesado</b> (ahí se escapan calorías). Cocina a la plancha, horno o hervido sin grasas extra y monta el plato.
    </div>
    <div class="detail-cta">${ctaHtml}</div>`;
  openSheet("Detalle", html);
  $("#sheet-body").onclick = e => {
    const f=e.target.closest("[data-detailfav]");
    if(f){ const [b,fid]=f.dataset.detailfav.split("|"); toggleFav(b,+fid); openDetail(block,realId,context); return; }
    const s=e.target.closest("[data-detailswap]");
    if(s){ closeSheet(); setTimeout(()=>openSwap(block),260); return; }
    const u=e.target.closest("[data-detailuse]");
    if(u){
      const [b,uid]=u.dataset.detailuse.split("|");
      ensureTodayShell();
      state.today[b]=+uid; state.today.saved=false; save.today();
      closeSheet(); haptic(12);
      go("hoy"); setTimeout(()=>renderHoy(true),60);
      toast(`${item(b,+uid).name} añadido a Hoy`);
    }
  };
}

/* ---------- favoritos ---------- */
function toggleFav(block, id){
  const arr = state.favorites[block];
  const i = arr.indexOf(id);
  if(i>=0) arr.splice(i,1); else { arr.push(id); haptic(14); }
  save.fav();
  if($("#screen-hoy").classList.contains("active")) renderHoy(false);
}

/* ============================================================
   RECETAS (las 40 opciones, navegables por bloque)
   ============================================================ */
let recetasBlock = "desayuno";
function renderRecetas(){
  const segs = $$(".seg");
  const idx = BLOCKS.indexOf(recetasBlock);
  segs.forEach(s=>s.classList.toggle("active", s.dataset.block===recetasBlock));
  $("#seg-pill").style.transform = `translateX(${idx*100}%)`;

  const grid = $("#recipe-grid");
  grid.innerHTML = DATA[recetasBlock].map((it,i)=>{
    const fav = state.favorites[recetasBlock].includes(it.id);
    return `
    <div class="recipe-card" style="animation-delay:${i*40}ms" data-rid="${it.id}">
      <div class="thumb" style="background:${CAT_TINT[recetasBlock]}">${it.emoji}</div>
      <div class="meal-body">
        <div class="meal-name">${it.name}</div>
        <div class="meal-macros">
          <span class="chip p">${it.prot} g</span>
          <span class="chip k">${it.kcal} kcal</span>
        </div>
      </div>
      <button class="fav ${fav?'on':''}" data-rfav="${it.id}" aria-label="Favorito">
        <svg viewBox="0 0 24 24" fill="${fav?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path d="M12 21s-7.5-4.6-10-9.2C.4 8.6 2 5 5.4 5 7.5 5 9 6.3 12 9c3-2.7 4.5-4 6.6-4C22 5 23.6 8.6 22 11.8 19.5 16.4 12 21 12 21Z"/></svg>
      </button>
    </div>`;
  }).join("");

  grid.onclick = e => {
    const f = e.target.closest("[data-rfav]");
    if(f){ haptic(10); toggleFav(recetasBlock, +f.dataset.rfav); renderRecetas(); return; }
    const c = e.target.closest("[data-rid]");
    if(c){ openDetail(recetasBlock, +c.dataset.rid, "browse"); }
  };
}
function bindSegmented(){
  $("#recipe-segmented").addEventListener("click", e=>{
    const s = e.target.closest(".seg"); if(!s) return;
    recetasBlock = s.dataset.block;
    haptic(8);
    renderRecetas();
  });
}
function renderMenus(){
  $("#menus-list").innerHTML = MENUS.map((mn,i)=>{
    const emos = [item("desayuno",mn.d),item("comida",mn.c),item("merienda",mn.m),item("cena",mn.ce)];
    return `
    <div class="menu-card" style="animation-delay:${i*50}ms" data-menu="${i}">
      <div class="menu-top">
        <div class="menu-name">${mn.name}</div>
        <div class="menu-emojis">${emos.map(e=>e.emoji).join(" ")}</div>
      </div>
      <div class="menu-macros">
        <span class="chip p">${mn.prot} g proteína</span>
        <span class="chip k">${mn.kcal} kcal</span>
      </div>
      <div class="menu-list">
        ${emos.map((e,k)=>`<span>${["D","C","M","Ce"][k]} · ${e.name}</span>`).join("")}
      </div>
    </div>`;
  }).join("");

  $("#menus-list").onclick = e => {
    const card = e.target.closest("[data-menu]");
    if(!card) return;
    openMenuDetail(+card.dataset.menu);
  };
}

function openMenuDetail(i){
  haptic();
  const mn = MENUS[i];
  const map = { desayuno:mn.d, comida:mn.c, merienda:mn.m, cena:mn.ce };
  const rows = BLOCKS.map(b=>{
    const it = item(b, map[b]);
    return `<div class="opt"><div class="thumb" style="background:${CAT_TINT[b]}">${it.emoji}</div>
      <div class="opt-body"><div class="opt-name">${BLOCK_LABEL[b]} · ${it.name}</div>
      <div class="opt-macros">${it.prot} g · ${it.kcal} kcal</div></div></div>`;
  }).join("");
  const html = `
    ${rows}
    <div class="macro-grid" style="margin-top:14px">
      <div class="macro-box p"><div class="v">${mn.prot}<small style="font-size:15px"> g</small></div><div class="l">Proteína total</div></div>
      <div class="macro-box k"><div class="v">${mn.kcal}</div><div class="l">Calorías total</div></div>
    </div>
    <button class="generate" style="margin-top:6px" data-apply="${i}"><span class="lbl">Usar este menú hoy</span></button>`;
  openSheet(mn.name, html);
  $("#sheet-body").onclick = e => {
    if(e.target.closest("[data-apply]")) applyMenu(i);
  };
}

function applyMenu(i){
  const mn = MENUS[i];
  state.today = { date:todayKey(), saved:false, desayuno:mn.d, comida:mn.c, merienda:mn.m, cena:mn.ce };
  save.today();
  closeSheet(); haptic(16);
  go("hoy");
  setTimeout(()=>renderHoy(true),60);
  toast(`Menú "${mn.name}" cargado`);
}

/* ============================================================
   LISTA DE LA COMPRA
   ============================================================ */
function renderShop(){
  const wrap = $("#shop-list");
  wrap.innerHTML = SHOP.map((cat,ci)=>`
    <div class="cat-title"><span class="emo">${cat.emo}</span>${cat.cat}</div>
    ${cat.items.map((it,ii)=>{
      const key=`${ci}-${ii}`, done=!!state.shopping[key];
      return `<div class="buy ${done?'done':''}" data-buy="${key}">
        <div class="check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></div>
        <div class="buy-name">${it}</div></div>`;
    }).join("")}
  `).join("");
  updateShopProgress();

  wrap.onclick = e => {
    const row = e.target.closest("[data-buy]");
    if(!row) return;
    const key=row.dataset.buy;
    state.shopping[key] = !state.shopping[key];
    if(!state.shopping[key]) delete state.shopping[key];
    save.shop();
    row.classList.toggle("done");
    haptic(10);
    updateShopProgress();
  };
}
function updateShopProgress(){
  const total = SHOP.reduce((s,c)=>s+c.items.length,0);
  const done = Object.keys(state.shopping).filter(k=>state.shopping[k]).length;
  const pct = total? Math.round(done/total*100):0;
  $("#shop-fill").style.width = pct+"%";
  $("#shop-count").textContent = `${done} de ${total}`;
  $("#shop-pct").textContent = pct+"%";
}

/* ============================================================
   PROGRESO (historial + estadísticas)
   ============================================================ */
function streak(){
  if(!state.history.length) return 0;
  const set = new Set(state.history.map(h=>h.date));
  let s=0; let d=new Date();
  // permite empezar hoy o ayer
  if(!set.has(toISO(d))) d.setDate(d.getDate()-1);
  while(set.has(toISO(d))){ s++; d.setDate(d.getDate()-1); }
  return s;
}
const toISO = d => d.toISOString().slice(0,10);

function renderProgreso(){
  const c = $("#progreso-content");
  const h = state.history;
  if(!h.length){
    c.innerHTML = `<div class="empty"><div class="e">📊</div><h4>Aún sin historial</h4><p>Completa tu primer día desde Hoy y empezará a registrarse tu racha, medias y rankings.</p></div>`;
    return;
  }
  const days = h.length;
  const avgP = Math.round(h.reduce((s,x)=>s+x.prot,0)/days);
  const avgK = Math.round(h.reduce((s,x)=>s+x.kcal,0)/days);
  const valid = h.filter(x=>x.valid).length;
  const str = streak();

  // rankings
  const count = b => {
    const m={}; h.forEach(x=>{ const id=x.meals[b]; m[id]=(m[id]||0)+1; });
    state.favorites[b].forEach(id=>{ m[id]=(m[id]||0)+0.5; }); // favoritos suman
    return Object.entries(m).map(([id,n])=>({it:item(b,+id),n:Math.floor(n)})).filter(o=>o.n>0).sort((a,b)=>b.n-a.n).slice(0,3);
  };
  const topD = count("desayuno"), topC = count("cena");

  c.innerHTML = `
    <div class="stat-grid">
      <div class="stat streak"><div class="ic">🔥</div><div class="v count" data-c="${str}">0</div><div class="l">Racha actual (días)</div></div>
      <div class="stat"><div class="ic">✅</div><div class="v count" data-c="${valid}">0</div><div class="l">Días dentro del plan</div></div>
      <div class="stat"><div class="ic">💪</div><div class="v"><span class="count" data-c="${avgP}">0</span><small style="font-size:16px"> g</small></div><div class="l">Proteína media</div></div>
      <div class="stat"><div class="ic">⚡</div><div class="v count" data-c="${avgK}">0</div><div class="l">Calorías media</div></div>
    </div>

    <div class="section-title">Calendario</div>
    ${calendarHTML()}

    <div class="section-title">Top desayunos</div>
    ${topD.length? topD.map((o,i)=>rankRow(i,o,"desayuno")).join("") : '<p style="color:var(--text-2);font-size:13px;margin:4px">Sin datos todavía.</p>'}

    <div class="section-title">Top cenas</div>
    ${topC.length? topC.map((o,i)=>rankRow(i,o,"cena")).join("") : '<p style="color:var(--text-2);font-size:13px;margin:4px">Sin datos todavía.</p>'}

    <div class="section-title">Historial</div>
    ${h.slice(0,30).map(histRow).join("")}
  `;
  // animar contadores
  $$("#progreso-content .count").forEach(el=>{ const to=+el.dataset.c; animateCount(el,to); });
}

function rankRow(i,o,block){
  return `<div class="rank"><div class="n">${i+1}</div>
    <div class="thumb" style="background:${CAT_TINT[block]}">${o.it.emoji}</div>
    <div class="rb"><div class="nm">${o.it.name}</div><div class="ct">${o.n} ${o.n===1?'vez':'veces'} · ${o.it.prot} g</div></div></div>`;
}
function histRow(x){
  const d=new Date(x.date+"T00:00:00");
  const meals = BLOCKS.map(b=>item(b,x.meals[b]).name).join(" · ");
  return `<div class="hist-row">
    <div class="hist-date"><div class="d">${d.getDate()}</div><div class="m">${d.toLocaleDateString("es-ES",{month:"short"}).replace(".","")}</div></div>
    <div class="hist-body"><div class="t">${x.valid?'✓ ':''}${x.prot} g · ${x.kcal} kcal</div><div class="s">${meals}</div></div>
  </div>`;
}
function calendarHTML(){
  const set = new Set(state.history.map(h=>h.date));
  const now=new Date(), y=now.getFullYear(), mo=now.getMonth();
  const first=new Date(y,mo,1), start=(first.getDay()+6)%7; // lunes=0
  const dim=new Date(y,mo+1,0).getDate();
  const dows=["L","M","X","J","V","S","D"];
  let cells = dows.map(d=>`<div class="dow">${d}</div>`).join("");
  for(let i=0;i<start;i++) cells+=`<div class="day blank"></div>`;
  for(let d=1;d<=dim;d++){
    const iso=toISO(new Date(y,mo,d));
    const done=set.has(iso), today=iso===todayKey();
    cells+=`<div class="day ${done?'done':''} ${today?'today':''}">${d}</div>`;
  }
  return `<div class="cal">${cells}</div>`;
}

/* ============================================================
   BUSCADOR GLOBAL
   ============================================================ */
function openSearch(){
  haptic();
  const html = `
    <div class="searchbox">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" stroke-width="2.1" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="search-input" placeholder="Buscar comida o ingrediente…" autocomplete="off">
    </div>
    <div id="search-results"></div>`;
  openSheet("Buscar", html);
  const input=$("#search-input");
  setTimeout(()=>input.focus(),300);
  const all = BLOCKS.flatMap(b=>DATA[b].map(it=>({...it,block:b})));
  const run = q => {
    q=q.trim().toLowerCase();
    const res = !q? [] : all.filter(it=>(it.name+" "+it.prep).toLowerCase().includes(q));
    $("#search-results").innerHTML = !q
      ? `<p style="color:var(--text-3);font-size:13.5px;text-align:center;padding:24px">Escribe para buscar entre las 40 opciones del plan.</p>`
      : res.length? res.map(it=>`
        <div class="opt" data-sblock="${it.block}" data-sid="${it.id}">
          <div class="thumb" style="background:${CAT_TINT[it.block]}">${it.emoji}</div>
          <div class="opt-body"><div class="opt-name">${it.name}</div>
          <div class="opt-macros">${BLOCK_LABEL[it.block]} · ${it.prot} g · ${it.kcal} kcal</div></div>
        </div>`).join("")
        : `<p style="color:var(--text-3);font-size:13.5px;text-align:center;padding:24px">Sin resultados para "${q}".</p>`;
  };
  input.oninput = e => run(e.target.value);
  $("#search-results").onclick = e => {
    const o=e.target.closest("[data-sblock]");
    if(!o) return;
    const b=o.dataset.sblock, id=+o.dataset.sid;
    ensureTodayShell();
    state.today[b]=id; state.today.saved=false; save.today();
    closeSheet(); go("hoy"); setTimeout(()=>renderHoy(true),60);
    toast(`${item(b,id).name} añadido a Hoy`);
  };
}

/* ============================================================
   AJUSTES
   ============================================================ */
function openSettings(){
  haptic();
  const dark = state.theme==="dark";
  const html = `
    <div class="set-row">
      <div class="si"><span style="font-size:22px">🌙</span><div><div class="tt">Modo oscuro</div><div class="ss">Cambia entre claro y oscuro</div></div></div>
      <button class="toggle ${dark?'on':''}" id="set-theme"></button>
    </div>
    <div class="set-row">
      <div class="si"><span style="font-size:22px">📲</span><div><div class="tt">Instalar app</div><div class="ss">Añádela a tu pantalla de inicio</div></div></div>
      <button class="swapbtn" id="set-install">Cómo</button>
    </div>
    <div class="section-title" style="margin-left:0">Datos</div>
    <div class="set-row">
      <div class="si"><span style="font-size:22px">🗑️</span><div><div class="tt danger">Borrar historial</div><div class="ss">Elimina días completados y racha</div></div></div>
      <button class="swapbtn danger" id="set-clear-hist">Borrar</button>
    </div>
    <div class="set-row">
      <div class="si"><span style="font-size:22px">♻️</span><div><div class="tt danger">Reiniciar todo</div><div class="ss">Plan, favoritos, compra e historial</div></div></div>
      <button class="swapbtn danger" id="set-clear-all">Reiniciar</button>
    </div>
    <p style="color:var(--text-3);font-size:12px;line-height:1.6;text-align:center;margin:22px 6px 6px">
      Cieg · plan validado 140 g (136-149 g prot · 1840-1970 kcal).<br>Todos tus datos viven solo en este dispositivo.
    </p>
    <p style="color:var(--text-3);font-size:11px;line-height:1.6;text-align:center;margin:10px 6px">
      Atajos de teclado: <b>G</b> siguiente hueco · <b>S</b> completar · <b>/</b> buscar · <b>T</b> tema · <b>1–5</b> ir a pestañas
    </p>`;
  openSheet("Ajustes", html);
  $("#set-theme").onclick = e => { toggleTheme(); e.target.classList.toggle("on"); };
  $("#set-install").onclick = () => {
    openSheet("Instalar como app", `
      <div style="font-size:14.5px;line-height:1.7;color:var(--text)">
        <p><b>En iPhone (Safari):</b> toca el botón Compartir <b>⎋</b> → <b>Añadir a pantalla de inicio</b>. Se abrirá a pantalla completa, como una app.</p>
        <p><b>En Android (Chrome):</b> menú ⋮ → <b>Instalar aplicación</b> / <b>Añadir a pantalla de inicio</b>.</p>
        <p><b>En ordenador (Chrome/Edge):</b> icono de instalar en la barra de direcciones.</p>
        <p style="color:var(--text-2)">Funciona sin conexión una vez abierta. Para que se instale necesita servirse vía <b>localhost</b> o una URL <b>https</b> (no con doble clic en el archivo).</p>
      </div>`);
  };
  $("#set-clear-hist").onclick = () => {
    state.history=[]; save.hist();
    if(state.today){ state.today.saved=false; save.today(); }
    toast("Historial borrado"); closeSheet(); renderHoy(false);
  };
  $("#set-clear-all").onclick = () => {
    state.today=null; state.favorites={desayuno:[],comida:[],merienda:[],cena:[]}; state.history=[]; state.shopping={};
    save.today(); save.fav(); save.hist(); save.shop();
    toast("Todo reiniciado"); closeSheet(); renderHoy(false); renderShop(); renderProgreso();
  };
}

/* ============================================================
   TEMA
   ============================================================ */
function applyTheme(){
  document.documentElement.setAttribute("data-theme", state.theme);
  const dark = state.theme==="dark";
  $("#theme-icon").innerHTML = dark
    ? '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>'
    : '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
}
function toggleTheme(){
  state.theme = state.theme==="dark"?"light":"dark";
  store.set("cieg.theme", state.theme);
  applyTheme(); haptic(10);
}

/* ============================================================
   NAVEGACIÓN
   ============================================================ */
const TABS = ["hoy","recetas","menus","compra","progreso"];
function go(tab){
  const activeBefore = $(".screen.active");
  const oldTab = activeBefore ? activeBefore.dataset.tab : tab;
  const oldIdx = TABS.indexOf(oldTab), newIdx = TABS.indexOf(tab);
  const dir = newIdx>oldIdx ? 1 : (newIdx<oldIdx ? -1 : 0);

  $$(".screen").forEach(s=>{
    if(s.dataset.tab===tab){
      if(s!==activeBefore){
        s.classList.add("active");
        s.style.transition="none";
        s.style.transform = dir!==0 ? `translateX(${dir*28}px)` : "translateX(0)";
        s.style.opacity = dir!==0 ? "0" : "1";
        void s.offsetWidth;
        s.style.transition = "transform .46s var(--ease-out-expo), opacity .34s ease";
        s.style.transform = "translateX(0)";
        s.style.opacity = "1";
      }
    } else if(s.classList.contains("active")){
      s.classList.remove("active");
      s.style.transition=""; s.style.transform=""; s.style.opacity="";
    }
  });

  $$(".tab").forEach(t=>t.classList.toggle("active", t.dataset.go===tab));
  window.scrollTo({top:0,behavior:"instant"});
  if(tab==="compra") renderShop();
  if(tab==="progreso") renderProgreso();
  if(tab==="menus") renderMenus();
  if(tab==="recetas") renderRecetas();
  if(tab==="hoy") renderHoy(false);
}

/* ============================================================
   EVENTOS GLOBALES
   ============================================================ */
function bind(){
  bindSegmented();
  $$(".tab").forEach(t=>t.onclick=()=>{ haptic(8); go(t.dataset.go); });
  $("#btn-save").onclick = completeDay;
  $("#btn-theme").onclick = toggleTheme;
  $("#btn-search").onclick = openSearch;
  $("#btn-reset-shop").onclick = () => { state.shopping={}; save.shop(); renderShop(); haptic(12); toast("Lista reiniciada"); };
  $("#sheet-close").onclick = closeSheet;
  $("#scrim").onclick = closeSheet;

  // delegación en lista de comidas (Hoy)
  $("#meals").onclick = e => {
    const fav=e.target.closest("[data-fav]");
    if(fav){ const b=fav.dataset.fav; toggleFav(b, state.today[b]); fav.classList.toggle("on"); 
      fav.querySelector("svg").setAttribute("fill", fav.classList.contains("on")?"currentColor":"none"); return; }
    const sw=e.target.closest("[data-swap]"); if(sw){ openSwap(sw.dataset.swap); return; }
    const det=e.target.closest("[data-detail]"); if(det){ openDetail(det.dataset.detail); return; }
    const slot=e.target.closest("[data-slot]");
    if(slot){ spawnRipple(slot, e); setTimeout(()=>openSwap(slot.dataset.slot), 90); }
  };

  // header de ajustes: long-press en tema abre ajustes; doble botón -> usamos icono tema = toggle, ajustes via gesto.
  // Mejor: añadimos acceso a ajustes manteniendo pulsado el título "Hoy".
  $(".h1").onclick = () => {}; // noop
  let pressT;
  $("#hoy-date").parentElement.addEventListener("pointerdown", ()=>{ pressT=setTimeout(openSettings,550); });
  ["pointerup","pointerleave","pointercancel"].forEach(ev=>$("#hoy-date").parentElement.addEventListener(ev,()=>clearTimeout(pressT)));

  // swipe entre pestañas
  let x0=null,y0=null;
  const main=$("#app");
  main.addEventListener("touchstart",e=>{ if(e.touches.length===1){x0=e.touches[0].clientX;y0=e.touches[0].clientY;} },{passive:true});
  main.addEventListener("touchend",e=>{
    if(x0==null) return;
    const dx=e.changedTouches[0].clientX-x0, dy=e.changedTouches[0].clientY-y0;
    if(Math.abs(dx)>70 && Math.abs(dx)>Math.abs(dy)*1.8){
      const cur=TABS.indexOf($$(".screen.active")[0].dataset.tab);
      let n = dx<0 ? cur+1 : cur-1;
      n=Math.max(0,Math.min(TABS.length-1,n));
      if(n!==cur){ haptic(8); go(TABS[n]); }
    }
    x0=null;
  },{passive:true});

  // atajos de teclado
  window.addEventListener("keydown",e=>{
    if(e.target.tagName==="INPUT") return;
    const k=e.key.toLowerCase();
    if(k==="g"){
      go("hoy");
      const pending = BLOCKS.find(b => !state.today || !state.today[b]);
      if(pending) setTimeout(()=>openSwap(pending), 80); else toast("Ya tienes las 4 comidas elegidas");
    }
    else if(k==="s"){ completeDay(); }
    else if(k==="/"){ e.preventDefault(); openSearch(); }
    else if(k==="t"){ toggleTheme(); }
    else if(k==="escape"){ closeSheet(); }
    else if(["1","2","3","4","5"].includes(k)){ go(TABS[+k-1]); }
  });
}

/* ============================================================
   ARRANQUE
   ============================================================ */
function init(){
  applyTheme();
  bind();
  renderHoy(false);
  // primer pintado de rings animado tras montar
  if(state.today) requestAnimationFrame(()=>renderHoy(true));

  // service worker (solo si se sirve por http/https; en file:// o sandbox se ignora sin error)
  if("serviceWorker" in navigator && location.protocol.startsWith("http")){
    navigator.serviceWorker.register("sw.js").catch(()=>{});
  }
}
init();
