/* =========================================================
   ŞABLON 3 — icerik.js
   Blog yazıları, SSS, kurs yorumları ve örnek sertifikalar.
   "en" alanları İngilizce karşılıklardır; esle() bunları sozluk.js'deki
   sözlüğe ekler (bu yüzden dil.js'den önce yüklenir).
   Not: Şablon içeriğidir; gerçek içerikle değiştirilmelidir.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE;
  FE.sozluk = FE.sozluk || {};

  /* ---------- Örnek sertifikalar (doğrulama sayfasında denenebilir) ---------- */
  FE.ornekSertifikalar = [
    { no: 'FEK-2025-7C41D2', ad: 'Deniz Aydın', kurs: 'full-stack-web', tarih: '2025-06-20' },
    { no: 'FEK-2025-B83E19', ad: 'Lukas Weber', kurs: 'yapay-zeka', tarih: '2025-09-12' },
    { no: 'FEK-2026-2A6F0C', ad: 'Camila Souza', kurs: 'siber-guvenlik', tarih: '2026-02-03' }
  ];
  /* Türkçe ve İngilizce yapıları eşleyip sözlüğe ekler */
  function esle(tr, en) {
    if (!FE.sozluk || en == null) return;
    if (typeof tr === 'string' && typeof en === 'string') { FE.sozluk[tr] = en; return; }
    if (Array.isArray(tr) && Array.isArray(en)) tr.forEach(function (x, i) { esle(x, en[i]); });
    else if (tr && typeof tr === 'object' && en && typeof en === 'object') Object.keys(en).forEach(function (k) { esle(tr[k], en[k]); });
  }
  FE.esle = esle;

  /* =========================================================
     BLOG
     icerik bloğu: ['h', ara başlık] · ['p', paragraf] · ['ul', [maddeler]] · ['q', alıntı]
     ========================================================= */
  FE.blogKategoriler = [
    { id: 'yapay-zeka', ad: 'Yapay Zekâ', en: 'AI' },
    { id: 'kariyer', ad: 'Kariyer', en: 'Careers' },
    { id: 'kampus', ad: 'Kampüs Hayatı', en: 'Campus Life' },
    { id: 'duyuru', ad: 'Duyurular', en: 'Announcements' },
    { id: 'etkinlik', ad: 'Etkinlik', en: 'Events' }
  ];
  FE.blogKategoriler.forEach(function (k) { esle(k.ad, k.en); });

  FE.blog = [
    {
      slug: 'buyuk-dil-modelleri-sinifta', kat: 'yapay-zeka', tarih: '2026-11-28', sure: 6, yazar: 'ayse-kaya', kurs: 'yapay-zeka', one: true,
      baslik: 'Büyük dil modelleri sınıfa girdi: 2026\'da yapay zekâ eğitimi',
      ozet: 'Berlin Yapay Zekâ Enstitüsü\'nde dersleri nasıl yeniden tasarladık? Ezber yerine deney, sınav yerine çalışan prototip.',
      icerik: [
        ['p', 'Üç yıl önce yapay zekâ derslerimizin büyük kısmı teoriyle başlıyor, uygulamayla bitiyordu. Bugün sıralama tersine döndü: öğrencilerimiz ilk haftada çalışan bir dil modeliyle tanışıyor, teoriyi de o modelin neden öyle davrandığını anlamak için öğreniyor.'],
        ['h', 'Ezber yerine deney'],
        ['p', 'Her modül küçük bir deneyle açılıyor. Öğrenciler bir modeli kendi verileriyle ince ayardan geçiriyor, sonuçları ölçüyor ve neyin işe yaradığını tartışıyor. Hata yapmak bu sürecin en değerli parçası.'],
        ['ul', ['Her hafta bir mini deney ve kısa rapor', 'Gerçek GPU kümelerinde laboratuvar saatleri', 'Akran değerlendirmesiyle kod incelemesi']],
        ['h', 'Sınav yerine prototip'],
        ['p', 'Dönem sonunda klasik bir sınav yok. Her öğrenci gerçek bir problemi çözen, ölçülebilir bir prototip sunuyor. Geçen dönem sunulan projelerden üçü bugün girişim olarak yoluna devam ediyor.'],
        ['q', 'Bir modeli anlamanın en iyi yolu, onu bozup yeniden kurmaktır.'],
        ['p', 'Yeni dönemde müfredata sorumlu yapay zekâ ve model değerlendirme üzerine iki yeni modül ekliyoruz. Amacımız yalnızca güçlü modeller kurmak değil, onları güvenle kullanabilen mühendisler yetiştirmek.']
      ],
      en: {
        baslik: 'Large language models enter the classroom: AI education in 2026',
        ozet: 'How we redesigned our courses at the Berlin AI Institute: experiments instead of memorising, working prototypes instead of exams.',
        icerik: [
          ['p', 'Three years ago most of our AI courses started with theory and ended with practice. Today the order is reversed: in the first week our students meet a working language model, and they learn the theory to understand why that model behaves the way it does.'],
          ['h', 'Experiments instead of memorising'],
          ['p', 'Every module opens with a small experiment. Students fine-tune a model on their own data, measure the results and discuss what worked. Making mistakes is the most valuable part of the process.'],
          ['ul', ['A mini experiment and a short report every week', 'Lab hours on real GPU clusters', 'Code reviews through peer assessment']],
          ['h', 'Prototypes instead of exams'],
          ['p', 'There is no classic exam at the end of the term. Each student presents a measurable prototype that solves a real problem. Three of last term\'s projects are now continuing as startups.'],
          ['q', 'The best way to understand a model is to break it and build it again.'],
          ['p', 'Next term we are adding two new modules on responsible AI and model evaluation. Our goal is not only to build powerful models, but to train engineers who can use them safely.']
        ]
      }
    },
    {
      slug: 'ilk-is-teklifi-portfolyo', kat: 'kariyer', tarih: '2026-11-14', sure: 5, yazar: 'can-yildiz', kurs: 'full-stack-web',
      baslik: 'Junior geliştiriciden ilk iş teklifine: 5 adımda portfolyo',
      ozet: 'İşe alım yapan ekiplerin portfolyoda gerçekten neye baktığını, yüzlerce mezunumuzun deneyimiyle derledik.',
      icerik: [
        ['p', 'Her dönem aynı soruyu duyuyorum: "Portfolyoma ne koymalıyım?" Cevap sanıldığından basit. İşe alım yapan ekipler çok sayıda yarım proje değil, baştan sona düşünülmüş birkaç iş görmek istiyor.'],
        ['h', 'Beş adım'],
        ['ul', ['Gerçek bir problemi çözen tek bir ana proje seç', 'Kodunu okunabilir yaz ve README dosyasına özen göster', 'Projeyi canlıya al; bağlantısı çalışan bir demo şart', 'Testler ekle ve neyi neden test ettiğini anlat', 'Bir kod incelemesinden aldığın geri bildirimi nasıl uyguladığını göster']],
        ['p', 'Bu listedeki en çok atlanan madde sonuncusu. Oysa mülakatlarda en çok konuşulan şey, geri bildirime nasıl yanıt verdiğiniz oluyor.'],
        ['q', 'İyi bir portfolyo ne yaptığını değil, nasıl düşündüğünü gösterir.'],
        ['p', 'Full-Stack programımızın son dört haftası tamamen bu sürece ayrılıyor. Mezunlarımızın büyük bölümü ilk üç ay içinde iş teklifi alıyor.']
      ],
      en: {
        baslik: 'From junior developer to first job offer: a portfolio in 5 steps',
        ozet: 'What hiring teams really look for in a portfolio, compiled from the experience of hundreds of our graduates.',
        icerik: [
          ['p', 'Every term I hear the same question: "What should I put in my portfolio?" The answer is simpler than you think. Hiring teams do not want to see many half-finished projects, but a few pieces of work that were thought through from start to finish.'],
          ['h', 'Five steps'],
          ['ul', ['Choose one main project that solves a real problem', 'Write readable code and take care of your README', 'Deploy the project; a working demo link is essential', 'Add tests and explain what you test and why', 'Show how you applied feedback from a code review']],
          ['p', 'The most skipped item on this list is the last one. Yet how you respond to feedback is what interviews talk about most.'],
          ['q', 'A good portfolio shows not what you did, but how you think.'],
          ['p', 'The last four weeks of our Full-Stack programme are dedicated entirely to this process. Most of our graduates receive a job offer within the first three months.']
        ]
      }
    },
    {
      slug: 'berlin-laboratuvar-haftasi', kat: 'kampus', tarih: '2026-10-30', sure: 4, yazar: 'zeynep-arslan', kurs: 'bulut-devops',
      baslik: 'Berlin\'de bir hafta: bulut laboratuvarından notlar',
      ozet: 'Online öğrencilerimiz bir haftalığına Berlin kampüsünde buluştu. Sunucu odasından şehir turuna, yoğun ve keyifli bir hafta.',
      icerik: [
        ['p', 'Her dönem online öğrencilerimizi bir haftalığına kampüslerimizden birinde ağırlıyoruz. Bu dönem sıra Berlin\'deydi: 14 ülkeden 60 öğrenci bulut bilişim laboratuvarımızda buluştu.'],
        ['h', 'Laboratuvarda'],
        ['p', 'Haftanın ana görevi, ekiplerin sıfırdan kurduğu bir altyapıyı gerçek trafik altında ayakta tutmaktı. Gece yarısı tetiklenen bir arıza senaryosu, haftanın en çok konuşulan anı oldu.'],
        ['ul', ['Kubernetes kümelerinde canlı ölçekleme', 'Arıza tatbikatı ve olay sonrası değerlendirme', 'Sektörden konuk mühendislerle soru-cevap']],
        ['h', 'Laboratuvarın dışında'],
        ['p', 'Akşamları şehir turları, ortak yemekler ve kampüs bahçesinde uzayan sohbetler vardı. Pek çok öğrenci, ekran üzerinden tanıştığı ekip arkadaşıyla ilk kez yüz yüze görüştü.'],
        ['q', 'Bir hafta boyunca aynı sorunu birlikte çözmek, aylarca süren online çalışmadan daha çok şey öğretti.']
      ],
      en: {
        baslik: 'A week in Berlin: notes from the cloud lab',
        ozet: 'Our online students met for a week on the Berlin campus. From the server room to a city tour, an intense and enjoyable week.',
        icerik: [
          ['p', 'Every term we host our online students for a week at one of our campuses. This term it was Berlin\'s turn: 60 students from 14 countries met in our cloud computing lab.'],
          ['h', 'In the lab'],
          ['p', 'The main task of the week was to keep an infrastructure that teams built from scratch running under real traffic. A failure scenario triggered at midnight was the most talked-about moment of the week.'],
          ['ul', ['Live scaling on Kubernetes clusters', 'Incident drill and post-incident review', 'Q&A with guest engineers from the industry']],
          ['h', 'Outside the lab'],
          ['p', 'In the evenings there were city tours, shared dinners and long conversations in the campus garden. Many students met teammates they knew only from the screen face to face for the first time.'],
          ['q', 'Solving the same problem together for a week taught more than months of online work.']
        ]
      }
    },
    {
      slug: 'bahar-2027-kayitlari', kat: 'duyuru', tarih: '2026-10-15', sure: 3, yazar: 'elif-sahin', kurs: 'python-veri-bilimi',
      baslik: '2027 Bahar dönemi kayıtları açıldı',
      ozet: 'Yeni dönemde 9 programda kontenjanlar açıldı. Erken kayıt indirimi ve burs başvuruları için son tarihler bu yazıda.',
      icerik: [
        ['p', '2027 Bahar dönemi kayıtları tüm programlarımız için açıldı. Dersler Şubat ayının ilk haftasında hem online hem de Samsun, Berlin, Amsterdam ve Varşova kampüslerimizde başlıyor.'],
        ['h', 'Önemli tarihler'],
        ['ul', ['Erken kayıt indirimi: 15 Aralık\'a kadar', 'Burs başvuruları: 5 Ocak\'a kadar', 'Oryantasyon haftası: 26 Ocak', 'Derslerin başlangıcı: 2 Şubat']],
        ['p', 'Burs programımız bu dönem de devam ediyor. Başvurular akademik başarı ve motivasyon mektubuna göre değerlendiriliyor; sonuçlar Ocak ayının ikinci haftasında açıklanacak.'],
        ['h', 'Hangi program bana uygun?'],
        ['p', 'Karar vermekte zorlanıyorsan eğitim danışmanlarımızla ücretsiz bir görüşme planlayabilirsin. İletişim sayfasındaki formu doldurman yeterli.']
      ],
      en: {
        baslik: 'Registration for Spring 2027 is open',
        ozet: 'Places are open in 9 programmes for the new term. Deadlines for the early-bird discount and scholarship applications are in this post.',
        icerik: [
          ['p', 'Registration for the Spring 2027 term is open for all our programmes. Classes start in the first week of February, both online and on our Samsun, Berlin, Amsterdam and Warsaw campuses.'],
          ['h', 'Key dates'],
          ['ul', ['Early-bird discount: until 15 December', 'Scholarship applications: until 5 January', 'Orientation week: 26 January', 'Classes begin: 2 February']],
          ['p', 'Our scholarship programme continues this term. Applications are assessed on academic achievement and a motivation letter; results will be announced in the second week of January.'],
          ['h', 'Which programme is right for me?'],
          ['p', 'If you find it hard to decide, you can book a free meeting with our education advisors. Just fill in the form on the contact page.']
        ]
      }
    },
    {
      slug: 'varsova-siber-tatbikat', kat: 'etkinlik', tarih: '2026-09-26', sure: 5, yazar: 'mehmet-demir', kurs: 'siber-guvenlik',
      baslik: 'Varşova Siber Tatbikatı 2026\'nın ardından',
      ozet: '48 saat, 12 ekip, yüzlerce saldırı senaryosu. Öğrencilerimiz bu yıl ilk kez finalde yarıştı.',
      icerik: [
        ['p', 'Bu yıl Varşova\'da düzenlenen uluslararası siber tatbikata 12 ekip katıldı. Operasyon merkezimizden iki öğrenci ekibi, profesyonel ekiplerle aynı senaryolar üzerinde 48 saat boyunca yarıştı.'],
        ['h', 'Senaryo'],
        ['p', 'Ekipler, hayali bir şehrin enerji ve ulaşım sistemlerini korumakla görevliydi. Saldırılar gerçek zamanlı geliyor, her olay için kısa bir müdahale raporu yazmak gerekiyordu.'],
        ['ul', ['Ağ trafiğinde tehdit avcılığı', 'Fidye yazılımı müdahalesi', 'Kriz iletişimi ve raporlama']],
        ['p', 'Öğrenci ekiplerimizden biri finale kaldı ve en iyi olay raporu ödülünü aldı.'],
        ['q', 'Tatbikat, teknik bilginin yanında sakin kalmayı ve ekip olarak düşünmeyi öğretiyor.']
      ],
      en: {
        baslik: 'After the Warsaw Cyber Exercise 2026',
        ozet: '48 hours, 12 teams, hundreds of attack scenarios. This year our students competed in the final for the first time.',
        icerik: [
          ['p', 'Twelve teams took part in this year\'s international cyber exercise in Warsaw. Two student teams from our operations centre competed for 48 hours on the same scenarios as professional teams.'],
          ['h', 'The scenario'],
          ['p', 'Teams were tasked with protecting the energy and transport systems of a fictional city. Attacks arrived in real time, and every incident required a short response report.'],
          ['ul', ['Threat hunting in network traffic', 'Ransomware response', 'Crisis communication and reporting']],
          ['p', 'One of our student teams reached the final and won the award for the best incident report.'],
          ['q', 'Besides technical knowledge, the exercise teaches you to stay calm and think as a team.']
        ]
      }
    },
    {
      slug: 'amsterdam-oyun-jam', kat: 'etkinlik', tarih: '2026-09-05', sure: 4, yazar: 'burak-celik', kurs: 'oyun-unity',
      baslik: 'Amsterdam Oyun Jam\'i: 48 saatte 12 oyun',
      ozet: 'Tema "bağlantı"ydı. Öğrencilerimiz iki gün içinde fikirden oynanabilir oyuna ulaştı.',
      icerik: [
        ['p', 'Amsterdam kampüsümüzde düzenlediğimiz oyun jam\'inde 40 öğrenci 12 ekip halinde yarıştı. Tema açıklandığında saat cuma akşamı 18.00\'di; pazar akşamı 12 oynanabilir oyun teslim edildi.'],
        ['h', 'Neler çıktı?'],
        ['ul', ['Şehirleri ışık hatlarıyla bağlayan bir bulmaca oyunu', 'İki oyuncunun tek karakteri yönettiği bir platform oyunu', 'Sesle oynanan deneysel bir mobil oyun']],
        ['p', 'Jüri ödülünü, oyuncunun kopuk ağ düğümlerini yeniden bağladığı minimalist bulmaca oyunu kazandı. Ekip, oyunu önümüzdeki aylarda mobil mağazalarda yayınlamayı planlıyor.'],
        ['q', 'Kırk sekiz saatte bir oyun bitirmek, kapsamı küçük tutmayı ve önce oynanabilirliği düşünmeyi öğretiyor.']
      ],
      en: {
        baslik: 'Amsterdam Game Jam: 12 games in 48 hours',
        ozet: 'The theme was "connection". In two days our students went from an idea to a playable game.',
        icerik: [
          ['p', 'At the game jam on our Amsterdam campus, 40 students competed in 12 teams. The theme was announced at 6 pm on Friday; by Sunday evening 12 playable games had been submitted.'],
          ['h', 'What came out of it?'],
          ['ul', ['A puzzle game that connects cities with lines of light', 'A platformer where two players control a single character', 'An experimental mobile game played with your voice']],
          ['p', 'The jury prize went to a minimalist puzzle game in which the player reconnects broken network nodes. The team plans to publish the game in mobile stores in the coming months.'],
          ['q', 'Finishing a game in forty-eight hours teaches you to keep the scope small and to think about playability first.']
        ]
      }
    }
  ];
  FE.blog.forEach(function (y) {
    esle({ baslik: y.baslik, ozet: y.ozet, icerik: y.icerik }, y.en);
  });
  FE.yazi = function (slug) { return FE.blog.filter(function (y) { return y.slug === slug; })[0] || null; };
  FE.blogKat = function (id) { return FE.blogKategoriler.filter(function (k) { return k.id === id; })[0]; };

  /* =========================================================
     SSS — [soru, cevap, İngilizce soru, İngilizce cevap]
     ========================================================= */
  FE.sssKategoriler = [
    { id: 'kayit', ad: 'Kayıt & ödeme', en: 'Registration & payment' },
    { id: 'kurs', ad: 'Kurslar & sertifika', en: 'Courses & certificates' },
    { id: 'kampus', ad: 'Kampüsler', en: 'Campuses' },
    { id: 'hesap', ad: 'Hesap', en: 'Account' },
    { id: 'online', ad: 'Online eğitim', en: 'Online learning' }
  ];
  FE.sssKategoriler.forEach(function (k) { esle(k.ad, k.en); });
  var S = {
    kayit: [
      ['Kayıt olmak için ne gerekiyor?', 'Bir hesap oluşturup istediğin kursu sepete eklemen yeterli. Ödeme tamamlandığında kurs hesabına işlenir ve Hesabım sayfasında görünür.', 'What do I need to register?', 'Simply create an account and add the course you want to your cart. Once payment is complete, the course is added to your account and appears on the My Account page.'],
      ['Hangi ödeme yöntemlerini kabul ediyorsunuz?', 'Kredi kartı, banka kartı ve havale ile ödeme yapabilirsin. Kredi kartına 6 aya kadar taksit seçeneği sunuyoruz.', 'Which payment methods do you accept?', 'You can pay by credit card, debit card or bank transfer. We offer up to 6 instalments on credit cards.'],
      ['İndirim kodunu nereye yazıyorum?', 'Sepet sayfasındaki sipariş özetinde "İndirim kodu" alanı bulunur. Kodu yazıp Uygula düğmesine bastığında indirim toplama yansır.', 'Where do I enter a discount code?', 'There is a "Discount code" field in the order summary on the cart page. Type the code and press Apply, and the discount is reflected in the total.'],
      ['İade politikanız nedir?', 'Kursa başladıktan sonraki 30 gün içinde, gerekçe göstermeden tam iade talep edebilirsin.', 'What is your refund policy?', 'You can request a full refund, without giving a reason, within 30 days of starting the course.'],
      ['Burs imkânı var mı?', 'Evet. Her dönem akademik başarı ve motivasyon mektubuna göre değerlendirilen kısmi ve tam burslar veriyoruz. Duyurular blogda yayımlanır.', 'Do you offer scholarships?', 'Yes. Every term we award partial and full scholarships assessed on academic achievement and a motivation letter. Announcements are published on the blog.']
    ],
    kurs: [
      ['Kurslar ne kadar sürüyor?', 'Programlar 8 ile 20 hafta arasında sürer. Her kursun süresi ve ders sayısı kurs sayfasında yazar.', 'How long do the courses last?', 'Programmes last between 8 and 20 weeks. The duration and number of lessons for each course are shown on the course page.'],
      ['Sertifikalar geçerli mi?', 'Sertifikalarımız Avrupa\'daki üniversitelerimiz tarafından onaylıdır ve AKTS kredisine sayılır. Her sertifikanın doğrulanabilir bir numarası vardır.', 'Are the certificates recognised?', 'Our certificates are approved by our universities in Europe and count towards ECTS credits. Every certificate has a verifiable number.'],
      ['Sertifikamı nasıl doğrulatırım?', 'Sertifika doğrulama sayfasına sertifika numarasını girmen yeterli. İşverenler de aynı sayfadan kontrol edebilir.', 'How can my certificate be verified?', 'Just enter the certificate number on the certificate verification page. Employers can check it on the same page.'],
      ['Hiç kod yazmadım, başlayabilir miyim?', 'Evet. Başlangıç seviyesindeki kurslarımız sıfırdan başlar. Kurs sayfalarındaki seviye etiketine göz atabilirsin.', "I have never written code. Can I start?", 'Yes. Our beginner-level courses start from scratch. Check the level label on the course pages.'],
      ['Derslerin dili nedir?', 'Dersler Türkçe ve İngilizce yürütülür; tüm videolarda iki dilde altyazı bulunur.', 'What language are the classes in?', 'Classes are taught in Turkish and English; all videos have subtitles in both languages.']
    ],
    kampus: [
      ['Kampüsleriniz nerede?', 'Merkezimiz Samsun\'da. Avrupa\'da Berlin, Amsterdam ve Varşova\'da üniversite kampüslerimiz var.', 'Where are your campuses?', 'Our headquarters is in Samsun. In Europe we have university campuses in Berlin, Amsterdam and Warsaw.'],
      ['Online öğrenciler kampüse gelebilir mi?', 'Evet. Her dönem online öğrencilerimiz için kampüslerimizden birinde bir haftalık laboratuvar haftası düzenliyoruz.', 'Can online students visit a campus?', 'Yes. Every term we organise a one-week lab week at one of our campuses for our online students.'],
      ['Konaklama desteği veriyor musunuz?', 'Kampüs haftaları için anlaşmalı yurt ve otellerde indirimli konaklama sağlıyoruz.', 'Do you help with accommodation?', 'For campus weeks we arrange discounted accommodation in partner dormitories and hotels.']
    ],
    hesap: [
      ['Şifremi nasıl değiştiririm?', 'Hesabım sayfasındaki Profil sekmesinden mevcut şifreni girerek yeni bir şifre belirleyebilirsin.', 'How do I change my password?', 'On the Profile tab of the My Account page, enter your current password and choose a new one.'],
      ['Kurs ilerlememi nereden görürüm?', 'Hesabım sayfasındaki Kurslarım sekmesinde her kursun ilerleme çubuğu ve sıradaki modül görünür.', 'Where can I see my course progress?', 'The My Courses tab of the My Account page shows a progress bar and the next module for each course.'],
      ['Kursa nasıl yorum yazarım?', 'Kursu satın aldıktan sonra kurs sayfasındaki Öğrenci yorumları bölümünden puan verip yorum yazabilirsin.', 'How do I review a course?', 'After buying a course, you can rate it and write a review in the Student reviews section of the course page.']
    ],
    online: [
      ['Online dersler canlı mı?', 'Her hafta canlı oturumlar yapılır; kaydedilen dersleri istediğin zaman yeniden izleyebilirsin.', 'Are online classes live?', 'Live sessions are held every week; you can rewatch the recorded lessons any time.'],
      ['Hangi ekipmana ihtiyacım var?', 'İnternet bağlantısı olan bir bilgisayar yeterli. Yüksek işlem gücü gereken laboratuvarlar için bulut ortamı sağlıyoruz.', 'What equipment do I need?', 'A computer with an internet connection is enough. For labs that need high computing power we provide a cloud environment.'],
      ['Takıldığımda kimden yardım alırım?', 'Her öğrencinin bir mentoru vardır. Ayrıca topluluk forumunda ve haftalık soru-cevap oturumlarında destek alabilirsin.', 'Who can help me when I get stuck?', 'Every student has a mentor. You can also get support in the community forum and the weekly Q&A sessions.'],
      ['Saat dilimim farklı, sorun olur mu?', 'Canlı oturumlar Avrupa ve Türkiye saatlerine uygun iki farklı saatte tekrarlanır; tüm kayıtlar sonradan erişilebilir.', 'I am in a different time zone. Is that a problem?', 'Live sessions are repeated at two different times suited to European and Turkish hours; all recordings are available afterwards.']
    ]
  };
  FE.sss = [];
  FE.sssKategoriler.forEach(function (k) {
    S[k.id].forEach(function (x) { esle(x[0], x[2]); esle(x[1], x[3]); FE.sss.push({ kat: k.id, soru: x[0], cevap: x[1] }); });
  });

  /* ---------- Kurs yorumları (kurs-detay.html) ----------
     [ad, ülke, puan, tarih, yorum, İngilizce yorum] */
  var Y = {
    'full-stack-web': [
      ['Deniz Aydın', 'Hollanda', 5, '2026-10-02', "Kursu bitirdikten üç ay sonra Amsterdam'da işe başladım. Proje odaklı yapı mülakatlarda çok işime yaradı.", 'I started a job in Amsterdam three months after finishing. The project-based structure really helped in interviews.'],
      ['Selin Koç', 'Türkiye', 5, '2026-08-14', 'Can Hoca kod incelemelerinde her satırın nedenini sorduruyor. Başta zorlandım ama artık çok daha temiz kod yazıyorum.', 'In code reviews we are asked to justify every line. It was hard at first, but now I write much cleaner code.'],
      ['Jonas Becker', 'Almanya', 4, '2026-06-30', 'React ve Node.js bölümleri çok iyiydi. Dağıtım modülü biraz daha uzun olabilirdi.', 'The React and Node.js parts were excellent. The deployment module could have been a bit longer.'],
      ['Mert Şahin', 'Türkiye', 5, '2026-04-11', 'Hiç bilmeden başladım; bitirme projemle ilk freelance işimi aldım.', 'I started from zero and landed my first freelance job with my capstone project.']
    ],
    'python-veri-bilimi': [
      ['Ana Kowalska', 'Polonya', 5, '2026-09-21', 'Elif Hoca karmaşık istatistiği o kadar sade anlatıyor ki ilk haftadan kendi analizimi yaptım.', 'The complex statistics are explained so simply that I ran my own analysis in the first week.'],
      ['Burcu Yalçın', 'Türkiye', 5, '2026-07-08', 'Gerçek veri setleriyle çalışmak çok öğretici. Pandas artık en sevdiğim araç.', 'Working with real datasets is very instructive. Pandas is now my favourite tool.'],
      ['Pieter de Vries', 'Hollanda', 5, '2026-05-17', 'Görselleştirme modülü işimde rapor hazırlama şeklimi tamamen değiştirdi.', 'The visualisation module completely changed how I prepare reports at work.'],
      ['Emre Aksoy', 'Türkiye', 4, '2026-03-02', 'Tempo yoğun ama mentor desteği sayesinde geride kalmadım.', 'The pace is intense, but thanks to mentor support I never fell behind.']
    ],
    'yapay-zeka': [
      ['Lukas Weber', 'Almanya', 5, '2026-10-19', 'Yapay zekâyı ezberlemedik, gerçekten anladık. Bitirme projem bir girişimin temeli oldu.', "We didn't memorise AI, we truly understood it. My capstone became the foundation of a startup."],
      ['Zehra Demirtaş', 'Türkiye', 5, '2026-08-27', "Berlin'deki laboratuvar haftası unutulmazdı. Büyük dil modellerine ince ayarı gerçek GPU'larda yaptık.", 'The lab week in Berlin was unforgettable. We fine-tuned large language models on real GPUs.'],
      ['Hugo Martin', 'Fransa', 5, '2026-06-05', 'Matematik temelleri sağlam kuruluyor, sonra hızla uygulamaya geçiliyor. Çok dengeli bir program.', 'The maths foundations are built solidly, then you move quickly into practice. A very balanced programme.'],
      ['Kerem Uysal', 'Türkiye', 5, '2026-02-14', 'Zor ama kesinlikle değer. Mezun olduktan sonra ML mühendisi olarak işe başladım.', 'Hard but absolutely worth it. I started as an ML engineer after graduating.']
    ],
    'siber-guvenlik': [
      ['Camila Souza', 'Brezilya', 5, '2026-09-30', "Brezilya'dan online katıldım ama hiç uzakta hissetmedim. Canlı laboratuvarlar muhteşemdi.", 'I joined online from Brazil but never felt far away. The live labs were amazing.'],
      ['Ahmet Kılıç', 'Türkiye', 5, '2026-07-19', 'Kırmızı takım – mavi takım tatbikatları gerçek bir operasyon merkezinde çalışmak gibiydi.', 'The red team vs. blue team exercises felt like working in a real operations centre.'],
      ['Marta Nowak', 'Polonya', 4, '2026-05-25', 'İçerik çok kapsamlı. Kriptografi bölümü için ek kaynak önerilerini çok faydalı buldum.', 'The content is very comprehensive. The extra reading for the cryptography part was very useful.'],
      ['Onur Tekin', 'Türkiye', 5, '2026-03-18', 'Kursun ortasında ilk sertifika sınavımı geçtim. Mehmet Hoca sınava hazırlıkta çok destek oldu.', 'I passed my first certification exam halfway through the course. The instructor was very supportive.']
    ],
    'bulut-devops': [
      ['Felix Hoffmann', 'Almanya', 5, '2026-10-07', 'Kurs sonunda kendi kurduğum ve otomatik dağıtılan bir altyapım oldu. Mülakatlarda en çok bunu sordular.', 'By the end I had my own automatically deployed infrastructure. That was what interviewers asked about most.'],
      ['Gizem Er', 'Türkiye', 5, '2026-08-03', 'Kubernetes korkulu rüyamdı, artık her gün kullanıyorum.', 'Kubernetes used to be my nightmare; now I use it every day.'],
      ['Tomasz Zieliński', 'Polonya', 4, '2026-05-12', 'Laboratuvarlar çok iyi hazırlanmış. Bazı haftalar yoğundu ama öğretici.', 'The labs are very well prepared. Some weeks were intense but instructive.'],
      ['Baran Öztürk', 'Türkiye', 5, '2026-01-26', 'CI/CD modülünden sonra şirketimizin dağıtım süresini yarıya indirdim.', 'After the CI/CD module I cut our company deployment time in half.']
    ],
    'flutter-mobil': [
      ['Sanne Jansen', 'Hollanda', 5, '2026-09-11', 'Kurs bitmeden ilk uygulamamı mağazaya yükledim. Burak Hoca ürün çıkarmaya çok teşvik ediyor.', 'I published my first app before the course ended. The instructor really pushes you to ship.'],
      ['Ece Polat', 'Türkiye', 4, '2026-07-02', 'Tek kod tabanıyla iki platform harika. Durum yönetimi bölümünü iki kez izledim.', 'Two platforms from one codebase is great. I watched the state management part twice.'],
      ['Yusuf Arı', 'Türkiye', 5, '2026-04-20', 'Tasarımdan yayına kadar tüm süreci gördük. Portfolyom çok güçlendi.', 'We saw the whole process from design to release. My portfolio got much stronger.'],
      ['Lena Fischer', 'Almanya', 5, '2026-02-08', 'Online katıldım; canlı oturumlar ve kod incelemeleri sayesinde hiç yalnız hissetmedim.', 'I joined online; thanks to live sessions and code reviews I never felt alone.']
    ],
    'oyun-unity': [
      ['Daan Bakker', 'Hollanda', 5, '2026-08-29', 'Oyun festivaline bitirme projemizle katıldık ve jüri özel ödülü aldık!', 'We entered a game festival with our capstone and won a special jury prize!'],
      ['İrem Güneş', 'Türkiye', 5, '2026-06-16', 'C# bilmeden başladım. Adım adım ilerleyen yapı sayesinde hiç kopmadım.', "I started without knowing C#. The step-by-step structure meant I never got lost."],
      ['Kacper Lewandowski', 'Polonya', 4, '2026-04-04', 'Fizik ve yapay zekâ bölümleri çok eğlenceli. Optimizasyon kısmına daha fazla zaman ayrılabilir.', 'The physics and AI parts were great fun. More time could be spent on optimisation.'],
      ['Berk Karaca', 'Türkiye', 5, '2026-01-15', 'Ekip çalışması ve oyun tasarımı dersleri sektöre hazırlıkta çok etkiliydi.', 'The teamwork and game design lessons were very effective preparation for the industry.']
    ],
    'veritabani-sql': [
      ['Eva Müller', 'Almanya', 5, '2026-09-03', 'Sorgu optimizasyonu bölümü işyerimdeki raporların süresini dakikalardan saniyelere indirdi.', 'The query optimisation part brought our report times at work down from minutes to seconds.'],
      ['Hakan Bulut', 'Türkiye', 5, '2026-07-22', 'Kısa ama çok yoğun. Elif Hoca karmaşık JOIN mantığını çok net anlattı.', 'Short but very dense. Complex JOIN logic was explained very clearly.'],
      ['Julia Kamińska', 'Polonya', 5, '2026-05-09', 'NoSQL ile ilişkisel veritabanlarını karşılaştırmak ufkumu açtı.', 'Comparing NoSQL with relational databases really opened my eyes.'],
      ['Sena Uçar', 'Türkiye', 4, '2026-02-27', 'Başlangıç için ideal. Alıştırmalar daha fazla olsa daha da iyi olurdu.', 'Ideal for beginners. More exercises would make it even better.']
    ],
    'ui-ux': [
      ['Noor Visser', 'Hollanda', 5, '2026-10-12', 'Vaka çalışmalarıyla hazırladığım portfolyo sayesinde ürün tasarımcısı olarak işe başladım.', 'Thanks to the case-study portfolio I built, I got a job as a product designer.'],
      ['Elif Tan', 'Türkiye', 5, '2026-08-08', 'Kullanıcı araştırması bölümü tasarıma bakışımı tamamen değiştirdi.', 'The user research part completely changed how I look at design.'],
      ['Maximilian Koch', 'Almanya', 4, '2026-05-30', "Figma prototipleme kısmı harika. Tasarım sistemleri için daha fazla örnek olabilirdi.", 'The Figma prototyping part is great. There could be more examples for design systems.'],
      ['Ozan Yurt', 'Türkiye', 5, '2026-03-06', 'Geliştiricilerle çalışma modülü sayesinde ekip içinde iletişimim çok güçlendi.', 'The working-with-developers module really strengthened my communication in the team.']
    ]
  };
  FE.ornekYorumlar = {};
  Object.keys(Y).forEach(function (slug) {
    FE.ornekYorumlar[slug] = Y[slug].map(function (x) {
      esle(x[4], x[5]);
      return { ad: x[0], ulke: x[1], puan: x[2], tarih: x[3], metin: x[4] };
    });
  });
})();
