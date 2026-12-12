/* =========================================================
   ŞABLON 3 — akademisyen.js
   akademisyen.html?kisi=<slug> sayfasını veri.js'deki
   FE.egitmenler kaydından çizer. main.js'den önce yüklenir;
   böylece görünme efektleri ve sayaçlar kendiliğinden çalışır.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE;
  var kutu = document.getElementById('akademisyenDetay');
  if (!kutu) return;

  var slug = FE.param('kisi'), a = FE.egitmen(slug), esc = FE.esc;

  if (!a) {
    kutu.innerHTML =
      '<section class="page-head"><div class="container"><span class="label blur-in">404</span>' +
      '<h1 class="blur-in" style="--d:.08s">Akademisyen <span class="shine">bulunamadı.</span></h1>' +
      '<p class="sub blur-in" style="--d:.16s">Aradığın profil kaldırılmış ya da bağlantı hatalı olabilir.</p>' +
      '<div class="blur-in" style="--d:.24s;margin-top:34px"><a href="akademisyenler.html" class="btn btn-primary">Tüm kadroya dön <span class="arr">→</span></a></div></div></section>';
    return;
  }

  document.title = FE.t(a.ad) + ' | Ferhat Eğitim Kurumları';
  var sayi = function (s) { return parseInt(String(s).replace(/\D/g, ''), 10) || 0; };
  var kurslar = FE.kurslar.filter(function (k) { return k.egitmen === slug; });
  var digerleri = Object.keys(FE.egitmenler).filter(function (k) { return k !== slug; }).slice(0, 3);
  var isim = a.ad.slice(a.unvan.length).trim();

  /* Zaman çizelgesi satırı: [yıl, başlık, kurum] */
  function cizelge(liste, ikon) {
    return '<ol class="timeline">' + liste.map(function (x, i) {
      return '<li class="blur-in" style="--d:' + (i * 0.08) + 's"><i class="tl-dot ' + ikon + '"></i><span class="tl-year">' + esc(x[0]) + '</span>' +
        '<b>' + esc(x[1]) + '</b><span class="tl-place">' + esc(x[2]) + '</span></li>';
    }).join('') + '</ol>';
  }

  kutu.innerHTML =
    /* ---------- Üst kısım ---------- */
    '<section class="d-head p-head"><div class="container">' +
      '<nav class="crumb blur-in" aria-label="Konum"><a href="index.html">Anasayfa</a><span>/</span><a href="akademisyenler.html">Akademisyenler</a><span>/</span><b>' + esc(a.ad) + '</b></nav>' +
      '<div class="p-grid">' +
        '<div class="p-photo blur-in"><div class="avatar xl"><img src="' + a.foto + '" alt="' + esc(a.ad) + '" width="400" height="400"></div>' +
          '<span class="p-city"><i></i>' + esc(a.sehir) + ' kampüsü</span></div>' +
        '<div class="p-intro">' +
          '<span class="label blur-in" style="--d:.05s">' + esc(a.bolum) + '</span>' +
          '<h1 class="blur-in" style="--d:.1s"><small>' + esc(a.unvan) + '</small>' + esc(isim) + '</h1>' +
          '<p class="p-role blur-in" style="--d:.14s">' + esc(a.alan) + '</p>' +
          '<div class="p-tags blur-in" style="--d:.18s">' + a.etiketler.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
          '<div class="p-actions blur-in" style="--d:.22s">' +
            (kurslar.length ? '<a href="#p-kurslar" class="btn btn-primary magnetic">Kurslarını incele <span class="arr">→</span></a>' : '') +
            '<a href="iletisim.html" class="btn btn-ghost magnetic">Görüşme talep et</a></div>' +
        '</div>' +
      '</div>' +
      '<div class="p-stats">' +
        [[sayi(a.yayin), '+', 'yayın'], [sayi(a.ogrenci), '+', 'öğrenci'], [a.deneyim, ' yıl', 'deneyim']].map(function (s, i) {
          return '<div class="spot p-stat blur-in" style="--d:' + (i * 0.08) + 's"><b data-count="' + s[0] + '" data-suffix="' + s[1] + '">0</b><span>' + s[2] + '</span></div>';
        }).join('') +
        '<div class="spot p-stat blur-in" style="--d:.24s"><b>★ ' + a.puan.toFixed(1) + '</b><span>öğrenci puanı</span></div>' +
      '</div>' +
    '</div></section>' +

    /* ---------- Hakkında + akademik geçmiş ---------- */
    '<section class="p-body"><div class="container d-grid">' +
      '<div class="d-main">' +
        '<div class="d-block blur-in" style="margin-top:0"><h2>Hakkında</h2><div class="p-bio">' +
          a.biyografi.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div></div>' +
        '<div class="d-block"><h2 class="blur-in">Akademik geçmiş</h2><div class="p-cols">' +
          '<div><h3 class="blur-in">Eğitim</h3>' + cizelge(a.egitim, 'edu') + '</div>' +
          '<div><h3 class="blur-in">Kariyer</h3>' + cizelge(a.kariyer, 'job') + '</div>' +
        '</div></div>' +
        '<div class="d-block"><h2 class="blur-in">Seçilmiş yayınlar <small>' + esc(a.yayin) + ' yayından</small></h2><ul class="pubs">' +
          a.yayinlar.map(function (y, i) {
            return '<li class="spot blur-in" style="--d:' + (i * 0.06) + 's"><span class="pub-year">' + y[1] + '</span><div><b>' + esc(y[0]) + '</b><span>' + esc(y[2]) + '</span></div></li>';
          }).join('') + '</ul></div>' +
      '</div>' +

      '<aside class="d-side"><div class="spot p-card blur-in" style="--d:.1s">' +
        '<h3>Ödüller ve onurlar</h3><ul class="awards">' +
          a.oduller.map(function (o) { return '<li><i></i>' + esc(o) + '</li>'; }).join('') + '</ul>' +
        '<ul class="buy-list">' +
          '<li><span>Kampüs</span><b>' + esc(a.sehir) + '</b></li>' +
          '<li><span>Görev</span><b>' + esc(a.bolum) + '</b></li>' +
          '<li><span>Ders dili</span><b>Türkçe &amp; İngilizce</b></li>' +
          '<li><span>Verdiği kurs</span><b>' + kurslar.length + ' program</b></li>' +
        '</ul>' +
        '<a href="iletisim.html" class="btn btn-ghost block">Mesaj gönder</a>' +
      '</div></aside>' +
    '</div></section>' +

    /* ---------- Verdiği kurslar ---------- */
    (kurslar.length ? '<section class="d-similar" id="p-kurslar"><div class="container"><div class="sec-head"><span class="label blur-in">Verdiği kurslar</span>' +
      '<h2 class="title blur-in">' + (FE.dil === 'en' ? 'Learn with <span class="shine">' + esc(isim) + '.</span>' : esc(isim) + ' ile <span class="shine">öğren.</span>') + '</h2></div><div class="course-grid">' +
      kurslar.map(function (k, i) { return FE.kursKarti(k, i); }).join('') + '</div></div></section>' : '') +

    /* ---------- Diğer akademisyenler ---------- */
    '<section class="d-similar p-others"><div class="container"><div class="sec-head"><span class="label blur-in">Kadromuz</span>' +
      '<h2 class="title blur-in">Diğer <span class="shine">akademisyenler.</span></h2></div><div class="people">' +
      digerleri.map(function (k, i) {
        var d = FE.egitmenler[k];
        return '<div class="spot person blur-in" style="--d:' + (i * 0.1) + 's"><div class="avatar"><img src="' + d.foto + '" alt="' + esc(d.ad) + '" width="400" height="400" loading="lazy"></div>' +
          '<h3><a href="' + FE.profilLink(k) + '" class="stretch">' + esc(d.ad) + '</a></h3><span class="role">' + esc(d.alan) + '</span>' +
          '<span class="more-link">Profili gör <span class="arr">→</span></span></div>';
      }).join('') + '</div></div></section>';

  if (FE.sepetButonlari) FE.sepetButonlari();
})();
