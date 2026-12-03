window.SHTAB_DATA = {
  "id": "moscow-dec5-10-1941-v1",
  "title": "Цифровой штаб",
  "teams": [
    {
      "id": "north",
      "shortTitle": "Северный штаб",
      "title": "Калининское направление",
      "description": "Сопоставьте наступление, продвижение и приказ.",
      "color": "#d7907b",
      "mapColor": "#9c4939"
    },
    {
      "id": "west",
      "shortTitle": "Северо-западный штаб",
      "title": "Ближние подступы к Москве",
      "description": "Три населённых пункта, три источника и события одного дня.",
      "color": "#91b9c9",
      "mapColor": "#3d6c7d"
    },
    {
      "id": "south",
      "shortTitle": "Южный штаб",
      "title": "Южное направление",
      "description": "Сопоставьте действия на Западном и Юго-Западном фронтах.",
      "color": "#d9b677",
      "mapColor": "#80602d"
    }
  ],
  "places": [
    {
      "id": "kalinin",
      "historicalName": "Калинин",
      "modernName": "Тверь",
      "lat": 56.86,
      "lon": 35.91,
      "coordinatePrecision": "округлённый центр современного города, около 1 км",
      "coordinateSource": "https://ru.wikipedia.org/wiki/Тверь"
    },
    {
      "id": "chupriyanovka",
      "historicalName": "Чуприяновка",
      "modernName": "Чуприяновка, станция",
      "lat": 56.757,
      "lon": 36.041,
      "coordinatePrecision": "округлённое современное положение станции; не рубеж подразделений",
      "coordinateSource": "https://www.wikidata.org/wiki/Q4518132"
    },
    {
      "id": "yakhroma",
      "historicalName": "Яхрома",
      "modernName": "Яхрома",
      "lat": 56.289,
      "lon": 37.483,
      "coordinatePrecision": "современный центр населённого пункта; не точка боя",
      "coordinateSource": "https://mosregdata.ru/card/settlement/one/72"
    },
    {
      "id": "kryukovo",
      "historicalName": "Крюково",
      "modernName": "Зеленоград, станция Зеленоград-Крюково",
      "lat": 55.98,
      "lon": 37.174,
      "coordinatePrecision": "округлённое современное положение станции; не позиция части",
      "coordinateSource": "https://www.mos.ru/upload/documents/files/5045/5_Prilojenie5.pdf"
    },
    {
      "id": "krasnaya-polyana",
      "historicalName": "Красная Поляна",
      "modernName": "Лобня, микрорайон Красная Поляна",
      "lat": 56.024,
      "lon": 37.425,
      "coordinatePrecision": "округлённый центр микрорайона; не современная Лобня целиком",
      "coordinateSource": "https://base.garant.ru/414304340/53f89421bbdaf741eb2d1ecc4ddb4c33/"
    },
    {
      "id": "tula",
      "historicalName": "Тула",
      "modernName": "Тула",
      "lat": 54.19,
      "lon": 37.62,
      "coordinatePrecision": "округлённый центр современного города, около 1 км",
      "coordinateSource": "https://ru.wikipedia.org/wiki/Тула"
    },
    {
      "id": "mikhailov",
      "historicalName": "Михайлов",
      "modernName": "Михайлов, Рязанская область",
      "lat": 54.233,
      "lon": 39.033,
      "coordinatePrecision": "округлённый центр города; не место расположения штаба",
      "coordinateSource": "https://ru.wikipedia.org/wiki/Михайлов_(город)"
    },
    {
      "id": "serebryanye-prudy",
      "historicalName": "Серебряные Пруды",
      "modernName": "Серебряные Пруды",
      "lat": 54.47,
      "lon": 38.72,
      "coordinatePrecision": "округлённый центр поселения, около 1 км",
      "coordinateSource": "https://ru.wikipedia.org/wiki/Серебряные_Пруды"
    },
    {
      "id": "venev",
      "historicalName": "Венёв",
      "modernName": "Венёв",
      "lat": 54.351,
      "lon": 38.263,
      "coordinatePrecision": "современная координата города, округлена; не позиция кавкорпуса",
      "coordinateSource": "https://geonames.nga.mil/geon-ags/rest/services/RESEARCH/GIS_OUTPUT/MapServer/0/994765/htmlPopup?f=html"
    },
    {
      "id": "yelets",
      "historicalName": "Елец",
      "modernName": "Елец",
      "lat": 52.622,
      "lon": 38.5,
      "coordinatePrecision": "округлённый ориентир в центре города; не линия фронта",
      "coordinateSource": "https://moy-region.ru/loc/elets"
    }
  ],
  "events": [
    {
      "id": "kalinin-start",
      "placeId": "kalinin",
      "date": "1941-12-05",
      "title": "Начало наступления Калининского фронта",
      "type": "operation-start",
      "fact": "Войска Калининского фронта начали наступление в районе Калинина. Освобождение самого города ещё предстояло.",
      "front": "Калининский",
      "direction": "Обход города и воздействие на коммуникации противника; не стрелка из уже освобождённого центра.",
      "sourceIds": [
        "kalinin-chronicle",
        "kalinin-report"
      ],
      "liberated": false,
      "place": "Калинин",
      "lat": 56.86,
      "lon": 35.91,
      "day": 5,
      "sourceURLs": [
        "https://tvervov.tverlib.ru/kalinin/chronicle.html",
        "https://docs.historyrussia.org/ru/nodes/253689"
      ],
      "team": "north"
    },
    {
      "id": "mikhailov-liberated",
      "placeId": "mikhailov",
      "date": "1941-12-07",
      "title": "Освобождение Михайлова",
      "type": "liberation",
      "fact": "В ходе наступления 10-й армии советские войска освободили Михайлов утром 7 декабря.",
      "front": "Западный",
      "direction": "Общее продвижение 10-й армии на запад и юго-запад от района Михайлова.",
      "sourceIds": [
        "mikhailov-library",
        "mikhailov-ryazan",
        "serprudy-primary"
      ],
      "liberated": true,
      "place": "Михайлов",
      "lat": 54.233,
      "lon": 39.033,
      "day": 7,
      "sourceURLs": [
        "https://www.culture.ru/events/6273316/knizhnaya-vystavka-v-serdcakh-i-knigakh-pamyat-o-voine",
        "https://info.rounb.ru/elbibl/BookMem/sp5.pdf",
        "https://niign.ru/knigi/dlya-sajta-326-ya-diviziya-tom-1.pdf"
      ],
      "team": "south"
    },
    {
      "id": "serprudy-liberated",
      "placeId": "serebryanye-prudy",
      "date": "1941-12-07",
      "title": "Освобождение Серебряных Прудов",
      "type": "liberation",
      "fact": "10-я армия овладела Серебряными Прудами. Датированный документ фиксирует успех в тот же день, что и освобождение Михайлова.",
      "front": "Западный",
      "direction": "От восточных и северо-восточных подступов — в сторону Венёва; условное направление, не трасса одной части.",
      "sourceIds": [
        "serprudy-primary",
        "serprudy-museum"
      ],
      "liberated": true,
      "place": "Серебряные Пруды",
      "lat": 54.47,
      "lon": 38.72,
      "day": 7,
      "sourceURLs": [
        "https://niign.ru/knigi/dlya-sajta-326-ya-diviziya-tom-1.pdf",
        "https://irkmuseum.ru/archives/16738"
      ],
      "team": "south"
    },
    {
      "id": "kryukovo-liberated",
      "placeId": "kryukovo",
      "date": "1941-12-08",
      "title": "Освобождение Крюкова",
      "type": "liberation",
      "fact": "После тяжёлых боёв советские части овладели станцией и посёлком Крюково. В учебной карте используется дата 8 декабря без спорной детализации по часам.",
      "front": "Западный",
      "direction": "Наступление от московских подступов в западном и юго-западном направлениях на участке Крюкова; линия условная.",
      "sourceIds": [
        "kryukovo-museum",
        "kryukovo-rosguard"
      ],
      "liberated": true,
      "place": "Крюково",
      "lat": 55.98,
      "lon": 37.174,
      "day": 8,
      "sourceURLs": [
        "https://mosmuseum.ru/exhibitions/p/zdes-budet-zelenograd/",
        "https://06.rosguard.gov.ru/News/Article/centralnyj-muzej-rosgvardii-organizoval-peredvizhnuyu-vystavku-k-pamyatnoj-datednyu-neizvestnogo-soldata"
      ],
      "team": "west"
    },
    {
      "id": "yakhroma-liberated",
      "placeId": "yakhroma",
      "date": "1941-12-08",
      "title": "Полное освобождение Яхромы",
      "type": "liberation",
      "fact": "Яхрома полностью освобождена 8 декабря. Прорыв обороны после артиллерийского удара 7 декабря — предшествующий этап, а не дата полного освобождения.",
      "front": "Западный",
      "direction": "Дмитровское направление, продвижение на юго-запад от района Дмитрова к Яхроме.",
      "sourceIds": [
        "yakhroma-official"
      ],
      "liberated": true,
      "place": "Яхрома",
      "lat": 56.289,
      "lon": 37.483,
      "day": 8,
      "sourceURLs": [
        "https://gukn.mosreg.ru/download/document/14690110"
      ],
      "team": "west"
    },
    {
      "id": "krasnaya-liberated",
      "placeId": "krasnaya-polyana",
      "date": "1941-12-08",
      "title": "Освобождение Красной Поляны",
      "type": "liberation",
      "fact": "Красная Поляна на Лобненском направлении освобождена 8 декабря. Сегодня это микрорайон Лобни, а не одноимённый населённый пункт у Сочи.",
      "front": "Западный",
      "direction": "От Лобненского рубежа к Красной Поляне — в общем западном направлении.",
      "sourceIds": [
        "krasnaya-official",
        "krasnaya-tourism"
      ],
      "liberated": true,
      "place": "Красная Поляна",
      "lat": 56.024,
      "lon": 37.425,
      "day": 8,
      "sourceURLs": [
        "https://xn--90athc1g.xn--p1ai/sflife/gradostroitelstvo/2020/2%20%D0%9F%D0%9E%D0%9B%D0%9E%D0%96%D0%95%D0%9D%D0%98%D0%95_%D0%9E_%D0%A2%D0%95%D0%A0%D0%A0%D0%98%D0%A2%D0%9E%D0%A0%D0%98%D0%90%D0%9B%D0%AC%D0%9D%D0%9E%D0%9C_%D0%9F%D0%9B%D0%90%D0%9D%D0%98%D0%A0%D0%9E%D0%92%D0%90%D0%9D%D0%98%D0%98_%282%29_PDF.pdf",
        "https://around.msk.ru/places/cities/lobna-gorod-recnyh-caek-gde-byl-ostanovlen-vrag"
      ],
      "team": "west"
    },
    {
      "id": "chupriyanovka-line",
      "placeId": "chupriyanovka",
      "date": "1941-12-09",
      "title": "Продвижение южнее Калинина",
      "type": "advance",
      "fact": "По хронике 31-я армия вышла к рубежу, включавшему Чуприяновку, и перерезала дорогу Калинин–Тургиново. Калинин оставался занят противником.",
      "front": "Калининский",
      "direction": "Прорыв южнее Калинина и выход на его коммуникации. Маркер станции — географический ориентир рубежа, не точное место перерезания дороги.",
      "sourceIds": [
        "kalinin-chronicle"
      ],
      "liberated": false,
      "place": "Чуприяновка",
      "lat": 56.757,
      "lon": 36.041,
      "day": 9,
      "sourceURLs": [
        "https://tvervov.tverlib.ru/kalinin/chronicle.html"
      ],
      "team": "north"
    },
    {
      "id": "venev-liberated",
      "placeId": "venev",
      "date": "1941-12-09",
      "title": "Освобождение Венёва",
      "type": "liberation",
      "fact": "Венёв освобождён 1-м гвардейским кавалерийским корпусом под командованием П. А. Белова.",
      "front": "Западный",
      "direction": "На тульском направлении корпус продвигался к Венёву со стороны Каширского района. Это отдельное соединение, не продолжение пути одной части из Михайлова.",
      "sourceIds": [
        "venev-museum"
      ],
      "liberated": true,
      "place": "Венёв",
      "lat": 54.351,
      "lon": 38.263,
      "day": 9,
      "sourceURLs": [
        "https://muk-vkm.ru/istoriya-goroda-veneva-i-venevskogo-uezda/"
      ],
      "team": "south"
    },
    {
      "id": "yelets-liberated",
      "placeId": "yelets",
      "date": "1941-12-09",
      "title": "Освобождение Ельца",
      "type": "liberation",
      "fact": "Советские войска полностью освободили Елец 9 декабря. Елецкая наступательная операция на этом не завершилась.",
      "front": "Юго-Западный",
      "direction": "Удары в обход Ельца и на запад в тыл группировки противника; не единая стрелка из Тулы до Ельца.",
      "sourceIds": [
        "yelets-museum",
        "yelets-archive"
      ],
      "liberated": true,
      "place": "Елец",
      "lat": 52.622,
      "lon": 38.5,
      "day": 9,
      "sourceURLs": [
        "https://hudotdel.eletsmuseum.ru/9-%D0%B4%D0%B5%D0%BA%D0%B0%D0%B1%D1%80%D1%8F-%D0%B4%D0%B5%D0%BD%D1%8C-%D0%BE%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D1%8F-%D0%B5%D0%BB%D1%8C%D1%86%D0%B0-%D0%BE%D1%82/",
        "https://pamyat-naroda.ru/ops/eletskaya-nastupatelnaya-operatsiya/"
      ],
      "team": "south"
    },
    {
      "id": "kalinin-order",
      "placeId": "kalinin",
      "date": "1941-12-10",
      "title": "Продолжить наступление на Калинин",
      "type": "order",
      "fact": "Приказ Калининского фронта от 10 декабря ставил задачу продолжать наступление и овладеть городом. Сам факт такой задачи помогает отличить план от уже достигнутого результата.",
      "front": "Калининский",
      "direction": "Направления для точной стрелки требуют полного текста приказа и карты. По одному каталожному заголовку траектории не восстанавливать.",
      "sourceIds": [
        "kalinin-order10"
      ],
      "liberated": false,
      "optional": true,
      "place": "Калинин",
      "lat": 56.86,
      "lon": 35.91,
      "day": 10,
      "sourceURLs": [
        "https://docs.historyrussia.org/ru/indexes/values/994290"
      ],
      "team": "north"
    },
    {
      "id": "yelets-first-phase",
      "placeId": "yelets",
      "date": "1941-12-10",
      "title": "Первый этап Елецкой операции",
      "type": "phase",
      "fact": "К 10 декабря завершался этап прорыва и выхода в тыл Елецкой группировки. Следующий этап операции относится к 11–16 декабря, за пределами квеста.",
      "front": "Юго-Западный",
      "direction": "Общее развитие наступления на запад и северо-запад; маркер города обозначает район операции, не новую точку освобождения.",
      "sourceIds": [
        "yelets-museum"
      ],
      "liberated": false,
      "place": "Елец",
      "lat": 52.622,
      "lon": 38.5,
      "day": 10,
      "sourceURLs": [
        "https://hudotdel.eletsmuseum.ru/9-%D0%B4%D0%B5%D0%BA%D0%B0%D0%B1%D1%80%D1%8F-%D0%B4%D0%B5%D0%BD%D1%8C-%D0%BE%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D1%8F-%D0%B5%D0%BB%D1%8C%D1%86%D0%B0-%D0%BE%D1%82/"
      ],
      "team": "south"
    }
  ],
  "sources": [
    {
      "id": "kalinin-chronicle",
      "title": "Оборона и освобождение Калинина: хроника",
      "publisher": "Тверская областная универсальная научная библиотека им. А. М. Горького",
      "url": "https://tvervov.tverlib.ru/kalinin/chronicle.html",
      "type": "региональная библиотечная хроника с библиографией"
    },
    {
      "id": "kalinin-report",
      "title": "Донесение штаба Калининского фронта, 5 декабря 1941",
      "publisher": "Электронная библиотека исторических документов; ЦАМО",
      "url": "https://docs.historyrussia.org/ru/nodes/253689",
      "type": "первичный документ; ЦАМО, ф. 213, оп. 2002, д. 10, л. 163"
    },
    {
      "id": "kalinin-order10",
      "title": "Приказ о продолжении наступления на Калинин, 10 декабря",
      "publisher": "Электронная библиотека исторических документов; ЦАМО",
      "url": "https://docs.historyrussia.org/ru/indexes/values/994290",
      "type": "каталожная запись первичного документа № 14от от 10.12.1941",
      "accessNote": "Проверены название и дата в каталоге. Полный текст приказа не извлечён; дословные цитаты из него не использовать."
    },
    {
      "id": "yakhroma-official",
      "title": "Историческая справка: Перемиловская высота и освобождение Яхромы",
      "publisher": "Главное управление культурного наследия Московской области",
      "url": "https://gukn.mosreg.ru/download/document/14690110",
      "type": "официальная историческая справка об объекте культурного наследия",
      "accessNote": "В индексируемом тексте: 7 декабря артиллерийский огонь обеспечил прорыв; 8 декабря Яхрома полностью освобождена. Полный PDF через браузерный инструмент открывается нестабильно."
    },
    {
      "id": "kryukovo-museum",
      "title": "Здесь будет Зеленоград",
      "publisher": "Музей Москвы / Музей Зеленограда",
      "url": "https://mosmuseum.ru/exhibitions/p/zdes-budet-zelenograd/",
      "type": "официальная музейная экспозиция",
      "accessNote": "Музей описывает бои у станции Крюково с 30 ноября по 8 декабря. Для конкретного дня освобождения также использована публикация Центрального музея Росгвардии."
    },
    {
      "id": "kryukovo-rosguard",
      "title": "Материалы Центрального музея Росгвардии о боях под Москвой",
      "publisher": "Росгвардия / Центральный музей Росгвардии",
      "url": "https://06.rosguard.gov.ru/News/Article/centralnyj-muzej-rosgvardii-organizoval-peredvizhnuyu-vystavku-k-pamyatnoj-datednyu-neizvestnogo-soldata",
      "type": "официальная музейная публикация",
      "accessNote": "В индексируемом тексте прямо указано овладение станцией 8 декабря. Время суток в других публикациях расходится; в квесте использовать только день."
    },
    {
      "id": "krasnaya-official",
      "title": "Территориальное планирование Лобни: историческая справка",
      "publisher": "Городской округ Лобня; НИиПИ градостроительства Московской области",
      "url": "https://xn--90athc1g.xn--p1ai/sflife/gradostroitelstvo/2020/2%20%D0%9F%D0%9E%D0%9B%D0%9E%D0%96%D0%95%D0%9D%D0%98%D0%95_%D0%9E_%D0%A2%D0%95%D0%A0%D0%A0%D0%98%D0%A2%D0%9E%D0%A0%D0%98%D0%90%D0%9B%D0%AC%D0%9D%D0%9E%D0%9C_%D0%9F%D0%9B%D0%90%D0%9D%D0%98%D0%A0%D0%9E%D0%92%D0%90%D0%9D%D0%98%D0%98_%282%29_PDF.pdf",
      "type": "официальный муниципальный документ",
      "accessNote": "Историческая часть указывает освобождение территории Лобни 8 декабря; названия современных территорий не равны границам поселений 1941 года."
    },
    {
      "id": "krasnaya-tourism",
      "title": "Лобня: где был остановлен враг",
      "publisher": "Туристический портал Московской области",
      "url": "https://around.msk.ru/places/cities/lobna-gorod-recnyh-caek-gde-byl-ostanovlen-vrag",
      "type": "региональный туристический портал",
      "accessNote": "Прямо называет 8 декабря датой освобождения Красной Поляны. Для квеста не использовать неподтверждённые истории о парадной форме или видимости Кремля."
    },
    {
      "id": "tula-document",
      "title": "Донесение Жукова о боях в районе Тулы, 6 декабря",
      "publisher": "Президентская библиотека; ЦАМО",
      "url": "https://www.prlib.ru/item/1863921",
      "collectionUrl": "https://www.prlib.ru/section/2210789",
      "type": "первичный документ; дата и содержание проверены по каталогу Президентской библиотеки"
    },
    {
      "id": "mikhailov-library",
      "title": "Память об освобождении Михайлова",
      "publisher": "Михайловская центральная районная библиотека им. А. С. Пушкина / Культура.РФ",
      "url": "https://www.culture.ru/events/6273316/knizhnaya-vystavka-v-serdcakh-i-knigakh-pamyat-o-voine",
      "type": "материал местного учреждения культуры"
    },
    {
      "id": "mikhailov-ryazan",
      "title": "Солдаты Победы: освобождение Михайлова",
      "publisher": "Рязанская областная универсальная научная библиотека им. Горького",
      "url": "https://info.rounb.ru/elbibl/BookMem/sp5.pdf",
      "type": "региональная книга памяти; с. 12 PDF",
      "accessNote": "Подтверждает наступление 10-й армии 6 декабря и освобождение Михайлова утром 7 декабря. Точное время и исключительное авторство одной дивизии не включать в тест."
    },
    {
      "id": "serprudy-primary",
      "title": "Документы 10-й армии за 7 декабря 1941",
      "publisher": "Научно-исследовательский институт гуманитарных наук при Правительстве Республики Мордовия",
      "url": "https://niign.ru/knigi/dlya-sajta-326-ya-diviziya-tom-1.pdf",
      "type": "публикация первичного документа; ЦАМО, ф. 466, оп. 5866, д. 596, л. 51",
      "accessNote": "Оперативная сводка №19 за 7 декабря, 20:00 сообщает овладение Серебряными Прудами и Михайловом."
    },
    {
      "id": "serprudy-museum",
      "title": "7 декабря на фронтах войны",
      "publisher": "Музей истории города Иркутска",
      "url": "https://irkmuseum.ru/archives/16738",
      "type": "музейная хронологическая публикация"
    },
    {
      "id": "venev-museum",
      "title": "История Венёва: годы войны",
      "publisher": "Венёвский краеведческий музей",
      "url": "https://muk-vkm.ru/istoriya-goroda-veneva-i-venevskogo-uezda/",
      "type": "официальная публикация местного музея"
    },
    {
      "id": "yelets-museum",
      "title": "Освобождение Ельца и Елецкая операция",
      "publisher": "Художественный музей г. Ельца, филиал Елецкого городского краеведческого музея",
      "url": "https://hudotdel.eletsmuseum.ru/9-%D0%B4%D0%B5%D0%BA%D0%B0%D0%B1%D1%80%D1%8F-%D0%B4%D0%B5%D0%BD%D1%8C-%D0%BE%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D1%8F-%D0%B5%D0%BB%D1%8C%D1%86%D0%B0-%D0%BE%D1%82/",
      "type": "официальная публикация местного музея"
    },
    {
      "id": "yelets-archive",
      "title": "Елецкая наступательная операция",
      "publisher": "Память народа / Министерство обороны РФ",
      "url": "https://pamyat-naroda.ru/ops/eletskaya-nastupatelnaya-operatsiya/",
      "type": "архивный портал; период операции 6–16 декабря 1941"
    }
  ],
  "questions": [
    {
      "id": "q1",
      "question": "Какой фронт начал наступление 5 декабря, согласно тверской хронике?",
      "choices": [
        "Калининский",
        "Ленинградский",
        "Дальневосточный"
      ],
      "answerIndex": 0,
      "explanation": "Начало Калининской операции отмечено 5 декабря; освобождение самого Калинина произошло позже.",
      "sourceIds": [
        "kalinin-chronicle"
      ],
      "sourceURLs": [
        "https://tvervov.tverlib.ru/kalinin/chronicle.html"
      ],
      "team": "north"
    },
    {
      "id": "q2",
      "question": "Можно ли пометить Калинин освобождённым 10 декабря?",
      "choices": [
        "Да, начало операции равно освобождению города",
        "Нет, 10 декабря задача овладеть городом ещё сохранялась",
        "Да, все города карты освобождены одновременно"
      ],
      "answerIndex": 1,
      "explanation": "Начало наступления, приказ и достигнутый результат — разные события. Калинин освобождён 16 декабря, вне временного окна квеста.",
      "sourceIds": [
        "kalinin-order10",
        "kalinin-chronicle"
      ],
      "sourceURLs": [
        "https://docs.historyrussia.org/ru/indexes/values/994290",
        "https://tvervov.tverlib.ru/kalinin/chronicle.html"
      ],
      "team": "north"
    },
    {
      "id": "q3",
      "question": "В какой день Яхрома была полностью освобождена?",
      "choices": [
        "5 декабря",
        "7 декабря",
        "8 декабря"
      ],
      "answerIndex": 2,
      "explanation": "7 декабря — предшествующий артиллерийский прорыв; официальная справка относит полное освобождение к 8 декабря.",
      "sourceIds": [
        "yakhroma-official"
      ],
      "sourceURLs": [
        "https://gukn.mosreg.ru/download/document/14690110"
      ],
      "team": "west"
    },
    {
      "id": "q4",
      "question": "Какие два пункта названы в сводке 10-й армии за 7 декабря как занятые советскими войсками?",
      "choices": [
        "Клин и Калинин",
        "Михайлов и Серебряные Пруды",
        "Истра и Волоколамск"
      ],
      "answerIndex": 1,
      "explanation": "Сопоставление донесения с картой позволяет связать населённые пункты с датой и действующей армией.",
      "sourceIds": [
        "serprudy-primary"
      ],
      "sourceURLs": [
        "https://niign.ru/knigi/dlya-sajta-326-ya-diviziya-tom-1.pdf"
      ],
      "team": "south"
    },
    {
      "id": "q5",
      "question": "Какой род войск особенно важен в карточке освобождения Венёва?",
      "choices": [
        "Кавалерия",
        "Морской флот",
        "Дальняя авиация как единственный участник"
      ],
      "answerIndex": 0,
      "explanation": "Местный музей связывает освобождение города с 1-м гвардейским кавалерийским корпусом П. А. Белова. Нельзя изображать все наступающие части только танками.",
      "sourceIds": [
        "venev-museum"
      ],
      "sourceURLs": [
        "https://muk-vkm.ru/istoriya-goroda-veneva-i-venevskogo-uezda/"
      ],
      "team": "south"
    },
    {
      "id": "q6",
      "question": "Завершилась ли Елецкая операция с освобождением города 9 декабря?",
      "choices": [
        "Да, в тот же день",
        "Нет, операция продолжалась до 16 декабря",
        "Она началась только после 10 декабря"
      ],
      "answerIndex": 1,
      "explanation": "Освобождение города — эпизод более длительной операции. Квест заканчивается 10 декабря и показывает только её первую часть.",
      "sourceIds": [
        "yelets-museum",
        "yelets-archive"
      ],
      "sourceURLs": [
        "https://hudotdel.eletsmuseum.ru/9-%D0%B4%D0%B5%D0%BA%D0%B0%D0%B1%D1%80%D1%8F-%D0%B4%D0%B5%D0%BD%D1%8C-%D0%BE%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D1%8F-%D0%B5%D0%BB%D1%8C%D1%86%D0%B0-%D0%BE%D1%82/",
        "https://pamyat-naroda.ru/ops/eletskaya-nastupatelnaya-operatsiya/"
      ],
      "team": "south"
    }
  ],
  "contextEvents": [
    {
      "id": "tula-report",
      "placeId": "tula",
      "date": "1941-12-06",
      "title": "Донесение о боях под Тулой",
      "type": "document",
      "fact": "Жуков сообщил Ставке об активизации противника в районе Тулы. Город удерживали советские войска; отметка этой даты не означает его освобождения.",
      "front": "Западный",
      "direction": "Район Тулы — южный участок борьбы за подступы к Москве. Конкретную атаку по каталожному заголовку не рисовать.",
      "sourceIds": [
        "tula-document"
      ],
      "liberated": false,
      "place": "Тула",
      "lat": 54.19,
      "lon": 37.62,
      "day": 6,
      "sourceURLs": [
        "https://www.prlib.ru/item/1863921"
      ],
      "team": "south-team"
    }
  ],
  "chronologyPitfalls": [
    "5 декабря — начало контрнаступления, а не освобождение Москвы: столица не была захвачена.",
    "Калинин освобождён 16 декабря, Клин — 15 декабря, Истра — 11 декабря, Солнечногорск — 12 декабря. Эти освобождения нельзя переносить в окно 5–10 декабря.",
    "По Яхроме различать артиллерийский прорыв 7 декабря и полное освобождение 8 декабря.",
    "По Крюкову надёжно использовать день 8 декабря; не давать оценочный тест на точное время суток.",
    "Дата публикации современной музейной статьи не равна дате события 1941 года.",
    "Тулу удержали, а не освободили после оккупации. Каталог донесения от 6 декабря не доказывает конкретную траекторию части.",
    "В каталогах встречается разная периодизация Тульской операции: не делать спорный день её начала самостоятельным тестом без согласованного учебного источника.",
    "Рогачёво: в доступных публикациях есть разночтения 8/9 декабря. В этот проверяемый набор оно не включено; сначала нужны сверка первичных донесений и согласование музейного специалиста.",
    "Не показывать освобождение Сталиногорска 10 декабря без уточнения части города и источника: в публикациях есть расхождения 10/11/12 декабря. В набор не включено.",
    "Город Зеленоград основан после войны. На историческом слое нужен топоним Крюково, современное название допустимо в пояснении.",
    "Красная Поляна в этом квесте находится в нынешней Лобне, не в Сочи.",
    "Направления наступления разных армий и фронтов не превращаются в один маршрут танка через все пункты.",
    "Количество условных фигурок танков и солдат не отражает состав или численность реальных войск.",
    "Линия фронта по дням требует отдельной геопривязки архивной карты. Из координат городских центров нельзя восстановить точную линию фронта."
  ],
  "coordinatePolicy": "Все координаты — округлённые современные центры населённых пунктов или станций для учебной карты. Это не координаты штабов, подразделений, боевых порядков, рубежей или мест гибели. На карте нужен видимый текст: «Учебная схема. Движение войск показано условно». Общие направления нельзя выдавать за точные маршруты конкретных частей.",
  "renderPolicy": "Не окрашивать Калинин освобождённым до 16 декабря. Тулу не обозначать освобождённой: город не был захвачен. Анимированные танки, пехота и конница — условные обозначения, их количество не равно исторической численности. Командные маршруты ниже — порядок работы учеников, а не путь одной армии."
};
