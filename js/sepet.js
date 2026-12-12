                   /* =========================================================
   ŞABLON 3 — sepet.js
   Sepet deposu, "Sepete ekle" butonları, kurs detay sayfası
   ve sepet sayfası. (Ödeme bir demodur; gerçek tahsilat yapılmaz.)
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  var K_SEPET = 'ferhat-sepet';
  var KODLAR = { FERHAT10: 10, SAMSUN20: 20 };   /* indirim kodu: yüzde */

  /* ---------- Sepet deposu ---------- */
  var Sepet = FE.sepet = {
    liste: function () { return FE.depo.oku(K_SEPET, []).filter(function (s) { return FE.kurs(s); }); },
    var: function (slug) { return Sepet.liste().indexOf(slug) > -1; },
    /* secenek.sessiz: sayaç hemen güncellenmez (uçuş animasyonu varınca günceller) */
    ekle: function (slug, secenek) {
      var l = Sepet.liste();
      if (l.indexOf(slug) < 0) { l.push(slug); FE.depo.yaz(K_SEPET, l); }
      if (!(secenek && secenek.sessiz)) rozet(true);
    },
    cikar: function (slug) {
      FE.depo.yaz(K_SEPET, Sepet.liste().filter(function (s) { return s !== slug; }));
      rozet(true);
    },
    bosalt: function () { FE.depo.yaz(K_SEPET, []); rozet(); }
  };

  /* Navbar'daki sepet sayısı */
  function rozet(zipla) {
    var n = Sepet.liste().length;
    $$('.cart-count').forEach(function (b) {
      b.textContent = n;
      b.parentNode.classList.toggle('has', n > 0);
      if (zipla) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
    });
  }
  rozet();

  /* "Sepete ekle" butonunun durumu */
  function butonDurumu(b) {
    var slug = b.getAttribute('data-sepete-ekle');
    var sahip = FE.hesap && FE.hesap.sahip(slug), sepette = Sepet.var(slug);
    b.classList.toggle('added', sepette || sahip);
    b.innerHTML = sahip ? '✓ Kayıtlısın' : sepette ? '✓ Sepette' : (b.getAttribute('data-yazi') || 'Sepete ekle');
  }
  function tumButonlar() {
    $$('[data-sepete-ekle]').forEach(butonDurumu);
    /* Zaten sahip olunan kursta "Hemen satın al" gösterilmez */
    $$('[data-hemen-al]').forEach(function (h) { h.style.display = FE.hesap && FE.hesap.sahip(h.getAttribute('data-hemen-al')) ? 'none' : ''; });
    /* Sahip olunan kursta derse giden bağlantı gösterilir */
    $$('[data-derse-git]').forEach(function (d) {
      var sl = d.getAttribute('data-derse-git'), sahip = FE.hesap && FE.hesap.sahip(sl);
      d.hidden = !sahip;
      if (sahip) {
        var p = FE.hesap.ilerleme(sl);
        d.innerHTML = (p.yuzde === 100 ? 'Dersleri tekrar et' : p.bitti ? 'Derse devam et' : 'Kursa başla') + ' <span class="arr">→</span>';
      }
    });
  }

  /* Kurs kartlarındaki fiyatları veriden doldur */
  $$('[data-fiyat]').forEach(function (el) {
    var k = FE.kurs(el.getAttribute('data-fiyat'));
    if (k) el.innerHTML = '<b>' + FE.para(k.fiyat) + '</b><s>' + FE.para(k.eski) + '</s>';
  });

  document.addEventListener('click', function (e) {
    /* Sepete ekle */
    var b = e.target.closest('[data-sepete-ekle]');
    if (b) {
      e.preventDefault();
      var slug = b.getAttribute('data-sepete-ekle'), k = FE.kurs(slug);
      if (!k) return;
      if (FE.hesap && FE.hesap.sahip(slug)) { FE.toast('Bu kursa zaten kayıtlısın.'); return; }
      if (Sepet.var(slug)) { FE.toast('“' + k.ad + '” zaten sepetinde.', 'Sepete git', 'sepet.html'); return; }
      var bitti = function () { rozet(true); FE.toast('“' + k.ad + '” sepete eklendi.', 'Sepete git', 'sepet.html'); };
      var hedef = sepetButonu();
      Sepet.ekle(slug, { sessiz: !!hedef });
      tumButonlar();
      if (hedef) ucur(b, slug, hedef, bitti); else bitti();
      return;
    }
    /* Hemen satın al: sepete ekler, link sepet sayfasına gider */
    var h = e.target.closest('[data-hemen-al]');
    if (h) {
      var hs = h.getAttribute('data-hemen-al');
      if (FE.hesap && FE.hesap.sahip(hs)) { e.preventDefault(); FE.toast('Bu kursa zaten kayıtlısın.'); return; }
      Sepet.ekle(hs);
    }
  });
  /* =========================================================
     SEPETE UÇAN ÜRÜN
     Ürün fotoğrafı yuvarlak bir kopyaya dönüşür, dönüp küçülerek
     ve bulanık iz bırakarak yay çizip navbar'daki sepete uçar.
     Varınca sepet sallanır, rozet zıplar, mavi dalga yayılır, "+1" belirir.
     ========================================================= */
  var azHareket = window.FE.azHareket();

  /* Görünür bir sepet butonu yoksa (ya da hareket azaltılmışsa) uçuş yapılmaz */
  function sepetButonu() {
    if (azHareket || !document.body.animate) return null;
    var c = $('.cart-btn');
    if (!c) return null;
    var r = c.getBoundingClientRect();
    return r.width && r.bottom > 0 && r.top < innerHeight ? c : null;
  }

  /* Butonun ait olduğu kartın fotoğrafı */
  function kaynakGorsel(b) {
    var kap = b.closest('.course, .buy-card, .d-head, article, .spot');
    var img = kap && kap.querySelector('.c-img img, .c-bg, .buy-visual img');
    if (!img && b.closest('.d-side')) img = $('.buy-visual img');
    return img;
  }

  function ucur(b, slug, sepet, bitince) {
    var img = kaynakGorsel(b), bas;
    if (img) { var ir = img.closest('.c-img, .buy-visual') || img; bas = ir.getBoundingClientRect(); }
    else { var br = b.getBoundingClientRect(); bas = { left: br.left + br.width / 2 - 36, top: br.top + br.height / 2 - 36, width: 72, height: 72 }; }
    var hr = sepet.getBoundingClientRect();
    var D = 72;                                         /* yuvarlağın çapı */
    var x0 = bas.left + bas.width / 2, y0 = bas.top + bas.height / 2;
    var x1 = hr.left + hr.width / 2, y1 = hr.top + hr.height / 2;
    var src = img ? (img.currentSrc || img.src) : FE.gorsel(slug);

    var fly = document.createElement('div');
    fly.className = 'fly';
    fly.innerHTML = '<img src="' + src + '" alt="">';
    fly.style.width = bas.width + 'px'; fly.style.height = bas.height + 'px';
    fly.style.left = bas.left + 'px'; fly.style.top = bas.top + 'px';
    document.body.appendChild(fly);

    /* 1) Dönüşüm: kartın görselinden yuvarlak kopyaya (fotoğraf ezilmesin diye
       ölçek yerine boyut ve konum canlandırılır; tek öğe olduğu için hafif) */
    var morf = fly.animate([
      { left: bas.left + 'px', top: bas.top + 'px', width: bas.width + 'px', height: bas.height + 'px', borderRadius: '16px', boxShadow: '0 0 0 0 rgba(143,184,222,0)' },
      { left: (x0 - D / 2) + 'px', top: (y0 - D / 2) + 'px', width: D + 'px', height: D + 'px', borderRadius: '50%', boxShadow: '0 0 0 2px rgba(143,184,222,.85), 0 12px 30px -6px rgba(0,0,0,.6)' }
    ], { duration: 260, easing: 'cubic-bezier(.22,.9,.3,1)', fill: 'forwards' });

    /* Aşama geçişi zamanlayıcıyla: animasyon olayı gecikse de akış takılmaz */
    setTimeout(function () {
      /* Kopyayı merkezden yönetilen sabit bir yuvarlağa çevir */
      morf.cancel();
      fly.className = 'fly round';
      fly.style.width = fly.style.height = D + 'px';
      fly.style.left = '0'; fly.style.top = '0';
      fly.style.transform = 'translate(' + (x0 - D / 2) + 'px,' + (y0 - D / 2) + 'px)';

      /* 2) Uçuş: ikinci dereceden Bézier yayı. Kontrol noktası yolun ortasından
         dik yönde (yukarı, eşitse sola) itilir; kart sepetin tam altında olsa da yay belirgin olur. */
      var vx = x1 - x0, vy = y1 - y0, uz = Math.hypot(vx, vy) || 1;
      var nx = -vy / uz, ny = vx / uz;
      if (ny > 0.01 || (Math.abs(ny) <= 0.01 && nx > 0)) { nx = -nx; ny = -ny; }
      var bukum = Math.max(110, uz * 0.32);
      var cx = (x0 + x1) / 2 + nx * bukum, cy = (y0 + y1) / 2 + ny * bukum;
      var SURE = 760, t0 = performance.now(), sonIz = 0;
      function adim() {
        var now = performance.now(), p = Math.min((now - t0) / SURE, 1);
        var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;   /* yavaş-hızlı-yavaş */
        var u = 1 - e;
        var x = u * u * x0 + 2 * u * e * cx + e * e * x1;
        var y = u * u * y0 + 2 * u * e * cy + e * e * y1;
        var s = 1 - e * 0.78, r = e * 540;
        fly.style.transform = 'translate(' + (x - D / 2) + 'px,' + (y - D / 2) + 'px) rotate(' + r + 'deg) scale(' + s + ')';
        /* Bulanık iz: kısa aralıklarla solan hayalet yuvarlaklar */
        if (now - sonIz > 20 && p < 0.96) { sonIz = now; izBirak(x, y, D * s, src); }
        if (p < 1) requestAnimationFrame(adim);
        else { fly.remove(); vardi(sepet); bitince(); }
      }
      requestAnimationFrame(adim);
    }, 270);
  }

  /* Bulanık iz: kopyanın o anki yerinde solup kaybolan hayalet yuvarlak */
  function izBirak(x, y, cap, src) {
    var iz = document.createElement('span');
    iz.className = 'fly-trail';
    iz.style.width = iz.style.height = cap + 'px';
    iz.style.left = (x - cap / 2) + 'px'; iz.style.top = (y - cap / 2) + 'px';
    iz.style.backgroundImage = 'url("' + src + '")';
    document.body.appendChild(iz);
    iz.animate([{ opacity: 0.45, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.55)' }], { duration: 420, easing: 'ease-out', fill: 'forwards' });
    setTimeout(function () { iz.remove(); }, 450);
  }

  /* 3) Varış: sallanma + dalga + "+1" (rozet zıplaması bitince() içinde) */
  function vardi(sepet) {
    sepet.classList.remove('shake'); void sepet.offsetWidth; sepet.classList.add('shake');
    var dalga = document.createElement('span');
    dalga.className = 'cart-wave';
    sepet.appendChild(dalga);
    var arti = document.createElement('span');
    arti.className = 'cart-plus';
    arti.textContent = '+1';
    sepet.appendChild(arti);
    setTimeout(function () { dalga.remove(); arti.remove(); sepet.classList.remove('shake'); }, 1100);
  }

  document.addEventListener('fe:oturum', tumButonlar);
  addEventListener('pageshow', function () { rozet(); tumButonlar(); });
  /* Akademisyen sayfası da aynı kartları ve buton durumlarını kullanır */
  FE.kursKarti = function (x, i) { return kart(x, i); };
  FE.sepetButonlari = tumButonlar;

  /* =========================================================
     KURS DETAY SAYFASI
     ========================================================= */
  var detay = $('#kursDetay');
  if (detay) {
    var k = FE.kurs(FE.param('kurs'));
    if (!k) {
      detay.innerHTML =
        '<section class="page-head"><div class="container"><span class="label blur-in">404</span>' +
        '<h1 class="blur-in" style="--d:.08s">Kurs <span class="shine">bulunamadı.</span></h1>' +
        '<p class="sub blur-in" style="--d:.16s">Aradığın kurs kaldırılmış ya da bağlantı hatalı olabilir.</p>' +
        '<div class="blur-in" style="--d:.24s;margin-top:34px"><a href="kurslar.html" class="btn btn-primary">Tüm kurslara dön <span class="arr">→</span></a></div></div></section>';
    } else {
      document.title = FE.t(k.ad) + ' | Ferhat Eğitim Kurumları';
      var eg = FE.egitmenler[k.egitmen];
      var benzer = FE.kurslar.filter(function (x) { return x.kat === k.kat && x.slug !== k.slug; }).slice(0, 3);
      detay.innerHTML =
        '<section class="d-head"><div class="container d-grid">' +
          '<div class="d-main">' +
            '<nav class="crumb blur-in" aria-label="Konum"><a href="index.html">Anasayfa</a><span>/</span><a href="kurslar.html">Kurslar</a><span>/</span><b>' + FE.esc(k.ad) + '</b></nav>' +
            '<span class="label blur-in" style="--d:.05s">' + k.etiket + ' · ' + k.seviye.toLocaleUpperCase('tr-TR') + '</span>' +
            '<h1 class="blur-in" style="--d:.1s">' + FE.esc(k.ad) + '</h1>' +
            '<p class="sub blur-in" style="--d:.15s">' + FE.esc(k.ozet) + ' ' + FE.esc(k.aciklama) + '</p>' +
            '<div class="d-chips blur-in" style="--d:.2s">' +
              '<span><b>★ ' + k.puan.toFixed(1) + '</b> (' + k.yorum.toLocaleString(FE.yerel) + ' yorum)</span>' +
              '<span><b>' + k.ogrenci.toLocaleString(FE.yerel) + '</b> öğrenci</span>' +
              '<span><b>' + k.hafta + '</b> hafta · <b>' + k.ders + '</b> ders</span>' +
              '<a href="' + FE.profilLink(k.egitmen) + '">Eğitmen: <b>' + FE.esc(eg.ad) + '</b></a>' +
            '</div>' +

            '<div class="d-block blur-in"><h2>Neler öğreneceksin?</h2><ul class="learn">' +
              k.kazanim.map(function (x) { return '<li>' + FE.esc(x) + '</li>'; }).join('') +
            '</ul></div>' +

            '<div class="d-block"><h2 class="blur-in">Müfredat <small>' + k.mufredat.length + ' modül · ' + k.ders + ' ders</small></h2><div class="faq curriculum">' +
              k.mufredat.map(function (m, i) {
                return '<div class="faq-item blur-in" style="--d:' + (i * 0.05) + 's"><button class="faq-q" aria-expanded="false"><span><i>' + String(i + 1).padStart(2, '0') + '</i>' + FE.esc(m[0]) + '</span><em>' + m[1] + ' ders</em></button>' +
                  '<div class="faq-a"><p>' + FE.esc(m[2]) + '</p></div></div>';
              }).join('') +
            '</div></div>' +

            '<div class="d-block blur-in"><h2>Eğitmenin</h2><div class="spot d-teacher">' +
              '<div class="avatar"><img src="' + eg.foto + '" alt="' + FE.esc(eg.ad) + '" width="400" height="400" loading="lazy"></div>' +
              '<div><h3><a href="' + FE.profilLink(k.egitmen) + '">' + FE.esc(eg.ad) + '</a></h3><span class="role">' + FE.esc(eg.alan) + '</span><p>' + FE.esc(eg.bio) + '</p>' +
              '<div class="facts"><span><b>' + eg.yayin + '</b>yayın</span><span><b>' + eg.ogrenci + '</b>öğrenci</span><a class="more-link" href="' + FE.profilLink(k.egitmen) + '">Profili gör <span class="arr">→</span></a></div></div>' +
            '</div></div>' +

            '<div class="d-block reviews" id="yorumlar" data-kurs="' + k.slug + '"></div>' +
          '</div>' +

          '<aside class="d-side"><div class="spot buy-card blur-in" style="--d:.15s">' +
            '<div class="buy-visual"><img src="' + FE.gorsel(k.slug) + '" alt="' + FE.esc(k.ad) + '" width="900" height="560"><div class="icon">' + FE.svg(k.ikon) + '</div></div>' +
            '<div class="buy-price"><b>' + FE.para(k.fiyat) + '</b><s>' + FE.para(k.eski) + '</s><span class="off">%' + FE.indirim(k) + ' indirim</span></div>' +
            '<button type="button" class="btn btn-primary block" data-sepete-ekle="' + k.slug + '">Sepete ekle</button>' +
            '<a href="sepet.html" class="btn btn-ghost block" data-hemen-al="' + k.slug + '">Hemen satın al</a>' +
            '<a href="ders.html?kurs=' + k.slug + '" class="btn btn-primary block" data-derse-git="' + k.slug + '" hidden>Kursa başla</a>' +
            '<ul class="buy-list">' +
              '<li><span>Süre</span><b>' + k.hafta + ' hafta · ' + k.ders + ' ders</b></li>' +
              '<li><span>Seviye</span><b>' + k.seviye + '</b></li>' +
              '<li><span>Sertifika</span><b>Avrupa onaylı · AKTS</b></li>' +
              '<li><span>Dil</span><b>Türkçe &amp; İngilizce</b></li>' +
              '<li><span>Kampüs</span><b>Online + ' + eg.sehir + '</b></li>' +
            '</ul>' +
            '<p class="buy-note">30 gün koşulsuz iade garantisi</p>' +
          '</div></aside>' +
        '</div></section>' +

        (benzer.length ? '<section class="d-similar"><div class="container"><div class="sec-head"><span class="label blur-in">Benzer kurslar</span>' +
          '<h2 class="title blur-in">Bunlar da <span class="shine">ilgini çekebilir.</span></h2></div><div class="course-grid">' +
          benzer.map(function (x, i) { return kart(x, i); }).join('') + '</div></div></section>' : '');
      tumButonlar();
    }
  }

  /* Kurs kartı (benzer kurslar için) */
  function kart(x, i) {
    return '<article class="spot course blur-in" style="--d:' + (i * 0.08) + 's">' +
      '<div class="c-img"><img src="' + FE.gorsel(x.slug) + '" alt="' + FE.esc(x.ad) + '" width="900" height="560" loading="lazy"></div>' +
      '<div class="icon">' + FE.svg(x.ikon) + '</div><span class="cat">' + x.etiket + ' · ' + x.seviye.toLocaleUpperCase('tr-TR') + '</span>' +
      '<h3><a href="kurs-detay.html?kurs=' + x.slug + '" class="stretch">' + FE.esc(x.ad) + '</a></h3><p>' + FE.esc(x.ozet) + '</p>' +
      '<div class="meta"><span><b>' + x.hafta + '</b> hafta</span><span><b>' + x.ogrenci.toLocaleString(FE.yerel) + '</b> öğrenci</span><span>★ <b>' + x.puan.toFixed(1) + '</b></span></div>' +
      '<div class="buy"><span class="price"><b>' + FE.para(x.fiyat) + '</b><s>' + FE.para(x.eski) + '</s></span><button type="button" class="add-btn" data-sepete-ekle="' + x.slug + '">Sepete ekle</button></div>' +
      '</article>';
  }

  /* =========================================================
     SEPET SAYFASI
     ========================================================= */
  var sepetKutu = $('#sepet');
  if (sepetKutu) {
    var kod = null;   /* uygulanan indirim kodu */

    function bosCiz() {
      sepetKutu.innerHTML =
        '<div class="spot cart-empty blur-in in">' +
          '<div class="empty-anim" data-lottie="bos-sepet"></div>' +
          '<h2>Sepetin şu an boş.</h2><p>Kariyerine yön verecek kursu bulmak için kataloğa göz at.</p>' +
          '<a href="kurslar.html" class="btn btn-primary">Kursları keşfet <span class="arr">→</span></a>' +
        '</div>';
    }

    function satir(k, i) {
      var eg = FE.egitmenler[k.egitmen];
      return '<div class="spot cart-item blur-in" style="--d:' + (i * 0.06) + 's" data-slug="' + k.slug + '">' +
        '<div class="ci-img"><img src="' + FE.gorsel(k.slug) + '" alt="" width="900" height="560" loading="lazy"></div>' +
        '<div class="ci-info"><span class="cat">' + k.etiket + ' · ' + k.seviye.toLocaleUpperCase('tr-TR') + '</span>' +
          '<h3><a href="kurs-detay.html?kurs=' + k.slug + '">' + FE.esc(k.ad) + '</a></h3>' +
          '<span class="ci-meta">' + FE.esc(eg.ad) + ' · ' + k.hafta + ' hafta · ★ ' + k.puan.toFixed(1) + '</span></div>' +
        '<div class="ci-price"><b>' + FE.para(k.fiyat) + '</b><s>' + FE.para(k.eski) + '</s></div>' +
        '<button type="button" class="ci-remove" aria-label="' + FE.esc(k.ad) + ' kursunu sepetten çıkar" data-cikar="' + k.slug + '">×</button>' +
      '</div>';
    }

    function hesapla() {
      var l = Sepet.liste().map(FE.kurs), eski = 0, yeni = 0;
      l.forEach(function (k) { eski += k.eski; yeni += k.fiyat; });
      var kodInd = kod ? Math.round(yeni * KODLAR[kod] / 100) : 0;
      return { adet: l.length, eski: eski, kampanya: eski - yeni, kodInd: kodInd, toplam: yeni - kodInd };
    }

    function ozetGuncelle() {
      var h = hesapla(), oz = $('.summary', sepetKutu);
      if (!oz) return;
      $('[data-o="adet"]', oz).textContent = h.adet + ' kurs';
      $('[data-o="eski"]', oz).textContent = FE.para(h.eski);
      $('[data-o="kampanya"]', oz).textContent = '−' + FE.para(h.kampanya);
      var kodSatir = $('[data-o="kodsatir"]', oz);
      kodSatir.hidden = !kod;
      if (kod) { $('[data-o="kodad"]', oz).textContent = kod + ' (%' + KODLAR[kod] + ')'; $('[data-o="kod"]', oz).textContent = '−' + FE.para(h.kodInd); }
      $('[data-o="toplam"]', oz).textContent = FE.para(h.toplam);
      var u = FE.hesap.aktif();
      $('[data-o="not"]', oz).innerHTML = u ? (FE.dil === 'en' ? 'Courses will be added to <b>' + FE.esc(u.eposta) + '</b>.' : 'Ödeme <b>' + FE.esc(u.eposta) + '</b> hesabına tanımlanacak.') : 'Ödeme için <a href="giris.html?donus=sepet.html">giriş yapman</a> gerekir.';
    }

    function doluCiz() {
      var l = Sepet.liste().map(FE.kurs);
      sepetKutu.innerHTML =
        '<div class="cart">' +
          '<div class="cart-items">' + l.map(satir).join('') + '</div>' +
          '<aside class="spot summary blur-in" style="--d:.1s">' +
            '<h2>Sipariş özeti</h2>' +
            '<div class="s-row"><span>Kurs sayısı</span><b data-o="adet"></b></div>' +
            '<div class="s-row"><span>Liste fiyatı</span><b data-o="eski"></b></div>' +
            '<div class="s-row good"><span>Kampanya indirimi</span><b data-o="kampanya"></b></div>' +
            '<div class="s-row good" data-o="kodsatir" hidden><span data-o="kodad"></span><b data-o="kod"></b></div>' +
            '<form class="coupon" novalidate><input type="text" placeholder="İndirim kodu" aria-label="İndirim kodu" autocomplete="off"><button type="submit">Uygula</button></form>' +
            '<p class="coupon-msg" aria-live="polite">İpucu: <b>FERHAT10</b> kodunu dene.</p>' +
            '<div class="s-total"><span>Toplam</span><b data-o="toplam"></b></div>' +
            '<button type="button" class="btn btn-primary block" data-odeme>Ödemeye geç <span class="arr">→</span></button>' +
            '<p class="s-note" data-o="not"></p>' +
            '<p class="s-secure">Demo ödeme — gerçek tahsilat yapılmaz.</p>' +
          '</aside>' +
        '</div>';
      ozetGuncelle();
    }

    function ciz() { if (Sepet.liste().length) doluCiz(); else bosCiz(); }
    ciz();
    document.addEventListener('fe:oturum', ozetGuncelle);

    /* Kurs çıkar (kayarak kaybolur) */
    sepetKutu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cikar]');
      if (b) {
        var row = b.closest('.cart-item'), slug = b.getAttribute('data-cikar');
        Sepet.cikar(slug);
        row.style.height = row.offsetHeight + 'px';
        void row.offsetWidth;
        row.classList.add('removing');
        setTimeout(function () {
          row.remove();
          if (!Sepet.liste().length) { kod = null; bosCiz(); } else ozetGuncelle();
        }, 520);
        FE.toast('Kurs sepetten çıkarıldı.');
        return;
      }
      if (e.target.closest('[data-odeme]')) odeme();
    });

    /* İndirim kodu */
    sepetKutu.addEventListener('submit', function (e) {
      if (!e.target.classList.contains('coupon')) return;
      e.preventDefault();
      var inp = $('input', e.target), v = inp.value.trim().toLocaleUpperCase('tr-TR').replace(/İ/g, 'I'), msg = $('.coupon-msg', sepetKutu);
      if (Object.prototype.hasOwnProperty.call(KODLAR, v)) {
        kod = v; msg.className = 'coupon-msg ok'; msg.textContent = '✓ ' + v + ' uygulandı: %' + KODLAR[v] + ' ek indirim.';
        inp.value = '';
      } else {
        msg.className = 'coupon-msg bad'; msg.textContent = 'Bu kod geçerli değil.';
      }
      ozetGuncelle();
    });

    /* Ödeme (demo) */
    function odeme() {
      var u = FE.hesap.aktif();
      if (!u) { FE.toast('Ödeme için önce giriş yapmalısın.'); setTimeout(function () { location.href = 'giris.html?donus=sepet.html'; }, 900); return; }
      var l = Sepet.liste(), h = hesapla();
      FE.hesap.siparisEkle({
        kalemler: l.map(FE.kurs).filter(Boolean).map(function (c) { return { slug: c.slug, ad: c.ad, fiyat: c.fiyat, liste: c.eski }; }),
        liste: h.eski, kampanya: h.kampanya, kod: kod, kodYuzde: kod ? KODLAR[kod] : 0, kodInd: h.kodInd, toplam: h.toplam
      });
      FE.hesap.kurslarEkle(l);
      Sepet.bosalt();
      var m = document.createElement('div');
      m.className = 'modal';
      m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
      m.innerHTML = '<div class="spot modal-box">' +
        '<div class="pay-anim" data-lottie="basarili"></div>' +
        '<h2>Ödeme tamamlandı!</h2>' +
        '<p>Tebrikler ' + FE.esc(u.ad.split(/\s+/)[0]) + ', <b>' + l.length + ' kurs</b> hesabına eklendi. Ödenen tutar: <b>' + FE.para(h.toplam) + '</b></p>' +
        '<div class="modal-actions"><a href="kurslar.html" class="btn btn-primary">Kurslara dön <span class="arr">→</span></a><button type="button" class="btn btn-ghost" data-kapat>Kapat</button></div>' +
      '</div>';
      document.body.appendChild(m);
      requestAnimationFrame(function () { m.classList.add('show'); });
      kod = null; bosCiz();
      m.addEventListener('click', function (e) {
        if (e.target === m || e.target.closest('[data-kapat]')) { m.classList.remove('show'); setTimeout(function () { m.remove(); }, 400); }
      });
    }
  }
})();
