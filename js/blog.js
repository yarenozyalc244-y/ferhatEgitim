/* =========================================================
   ŞABLON 3 — blog.js
   - FE.kapak(): her yazıya özel, temaya uyan kapak görseli (SVG)
   - blog.html: öne çıkan yazı, kategori filtresi, arama
   - yazi.html?yazi=<slug>: yazı detayı
   - index.html: "Son yazılar" bandı
   Yazılar icerik.js içindeki FE.blog dizisindedir.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE, esc = FE.esc;
  var reduce = window.FE.azHareket();
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  var IKON = {
    'yapay-zeka': FE.ikonlar.cip,
    kariyer: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    kampus: '<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>',
    duyuru: '<path d="M4 10v4h3l6 4V6l-6 4H4zM17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11"/>',
    etkinlik: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2"/>'
  };

  /* ---------- Kapak: tohumlanmış ağ deseni + perspektif ızgara + kategori ikonu ---------- */
  var sayac = 0;
  FE.kapak = function (y) {
    var h = 2166136261;
    for (var i = 0; i < y.slug.length; i++) { h ^= y.slug.charCodeAt(i); h = Math.imul(h, 16777619); }
    function r() { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; }
    var id = 'kp' + (++sayac), W = 1200, H = 680;
    var sol = r() > 0.5, cx = sol ? 300 + r() * 120 : 900 - r() * 120, cy = 260 + r() * 80;
    var dugum = [];
    for (var n = 0; n < 34; n++) dugum.push([r() * W, r() * H * 0.78, r()]);
    var cizgi = '';
    for (var a = 0; a < dugum.length; a++) for (var b = a + 1; b < dugum.length; b++) {
      var dx = dugum[a][0] - dugum[b][0], dy = dugum[a][1] - dugum[b][1], d = Math.sqrt(dx * dx + dy * dy);
      if (d < 190) cizgi += '<line x1="' + dugum[a][0].toFixed(0) + '" y1="' + dugum[a][1].toFixed(0) + '" x2="' + dugum[b][0].toFixed(0) + '" y2="' + dugum[b][1].toFixed(0) + '" stroke-opacity="' + (0.5 - d / 420).toFixed(2) + '"/>';
    }
    var nokta = dugum.map(function (p) { return '<circle cx="' + p[0].toFixed(0) + '" cy="' + p[1].toFixed(0) + '" r="' + (1.6 + p[2] * 3).toFixed(1) + '"' + (p[2] > 0.86 ? ' class="kp-hot"' : '') + '/>'; }).join('');
    /* zeminde ufka doğru daralan ızgara */
    var izgara = '', ufuk = H * 0.62;
    for (var g = -12; g <= 12; g++) izgara += '<line x1="' + (W / 2 + g * 26) + '" y1="' + ufuk + '" x2="' + (W / 2 + g * 190) + '" y2="' + H + '"/>';
    for (var k = 1; k <= 7; k++) { var yy = ufuk + Math.pow(k / 7, 2.1) * (H - ufuk); izgara += '<line x1="0" y1="' + yy.toFixed(1) + '" x2="' + W + '" y2="' + yy.toFixed(1) + '"/>'; }
    return '<svg class="kapak" data-yazi="' + y.slug + '" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--bg-2)"/><stop offset="1" style="stop-color:var(--bg)"/></linearGradient>' +
        '<radialGradient id="' + id + 'r" cx="' + (cx / W) + '" cy="' + (cy / H) + '" r=".55"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.42"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></radialGradient>' +
        '<linearGradient id="' + id + 'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent);stop-opacity:0"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:.5"/></linearGradient></defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#' + id + 'g)"/>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#' + id + 'r)"/>' +
      '<g class="kp-grid" stroke="url(#' + id + 'f)" stroke-width="1.2">' + izgara + '</g>' +
      '<g class="kp-net" style="stroke:var(--accent)" stroke-width="1">' + cizgi + '</g>' +
      '<g class="kp-dots" style="fill:var(--accent-2)">' + nokta + '</g>' +
      '<g class="kp-orb" transform="translate(' + cx.toFixed(0) + ' ' + cy.toFixed(0) + ')">' +
        '<circle r="150" fill="none" style="stroke:var(--accent)" stroke-opacity=".25" stroke-dasharray="3 9"/>' +
        '<circle r="108" fill="none" style="stroke:var(--accent)" stroke-opacity=".4"/>' +
        '<circle r="76" style="fill:var(--bg-2);stroke:var(--accent)" stroke-opacity=".7" stroke-width="1.5"/>' +
        '<circle class="kp-sat" r="7" cx="108" style="fill:var(--accent)"/>' +
        '<g transform="translate(-36 -36) scale(3)" fill="none" style="stroke:var(--ink)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' + (IKON[y.kat] || FE.ikonlar.kod) + '</g>' +
      '</g></svg>';
  };

  function katAd(id) { var k = FE.blogKat(id); return k ? k.ad : ''; }
  function meta(y) {
    var e = FE.egitmen(y.yazar);
    return '<span class="bm-author"><img src="' + e.foto + '" alt="" width="28" height="28" loading="lazy"><b>' + esc(e.ad) + '</b></span>' +
      '<span>' + esc(FE.tarih(y.tarih)) + '</span><span>' + y.sure + ' dk okuma</span>';
  }
  FE.yaziKarti = function (y, i) {
    return '<article class="spot post blur-in" style="--d:' + ((i || 0) % 3 * 0.08) + 's" data-kat="' + y.kat + '">' +
      '<div class="post-cover">' + FE.kapak(y) + '<span class="post-cat">' + esc(katAd(y.kat)) + '</span></div>' +
      '<div class="post-body"><h3><a href="yazi.html?yazi=' + y.slug + '" class="stretch">' + esc(y.baslik) + '</a></h3>' +
      '<p>' + esc(y.ozet) + '</p><div class="post-meta">' + meta(y) + '</div></div>' +
    '</article>';
  };
  function sirali() { return FE.blog.slice().sort(function (a, b) { return b.tarih > a.tarih ? 1 : -1; }); }

  /* ---------- Anasayfa: son yazılar ---------- */
  var son = document.getElementById('sonYazilar');
  if (son) son.innerHTML = sirali().slice(0, 3).map(FE.yaziKarti).join('');

  /* ---------- blog.html ---------- */
  var liste = document.getElementById('blogListe');
  if (liste) {
    var one = FE.blog.filter(function (y) { return y.one; })[0] || sirali()[0];
    var oneKutu = document.getElementById('blogOne');
    var oe = FE.egitmen(one.yazar);
    oneKutu.innerHTML =
      '<article class="spot post-feature blur-in">' +
        '<div class="pf-cover">' + FE.kapak(one) + '</div>' +
        '<div class="pf-body"><span class="label">Öne çıkan · ' + esc(katAd(one.kat)) + '</span>' +
          '<h2><a href="yazi.html?yazi=' + one.slug + '" class="stretch">' + esc(one.baslik) + '</a></h2>' +
          '<p>' + esc(one.ozet) + '</p>' +
          '<div class="post-meta">' + meta(one) + '</div>' +
          '<span class="more-link">Yazıyı oku <span class="arr">→</span></span>' +
        '</div>' +
      '</article>';
    var filtre = document.getElementById('blogFiltre'), ara = document.getElementById('blogAra'), sayi = document.getElementById('blogSayi');
    filtre.innerHTML = '<button type="button" class="active" data-k="hepsi">Tümü</button>' +
      FE.blogKategoriler.map(function (k) { return '<button type="button" data-k="' + k.id + '">' + esc(k.ad) + '</button>'; }).join('');
    var secili = 'hepsi';
    function sade(s) { return String(s).toLocaleLowerCase('tr-TR').replace(/ı/g, 'i').normalize('NFD').replace(/[̀-ͯ]/g, ''); }
    function ciz() {
      var q = sade(ara.value.trim());
      var l = sirali().filter(function (y) {
        if (secili !== 'hepsi' && y.kat !== secili) return false;
        if (!q) return true;
        var e = FE.egitmen(y.yazar);
        return sade([FE.t(y.baslik), FE.t(y.ozet), y.baslik, y.ozet, FE.t(katAd(y.kat)), e.ad].join(' ')).indexOf(q) > -1;
      });
      sayi.textContent = l.length + ' ' + FE.t('yazı');
      liste.innerHTML = l.length ? l.map(FE.yaziKarti).join('') :
        '<div class="post-empty"><div data-lottie="sonuc-yok"></div><b>Sonuç bulunamadı.</b><span>Farklı bir kelime ya da kategori dene.</span></div>';
      /* yeniden çizilen kartlar görünür gelsin */
      $$('.post.blur-in', liste).forEach(function (el, i) { if (reduce) el.classList.add('in'); else setTimeout(function () { el.classList.add('in'); }, 30 + i * 60); });
    }
    filtre.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]'); if (!b) return;
      secili = b.getAttribute('data-k');
      $$('[data-k]', filtre).forEach(function (x) { x.classList.toggle('active', x === b); });
      ciz();
    });
    ara.addEventListener('input', ciz);
    var ilk = FE.param('kategori');
    if (ilk && FE.blogKat(ilk)) { secili = ilk; $$('[data-k]', filtre).forEach(function (x) { x.classList.toggle('active', x.getAttribute('data-k') === ilk); }); }
    ciz();
  }

  /* ---------- yazi.html ---------- */
  var detay = document.getElementById('yaziDetay');
  if (detay) {
    var y = FE.yazi(FE.param('yazi'));
    if (!y) {
      detay.innerHTML = '<section class="page-head"><div class="container"><span class="label blur-in">404</span>' +
        '<h1 class="blur-in" style="--d:.08s">Yazı <span class="shine">bulunamadı.</span></h1>' +
        '<p class="sub blur-in" style="--d:.16s">Aradığın yazı kaldırılmış ya da bağlantı hatalı olabilir.</p>' +
        '<div class="blur-in" style="--d:.24s;margin-top:34px"><a href="blog.html" class="btn btn-primary">Bloga dön <span class="arr">→</span></a></div></div></section>';
      return;
    }
    document.title = 'Ferhat Eğitim Kurumları | ' + FE.t(y.baslik);
    var e = FE.egitmen(y.yazar), kurs = FE.kurs(y.kurs);
    var basliklar = [], govde = y.icerik.map(function (b) {
      if (b[0] === 'h') { var hid = 'b' + basliklar.length; basliklar.push([hid, b[1]]); return '<h2 id="' + hid + '">' + esc(b[1]) + '</h2>'; }
      if (b[0] === 'ul') return '<ul>' + b[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      if (b[0] === 'q') return '<blockquote><p>' + esc(b[1]) + '</p><cite>— ' + esc(e.ad) + '</cite></blockquote>';
      return '<p>' + esc(b[1]) + '</p>';
    }).join('');
    var ilgili = sirali().filter(function (x) { return x.slug !== y.slug && x.kat === y.kat; })
      .concat(sirali().filter(function (x) { return x.slug !== y.slug && x.kat !== y.kat; })).slice(0, 3);
    detay.innerHTML =
      '<div class="read-bar" aria-hidden="true"><i></i></div>' +
      '<section class="d-head a-head"><div class="container">' +
        '<nav class="crumb blur-in" aria-label="Konum"><a href="index.html">Anasayfa</a><span>/</span><a href="blog.html">Blog</a><span>/</span><a href="blog.html?kategori=' + y.kat + '">' + esc(katAd(y.kat)) + '</a></nav>' +
        '<span class="label blur-in" style="--d:.05s">' + esc(katAd(y.kat)) + '</span>' +
        '<h1 class="blur-in" style="--d:.1s">' + esc(y.baslik) + '</h1>' +
        '<p class="sub blur-in" style="--d:.15s">' + esc(y.ozet) + '</p>' +
        '<div class="post-meta big blur-in" style="--d:.2s">' + meta(y) + '</div>' +
        '<div class="a-cover blur-in" style="--d:.25s">' + FE.kapak(y) + '</div>' +
      '</div></section>' +
      '<section class="a-body"><div class="container a-grid">' +
        '<aside class="a-side">' +
          (basliklar.length ? '<div class="toc"><span>İçindekiler</span>' + basliklar.map(function (b) { return '<a href="#' + b[0] + '">' + esc(b[1]) + '</a>'; }).join('') + '</div>' : '') +
          '<div class="share"><span>Paylaş</span><button type="button" class="btn btn-ghost" data-kopyala>Linki kopyala</button></div>' +
        '</aside>' +
        '<article class="prose">' + govde +
          '<div class="spot a-author"><img src="' + e.foto + '" alt="" width="72" height="72"><div><span>Yazar</span>' +
            '<h3><a href="' + FE.profilLink(y.yazar) + '">' + esc(e.ad) + '</a></h3><p>' + esc(e.bolum || e.alan) + '</p></div>' +
            '<a class="more-link" href="' + FE.profilLink(y.yazar) + '">Profili gör <span class="arr">→</span></a></div>' +
        '</article>' +
        '<aside class="a-course"><span class="a-course-label">İlgili kurs</span><div class="course-grid one">' + FE.kursKarti(kurs, 0) + '</div></aside>' +
      '</div></section>' +
      '<section class="a-related"><div class="container"><div class="sec-head"><span class="label blur-in">Blog</span>' +
        '<h2 class="title blur-in">Okumaya <span class="shine">devam et.</span></h2></div>' +
        '<div class="post-grid">' + ilgili.map(FE.yaziKarti).join('') + '</div></div></section>';
    if (FE.sepetButonlari) FE.sepetButonlari();

    /* okuma ilerleme çubuğu + içindekiler vurgusu */
    var bar = $('.read-bar i', detay), prose = $('.prose', detay), tocA = $$('.toc a', detay);
    function okuma() {
      var r = prose.getBoundingClientRect(), top = r.height - innerHeight * 0.6;
      var p = Math.min(Math.max(-r.top / (top > 0 ? top : 1), 0), 1);
      bar.style.transform = 'scaleX(' + p + ')';
      var aktif = null;
      tocA.forEach(function (a) { var h2 = document.getElementById(a.getAttribute('href').slice(1)); if (h2 && h2.getBoundingClientRect().top < innerHeight * 0.35) aktif = a; });
      tocA.forEach(function (a) { a.classList.toggle('on', a === aktif); });
    }
    addEventListener('scroll', okuma, { passive: true });
    okuma();
    detay.addEventListener('click', function (ev) {
      var t = ev.target.closest('.toc a');
      if (t) { ev.preventDefault(); var h2 = document.getElementById(t.getAttribute('href').slice(1)); scrollTo({ top: h2.getBoundingClientRect().top + scrollY - 110, behavior: reduce ? 'auto' : 'smooth' }); }
      if (ev.target.closest('[data-kopyala]')) {
        var bitti = function () { FE.toast(FE.t('Bağlantı kopyalandı.')); };
        if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(bitti, function () { FE.toast(location.href); });
        else FE.toast(location.href);
      }
    });
  }
})();
