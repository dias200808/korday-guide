/**
 * Создаёт Google Форму отзывов для QR-гида «Кордай — первая остановка в Казахстане»
 * и таблицу Google Sheets, куда будут падать ответы (для диаграмм).
 *
 * Как запустить:
 *  1. Откройте https://script.google.com → «Новый проект».
 *  2. Удалите всё в редакторе и вставьте этот файл целиком.
 *  3. Нажмите «Выполнить» (▶). Google попросит разрешение — разрешите
 *     (если появится «Приложение не проверено»: «Дополнительно» → «Перейти к проекту»).
 *  4. Внизу в «Журнале выполнения» появятся две ссылки. Ссылку FORM_LINK пришлите Claude.
 */
function createKordayFeedbackForm() {
  var form = FormApp.create('Қордай гиді — пікір / Гид по Кордаю — отзыв / Korday guide — feedback');

  form.setDescription(
    'Сауалнама анонимді, 1 минут. Атыңызды жазбаңыз.\n' +
    'Анкета анонимная, 1 минута. Имя указывать не нужно.\n' +
    'This survey is anonymous and takes 1 minute. Please do not enter your name.'
  );
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  form.setProgressBar(false);
  form.setConfirmationMessage('Рақмет! · Спасибо! · Thank you!');

  var yesPartNo = ['Иә / Да / Yes', 'Ішінара / Частично / Partly', 'Жоқ / Нет / No'];

  form.addMultipleChoiceItem()
    .setTitle('Гидтің қай тілін қолдандыңыз? / Какую версию гида вы выбрали? / Which language did you use?')
    .setChoiceValues(['Қазақша', 'Русский', 'English'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Сіз кімсіз? / Кто вы? / Who are you?')
    .setChoiceValues([
      'Шекарадан өткен саяхатшы / Путешественник после границы / Traveller after the border',
      'Жергілікті тұрғын / Местный житель / Local resident',
      'Гидті тексеруші / Проверяю гид / Testing the guide'
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Гид арқылы тамақтану орнын таптыңыз ба? / Нашли ли вы с помощью гида, где поесть? / Did the guide help you find a place to eat?')
    .setChoiceValues(yesPartNo)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Картадағы маршрутты оңай аштыңыз ба? / Легко ли было открыть маршрут на карте? / Was it easy to open the route on the map?')
    .setChoiceValues(yesPartNo)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Не жұмыс істейтіні, не әлі салынып жатқаны түсінікті болды ма? / Понятно ли, что уже работает, а что только строится? / Was it clear what is open and what is still being built?')
    .setChoiceValues(yesPartNo)
    .setRequired(true);

  form.addScaleItem()
    .setTitle('Гид қаншалықты пайдалы? / Насколько полезен гид? / How useful is the guide?')
    .setBounds(1, 5)
    .setLabels('1 — пайдасыз / бесполезен / not useful', '5 — өте пайдалы / очень полезен / very useful')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Не қиын болды немесе не жетіспеді? / Что было трудно или чего не хватило? / What was difficult or missing?')
    .setRequired(false);

  form.addTextItem()
    .setTitle('Қай елден келдіңіз? / Из какой вы страны? / Which country are you from?')
    .setHelpText('Міндетті емес / Необязательно / Optional')
    .setRequired(false);

  // Таблица для ответов — из неё удобно строить диаграммы для защиты
  var sheet = SpreadsheetApp.create('Қордай гиді — жауаптар / Ответы / Responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  Logger.log('FORM_LINK (вставить в гид): ' + form.getPublishedUrl());
  Logger.log('EDIT_LINK (редактировать форму): ' + form.getEditUrl());
  Logger.log('SHEET_LINK (таблица ответов): ' + sheet.getUrl());
}
