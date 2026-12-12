/* =========================================================
   ŞABLON 3 — sss.js
   sss.html: kategorili, aranabilir sıkça sorulan sorular.
   Sorular icerik.js içindeki FE.sss dizisindedir.
   main.js'den önce yüklenir; akordeonu main.js bağlar.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE, esc = FE.esc;
  var kutu = document.getElementById('sssListe');
  if (!kutu) return;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  var filtre = document.getElementById('sssFiltre'), ara = document.getElementById('sssAra'), bos = document.getElementById('sssBos');
  filtre.innerHTML = '<button type="button" class="active" data-k="hepsi">Tümü</button>' +
    FE.sssKategoriler.map(function (k) { return '<button type="button" data-k="' + k.id + '">' + esc(k.ad) + '</button>'; }).join('');

  kutu.innerHTML = FE.sssKategoriler.map(function (k) {
    return '<div class="sss-group" data-grup="' + k.id + '"><h2 class="blur-in">' + esc(k.ad) + '</h2><div class="faq">' +
      FE.sss.filter(function (s) { return s.kat === k.id; }).map(function (s, i) {
        return '<div class="faq-item blur-in" style="--d:' + (i * 0.05) + 's" data-soru><button class="faq-q" aria-expanded="false"><span class="sq">' + esc(s.soru) + '</span></button>' +
          '<div class="faq-a"><p class="sa">' + esc(s.cevap) + '</p></div></div>';
      }).join('') + '</div></div>';
  }).join('');

  /* Türkçe karakterden bağımsız arama */
  function sade(s) { return String(s).toLocaleLowerCase('tr-TR').replace(/ı/g, 'i').normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function vurgula(metin, q) {
    if (!q) return esc(metin);
    var s = sade(metin), i = s.indexOf(q);
    if (i < 0) return esc(metin);
    return esc(metin.slice(0, i)) + '<mark>' + esc(metin.slice(i, i + q.length)) + '</mark>' + esc(metin.slice(i + q.length));
  }
  /* öğeler sayfada kategori sırasıyla çizildi; aynı sırayla eşle */
  var sirali = [];
  FE.sssKategoriler.forEach(function (k) { FE.sss.forEach(function (x) { if (x.kat === k.id) sirali.push(x); }); });
  var ogeler = $$('[data-soru]', kutu).map(function (el, i) {
    return { el: el, soru: FE.t(sirali[i].soru), cevap: FE.t(sirali[i].cevap), kat: sirali[i].kat };
  });

  var secili = 'hepsi';
  function uygula() {
    var q = sade(ara.value.trim()), gorunen = 0;
    ogeler.forEach(function (o) {
      var uygun = (secili === 'hepsi' || o.kat === secili) && (!q || sade(o.soru + ' ' + o.cevap).indexOf(q) > -1);
      o.el.hidden = !uygun;
      if (uygun) { gorunen++; o.el.classList.add('in'); }
      $('.sq', o.el).innerHTML = vurgula(o.soru, q);
      $('.sa', o.el).innerHTML = vurgula(o.cevap, q);
      /* aramada eşleşen cevaplar açılır */
      var a = $('.faq-a', o.el), acik = o.el.classList.contains('open');
      if (q && uygun && sade(o.cevap).indexOf(q) > -1 && !acik) $('.faq-q', o.el).click();
      else if (acik) a.style.maxHeight = a.scrollHeight + 'px';
    });
    $$('.sss-group', kutu).forEach(function (g) { g.hidden = !$$('[data-soru]', g).some(function (x) { return !x.hidden; }); });
    bos.hidden = gorunen > 0;
    $('#sssSayi').textContent = gorunen + ' ' + FE.t('soru');
  }
  filtre.addEventListener('click', function (e) {
    var b = e.target.closest('[data-k]'); if (!b) return;
    secili = b.getAttribute('data-k');
    $$('[data-k]', filtre).forEach(function (x) { x.classList.toggle('active', x === b); });
    uygula();
  });
  ara.addEventListener('input', uygula);
  $('#sssSayi').textContent = ogeler.length + ' ' + FE.t('soru');
})();
