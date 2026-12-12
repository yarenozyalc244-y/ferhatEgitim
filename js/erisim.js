/* =========================================================
   ŞABLON 3 — erisim.js
   Erişilebilirlik paneli (sol alttaki düğme, kısayol Alt + A):
   yazı boyutu, satır/harf aralığı, yüksek kontrast, disleksi dostu
   yazı tipi, bağlantı vurgusu, animasyonları durdurma, okuma
   kılavuzu, büyük imleç ve sesli okuma.
   Ayarlar localStorage'da "ferhat-erisim" anahtarında tutulur;
   sınıflar sayfa açılırken <head>'deki satırda <html>'e yazılır
   (a-aralik, a-kontrast, a-disleksi, a-link, a-hareket, a-kilavuz,
   a-imlec ve data-boyut), böylece sayfa titremeden açılır.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE = window.FE || {};
  var html = document.documentElement, KEY = 'ferhat-erisim';
  var BOYUTLAR = [100, 112, 125, 137, 150];
  var ayar = FE.depo.oku(KEY, {}) || {};
  function t(s) { return FE.t ? FE.t(s) : s; }

  var IK = {
    aralik: '<path d="M4 6h16M4 12h16M4 18h10"/><path d="M20 15v6M18 19l2 2 2-2"/>',
    kontrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',
    disleksi: '<path d="M4 19 9 5l5 14M6 14h6"/><path d="M15 19v-7a3 3 0 0 1 6 0v7M15 15h6"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/><path d="M4 22h16"/>',
    hareket: '<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
    kilavuz: '<rect x="3" y="9" width="18" height="6" rx="1.5"/><path d="M3 5h18M3 19h18" stroke-opacity=".45"/>',
    imlec: '<path d="M5 3l14 7-6 2-2 6Z"/><path d="m13 12 5 5"/>'
  };
  var GORUNUM = [
    { k: 'aralik', ad: 'Satır ve harf aralığı', ac: 'Metni ferahlatır' },
    { k: 'kontrast', ad: 'Yüksek kontrast', ac: 'Renkleri keskinleştirir' },
    { k: 'disleksi', ad: 'Disleksi dostu yazı', ac: 'Ayırt edilmesi kolay harfler' },
    { k: 'link', ad: 'Bağlantıları vurgula', ac: 'Linklerin altı çizilir' }
  ];
  var HAREKET = [
    { k: 'hareket', ad: 'Animasyonları durdur', ac: '3D, geçiş ve imleç efektleri durur' },
    { k: 'kilavuz', ad: 'Okuma kılavuzu', ac: 'Satırı takip eden şerit' },
    { k: 'imlec', ad: 'Büyük imleç', ac: 'İri, yüksek kontrastlı imleç' }
  ];
  var ADLAR = {};
  GORUNUM.concat(HAREKET).forEach(function (o) { ADLAR[o.k] = o.ad; });

  function kart(o) {
    return '<button type="button" class="a11y-opt" data-a="' + o.k + '" aria-pressed="' + (ayar[o.k] ? 'true' : 'false') + '">' +
      '<span class="a11y-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IK[o.k] + '</svg></span>' +
      '<b>' + o.ad + '</b><small>' + o.ac + '</small><i class="a11y-sw" aria-hidden="true"></i></button>';
  }

  /* ---------- Sınıfları uygula ---------- */
  function uygula() {
    Object.keys(IK).forEach(function (k) { html.classList.toggle('a-' + k, !!ayar[k]); });
    var b = ayar.boyut || 100;
    if (b !== 100) html.setAttribute('data-boyut', b); else html.removeAttribute('data-boyut');
    var n = Object.keys(IK).filter(function (k) { return ayar[k]; }).length + (b !== 100 ? 1 : 0);
    if (rozet) { rozet.textContent = n; rozet.hidden = !n; }
    if (cikti) cikti.textContent = FE.dil === 'en' ? b + '%' : '%' + b;
    if (kucult) kucult.disabled = b <= BOYUTLAR[0];
    if (buyut) buyut.disabled = b >= BOYUTLAR[BOYUTLAR.length - 1];
    kilavuzKur();
    document.dispatchEvent(new CustomEvent('fe:erisim', { detail: ayar }));
  }
  function kaydet() { FE.depo.yaz(KEY, ayar); }

  /* ---------- "İçeriğe geç" bağlantısı ---------- */
  var main = document.querySelector('main');
  if (main) {
    if (!main.id) main.id = 'icerik';
    if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
    var atla = document.createElement('a');
    atla.className = 'skip-link';
    atla.href = '#' + main.id;
    atla.textContent = 'İçeriğe geç';
    atla.addEventListener('click', function (e) { e.preventDefault(); main.focus({ preventScroll: true }); main.scrollIntoView(); });
    document.body.insertBefore(atla, document.body.firstChild);
  }

  /* ---------- Düğme + panel ---------- */
  var dugme = document.createElement('button');
  dugme.type = 'button';
  dugme.className = 'a11y-btn';
  dugme.setAttribute('aria-label', 'Erişilebilirlik ayarları');
  dugme.setAttribute('aria-expanded', 'false');
  dugme.setAttribute('aria-controls', 'a11yPanel');
  dugme.setAttribute('data-tip', 'Erişilebilirlik (Alt + A)');
  dugme.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="7.2" r="1.4" fill="currentColor" stroke="none"/><path d="M7 9.8c3.3.9 6.7.9 10 0M12 10.6v3.6M12 14.2l-2.6 4.4M12 14.2l2.6 4.4"/></svg>' +
    '<em class="a11y-n" hidden></em>';

  var panel = document.createElement('div');
  panel.className = 'a11y-panel';
  panel.id = 'a11yPanel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'false');
  panel.setAttribute('aria-labelledby', 'a11yBaslik');
  panel.hidden = true;
  var sesVar = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  panel.innerHTML =
    '<div class="a11y-head"><div><h2 id="a11yBaslik">Erişilebilirlik</h2><p>Ayarların bu tarayıcıda hatırlanır.</p></div>' +
      '<button type="button" class="a11y-x" aria-label="Kapat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
    '<h3>Görünüm</h3>' +
    '<div class="a11y-size"><span>Yazı boyutu</span><div class="a11y-stepper">' +
      '<button type="button" data-boyut="-" aria-label="Yazıyı küçült">A<sup>−</sup></button>' +
      '<output aria-live="polite">%100</output>' +
      '<button type="button" data-boyut="+" aria-label="Yazıyı büyüt">A<sup>+</sup></button></div></div>' +
    '<div class="a11y-grid">' + GORUNUM.map(kart).join('') + '</div>' +
    '<h3>Hareket ve okuma</h3>' +
    '<div class="a11y-grid">' + HAREKET.map(kart).join('') + '</div>' +
    '<div class="a11y-tts">' +
      '<div class="tts-top"><span class="a11y-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg></span>' +
        '<div><b>Sesli okuma</b><small class="tts-ipucu">Metin seçersen yalnızca seçili kısmı okur.</small></div></div>' +
      (sesVar
        ? '<div class="tts-row"><button type="button" class="tts-oku" data-tts="oku"><span>Sayfayı oku</span></button>' +
            '<button type="button" class="tts-dur" data-tts="dur" disabled><span>Durdur</span></button></div>' +
          '<div class="tts-hiz" role="group" aria-label="Okuma hızı"><span>Hız</span>' +
            '<button type="button" data-hiz="0.8" aria-pressed="false">0,8×</button><button type="button" data-hiz="1" aria-pressed="false">1×</button><button type="button" data-hiz="1.25" aria-pressed="false">1,25×</button></div>'
        : '<p class="tts-not">Tarayıcın sesli okumayı desteklemiyor.</p>') +
    '</div>' +
    '<button type="button" class="a11y-reset">Tümünü sıfırla</button>' +
    '<p class="sr-only a11y-live" aria-live="polite"></p>';

  document.body.appendChild(dugme);
  document.body.appendChild(panel);
  var rozet = dugme.querySelector('.a11y-n');
  var cikti = panel.querySelector('output');
  var kucult = panel.querySelector('[data-boyut="-"]');
  var buyut = panel.querySelector('[data-boyut="+"]');
  var canli = panel.querySelector('.a11y-live');
  function duyur(s) { canli.textContent = ''; setTimeout(function () { canli.textContent = s; }, 30); }

  function ac(odak) {
    panel.hidden = false;
    dugme.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function () { panel.classList.add('open'); });
    (odak || panel.querySelector('.a11y-x')).focus();
  }
  function kapat(geriOdak) {
    panel.classList.remove('open');
    dugme.setAttribute('aria-expanded', 'false');
    setTimeout(function () { if (!panel.classList.contains('open')) panel.hidden = true; }, 220);
    if (geriOdak !== false) dugme.focus();
  }
  dugme.addEventListener('click', function () { panel.hidden ? ac() : kapat(); });
  panel.querySelector('.a11y-x').addEventListener('click', function () { kapat(); });

  document.addEventListener('keydown', function (e) {
    if (e.altKey && !e.ctrlKey && !e.metaKey && (e.code === 'KeyA')) {
      e.preventDefault();
      panel.hidden ? ac() : kapat();
      return;
    }
    if (panel.hidden) return;
    if (e.key === 'Escape') { kapat(); return; }
    if (e.key === 'Tab' && panel.contains(document.activeElement)) {   /* odak panelin içinde döner */
      var od = Array.prototype.filter.call(panel.querySelectorAll('button, [href], input, select'), function (el) { return !el.disabled && el.offsetParent !== null; });
      if (!od.length) return;
      var ilk = od[0], son = od[od.length - 1];
      if (e.shiftKey && document.activeElement === ilk) { e.preventDefault(); son.focus(); }
      else if (!e.shiftKey && document.activeElement === son) { e.preventDefault(); ilk.focus(); }
    }
  });
  document.addEventListener('mousedown', function (e) {
    if (!panel.hidden && !panel.contains(e.target) && !dugme.contains(e.target)) kapat(false);
  });

  /* Yazı boyutu */
  function boyutDegis(yon) {
    var i = BOYUTLAR.indexOf(ayar.boyut || 100);
    if (i < 0) i = 0;
    i = Math.min(BOYUTLAR.length - 1, Math.max(0, i + yon));
    ayar.boyut = BOYUTLAR[i];
    kaydet(); uygula();
    duyur(t('Yazı boyutu') + ' ' + cikti.textContent);
  }
  kucult.addEventListener('click', function () { boyutDegis(-1); });
  buyut.addEventListener('click', function () { boyutDegis(1); });

  /* Açma/kapama kartları */
  panel.addEventListener('click', function (e) {
    var b = e.target.closest('.a11y-opt');
    if (!b) return;
    var k = b.getAttribute('data-a');
    ayar[k] = !ayar[k];
    b.setAttribute('aria-pressed', ayar[k] ? 'true' : 'false');
    kaydet();
    if (k === 'hareket') {
      /* 3D sahneler, Lottie ve imleç açılışta kurulduğu için sayfa yeniden açılır; panel açık geri gelir */
      try { sessionStorage.setItem('fe-erisim-ac', 'hareket'); } catch (er) {}
      if (ses.aktif) sesDurdur();
      location.reload();
      return;
    }
    uygula();
    duyur(t(ADLAR[k]) + ': ' + t(ayar[k] ? 'açık' : 'kapalı'));
  });

  panel.querySelector('.a11y-reset').addEventListener('click', function () {
    var hareketVardi = !!ayar.hareket;
    ayar = {};
    kaydet();
    panel.querySelectorAll('.a11y-opt').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    if (ses.aktif) sesDurdur();
    if (hareketVardi) {
      try { sessionStorage.setItem('fe-erisim-ac', 'reset'); } catch (er) {}
      location.reload();
      return;
    }
    uygula();
    duyur(t('Tüm erişilebilirlik ayarları sıfırlandı.'));
  });

  /* ---------- Okuma kılavuzu ---------- */
  var kilavuz = null, kY = innerHeight / 2;
  function kilavuzKur() {
    if (ayar.kilavuz && !kilavuz) {
      kilavuz = document.createElement('div');
      kilavuz.className = 'a11y-guide';
      kilavuz.setAttribute('aria-hidden', 'true');
      kilavuz.innerHTML = '<i class="g-ust"></i><i class="g-serit"></i><i class="g-alt"></i>';
      document.body.appendChild(kilavuz);
      kilavuzTasi(kY);
    } else if (!ayar.kilavuz && kilavuz) {
      kilavuz.remove(); kilavuz = null;
    }
  }
  function kilavuzTasi(y) {
    kY = y;
    if (kilavuz) kilavuz.style.setProperty('--gy', y + 'px');
  }
  addEventListener('mousemove', function (e) { if (kilavuz) kilavuzTasi(e.clientY); }, { passive: true });
  document.addEventListener('focusin', function (e) {
    if (!kilavuz || panel.contains(e.target)) return;
    var r = e.target.getBoundingClientRect();
    if (r.height) kilavuzTasi(r.top + r.height / 2);
  });

  /* ---------- Sesli okuma ---------- */
  var ses = { aktif: false, duraklat: false, parca: [], i: 0, hiz: 1, el: null };
  try { var kh = parseFloat(localStorage.getItem('ferhat-ses-hiz')); if (kh) ses.hiz = kh; } catch (er) {}
  var okuBtn = panel.querySelector('.tts-oku'), durBtn = panel.querySelector('.tts-dur');

  function gorunur(el) {
    if (!el.getClientRects().length) return false;
    if (el.closest('[aria-hidden="true"], .a11y-panel, .site-header, .iris, .toast, .search, script, style, noscript')) return false;
    var st = getComputedStyle(el);
    return st.visibility !== 'hidden' && st.display !== 'none';
  }
  /* Sayfadaki okunacak blokları sırayla toplar (iç içe olanlardan yalnızca en dıştaki alınır) */
  function bloklar() {
    var kok = document.querySelector('main') || document.body;
    var secici = 'h1, h2, h3, h4, h5, p, li, dt, dd, blockquote, figcaption, td, th, summary, .lead, label';
    var liste = [];
    kok.querySelectorAll(secici).forEach(function (el) {
      if (!gorunur(el)) return;
      for (var i = 0; i < liste.length; i++) if (liste[i].el.contains(el)) return;
      var yazi = (el.innerText || '').replace(/\s+/g, ' ').trim();
      if (yazi.length > 1) liste.push({ el: el, yazi: yazi });
    });
    return liste;
  }
  /* Uzun metni cümlelere böler (Chrome uzun cümlelerde okumayı kesebiliyor) */
  function bol(yazi) {
    var cumleler = yazi.match(/[^.!?…]+[.!?…]*\s*/g) || [yazi], out = [], buf = '';
    cumleler.forEach(function (c) {
      if ((buf + c).length > 220 && buf) { out.push(buf.trim()); buf = ''; }
      buf += c;
    });
    if (buf.trim()) out.push(buf.trim());
    return out;
  }
  function sesSec() {
    var dil = FE.dil === 'en' ? 'en' : 'tr', sesler = speechSynthesis.getVoices();
    var uygun = sesler.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(dil) === 0; });
    return uygun.filter(function (v) { return v.localService; })[0] || uygun[0] || null;
  }
  function vurgula(el) {
    if (ses.el) ses.el.classList.remove('a11y-okunan');
    ses.el = el;
    if (!el) return;
    el.classList.add('a11y-okunan');
    var r = el.getBoundingClientRect();
    if (r.top < 80 || r.bottom > innerHeight - 40) el.scrollIntoView({ block: 'center', behavior: FE.azHareket && FE.azHareket() ? 'auto' : 'smooth' });
  }
  function sonraki() {
    if (!ses.aktif) return;
    if (ses.i >= ses.parca.length) { sesDurdur(); duyur(t('Okuma bitti.')); return; }
    var p = ses.parca[ses.i++];
    if (p.el !== ses.el) vurgula(p.el);
    var u = new SpeechSynthesisUtterance(p.yazi), v = sesSec();
    u.lang = FE.dil === 'en' ? 'en-US' : 'tr-TR';
    if (v) u.voice = v;
    u.rate = ses.hiz;
    u.onend = function () { if (ses.aktif && !ses.duraklat) sonraki(); };
    u.onerror = function (e) { if (e.error !== 'interrupted' && e.error !== 'canceled') { sesDurdur(); duyur(t('Sesli okuma başlatılamadı.')); } };
    ses.u = u;
    speechSynthesis.speak(u);
  }
  function sesBaslat() {
    var secim = (window.getSelection && String(getSelection())).replace(/\s+/g, ' ').trim();
    var kaynak = secim && !panel.contains(getSelection().anchorNode) ? [{ el: null, yazi: secim }] : bloklar();
    ses.parca = [];
    kaynak.forEach(function (b) { bol(b.yazi).forEach(function (y) { ses.parca.push({ el: b.el, yazi: y }); }); });
    if (!ses.parca.length) { duyur(t('Okunacak metin bulunamadı.')); return; }
    speechSynthesis.cancel();
    ses.aktif = true; ses.duraklat = false; ses.i = 0;
    sesDugmeleri();
    sonraki();
  }
  function sesDurdur() {
    ses.aktif = false; ses.duraklat = false;
    try { speechSynthesis.cancel(); } catch (er) {}
    vurgula(null);
    sesDugmeleri();
  }
  function sesDugmeleri() {
    if (!okuBtn) return;
    var yazi = !ses.aktif ? (secimVar() ? 'Seçili metni oku' : 'Sayfayı oku') : (ses.duraklat ? 'Devam et' : 'Duraklat');
    okuBtn.querySelector('span').textContent = t(yazi);
    okuBtn.classList.toggle('playing', ses.aktif && !ses.duraklat);
    durBtn.disabled = !ses.aktif;
    panel.querySelectorAll('[data-hiz]').forEach(function (b) { b.setAttribute('aria-pressed', parseFloat(b.getAttribute('data-hiz')) === ses.hiz ? 'true' : 'false'); });
  }
  function secimVar() {
    var s = window.getSelection && getSelection();
    return !!(s && String(s).trim() && !panel.contains(s.anchorNode));
  }
  /* Ders videoları aynı ses seçimini kullanır; video başlarken sayfa okuması durur */
  FE.sesSec = sesVar ? sesSec : function () { return null; };
  FE.okumaDurdur = function () { if (ses.aktif) sesDurdur(); };
  if (sesVar) {
    /* Seçilen metin, panel düğmesine tıklarken kaybolmasın diye son seçim saklanır */
    document.addEventListener('selectionchange', function () { if (!ses.aktif) sesDugmeleri(); });
    okuBtn.addEventListener('mousedown', function (e) { e.preventDefault(); });   /* seçimi korur */
    okuBtn.addEventListener('click', function () {
      if (!ses.aktif) { sesBaslat(); return; }
      if (ses.duraklat) {
        ses.duraklat = false;
        ses.i = Math.max(0, ses.i - 1);   /* yarım kalan parçayı baştan okur */
        speechSynthesis.cancel();
        sonraki();
      } else {
        ses.duraklat = true;
        speechSynthesis.cancel();
      }
      sesDugmeleri();
    });
    durBtn.addEventListener('click', sesDurdur);
    panel.querySelector('.tts-hiz').addEventListener('click', function (e) {
      var b = e.target.closest('[data-hiz]');
      if (!b) return;
      ses.hiz = parseFloat(b.getAttribute('data-hiz'));
      try { localStorage.setItem('ferhat-ses-hiz', ses.hiz); } catch (er) {}
      sesDugmeleri();
    });
    addEventListener('pagehide', function () { try { speechSynthesis.cancel(); } catch (er) {} });
    speechSynthesis.getVoices();   /* bazı tarayıcılar ses listesini ilk çağrıda yükler */
    sesDugmeleri();
  }

  uygula();

  /* Animasyon ayarı yüzünden sayfa yeniden açıldıysa panel açık gelsin */
  try {
    var geri = sessionStorage.getItem('fe-erisim-ac');
    if (geri) {
      sessionStorage.removeItem('fe-erisim-ac');
      ac(geri === 'hareket' ? panel.querySelector('[data-a="hareket"]') : panel.querySelector('.a11y-reset'));
      duyur(geri === 'hareket'
        ? t(ADLAR.hareket) + ': ' + t(ayar.hareket ? 'açık' : 'kapalı')
        : t('Tüm erişilebilirlik ayarları sıfırlandı.'));
    }
  } catch (er) {}
})();
