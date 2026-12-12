/* =========================================================
   ŞABLON 3 — hesabim.js
   Öğrenci paneli: kurslarım (ilerleme), sertifikalarım, siparişler
   (fatura), bildirimler, profil (fotoğraf / avatar).
   Giriş yapılmamışsa giriş sayfasına yönlendirir.
   main.js'den önce yüklenir (görünme efektleri, sayaçlar).
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE, esc = FE.esc;
  var kutu = document.getElementById('hesabim');
  if (!kutu) return;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  var k = FE.hesap.aktif();
  if (!k) { location.replace('giris.html?donus=hesabim.html'); return; }
  /* Çıkış yapılınca anasayfaya */
  document.addEventListener('fe:oturum', function () { if (!FE.hesap.aktif()) setTimeout(function () { location.href = 'index.html'; }, 900); });

  function kurslarim() { return (FE.hesap.aktif().kurslar || []).map(FE.kurs).filter(Boolean); }
  function ozetSayilar() {
    var l = kurslarim(), ders = 0, yuzde = 0, biten = 0;
    l.forEach(function (c) { var p = FE.hesap.ilerleme(c.slug); ders += p.ders; yuzde += p.yuzde; if (p.yuzde === 100) biten++; });
    return { kurs: l.length, ders: ders, sertifika: FE.hesap.sertifikalar().length, ort: l.length ? Math.round(yuzde / l.length) : 0, biten: biten,
      siparis: FE.hesap.siparisler().length, bildirim: FE.hesap.okunmamis() };
  }

  /* ---------- Kurs satırı ---------- */
  function kursSatiri(c) {
    var p = FE.hesap.ilerleme(c.slug), e = FE.egitmen(c.egitmen), bitti = p.yuzde === 100;
    var sonraki = bitti ? null : c.mufredat[p.bitti];
    return '<article class="h-course spot' + (bitti ? ' done' : '') + '" data-kurs="' + c.slug + '">' +
      '<a class="hc-img" href="kurs-detay.html?kurs=' + c.slug + '" tabindex="-1"><img src="' + FE.gorsel(c.slug) + '" alt="" loading="lazy"></a>' +
      '<div class="hc-info">' +
        '<span class="cat">' + c.etiket + ' · ' + c.seviye.toLocaleUpperCase('tr-TR') + '</span>' +
        '<h3><a href="kurs-detay.html?kurs=' + c.slug + '">' + esc(c.ad) + '</a></h3>' +
        '<span class="hc-teacher">' + esc(e.ad) + '</span>' +
        '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p.yuzde + '"><i style="width:' + p.yuzde + '%"></i></div>' +
        '<div class="hc-meta"><span><b>' + p.bitti + '/' + p.toplam + '</b> modül</span><span><b>%' + p.yuzde + '</b> tamamlandı</span>' +
          (sonraki ? '<span class="hc-next">Sıradaki: <b>' + esc(sonraki[0]) + '</b></span>' : '<span class="hc-next ok">✓ Kurs tamamlandı</span>') + '</div>' +
      '</div>' +
      '<div class="hc-act">' +
        (bitti
          ? '<button type="button" class="btn btn-primary" data-sertifika="' + c.slug + '">Sertifikayı gör</button>'
          : '<a class="btn btn-primary" href="ders.html?kurs=' + c.slug + '">' + (p.bitti ? 'Derse devam et' : 'Kursa başla') + ' <span class="arr">→</span></a>') +
        '<a href="kurs-detay.html?kurs=' + c.slug + '" class="hc-link">Kurs sayfası →</a>' +
      '</div>' +
    '</article>';
  }

  function kurslarPaneli() {
    var l = kurslarim();
    if (!l.length) return '<div class="h-empty spot"><div class="h-empty-anim" data-lottie="bos-kutu"></div>' +
      '<h2>Henüz bir kursun yok.</h2><p>İlk kursunu seçtiğinde ilerlemen burada görünecek.</p>' +
      '<a href="kurslar.html" class="btn btn-primary">Kursları keşfet <span class="arr">→</span></a></div>';
    return '<p class="h-note">Her modülde önce bir ders videosu izlersin, sonra kısa ders notları ve 3 soruluk mini quiz gelir; bitirme modülünde kursa özel bir laboratuvar seni bekliyor. Tüm modülleri geçince sertifikan oluşur.</p>' +
      '<div class="h-courses">' + l.map(kursSatiri).join('') + '</div>';
  }

  function sertifikaPaneli() {
    var l = FE.hesap.sertifikalar();
    if (!l.length) return '<div class="h-empty spot"><div class="h-empty-anim" data-lottie="sertifika"></div>' +
      '<h2>Henüz sertifikan yok.</h2><p>Bir kursun tüm modüllerini tamamladığında sertifikan burada görünür.</p></div>';
    return '<div class="cert-grid">' + l.map(function (s) {
      var c = FE.kurs(s.kurs);
      return '<article class="cert-mini spot">' +
        '<div class="cm-top"><span class="cm-ico">' + FE.svg(c.ikon) + '</span><span class="cm-no" translate="no">' + esc(s.no) + '</span></div>' +
        '<span class="cf-kicker">Başarı Sertifikası</span>' +
        '<h3>' + esc(c.ad) + '</h3>' +
        '<span class="cm-date">' + esc(FE.tarih(s.tarih)) + '</span>' +
        '<div class="cm-act"><button type="button" class="btn btn-primary" data-sertifika="' + s.kurs + '">Görüntüle</button>' +
          '<a class="hc-link" href="' + FE.sertifikaLink(s.no) + '">Doğrula →</a></div>' +
      '</article>';
    }).join('') + '</div>';
  }

  function profilPaneli() {
    var a = FE.hesap.aktif();
    return '<div class="h-profile">' + avatarKarti() +
      '<form class="spot form" id="profilForm" novalidate><h3>Kişisel bilgiler</h3>' +
        '<div class="field"><label for="pAd">Ad soyad</label><input id="pAd" type="text" autocomplete="name" value="' + esc(a.ad) + '"><small></small></div>' +
        '<div class="field"><label for="pEposta">E-posta</label><input id="pEposta" type="email" value="' + esc(a.eposta) + '" disabled><small></small></div>' +
        '<div class="field"><label for="pTel">Telefon <em>(isteğe bağlı)</em></label><input id="pTel" type="tel" autocomplete="tel" placeholder="+90 5xx xxx xx xx" value="' + esc(a.telefon || '') + '"><small></small></div>' +
        '<button type="submit" class="btn btn-primary">Kaydet</button>' +
      '</form>' +
      '<form class="spot form" id="sifreForm" novalidate><h3>Şifre değiştir</h3>' +
        '<div class="field"><label for="sEski">Mevcut şifre</label><input id="sEski" type="password" autocomplete="current-password"><small></small></div>' +
        '<div class="field"><label for="sYeni">Yeni şifre</label><input id="sYeni" type="password" autocomplete="new-password"><small></small></div>' +
        '<div class="field"><label for="sYeni2">Yeni şifre (tekrar)</label><input id="sYeni2" type="password" autocomplete="new-password"><small></small></div>' +
        '<button type="submit" class="btn btn-primary">Şifreyi güncelle</button>' +
      '</form>' +
      '<div class="spot h-session"><div><h3>Oturum</h3><p>Bu cihazdaki oturumunu kapatabilirsin. Kursların ve sertifikaların hesabında kalır.</p></div>' +
        '<button type="button" class="btn btn-ghost" data-cikis>Çıkış yap</button></div>' +
    '</div>';
  }

  /* ---------- İkonlar ---------- */
  var IKON = {
    hosgeldin: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4l-5.3 3 1.2-6-4.5-4.1 6-.7z"/>',
    kampanya: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/>',
    siparis: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    sertifika: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13 7 21l5-3 5 3-1.5-8"/>',
    devam: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>',
    yazi: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    zil: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    yukle: '<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5"/><path d="M4 15v5h16v-5"/>'
  };
  function ikon(ad) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + IKON[ad] + '</svg>'; }

  /* ---------- Göreli zaman ("3 gün önce") ---------- */
  function once(t) {
    var f = Math.max(0, Date.now() - new Date(t)), dk = Math.floor(f / 6e4), sa = Math.floor(dk / 60), g = Math.floor(sa / 24), en = FE.dil === 'en';
    function c(n, tr, e) { return en ? n + ' ' + e + (n > 1 ? 's' : '') + ' ago' : n + ' ' + tr + ' önce'; }
    if (dk < 1) return en ? 'just now' : 'az önce';
    if (sa < 1) return c(dk, 'dakika', 'minute');
    if (g < 1) return c(sa, 'saat', 'hour');
    if (g === 1) return en ? 'yesterday' : 'dün';
    if (g < 7) return c(g, 'gün', 'day');
    if (g < 30) return c(Math.floor(g / 7), 'hafta', 'week');
    return FE.tarih(t);
  }

  /* ---------- Siparişler ---------- */
  function siparisPaneli() {
    var l = FE.hesap.siparisler();
    if (!l.length) return '<div class="h-empty spot"><div class="h-empty-anim" data-lottie="siparis-bos" data-loop="1"></div>' +
      '<h2>Henüz bir siparişin yok.</h2><p>Satın aldığın kurslar ve faturaların burada listelenecek.</p>' +
      '<a href="kurslar.html" class="btn btn-primary">Kursları keşfet <span class="arr">→</span></a></div>';
    var harcama = 0, tasarruf = 0;
    l.forEach(function (s) { harcama += s.toplam; tasarruf += s.liste - s.toplam; });
    return '<div class="o-sum">' +
        '<div class="spot o-stat"><span>Toplam harcama</span><b>' + FE.para(harcama) + '</b></div>' +
        '<div class="spot o-stat"><span>Toplam tasarruf</span><b class="ok">' + FE.para(tasarruf) + '</b></div>' +
        '<div class="spot o-stat"><span>Sipariş sayısı</span><b>' + FE.sayi(l.length) + '</b></div>' +
      '</div>' +
      '<div class="o-list">' + l.map(function (s, i) {
        return '<article class="order spot">' +
          '<header class="o-head">' +
            '<div class="o-id">' + (s.onceki ? '<b>Önceki kayıtlar</b>' : '<b translate="no">#' + esc(s.no) + '</b>') +
              '<span>' + esc(FE.tarih(s.tarih)) + ' · ' + s.kalemler.length + ' kurs</span></div>' +
            '<span class="o-status"><i aria-hidden="true">✓</i> <span>Ödendi</span></span>' +
            '<b class="o-total">' + FE.para(s.toplam) + '</b>' +
          '</header>' +
          '<ul class="o-items">' + s.kalemler.map(function (x) {
            return '<li><img src="' + FE.gorsel(x.slug) + '" alt="" loading="lazy"><a href="kurs-detay.html?kurs=' + x.slug + '">' + esc(x.ad) + '</a>' +
              '<span class="o-price">' + (x.liste > x.fiyat ? '<s>' + FE.para(x.liste) + '</s> ' : '') + FE.para(x.fiyat) + '</span></li>';
          }).join('') + '</ul>' +
          '<footer class="o-foot">' +
            (s.kod ? '<span class="o-code"><span>İndirim kodu</span> <b translate="no">' + esc(s.kod) + '</b> <em>−' + FE.para(s.kodInd) + '</em></span>'
              : s.onceki ? '<span class="o-code">Bu özellikten önce alınan kurslar</span>' : '<span></span>') +
            '<button type="button" class="btn btn-ghost" data-fatura="' + i + '">Faturayı görüntüle</button>' +
          '</footer>' +
        '</article>';
      }).join('') + '</div>';
  }

  /* ---------- Fatura (demo) ---------- */
  function faturaGoster(s) {
    var a = FE.hesap.aktif(), m = document.createElement('div');
    m.className = 'modal inv-modal';
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', FE.t('Fatura'));
    var satir = s.kalemler.map(function (x) {
      return '<tr><td>' + esc(x.ad) + '</td><td>' + FE.para(x.liste) + '</td><td>−' + FE.para(x.liste - x.fiyat) + '</td><td>' + FE.para(x.fiyat) + '</td></tr>';
    }).join('');
    m.innerHTML = '<div class="inv-wrap"><div class="invoice">' +
      '<header class="inv-top">' +
        '<div class="inv-brand"><img src="img/logo.svg" alt=""><div><b translate="no">Ferhat Eğitim Kurumları</b><span>Atakum, Samsun · Türkiye</span><span translate="no">info@ferhategitim.com.tr</span></div></div>' +
        '<div class="inv-title"><div class="inv-anim" data-lottie="fatura" data-loop="1" data-kare=".5"></div><h2>Fatura</h2></div>' +
      '</header>' +
      '<div class="inv-meta">' +
        '<div><span>Sayın</span><b translate="no">' + esc(a.ad) + '</b><em translate="no">' + esc(a.eposta) + '</em></div>' +
        '<dl><dt>Fatura no</dt><dd translate="no">' + (s.onceki ? '—' : esc(s.no)) + '</dd><dt>Tarih</dt><dd>' + esc(FE.tarih(s.tarih)) + '</dd><dt>Ödeme</dt><dd>Kredi kartı</dd></dl>' +
      '</div>' +
      '<table class="inv-table"><thead><tr><th>Kurs</th><th>Liste fiyatı</th><th>İndirim</th><th>Tutar</th></tr></thead><tbody>' + satir + '</tbody></table>' +
      '<dl class="inv-sum">' +
        '<dt>Ara toplam</dt><dd>' + FE.para(s.liste) + '</dd>' +
        '<dt>Kampanya indirimi</dt><dd>−' + FE.para(s.kampanya) + '</dd>' +
        (s.kod ? '<dt><span>İndirim kodu</span> <em translate="no">' + esc(s.kod) + '</em></dt><dd>−' + FE.para(s.kodInd) + '</dd>' : '') +
        '<dt class="big">Genel toplam</dt><dd class="big">' + FE.para(s.toplam) + '</dd>' +
      '</dl>' +
      '<p class="inv-note">Fiyatlara KDV dahildir. Bu belge demo amaçlıdır, mali değeri yoktur.</p>' +
    '</div>' +
    '<div class="cert-actions"><button type="button" class="btn btn-ghost" data-c="yazdir">Yazdır / PDF</button><button type="button" class="btn btn-primary" data-c="kapat">Kapat</button></div></div>';
    document.body.appendChild(m);
    document.documentElement.classList.add('search-open');
    var once2 = document.activeElement;
    requestAnimationFrame(function () { m.classList.add('show'); });
    $('[data-c="kapat"]', m).focus();
    function kapat() {
      m.classList.remove('show');
      document.documentElement.classList.remove('search-open');
      document.removeEventListener('keydown', tus);
      setTimeout(function () { m.remove(); }, 400);
      if (once2 && once2.focus) once2.focus();
    }
    function tus(e) { if (e.key === 'Escape') kapat(); }
    document.addEventListener('keydown', tus);
    m.addEventListener('click', function (e) {
      if (e.target === m) return kapat();
      var b = e.target.closest('[data-c]'); if (!b) return;
      if (b.getAttribute('data-c') === 'kapat') kapat();
      else { document.documentElement.classList.add('fatura-print'); window.print(); setTimeout(function () { document.documentElement.classList.remove('fatura-print'); }, 500); }
    });
  }

  /* ---------- Bildirimler ---------- */
  var bFiltre = 'hepsi';
  function bildirimPaneli() {
    var l = FE.hesap.bildirimler(), yeni = l.filter(function (b) { return !b.okundu; }).length;
    var g = bFiltre === 'yeni' ? l.filter(function (b) { return !b.okundu; }) : l;
    return '<div class="n-bar">' +
        '<div class="chips" role="group" aria-label="Bildirim filtresi">' +
          '<button type="button" data-nf="hepsi"' + (bFiltre === 'hepsi' ? ' class="active"' : '') + '>Tümü</button>' +
          '<button type="button" data-nf="yeni"' + (bFiltre === 'yeni' ? ' class="active"' : '') + '><span>Okunmamış</span> <em>' + yeni + '</em></button>' +
        '</div>' +
        '<button type="button" class="hc-link" data-n-hepsi' + (yeni ? '' : ' disabled') + '>Tümünü okundu say</button>' +
      '</div>' +
      (g.length ? '<ul class="n-list">' + g.map(function (b) {
        return '<li><a class="n-item spot' + (b.okundu ? '' : ' yeni') + '" href="' + b.link + '" data-bid="' + esc(b.id) + '">' +
          '<span class="n-ico t-' + b.tur + '">' + ikon(b.tur) + '</span>' +
          '<span class="n-txt"><b>' + esc(b.baslik) + '</b><span>' + esc(b.metin) + '</span></span>' +
          '<time datetime="' + b.tarih + '">' + esc(once(b.tarih)) + '</time>' +
          (b.okundu ? '' : '<i class="n-dot" aria-label="' + FE.t('Okunmadı') + '"></i>') +
        '</a></li>';
      }).join('') + '</ul>'
      : '<div class="h-empty spot"><div class="h-empty-anim" data-lottie="bildirim" data-loop="1"></div>' +
        '<h2>Tüm bildirimleri okudun.</h2><p>Yeni bir sipariş, sertifika ya da yazı olduğunda burada göreceksin.</p></div>');
  }

  /* ---------- Profil fotoğrafı / avatar ---------- */
  function avatarKarti() {
    var a = FE.hesap.aktif();
    return '<div class="spot av-card"><h3>Profil fotoğrafı</h3>' +
      '<div class="av-top">' +
        '<div class="av-prev">' + FE.hesap.avatarHTML(a, 'xl') + '</div>' +
        '<label class="av-drop" for="avDosya" tabindex="0">' +
          '<input type="file" id="avDosya" accept="image/png,image/jpeg,image/webp" hidden>' +
          '<span class="av-anim" data-lottie="profil" data-loop="1"></span>' +
          '<b>Fotoğraf yükle</b><span>Sürükle-bırak ya da tıkla</span><span class="av-hint">JPG, PNG, WEBP · en fazla 5 MB</span>' +
        '</label>' +
      '</div>' +
      '<small class="av-err" role="alert"></small>' +
      '<p class="av-lbl">Ya da hazır bir avatar seç</p>' +
      '<div class="av-grid">' + FE.avatarlar.map(function (v) {
        var on = !a.foto && a.avatar === v.id;
        return '<button type="button" class="av-opt' + (on ? ' on' : '') + '" data-avatar="' + v.id + '" aria-pressed="' + on + '" aria-label="' + FE.t('Avatar') + ' ' + (FE.avatarlar.indexOf(v) + 1) + '">' + FE.avatarSVG(v.id) + '</button>';
      }).join('') + '</div>' +
      '<button type="button" class="hc-link av-remove" data-av-kaldir' + (a.foto || a.avatar ? '' : ' hidden') + '>Fotoğrafı kaldır, baş harfleri kullan</button>' +
    '</div>';
  }
  function avatarYenile(basari) {
    var a = FE.hesap.aktif();
    $('.h-ava', kutu).innerHTML = FE.hesap.avatarHTML(a);
    $('.av-prev', kutu).innerHTML = FE.hesap.avatarHTML(a, 'xl');
    $$('.av-opt', kutu).forEach(function (b) { var on = !a.foto && a.avatar === b.getAttribute('data-avatar'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('[data-av-kaldir]', kutu).hidden = !(a.foto || a.avatar);
    if (basari) { var p = $('.av-prev', kutu); p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); }
  }
  function avatarHata(m) { var e = $('.av-err', kutu); e.textContent = m ? FE.t(m) : ''; e.classList.toggle('on', !!m); }
  function fotoIsle(dosya) {
    avatarHata('');
    if (!dosya) return;
    if (!/^image\/(png|jpeg|webp)$/.test(dosya.type)) return avatarHata('Yalnızca JPG, PNG veya WEBP yükleyebilirsin.');
    if (dosya.size > 5 * 1024 * 1024) return avatarHata('Dosya 5 MB’tan büyük olamaz.');
    var r = new FileReader();
    r.onerror = function () { avatarHata('Görsel okunamadı.'); };
    r.onload = function () {
      var img = new Image();
      img.onerror = function () { avatarHata('Görsel okunamadı.'); };
      img.onload = function () {
        var c = document.createElement('canvas'), boy = 256, kenar = Math.min(img.naturalWidth, img.naturalHeight);
        c.width = c.height = boy;
        c.getContext('2d').drawImage(img, (img.naturalWidth - kenar) / 2, (img.naturalHeight - kenar) / 2, kenar, kenar, 0, 0, boy, boy);
        var sonuc = FE.hesap.gorselKaydet({ foto: c.toDataURL('image/jpeg', 0.85) });
        if (sonuc === 'kota') return avatarHata('Fotoğraf çok büyük, başka bir görsel dene.');
        avatarYenile(true);
        FE.toast(FE.t('Profil fotoğrafın güncellendi.'));
      };
      img.src = r.result;
    };
    r.readAsDataURL(dosya);
  }

  /* ---------- Sayfa ---------- */
  var s = ozetSayilar(), ilkAd = k.ad.split(/\s+/)[0];
  document.title = 'Ferhat Eğitim Kurumları | ' + FE.t('Hesabım');
  kutu.innerHTML =
    '<section class="d-head h-head"><div class="container">' +
      '<div class="h-top">' +
        '<div class="h-ava blur-in">' + FE.hesap.avatarHTML(k) + '</div>' +
        '<div class="h-intro">' +
          '<span class="label blur-in">Öğrenci paneli</span>' +
          '<h1 class="blur-in" style="--d:.08s"><span>Merhaba,</span> <span class="shine" translate="no">' + esc(ilkAd) + '!</span></h1>' +
          '<p class="sub blur-in" style="--d:.16s"><span translate="no">' + esc(k.eposta) + '</span> · <span>Üyelik:</span> ' + esc(FE.tarih(k.tarih || Date.now())) + '</p>' +
        '</div>' +
        '<div class="h-cta blur-in" style="--d:.24s">' +
          '<button type="button" class="h-bell' + (s.bildirim ? ' ring' : '') + '" data-git="bildirimler" aria-label="' + FE.t('Bildirimler') + '">' + ikon('zil') + '<em data-n="bildirim"' + (s.bildirim ? '' : ' hidden') + '>' + s.bildirim + '</em></button>' +
          '<a href="kurslar.html" class="btn btn-ghost">Yeni kurs keşfet <span class="arr">→</span></a>' +
        '</div>' +
      '</div>' +
      '<div class="p-stats h-stats">' +
        '<div class="spot p-stat blur-in"><b data-count="' + s.kurs + '" data-h="kurs">0</b><span>Kurslarım</span></div>' +
        '<div class="spot p-stat blur-in" style="--d:.08s"><b data-count="' + s.ders + '" data-h="ders">0</b><span>Tamamlanan ders</span></div>' +
        '<div class="spot p-stat blur-in" style="--d:.16s"><b data-count="' + s.sertifika + '" data-h="sertifika">0</b><span>Sertifika</span></div>' +
        '<div class="spot p-stat blur-in" style="--d:.24s"><b data-count="' + s.ort + '" data-suffix="%" data-h="ort">0</b><span>Ortalama ilerleme</span></div>' +
      '</div>' +
    '</div></section>' +
    '<section class="h-body"><div class="container">' +
      '<div class="tabbar blur-in" role="tablist" aria-label="Hesabım bölümleri">' +
        '<button type="button" role="tab" data-sekme="kurslar">Kurslarım <em data-n="kurs">' + s.kurs + '</em></button>' +
        '<button type="button" role="tab" data-sekme="sertifikalar">Sertifikalarım <em data-n="sertifika">' + s.sertifika + '</em></button>' +
        '<button type="button" role="tab" data-sekme="siparisler">Siparişler <em data-n="siparis">' + s.siparis + '</em></button>' +
        '<button type="button" role="tab" data-sekme="bildirimler">Bildirimler <em class="n-new" data-n="bildirim"' + (s.bildirim ? '' : ' hidden') + '>' + s.bildirim + '</em></button>' +
        '<button type="button" role="tab" data-sekme="profil">Profil</button>' +
        '<span class="tab-pill" aria-hidden="true"></span>' +
      '</div>' +
      '<div class="h-panel" role="tabpanel" data-panel="kurslar">' + kurslarPaneli() + '</div>' +
      '<div class="h-panel" role="tabpanel" data-panel="sertifikalar" hidden>' + sertifikaPaneli() + '</div>' +
      '<div class="h-panel" role="tabpanel" data-panel="siparisler" hidden>' + siparisPaneli() + '</div>' +
      '<div class="h-panel" role="tabpanel" data-panel="bildirimler" hidden>' + bildirimPaneli() + '</div>' +
      '<div class="h-panel" role="tabpanel" data-panel="profil" hidden>' + profilPaneli() + '</div>' +
    '</div></section>';

  /* ---------- Sekmeler (kayan seçim + #adres) ---------- */
  var tabbar = $('.tabbar', kutu), pill = $('.tab-pill', tabbar);
  function yerlestir(b) { pill.style.left = b.offsetLeft + 'px'; pill.style.top = b.offsetTop + 'px'; pill.style.width = b.offsetWidth + 'px'; pill.style.height = b.offsetHeight + 'px'; }
  function sekme(ad, odak) {
    var b = $('[data-sekme="' + ad + '"]', tabbar) || $('[data-sekme]', tabbar);
    ad = b.getAttribute('data-sekme');
    $$('[data-sekme]', tabbar).forEach(function (x) { var on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
    $$('.h-panel', kutu).forEach(function (p) {
      var on = p.getAttribute('data-panel') === ad;
      if (on && p.hidden) { p.hidden = false; p.classList.remove('show'); void p.offsetWidth; p.classList.add('show'); }
      else if (!on) p.hidden = true;
    });
    yerlestir(b);
    /* dar ekranda sekme çubuğu kayar: seçili sekmeyi görünür yap */
    if (tabbar.scrollWidth > tabbar.clientWidth) tabbar.scrollLeft = b.offsetLeft - (tabbar.clientWidth - b.offsetWidth) / 2;
    if (odak) b.focus();
    try { history.replaceState(null, '', '#' + ad); } catch (e) { /* file:// */ }
  }
  tabbar.addEventListener('click', function (e) { var b = e.target.closest('[data-sekme]'); if (b) sekme(b.getAttribute('data-sekme')); });
  tabbar.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var l = $$('[data-sekme]', tabbar), i = l.indexOf(document.activeElement);
    if (i < 0) return;
    sekme(l[(i + (e.key === 'ArrowRight' ? 1 : l.length - 1)) % l.length].getAttribute('data-sekme'), true);
  });
  sekme((location.hash || '#kurslar').slice(1));
  addEventListener('load', function () { sekme($('.active', tabbar).getAttribute('data-sekme')); });
  addEventListener('resize', function () { yerlestir($('.active', tabbar)); });

  /* ---------- Sayıları güncelle ---------- */
  function sayilariYenile() {
    var y = ozetSayilar();
    $$('[data-h]', kutu).forEach(function (el) { var v = y[el.getAttribute('data-h')]; el.textContent = FE.sayi(v) + (el.getAttribute('data-suffix') || ''); });
    $$('[data-n]', kutu).forEach(function (el) { var v = y[el.getAttribute('data-n')]; el.textContent = v; if (el.getAttribute('data-n') === 'bildirim') el.hidden = !v; });
    var zil = $('.h-bell', kutu); if (zil) zil.classList.toggle('ring', !!y.bildirim);
    if ($('.active', tabbar)) yerlestir($('.active', tabbar));
  }
  function bildirimYenile() { $('[data-panel="bildirimler"]', kutu).innerHTML = bildirimPaneli(); sayilariYenile(); }
  function git(ad) { sekme(ad); scrollTo({ top: tabbar.getBoundingClientRect().top + scrollY - 120, behavior: 'smooth' }); }

  /* ---------- Etkileşimler ---------- */
  kutu.addEventListener('click', function (e) {
    var sb = e.target.closest('[data-sertifika]');
    if (sb) {
      var sl = sb.getAttribute('data-sertifika');
      var s2 = FE.hesap.sertifikalar().filter(function (x) { return x.kurs === sl; })[0];
      if (s2) FE.sertifikaGoster(s2);
      return;
    }
    var fb = e.target.closest('[data-fatura]');
    if (fb) { faturaGoster(FE.hesap.siparisler()[+fb.getAttribute('data-fatura')]); return; }
    var gb = e.target.closest('[data-git]');
    if (gb) { git(gb.getAttribute('data-git')); return; }
    var nf = e.target.closest('[data-nf]');
    if (nf) { bFiltre = nf.getAttribute('data-nf'); bildirimYenile(); return; }
    if (e.target.closest('[data-n-hepsi]')) {
      FE.hesap.okundu(FE.hesap.bildirimler().map(function (b) { return b.id; }));
      bildirimYenile();
      FE.toast(FE.t('Tüm bildirimler okundu olarak işaretlendi.'));
      return;
    }
    var bi = e.target.closest('[data-bid]');
    if (bi) {
      FE.hesap.okundu([bi.getAttribute('data-bid')]);
      var hedef = bi.getAttribute('href');
      if (hedef.indexOf('hesabim.html#') === 0) { e.preventDefault(); bildirimYenile(); git(hedef.split('#')[1]); }
      return;
    }
    var av = e.target.closest('[data-avatar]');
    if (av) {
      avatarHata('');
      if (FE.hesap.gorselKaydet({ avatar: av.getAttribute('data-avatar') }) === 'ok') { avatarYenile(true); FE.toast(FE.t('Avatarın güncellendi.')); }
      return;
    }
    if (e.target.closest('[data-av-kaldir]')) {
      FE.hesap.gorselKaydet({ foto: null, avatar: null });
      avatarHata(''); avatarYenile(false);
      FE.toast(FE.t('Profil fotoğrafı kaldırıldı.'));
    }
  });

  /* Fotoğraf seçme ve sürükle-bırak */
  kutu.addEventListener('change', function (e) { if (e.target.id === 'avDosya') { fotoIsle(e.target.files[0]); e.target.value = ''; } });
  kutu.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('av-drop')) { e.preventDefault(); $('#avDosya').click(); } });
  ['dragenter', 'dragover'].forEach(function (t) { kutu.addEventListener(t, function (e) { var d = e.target.closest('.av-drop'); if (d) { e.preventDefault(); d.classList.add('over'); } }); });
  ['dragleave', 'drop'].forEach(function (t) {
    kutu.addEventListener(t, function (e) {
      var d = e.target.closest('.av-drop'); if (!d) return;
      e.preventDefault(); d.classList.remove('over');
      if (t === 'drop' && e.dataTransfer && e.dataTransfer.files.length) fotoIsle(e.dataTransfer.files[0]);
    });
  });
  /* Bildirimdeki "Sertifikalarım" bağlantısı: aynı sayfada sekme değiştirir */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.toast a[href^="#"], .user-drop a[href^="hesabim.html#"], .auth-m a[href^="hesabim.html#"]');
    if (a) { e.preventDefault(); document.body.classList.remove('menu-open'); git(a.getAttribute('href').split('#')[1]); }
  });

  /* ---------- Profil formları ---------- */
  function hata(input, mesaj) {
    var f = input.closest('.field');
    f.classList.toggle('error', !!mesaj);
    if (mesaj) $('small', f).textContent = mesaj;
    return !mesaj;
  }
  kutu.addEventListener('submit', function (e) {
    e.preventDefault();
    if (e.target.id === 'profilForm') {
      var ad = $('#pAd'), tel = $('#pTel'), adV = ad.value.trim().replace(/\s+/g, ' '), telV = tel.value.trim();
      var ok = hata(ad, adV.length >= 3 ? '' : 'Adınızı ve soyadınızı yazın.');
      ok = hata(tel, !telV || /^[+()\d\s-]{7,20}$/.test(telV) ? '' : 'Geçerli bir telefon numarası girin.') && ok;
      if (!ok) return;
      FE.hesap.profilGuncelle({ ad: adV, telefon: telV });
      avatarYenile(false);
      $('.h-intro h1 .shine', kutu).textContent = adV.split(' ')[0] + '!';
      FE.toast(FE.t('Bilgilerin güncellendi.'));
    }
    if (e.target.id === 'sifreForm') {
      var es = $('#sEski'), y1 = $('#sYeni'), y2 = $('#sYeni2');
      var ok2 = hata(es, es.value ? '' : 'Mevcut şifreni gir.');
      ok2 = hata(y1, y1.value.length >= 8 ? '' : 'Şifre en az 8 karakter olmalı.') && ok2;
      ok2 = hata(y2, y2.value && y2.value === y1.value ? '' : 'Şifreler eşleşmiyor.') && ok2;
      if (!ok2) return;
      var r = FE.hesap.sifreDegistir(es.value, y1.value);
      if (r === 'eski') { hata(es, 'Mevcut şifre hatalı.'); return; }
      e.target.reset();
      FE.toast(FE.t('Şifren güncellendi.'));
    }
  });
})();
