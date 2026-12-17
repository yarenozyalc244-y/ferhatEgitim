/* =========================================================
   ŞABLON 3 — hesap.js
   Kayıt ol / Giriş yap / Çıkış yap ve navbar kullanıcı alanı.

   ÖNEMLİ: Bu site sunucusuz bir şablondur. Hesaplar yalnızca
   ziyaretçinin kendi tarayıcısında (localStorage) saklanır ve
   şifre basit bir özetle tutulur. Bu GERÇEK bir güvenlik
   sağlamaz; canlı bir sitede üyelik ve ödeme işlemleri mutlaka
   bir sunucu (backend) ve veritabanı üzerinden yapılmalıdır.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  var K_KULLANICILAR = 'ferhat-kullanicilar', K_OTURUM = 'ferhat-oturum';
  var EPOSTA_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* Basit (FNV-1a) özet — yalnızca şifreyi düz metin saklamamak için; şifreleme değildir. */
  function ozet(metin) {
    var h = 2166136261;
    for (var i = 0; i < metin.length; i++) { h ^= metin.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(16);
  }
  function sifreOzeti(eposta, sifre) { return ozet('ferhat:' + eposta + ':' + sifre); }

  function kullanicilar() { return FE.depo.oku(K_KULLANICILAR, []); }
  function bul(eposta) {
    var l = kullanicilar();
    for (var i = 0; i < l.length; i++) if (l[i].eposta === eposta) return l[i];
    return null;
  }
  function guncelle(k) {
    var l = kullanicilar().filter(function (x) { return x.eposta !== k.eposta; });
    l.push(k);
    FE.depo.yaz(K_KULLANICILAR, l);
  }
  function aktif() { var e = FE.depo.oku(K_OTURUM, null); return e ? bul(e) : null; }

  /* ---------- Örnek (demo) hesap ----------
     Sunumda her tarayıcıda aynı bilgilerle giriş yapılabilsin diye
     tarayıcıda yoksa eklenir:  demo@ferhategitim.com  /  Demo1234!
     "Python ile Veri Bilimi" kursu satın alınmış, tüm modülleri,
     videoları ve laboratuvarı bitirilmiş; sertifikası verilmiştir.
     Hesap zaten varsa üzerine yazılmaz (yapılan değişiklikler korunur). */
  var DEMO = { ad: 'Deniz Yılmaz', eposta: 'demo@ferhategitim.com', sifre: 'Demo1234!', kurs: 'python-veri-bilimi' };
  (function demoHesap() {
    var c = FE.kurs(DEMO.kurs);
    if (!c || bul(DEMO.eposta)) return;
    var kayit = '2026-09-01T09:00:00.000Z', alis = '2026-09-01T09:20:00.000Z', bitis = '2026-11-20T16:40:00.000Z';
    var n = c.mufredat.length, videolar = [], k = {};
    for (var i = 0; i < n; i++) videolar.push(true);
    k.ad = DEMO.ad; k.eposta = DEMO.eposta; k.sifre = sifreOzeti(DEMO.eposta, DEMO.sifre); k.tarih = kayit;
    k.kurslar = [c.slug];
    k.ilerleme = {}; k.ilerleme[c.slug] = n;
    k.tamamlanan = {}; k.tamamlanan[c.slug] = bitis;
    k.video = {}; k.video[c.slug] = videolar;
    k.lab = {}; k.lab[c.slug] = [true, true, true];
    k.siparisler = [{
      kalemler: [{ slug: c.slug, ad: c.ad, fiyat: c.fiyat, liste: c.eski }],
      liste: c.eski, kampanya: c.eski - c.fiyat, kod: null, kodYuzde: 0, kodInd: 0, toplam: c.fiyat,
      tarih: alis, no: 'FES-' + new Date(alis).getFullYear() + '-' + ('000000' + ozet('siparis:' + DEMO.eposta + ':' + alis).toUpperCase()).slice(-6)
    }];
    guncelle(k);
  })();
  function basHarf(ad) {
    return ad.trim().split(/\s+/).slice(0, 2).map(function (p) { return p.charAt(0); }).join('').toLocaleUpperCase('tr-TR');
  }
  function haber() { document.dispatchEvent(new CustomEvent('fe:oturum')); }

  /* Yönlendirme yalnızca site içindeki sayfalara yapılır */
  function donusSayfasi() {
    var d = FE.param('donus');
    return d && /^[a-z0-9-]+\.html(\?[a-z0-9=&-]*)?$/i.test(d) ? d : 'index.html';
  }

  FE.hesap = {
    aktif: aktif,
    cikis: function () { FE.depo.sil(K_OTURUM); ciz(); haber(); },
    /* Ödeme sonrası satın alınan kursları hesaba işler */
    kurslarEkle: function (sluglar) {
      var k = aktif(); if (!k) return;
      k.kurslar = k.kurslar || [];
      sluglar.forEach(function (s) { if (k.kurslar.indexOf(s) < 0) k.kurslar.push(s); });
      guncelle(k); ciz();
    },
    sahip: function (slug) { var k = aktif(); return !!(k && k.kurslar && k.kurslar.indexOf(slug) > -1); },
    basHarf: basHarf,

    /* ---------- İlerleme (Hesabım) ----------
       Her kursun müfredatı modüllere ayrılır; ilerleme tamamlanan
       modül sayısı olarak tutulur. (Demo: gerçek ders izleme yok.) */
    ilerleme: function (slug, k) {
      k = k || aktif(); var kurs = FE.kurs(slug);
      if (!k || !kurs) return { bitti: 0, toplam: 0, yuzde: 0, ders: 0 };
      var bitti = Math.min((k.ilerleme || {})[slug] || 0, kurs.mufredat.length), ders = 0;
      for (var i = 0; i < bitti; i++) ders += kurs.mufredat[i][1];
      return { bitti: bitti, toplam: kurs.mufredat.length, yuzde: Math.round(bitti / kurs.mufredat.length * 100), ders: ders,
        tarih: (k.tamamlanan || {})[slug] || null };
    },
    /* Sıradaki modülü tamamlar; kurs bitince sertifika tarihi yazılır */
    ilerlet: function (slug) {
      var k = aktif(), kurs = FE.kurs(slug);
      if (!k || !kurs || !FE.hesap.sahip(slug)) return null;
      k.ilerleme = k.ilerleme || {}; k.tamamlanan = k.tamamlanan || {};
      var n = Math.min((k.ilerleme[slug] || 0) + 1, kurs.mufredat.length);
      k.ilerleme[slug] = n;
      if (n === kurs.mufredat.length && !k.tamamlanan[slug]) k.tamamlanan[slug] = new Date().toISOString();
      guncelle(k);
      return FE.hesap.ilerleme(slug, k);
    },
    /* Bitirme modülündeki laboratuvar görevleri: [true, false, true] */
    labDurum: function (slug, k) {
      k = k || aktif();
      var d = ((k && k.lab) || {})[slug] || [];
      return [!!d[0], !!d[1], !!d[2]];
    },
    labGorev: function (slug, i) {
      var k = aktif(); if (!k || !FE.hesap.sahip(slug)) return null;
      k.lab = k.lab || {};
      var d = FE.hesap.labDurum(slug, k); d[i] = true;
      k.lab[slug] = d; guncelle(k);
      return d;
    },
    /* Ders videoları: modül başına "sonuna kadar izlendi" bilgisi */
    videoDurum: function (slug, k) {
      k = k || aktif();
      var d = ((k && k.video) || {})[slug] || [], n = (FE.kurs(slug) || { mufredat: [] }).mufredat.length || 6, out = [];
      for (var i = 0; i < n; i++) out.push(!!d[i]);
      return out;
    },
    videoIzlendi: function (slug, i) {
      var k = aktif(); if (!k || !FE.hesap.sahip(slug)) return null;
      k.video = k.video || {};
      var d = FE.hesap.videoDurum(slug, k); d[i] = true;
      k.video[slug] = d; guncelle(k);
      return d;
    },

    /* ---------- Sertifika ----------
       Numara e-posta + kurstan türetilir, hep aynı çıkar: FEK-2026-3FA9C1
       NOT: Gerçek bir sitede sertifikalar sunucudaki veritabanında tutulur
       ve doğrulama oradan yapılır. Burada yalnızca bu tarayıcıdaki
       hesaplar ve veri.js'teki örnek sertifikalar doğrulanabilir. */
    sertifikaNo: function (eposta, slug, tarih) {
      return 'FEK-' + new Date(tarih).getFullYear() + '-' + ('000000' + ozet('sertifika:' + eposta + ':' + slug).toUpperCase()).slice(-6);
    },
    sertifikalar: function (k) {
      k = k || aktif(); if (!k) return [];
      return Object.keys(k.tamamlanan || {}).filter(FE.kurs).map(function (slug) {
        var t = k.tamamlanan[slug];
        return { no: FE.hesap.sertifikaNo(k.eposta, slug, t), ad: k.ad, kurs: slug, tarih: t };
      });
    },
    sertifikaBul: function (no) {
      no = String(no || '').trim().toUpperCase();
      var l = kullanicilar();
      for (var i = 0; i < l.length; i++) {
        var s = FE.hesap.sertifikalar(l[i]);
        for (var j = 0; j < s.length; j++) if (s[j].no === no) return s[j];
      }
      var ornek = FE.ornekSertifikalar || [];
      for (var m = 0; m < ornek.length; m++) if (ornek[m].no === no) return ornek[m];
      return null;
    },

    /* ---------- Profil ---------- */
    profilGuncelle: function (bilgi) {
      var k = aktif(); if (!k) return false;
      if (bilgi.ad) k.ad = bilgi.ad;
      k.telefon = bilgi.telefon || '';
      guncelle(k); ciz(); haber();
      return true;
    },
    sifreDegistir: function (eski, yeni) {
      var k = aktif(); if (!k) return 'oturum';
      if (k.sifre !== sifreOzeti(k.eposta, eski)) return 'eski';
      k.sifre = sifreOzeti(k.eposta, yeni);
      guncelle(k);
      return 'ok';
    },

    /* ---------- Siparişler ----------
       Ödeme sonrası sepet.js kaydeder. Bu özellikten önce alınan
       kurslar tek bir "Önceki kayıtlar" siparişinde gösterilir
       (yalnızca görüntü; kayıt oluşturulmaz). */
    siparisEkle: function (s) {
      var k = aktif(); if (!k) return null;
      s.tarih = s.tarih || new Date().toISOString();
      s.no = 'FES-' + new Date(s.tarih).getFullYear() + '-' + ('000000' + ozet('siparis:' + k.eposta + ':' + s.tarih).toUpperCase()).slice(-6);
      k.siparisler = (k.siparisler || []).concat([s]);
      guncelle(k);
      return s;
    },
    siparisler: function (k) {
      k = k || aktif(); if (!k) return [];
      var l = (k.siparisler || []).slice(), alinan = {};
      l.forEach(function (s) { s.kalemler.forEach(function (x) { alinan[x.slug] = 1; }); });
      var eski = (k.kurslar || []).filter(function (sl) { return !alinan[sl] && FE.kurs(sl); });
      if (eski.length) {
        var kal = eski.map(function (sl) { var c = FE.kurs(sl); return { slug: sl, ad: c.ad, fiyat: c.fiyat, liste: c.eski }; });
        var liste = 0, top = 0; kal.forEach(function (x) { liste += x.liste; top += x.fiyat; });
        l.push({ no: '', onceki: true, tarih: k.tarih || new Date().toISOString(), kalemler: kal, liste: liste, kampanya: liste - top, kod: null, kodInd: 0, toplam: top });
      }
      return l.sort(function (a, b) { return new Date(b.tarih) - new Date(a.tarih); });
    },

    /* ---------- Bildirimler ----------
       Hesap verilerinden türetilir; yalnızca okunanların kimliği saklanır. */
    bildirimler: function (k) {
      k = k || aktif(); if (!k) return [];
      var uye = new Date(k.tarih || Date.now()), gun = 864e5, l = [];
      function ekle(id, tur, tarih, baslik, metin, link) { l.push({ id: id, tur: tur, tarih: new Date(tarih).toISOString(), baslik: baslik, metin: metin, link: link }); }
      ekle('hosgeldin', 'hosgeldin', uye, 'Ağa hoş geldin!', 'Profilini tamamla, fotoğrafını ekle ve ilk kursunu seç.', 'hesabim.html#profil');
      if ((k.kurslar || []).length < FE.kurslar.length)
        ekle('kampanya-ferhat10', 'kampanya', +uye + gun, 'Sana özel indirim', 'FERHAT10 koduyla sepetinde %10 ek indirim kazan.', 'sepet.html');
      FE.hesap.siparisler(k).forEach(function (s) {
        if (s.onceki) return;
        ekle('siparis:' + s.no, 'siparis', s.tarih, 'Siparişin onaylandı', s.no + ' · ' + s.kalemler.length + ' kurs · ' + FE.para(s.toplam), 'hesabim.html#siparisler');
      });
      Object.keys(k.tamamlanan || {}).forEach(function (sl) {
        var c = FE.kurs(sl); if (c) ekle('sertifika:' + sl, 'sertifika', k.tamamlanan[sl], 'Sertifikan hazır', c.ad, 'hesabim.html#sertifikalar');
      });
      (k.kurslar || []).forEach(function (sl) {
        var c = FE.kurs(sl), p = FE.hesap.ilerleme(sl, k);
        if (!c || p.yuzde === 100) return;
        var s = FE.hesap.siparisler(k).filter(function (x) { return x.kalemler.some(function (y) { return y.slug === sl; }); })[0];
        ekle('devam:' + sl, 'devam', +new Date(s ? s.tarih : uye) + gun * 2,
          p.bitti ? 'Kaldığın yerden devam et' : 'Kursuna başlamaya hazır mısın?', c.ad + ' · ' + c.mufredat[p.bitti][0], 'ders.html?kurs=' + sl);
      });
      /* son 3 yazı (üyelikten en fazla 45 gün öncesine kadar) */
      (FE.blog || []).slice().sort(function (x, y) { return new Date(y.tarih) - new Date(x.tarih); }).slice(0, 3).forEach(function (y) {
        if (new Date(y.tarih) >= uye - gun * 45) ekle('yazi:' + y.slug, 'yazi', y.tarih, 'Yeni blog yazısı', y.baslik, 'yazi.html?yazi=' + y.slug);
      });
      var okunan = k.okunan || [], simdi = Date.now();
      return l.map(function (b) {
          if (new Date(b.tarih) > simdi) b.tarih = new Date(simdi).toISOString();
          b.okundu = okunan.indexOf(b.id) > -1; return b;
        })
        .sort(function (a, b) { return new Date(b.tarih) - new Date(a.tarih); });
    },
    okunmamis: function (k) { return FE.hesap.bildirimler(k).filter(function (b) { return !b.okundu; }).length; },
    okundu: function (idler) {
      var k = aktif(); if (!k) return;
      k.okunan = k.okunan || [];
      idler.forEach(function (id) { if (k.okunan.indexOf(id) < 0) k.okunan.push(id); });
      guncelle(k); ciz();
    },

    /* ---------- Profil fotoğrafı / avatar ----------
       Fotoğraf 256×256 JPEG olarak hesap kaydına yazılır. Tarayıcı
       depolaması dolarsa 'kota' döner. */
    gorselKaydet: function (bilgi) {
      var k = aktif(); if (!k) return 'oturum';
      var yedek = { foto: k.foto, avatar: k.avatar };
      if ('foto' in bilgi) { k.foto = bilgi.foto || null; if (bilgi.foto) k.avatar = null; }
      if ('avatar' in bilgi) { k.avatar = bilgi.avatar || null; if (bilgi.avatar) k.foto = null; }
      var l = kullanicilar().filter(function (x) { return x.eposta !== k.eposta; }).concat([k]);
      try { localStorage.setItem(K_KULLANICILAR, JSON.stringify(l)); }
      catch (e) { k.foto = yedek.foto; k.avatar = yedek.avatar; return 'kota'; }
      ciz(); haber();
      return 'ok';
    },
    avatarHTML: function (k, sinif) {
      var c = 'ava' + (sinif ? ' ' + sinif : '');
      if (k && k.foto && /^data:image\//.test(k.foto)) return '<span class="' + c + ' has-img"><img src="' + k.foto + '" alt=""></span>';
      if (k && k.avatar && FE.avatarSVG(k.avatar)) return '<span class="' + c + ' has-img">' + FE.avatarSVG(k.avatar) + '</span>';
      return '<span class="' + c + '">' + FE.esc(basHarf(k ? k.ad : '?')) + '</span>';
    }
  };

  /* ---------- Hazır avatarlar (ağ / düğüm stili, SVG) ---------- */
  FE.avatarlar = [
    { id: 'buz', a: '#8fb8de', b: '#2a4566', y: '#eef3f9' },
    { id: 'gece', a: '#4f78a3', b: '#131a2c', y: '#c9d6e6' },
    { id: 'zumrut', a: '#5ec4a8', b: '#123a35', y: '#e2f6ef' },
    { id: 'ametist', a: '#a38be0', b: '#2b2250', y: '#efe9fb' },
    { id: 'kehribar', a: '#f0b968', b: '#4a3216', y: '#fdf2e1' },
    { id: 'mercan', a: '#ef8b7c', b: '#4a1f1c', y: '#fde9e6' },
    { id: 'gumus', a: '#d5dde8', b: '#59667a', y: '#ffffff' },
    { id: 'okyanus', a: '#56b6e8', b: '#0f2e4a', y: '#e3f4fd' }
  ];
  var avSayac = 0;
  FE.avatarSVG = function (id) {
    var v = null;
    for (var i = 0; i < FE.avatarlar.length; i++) if (FE.avatarlar[i].id === id) v = FE.avatarlar[i];
    if (!v) return '';
    /* tohumlu düğüm deseni: her avatarda farklı */
    var t = 0; for (var j = 0; j < id.length; j++) t = (t * 31 + id.charCodeAt(j)) % 9973;
    function r() { t = (t * 16807) % 2147483647; return t / 2147483647; }
    var dug = [], cizgi = '', nokta = '';
    for (var n = 0; n < 7; n++) dug.push([8 + r() * 84, 6 + r() * 46]);
    dug.forEach(function (p, q) { var s = dug[(q + 1 + Math.floor(r() * 2)) % dug.length]; cizgi += 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'L' + s[0].toFixed(1) + ' ' + s[1].toFixed(1); });
    dug.forEach(function (p, q) { nokta += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (q % 3 ? 1.4 : 2.2) + '"/>'; });
    var g = 'av-' + id + '-' + (++avSayac);   /* her çizimde benzersiz: gizli kopyaya bağlanıp siyah çıkmasın */
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + v.a + '"/><stop offset="1" stop-color="' + v.b + '"/></linearGradient></defs>' +
      '<rect width="100" height="100" fill="url(#' + g + ')"/>' +
      '<g stroke="' + v.y + '" stroke-opacity=".35" stroke-width=".8" fill="none"><path d="' + cizgi + '"/></g><g fill="' + v.y + '" fill-opacity=".7">' + nokta + '</g>' +
      '<circle cx="50" cy="42" r="15" fill="' + v.y + '" fill-opacity=".92"/>' +
      '<path d="M20 100c2-19 14-30 30-30s28 11 30 30z" fill="' + v.y + '" fill-opacity=".92"/>' +
      '<circle cx="50" cy="42" r="15" fill="none" stroke="' + v.b + '" stroke-opacity=".25" stroke-width="1.5"/></svg>';
  };

  /* ---------- Navbar kullanıcı alanı ---------- */
  function ciz() {
    var k = aktif();
    $$('[data-auth]').forEach(function (slot) {
      var mobil = slot.classList.contains('auth-m');
      if (!k) {
        slot.innerHTML = '<a href="giris.html" class="nav-login">Giriş yap</a><a href="kayit.html" class="nav-register">Kayıt ol</a>';
        return;
      }
      var ad = FE.esc(k.ad), ilk = FE.esc(k.ad.split(/\s+/)[0]), ep = FE.esc(k.eposta);
      var kurslar = (k.kurslar || []).map(FE.kurs).filter(Boolean);
      var yeni = FE.hesap.okunmamis(k), ava = FE.hesap.avatarHTML(k);
      var nokta = yeni ? '<i class="ud-dot" aria-label="' + yeni + ' yeni bildirim"></i>' : '';
      if (mobil) {
        slot.innerHTML = '<div class="m-user">' + ava + '<div><b>' + ad + '</b><span>' + ep + '</span></div></div>' +
          '<a href="hesabim.html#kurslar" class="nav-login">Kurslarım (' + kurslar.length + ')</a>' +
          '<a href="hesabim.html#bildirimler" class="nav-login">Bildirimler' + (yeni ? ' <em class="m-n">' + yeni + '</em>' : '') + '</a>' +
          '<a href="hesabim.html#siparisler" class="nav-login">Siparişler</a>' +
          '<a href="hesabim.html#profil" class="nav-login">Profil</a>' +
          '<a href="sepet.html" class="nav-login">Sepetim</a>' +
          '<button type="button" class="nav-login" data-cikis>Çıkış yap</button>';
        return;
      }
      slot.innerHTML =
        '<div class="user-menu">' +
          '<button type="button" class="user-btn" aria-haspopup="true" aria-expanded="false">' + ava + (yeni ? '<i class="ub-dot" aria-hidden="true"></i>' : '') + '<span class="uname">' + ilk + '</span></button>' +
          '<div class="user-drop">' +
            '<div class="ud-head">' + ava + '<div><b>' + ad + '</b><span>' + ep + '</span></div></div>' +
            '<div class="ud-sec"><a href="hesabim.html" class="ud-label">Kurslarım (' + kurslar.length + ')</a>' +
              (kurslar.length ? kurslar.slice(0, 4).map(function (c) { return '<a href="kurs-detay.html?kurs=' + c.slug + '">' + FE.esc(c.ad) + '</a>'; }).join('')
                : '<span class="ud-empty">Henüz kayıtlı kursun yok.</span>') +
            '</div>' +
            '<a href="hesabim.html" class="ud-link">Hesabım' + nokta + '</a>' +
            (yeni ? '<a href="hesabim.html#bildirimler" class="ud-link ud-noti"><span>Bildirimler</span><em>' + yeni + '</em></a>' : '') +
            '<a href="sepet.html" class="ud-link">Sepetim</a>' +
            '<button type="button" class="ud-link ud-out" data-cikis>Çıkış yap</button>' +
          '</div>' +
        '</div>';
    });
  }
  ciz();

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.user-btn');
    $$('.user-menu.open').forEach(function (m) { if (!btn || m !== btn.parentNode) { m.classList.remove('open'); $('.user-btn', m).setAttribute('aria-expanded', 'false'); } });
    if (btn) {
      var acik = btn.parentNode.classList.toggle('open');
      btn.setAttribute('aria-expanded', acik);
    }
    if (e.target.closest('[data-cikis]')) {
      FE.hesap.cikis();
      document.body.classList.remove('menu-open');
      FE.toast('Çıkış yapıldı. Görüşmek üzere!');
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') $$('.user-menu.open').forEach(function (m) { m.classList.remove('open'); });
  });

  /* ---------- Ortak form yardımcıları ---------- */
  function hata(input, mesaj) {
    var f = input.closest('.field');
    f.classList.toggle('error', !!mesaj);
    if (mesaj) $('small', f).textContent = mesaj;
    return !mesaj;
  }
  function salla(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }

  /* Şifreyi göster / gizle */
  $$('.pw-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      var inp = b.parentNode.querySelector('input');
      var gizli = inp.type === 'password';
      inp.type = gizli ? 'text' : 'password';
      b.textContent = gizli ? 'Gizle' : 'Göster';
      b.setAttribute('aria-pressed', gizli);
    });
  });

  /* Zaten giriş yapılmışsa form yerine bilgi göster */
  function zatenGirisli(kart) {
    var k = aktif(); if (!k || !kart) return false;
    kart.innerHTML = '<div class="auth-done">' + FE.hesap.avatarHTML(k, 'big') +
      '<h1>Merhaba, ' + FE.esc(k.ad.split(/\s+/)[0]) + '!</h1><p>Zaten <b>' + FE.esc(k.eposta) + '</b> hesabıyla giriş yaptın.</p>' +
      '<div class="auth-done-actions"><a href="kurslar.html" class="btn btn-primary">Kurslara göz at <span class="arr">→</span></a>' +
      '<button type="button" class="btn btn-ghost" data-cikis>Çıkış yap</button></div></div>';
    return true;
  }
  /* Çıkış yapılırsa giriş/kayıt sayfasında formu geri getir */
  document.addEventListener('fe:oturum', function () { if ($('.auth-card') && !aktif()) location.reload(); });

  function basariVeGit(kart, baslik, metin) {
    kart.innerHTML = '<div class="auth-done"><div class="auth-done-anim" data-lottie="basarili-giris" aria-hidden="true"></div>' +
      '<h1>' + FE.esc(baslik) + '</h1><p>' + FE.esc(metin) + '</p></div>';
    setTimeout(function () { location.href = donusSayfasi(); }, 2000);
  }

  /* ---------- Giriş formu ---------- */
  var giris = $('#girisForm');
  if (giris) {
    var gKart = giris.closest('.auth-card');
    var kayitLink = $('[data-kayit-link]');
    if (kayitLink && FE.param('donus')) kayitLink.setAttribute('href', 'kayit.html?donus=' + encodeURIComponent(donusSayfasi()));
    if (!zatenGirisli(gKart)) {
      if (FE.param('donus') === 'sepet.html') $('.form-msg', giris).textContent = 'Ödemeye devam etmek için giriş yap.';
      giris.addEventListener('submit', function (e) {
        e.preventDefault();
        var ep = $('#gEposta'), sf = $('#gSifre'), msg = $('.form-msg', giris);
        var eposta = ep.value.trim().toLowerCase();
        var ok = hata(ep, EPOSTA_RE.test(eposta) ? '' : 'Geçerli bir e-posta adresi girin.');
        ok = hata(sf, sf.value ? '' : 'Şifrenizi girin.') && ok;
        msg.textContent = '';
        if (!ok) { salla(gKart); return; }
        var k = bul(eposta);
        if (!k) { msg.innerHTML = 'Bu e-postayla kayıtlı hesap bulunamadı. <a href="kayit.html">Hemen kayıt ol →</a>'; salla(gKart); return; }
        if (k.sifre !== sifreOzeti(eposta, sf.value)) { hata(sf, 'Şifre hatalı, tekrar deneyin.'); salla(gKart); return; }
        FE.depo.yaz(K_OTURUM, eposta);
        ciz(); haber();
        basariVeGit(gKart, 'Hoş geldin, ' + k.ad.split(/\s+/)[0] + '!', 'Giriş başarılı, yönlendiriliyorsun…');
      });
    }
  }

  /* ---------- Kayıt formu ---------- */
  var kayit = $('#kayitForm');
  if (kayit) {
    var kKart = kayit.closest('.auth-card');
    var girisLink = $('[data-giris-link]');
    if (girisLink && FE.param('donus')) girisLink.setAttribute('href', 'giris.html?donus=' + encodeURIComponent(donusSayfasi()));
    if (!zatenGirisli(kKart)) {
      var sifre = $('#kSifre'), olcer = $('.pw-meter'), olcYazi = $('.pw-text');
      var seviyeler = ['Çok zayıf', 'Zayıf', 'Orta', 'İyi', 'Güçlü'];
      sifre.addEventListener('input', function () {
        var v = sifre.value, p = 0;
        if (v.length >= 8) p++;
        if (/[a-zçğıöşü]/.test(v) && /[A-ZÇĞİÖŞÜ]/.test(v)) p++;
        if (/\d/.test(v)) p++;
        if (/[^A-Za-z0-9çğıöşüÇĞİÖŞÜ]/.test(v)) p++;
        olcer.setAttribute('data-p', v ? p : 0);
        olcYazi.textContent = v ? 'Şifre gücü: ' + seviyeler[p] : 'En az 8 karakter; büyük-küçük harf, rakam ve sembol önerilir.';
      });

      kayit.addEventListener('submit', function (e) {
        e.preventDefault();
        var ad = $('#kAd'), ep = $('#kEposta'), s2 = $('#kSifre2'), onay = $('#kOnay');
        var eposta = ep.value.trim().toLowerCase(), adV = ad.value.trim().replace(/\s+/g, ' ');
        var ok = hata(ad, adV.length >= 3 ? '' : 'Adınızı ve soyadınızı yazın.');
        ok = hata(ep, !EPOSTA_RE.test(eposta) ? 'Geçerli bir e-posta adresi girin.' : bul(eposta) ? 'Bu e-posta zaten kayıtlı. Giriş yapmayı deneyin.' : '') && ok;
        ok = hata(sifre, sifre.value.length >= 8 ? '' : 'Şifre en az 8 karakter olmalı.') && ok;
        ok = hata(s2, s2.value && s2.value === sifre.value ? '' : 'Şifreler eşleşmiyor.') && ok;
        onay.closest('.check').classList.toggle('error', !onay.checked);
        ok = onay.checked && ok;
        if (!ok) { salla(kKart); return; }
        guncelle({ ad: adV, eposta: eposta, sifre: sifreOzeti(eposta, sifre.value), kurslar: [], tarih: new Date().toISOString() });
        FE.depo.yaz(K_OTURUM, eposta);
        ciz(); haber();
        basariVeGit(kKart, 'Ağa hoş geldin, ' + adV.split(' ')[0] + '!', 'Hesabın oluşturuldu, yönlendiriliyorsun…');
      });
    }
  }
})();
