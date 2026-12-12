/* =========================================================
   ŞABLON 3 — yorumlar.js
   Kurs detay sayfasındaki "Öğrenci yorumları" bölümü.
   - Puan özeti ve yıldız dağılımı
   - Örnek yorumlar (icerik.js) + ziyaretçinin yorumları
   - Yorum formu: yalnızca giriş yapmış ve kursu satın almış
     kullanıcılar yazabilir; kendi yorumunu silebilir.
   Yorumlar bu tarayıcıda (localStorage) saklanır.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE, esc = FE.esc;
  var kutu = document.getElementById('yorumlar');
  if (!kutu) return;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  var K_YORUM = 'ferhat-yorumlar', ILK = 3;
  var slug = kutu.getAttribute('data-kurs'), kurs = FE.kurs(slug);
  if (!kurs) return;
  var sira = 'yeni', hepsi = false;

  function kayitli() { return FE.depo.oku(K_YORUM, []); }
  function benimki() {
    var k = FE.hesap.aktif(); if (!k) return null;
    return kayitli().filter(function (y) { return y.kurs === slug && y.eposta === k.eposta; })[0] || null;
  }
  function liste() {
    var l = kayitli().filter(function (y) { return y.kurs === slug; }).map(function (y) {
      return { ad: y.ad, ulke: '', puan: y.puan, tarih: y.tarih, metin: y.metin, eposta: y.eposta };
    }).concat(FE.ornekYorumlar[slug] || []);
    l.sort(function (a, b) {
      if (sira === 'yuksek') return b.puan - a.puan || (b.tarih > a.tarih ? 1 : -1);
      if (sira === 'dusuk') return a.puan - b.puan || (b.tarih > a.tarih ? 1 : -1);
      return b.tarih > a.tarih ? 1 : -1;
    });
    return l;
  }

  /* Kursun toplam puanından yaklaşık yıldız dağılımı + ziyaretçi yorumları */
  function dagilim() {
    var tablo = { '5.0': [96, 3, 1, 0, 0], '4.9': [89, 8, 2, 1, 0], '4.8': [82, 13, 3, 1, 1], '4.7': [76, 17, 4, 2, 1] };
    var oran = tablo[kurs.puan.toFixed(1)] || tablo['4.8'];
    var sayi = oran.map(function (o) { return Math.round(kurs.yorum * o / 100); });
    var top = kurs.puan * kurs.yorum, adet = kurs.yorum;
    kayitli().filter(function (y) { return y.kurs === slug; }).forEach(function (y) { sayi[5 - y.puan]++; top += y.puan; adet++; });
    return { sayi: sayi, adet: adet, ort: top / adet };
  }

  function yildiz(p, buyuk) {
    var s = '';
    for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= Math.round(p) ? 'on' : '') + '">★</i>';
    return '<span class="stars' + (buyuk ? ' big' : '') + '" aria-label="' + p + ' / 5">' + s + '</span>';
  }

  function kart(y) {
    var mine = y.eposta && FE.hesap.aktif() && y.eposta === FE.hesap.aktif().eposta;
    return '<article class="rv spot' + (mine ? ' mine' : '') + '">' +
      '<header>' + (mine ? FE.hesap.avatarHTML(FE.hesap.aktif()) : '<span class="ava">' + esc(FE.hesap.basHarf(y.ad)) + '</span>') +
        '<div><b translate="no">' + esc(y.ad) + '</b><span>' + (y.ulke ? esc(y.ulke) + ' · ' : '') + esc(FE.tarih(y.tarih)) + '</span></div>' +
        yildiz(y.puan) + '</header>' +
      '<p>' + esc(y.metin) + '</p>' +
      (mine ? '<footer><span class="rv-you">Senin yorumun</span><button type="button" class="rv-del" data-yorum-sil>Yorumu sil</button></footer>' : '') +
    '</article>';
  }

  function form() {
    var k = FE.hesap.aktif();
    if (!k) return '<div class="rv-lock"><span>✎</span><p><b>Yorum yazmak için giriş yap.</b> Kursu alan öğrenciler deneyimlerini paylaşabilir.</p>' +
      '<a class="btn btn-ghost" href="giris.html?donus=' + encodeURIComponent('kurs-detay.html?kurs=' + slug) + '">Giriş yap</a></div>';
    if (!FE.hesap.sahip(slug)) return '<div class="rv-lock"><span>✎</span><p><b>Yalnızca kursu alanlar yorum yazabilir.</b> Bu kursa kaydolduğunda deneyimini paylaşabilirsin.</p></div>';
    if (benimki()) return '';
    return '<form class="rv-form spot" novalidate><h3>Deneyimini paylaş</h3>' +
      '<div class="rv-pick" role="radiogroup" aria-label="Puanın">' +
        [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" role="radio" aria-checked="false" data-puan="' + n + '" aria-label="' + n + ' yıldız">★</button>'; }).join('') +
        '<span class="rv-pick-text">Puan seç</span></div>' +
      '<div class="field"><label for="rvMetin" class="sr-only">Yorumun</label><textarea id="rvMetin" rows="4" maxlength="600" placeholder="Kurs sana neler kattı? (en az 20 karakter)"></textarea><small></small></div>' +
      '<div class="rv-form-foot"><span class="rv-count">0 / 600</span><button type="submit" class="btn btn-primary">Yorumu gönder</button></div>' +
    '</form>';
  }

  function ciz(odak) {
    var d = dagilim(), l = liste(), gorunen = hepsi ? l : l.slice(0, ILK);
    kutu.innerHTML =
      '<h2 class="blur-in in">Öğrenci yorumları <small>' + FE.sayi(d.adet) + ' değerlendirme</small></h2>' +
      '<div class="rv-top">' +
        '<div class="rv-score spot"><b>' + d.ort.toFixed(1) + '</b>' + yildiz(d.ort, true) + '<span>Kurs puanı</span></div>' +
        '<div class="rv-bars">' + d.sayi.map(function (n, i) {
          var yuzde = d.adet ? n / d.adet * 100 : 0;
          return '<div class="rv-bar"><span>' + (5 - i) + ' ★</span><div class="bar"><i style="width:0" data-w="' + yuzde.toFixed(1) + '%"></i></div><em>%' + Math.round(yuzde) + '</em></div>';
        }).join('') + '</div>' +
      '</div>' +
      form() +
      '<div class="rv-tools"><span>' + l.length + ' yorum gösteriliyor</span>' +
        '<label class="rv-sort"><span>Sırala:</span><select data-sirala>' +
          '<option value="yeni"' + (sira === 'yeni' ? ' selected' : '') + '>En yeni</option>' +
          '<option value="yuksek"' + (sira === 'yuksek' ? ' selected' : '') + '>En yüksek puan</option>' +
          '<option value="dusuk"' + (sira === 'dusuk' ? ' selected' : '') + '>En düşük puan</option>' +
        '</select></label></div>' +
      '<div class="rv-list">' + gorunen.map(kart).join('') + '</div>' +
      (l.length > ILK ? '<button type="button" class="btn btn-ghost rv-more" data-daha>' + (hepsi ? 'Daha az göster' : 'Daha fazla göster') + '</button>' : '');
    /* çubuklar ekrana gelince dolar */
    var bars = $$('.rv-bar i', kutu);
    var io = new IntersectionObserver(function (g) {
      if (!g[0].isIntersecting) return;
      bars.forEach(function (b, i) { setTimeout(function () { b.style.width = b.getAttribute('data-w'); }, i * 90); });
      io.disconnect();
    }, { threshold: 0.3 });
    io.observe($('.rv-bars', kutu));
    if (odak) { var o = $(odak, kutu); if (o) o.focus(); }
  }
  ciz();
  document.addEventListener('fe:oturum', function () { ciz(); });

  /* ---------- Etkileşimler ---------- */
  var secilen = 0;
  kutu.addEventListener('click', function (e) {
    var p = e.target.closest('[data-puan]');
    if (p) {
      secilen = +p.getAttribute('data-puan');
      $$('[data-puan]', kutu).forEach(function (b) { var on = +b.getAttribute('data-puan') <= secilen; b.classList.toggle('on', on); b.setAttribute('aria-checked', +b.getAttribute('data-puan') === secilen); });
      $('.rv-pick-text', kutu).textContent = FE.t(['', 'Hiç beğenmedim', 'Beklentimin altında', 'İdare eder', 'Çok iyi', 'Mükemmel'][secilen]);
      $('.rv-pick', kutu).classList.remove('error');
      return;
    }
    if (e.target.closest('[data-daha]')) { hepsi = !hepsi; ciz('[data-daha]'); return; }
    if (e.target.closest('[data-yorum-sil]')) {
      var k = FE.hesap.aktif();
      FE.depo.yaz(K_YORUM, kayitli().filter(function (y) { return !(y.kurs === slug && y.eposta === k.eposta); }));
      ciz(); FE.toast(FE.t('Yorumun silindi.'));
    }
  });
  kutu.addEventListener('change', function (e) {
    if (e.target.matches('[data-sirala]')) { sira = e.target.value; ciz('[data-sirala]'); }
  });
  kutu.addEventListener('input', function (e) {
    if (e.target.id === 'rvMetin') $('.rv-count', kutu).textContent = e.target.value.length + ' / 600';
  });
  kutu.addEventListener('mouseover', function (e) {
    var p = e.target.closest('[data-puan]'), pick = $('.rv-pick', kutu);
    if (!pick) return;
    var n = p ? +p.getAttribute('data-puan') : 0;
    $$('[data-puan]', kutu).forEach(function (b) { b.classList.toggle('hover', n && +b.getAttribute('data-puan') <= n); });
  });
  kutu.addEventListener('submit', function (e) {
    e.preventDefault();
    var k = FE.hesap.aktif(), metin = $('#rvMetin', kutu), v = metin.value.trim().replace(/\s+/g, ' ');
    if (!k || !FE.hesap.sahip(slug)) return;
    var ok = true;
    if (!secilen) { $('.rv-pick', kutu).classList.add('error'); $('.rv-pick-text', kutu).textContent = FE.t('Lütfen bir puan seç.'); ok = false; }
    var f = metin.closest('.field');
    f.classList.toggle('error', v.length < 20);
    if (v.length < 20) { $('small', f).textContent = FE.t('Yorumun en az 20 karakter olmalı.'); ok = false; }
    if (!ok) return;
    var l = kayitli();
    l.push({ kurs: slug, eposta: k.eposta, ad: k.ad, puan: secilen, metin: v, tarih: new Date().toISOString() });
    FE.depo.yaz(K_YORUM, l);
    sira = 'yeni'; secilen = 0; ciz();
    var benim = $('.rv.mine', kutu);
    if (benim) benim.classList.add('new');
    FE.toast(FE.t('Teşekkürler! Yorumun yayınlandı.'));
  });
})();
