/* =========================================================
   ŞABLON 3 — veri.js
   Kurslar, eğitmenler ve tüm sayfaların kullandığı ortak
   yardımcı fonksiyonlar. Fiyat ya da kurs bilgisi değiştirmek
   için yalnızca bu dosyayı düzenlemeniz yeterli.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE = window.FE || {};

  /* ---------- Yardımcılar ---------- */
  /* Hareket azaltılsın mı: sistem ayarı ya da erişilebilirlik panelindeki "Animasyonları durdur" */
  FE.azHareket = function () {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a-hareket');
  };
  FE.para = function (n) { return '₺' + n.toLocaleString('tr-TR'); };
  FE.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  FE.param = function (ad) {
    try { return new URLSearchParams(location.search).get(ad); } catch (e) { return null; }
  };

  /* Tarayıcı deposu (localStorage). Kullanılamazsa sayfa açık kaldığı sürece bellekte tutar. */
  var bellek = {};
  FE.depo = {
    oku: function (k, varsayilan) {
      try { var v = localStorage.getItem(k); return v === null ? varsayilan : JSON.parse(v); }
      catch (e) { return k in bellek ? bellek[k] : varsayilan; }
    },
    yaz: function (k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { bellek[k] = v; }
    },
    sil: function (k) {
      try { localStorage.removeItem(k); } catch (e) { delete bellek[k]; }
    }
  };

  /* Sağ altta kısa bilgi kutusu */
  var toastTimer;
  FE.toast = function (mesaj, linkYazi, linkHref) {
    var t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.innerHTML = '<span class="toast-dot"></span><span>' + FE.esc(mesaj) + '</span>' +
      (linkYazi ? '<a href="' + FE.esc(linkHref) + '">' + FE.esc(linkYazi) + ' →</a>' : '');
    t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
  };

  /* ---------- İkonlar ---------- */
  FE.ikonlar = {
    kod: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
    grafik: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    cip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    kalkan: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    bulut: '<path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9z"/>',
    mobil: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    oyun: '<rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 10v4M5 12h4M15 11h.01M18 13h.01"/>',
    vt: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    kalem: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    sepet: '<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20.5" r="1"/><circle cx="18" cy="20.5" r="1"/>'
  };
  FE.svg = function (ad) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (FE.ikonlar[ad] || '') + '</svg>';
  };

  /* ---------- Eğitmenler ---------- */
  FE.egitmenler = {
    'ayse-kaya': { foto: 'img/akademisyenler/ayse-kaya.jpg', ad: 'Prof. Dr. Ayşe Kaya', bas: 'AK', alan: 'Yapay Zekâ · Berlin', sehir: 'Berlin', yayin: '120+', ogrenci: '9.000+', bio: "Avrupa'da en çok atıf alan YZ araştırmacılarından; öğrencileri dünyanın önde gelen laboratuvarlarında." },
    'mehmet-demir': { foto: 'img/akademisyenler/mehmet-demir.jpg', ad: 'Prof. Dr. Mehmet Demir', bas: 'MD', alan: 'Siber Güvenlik · Varşova', sehir: 'Varşova', yayin: '85+', ogrenci: '6.400+', bio: 'Uluslararası siber tatbikatlarda baş eğitmen; kritik altyapı güvenliğinde 20 yıllık tecrübe.' },
    'elif-sahin': { foto: 'img/akademisyenler/elif-sahin.jpg', ad: 'Doç. Dr. Elif Şahin', bas: 'EŞ', alan: 'Veri Bilimi · Amsterdam', sehir: 'Amsterdam', yayin: '64+', ogrenci: '11.200+', bio: 'Açık kaynak veri kütüphanelerine on yılı aşkın katkı; veriyi hikâyeye dönüştürme ustası.' },
    'can-yildiz': { foto: 'img/akademisyenler/can-yildiz.jpg', ad: 'Dr. Öğr. Üyesi Can Yıldız', bas: 'CY', alan: 'Full-Stack Web · Samsun', sehir: 'Samsun', yayin: '30+', ogrenci: '14.800+', bio: 'Milyonlarca kullanıcılı platformların mimarı; kod incelemeleri öğrenciler arasında efsane.' },
    'zeynep-arslan': { foto: 'img/akademisyenler/zeynep-arslan.jpg', ad: 'Doç. Dr. Zeynep Arslan', bas: 'ZA', alan: 'Bulut & DevOps · Berlin', sehir: 'Berlin', yayin: '48+', ogrenci: '5.700+', bio: 'Büyük ölçekli bulut altyapılarında 15 yıllık deneyim; karmaşık sistemleri sadeleştiriyor.' },
    'burak-celik': { foto: 'img/akademisyenler/burak-celik.jpg', ad: 'Dr. Öğr. Üyesi Burak Çelik', bas: 'BÇ', alan: 'Mobil & Oyun · Amsterdam', sehir: 'Amsterdam', yayin: '22+', ogrenci: '4.300+', bio: 'Ödüllü mobil oyunların baş geliştiricisi; öğrencilerini ilk günden ürün çıkarmaya teşvik ediyor.' }
  };

  /* ---------- Akademisyen profilleri (akademisyen.html) ----------
     egitim / kariyer: [yıl, başlık, kurum]   yayinlar: [başlık, yıl, yayın yeri]
     Not: Şablon içeriğidir; gerçek kadro bilgileriyle değiştirilmelidir. */
  var profiller = {
    'ayse-kaya': {
      bolum: 'Yapay Zekâ Bölüm Başkanı', puan: 4.9, deneyim: 18, etiketler: ['Derin öğrenme', 'NLP', 'MLOps'],
      biyografi: ["Prof. Dr. Ayşe Kaya, Berlin kampüsümüzdeki Yapay Zekâ Enstitüsü'nü kuran ekibin başında. Doğal dil işleme ve büyük dil modellerinin verimli eğitimi üzerine çalışmaları Avrupa'da en çok atıf alanlar arasında.",
        'Derslerinde teoriyi her zaman çalışan bir prototiple bitirir. Öğrencileriyle yürüttüğü açık kaynak projeler bugün yüzlerce şirketin üretim ortamında kullanılıyor.'],
      egitim: [['2008', 'Doktora, Bilgisayar Bilimi', 'Technische Universität Berlin'], ['2004', 'Yüksek Lisans, Yapay Zekâ', 'Orta Doğu Teknik Üniversitesi'], ['2002', 'Lisans, Bilgisayar Mühendisliği', 'Orta Doğu Teknik Üniversitesi']],
      kariyer: [['2016 — bugün', 'Yapay Zekâ Bölüm Başkanı', 'Ferhat Eğitim · Berlin'], ['2011 — 2016', 'Kıdemli Araştırmacı', 'Avrupa Dil Teknolojileri Laboratuvarı'], ['2008 — 2011', 'Doktora Sonrası Araştırmacı', 'TU Berlin']],
      yayinlar: [['Az veriyle büyük dil modellerinin ince ayarı', 2024, 'Uluslararası Makine Öğrenmesi Konferansı'], ['Türkçe için ölçeklenebilir dil modeli değerlendirmesi', 2022, 'Hesaplamalı Dilbilim Dergisi'], ['Üretimde makine öğrenmesi: izlenebilir model hatları', 2019, 'Avrupa Yapay Zekâ Sempozyumu']],
      oduller: ['Avrupa Araştırma Konseyi Genç Araştırmacı Hibesi', 'Yılın Eğitmeni Ödülü — 2023', 'En İyi Makale Ödülü — 2022']
    },
    'mehmet-demir': {
      bolum: 'Siber Güvenlik Operasyon Merkezi Direktörü', puan: 4.9, deneyim: 20, etiketler: ['Sızma testi', 'Kriptografi', 'SOC'],
      biyografi: ["Prof. Dr. Mehmet Demir, Varşova'daki Siber Güvenlik Operasyon Merkezimizi yönetiyor. Yirmi yılı aşkın süredir kritik altyapıların korunması ve olay müdahalesi üzerine çalışıyor.",
        'Uluslararası siber tatbikatlarda baş eğitmen olarak görev alıyor. Öğrencileri, kırmızı ve mavi takım senaryolarını gerçek bir operasyon merkezinin içinde deneyimliyor.'],
      egitim: [['2005', 'Doktora, Bilgi Güvenliği', 'Varşova Teknoloji Üniversitesi'], ['2001', 'Yüksek Lisans, Kriptografi', 'Boğaziçi Üniversitesi'], ['1999', 'Lisans, Elektrik-Elektronik Mühendisliği', 'İstanbul Teknik Üniversitesi']],
      kariyer: [['2018 — bugün', 'SOC Direktörü', 'Ferhat Eğitim · Varşova'], ['2010 — 2018', 'Baş Güvenlik Danışmanı', 'Avrupa Kritik Altyapı Ağı'], ['2005 — 2010', 'Sızma Testi Ekip Lideri', 'Ulusal Bilgi Güvenliği Merkezi']],
      yayinlar: [['Kritik altyapılarda tehdit avcılığı yöntemleri', 2023, 'Bilgi Güvenliği Dergisi'], ['Hafif kriptografik protokollerin saha analizi', 2020, 'Uygulamalı Kriptografi Konferansı'], ['Olay müdahalesinde ekip koordinasyonu', 2017, 'Avrupa Güvenlik Zirvesi']],
      oduller: ['Uluslararası Siber Tatbikat Onur Ödülü', 'Yılın Güvenlik Eğitmeni — 2021']
    },
    'elif-sahin': {
      bolum: 'Veri Bilimi Program Koordinatörü', puan: 5.0, deneyim: 14, etiketler: ['İstatistik', 'Python', 'Görselleştirme'],
      biyografi: ["Doç. Dr. Elif Şahin, Amsterdam kampüsümüzde veri bilimi programını yönetiyor. On yılı aşkın süredir açık kaynak veri kütüphanelerine katkı veriyor.",
        'Karmaşık bulguları herkesin anlayacağı hikâyelere dönüştürmesiyle tanınıyor. Hiç kod yazmamış öğrencileri birkaç hafta içinde kendi analiz raporlarını sunar hale getiriyor.'],
      egitim: [['2012', 'Doktora, İstatistik', 'Amsterdam Üniversitesi'], ['2008', 'Yüksek Lisans, Uygulamalı Matematik', 'Hacettepe Üniversitesi'], ['2006', 'Lisans, İstatistik', 'Hacettepe Üniversitesi']],
      kariyer: [['2019 — bugün', 'Program Koordinatörü', 'Ferhat Eğitim · Amsterdam'], ['2014 — 2019', 'Veri Bilimi Ekip Lideri', 'Avrupa Açık Veri Girişimi'], ['2012 — 2014', 'Araştırma Görevlisi', 'Amsterdam Üniversitesi']],
      yayinlar: [['Okunabilir veri görselleştirmesi için ilkeler', 2024, 'Görsel Analitik Dergisi'], ['Eksik veriyle güvenilir çıkarım', 2021, 'Uygulamalı İstatistik Konferansı'], ['Açık kaynak veri araçlarında sürdürülebilirlik', 2018, 'Açık Bilim Çalıştayı']],
      oduller: ['Öğrenci Oylarıyla Yılın Eğitmeni — 2024', 'Açık Kaynak Katkı Ödülü']
    },
    'can-yildiz': {
      bolum: 'Yazılım Mühendisliği Öğretim Üyesi', puan: 4.9, deneyim: 12, etiketler: ['React', 'Node.js', 'Mimari'],
      biyografi: ["Dr. Öğr. Üyesi Can Yıldız, Samsun merkezimizde full-stack web programını yürütüyor. Milyonlarca kullanıcıya hizmet veren platformların mimarisinde çalıştı.",
        'Kod incelemeleri öğrenciler arasında efsane: her satırın neden yazıldığını sorar. Programını bitirenlerin büyük bölümü ilk üç ay içinde sektörde işe başlıyor.'],
      egitim: [['2015', 'Doktora, Yazılım Mühendisliği', 'Karadeniz Teknik Üniversitesi'], ['2011', 'Yüksek Lisans, Bilgisayar Mühendisliği', 'Ondokuz Mayıs Üniversitesi'], ['2009', 'Lisans, Bilgisayar Mühendisliği', 'Ondokuz Mayıs Üniversitesi']],
      kariyer: [['2020 — bugün', 'Öğretim Üyesi', 'Ferhat Eğitim · Samsun'], ['2015 — 2020', 'Yazılım Mimarı', 'Ölçeklenebilir E-ticaret Platformu'], ['2011 — 2015', 'Kıdemli Geliştirici', 'Bulut Yazılım Ajansı']],
      yayinlar: [['Büyük ön yüz projelerinde bileşen mimarisi', 2023, 'Yazılım Mühendisliği Konferansı'], ['Mikro servislerde gecikme bütçesi', 2020, 'Dağıtık Sistemler Çalıştayı'], ['Kod incelemesinin öğrenmeye etkisi', 2018, 'Bilgisayar Eğitimi Dergisi']],
      oduller: ['En Çok Önerilen Eğitmen — 2023', 'Açık Kaynak Web Projesi Ödülü']
    },
    'zeynep-arslan': {
      bolum: 'Bulut Bilişim Laboratuvarı Yöneticisi', puan: 4.8, deneyim: 15, etiketler: ['Kubernetes', 'CI/CD', 'Dağıtık sistemler'],
      biyografi: ["Doç. Dr. Zeynep Arslan, Berlin kampüsümüzdeki bulut bilişim laboratuvarını yönetiyor. On beş yıldır büyük ölçekli altyapılar tasarlıyor ve işletiyor.",
        'Karmaşık sistemleri sadeleştirmeyi bir sanat olarak görüyor. Öğrencileri kursu, kendi kurdukları ve otomatik dağıtılan bir altyapıyla bitiriyor.'],
      egitim: [['2011', 'Doktora, Dağıtık Sistemler', 'Technische Universität München'], ['2007', 'Yüksek Lisans, Bilgisayar Mühendisliği', 'Bilkent Üniversitesi'], ['2005', 'Lisans, Bilgisayar Mühendisliği', 'Ege Üniversitesi']],
      kariyer: [['2019 — bugün', 'Laboratuvar Yöneticisi', 'Ferhat Eğitim · Berlin'], ['2013 — 2019', 'Altyapı Mühendisliği Müdürü', 'Avrupa Bulut Sağlayıcısı'], ['2011 — 2013', 'Site Güvenilirlik Mühendisi', 'Fintek Şirketi']],
      yayinlar: [['Kubernetes kümelerinde maliyet farkındalıklı ölçekleme', 2023, 'Bulut Bilişim Sempozyumu'], ['Sürekli teslimatta güvenli geri alma stratejileri', 2020, 'DevOps Dergisi'], ['Çok bölgeli sistemlerde tutarlılık', 2016, 'Dağıtık Sistemler Konferansı']],
      oduller: ['Bulut Topluluğu Liderlik Ödülü', 'En İyi Laboratuvar Tasarımı — 2022']
    },
    'burak-celik': {
      bolum: 'Mobil ve Oyun Geliştirme Öğretim Üyesi', puan: 4.8, deneyim: 11, etiketler: ['Flutter', 'Unity', 'C#'],
      biyografi: ["Dr. Öğr. Üyesi Burak Çelik, Amsterdam kampüsümüzde mobil ve oyun geliştirme derslerini veriyor. Milyonlarca kez indirilen ödüllü mobil oyunların baş geliştiricisi.",
        'Öğrencilerini ilk günden bir ürün çıkarmaya teşvik ediyor. Derslerinde yazılan uygulamaların bir kısmı bugün uygulama mağazalarında yayında.'],
      egitim: [['2016', 'Doktora, Etkileşimli Medya', 'Utrecht Üniversitesi'], ['2012', 'Yüksek Lisans, Oyun Teknolojileri', 'Orta Doğu Teknik Üniversitesi'], ['2010', 'Lisans, Yazılım Mühendisliği', 'Yaşar Üniversitesi']],
      kariyer: [['2021 — bugün', 'Öğretim Üyesi', 'Ferhat Eğitim · Amsterdam'], ['2016 — 2021', 'Baş Oyun Geliştiricisi', 'Bağımsız Oyun Stüdyosu'], ['2012 — 2016', 'Mobil Geliştirici', 'Mobil Uygulama Ajansı']],
      yayinlar: [['Mobil oyunlarda oyuncu bağlılığı ölçümü', 2022, 'Oyun Araştırmaları Konferansı'], ['Çapraz platform arayüzlerde performans', 2019, 'Mobil Sistemler Dergisi']],
      oduller: ['Bağımsız Oyun Festivali Jüri Ödülü', 'Mobil Uygulama Tasarım Ödülü']
    }
  };
  Object.keys(profiller).forEach(function (k) {
    var p = profiller[k], e = FE.egitmenler[k];
    for (var a in p) e[a] = p[a];
    e.slug = k;
    e.unvan = e.ad.replace(/\s*[A-ZÇĞİÖŞÜ][a-zçğıöşü]+\s+[A-ZÇĞİÖŞÜ][a-zçğıöşü]+$/, '');
  });
  FE.egitmen = function (slug) { return Object.prototype.hasOwnProperty.call(FE.egitmenler, slug) ? FE.egitmenler[slug] : null; };
  FE.profilLink = function (slug) { return 'akademisyen.html?kisi=' + slug; };

  /* ---------- Kurslar ----------
     mufredat: [modül adı, ders sayısı, açıklama] */
  FE.kurslar = [
    {
      slug: 'full-stack-web', ad: 'Full-Stack Web Geliştirme', kat: 'yazilim', etiket: 'YAZILIM', seviye: 'Orta', ikon: 'kod',
      hafta: 16, ders: 128, ogrenci: 4820, puan: 4.9, yorum: 1240, fiyat: 12900, eski: 18900, egitmen: 'can-yildiz',
      ozet: 'HTML, CSS, JavaScript, React ve Node.js ile uçtan uca web uygulamaları.',
      aciklama: 'Sıfırdan başlayıp canlıya alınmış, gerçek kullanıcıları olan bir ürünle bitiren yoğun bir program. Her hafta kod incelemesi, her modülde bir proje.',
      kazanim: ['Duyarlı ve erişilebilir arayüzler tasarlamak', 'React ile ölçeklenebilir tek sayfa uygulamalar yazmak', "Node.js ile güvenli REST API'ler geliştirmek", 'İlişkisel veritabanı tasarlamak ve sorgulamak', 'Git ile ekip içinde profesyonel çalışmak', 'Projeni bulutta canlıya almak'],
      mufredat: [['Web\'in temelleri: HTML5 & CSS3', 18, 'Semantik HTML, Flexbox, Grid ve duyarlı tasarım.'], ['Modern JavaScript', 24, 'Güncel sözdizimi, asenkron programlama, DOM ve Fetch API.'], ['React ile arayüz geliştirme', 28, "Bileşenler, hook'lar, durum yönetimi ve yönlendirme."], ['Node.js & REST API', 26, 'Express, kimlik doğrulama, PostgreSQL ve ORM kullanımı.'], ['Test, yayınlama ve DevOps temelleri', 16, 'Birim testleri, CI/CD hatları ve bulutta yayınlama.'], ['Bitirme projesi', 16, 'Mentor eşliğinde uçtan uca, canlıya alınan bir ürün.']]
    },
    {
      slug: 'python-veri-bilimi', ad: 'Python ile Veri Bilimi', kat: 'veri', etiket: 'VERİ', seviye: 'Başlangıç', ikon: 'grafik',
      hafta: 12, ders: 96, ogrenci: 6150, puan: 4.9, yorum: 1610, fiyat: 9900, eski: 14900, egitmen: 'elif-sahin',
      ozet: 'Pandas, NumPy ve görselleştirme ile gerçek veri setlerinden anlam çıkarın.',
      aciklama: 'Hiç kod yazmamış olanlar için tasarlandı. İlk haftadan gerçek veriyle çalışır, kursu kendi analiz raporunuzla bitirirsiniz.',
      kazanim: ['Python ile veri işleme betikleri yazmak', 'Dağınık veriyi temizleyip analize hazırlamak', 'Bulguları etkileyici grafiklerle anlatmak', 'Temel istatistiksel testleri yorumlamak', 'İlk tahmin modellerini kurmak', 'Portfolyona eklenecek bir veri projesi tamamlamak'],
      mufredat: [["Python'a sıfırdan giriş", 16, 'Değişkenler, veri yapıları, fonksiyonlar ve Jupyter ortamı.'], ['NumPy ile sayısal hesaplama', 14, 'Diziler, vektörleştirme ve doğrusal cebir temelleri.'], ['Pandas ile veri analizi', 22, 'Veri temizleme, birleştirme, gruplama ve zaman serileri.'], ['Görselleştirme ve hikâye anlatımı', 16, 'Matplotlib, Seaborn ve etkileşimli paneller.'], ['İstatistik ve ilk modeller', 16, "Hipotez testleri, regresyon ve scikit-learn'e giriş."], ['Bitirme projesi', 12, 'Gerçek bir açık veri setiyle uçtan uca analiz raporu.']]
    },
    {
      slug: 'yapay-zeka', ad: 'Yapay Zekâ ve Makine Öğrenmesi', kat: 'veri', etiket: 'YAPAY ZEKÂ', seviye: 'İleri', ikon: 'cip',
      hafta: 20, ders: 160, ogrenci: 3940, puan: 5.0, yorum: 980, fiyat: 16900, eski: 24900, egitmen: 'ayse-kaya',
      ozet: 'Sinir ağları, NLP, bilgisayarlı görü ve modelleri üretime alma.',
      aciklama: "Berlin Yapay Zekâ Enstitüsü'nün araştırmacılarıyla canlı laboratuvar dersleri, gerçek veri setleri ve büyük dil modelleri üzerinde uygulamalı çalışma.",
      kazanim: ['Makine öğrenmesi problemlerini doğru çerçevelemek', 'PyTorch ile derin sinir ağları eğitmek', 'Büyük dil modellerine ince ayar yapmak', 'Görüntü işleme modelleri geliştirmek', 'Modelleri ölçeklenebilir biçimde üretime almak', 'Araştırma makalelerini okuyup uygulamak'],
      mufredat: [['Matematiksel temeller', 20, 'Doğrusal cebir, olasılık ve optimizasyon.'], ['Klasik makine öğrenmesi', 28, 'Regresyon, karar ağaçları, kümeleme ve model değerlendirme.'], ['Derin öğrenme ve sinir ağları', 32, 'PyTorch, geri yayılım, CNN ve düzenlileştirme.'], ['Doğal dil işleme ve büyük dil modelleri', 32, 'Transformer mimarisi, ince ayar ve RAG sistemleri.'], ['Bilgisayarlı görü', 24, 'Nesne tespiti, segmentasyon ve görüntü üretimi.'], ['MLOps ve bitirme projesi', 24, 'Modelleri üretime almak, izlemek ve Berlin laboratuvarında sunum.']]
    },
    {
      slug: 'siber-guvenlik', ad: 'Siber Güvenlik Uzmanlığı', kat: 'altyapi', etiket: 'GÜVENLİK', seviye: 'İleri', ikon: 'kalkan',
      hafta: 18, ders: 140, ogrenci: 2710, puan: 4.8, yorum: 720, fiyat: 15900, eski: 22900, egitmen: 'mehmet-demir',
      ozet: 'Etik hacking, sızma testleri ve canlı saldırı-savunma laboratuvarı.',
      aciklama: 'Varşova Siber Güvenlik Operasyon Merkezi altyapısında, gerçek senaryolarla kırmızı ve mavi takım pratiği.',
      kazanim: ['Kurumsal ağlarda sızma testi yapmak', 'Web uygulamalarındaki zafiyetleri bulup kapatmak', 'Bir güvenlik olayına adım adım müdahale etmek', 'SIEM araçlarıyla tehdit avcılığı yapmak', 'Profesyonel güvenlik raporu yazmak', 'Uluslararası sertifika sınavlarına hazır olmak'],
      mufredat: [['Ağ ve işletim sistemi temelleri', 22, 'TCP/IP, Linux komut satırı ve Windows güvenliği.'], ['Kriptografi ve kimlik yönetimi', 18, 'Şifreleme, PKI ve kimlik doğrulama protokolleri.'], ['Etik hacking ve sızma testi', 34, 'Keşif, zafiyet tarama, istismar ve raporlama.'], ['Web uygulama güvenliği', 24, 'OWASP Top 10, güvenli kod incelemesi ve WAF.'], ['SOC ve olay müdahalesi', 24, 'SIEM, tehdit avcılığı ve adli bilişim.'], ['Kırmızı takım / mavi takım tatbikatı', 18, 'Varşova laboratuvarında canlı saldırı-savunma senaryoları.']]
    },
    {
      slug: 'bulut-devops', ad: 'Bulut Bilişim ve DevOps', kat: 'altyapi', etiket: 'ALTYAPI', seviye: 'Orta', ikon: 'bulut',
      hafta: 14, ders: 112, ogrenci: 3380, puan: 4.8, yorum: 860, fiyat: 13900, eski: 19900, egitmen: 'zeynep-arslan',
      ozet: 'Docker, Kubernetes, CI/CD ve altyapının kod olarak yönetimi.',
      aciklama: 'Gerçek bulut hesaplarında, çok servisli bir uygulamayı sıfırdan kurup otomatikleştirdiğiniz uygulamalı bir program.',
      kazanim: ['Uygulamaları konteynerleştirmek', 'Kubernetes kümelerini yönetmek', 'Terraform ile altyapı kurmak', 'Otomatik CI/CD hatları tasarlamak', 'Sistemleri izlemek ve alarm kurmak', 'Bulut maliyetlerini optimize etmek'],
      mufredat: [['Linux ve ağ temelleri', 16, 'Kabuk betikleri, süreç yönetimi ve ağ yapılandırması.'], ['Docker ile konteynerler', 20, 'İmaj oluşturma, çok aşamalı derleme ve Compose.'], ['Kubernetes', 26, 'Pod, servis, Helm ve otomatik ölçekleme.'], ['Altyapı kod olarak (Terraform)', 18, 'Bulut kaynaklarını tekrar üretilebilir biçimde yönetmek.'], ['CI/CD ve gözlemlenebilirlik', 18, 'GitHub Actions, Prometheus, Grafana ve log yönetimi.'], ['Bitirme projesi', 14, 'Çok servisli bir uygulamayı sıfırdan buluta taşımak.']]
    },
    {
      slug: 'flutter-mobil', ad: 'Flutter ile Mobil Uygulama', kat: 'yazilim', etiket: 'YAZILIM', seviye: 'Başlangıç', ikon: 'mobil',
      hafta: 10, ders: 80, ogrenci: 2960, puan: 4.7, yorum: 640, fiyat: 8900, eski: 12900, egitmen: 'burak-celik',
      ozet: 'Tek kod tabanıyla iOS ve Android uygulamaları geliştirip yayınlayın.',
      aciklama: 'Kursun sonunda kendi uygulamanız App Store ve Google Play mağazalarında yayında olur.',
      kazanim: ['Dart ile temiz ve güvenli kod yazmak', 'iOS ve Android için tek kodla uygulama geliştirmek', 'Akıcı animasyonlu arayüzler tasarlamak', "Uygulamayı API ve Firebase'e bağlamak", 'Durum yönetimini doğru kurgulamak', 'Uygulamanı mağazalarda yayınlamak'],
      mufredat: [['Dart diline giriş', 12, 'Tipler, sınıflar, asenkron yapı ve null güvenliği.'], ['Flutter arayüz temelleri', 18, 'Widget ağacı, yerleşim ve tema yönetimi.'], ['Durum yönetimi ve mimari', 16, 'Provider, Riverpod ve temiz mimari.'], ['Veri, API ve yerel depolama', 16, 'REST servisleri, Firebase ve çevrimdışı çalışma.'], ['Yayınlama', 8, "App Store ve Google Play'e uygulama gönderme."], ['Bitirme projesi', 10, 'Mağazada yayınlanan kendi uygulaman.']]
    },
    {
      slug: 'oyun-unity', ad: 'Oyun Programlama (Unity & C#)', kat: 'yazilim', etiket: 'YAZILIM', seviye: 'Orta', ikon: 'oyun',
      hafta: 12, ders: 96, ogrenci: 1840, puan: 4.8, yorum: 410, fiyat: 10900, eski: 15900, egitmen: 'burak-celik',
      ozet: 'Oyun mekanikleri, fizik, yapay zekâ karakterleri ve çok oyunculu altyapı.',
      aciklama: 'Amsterdam Tasarım ve Oyun Stüdyosu mentorluğunda, yayınlanabilir kalitede bir oyun geliştirirsiniz.',
      kazanim: ['C# ile oyun mantığı kurgulamak', "Unity'de 2D ve 3D sahneler tasarlamak", 'Gerçekçi fizik ve animasyon sistemleri kurmak', 'Akıllı düşman ve NPC davranışları yazmak', 'Çok oyunculu oyun altyapısı geliştirmek', 'Oyununu yayına hazırlamak'],
      mufredat: [['C# programlama', 16, 'Nesne yönelimli programlama ve oyun döngüsü mantığı.'], ['Unity editörü ve sahne tasarımı', 16, "Prefab'ler, ışıklandırma ve kamera sistemleri."], ['Oyun mekanikleri ve fizik', 20, 'Hareket, çarpışma, fizik motoru ve animasyon.'], ['Oyun yapay zekâsı', 14, 'Yol bulma, durum makineleri ve davranış ağaçları.'], ['Çok oyunculu altyapı', 16, 'Ağ senkronizasyonu ve sunucu mimarisi.'], ['Bitirme projesi', 14, 'Stüdyo mentorluğunda yayınlanabilir bir oyun.']]
    },
    {
      slug: 'veritabani-sql', ad: 'Veritabanı Tasarımı ve SQL', kat: 'veri', etiket: 'VERİ', seviye: 'Başlangıç', ikon: 'vt',
      hafta: 8, ders: 64, ogrenci: 5230, puan: 4.9, yorum: 1320, fiyat: 6900, eski: 9900, egitmen: 'elif-sahin',
      ozet: "İlişkisel modelleme, sorgu optimizasyonu ve NoSQL'e giriş.",
      aciklama: 'Her yazılımcının ve veri analistinin ihtiyaç duyduğu temeli sağlam atan, kısa ve yoğun bir program.',
      kazanim: ['Veritabanı şemalarını doğru tasarlamak', 'Karmaşık SQL sorguları yazmak', 'Yavaş sorguları analiz edip hızlandırmak', 'Veri bütünlüğünü korumak', 'SQL ve NoSQL arasında doğru seçimi yapmak', 'Raporlama sorguları hazırlamak'],
      mufredat: [['İlişkisel modelin temelleri', 10, 'Tablolar, anahtarlar ve ER diyagramları.'], ['SQL sorgulama', 16, 'SELECT, JOIN, alt sorgular ve pencere fonksiyonları.'], ['Normalizasyon ve şema tasarımı', 10, 'Normal formlar ve gerçek dünya şemaları.'], ['Performans ve indeksleme', 12, 'Sorgu planları, indeksler ve optimizasyon.'], ["NoSQL'e giriş", 8, 'MongoDB, Redis ve doğru aracı seçmek.'], ['Bitirme projesi', 8, 'Bir e-ticaret veritabanını uçtan uca tasarlamak.']]
    },
    {
      slug: 'ui-ux', ad: 'UI/UX ve Ürün Tasarımı', kat: 'yazilim', etiket: 'TASARIM', seviye: 'Başlangıç', ikon: 'kalem',
      hafta: 10, ders: 80, ogrenci: 2470, puan: 4.8, yorum: 590, fiyat: 8900, eski: 12900, egitmen: 'can-yildiz',
      ozet: 'Kullanıcı araştırması, prototipleme ve tasarım sistemleri.',
      aciklama: 'Araştırmadan prototipe, gerçek bir ürün ekibinin tasarım sürecini birebir deneyimlersiniz.',
      kazanim: ['Kullanıcı ihtiyaçlarını araştırmayla ortaya çıkarmak', 'Net ve anlaşılır kullanıcı akışları kurmak', "Figma'da etkileşimli prototipler hazırlamak", 'Ölçeklenebilir tasarım sistemleri kurmak', 'Geliştiricilerle verimli çalışmak', 'Etkileyici bir UX portfolyosu oluşturmak'],
      mufredat: [['Tasarım düşüncesi', 10, 'Problem tanımı, persona ve kullanıcı yolculuğu.'], ['Kullanıcı araştırması', 14, 'Görüşmeler, anketler ve kullanılabilirlik testleri.'], ['Bilgi mimarisi ve wireframe', 14, 'Akışlar, kart sıralama ve düşük sadakatli taslaklar.'], ['Görsel tasarım ve Figma', 20, 'Tipografi, renk, grid ve etkileşimli prototipler.'], ['Tasarım sistemleri', 12, 'Bileşen kütüphaneleri ve geliştiriciye devir.'], ['Bitirme projesi', 10, 'Vaka çalışmasıyla güçlü bir portfolyo.']]
    }
  ];

  FE.kurs = function (slug) {
    for (var i = 0; i < FE.kurslar.length; i++) if (FE.kurslar[i].slug === slug) return FE.kurslar[i];
    return null;
  };
  /* Kurs fotoğrafı (img/kurslar/<slug>.jpg) */
  FE.gorsel = function (slug) { return 'img/kurslar/' + slug + '.jpg'; };
  FE.indirim = function (k) { return Math.round((1 - k.fiyat / k.eski) * 100); };
})();
