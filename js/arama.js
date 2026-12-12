/* =========================================================
   ŞABLON 3 — arama.js
   Navbar'daki büyüteç butonu: kurslar, akademisyenler ve
   sayfalar içinde anlık arama. Kısayollar: Ctrl/⌘ + K ya da "/".
   Ok tuşlarıyla gezilir, Enter ile açılır, Esc ile kapanır.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE, esc = FE.esc;
  var butonlar = document.querySelectorAll('[data-arama]');
  if (!butonlar.length) return;

  /* ---------- Aranacak içerik ---------- */
  /* Türkçe karakter ve büyük/küçük harf farkını yok say: "yapay zeka" = "Yapay Zekâ" */
  function sade(s) {
    return String(s).toLocaleLowerCase('tr-TR')
      .replace(/[âà]/g, 'a').replace(/ı/g, 'i').replace(/[îì]/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g')
      .replace(/[üû]/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c');
  }
  var sayfalar = [
    ['Anasayfa', 'index.html', 'ana sayfa başlangıç'],
    ['Hakkımızda', 'hakkimizda.html', 'kurum tarihçe misyon vizyon değerler 2004'],
    ['Kurslar', 'kurslar.html', 'katalog program eğitim'],
    ['Akademisyenler', 'akademisyenler.html', 'kadro eğitmen hoca öğretim üyesi'],
    ['Kampüsler', 'kampusler.html', 'kampüs harita samsun berlin amsterdam varşova almanya hollanda polonya'],
    ['İletişim', 'iletisim.html', 'adres telefon e-posta mesaj sss soru'],
    ['Sepetim', 'sepet.html', 'sepet ödeme satın al indirim kodu'],
    ['Giriş yap', 'giris.html', 'oturum hesap üye'],
    ['Kayıt ol', 'kayit.html', 'üye ol hesap oluştur'],
    ['Hesabım', 'hesabim.html', 'profil kurslarım ilerleme sertifikalarım şifre değiştir account profile'],
    ['Blog', 'blog.html', 'haber yazı duyuru etkinlik makale news posts'],
    ['Sıkça sorulan sorular', 'sss.html', 'sss soru cevap yardım destek iade ödeme şifre faq help'],
    ['Sertifika doğrulama', 'sertifika.html', 'sertifika doğrula belge numara geçerli certificate verify']
  ];
  var kayitlar = [];
  FE.kurslar.forEach(function (k) {
    var eg = FE.egitmenler[k.egitmen];
    kayitlar.push({ tur: 'kurs', ad: FE.t(k.ad), url: 'kurs-detay.html?kurs=' + k.slug, gorsel: FE.gorsel(k.slug),
      alt: k.etiket.charAt(0) + k.etiket.slice(1).toLocaleLowerCase('tr-TR') + ' · ' + k.seviye + ' · ' + eg.ad, sag: FE.para(k.fiyat),
      metin: sade([k.ad, k.etiket, k.seviye, k.ozet, k.aciklama, k.kazanim.join(' '), eg.ad, eg.sehir, FE.t(k.ozet), FE.t(k.etiket)].join(' ')) });
  });
  Object.keys(FE.egitmenler).forEach(function (s) {
    var a = FE.egitmenler[s];
    kayitlar.push({ tur: 'kisi', ad: a.ad, url: FE.profilLink(s), gorsel: a.foto, alt: a.alan, sag: '',
      metin: sade([a.alan, a.bolum, (a.etiketler || []).join(' '), a.sehir, a.bio].join(' ')) });
  });
  (FE.blog || []).forEach(function (y) {
    var kat = FE.blogKat ? FE.blogKat(y.kat) : null, e = FE.egitmenler[y.yazar] || {};
    kayitlar.push({ tur: 'yazi', ad: FE.t(y.baslik), url: 'yazi.html?yazi=' + y.slug, alt: (kat ? FE.t(kat.ad) + ' · ' : '') + FE.tarih(y.tarih), sag: '',
      metin: sade([y.baslik, y.ozet, FE.t(y.ozet), kat ? kat.ad : '', e.ad, y.icerik.map(function (b) { return [].concat(b[1]).join(' '); }).join(' ')].join(' ')) });
  });
  sayfalar.forEach(function (p) {
    kayitlar.push({ tur: 'sayfa', ad: FE.t(p[0]), url: p[1], alt: p[1], sag: '', metin: sade(p[0] + ' ' + p[2]) });
  });

  /* Her kelime ya adda ya da metinde geçmeli; adda geçen önce gelir */
  function ara(q) {
    var kelimeler = sade(q).split(/\s+/).filter(Boolean);
    if (!kelimeler.length) return [];
    return kayitlar.map(function (r) {
      var ad = sade(r.ad), puan = 0;
      for (var i = 0; i < kelimeler.length; i++) {
        var w = kelimeler[i];
        if (ad.indexOf(w) === 0 || ad.indexOf(' ' + w) > -1) puan += 10;
        else if (ad.indexOf(w) > -1) puan += 6;
        else if (r.metin.indexOf(w) > -1) puan += 2;
        else return null;
      }
      return { r: r, p: puan };
    }).filter(Boolean).sort(function (a, b) { return b.p - a.p; }).map(function (x) { return x.r; });
  }

  /* Eşleşen kısmı vurgula (Türkçe karakterli yazıda da doğru yeri bulur) */
  function vurgula(ad, q) {
    var s = sade(ad), parcalar = sade(q).split(/\s+/).filter(Boolean), isaret = new Array(ad.length).fill(false);
    parcalar.forEach(function (w) {
      var i = s.indexOf(w);
      if (i > -1 && s.length === ad.length) for (var j = i; j < i + w.length; j++) isaret[j] = true;
    });
    var out = '', acik = false;
    for (var i = 0; i < ad.length; i++) {
      if (isaret[i] && !acik) { out += '<mark>'; acik = true; }
      if (!isaret[i] && acik) { out += '</mark>'; acik = false; }
      out += esc(ad.charAt(i));
    }
    return out + (acik ? '</mark>' : '');
  }

  /* ---------- Pencere ---------- */
  var ikonAra = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';
  var ikonSayfa = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg>';
  var ikonYazi = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>';
  var kutu = document.createElement('div');
  kutu.className = 'search';
  kutu.hidden = true;
  kutu.innerHTML =
    '<div class="search-panel" role="dialog" aria-modal="true" aria-label="Sitede ara">' +
      '<div class="search-field">' + ikonAra +
        '<input type="search" placeholder="Kurs, hoca ya da sayfa ara…" aria-label="Arama" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="aramaSonuc">' +
        '<button type="button" class="search-close" aria-label="Aramayı kapat">Esc</button>' +
      '</div>' +
      '<div class="search-body" id="aramaSonuc" role="listbox"></div>' +
      '<div class="search-foot"><span><kbd>↑</kbd><kbd>↓</kbd> gezin</span><span><kbd>Enter</kbd> aç</span><span><kbd>Esc</kbd> kapat</span></div>' +
    '</div>';
  document.body.appendChild(kutu);
  var girdi = kutu.querySelector('input'), govde = kutu.querySelector('.search-body');
  var secili = 0, sonButon = null, gizleZamani;

  function satir(r, q, i) {
    var resim = r.tur === 'sayfa' ? '<span class="sr-ico">' + ikonSayfa + '</span>'
      : r.tur === 'yazi' ? '<span class="sr-ico">' + ikonYazi + '</span>'
      : '<img class="sr-img' + (r.tur === 'kisi' ? ' round' : '') + '" src="' + r.gorsel + '" alt="" width="64" height="64" loading="lazy">';
    return '<a class="sr-item" role="option" id="sr' + i + '" href="' + r.url + '" data-i="' + i + '">' + resim +
      '<span class="sr-text"><b>' + (q ? vurgula(r.ad, q) : esc(r.ad)) + '</b><small>' + esc(r.alt) + '</small></span>' +
      (r.sag ? '<span class="sr-side">' + r.sag + '</span>' : '<span class="sr-arr">→</span>') + '</a>';
  }

  function ciz() {
    var q = girdi.value.trim(), html = '', i = 0;
    if (!q) {
      html = '<div class="sr-group"><h4>Popüler aramalar</h4><div class="sr-chips">' +
        ['Yapay zekâ', 'Python', 'Siber güvenlik', 'Berlin', 'Başlangıç', 'Unity'].map(function (c) {
          return '<button type="button" data-oneri="' + c + '">' + c + '</button>';
        }).join('') + '</div></div>' +
        '<div class="sr-group"><h4>Öne çıkan kurslar</h4>' +
        kayitlar.filter(function (r) { return r.tur === 'kurs'; }).slice(0, 4).map(function (r) { return satir(r, '', i++); }).join('') + '</div>';
    } else {
      var sonuc = ara(q);
      if (!sonuc.length) {
        html = '<div class="sr-empty"><div class="sr-empty-anim" data-lottie="sonuc-yok"></div><b>“' + esc(q) + '” için sonuç bulunamadı.</b><span>Farklı bir kelime dene ya da <a href="kurslar.html">tüm kurslara</a> göz at.</span></div>';
      } else {
        [['kurs', 'Kurslar'], ['kisi', 'Akademisyenler'], ['yazi', 'Blog yazıları'], ['sayfa', 'Sayfalar']].forEach(function (g) {
          var grup = sonuc.filter(function (r) { return r.tur === g[0]; });
          if (grup.length) html += '<div class="sr-group"><h4>' + g[1] + ' <em>' + grup.length + '</em></h4>' +
            grup.map(function (r) { return satir(r, q, i++); }).join('') + '</div>';
        });
      }
    }
    govde.innerHTML = html;
    secili = 0;
    isaretle();
  }

  function ogeler() { return govde.querySelectorAll('.sr-item'); }
  function isaretle(kaydir) {
    var l = ogeler();
    for (var j = 0; j < l.length; j++) l[j].classList.toggle('on', j === secili);
    if (l[secili]) {
      girdi.setAttribute('aria-activedescendant', l[secili].id);
      if (kaydir) l[secili].scrollIntoView({ block: 'nearest' });
    } else girdi.removeAttribute('aria-activedescendant');
  }

  function ac() {
    if (kutu.classList.contains('show')) return;
    clearTimeout(gizleZamani);   /* kapanırken hemen yeniden açıldıysa gizlemeyi iptal et */
    sonButon = document.activeElement;
    document.body.classList.remove('menu-open');
    kutu.hidden = false;
    document.documentElement.classList.add('search-open');
    void kutu.offsetWidth;
    kutu.classList.add('show');
    ciz();
    girdi.focus();
    girdi.select();
  }
  function kapat() {
    if (!kutu.classList.contains('show')) return;
    kutu.classList.remove('show');
    document.documentElement.classList.remove('search-open');
    gizleZamani = setTimeout(function () { kutu.hidden = true; }, 260);
    /* Odağı kutudan çıkar; yoksa kapalı kutudaki girdi "/" kısayolunu yutar */
    if (kutu.contains(document.activeElement)) document.activeElement.blur();
    if (sonButon && sonButon !== document.body && sonButon.focus) sonButon.focus();
  }

  for (var b = 0; b < butonlar.length; b++) butonlar[b].addEventListener('click', ac);
  girdi.addEventListener('input', ciz);
  kutu.querySelector('.search-close').addEventListener('click', kapat);
  kutu.addEventListener('mousedown', function (e) { if (e.target === kutu) kapat(); });
  govde.addEventListener('click', function (e) {
    var o = e.target.closest('[data-oneri]');
    if (o) { girdi.value = o.getAttribute('data-oneri'); ciz(); girdi.focus(); }
  });
  govde.addEventListener('mousemove', function (e) {
    var it = e.target.closest('.sr-item');
    if (it && +it.getAttribute('data-i') !== secili) { secili = +it.getAttribute('data-i'); isaretle(); }
  });

  document.addEventListener('keydown', function (e) {
    var yaziyor = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
    var acik = kutu.classList.contains('show');
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); acik ? kapat() : ac(); return; }
    if (e.key === '/' && !yaziyor && !acik) { e.preventDefault(); ac(); return; }
    if (!acik) return;
    var l = ogeler();
    if (e.key === 'Escape') { e.preventDefault(); kapat(); }
    else if (e.key === 'ArrowDown' && l.length) { e.preventDefault(); secili = (secili + 1) % l.length; isaretle(true); }
    else if (e.key === 'ArrowUp' && l.length) { e.preventDefault(); secili = (secili - 1 + l.length) % l.length; isaretle(true); }
    else if (e.key === 'Enter' && e.target === girdi && l[secili]) { e.preventDefault(); l[secili].click(); }
    else if (e.key === 'Tab') {   /* odağı pencerenin içinde tut */
      var odak = kutu.querySelectorAll('input, button, a[href]'), ilk = odak[0], son = odak[odak.length - 1];
      if (e.shiftKey && document.activeElement === ilk) { e.preventDefault(); son.focus(); }
      else if (!e.shiftKey && document.activeElement === son) { e.preventDefault(); ilk.focus(); }
    }
  });
  /* Geri tuşuyla dönülünce pencere açık kalmasın */
  addEventListener('pageshow', function (e) { if (e.persisted) { kutu.classList.remove('show'); kutu.hidden = true; document.documentElement.classList.remove('search-open'); } });
})();
