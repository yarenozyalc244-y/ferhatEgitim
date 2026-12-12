/* =========================================================
   ŞABLON 3 — dersler.js
   Ders sayfasının (ders.html) içeriği: her kursun 6 modülü için
   3 ders kartı ve 3 soruluk mini quiz. Metinler [Türkçe, İngilizce]
   çiftidir; kod örnekleri iki dilde aynıdır.
     K(başlık TR, başlık EN, metin TR, metin EN, { kod, ip:[TR, EN] })
     S(soru TR, soru EN, [seçenekler], doğru şık no, açıklama TR, açıklama EN)
   Seçenek tek metinse iki dilde aynı kullanılır, [TR, EN] ise çevrilir.
   Modül adları veri.js'teki müfredattan gelir.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE = window.FE || {};
  FE.dersler = FE.dersler || {};

  function K(bt, be, mt, me, ek) {
    var k = { b: [bt, be], m: [mt, me] };
    if (ek && ek.kod) k.kod = ek.kod;
    if (ek && ek.ip) k.ip = ek.ip;
    return k;
  }
  function S(st, se, c, d, at, ae) { return { s: [st, se], c: c, d: d, a: [at, ae] }; }
  function M(kartlar, quiz) { return { kartlar: kartlar, quiz: quiz }; }

  /* ================= FULL-STACK WEB ================= */
  FE.dersler['full-stack-web'] = [
    M([
      K('HTML: sayfanın iskeleti', 'HTML: the skeleton of a page',
        'HTML içeriğin anlamını etiketlerle anlatır. <header>, <main>, <article> gibi semantik etiketler hem ekran okuyuculara hem arama motorlarına sayfanın yapısını söyler.',
        'HTML describes the meaning of content with tags. Semantic tags such as <header>, <main> and <article> tell both screen readers and search engines how the page is structured.'),
      K('CSS: görünüm ve yerleşim', 'CSS: look and layout',
        'CSS renk, yazı ve yerleşimi belirler. Tek boyutlu dizilimler için Flexbox, satır ve sütunlu ızgaralar için Grid kullanılır; medya sorguları tasarımı ekran boyutuna uyarlar.',
        'CSS controls colour, type and layout. Flexbox is for one-dimensional rows or columns, Grid for two-dimensional layouts, and media queries adapt the design to the screen size.'),
      K('Örnek: duyarlı kart ızgarası', 'Example: a responsive card grid',
        'Aşağıdaki tek satırlık Grid kuralı, ekran daraldıkça kartları kendiliğinden alt satıra indirir.',
        'The one-line Grid rule below wraps the cards onto new rows as the screen gets narrower.',
        { kod: '.kartlar {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 24px;\n}', ip: ['auto-fit + minmax, medya sorgusu yazmadan duyarlı ızgara kurar.', 'auto-fit + minmax gives you a responsive grid without a single media query.'] })
    ], [
      S('Sayfanın ana içeriğini hangi semantik etiket sarmalı?', 'Which semantic tag should wrap the main content of a page?',
        ['<div>', '<main>', '<span>'], 1,
        '<main> sayfanın asıl içeriğini işaretler ve sayfada bir kez kullanılır.', '<main> marks the primary content of the page and is used once per page.'),
      S('İki boyutlu (satır + sütun) yerleşim için en uygun araç hangisi?', 'Which tool fits a two-dimensional (rows + columns) layout best?',
        ['CSS Grid', 'Flexbox', 'float'], 0,
        'Grid satır ve sütunları birlikte yönetir; Flexbox tek eksende çalışır.', 'Grid manages rows and columns together; Flexbox works along a single axis.'),
      S('Medya sorguları ne işe yarar?', 'What are media queries for?',
        [['Veritabanı sorgulamak', 'Querying a database'], ['Tasarımı ekran özelliklerine göre değiştirmek', 'Changing the design based on screen features'], ['Görselleri sıkıştırmak', 'Compressing images']], 1,
        'Medya sorguları genişlik, yön veya tema tercihine göre farklı CSS uygular.', 'Media queries apply different CSS depending on width, orientation or theme preference.')
    ]),
    M([
      K('let, const ve kapsam', 'let, const and scope',
        'Değişmeyecek değerler için const, değişecekler için let kullanılır. İkisi de blok kapsamlıdır; eski var anahtar sözcüğünün sürprizlerini önler.',
        'Use const for values that will not be reassigned and let for those that will. Both are block-scoped and avoid the surprises of the old var keyword.'),
      K('Ok fonksiyonları ve dizi metotları', 'Arrow functions and array methods',
        'map, filter ve reduce dizileri döngü yazmadan dönüştürür. Ok fonksiyonları bu metotlara kısa geri çağırmalar yazmayı kolaylaştırır.',
        'map, filter and reduce transform arrays without writing loops. Arrow functions make the short callbacks for these methods easy to write.'),
      K('Örnek: async / await', 'Example: async / await',
        'Ağdan veri beklerken sayfa donmaz. await, Promise tamamlanana kadar fonksiyonu bekletir; hataları try/catch ile yakalarız.',
        'The page does not freeze while waiting for the network. await pauses the function until the Promise settles; errors are caught with try/catch.',
        { kod: 'async function kurslariGetir() {\n  try {\n    const yanit = await fetch("/api/kurslar");\n    const veri = await yanit.json();\n    return veri.filter(k => k.puan >= 4.5);\n  } catch (hata) {\n    console.error(hata);\n  }\n}' })
    ], [
      S('Yeniden atanmayacak bir değer için hangisi kullanılır?', 'Which keyword is used for a value that will not be reassigned?',
        ['var', 'let', 'const'], 2,
        'const yeniden atamayı engeller; nesnenin içi yine de değişebilir.', 'const prevents reassignment, although an object\'s contents can still change.'),
      S('[1, 2, 3].map(x => x * 2) sonucu nedir?', 'What does [1, 2, 3].map(x => x * 2) return?',
        ['[2, 4, 6]', '6', '[1, 2, 3, 2]'], 0,
        'map her öğeye fonksiyonu uygular ve yeni bir dizi döndürür.', 'map applies the function to every item and returns a new array.'),
      S('await yalnızca nerede kullanılabilir?', 'Where can await be used?',
        [['async fonksiyonların içinde', 'Inside async functions'], ['Sadece döngülerde', 'Only inside loops'], ['CSS dosyalarında', 'In CSS files']], 0,
        'await, async olarak işaretlenmiş fonksiyonlarda (ve modüllerin en üst seviyesinde) çalışır.', 'await works inside functions marked async (and at the top level of modules).')
    ]),
    M([
      K('Bileşenler', 'Components',
        'React arayüzü küçük, tekrar kullanılabilir bileşenlere böler. Her bileşen props alır ve JSX döndürür; bir kurs kartı bütün katalogda aynı bileşenle çizilebilir.',
        'React splits the UI into small reusable components. Each component receives props and returns JSX, so one course card component can render the whole catalogue.'),
      K('State ve yeniden çizim', 'State and re-rendering',
        'useState bileşene hafıza verir. State değişince React yalnızca etkilenen kısmı yeniden çizer; DOM\'u elle güncellemek gerekmez.',
        'useState gives a component memory. When state changes React re-renders only what is affected, so you never update the DOM by hand.'),
      K('Örnek: sayaç bileşeni', 'Example: a counter component',
        'Butona her basıldığında state artar ve metin kendiliğinden güncellenir.',
        'Each click increases the state and the text updates by itself.',
        { kod: 'function Sayac() {\n  const [sayi, setSayi] = useState(0);\n  return (\n    <button onClick={() => setSayi(sayi + 1)}>\n      {sayi} kez tıklandı\n    </button>\n  );\n}' })
    ], [
      S('Bir bileşene dışarıdan veri nasıl verilir?', 'How do you pass data into a component?',
        ['props', 'CSS', 'localStorage'], 0,
        'props, üst bileşenden alt bileşene akan salt okunur verilerdir.', 'props are read-only values flowing from a parent component to its child.'),
      S('useState neyi döndürür?', 'What does useState return?',
        [['Bir değer ve onu güncelleyen fonksiyon', 'A value and a function that updates it'], ['Sadece bir sayı', 'Only a number'], ['Bir HTML dosyası', 'An HTML file']], 0,
        '[deger, setDeger] çifti döner; set fonksiyonu yeniden çizimi tetikler.', 'It returns a [value, setValue] pair; calling the setter triggers a re-render.'),
      S('State değişince ne olur?', 'What happens when state changes?',
        [['Sayfa tamamen yenilenir', 'The whole page reloads'], ['React ilgili bileşeni yeniden çizer', 'React re-renders the affected component'], ['Hiçbir şey', 'Nothing']], 1,
        'React sanal DOM\'u karşılaştırıp yalnızca değişen kısmı günceller.', 'React diffs the virtual DOM and updates only what changed.')
    ]),
    M([
      K('Sunucuda JavaScript', 'JavaScript on the server',
        'Node.js, JavaScript\'i tarayıcı dışında çalıştırır. Olay döngüsü sayesinde tek iş parçacığıyla binlerce bağlantıyı bekletmeden yönetebilir.',
        'Node.js runs JavaScript outside the browser. Thanks to its event loop it can serve thousands of connections on a single thread without blocking.'),
      K('REST: kaynaklar ve fiiller', 'REST: resources and verbs',
        'REST API\'lerde her şey bir kaynaktır (/kurslar, /kurslar/42). GET okur, POST oluşturur, PUT/PATCH günceller, DELETE siler; durum kodları sonucu bildirir.',
        'In a REST API everything is a resource (/courses, /courses/42). GET reads, POST creates, PUT/PATCH updates and DELETE removes; status codes report the outcome.'),
      K('Örnek: Express ile uç nokta', 'Example: an Express endpoint',
        'Bulunamayan kurs için 404, bulunan için JSON döndüren küçük bir uç nokta.',
        'A small endpoint returning 404 for a missing course and JSON for a found one.',
        { kod: 'app.get("/api/kurslar/:id", (req, res) => {\n  const kurs = kurslar.find(k => k.id === req.params.id);\n  if (!kurs) return res.status(404).json({ hata: "Bulunamadı" });\n  res.json(kurs);\n});' })
    ], [
      S('Yeni bir kayıt oluşturmak için hangi HTTP fiili kullanılır?', 'Which HTTP verb creates a new record?',
        ['GET', 'POST', 'DELETE'], 1,
        'POST, koleksiyona yeni bir kaynak ekler.', 'POST adds a new resource to a collection.'),
      S('404 durum kodu ne anlama gelir?', 'What does status code 404 mean?',
        [['Sunucu hatası', 'Server error'], ['Kaynak bulunamadı', 'Resource not found'], ['Başarılı', 'Success']], 1,
        '4xx kodları istemci kaynaklı hatalardır; 404 istenen kaynağın olmadığını söyler.', '4xx codes are client-side errors; 404 means the requested resource does not exist.'),
      S('Node.js çok sayıda bağlantıyı nasıl yönetir?', 'How does Node.js handle many connections?',
        [['Her bağlantı için yeni bilgisayar açar', 'It starts a new machine per connection'], ['Engellemeyen olay döngüsüyle', 'With a non-blocking event loop'], ['Bağlantıları sıraya koyup tek tek bekletir', 'It queues and blocks connections one by one']], 1,
        'G/Ç işlemleri arka planda sürerken olay döngüsü başka isteklere bakar.', 'While I/O runs in the background, the event loop keeps serving other requests.')
    ]),
    M([
      K('Neden test yazarız?', 'Why write tests?',
        'Birim testleri küçük fonksiyonların doğru çalıştığını, uçtan uca testler kullanıcı akışlarını kontrol eder. Testler değişiklik yaparken güvence verir.',
        'Unit tests check that small functions behave correctly and end-to-end tests cover user flows. Tests give you confidence while changing code.'),
      K('Sürekli entegrasyon ve yayın', 'Continuous integration and delivery',
        'Her push\'ta testleri otomatik çalıştıran bir CI hattı hataları erkenden yakalar. Testler geçince CD aşaması uygulamayı sunucuya veya bulut platformuna yayınlar.',
        'A CI pipeline that runs the tests on every push catches bugs early. When tests pass, the CD stage ships the app to a server or cloud platform.'),
      K('Örnek: Jest ile birim testi', 'Example: a unit test with Jest',
        'İndirim hesaplayan bir fonksiyonun beklenen sonucu verdiğini doğruluyoruz.',
        'We verify that a discount function returns the expected result.',
        { kod: 'test("%10 indirim uygulanır", () => {\n  expect(indirimli(1000, 10)).toBe(900);\n});' })
    ], [
      S('Tek bir fonksiyonu yalıtılmış olarak sınayan test türü hangisi?', 'Which type of test checks a single function in isolation?',
        [['Birim testi', 'Unit test'], ['Yük testi', 'Load test'], ['Kullanılabilirlik testi', 'Usability test']], 0,
        'Birim testleri en küçük parçaları hızlı ve bağımsız biçimde sınar.', 'Unit tests check the smallest pieces quickly and independently.'),
      S('CI hattı genellikle ne zaman çalışır?', 'When does a CI pipeline usually run?',
        [['Her push ya da pull request\'te', 'On every push or pull request'], ['Yılda bir', 'Once a year'], ['Sadece elle', 'Only manually']], 0,
        'Sık ve otomatik çalışması, hatayı getiren değişikliği hemen gösterir.', 'Running often and automatically points straight to the change that broke something.'),
      S('expect(indirimli(1000, 10)).toBe(900) satırı neyi kontrol eder?', 'What does expect(indirimli(1000, 10)).toBe(900) check?',
        [['Fonksiyonun 900 döndürdüğünü', 'That the function returns 900'], ['Sayfanın yüklendiğini', 'That the page loaded'], ['Sunucunun açık olduğunu', 'That the server is up']], 0,
        'expect gerçek sonucu, toBe beklenen değerle karşılaştırır.', 'expect takes the actual result and toBe compares it with the expected value.')
    ]),
    M([
      K('Bitirme projesi: planla', 'Capstone: plan it',
        'Bitirme projesinde HTML, CSS, JavaScript ve bir API\'yi tek üründe birleştirirsin. İşe kullanıcı hikâyeleri ve basit bir tel çerçeveyle başla.',
        'In the capstone you combine HTML, CSS, JavaScript and an API in one product. Start with user stories and a simple wireframe.'),
      K('Laboratuvar: canlı editör', 'Lab: live editor',
        'Bir sonraki adımda tarayıcıda çalışan bir editörle küçük bir sayfa kuracaksın. Yazdığın kod anında önizlemede görünür ve görevler otomatik kontrol edilir.',
        'In the next step you will build a small page in an in-browser editor. Your code appears instantly in the preview and the tasks are checked automatically.',
        { ip: ['İpucu: önizleme her tuş vuruşunda yenilenir; hata yaparsan sadece yazmaya devam et.', 'Tip: the preview refreshes on every keystroke; if you make a mistake, just keep typing.'] }),
      K('Yayına hazırlık listesi', 'Launch checklist',
        'Yayından önce erişilebilirlik (alt metinler, kontrast), performans (görsel boyutları) ve mobil görünümü kontrol et. Küçük bir README projeyi anlatmak için yeterlidir.',
        'Before launch, check accessibility (alt text, contrast), performance (image sizes) and the mobile view. A short README is enough to explain the project.')
    ], [
      S('Projeye başlamanın iyi bir ilk adımı nedir?', 'What is a good first step for the project?',
        [['Kullanıcı hikâyeleri ve tel çerçeve', 'User stories and a wireframe'], ['Hemen sunucu satın almak', 'Buying a server right away'], ['Renk paletini 50 kez değiştirmek', 'Changing the palette 50 times']], 0,
        'Ne yapacağını netleştirmek kod yazmadan önceki en ucuz adımdır.', 'Clarifying what to build is the cheapest step before writing code.'),
      S('Görsellerdeki alt metin neden önemlidir?', 'Why does alt text on images matter?',
        [['Ekran okuyucular görseli anlatabilsin diye', 'So screen readers can describe the image'], ['Görseli büyütür', 'It enlarges the image'], ['Sayfayı hızlandırır', 'It speeds up the page']], 0,
        'Alt metin görmeyen kullanıcılar ve görsel yüklenmediğinde içeriği aktarır.', 'Alt text conveys the content to blind users and when the image fails to load.'),
      S('Laboratuvarda butona arka plan rengini hangi CSS özelliği verir?', 'Which CSS property gave the button its background colour in the lab?',
        ['background', 'font-size', 'margin'], 0,
        'background (ya da background-color) öğenin arka planını boyar.', 'background (or background-color) paints the element\'s background.')
    ])
  ];

  /* ================= PYTHON & VERİ BİLİMİ ================= */
  FE.dersler['python-veri-bilimi'] = [
    M([
      K('Python\'un sade sözdizimi', 'Python\'s clean syntax',
        'Python\'da bloklar süslü parantezle değil girintiyle belirlenir. Değişken türünü yazmazsın; Python değere bakarak anlar.',
        'In Python, blocks are defined by indentation rather than braces. You do not declare types; Python infers them from the value.'),
      K('Liste, sözlük ve fonksiyon', 'Lists, dictionaries and functions',
        'Listeler sıralı öğeleri, sözlükler anahtar-değer çiftlerini tutar. def ile fonksiyon tanımlar, tekrar eden işleri tek yerde toplarsın.',
        'Lists hold ordered items and dictionaries hold key-value pairs. With def you define functions and keep repeated work in one place.'),
      K('Örnek: liste üreteci', 'Example: a list comprehension',
        'Tek satırda bir listeyi filtreleyip dönüştürebilirsin.',
        'You can filter and transform a list in a single line.',
        { kod: 'puanlar = [72, 95, 58, 88]\ngecenler = [p for p in puanlar if p >= 70]\nprint(gecenler)   # [72, 95, 88]' })
    ], [
      S('Python\'da kod blokları neyle belirlenir?', 'How are code blocks defined in Python?',
        [['Girintiyle', 'Indentation'], ['Süslü parantezle', 'Curly braces'], ['Noktalı virgülle', 'Semicolons']], 0,
        'Aynı girintideki satırlar aynı bloğa aittir.', 'Lines with the same indentation belong to the same block.'),
      S('{"ad": "Ece", "yas": 21} hangi veri yapısıdır?', 'Which data structure is {"ad": "Ece", "yas": 21}?',
        [['Sözlük', 'Dictionary'], ['Liste', 'List'], ['Demet', 'Tuple']], 0,
        'Süslü parantez ve anahtar: değer çiftleri sözlüğü gösterir.', 'Curly braces with key: value pairs make a dictionary.'),
      S('[p for p in [3, 8, 1] if p > 2] neyi üretir?', 'What does [p for p in [3, 8, 1] if p > 2] produce?',
        ['[3, 8]', '[8]', '[3, 8, 1]'], 0,
        'Koşulu sağlayan 3 ve 8 yeni listeye girer.', '3 and 8 satisfy the condition and go into the new list.')
    ]),
    M([
      K('NumPy dizileri', 'NumPy arrays',
        'NumPy dizileri aynı türde sayıları bitişik bellekte tutar. Bu yüzden Python listelerinden çok daha hızlı hesap yapar.',
        'NumPy arrays store numbers of one type in contiguous memory, which makes them much faster than Python lists for maths.'),
      K('Vektörleştirme', 'Vectorisation',
        'Döngü yazmadan tüm diziye işlem uygularsın: a * 2 her öğeyi ikiyle çarpar. Farklı boyutlu dizileri hizalamaya yayınlama (broadcasting) denir.',
        'You apply operations to the whole array without loops: a * 2 doubles every item. Aligning arrays of different shapes is called broadcasting.'),
      K('Örnek: istatistik tek satırda', 'Example: statistics in one line',
        'Ortalama, standart sapma ve maskeleme tek satırda yapılır.',
        'Mean, standard deviation and masking take one line each.',
        { kod: 'import numpy as np\nnot_ = np.array([72, 95, 58, 88])\nprint(not_.mean())        # 78.25\nprint(not_[not_ > 70])    # [72 95 88]' })
    ], [
      S('NumPy dizileri neden hızlıdır?', 'Why are NumPy arrays fast?',
        [['Aynı türde veriyi bitişik bellekte tuttukları için', 'They keep same-type data in contiguous memory'], ['İnternete bağlandıkları için', 'They connect to the internet'], ['Ekran kartı zorunlu olduğu için', 'A graphics card is required']], 0,
        'Bitişik bellek ve C ile yazılmış döngüler hızın kaynağıdır.', 'Contiguous memory and loops written in C are the source of the speed.'),
      S('np.array([1, 2, 3]) * 2 sonucu nedir?', 'What is np.array([1, 2, 3]) * 2?',
        ['[2 4 6]', '[1 2 3 1 2 3]', '12'], 0,
        'Vektörleştirilmiş çarpma her öğeye ayrı uygulanır.', 'Vectorised multiplication applies to each element separately.'),
      S('not_[not_ > 70] ifadesi ne yapar?', 'What does not_[not_ > 70] do?',
        [['70\'ten büyük öğeleri seçer', 'Selects items greater than 70'], ['Diziyi sıralar', 'Sorts the array'], ['Diziyi siler', 'Deletes the array']], 0,
        'Mantıksal maske True olan konumları seçer.', 'A boolean mask selects positions where it is True.')
    ]),
    M([
      K('DataFrame', 'The DataFrame',
        'Pandas DataFrame\'i, sütunları adlandırılmış bir tablodur. CSV, Excel ya da SQL\'den tek satırla veri okuyabilirsin.',
        'A pandas DataFrame is a table with named columns. You can read data from CSV, Excel or SQL in a single line.'),
      K('Filtrele, grupla, özetle', 'Filter, group, summarise',
        'Koşullu satır seçimi, groupby ile gruplama ve sum/mean gibi toplama fonksiyonları veri analizinin çoğunu oluşturur. Eksik değerler fillna ya da dropna ile ele alınır.',
        'Conditional row selection, grouping with groupby and aggregations like sum/mean cover most analysis. Missing values are handled with fillna or dropna.'),
      K('Örnek: şehre göre satış', 'Example: sales by city',
        'Satışları şehre göre toplayıp büyükten küçüğe sıralıyoruz.',
        'We total sales per city and sort them from largest to smallest.',
        { kod: 'import pandas as pd\ndf = pd.read_csv("satislar.csv")\nozet = df.groupby("sehir")["tutar"].sum()\nprint(ozet.sort_values(ascending=False))' })
    ], [
      S('df.groupby("sehir")["tutar"].sum() ne hesaplar?', 'What does df.groupby("sehir")["tutar"].sum() compute?',
        [['Her şehrin toplam tutarını', 'The total amount per city'], ['Şehir sayısını', 'The number of cities'], ['En büyük tutarı', 'The largest amount']], 0,
        'groupby satırları şehre göre ayırır, sum her grubun toplamını alır.', 'groupby splits rows by city and sum totals each group.'),
      S('Eksik değerleri doldurmak için hangisi kullanılır?', 'Which method fills missing values?',
        ['fillna', 'groupby', 'merge'], 0,
        'fillna eksik hücreleri verdiğin değerle doldurur.', 'fillna fills missing cells with the value you provide.'),
      S('CSV dosyası hangi fonksiyonla okunur?', 'Which function reads a CSV file?',
        ['pd.read_csv', 'pd.to_csv', 'np.load'], 0,
        'read_csv okur, to_csv yazar.', 'read_csv reads and to_csv writes.')
    ]),
    M([
      K('Doğru grafiği seç', 'Pick the right chart',
        'Zaman içindeki değişim için çizgi, kategorileri karşılaştırmak için çubuk, iki sayısal değişkenin ilişkisi için saçılım grafiği kullanılır.',
        'Use a line chart for change over time, a bar chart to compare categories and a scatter plot for the relationship between two numeric variables.'),
      K('Veriyle hikâye anlatmak', 'Telling stories with data',
        'İyi bir grafiğin tek bir ana mesajı vardır. Başlık bu mesajı söyler, gereksiz çizgiler kaldırılır ve vurgulanacak değer renkle öne çıkarılır.',
        'A good chart has one main message. The title states it, clutter is removed and the key value is highlighted with colour.'),
      K('Örnek: Matplotlib çubuk grafik', 'Example: a Matplotlib bar chart',
        'Şehre göre satışları başlıklı bir çubuk grafikle gösteriyoruz.',
        'We show sales per city as a titled bar chart.',
        { kod: 'import matplotlib.pyplot as plt\nplt.bar(ozet.index, ozet.values)\nplt.title("Berlin satışta ilk sırada")\nplt.show()' })
    ], [
      S('Aylara göre öğrenci sayısındaki değişimi göstermek için en uygun grafik?', 'Best chart for student numbers changing month by month?',
        [['Çizgi grafik', 'Line chart'], ['Pasta grafik', 'Pie chart'], ['Tablo', 'Table']], 0,
        'Çizgi grafik zaman içindeki eğilimi en net gösterir.', 'A line chart shows a trend over time most clearly.'),
      S('İki sayısal değişken arasındaki ilişki için hangisi?', 'Which chart shows the relationship between two numeric variables?',
        [['Saçılım grafiği', 'Scatter plot'], ['Çubuk grafik', 'Bar chart'], ['Pasta grafik', 'Pie chart']], 0,
        'Her nokta bir gözlemdir; desen ilişkiyi gösterir.', 'Each dot is an observation and the pattern reveals the relationship.'),
      S('İyi bir grafik başlığı ne yapmalı?', 'What should a good chart title do?',
        [['Ana mesajı söylemeli', 'State the main message'], ['Sadece "Grafik 1" demeli', 'Just say "Chart 1"'], ['Boş kalmalı', 'Stay empty']], 0,
        '"Berlin satışta ilk sırada" gibi bir başlık okuyucunun işini kolaylaştırır.', 'A title like "Berlin leads in sales" makes the reader\'s job easy.')
    ]),
    M([
      K('Ortalama, medyan, dağılım', 'Mean, median, spread',
        'Ortalama uç değerlerden etkilenir, medyan etkilenmez. Standart sapma verinin ortalama etrafında ne kadar yayıldığını söyler.',
        'The mean is affected by outliers while the median is not. Standard deviation tells how widely the data spreads around the mean.'),
      K('İlk model: doğrusal regresyon', 'First model: linear regression',
        'Doğrusal regresyon bir sayıyı (ör. sınav notu) başka değişkenlerden (ör. çalışma saati) tahmin eden bir doğru uydurur. Modeli eğitim verisiyle kurar, test verisiyle ölçeriz.',
        'Linear regression fits a line that predicts a number (e.g. exam score) from other variables (e.g. study hours). We train on one split and measure on a test split.'),
      K('Örnek: scikit-learn', 'Example: scikit-learn',
        'Veriyi ayırıp modeli eğitiyor ve R² puanına bakıyoruz.',
        'We split the data, train the model and check its R² score.',
        { kod: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2)\nmodel = LinearRegression().fit(X_tr, y_tr)\nprint(model.score(X_te, y_te))' })
    ], [
      S('Uç değerlerden en az etkilenen ölçü hangisi?', 'Which measure is least affected by outliers?',
        [['Medyan', 'Median'], ['Ortalama', 'Mean'], ['Toplam', 'Sum']], 0,
        'Medyan sıralanmış verinin ortasıdır; tek bir uç değer onu kaydırmaz.', 'The median is the middle of the sorted data, so a single outlier barely moves it.'),
      S('Modeli neden ayrı bir test verisiyle ölçeriz?', 'Why do we evaluate the model on separate test data?',
        [['Görmediği veride ne kadar iyi olduğunu anlamak için', 'To see how well it does on unseen data'], ['Daha hızlı eğitmek için', 'To train faster'], ['Grafik çizmek için', 'To draw charts']], 0,
        'Eğitim verisindeki başarı ezberi de ölçebilir; test verisi genellemeyi gösterir.', 'Accuracy on training data may just be memorisation; test data shows generalisation.'),
      S('Doğrusal regresyon ne tür bir değer tahmin eder?', 'What kind of value does linear regression predict?',
        [['Sürekli bir sayı', 'A continuous number'], ['Bir resim', 'An image'], ['Bir URL', 'A URL']], 0,
        'Regresyon sayısal hedefler içindir; sınıflandırma kategoriler içindir.', 'Regression is for numeric targets; classification is for categories.')
    ]),
    M([
      K('Bitirme: bir soru seç', 'Capstone: pick a question',
        'İyi bir veri projesi net bir soruyla başlar: "Hangi şehirde satışlar en yüksek ve neden?" Soru hangi veriye ve hangi analize ihtiyacın olduğunu belirler.',
        'A good data project starts with a clear question: "Which city has the highest sales and why?" The question decides what data and analysis you need.'),
      K('Laboratuvar: veri oyuncağı', 'Lab: data playground',
        'Sıradaki adımda küçük bir satış tablosu üzerinde pandas işlemleri seçeceksin. Seçimlerin koda dönüşür, sonuç tablosu ve grafik anında çizilir.',
        'Next you will pick pandas operations on a small sales table. Your choices turn into code and the result table and chart are drawn instantly.',
        { ip: ['İpucu: önce toplamı, sonra gruplamayı, en son sıralamayı dene.', 'Tip: try the total first, then grouping, then sorting.'] }),
      K('Bulguyu sun', 'Present the finding',
        'Analizin sonunda tek cümlelik bir bulgu, onu destekleyen bir grafik ve verinin sınırlarını anlatan kısa bir not yeterlidir.',
        'At the end, one sentence of insight, one supporting chart and a short note on the data\'s limits are enough.')
    ], [
      S('Bir veri projesi neyle başlamalı?', 'What should a data project start with?',
        [['Net bir soruyla', 'A clear question'], ['En karmaşık modelle', 'The most complex model'], ['Rastgele grafiklerle', 'Random charts']], 0,
        'Soru, toplanacak veriyi ve yöntemi belirler.', 'The question determines the data to collect and the method.'),
      S('Laboratuvarda "en çok satan şehir" için hangi adımlar gerekir?', 'Which steps find "the best-selling city" in the lab?',
        [['Şehre göre grupla, topla, azalan sırala', 'Group by city, sum, sort descending'], ['Sadece ilk satırı oku', 'Only read the first row'], ['Tabloyu sil', 'Delete the table']], 0,
        'Gruplama + toplama + sıralama en büyük toplamı üste getirir.', 'Group + sum + sort puts the largest total on top.'),
      S('Bulguyu sunarken verinin sınırlarını belirtmek neden önemli?', 'Why mention the data\'s limits when presenting?',
        [['Okuyucu sonucu doğru yorumlasın diye', 'So readers interpret the result correctly'], ['Sunumu uzatmak için', 'To make the talk longer'], ['Gerek yok', 'It is not needed']], 0,
        'Küçük örneklem ya da eksik veri sonucu etkileyebilir; bunu söylemek güven verir.', 'A small sample or missing data can affect the result; saying so builds trust.')
    ])
  ];

  /* ================= YAPAY ZEKÂ ================= */
  FE.dersler['yapay-zeka'] = [
    M([
      K('Vektörler ve matrisler', 'Vectors and matrices',
        'Makine öğrenmesinde her örnek bir sayı vektörüdür; bir veri kümesi de bu vektörlerden oluşan bir matristir. Sinir ağları özünde matris çarpımlarıdır.',
        'In machine learning every example is a vector of numbers and a dataset is a matrix of those vectors. Neural networks are, at heart, matrix multiplications.'),
      K('Olasılık ve türev', 'Probability and derivatives',
        'Modeller belirsizliği olasılıkla ifade eder. Türev ise hatanın bir parametreye göre nasıl değiştiğini söyler; öğrenme bu bilgiyle yapılır.',
        'Models express uncertainty with probability. A derivative tells how the error changes with respect to a parameter, and learning uses exactly that.'),
      K('Örnek: gradyan inişi', 'Example: gradient descent',
        'Hatanın eğimine bakarak parametreyi küçük adımlarla ters yöne kaydırırız.',
        'We look at the slope of the error and nudge the parameter the other way in small steps.',
        { kod: 'w = 0.0\nfor adim in range(100):\n    egim = 2 * (w - 3)        # hata = (w - 3)^2\n    w = w - 0.1 * egim        # öğrenme oranı 0.1\nprint(round(w, 3))            # 3.0' })
    ], [
      S('Gradyan inişinde parametre hangi yöne güncellenir?', 'In gradient descent, which way is a parameter updated?',
        [['Eğimin tersi yönüne', 'Opposite to the gradient'], ['Eğim yönüne', 'Along the gradient'], ['Rastgele', 'Randomly']], 0,
        'Hatayı azaltmak için yokuş aşağı, yani eğimin tersine gidilir.', 'To reduce error we go downhill, i.e. against the gradient.'),
      S('Öğrenme oranı çok büyük seçilirse ne olabilir?', 'What can happen if the learning rate is too large?',
        [['Model minimumun üzerinden atlayıp ıraksayabilir', 'The model can overshoot and diverge'], ['Eğitim hiç başlamaz', 'Training never starts'], ['Veri silinir', 'Data gets deleted']], 0,
        'Büyük adımlar vadinin bir yanından öbürüne zıplatır.', 'Large steps bounce from one side of the valley to the other.'),
      S('Bir veri kümesi matematikte genellikle nasıl temsil edilir?', 'How is a dataset usually represented mathematically?',
        [['Matris', 'A matrix'], ['Tek bir sayı', 'A single number'], ['Bir metin', 'A string']], 0,
        'Satırlar örnekler, sütunlar özelliklerdir.', 'Rows are examples and columns are features.')
    ]),
    M([
      K('Denetimli öğrenme', 'Supervised learning',
        'Etiketli örneklerden öğrenen modeller ya sınıf (spam mı?) ya da sayı (ev fiyatı) tahmin eder. Karar ağaçları, lojistik regresyon ve k-en yakın komşu klasik örneklerdir.',
        'Models that learn from labelled examples predict either a class (is it spam?) or a number (house price). Decision trees, logistic regression and k-nearest neighbours are classic examples.'),
      K('Aşırı öğrenme ve doğrulama', 'Overfitting and validation',
        'Eğitim verisini ezberleyen model yeni veride başarısız olur. Çapraz doğrulama ve basit modeller bu riski azaltır.',
        'A model that memorises the training data fails on new data. Cross-validation and simpler models reduce that risk.'),
      K('Örnek: karar ağacı', 'Example: a decision tree',
        'Derinliği sınırlayarak aşırı öğrenmeyi önlüyoruz.',
        'We limit the depth to prevent overfitting.',
        { kod: 'from sklearn.tree import DecisionTreeClassifier\nmodel = DecisionTreeClassifier(max_depth=4)\nmodel.fit(X_egitim, y_egitim)\nprint(model.score(X_test, y_test))' })
    ], [
      S('E-postanın spam olup olmadığını tahmin etmek hangi problem türüdür?', 'Predicting whether an email is spam is which kind of problem?',
        [['Sınıflandırma', 'Classification'], ['Regresyon', 'Regression'], ['Kümeleme', 'Clustering']], 0,
        'Çıktı bir kategori olduğu için sınıflandırmadır.', 'The output is a category, so it is classification.'),
      S('Eğitimde %99, testte %60 başarı neye işaret eder?', '99% training vs 60% test accuracy points to what?',
        [['Aşırı öğrenme', 'Overfitting'], ['Mükemmel model', 'A perfect model'], ['Eksik öğrenme', 'Underfitting']], 0,
        'Büyük fark, modelin genellemek yerine ezberlediğini gösterir.', 'The big gap shows the model memorised instead of generalising.'),
      S('max_depth=4 ne işe yarar?', 'What does max_depth=4 do?',
        [['Ağacın karmaşıklığını sınırlar', 'Limits the tree\'s complexity'], ['Veriyi dörde böler', 'Splits the data into four'], ['Eğitimi 4 kez yapar', 'Trains four times']], 0,
        'Daha sığ ağaç daha az ezberler.', 'A shallower tree memorises less.')
    ]),
    M([
      K('Nöron ve katmanlar', 'Neurons and layers',
        'Yapay nöron girdileri ağırlıklarla çarpar, toplar ve bir aktivasyon fonksiyonundan geçirir. Katmanlar üst üste dizildikçe ağ daha karmaşık desenleri öğrenir.',
        'An artificial neuron multiplies inputs by weights, sums them and passes the result through an activation function. Stacking layers lets the network learn more complex patterns.'),
      K('Geri yayılım', 'Backpropagation',
        'Tahmin hatası çıkıştan girişe doğru geri yayılır ve her ağırlık, hataya katkısı oranında güncellenir. Bu döngü binlerce kez tekrarlanır.',
        'The prediction error flows back from output to input and each weight is updated in proportion to its share of the error. This loop repeats thousands of times.'),
      K('Örnek: Keras ile küçük ağ', 'Example: a small network in Keras',
        'İki gizli katmanlı bir sınıflandırıcı birkaç satırda kurulur.',
        'A classifier with two hidden layers takes a few lines.',
        { kod: 'model = keras.Sequential([\n    layers.Dense(64, activation="relu"),\n    layers.Dense(32, activation="relu"),\n    layers.Dense(10, activation="softmax")\n])\nmodel.compile(optimizer="adam", loss="sparse_categorical_crossentropy")' })
    ], [
      S('Aktivasyon fonksiyonu neden gerekir?', 'Why is an activation function needed?',
        [['Ağa doğrusal olmayan desenleri öğrenme gücü verir', 'It lets the network learn non-linear patterns'], ['Veriyi diske yazar', 'It writes data to disk'], ['Ağı yavaşlatmak için', 'To slow the network down']], 0,
        'Aktivasyon olmadan katmanlar tek bir doğrusal dönüşüme indirgenir.', 'Without activations, stacked layers collapse into a single linear transform.'),
      S('Geri yayılımda hangi bilgi geriye taşınır?', 'What is carried backwards in backpropagation?',
        [['Hatanın ağırlıklara göre gradyanı', 'The gradient of the error w.r.t. the weights'], ['Girdi görselleri', 'The input images'], ['Etiket isimleri', 'The label names']], 0,
        'Zincir kuralı her ağırlığın hataya katkısını hesaplar.', 'The chain rule computes each weight\'s contribution to the error.'),
      S('10 sınıflı çıktıda son katmanda hangi aktivasyon yaygındır?', 'Which output activation is common for 10 classes?',
        ['softmax', 'relu', 'sigmoid'], 0,
        'softmax çıktıları toplamı 1 olan olasılıklara çevirir.', 'softmax turns the outputs into probabilities that sum to 1.')
    ]),
    M([
      K('Metni sayılara çevirmek', 'Turning text into numbers',
        'Model kelimeleri değil token\'ları görür. Her token bir gömme (embedding) vektörüne çevrilir; anlamca yakın kelimelerin vektörleri de birbirine yakındır.',
        'A model sees tokens, not words. Each token becomes an embedding vector, and words with similar meanings have nearby vectors.'),
      K('Dikkat ve büyük dil modelleri', 'Attention and large language models',
        'Transformer mimarisindeki dikkat mekanizması her token\'ın diğerlerine ne kadar "bakacağını" öğrenir. Büyük dil modelleri bir sonraki token\'ı tahmin ederek eğitilir.',
        'The attention mechanism in the Transformer learns how much each token should "look at" the others. Large language models are trained by predicting the next token.'),
      K('Örnek: iyi bir istem', 'Example: a good prompt',
        'Rol, bağlam, görev ve çıktı biçimini açıkça yazmak daha tutarlı yanıt verir.',
        'Stating role, context, task and output format clearly gives more consistent answers.',
        { kod: 'Rol: Lise öğretmenisin.\nBağlam: Öğrenciler türevi yeni öğrendi.\nGörev: Gradyan inişini 3 cümleyle anlat.\nBiçim: Madde işaretleri, teknik terim yok.' })
    ], [
      S('Büyük dil modelleri nasıl eğitilir?', 'How are large language models trained?',
        [['Bir sonraki token\'ı tahmin ederek', 'By predicting the next token'], ['Görselleri sınıflandırarak', 'By classifying images'], ['Elle yazılmış kurallarla', 'With hand-written rules']], 0,
        'Devasa metin üzerinde sıradaki token\'ı tahmin etmek temel eğitim görevidir.', 'Predicting the next token over huge text corpora is the core training task.'),
      S('Embedding nedir?', 'What is an embedding?',
        [['Token\'ı anlam taşıyan bir vektöre çeviren temsil', 'A vector representation that carries a token\'s meaning'], ['Bir resim formatı', 'An image format'], ['Şifre türü', 'A type of password']], 0,
        'Yakın anlamlı kelimeler vektör uzayında yakın durur.', 'Words with similar meanings sit close together in vector space.'),
      S('Dikkat mekanizması neyi öğrenir?', 'What does the attention mechanism learn?',
        [['Token\'ların birbirine ne kadar odaklanacağını', 'How much tokens should focus on each other'], ['Ekran parlaklığını', 'Screen brightness'], ['Dosya boyutunu', 'File size']], 0,
        'Dikkat, cümledeki ilgili kelimeleri birbirine bağlar.', 'Attention links related words within a sentence.')
    ]),
    M([
      K('Görüntü bir sayı tablosudur', 'An image is a table of numbers',
        'Bir renkli görüntü genişlik × yükseklik × 3 (RGB) boyutlu bir dizidir. Bilgisayarlı görü bu sayılardan nesneleri, yüzleri ya da yazıları çıkarır.',
        'A colour image is a width × height × 3 (RGB) array. Computer vision extracts objects, faces or text from those numbers.'),
      K('Evrişimli ağlar', 'Convolutional networks',
        'CNN\'ler küçük filtreleri görüntü üzerinde kaydırarak kenar, doku ve şekil gibi özellikleri öğrenir. İlk katmanlar basit, derin katmanlar karmaşık desenleri yakalar.',
        'CNNs slide small filters across the image to learn features such as edges, textures and shapes. Early layers capture simple patterns and deeper layers complex ones.'),
      K('Örnek: hazır modelle tahmin', 'Example: predicting with a pretrained model',
        'Önceden eğitilmiş bir modeli kendi sınıflarımıza uyarlamaya transfer öğrenme denir.',
        'Adapting a pretrained model to our own classes is called transfer learning.',
        { kod: 'taban = keras.applications.MobileNetV2(include_top=False, weights="imagenet")\ntaban.trainable = False\nmodel = keras.Sequential([taban, layers.GlobalAveragePooling2D(), layers.Dense(3, activation="softmax")])' })
    ], [
      S('224×224 boyutlu bir RGB görüntü kaç sayıdan oluşur?', 'How many numbers make up a 224×224 RGB image?',
        [['150.528', '150,528'], ['50.176', '50,176'], '672'], 0,
        '224 × 224 × 3 = 150.528 değer.', '224 × 224 × 3 = 150,528 values.'),
      S('CNN\'nin ilk katmanları genellikle neyi öğrenir?', 'What do the first layers of a CNN usually learn?',
        [['Kenar ve basit dokular', 'Edges and simple textures'], ['Tüm yüzleri', 'Whole faces'], ['Cümle anlamını', 'Sentence meaning']], 0,
        'Karmaşık desenler derin katmanlarda bu basit özelliklerden kurulur.', 'Complex patterns are built from those simple features in deeper layers.'),
      S('Transfer öğrenmenin avantajı nedir?', 'What is the advantage of transfer learning?',
        [['Az veriyle iyi sonuç almak', 'Good results with little data'], ['Modeli tamamen sıfırdan eğitmek', 'Training entirely from scratch'], ['Ekran kartı gerektirmemesi garantisi', 'A guarantee of no GPU needed']], 0,
        'Büyük veride öğrenilmiş özellikler yeni göreve aktarılır.', 'Features learned on big data are carried over to the new task.')
    ]),
    M([
      K('MLOps: modeli yaşatmak', 'MLOps: keeping a model alive',
        'Bir model eğitildikten sonra sürümlenir, bir API arkasında sunulur ve izlenir. Veri zamanla değişirse (veri kayması) model yeniden eğitilir.',
        'After training, a model is versioned, served behind an API and monitored. If the data changes over time (data drift), the model is retrained.'),
      K('Laboratuvar: perseptron', 'Lab: the perceptron',
        'Sıradaki adımda en basit sinir ağını, perseptronu, elinle ayarlayacaksın. Ağırlık sürgüleriyle karar çizgisini çevirip iki nokta kümesini ayırmaya çalış, sonra modeli kendin eğit.',
        'Next you will tune the simplest neural network, the perceptron, by hand. Rotate the decision line with the weight sliders to separate two clusters, then let it train itself.',
        { ip: ['İpucu: w1 ve w2 çizginin eğimini, b ise yerini değiştirir.', 'Tip: w1 and w2 change the line\'s slope and b shifts its position.'] }),
      K('Sorumlu yapay zekâ', 'Responsible AI',
        'Modelin farklı gruplarda adil davrandığını, kararlarının açıklanabildiğini ve kişisel verilerin korunduğunu kontrol etmek bitirme projesinin parçasıdır.',
        'Checking that the model is fair across groups, that its decisions can be explained and that personal data is protected is part of the capstone.')
    ], [
      S('Veri kayması (data drift) nedir?', 'What is data drift?',
        [['Canlı verinin eğitim verisinden zamanla farklılaşması', 'Live data drifting away from the training data over time'], ['Verinin diskte yer değiştirmesi', 'Data moving around on disk'], ['Bir grafik türü', 'A chart type']], 0,
        'Kayma fark edilince model güncel veriyle yeniden eğitilir.', 'When drift is detected, the model is retrained on fresh data.'),
      S('Perseptronda b (bias) neyi değiştirir?', 'What does the bias b change in a perceptron?',
        [['Karar çizgisinin konumunu', 'The position of the decision line'], ['Noktaların rengini', 'The colour of the points'], ['Veri sayısını', 'The number of data points']], 0,
        'Ağırlıklar eğimi, bias ise çizginin orijine uzaklığını belirler.', 'Weights set the slope while bias sets the line\'s offset from the origin.'),
      S('Tek bir perseptron hangi verileri kusursuz ayırabilir?', 'Which data can a single perceptron separate perfectly?',
        [['Doğrusal olarak ayrılabilen verileri', 'Linearly separable data'], ['Her türlü veriyi', 'Any data at all'], ['Yalnızca görselleri', 'Only images']], 0,
        'Tek perseptron yalnızca düz bir çizgi çizebilir; XOR gibi problemler için katman gerekir.', 'A single perceptron can only draw a straight line; problems like XOR need more layers.')
    ])
  ];
})();

/* ---------- Siber güvenlik, Bulut & DevOps, Flutter ---------- */
(function () {
  'use strict';
  var FE = window.FE;
  function K(bt, be, mt, me, ek) { var k = { b: [bt, be], m: [mt, me] }; if (ek && ek.kod) k.kod = ek.kod; if (ek && ek.ip) k.ip = ek.ip; return k; }
  function S(st, se, c, d, at, ae) { return { s: [st, se], c: c, d: d, a: [at, ae] }; }
  function M(kartlar, quiz) { return { kartlar: kartlar, quiz: quiz }; }

  /* ================= SİBER GÜVENLİK ================= */
  FE.dersler['siber-guvenlik'] = [
    M([
      K('Paketler nasıl yolculuk eder?', 'How do packets travel?',
        'TCP/IP modelinde veri paketlere bölünür; IP adresi paketin nereye gideceğini, port numarası ise hangi servise ulaşacağını belirler. TCP teslimatı garanti eder, UDP hız için garantiden vazgeçer.',
        'In the TCP/IP model data is split into packets; the IP address decides where a packet goes and the port number which service receives it. TCP guarantees delivery while UDP trades that guarantee for speed.'),
      K('Linux komut satırı', 'The Linux command line',
        'Güvenlik uzmanları sunucuları çoğunlukla terminalden yönetir. Dosya izinleri (rwx) kimin neyi okuyup yazabileceğini belirler; en az yetki ilkesi her kullanıcıya yalnızca ihtiyacı olanı verir.',
        'Security professionals mostly manage servers from the terminal. File permissions (rwx) decide who can read or write what, and the principle of least privilege gives each user only what they need.'),
      K('Örnek: açık portları görmek', 'Example: seeing open ports',
        'Bir sunucuda hangi servislerin dinlediğini görmek saldırı yüzeyini anlamanın ilk adımıdır.',
        'Seeing which services listen on a server is the first step to understanding its attack surface.',
        { kod: '$ ss -tulpn\nNetid  State   Local Address:Port\ntcp    LISTEN  0.0.0.0:22     (sshd)\ntcp    LISTEN  0.0.0.0:443    (nginx)', ip: ['Gerekmeyen her açık port olası bir giriş kapısıdır.', 'Every unnecessary open port is a possible way in.'] })
    ], [
      S('Teslimat garantisi veren protokol hangisi?', 'Which protocol guarantees delivery?',
        ['TCP', 'UDP', 'HTTP'], 0,
        'TCP kayıp paketleri yeniden gönderir ve sırayı korur.', 'TCP resends lost packets and preserves order.'),
      S('Port numarası neyi belirler?', 'What does a port number identify?',
        [['Paketin ulaşacağı servisi', 'The service that receives the packet'], ['Bilgisayarın modelini', 'The computer\'s model'], ['Kullanıcının şifresini', 'The user\'s password']], 0,
        'Aynı IP adresinde birçok servis farklı portlarda çalışır.', 'Many services can run on one IP address using different ports.'),
      S('En az yetki ilkesi ne söyler?', 'What does the principle of least privilege say?',
        [['Herkese yalnızca ihtiyacı kadar yetki ver', 'Give everyone only the access they need'], ['Herkes yönetici olsun', 'Everyone should be admin'], ['Şifreleri paylaş', 'Share passwords']], 0,
        'Ele geçirilen bir hesabın zararı yetkisiyle sınırlı kalır.', 'A compromised account can only do as much harm as its permissions allow.')
    ]),
    M([
      K('Simetrik ve asimetrik şifreleme', 'Symmetric and asymmetric encryption',
        'Simetrik şifrelemede (AES) aynı anahtar şifreler ve çözer. Asimetrik şifrelemede (RSA) herkese açık anahtarla şifrelenen veriyi yalnızca gizli anahtarın sahibi çözebilir.',
        'In symmetric encryption (AES) one key both encrypts and decrypts. In asymmetric encryption (RSA) data encrypted with the public key can only be decrypted by the owner of the private key.'),
      K('Özetler ve parola saklama', 'Hashes and password storage',
        'Özet (hash) fonksiyonları tek yönlüdür; parolalar düz metin değil, tuzlanmış ve yavaş bir özetle (bcrypt, Argon2) saklanır. Çok faktörlü kimlik doğrulama çalınan parolayı tek başına işe yaramaz kılar.',
        'Hash functions are one-way; passwords are stored not as plain text but as a salted, slow hash (bcrypt, Argon2). Multi-factor authentication makes a stolen password useless on its own.'),
      K('Örnek: Sezar şifresi', 'Example: the Caesar cipher',
        'Her harfi alfabede sabit sayıda kaydıran en eski şifrelerden biri. Olası anahtar sayısı çok az olduğu için denemeyle kolayca kırılır; laboratuvarda bunu sen yapacaksın.',
        'One of the oldest ciphers shifts each letter a fixed number of places. With only a handful of possible keys it is easy to brute-force, and you will do exactly that in the lab.',
        { kod: 'Düz metin : SAMSUN\nAnahtar   : 3\nŞifreli   : VDPVXQ' })
    ], [
      S('Parolalar veritabanında nasıl saklanmalı?', 'How should passwords be stored in a database?',
        [['Tuzlanmış ve yavaş bir özetle', 'As a salted, slow hash'], ['Düz metin olarak', 'As plain text'], ['Base64 ile', 'Base64-encoded']], 0,
        'Base64 şifreleme değildir; düz metin sızıntıda doğrudan ele geçer.', 'Base64 is not encryption; plain text is exposed directly in a leak.'),
      S('Asimetrik şifrelemede açık anahtarla şifrelenen veriyi kim çözer?', 'Who decrypts data encrypted with a public key?',
        [['Gizli anahtarın sahibi', 'The holder of the private key'], ['Herkes', 'Anyone'], ['Hiç kimse', 'No one']], 0,
        'Açık anahtar paylaşılır, gizli anahtar yalnızca sahibinde kalır.', 'The public key is shared; the private key stays with its owner.'),
      S('Sezar şifresi neden güvensizdir?', 'Why is the Caesar cipher insecure?',
        [['Olası anahtar sayısı çok az', 'There are very few possible keys'], ['Çok yavaş çalışır', 'It is too slow'], ['Sadece sayılarla çalışır', 'It only works with numbers']], 0,
        'Tüm kaydırmaları denemek saniyeler sürer.', 'Trying every shift takes seconds.')
    ]),
    M([
      K('Sızma testinin aşamaları', 'Phases of a penetration test',
        'Etik hacking yazılı izinle yapılır. Keşif, tarama, zafiyet istismarı, yetki yükseltme ve raporlama aşamalarından oluşur; amaç saldırgandan önce açığı bulmaktır.',
        'Ethical hacking is done with written permission. It goes through reconnaissance, scanning, exploitation, privilege escalation and reporting; the goal is to find holes before attackers do.'),
      K('Sosyal mühendislik', 'Social engineering',
        'En zayıf halka çoğu zaman insandır. Oltalama (phishing) e-postaları sahte alan adları, aciliyet duygusu ve tanıdık logolarla kullanıcıyı kandırır.',
        'People are often the weakest link. Phishing emails trick users with look-alike domains, a sense of urgency and familiar logos.'),
      K('Örnek: sahte alan adını yakala', 'Example: spot the fake domain',
        'Alan adının en sağdaki kısmı gerçek sahibi gösterir. Aşağıdaki ikinci adres "ferhategitim" değil "secure-login.net" sitesine aittir.',
        'The rightmost part of a domain shows the real owner. The second address below belongs to "secure-login.net", not "ferhategitim".',
        { kod: 'https://ferhategitim.com.tr/giris            ✓\nhttps://ferhategitim.com.tr.secure-login.net ✗', ip: ['Laboratuvarda da benzer bir oltalama avı seni bekliyor.', 'A similar phishing hunt awaits you in the lab.'] })
    ], [
      S('Etik hackingi yasal kılan nedir?', 'What makes ethical hacking legal?',
        [['Sistem sahibinin yazılı izni', 'Written permission from the system owner'], ['İyi niyet', 'Good intentions'], ['VPN kullanmak', 'Using a VPN']], 0,
        'İzin olmadan yapılan test, niyet ne olursa olsun suçtur.', 'Testing without permission is a crime whatever the intention.'),
      S('Hangisi oltalama belirtisidir?', 'Which one is a sign of phishing?',
        [['"Hesabınız 1 saat içinde kapanacak!" aciliyeti', '"Your account closes in 1 hour!" urgency'], ['Tanıdığın birinden beklediğin dosya', 'An expected file from someone you know'], ['Resmî sitenin doğru adresi', 'The official site\'s correct address']], 0,
        'Saldırganlar düşünmeden tıklaman için acele ettirir.', 'Attackers rush you so that you click without thinking.'),
      S('login.ferhategitim.com.tr.evil.io adresinin gerçek sahibi kim?', 'Who really owns login.ferhategitim.com.tr.evil.io?',
        ['evil.io', 'ferhategitim.com.tr', 'login'], 0,
        'Alan adı sağdan okunur: kayıtlı alan evil.io\'dur.', 'Domains read from the right: the registered domain is evil.io.')
    ]),
    M([
      K('OWASP Top 10', 'OWASP Top 10',
        'Web uygulamalarındaki en yaygın açıkların listesi: erişim denetimi hataları, enjeksiyon, hatalı kimlik doğrulama, güvensiz yapılandırma ve daha fazlası. Her geliştirici bu listeyi bilmelidir.',
        'The list of the most common web application flaws: broken access control, injection, broken authentication, security misconfiguration and more. Every developer should know it.'),
      K('SQL enjeksiyonu ve XSS', 'SQL injection and XSS',
        'Kullanıcı girdisi sorguya doğrudan eklenirse saldırgan kendi SQL\'ini çalıştırabilir. XSS\'te ise girdi sayfaya kaçışsız yazılır ve başkalarının tarayıcısında betik çalışır.',
        'If user input is pasted straight into a query, an attacker can run their own SQL. In XSS, input is written to the page unescaped and script runs in other people\'s browsers.'),
      K('Örnek: parametreli sorgu', 'Example: a parameterised query',
        'Girdiyi sorgudan ayırmak enjeksiyonu kökten engeller.',
        'Keeping input separate from the query prevents injection at the root.',
        { kod: '// ✗ Tehlikeli\ndb.query("SELECT * FROM uyeler WHERE eposta = \'" + eposta + "\'");\n\n// ✓ Güvenli\ndb.query("SELECT * FROM uyeler WHERE eposta = ?", [eposta]);' })
    ], [
      S('SQL enjeksiyonunu önlemenin en etkili yolu?', 'Most effective way to prevent SQL injection?',
        [['Parametreli sorgular', 'Parameterised queries'], ['Uzun parolalar', 'Long passwords'], ['Sayfayı yavaşlatmak', 'Slowing the page down']], 0,
        'Parametreler veritabanına veri olarak gider, kod olarak değil.', 'Parameters reach the database as data, never as code.'),
      S('XSS saldırısında kötü kod nerede çalışır?', 'Where does malicious code run in an XSS attack?',
        [['Diğer kullanıcıların tarayıcısında', 'In other users\' browsers'], ['Veritabanında', 'In the database'], ['Yazıcıda', 'On the printer']], 0,
        'Kaçışsız yazılan girdi sayfayı ziyaret eden herkeste betik olarak çalışır.', 'Unescaped input runs as script for everyone who visits the page.'),
      S('OWASP Top 10 nedir?', 'What is the OWASP Top 10?',
        [['En yaygın web güvenlik risklerinin listesi', 'A list of the most common web security risks'], ['Bir programlama dili', 'A programming language'], ['Bir antivirüs', 'An antivirus']], 0,
        'Geliştiriciler ve testçiler için ortak bir başlangıç noktasıdır.', 'It is a shared starting point for developers and testers.')
    ]),
    M([
      K('Güvenlik operasyon merkezi', 'The security operations centre',
        'SOC ekipleri sistemlerden gelen günlükleri (log) bir SIEM\'de toplar, kuralları ve anomalileri izler. Gece 03.00\'te 500 başarısız giriş denemesi bir alarm üretir.',
        'SOC teams collect logs from systems in a SIEM and watch rules and anomalies. 500 failed logins at 3 a.m. raise an alert.'),
      K('Olay müdahalesi', 'Incident response',
        'Hazırlık, tespit, sınırlama, temizleme, kurtarma ve ders çıkarma adımları izlenir. İlk hedef saldırının yayılmasını durdurmaktır.',
        'The steps are preparation, detection, containment, eradication, recovery and lessons learned. The first goal is to stop the attack from spreading.'),
      K('Örnek: şüpheli günlük', 'Example: a suspicious log',
        'Aynı IP\'den kısa sürede çok sayıda başarısız giriş, kaba kuvvet saldırısına işaret eder.',
        'Many failed logins from the same IP in a short time indicate a brute-force attack.',
        { kod: '03:12:01  FAILED login admin  from 185.22.4.9\n03:12:02  FAILED login admin  from 185.22.4.9\n03:12:02  FAILED login root   from 185.22.4.9\n…  (x497)' })
    ], [
      S('SIEM ne işe yarar?', 'What does a SIEM do?',
        [['Günlükleri toplayıp ilişkilendirir ve alarm üretir', 'Collects and correlates logs and raises alerts'], ['Web sitesi tasarlar', 'Designs websites'], ['Yedek alır', 'Takes backups']], 0,
        'Farklı kaynaklardaki olayları tek yerde görmek tespiti hızlandırır.', 'Seeing events from many sources in one place speeds up detection.'),
      S('Olay müdahalesinde ilk öncelik nedir?', 'What is the first priority in incident response?',
        [['Saldırının yayılmasını sınırlamak', 'Containing the spread of the attack'], ['Basın açıklaması yapmak', 'Issuing a press release'], ['Tüm sistemleri silmek', 'Wiping every system']], 0,
        'Sınırlama hasarın büyümesini durdurur; temizlik sonra gelir.', 'Containment stops the damage growing; eradication comes after.'),
      S('Yukarıdaki günlük hangi saldırıya işaret eder?', 'Which attack does the log above suggest?',
        [['Kaba kuvvet parola denemesi', 'Brute-force password guessing'], ['DDoS', 'DDoS'], ['Fidye yazılımı', 'Ransomware']], 0,
        'Aynı kaynaktan art arda başarısız girişler tipik kaba kuvvet izidir.', 'Repeated failed logins from one source are a classic brute-force trace.')
    ]),
    M([
      K('Kırmızı takım, mavi takım', 'Red team, blue team',
        'Tatbikatta kırmızı takım gerçek bir saldırganı taklit eder, mavi takım tespit edip savunur. Mor takım çalışması iki tarafın bulgularını birlikte değerlendirir.',
        'In an exercise the red team imitates a real attacker while the blue team detects and defends. Purple teaming reviews both sides\' findings together.'),
      K('Laboratuvar: üç görev', 'Lab: three tasks',
        'Sıradaki adımda gizli bir Sezar mesajını kıracak, saldırıya dayanıklı bir parola oluşturacak ve dört bağlantı arasından oltalama adresini bulacaksın.',
        'Next you will crack a hidden Caesar message, create a password that resists attacks and find the phishing link among four addresses.',
        { ip: ['İpucu: güçlü parola için uzunluk, karmaşıklıktan daha önemlidir.', 'Tip: for a strong password, length matters more than complexity.'] }),
      K('Rapor yazmak', 'Writing the report',
        'Bulunan her açık; etkisi, kanıtı ve önerilen çözümüyle raporlanır. Yönetim için kısa bir özet, teknik ekip için ayrıntılı bölümler hazırlanır.',
        'Every finding is reported with its impact, evidence and recommended fix. A short summary is written for management and detailed sections for the technical team.')
    ], [
      S('Kırmızı takımın görevi nedir?', 'What is the red team\'s job?',
        [['Gerçek bir saldırganı taklit etmek', 'Imitating a real attacker'], ['Sunucuları yedeklemek', 'Backing up the servers'], ['Yalnızca rapor okumak', 'Only reading reports']], 0,
        'Kırmızı takım savunmanın gerçek bir saldırıda nasıl davrandığını sınar.', 'The red team tests how defences behave against a realistic attack.'),
      S('Hangisi daha güçlü bir paroladır?', 'Which is the stronger password?',
        ['Ay!9x', ['kırmızı-fener-samsun-deniz-27', 'red-lantern-samsun-sea-27'], 'Password1'], 1,
        'Uzun bir parola cümlesi kısa ve karmaşık bir paroladan çok daha fazla olasılık içerir.', 'A long passphrase has far more possibilities than a short complex password.'),
      S('İyi bir bulgu raporunda neler olmalı?', 'What belongs in a good finding report?',
        [['Etki, kanıt ve çözüm önerisi', 'Impact, evidence and a recommended fix'], ['Sadece saldırganın adı', 'Only the attacker\'s name'], ['Hiçbir ayrıntı', 'No details at all']], 0,
        'Ekip bu üçlüyle açığı önceliklendirip kapatabilir.', 'With these three the team can prioritise and fix the issue.')
    ])
  ];

  /* ================= BULUT & DEVOPS ================= */
  FE.dersler['bulut-devops'] = [
    M([
      K('Kabuk ve betikler', 'The shell and scripts',
        'Bulut sunucularının çoğu Linux çalıştırır. Bash betikleri tekrar eden işleri otomatikleştirir: yedek almak, günlükleri temizlemek, servisleri yeniden başlatmak.',
        'Most cloud servers run Linux. Bash scripts automate repetitive work: taking backups, cleaning logs, restarting services.'),
      K('Süreçler ve ağ', 'Processes and networking',
        'ps ve top çalışan süreçleri gösterir, systemctl servisleri yönetir. DNS bir adı IP adresine çevirir; curl ile bir servisin yanıt verip vermediği hızlıca kontrol edilir.',
        'ps and top show running processes and systemctl manages services. DNS turns a name into an IP address, and curl quickly checks whether a service responds.'),
      K('Örnek: sağlık kontrolü betiği', 'Example: a health-check script',
        'Servis yanıt vermezse yeniden başlatan küçük bir betik.',
        'A tiny script that restarts a service if it stops responding.',
        { kod: '#!/bin/bash\nif ! curl -sf http://localhost:8080/saglik > /dev/null; then\n  echo "Servis yanıt vermiyor, yeniden başlatılıyor"\n  systemctl restart uygulama\nfi' })
    ], [
      S('DNS ne yapar?', 'What does DNS do?',
        [['Alan adını IP adresine çevirir', 'Translates a domain name to an IP address'], ['Dosya sıkıştırır', 'Compresses files'], ['Parola üretir', 'Generates passwords']], 0,
        'Tarayıcı önce DNS\'e sorar, sonra o IP\'ye bağlanır.', 'The browser asks DNS first, then connects to that IP.'),
      S('Bir servisi yeniden başlatan komut?', 'Which command restarts a service?',
        ['systemctl restart', 'ls -la', 'echo'], 0,
        'systemctl, systemd servislerini yönetir.', 'systemctl manages systemd services.'),
      S('curl -sf … başarısız olursa betik ne yapar?', 'What does the script do if curl -sf … fails?',
        [['Servisi yeniden başlatır', 'Restarts the service'], ['Sunucuyu kapatır', 'Shuts down the server'], ['Hiçbir şey', 'Nothing']], 0,
        'if ! koşulu komut başarısız olduğunda bloğu çalıştırır.', 'The if ! condition runs the block when the command fails.')
    ]),
    M([
      K('Konteyner nedir?', 'What is a container?',
        'Konteyner, uygulamayı bağımlılıklarıyla birlikte paketleyip her makinede aynı şekilde çalıştırır. "Benim bilgisayarımda çalışıyordu" sorununu ortadan kaldırır.',
        'A container packages an app with its dependencies and runs it the same way on every machine. It ends the "it worked on my computer" problem.'),
      K('İmaj ve Dockerfile', 'Images and the Dockerfile',
        'Dockerfile imajın tarifidir; her satır bir katman oluşturur. docker build imajı üretir, docker run ondan çalışan bir konteyner başlatır.',
        'A Dockerfile is the recipe for an image and each line creates a layer. docker build produces the image and docker run starts a container from it.'),
      K('Örnek: çok aşamalı derleme', 'Example: a multi-stage build',
        'Derleme araçları son imaja girmez; imaj küçük ve güvenli kalır.',
        'Build tools stay out of the final image, keeping it small and secure.',
        { kod: 'FROM node:20 AS derleme\nWORKDIR /app\nCOPY . .\nRUN npm ci && npm run build\n\nFROM nginx:alpine\nCOPY --from=derleme /app/dist /usr/share/nginx/html' })
    ], [
      S('docker build ne üretir?', 'What does docker build produce?',
        [['Bir imaj', 'An image'], ['Bir sanal makine', 'A virtual machine'], ['Bir veritabanı', 'A database']], 0,
        'Konteyner, imajdan docker run ile başlatılır.', 'A container is started from the image with docker run.'),
      S('Konteynerlerin temel faydası nedir?', 'What is the main benefit of containers?',
        [['Her ortamda aynı şekilde çalışmak', 'Running the same way everywhere'], ['Daha renkli arayüz', 'A more colourful UI'], ['İnternet gerektirmemek', 'Needing no internet']], 0,
        'Bağımlılıklar imajın içinde geldiği için ortam farkı kalmaz.', 'Dependencies ship inside the image so environments stop differing.'),
      S('Çok aşamalı derlemenin amacı nedir?', 'What is the point of a multi-stage build?',
        [['Son imajı küçük tutmak', 'Keeping the final image small'], ['Derlemeyi iki kez yapmak', 'Building twice'], ['Kodu gizlemek', 'Hiding the code']], 0,
        'Yalnızca çalışma için gereken dosyalar son aşamaya kopyalanır.', 'Only the files needed at runtime are copied into the last stage.')
    ]),
    M([
      K('Kubernetes neden var?', 'Why Kubernetes?',
        'Yüzlerce konteyneri elle yönetmek imkânsızdır. Kubernetes istenen durumu (ör. "3 kopya çalışsın") tanımlamanı sağlar ve bunu kendiliğinden korur; çöken pod yeniden başlatılır.',
        'Managing hundreds of containers by hand is impossible. Kubernetes lets you declare a desired state (e.g. "run 3 replicas") and keeps it that way; a crashed pod is restarted.'),
      K('Pod, Deployment, Service', 'Pod, Deployment, Service',
        'Pod en küçük çalışma birimidir. Deployment pod kopyalarını ve güncellemeleri yönetir; Service değişen pod\'lara sabit bir ağ adresi verir.',
        'A pod is the smallest unit of work. A Deployment manages pod replicas and rollouts, and a Service gives changing pods a stable network address.'),
      K('Örnek: ölçekleme', 'Example: scaling',
        'Tek komutla kopya sayısını artırıp pod\'ları listeliyoruz.',
        'One command raises the replica count, then we list the pods.',
        { kod: '$ kubectl scale deployment web --replicas=3\n$ kubectl get pods\nweb-7c9d-a1   1/1   Running\nweb-7c9d-b2   1/1   Running\nweb-7c9d-c3   1/1   Running' })
    ], [
      S('Kubernetes\'te en küçük çalışma birimi?', 'The smallest unit of work in Kubernetes?',
        ['Pod', 'Node', 'Cluster'], 0,
        'Pod bir veya birkaç konteyneri birlikte çalıştırır.', 'A pod runs one or more containers together.'),
      S('Bir pod çökerse ne olur?', 'What happens if a pod crashes?',
        [['Kubernetes istenen durumu korumak için yenisini başlatır', 'Kubernetes starts a new one to keep the desired state'], ['Tüm küme kapanır', 'The whole cluster stops'], ['Elle müdahale şarttır', 'Manual action is required']], 0,
        'Denetleyiciler gerçek durumu sürekli istenen durumla karşılaştırır.', 'Controllers constantly compare the actual state with the desired one.'),
      S('Pod\'lara sabit bir adres veren nesne?', 'Which object gives pods a stable address?',
        ['Service', 'ConfigMap', 'Secret'], 0,
        'Service, arkasındaki pod\'lar değişse de aynı adı ve IP\'yi sunar.', 'A Service keeps the same name and IP even when the pods behind it change.')
    ]),
    M([
      K('Altyapı kod olarak', 'Infrastructure as code',
        'Sunucuları, ağları ve veritabanlarını konsolda tıklayarak değil, sürüm kontrolündeki dosyalarla tanımlarsın. Böylece altyapı tekrarlanabilir ve incelenebilir olur.',
        'You define servers, networks and databases in version-controlled files instead of clicking in a console. Infrastructure becomes repeatable and reviewable.'),
      K('Terraform akışı', 'The Terraform workflow',
        'terraform plan neyin değişeceğini gösterir, terraform apply uygular. Durum (state) dosyası gerçek kaynaklarla kod arasındaki eşleşmeyi tutar.',
        'terraform plan shows what will change and terraform apply makes it so. The state file tracks the mapping between code and real resources.'),
      K('Örnek: bir depolama kovası', 'Example: a storage bucket',
        'Birkaç satırla sürümlemesi açık bir depolama alanı tanımlıyoruz.',
        'A few lines declare a storage bucket with versioning enabled.',
        { kod: 'resource "aws_s3_bucket" "yedek" {\n  bucket = "ferhat-yedekler"\n}\n\nresource "aws_s3_bucket_versioning" "yedek" {\n  bucket = aws_s3_bucket.yedek.id\n  versioning_configuration { status = "Enabled" }\n}' })
    ], [
      S('terraform plan ne yapar?', 'What does terraform plan do?',
        [['Yapılacak değişiklikleri gösterir', 'Shows the changes that would be made'], ['Her şeyi siler', 'Deletes everything'], ['Kodu derler', 'Compiles the code']], 0,
        'plan güvenli bir ön izlemedir; değişikliği apply yapar.', 'plan is a safe preview; apply makes the change.'),
      S('Altyapıyı kodla tanımlamanın faydası?', 'Benefit of defining infrastructure as code?',
        [['Tekrarlanabilir ve incelenebilir olması', 'It is repeatable and reviewable'], ['Daha pahalı olması', 'It costs more'], ['Belgeye hiç gerek kalmaması', 'No docs ever needed']], 0,
        'Aynı dosyalardan test ve canlı ortam birebir kurulabilir.', 'Test and production can be built identically from the same files.'),
      S('Terraform state dosyası neyi tutar?', 'What does the Terraform state file hold?',
        [['Kod ile gerçek kaynaklar arasındaki eşleşmeyi', 'The mapping between code and real resources'], ['Kullanıcı parolalarını', 'User passwords'], ['Web sitesi görsellerini', 'Website images']], 0,
        'Terraform neyin zaten var olduğunu state\'ten bilir.', 'Terraform knows what already exists from the state.')
    ]),
    M([
      K('CI/CD hattı', 'The CI/CD pipeline',
        'Kod her birleştirildiğinde test, derleme, imaj oluşturma ve dağıtım adımları otomatik çalışır. Küçük ve sık sürümler riski azaltır.',
        'Every merge automatically runs test, build, image and deploy steps. Small, frequent releases reduce risk.'),
      K('Gözlemlenebilirlik', 'Observability',
        'Metrikler (ne kadar?), günlükler (ne oldu?) ve izler (nerede yavaşladı?) sistemin içini görmeni sağlar. Prometheus ve Grafana yaygın bir ikilidir.',
        'Metrics (how much?), logs (what happened?) and traces (where did it slow down?) let you see inside the system. Prometheus and Grafana are a popular pair.'),
      K('Örnek: GitHub Actions', 'Example: GitHub Actions',
        'Her push\'ta testleri çalıştıran bir iş akışı.',
        'A workflow that runs the tests on every push.',
        { kod: 'on: push\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm test' })
    ], [
      S('"Nerede yavaşladı?" sorusunu en iyi hangisi yanıtlar?', 'Which best answers "where did it slow down?"',
        [['Dağıtık izler (traces)', 'Distributed traces'], ['Logo dosyası', 'The logo file'], ['README', 'README']], 0,
        'İzler bir isteğin servisler arasındaki yolculuğunu adım adım gösterir.', 'Traces show a request\'s journey across services step by step.'),
      S('Küçük ve sık sürümlerin faydası?', 'Benefit of small, frequent releases?',
        [['Her sürümün riski küçük olur', 'Each release carries less risk'], ['Test gerekmez', 'No tests needed'], ['Sunucu gerekmez', 'No servers needed']], 0,
        'Sorun çıkarsa hangi değişikliğin sebep olduğu hemen bulunur.', 'If something breaks, the culprit change is found quickly.'),
      S('Örnekteki iş akışı ne zaman tetiklenir?', 'When is the example workflow triggered?',
        [['Her push\'ta', 'On every push'], ['Her gece', 'Every night'], ['Hiçbir zaman', 'Never']], 0,
        'on: push satırı tetikleyiciyi tanımlar.', 'The on: push line defines the trigger.')
    ]),
    M([
      K('Bitirme: uçtan uca hat', 'Capstone: an end-to-end pipeline',
        'Bitirme projesinde bir uygulamayı konteynere koyar, Kubernetes\'e dağıtır ve izlersin. Her adım kodla tanımlanır ve otomatik çalışır.',
        'In the capstone you containerise an app, deploy it to Kubernetes and monitor it. Every step is defined in code and runs automatically.'),
      K('Laboratuvar: terminal', 'Lab: the terminal',
        'Sıradaki adımda bir terminal açılacak. Uygulamanın imajını derleyecek, konteyneri 8080 portunda çalıştıracak ve deployment\'ı 3 kopyaya ölçekleyeceksin.',
        'Next a terminal opens. You will build the app\'s image, run the container on port 8080 and scale the deployment to 3 replicas.',
        { ip: ['İpucu: takılırsan terminale help yaz.', 'Tip: if you get stuck, type help in the terminal.'] }),
      K('Geri alma planı', 'A rollback plan',
        'Her dağıtımın bir geri dönüş yolu olmalı. kubectl rollout undo bir önceki sürüme saniyeler içinde döner.',
        'Every deployment needs a way back. kubectl rollout undo returns to the previous version in seconds.')
    ], [
      S('Konteyneri 8080 portunda yayınlayan bayrak?', 'Which flag publishes a container on port 8080?',
        ['-p 8080:80', '-v 8080', '--name 8080'], 0,
        '-p ana makine portunu konteyner portuna bağlar.', '-p maps a host port to a container port.'),
      S('Deployment\'ı 3 kopyaya çıkaran komut?', 'Which command scales a deployment to 3 replicas?',
        ['kubectl scale deployment web --replicas=3', 'docker ps', 'terraform plan'], 0,
        'scale komutu istenen kopya sayısını günceller.', 'The scale command updates the desired replica count.'),
      S('Hatalı bir sürümden hızla dönmek için?', 'To quickly back out of a bad release?',
        ['kubectl rollout undo', 'docker build', 'git init'], 0,
        'rollout undo bir önceki sürüme döner.', 'rollout undo returns to the previous revision.')
    ])
  ];

  /* ================= FLUTTER ================= */
  FE.dersler['flutter-mobil'] = [
    M([
      K('Dart\'ın temelleri', 'Dart basics',
        'Dart, Flutter\'ın dilidir: tür güvenli, nesne yönelimli ve hızlı derlenir. var ile tür çıkarımı yapılır; final ve const değişmeyen değerler içindir.',
        'Dart is Flutter\'s language: type-safe, object-oriented and quick to compile. var infers types while final and const are for values that do not change.'),
      K('Null güvenliği ve asenkron yapı', 'Null safety and async',
        'String? türü boş (null) olabilir, String olamaz; derleyici null hatalarını uygulama çalışmadan yakalar. Future ve async/await ağ işlemlerini bekletmeden yazmayı sağlar.',
        'A String? may be null but a String may not; the compiler catches null errors before the app runs. Future and async/await let you write network code without blocking.'),
      K('Örnek: sınıf ve Future', 'Example: a class and a Future',
        'Bir kursu temsil eden sınıf ve bir saniye sonra dönen veri.',
        'A class representing a course and data returned after one second.',
        { kod: 'class Kurs {\n  final String ad;\n  final double puan;\n  const Kurs(this.ad, this.puan);\n}\n\nFuture<Kurs> getir() async {\n  await Future.delayed(Duration(seconds: 1));\n  return const Kurs("Flutter", 4.8);\n}' })
    ], [
      S('Hangisi null olabilir?', 'Which type can hold null?',
        ['String?', 'String', 'int'], 0,
        'Soru işareti türü null kabul eder hâle getirir.', 'The question mark makes the type nullable.'),
      S('final ile const farkı nedir?', 'What is the difference between final and const?',
        [['const derleme zamanında bilinir, final çalışma zamanında bir kez atanır', 'const is known at compile time, final is assigned once at runtime'], ['Fark yoktur', 'There is no difference'], ['final yeniden atanabilir', 'final can be reassigned']], 0,
        'İkisi de yeniden atanamaz; const daha erken sabitlenir.', 'Neither can be reassigned; const is fixed earlier.'),
      S('Future neyi temsil eder?', 'What does a Future represent?',
        [['İleride hazır olacak bir değeri', 'A value that will be ready later'], ['Geçmiş tarihleri', 'Past dates'], ['Bir widget\'ı', 'A widget']], 0,
        'await ile değer hazır olana kadar beklenir.', 'With await you wait until the value is ready.')
    ]),
    M([
      K('Her şey bir widget', 'Everything is a widget',
        'Flutter\'da düğme, yazı, boşluk ve hatta yerleşim bile birer widget\'tır. Widget\'lar iç içe geçerek bir ağaç oluşturur.',
        'In Flutter a button, a piece of text, padding and even layout are widgets. Widgets nest inside each other to form a tree.'),
      K('Yerleşim widget\'ları', 'Layout widgets',
        'Column dikey, Row yatay dizer; Expanded kalan alanı paylaştırır. Scaffold bir ekranın iskeletini (AppBar, gövde, alt menü) hazır sunar.',
        'Column stacks vertically and Row horizontally; Expanded shares the remaining space. Scaffold provides a screen\'s skeleton (AppBar, body, bottom bar).'),
      K('Örnek: basit ekran', 'Example: a simple screen',
        'Başlık çubuğu ve ortalanmış bir yazıdan oluşan ekran.',
        'A screen with an app bar and centred text.',
        { kod: 'Scaffold(\n  appBar: AppBar(title: Text("Kurslarım")),\n  body: Center(\n    child: Text("Hoş geldin!"),\n  ),\n)' })
    ], [
      S('Öğeleri dikey dizen widget?', 'Which widget stacks children vertically?',
        ['Column', 'Row', 'Stack'], 0,
        'Row yatay dizer, Stack üst üste koyar.', 'Row is horizontal and Stack layers children on top of each other.'),
      S('Bir ekranın AppBar\'lı iskeletini sunan widget?', 'Which widget provides a screen skeleton with an AppBar?',
        ['Scaffold', 'Container', 'Padding'], 0,
        'Scaffold Material tasarım ekranının temel yapısıdır.', 'Scaffold is the basic structure of a Material screen.'),
      S('Flutter arayüzü nasıl oluşur?', 'How is a Flutter UI built?',
        [['İç içe widget ağacıyla', 'As a tree of nested widgets'], ['HTML dosyalarıyla', 'With HTML files'], ['Sadece görsellerle', 'With images only']], 0,
        'Her widget çocuklarını içerir ve ağaç ekranı tarif eder.', 'Each widget contains children and the tree describes the screen.')
    ]),
    M([
      K('Stateless ve Stateful', 'Stateless and Stateful',
        'StatelessWidget yalnızca kendisine verilenle çizilir. StatefulWidget değişen bir durum tutar ve setState çağrıldığında yeniden çizilir.',
        'A StatelessWidget draws only from what it is given. A StatefulWidget holds changing state and redraws when setState is called.'),
      K('Durumu yukarı taşımak', 'Lifting state up',
        'Birden fazla ekranın paylaştığı durum (ör. sepet) Provider ya da Riverpod gibi bir çözümle ağacın üstünde tutulur. Böylece her ekran aynı veriyi dinler.',
        'State shared by several screens (e.g. a cart) is kept higher in the tree with a solution such as Provider or Riverpod, so every screen listens to the same data.'),
      K('Örnek: favori butonu', 'Example: a favourite button',
        'Kalbe basınca setState durumu değiştirir ve ikon güncellenir.',
        'Tapping the heart calls setState and the icon updates.',
        { kod: 'IconButton(\n  icon: Icon(favori ? Icons.favorite : Icons.favorite_border),\n  onPressed: () => setState(() => favori = !favori),\n)' })
    ], [
      S('setState ne yapar?', 'What does setState do?',
        [['Durumu günceller ve widget\'ı yeniden çizer', 'Updates state and redraws the widget'], ['Uygulamayı kapatır', 'Closes the app'], ['Veriyi buluta yükler', 'Uploads data to the cloud']], 0,
        'setState Flutter\'a "bu widget değişti" der.', 'setState tells Flutter "this widget changed".'),
      S('Birçok ekranın paylaştığı sepet durumu nerede tutulmalı?', 'Where should cart state shared by many screens live?',
        [['Ağacın üstünde, ör. Provider ile', 'High in the tree, e.g. with Provider'], ['Her ekranda ayrı bir kopya', 'A separate copy per screen'], ['Bir görsel dosyasında', 'In an image file']], 0,
        'Tek bir kaynak tutarsızlığı önler.', 'A single source of truth avoids inconsistencies.'),
      S('Hiç değişmeyen bir logo widget\'ı hangisi olmalı?', 'A logo widget that never changes should be…',
        ['StatelessWidget', 'StatefulWidget', 'FutureBuilder'], 0,
        'Değişen durumu yoksa Stateless yeterli ve daha hafiftir.', 'With no changing state, Stateless is enough and lighter.')
    ]),
    M([
      K('API\'den veri almak', 'Fetching data from an API',
        'http paketiyle istek atılır, gelen JSON model sınıflarına çevrilir. FutureBuilder veri gelene kadar yükleniyor göstergesi, gelince listeyi çizer.',
        'You send requests with the http package and convert the JSON into model classes. FutureBuilder shows a loading indicator until the data arrives, then draws the list.'),
      K('Yerel depolama', 'Local storage',
        'Küçük ayarlar için shared_preferences, çevrimdışı çalışan büyük veri için SQLite ya da Hive kullanılır. Böylece uygulama internetsizken de açılır.',
        'shared_preferences is for small settings and SQLite or Hive for larger offline data, so the app still opens without internet.'),
      K('Örnek: FutureBuilder', 'Example: FutureBuilder',
        'Bekleme ve veri durumlarını tek yerde ele alıyoruz.',
        'Loading and data states are handled in one place.',
        { kod: 'FutureBuilder<List<Kurs>>(\n  future: kurslariGetir(),\n  builder: (context, snap) {\n    if (!snap.hasData) return CircularProgressIndicator();\n    return ListView(children: snap.data!.map(KursKarti.new).toList());\n  },\n)' })
    ], [
      S('Veri gelene kadar yükleniyor göstergesi göstermek için?', 'To show a spinner until data arrives?',
        ['FutureBuilder', 'Padding', 'Divider'], 0,
        'FutureBuilder Future\'ın durumuna göre farklı widget çizer.', 'FutureBuilder draws different widgets depending on the Future\'s state.'),
      S('Tema tercihi gibi küçük bir ayarı saklamak için en uygunu?', 'Best place to store a small setting like theme choice?',
        ['shared_preferences', 'SQLite', ['Her seferinde sunucuya sormak', 'Asking the server every time']], 0,
        'Anahtar-değer ayarları için hafif ve hızlıdır.', 'It is light and fast for key-value settings.'),
      S('API\'den gelen JSON genellikle neye çevrilir?', 'What is API JSON usually converted into?',
        [['Model sınıflarına', 'Model classes'], ['Görsellere', 'Images'], ['Ses dosyalarına', 'Audio files']], 0,
        'Tür güvenli model sınıfları hataları derleme anında yakalar.', 'Type-safe model classes catch mistakes at compile time.')
    ]),
    M([
      K('Mağazaya hazırlık', 'Getting store-ready',
        'Uygulama simgesi, açılış ekranı, sürüm numarası ve gizlilik politikası yayından önce hazır olmalıdır. flutter build appbundle Android, flutter build ipa iOS paketi üretir.',
        'The app icon, splash screen, version number and privacy policy must be ready before launch. flutter build appbundle produces the Android package and flutter build ipa the iOS one.'),
      K('Test ve beta', 'Testing and beta',
        'Widget testleri arayüzü, entegrasyon testleri akışları sınar. TestFlight ve Play Console kapalı testleriyle uygulama gerçek kullanıcılarda denenir.',
        'Widget tests check the UI and integration tests check flows. TestFlight and Play Console closed testing let real users try the app.'),
      K('Örnek: widget testi', 'Example: a widget test',
        'Butona basınca sayacın arttığını doğruluyoruz.',
        'We check that tapping the button increments the counter.',
        { kod: 'testWidgets("sayaç artar", (tester) async {\n  await tester.pumpWidget(const Uygulama());\n  await tester.tap(find.byIcon(Icons.add));\n  await tester.pump();\n  expect(find.text("1"), findsOneWidget);\n});' })
    ], [
      S('Android için yayın paketi üreten komut?', 'Which command builds the Android release package?',
        ['flutter build appbundle', 'flutter doctor', 'flutter clean'], 0,
        'Google Play AAB biçimini ister.', 'Google Play expects the AAB format.'),
      S('Uygulamayı yayından önce gerçek kullanıcılarla denemek için?', 'To try the app with real users before launch?',
        [['TestFlight / kapalı test', 'TestFlight / closed testing'], ['Hemen herkese yayınlamak', 'Releasing to everyone at once'], ['Hiç test etmemek', 'Never testing']], 0,
        'Beta geri bildirimi sorunları mağaza yorumlarından önce yakalar.', 'Beta feedback catches problems before store reviews do.'),
      S('tester.pump() ne yapar?', 'What does tester.pump() do?',
        [['Yeni bir kare çizer', 'Renders a new frame'], ['Uygulamayı siler', 'Deletes the app'], ['İnterneti açar', 'Turns on the internet']], 0,
        'Durum değişikliğinin ekrana yansıması için bir kare ilerletilir.', 'A frame is advanced so the state change shows up on screen.')
    ]),
    M([
      K('Bitirme: kendi uygulaman', 'Capstone: your own app',
        'Bitirme projesinde API\'den veri çeken, durumu yöneten ve çevrimdışı çalışan bir uygulama geliştirirsin. Önce ekran akışını kâğıda çiz.',
        'In the capstone you build an app that fetches data from an API, manages state and works offline. Sketch the screen flow on paper first.'),
      K('Laboratuvar: widget düzenleyici', 'Lab: widget editor',
        'Sıradaki adımda bir telefon önizlemesi ve Dart kodu göreceksin. Başlık çubuğuna ad verecek, bir ElevatedButton ekleyecek ve tema rengini değiştireceksin.',
        'Next you will see a phone preview and Dart code. You will give the app bar a title, add an ElevatedButton and change the theme colour.',
        { ip: ['İpucu: seçimlerin hem koda hem telefona anında yansır.', 'Tip: your choices update both the code and the phone instantly.'] }),
      K('Kullanılabilirlik kontrolü', 'Usability check',
        'Dokunma hedefleri en az 48 dp olmalı, metinler sistem yazı boyutuyla büyüyebilmeli ve ekran okuyucu için anlamlı etiketler bulunmalıdır.',
        'Touch targets should be at least 48 dp, text should scale with the system font size and screen readers need meaningful labels.')
    ], [
      S('Ekrana bir eylem butonu eklemek için hangi widget kullanılır?', 'Which widget adds an action button to the screen?',
        ['ElevatedButton', 'Divider', 'SizedBox'], 0,
        'ElevatedButton gölgeli, dokunulabilir bir Material butonudur.', 'ElevatedButton is a raised, tappable Material button.'),
      S('Tema rengi nerede tanımlanır?', 'Where is the theme colour defined?',
        [['MaterialApp\'in theme özelliğinde', 'In MaterialApp\'s theme property'], ['Her Text widget\'ında ayrı ayrı', 'Separately in every Text widget'], ['pubspec.yaml\'da', 'In pubspec.yaml']], 0,
        'ThemeData tüm uygulamaya tutarlı renk verir.', 'ThemeData gives the whole app consistent colours.'),
      S('Önerilen en küçük dokunma hedefi?', 'Recommended minimum touch target?',
        ['48 dp', '12 dp', '200 dp'], 0,
        'Material yönergeleri 48 × 48 dp önerir.', 'Material guidelines recommend 48 × 48 dp.')
    ])
  ];
})();

/* ---------- Oyun (Unity), Veritabanı & SQL, UI/UX ---------- */
(function () {
  'use strict';
  var FE = window.FE;
  function K(bt, be, mt, me, ek) { var k = { b: [bt, be], m: [mt, me] }; if (ek && ek.kod) k.kod = ek.kod; if (ek && ek.ip) k.ip = ek.ip; return k; }
  function S(st, se, c, d, at, ae) { return { s: [st, se], c: c, d: d, a: [at, ae] }; }
  function M(kartlar, quiz) { return { kartlar: kartlar, quiz: quiz }; }

  /* ================= OYUN GELİŞTİRME (UNITY) ================= */
  FE.dersler['oyun-unity'] = [
    M([
      K('C# ile tanışma', 'Meeting C#',
        'Unity\'de oyun mantığı C# ile yazılır. Değişkenler türleriyle tanımlanır (int, float, bool, string) ve kod sınıflar içinde düzenlenir.',
        'In Unity, game logic is written in C#. Variables are declared with types (int, float, bool, string) and code is organised into classes.'),
      K('Sınıflar ve nesneler', 'Classes and objects',
        'Bir sınıf kalıptır, nesne o kalıptan üretilen örnektir. Oyundaki her düşman aynı Dusman sınıfından türeyen ayrı bir nesne olabilir.',
        'A class is a template and an object is an instance made from it. Every enemy in a game can be a separate object of the same Enemy class.'),
      K('Örnek: can sistemi', 'Example: a health system',
        'Hasar alınca can azalır, sıfıra inince karakter yenilir.',
        'Taking damage lowers health and the character is defeated at zero.',
        { kod: 'public class Karakter {\n    public int can = 100;\n\n    public void HasarAl(int miktar) {\n        can -= miktar;\n        if (can <= 0) Debug.Log("Yenildin!");\n    }\n}' })
    ], [
      S('Ondalıklı bir hız değeri için hangi tür uygundur?', 'Which type suits a decimal speed value?',
        ['float', 'bool', 'string'], 0,
        'float ondalıklı sayıları tutar; Unity\'de konum ve hız için yaygındır.', 'float holds decimal numbers and is common for position and speed in Unity.'),
      S('Sınıf ile nesne arasındaki ilişki nedir?', 'How do a class and an object relate?',
        [['Nesne, sınıftan üretilen bir örnektir', 'An object is an instance made from a class'], ['İkisi aynı şeydir', 'They are the same thing'], ['Sınıf nesneden üretilir', 'A class is made from an object']], 0,
        'Sınıf kalıp, nesne o kalıptan çıkan somut örnektir.', 'The class is the template; the object is a concrete instance of it.'),
      S('HasarAl(30) iki kez çağrılırsa can kaç olur?', 'If HasarAl(30) is called twice, what is the health?',
        ['40', '70', '0'], 0,
        '100 − 30 − 30 = 40.', '100 − 30 − 30 = 40.')
    ]),
    M([
      K('Sahne ve GameObject', 'Scenes and GameObjects',
        'Unity\'de her şey bir GameObject\'tir: karakter, kamera, ışık. Bir GameObject\'in ne yaptığını ona eklenen bileşenler (component) belirler.',
        'In Unity everything is a GameObject: the character, the camera, the lights. What a GameObject does is decided by the components attached to it.'),
      K('Prefab ve Update döngüsü', 'Prefabs and the Update loop',
        'Prefab, tekrar kullanılabilir hazır bir nesne şablonudur. MonoBehaviour betiklerindeki Update() her karede bir kez çalışır; girişler ve hareket burada okunur.',
        'A prefab is a reusable object template. Update() in a MonoBehaviour script runs once per frame, and input and movement are read there.'),
      K('Örnek: karakteri yürütmek', 'Example: making the character walk',
        'Time.deltaTime sayesinde hareket, kare hızından bağımsız olur.',
        'Thanks to Time.deltaTime, movement is independent of the frame rate.',
        { kod: 'void Update() {\n    float x = Input.GetAxis("Horizontal");\n    transform.Translate(x * hiz * Time.deltaTime, 0, 0);\n}' })
    ], [
      S('Update() ne sıklıkla çalışır?', 'How often does Update() run?',
        [['Her karede bir kez', 'Once per frame'], ['Saniyede bir', 'Once per second'], ['Oyun başında bir kez', 'Once at game start']], 0,
        'Saniyede 60 kare varsa Update de 60 kez çalışır.', 'At 60 frames per second, Update runs 60 times.'),
      S('Time.deltaTime ile çarpmanın amacı nedir?', 'Why multiply by Time.deltaTime?',
        [['Hareketi kare hızından bağımsız yapmak', 'To make movement frame-rate independent'], ['Oyunu durdurmak', 'To pause the game'], ['Rengi değiştirmek', 'To change the colour']], 0,
        'Hızlı ve yavaş bilgisayarlarda karakter aynı hızla ilerler.', 'The character moves at the same speed on fast and slow computers.'),
      S('Aynı düşmanı sahnede çok kez kullanmak için ne kullanılır?', 'What lets you reuse the same enemy many times?',
        ['Prefab', 'Shader', 'Skybox'], 0,
        'Prefab\'da yapılan değişiklik tüm kopyalara yansır.', 'A change to the prefab applies to all its copies.')
    ]),
    M([
      K('Fizik motoru', 'The physics engine',
        'Rigidbody bileşeni nesneye kütle ve yerçekimi verir; Collider çarpışma şeklini belirler. Fizik hesapları sabit aralıklı FixedUpdate() içinde yapılır.',
        'A Rigidbody gives an object mass and gravity and a Collider defines its collision shape. Physics code goes in FixedUpdate(), which runs at fixed intervals.'),
      K('Zıplama ve oyun hissi', 'Jumping and game feel',
        'İyi bir zıplama; doğru yerçekimi, zıplama gücü ve kısa bir "coyote time" toleransıyla hissedilir. Küçük ayarlar oyunun keyfini büyük ölçüde değiştirir.',
        'A good jump comes from the right gravity, jump force and a short "coyote time" grace period. Small tweaks change how fun the game feels.'),
      K('Örnek: zıplama kuvveti', 'Example: a jump force',
        'Yerdeyken Space tuşuna basılırsa yukarı anlık bir kuvvet uygulanır.',
        'When Space is pressed on the ground, an instant upward force is applied.',
        { kod: 'void Update() {\n    if (Input.GetKeyDown(KeyCode.Space) && yerde) {\n        rb.AddForce(Vector2.up * ziplamaGucu, ForceMode2D.Impulse);\n    }\n}' })
    ], [
      S('Nesneye kütle ve yerçekimi veren bileşen?', 'Which component gives an object mass and gravity?',
        ['Rigidbody', 'Collider', 'Camera'], 0,
        'Collider yalnızca şekli belirler; fiziksel davranışı Rigidbody sağlar.', 'A Collider only defines shape; physical behaviour comes from the Rigidbody.'),
      S('Yerçekimi azaltılırsa karakter ne yapar?', 'If gravity is reduced, what does the character do?',
        [['Daha yükseğe ve uzun süre zıplar', 'Jumps higher and stays up longer'], ['Hiç zıplayamaz', 'Cannot jump at all'], ['Daha hızlı düşer', 'Falls faster']], 0,
        'Aşağı çeken kuvvet azaldığı için aynı itiş daha yükseğe taşır.', 'With less pull downward, the same push carries it higher.'),
      S('Fizik kodu en doğru nerede çalışır?', 'Where should physics code run?',
        ['FixedUpdate()', 'Start()', 'OnDestroy()'], 0,
        'FixedUpdate sabit adımlarla çalışır ve fizik motoruyla eşzamanlıdır.', 'FixedUpdate runs in fixed steps in sync with the physics engine.')
    ]),
    M([
      K('Sonlu durum makineleri', 'Finite state machines',
        'Basit bir düşman yapay zekâsı durumlarla kurulur: Devriye → Kovala → Saldır. Her durumun kendi davranışı ve diğerine geçiş koşulu vardır.',
        'Simple enemy AI is built from states: Patrol → Chase → Attack. Each state has its own behaviour and a condition for moving to the next.'),
      K('Yol bulma', 'Pathfinding',
        'A* algoritması engellerin etrafından en kısa yolu bulur. Unity\'de NavMesh yürünebilir alanı hesaplar ve NavMeshAgent bu alanda hedefe gider.',
        'The A* algorithm finds the shortest path around obstacles. In Unity, a NavMesh calculates walkable space and a NavMeshAgent travels across it to a target.'),
      K('Örnek: durum geçişi', 'Example: a state transition',
        'Oyuncu yaklaşınca düşman devriyeyi bırakıp kovalamaya başlar.',
        'When the player gets close, the enemy stops patrolling and starts chasing.',
        { kod: 'if (durum == Durum.Devriye && mesafe < 8f)\n    durum = Durum.Kovala;\nelse if (durum == Durum.Kovala && mesafe < 1.5f)\n    durum = Durum.Saldir;' })
    ], [
      S('A* algoritması ne bulur?', 'What does the A* algorithm find?',
        [['Engellerin etrafından en kısa yolu', 'The shortest path around obstacles'], ['En parlak rengi', 'The brightest colour'], ['Rastgele bir nokta', 'A random point']], 0,
        'A* tahmini kalan mesafeyle aramayı hedefe yönlendirir.', 'A* uses an estimate of the remaining distance to steer the search.'),
      S('Mesafe 5 iken Devriye durumundaki düşman ne yapar?', 'With distance 5, what does a patrolling enemy do?',
        [['Kovalamaya başlar', 'Starts chasing'], ['Saldırır', 'Attacks'], ['Devriyeye devam eder', 'Keeps patrolling']], 0,
        '5 < 8 olduğu için Kovala durumuna geçer.', '5 < 8, so it switches to Chase.'),
      S('Unity\'de yürünebilir alanı ne hesaplar?', 'What calculates walkable space in Unity?',
        ['NavMesh', 'Animator', 'AudioSource'], 0,
        'NavMesh bake edildikten sonra ajanlar bu alanda yol bulur.', 'After the NavMesh is baked, agents find paths across it.')
    ]),
    M([
      K('Ağ üzerinden oyun', 'Playing over the network',
        'Çok oyunculu oyunlarda bir sunucu (ya da host) oyunun gerçek durumunu tutar. İstemciler girişlerini gönderir, sunucu sonucu herkese dağıtır.',
        'In multiplayer games a server (or host) keeps the authoritative game state. Clients send their inputs and the server shares the result with everyone.'),
      K('Gecikmeyle başa çıkmak', 'Dealing with latency',
        'Ağ gecikmesi hareketi titretir. İstemci tarafı tahmin ve ara değerleme (interpolation) karakterlerin akıcı görünmesini sağlar.',
        'Network latency makes movement jittery. Client-side prediction and interpolation keep characters looking smooth.'),
      K('Örnek: sunucuya komut', 'Example: a server command',
        'Netcode for GameObjects ile istemci, sunucudan zıplama ister.',
        'With Netcode for GameObjects the client asks the server to jump.',
        { kod: '[ServerRpc]\nvoid ZiplaServerRpc() {\n    // Sunucu kontrol eder ve herkese uygular\n    if (yerde) rb.AddForce(Vector2.up * 7f, ForceMode2D.Impulse);\n}' })
    ], [
      S('Hile yapılmasını zorlaştırmak için oyunun gerçek durumunu kim tutmalı?', 'Who should hold the true game state to make cheating harder?',
        [['Sunucu', 'The server'], ['Her istemci kendisi', 'Each client on its own'], ['Hiç kimse', 'No one']], 0,
        'Yetkili sunucu, istemciden gelen geçersiz hareketleri reddedebilir.', 'An authoritative server can reject invalid moves from clients.'),
      S('Ara değerleme (interpolation) ne işe yarar?', 'What does interpolation do?',
        [['Konumlar arasında yumuşak geçiş sağlar', 'Smooths movement between positions'], ['Gecikmeyi sıfırlar', 'Removes latency entirely'], ['Grafikleri büyütür', 'Enlarges graphics']], 0,
        'Gelen iki konum arasını doldurarak titremeyi gizler.', 'It fills in between received positions to hide jitter.'),
      S('ServerRpc nerede çalışır?', 'Where does a ServerRpc run?',
        [['Sunucuda', 'On the server'], ['Sadece istemcide', 'Only on the client'], ['Tarayıcıda', 'In the browser']], 0,
        'İstemci çağırır, kod sunucuda yürütülür.', 'The client calls it and the code executes on the server.')
    ]),
    M([
      K('Bitirme: oyun döngüsü', 'Capstone: the game loop',
        'Her oyunun çekirdeğinde bir döngü vardır: hedef, engel, ödül. Bitirme projesinde bu döngüyü küçük ama eksiksiz bir seviyeyle kurarsın.',
        'Every game has a core loop: goal, obstacle, reward. In the capstone you build that loop as a small but complete level.'),
      K('Laboratuvar: platform oyunu', 'Lab: a platformer',
        'Sıradaki adımda oynanabilir bir mini seviye açılacak. ← → ile yürü, Space ile zıpla. Bayrağa ulaş, parayı topla, sonra yerçekimini ayarlayıp yüksek platforma çık.',
        'Next a playable mini level opens. Walk with ← → and jump with Space. Reach the flag, collect the coin, then tweak gravity to reach the high platform.',
        { ip: ['İpucu: oyun alanına tıklayınca klavye odağı oyuna geçer. Dokunmatik ekranda butonları kullan.', 'Tip: click the game area to give it keyboard focus. On touch screens use the buttons.'] }),
      K('Oyun testi', 'Playtesting',
        'Başkalarına oynatıp nerede takıldıklarını izlemek en değerli geri bildirimdir. Zorluk eğrisi yavaş yükselmeli, ilk dakika öğretici olmalıdır.',
        'Watching others play and seeing where they get stuck is the most valuable feedback. Difficulty should rise slowly and the first minute should teach.')
    ], [
      S('Bir oyunun çekirdek döngüsü neyi tanımlar?', 'What does a game\'s core loop describe?',
        [['Oyuncunun sürekli tekrarladığı hedef-engel-ödül akışını', 'The goal-obstacle-reward cycle players repeat'], ['Kodun derlenme sırasını', 'The order code compiles in'], ['Menü renklerini', 'Menu colours']], 0,
        'Döngü keyifliyse oyuncu oynamaya devam eder.', 'If the loop is fun, players keep playing.'),
      S('Laboratuvarda yüksek platforma çıkmak için ne değiştirdin?', 'What did you change in the lab to reach the high platform?',
        [['Yerçekimini azalttım ya da zıplamayı artırdım', 'Lowered gravity or raised jump force'], ['Ekran rengini', 'The screen colour'], ['Hiçbir şeyi', 'Nothing']], 0,
        'Fizik parametreleri zıplama yüksekliğini doğrudan belirler.', 'Physics parameters directly determine jump height.'),
      S('Oyun testinde en değerli bilgi nedir?', 'What is the most valuable playtest insight?',
        [['Oyuncuların nerede takıldığı', 'Where players get stuck'], ['Kaç satır kod yazıldığı', 'How many lines of code were written'], ['Dosya boyutu', 'File size']], 0,
        'Takılma noktaları tasarımın nerede açıklanması gerektiğini gösterir.', 'Sticking points show where the design needs to explain itself better.')
    ])
  ];

  /* ================= VERİTABANI & SQL ================= */
  FE.dersler['veritabani-sql'] = [
    M([
      K('Tablolar ve anahtarlar', 'Tables and keys',
        'İlişkisel veritabanında veriler satır ve sütunlu tablolarda durur. Birincil anahtar her satırı tekil olarak tanımlar; yabancı anahtar başka bir tablodaki satıra işaret eder.',
        'In a relational database, data lives in tables with rows and columns. A primary key uniquely identifies each row and a foreign key points to a row in another table.'),
      K('İlişki türleri', 'Relationship types',
        'Bir öğrencinin bir kimlik kartı vardır (bire bir), bir kampüste çok öğrenci vardır (bire çok), öğrenciler çok kursa kaydolur (çoka çok). Çoka çok ilişki ara tabloyla kurulur.',
        'A student has one ID card (one-to-one), a campus has many students (one-to-many) and students enrol in many courses (many-to-many). Many-to-many needs a junction table.'),
      K('Örnek: kayıt tablosu', 'Example: an enrolment table',
        'kayitlar tablosu öğrencileri kurslara bağlayan ara tablodur.',
        'The kayitlar table is the junction linking students to courses.',
        { kod: 'CREATE TABLE kayitlar (\n  ogrenci_id INT REFERENCES ogrenciler(id),\n  kurs_id    INT REFERENCES kurslar(id),\n  PRIMARY KEY (ogrenci_id, kurs_id)\n);' })
    ], [
      S('Her satırı tekil olarak tanımlayan sütun?', 'Which column uniquely identifies each row?',
        [['Birincil anahtar', 'Primary key'], ['Yabancı anahtar', 'Foreign key'], ['İndeks adı', 'Index name']], 0,
        'Birincil anahtar boş olamaz ve tekrar edemez.', 'A primary key cannot be null or repeat.'),
      S('Öğrenciler ve kurslar arasındaki ilişki türü?', 'What is the relationship between students and courses?',
        [['Çoka çok', 'Many-to-many'], ['Bire bir', 'One-to-one'], ['İlişki yok', 'No relationship']], 0,
        'Bir öğrenci çok kurs, bir kurs çok öğrenci içerir.', 'A student takes many courses and a course has many students.'),
      S('Çoka çok ilişki nasıl kurulur?', 'How is a many-to-many relationship modelled?',
        [['Ara (bağlantı) tablosuyla', 'With a junction table'], ['Tek bir sütunla', 'With a single column'], ['Kurulamaz', 'It cannot be']], 0,
        'Ara tablo her iki tarafın yabancı anahtarlarını tutar.', 'The junction table holds foreign keys to both sides.')
    ]),
    M([
      K('SELECT ve WHERE', 'SELECT and WHERE',
        'SELECT hangi sütunların, FROM hangi tablonun, WHERE hangi satırların geleceğini belirler. AND ve OR ile koşullar birleştirilir.',
        'SELECT chooses the columns, FROM the table and WHERE the rows. Conditions are combined with AND and OR.'),
      K('Sıralama, sınır, toplama', 'Sorting, limiting, aggregating',
        'ORDER BY sıralar (DESC azalan), LIMIT ilk n satırı alır. COUNT, SUM, AVG gibi toplama fonksiyonları GROUP BY ile gruplara uygulanır.',
        'ORDER BY sorts (DESC for descending) and LIMIT takes the first n rows. Aggregates such as COUNT, SUM and AVG apply to groups with GROUP BY.'),
      K('Örnek: en başarılı üç öğrenci', 'Example: the top three students',
        'Berlin kampüsündeki öğrencileri puana göre sıralayıp ilk üçü alıyoruz.',
        'We sort Berlin students by score and take the top three.',
        { kod: 'SELECT ad, puan\nFROM ogrenciler\nWHERE sehir = \'Berlin\'\nORDER BY puan DESC\nLIMIT 3;' })
    ], [
      S('Satırları filtreleyen ifade hangisi?', 'Which clause filters rows?',
        ['WHERE', 'ORDER BY', 'LIMIT'], 0,
        'WHERE koşulu sağlamayan satırları dışarıda bırakır.', 'WHERE leaves out rows that do not meet the condition.'),
      S('ORDER BY puan DESC ne yapar?', 'What does ORDER BY puan DESC do?',
        [['Puana göre büyükten küçüğe sıralar', 'Sorts by score from high to low'], ['Puanı siler', 'Deletes the score'], ['Küçükten büyüğe sıralar', 'Sorts from low to high']], 0,
        'DESC azalan, ASC (varsayılan) artan sıradır.', 'DESC is descending and ASC (the default) ascending.'),
      S('Tablodaki satır sayısını veren fonksiyon?', 'Which function returns the number of rows?',
        ['COUNT(*)', 'SUM(*)', 'MAX(*)'], 0,
        'COUNT(*) koşulu sağlayan tüm satırları sayar.', 'COUNT(*) counts every row that matches.')
    ]),
    M([
      K('Tekrardan kaçınmak', 'Avoiding duplication',
        'Aynı bilgi birçok yerde saklanırsa güncellemeler tutarsızlığa yol açar. Normalizasyon veriyi tekrarsız tablolara bölerek bu riski ortadan kaldırır.',
        'If the same fact is stored in many places, updates lead to inconsistencies. Normalisation removes that risk by splitting data into tables without duplication.'),
      K('1NF, 2NF, 3NF', '1NF, 2NF, 3NF',
        '1NF\'de her hücre tek değer tutar. 2NF\'de her sütun anahtarın tamamına bağlıdır. 3NF\'de anahtar olmayan sütunlar birbirine bağlı değildir.',
        'In 1NF every cell holds a single value. In 2NF every column depends on the whole key. In 3NF non-key columns do not depend on each other.'),
      K('Örnek: kampüs bilgisini ayırmak', 'Example: separating campus data',
        'Kampüs adresi her öğrenci satırında tekrar ediyorsa ayrı bir tabloya taşınır.',
        'If the campus address repeats on every student row, it moves to its own table.',
        { kod: '-- Önce: ogrenciler(id, ad, kampus, kampus_adresi)\n-- Sonra:\nogrenciler(id, ad, kampus_id)\nkampusler(id, ad, adres)' })
    ], [
      S('Normalizasyonun temel amacı nedir?', 'What is the main goal of normalisation?',
        [['Veri tekrarını ve tutarsızlığı azaltmak', 'Reducing duplication and inconsistency'], ['Tabloları renklendirmek', 'Colouring tables'], ['Sorguları yavaşlatmak', 'Slowing queries down']], 0,
        'Her bilgi tek yerde durunca güncelleme de tek yerde yapılır.', 'When each fact lives in one place, updates happen in one place.'),
      S('Bir hücrede "Python, SQL, Java" gibi liste tutmak hangi kuralı bozar?', 'Storing "Python, SQL, Java" in one cell breaks which rule?',
        ['1NF', '3NF', ['Hiçbirini', 'None']], 0,
        '1NF her hücrede tek ve bölünmez değer ister.', '1NF requires a single atomic value per cell.'),
      S('Kampüs adresi her öğrenci satırında tekrar ediyorsa ne yapılır?', 'If the campus address repeats on every student row, what do you do?',
        [['Kampüsleri ayrı bir tabloya taşı', 'Move campuses to a separate table'], ['Adresi kısalt', 'Shorten the address'], ['Bir şey yapma', 'Do nothing']], 0,
        'Öğrenci satırı yalnızca kampus_id tutar.', 'The student row then only keeps kampus_id.')
    ]),
    M([
      K('İndeksler', 'Indexes',
        'İndeks, kitabın sonundaki dizin gibidir: tüm tabloyu taramadan aranan satırı bulur. WHERE ve JOIN\'de sık kullanılan sütunlar indekslenir.',
        'An index is like the index at the back of a book: it finds rows without scanning the whole table. Columns used often in WHERE and JOIN get indexed.'),
      K('Sorgu planı', 'Query plans',
        'EXPLAIN komutu veritabanının sorguyu nasıl çalıştıracağını gösterir. "Seq Scan" tüm tabloyu tarar; "Index Scan" indeks kullanır.',
        'EXPLAIN shows how the database will run a query. "Seq Scan" reads the whole table and "Index Scan" uses an index.'),
      K('Örnek: indeks eklemek', 'Example: adding an index',
        'E-postayla arama sık yapılıyorsa o sütuna indeks ekleriz.',
        'If lookups by email are frequent, we index that column.',
        { kod: 'CREATE INDEX idx_ogrenci_eposta ON ogrenciler(eposta);\n\nEXPLAIN SELECT * FROM ogrenciler WHERE eposta = \'ece@ornek.com\';\n-- Index Scan using idx_ogrenci_eposta' })
    ], [
      S('İndeksin faydası nedir?', 'What is the benefit of an index?',
        [['Aramaları hızlandırır', 'Speeds up lookups'], ['Disk alanını sıfırlar', 'Uses no disk space'], ['Veriyi şifreler', 'Encrypts data']], 0,
        'İndeks okuma hızlandırır ama yazmayı biraz yavaşlatır ve yer kaplar.', 'Indexes speed reads but slow writes a little and take space.'),
      S('Sorgunun nasıl çalışacağını gösteren komut?', 'Which command shows how a query will run?',
        ['EXPLAIN', 'DROP', 'GRANT'], 0,
        'EXPLAIN ANALYZE gerçek süreleri de gösterir.', 'EXPLAIN ANALYZE also shows actual timings.'),
      S('"Seq Scan" ne anlama gelir?', 'What does "Seq Scan" mean?',
        [['Tablonun tamamı taranıyor', 'The whole table is scanned'], ['İndeks kullanılıyor', 'An index is used'], ['Sorgu hatalı', 'The query is wrong']], 0,
        'Büyük tablolarda sık görülen Seq Scan bir indeks ihtiyacına işaret edebilir.', 'Frequent Seq Scans on large tables may signal a missing index.')
    ]),
    M([
      K('NoSQL türleri', 'Kinds of NoSQL',
        'Belge veritabanları (MongoDB) JSON benzeri kayıtlar, anahtar-değer depoları (Redis) hızlı önbellek, grafik veritabanları (Neo4j) ilişki ağları için uygundur.',
        'Document databases (MongoDB) store JSON-like records, key-value stores (Redis) make fast caches and graph databases (Neo4j) suit networks of relationships.'),
      K('Ne zaman hangisi?', 'When to use which?',
        'Tutarlılık ve karmaşık ilişkiler önemliyse SQL; esnek şema, çok büyük ölçek veya önbellek gerekiyorsa NoSQL tercih edilir. Çoğu sistem ikisini birlikte kullanır.',
        'Choose SQL when consistency and complex relations matter, NoSQL when you need a flexible schema, huge scale or a cache. Many systems use both.'),
      K('Örnek: MongoDB sorgusu', 'Example: a MongoDB query',
        'Puanı 90\'dan yüksek Berlinli öğrenciler.',
        'Berlin students scoring above 90.',
        { kod: 'db.ogrenciler.find(\n  { sehir: "Berlin", puan: { $gt: 90 } },\n  { ad: 1, puan: 1 }\n)' })
    ], [
      S('Hızlı önbellek için en uygun veritabanı türü?', 'Best database type for a fast cache?',
        [['Anahtar-değer (Redis)', 'Key-value (Redis)'], ['Grafik (Neo4j)', 'Graph (Neo4j)'], ['Elektronik tablo', 'Spreadsheet']], 0,
        'Redis veriyi bellekte tutar ve milisaniyenin altında yanıt verir.', 'Redis keeps data in memory and answers in under a millisecond.'),
      S('$gt ne anlama gelir?', 'What does $gt mean?',
        [['Büyüktür', 'Greater than'], ['Eşittir', 'Equals'], ['Küçüktür', 'Less than']], 0,
        '$gt "greater than", $lt "less than" demektir.', '$gt means "greater than" and $lt "less than".'),
      S('Banka hesap hareketleri için genellikle hangisi seçilir?', 'What is usually chosen for bank transactions?',
        [['İlişkisel (SQL) veritabanı', 'A relational (SQL) database'], ['Önbellek', 'A cache'], ['Metin dosyası', 'A text file']], 0,
        'ACID işlemleri para gibi tutarlılık gerektiren verilerde kritiktir.', 'ACID transactions are critical for data like money that must stay consistent.')
    ]),
    M([
      K('Bitirme: şemadan rapora', 'Capstone: from schema to report',
        'Bitirme projesinde bir okul için şema tasarlar, örnek veri yükler ve yönetimin sorularını yanıtlayan sorgular yazarsın.',
        'In the capstone you design a schema for a school, load sample data and write queries that answer management\'s questions.'),
      K('Laboratuvar: SQL konsolu', 'Lab: SQL console',
        'Sıradaki adımda ogrenciler tablosu üzerinde gerçek sorgular çalıştıracaksın: Berlinlileri listele, en yüksek puanlı üç kişiyi bul ve toplam öğrenci sayısını hesapla.',
        'Next you will run real queries on the ogrenciler table: list Berlin students, find the top three scorers and count all students.',
        { ip: ['İpucu: metin değerleri tek tırnak içinde yazılır: \'Berlin\'.', 'Tip: text values go in single quotes: \'Berlin\'.'] }),
      K('Sorgu kalitesi', 'Query quality',
        'Yalnızca gereken sütunları seçmek, anlamlı takma adlar (AS) kullanmak ve sorguları okunur biçimde satırlara bölmek iyi alışkanlıklardır.',
        'Selecting only the columns you need, using meaningful aliases (AS) and splitting queries into readable lines are good habits.')
    ], [
      S('Laboratuvarda "Berlinli öğrenciler" için hangi koşul gerekir?', 'Which condition lists "Berlin students" in the lab?',
        ['WHERE sehir = \'Berlin\'', 'ORDER BY sehir', 'LIMIT \'Berlin\''], 0,
        'Filtreleme WHERE ile yapılır; metin tek tırnak içindedir.', 'Filtering uses WHERE and text goes in single quotes.'),
      S('Neden SELECT * yerine gereken sütunlar seçilmeli?', 'Why select specific columns instead of SELECT *?',
        [['Daha az veri taşınır, sorgu net olur', 'Less data moves and the query is clearer'], ['SELECT * çalışmaz', 'SELECT * does not work'], ['Fark yoktur', 'There is no difference']], 0,
        'Gereksiz sütunlar ağı ve belleği boşuna yorar.', 'Unneeded columns waste network and memory.'),
      S('AS anahtar sözcüğü ne işe yarar?', 'What is the AS keyword for?',
        [['Sütuna veya tabloya takma ad verir', 'Gives a column or table an alias'], ['Tabloyu siler', 'Deletes a table'], ['Sıralar', 'Sorts']], 0,
        'COUNT(*) AS toplam gibi okunur sonuç başlıkları üretir.', 'It produces readable headers like COUNT(*) AS total.')
    ])
  ];

  /* ================= UI/UX TASARIM ================= */
  FE.dersler['ui-ux'] = [
    M([
      K('Kullanıcıyı anlamak', 'Understanding the user',
        'Tasarım düşüncesi beş adımdan oluşur: empati, tanımlama, fikir üretme, prototip ve test. Çözümden önce gerçek problemi anlamak gerekir.',
        'Design thinking has five steps: empathise, define, ideate, prototype and test. You need to understand the real problem before the solution.'),
      K('Problem cümlesi', 'The problem statement',
        '"Nasıl yapabiliriz?" (How might we) soruları problemi çözüm odaklı ama açık uçlu tanımlar. İyi bir soru ne çok geniş ne çok dardır.',
        '"How might we" questions frame the problem as solution-oriented but open-ended. A good question is neither too broad nor too narrow.'),
      K('Örnek: kayıt sorunu', 'Example: a sign-up problem',
        'Gözlem → içgörü → soru zinciri.',
        'Observation → insight → question chain.',
        { kod: 'Gözlem : Öğrencilerin %40\'ı ödeme adımında çıkıyor.\nİçgörü : Toplam fiyatı son adıma kadar göremiyorlar.\nSoru   : Fiyatı en baştan nasıl şeffaf gösterebiliriz?' })
    ], [
      S('Tasarım düşüncesinin ilk adımı nedir?', 'What is the first step of design thinking?',
        [['Empati', 'Empathise'], ['Prototip', 'Prototype'], ['Test', 'Test']], 0,
        'Kullanıcıyı anlamadan doğru problemi tanımlayamayız.', 'We cannot define the right problem without understanding the user.'),
      S('"Nasıl yapabiliriz?" sorusunun amacı nedir?', 'What is a "how might we" question for?',
        [['Problemi çözüme açık biçimde çerçevelemek', 'Framing the problem openly for solutions'], ['Tek bir çözümü dayatmak', 'Forcing a single solution'], ['Bütçeyi hesaplamak', 'Calculating budget']], 0,
        'Açık uçlu soru farklı fikirlerin önünü açar.', 'An open question makes room for different ideas.'),
      S('Örnekte kullanıcılar neden ödeme adımında çıkıyor?', 'In the example, why do users drop at payment?',
        [['Toplam fiyatı geç görüyorlar', 'They see the total price too late'], ['Site çok hızlı', 'The site is too fast'], ['Renkler çok canlı', 'The colours are too bright']], 0,
        'İçgörü, gözlemin arkasındaki nedeni açıklar.', 'The insight explains the reason behind the observation.')
    ]),
    M([
      K('Görüşme ve gözlem', 'Interviews and observation',
        'Kullanıcılarla birebir görüşmeler "neden"i, kullanım verileri "ne"yi anlatır. Yönlendirici sorulardan kaçınmak ve gerçek davranışı izlemek önemlidir.',
        'One-to-one interviews reveal the "why" and usage data the "what". Avoid leading questions and watch real behaviour.'),
      K('Persona ve yolculuk haritası', 'Personas and journey maps',
        'Persona, araştırmadan çıkan tipik kullanıcının özetidir. Yolculuk haritası bu kişinin adım adım deneyimini, duygularını ve sorun noktalarını gösterir.',
        'A persona summarises a typical user from research. A journey map shows that person\'s step-by-step experience, feelings and pain points.'),
      K('Örnek: persona kartı', 'Example: a persona card',
        'Kısa ve araştırmaya dayalı bir persona.',
        'A short, research-based persona.',
        { kod: 'Ad      : Deniz, 22, bilgisayar mühendisliği öğrencisi\nHedef   : Mezun olmadan bulut sertifikası almak\nEngel   : Haftada yalnızca 6 saati var\nİhtiyaç : Kısa, mobilde izlenebilir dersler' })
    ], [
      S('Hangisi yönlendirici bir sorudur?', 'Which is a leading question?',
        [['"Yeni tasarımı sevdiniz, değil mi?"', '"You liked the new design, didn\'t you?"'], ['"Son kursu nasıl seçtiğinizi anlatır mısınız?"', '"Can you tell me how you chose your last course?"'], ['"Bu adımda ne düşündünüz?"', '"What were you thinking at this step?"']], 0,
        'Yönlendirici soru beklenen cevabı dayatır.', 'A leading question pushes the expected answer.'),
      S('Persona neye dayanmalı?', 'What should a persona be based on?',
        [['Gerçek kullanıcı araştırmasına', 'Real user research'], ['Tasarımcının hayal gücüne', 'The designer\'s imagination'], ['Rakip logolarına', 'Competitors\' logos']], 0,
        'Araştırmasız persona yanlış kararlara götürür.', 'A persona without research leads to wrong decisions.'),
      S('Yolculuk haritası ne gösterir?', 'What does a journey map show?',
        [['Kullanıcının adımlarını, duygularını ve sorun noktalarını', 'The user\'s steps, feelings and pain points'], ['Sunucu mimarisini', 'The server architecture'], ['Sadece renk paletini', 'Only the colour palette']], 0,
        'Sorun noktaları tasarım fırsatlarını işaret eder.', 'Pain points point to design opportunities.')
    ]),
    M([
      K('Bilgi mimarisi', 'Information architecture',
        'Bilgi mimarisi içeriği kullanıcının zihnindeki gruplara göre düzenler. Kart sıralama testi kullanıcıların konuları nasıl grupladığını ortaya çıkarır.',
        'Information architecture organises content the way users group it in their heads. Card sorting reveals how users group topics.'),
      K('Tel çerçeve', 'Wireframes',
        'Tel çerçeve renk ve görselden arınmış iskelettir; yerleşimi ve önceliği tartışmayı kolaylaştırır. Düşük çözünürlüklü çizimler hızlı ve ucuz değişiklik sağlar.',
        'A wireframe is a skeleton without colour or images; it makes it easy to discuss layout and priority. Low-fidelity sketches allow fast, cheap changes.'),
      K('Örnek: site haritası', 'Example: a sitemap',
        'Ferhat Eğitim sitesinin basitleştirilmiş haritası.',
        'A simplified map of the Ferhat Education site.',
        { kod: 'Anasayfa\n├── Kurslar ─── Kurs detayı ─── Sepet ─── Ödeme\n├── Akademisyenler ─── Profil\n├── Kampüsler\n├── Blog ─── Yazı\n└── Hesabım ─── Ders' })
    ], [
      S('Kullanıcıların konuları nasıl grupladığını hangi yöntem ortaya çıkarır?', 'Which method reveals how users group topics?',
        [['Kart sıralama', 'Card sorting'], ['A/B testi', 'A/B testing'], ['Kod incelemesi', 'Code review']], 0,
        'Katılımcılar kartları kendi mantıklarına göre gruplar.', 'Participants group cards according to their own logic.'),
      S('Tel çerçevede neden renk kullanılmaz?', 'Why do wireframes avoid colour?',
        [['Tartışmayı yerleşim ve önceliğe odaklamak için', 'To keep discussion on layout and priority'], ['Renk yasak olduğu için', 'Colour is forbidden'], ['Yazıcı tasarrufu için', 'To save printer ink']], 0,
        'Renk erken aşamada dikkati asıl konudan uzaklaştırır.', 'Colour distracts from the main questions at an early stage.'),
      S('Örnek haritada "Ders" sayfasına nereden ulaşılır?', 'In the example map, where is the "Ders" page reached from?',
        [['Hesabım', 'Hesabım (My account)'], ['Blog', 'Blog'], ['Kampüsler', 'Campuses']], 0,
        'Ders sayfası satın alınan kurslar için Hesabım altında yer alır.', 'The lesson page sits under My account for purchased courses.')
    ]),
    M([
      K('Figma ile tasarım', 'Designing in Figma',
        'Frame\'ler ekranları, Auto Layout ise içeriğe göre büyüyen esnek kutuları oluşturur. Bileşenler (component) tekrar kullanılan öğeleri tek yerden yönetir.',
        'Frames create screens and Auto Layout creates flexible boxes that grow with content. Components manage reused elements from one place.'),
      K('Prototip ve etkileşim', 'Prototypes and interaction',
        'Ekranlar arasına bağlantı ve geçiş animasyonu ekleyerek tıklanabilir bir prototip hazırlanır. Kullanıcı testi kod yazılmadan önce bu prototiple yapılır.',
        'Linking screens with transitions creates a clickable prototype. User tests are run on it before any code is written.'),
      K('Örnek: buton varyantları', 'Example: button variants',
        'Tek bir buton bileşeninin durumlara göre varyantları.',
        'Variants of a single button component by state.',
        { kod: 'Buton / Birincil / Varsayılan\nButon / Birincil / Üzerinde\nButon / Birincil / Basılı\nButon / Birincil / Devre dışı' })
    ], [
      S('İçeriğe göre büyüyen esnek kutuyu Figma\'da hangi özellik sağlar?', 'Which Figma feature makes boxes grow with content?',
        ['Auto Layout', 'Blur', 'Export'], 0,
        'Auto Layout boşlukları ve hizalamayı otomatik yönetir.', 'Auto Layout manages spacing and alignment automatically.'),
      S('Bileşen (component) kullanmanın faydası nedir?', 'What is the benefit of components?',
        [['Bir değişiklik tüm kopyalara yansır', 'One change updates every instance'], ['Dosya küçülür', 'The file gets smaller'], ['Renkler rastgele olur', 'Colours become random']], 0,
        'Ana bileşen güncellenince örnekleri de güncellenir.', 'Updating the main component updates its instances.'),
      S('Kullanıcı testi neden koddan önce prototiple yapılır?', 'Why test with a prototype before coding?',
        [['Değişiklik yapmak daha ucuzdur', 'Changes are much cheaper'], ['Kod test edilemez', 'Code cannot be tested'], ['Prototip daha güzeldir', 'Prototypes look nicer']], 0,
        'Sorunu tasarım aşamasında bulmak, geliştirmeden sonra bulmaktan çok daha ucuzdur.', 'Finding a problem in design is far cheaper than after development.')
    ]),
    M([
      K('Tasarım belirteçleri', 'Design tokens',
        'Renk, boşluk, yazı boyutu gibi kararlar isimli belirteçlerde (--accent, --space-4) toplanır. Böylece tasarım ve kod aynı dili konuşur; bu sitenin açık/koyu teması da böyle çalışır.',
        'Decisions like colour, spacing and type size are collected in named tokens (--accent, --space-4). Design and code then speak the same language, which is exactly how this site\'s light/dark theme works.'),
      K('Erişilebilirlik', 'Accessibility',
        'Metin ile arka plan arasında normal metinde en az 4.5:1 kontrast (WCAG AA) gerekir; AAA için 7:1. Dokunma hedefleri en az 44×44 px olmalıdır.',
        'Text needs at least 4.5:1 contrast with its background for normal text (WCAG AA) and 7:1 for AAA. Touch targets should be at least 44×44 px.'),
      K('Örnek: renk belirteçleri', 'Example: colour tokens',
        'Tema değişince yalnızca belirteç değerleri değişir.',
        'When the theme changes, only the token values change.',
        { kod: ':root {\n  --bg: #0b1020;\n  --text: #f1f4f8;\n  --accent: #8fb8de;\n}\n[data-tema="acik"] {\n  --bg: #f6f8fb;\n  --text: #1d2a40;\n}' })
    ], [
      S('Normal metin için WCAG AA en düşük kontrast oranı?', 'Minimum WCAG AA contrast for normal text?',
        ['4.5:1', '2:1', '10:1'], 0,
        'Büyük metinde 3:1 yeterlidir, normal metinde 4.5:1 gerekir.', 'Large text needs 3:1; normal text needs 4.5:1.'),
      S('Tasarım belirteçlerinin faydası nedir?', 'What is the benefit of design tokens?',
        [['Tasarım kararlarını tek yerden yönetmek', 'Managing design decisions from one place'], ['Görselleri sıkıştırmak', 'Compressing images'], ['Sunucu kurmak', 'Setting up servers']], 0,
        'Bir belirteci değiştirmek onu kullanan her yeri günceller.', 'Changing a token updates everywhere that uses it.'),
      S('Önerilen en küçük dokunma hedefi?', 'Recommended minimum touch target?',
        ['44×44 px', '10×10 px', '300×300 px'], 0,
        'Parmakla rahat basılabilmesi için yaklaşık 44 px gerekir.', 'About 44 px is needed to tap comfortably with a finger.')
    ]),
    M([
      K('Bitirme: vaka çalışması', 'Capstone: a case study',
        'Bitirme projesinde bir problemi araştırmadan test sonuçlarına kadar götürür ve süreci portfolyon için bir vaka çalışması olarak anlatırsın.',
        'In the capstone you take a problem from research to test results and tell the process as a case study for your portfolio.'),
      K('Laboratuvar: kontrast denetleyici', 'Lab: contrast checker',
        'Sıradaki adımda bir buton ve başlık için renk seçecek, WCAG kontrast oranını canlı ölçecek ve butonun dokunma hedefini yeterli büyüklüğe getireceksin.',
        'Next you will pick colours for a button and a heading, measure the WCAG contrast ratio live and make the button\'s touch target large enough.',
        { ip: ['İpucu: koyu zemin üzerinde açık metin ya da tam tersi en yüksek kontrastı verir.', 'Tip: light text on a dark background, or the reverse, gives the highest contrast.'] }),
      K('Tasarımı devretmek', 'Handing off the design',
        'Geliştiriciye ölçüler, durumlar (üzerinde, hata, boş), belirteçler ve erişilebilirlik notları eksiksiz verilmelidir. İyi bir devir çok sayıda soruyu baştan önler.',
        'Give developers measurements, states (hover, error, empty), tokens and accessibility notes. A good handoff prevents many questions up front.')
    ], [
      S('Başlık metni için AAA seviyesi kaç kontrast ister?', 'What contrast does AAA require for heading text?',
        ['7:1', '3:1', '1:1'], 0,
        'AAA normal metinde 7:1, büyük metinde 4.5:1 ister; laboratuvarda başlık için 7:1 hedeflendi.', 'AAA asks for 7:1 for normal text and 4.5:1 for large text; the lab targeted 7:1 for the heading.'),
      S('Vaka çalışmasında ne anlatılır?', 'What does a case study tell?',
        [['Problemden test sonuçlarına kadar süreç', 'The process from problem to test results'], ['Sadece son ekran görüntüsü', 'Only the final screenshot'], ['Yazılımın lisansı', 'The software licence']], 0,
        'İşverenler sonuç kadar düşünme sürecini de görmek ister.', 'Employers want to see the thinking as well as the result.'),
      S('Devirde hangi durumlar mutlaka gösterilmeli?', 'Which states must be shown in a handoff?',
        [['Üzerinde, hata ve boş durumlar', 'Hover, error and empty states'], ['Yalnızca ideal durum', 'Only the ideal state'], ['Hiçbiri', 'None']], 0,
        'Eksik durumlar geliştiricinin tahmin yürütmesine yol açar.', 'Missing states force developers to guess.')
    ])
  ];
})();
