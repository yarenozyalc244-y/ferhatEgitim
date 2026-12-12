/* =========================================================
   ŞABLON 3 — sertifika.js
   1) Sertifika kartı: ön / arka yüzlü, 3D çevrilen kart ve
      görüntüleme penceresi (Hesabım sayfası kullanır).
   2) sertifika.html: sertifika numarası doğrulama.

   NOT: Bu site sunucusuz bir şablondur. Doğrulama yalnızca bu
   tarayıcıda oluşturulmuş sertifikalar ve veri.js'teki örnek
   sertifikalar için çalışır. Canlı sitede sertifikalar sunucudaki
   veritabanından doğrulanmalıdır.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE, esc = FE.esc;
  var reduce = window.FE.azHareket();
  function $(s, c) { return (c || document).querySelector(s); }

  /* Numaradan her seferinde aynı çıkan "QR benzeri" desen */
  function desen(no) {
    var h = 2166136261, n = 25, kare = '';
    function rnd() { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; }
    for (var i = 0; i < no.length; i++) { h ^= no.charCodeAt(i); h = Math.imul(h, 16777619); }
    function bulucu(x, y) {
      return '<rect x="' + x + '" y="' + y + '" width="7" height="7" rx="1.2" fill="none" stroke="currentColor" stroke-width="1"/>' +
        '<rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3" rx=".6"/>';
    }
    function bulucuda(x, y) { return (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9); }
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      if (bulucuda(x, y)) continue;
      if (rnd() > 0.52) kare += '<rect x="' + (x + .08) + '" y="' + (y + .08) + '" width=".84" height=".84" rx=".2"/>';
    }
    return '<svg class="qr" viewBox="-1 -1 27 27" fill="currentColor" aria-hidden="true">' +
      bulucu(0.5, 0.5) + bulucu(17.5, 0.5) + bulucu(0.5, 17.5) + kare + '</svg>';
  }

  var MUHUR = '<svg class="cf-seal" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="fe-ct" d="M20.53 74.36A42 42 0 1 1 99.47 74.36"/></defs>' +
    '<circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width=".7" stroke-dasharray="2 3"/>' +
    '<text class="em-t" fill="currentColor" letter-spacing="1.6"><textPath href="#fe-ct" startOffset="50%" text-anchor="middle">FERHAT EĞİTİM KURUMLARI</textPath></text>' +
    '<circle cx="60" cy="60" r="33" fill="none" stroke="currentColor" stroke-width="1"/>' +
    '<path d="M48 78V42h24M48 60h18" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<g fill="currentColor"><circle cx="72" cy="42" r="3.4"/><circle cx="66" cy="60" r="3.4"/><circle cx="48" cy="42" r="3.4"/><circle cx="48" cy="78" r="4.2"/></g></svg>';
  var IMZA = '<svg class="cf-sign" viewBox="0 0 160 50" aria-hidden="true"><path d="M6 36c10-2 16-22 24-22 7 0-6 26 2 26 7 0 12-20 20-20 6 0 0 16 7 16s10-14 17-14c5 0 2 10 8 10 9 0 17-12 28-12 8 0 9 6 16 6 9 0 16-5 26-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* Kutlama: tam ekran konfeti (Hesabım ve ders sayfası kullanır) */
  FE.kutla = function () {
    var k2 = document.createElement('div');
    k2.className = 'celebrate';
    k2.setAttribute('aria-hidden', 'true');
    k2.innerHTML = '<div data-lottie="konfeti"></div>';
    document.body.appendChild(k2);
    setTimeout(function () { k2.classList.add('out'); }, 4200);
    setTimeout(function () { k2.remove(); }, 4800);
  };

  FE.sertifikaLink = function (no) { return 'sertifika.html?no=' + encodeURIComponent(no); };

  /* s: { no, ad, kurs (slug), tarih } */
  FE.sertifikaKart = function (s) {
    var k = FE.kurs(s.kurs), e = FE.egitmen(k.egitmen);
    return '<div class="cert-card" tabindex="0">' +
      '<div class="cert-face cert-front">' +
        '<div class="cf-top"><span class="cf-brand">Ferhat<small>Eğitim Kurumları</small></span><span class="cf-cities">Samsun · Berlin · Amsterdam · Varşova</span></div>' +
        '<span class="cf-kicker">Başarı Sertifikası</span>' +
        '<p class="cf-pre">Bu belge,</p>' +
        '<h2 class="cf-name" translate="no">' + esc(s.ad) + '</h2>' +
        '<p class="cf-text"><span>adlı öğrencinin</span> <b>' + esc(k.ad) + '</b> <span>programını başarıyla tamamladığını onaylar.</span></p>' +
        '<div class="cf-foot">' +
          '<div class="cf-sig">' + IMZA + '<b>' + esc(e.ad) + '</b><span>Eğitmen</span></div>' +
          MUHUR +
          '<div class="cf-sig"><b class="cf-date">' + esc(FE.tarih(s.tarih)) + '</b><span>Veriliş tarihi</span></div>' +
        '</div>' +
        '<span class="cf-no">Sertifika no: <b translate="no">' + esc(s.no) + '</b></span>' +
      '</div>' +
      '<div class="cert-face cert-back">' +
        '<div class="cb-qr">' + desen(s.no) + '</div>' +
        '<div class="cb-info"><span class="cf-kicker">Doğrulama</span>' +
          '<h3>Bu sertifika doğrulanabilir.</h3>' +
          '<p>Numarayı sertifika doğrulama sayfasına girerek ya da kodu okutarak belgenin geçerliliğini kontrol edebilirsiniz.</p>' +
          '<dl><dt>Sertifika no</dt><dd translate="no">' + esc(s.no) + '</dd><dt>Program</dt><dd>' + esc(k.ad) + '</dd><dt>Süre</dt><dd>' + k.hafta + ' hafta · ' + k.ders + ' ders</dd></dl>' +
        '</div>' +
      '</div>' +
    '</div>';
  };

  /* ---------- 3D çevirme + fareyle eğme ---------- */
  FE.sertifikaCanlandir = function (sahne) {
    var kart = $('.cert-card', sahne), ters = false, rx = 0, ry = 0;
    function uygula() { kart.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ((ters ? 180 : 0) + ry) + 'deg)'; }
    sahne.cevir = function () { ters = !ters; uygula(); };
    kart.addEventListener('click', function () { sahne.cevir(); });
    kart.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sahne.cevir(); } });
    if (!reduce && window.matchMedia('(hover: hover)').matches) {
      sahne.addEventListener('mousemove', function (e) {
        var r = sahne.getBoundingClientRect();
        ry = ((e.clientX - r.left) / r.width - 0.5) * 14;
        rx = -((e.clientY - r.top) / r.height - 0.5) * 10;
        kart.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100) + '%');
        kart.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100) + '%');
        uygula();
      });
      sahne.addEventListener('mouseleave', function () { rx = ry = 0; uygula(); });
    }
    uygula();
  };

  /* ---------- Görüntüleme penceresi ---------- */
  FE.sertifikaGoster = function (s) {
    var m = document.createElement('div');
    m.className = 'modal cert-modal';
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', FE.t('Sertifika'));
    m.innerHTML = '<div class="cert-wrap"><div class="cert-stage">' + FE.sertifikaKart(s) + '</div>' +
      '<p class="cert-hint">Kartı çevirmek için üzerine tıkla.</p>' +
      '<div class="cert-actions">' +
        '<button type="button" class="btn btn-ghost" data-c="cevir">↻ Çevir</button>' +
        '<button type="button" class="btn btn-ghost" data-c="yazdir">Yazdır / PDF</button>' +
        '<button type="button" class="btn btn-ghost" data-c="kopyala">Doğrulama linkini kopyala</button>' +
        '<button type="button" class="btn btn-primary" data-c="kapat">Kapat</button>' +
      '</div></div>';
    document.body.appendChild(m);
    document.documentElement.classList.add('search-open');
    var sahne = $('.cert-stage', m), once = document.activeElement;
    FE.sertifikaCanlandir(sahne);
    requestAnimationFrame(function () { m.classList.add('show'); });
    setTimeout(function () { if (!m.classList.contains('show')) m.classList.add('show'); }, 50);
    $('[data-c="kapat"]', m).focus();
    function kapat() {
      m.classList.remove('show');
      document.documentElement.classList.remove('search-open');
      document.removeEventListener('keydown', tus);
      setTimeout(function () { m.remove(); }, 400);
      if (once && once.focus) once.focus();
    }
    function tus(e) { if (e.key === 'Escape') kapat(); }
    document.addEventListener('keydown', tus);
    m.addEventListener('click', function (e) {
      if (e.target === m) return kapat();
      var b = e.target.closest('[data-c]'); if (!b) return;
      var c = b.getAttribute('data-c');
      if (c === 'kapat') kapat();
      else if (c === 'cevir') sahne.cevir();
      else if (c === 'yazdir') { document.documentElement.classList.add('cert-print'); window.print(); setTimeout(function () { document.documentElement.classList.remove('cert-print'); }, 500); }
      else if (c === 'kopyala') {
        var url = location.href.replace(/[^/]*$/, '') + FE.sertifikaLink(s.no);
        var bitti = function () { FE.toast(FE.t('Doğrulama linki kopyalandı.')); };
        if (navigator.clipboard) navigator.clipboard.writeText(url).then(bitti, function () { FE.toast(url); });
        else FE.toast(url);
      }
    });
  };

  /* =========================================================
     sertifika.html — doğrulama
     ========================================================= */
  var form = document.getElementById('dogrulaForm');
  if (!form) return;
  var giris = $('input', form), sonuc = document.getElementById('dogrulaSonuc');

  /* Önce kısa bir "taranıyor" animasyonu, ardından sonuç */
  var sira = 0, azHareket = window.FE.azHareket();
  function sorgula(no) {
    no = String(no || '').trim().toUpperCase();
    if (!no) { giris.closest('.field').classList.add('error'); return; }
    giris.closest('.field').classList.remove('error');
    var benim = ++sira;
    if (azHareket) return goster(no);
    sonuc.innerHTML = '<div class="verify scan spot" role="status"><div class="v-anim" data-lottie="tarama" data-loop="1"></div>' +
      '<div class="v-text"><span class="v-badge">Taranıyor…</span><h2><span translate="no">' + esc(no) + '</span></h2><p class="v-why">Sertifika kayıtlarında aranıyor.</p></div></div>';
    sonuc.classList.remove('pop'); void sonuc.offsetWidth; sonuc.classList.add('pop');
    setTimeout(function () { if (benim === sira) goster(no); }, 1100);
  }
  function goster(no) {
    var s = FE.hesap.sertifikaBul(no);
    if (s && FE.kurs(s.kurs)) {
      var k = FE.kurs(s.kurs), e = FE.egitmen(k.egitmen);
      sonuc.innerHTML =
        '<div class="verify ok spot">' +
          '<div class="v-anim" data-lottie="onay-rozeti"></div>' +
          '<div class="v-text"><span class="v-badge">✓ Geçerli sertifika</span>' +
            '<h2>Bu sertifika <span class="shine">doğrulandı.</span></h2>' +
            '<dl class="v-list"><dt>Sertifika sahibi</dt><dd translate="no">' + esc(s.ad) + '</dd>' +
              '<dt>Program</dt><dd><a href="kurs-detay.html?kurs=' + k.slug + '">' + esc(k.ad) + '</a></dd>' +
              '<dt>Eğitmen</dt><dd><a href="' + FE.profilLink(k.egitmen) + '">' + esc(e.ad) + '</a></dd>' +
              '<dt>Veriliş tarihi</dt><dd>' + esc(FE.tarih(s.tarih)) + '</dd>' +
              '<dt>Sertifika no</dt><dd translate="no">' + esc(s.no) + '</dd></dl>' +
          '</div>' +
        '</div>' +
        '<div class="cert-stage verify-cert">' + FE.sertifikaKart(s) + '</div>';
      FE.sertifikaCanlandir($('.cert-stage', sonuc));
    } else {
      sonuc.innerHTML =
        '<div class="verify bad spot">' +
          '<div class="v-anim" data-lottie="bulunamadi" data-renk="hata"></div>' +
          '<div class="v-text"><span class="v-badge">✕ Kayıt bulunamadı</span>' +
            '<h2>Bu numarayla eşleşen <span class="shine">sertifika yok.</span></h2>' +
            '<p class="v-why">Numarayı kontrol edip tekrar dene. Sertifika numaraları <b translate="no">FEK-2026-3FA9C1</b> biçimindedir.</p>' +
          '</div>' +
        '</div>';
    }
    sonuc.classList.remove('pop'); void sonuc.offsetWidth; sonuc.classList.add('pop');
    try { history.replaceState(null, '', '?no=' + encodeURIComponent(no)); } catch (err) { /* file:// */ }
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); sorgula(giris.value); });
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-ornek]');
    if (o) { giris.value = o.getAttribute('data-ornek'); sorgula(giris.value); }
  });
  if (FE.param('no')) { giris.value = FE.param('no'); sorgula(giris.value); }
})();
