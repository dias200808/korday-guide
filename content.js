/*
  ТЕКСТЫ ГИДА «Кордай — первая остановка в Казахстане»
  -----------------------------------------------------
  Здесь лежит всё содержание сайта на трёх языках: kk (казахский), ru (русский), en (английский).
  Меняйте только текст в кавычках. Структура во всех трёх языках одинаковая.

  Правило проекта: если сведения не проверены лично — пишите «Уточняется» / «Нақтылануда» / «To be confirmed».

  status у точки:  "open"     — работает (проверено)
                   "check"    — уточняется
                   "building" — строится / планируется

  mapUrl  — ссылка на точку в Google Maps. После выезда замените на точную ссылку
            (в Google Maps: «Поделиться» → «Копировать ссылку»).
  gisUrl  — ссылка на 2GIS (по желанию).
  Пустая строка "" — кнопка не показывается.
*/

window.FEEDBACK_URL = "https://docs.google.com/forms/d/e/1FAIpQLScGCAdTg66tMuurHLqV93V5vP8QFFwWWQh5lMhBCOz2117RAQ/viewform"; // ← сюда вставить ссылку на Google Форму с анкетой отзыва

window.CONTENT = {
  kk: {
    langName: "Қазақша",
    subtitle: "Қазақстандағы алғашқы аялдама",
    quick: { eat: "Қайда тамақтануға болады", route: "Маршрут пен карта", info: "Ақша, уақыт, көмек" },
    timeTitle: "Сағатты 1\u00A0сағат кейін жылжытыңыз",
    timeKz: "Қазақстан", timeKg: "Қырғызстан",
    place: "Қордай",
    welcomeTitle: "Қордайға қош келдіңіз!",
    welcomeText:
      "Қырғызстаннан шекарадан өткен соң Қазақстандағы алғашқы аялдама — Қордай. Бұл гид қай жерде тоқтап, не жеуге болатынын және сапарды қалай жалғастыруға болатынын көрсетеді.",
    note: "Гидті студенттер зерттеу жобасы аясында жасады. «Нақтылануда» белгісі бар мәліметтер әлі тексерілуде.",
    nav: { route: "Маршрут", eat: "Тамақ", taste: "Тағамдар", ethno: "Этнодемалыс", info: "Пайдалы", feedback: "Пікір" },
    routeTitle: "Карта және аялдамалар",
    routeText: "Аялдамалар жол бойындағы ретімен көрсетілген. Үзік сызық — әлі ашылмаған орын.",
    eatTitle: "Қай жерде тамақтануға болады",
    eatMore: "Басқа тамақтану орындарын тексергеннен кейін қосамыз.",
    tasteTitle: "Не татып көру керек",
    ethnoTitle: "Этнодемалыс",
    infoTitle: "Қысқа аялдамаға пайдалы ақпарат",
    feedbackTitle: "Пікіріңіз",
    feedbackText: "Гид түсінікті болды ма? Не жетіспеді? Пікіріңіз гидті жақсартуға көмектеседі.",
    feedbackButton: "Пікір қалдыру",
    feedbackSoon: "Пікір формасы жақында қосылады.",
    labels: {
      address: "Мекенжайы",
      hours: "Жұмыс уақыты",
      menu: "Мәзір тілдері",
      openMap: "Google Maps-та ашу",
      open2gis: "2GIS-те ашу",
      status: { open: "Жұмыс істейді", check: "Нақтылануда", building: "Салынып жатыр" },
      chooseLang: "Тілді өзгерту",
      home: "Тіл таңдау",
    },
    tbc: "Нақтылануда",
    stops: [
      {
        id: "border",
        name: "«Қордай» өткізу пункті",
        kind: "Маршрут басы",
        status: "open",
        desc: "Қырғызстаннан келетін саяхатшылар осы жерде шекарадан өтеді. Қырғыз жағындағы пункт — «Ақ-Жол».",
        mapUrl: "https://www.google.com/maps/place/%D2%9A%D0%90%D0%97%D0%90%D2%9A%D0%A1%D0%A2%D0%90%D0%9D-%D2%9A%D1%8B%D1%80%D2%93%D1%8B%D0%B7%D1%81%D1%82%D0%B0%D0%BD+%22%D2%9A%D0%BE%D1%80%D0%B4%D0%B0%D0%B9%22+%D0%BA%D0%B5%D0%B4%D0%B5%D0%BD%D1%96/@43.0258348,74.7066177,17z/data=!3m1!4b1!4m6!3m5!1s0x389ebc34b859da69:0x3844f8651bb22627!8m2!3d43.0258348!4d74.7066177!16s%2Fg%2F1hm2pgqz5",
        gisUrl: "",
      },
      {
        id: "akniet",
        name: "«Ақ-Ниет» халал кафесі",
        address: "Жібек жолы көшесі, 205, Қордай",
        kind: "Тамақтану",
        status: "check",
        desc: "Жергілікті тағамдары бар халал кафе. Мәзірі мен жұмыс уақыты нақтылануда.",
        hours: "Нақтылануда",
        menu: "Нақтылануда",
        eat: true,
        mapUrl: "https://maps.app.goo.gl/EdRibBX8tu7J5fCf8",
        gisUrl: "https://2gis.kz/kz_jambyl_oblast_rwop/geo/70000001117109737",
      },
      {
        id: "aul",
        name: "Этноауыл",
        kind: "Этнодемалыс",
        status: "building",
        desc: "Этноауыл салынып жатыр. Ашылу мерзімі мен қызметтері кәсіпкермен сөйлескеннен кейін қосылады.",
        mapUrl: "",
        gisUrl: "",
      },
    ],
    dishes: [
      { name: "Бауырсақ", text: "Майға қуырылған қамырдың кішкентай бөліктері. Әдетте шаймен бірге беріледі." },
      { name: "Бешбармақ (ет)", text: "Қайнатылған ет жұқа жайылған қамырмен және пиязбен. Қонаққа арналған басты тағам." },
      { name: "Қуырдақ", text: "Пиязбен, кейде картоппен қуырылған ет пен бауыр." },
      { name: "Қымыз", text: "Бие сүтінен ашытылған сусын. Дәмі қышқылдау, сәл көпіршікті." },
    ],
    dishesNote:
      "Қордай ауданында дүнген ауылдары бар (Масанчи, Сортөбе). Олар дүнген асханасымен танымал, мысалы, ашлянфу — салқын кеспе тағамы.",
    ethnoText:
      "Қордайда этноауыл салынып жатыр. Онда не болатынын және қашан ашылатынын кәсіпкермен сұхбаттан кейін жазамыз. Әзірге бұл — жоспар, жұмыс істеп тұрған орын емес.",
    info: [
      { title: "Ақша", text: "Қазақстан валютасы — теңге (₸, KZT). Банкомат пен айырбастау пункттері: нақтылануда." },
      { title: "Уақыт", text: "Қазақстанда UTC+5, Қырғызстанда UTC+6. Шекарадан өткен соң сағатты 1 сағат кейін жылжытыңыз." },
      { title: "Шұғыл көмек", text: "Бірыңғай шұғыл қызмет нөмірі — 112." },
      { title: "Тілдер", text: "Мемлекеттік тіл — қазақ тілі, орыс тілі де кеңінен қолданылады." },
    ],
    footer: "Студенттік зерттеу жобасы «Қордай — Қазақстандағы алғашқы аялдама».",
  },

  ru: {
    langName: "Русский",
    subtitle: "Первая остановка в Казахстане",
    quick: { eat: "Где поесть", route: "Маршрут и карта", info: "Деньги, время, помощь" },
    timeTitle: "Переведите часы на 1\u00A0час назад",
    timeKz: "Казахстан", timeKg: "Кыргызстан",
    place: "Кордай",
    welcomeTitle: "Добро пожаловать в Кордай!",
    welcomeText:
      "Кордай — первая остановка в Казахстане после перехода границы с Кыргызстаном. Этот гид подскажет, где остановиться, что попробовать и как продолжить путь.",
    note: "Гид создан студентами в рамках исследовательского проекта. Сведения с отметкой «Уточняется» ещё проверяются.",
    nav: { route: "Маршрут", eat: "Еда", taste: "Блюда", ethno: "Этноотдых", info: "Полезное", feedback: "Отзыв" },
    routeTitle: "Карта и остановки",
    routeText: "Остановки показаны в порядке пути. Пунктир — место, которое ещё не открылось.",
    eatTitle: "Где поесть",
    eatMore: "Другие заведения добавим после проверки.",
    tasteTitle: "Что попробовать",
    ethnoTitle: "Этноотдых",
    infoTitle: "Полезно для короткой остановки",
    feedbackTitle: "Ваш отзыв",
    feedbackText: "Гид был понятен? Чего не хватило? Ваш отзыв поможет его улучшить.",
    feedbackButton: "Оставить отзыв",
    feedbackSoon: "Форма отзыва скоро появится.",
    labels: {
      address: "Адрес",
      hours: "Часы работы",
      menu: "Языки меню",
      openMap: "Открыть в Google Maps",
      open2gis: "Открыть в 2GIS",
      status: { open: "Работает", check: "Уточняется", building: "Строится" },
      chooseLang: "Сменить язык",
      home: "Выбор языка",
    },
    tbc: "Уточняется",
    stops: [
      {
        id: "border",
        name: "Пункт пропуска «Кордай»",
        kind: "Начало маршрута",
        status: "open",
        desc: "Здесь путешественники из Кыргызстана пересекают границу. Пункт на кыргызской стороне — «Ак-Жол».",
        mapUrl: "https://www.google.com/maps/place/%D2%9A%D0%90%D0%97%D0%90%D2%9A%D0%A1%D0%A2%D0%90%D0%9D-%D2%9A%D1%8B%D1%80%D2%93%D1%8B%D0%B7%D1%81%D1%82%D0%B0%D0%BD+%22%D2%9A%D0%BE%D1%80%D0%B4%D0%B0%D0%B9%22+%D0%BA%D0%B5%D0%B4%D0%B5%D0%BD%D1%96/@43.0258348,74.7066177,17z/data=!3m1!4b1!4m6!3m5!1s0x389ebc34b859da69:0x3844f8651bb22627!8m2!3d43.0258348!4d74.7066177!16s%2Fg%2F1hm2pgqz5",
        gisUrl: "",
      },
      {
        id: "akniet",
        name: "Халал-кафе «Ак-Ниет»",
        address: "ул. Жибек Жолы, 205, Кордай",
        kind: "Питание",
        status: "check",
        desc: "Халал-кафе с местной кухней. Меню и часы работы уточняются.",
        hours: "Уточняется",
        menu: "Уточняется",
        eat: true,
        mapUrl: "https://maps.app.goo.gl/EdRibBX8tu7J5fCf8",
        gisUrl: "https://2gis.kz/kz_jambyl_oblast_rwop/geo/70000001117109737",
      },
      {
        id: "aul",
        name: "Этноаул",
        kind: "Этноотдых",
        status: "building",
        desc: "Этноаул строится. Срок открытия и услуги добавим после разговора с предпринимателем.",
        mapUrl: "",
        gisUrl: "",
      },
    ],
    dishes: [
      { name: "Бауырсак", text: "Небольшие кусочки жаренного в масле теста. Обычно подают к чаю." },
      { name: "Бешбармак (ет)", text: "Отварное мясо с тонко раскатанным тестом и луком. Главное блюдо для гостей." },
      { name: "Куырдак", text: "Жареное мясо и печень с луком, иногда с картофелем." },
      { name: "Кумыс", text: "Напиток из сквашенного кобыльего молока. Кисловатый, слегка шипучий." },
    ],
    dishesNote:
      "В Кордайском районе есть дунганские сёла (Масанчи, Сортобе). Они известны дунганской кухней, например ашлянфу — холодным блюдом из лапши.",
    ethnoText:
      "В Кордае строится этноаул. Что в нём будет и когда он откроется, напишем после интервью с предпринимателем. Пока это план, а не действующее место.",
    info: [
      { title: "Деньги", text: "Валюта Казахстана — тенге (₸, KZT). Банкоматы и обмен валюты: уточняется." },
      { title: "Время", text: "В Казахстане UTC+5, в Кыргызстане UTC+6. После границы переведите часы на 1 час назад." },
      { title: "Экстренная помощь", text: "Единый номер экстренных служб — 112." },
      { title: "Языки", text: "Государственный язык — казахский, русский тоже широко используется." },
    ],
    footer: "Студенческий исследовательский проект «Кордай — первая остановка в Казахстане».",
  },

  en: {
    langName: "English",
    subtitle: "Your first stop in Kazakhstan",
    quick: { eat: "Where to eat", route: "Route and map", info: "Money, time, help" },
    timeTitle: "Set your clock 1\u00A0hour back",
    timeKz: "Kazakhstan", timeKg: "Kyrgyzstan",
    showStaff: "Show to staff",
    place: "Korday",
    welcomeTitle: "Welcome to Korday!",
    welcomeText:
      "Korday is the first stop in Kazakhstan after you cross the border from Kyrgyzstan. This guide shows where to stop, what to eat and how to continue your trip.",
    note: "Students made this guide as part of a research project. Details marked “To be confirmed” are still being checked.",
    nav: { route: "Route", eat: "Food", taste: "Dishes", ethno: "Ethno", info: "Tips", feedback: "Feedback" },
    routeTitle: "Map and stops",
    routeText: "Stops are listed in the order you reach them. A dashed line means the place is not open yet.",
    eatTitle: "Where to eat",
    eatMore: "We will add more places after we check them.",
    tasteTitle: "What to try",
    ethnoTitle: "Ethno experience",
    infoTitle: "Useful for a short stop",
    feedbackTitle: "Your feedback",
    feedbackText: "Was this guide clear? What was missing? Your answer helps us improve it.",
    feedbackButton: "Leave feedback",
    feedbackSoon: "The feedback form is coming soon.",
    labels: {
      address: "Address",
      hours: "Opening hours",
      menu: "Menu languages",
      openMap: "Open in Google Maps",
      open2gis: "Open in 2GIS",
      status: { open: "Open", check: "To be confirmed", building: "Under construction" },
      chooseLang: "Change language",
      home: "Choose language",
    },
    tbc: "To be confirmed",
    stops: [
      {
        id: "border",
        name: "Korday border crossing",
        kind: "Start of the route",
        status: "open",
        desc: "Travellers from Kyrgyzstan cross the border here. On the Kyrgyz side the crossing is called Ak-Zhol.",
        mapUrl: "https://www.google.com/maps/place/%D2%9A%D0%90%D0%97%D0%90%D2%9A%D0%A1%D0%A2%D0%90%D0%9D-%D2%9A%D1%8B%D1%80%D2%93%D1%8B%D0%B7%D1%81%D1%82%D0%B0%D0%BD+%22%D2%9A%D0%BE%D1%80%D0%B4%D0%B0%D0%B9%22+%D0%BA%D0%B5%D0%B4%D0%B5%D0%BD%D1%96/@43.0258348,74.7066177,17z/data=!3m1!4b1!4m6!3m5!1s0x389ebc34b859da69:0x3844f8651bb22627!8m2!3d43.0258348!4d74.7066177!16s%2Fg%2F1hm2pgqz5",
        gisUrl: "",
      },
      {
        id: "akniet",
        name: "Aq-Niet Halal Cafe",
        address: "205 Zhibek Zholy St, Korday",
        kind: "Food",
        status: "check",
        desc: "A halal cafe with local food. Menu and opening hours are being checked.",
        hours: "To be confirmed",
        menu: "To be confirmed",
        eat: true,
        mapUrl: "https://maps.app.goo.gl/EdRibBX8tu7J5fCf8",
        gisUrl: "https://2gis.kz/kz_jambyl_oblast_rwop/geo/70000001117109737",
      },
      {
        id: "aul",
        name: "Ethno village (etno-aul)",
        kind: "Ethno experience",
        status: "building",
        desc: "The ethno village is under construction. We will add the opening date and services after we talk to the owner.",
        mapUrl: "",
        gisUrl: "",
      },
    ],
    dishes: [
      { name: "Bauyrsak", cyr: "Бауырсақ", say: "bah-oor-SAHK", text: "Small pieces of fried dough, often served with tea." },
      { name: "Beshbarmak (et)", cyr: "Бешбармақ", say: "besh-bar-MAHK", text: "Boiled meat on thin flat noodles with onion. The main dish for guests." },
      { name: "Kuyrdak", cyr: "Қуырдақ", say: "kuh-yr-DAHK", text: "Fried meat and liver with onion, sometimes with potatoes." },
      { name: "Kymyz", cyr: "Қымыз", say: "kuh-MUHZ", text: "A drink made from fermented mare’s milk. A little sour and a little fizzy." },
    ],
    dishesNote:
      "There are Dungan villages in the Korday district (Masanchi, Sortobe). They are known for Dungan food, for example ashlyanfu, a cold noodle dish.",
    ethnoText:
      "An ethno village is being built in Korday. We will write what it offers and when it opens after our interview with the owner. For now it is a plan, not an open place.",
    info: [
      { title: "Money", text: "The currency is the tenge (₸, KZT). ATMs and currency exchange: to be confirmed." },
      { title: "Time", text: "Kazakhstan is UTC+5, Kyrgyzstan is UTC+6. After the border, set your clock 1 hour back." },
      { title: "Emergency", text: "The emergency number is 112." },
      { title: "Languages", text: "The state language is Kazakh. Russian is also widely spoken." },
    ],
    footer: "Student research project “Korday — the first stop in Kazakhstan”.",
  },
};
