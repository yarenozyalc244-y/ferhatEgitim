/* =========================================================
   ŞABLON 3 — dil.js
   Dil (TR / EN) ve tema (koyu / açık) tercihleri.

   DİL NASIL ÇALIŞIR?
   Sayfalar Türkçe yazılır. İngilizce seçiliyse bu dosya sayfadaki
   metinleri js/sozluk.js içindeki sözlükten bakarak çevirir.
   JS ile sonradan eklenen metinler (kartlar, bildirimler…) de
   otomatik çevrilir. Bir metni değiştirdiğinizde sözlükteki
   karşılığını da güncelleyin; karşılığı olmayan metin Türkçe kalır.
   Kurs, akademisyen ve blog verilerindeki "en" alanları da
   sözlüğe otomatik eklenir (veri.js).
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE, html = document.documentElement;
  var K_DIL = 'ferhat-dil', K_TEMA = 'ferhat-tema';

  function oku(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function yaz(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* depolama kapalı */ } }

  /* ---------- Dil ---------- */
  FE.dil = oku(K_DIL) === 'en' ? 'en' : 'tr';
  FE.yerel = FE.dil === 'en' ? 'en-GB' : 'tr-TR';
  html.lang = FE.dil;
  FE.para = function (n) { return '₺' + n.toLocaleString(FE.yerel); };
  FE.sayi = function (n) { return n.toLocaleString(FE.yerel); };
  FE.tarih = function (d, secenek) {
    return new Date(d).toLocaleDateString(FE.yerel, secenek || { day: 'numeric', month: 'long', year: 'numeric' });
  };

  var sozluk = FE.sozluk = FE.sozluk || {};
  var kaliplar = FE.sozlukKalip = FE.sozlukKalip || [];
  var kucuk = null;   /* büyük/küçük harf duyarsız arama için */

  /* Veri nesnelerindeki "en" alanlarını sözlüğe ekler: { ad: 'X', en: { ad: 'Y' } } */
  FE.ceviriEkle = function (nesne) {
    if (!nesne || !nesne.en) return;
    Object.keys(nesne.en).forEach(function (alan) {
      var tr = nesne[alan], en = nesne.en[alan];
      if (typeof tr === 'string' && typeof en === 'string') sozluk[tr] = en;
      else if (Array.isArray(tr) && Array.isArray(en)) {
        tr.forEach(function (x, i) {
          if (typeof x === 'string') sozluk[x] = en[i];
          else if (Array.isArray(x) && Array.isArray(en[i])) x.forEach(function (y, j) { if (typeof y === 'string' && typeof en[i][j] === 'string') sozluk[y] = en[i][j]; });
          else if (x && typeof x === 'object' && en[i]) Object.keys(en[i]).forEach(function (a) { if (typeof x[a] === 'string') sozluk[x[a]] = en[i][a]; });
        });
      }
    });
    kucuk = null;
  };

  function bul(s) {
    if (Object.prototype.hasOwnProperty.call(sozluk, s)) return sozluk[s];
    if (!kucuk) { kucuk = {}; for (var k in sozluk) kucuk[k.toLocaleLowerCase('tr-TR')] = sozluk[k]; }
    var alt = s.toLocaleLowerCase('tr-TR');
    if (Object.prototype.hasOwnProperty.call(kucuk, alt)) {
      var v = kucuk[alt];
      if (s === s.toLocaleUpperCase('tr-TR')) return v.toUpperCase();
      return v.charAt(0).toUpperCase() === v.charAt(0) || s.charAt(0) !== s.charAt(0).toLocaleUpperCase('tr-TR') ? v : v.charAt(0).toUpperCase() + v.slice(1);
    }
    for (var i = 0; i < kaliplar.length; i++) {
      var m = s.match(kaliplar[i][0]);
      if (m) {
        var r = kaliplar[i][1];
        return typeof r === 'function' ? r.apply(null, m) : s.replace(kaliplar[i][0], r);
      }
    }
    /* "Yapay Zekâ · Berlin", "Ödül — 2023" gibi birleşik metinler: parçaları ayrı çevir */
    if (/ (?:·|—|\+|\/) /.test(s)) {
      var degisti = false;
      var cikti = s.split(/( · | — | \+ | \/ )/).map(function (p, j) {
        if (j % 2) return p;
        var y = bul(p);
        if (y != null) { degisti = true; return y; }
        return p;
      }).join('');
      if (degisti) return cikti;
    }
    return null;
  }

  /* Metni çevirir; karşılığı yoksa olduğu gibi döner */
  FE.t = function (s) {
    if (FE.dil !== 'en' || s == null) return s;
    var ham = String(s), anahtar = ham.trim().replace(/\s+/g, ' ');
    if (!anahtar || (!/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(anahtar) && !/^%\d+$/.test(anahtar))) return s;   /* %40 → 40% */
    var sonuc = bul(anahtar);
    if (sonuc == null) {   /* sondaki ok, iki nokta ya da üç nokta ayrı denenir */
      var m = anahtar.match(/^(.*?)(\s*(?:→|:|…|\.\.\.|\*)\s*)$/);
      if (m && m[1]) { var ic = bul(m[1]); if (ic != null) sonuc = ic + m[2]; }
    }
    if (sonuc == null) return s;
    return ham.match(/^\s*/)[0] + sonuc + ham.match(/\s*$/)[0];
  };

  var ATTR = ['placeholder', 'aria-label', 'title', 'alt', 'data-tip'];
  var ATLA = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, svg: 1 };
  function cevir(kok) {
    if (kok.nodeType === 3) { var y = FE.t(kok.nodeValue); if (y !== kok.nodeValue) kok.nodeValue = y; return; }
    if (kok.nodeType !== 1 || (ATLA[kok.nodeName] && kok.nodeName !== 'TEXTAREA') || (kok.closest && kok.closest('[translate="no"]'))) return;
    ATTR.forEach(function (a) {
      if (kok.hasAttribute(a)) { var v = kok.getAttribute(a), y = FE.t(v); if (y !== v) kok.setAttribute(a, y); }
    });
    if (kok.nodeName === 'TEXTAREA') return;   /* kullanıcının yazdığı metne dokunma */
    if (kok.nodeName === 'INPUT' && /^(submit|button)$/.test(kok.type) && kok.value) kok.value = FE.t(kok.value);
    for (var c = kok.firstChild; c; c = c.nextSibling) cevir(c);
  }
  FE.cevir = cevir;

  if (FE.dil === 'en') {
    cevir(document.body);
    var parca = document.title.split(' | ');
    if (parca.length === 2) document.title = parca[0] + ' | ' + FE.t(parca[1]);
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', FE.t(md.getAttribute('content')));
    /* Sonradan eklenen / değişen metinler */
    new MutationObserver(function (kayitlar) {
      kayitlar.forEach(function (k) {
        if (k.type === 'characterData') { cevir(k.target); return; }
        if (k.type === 'attributes') { var v = k.target.getAttribute(k.attributeName), y = FE.t(v); if (y !== v) k.target.setAttribute(k.attributeName, y); return; }
        for (var i = 0; i < k.addedNodes.length; i++) cevir(k.addedNodes[i]);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  }

  FE.dilDegistir = function (d) {
    yaz(K_DIL, d);
    location.reload();
  };

  /* ---------- Tema ---------- */
  FE.tema = function () { return html.getAttribute('data-tema') === 'acik' ? 'acik' : 'koyu'; };
  if (!html.hasAttribute('data-tema')) html.setAttribute('data-tema', oku(K_TEMA) || 'koyu');
  FE.temaDegistir = function (t) {
    html.classList.add('tema-gecis');
    html.setAttribute('data-tema', t);
    yaz(K_TEMA, t);
    document.dispatchEvent(new CustomEvent('fe:tema', { detail: t }));
    setTimeout(function () { html.classList.remove('tema-gecis'); }, 450);
    guncelle();
  };
  /* JS'in tuval çizimlerinde kullandığı tema renkleri ("r, g, b") */
  FE.renk = function (ad) { return getComputedStyle(html).getPropertyValue('--' + ad).trim(); };

  /* ---------- Navbar düğmeleri (tüm sayfalara JS ile eklenir) ---------- */
  var GUNES = '<svg class="pi-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/></svg>';
  var AY = '<svg class="pi-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
  function temaBtn(sinif) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'pref-btn theme-btn ' + sinif; b.setAttribute('data-tema-btn', '');
    b.innerHTML = GUNES + AY + '<span class="pref-label"></span>';
    b.addEventListener('click', function () { FE.temaDegistir(FE.tema() === 'acik' ? 'koyu' : 'acik'); });
    return b;
  }
  function dilBtn(sinif) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'pref-btn lang-btn ' + sinif;
    b.setAttribute('translate', 'no');
    var hedef = FE.dil === 'en' ? 'Türkçeye geç' : 'Switch to English';
    b.setAttribute('aria-label', hedef); b.setAttribute('title', hedef);
    /* yalnızca geçerli dil yazar; tıklayınca diğerine geçer */
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.5 3.9 5.5 3.9 9s-1.3 6.5-3.9 9c-2.6-2.5-3.9-5.5-3.9-9S9.4 5.5 12 3z"/></svg><span class="on">' + FE.dil.toUpperCase() + '</span>';
    b.addEventListener('click', function () { FE.dilDegistir(FE.dil === 'en' ? 'tr' : 'en'); });
    return b;
  }
  function guncelle() {
    var acik = FE.tema() === 'acik';
    Array.prototype.forEach.call(document.querySelectorAll('[data-tema-btn]'), function (b) {
      b.setAttribute('aria-label', FE.t(acik ? 'Koyu temaya geç' : 'Açık temaya geç'));
      b.setAttribute('title', FE.t(acik ? 'Koyu tema' : 'Açık tema'));
      b.querySelector('.pref-label').textContent = FE.t(acik ? 'Koyu tema' : 'Açık tema');
    });
  }
  var eylem = document.querySelector('.nav-actions'), ara = eylem && eylem.querySelector('.search-btn');
  if (eylem) {
    eylem.insertBefore(dilBtn('pref-d'), ara || eylem.firstChild);
    eylem.insertBefore(temaBtn('pref-d'), ara || eylem.firstChild);
  }
  var nav = document.querySelector('.nav');
  if (nav) {   /* mobil menünün altı */
    var satir = document.createElement('div');
    satir.className = 'pref-m';
    satir.appendChild(temaBtn('')); satir.appendChild(dilBtn(''));
    nav.appendChild(satir);
  }
  guncelle();
})();
