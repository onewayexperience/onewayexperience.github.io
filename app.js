
const trips = [
 {id:"bukovel",month:0,name:{RO:"Bukovel",EN:"Bukovel",RU:"Буковель"},country:{RO:"UCRAINA",EN:"UKRAINE",RU:"УКРАИНА"},date:"27–31.01.2027",duration:{RO:"5 ZILE",EN:"5 DAYS",RU:"5 ДНЕЙ"},price:450,advance:100,desc:{RO:"Cinci zile de iarnă în Carpați, cu trei zile pe pârtie, cazare la vilă și relaxare la spa.",EN:"Five winter days in the Carpathians, with three days on the slopes, villa accommodation and spa time.",RU:"Пять зимних дней в Карпатах: три дня на склонах, проживание на вилле и отдых в спа."},image:"bukovel-pexels-01.webp",detailImage:"bukovel-pexels-02.webp",gallery:["bukovel-pexels-01.webp","bukovel-pexels-02.webp","bukovel-pexels-03.webp","bukovel-pexels-04.webp","bukovel-pexels-05.webp","bukovel-pexels-06.webp","bukovel-pexels-07.webp"],cardPhotos:["bukovel-pexels-01.webp","bukovel-pexels-02.webp","bukovel-pexels-03.webp","bukovel-pexels-04.webp","bukovel-pexels-05.webp","bukovel-pexels-06.webp","bukovel-pexels-07.webp"],accommodationPhotos:["bukovel-villa-exterior.webp","bukovel-villa-balcony.webp","bukovel-bedroom-double.webp","bukovel-bedroom-twin.webp","bukovel-bathroom.webp"],schedule:[{RO:"Plecare din Chișinău la 04:30. Sosire în zona Iaremce între 13:00 și 14:00, pauză de masă și plimbare. Continuăm spre cazare.",EN:"Departure from Chișinău at 04:30. Arrival in the Yaremche area between 13:00 and 14:00, lunch break and a walk. Continue to the accommodation.",RU:"Выезд из Кишинёва в 04:30. Прибытие в район Яремче между 13:00 и 14:00, обед и прогулка. Затем переезд к месту проживания."},{RO:"Zi de schi: plecare spre pârtie la 09:00. Schi și timp liber până aproximativ la 16:00–17:00.",EN:"Ski day: departure for the slopes at 09:00. Skiing and free time until approximately 16:00–17:00.",RU:"День катания: выезд к склонам в 09:00. Катание и свободное время примерно до 16:00–17:00."},{RO:"Zi de schi și relaxare: pârtie de la 09:00 până spre 16:00–17:00. În program: VODA Club (spa și saună) sau Mavka Aquapark.",EN:"Ski and relaxation day: slopes from 09:00 until around 16:00–17:00. Planned: VODA Club (spa and sauna) or Mavka Aquapark.",RU:"Катание и отдых: склоны с 09:00 примерно до 16:00–17:00. По программе — VODA Club (спа и сауна) или Mavka Aquapark."},{RO:"A treia zi de schi: plecare la 09:00, pârtie până aproximativ la 16:00–17:00.",EN:"Third ski day: departure at 09:00, slopes until approximately 16:00–17:00.",RU:"Третий день катания: выезд в 09:00, катание примерно до 16:00–17:00."},{RO:"Mic dejun la vilă la 08:00. Plecare spre Chișinău la 09:30.",EN:"Breakfast at the villa at 08:00. Departure for Chișinău at 09:30.",RU:"Завтрак на вилле в 08:00. Выезд в Кишинёв в 09:30."}],included:{RO:["Cazare la vilă","Transport dus–întors cu două mașini, combustibil și parcări incluse","Mic dejun la vilă","Intrare la VODA Club sau Mavka Aquapark"],EN:["Villa accommodation","Round-trip transport in two cars, including fuel and parking","Breakfast at the villa","Entry to VODA Club or Mavka Aquapark"],RU:["Проживание на вилле","Транспорт туда и обратно на двух автомобилях, включая топливо и парковки","Завтрак на вилле","Вход в VODA Club или Mavka Aquapark"]},excluded:{RO:["Skipass și închirierea echipamentului de schi — aproximativ 200 € pentru 3 zile (costul trebuie confirmat în funcție de opțiune)","Intrarea la Hutsul Land (parc etnografic cu mini-zoo) — aproximativ 8 €","Mesele care nu sunt menționate ca incluse și cheltuielile personale"],EN:["Ski pass and ski equipment rental — approximately €200 for 3 days (final cost depends on the selected option)","Entry to Hutsul Land (ethnographic park with a mini-zoo) — approximately €8","Meals not listed as included and personal expenses"],RU:["Ски-пасс и аренда горнолыжного снаряжения — около 200 € за 3 дня (итоговая стоимость зависит от выбранного варианта)","Вход в Hutsul Land (этнографический парк с мини-зоопарком) — около 8 €","Питание, не указанное среди включённых услуг, и личные расходы"]},accommodation:{RO:["Vilă tip cottage, într-un complex montan","3 dormitoare","Capacitate: 6 adulți și 2 copii","Suprafață: 96 m²","Living cu bucătărie","2 băi","2 terase","Wi-Fi și televizor","Bucătărie utilată: plită, mini-frigider, mașină de spălat vase, cuptor cu microunde, fierbător și veselă","Uscător de păr, cosmetice, prosoape, dulapuri și seif"],EN:["Cottage-style villa in a mountain complex","3 bedrooms","Capacity: 6 adults and 2 children","Area: 96 m²","Living room with kitchen","2 bathrooms","2 terraces","Wi-Fi and TV","Equipped kitchen: hob, mini-fridge, dishwasher, microwave, kettle and tableware","Hair dryer, toiletries, towels, wardrobes and safe"],RU:["Вилла-коттедж в горном комплексе","3 спальни","Вместимость: 6 взрослых и 2 детей","Площадь: 96 м²","Гостиная с кухней","2 ванные комнаты","2 террасы","Wi-Fi и телевизор","Оборудованная кухня: варочная панель, мини-холодильник, посудомоечная машина, микроволновка, чайник и посуда","Фен, косметические принадлежности, полотенца, шкафы и сейф"]}},
 {id:"alps",month:2,name:{RO:"Alpii",EN:"The Alps",RU:"Альпы"},country:{RO:"AUSTRIA",EN:"AUSTRIA",RU:"АВСТРИЯ"},date:"12–15.03.2027",duration:{RO:"4 ZILE",EN:"4 DAYS",RU:"4 ДНЯ"},price:450,advance:150,desc:{RO:"Peisaje alpine, aer curat și zile de explorare.",EN:"Alpine landscapes, fresh air and days of exploration.",RU:"Альпийские пейзажи, свежий воздух и дни открытий."},image:"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85"]},
 {id:"istanbul",month:4,name:{RO:"Istanbul",EN:"Istanbul",RU:"Стамбул"},country:{RO:"TURCIA",EN:"TURKEY",RU:"ТУРЦИЯ"},date:"14–17.05.2027",duration:{RO:"4 ZILE",EN:"4 DAYS",RU:"4 ДНЯ"},price:390,advance:130,desc:{RO:"Un oraș între continente, istorie, gusturi și energie.",EN:"A city between continents, history, flavors and energy.",RU:"Город между континентами, история, вкусы и энергия."},image:"https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=900&q=85"]},
 {id:"crete",month:7,name:{RO:"Creta",EN:"Crete",RU:"Крит"},country:{RO:"GRECIA",EN:"GREECE",RU:"ГРЕЦИЯ"},date:"08–14.08.2027",duration:{RO:"7 ZILE",EN:"7 DAYS",RU:"7 ДНЕЙ"},price:690,advance:200,desc:{RO:"Zile de vară, golfuri mediteraneene și sate pitorești.",EN:"Summer days, Mediterranean bays and picturesque villages.",RU:"Летние дни, средиземноморские бухты и живописные деревни."},image:"https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=85"]},
 {id:"dolomiti",month:9,name:{RO:"Dolomiți",EN:"Dolomites",RU:"Доломиты"},country:{RO:"ITALIA",EN:"ITALY",RU:"ИТАЛИЯ"},date:"09–13.10.2027",duration:{RO:"5 ZILE",EN:"5 DAYS",RU:"5 ДНЕЙ"},price:570,advance:190,desc:{RO:"Munți spectaculoși, trasee panoramice și sate alpine.",EN:"Spectacular mountains, panoramic trails and alpine villages.",RU:"Величественные горы, панорамные маршруты и альпийские деревни."},image:"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85"]}
];

const months={RO:["Ianuarie","Februarie","Martie","Aprilie","Mai","Iunie","Iulie","August","Septembrie","Octombrie","Noiembrie","Decembrie"],EN:["January","February","March","April","May","June","July","August","September","October","November","December"],RU:["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"]};

const dict={
RO:{navHome:"ACASĂ",navTrips:"CĂLĂTORII",navAbout:"DESPRE",navContact:"CONTACT",future:"EXPERIENȚE VIITOARE",hero:"Găsește următoarea călătorie.",heroSub:"Alege luna sau explorează toate călătoriile disponibile.",monthLabel:"Selectează luna",allTrips:"Toate călătoriile",availableTrips:"Călătorii disponibile",reserve:"REZERVARE",advanceShort:"Avans",seeAll:"VEZI TOATE CĂLĂTORIILE ↗",empty:"Nu sunt călătorii disponibile în această lună.",aboutTitle:"Mai mult decât o călătorie.",aboutText:"Experiențe create pentru oameni care vor să descopere locuri, să cunoască oameni și să adune amintiri autentice.",readAbout:"DESPRE NOI ↗",bookingTitle:"Solicită rezervarea",backTrip:"ÎNAPOI LA CĂLĂTORIE",fullName:"Nume și prenume",phone:"Telefon / WhatsApp",people:"Număr de persoane",citizenship:"Cetățenie / pașaport",otherCitizenship:"Altă cetățenie",message:"Mesaj pentru organizator",paymentMethod:"Metoda de plată",cash:"Cash",bank:"Transfer bancar",paymentSummary:"REZUMATUL PLĂȚII",totalPerPerson:"Preț total / persoană",depositDue:"Avans de achitat",balanceDue:"Rest de plată",depositNote:"Avansul se achită după confirmarea rezervării. Organizatorul va transmite instrucțiunile de plată.",sendRequest:"TRIMITE SOLICITAREA ↗",demoNotice:"Machetă demonstrativă: rezervările și plățile nu sunt reale.",contactTitle:"Hai să planificăm următoarea experiență.",contactNote:"Datele oficiale de contact vor fi adăugate înainte de lansare. Sunt posibile și întâlniri în persoană.",admin:"ADMINISTRARE ↗",adminTitle:"Administrare demonstrativă",adminDemo:"Aceste modificări sunt locale, doar pentru această demonstrație.",confirmed:"Participanți confirmați",capacity:"Capacitate grup",price:"Preț (€)",advance:"Avans (€)",save:"SALVEAZĂ ÎN DEMO",group:"Informații despre grup",seats:"Locuri disponibile",note:"Afișăm doar rezervările confirmate de organizator.",gallery:"Galerie foto",schedule:"Program pe zile",accom:"Cazare",included:"Ce este inclus",excluded:"Ce nu este inclus",flights:"Informații despre zboruri",out:"Zbor dus",back:"Zbor retur",pending:"De confirmat",docs:"Viză și documente de călătorie",verify:"Verificare necesară",book:"SOLICITĂ REZERVAREA ↗",contactTelegram:"CONTACTEAZĂ-NE PE TELEGRAM ↗",day:["Sosire și cazare","Activități și experiențe","Mic dejun și întoarcere"],adminSaved:"Modificările demonstrative au fost actualizate.",requestDemo:"Aceasta este o demonstrație. Solicitarea nu a fost transmisă.",flightInfo:"Aeroport de plecare → Aeroport de sosire. Companie, număr zbor, terminal și bagaje: de confirmat.",returnInfo:"Detaliile zborului retur vor fi confirmate.",visaInfo:"Cerințele depind de cetățenie și pașaport. Verifică viza, tranzitul, valabilitatea pașaportului și asigurarea din surse oficiale.",accomInfo:"Numele unității, adresa, tipul camerei și facilitățile vor fi publicate după confirmarea furnizorului.",includedInfo:"Serviciile incluse vor fi completate și confirmate înainte de publicarea ofertei.",excludedInfo:"Serviciile neincluse și cheltuielile personale vor fi precizate în oferta finală.",detailPending:"Programul și orele exacte vor fi confirmate de organizator."},
EN:{navHome:"HOME",navTrips:"TRIPS",navAbout:"ABOUT",navContact:"CONTACT",future:"UPCOMING EXPERIENCES",hero:"Find your next journey.",heroSub:"Choose a month or explore all available trips.",monthLabel:"Select a month",allTrips:"All trips",availableTrips:"Available trips",reserve:"BOOK",advanceShort:"Deposit",seeAll:"VIEW ALL TRIPS ↗",empty:"There are no trips available this month.",aboutTitle:"More than a trip.",aboutText:"Experiences for people who want to discover places, meet people and collect authentic memories.",readAbout:"ABOUT US ↗",bookingTitle:"Request a booking",backTrip:"BACK TO TRIP",fullName:"Full name",phone:"Phone / WhatsApp",people:"Number of people",citizenship:"Citizenship / passport",otherCitizenship:"Other citizenship",message:"Message to the organizer",paymentMethod:"Payment method",cash:"Cash",bank:"Bank transfer",paymentSummary:"PAYMENT SUMMARY",totalPerPerson:"Total price / person",depositDue:"Deposit due",balanceDue:"Remaining balance",depositNote:"The deposit is paid after booking confirmation. The organizer will send payment instructions.",sendRequest:"SEND REQUEST ↗",demoNotice:"Demo only: bookings and payments are not real.",contactTitle:"Let's plan the next experience.",contactNote:"Official contact details will be added before launch. In-person meetings are also possible.",admin:"ADMINISTRATION ↗",adminTitle:"Demo administration",adminDemo:"These changes are local to this demonstration.",confirmed:"Confirmed participants",capacity:"Group capacity",price:"Price (€)",advance:"Deposit (€)",save:"SAVE DEMO CHANGES",group:"Group information",seats:"Available seats",note:"Only bookings confirmed by the organizer are counted.",gallery:"Photo gallery",schedule:"Day-by-day itinerary",accom:"Accommodation",included:"What's included",excluded:"What's not included",flights:"Flight information",out:"Outbound flight",back:"Return flight",pending:"To be confirmed",docs:"Visa & travel documents",verify:"Verification required",book:"CONTACT US ON TELEGRAM ↗",contactTelegram:"CONTACT US ON TELEGRAM ↗",day:["Arrival and check-in","Activities and experiences","Breakfast and return"],adminSaved:"Demo changes have been updated.",requestDemo:"This is a demo. Your request was not submitted.",flightInfo:"Departure airport → Arrival airport. Airline, flight number, terminal and baggage: to be confirmed.",returnInfo:"Return flight details will be confirmed.",visaInfo:"Requirements depend on citizenship and passport. Verify visa, transit, passport validity and insurance through official sources.",accomInfo:"Accommodation name, address, room type and facilities will be published after supplier confirmation.",includedInfo:"Included services will be confirmed before the offer is published.",excludedInfo:"Excluded services and personal expenses will be listed in the final offer.",detailPending:"The detailed schedule and exact times will be confirmed by the organizer."},
RU:{navHome:"ГЛАВНАЯ",navTrips:"ПОЕЗДКИ",navAbout:"О НАС",navContact:"КОНТАКТЫ",future:"БУДУЩИЕ ПУТЕШЕСТВИЯ",hero:"Найди своё следующее путешествие.",heroSub:"Выбери месяц или посмотри все доступные поездки.",monthLabel:"Выбрать месяц",allTrips:"Все путешествия",availableTrips:"Доступные путешествия",reserve:"БРОНИРОВАНИЕ",advanceShort:"Аванс",seeAll:"СМОТРЕТЬ ВСЕ ПОЕЗДКИ ↗",empty:"В этом месяце поездок нет.",aboutTitle:"Больше, чем путешествие.",aboutText:"Впечатления для тех, кто хочет открывать новые места, знакомиться и создавать настоящие воспоминания.",readAbout:"О НАС ↗",bookingTitle:"Запросить бронирование",backTrip:"НАЗАД К ПОЕЗДКЕ",fullName:"Имя и фамилия",phone:"Телефон / WhatsApp",people:"Количество человек",citizenship:"Гражданство / паспорт",otherCitizenship:"Другое гражданство",message:"Сообщение организатору",paymentMethod:"Способ оплаты",cash:"Наличные",bank:"Банковский перевод",paymentSummary:"ИТОГО К ОПЛАТЕ",totalPerPerson:"Полная цена / человек",depositDue:"Предоплата",balanceDue:"Остаток к оплате",depositNote:"Предоплата вносится после подтверждения бронирования. Организатор отправит инструкции по оплате.",sendRequest:"ОТПРАВИТЬ ЗАПРОС ↗",demoNotice:"Демонстрация: бронирования и платежи не настоящие.",contactTitle:"Давайте спланируем новое путешествие.",contactNote:"Официальные контакты будут добавлены перед запуском. Возможны личные встречи.",admin:"УПРАВЛЕНИЕ ↗",adminTitle:"Демонстрационное управление",adminDemo:"Изменения действуют только в этой демонстрации.",confirmed:"Подтверждённые участники",capacity:"Вместимость группы",price:"Цена (€)",advance:"Предоплата (€)",save:"СОХРАНИТЬ ДЕМО",group:"Информация о группе",seats:"Свободные места",note:"Учитываются только бронирования, подтверждённые организатором.",gallery:"Фотогалерея",schedule:"Программа по дням",accom:"Проживание",included:"Что включено",excluded:"Что не включено",flights:"Информация о рейсах",out:"Перелёт туда",back:"Обратный перелёт",pending:"Уточняется",docs:"Виза и документы для поездки",verify:"Требуется проверка",book:"НАПИСАТЬ НАМ В TELEGRAM ↗",contactTelegram:"НАПИСАТЬ НАМ В TELEGRAM ↗",day:["Прибытие и заселение","Активности и впечатления","Завтрак и возвращение"],adminSaved:"Демонстрационные изменения обновлены.",requestDemo:"Это демонстрация. Запрос не отправлен.",flightInfo:"Аэропорт отправления → аэропорт прибытия. Авиакомпания, номер рейса, терминал и багаж: уточняются.",returnInfo:"Детали обратного рейса будут подтверждены.",visaInfo:"Требования зависят от гражданства и паспорта. Проверьте визу, транзит, срок действия паспорта и страховку по официальным источникам.",accomInfo:"Название жилья, адрес, тип номера и удобства будут опубликованы после подтверждения поставщика.",includedInfo:"Включённые услуги будут подтверждены до публикации предложения.",excludedInfo:"Дополнительные услуги и личные расходы будут указаны в окончательном предложении.",detailPending:"Подробная программа и точное время будут подтверждены организатором."}
};

let lang="RO", theme="dark", selectedTrip="bukovel";
let adminData={confirmed:0,capacity:12,price:450,advance:100};
const SUPABASE_URL="https://kjtjzbwgdgdgudupezcf.supabase.co";
const SUPABASE_KEY="sb_publishable_y3tV0UqsRntr4kS6te3bIQ_mulKzGFV";
const ADMIN_EMAIL="cotovicivalentin@gmail.com";
const sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
let adminSession=null;
async function loadPersistentSettings(){
 const {data,error}=await sb.from("trip_settings").select("*").eq("trip_id","bukovel").maybeSingle();
 if(error){console.error(error);return;}
 if(data){adminData={confirmed:data.confirmed,capacity:12,price:Number(data.price),advance:Number(data.advance)};
  ["adminConfirmed","adminCapacity","adminPrice","adminAdvance"].forEach((id,i)=>document.getElementById(id).value=[adminData.confirmed,adminData.capacity,adminData.price,adminData.advance][i]);
  const trip=trips.find(x=>x.id==="bukovel");trip.price=adminData.price;trip.advance=adminData.advance;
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
function tripDateMarkup(date){
 const match=String(date).match(/^(\d{1,2})[–-](\d{1,2})\.(\d{2})\.(\d{4})$/);
 if(!match)return date;
 const [,start,end,month,year]=match;
 const names={RO:["ianuarie","februarie","martie","aprilie","mai","iunie","iulie","august","septembrie","octombrie","noiembrie","decembrie"],EN:["January","February","March","April","May","June","July","August","September","October","November","December"],RU:["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"]};
 const monthName=(names[lang]||names.RO)[Number(month)-1]||month;
 const display=lang==="EN"?`${start}–${end} ${monthName}`:lang==="RU"?`${start}–${end} ${monthName}`:`${start}–${end} ${monthName}`;
 return `<span class="date-display">${display}<small>${start}.${month}.${year} – ${end}.${month}.${year}</small></span>`;
}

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
 all.value="all";
 all.textContent=t().allTrips;
 select.append(all);
 months[lang].forEach((m,i)=>{
  const o=document.createElement("option");
  o.value=String(i);
  o.textContent=m;
  select.append(o);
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
 .trip-slider-arrow.prev{left:12px}
 .trip-slider-arrow.next{right:12px}
 .bukovel-list{margin:14px 0 0;padding-left:20px;color:var(--muted);line-height:1.8}.bukovel-list li{padding:3px 0}.included-statement{margin:18px 0 0;padding-top:14px;border-top:1px solid var(--line);font-weight:600;color:var(--text)}.accommodation-gallery{margin-bottom:14px}.accommodation-gallery img{min-height:180px;object-fit:cover}.booking-photo-strip{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 22px}.booking-photo-strip img{width:100%;height:110px;object-fit:cover;border-radius:12px}@media(max-width:560px){.booking-photo-strip img{height:82px}}
 .trip-slider-dots{position:absolute;z-index:3;left:0;right:0;bottom:13px;display:flex;justify-content:center;gap:7px}
 .trip-slider-dot{width:7px;height:7px;padding:0;border:0;border-radius:99px;background:rgba(255,255,255,.55);cursor:pointer;transition:width .3s ease,background .3s ease}
 .trip-slider-dot.is-active{width:22px;background:#fff}
 .detail-telegram-button{display:flex;align-items:center;justify-content:center;margin-top:12px;min-height:52px;border:1px solid #229ED9;background:transparent;color:#55b9ed;text-decoration:none;text-align:center;box-sizing:border-box}
 .detail-telegram-button:hover{background:#229ED9;border-color:#229ED9;color:#fff}
 @media(prefers-reduced-motion:reduce){.trip-image-slider .trip-slide{transition:none}}
 `;
 document.head.append(style);
}

function renderCards(){
 const list=$("#tripCards");
 list.innerHTML="";
 const month=$("#monthFilter").value||"all";
 const shown=trips.filter(x=>month==="all"||String(x.month)===month);
 $("#emptyState").hidden=shown.length!==0;

 shown.forEach(x=>{
  const card=document.createElement("article");
  card.className="trip-card";

  const photos=x.cardPhotos||[x.image];

  const imageMarkup=photos.length>1?
   `<div class="trip-image-slider" data-slider="${x.id}" aria-label="${x.name[lang]}">
    ${photos.map((src,i)=>`<img class="trip-slide ${i===0?"is-active":""}" src="${src}" alt="${x.name[lang]} — ${i+1}" ${i===0?'loading="eager"':'loading="lazy"'}>`).join("")}
    <button class="trip-slider-arrow prev" type="button" aria-label="Fotografia precedentă">‹</button>
    <button class="trip-slider-arrow next" type="button" aria-label="Fotografia următoare">›</button>
    <div class="trip-slider-dots">
     ${photos.map((_,i)=>`<button class="trip-slider-dot ${i===0?"is-active":""}" type="button" aria-label="Fotografia ${i+1}"></button>`).join("")}
    </div>
   </div>`:
   `<img class="trip-image" src="${x.image}" alt="${x.name[lang]}" loading="lazy">`;

  card.innerHTML=`
   ${imageMarkup}
   <div class="trip-meta">
    <span>${x.country[lang]} / ${x.duration[lang]}</span>
    <span>${tripDateMarkup(x.date)}</span>
   </div>
   <h3>${x.name[lang]}</h3>
   <p>${x.desc[lang]}</p>
   <div class="trip-card-bottom">
    <div class="trip-price-wrap">
     <span class="trip-price">${money(x.price)}</span>
     <span class="trip-advance">${t().advanceShort}: ${money(x.advance)}</span>
    </div>
    <button class="pill-button outline discover-btn" data-trip="${x.id}">${t().reserve}</button>
   </div>`;
  list.append(card);
 });

 list.querySelectorAll("[data-trip]").forEach(b=>
  b.addEventListener("click",()=>openTrip(b.dataset.trip))
 );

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

  slider.querySelector(".prev").addEventListener("click",()=>{
   show(current-1);
   start();
  });
  slider.querySelector(".next").addEventListener("click",()=>{
   show(current+1);
   start();
  });
  dots.forEach((dot,i)=>dot.addEventListener("click",()=>{
   show(i);
   start();
  }));

  slider.addEventListener("mouseenter",stop);
  slider.addEventListener("mouseleave",start);
  slider.addEventListener("focusin",stop);
  slider.addEventListener("focusout",start);
  start();
 });
}

function getTrip(){return trips.find(x=>x.id===selectedTrip)||trips[0]}

function renderDetail(){
 const x=getTrip(),d=$("#tripDetail");
 const isBukovel=x.id==="bukovel";
 const listMarkup=(items)=>`<ul class="bukovel-list">${items.map(v=>`<li>${v}</li>`).join("")}</ul>`;
 const scheduleMarkup=isBukovel?x.schedule.map((day,i)=>`<details class="accordion" ${i===0?"open":""}><summary>ZIUA ${i+1} — ${["Drum spre Carpați","Prima zi de schi","Schi și spa","A treia zi pe pârtie","Întoarcere acasă"][i]}</summary><div class="accordion-content">${day[lang]}</div></details>`).join(""):t().day.map((name,i)=>`<details class="accordion"><summary>ZIUA ${i+1} — ${name}</summary><div class="accordion-content">${t().detailPending}</div></details>`).join("");
 const photos=isBukovel?x.accommodationPhotos:x.gallery;
 const photoSection=isBukovel?`<section class="detail-section accommodation-section"><h2>${t().accom}</h2><div class="accommodation-gallery">${photos.map((src,i)=>`<img src="${src}" alt="Bukovel — vilă, fotografie ${i+1}" loading="lazy">`).join("")}</div><div class="info-card accommodation-info-card"><h3>${lang==="RO"?"Detalii despre vilă":lang==="EN"?"Villa details":"Информация о вилле"}</h3>${listMarkup(x.accommodation[lang])}<p class="included-statement">${lang==="RO"?"Micul dejun la vilă este inclus în preț.":lang==="EN"?"Breakfast at the villa is included in the price.":"Завтрак на вилле включён в стоимость."}</p></div></section>`:`<section class="info-card"><h3>${t().accom}</h3><p>${t().accomInfo}</p></section>`;
 const includedSection=isBukovel?`<section class="info-card"><h3>${t().included}</h3>${listMarkup(x.included[lang])}</section><section class="info-card"><h3>${t().excluded}</h3>${listMarkup(x.excluded[lang])}</section>`:`<section class="info-card"><h3>${t().included}</h3><p>${t().includedInfo}</p></section><section class="info-card"><h3>${t().excluded}</h3><p>${t().excludedInfo}</p></section>`;
 const travelSection=isBukovel?`<section class="detail-section"><h2>${lang==="RO"?"Informații despre transport":lang==="EN"?"Transport information":"Информация о транспорте"}</h2><div class="info-card"><span class="status">${lang==="RO"?"TRANSPORT INCLUS":lang==="EN"?"TRANSPORT INCLUDED":"ТРАНСПОРТ ВКЛЮЧЁН"}</span><h3>🚗 ${lang==="RO"?"Plecare spre Bukovel":"Departure to Bukovel"}</h3><div class="flight-time">04:30</div><p>${lang==="RO"?"Plecare din Chișinău cu două mașini. În prima zi ajungem în zona Iaremce aproximativ la 13:00–14:00.":lang==="EN"?"Departure from Chișinău in two cars. On day one, arrival in the Yaremche area is expected around 13:00–14:00.":"Выезд из Кишинёва на двух автомобилях. В первый день прибытие в район Яремче ожидается примерно в 13:00–14:00."}</p><hr><h3>🚗 ${lang==="RO"?"Întoarcere spre Chișinău":"Return to Chișinău"}</h3><div class="flight-time">09:30</div><p>${lang==="RO"?"Mic dejun la vilă la 08:00, apoi plecare spre Chișinău la 09:30.":lang==="EN"?"Breakfast at the villa at 08:00, then departure for Chișinău at 09:30.":"Завтрак на вилле в 08:00, затем выезд в Кишинёв в 09:30."}</p></div></section>`:`<section class="detail-section"><h2>${t().flights}</h2><div class="info-card"><span class="status">${t().pending}</span><h3>✈ ${t().out}</h3><div class="flight-time">— — : — —</div><p>${t().flightInfo}</p><hr><span class="status">${t().pending}</span><h3>✈ ${t().back}</h3><div class="flight-time">— — : — —</div><p>${t().returnInfo}</p></div></section>`;
 d.innerHTML=`<p class="detail-country">${x.country[lang]} / ${x.duration[lang]}</p><h1 class="detail-title">${x.name[lang]}</h1><p class="detail-date">${tripDateMarkup(x.date)}</p><p class="detail-price">${money(x.price)}</p><p class="detail-description">${x.desc[lang]}</p><img class="detail-hero" src="${x.detailImage||x.image}" alt="${x.name[lang]}">
 <section class="detail-section"><p class="eyebrow">BOOKING TRANSPARENCY</p><h2>${t().group}</h2><div class="group-stats"><div><div class="stat-number">${isBukovel?adminData.confirmed:0}</div><div class="stat-label">${t().confirmed}</div></div><div><div class="stat-number">${isBukovel?adminData.capacity:20}</div><div class="stat-label">${t().capacity}</div></div><div><div class="stat-number">${isBukovel?Math.max(0,adminData.capacity-adminData.confirmed):20}</div><div class="stat-label">${t().seats}</div></div></div><p class="transparency-note">${t().note}</p><button class="pill-button primary full" id="detailBook">${t().book}</button><a class="pill-button full detail-telegram-button" href="https://t.me/cotovici" target="_blank" rel="noopener noreferrer">${t().contactTelegram}</a></section>
 <section class="detail-section trip-gallery-section"><h2>${t().gallery}</h2><div class="trip-photo-rail">${x.gallery.map((src,i)=>`<img src="${src}" alt="${x.name[lang]} — ${i+1}" loading="lazy">`).join("")}</div><p class="gallery-count">${x.gallery.length} ${lang==="EN"?"PHOTOS":lang==="RU"?"ФОТОГРАФИЙ":"FOTOGRAFII"} · ${lang==="EN"?"SWIPE TO EXPLORE":lang==="RU"?"ЛИСТАЙТЕ":"GLISEAZĂ PENTRU A VEDEA"}</p></section>
 <section class="detail-section"><h2>${t().schedule}</h2>${scheduleMarkup}</section>${photoSection}${includedSection}${travelSection}
 ${isBukovel?"":`<section class="detail-section"><h2>${t().docs}</h2><div class="info-card"><span class="status">${t().verify}</span><p>${t().visaInfo}</p></div></section>`}<button class="pill-button primary full" id="detailBookBottom">${t().book}</button><a class="pill-button full detail-telegram-button" href="https://t.me/cotovici" target="_blank" rel="noopener noreferrer">${t().contactTelegram}</a>`;
 $("#detailBook").addEventListener("click",openBooking);$("#detailBookBottom").addEventListener("click",openBooking);
}

function showPage(name){
 ["home","detail","booking","about","contact"].forEach(p=>$("#"+p+"Page").hidden=p!==name);
 document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",(name==="home"&&b.dataset.page==="home")||(name===b.dataset.page)));
 window.scrollTo({top:0,behavior:"smooth"});
}
function openTrip(id){selectedTrip=id;renderDetail();showPage("detail")}
function openBooking(){updateBookingSummary();$("#bookingFeedback").hidden=true;const strip=$("#bookingPhotoStrip"),x=getTrip();if(strip){if(x.id==="bukovel"){strip.innerHTML=x.cardPhotos.slice(0,3).map((src,i)=>`<img src="${src}" alt="Bukovel ${i+1}">`).join("");strip.hidden=false;}else{strip.hidden=true;strip.innerHTML="";}}showPage("booking")}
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

 const citizenshipNames={
  md:"Republica Moldova",
  ro:"România",
  other:"Altă cetățenie"
 };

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
 const email=$("#adminEmail").value.trim().toLowerCase(),password=$("#adminPassword").value;
 if(email!==ADMIN_EMAIL){$("#adminFeedback").textContent="Acces permis doar administratorului.";return;}
 const {error}=await sb.auth.signInWithPassword({email,password});
 if(error){$("#adminFeedback").textContent="Autentificare nereușită. Verifică datele contului.";return;}
 $("#adminFeedback").textContent="Autentificare reușită.";await checkAdminSession();
});
$("#adminLogout").addEventListener("click",async()=>{await sb.auth.signOut();adminSession=null;showAdminState(false);$("#adminFeedback").textContent="Ai ieșit din cont.";});
$("#saveAdmin").addEventListener("click",async()=>{
 if(!adminSession||adminSession.user.email!==ADMIN_EMAIL){$("#adminFeedback").textContent="Autentifică-te pentru a salva.";return;}
 const next={trip_id:"bukovel",confirmed:Math.max(0,Number($("#adminConfirmed").value)||0),capacity:Math.max(1,Number($("#adminCapacity").value)||1),price:Math.max(0,Number($("#adminPrice").value)||0),advance:Math.max(0,Number($("#adminAdvance").value)||0),updated_at:new Date().toISOString()};
 const {error}=await sb.from("trip_settings").upsert(next,{onConflict:"trip_id"});
 if(error){console.error(error);$("#adminFeedback").textContent="Salvarea a eșuat. Verifică configurarea bazei de date.";return;}
 adminData={confirmed:next.confirmed,capacity:next.capacity,price:next.price,advance:next.advance};
 const trip=trips.find(x=>x.id==="bukovel");trip.price=next.price;trip.advance=next.advance;
 $("#adminFeedback").textContent="Modificările au fost salvate permanent.";renderCards();if(!$("#detailPage").hidden)renderDetail();
});
sb.auth.onAuthStateChange((_event,session)=>{adminSession=session;showAdminState(!!session&&session.user.email===ADMIN_EMAIL);});

buildMonthOptions();
setLanguage("RO");
renderCards();
renderStaticPage("about");
renderStaticPage("contact");
loadPersistentSettings();
checkAdminSession();
