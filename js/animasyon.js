/* =========================================================
   ŞABLON 3 — animasyon.js
   Lottie animasyonları (LottieFiles, js/lottie/*.js).

   Kullanım (HTML):
     <div class="lottie" data-lottie="bos-sepet"></div>
     data-loop="1"   → sürekli döner
     data-kare=".5"  → hareket azaltılmışsa gösterilecek kare (0–1)
     data-renk="hata" → kırmızımsı palet; "yok" → orijinal renkler
   JS ile: FE.lottie(el, 'basarili')

   Kütüphane ve animasyon verisi ancak gerektiğinde yüklenir.
   Dosyadan (file://) açılınca da çalışsın diye veriler JSON
   yerine küçük JS dosyaları olarak tutulur.
   Animasyonların renkleri site paletine (buz mavisi) çevrilir;
   tema değişince yeniden boyanır.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE = window.FE || {};
  var reduce = window.FE.azHareket();
  var yuklenen = {};

  function scriptYukle(src) {
    if (!yuklenen[src]) yuklenen[src] = new Promise(function (ok, hata) {
      var s = document.createElement('script');
      s.src = src; s.onload = ok; s.onerror = hata;
      document.head.appendChild(s);
    });
    return yuklenen[src];
  }

  /* ---------- Renk çevirici ---------- */
  function hex(h) { h = h.replace('#', ''); return [parseInt(h.substr(0, 2), 16) / 255, parseInt(h.substr(2, 2), 16) / 255, parseInt(h.substr(4, 2), 16) / 255]; }
  function paletler() {
    var acik = document.documentElement.getAttribute('data-tema') === 'acik';
    return {
      /* parlaklığa göre: koyu → aksan → açık */
      ag: acik ? [hex('#1d3350'), hex('#3f6f9e'), hex('#8fb3d6'), hex('#dde7f2')] : [hex('#1a2540'), hex('#4f78a3'), hex('#8fb8de'), hex('#eef3f9')],
      hata: acik ? [hex('#4a1f24'), hex('#b4534f'), hex('#e0a4a0'), hex('#f8eded')] : [hex('#3a1f25'), hex('#a9625f'), hex('#d39a9a'), hex('#f6e9e9')]
    };
  }
  function karistir(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function boya(rgb, durak) {
    var l = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
    var n = durak.length - 1, x = Math.min(Math.max(l, 0), 1) * n, i = Math.min(Math.floor(x), n - 1);
    return karistir(durak[i], durak[i + 1], x - i);
  }
  /* Animasyon verisindeki tüm dolgu/çizgi/gradyan renklerini dolaşır */
  function yenidenBoya(veri, durak) {
    (function gez(o) {
      if (!o || typeof o !== 'object') return;
      if (Array.isArray(o)) { for (var i = 0; i < o.length; i++) gez(o[i]); return; }
      if ((o.ty === 'fl' || o.ty === 'st') && o.c) renkAlan(o.c, durak);
      if ((o.ty === 'gf' || o.ty === 'gs') && o.g) gradyan(o.g, durak);
      if (o.sc && typeof o.sc === 'string' && o.sc.charAt(0) === '#') {
        var r = boya(hex(o.sc), durak);
        o.sc = '#' + r.map(function (v) { return ('0' + Math.round(v * 255).toString(16)).slice(-2); }).join('');
      }
      for (var k in o) if (k !== 'c' && k !== 'g') gez(o[k]);
    })(veri.layers.concat(veri.assets || []));
  }
  function renkAlan(c, durak) {
    function tek(a) { var r = boya(a, durak); a[0] = r[0]; a[1] = r[1]; a[2] = r[2]; }
    if (c.a) (c.k || []).forEach(function (kf) { if (kf.s) tek(kf.s); if (kf.e) tek(kf.e); });
    else if (Array.isArray(c.k)) tek(c.k);
  }
  function gradyan(g, durak) {
    var p = g.p;
    function dizi(a) { for (var i = 0; i < p; i++) { var r = boya([a[i * 4 + 1], a[i * 4 + 2], a[i * 4 + 3]], durak); a[i * 4 + 1] = r[0]; a[i * 4 + 2] = r[1]; a[i * 4 + 3] = r[2]; } }
    if (g.k.a) g.k.k.forEach(function (kf) { if (kf.s) dizi(kf.s); if (kf.e) dizi(kf.e); });
    else dizi(g.k.k);
  }

  /* ---------- Oynatıcı ---------- */
  var kayitli = [];
  FE.lottie = function (el, ad, secenek) {
    secenek = secenek || {};
    ad = ad || el.getAttribute('data-lottie');
    if (!ad || el.__lottie) return;
    el.__lottie = true;
    el.classList.add('lottie');
    var dongu = secenek.loop != null ? secenek.loop : el.getAttribute('data-loop') === '1';
    var renk = secenek.renk || el.getAttribute('data-renk') || 'ag';
    return Promise.all([scriptYukle('js/lib/lottie_light.min.js'), scriptYukle('js/lottie/' + ad + '.js')]).then(function () {
      var ham = window.FE_LOTTIE[ad], kayit = { el: el, ad: ad, renk: renk, dongu: dongu, anim: null, oynadi: false };
      function kur() {
        var veri = JSON.parse(JSON.stringify(ham));
        if (renk !== 'yok') yenidenBoya(veri, paletler()[renk] || paletler().ag);
        var kare = kayit.anim ? kayit.anim.currentFrame : 0, oynuyor = kayit.anim && !kayit.anim.isPaused;
        if (kayit.anim) kayit.anim.destroy();
        kayit.anim = window.lottie.loadAnimation({ container: el, renderer: 'svg', loop: dongu, autoplay: false, animationData: veri,
          rendererSettings: { preserveAspectRatio: 'xMidYMid meet' } });
        if (reduce) kayit.anim.goToAndStop(el.getAttribute('data-kare') ? Math.floor(kayit.anim.totalFrames * parseFloat(el.getAttribute('data-kare'))) : kayit.anim.totalFrames - 1, true);
        else if (oynuyor) kayit.anim.goToAndPlay(kare, true);
        else if (kayit.oynadi) kayit.anim.goToAndStop(dongu ? kare : kayit.anim.totalFrames - 1, true);
      }
      kur();
      kayit.kur = kur;
      kayitli.push(kayit);
      if (reduce) return kayit.anim;
      /* ekrana gelince oyna; döngüsel olanlar ekrandan çıkınca durur */
      var io = new IntersectionObserver(function (g) {
        if (g[0].isIntersecting) { kayit.anim.play(); kayit.oynadi = true; if (!dongu) io.disconnect(); }
        else if (dongu) kayit.anim.pause();
      }, { threshold: 0.25 });
      io.observe(el);
      return kayit.anim;
    }).catch(function () { el.classList.add('lottie-yok'); });
  };
  /* Bir animasyonu baştan oynat (ör. kurs tamamlandığında konfeti) */
  FE.lottieTekrar = function (el) {
    kayitli.forEach(function (k) { if (k.el === el && k.anim && !reduce) k.anim.goToAndPlay(0, true); });
  };

  document.addEventListener('fe:tema', function () { kayitli.forEach(function (k) { if (document.body.contains(k.el)) k.kur(); }); });

  /* Sayfadaki ve sonradan eklenen [data-lottie] öğeleri */
  FE.lottieTara = function (kok) {
    Array.prototype.forEach.call((kok || document).querySelectorAll('[data-lottie]'), function (el) { FE.lottie(el); });
  };
  FE.lottieTara();
  new MutationObserver(function (k) {
    k.forEach(function (m) {
      for (var i = 0; i < m.addedNodes.length; i++) {
        var n = m.addedNodes[i];
        if (n.nodeType !== 1) continue;
        if (n.hasAttribute('data-lottie')) FE.lottie(n);
        else if (n.querySelector('[data-lottie]')) FE.lottieTara(n);
      }
    });
  }).observe(document.body, { childList: true, subtree: true });
})();
