// Тематические пакеты. Фразы раздела становятся карточками (группа p_<id>),
// словарь раздела — группа из VOCAB.
window.PACKS = [
{
  id: 'car', title: 'Покупка машины', short: 'Машина', icon: 'car',
  desc: 'Объявления, звонок продавцу, осмотр, торг, документы и сервис.',
  sections: [
  {
    id: 'anunt', title: 'Читаем объявление', vocab: 'c_anunt',
    intro: `<p>Объявления на Autovit и OLX пишут коротко, часто без глаголов. Обращай внимание на слова <i>motorină</i> (дизель), <i>înmatriculat RO</i> (уже на румынском учёте), <i>istoric service</i>, <i>fără accident</i>.</p>
<p><b>CP</b> = <i>cai putere</i>, лошадиные силы. <b>TVA</b> — НДС, важен при покупке у фирмы.</p>`,
    phrases: [
      ['Vând Land Rover Discovery Sport, 2016, 2.0 diesel, 180 CP.', 'Продаю Land Rover Discovery Sport, 2016, 2.0 дизель, 180 л.с.'],
      ['Mașina se află în București.', 'Машина находится в Бухаресте.'],
      ['Recent adusă din Germania.', 'Недавно пригнана из Германии.'],
      ['Înmatriculată RO, ITP valabil.', 'На румынском учёте, техосмотр действует.'],
      ['Istoric service complet la reprezentanță.', 'Полная история обслуживания у официального дилера.'],
      ['Fără accident, nevopsită.', 'Без ДТП, не крашена.'],
      ['Distribuția schimbată la 150.000 km.', 'ГРМ заменён на 150 000 км.'],
      ['Preț ușor negociabil la vizionare.', 'Небольшой торг при осмотре.'],
      ['Nu accept schimburi.', 'Обмен не предлагать.'],
      ['Rog seriozitate.', 'Просьба беспокоить только серьёзных покупателей.']
    ]
  },
  {
    id: 'apel', title: 'Звонок и переписка с продавцом', vocab: 'c_apel',
    intro: `<p>С продавцом говори на «вы»: глаголы во множественном числе (<i>aveți, vindeți</i>). <i>o</i> во фразах вроде <i>De ce o vindeți?</i> — это «её» (машину).</p>
<p>Не стесняйся сразу сказать, что ты не носитель языка: румыны обычно охотно говорят медленнее.</p>`,
    phrases: [
      ['Bună ziua, vă sun pentru anunțul cu Land Rover-ul.', 'Добрый день, звоню по объявлению о Land Rover.'],
      ['Mașina mai este disponibilă?', 'Машина ещё продаётся?'],
      ['Câți kilometri are în realitate?', 'Какой у неё реальный пробег?'],
      ['Are carte de service?', 'Есть сервисная книжка?'],
      ['A fost schimbat lanțul de distribuție? La câți kilometri?', 'Цепь ГРМ меняли? На каком пробеге?'],
      ['Aveți facturi pentru lucrări?', 'Есть чеки за работы?'],
      ['A avut mașina vreun accident?', 'Машина была в ДТП?'],
      ['Câți proprietari a avut?', 'Сколько было владельцев?'],
      ['De când o aveți?', 'Как давно она у вас?'],
      ['De ce o vindeți?', 'Почему вы её продаёте?'],
      ['Pot să vin să o văd mâine?', 'Могу я приехать посмотреть её завтра?'],
      ['Unde se află mașina?', 'Где находится машина?'],
      ['Pot să vă scriu pe WhatsApp?', 'Могу написать вам в WhatsApp?'],
      ['Vorbiți puțin mai rar, vă rog, nu sunt vorbitor nativ.', 'Говорите чуть медленнее, пожалуйста, я не носитель языка.']
    ]
  },
  {
    id: 'inspectie', title: 'Осмотр и тест-драйв', vocab: 'c_inspectie',
    intro: `<p>Главная просьба заранее — не прогревать двигатель до твоего приезда: <i>Vă rog să nu porniți motorul înainte să ajung.</i></p>
<p><i>martor</i> — любая контрольная лампа на приборке; <i>martorul de motor</i> — check engine.</p>`,
    phrases: [
      ['Vă rog să nu porniți motorul înainte să ajung.', 'Пожалуйста, не заводите двигатель до моего приезда.'],
      ['Aș vrea să pornesc motorul la rece.', 'Я хотел бы завести двигатель на холодную.'],
      ['Pot să fac un test drive?', 'Можно сделать тест-драйв?'],
      ['Se aprinde vreun martor în bord?', 'Горит какая-нибудь лампа на приборке?'],
      ['Am observat o zgârietură aici.', 'Я заметил здесь царапину.'],
      ['Aici a fost vopsită?', 'Здесь крашено?'],
      ['Cutia de viteze smucește puțin.', 'Коробка немного дёргает.'],
      ['Se aude un zgomot din față.', 'Слышен шум спереди.'],
      ['Pierde ulei?', 'Течёт масло?'],
      ['Anvelopele sunt destul de uzate.', 'Шины довольно изношены.'],
      ['Pot să văd seria de șasiu?', 'Можно посмотреть VIN?'],
      ['Aș vrea să o duc la o verificare la reprezentanță.', 'Я хотел бы отвезти её на проверку к дилеру.'],
      ['Cine plătește verificarea?', 'Кто платит за проверку?']
    ]
  },
  {
    id: 'negociere', title: 'Торг и оплата', vocab: 'c_negociere',
    intro: `<p><i>a bate palma</i> — «ударить по рукам», так говорят о заключённой сделке. Задаток (<i>avans</i>) оставляй только под расписку (<i>chitanță</i>).</p>`,
    phrases: [
      ['Care este ultimul preț?', 'Какая последняя цена?'],
      ['Prețul mi se pare cam mare.', 'Цена кажется мне великоватой.'],
      ['Trebuie să schimb anvelopele și plăcuțele.', 'Мне нужно менять шины и колодки.'],
      ['Vă pot oferi zece mii cinci sute de euro.', 'Могу предложить вам 10 500 евро.'],
      ['Dacă lăsați la unsprezece mii, batem palma.', 'Если уступите до 11 000, по рукам.'],
      ['Plătesc prin transfer bancar.', 'Я плачу банковским переводом.'],
      ['Pot să las un avans azi.', 'Могу оставить задаток сегодня.'],
      ['Îmi dați o chitanță pentru avans?', 'Дадите мне расписку за задаток?'],
      ['Mă mai gândesc și vă sun.', 'Я ещё подумаю и перезвоню вам.']
    ]
  },
  {
    id: 'acte', title: 'Документы', vocab: 'c_acte',
    intro: `<p>Здесь только язык. Саму процедуру регистрации (сроки, куда идти, какие бумаги) проверим отдельно ближе к покупке — правила меняются.</p>`,
    phrases: [
      ['Facem contractul de vânzare-cumpărare.', 'Оформим договор купли-продажи.'],
      ['Aveți cartea de identitate a vehiculului?', 'У вас есть паспорт транспортного средства?'],
      ['Pe cine este înmatriculată mașina?', 'На кого зарегистрирована машина?'],
      ['Mașina are ITP valabil până în iulie.', 'Техосмотр действует до июля.'],
      ['Am nevoie de RCA ca să o înmatriculez.', 'Мне нужна автогражданка, чтобы поставить её на учёт.'],
      ['Unde trebuie să plătesc impozitul?', 'Где нужно платить налог?'],
      ['Am permis de ședere în România.', 'У меня вид на жительство в Румынии.'],
      ['Am nevoie de o copie după buletin.', 'Мне нужна копия удостоверения личности.'],
      ['Semnați aici, vă rog.', 'Подпишите здесь, пожалуйста.'],
      ['Cât durează înmatricularea?', 'Сколько длится постановка на учёт?']
    ]
  },
  {
    id: 'service', title: 'Сервис и шиномонтаж', vocab: 'c_service',
    intro: `<p><i>manoperă</i> — стоимость работы отдельно от запчастей (<i>piese</i>). <i>vulcanizare</i> — так называют шиномонтаж.</p>`,
    phrases: [
      ['Aș vrea să fac o programare pentru revizie.', 'Я хотел бы записаться на ТО.'],
      ['Când aveți loc liber?', 'Когда у вас есть свободное время?'],
      ['Vreau schimb de ulei și toate filtrele.', 'Мне нужна замена масла и всех фильтров.'],
      ['Îmi puteți face o ofertă de preț?', 'Можете сделать мне смету?'],
      ['Cât costă manopera?', 'Сколько стоит работа?'],
      ['Folosiți piese originale?', 'Вы используете оригинальные запчасти?'],
      ['Vă rog să mă sunați înainte să schimbați ceva.', 'Пожалуйста, позвоните мне, прежде чем что-то менять.'],
      ['Când pot să ridic mașina?', 'Когда я могу забрать машину?'],
      ['Se aprinde martorul de motor.', 'Горит check engine.'],
      ['Am nevoie de anvelope de iarnă.', 'Мне нужны зимние шины.'],
      ['Are garanție lucrarea?', 'На работу есть гарантия?']
    ]
  }
  ]
}
];
