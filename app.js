const trips = [
 {id:"bucovina",month:0,name:{RO:"Bucovina",EN:"Bucovina",RU:"Буковина"},country:{RO:"ROMÂNIA",EN:"ROMANIA",RU:"РУМЫНИЯ"},date:"22–24.01.2027",duration:{RO:"3 ZILE",EN:"3 DAYS",RU:"3 ДНЯ"},price:300,advance:100,desc:{RO:"O escapadă de iarnă în Bucovina, cu atmosferă de cabană și natură.",EN:"A winter escape in Bucovina, surrounded by nature and cozy mountain cabins.",RU:"Зимнее путешествие по Буковине, среди природы и уютных горных домиков."},image:"pexels-chiper-catalin-marian-519691-2887131.jpg",detailImage:"pexels-claudia-romanescu-495850568-32588432.jpg",gallery:["pexels-teodor-ionut-ungureanu-3081526-4674611.jpg"]},
 {id:"alps",month:2,name:{RO:"Alpii",EN:"The Alps",RU:"Альпы"},country:{RO:"AUSTRIA",EN:"AUSTRIA",RU:"АВСТРИЯ"},date:"12–15.03.2027",duration:{RO:"4 ZILE",EN:"4 DAYS",RU:"4 ДНЯ"},price:450,advance:150,desc:{RO:"Peisaje alpine, aer curat și zile de explorare.",EN:"Alpine landscapes, fresh air and days of exploration.",RU:"Альпийские пейзажи, свежий воздух и дни открытий."},image:"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85"]},
 {id:"istanbul",month:4,name:{RO:"Istanbul",EN:"Istanbul",RU:"Стамбул"},country:{RO:"TURCIA",EN:"TURKEY",RU:"ТУРЦИЯ"},date:"14–17.05.2027",duration:{RO:"4 ZILE",EN:"4 DAYS",RU:"4 ДНЯ"},price:390,advance:130,desc:{RO:"Un oraș între continente, istorie, gusturi și energie.",EN:"A city between continents, history, flavors and energy.",RU:"Город между континентами, история, вкусы и энергия."},image:"https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=900&q=85"]},
 {id:"crete",month:7,name:{RO:"Creta",EN:"Crete",RU:"Крит"},country:{RO:"GRECIA",EN:"GREECE",RU:"ГРЕЦИЯ"},date:"08–14.08.2027",duration:{RO:"7 ZILE",EN:"7 DAYS",RU:"7 ДНЕЙ"},price:690,advance:200,desc:{RO:"Zile de vară, golfuri mediteraneene și sate pitorești.",EN:"Summer days, Mediterranean bays and picturesque villages.",RU:"Летние дни, средиземноморские бухты и живописные деревни."},image:"https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=85"]},
 {id:"dolomiti",month:9,name:{RO:"Dolomiți",EN:"Dolomites",RU:"Доломиты"},country:{RO:"ITALIA",EN:"ITALY",RU:"ИТАЛИЯ"},date:"09–13.10.2027",duration:{RO:"5 ZILE",EN:"5 DAYS",RU:"5 ДНЕЙ"},price:570,advance:190,desc:{RO:"Munți spectaculoși, trasee panoramice și sate alpine.",EN:"Spectacular mountains, panoramic trails and alpine villages.",RU:"Величественные горы, панорамные маршруты и альпийские деревни."},image:"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85"]}
];

const months={
 RO:["Ianuarie","Februarie","Martie","Aprilie","Mai","Iunie","Iulie","August","Septembrie","Octombrie","Noiembrie","Decembrie"],
 EN:["January","February","March","April","May","June","July","August","September","October","November","December"],
 RU:["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"]
};

const dict={
RO:{navHome:"ACASĂ",navTrips:"CĂLĂTORII",navAbout:"DESPRE",navContact:"CONTACT",future:"EXPERIENȚE VIITOARE",hero:"Găsește următoarea călătorie.",heroSub:"Alege luna sau explorează toate călătoriile disponibile.",monthLabel:"Selectează luna",allTrips:"Toate călătoriile",availableTrips:"Călătorii disponibile",reserve:"REZERVARE",advanceShort:"Avans",seeAll:"VEZI TOATE CĂLĂTORIILE ↗",empty:"Nu sunt călătorii disponibile în această lună.",aboutTitle:"Mai mult decât o călătorie.",aboutText:"Experiențe create pentru oameni care vor să descopere locuri, să cunoască oameni și să adune amintiri autentice.",readAbout:"DESPRE NOI ↗",bookingTitle:"Solicită rezervarea",backTrip:"ÎNAPOI LA CĂLĂTORIE",fullName:"Nume și prenume",phone:"Telefon / WhatsApp",people:"Număr de persoane",citizenship:"Cetățenie / pașaport",otherCitizenship:"Altă cetățenie",message:"Mesaj pentru organizator",paymentMethod:"Metoda de plată",cash:"Cash",bank:"Transfer bancar",paymentSummary:"REZUMATUL PLĂȚII",totalPerPerson:"Preț total / persoană",depositDue:"Avans de achitat",balanceDue:"Rest de plată",depositNote:"Avansul se achită după confirmarea rezervării. Organizatorul va transmite instrucțiunile de plată.",sendRequest:"TRIMITE SOLICITAREA ↗",demoNotice:"Machetă demonstrativă: rezervările și plățile nu sunt reale.",contactTitle:"Hai să planificăm următoarea experiență.",contactNote:"Datele oficiale de contact vor fi adăugate înainte de lansare. Sunt posibile și întâlniri în persoană.",admin:"ADMINISTRARE ↗",adminTitle:"Administrare demonstrativă",adminDemo:"Aceste modificări sunt locale, doar pentru această demonstrație.",confirmed:"Participanți confirmați",capacity:"Capacitate grup",price:"Preț (€)",advance:"Avans (€)",save:"SALVEAZĂ ÎN DEMO",group:"Informații despre grup",seats:"Locuri disponibile",note:"Afișăm doar rezervările confirmate de organizator.",gallery:"Galerie foto",schedule:"Program pe zile",accom:"Cazare",included:"Ce este inclus",excluded:"Ce nu este inclus",flights:"Informații despre zboruri",out:"Zbor dus",back:"Zbor retur",pending:"De confirmat",docs:"Viză și documente de călătorie",verify:"Verificare necesară",book:"SOLICITĂ REZERVAREA ↗",contactTelegram:"CONTACTEAZĂ-NE PE TELEGRAM ↗",day:["Sosire și cazare","Activități și experiențe","Mic dejun și întoarcere"],adminSaved:"Modificările demonstrative au fost actualizate.",requestDemo:"Aceasta este o demonstrație. Solicitarea nu a fost transmisă.",flightInfo:"Aeroport de plecare → Aeroport de sosire. Companie, număr zbor, terminal și bagaje: de confirmat.",returnInfo:"Detaliile zborului retur vor fi confirmate.",visaInfo:"Cerințele depind de cetățenie și pașaport. Verifică viza, tranzitul, valabilitatea pașaportului și asigurarea din surse oficiale.",accomInfo:"Numele unității, adresa, tipul camerei și facilitățile vor fi publicate după confirmarea furnizorului.",includedInfo:"Serviciile incluse vor fi completate și confirmate înainte de publicarea ofertei.",excludedInfo:"Serviciile neincluse și cheltuielile personale vor fi precizate în oferta finală.",detailPending:"Programul și orele exacte vor fi confirmate de organizator."},
EN:{navHome:"HOME",navTrips:"TRIPS",navAbout:"ABOUT",navContact:"CONTACT",future:"UPCOMING EXPERIENCES",hero:"Find your next journey.",heroSub:"Choose a month or explore all available trips.",monthLabel:"Select a month",allTrips:"All trips",availableTrips:"Available trips",reserve:"BOOK",advanceShort:"Deposit",seeAll:"VIEW ALL TRIPS ↗",empty:"There are no trips available this month.",aboutTitle:"More than a trip.",aboutText:"Experiences for people who want to discover places, meet people and collect authentic memories.",readAbout:"ABOUT US ↗",bookingTitle:"Request a booking",backTrip:"BACK TO TRIP",fullName:"Full name",phone:"Phone / WhatsApp",people:"Number of people",citizenship:"Citizenship / passport",otherCitizenship:"Other citizenship",message:"Message to the organizer",paymentMethod:"Payment method",cash:"Cash",bank:"Bank transfer",paymentSummary:"PAYMENT SUMMARY",totalPerPerson:"Total price / person",depositDue:"Deposit due",balanceDue:"Remaining balance",depositNote:"The deposit is paid after booking confirmation. The organizer will send payment instructions.",sendRequest:"SEND REQUEST ↗",demoNotice:"Demo only: bookings and payments are not real.",contactTitle:"Let's plan the next experience.",contactNote:"Official contact details will be added before launch. In-person meetings are also possible.",admin:"ADMINISTRATION ↗",adminTitle:"Demo administration",adminDemo:"These changes are local to this demonstration.",confirmed:"Confirmed participants",capacity:"Group capacity",price:"Price (€)",advance:"Deposit (€)",save:"SAVE DEMO CHANGES",group:"Group information",seats:"Available seats",note:"Only bookings confirmed by the organizer are counted.",gallery:"Photo gallery",schedule:"Day-by-day itinerary",accom:"Accommodation",included:"What's included",excluded:"What's not included",flights:"Flight information",out:"Outbound flight",back:"Return flight",pending:"To be confirmed",docs:"Visa & travel documents",verify:"Verification required",book:"REQUEST BOOKING ↗",contactTelegram:"CONTACT US ON TELEGRAM ↗",day:["Arrival and check-in","Activities and experiences","Breakfast and return"],adminSaved:"Demo changes have been updated.",requestDemo:"This is a demo. Your request was not submitted.",flightInfo:"Departure airport → Arrival airport. Airline, flight number, terminal and baggage: to be confirmed.",returnInfo:"Return flight details will be confirmed.",visaInfo:"Requirements depend on citizenship and passport. Verify visa, transit, passport validity and insurance through official sources.",accomInfo:"Accommodation name, address, room type and facilities will be published after supplier confirmation.",includedInfo:"Included services will be confirmed before the offer is published.",excludedInfo:"Excluded services and personal expenses will be listed in the final offer.",detailPending:"The detailed schedule and exact times will be confirmed by the organizer."},
RU:{navHome:"ГЛАВНАЯ",navTrips:"ПОЕЗДКИ",navAbout:"О НАС",navContact:"КОНТАКТЫ",future:"БУДУЩИЕ ПУТЕШЕСТВИЯ",hero:"Найди своё следующее путешествие.",heroSub:"Выбери месяц или посмотри все доступные поездки.",monthLabel:"Выбрать месяц",allTrips:"Все поездки",availableTrips:"Доступные поездки",reserve:"БРОНИРОВАТЬ",advanceShort:"Аванс",seeAll:"СМОТРЕТЬ ВСЕ ПОЕЗДКИ ↗",empty:"В этом месяце поездок нет.",aboutTitle:"Больше, чем путешествие.",aboutText:"Впечатления для тех, кто хочет открывать новые места, знакомиться с людьми и создавать настоящие воспоминания.",readAbout:"О НАС ↗",bookingTitle:"Запросить бронирование",backTrip:"НАЗАД К ПОЕЗДКЕ",fullName:"Имя и фамилия",phone:"Телефон / WhatsApp",people:"Количество человек",citizenship:"Гражданство / паспорт",otherCitizenship:"Другое гражданство",message:"Сообщение организатору",paymentMethod:"Способ оплаты",cash:"Наличные",bank:"Банковский перевод",paymentSummary:"ИТОГО К ОПЛАТЕ",totalPerPerson:"Полная цена / человек",depositDue:"Предоплата",balanceDue:"Остаток к оплате",depositNote:"Предоплата вносится после подтверждения бронирования. Организатор отправит инструкции по оплате.",sendRequest:"ОТПРАВИТЬ ЗАПРОС ↗",demoNotice:"Демонстрация: бронирования и платежи не настоящие.",contactTitle:"Давайте спланируем новое путешествие.",contactNote:"Официальные контакты будут добавлены перед запуском. Возможны личные встречи.",admin:"УПРАВЛЕНИЕ ↗",adminTitle:"Демонстрационное управление",adminDemo:"Изменения действуют только в этой демонстрации.",confirmed:"Подтверждённые участники",capacity:"Вместимость группы",price:"Цена (€)",advance:"Предоплата (€)",save:"СОХРАНИТЬ ДЕМО",group:"Информация о группе",seats:"Свободные места",note:"Учитываются только бронирования, подтверждённые организатором.",gallery:"Фотогалерея",schedule:"Программа по дням",accom:"Проживание",included:"Что включено",excluded:"Что не включено",flights:"Информация о рейсах",out:"Перелёт туда",back:"Обратный перелёт",pending:"Уточняется",docs:"Виза и документы для поездки",verify:"Требуется проверка",book:"ЗАПРОСИТЬ БРОНИРОВАНИЕ ↗",contactTelegram:"НАПИСАТЬ В TELEGRAM ↗",day:["Прибытие и заселение","Активности и впечатления","Завтрак и возвращение"],adminSaved:"Демонстрационные изменения обновлены.",requestDemo:"Это демонстрация. Запрос не отправлен.",flightInfo:"Аэропорт отправления → аэропорт прибытия. Авиакомпания, номер рейса, терминал и багаж: уточняются.",returnInfo:"Детали обратного рейса будут подтверждены.",visaInfo:"Требования зависят от гражданства и паспорта. Проверьте визу, транзит, срок действия паспорта и страховку по официальным источникам.",accomInfo:"Название жилья, адрес, тип номера и удобства будут опубликованы после подтверждения поставщика.",includedInfo:"Включённые услуги будут подтверждены до публикации предложения.",excludedInfo:"Дополнительные услуги и личные расходы будут указаны в окончательном предложении.",detailPending:"Подробная программа и точное время будут подтверждены организатором."}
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
  ["adminConfirmed","adminCapacity","adminPrice","adminAdvance"].forEach((id,i)=>document.getElementById(id).value=[adminData.confirmed,adminData.capacity,adminData.price,adminData.advance][i]);
  const trip=trips.find(x=>x.id==="bucovina");
  trip.price=adminData.price;
  trip.advance=adminData.advance;
  renderCards();
  if(!$("#detailPage").hidden)renderDetail();
 }
}

function showAdminState(ok){
 $("#adminLogin").hidden=ok;
 $("#adminEditor").hidden=!ok;
 $("#adminLogout").hidden=!ok;
}

async function checkAdminSession(){
 const {data}=await sb.auth.getSession();
 adminSession=data.session;
 const allowed=!!adminSession&&adminSession.user.email===ADMIN_EMAIL;
 if(adminSession&&!allowed){
  await sb.auth.signOut();
  adminSession=null;
 }
 showAdminState(allowed);
 if(allowed)await loadPersistentSettings();
}

const $=s=>document.querySelector(s);
const t=()=>dict[lang];

function money(n){return `${Number(n).toLocaleString("en-US")} €`}

function setLanguage(next){
 lang=next;
 document.documentElement.lang=next.toLowerCase();
 document.querySelectorAll("[data-lang]").forEach(b=>{
  b.classList.toggle("active",b.dataset.lang===next);
  b.setAttribute("aria-pressed",b.dataset.lang===next?"true":"false");
 });
 document.querySelectorAll("[data-i18n]").forEach(el=>{
  const k=el.dataset.i18n;
  if(t()[k])el.textContent=t()[k];
 });
 buildMonthOptions();
 renderCards();
 if(!$("#detailPage").hidden)renderDetail();
 if(!$("#bookingPage").hidden)updateBookingSummary();
 renderStaticPage("about");
 renderStaticPage("contact");
}

function buildMonthOptions(){
 const s=$("#monthFilter");
 const selected=s.value||"all";
 s.innerHTML=`<option value="all">${lang==="RO"?"Toate lunile":lang==="EN"?"All months":"Все месяцы"}</option>`+
 months[lang].map((m,i)=>`<option value="${i}">${m}</option>`).join("");
 s.value=selected;
}

function addTripSliderStyles(){
 if(document.getElementById("trip-slider-styles"))return;
 const s=document.createElement("style");
 s.id="trip-slider-styles";
 s.textContent=`
 .trip-image-slider{position:relative;overflow:hidden;border-radius:20px;aspect-ratio:1.22/1;background:var(--panel)}
 .trip-image-slider .trip-slide{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .65s}
 .trip-image-slider .trip-slide.is-active{opacity:1}
 .trip-slider-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:2;width:40px;height:40px;border:1px solid #ffffff80;border-radius:50%;background:#0008;color:white;font-size:24px;cursor:pointer}
 .trip-slider-arrow.prev{left:12px}.trip-slider-arrow.next{right:12px}
 .trip-slider-dots{position:absolute;bottom:12px;left:0;right:0;display:flex;justify-content:center;gap:7px;z-index:2}
 .trip-slider-dot{width:8px;height:8px;padding:0;border:0;border-radius:50%;background:#ffffff80;cursor:pointer}
 .trip-slider-dot.is-active{background:#fff;width:20px;border-radius:8px}`;
 document.head.append(s);
}

function tripImages(x){
 if(x.id==="bucovina")return [x.image,x.detailImage,...x.gallery].filter(Boolean);
 return [x.image,...x.gallery].filter(Boolean);
}

function renderCards(){
 const list=$("#tripCards");
 const filter=$("#monthFilter").value;
 const visible=trips.filter(x=>filter==="all"||String(x.month)===filter);
 $("#emptyState").hidden=visible.length>0;
 list.innerHTML="";
 visible.forEach(x=>{
  const images=tripImages(x);
  const card=document.createElement("article");
  card.className="trip-card";
  const slider=images.length>1?`
   <div class="trip-image-slider" aria-label="${x.name[lang]}">
    <img class="trip-slide is-active" src="${images[0]}" alt="${x.name[lang]}" loading="lazy">
    ${images.slice(1).map((src,i)=>`<img class="trip-slide" src="${src}" alt="${x.name[lang]} ${i+2}" loading="lazy">`).join("")}
    <button class="trip-slider-arrow prev" type="button" aria-label="Previous image">‹</button>
    <button class="trip-slider-arrow next" type="button" aria-label="Next image">›</button>
    <div class="trip-slider-dots">${images.map((_,i)=>`<button class="trip-slider-dot ${i===0?"is-active":""}" type="button" aria-label="Image ${i+1}"></button>`).join("")}</div>
   </div>`:`<img class="trip-image" src="${images[0]}" alt="${x.name[lang]}" loading="lazy">`;
  card.innerHTML=`
   ${slider}
   <div class="trip-meta"><span>${x.country[lang]}</span><span>${x.duration[lang]}</span></div>
   <h3>${x.name[lang]}</h3>
   <p>${x.desc[lang]}</p>
   <div class="trip-card-bottom">
    <div class="trip-price-wrap"><span class="trip-price">${money(x.price)}</span><span class="trip-advance">${t().advanceShort}: ${money(x.advance)}</span></div>
    <button class="pill-button outline discover-btn" data-trip="${x.id}">${t().reserve}</button>
   </div>`;
  list.append(card);
 });
 list.querySelectorAll("[data-trip]").forEach(b=>b.addEventListener("click",()=>openTrip(b.dataset.trip)));
 addTripSliderStyles();
 list.querySelectorAll(".trip-image-slider").forEach(slider=>{
  const slides=[...slider.querySelectorAll(".trip-slide")];
  const dots=[...slider.querySelectorAll(".trip-slider-dot")];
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
  slider.addEventListener("mouseenter",stop);
  slider.addEventListener("mouseleave",start);
  slider.addEventListener("focusin",stop);
  slider.addEventListener("focusout",start);
  start();
 });
}

function getTrip(){return trips.find(x=>x.id===selectedTrip)||trips[0]}

function addAccommodationStyles(){
 if(document.getElementById("accommodation-styles"))return;
 const style=document.createElement("style");
 style.id="accommodation-styles";
 style.textContent=`
 .accommodation-section{margin-top:34px}
 .accommodation-heading{margin-bottom:22px}
 .accommodation-name{font-size:clamp(25px,4vw,34px);font-weight:600;margin:10px 0 18px}
 .accommodation-main-photo{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;border-radius:20px;margin:16px 0 12px}
 .accommodation-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 0 22px}
 .accommodation-gallery img{width:100%;aspect-ratio:1.2/1;object-fit:cover;border-radius:16px;display:block}
 .accommodation-gallery-count{display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:13px;letter-spacing:.06em;margin:14px 0 26px}
 .accommodation-divider{border:0;border-top:1px solid var(--line);margin:24px 0 34px}
 .accommodation-details-title{font-size:clamp(23px,3.5vw,30px);margin:0 0 24px}
 .accommodation-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 18px}
 .accommodation-fact-label{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:15px;margin-bottom:12px}
 .accommodation-fact-icon{font-size:21px;line-height:1}
 .accommodation-fact-value{font-size:22px;font-weight:600;line-height:1.25}
 .accommodation-included{display:flex;align-items:flex-start;gap:12px;font-size:19px;font-weight:600;margin:28px 0 16px}
 .accommodation-check{color:#57c58a;font-size:22px}
 .accommodation-disclaimer{color:var(--muted);font-size:14px;line-height:1.6;margin:0}
 @media(max-width:480px){.accommodation-facts{gap:20px 12px}.accommodation-fact-value{font-size:19px}.accommodation-gallery{gap:8px}.accommodation-gallery img{border-radius:13px}}
 `;
 document.head.append(style);
}

function accommodationSection(x){
 const images=[
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85"
 ];
 const isBucovina=x.id==="bucovina";
 const facts=isBucovina?[
  {icon:"⌂",label:lang==="RO"?"Tip cazare":lang==="EN"?"Accommodation type":"Тип проживания",value:lang==="RO"?"Vilă":lang==="EN"?"Villa":"Вилла"},
  {icon:"♧",label:lang==="RO"?"Unități":lang==="EN"?"Units":"Объекты",value:lang==="RO"?"1 vilă":lang==="EN"?"1 villa":"1 вилла"},
  {icon:"▤",label:lang==="RO"?"Apartamente":lang==="EN"?"Apartments":"Апартаменты",value:lang==="RO"?"6 apartamente":lang==="EN"?"6 apartments":"6 апартаментов"},
  {icon:"♨",label:lang==="RO"?"Mic dejun":lang==="EN"?"Breakfast":"Завтрак",value:lang==="RO"?"Inclus":lang==="EN"?"Included":"Включён"}
 ]:[
  {icon:"⌂",label:lang==="RO"?"Tip cazare":lang==="EN"?"Accommodation type":"Тип проживания",value:t().pending},
  {icon:"♧",label:lang==="RO"?"Unități":lang==="EN"?"Units":"Объекты",value:t().pending},
  {icon:"▤",label:lang==="RO"?"Camere":lang==="EN"?"Rooms":"Номера",value:t().pending},
  {icon:"♨",label:lang==="RO"?"Mic dejun":lang==="EN"?"Breakfast":"Завтрак",value:t().pending}
 ];
 const title=isBucovina?"Vila Bucovina":lang==="RO"?"Cazare — "+x.name[lang]:lang==="EN"?"Accommodation — "+x.name[lang]:"Проживание — "+x.name[lang];
 const disclaimer=lang==="RO"?"Fotografiile sunt ilustrative. Unitatea de cazare și detaliile finale vor fi confirmate de organizator.":lang==="EN"?"Photos are illustrative. The accommodation and final details will be confirmed by the organizer.":"Фотографии приведены для примера. Место проживания и окончательные детали подтвердит организатор.";
 return `
 <section class="detail-section accommodation-section">
  <h2>${t().accom}</h2>
  <h3 class="accommodation-name">${title}</h3>
  <img class="accommodation-main-photo" src="${images[0]}" alt="${title}" loading="lazy">
  <div class="accommodation-gallery">${images.slice(1).map((src,i)=>`<img src="${src}" alt="${title} — ${i+1}" loading="lazy">`).join("")}</div>
  <div class="accommodation-gallery-count"><span>${lang==="RO"?"GALERIE FOTO":lang==="EN"?"PHOTO GALLERY":"ФОТОГАЛЕРЕЯ"}</span><span>01 / 05</span></div>
  <hr class="accommodation-divider">
  <h3 class="accommodation-details-title">${lang==="RO"?"Detalii despre cazare":lang==="EN"?"Accommodation details":"Информация о проживании"}</h3>
  <div class="accommodation-facts">${facts.map(f=>`<div><div class="accommodation-fact-label"><span class="accommodation-fact-icon">${f.icon}</span>${f.label}</div><div class="accommodation-fact-value">${f.value}</div></div>`).join("")}</div>
  <hr class="accommodation-divider">
  <div class="accommodation-included"><span class="accommodation-check">✓</span><span>${lang==="RO"?"Cazarea este inclusă în preț.":lang==="EN"?"Accommodation is included in the price.":"Проживание включено в стоимость."}</span></div>
  <p class="accommodation-disclaimer">${disclaimer}</p>
 </section>`;
}

function addTelegramButtonStyles(){
 if(document.getElementById("telegram-button-styles"))return;
 const style=document.createElement("style");
 style.id="telegram-button-styles";
 style.textContent=`
  .detail-telegram-button{
   display:flex;align-items:center;justify-content:center;
   margin-top:14px;min-height:58px;border:1px solid #229ED9;
   color:#55b9ed;text-decoration:none;text-align:center;
   box-sizing:border-box;
   transition:background .2s ease,color .2s ease,border-color .2s ease;
  }
  .detail-telegram-button:hover{background:#229ED9;border-color:#229ED9;color:#fff}`;
 document.head.append(style);
}

function renderDetail(){
 addAccommodationStyles();
 addTelegramButtonStyles();
 const x=getTrip(),d=$("#tripDetail");
 const confirmed=x.id==="bucovina"?adminData.confirmed:0;
 const capacity=x.id==="bucovina"?adminData.capacity:20;
 const seats=Math.max(0,capacity-confirmed);
 const available=seats>0;
 const year=(x.date.match(/20\d{2}/)||["2027"])[0];
 const dateLabel=x.date.replaceAll(".",".");
 const countryLabel=x.country[lang];
 const reservationLabel=lang==="RO"?"Solicită rezervarea ↗":lang==="EN"?"Request a booking ↗":"Запросить бронирование ↗";
 const availableLabel=lang==="RO"?"Disponibil":lang==="EN"?"Available":"Доступно";
 const fullLabel=lang==="RO"?"Grup complet":lang==="EN"?"Fully booked":"Мест нет";
 const depositLabel=lang==="RO"?"Avans":"Deposit";
 const seatsLabel=lang==="RO"?"locuri disponibile":lang==="EN"?"seats available":"свободных мест";
 d.innerHTML=`
  <article class="trip-detail-editorial">
   <header class="detail-brandline">
    <span>ONEWAY EXPERIENCE</span>
    <span>${countryLabel} · ${year}</span>
   </header>
   <div class="detail-cover-wrap">
    <img class="detail-cover" src="${x.image}" alt="${x.name[lang]}" fetchpriority="high">
    <span class="detail-cover-tag">${x.id==="bucovina"?"vacanta in bucovina":"oneway experience"}</span>
   </div>
   <div class="detail-heading-block">
    <h1 class="detail-title">${x.name[lang]}</h1>
    <p class="detail-description">${x.desc[lang]}</p>
   </div>
   <section class="detail-booking-panel" aria-label="${lang==="RO"?"Detalii călătorie":"Trip details"}">
    <div class="detail-facts-grid">
     <div class="detail-fact"><span>${lang==="RO"?"DATA":lang==="EN"?"DATE":"ДАТА"}</span><strong>${dateLabel}</strong></div>
     <div class="detail-fact"><span>${lang==="RO"?"DURATA":lang==="EN"?"DURATION":"ДЛИТЕЛЬНОСТЬ"}</span><strong>${x.duration[lang]}</strong></div>
     <div class="detail-fact"><span>${lang==="RO"?"CAPACITATE":lang==="EN"?"CAPACITY":"ВМЕСТИМОСТЬ"}</span><strong>${capacity} ${lang==="RO"?"persoane":lang==="EN"?"people":"человек"}</strong></div>
     <div class="detail-fact detail-price-fact"><span>${lang==="RO"?"PREȚ / PERSOANĂ":lang==="EN"?"PRICE / PERSON":"ЦЕНА / ЧЕЛОВЕК"}</span><strong>${money(x.price)}</strong></div>
    </div>
    <div class="detail-availability-row">
     <span>${depositLabel} ${money(x.advance)} · ${seats} ${seatsLabel}</span>
     <span class="detail-availability ${available?"is-available":"is-full"}">${available?availableLabel:fullLabel}</span>
    </div>
    <button class="pill-button outline full detail-reserve-button" id="detailBook">${reservationLabel}</button>
     <a class="pill-button full detail-telegram-button" href="https://t.me/cotovici" target="_blank" rel="noopener noreferrer">${t().contactTelegram}</a>
   </section>
  </article>

  <section class="detail-section detail-group-section">
   <p class="eyebrow">BOOKING TRANSPARENCY</p>
   <h2>${t().group}</h2>
   <div class="group-stats">
    <div><div class="stat-number">${confirmed}</div><div class="stat-label">${t().confirmed}</div></div>
    <div><div class="stat-number">${capacity}</div><div class="stat-label">${t().capacity}</div></div>
    <div><div class="stat-number">${seats}</div><div class="stat-label">${t().seats}</div></div>
   </div>
   <p class="transparency-note">${t().note}</p>
  </section>

  <section class="detail-section">
   <h2>${t().gallery}</h2>
   <div class="gallery">${x.gallery.map((src,i)=>`<img src="${src}" alt="${x.name[lang]} — ${i+1}" loading="lazy">`).join("")}</div>
  </section>

  ${accommodationSection(x)}

  <section class="detail-section">
   <h2>${t().schedule}</h2>
   ${t().day.map((name,i)=>`<details class="accordion"><summary>ZIUA ${i+1} — ${name}</summary><div class="accordion-content">${t().detailPending}</div></details>`).join("")}
  </section>

  <section class="info-card"><h3>${t().included}</h3><p>${t().includedInfo}</p></section>
  <section class="info-card"><h3>${t().excluded}</h3><p>${t().excludedInfo}</p></section>

  <section class="detail-section">
   <h2>${t().flights}</h2>
   <div class="info-card"><span class="status">${t().pending}</span><h3>✈ ${t().out}</h3><div class="flight-time">— — : — —</div><p>${t().flightInfo}</p><hr><span class="status">${t().pending}</span><h3>✈ ${t().back}</h3><div class="flight-time">— — : — —</div><p>${t().returnInfo}</p></div>
  </section>
  <section class="detail-section"><h2>${t().docs}</h2><div class="info-card"><span class="status">${t().verify}</span><p>${t().visaInfo}</p></div></section>
  <button class="pill-button outline full detail-reserve-button" id="detailBookBottom">${reservationLabel}</button>
   <a class="pill-button full detail-telegram-button" href="https://t.me/cotovici" target="_blank" rel="noopener noreferrer">${t().contactTelegram}</a>`;
 d.querySelector("#detailBook").addEventListener("click",openBooking);
 d.querySelector("#detailBookBottom").addEventListener("click",openBooking);
}

function showPage(name){
 ["home","detail","booking","about","contact"].forEach(p=>$("#"+p+"Page").hidden=p!==name);
 document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",(name==="home"&&b.dataset.page==="home")||(name===b.dataset.page)));
 window.scrollTo({top:0,behavior:"smooth"});
}

function openTrip(id){selectedTrip=id;renderDetail();showPage("detail")}
function openBooking(){updateBookingSummary();$("#bookingFeedback").hidden=true;showPage("booking")}
function updateBookingSummary(){
 const x=getTrip();
 $("#bookingTotal").textContent=money(x.price);
 $("#bookingAdvance").textContent=money(x.advance);
 $("#bookingBalance").textContent=money(x.price-x.advance);
}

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

emailjs.init({
 publicKey:"r2KMPkNg5nTUn94VP"
});

$("#bookingForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const form=e.currentTarget;
 const button=form.querySelector('button[type="submit"]');
 const feedback=$("#bookingFeedback");
 const data=new FormData(form);
 const trip=getTrip();
 const people=Number(data.get("people"));
 const citizenshipNames={md:"Republica Moldova",ro:"România",other:"Altă cetățenie"};
 const templateParams={
  trip:trip.name[lang],
  date:trip.date,
  name:data.get("fullName"),
  phone:data.get("phone"),
  people:people,
  citizenship:citizenshipNames[data.get("citizenship")],
  payment:data.get("payment"),
  total:money(trip.price*people),
  deposit:money(trip.advance*people),
  message:data.get("message")||"Fără mesaj"
 };
 button.disabled=true;
 button.textContent="SE TRIMITE...";
 try{
  await emailjs.send("service_55c838n","template_alwjyte",templateParams);
  feedback.textContent=
   lang==="RO"?"Solicitarea a fost trimisă cu succes! Te vom contacta pentru confirmare.":
   lang==="EN"?"Your request was sent successfully! We will contact you to confirm.":
   "Запрос успешно отправлен! Мы свяжемся с вами для подтверждения.";
  feedback.hidden=false;
  form.reset();
  updateBookingSummary();
 }catch(error){
  console.error("EmailJS error:",error);
  feedback.textContent=
   lang==="RO"?"Nu am putut trimite solicitarea. Te rugăm să încerci din nou.":
   lang==="EN"?"We couldn't send your request. Please try again.":
   "Не удалось отправить запрос. Попробуйте ещё раз.";
  feedback.hidden=false;
 }finally{
  button.disabled=false;
  button.textContent=t().sendRequest;
 }
});

$("#adminToggle").addEventListener("click",async()=>{
 $("#adminPanel").hidden=!$("#adminPanel").hidden;
 if(!$("#adminPanel").hidden)await checkAdminSession();
});

$("#adminLoginButton").addEventListener("click",async()=>{
 const email=$("#adminEmail").value.trim().toLowerCase();
 const password=$("#adminPassword").value;
 if(email!==ADMIN_EMAIL){
  $("#adminFeedback").textContent="Acces permis doar administratorului.";
  return;
 }
 const {error}=await sb.auth.signInWithPassword({email,password});
 if(error){
  $("#adminFeedback").textContent="Autentificare nereușită. Verifică datele contului.";
  return;
 }
 $("#adminFeedback").textContent="Autentificare reușită.";
 await checkAdminSession();
});

$("#adminLogout").addEventListener("click",async()=>{
 await sb.auth.signOut();
 adminSession=null;
 showAdminState(false);
 $("#adminFeedback").textContent="Ai ieșit din cont.";
});

$("#saveAdmin").addEventListener("click",async()=>{
 if(!adminSession||adminSession.user.email!==ADMIN_EMAIL){
  $("#adminFeedback").textContent="Autentifică-te pentru a salva.";
  return;
 }
 const next={
  trip_id:"bucovina",
  confirmed:Math.max(0,Number($("#adminConfirmed").value)||0),
  capacity:Math.max(1,Number($("#adminCapacity").value)||1),
  price:Math.max(0,Number($("#adminPrice").value)||0),
  advance:Math.max(0,Number($("#adminAdvance").value)||0),
  updated_at:new Date().toISOString()
 };
 const {error}=await sb.from("trip_settings").upsert(next,{onConflict:"trip_id"});
 if(error){
  console.error(error);
  $("#adminFeedback").textContent="Salvarea a eșuat. Verifică configurarea bazei de date.";
  return;
 }
 adminData={confirmed:next.confirmed,capacity:next.capacity,price:next.price,advance:next.advance};
 const trip=trips.find(x=>x.id==="bucovina");
 trip.price=next.price;
 trip.advance=next.advance;
 $("#adminFeedback").textContent="Modificările au fost salvate permanent.";
 renderCards();
 if(!$("#detailPage").hidden)renderDetail();
});

sb.auth.onAuthStateChange((_event,session)=>{
 adminSession=session;
 showAdminState(!!session&&session.user.email===ADMIN_EMAIL);
});

buildMonthOptions();
setLanguage("RO");
renderCards();
renderStaticPage("about");
renderStaticPage("contact");
loadPersistentSettings();
checkAdminSession();
