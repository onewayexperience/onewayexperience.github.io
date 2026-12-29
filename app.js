const trips = [
 {id:"bucovina",month:0,name:{RO:"Bucovina",EN:"Bucovina",RU:"Буковина"},country:{RO:"ROMÂNIA",EN:"ROMANIA",RU:"РУМЫНИЯ"},date:"22–24.01.2027",duration:{RO:"3 ZILE",EN:"3 DAYS",RU:"3 ДНЯ"},price:300,advance:100,desc:{RO:"O escapadă de iarnă în Bucovina, cu atmosferă de cabană și natură.",EN:"A winter escape in Bucovina, surrounded by nature and cozy mountain cabins.",RU:"Зимнее путешествие по Буковине, среди природы и уютных горных домиков."},image:"pexels-chiper-catalin-marian-519691-2887131.jpg",detailImage:"pexels-claudia-romanescu-495850568-32588432.jpg",gallery:["pexels-teodor-ionut-ungureanu-3081526-4674611.jpg"]},
 {id:"andorra",month:1,name:{RO:"Andorra",EN:"Andorra",RU:"Андорра"},country:{RO:"ANDORRA",EN:"ANDORRA",RU:"АНДОРРА"},date:"1–5.02.2027",duration:{RO:"5 ZILE / 4 NOPȚI",EN:"5 DAYS / 4 NIGHTS",RU:"5 ДНЕЙ / 4 НОЧИ"},price:900,advance:300,capacity:10,desc:{RO:"Ski trip în inima Pirineilor, cu zbor dus-întors, transferuri de la aeroport și o seară la Spa Caldea.",EN:"A ski escape in the heart of the Pyrenees, including return flights, airport transfers and an evening at Caldea Spa.",RU:"Лыжное путешествие в сердце Пиренеев: перелёт туда-обратно, трансферы из аэропорта и вечер в Caldea Spa."},image:"assets/andorra-ski-panorama.webp",detailImage:"assets/andorra-ski-panorama.webp",gallery:["assets/andorra-ski-village.webp","assets/andorra-ski-lift.webp","assets/andorra-ski-slope.webp","assets/andorra-ski-snowboard.webp","assets/andorra-ski-cafe.webp","assets/andorra-pas-de-la-casa-street.webp"],accommodationImages:["assets/andorra-apartment-living.webp","assets/andorra-hotel-double-room.webp","assets/andorra-hotel-bedroom.webp","assets/andorra-hotel-bathroom.webp","assets/andorra-hotel-lounge.webp","assets/andorra-hotel-reception.webp","assets/andorra-hotel-room.webp"]},
 {id:"istanbul",month:4,name:{RO:"Istanbul",EN:"Istanbul",RU:"Стамбул"},country:{RO:"TURCIA",EN:"TURKEY",RU:"ТУРЦИЯ"},date:"14–17.05.2027",duration:{RO:"4 ZILE",EN:"4 DAYS",RU:"4 ДНЯ"},price:390,advance:130,desc:{RO:"Un oraș între continente, istorie, gusturi și energie.",EN:"A city between continents, history, flavors and energy.",RU:"Город между континентами, история, вкусы и энергия."},image:"https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=900&q=85"]},
 {id:"crete",month:7,name:{RO:"Creta",EN:"Crete",RU:"Крит"},country:{RO:"GRECIA",EN:"GREECE",RU:"ГРЕЦИЯ"},date:"08–14.08.2027",duration:{RO:"7 ZILE",EN:"7 DAYS",RU:"7 ДНЕЙ"},price:690,advance:200,desc:{RO:"Zile de vară, golfuri mediteraneene și sate pitorești.",EN:"Summer days, Mediterranean bays and picturesque villages.",RU:"Летние дни, средиземноморские бухты и живописные деревни."},image:"https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=85"]},
 {id:"dolomiti",month:9,name:{RO:"Dolomiți",EN:"Dolomites",RU:"Доломиты"},country:{RO:"ITALIA",EN:"ITALY",RU:"ИТАЛИЯ"},date:"09–13.10.2027",duration:{RO:"5 ZILE",EN:"5 DAYS",RU:"5 ДНЕЙ"},price:570,advance:190,desc:{RO:"Munți spectaculoși, trasee panoramice și sate alpine.",EN:"Spectacular mountains, panoramic trails and alpine villages.",RU:"Величественные горы, панорамные маршруты и альпийские деревни."},image:"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85"]}
];

const months={RO:["Ianuarie","Februarie","Martie","Aprilie","Mai","Iunie","Iulie","August","Septembrie","Octombrie","Noiembrie","Decembrie"],EN:["January","February","March","April","May","June","July","August","September","October","November","December"],RU:["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"]};

const dict={
RO:{navHome:"ACASĂ",navTrips:"CĂLĂTORII",navAbout:"DESPRE",navContact:"CONTACT",future:"EXPERIENȚE VIITOARE",hero:"Găsește următoarea călătorie.",heroSub:"Alege luna sau explorează toate călătoriile disponibile.",monthLabel:"Selectează luna",allTrips:"Toate călătoriile",availableTrips:"Călătorii disponibile",reserve:"REZERVARE",advanceShort:"Avans",seeAll:"VEZI TOATE CĂLĂTORIILE ↗",empty:"Nu sunt călătorii disponibile în această lună.",aboutTitle:"Mai mult decât o călătorie.",aboutText:"Experiențe create pentru oameni care vor să descopere locuri, să cunoască oameni și să adune amintiri autentice.",readAbout:"DESPRE NOI ↗",bookingTitle:"Solicită rezervarea",backTrip:"ÎNAPOI LA CĂLĂTORIE",fullName:"Nume și prenume",phone:"Telefon / WhatsApp",people:"Număr de persoane",citizenship:"Cetățenie / pașaport",otherCitizenship:"Altă cetățenie",message:"Mesaj pentru organizator",paymentMethod:"Metoda de plată",cash:"Cash",bank:"Transfer bancar",paymentSummary:"REZUMATUL PLĂȚII",totalPerPerson:"Preț total / persoană",depositDue:"Avans de achitat",balanceDue:"Rest de plată",depositNote:"Avansul se achită după confirmarea rezervării. Organizatorul va transmite instrucțiunile de plată.",sendRequest:"TRIMITE SOLICITAREA ↗",demoNotice:"Machetă demonstrativă: rezervările și plățile nu sunt reale.",contactTitle:"Hai să planificăm următoarea experiență.",contactNote:"Datele oficiale de contact vor fi adăugate înainte de lansare. Sunt posibile și întâlniri în persoană.",admin:"ADMINISTRARE ↗",adminTitle:"Administrare demonstrativă",adminDemo:"Aceste modificări sunt locale, doar pentru această demonstrație.",confirmed:"Participanți confirmați",capacity:"Capacitate grup",price:"Preț (€)",advance:"Avans (€)",save:"SALVEAZĂ ÎN DEMO",group:"Informații despre grup",seats:"Locuri disponibile",note:"Afișăm doar rezervările confirmate de organizator.",gallery:"Galerie foto",schedule:"Program pe zile",accom:"Cazare",included:"Ce este inclus",excluded:"Ce nu este inclus",flights:"Informații despre zboruri",out:"Zbor dus",back:"Zbor retur",pending:"De confirmat",docs:"Viză și documente de călătorie",verify:"Verificare necesară",book:"SOLICITĂ REZERVAREA ↗",day:["Sosire și cazare","Activități și experiențe","Mic dejun și întoarcere"],adminSaved:"Modificările demonstrative au fost actualizate.",requestDemo:"Aceasta este o demonstrație. Solicitarea nu a fost transmisă.",flightInfo:"Aeroport de plecare → Aeroport de sosire. Companie, număr zbor, terminal și bagaje: de confirmat.",returnInfo:"Detaliile zborului retur vor fi confirmate.",visaInfo:"Cerințele depind de cetățenie și pașaport. Verifică viza, tranzitul, valabilitatea pașaportului și asigurarea din surse oficiale.",accomInfo:"Numele unității, adresa, tipul camerei și facilitățile vor fi publicate după confirmarea furnizorului.",includedInfo:"Serviciile incluse vor fi completate și confirmate înainte de publicarea ofertei.",excludedInfo:"Serviciile neincluse și cheltuielile personale vor fi precizate în oferta finală.",detailPending:"Programul și orele exacte vor fi confirmate de organizator."},
EN:{navHome:"HOME",navTrips:"TRIPS",navAbout:"ABOUT",navContact:"CONTACT",future:"UPCOMING EXPERIENCES",hero:"Find your next journey.",heroSub:"Choose a month or explore all available trips.",monthLabel:"Select a month",allTrips:"All trips",availableTrips:"Available trips",reserve:"BOOK",advanceShort:"Deposit",seeAll:"VIEW ALL TRIPS ↗",empty:"There are no trips available this month.",aboutTitle:"More than a trip.",aboutText:"Experiences for people who want to discover places, meet people and collect authentic memories.",readAbout:"ABOUT US ↗",bookingTitle:"Request a booking",backTrip:"BACK TO TRIP",fullName:"Full name",phone:"Phone / WhatsApp",people:"Number of people",citizenship:"Citizenship / passport",otherCitizenship:"Other citizenship",message:"Message to the organizer",paymentMethod:"Payment method",cash:"Cash",bank:"Bank transfer",paymentSummary:"PAYMENT SUMMARY",totalPerPerson:"Total price / person",depositDue:"Deposit due",balanceDue:"Remaining balance",depositNote:"The deposit is paid after booking confirmation. The organizer will send payment instructions.",sendRequest:"SEND REQUEST ↗",demoNotice:"Demo only: bookings and payments are not real.",contactTitle:"Let's plan the next experience.",contactNote:"Official contact details will be added before launch. In-person meetings are also possible.",admin:"ADMINISTRATION ↗",adminTitle:"Demo administration",adminDemo:"These changes are local to this demonstration.",confirmed:"Confirmed participants",capacity:"Group capacity",price:"Price (€)",advance:"Deposit (€)",save:"SAVE DEMO CHANGES",group:"Group information",seats:"Available seats",note:"Only bookings confirmed by the organizer are counted.",gallery:"Photo gallery",schedule:"Day-by-day itinerary",accom:"Accommodation",included:"What's included",excluded:"What's not included",flights:"Flight information",out:"Outbound flight",back:"Return flight",pending:"To be confirmed",docs:"Visa & travel documents",verify:"Verification required",book:"REQUEST BOOKING ↗",day:["Arrival and check-in","Activities and experiences","Breakfast and return"],adminSaved:"Demo changes have been updated.",requestDemo:"This is a demo. Your request was not submitted.",flightInfo:"Departure airport → Arrival airport. Airline, flight number, terminal and baggage: to be confirmed.",returnInfo:"Return flight details will be confirmed.",visaInfo:"Requirements depend on citizenship and passport. Verify visa, transit, passport validity and insurance through official sources.",accomInfo:"Accommodation name, address, room type and facilities will be published after supplier confirmation.",includedInfo:"Included services will be confirmed before the offer is published.",excludedInfo:"Excluded services and personal expenses will be listed in the final offer.",detailPending:"The detailed schedule and exact times will be confirmed by the organizer."},
RU:{navHome:"ГЛАВНАЯ",navTrips:"ПОЕЗДКИ",navAbout:"О НАС",navContact:"КОНТАКТЫ",future:"БУДУЩИЕ ПУТЕШЕСТВИЯ",hero:"Найди своё следующее путешествие.",heroSub:"Выбери месяц или посмотри все доступные поездки.",monthLabel:"Выбрать месяц",allTrips:"Все путешествия",availableTrips:"Доступные путешествия",reserve:"БРОНИРОВАНИЕ",advanceShort:"Аванс",seeAll:"СМОТРЕТЬ ВСЕ ПОЕЗДКИ ↗",empty:"В этом месяце поездок нет.",aboutTitle:"Больше, чем путешествие.",aboutText:"Впечатления для тех, кто хочет открывать новые места, знакомиться и создавать настоящие воспоминания.",readAbout:"О НАС ↗",bookingTitle:"Запросить бронирование",backTrip:"НАЗАД К ПОЕЗДКЕ",fullName:"Имя и фамилия",phone:"Телефон / WhatsApp",people:"Количество человек",citizenship:"Гражданство / паспорт",otherCitizenship:"Другое гражданство",message:"Сообщение организатору",paymentMethod:"Способ оплаты",cash:"Наличные",bank:"Банковский перевод",paymentSummary:"ИТОГО К ОПЛАТЕ",totalPerPerson:"Полная цена / человек",depositDue:"Предоплата",balanceDue:"Остаток к оплате",depositNote:"Предоплата вносится после подтверждения бронирования. Организатор отправит инструкции по оплате.",sendRequest:"ОТПРАВИТЬ ЗАПРОС ↗",demoNotice:"Демонстрация: бронирования и платежи не настоящие.",contactTitle:"Давайте спланируем новое путешествие.",contactNote:"Официальные контакты будут добавлены перед запуском. Возможны личные встречи.",admin:"УПРАВЛЕНИЕ ↗",adminTitle:"Демонстрационное управление",adminDemo:"Изменения действуют только в этой демонстрации.",confirmed:"Подтверждённые участники",capacity:"Вместимость группы",price:"Цена (€)",advance:"Предоплата (€)",save:"СОХРАНИТЬ ДЕМО",group:"Информация о группе",seats:"Свободные места",note:"Учитываются только бронирования, подтверждённые организатором.",gallery:"Фотогалерея",schedule:"Программа по дням",accom:"Проживание",included:"Что включено",excluded:"Что не включено",flights:"Информация о рейсах",out:"Перелёт туда",back:"Обратный перелёт",pending:"Уточняется",docs:"Виза и документы для поездки",verify:"Требуется проверка",book:"ЗАПРОСИТЬ БРОНИРОВАНИЕ ↗",day:["Прибытие и заселение","Активности и впечатления","Завтрак и возвращение"],adminSaved:"Демонстрационные изменения обновлены.",requestDemo:"Это демонстрация. Запрос не отправлен.",flightInfo:"Аэропорт отправления → аэропорт прибытия. Авиакомпания, номер рейса, терминал и багаж: уточняются.",returnInfo:"Детали обратного рейса будут подтверждены.",visaInfo:"Требования зависят от гражданства и паспорта. Проверьте визу, транзит, срок действия паспорта и страховку по официальным источникам.",accomInfo:"Название жилья, адрес, тип номера и удобства будут опубликованы после подтверждения поставщика.",includedInfo:"Включённые услуги будут подтверждены до публикации предложения.",excludedInfo:"Дополнительные услуги и личные расходы будут указаны в окончательном предложении.",detailPending:"Подробная программа и точное время будут подтверждены организатором."}
};

let lang="RO", theme="dark", selectedTrip="bucovina";
let adminData={confirmed:18,capacity:24,price:300,advance:100};
const SUPABASE_URL="https://kjtjzbwgdgdgudupezcf.supabase.co";
const SUPABASE_KEY="sb_publishable_y3tV0UqsRntr4kS6te3bIQ_mulKzGFV";
const ADMIN_EMAIL="cotovicivalentin@gmail.com";
const sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
let adminSession=null;

async function loadPersistentSettings(){
 const {data,error}=await sb.from("trip_settings").select("*").eq("trip_id","bucovina").maybeSingle();
 if(error){console.error(error);return;}
 if(data){
  adminData={confirmed:data.confirmed,capacity:data.capacity,price:Number(data.price),advance:Number(data.advance)};
  ["adminConfirmed","adminCapacity","adminPrice","adminAdvance"].forEach((id,i)=>{
   document.getElementById(id).value=[adminData.confirmed,adminData.capacity,adminData.price,adminData.advance][i];
  });
  const trip=trips.find(x=>x.id==="bucovina");
  trip.price=adminData.price;trip.advance=adminData.advance;
  renderCards();if(!$("#detailPage").hidden)renderDetail();
 }
}
function showAdminState(ok){$("#adminLogin").hidden=ok;$("#adminEditor").hidden=!ok;$("#adminLogout").hidden=!ok;}
async function checkAdminSession(){
 const {data}=await sb.auth.getSession();adminSession=data.session;
 const allowed=!!adminSession&&adminSession.user.email===ADMIN_EMAIL;
 if(adminSession&&!allowed){await sb.auth.signOut();adminSession=null;}
 showAdminState(allowed);if(allowed)await loadPersistentSettings();
}
const $=s=>document.querySelector(s);
const t=()=>dict[lang];
function money(n){return `${Number(n).toLocaleString("en-US")} €`}

function setLanguage(next){
 lang=next;
 document.documentElement.lang=next.toLowerCase();
 document.querySelectorAll("[data-lang]").forEach(b=>{
  const active=b.dataset.lang===lang;
  b.classList.toggle("active",active);
  b.setAttribute("aria-pressed",String(active));
 });
 document.querySelectorAll("[data-i18n]").forEach(el=>{
  const key=el.dataset.i18n;
  if(t()[key])el.textContent=t()[key];
 });
 buildMonthOptions();
 renderCards();
 if(!$("#detailPage").hidden)renderDetail();
 updateBookingSummary();
 if(!$("#aboutPage").hidden)renderStaticPage("about");
 if(!$("#contactPage").hidden)renderStaticPage("contact");
 loadPersistentSettings();
 checkAdminSession();
}

function buildMonthOptions(){
 const select=$("#monthFilter"),old=select.value||"all";
 select.innerHTML="";
 const all=document.createElement("option");
 all.value="all";all.textContent=t().allTrips;select.append(all);
 months[lang].forEach((m,i)=>{
  const o=document.createElement("option");o.value=String(i);o.textContent=m;select.append(o);
 });
 select.value=old;
}

function addTripSliderStyles(){
 if(document.getElementById("tripSliderStyles"))return;
 const style=document.createElement("style");
 style.id="tripSliderStyles";
 style.textContent=`
 .trip-image-slider{position:relative;width:100%;aspect-ratio:1.22/1;overflow:hidden;border-radius:20px;background:var(--panel)}
 .trip-image-slider .trip-slide{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 900ms ease;display:block}
 .trip-image-slider .trip-slide.is-active{opacity:1}
 .trip-slider-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:38px;height:38px;border:1px solid rgba(255,255,255,.55);border-radius:50%;background:rgba(0,0,0,.38);color:white;font-size:23px;line-height:1;display:grid;place-items:center;cursor:pointer;backdrop-filter:blur(8px)}
 .trip-slider-arrow.prev{left:12px}.trip-slider-arrow.next{right:12px}
 .trip-slider-dots{position:absolute;z-index:3;left:0;right:0;bottom:13px;display:flex;justify-content:center;gap:7px}
 .trip-slider-dot{width:7px;height:7px;padding:0;border:0;border-radius:99px;background:rgba(255,255,255,.55);cursor:pointer;transition:width .3s ease,background .3s ease}
 .trip-slider-dot.is-active{width:22px;background:#fff}
 @media(prefers-reduced-motion:reduce){.trip-image-slider .trip-slide{transition:none}}
 `;
 document.head.append(style);
}

function renderCards(){
 const list=$("#tripCards");list.innerHTML="";
 const month=$("#monthFilter").value||"all";
 const shown=trips.filter(x=>month==="all"||String(x.month)===month);
 $("#emptyState").hidden=shown.length!==0;
 shown.forEach(x=>{
  const card=document.createElement("article");card.className="trip-card";
  const photos=x.id==="bucovina"?[
   "pexels-chiper-catalin-marian-519691-2887131.jpg",
   "pexels-claudia-romanescu-495850568-32588432.jpg",
   "pexels-teodor-ionut-ungureanu-3081526-4674611.jpg"
  ]:x.id==="andorra"?[x.image,...x.gallery]:[x.image];
  const imageMarkup=photos.length>1?
   `<div class="trip-image-slider" data-slider="${x.id}" aria-label="${x.name[lang]}">
    ${photos.map((src,i)=>`<img class="trip-slide ${i===0?"is-active":""}" src="${src}" alt="${x.name[lang]} — ${i+1}" ${i===0?'loading="eager"':'loading="lazy"'}>`).join("")}
    <button class="trip-slider-arrow prev" type="button" aria-label="Fotografia precedentă">‹</button>
    <button class="trip-slider-arrow next" type="button" aria-label="Fotografia următoare">›</button>
    <div class="trip-slider-dots">${photos.map((_,i)=>`<button class="trip-slider-dot ${i===0?"is-active":""}" type="button" aria-label="Fotografia ${i+1}"></button>`).join("")}</div>
   </div>`:`<img class="trip-image" src="${x.image}" alt="${x.name[lang]}" loading="lazy">`;
  card.innerHTML=`
   ${imageMarkup}
   <div class="trip-meta"><span>${x.country[lang]} / ${x.duration[lang]}</span><span>${x.date}</span></div>
   <h3>${x.name[lang]}</h3><p>${x.desc[lang]}</p>
   <div class="trip-card-bottom"><div class="trip-price-wrap"><span class="trip-price">${money(x.price)}</span><span class="trip-advance">${t().advanceShort}: ${money(x.advance)}</span></div>
   <button class="pill-button outline discover-btn" data-trip="${x.id}">${t().reserve}</button></div>`;
  list.append(card);
 });
 list.querySelectorAll("[data-trip]").forEach(b=>b.addEventListener("click",()=>openTrip(b.dataset.trip)));
 addTripSliderStyles();
 list.querySelectorAll(".trip-image-slider").forEach(slider=>{
  const slides=[...slider.querySelectorAll(".trip-slide")],dots=[...slider.querySelectorAll(".trip-slider-dot")];
  let current=0,timer;
  const show=index=>{
   current=(index+slides.length)%slides.length;
   slides.forEach((img,i)=>img.classList.toggle("is-active",i===current));
   dots.forEach((dot,i)=>dot.classList.toggle("is-active",i===current));
  };
  const stop=()=>{if(timer)clearInterval(timer)};
  const start=()=>{stop();timer=setInterval(()=>show(current+1),4200)};
  slider.querySelector(".prev").addEventListener("click",()=>{show(current-1);start()});
  slider.querySelector(".next").addEventListener("click",()=>{show(current+1);start()});
  dots.forEach((dot,i)=>dot.addEventListener("click",()=>{show(i);start()}));
  slider.addEventListener("mouseenter",stop);slider.addEventListener("mouseleave",start);
  slider.addEventListener("focusin",stop);slider.addEventListener("focusout",start);
  start();
 });
}

function getTrip(){return trips.find(x=>x.id===selectedTrip)||trips[0]}

function sliderMarkup(images,className,altText){
 const photos=(images||[]).filter(Boolean);if(!photos.length)return "";
 return `<div class="oneway-slider ${className||""}" data-oneway-slider>
  <div class="oneway-slider-track">${photos.map((src,i)=>`<img class="oneway-slide ${i===0?"is-active":""}" src="${src}" alt="${altText||"Fotografie"} ${i+1}" loading="${i===0?"eager":"lazy"}">`).join("")}</div>
  ${photos.length>1?`<button class="oneway-arrow prev" type="button" aria-label="Fotografia precedentă">‹</button><button class="oneway-arrow next" type="button" aria-label="Fotografia următoare">›</button><div class="oneway-dots">${photos.map((_,i)=>`<button class="oneway-dot ${i===0?"is-active":""}" type="button" aria-label="Fotografia ${i+1}"></button>`).join("")}</div><span class="oneway-counter">1 / ${photos.length}</span>`:""}
 </div>`;
}
function initOnewaySliders(root=document){
 root.querySelectorAll("[data-oneway-slider]").forEach(slider=>{
  if(slider.dataset.initialized==="1")return;slider.dataset.initialized="1";
  const slides=[...slider.querySelectorAll(".oneway-slide")];if(slides.length<2)return;
  const dots=[...slider.querySelectorAll(".oneway-dot")],counter=slider.querySelector(".oneway-counter");
  let current=0,timer;
  const show=index=>{
   current=(index+slides.length)%slides.length;
   slides.forEach((el,i)=>el.classList.toggle("is-active",i===current));
   dots.forEach((el,i)=>el.classList.toggle("is-active",i===current));
   if(counter)counter.textContent=`${current+1} / ${slides.length}`;
  };
  const stop=()=>{if(timer)clearInterval(timer)};
  const start=()=>{stop();timer=setInterval(()=>show(current+1),4200)};
  slider.querySelector(".prev")?.addEventListener("click",()=>{show(current-1);start()});
  slider.querySelector(".next")?.addEventListener("click",()=>{show(current+1);start()});
  dots.forEach((dot,i)=>dot.addEventListener("click",()=>{show(i);start()}));
  slider.addEventListener("mouseenter",stop);slider.addEventListener("mouseleave",start);
  slider.addEventListener("focusin",stop);slider.addEventListener("focusout",start);
  let touchX=0;
  slider.addEventListener("touchstart",e=>{touchX=e.changedTouches[0].screenX;stop()},{passive:true});
  slider.addEventListener("touchend",e=>{const delta=e.changedTouches[0].screenX-touchX;if(Math.abs(delta)>40)show(current+(delta<0?1:-1));start()},{passive:true});
  start();
 });
}

function renderDetail(){
 const x=getTrip(),d=$("#tripDetail");
 if(x.id==="andorra"){
  d.innerHTML=`
  <p class="detail-country">${x.country[lang]} / ${x.duration[lang]}</p>
  <h1 class="detail-title">${x.name[lang]}</h1><p class="detail-date">${x.date}</p>
  <p class="detail-price">${money(x.price)} <span class="andorra-per-person">/ persoană</span></p>
  <p class="andorra-deposit">Avans pentru rezervare: <strong>${money(x.advance)}</strong> / persoană</p>
  <p class="detail-description">${x.desc[lang]}</p>
  ${sliderMarkup([x.detailImage,...x.gallery],"andorra-hero-slider","Andorra")}
  <section class="detail-section"><p class="eyebrow">BOOKING TRANSPARENCY</p><h2>${t().group}</h2>
   <div class="group-stats"><div><div class="stat-number">0</div><div class="stat-label">${t().confirmed}</div></div><div><div class="stat-number">10</div><div class="stat-label">${t().capacity}</div></div><div><div class="stat-number">10</div><div class="stat-label">${t().seats}</div></div></div>
   <p class="transparency-note">Grup restrâns — maximum 10 turiști.</p>
   <div class="andorra-actions"><button class="pill-button primary full" id="detailBook">${t().book}</button><a class="pill-button outline full" href="https://t.me/cotovici" target="_blank" rel="noopener">TELEGRAM ↗</a></div>
  </section>
  <section class="detail-section"><h2>${t().gallery}</h2>${sliderMarkup(x.gallery,"andorra-gallery-slider","Galerie Andorra")}</section>
  <section class="detail-section andorra-accommodation"><p class="eyebrow">IMPORTANT · CAZARE</p><h2>Două hoteluri. Trei unități de cazare.</h2>
   <p class="andorra-intro">Cei 10 turiști vor fi repartizați în două locații de cazare, în funcție de organizarea grupului.</p>
   ${sliderMarkup(x.accommodationImages,"andorra-stay-slider","Fotografie cazare Andorra")}
   <div class="andorra-stay-facts">
    <div class="stay-fact"><span class="stay-number">01</span><div><strong>Hotelul 1 · Apartament</strong><p><strong>4 persoane</strong> în același apartament, cu dormitor și living.</p></div></div>
    <div class="stay-fact"><span class="stay-number">02</span><div><strong>Hotelul 2 · Două camere</strong><p><strong>3 persoane în fiecare cameră</strong> — 6 persoane în total.</p></div></div>
   </div>
   <p class="andorra-important-note"><strong>Important:</strong> grupul va fi împărțit între cele două hoteluri: 4 persoane în apartament și 3 persoane în fiecare dintre cele două camere.</p>
   <p class="andorra-accom-included">Cazarea pentru toate cele 4 nopți este inclusă în preț.</p>
  </section>
  <section class="detail-section"><h2>Ce este inclus în preț</h2><div class="info-card andorra-list"><p>✓ Zbor dus-întors Chișinău – Barcelona</p><p>✓ Transfer aeroport – cazare și retur</p><p>✓ O seară la Spa Caldea, Andorra</p><p>✓ Cazare pentru 4 nopți</p></div></section>
  <section class="detail-section"><h2>Ce nu este inclus</h2><div class="info-card andorra-list"><p>– Mâncarea</p><p>– Skipass și închirierea echipamentului de schi: aproximativ <strong>230 € în total</strong> (estimativ)</p><p>– Taxiuri și alte deplasări locale. Sunt acoperite doar transferurile de la aeroport și retur.</p></div></section>
  <section class="detail-section"><h2>Informații despre zbor</h2><div class="info-card andorra-flight"><h3>✈ Chișinău ⇄ Barcelona</h3><div class="flight-leg"><strong>Zbor dus · 1 februarie 2027</strong><p>Ora decolării și ora aterizării: de completat conform biletului.</p></div><div class="flight-leg"><strong>Zbor retur · 5 februarie 2027</strong><p>Ora decolării și ora aterizării: de completat conform biletului.</p></div><p class="small-note">Zborul dus-întors este inclus în prețul turului.</p></div></section>
  <section class="detail-section"><h2>Spa & relaxare</h2><div class="info-card"><h3>Caldea · Andorra</h3><p>O seară de relaxare la complexul Spa Caldea este inclusă în experiență.</p></div></section>
  <div class="andorra-actions andorra-bottom-actions"><button class="pill-button primary full" id="detailBookBottom">${t().book}</button><a class="pill-button outline full" href="https://t.me/cotovici" target="_blank" rel="noopener">TELEGRAM ↗</a></div>`;
  initOnewaySliders(d);
 }else{
  d.innerHTML=`
  <p class="detail-country">${x.country[lang]} / ${x.duration[lang]}</p><h1 class="detail-title">${x.name[lang]}</h1><p class="detail-date">${x.date}</p><p class="detail-price">${money(x.price)}</p><p class="detail-description">${x.desc[lang]}</p>
  <img class="detail-hero" src="${x.detailImage||x.image}" alt="${x.name[lang]}">
  <section class="detail-section"><p class="eyebrow">BOOKING TRANSPARENCY</p><h2>${t().group}</h2><div class="group-stats"><div><div class="stat-number">${x.id==="bucovina"?adminData.confirmed:0}</div><div class="stat-label">${t().confirmed}</div></div><div><div class="stat-number">${x.id==="bucovina"?adminData.capacity:20}</div><div class="stat-label">${t().capacity}</div></div><div><div class="stat-number">${x.id==="bucovina"?Math.max(0,adminData.capacity-adminData.confirmed):20}</div><div class="stat-label">${t().seats}</div></div></div><p class="transparency-note">${t().note}</p><button class="pill-button primary full" id="detailBook">${t().book}</button></section>
  <section class="detail-section"><h2>${t().gallery}</h2><div class="gallery">${x.gallery.map((src,i)=>`<img src="${src}" alt="${x.name[lang]} — ${i+1}" loading="lazy">`).join("")}</div></section>
  <section class="detail-section"><h2>${t().schedule}</h2>${t().day.map((name,i)=>`<details class="accordion"><summary>ZIUA ${i+1} — ${name}</summary><div class="accordion-content">${t().detailPending}</div></details>`).join("")}</section>
  <section class="info-card"><h3>${t().accom}</h3><p>${t().accomInfo}</p></section><section class="info-card"><h3>${t().included}</h3><p>${t().includedInfo}</p></section><section class="info-card"><h3>${t().excluded}</h3><p>${t().excludedInfo}</p></section>
  <section class="detail-section"><h2>${t().flights}</h2><div class="info-card"><span class="status">${t().pending}</span><h3>✈ ${t().out}</h3><div class="flight-time">— — : — —</div><p>${t().flightInfo}</p><hr><span class="status">${t().pending}</span><h3>✈ ${t().back}</h3><div class="flight-time">— — : — —</div><p>${t().returnInfo}</p></div></section>
  <section class="detail-section"><h2>${t().docs}</h2><div class="info-card"><span class="status">${t().verify}</span><p>${t().visaInfo}</p></div></section>
  <button class="pill-button primary full" id="detailBookBottom">${t().book}</button>`;
 }
 $("#detailBook").addEventListener("click",openBooking);
 $("#detailBookBottom").addEventListener("click",openBooking);
}

function showPage(name){
 ["home","detail","booking","about","contact"].forEach(p=>$("#"+p+"Page").hidden=p!==name);
 document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",(name==="home"&&b.dataset.page==="home")||(name===b.dataset.page)));
 window.scrollTo({top:0,behavior:"smooth"});
}
function openTrip(id){selectedTrip=id;renderDetail();showPage("detail")}
function openBooking(){updateBookingSummary();$("#bookingFeedback").hidden=true;showPage("booking")}
function updateBookingSummary(){const x=getTrip();$("#bookingTotal").textContent=money(x.price);$("#bookingAdvance").textContent=money(x.advance);$("#bookingBalance").textContent=money(x.price-x.advance);}

function renderStaticPage(which){
 if(which==="about"){
  $("#aboutPage").querySelector("h1").textContent=t().aboutTitle;
  $("#aboutPage").querySelector(".lead").textContent=t().aboutText;
  $("#aboutPage").querySelector("button").textContent=t().seeTrips||t().navTrips+" ↗";
 }else{
  $("#contactPage").querySelector("h1").textContent=t().contactTitle;
  $("#contactPage").querySelector(".small-note").textContent=t().contactNote;
 }
}

document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.lang)));

$("#themeToggle").addEventListener("click",()=>{
 theme=theme==="dark"?"warm":"dark";
 document.documentElement.dataset.theme=theme==="warm"?"warm":"";
 document.querySelector('meta[name="theme-color"]').content=theme==="warm"?"#f4efe5":"#080808";
});

$("#monthFilter").addEventListener("change",renderCards);
$("#showAllTrips").addEventListener("click",()=>{$("#monthFilter").value="all";renderCards()});
$("#backToTrips").addEventListener("click",()=>showPage("home"));
$("#backToDetail").addEventListener("click",()=>showPage("detail"));

document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>{
 const p=b.dataset.page;
 if(p==="about"||p==="contact")renderStaticPage(p);
 showPage(p);
}));

document.querySelectorAll("[data-scroll-trips]").forEach(b=>b.addEventListener("click",()=>{
 showPage("home");
 setTimeout(()=>$("#tripsAnchor").scrollIntoView({behavior:"smooth"}),100);
}));

emailjs.init({publicKey:"r2KMPkNg5nTUn94VP"});

$("#bookingForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const form=e.currentTarget,button=form.querySelector('button[type="submit"]'),feedback=$("#bookingFeedback"),data=new FormData(form),trip=getTrip(),people=Number(data.get("people"));
 const citizenshipNames={md:"Republica Moldova",ro:"România",other:"Altă cetățenie"};
 const templateParams={
  trip:trip.name[lang],date:trip.date,name:data.get("fullName"),phone:data.get("phone"),people,
  citizenship:citizenshipNames[data.get("citizenship")],payment:data.get("payment"),
  total:money(trip.price*people),deposit:money(trip.advance*people),message:data.get("message")||"Fără mesaj"
 };
 button.disabled=true;button.textContent="SE TRIMITE...";
 try{
  await emailjs.send("service_55c838n","template_alwjyte",templateParams);
  feedback.textContent=lang==="RO"?"Solicitarea a fost trimisă cu succes! Te vom contacta pentru confirmare.":lang==="EN"?"Your request was sent successfully! We will contact you to confirm.":"Запрос успешно отправлен! Мы свяжемся с вами для подтверждения.";
  feedback.hidden=false;form.reset();updateBookingSummary();
 }catch(error){
  console.error("EmailJS error:",error);
  feedback.textContent=lang==="RO"?"Nu am putut trimite solicitarea. Te rugăm să încerci din nou.":lang==="EN"?"We couldn't send your request. Please try again.":"Не удалось отправить запрос. Попробуйте ещё раз.";
  feedback.hidden=false;
 }finally{button.disabled=false;button.textContent=t().sendRequest;}
});

$("#adminToggle").addEventListener("click",async()=>{
 $("#adminPanel").hidden=!$("#adminPanel").hidden;
 if(!$("#adminPanel").hidden)await checkAdminSession();
});
$("#adminLoginButton").addEventListener("click",async()=>{
 const email=$("#adminEmail").value.trim().toLowerCase(),password=$("#adminPassword").value;
 if(email!==ADMIN_EMAIL){$("#adminFeedback").textContent="Acces permis doar administratorului.";return;}
 const {error}=await sb.auth.signInWithPassword({email,password});
 if(error){$("#adminFeedback").textContent="Autentificare nereușită. Verifică datele contului.";return;}
 $("#adminFeedback").textContent="Autentificare reușită.";await checkAdminSession();
});
$("#adminLogout").addEventListener("click",async()=>{
 await sb.auth.signOut();adminSession=null;showAdminState(false);$("#adminFeedback").textContent="Ai ieșit din cont.";
});
$("#saveAdmin").addEventListener("click",async()=>{
 if(!adminSession||adminSession.user.email!==ADMIN_EMAIL){$("#adminFeedback").textContent="Autentifică-te pentru a salva.";return;}
 const next={trip_id:"bucovina",confirmed:Math.max(0,Number($("#adminConfirmed").value)||0),capacity:Math.max(1,Number($("#adminCapacity").value)||1),price:Math.max(0,Number($("#adminPrice").value)||0),advance:Math.max(0,Number($("#adminAdvance").value)||0),updated_at:new Date().toISOString()};
 const {error}=await sb.from("trip_settings").upsert(next,{onConflict:"trip_id"});
 if(error){console.error(error);$("#adminFeedback").textContent="Salvarea a eșuat. Verifică configurarea bazei de date.";return;}
 adminData={confirmed:next.confirmed,capacity:next.capacity,price:next.price,advance:next.advance};
 const trip=trips.find(x=>x.id==="bucovina");trip.price=next.price;trip.advance=next.advance;
 $("#adminFeedback").textContent="Modificările au fost salvate permanent.";
 renderCards();if(!$("#detailPage").hidden)renderDetail();
});
sb.auth.onAuthStateChange((_event,session)=>{
 adminSession=session;showAdminState(!!session&&session.user.email===ADMIN_EMAIL);
});

buildMonthOptions();
setLanguage("RO");
renderCards();
renderStaticPage("about");
renderStaticPage("contact");
loadPersistentSettings();
checkAdminSession();
