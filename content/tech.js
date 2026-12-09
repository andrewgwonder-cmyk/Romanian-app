// Пакет «Устройство автомобиля»: детали по системам.
// Словарь каждой системы — группа t_<id>; по ней работают карточки и тренажёр «Какая система?».
Object.assign(window.VOCAB, {
t_motor: [
  ['bloc motor','блок цилиндров'], ['chiulasă','головка блока (ГБЦ)'], ['garnitură de chiulasă','прокладка ГБЦ'],
  ['capac culbutori','клапанная крышка'], ['garnitură capac culbutori','прокладка клапанной крышки'],
  ['piston','поршень','мн. pistoane'], ['segmenți','поршневые кольца'], ['bielă','шатун'],
  ['arbore cotit (vibrochen)','коленвал'], ['arbore cu came','распредвал'], ['supapă','клапан','мн. supape'],
  ['baie de ulei','масляный поддон'], ['pompă de ulei','масляный насос'], ['jojă de ulei','щуп масла'],
  ['bușon de golire','сливная пробка'], ['filtru de ulei','масляный фильтр'], ['simering','сальник'],
  ['garnitură','прокладка'], ['tampon motor (suport motor)','подушка двигателя'],
  ['galerie de admisie','впускной коллектор'], ['galerie de evacuare','выпускной коллектор'],
  ['clapetă de accelerație','дроссельная заслонка'], ['debitmetru de aer','расходомер воздуха (ДМРВ)'],
  ['filtru de aer','воздушный фильтр'], ['bujie','свеча зажигания','мн. bujii'],
  ['bujie incandescentă','свеча накаливания'], ['bobină de inducție','катушка зажигания'],
  ['volantă cu masă dublă','двухмассовый маховик'], ['compresie','компрессия'], ['consum de ulei','расход масла']
],
t_distrib: [
  ['lanț de distribuție','цепь ГРМ'], ['curea de distribuție','ремень ГРМ'], ['kit de distribuție','комплект ГРМ'],
  ['întinzător de lanț','натяжитель цепи'], ['patină de glisare (glisieră)','успокоитель / направляющая цепи'],
  ['roată dințată','шестерня, звёздочка'], ['rolă întinzătoare','натяжной ролик'], ['rolă de ghidaj','обводной ролик'],
  ['curea de accesorii','приводной (поликлиновой) ремень'], ['întinzător de curea','натяжитель ремня'],
  ['fulie','шкив'], ['fulie arbore cotit','шкив коленвала (демпфер)'],
  ['lanț întins (alungit)','растянутая цепь'], ['zgomot de lanț','шум цепи']
],
t_racire: [
  ['radiator','радиатор'], ['pompă de apă','помпа'], ['termostat','термостат'],
  ['vas de expansiune','расширительный бачок'], ['lichid de răcire (antigel)','охлаждающая жидкость (антифриз)'],
  ['furtun','шланг','мн. furtunuri'], ['colier','хомут','мн. coliere'], ['electroventilator','вентилятор радиатора'],
  ['răcitor de ulei','масляный радиатор'], ['răcitor EGR','охладитель EGR'], ['calorifer','радиатор печки'],
  ['senzor de temperatură','датчик температуры'], ['bușon vas de expansiune','крышка расширительного бачка'],
  ['supraîncălzire','перегрев'], ['furtun crăpat','треснувший шланг']
],
t_alim: [
  ['rezervor','топливный бак'], ['pompă de combustibil','топливный насос'], ['filtru de motorină','фильтр дизтоплива'],
  ['injector','форсунка','мн. injectoare'], ['pompă de înaltă presiune','ТНВД'], ['rampă comună','топливная рампа (common rail)'],
  ['turbosuflantă (turbină)','турбина'], ['intercooler','интеркулер'], ['furtun intercooler','патрубок интеркулера'],
  ['supapă EGR','клапан EGR'], ['filtru de particule (DPF)','сажевый фильтр'], ['regenerare DPF','регенерация сажевого фильтра'],
  ['catalizator','катализатор'], ['sondă lambda','лямбда-зонд'], ['tobă de eșapament','глушитель'],
  ['eșapament','выхлопная система'], ['AdBlue','AdBlue (мочевина)'], ['joc la turbină','люфт турбины']
],
t_transm: [
  ['cutie de viteze','коробка передач'], ['cutie automată','АКПП'], ['ulei de cutie','масло КПП'],
  ['convertizor de cuplu','гидротрансформатор'], ['ambreiaj','сцепление'], ['kit de ambreiaj','комплект сцепления'],
  ['disc de ambreiaj','диск сцепления'], ['placă de presiune','корзина сцепления'], ['rulment de presiune','выжимной подшипник'],
  ['cilindru de ambreiaj','цилиндр сцепления'], ['furcă de ambreiaj','вилка сцепления'], ['schimbător de viteze','рычаг КПП'],
  ['planetară','приводной вал (полуось)'], ['cap de planetară','ШРУС'], ['burduf de planetară','пыльник ШРУСа'],
  ['cardan','карданный вал'], ['cruce cardan','крестовина кардана'], ['diferențial','дифференциал'],
  ['cutie de transfer','раздаточная коробка'], ['cuplaj Haldex','муфта Haldex (полный привод)'],
  ['punte spate','задний мост'], ['simering de cutie','сальник КПП']
],
t_suspensie: [
  ['tren de rulare','ходовая часть'], ['amortizor','амортизатор','мн. amortizoare'], ['arc','пружина','мн. arcuri'],
  ['flanșă de amortizor','опора амортизатора'], ['burduf de amortizor','пыльник амортизатора'],
  ['braț de suspensie (bascula)','рычаг подвески'], ['bucșă','сайлентблок, втулка','мн. bucșe'],
  ['pivot','шаровая опора'], ['bară stabilizatoare','стабилизатор'], ['bieletă antiruliu','стойка стабилизатора'],
  ['bucșe bară stabilizatoare','втулки стабилизатора'], ['butuc de roată','ступица'], ['rulment de roată','ступичный подшипник'],
  ['fuzetă','поворотный кулак'], ['jantă','колёсный диск'], ['anvelopă','шина'], ['prezoane','колёсные болты'],
  ['suspensie pneumatică','пневмоподвеска'], ['bătăi în suspensie','стуки в подвеске'], ['joc','люфт']
],
t_directie: [
  ['casetă de direcție','рулевая рейка'], ['cap de bară','рулевой наконечник'], ['bieletă de direcție','рулевая тяга'],
  ['burduf casetă de direcție','пыльник рейки'], ['servodirecție','гидроусилитель руля'], ['pompă de servodirecție','насос ГУР'],
  ['direcție electrică','электроусилитель руля'], ['coloană de direcție','рулевая колонка'], ['volan','руль'],
  ['geometrie (unghiuri)','развал-схождение'], ['joc la volan','люфт руля'], ['trage stânga / dreapta','тянет влево / вправо']
],
t_frane: [
  ['disc de frână','тормозной диск'], ['plăcuțe de frână','тормозные колодки'], ['etrier','суппорт'],
  ['piston de etrier','поршень суппорта'], ['ghidaje de etrier','направляющие суппорта'], ['lichid de frână','тормозная жидкость'],
  ['pompă de frână','главный тормозной цилиндр'], ['servofrână','вакуумный усилитель тормозов'], ['pompă de vacuum','вакуумный насос'],
  ['furtun de frână','тормозной шланг'], ['conductă de frână','тормозная трубка'], ['frână de mână electrică','электрический стояночный тормоз'],
  ['senzor ABS','датчик ABS'], ['senzor de uzură','датчик износа колодок'], ['saboți','барабанные колодки']
],
t_electric: [
  ['baterie (acumulator)','аккумулятор'], ['alternator','генератор'], ['electromotor','стартер'],
  ['siguranță','предохранитель'], ['releu','реле'], ['cablaj','проводка'], ['calculator (ECU)','блок управления'],
  ['senzor','датчик'], ['far','фара'], ['stop','стоп-сигнал'], ['semnalizator','поворотник'], ['bec','лампочка'],
  ['ștergătoare','дворники'], ['macara de geam','стеклоподъёмник'], ['închidere centralizată','центральный замок'],
  ['compresor de aer condiționat','компрессор кондиционера'], ['freon','фреон'], ['aerotermă','вентилятор печки'],
  ['sistem start-stop','система старт-стоп'], ['scurgere de curent','утечка тока'], ['conector','разъём']
],
t_caroserie: [
  ['capotă','капот'], ['aripă','крыло','мн. aripi'], ['bară de protecție','бампер'], ['prag','порог'],
  ['portieră','дверь (автомобиля)'], ['haion','задняя дверь (багажника)'], ['portbagaj','багажник'],
  ['parbriz','лобовое стекло'], ['lunetă','заднее стекло'], ['oglindă','зеркало'], ['grilă','решётка радиатора'],
  ['plafon','потолок, крыша'], ['trapă','люк'], ['șasiu','рама, днище'], ['lonjeron','лонжерон'],
  ['scut motor','защита картера'], ['vopsea','краска'], ['chit','шпаклёвка'], ['grosimea vopselei','толщина ЛКП'],
  ['centură de siguranță','ремень безопасности'], ['airbag','подушка безопасности'], ['tapițerie','обивка салона'],
  ['garnitură de ușă','уплотнитель двери'], ['infiltrații de apă','протечки воды в салон']
]
});

window.PACKS.push({
  id: 'tech', title: 'Устройство автомобиля', short: 'Устройство', icon: 'wrench',
  desc: 'Детали по системам: двигатель, ГРМ, шланги и хомуты, коробка, подвеска, рулевое, тормоза, электрика, кузов.',
  sections: [
  { id: 'tmotor', title: 'Двигатель', vocab: 't_motor',
    intro: `<p>Слова для разговора о «сердце» машины. <i>Vibrochen</i> — разговорное название коленвала, в сервисе его услышишь чаще, чем <i>arbore cotit</i>.</p><p><i>Pierde ulei</i> — течёт масло, <i>consumă ulei</i> — расходует масло (уходит в угар).</p>`,
    phrases: [
      ['Motorul consumă ulei?', 'Двигатель расходует масло?'],
      ['Pierde ulei pe la garnitura capacului de culbutori.', 'Подтекает масло через прокладку клапанной крышки.'],
      ['Ați verificat compresia?', 'Вы проверяли компрессию?'],
      ['Tampoanele motor trebuie schimbate.', 'Подушки двигателя нужно менять.'],
      ['Volanta cu masă dublă a fost schimbată?', 'Двухмассовый маховик меняли?']
    ] },
  { id: 'tdistrib', title: 'ГРМ и навесное', vocab: 't_distrib',
    intro: `<p>Для Ingenium главный вопрос — цепь и всё вокруг неё: натяжитель, успокоители (<i>patine de glisare</i>), звёздочки. Спрашивай не только «меняли ли цепь», а «меняли ли весь комплект».</p>`,
    phrases: [
      ['S-a schimbat tot kitul de distribuție, cu întinzător și patine?', 'Меняли весь комплект ГРМ, с натяжителем и успокоителями?'],
      ['Se aude lanțul la pornirea la rece?', 'Слышна цепь при холодном пуске?'],
      ['Aveți factura pentru schimbul lanțului?', 'Есть счёт за замену цепи?'],
      ['Cureaua de accesorii scârțâie.', 'Приводной ремень свистит.'],
      ['Rola întinzătoare face zgomot.', 'Натяжной ролик шумит.']
    ] },
  { id: 'tracire', title: 'Охлаждение, шланги, хомуты', vocab: 't_racire',
    intro: `<p><i>Furtun</i> — любой шланг, <i>colier</i> — хомут. Если уровень антифриза падает, говорят <i>scade antigelul</i>.</p>`,
    phrases: [
      ['Scade nivelul de antigel?', 'Уходит антифриз?'],
      ['Furtunurile sunt crăpate.', 'Шланги потрескались.'],
      ['Colierul este slăbit.', 'Хомут ослаблен.'],
      ['Motorul s-a supraîncălzit vreodată?', 'Двигатель когда-нибудь перегревался?'],
      ['Pompa de apă a fost schimbată odată cu distribuția?', 'Помпу меняли вместе с ГРМ?']
    ] },
  { id: 'talim', title: 'Топливо, турбина, выхлоп', vocab: 't_alim',
    intro: `<p>Для дизеля важны форсунки, сажевый фильтр (<i>DPF, filtru de particule</i>) и EGR. Если продавец говорит <i>DPF scos</i> — фильтр удалён, на техосмотре это может быть проблемой.</p>`,
    phrases: [
      ['Are filtrul de particule original sau a fost scos?', 'Сажевый фильтр родной или удалён?'],
      ['Turbina are joc?', 'У турбины есть люфт?'],
      ['Injectoarele au fost verificate?', 'Форсунки проверяли?'],
      ['Scoate fum negru la accelerare.', 'Дымит чёрным при разгоне.'],
      ['Supapa EGR a fost curățată sau schimbată?', 'Клапан EGR чистили или меняли?']
    ] },
  { id: 'ttransm', title: 'Коробка, сцепление, привод', vocab: 't_transm',
    intro: `<p><i>Planetară</i> — полуось (приводной вал), <i>cap de planetară</i> — ШРУС. На Discovery Sport полный привод через муфту <i>Haldex</i> — масло в ней тоже меняют.</p>`,
    phrases: [
      ['S-a schimbat uleiul la cutia automată?', 'Меняли масло в АКПП?'],
      ['Viteza a doua intră greu.', 'Вторая передача включается туго.'],
      ['Se aude un zgomot la virare, de la capul de planetară.', 'Слышен звук при повороте, от ШРУСа.'],
      ['Burduful de planetară este rupt.', 'Пыльник ШРУСа порван.'],
      ['Ați făcut revizie la cuplajul Haldex?', 'Вы обслуживали муфту Haldex?']
    ] },
  { id: 'tsusp', title: 'Подвеска и ступицы', vocab: 't_suspensie',
    intro: `<p><i>Bucșă</i> — сайлентблок или втулка, <i>bascula</i> — разговорное название рычага. <i>Bate în față</i> — стучит спереди.</p>`,
    phrases: [
      ['Bate ceva în față pe denivelări.', 'Что-то стучит спереди на неровностях.'],
      ['Bucșele de la bascule sunt uzate.', 'Сайлентблоки рычагов изношены.'],
      ['Rulmentul de roată urlă.', 'Ступичный подшипник гудит.'],
      ['Bieletele antiruliu au joc.', 'У стоек стабилизатора люфт.'],
      ['Amortizoarele pierd ulei.', 'Амортизаторы текут.']
    ] },
  { id: 'tdir', title: 'Рулевое управление', vocab: 't_directie',
    intro: `<p><i>Casetă de direcție</i> — рулевая рейка. <i>Trage stânga</i> — тянет влево: может быть и развал-схождение, и подвеска.</p>`,
    phrases: [
      ['Caseta de direcție bate?', 'Рулевая рейка стучит?'],
      ['Are joc la volan.', 'Есть люфт руля.'],
      ['Mașina trage dreapta.', 'Машину тянет вправо.'],
      ['Capetele de bară trebuie schimbate.', 'Рулевые наконечники нужно менять.'],
      ['După schimb, trebuie făcută geometria.', 'После замены нужно сделать развал-схождение.']
    ] },
  { id: 'tfrane', title: 'Тормоза', vocab: 't_frane',
    intro: `<p><i>Etrier</i> — суппорт. <i>Discurile au prag</i> — на дисках буртик (износ).</p>`,
    phrases: [
      ['Discurile au prag și trebuie schimbate.', 'На дисках буртик, их нужно менять.'],
      ['Frâna de mână electrică dă eroare.', 'Электрический ручник выдаёт ошибку.'],
      ['Etrierul se blochează.', 'Суппорт клинит.'],
      ['Când s-a schimbat lichidul de frână?', 'Когда меняли тормозную жидкость?'],
      ['Pedala de frână este moale.', 'Педаль тормоза мягкая.']
    ] },
  { id: 'telectric', title: 'Электрика и климат', vocab: 't_electric',
    intro: `<p><i>Electromotor</i> — стартер (не путать с «электромотором»). <i>Scurgere de curent</i> — утечка тока, из-за неё садится аккумулятор.</p>`,
    phrases: [
      ['Bateria se descarcă peste noapte.', 'Аккумулятор садится за ночь.'],
      ['Aerul condiționat răcește bine?', 'Кондиционер хорошо холодит?'],
      ['Toate geamurile electrice funcționează?', 'Все электростеклоподъёмники работают?'],
      ['Se aprinde martorul de baterie.', 'Горит лампа аккумулятора.'],
      ['Pot să conectez un tester de diagnoză?', 'Можно подключить диагностический сканер?']
    ] },
  { id: 'tcaros', title: 'Кузов и салон', vocab: 't_caroserie',
    intro: `<p>С толщиномером проверяй <i>grosimea vopselei</i>: заметно бо́льшая толщина обычно значит перекрас или шпаклёвку (<i>chit</i>).</p>`,
    phrases: [
      ['Aripa din față a fost revopsită.', 'Переднее крыло перекрашено.'],
      ['Are chit pe portiera din spate.', 'На задней двери шпаклёвка.'],
      ['Pragurile au rugină.', 'На порогах ржавчина.'],
      ['Intră apă în habitaclu?', 'Протекает вода в салон?'],
      ['Pot să măsor grosimea vopselei?', 'Можно измерить толщину краски?']
    ] }
  ]
});
