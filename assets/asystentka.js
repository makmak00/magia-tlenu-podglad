/* Asystentka Magii Tlenu: wersja demonstracyjna.
   Działa w całości w przeglądarce: odpowiedzi są przygotowane wcześniej (baza poniżej),
   nic nie jest wysyłane (bez fetch, bez zapisu). Fakty o firmie pochodzą z tlenowa.pl.
   Zasada: bez obietnic leczenia i bez liczb o skuteczności; informację o konsultacji z lekarzem podaje tylko sekcja przeciwwskazań na stronie (prośba właściciela), asystentka jej nie powtarza. */
(function () {
  'use strict';
  var TEL = '<a href="tel:+48571401420">571 401 420</a> lub <a href="tel:+48602282269">602 282 269</a>';
  var GODZ = 'pn–pt 10:00–20:00, sb 10:00–14:00';

  // k: fragmenty słów (bez polskich znaków), w: waga tematu, c: podpowiedzi po odpowiedzi
  var KB = [
    { id: 'ceny', w: 1, k: ['cen', 'koszt', 'kosztuj', 'ile plac', 'ile zaplac', 'cennik', 'drogo', 'tanio', ' zl ', 'zlotych', 'pakiet', 'promoc'],
      a: '<p>Komora hiperbaryczna (sesja 60 min):</p><ul><li>1 sesja: 160 zł</li><li>5 sesji: 650 zł (130 zł za sesję)</li><li>10 sesji: 1300 zł (130 zł za sesję)</li><li>20 sesji: 2300 zł (115 zł za sesję), pakiet oznaczony w cenniku jako popularny</li></ul><p>Inhalacja wodorem: 30 min 60 zł, 60 min 100 zł, 5×60 min 400 zł, 10×60 min 700 zł. Okulary wodorowe: 40 zł za 20 min. Generator do domu: od 30 zł za dzień, kaucja 1000 zł.</p><p><a href="#cennik">Zobacz cały cennik</a></p>',
      c: ['Który pakiet wybrać?', 'Voucher na prezent', 'Jak się umówić?'] },
    { id: 'komora', w: 1, k: ['komor', 'hiperbar', 'hbot', 'co to jest', 'na czym polega', 'jak dziala', 'ata', 'cisnieni'],
      a: '<p>W komorze hiperbarycznej przebywasz i oddychasz w środowisku o nieco podwyższonym ciśnieniu. U nas to <b>nowoczesna, jednoosobowa komora z ciśnieniem do 1,3 ATA</b>.</p><p>Sesja trwa 60 minut od osiągnięcia ciśnienia. W tym czasie możesz czytać, odpoczywać, a nawet pracować na laptopie.</p>',
      c: ['Czy to boli?', 'Czy to bezpieczne?', 'Ile kosztuje?'] },
    { id: 'boli', w: 2, k: ['boli', 'bol ', 'bolesn', 'nieprzyjem', 'uszy', 'ucho', 'uszu', 'zatyka', 'odczuw', 'czuc', 'czuje', 'komfort'],
      a: '<p>Nie powinno być nieprzyjemnie: różnica ciśnień w komorze jest niemal nieodczuwalna.</p><p>Ostre schorzenia ucha są jednak przeciwwskazaniem. Jeśli masz wrażliwe uszy albo jakiekolwiek wątpliwości, zapytaj nas przed wizytą: ' + TEL + '.</p>',
      c: ['Przeciwwskazania', 'Boję się zamkniętych przestrzeni', 'Jak wygląda pierwsza wizyta?'] },
    { id: 'bezpiecz', w: 2, k: ['bezpiecz', 'ryzyk', 'niebezpiecz', 'skutki uboczne', 'skutk', 'szkodliw', 'grozi', 'zagroz'],
      a: '<p>Nasza komora jest jednoosobowa, a ciśnienie nie przekracza 1,3 ATA. Przed wizytą rzuć okiem na krótką listę przeciwwskazań, a w trakcie sesji możesz po prostu odpoczywać.</p><p><a href="#przeciwwskazania">Lista przeciwwskazań</a></p>',
      c: ['Przeciwwskazania', 'Czy to boli?', 'Jak wygląda pierwsza wizyta?'] },
    { id: 'przeciw', w: 3, k: ['przeciwwskaz', 'przeciwskaz', 'ciaz', 'w ciazy', 'rozrusznik', 'epilep', 'padaczk', 'nowotw', ' rak', 'chemi', 'cytostat', 'odma', 'pluc', 'astm', 'przezieb', 'katar', 'infekcj', 'choruj', 'leki', 'lekarstw'],
      a: '<p>Przeciwwskazania do sesji w komorze hiperbarycznej:</p><ul><li>odma płucna</li><li>zapalenie dróg oddechowych</li><li>epilepsja</li><li>rozsiana choroba nowotworowa</li><li>ostre schorzenia ucha</li><li>ciąża</li><li>rozrusznik serca</li><li>stosowanie leków cytostatyków (doksorubicyna, bleomycyna, cisplatyna) oraz leku Mafenide acetate</li></ul><p>Jeśli nie wiesz, czy coś Cię dotyczy, zadzwoń: ' + TEL + '.</p>',
      c: ['Czy to bezpieczne?', 'Jak się umówić?'] },
    { id: 'efekty', w: 3, k: ['dziala', 'pomoze', 'pomaga', 'pomoc na', 'skuteczn', 'efekt', 'rezultat', 'leczy', 'leczen', 'wyleczy', 'chorob', 'zdrow', 'odpornos', 'regenerac', 'skor', 'cera', 'zmarszcz', 'mlod', 'starzen', 'odchudz', ' wag', 'schudn', 'cukrzyc', 'covid', 'migren', 'stawy', 'kontuzj', 'uraz', 'rany', 'blizn', 'sen ', 'spac', 'bezsenn', 'stres', 'zmeczen', 'energi', 'naukow', 'badani', 'dowod', 'po co', 'warto', 'sens', 'czy to cos da', 'co mi to da'],
      a: '<p>Sesja to spokojna godzina tylko dla Ciebie, a odczucia są indywidualne.</p><p>Jeśli pytasz w związku ze zdrowiem, zajrzyj do <a href="#przeciwwskazania">sekcji przeciwwskazań</a> albo porozmawiaj z nami telefonicznie: ' + TEL + '.</p>',
      c: ['Kto korzysta z takich sesji?', 'Nie jestem przekonany/a', 'Jak wygląda pierwsza wizyta?'] },
    { id: 'dlakogo', w: 2, k: ['dla kogo', 'kto korzysta', 'kto przychodzi', 'kto moze', 'sportow', 'sport', 'trening', 'biegacz', 'silown', 'uroda', 'urod', 'kobiet', 'mezczyzn'],
      a: '<p>Sesja to spokojna godzina tylko dla Ciebie. Kilka pomysłów:</p><ul><li><b>po treningu</b>: chwila ciszy po treningu, meczu czy zawodach,</li><li><b>dla urody i dobrego samopoczucia</b>: godzina relaksu jako część dbania o siebie,</li><li><b>gdy brakuje czasu</b>: w komorze można czytać albo pracować na laptopie,</li><li><b>na prezent</b>: voucher na dowolny pakiet.</li></ul><p>Chętnie opowiemy więcej: ' + TEL + '.</p>',
      c: ['Czego mogę się spodziewać?', 'Ile kosztuje?', 'Voucher na prezent'] },
    { id: 'przekonac', w: 3, k: ['nie jestem przekonan', 'nie wiem czy', 'waham', 'zastanawiam', 'nie jestem pewn', 'boje sie ze', 'czy warto', 'oplaca', 'za drogo', 'drogie', 'sprobowac', 'na probe', 'pierwszy raz', 'nigdy nie'],
      a: '<p>Rozumiemy, to coś nowego. Najprościej zacząć od jednej wizyty, bez kupowania pakietu:</p><ul><li>1 sesja w komorze: <b>160 zł</b> (60 minut),</li><li>albo inhalacja wodorem <b>30 min za 60 zł</b>.</li></ul><p>Zadzwoń, a opowiemy, jak to wygląda, i dobierzemy wygodną godzinę: ' + TEL + '.</p>',
      c: ['Jak wygląda pierwsza wizyta?', 'Czy to boli?', 'Boję się zamkniętych przestrzeni'] },
    { id: 'klaustro', w: 3, k: ['klaustrofob', 'zamknie', 'zamkniet', 'ciasn', 'boje', 'strach', 'lek przed', 'panik', 'duszn'],
      a: '<p>To częste obawy i dobrze, że o nich mówisz. Komora jest jednoosobowa, a w środku możesz czytać albo korzystać z laptopa.</p><p>Zanim się umówisz, zadzwoń i zapytaj, jak wygląda komora w środku. Spokojnie omówimy Twoje obawy: ' + TEL + '.</p>',
      c: ['Czy to boli?', 'Spróbuję jednej sesji', 'Jak się umówić?'] },
    { id: 'pierwsza', w: 2, k: ['pierwsz', 'jak wyglada', 'przebieg', 'krok', 'co mnie czeka', 'czego sie spodziewac', 'spodziew'],
      a: '<ol style="margin:.2em 0;padding-left:1.2em"><li><b>Zadzwoń</b>: dopasujemy godzinę, która Ci odpowiada.</li><li><b>Rzuć okiem na przeciwwskazania</b>: to krótka lista.</li><li><b>Wejdź do komory</b>: jest jednoosobowa, ciśnienie rośnie do 1,3 ATA, a różnica jest niemal nieodczuwalna.</li><li><b>60 minut dla siebie</b>: możesz czytać, odpoczywać albo pracować na laptopie.</li></ol>',
      c: ['Co zabrać na wizytę?', 'Ile kosztuje?', 'Jak się umówić?'] },
    { id: 'czas', w: 2, k: ['ile trwa', 'jak dlugo', 'czas trwania', 'minut', 'godzin'],
      a: '<p>Sesja w komorze trwa <b>60 minut</b>, liczone od momentu osiągnięcia ciśnienia 1,3 ATA. Inhalacja wodorem: 30 albo 60 minut. Okulary wodorowe: 20 minut.</p>',
      c: ['Co mogę robić w komorze?', 'Ile kosztuje?'] },
    { id: 'robic', w: 2, k: ['czytac', 'ksiazk', 'laptop', 'telefon', 'smartfon', 'nudno', 'nudz', 'co robic', 'co mozna robic', 'spac w', 'drzemk', 'muzyk'],
      a: '<p>W komorze możesz czytać książkę, a nawet wejść z laptopem. To godzina, którą wykorzystujesz tak, jak lubisz.</p>',
      c: ['Ile trwa sesja?', 'Jak się umówić?'] },
    { id: 'ilesesji', w: 2, k: ['ile sesji', 'ile razy', 'jak czesto', 'ktory pakiet', 'jaki pakiet', 'wybrac pakiet', 'seria', 'regularn', 'co ile'],
      a: '<p>Liczbę sesji każdy dobiera pod siebie. Z cennika:</p><ul><li>5 lub 10 sesji: 130 zł za sesję,</li><li>20 sesji: 115 zł za sesję (pakiet oznaczony w cenniku jako popularny).</li></ul><p>Jeśli dopiero zaczynasz, możesz spróbować jednej sesji za 160 zł.</p>',
      c: ['Ile kosztuje?', 'Jak się umówić?'] },
    { id: 'wodor', w: 2, k: ['wodor', 'h2', 'him', 'inhalac'],
      a: '<p><b>Inhalacja wodorem</b> to spokojne oddychanie przy urządzeniu HIM-17, 30 albo 60 minut, przy zwykłym ciśnieniu.</p><ul><li>30 min: 60 zł</li><li>60 min: 100 zł</li><li>5×60 min: 400 zł (80 zł za zabieg)</li><li>10×60 min: 700 zł (70 zł za zabieg)</li></ul><p>Z inhalacji można korzystać też w domu, wypożyczając generator wodoru.</p>',
      c: ['Czym się różni od komory?', 'Wypożyczenie generatora', 'Okulary wodorowe'] },
    { id: 'roznica', w: 3, k: ['roznic', 'czym sie rozni', 'co lepsze', 'co wybrac', 'tlen czy wodor', 'wodor czy tlen', 'normobar'],
      a: '<p><b>Komora hiperbaryczna</b> to sesja przy podwyższonym ciśnieniu (u nas do 1,3 ATA), 60 minut w jednoosobowej komorze. <b>Inhalacja wodorem</b> to oddychanie przy urządzeniu HIM-17 przy zwykłym ciśnieniu, 30 lub 60 minut.</p><p>Komora hiperbaryczna to nie to samo co normobaryczna: normobaryczna nie podnosi ciśnienia.</p><p>Nie wiesz, co wybrać? Zadzwoń, doradzimy: ' + TEL + '.</p>',
      c: ['Ile kosztuje?', 'Jak się umówić?'] },
    { id: 'okulary', w: 3, k: ['okular'],
      a: '<p><b>Okulary wodorowe</b>: zabieg trwa 20 minut i kosztuje 40 zł. Szczegóły zabiegu chętnie opiszemy przez telefon: ' + TEL + '.</p>',
      c: ['Inhalacja wodorem', 'Jak się umówić?'] },
    { id: 'generator', w: 3, k: ['generator', 'wypozycz', 'w domu', 'do domu', 'wynaj', 'kaucj'],
      a: '<p>Generator wodoru możesz wypożyczyć do domu. Cena za dzień:</p><ul><li>do 7 dni: 40 zł,</li><li>powyżej 7 dni: 35 zł,</li><li>powyżej 29 dni: 30 zł.</li></ul><p>Kaucja zwrotna: 1000 zł. Zarezerwujesz telefonicznie: ' + TEL + '.</p>',
      c: ['Inhalacja wodorem', 'Jak się umówić?'] },
    { id: 'voucher', w: 3, k: ['voucher', 'vouczer', ' bon', 'prezent', 'podaru', 'swieta', 'swiat', 'urodzin', 'imienin', 'mikolaj', 'gwiazdk', 'walentyn', 'dzien matki', 'dla mamy', 'dla zony', 'dla meza'],
      a: '<p>Tak! Voucher prezentowy możesz kupić na <b>dowolny pakiet zabiegów</b>: od jednej sesji w komorze (160 zł) po pakiety inhalacji wodorem.</p><p>Zapytaj o voucher telefonicznie: ' + TEL + ' (' + GODZ + ').</p>',
      c: ['Ile kosztuje?', 'Gdzie jesteście?'] },
    { id: 'umow', w: 2, k: ['umow', 'zapis', 'rezerw', 'termin', 'wolne', 'wizyt', 'zadzwon', 'kontakt', 'telefon do', 'numer'],
      a: '<p>Najszybciej telefonicznie: ' + TEL + '. Razem dobierzemy godzinę, która najbardziej Ci odpowiada.</p><p>Jesteśmy czynni ' + GODZ + '. Możesz też wysłać SMS.</p><p><a href="#umow">Przejdź do umawiania</a></p>',
      c: ['Gdzie jesteście?', 'Co zabrać na wizytę?'] },
    { id: 'godziny', w: 2, k: ['godzin otwar', 'otwar', 'czynne', 'czynni', 'kiedy', 'sobot', 'niedziel', 'weekend', 'wieczor', 'rano'],
      a: '<p>Zapraszamy <b>od poniedziałku do piątku 10:00–20:00</b> i <b>w soboty 10:00–14:00</b>.</p>',
      c: ['Jak się umówić?', 'Gdzie jesteście?'] },
    { id: 'adres', w: 2, k: ['adres', 'gdzie', 'dojazd', 'dojech', 'trasa', 'mapa', 'parking', 'zaparkow', 'lokalizac', 'staszic', 'centrum'],
      a: '<p>Jesteśmy przy <b>ul. Stanisława Staszica 20, 20-081 Lublin</b>.</p><p><a href="https://www.google.com/maps/dir/?api=1&amp;destination=Stanis%C5%82awa+Staszica+20%2C+20-081+Lublin" target="_blank" rel="noopener">Wyznacz trasę w Mapach Google</a></p><p>O parking najlepiej zapytać przy umawianiu: ' + TEL + '.</p>',
      c: ['Godziny otwarcia', 'Jak się umówić?'] },
    { id: 'zabrac', w: 3, k: ['zabrac', 'przygotow', 'ubra', 'stroj', 'ubior', 'makijaz', 'jedzen', 'zjesc', 'na czczo', 'maseczk', 'maska'],
      a: '<p>Szczegóły przygotowania podamy przy umawianiu wizyty przez telefon. W cenniku jest też <b>maseczka za 5 zł</b>.</p><p>Przed wizytą zajrzyj też na <a href="#przeciwwskazania">listę przeciwwskazań</a>.</p>',
      c: ['Przeciwwskazania', 'Jak się umówić?'] },
    { id: 'platnosc', w: 2, k: ['plac', 'platnos', 'karta', 'blik', 'gotowk', 'faktur', 'raty'],
      a: '<p>O dostępne formy płatności najlepiej zapytać przy umawianiu: ' + TEL + '.</p>',
      c: ['Ile kosztuje?'] },
    { id: 'dzieci', w: 2, k: ['dziec', 'dzieck', 'syn', 'corka', 'nastolat', 'senior', 'starsz', 'wiek', 'lat '],
      a: '<p>W takiej sytuacji najlepiej porozmawiać z nami telefonicznie (' + TEL + '). Odpowiemy na wszystkie pytania.</p>',
      c: ['Przeciwwskazania', 'Czy to bezpieczne?'] },
    { id: 'social', w: 2, k: ['instagram', 'facebook', 'fb', 'insta', 'mail', 'email', 'e-mail'],
      a: '<p>E-mail: <a href="mailto:tlenowamagia.lublin@gmail.com">tlenowamagia.lublin@gmail.com</a><br>Instagram: <a href="https://www.instagram.com/tlenowamagia" target="_blank" rel="noopener">@tlenowamagia</a><br>Facebook: <a href="https://www.facebook.com/profile.php?id=100070181163556" target="_blank" rel="noopener">Magia Tlenu</a></p>',
      c: ['Jak się umówić?'] },
    { id: 'hej', w: .5, k: ['czesc', 'hej', 'dzien dobry', 'witam', 'siema', 'dobry wieczor'],
      a: '<p>Dzień dobry! W czym mogę pomóc?</p>', c: ['Co to jest komora hiperbaryczna?', 'Ile kosztuje?', 'Nie jestem przekonany/a'] },
    { id: 'dzieki', w: .5, k: ['dzieki', 'dziekuj', 'super', 'ok ', 'okej'],
      a: '<p>Bardzo proszę! Gdyby coś jeszcze przyszło Ci do głowy, pytaj śmiało. Do zobaczenia przy Staszica 20.</p>', c: ['Jak się umówić?'] }
  ];

  // Podpowiedzi, które nie pasują wprost do słów kluczowych
  var CHIP = {
    'Kto korzysta z takich sesji?': 'dlakogo', 'Czego mogę się spodziewać?': 'pierwsza', 'Nie jestem przekonany/a': 'przekonac',
    'Spróbuję jednej sesji': 'przekonac', 'Czym się różni od komory?': 'roznica', 'Wypożyczenie generatora': 'generator',
    'Okulary wodorowe': 'okulary', 'Inhalacja wodorem': 'wodor', 'Voucher na prezent': 'voucher', 'Gdzie jesteście?': 'adres',
    'Godziny otwarcia': 'godziny', 'Co zabrać na wizytę?': 'zabrac', 'Przeciwwskazania': 'przeciw', 'Czy to boli?': 'boli',
    'Czy to bezpieczne?': 'bezpiecz', 'Ile kosztuje?': 'ceny', 'Jak się umówić?': 'umow', 'Który pakiet wybrać?': 'ilesesji',
    'Jak wygląda pierwsza wizyta?': 'pierwsza', 'Boję się zamkniętych przestrzeni': 'klaustro', 'Co mogę robić w komorze?': 'robic',
    'Ile trwa sesja?': 'czas', 'Co to jest komora hiperbaryczna?': 'komora'
  };
  var START = ['Co to jest komora hiperbaryczna?', 'Czy to boli?', 'Kto korzysta z takich sesji?', 'Ile kosztuje?', 'Nie jestem przekonany/a', 'Voucher na prezent'];

  function norm(t) {
    return ' ' + t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l')
      .replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  }
  function byId(id) { for (var i = 0; i < KB.length; i++) if (KB[i].id === id) return KB[i]; }
  function match(q) {
    var n = norm(q), best = null, bs = 0;
    KB.forEach(function (e) {
      var sc = 0;
      e.k.forEach(function (k) { if (n.indexOf(k) > -1) sc += e.w * (1 + k.length / 10); });
      if (sc > bs) { bs = sc; best = e; }
    });
    return best;
  }

  var fab = document.getElementById('ask-fab'), box = document.getElementById('ask'), log = document.getElementById('ask-log'),
      form = document.getElementById('ask-f'), inp = document.getElementById('ask-in'), x = document.getElementById('ask-x'), lastFocus = null, started = false;
  if (!fab || !box) return;

  function add(html, who) {
    var d = document.createElement('div');
    d.className = 'msg ' + who;
    if (who === 'me') d.textContent = html; else d.innerHTML = html;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  }
  function chips(list) {
    var old = log.querySelector('.chips'); if (old) old.remove();
    var w = document.createElement('div'); w.className = 'chips';
    list.forEach(function (t) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = t;
      b.addEventListener('click', function () { ask(t, CHIP[t]); });
      w.appendChild(b);
    });
    log.appendChild(w); log.scrollTop = log.scrollHeight;
  }
  function ask(q, forced) {
    add(q, 'me');
    var e = forced ? byId(forced) : match(q);
    setTimeout(function () {
      if (e) { add(e.a, 'bot'); chips(e.c); }
      else {
        add('<p>Na to pytanie nie mam jeszcze gotowej odpowiedzi. Najlepiej zadzwoń: ' + TEL + ' (' + GODZ + '). Chętnie pomożemy.</p>', 'bot');
        chips(START);
      }
    }, 350);
  }
  function open() {
    lastFocus = document.activeElement;
    box.hidden = false; fab.setAttribute('aria-expanded', 'true');
    if (!started) {
      started = true;
      add('<p>Dzień dobry! Jestem wirtualną asystentką Magii Tlenu. Odpowiem na pytania o komorę hiperbaryczną, inhalację wodorem, ceny, vouchery i pierwszą wizytę.</p><p>W czym mogę pomóc?</p>', 'bot');
      chips(START);
    }
    inp.focus();
  }
  function close() {
    box.hidden = true; fab.setAttribute('aria-expanded', 'false');
    (lastFocus && lastFocus.focus ? lastFocus : fab).focus();
  }
  fab.setAttribute('aria-expanded', 'false');
  fab.addEventListener('click', function () { box.hidden ? open() : close(); });
  document.querySelectorAll('.ask-open').forEach(function (b) { b.hidden = false; b.addEventListener('click', open); });
  document.documentElement.classList.add('ask-ready');
  x.addEventListener('click', close);
  box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = inp.value.trim(); if (!q) return;
    inp.value = ''; ask(q);
  });
})();
