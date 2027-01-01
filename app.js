const trips = [
 {id:"bukovel",month:0,tourists:11,tourLeader:true,name:{RO:"Bukovel",EN:"Bukovel",RU:"Буковель"},country:{RO:"UCRAINA",EN:"UKRAINE",RU:"УКРАИНА"},date:"27–31.01.2027",duration:{RO:"5 ZILE",EN:"5 DAYS",RU:"5 ДНЕЙ"},price:450,advance:100,desc:{RO:"Cinci zile de iarnă în Carpați, cu trei zile pe pârtie, cazare la vilă și relaxare la spa.",EN:"Five winter days in the Carpathians, with three days on the slopes, villa accommodation and spa time.",RU:"Пять зимних дней в Карпатах: три дня на склонах, проживание на вилле и отдых в спа."},image:"assets/bukovel-pexels-01.webp",detailImage:"assets/bukovel-pexels-02.webp",gallery:["assets/bukovel-pexels-01.webp","assets/bukovel-pexels-02.webp","assets/bukovel-pexels-03.webp","assets/bukovel-pexels-04.webp","assets/bukovel-pexels-05.webp","assets/bukovel-pexels-06.webp","assets/bukovel-pexels-07.webp"],cardPhotos:["assets/bukovel-pexels-01.webp","assets/bukovel-pexels-02.webp","assets/bukovel-pexels-03.webp","assets/bukovel-pexels-04.webp","assets/bukovel-pexels-05.webp","assets/bukovel-pexels-06.webp","assets/bukovel-pexels-07.webp"],accommodationPhotos:["assets/bukovel-villa-exterior.webp","assets/bukovel-villa-balcony.webp","assets/bukovel-bedroom-double.webp","assets/bukovel-bedroom-twin.webp","assets/bukovel-bathroom.webp"],schedule:[{RO:"Plecare din Chișinău la 04:30. Sosire în zona Iaremce între 13:00 și 14:00, pauză de masă și plimbare. Continuăm spre cazare.",EN:"Departure from Chișinău at 04:30. Arrival in the Yaremche area between 13:00 and 14:00, lunch break and a walk. Continue to the accommodation.",RU:"Выезд из Кишинёва в 04:30. Прибытие в район Яремче между 13:00 и 14:00, обед и прогулка. Затем переезд к месту проживания."},{RO:"Zi de schi: plecare spre pârtie la 09:00. Schi și timp liber până aproximativ la 16:00–17:00.",EN:"Ski day: departure for the slopes at 09:00. Skiing and free time until approximately 16:00–17:00.",RU:"День катания: выезд к склонам в 09:00. Катание и свободное время примерно до 16:00–17:00."},{RO:"Zi de schi și relaxare: pârtie de la 09:00 până spre 16:00–17:00. În program: VODA Club (spa și saună) sau Mavka Aquapark.",EN:"Ski and relaxation day: slopes from 09:00 until around 16:00–17:00. Planned: VODA Club (spa and sauna) or Mavka Aquapark.",RU:"Катание и отдых: склоны с 09:00 примерно до 16:00–17:00. По программе — VODA Club (спа и сауна) или Mavka Aquapark."},{RO:"A treia zi de schi: plecare la 09:00, pârtie până aproximativ la 16:00–17:00.",EN:"Third ski day: departure at 09:00, slopes until approximately 16:00–17:00.",RU:"Третий день катания: выезд в 09:00, катание примерно до 16:00–17:00."},{RO:"Mic dejun la vilă la 08:00. Plecare spre Chișinău la 09:30.",EN:"Breakfast at the villa at 08:00. Departure for Chișinău at 09:30.",RU:"Завтрак на вилле в 08:00. Выезд в Кишинёв в 09:30."}],included:{RO:["Cazare la vilă","Transport dus–întors cu două mașini, combustibil și parcări incluse","Mic dejun la vilă","Intrare la VODA Club sau Mavka Aquapark"],EN:["Villa accommodation","Round-trip transport in two cars, including fuel and parking","Breakfast at the villa","Entry to VODA Club or Mavka Aquapark"],RU:["Проживание на вилле","Транспорт туда и обратно на двух автомобилях, включая топливо и парковки","Завтрак на вилле","Вход в VODA Club или Mavka Aquapark"]},excluded:{RO:["Skipass și închirierea echipamentului de schi — aproximativ 200 € pentru 3 zile (costul trebuie confirmat în funcție de opțiune)","Intrarea la Hutsul Land (parc etnografic cu mini-zoo) — aproximativ 8 €","Mesele care nu sunt menționate ca incluse și cheltuielile personale"],EN:["Ski pass and ski equipment rental — approximately €200 for 3 days (final cost depends on the selected option)","Entry to Hutsul Land (ethnographic park with a mini-zoo) — approximately €8","Meals not listed as included and personal expenses"],RU:["Ски-пасс и аренда горнолыжного снаряжения — около 200 € за 3 дня (итоговая стоимость зависит от выбранного варианта)","Вход в Hutsul Land (этнографический парк с мини-зоопарком) — около 8 €","Питание, не указанное среди включённых услуг, и личные расходы"]},accommodation:{RO:["Vilă tip cottage, într-un complex montan","3 dormitoare","Capacitate: 6 adulți și 2 copii","Suprafață: 96 m²","Living cu bucătărie","2 băi","2 terase","Wi-Fi și televizor","Bucătărie utilată: plită, mini-frigider, mașină de spălat vase, cuptor cu microunde, fierbător și veselă","Uscător de păr, cosmetice, prosoape, dulapuri și seif"],EN:["Cottage-style villa in a mountain complex","3 bedrooms","Capacity: 6 adults and 2 children","Area: 96 m²","Living room with kitchen","2 bathrooms","2 terraces","Wi-Fi and TV","Equipped kitchen: hob, mini-fridge, dishwasher, microwave, kettle and tableware","Hair dryer, toiletries, towels, wardrobes and safe"],RU:["Вилла-коттедж в горном комплексе","3 спальни","Вместимость: 6 взрослых и 2 детей","Площадь: 96 м²","Гостиная с кухней","2 ванные комнаты","2 террасы","Wi-Fi и телевизор","Оборудованная кухня: варочная панель, мини-холодильник, посудомоечная машина, микроволновка, чайник и посуда","Фен, косметические принадлежности, полотенца, шкафы и сейф"]}},

 {id:"andorra",month:1,name:{RO:"Andorra",EN:"Andorra",RU:"Андорра"},country:{RO:"ANDORRA",EN:"ANDORRA",RU:"АНДОРРА"},date:"1–5.02.2027",duration:{RO:"5 ZILE / 4 NOPȚI",EN:"5 DAYS / 4 NIGHTS",RU:"5 ДНЕЙ / 4 НОЧИ"},price:900,advance:300,tourists:10,desc:{RO:"Ski trip în inima Pirineilor, cu zbor dus-întors, transferuri de la aeroport și o seară la Spa Caldea.",EN:"A ski escape in the heart of the Pyrenees, including return flights, airport transfers and an evening at Caldea Spa.",RU:"Лыжное путешествие в сердце Пиренеев: перелёт туда-обратно, трансферы из аэропорта и вечер в Caldea Spa."},image:"assets/andorra-ski-panorama.webp",detailImage:"assets/andorra-ski-panorama.webp",gallery:["assets/andorra-ski-village.webp","assets/andorra-ski-lift.webp","assets/andorra-ski-slope.webp","assets/andorra-ski-snowboard.webp","assets/andorra-ski-cafe.webp","assets/andorra-pas-de-la-casa-street.webp"],accommodationImages:["assets/andorra-apartment-living.webp","assets/andorra-hotel-double-room.webp","assets/andorra-hotel-bedroom.webp","assets/andorra-hotel-bathroom.webp","assets/andorra-hotel-lounge.webp","assets/andorra-hotel-reception.webp","assets/andorra-hotel-room.webp"]},

 {
  id:"morocco",
  month:1,
  name:{RO:"Maroc",EN:"Morocco",RU:"Марокко"},
  country:{RO:"MAROC",EN:"MOROCCO",RU:"МАРОККО"},
  date:"10–16.02.2027",
  duration:{RO:"7 ZILE",EN:"7 DAYS",RU:"7 ДНЕЙ"},
  price:900,
  advance:450,
  tourists:9,
  tourLeader:true,
  priceAfter:1000,
  priceBeforeDate:"2027-01-26",
  desc:{
   RO:"O experiență de 7 zile în Maroc: descoperim Marrakech, cascade spectaculoase, oceanul din Taghazout și deșertul Agafay, cu zbor cu balonul cu aer cald.",
   EN:"A 7-day Moroccan experience: discover Marrakech, spectacular waterfalls, the ocean in Taghazout and the Agafay Desert, including a hot-air balloon flight.",
   RU:"7 дней в Марокко: знакомство с Марракешем, впечатляющими водопадами, океаном в Тагазуте и пустыней Агафай, включая полёт на воздушном шаре."
  },
  image:"assets/morocco-marrakech-01.webp",
  detailImage:"assets/morocco-marrakech-01.webp",
  cardPhotos:[
   "assets/morocco-marrakech-01.webp",
   "assets/morocco-medina-01.webp",
   "assets/morocco-medina-02.webp",
   "assets/morocco-berber-01.webp",
   "assets/morocco-agafay-01.webp",
   "assets/morocco-food-01.webp"
  ],
  gallery:[
   "assets/morocco-medina-01.webp",
   "assets/morocco-medina-02.webp",
   "assets/morocco-berber-01.webp",
   "assets/morocco-marrakech-01.webp",
   "assets/morocco-food-01.webp",
   "assets/morocco-room-extra.webp"
  ],
  riadImages:[
   "assets/morocco-riad-01.webp",
   "assets/morocco-riad-02.webp",
   "assets/morocco-riad-03.webp",
   "assets/morocco-riad-04.webp",
   "assets/morocco-riad-05.webp"
  ],
  campImages:[
   "assets/morocco-agafay-01.webp",
   "assets/morocco-agafay-02.webp",
   "assets/morocco-agafay-03.webp",
   "assets/morocco-agafay-04.webp",
   "assets/morocco-agafay-05.webp",
   "assets/morocco-agafay-06.webp"
  ],
  extraAccommodationImage:"assets/morocco-room-extra.webp",
  schedule:[
   {
    RO:"Zbor din Chișinău cu escală la București, apoi zbor spre Marrakech. După aterizare, transfer și cazare la riad. Seara luăm cina în oraș și descoperim puțin din atmosfera Marrakechului de noapte. Mesele sunt pe cont propriu.",
    EN:"Flight from Chișinău via Bucharest to Marrakech. After landing, transfer and check-in at the riad. In the evening, we have dinner in the city and get our first taste of Marrakech at night. Meals are at your own expense.",
    RU:"Перелёт из Кишинёва через Бухарест в Марракеш. После прилёта — трансфер и заселение в риад. Вечером ужинаем в городе и знакомимся с ночной атмосферой Марракеша. Питание оплачивается самостоятельно."
   },
   {
    RO:"O zi liniștită de explorare a Marrakechului. Descoperim cultura locală, piețele tradiționale, străzile colorate și celebrul Jardin Majorelle, precum și alte locuri reprezentative ale orașului.",
    EN:"A relaxed day exploring Marrakech. Discover the local culture, traditional markets, colorful streets, the famous Jardin Majorelle and other highlights of the city.",
    RU:"Спокойный день знакомства с Марракешем. Откроем для себя местную культуру, традиционные рынки, красочные улицы, знаменитый Jardin Majorelle и другие интересные места города."
   },
   {
    RO:"Excursie de o zi întreagă la Cascadele Ouzoud — una dintre cele mai spectaculoase atracții naturale ale Marocului. Seara revenim în Marrakech și luăm cina în oraș.",
    EN:"A full-day excursion to the Ouzoud Waterfalls, one of Morocco's most spectacular natural attractions. In the evening, we return to Marrakech for dinner in the city.",
    RU:"Экскурсия на целый день к водопадам Узуд — одной из самых впечатляющих природных достопримечательностей Марокко. Вечером возвращаемся в Марракеш и ужинаем в городе."
   },
   {
    RO:"Pornim spre Taghazout, un oraș de coastă cunoscut pentru ocean, plaje și atmosfera de surfing. Ne bucurăm de timp liber la ocean, apoi revenim seara în Marrakech.",
    EN:"We head to Taghazout, a coastal town known for its ocean, beaches and surf atmosphere. Enjoy some free time by the ocean before returning to Marrakech in the evening.",
    RU:"Отправляемся в Тагазут — прибрежный город, известный океаном, пляжами и атмосферой сёрфинга. Отдыхаем у океана, а вечером возвращаемся в Марракеш."
   },
   {
    RO:"Dimineața devreme, aproximativ între 05:00 și 06:00, avem parte de zborul cu balonul cu aer cald. În jurul orelor 12:00–13:00 pornim spre deșertul Agafay, unde vom petrece o noapte în corturile Luxury Camp Kalyptos.",
    EN:"Early in the morning, around 05:00–06:00, enjoy a hot-air balloon flight. Around 12:00–13:00, we head to the Agafay Desert, where we spend one night in the tents at Luxury Camp Kalyptos.",
    RU:"Рано утром, примерно с 05:00 до 06:00, нас ждёт полёт на воздушном шаре. Около 12:00–13:00 отправляемся в пустыню Агафай, где проведём одну ночь в шатрах Luxury Camp Kalyptos."
   },
   {
    RO:"După întoarcerea din Agafay, avem o zi liberă. La alegere, participanții pot merge împreună cu ghidul într-o excursie opțională la Casablanca sau pot rămâne în Marrakech pentru plimbări, explorarea orașului și cumpărături de suveniruri.",
    EN:"After returning from Agafay, enjoy a free day. Participants can choose an optional guided excursion to Casablanca or stay in Marrakech for walks, sightseeing and souvenir shopping.",
    RU:"После возвращения из Агафая — свободный день. По желанию участники могут отправиться с гидом на дополнительную экскурсию в Касабланку или остаться в Марракеше, прогуляться по городу и купить сувениры."
   },
   {
    RO:"Zbor de întoarcere spre Chișinău, cu escale la Milano. Sosirea în Milano este pe aeroportul Bergamo, iar zborul spre Chișinău pleacă de pe aeroportul Malpensa.",
    EN:"Return flight to Chișinău via Milan. Arrival in Milan is at Bergamo Airport, while the flight to Chișinău departs from Malpensa Airport.",
    RU:"Обратный перелёт в Кишинёв через Милан. Прилёт в Милан осуществляется в аэропорт Бергамо, а рейс в Кишинёв отправляется из аэропорта Мальпенса."
   }
  ]
 },

 {
  "id": "tenerife",
  "month": 2,
  "tourists": 9,
  "tourLeader": true,
  "name": {
    "RO": "Tenerife",
    "EN": "Tenerife",
    "RU": "Тенерифе"
  },
  "country": {
    "RO": "SPANIA · INSULELE CANARE",
    "EN": "SPAIN · CANARY ISLANDS",
    "RU": "ИСПАНИЯ · КАНАРСКИЕ ОСТРОВА"
  },
  "date": "2–9.03.2027",
  "duration": {
    "RO": "8 ZILE / 7 NOPȚI",
    "EN": "8 DAYS / 7 NIGHTS",
    "RU": "8 ДНЕЙ / 7 НОЧЕЙ"
  },
  "price": 1200,
  "advance": 600,
  "priceAfter": 1350,
  "priceBeforeDate": "2027-02-21",
  "desc": {
    "RO": "Opt zile între Atlantic și peisaje vulcanice: scufundări, surf, drumeții, o croazieră la apus și două cazări în sudul și nordul insulei.",
    "EN": "Eight days between the Atlantic and volcanic landscapes: scuba diving, surfing, hiking, a sunset cruise and two stays in the south and north of the island.",
    "RU": "Восемь дней среди атлантических волн и вулканических пейзажей: дайвинг, сёрфинг, походы, морская прогулка на закате и проживание на юге и севере острова."
  },
  "image": "assets/pexels-nelia-lupa-2162787021-39794381.webp",
  "detailImage": "assets/pexels-nelia-lupa-2162787021-39794381.webp",
  "cardPhotos": [
    "assets/pexels-nelia-lupa-2162787021-39794381.webp",
    "assets/pexels-freestockpro-33134150.webp",
    "assets/pexels-freestockpro-14018900.webp",
    "assets/pexels-antonina-ross-807842982-22884616.webp",
    "assets/pexels-andrea-imre-151632551-10550309.webp",
    "assets/pexels-jorge-acre-239933086-13349884.webp",
    "assets/pexels-freestockpro-19855299.webp",
    "assets/tenerife-villa-exterior.webp",
    "assets/tenerife-villa-pool.webp",
    "assets/tenerife-hotel-pool.webp"
  ],
  "villaImages": [
    "assets/tenerife-villa-exterior.webp",
    "assets/tenerife-villa-pool.webp",
    "assets/tenerife-villa-terrace.webp",
    "assets/tenerife-villa-twin.webp",
    "assets/tenerife-villa-bedroom.webp",
    "assets/tenerife-villa-bathroom.webp"
  ],
  "hotelImages": [
    "assets/tenerife-hotel-pool.webp",
    "assets/tenerife-hotel-bedroom.webp",
    "assets/tenerife-hotel-living.webp",
    "assets/tenerife-hotel-bathroom.webp"
  ],
  "schedule": [
    {
      "RO": "Aterizăm la Tenerife Nord la 14:45. Preluăm cele două mașini, ne îndreptăm spre sudul insulei, ne cazăm și ne bucurăm de o seară de relaxare.",
      "EN": "We land at Tenerife North at 14:45, collect our two cars, head south, check in and enjoy a relaxed evening.",
      "RU": "Прилетаем в аэропорт Тенерифе-Северный в 14:45, забираем два автомобиля, отправляемся на юг острова, заселяемся и отдыхаем."
    },
    {
      "RO": "Descoperim lumea subacvatică a Atlanticului printr-o sesiune de scuba diving. Continuăm cu relaxare la Playa del Duque și timp liber în Costa Adeje.",
      "EN": "Discover the Atlantic underwater on a scuba diving session, followed by relaxation at Playa del Duque and free time in Costa Adeje.",
      "RU": "Знакомимся с подводным миром Атлантики во время дайвинга, затем отдыхаем на пляже Playa del Duque и проводим свободное время в Коста-Адехе."
    },
    {
      "RO": "Participăm la o lecție de surf, petrecem timp la Playa de las Américas și vizităm castelul San Miguel.",
      "EN": "Take a surfing lesson, spend time at Playa de las Américas and visit San Miguel Castle.",
      "RU": "Урок сёрфинга, отдых на Playa de las Américas и посещение замка Сан-Мигель."
    },
    {
      "RO": "Explorăm Masca și stâncile Los Gigantes. La 16:00 pornim în Sunset Boat Trip, apoi continuăm spre cazarea din nordul insulei.",
      "EN": "Explore Masca and the cliffs of Los Gigantes. At 16:00 we set off on a sunset boat trip, then continue to our accommodation in the north.",
      "RU": "Исследуем Маску и скалы Лос-Гигантес. В 16:00 отправляемся на морскую прогулку на закате, затем переезжаем к месту проживания на севере острова."
    },
    {
      "RO": "Drumeție prin peisajul vulcanic Chinyero, urmată de o vizită în Garachico și timp la piscinele naturale, în funcție de condițiile oceanului.",
      "EN": "Hike through the volcanic landscape of Chinyero, then visit Garachico and its natural pools, subject to ocean conditions.",
      "RU": "Поход по вулканическим пейзажам Чиньеро, посещение Гарачико и природных бассейнов, если позволяют условия океана."
    },
    {
      "RO": "Descoperim peisajele vulcanului Teide, formațiunile stâncoase Roques de García și zona Minas de San José.",
      "EN": "Discover the volcanic landscapes of Teide, the Roques de García rock formations and Minas de San José.",
      "RU": "Знакомимся с вулканическими пейзажами Тейде, скальными образованиями Рокес-де-Гарсия и местностью Минас-де-Сан-Хосе."
    },
    {
      "RO": "Vizităm o fermă de avocado și facem o drumeție în Anaga. Programul rămâne orientativ, în funcție de locația fermei.",
      "EN": "Visit an avocado farm and hike in Anaga. The programme remains flexible depending on the farm location.",
      "RU": "Посещаем ферму авокадо и отправляемся в поход по Анаге. Программа ориентировочная и зависит от расположения фермы."
    },
    {
      "RO": "Ne îndreptăm spre aeroportul Tenerife Sud, predăm mașinile și decolăm la 10:50 spre Roma. Sosim la Chișinău la 22:35.",
      "EN": "Head to Tenerife South Airport, return the cars and depart at 10:50 for Rome. Arrival in Chișinău at 22:35.",
      "RU": "Отправляемся в аэропорт Тенерифе-Южный, сдаём автомобили и вылетаем в Рим в 10:50. Прибытие в Кишинёв в 22:35."
    }
  ],
  "dayTitles": {
    "RO": [
      "Sosire și relaxare",
      "Scufundări și Costa Adeje",
      "Surf și San Miguel Castle",
      "Masca, Los Gigantes și croazieră la apus",
      "Chinyero și Garachico",
      "Vulcanul Teide",
      "Ferma de avocado și Anaga",
      "Întoarcere acasă"
    ],
    "EN": [
      "Arrival and relaxation",
      "Scuba diving and Costa Adeje",
      "Surfing and San Miguel Castle",
      "Masca, Los Gigantes and sunset cruise",
      "Chinyero and Garachico",
      "Teide volcano",
      "Avocado farm and Anaga",
      "Return home"
    ],
    "RU": [
      "Прилёт и отдых",
      "Дайвинг и Коста-Адехе",
      "Сёрфинг и замок Сан-Мигель",
      "Маска, Лос-Гигантес и прогулка на закате",
      "Чиньеро и Гарачико",
      "Вулкан Тейде",
      "Ферма авокадо и Анага",
      "Возвращение домой"
    ]
  },
  "included": {
    "RO": [
      "Zboruri dus-întors din Chișinău",
      "7 nopți de cazare: vilă și hotel",
      "Transport conform programului cu două mașini, inclusiv combustibil",
      "Croazieră la apus (Sunset Boat Trip)",
      "Vizită la ferma de avocado",
      "Scuba diving",
      "Lecție de surf",
      "Vizită la San Miguel Castle",
      "Însoțire de către tur-lider"
    ],
    "EN": [
      "Return flights from Chișinău",
      "7 nights of accommodation: villa and hotel",
      "Transport throughout the itinerary in two cars, including fuel",
      "Sunset boat trip",
      "Avocado farm visit",
      "Scuba diving",
      "Surfing lesson",
      "Visit to San Miguel Castle",
      "Tour leader throughout the trip"
    ],
    "RU": [
      "Перелёты из Кишинёва и обратно",
      "7 ночей проживания: вилла и отель",
      "Транспорт по программе на двух автомобилях, включая топливо",
      "Морская прогулка на закате",
      "Посещение фермы авокадо",
      "Дайвинг",
      "Урок сёрфинга",
      "Посещение замка Сан-Мигель",
      "Сопровождение тур-лидера"
    ]
  },
  "villaFacts": {
    "RO": [
      "3 nopți · 2–5 martie",
      "Vilă în sudul insulei",
      "Piscină exterioară și terasă",
      "Dormitoare cu paturi de două persoane sau separate"
    ],
    "EN": [
      "3 nights · 2–5 March",
      "Villa in the south of the island",
      "Outdoor pool and terrace",
      "Bedrooms with double or twin beds"
    ],
    "RU": [
      "3 ночи · 2–5 марта",
      "Вилла на юге острова",
      "Открытый бассейн и терраса",
      "Спальни с двуспальными или раздельными кроватями"
    ]
  },
  "hotelFacts": {
    "RO": [
      "4 nopți · 5–9 martie",
      "Hotel în Santa Cruz de Tenerife, capitala insulei",
      "Piscină și terasă cu vedere spre ocean",
      "Spații luminoase, dormitoare și zonă de living"
    ],
    "EN": [
      "4 nights · 5–9 March",
      "Hotel in Santa Cruz de Tenerife, the island’s capital",
      "Pool and terrace overlooking the ocean",
      "Bright interiors, bedrooms and living area"
    ],
    "RU": [
      "4 ночи · 5–9 марта",
      "Отель в Санта-Крус-де-Тенерифе, столице острова",
      "Бассейн и терраса с видом на океан",
      "Светлые интерьеры, спальни и гостиная"
    ]
  }
},
 {id:"dolomiti",month:9,tourists:null,name:{RO:"Dolomiți",EN:"Dolomites",RU:"Доломиты"},country:{RO:"ITALIA",EN:"ITALY",RU:"ИТАЛИЯ"},date:"09–13.10.2027",duration:{RO:"5 ZILE",EN:"5 DAYS",RU:"5 ДНЕЙ"},price:570,advance:190,desc:{RO:"Munți spectaculoși, trasee panoramice și sate alpine.",EN:"Spectacular mountains, panoramic trails and alpine villages.",RU:"Величественные горы, панорамные маршруты и альпийские деревни."},image:"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85"]}
];


// Morocco price: 900 € until 25 January 2027; 1,000 € from 26 January 2027.
{
 const moroccoTrip=trips.find(trip=>trip.id==="morocco");
 if(moroccoTrip){
  const priceChangeDate=new Date(2027,0,26,0,0,0,0);
  if(new Date()>=priceChangeDate)moroccoTrip.price=moroccoTrip.priceAfter;
 }
}

// Tenerife: €1,200 through 20 February 2027; €1,350 from 21 February (Chișinău time).
{
 const tenerifeTrip=trips.find(trip=>trip.id==="tenerife");
 if(tenerifeTrip){
  const priceChangeDate=new Date(tenerifeTrip.priceBeforeDate+"T00:00:00+02:00");
  if(new Date()>=priceChangeDate)tenerifeTrip.price=tenerifeTrip.priceAfter;
 }
}

const months={RO:["Ianuarie","Februarie","Martie","Aprilie","Mai","Iunie","Iulie","August","Septembrie","Octombrie","Noiembrie","Decembrie"],EN:["January","February","March","April","May","June","July","August","September","October","November","December"],RU:["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"]};

const dict={
RO:{navHome:"ACASĂ",navTrips:"CĂLĂTORII",navAbout:"DESPRE",navContact:"CONTACT",future:"EXPERIENȚE VIITOARE",hero:"Găsește următoarea călătorie.",heroSub:"Alege luna sau explorează toate călătoriile disponibile.",monthLabel:"Selectează luna",allTrips:"Toate călătoriile",availableTrips:"Călătorii disponibile",reserve:"REZERVARE",advanceShort:"Avans",seeAll:"VEZI TOATE CĂLĂTORIILE ↗",empty:"Nu sunt călătorii disponibile în această lună.",aboutTitle:"Mai mult decât o călătorie.",aboutText:"Experiențe create pentru oameni care vor să descopere locuri, să cunoască oameni și să adune amintiri autentice.",readAbout:"DESPRE NOI ↗",bookingTitle:"Solicită rezervarea",backTrip:"ÎNAPOI LA CĂLĂTORIE",fullName:"Nume și prenume",phone:"Telefon / WhatsApp",people:"Număr de persoane",citizenship:"Cetățenie / pașaport",otherCitizenship:"Altă cetățenie",message:"Mesaj pentru organizator",paymentMethod:"Metoda de plată",cash:"Cash",bank:"Transfer bancar",paymentSummary:"REZUMATUL PLĂȚII",totalPerPerson:"Preț total / persoană",depositDue:"Avans de achitat",balanceDue:"Rest de plată",depositNote:"Avansul se achită după confirmarea rezervării. Organizatorul va transmite instrucțiunile de plată.",sendRequest:"TRIMITE SOLICITAREA ↗",demoNotice:"Machetă demonstrativă: rezervările și plățile nu sunt reale.",contactTitle:"Hai să planificăm următoarea experiență.",contactNote:"Datele oficiale de contact vor fi adăugate înainte de lansare. Sunt posibile și întâlniri în persoană.",price:"Preț (€)",advance:"Avans (€)",group:"Informații despre grup",gallery:"Galerie foto",schedule:"Program pe zile",accom:"Cazare",included:"Ce este inclus",excluded:"Ce nu este inclus",flights:"Informații despre zboruri",out:"Zbor dus",back:"Zbor retur",pending:"De confirmat",docs:"Viză și documente de călătorie",verify:"Verificare necesară",book:"SOLICITĂ REZERVAREA ↗",day:["Sosire și cazare","Activități și experiențe","Mic dejun și întoarcere"],requestDemo:"Aceasta este o demonstrație. Solicitarea nu a fost transmisă.",flightInfo:"Aeroport de plecare → Aeroport de sosire. Companie, număr zbor, terminal și bagaje: de confirmat.",returnInfo:"Detaliile zborului retur vor fi confirmate.",visaInfo:"Cerințele depind de cetățenie și pașaport. Verifică viza, tranzitul, valabilitatea pașaportului și asigurarea din surse oficiale.",accomInfo:"Numele unității, adresa, tipul camerei și facilitățile vor fi publicate după confirmarea furnizorului.",includedInfo:"Serviciile incluse vor fi completate și confirmate înainte de publicarea ofertei.",excludedInfo:"Serviciile neincluse și cheltuielile personale vor fi precizate în oferta finală.",detailPending:"Programul și orele exacte vor fi confirmate de organizator."},
EN:{navHome:"HOME",navTrips:"TRIPS",navAbout:"ABOUT",navContact:"CONTACT",future:"UPCOMING EXPERIENCES",hero:"Find your next journey.",heroSub:"Choose a month or explore all available trips.",monthLabel:"Select a month",allTrips:"All trips",availableTrips:"Available trips",reserve:"BOOK",advanceShort:"Deposit",seeAll:"VIEW ALL TRIPS ↗",empty:"There are no trips available this month.",aboutTitle:"More than a trip.",aboutText:"Experiences for people who want to discover places, meet people and collect authentic memories.",readAbout:"ABOUT US ↗",bookingTitle:"Request a booking",backTrip:"BACK TO TRIP",fullName:"Full name",phone:"Phone / WhatsApp",people:"Number of people",citizenship:"Citizenship / passport",otherCitizenship:"Other citizenship",message:"Message to the organizer",paymentMethod:"Payment method",cash:"Cash",bank:"Bank transfer",paymentSummary:"PAYMENT SUMMARY",totalPerPerson:"Total price / person",depositDue:"Deposit due",balanceDue:"Remaining balance",depositNote:"The deposit is paid after booking confirmation. The organizer will send payment instructions.",sendRequest:"SEND REQUEST ↗",demoNotice:"Demo only: bookings and payments are not real.",contactTitle:"Let's plan the next experience.",contactNote:"Official contact details will be added before launch. In-person meetings are also possible.",price:"Price (€)",advance:"Deposit (€)",group:"Group information",gallery:"Photo gallery",schedule:"Day-by-day itinerary",accom:"Accommodation",included:"What's included",excluded:"What's not included",flights:"Flight information",out:"Outbound flight",back:"Return flight",pending:"To be confirmed",docs:"Visa & travel documents",verify:"Verification required",book:"REQUEST BOOKING ↗",day:["Arrival and check-in","Activities and experiences","Breakfast and return"],requestDemo:"This is a demo. Your request was not submitted.",flightInfo:"Departure airport → Arrival airport. Airline, flight number, terminal and baggage: to be confirmed.",returnInfo:"Return flight details will be confirmed.",visaInfo:"Requirements depend on citizenship and passport. Verify visa, transit, passport validity and insurance through official sources.",accomInfo:"Accommodation name, address, room type and facilities will be published after supplier confirmation.",includedInfo:"Included services will be confirmed before the offer is published.",excludedInfo:"Excluded services and personal expenses will be listed in the final offer.",detailPending:"The detailed schedule and exact times will be confirmed by the organizer."},
RU:{navHome:"ГЛАВНАЯ",navTrips:"ПОЕЗДКИ",navAbout:"О НАС",navContact:"КОНТАКТЫ",future:"БУДУЩИЕ ПУТЕШЕСТВИЯ",hero:"Найди своё следующее путешествие.",heroSub:"Выбери месяц или посмотри все доступные поездки.",monthLabel:"Выбрать месяц",allTrips:"Все путешествия",availableTrips:"Доступные путешествия",reserve:"БРОНИРОВАНИЕ",advanceShort:"Аванс",seeAll:"СМОТРЕТЬ ВСЕ ПОЕЗДКИ ↗",empty:"В этом месяце поездок нет.",aboutTitle:"Больше, чем путешествие.",aboutText:"Впечатления для тех, кто хочет открывать новые места, знакомиться и создавать настоящие воспоминания.",readAbout:"О НАС ↗",bookingTitle:"Запросить бронирование",backTrip:"НАЗАД К ПОЕЗДКЕ",fullName:"Имя и фамилия",phone:"Телефон / WhatsApp",people:"Количество человек",citizenship:"Гражданство / паспорт",otherCitizenship:"Другое гражданство",message:"Сообщение организатору",paymentMethod:"Способ оплаты",cash:"Наличные",bank:"Банковский перевод",paymentSummary:"ИТОГО К ОПЛАТЕ",totalPerPerson:"Полная цена / человек",depositDue:"Предоплата",balanceDue:"Остаток к оплате",depositNote:"Предоплата вносится после подтверждения бронирования. Организатор отправит инструкции по оплате.",sendRequest:"ОТПРАВИТЬ ЗАПРОС ↗",demoNotice:"Демонстрация: бронирования и платежи не настоящие.",contactTitle:"Давайте спланируем новое путешествие.",contactNote:"Официальные контакты будут добавлены перед запуском. Возможны личные встречи.",price:"Цена (€)",advance:"Предоплата (€)",group:"Информация о группе",gallery:"Фотогалерея",schedule:"Программа по дням",accom:"Проживание",included:"Что включено",excluded:"Что не включено",flights:"Информация о рейсах",out:"Перелёт туда",back:"Обратный перелёт",pending:"Уточняется",docs:"Виза и документы для поездки",verify:"Требуется проверка",book:"ЗАПРОСИТЬ БРОНИРОВАНИЕ ↗",day:["Прибытие и заселение","Активности и впечатления","Завтрак и возвращение"],requestDemo:"Это демонстрация. Запрос не отправлен.",flightInfo:"Аэропорт отправления → аэропорт прибытия. Авиакомпания, номер рейса, терминал и багаж: уточняются.",returnInfo:"Детали обратного рейса будут подтверждены.",visaInfo:"Требования зависят от гражданства и паспорта. Проверьте визу, транзит, срок действия паспорта и страховку по официальным источникам.",accomInfo:"Название жилья, адрес, тип номера и удобства будут опубликованы после подтверждения поставщика.",includedInfo:"Включённые услуги будут подтверждены до публикации предложения.",excludedInfo:"Дополнительные услуги и личные расходы будут указаны в окончательном предложении.",detailPending:"Подробная программа и точное время будут подтверждены организатором."}
};

let lang="RO", theme="dark", selectedTrip="bukovel";
const $=s=>document.querySelector(s);
const t=()=>dict[lang];
function money(n){return n==null?t().pending:`${Number(n).toLocaleString("en-US")} €`}
function bukovelDateMarkup(date){
 const m=String(date).match(/^(\d{1,2})[–-](\d{1,2})\.(\d{2})\.(\d{4})$/);
 if(!m)return date;
 const [,from,to,month,year]=m;
 const names={RO:["ianuarie","februarie","martie","aprilie","mai","iunie","iulie","august","septembrie","octombrie","noiembrie","decembrie"],EN:["January","February","March","April","May","June","July","August","September","October","November","December"],RU:["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"]};
 const monthName=(names[lang]||names.RO)[Number(month)-1]||month;
 const readable=lang==="EN"?`${monthName} ${from}–${to}`:`${from}–${to} ${monthName}`;
 return `<span class="bukovel-date-display">${readable}<small>${from}.${month}.${year} – ${to}.${month}.${year}</small></span>`;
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
 .bukovel-list{margin:10px 0 0;padding-left:20px;color:var(--muted);line-height:1.65}
 .bukovel-list li{padding:2px 0}
 .bukovel-included-note{margin:14px 0 0;padding-top:12px;border-top:1px solid var(--line);font-weight:650;color:var(--text)}
 .bukovel-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
 .bukovel-actions a{text-align:center;text-decoration:none}
 .bukovel-date-display{display:inline-flex;flex-direction:column;gap:2px;line-height:1.25}
 .bukovel-date-display small{font-size:11px;opacity:.65;letter-spacing:.02em}
 @media(max-width:420px){.bukovel-actions{grid-template-columns:1fr}}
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
  const photos=(x.id==="bukovel"||x.id==="morocco"||x.id==="tenerife")?x.cardPhotos:x.id==="andorra"?[x.image,...x.gallery]:[x.image];
  const imageMarkup=photos.length>1?
   `<div class="trip-image-slider" data-slider="${x.id}" aria-label="${x.name[lang]}">
    ${photos.map((src,i)=>`<img class="trip-slide ${i===0?"is-active":""}" src="${src}" alt="${x.name[lang]} — ${i+1}" ${i===0?'loading="eager"':'loading="lazy"'}>`).join("")}
    <button class="trip-slider-arrow prev" type="button" aria-label="Fotografia precedentă">‹</button>
    <button class="trip-slider-arrow next" type="button" aria-label="Fotografia următoare">›</button>
    <div class="trip-slider-dots">${photos.map((_,i)=>`<button class="trip-slider-dot ${i===0?"is-active":""}" type="button" aria-label="Fotografia ${i+1}"></button>`).join("")}</div>
   </div>`:`<img class="trip-image" src="${x.image}" alt="${x.name[lang]}" loading="lazy">`;
  card.innerHTML=`
   ${imageMarkup}
   <div class="trip-meta"><span>${x.country[lang]} / ${x.duration[lang]}</span><span>${bukovelDateMarkup(x.date)}</span></div>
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

function groupSizeMarkup(trip){
 const labels={RO:{tourists:"Turiști în grup",leader:"+ 1 ghid / tur-lider",pending:"Mărimea grupului va fi confirmată."},EN:{tourists:"Travelers in the group",leader:"+ 1 tour leader",pending:"Group size to be confirmed."},RU:{tourists:"Туристов в группе",leader:"+ 1 тур-лидер",pending:"Размер группы уточняется."}}[lang];
 if(!Number.isInteger(trip.tourists)||trip.tourists<1)return `<p class="transparency-note">${labels.pending}</p>`;
 return `<div class="group-stats"><div><div class="stat-number">${trip.tourists}</div><div class="stat-label">${labels.tourists}${trip.tourLeader?` ${labels.leader}`:""}</div></div></div>`;
}

function renderDetail(){
 const x=getTrip(),d=$("#tripDetail");
 if(x.id==="bukovel"){
  const listMarkup=items=>`<ul class="bukovel-list">${items.map(item=>`<li>${item}</li>`).join("")}</ul>`;
  const dayTitles={
   RO:["Drum spre Carpați","Prima zi de schi","Schi și spa","A treia zi pe pârtie","Întoarcere acasă"],
   EN:["Road to the Carpathians","First ski day","Ski and spa","Third day on the slopes","Return home"],
   RU:["Дорога в Карпаты","Первый день катания","Катание и спа","Третий день на склонах","Возвращение домой"]
  };
  const schedule=x.schedule.map((day,i)=>`<details class="accordion" ${i===0?"open":""}><summary>${lang==="EN"?"DAY":"ZIUA"} ${i+1} — ${(dayTitles[lang]||dayTitles.RO)[i]}</summary><div class="accordion-content">${day[lang]}</div></details>`).join("");
  const includedTitle=lang==="EN"?"Included in the price":lang==="RU"?"В стоимость включено":"Ce este inclus în preț";
  const excludedTitle=lang==="EN"?"Not included":lang==="RU"?"Не включено":"Ce nu este inclus";
  const villaTitle=lang==="EN"?"Villa details":lang==="RU"?"Информация о вилле":"Detalii despre vilă";
  const breakfastNote=lang==="EN"?"Breakfast at the villa is included in the price.":lang==="RU"?"Завтрак на вилле включён в стоимость.":"Micul dejun la vilă este inclus în preț.";
  const transportTitle=lang==="EN"?"Transport information":lang==="RU"?"Информация о транспорте":"Informații despre transport";
  const departureText=lang==="EN"?"Departure from Chișinău in two cars. Arrival in the Yaremche area is expected around 13:00–14:00, followed by a meal and a short walk.":lang==="RU"?"Выезд из Кишинёва на двух автомобилях. Прибытие в район Яремче ожидается примерно в 13:00–14:00, затем обед и прогулка.":"Plecare din Chișinău cu două mașini. Sosire în zona Iaremce aproximativ la 13:00–14:00, apoi masă și o scurtă plimbare.";
  const returnText=lang==="EN"?"Breakfast at the villa at 08:00, then departure for Chișinău at 09:30.":lang==="RU"?"Завтрак на вилле в 08:00, затем выезд в Кишинёв в 09:30.":"Mic dejun la vilă la 08:00, apoi plecare spre Chișinău la 09:30.";
  const accomHeading=lang==="EN"?"Villa accommodation":lang==="RU"?"Проживание на вилле":"Cazare la vilă";
  d.innerHTML=`
   <p class="detail-country">${x.country[lang]} / ${x.duration[lang]}</p>
   <h1 class="detail-title">${x.name[lang]}</h1>
   <p class="detail-date">${bukovelDateMarkup(x.date)}</p>
   <p class="detail-price">${money(x.price)} <span>/ ${lang==="EN"?"person":lang==="RU"?"человек":"persoană"}</span></p>
   <p class="andorra-deposit">${lang==="EN"?"Booking deposit":lang==="RU"?"Аванс за бронирование":"Avans pentru rezervare"}: <strong>${money(x.advance)}</strong> / ${lang==="EN"?"person":lang==="RU"?"человек":"persoană"}</p>
   <p class="detail-description">${x.desc[lang]}</p>
   ${sliderMarkup([x.detailImage],"bukovel-hero-slider","Bukovel")}
   <section class="detail-section"><h2>${t().group}</h2>
    ${groupSizeMarkup(x)}
    <div class="bukovel-actions"><button class="pill-button primary full" id="detailBook">${t().book}</button><a class="pill-button outline full" href="https://t.me/cotovici" target="_blank" rel="noopener">TELEGRAM ↗</a></div>
   </section>
   <section class="detail-section"><h2>${t().gallery}</h2>${sliderMarkup(x.gallery,"bukovel-gallery-slider","Bukovel — galerie foto")}</section>
   <section class="detail-section"><h2>${t().schedule}</h2>${schedule}</section>
   <section class="detail-section"><h2>${accomHeading}</h2>${sliderMarkup(x.accommodationPhotos,"bukovel-accommodation-slider","Bukovel — vilă")}
    <div class="info-card"><h3>${villaTitle}</h3>${listMarkup(x.accommodation[lang])}<p class="bukovel-included-note">${breakfastNote}</p></div>
   </section>
   <section class="detail-section"><h2>${includedTitle}</h2><div class="info-card">${listMarkup(x.included[lang])}</div></section>
   <section class="detail-section"><h2>${excludedTitle}</h2><div class="info-card">${listMarkup(x.excluded[lang])}</div></section>
   <section class="detail-section"><h2>${transportTitle}</h2><div class="info-card"><span class="status">${lang==="EN"?"TRANSPORT INCLUDED":lang==="RU"?"ТРАНСПОРТ ВКЛЮЧЁН":"TRANSPORT INCLUS"}</span><h3>🚗 ${lang==="EN"?"Departure from Chișinău":lang==="RU"?"Выезд из Кишинёва":"Plecare din Chișinău"}</h3><div class="flight-time">04:30</div><p>${departureText}</p><hr><h3>🚗 ${lang==="EN"?"Return to Chișinău":lang==="RU"?"Возвращение в Кишинёв":"Întoarcere spre Chișinău"}</h3><div class="flight-time">09:30</div><p>${returnText}</p></div></section>
   <div class="bukovel-actions"><button class="pill-button primary full" id="detailBookBottom">${t().book}</button><a class="pill-button outline full" href="https://t.me/cotovici" target="_blank" rel="noopener">TELEGRAM ↗</a></div>`;
  initOnewaySliders(d);
 }else if(x.id==="andorra"){
  d.innerHTML=`
  <p class="detail-country">${x.country[lang]} / ${x.duration[lang]}</p>
  <h1 class="detail-title">${x.name[lang]}</h1><p class="detail-date">${bukovelDateMarkup(x.date)}</p>
  <p class="detail-price">${money(x.price)} <span class="andorra-per-person">/ persoană</span></p>
  <p class="andorra-deposit">Avans pentru rezervare: <strong>${money(x.advance)}</strong> / persoană</p>
  <p class="detail-description">${x.desc[lang]}</p>
  ${sliderMarkup([x.detailImage,...x.gallery],"andorra-hero-slider","Andorra")}
  <section class="detail-section"><h2>${t().group}</h2>
   ${groupSizeMarkup(x)}
   <div class="bukovel-actions"><button class="pill-button primary full" id="detailBook">${t().book} ↗</button><a class="pill-button outline full" href="https://t.me/cotovici" target="_blank" rel="noopener">TELEGRAM ↗</a></div>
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
  <section class="detail-section"><h2>Informații despre zbor</h2><div class="info-card andorra-flight"><h3>✈ Wizz Air Malta · Chișinău ⇄ Barcelona</h3><div class="flight-leg"><strong>Zbor dus · Luni, 1 februarie 2027</strong><div class="flight-time">11:45 – 14:20</div><p>Chișinău (RMO) → Barcelona (BCN) · Zbor direct · Durată: 3 h 35 min</p></div><div class="flight-leg"><strong>Zbor retur · Vineri, 5 februarie 2027</strong><div class="flight-time">15:05 – 19:30</div><p>Barcelona (BCN) → Chișinău (RMO) · Zbor direct · Durată: 3 h 25 min</p></div><p class="small-note">Zborurile dus-întors sunt incluse în pachet. Prețul biletelor nu este afișat separat.</p></div></section>
  <section class="detail-section"><h2>Spa & relaxare</h2><div class="info-card"><h3>Caldea · Andorra</h3><p>O seară de relaxare la complexul Spa Caldea este inclusă în experiență.</p></div></section>
  <div class="bukovel-actions andorra-bottom-actions"><button class="pill-button primary full" id="detailBookBottom">${t().book} ↗</button><a class="pill-button outline full" href="https://t.me/cotovici" target="_blank" rel="noopener">TELEGRAM ↗</a></div>`;
  initOnewaySliders(d);
 }else if(x.id==="morocco"){
  const days=x.schedule.map((day,i)=>{
   const titles={
    RO:["Sosire în Marrakech","Descoperim Marrakech","Cascadele Ouzoud","Oceanul din Taghazout","Balon cu aer cald și deșertul Agafay","Zi liberă sau excursie la Casablanca","Întoarcerea acasă"],
    EN:["Arrival in Marrakech","Discover Marrakech","Ouzoud Waterfalls","The ocean in Taghazout","Hot-air balloon and Agafay Desert","Free day or Casablanca excursion","Return journey"],
    RU:["Прибытие в Марракеш","Знакомство с Марракешем","Водопады Узуд","Океан в Тагазуте","Воздушный шар и пустыня Агафай","Свободный день или поездка в Касабланку","Возвращение домой"]
   };
   return `<details class="accordion" ${i===0?"open":""}><summary>${lang==="EN"?"DAY":lang==="RU"?"ДЕНЬ":"ZIUA"} ${i+1} — ${titles[lang][i]}</summary><div class="accordion-content">${day[lang]}</div></details>`;
  }).join("");

  const included={
   RO:["Toate biletele de avion, conform itinerarului","Cazare pe durata călătoriei","O noapte în deșertul Agafay — Luxury Camp Kalyptos","Toate transferurile prevăzute în program","Zbor cu balonul cu aer cald","Excursie la Cascadele Ouzoud","Bilet de intrare la Jardin Majorelle","Tur-lider pe toată durata călătoriei"],
   EN:["All flight tickets according to the itinerary","Accommodation throughout the trip","One night in the Agafay Desert — Luxury Camp Kalyptos","All transfers included in the itinerary","Hot-air balloon flight","Excursion to the Ouzoud Waterfalls","Entrance ticket to Jardin Majorelle","Tour leader throughout the trip"],
   RU:["Все авиабилеты согласно маршруту","Проживание на протяжении поездки","Одна ночь в пустыне Агафай — Luxury Camp Kalyptos","Все трансферы по программе","Полёт на воздушном шаре","Экскурсия к водопадам Узуд","Входной билет в Jardin Majorelle","Сопровождение тур-лидера на протяжении поездки"]
  };
  const excluded={
   RO:["55 € — viză pentru deținătorii pașapoartelor moldovenesc sau ucrainean, dacă este necesară","Mesele și cheltuielile personale","Excursia suplimentară la Casablanca","Vizita la hammamul tradițional marocan"],
   EN:["€55 — visa for holders of Moldovan or Ukrainian passports, if required","Meals and personal expenses","Optional excursion to Casablanca","Visit to a traditional Moroccan hammam"],
   RU:["55 € — виза для обладателей молдавского или украинского паспорта, при необходимости","Питание и личные расходы","Дополнительная экскурсия в Касабланку","Посещение традиционного марокканского хаммама"]
  };
  const flightTitle={
   RO:{main:"Informații despre zboruri",out:"Zbor dus · 10 februarie 2027",ret:"Zbor retur · 16 februarie 2027",airportNote:"Atenție: aterizarea în Milano este pe aeroportul Bergamo (BGY), iar următorul zbor pleacă de pe aeroportul Malpensa (MXP). Transferul dintre aceste aeroporturi trebuie organizat separat.",summary:"Toate biletele de avion de pe itinerar sunt incluse în prețul călătoriei. Prețurile individuale ale biletelor nu sunt afișate."},
   EN:{main:"Flight information",out:"Outbound flights · 10 February 2027",ret:"Return flights · 16 February 2027",airportNote:"Please note: arrival in Milan is at Bergamo Airport (BGY), while the next flight departs from Malpensa Airport (MXP). The transfer between these airports must be arranged separately.",summary:"All flights on this itinerary are included in the trip price. Individual ticket prices are not displayed."},
   RU:{main:"Информация о перелётах",out:"Перелёт туда · 10 февраля 2027",ret:"Обратный перелёт · 16 февраля 2027",airportNote:"Внимание: прилёт в Милан осуществляется в аэропорт Бергамо (BGY), а следующий рейс отправляется из аэропорта Мальпенса (MXP). Трансфер между этими аэропортами необходимо организовать отдельно.",summary:"Все авиабилеты по маршруту включены в стоимость поездки. Отдельные цены билетов не отображаются."}
  }[lang];

  const flightLeg=(title,airline,time,route,duration)=>`
   <div class="flight-leg">
    <strong>${title}</strong>
    <div class="flight-time">${time}</div>
    <p>${route}</p>
    <p><strong>${airline}</strong> · ${duration} · ${lang==="EN"?"Direct":lang==="RU"?"Прямой рейс":"Direct"}</p>
   </div>`;

  const stayText={
   RO:"Cazare în Marrakech",
   EN:"Accommodation in Marrakech",
   RU:"Проживание в Марракеше"
  }[lang];

  const stayDesc={
   RO:"Fotografiile prezintă riadul din Marrakech. Numele proprietății și detaliile suplimentare de cazare pot fi adăugate după confirmare.",
   EN:"The photos show the riad in Marrakech. The property's name and any additional accommodation details can be added once confirmed.",
   RU:"На фотографиях представлен риад в Марракеше. Название объекта и дополнительные детали проживания можно добавить после подтверждения."
  }[lang];

  const campTitle={
   RO:"O noapte în deșertul Agafay",
   EN:"One night in the Agafay Desert",
   RU:"Одна ночь в пустыне Агафай"
  }[lang];

  const campDesc={
   RO:"O experiență specială în deșert, cu cazare în corturile Luxury Camp Kalyptos.",
   EN:"A special desert experience, staying overnight in the tents at Luxury Camp Kalyptos.",
   RU:"Особенное впечатление в пустыне с ночёвкой в шатрах Luxury Camp Kalyptos."
  }[lang];

  const priceText={
   RO:{heading:"Costul călătoriei",early:"900 € / persoană — pentru rezervările efectuate până la 25 ianuarie 2027.",late:"1000 € / persoană — începând cu 26 ianuarie 2027.",deposit:"Avans pentru rezervare: 450 € / persoană."},
   EN:{heading:"Trip price",early:"€900 per person — for bookings made by 25 January 2027.",late:"€1,000 per person — from 26 January 2027.",deposit:"Booking deposit: €450 per person."},
   RU:{heading:"Стоимость путешествия",early:"900 € / человек — при бронировании до 25 января 2027 года.",late:"1000 € / человек — начиная с 26 января 2027 года.",deposit:"Аванс для бронирования: 450 € / человек."}
  }[lang];

  d.innerHTML=`
   <p class="detail-country">${x.country[lang]} / ${x.duration[lang]}</p>
   <h1 class="detail-title">${x.name[lang]}</h1>
   <p class="detail-date">${bukovelDateMarkup(x.date)}</p>
   <p class="detail-price">${money(x.price)} <span>/ ${lang==="EN"?"person":lang==="RU"?"человек":"persoană"}</span></p>
   <p class="andorra-deposit">${lang==="EN"?"Booking deposit":lang==="RU"?"Аванс для бронирования":"Avans pentru rezervare"}: <strong>${money(x.advance)}</strong> / ${lang==="EN"?"person":lang==="RU"?"человек":"persoană"}</p>
   <p class="detail-description">${x.desc[lang]}</p>
   ${sliderMarkup([x.detailImage,...x.cardPhotos.slice(1)],"morocco-hero-slider","Morocco")}

   <section class="detail-section">
    <h2>${t().group}</h2>
    ${groupSizeMarkup(x)}
    <div class="bukovel-actions">
     <button class="pill-button primary full" id="detailBook">${t().book}</button>
     <a class="pill-button outline full" href="https://t.me/cotovici" target="_blank" rel="noopener">TELEGRAM ↗</a>
    </div>
   </section>

   <section class="detail-section">
    <h2>${t().gallery}</h2>
    ${sliderMarkup(x.gallery,"morocco-gallery-slider","Morocco — galerie foto")}
   </section>

   <section class="detail-section">
    <h2>${stayText}</h2>
    ${sliderMarkup(x.riadImages,"morocco-riad-slider","Riad in Marrakech")}
    <div class="info-card"><p>${stayDesc}</p></div>
   </section>

   <section class="detail-section">
    <h2>${campTitle}</h2>
    ${sliderMarkup(x.campImages,"morocco-camp-slider","Luxury Camp Kalyptos — Agafay")}
    <div class="info-card"><p>${campDesc}</p></div>
   </section>

   <section class="detail-section">
    <h2>${t().schedule}</h2>
    ${days}
   </section>

   <section class="detail-section">
    <h2>${lang==="EN"?"What's included":lang==="RU"?"Что включено":"Ce este inclus în preț"}</h2>
    <div class="info-card bukovel-list">${included[lang].map(item=>`<p>✓ ${item}</p>`).join("")}</div>
   </section>

   <section class="detail-section">
    <h2>${lang==="EN"?"What's not included":lang==="RU"?"Что не включено":"Ce nu este inclus"}</h2>
    <div class="info-card bukovel-list">${excluded[lang].map(item=>`<p>✕ ${item}</p>`).join("")}</div>
   </section>

   <section class="detail-section">
    <h2>${flightTitle.main}</h2>
    <div class="info-card andorra-flight">
     <h3>✈ ${flightTitle.out}</h3>
     ${flightLeg("Chișinău (RMO) → București Otopeni (OTP)","HiSky Europe","07:50 – 08:40","RMO → OTP","50 min")}
     ${flightLeg("București Otopeni (OTP) → Marrakech (RAK)","Wizz Air Malta","14:05 – 17:10","OTP → RAK","5 h 05 min")}
     <hr>
     <h3>✈ ${flightTitle.ret}</h3>
     ${flightLeg("Marrakech Menara (RAK) → Milano Bergamo (BGY)","Ryanair","06:10 – 10:30","RAK → BGY","3 h 20 min")}
     <div class="flight-leg"><strong>${lang==="EN"?"Airport change in Milan":lang==="RU"?"Смена аэропорта в Милане":"Schimbare de aeroport la Milano"}</strong><p>${flightTitle.airportNote}</p></div>
     ${flightLeg("Milano Malpensa (MXP) → Chișinău (RMO)","Polaris","14:55 – 18:30","MXP → RMO","2 h 35 min")}
     <p class="small-note">${flightTitle.summary}</p>
    </div>
   </section>

   <section class="detail-section">
    <h2>${priceText.heading}</h2>
    <div class="info-card">
     <p>${priceText.early}</p>
     <p>${priceText.late}</p>
     <p><strong>${priceText.deposit}</strong></p>
    </div>
   </section>

   <div class="bukovel-actions">
    <button class="pill-button primary full" id="detailBookBottom">${t().book}</button>
    <a class="pill-button outline full" href="https://t.me/cotovici" target="_blank" rel="noopener">TELEGRAM ↗</a>
   </div>
  `;
  initOnewaySliders(d);
 }else if(x.id==="tenerife"){
  const labels={
   RO:{person:"persoană",day:"ZIUA",villa:"Vilă în sudul insulei",hotel:"Hotel în Santa Cruz de Tenerife",included:"Ce este inclus în preț",excluded:"Ce nu este inclus",pending:"Mesele, cheltuielile personale și eventualele servicii suplimentare: condițiile finale vor fi confirmate de organizator.",out:"Zbor dus · 2 martie 2027",back:"Zbor retur · 9 martie 2027",connection:"Escală",self:"Conexiuni pe cont propriu (self-transfer). Poate fi necesar un nou check-in.",total:"Durata totală",photo:"Galerie foto — Tenerife"},
   EN:{person:"person",day:"DAY",villa:"Villa in the south of the island",hotel:"Hotel in Santa Cruz de Tenerife",included:"What's included",excluded:"What's not included",pending:"Meals, personal expenses and any additional services: final conditions will be confirmed by the organizer.",out:"Outbound · 2 March 2027",back:"Return · 9 March 2027",connection:"Layover",self:"Self-transfer connections. A new check-in may be required.",total:"Total duration",photo:"Tenerife photo gallery"},
   RU:{person:"человек",day:"ДЕНЬ",villa:"Вилла на юге острова",hotel:"Отель в Санта-Крус-де-Тенерифе",included:"Что включено в стоимость",excluded:"Что не включено",pending:"Питание, личные расходы и возможные дополнительные услуги: окончательные условия уточнит организатор.",out:"Перелёт туда · 2 марта 2027",back:"Обратный перелёт · 9 марта 2027",connection:"Пересадка",self:"Самостоятельная пересадка (self-transfer). Может потребоваться повторная регистрация.",total:"Общая продолжительность",photo:"Фотогалерея — Тенерифе"}
  }[lang];
  const priceText={
   RO:{heading:"Costul călătoriei",early:"1200 € / persoană — pentru rezervările efectuate până la 20 februarie 2027 inclusiv.",late:"1350 € / persoană — începând cu 21 februarie 2027.",deposit:"Avans pentru rezervare: 600 € / persoană."},
   EN:{heading:"Trip price",early:"€1,200 per person — for bookings made by 20 February 2027 (inclusive).",late:"€1,350 per person — from 21 February 2027.",deposit:"Booking deposit: €600 per person."},
   RU:{heading:"Стоимость путешествия",early:"1200 € / человек — при бронировании до 20 февраля 2027 года включительно.",late:"1350 € / человек — начиная с 21 февраля 2027 года.",deposit:"Аванс для бронирования: 600 € / человек."}
  }[lang];
  const listMarkup=items=>`<ul class="bukovel-list">${items.map(item=>`<li>${item}</li>`).join("")}</ul>`;
  const schedule=x.schedule.map((day,i)=>`<details class="accordion" ${i===0?"open":""}><summary>${labels.day} ${i+1} — ${x.dayTitles[lang][i]}</summary><div class="accordion-content">${day[lang]}</div></details>`).join("");
  const leg=(route,airline,number,time,duration)=>`<div class="flight-leg"><strong>${airline} · ${number}</strong><div class="flight-time">${time}</div><p>${route} · ${duration}</p></div>`;
  const actions=id=>`<div class="bukovel-actions"><button class="pill-button primary full" id="${id}">${t().book}</button><a class="pill-button outline full" href="https://t.me/cotovici" target="_blank" rel="noopener">TELEGRAM ↗</a></div>`;
  const city={RO:{rmo:"Chișinău",bcn:"Barcelona",tfn:"Tenerife Nord",tfs:"Tenerife Sud",fco:"Roma Fiumicino"},EN:{rmo:"Chișinău",bcn:"Barcelona",tfn:"Tenerife North",tfs:"Tenerife South",fco:"Rome Fiumicino"},RU:{rmo:"Кишинёв",bcn:"Барселона",tfn:"Тенерифе-Северный",tfs:"Тенерифе-Южный",fco:"Рим Фьюмичино"}}[lang];
  const dur=(h,m)=>lang==="RU"?`${h} ч ${m} мин`:`${h} h ${m} min`;
  d.innerHTML=`
   <p class="detail-country">${x.country[lang]} / ${x.duration[lang]}</p>
   <h1 class="detail-title">${x.name[lang]}</h1>
   <p class="detail-date">${bukovelDateMarkup(x.date)}</p>
   <p class="detail-price">${money(x.price)} <span>/ ${labels.person}</span></p>
   <p class="andorra-deposit">${lang==="EN"?"Booking deposit":lang==="RU"?"Аванс за бронирование":"Avans pentru rezervare"}: <strong>${money(x.advance)}</strong> / ${labels.person}</p>
   <p class="detail-description">${x.desc[lang]}</p>
   ${sliderMarkup(x.cardPhotos,"andorra-hero-slider",labels.photo)}
   <section class="detail-section"><h2>${t().group}</h2>${groupSizeMarkup(x)}${actions("detailBook")}</section>
   <section class="detail-section"><h2>${t().schedule}</h2>${schedule}</section>
   <section class="detail-section"><h2>${t().accom}</h2>
    <div class="info-card"><h3>${labels.villa}</h3>${listMarkup(x.villaFacts[lang])}</div>
    ${sliderMarkup(x.villaImages,"andorra-stay-slider",labels.villa)}
    <div class="info-card"><h3>${labels.hotel}</h3>${listMarkup(x.hotelFacts[lang])}</div>
    ${sliderMarkup(x.hotelImages,"andorra-stay-slider",labels.hotel)}
   </section>
   <section class="detail-section"><h2>${labels.included}</h2><div class="info-card">${listMarkup(x.included[lang])}</div></section>
   <section class="detail-section"><h2>${labels.excluded}</h2><div class="info-card"><p>${labels.pending}</p></div></section>
   <section class="detail-section"><h2>${t().flights}</h2>
    <div class="info-card andorra-flight"><h3>✈ ${labels.out}</h3>
     ${leg(`${city.rmo} (RMO) → ${city.bcn} (BCN)`,"Wizz Air Malta","W43977","05:15 – 07:50",dur(3,35))}
     <div class="flight-leg"><p>${labels.connection} · ${city.bcn} · ${dur(4,25)}</p></div>
     ${leg(`${city.bcn} (BCN) → ${city.tfn} (TFN)`,"Vueling Airlines","VY3034","12:15 – 14:45",dur(3,30))}
     <p class="small-note">${labels.total}: ${dur(11,30)}</p>
    </div>
    <div class="info-card andorra-flight"><h3>✈ ${labels.back}</h3>
     ${leg(`${city.tfs} (TFS) → ${city.fco} (FCO)`,"Wizz Air Malta","W46036","10:50 – 16:15",dur(4,25))}
     <div class="flight-leg"><p>${labels.connection} · ${city.fco} · ${dur(2,50)}</p></div>
     ${leg(`${city.fco} (FCO) → ${city.rmo} (RMO)`,"Wizz Air Malta","W43966","19:05 – 22:35",dur(2,30))}
     <p class="small-note">${labels.total}: ${dur(9,45)}</p>
    </div><p class="andorra-important-note">${labels.self}</p>
   </section>
   <section class="detail-section"><h2>${t().docs}</h2><div class="info-card"><p>${t().visaInfo}</p></div></section>
   <section class="detail-section">
    <h2>${priceText.heading}</h2>
    <div class="info-card">
     <p>${priceText.early}</p>
     <p>${priceText.late}</p>
     <p><strong>${priceText.deposit}</strong></p>
    </div>
   </section>
   ${actions("detailBookBottom")}`;
  initOnewaySliders(d);
 }else{
  d.innerHTML=`
  <p class="detail-country">${x.country[lang]} / ${x.duration[lang]}</p><h1 class="detail-title">${x.name[lang]}</h1><p class="detail-date">${bukovelDateMarkup(x.date)}</p><p class="detail-price">${money(x.price)}</p><p class="detail-description">${x.desc[lang]}</p>
  <img class="detail-hero" src="${x.detailImage||x.image}" alt="${x.name[lang]}">
  <section class="detail-section"><h2>${t().group}</h2>${groupSizeMarkup(x)}<button class="pill-button primary full" id="detailBook">${t().book}</button></section>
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
function updateBookingSummary(){const x=getTrip();$("#bookingTotal").textContent=money(x.price);$("#bookingAdvance").textContent=money(x.advance);$("#bookingBalance").textContent=money(x.price==null||x.advance==null?null:x.price-x.advance);}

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
  total:money(trip.price==null?null:trip.price*people),deposit:money(trip.advance==null?null:trip.advance*people),message:data.get("message")||"Fără mesaj"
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

buildMonthOptions();
setLanguage("RO");
renderCards();
renderStaticPage("about");
renderStaticPage("contact");


