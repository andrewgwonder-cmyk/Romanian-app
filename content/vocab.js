// Словарь: группы карточек. [румынский, русский, (пометка)]
window.VOCAB = {
l1: [
  ['bună ziua','добрый день'], ['bună dimineața','доброе утро'], ['bună seara','добрый вечер'],
  ['salut','привет'], ['la revedere','до свидания'], ['mulțumesc','спасибо'],
  ['vă rog','пожалуйста (прошу)'], ['cu plăcere','пожалуйста (в ответ)'], ['scuzați-mă','извините'],
  ['da','да'], ['nu','нет; не'], ['nu înțeleg','я не понимаю'],
  ['mai rar','медленнее'], ['poftim','вот, пожалуйста; что? (переспрос)'], ['mă numesc…','меня зовут…']
],
l2: [
  ['om','человек','м.р., мн. oameni'], ['femeie','женщина'], ['prieten','друг'],
  ['casă','дом'], ['mașină','машина'], ['motor','двигатель','ср.р., мн. motoare'],
  ['drum','дорога','ср.р., мн. drumuri'], ['an','год'], ['zi','день','ж.р., мн. zile'],
  ['oraș','город'], ['stradă','улица','мн. străzi'], ['cheie','ключ'],
  ['ușă','дверь'], ['apartament','квартира'], ['pisică','кошка'], ['câine','собака'],
  ['niște','какие-то, несколько']
],
l3: [
  ['preț','цена'], ['frate','брат'], ['ulei','масло'], ['roată','колесо','мн. roți'],
  ['factură','счёт, чек'], ['acte','документы'], ['oră','час'], ['săptămână','неделя'],
  ['lună','месяц'], ['nou / nouă','новый / новая'], ['vechi / veche','старый / старая'],
  ['bun / bună','хороший / хорошая'], ['mare','большой'], ['mic / mică','маленький / маленькая'],
  ['cu','с; на (транспорте)'], ['în','в']
],
l4: [
  ['eu','я'], ['tu','ты'], ['el / ea','он / она'], ['noi','мы'], ['voi','вы'],
  ['ei / ele','они (м. / ж.)'], ['dumneavoastră','Вы (вежливо)'], ['acasă','дома, домой'],
  ['aici','здесь'], ['acolo','там'], ['bine','хорошо'], ['timp','время'],
  ['marinar','моряк'], ['ucrainean','украинец']
],
l5: [
  ['a lucra (lucrez)','работать'], ['a vorbi (vorbesc)','говорить'], ['a merge (merg)','идти, ехать'],
  ['a vedea (văd)','видеть'], ['a cumpăra (cumpăr)','покупать'], ['a vinde (vând)','продавать'],
  ['a plăti (plătesc)','платить'], ['a locui (locuiesc)','жить (проживать)'],
  ['a conduce (conduc)','водить (машину)'], ['a înțelege (înțeleg)','понимать'],
  ['a ști (știu)','знать'], ['a face (fac)','делать'], ['a lua (iau)','брать'],
  ['a veni (vin)','приходить, приезжать'], ['a căuta (caut)','искать'], ['puțin','немного']
],
l6: [
  ['cine?','кто?'], ['ce?','что?'], ['unde?','где? куда?'], ['când?','когда?'],
  ['cum?','как?'], ['de ce?','почему?'], ['care?','который?'], ['cât costă?','сколько стоит?'],
  ['câți / câte?','сколько? (м. / ж. мн.)'], ['zece','десять'], ['douăzeci','двадцать'],
  ['o sută','сто'], ['o mie','тысяча'], ['două mii','две тысячи'], ['final','окончательный']
],
l7: [
  ['ieri','вчера'], ['anul trecut','в прошлом году'], ['săptămâna trecută','на прошлой неделе'],
  ['deja','уже'], ['încă nu','ещё нет'], ['niciodată','никогда'],
  ['a schimba (schimb)','менять'], ['a repara (repar)','ремонтировать'],
  ['am fost','я был'], ['niciun / nicio','ни один / ни одна']
],
l8: [
  ['a vrea (vreau)','хотеть'], ['a putea (pot)','мочь'], ['trebuie să…','надо…'],
  ['aș vrea să…','я хотел бы…'], ['mâine','завтра'], ['azi / astăzi','сегодня'],
  ['acum','сейчас'], ['mai târziu','позже'], ['poate','может быть'],
  ['a semna (semnez)','подписывать'], ['a verifica (verific)','проверять'], ['valabil','действующий']
],

// ——— Пакет «Машина» ———
c_anunt: [
  ['anunț','объявление'], ['preț negociabil','цена договорная'], ['an de fabricație','год выпуска'],
  ['kilometraj / rulaj','пробег'], ['combustibil','топливо'], ['benzină','бензин'],
  ['motorină','дизельное топливо'], ['putere','мощность'], ['cai putere (CP)','лошадиные силы'],
  ['capacitate cilindrică','объём двигателя'], ['cutie de viteze','коробка передач'],
  ['cutie automată','автомат (КПП)'], ['cutie manuală','механика (КПП)'],
  ['tracțiune integrală','полный привод'], ['caroserie','кузов'], ['culoare','цвет'],
  ['stare','состояние'], ['înmatriculat','на учёте (зарегистрирован)'], ['primul proprietar','первый владелец'],
  ['carte de service','сервисная книжка'], ['istoric service','история обслуживания'],
  ['fără accident','без ДТП'], ['nevopsit','некрашеный'], ['persoană fizică','частное лицо'],
  ['jante','колёсные диски'], ['anvelope','шины'], ['dotări','комплектация, опции'],
  ['scaune încălzite','подогрев сидений'], ['senzori de parcare','датчики парковки'],
  ['cameră marșarier','камера заднего хода'], ['plafon panoramic','панорамная крыша'],
  ['tapițerie din piele','кожаный салон'], ['adus din Germania','пригнан из Германии']
],
c_apel: [
  ['disponibil','доступный, в наличии'], ['lanț de distribuție','цепь ГРМ'], ['distribuție','ГРМ'],
  ['lucrări','работы (ремонтные)'], ['accident','ДТП, авария'], ['proprietar','владелец'],
  ['a se afla','находиться'], ['în realitate','на самом деле'], ['a suna (sun)','звонить'],
  ['a scrie (scriu)','писать'], ['vorbitor nativ','носитель языка']
],
c_inspectie: [
  ['motorul la rece','двигатель на холодную'], ['martor (în bord)','контрольная лампа'],
  ['bord','приборная панель'], ['eroare','ошибка'], ['zgârietură','царапина'],
  ['lovitură','вмятина, удар'], ['rugină','ржавчина'], ['vopsit','крашеный'],
  ['frâne','тормоза'], ['plăcuțe de frână','тормозные колодки'], ['discuri de frână','тормозные диски'],
  ['ambreiaj','сцепление'], ['suspensie','подвеска'], ['amortizoare','амортизаторы'],
  ['volan','руль'], ['evacuare','выхлоп'], ['fum','дым'], ['scurgere de ulei','течь масла'],
  ['zgomot','шум'], ['vibrații','вибрации'], ['a smuci','дёргать'], ['uzat','изношенный'],
  ['diagnoză','диагностика'], ['serie de șasiu','VIN-номер'], ['reprezentanță','официальный дилер']
],
c_negociere: [
  ['ultimul preț','последняя цена'], ['reducere','скидка'], ['avans','задаток, аванс'],
  ['numerar / cash','наличные'], ['transfer bancar','банковский перевод'],
  ['chitanță','расписка, квитанция'], ['a bate palma','ударить по рукам'],
  ['a oferi (ofer)','предлагать'], ['a se gândi','подумать']
],
c_acte: [
  ['contract de vânzare-cumpărare','договор купли-продажи'],
  ['cartea de identitate a vehiculului (CIV)','паспорт транспортного средства'],
  ['certificat de înmatriculare (talon)','свидетельство о регистрации'],
  ['număr de înmatriculare','номерной знак'], ['ITP','техосмотр (inspecția tehnică periodică)'],
  ['RCA','обязательная автогражданка'], ['CASCO','каско'], ['asigurare','страховка'],
  ['înmatriculare','постановка на учёт'], ['transcriere','перерегистрация на нового владельца'],
  ['impozit auto','налог на автомобиль'], ['certificat fiscal','справка об отсутствии налоговых долгов'],
  ['permis de conducere','водительские права'], ['permis de ședere','вид на жительство'],
  ['buletin','удостоверение личности (разг.)'], ['semnătură','подпись'], ['copie','копия']
],
c_service: [
  ['revizie','ТО (техобслуживание)'], ['schimb de ulei','замена масла'], ['filtru','фильтр'],
  ['programare','запись (на время)'], ['manoperă','стоимость работы'], ['piese','запчасти'],
  ['piese originale','оригинальные запчасти'], ['ofertă de preț','смета, предложение цены'],
  ['vulcanizare','шиномонтаж'], ['anvelope de iarnă','зимние шины'], ['anvelope de vară','летние шины'],
  ['echilibrare','балансировка'], ['geometrie','развал-схождение'], ['baterie','аккумулятор'],
  ['bujii','свечи зажигания'], ['garanție','гарантия'], ['a ridica mașina','забрать машину']
]
};
