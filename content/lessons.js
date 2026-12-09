// Уроки курса. Типы упражнений:
//  c — выбор: {t:'c', q, o:[варианты], a:индекс верного}
//  i — ввод:  {t:'i', q, a:[допустимые ответы]}
//  o — собрать фразу: {t:'o', q:перевод, a:'фраза'}
//  test:1 — вопрос входит в тест уровня
window.LESSONS = [
{
  id: 'a1-1', level: 'A1', title: 'Чтение и приветствия', vocab: 'l1',
  intro: `
<p>Румынский читается почти так, как пишется. Ударение на письме не ставится — его запоминают вместе со словом (озвучка 🔊 поможет).</p>
<h3>Особые буквы</h3>
<ul>
<li><b>ă</b> — короткий неясный звук, как безударное «а» в слове «к<u>о</u>мната»: <i>casă</i>.</li>
<li><b>â</b> и <b>î</b> — один и тот же звук, близкий к русскому «ы»: <i>român</i>, <i>înțeleg</i>. <b>î</b> пишут в начале и в конце слова, <b>â</b> — в середине.</li>
<li><b>ș</b> = «ш»: <i>mașină</i>. <b>ț</b> = «ц»: <i>mulțumesc</i>.</li>
</ul>
<h3>Сочетания с c и g</h3>
<table class="tbl">
<tr><td><b>ce, ci</b></td><td>че, чи</td><td><i>cinci</i> — пять</td></tr>
<tr><td><b>che, chi</b></td><td>ке, ки</td><td><i>cheie</i> — ключ</td></tr>
<tr><td><b>ge, gi</b></td><td>дже, джи</td><td><i>ger</i> — мороз</td></tr>
<tr><td><b>ghe, ghi</b></td><td>ге, ги</td><td><i>ghid</i> — гид</td></tr>
</table>
<p>Конечное <b>-i</b> после согласной почти не слышно, оно лишь смягчает её: <i>frați</i> ≈ «фраць». Слова <i>eu, este, el, ea</i> читаются с лёгким «й» в начале: «йеу», «йесте».</p>
<p>С незнакомыми и старшими говорят на «вы» — <i>dumneavoastră</i>, с глаголом во множественном числе: <i>Vorbiți engleză?</i></p>`,
  examples: [
    ['Bună ziua!', 'Добрый день! (самое универсальное приветствие)'],
    ['Bună dimineața!', 'Доброе утро!'],
    ['Bună seara!', 'Добрый вечер!'],
    ['Salut!', 'Привет! (неформально)'],
    ['La revedere!', 'До свидания!'],
    ['Mulțumesc!', 'Спасибо!'],
    ['Vă rog.', 'Пожалуйста (прошу).'],
    ['Cu plăcere.', 'Пожалуйста (в ответ на «спасибо»).'],
    ['Scuzați-mă.', 'Извините.'],
    ['Nu înțeleg.', 'Я не понимаю.'],
    ['Vorbiți mai rar, vă rog.', 'Говорите медленнее, пожалуйста.'],
    ['Mă numesc Andriy.', 'Меня зовут Андрей.']
  ],
  ex: [
    {t:'c', q:'Как читается «ce»?', o:['че','ке','се','це'], a:0, test:1},
    {t:'c', q:'Как читается «chi»?', o:['ки','чи','хи','щи'], a:0},
    {t:'c', q:'Как читается «ghe»?', o:['ге','дже','хе','же'], a:0},
    {t:'c', q:'Буква ț читается как…', o:['ц','т','ч','ть'], a:0},
    {t:'c', q:'«Cu plăcere» — это…', o:['Пожалуйста (в ответ на спасибо)','Спасибо','Извините','До свидания'], a:0, test:1},
    {t:'i', q:'Спасибо!', a:['mulțumesc']},
    {t:'i', q:'Добрый день!', a:['bună ziua']},
    {t:'o', q:'Говорите медленнее, пожалуйста.', a:'Vorbiți mai rar, vă rog.'}
  ]
},
{
  id: 'a1-2', level: 'A1', title: 'Род и артикли un / o', vocab: 'l2',
  intro: `
<p>В румынском <b>три рода</b>: мужской, женский и средний. Средний ведёт себя как мужской в единственном числе и как женский во множественном.</p>
<h3>Неопределённый артикль</h3>
<ul>
<li><b>un</b> — мужской и средний род: <i>un om</i> (человек), <i>un motor</i> (двигатель).</li>
<li><b>o</b> — женский род: <i>o mașină</i> (машина), <i>o casă</i> (дом).</li>
</ul>
<p>Слова женского рода обычно оканчиваются на <b>-ă</b>, <b>-e</b> или <b>-a</b>: <i>casă, carte, cafea</i>.</p>
<h3>Множественное число</h3>
<table class="tbl">
<tr><td>муж.</td><td>-i</td><td><i>prieten → prieteni</i></td></tr>
<tr><td>жен.</td><td>-e / -i</td><td><i>casă → case, mașină → mașini</i></td></tr>
<tr><td>сред.</td><td>-uri / -e</td><td><i>drum → drumuri, motor → motoare</i></td></tr>
</table>
<h3>Один, два</h3>
<p><b>doi</b> — с мужским родом, <b>două</b> — с женским и средним: <i>doi prieteni, două mașini, două motoare</i>.</p>
<p><b>niște</b> — «какие-то, несколько»: <i>niște acte</i> — какие-то документы.</p>`,
  examples: [
    ['un om și o femeie', 'мужчина (человек) и женщина'],
    ['un prieten, doi prieteni', 'один друг, два друга'],
    ['o mașină, două mașini', 'одна машина, две машины'],
    ['un motor, două motoare', 'один двигатель, два двигателя'],
    ['un drum lung', 'длинная дорога'],
    ['o cheie', 'ключ'],
    ['niște acte', 'какие-то документы'],
    ['o pisică și un câine', 'кошка и собака']
  ],
  ex: [
    {t:'c', q:'___ mașină', o:['o','un'], a:0, test:1},
    {t:'c', q:'___ motor', o:['un','o'], a:0},
    {t:'c', q:'___ casă', o:['o','un'], a:0},
    {t:'c', q:'___ motoare (два двигателя)', o:['două','doi'], a:0, test:1},
    {t:'c', q:'___ prieteni (два друга)', o:['doi','două'], a:0},
    {t:'i', q:'Мн. число: mașină → …', a:['mașini']},
    {t:'i', q:'Мн. число: drum → …', a:['drumuri']},
    {t:'o', q:'две машины и один двигатель', a:'două mașini și un motor'}
  ]
},
{
  id: 'a1-3', level: 'A1', title: 'Определённый артикль на конце слова', vocab: 'l3',
  intro: `
<p>Главная особенность румынского: определённый артикль («этот, тот самый») <b>приклеивается к концу слова</b>.</p>
<h3>Единственное число</h3>
<table class="tbl">
<tr><td>муж./сред. на согласную</td><td>+ul</td><td><i>motor → motorul, preț → prețul</i></td></tr>
<tr><td>муж. на -e</td><td>+le</td><td><i>frate → fratele, câine → câinele</i></td></tr>
<tr><td>жен. на -ă</td><td>-ă → -a</td><td><i>mașină → mașina, casă → casa</i></td></tr>
<tr><td>жен. на -e</td><td>-e → -ea</td><td><i>carte → cartea</i></td></tr>
<tr><td>жен. на -ie</td><td>-ie → -ia</td><td><i>cheie → cheia</i></td></tr>
</table>
<h3>Множественное число</h3>
<table class="tbl">
<tr><td>муж. -i</td><td>+i</td><td><i>prieteni → prietenii</i></td></tr>
<tr><td>жен./сред.</td><td>+le</td><td><i>mașini → mașinile, motoare → motoarele</i></td></tr>
</table>
<p>После большинства предлогов артикль <b>отпадает</b>: <i>în mașină</i> — в машине, <i>pe masă</i> — на столе. Но с <b>cu</b> он остаётся: <i>cu mașina</i> — на машине.</p>`,
  examples: [
    ['Mașina este nouă.', 'Машина новая.'],
    ['Motorul este bun.', 'Двигатель хороший.'],
    ['Prețul este negociabil.', 'Цена договорная.'],
    ['Cheile sunt aici.', 'Ключи здесь.'],
    ['Actele sunt în mașină.', 'Документы в машине.'],
    ['Merg cu mașina.', 'Я еду на машине.'],
    ['Prietenul meu locuiește în Constanța.', 'Мой друг живёт в Констанце.']
  ],
  ex: [
    {t:'i', q:'С артиклем: motor → …', a:['motorul'], test:1},
    {t:'i', q:'С артиклем: mașină → …', a:['mașina'], test:1},
    {t:'i', q:'С артиклем: carte → …', a:['cartea']},
    {t:'c', q:'С артиклем: frate → …', o:['fratele','fratul','fratea','frateul'], a:0},
    {t:'c', q:'С артиклем: prieteni → …', o:['prietenii','prietenile','prietenul','prieteniul'], a:0},
    {t:'c', q:'С артиклем: mașini → …', o:['mașinile','mașinii','mașinele','mașinul'], a:0},
    {t:'o', q:'Цена договорная.', a:'Prețul este negociabil.'}
  ]
},
{
  id: 'a1-4', level: 'A1', title: 'Быть и иметь: a fi, a avea', vocab: 'l4',
  intro: `
<p>Два главных глагола. Местоимения обычно опускают — форма глагола и так показывает лицо.</p>
<table class="tbl">
<tr><th></th><th>a fi — быть</th><th>a avea — иметь</th></tr>
<tr><td>eu (я)</td><td>sunt</td><td>am</td></tr>
<tr><td>tu (ты)</td><td>ești</td><td>ai</td></tr>
<tr><td>el, ea (он, она)</td><td>este / e</td><td>are</td></tr>
<tr><td>noi (мы)</td><td>suntem</td><td>avem</td></tr>
<tr><td>voi (вы)</td><td>sunteți</td><td>aveți</td></tr>
<tr><td>ei, ele (они)</td><td>sunt</td><td>au</td></tr>
</table>
<p><b>este</b> в разговоре часто сокращают до <b>e</b>: <i>E bine.</i> — Хорошо.</p>
<p>Отрицание — <b>nu</b> перед глаголом: <i>Nu sunt acasă.</i> В разговоре <i>nu am</i> часто звучит как <b>n-am</b>.</p>
<p>Вежливое «вы» (<i>dumneavoastră</i>) использует форму <i>voi</i>: <i>Aveți timp?</i> — У вас есть время?</p>`,
  examples: [
    ['Sunt ucrainean.', 'Я украинец.'],
    ['Sunt marinar.', 'Я моряк.'],
    ['Am o pisică.', 'У меня есть кошка.'],
    ['Nu am mașină.', 'У меня нет машины.'],
    ['Mașina are o sută douăzeci de mii de kilometri.', 'У машины 120 000 км пробега.'],
    ['Aveți timp mâine?', 'У вас есть время завтра?'],
    ['E bine.', 'Хорошо.'],
    ['Suntem acasă.', 'Мы дома.']
  ],
  ex: [
    {t:'c', q:'noi ___ (a fi)', o:['suntem','sunteți','sunt','este'], a:0, test:1},
    {t:'c', q:'voi ___ (a avea)', o:['aveți','avem','au','are'], a:0},
    {t:'c', q:'ei ___ (a avea)', o:['au','are','avem','am'], a:0, test:1},
    {t:'c', q:'tu ___ (a fi)', o:['ești','este','sunt','ai'], a:0},
    {t:'i', q:'У меня есть машина.', a:['am o mașină','am mașină']},
    {t:'i', q:'Я не дома.', a:['nu sunt acasă']},
    {t:'o', q:'У машины нет ДТП (букв.: машина не имеет аварий).', a:'Mașina nu are accidente.'}
  ]
},
{
  id: 'a1-5', level: 'A1', title: 'Настоящее время: четыре группы глаголов', vocab: 'l5',
  intro: `
<p>Инфинитив употребляется с частицей <b>a</b>: <i>a lucra</i> — работать. По окончанию инфинитива глаголы делятся на 4 группы:</p>
<table class="tbl">
<tr><td>-a</td><td><i>a lucra → lucrez</i>, <i>a cumpăra → cumpăr</i></td></tr>
<tr><td>-ea</td><td><i>a vedea → văd</i></td></tr>
<tr><td>-e</td><td><i>a merge → merg</i></td></tr>
<tr><td>-i / -î</td><td><i>a vorbi → vorbesc</i>, <i>a dormi → dorm</i></td></tr>
</table>
<p>Часть глаголов на -a получает вставку <b>-ez</b>, часть на -i — <b>-esc</b>. Угадать нельзя, поэтому глагол учат сразу с формой «я».</p>
<table class="tbl">
<tr><th></th><th>a lucra</th><th>a merge</th><th>a vorbi</th></tr>
<tr><td>eu</td><td>lucrez</td><td>merg</td><td>vorbesc</td></tr>
<tr><td>tu</td><td>lucrezi</td><td>mergi</td><td>vorbești</td></tr>
<tr><td>el, ea</td><td>lucrează</td><td>merge</td><td>vorbește</td></tr>
<tr><td>noi</td><td>lucrăm</td><td>mergem</td><td>vorbim</td></tr>
<tr><td>voi</td><td>lucrați</td><td>mergeți</td><td>vorbiți</td></tr>
<tr><td>ei, ele</td><td>lucrează</td><td>merg</td><td>vorbesc</td></tr>
</table>
<p>Удобное правило: форма «они» почти всегда совпадает с формой «я» или «он». Остальные глаголы — в тренажёре «Спряжение».</p>`,
  examples: [
    ['Locuiesc în București.', 'Я живу в Бухаресте.'],
    ['Lucrez pe navă.', 'Я работаю на судне.'],
    ['Vorbiți engleză?', 'Вы говорите по-английски?'],
    ['Vorbesc puțin românește.', 'Я немного говорю по-румынски.'],
    ['Caut o mașină.', 'Я ищу машину.'],
    ['Vindeți mașina?', 'Вы продаёте машину?'],
    ['Plătesc cu cardul.', 'Я плачу картой.'],
    ['Nu știu.', 'Я не знаю.']
  ],
  ex: [
    {t:'c', q:'tu ___ (a vorbi)', o:['vorbești','vorbesc','vorbiți','vorbește'], a:0, test:1},
    {t:'i', q:'noi ___ (a lucra)', a:['lucrăm']},
    {t:'i', q:'el ___ (a merge)', a:['merge']},
    {t:'i', q:'eu ___ (a plăti)', a:['plătesc'], test:1},
    {t:'c', q:'ei ___ (a lucra)', o:['lucrează','lucrez','lucrăm','lucrați'], a:0},
    {t:'i', q:'Я ищу машину.', a:['caut o mașină']},
    {t:'o', q:'Я живу в Бухаресте.', a:'Locuiesc în București.'}
  ]
},
{
  id: 'a1-6', level: 'A1', title: 'Вопросы, числа и цены', vocab: 'l6',
  intro: `
<h3>Вопросительные слова</h3>
<table class="tbl">
<tr><td>Cine?</td><td>Кто?</td><td>Ce?</td><td>Что?</td></tr>
<tr><td>Unde?</td><td>Где? Куда?</td><td>Când?</td><td>Когда?</td></tr>
<tr><td>Cum?</td><td>Как?</td><td>De ce?</td><td>Почему?</td></tr>
<tr><td>Care?</td><td>Который?</td><td>Cât?</td><td>Сколько?</td></tr>
</table>
<p><b>Cât</b> согласуется: <i>Cât costă?</i> — Сколько стоит? <i>Câți kilometri?</i> (муж. мн.) <i>Câte uși?</i> (жен. мн.)</p>
<h3>Числа</h3>
<p>1 unu/una, 2 doi/două, 3 trei, 4 patru, 5 cinci, 6 șase, 7 șapte, 8 opt, 9 nouă, 10 zece.</p>
<p>11–19: <i>unsprezece, doisprezece (douăsprezece), treisprezece, paisprezece, cincisprezece, șaisprezece, șaptesprezece, optsprezece, nouăsprezece</i>.</p>
<p>Десятки: <i>douăzeci, treizeci, patruzeci, cincizeci, șaizeci, șaptezeci, optzeci, nouăzeci</i>; 25 = <i>douăzeci și cinci</i>.</p>
<p>100 <i>o sută</i>, 200 <i>două sute</i>; 1000 <i>o mie</i>, 2000 <i>două mii</i>, 12 000 <i>douăsprezece mii</i> (mie — женский род).</p>
<h3>Правило «de»</h3>
<p>Если последние две цифры числа — <b>00 или от 20 до 99</b>, перед существительным ставится <b>de</b>:</p>
<ul>
<li><i>cincisprezece euro</i> — 15 €, без de</li>
<li><i>douăzeci de euro</i> — 20 €</li>
<li><i>o sută de euro</i> — 100 €</li>
<li><i>unsprezece mii cinci sute de euro</i> — 11 500 €</li>
</ul>
<p>Цены и пробег отрабатываются в тренажёре «Числа».</p>`,
  examples: [
    ['Cât costă?', 'Сколько стоит?'],
    ['Câți kilometri are?', 'Какой у неё пробег?'],
    ['Unde este mașina?', 'Где машина?'],
    ['Când pot să vin?', 'Когда я могу приехать?'],
    ['De ce vindeți mașina?', 'Почему вы продаёте машину?'],
    ['Care este prețul final?', 'Какая окончательная цена?'],
    ['zece mii de euro', '10 000 €'],
    ['unsprezece mii cinci sute de euro', '11 500 €']
  ],
  ex: [
    {t:'c', q:'«Сколько стоит?»', o:['Cât costă?','Ce costă?','Cine costă?','Cum costă?'], a:0, test:1},
    {t:'c', q:'15 €', o:['cincisprezece euro','cincisprezece de euro','cinci zece euro','cincizeci de euro'], a:0},
    {t:'c', q:'20 €', o:['douăzeci de euro','douăzeci euro','doisprezece euro','două zeci euro'], a:0, test:1},
    {t:'c', q:'11 500 €', o:['unsprezece mii cinci sute de euro','unsprezece mie cinci sute euro','unu mii cinci sute de euro','unsprezece mii cincizeci de euro'], a:0},
    {t:'c', q:'«Какой пробег?» (сколько километров)', o:['Câți kilometri are?','Câte kilometri are?','Cât kilometri are?','Care kilometri are?'], a:0},
    {t:'i', q:'Где машина?', a:['unde este mașina','unde e mașina']},
    {t:'o', q:'Почему вы продаёте машину?', a:'De ce vindeți mașina?'}
  ]
},
{
  id: 'a1-7', level: 'A1', title: 'Прошедшее время: am cumpărat', vocab: 'l7',
  intro: `
<p>Основное прошедшее время (<i>perfect compus</i>) = короткая форма <b>a avea</b> + причастие:</p>
<table class="tbl">
<tr><td>eu</td><td><b>am</b> cumpărat</td><td>я купил</td></tr>
<tr><td>tu</td><td><b>ai</b> cumpărat</td><td>ты купил</td></tr>
<tr><td>el, ea</td><td><b>a</b> cumpărat</td><td>он/она купил(а)</td></tr>
<tr><td>noi</td><td><b>am</b> cumpărat</td><td>мы купили</td></tr>
<tr><td>voi</td><td><b>ați</b> cumpărat</td><td>вы купили</td></tr>
<tr><td>ei, ele</td><td><b>au</b> cumpărat</td><td>они купили</td></tr>
</table>
<p>Внимание: для «он» вспомогательный глагол — <b>a</b>, а не <i>are</i>.</p>
<h3>Как образуется причастие</h3>
<table class="tbl">
<tr><td>-a → -at</td><td><i>cumpărat, schimbat, lucrat</i></td></tr>
<tr><td>-i → -it</td><td><i>plătit, vorbit</i></td></tr>
<tr><td>-ea → -ut</td><td><i>văzut, avut, putut</i></td></tr>
<tr><td>-e → -ut или -s</td><td><i>vândut; făcut; mers, condus, spus</i></td></tr>
</table>
<p><i>a fi</i> → <b>am fost</b> (я был).</p>
<h3>Пассив: «был заменён»</h3>
<p><b>a fost + причастие</b>: <i>Lanțul a fost schimbat.</i> — Цепь была заменена. Это очень пригодится при покупке машины.</p>`,
  examples: [
    ['Am cumpărat mașina în 2019.', 'Я купил машину в 2019 году.'],
    ['Ați schimbat uleiul?', 'Вы меняли масло?'],
    ['Lanțul de distribuție a fost schimbat anul trecut.', 'Цепь ГРМ была заменена в прошлом году.'],
    ['Mașina a avut un accident?', 'Машина была в ДТП?'],
    ['Nu, n-a avut niciun accident.', 'Нет, не было ни одного ДТП.'],
    ['Am văzut anunțul ieri.', 'Я видел объявление вчера.'],
    ['Am fost la service.', 'Я был в сервисе.']
  ],
  ex: [
    {t:'i', q:'я купил', a:['am cumpărat'], test:1},
    {t:'c', q:'вы продали', o:['ați vândut','au vândut','ați vindut','a vândut'], a:0},
    {t:'c', q:'Причастие от a vedea', o:['văzut','vedut','vădit','văzat'], a:0, test:1},
    {t:'c', q:'он заплатил', o:['a plătit','are plătit','am plătit','a plătat'], a:0},
    {t:'i', q:'мы были', a:['am fost']},
    {t:'o', q:'Цепь была заменена в прошлом году.', a:'Lanțul a fost schimbat anul trecut.'}
  ]
},
{
  id: 'a1-8', level: 'A1', title: 'Хочу, могу, надо + să', vocab: 'l8',
  intro: `
<p>После <i>vreau</i> (хочу), <i>pot</i> (могу), <i>trebuie</i> (надо), <i>aș vrea</i> (хотел бы) второй глагол идёт с частицей <b>să</b> — это конъюнктив:</p>
<p><i>Vreau <b>să văd</b> mașina.</i> — Я хочу посмотреть машину.</p>
<h3>Формы</h3>
<p>Для <b>eu, tu, noi, voi</b> — как в настоящем времени: <i>să cumpăr, să cumperi, să cumpărăm, să cumpărați</i>.</p>
<p>Для <b>el, ea, ei</b> — особая форма, обычно -ă ↔ -e меняются местами:</p>
<table class="tbl">
<tr><td>cumpără → <b>să cumpere</b></td><td>vinde → <b>să vândă</b></td></tr>
<tr><td>lucrează → <b>să lucreze</b></td><td>plătește → <b>să plătească</b></td></tr>
<tr><td>merge → <b>să meargă</b></td><td>vine → <b>să vină</b></td></tr>
<tr><td>a fi → <b>să fie</b></td><td>a avea → <b>să aibă</b></td></tr>
</table>
<p><b>trebuie</b> не меняется: <i>trebuie să plătesc</i> — мне надо заплатить, <i>trebuie să plătească</i> — ему надо заплатить.</p>
<p><b>Aș vrea să…</b> — вежливое «я хотел бы…», лучший вариант для разговора с продавцом или в учреждении.</p>`,
  examples: [
    ['Vreau să văd mașina mâine.', 'Я хочу посмотреть машину завтра.'],
    ['Pot să fac un test drive?', 'Можно сделать тест-драйв?'],
    ['Aș vrea să verific mașina la un service.', 'Я хотел бы проверить машину в сервисе.'],
    ['Trebuie să plătesc azi?', 'Мне надо заплатить сегодня?'],
    ['Vânzătorul trebuie să semneze contractul.', 'Продавец должен подписать договор.'],
    ['Mașina trebuie să aibă ITP valabil.', 'У машины должен быть действующий техосмотр.']
  ],
  ex: [
    {t:'i', q:'Я хочу купить (с să)', a:['vreau să cumpăr'], test:1},
    {t:'c', q:'El vrea să ___ (a plăti)', o:['plătească','plătește','plătesc','plătim'], a:0, test:1},
    {t:'c', q:'Trebuie să ___ (noi, a merge)', o:['mergem','meargă','merge','mergeți'], a:0},
    {t:'c', q:'Mașina trebuie să ___ (a avea) ITP.', o:['aibă','are','avea','aibe'], a:0},
    {t:'i', q:'Можно сделать тест-драйв?', a:['pot să fac un test drive','pot să fac un test-drive','pot face un test drive']},
    {t:'o', q:'Я хотел бы посмотреть машину завтра.', a:'Aș vrea să văd mașina mâine.'}
  ]
}
];
