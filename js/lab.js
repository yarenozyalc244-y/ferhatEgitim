/* =========================================================
   ŞABLON 3 — lab.js
   Her kursun bitirme modülündeki interaktif laboratuvar.
   FE.labs[slug] = {
     ad, ozet       : [TR, EN]
     gorevler       : 3 görev [[TR, EN], …]
     ipucu          : her görev için bir ipucu [[TR, EN], …]
     kur(alan, bitir): laboratuvarı "alan" içine çizer; görev i
                      tamamlanınca bitir(i) çağrılır. Temizlik
                      fonksiyonu döndürür (döngü, dinleyici…).
   }
   Görev kontrolleri tamamen tarayıcıda yapılır; sunucu yoktur.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE, esc = FE.esc;
  function L(tr, en) { return FE.dil === 'en' ? en : tr; }
  function $(s, k) { return (k || document).querySelector(s); }
  function $$(s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function renk(ad, yedek) { var v = FE.renk ? FE.renk(ad) : ''; return v || yedek; }
  function rgba(ad, a) { var v = renk(ad, '143, 184, 222'); return 'rgba(' + v + ',' + a + ')'; }
  /* Canvas'ı ekran yoğunluğuna göre ölçekler; mantıksal boyutta çizim yapılır */
  function tuval(cv, w, h) {
    var d = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = w * d; cv.height = h * d;
    var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
    return c;
  }
  FE.labs = {};

  /* =========================================================
     1) FULL-STACK WEB — canlı HTML/CSS editörü
     ========================================================= */
  FE.labs['full-stack-web'] = {
    ad: ['Canlı HTML/CSS editörü', 'Live HTML/CSS editor'],
    ozet: ['Soldaki kodu değiştir; önizleme anında güncellenir ve görevler otomatik kontrol edilir.', 'Edit the code on the left; the preview updates instantly and the tasks are checked automatically.'],
    gorevler: [
      ['Başlığı (h1) kendi metninle değiştir', 'Change the heading (h1) to your own text'],
      ['Butona CSS ile bir arka plan rengi ver', 'Give the button a background colour with CSS'],
      ['En az 3 maddelik bir liste (ul + li) ekle', 'Add a list with at least 3 items (ul + li)']
    ],
    ipucu: [
      ['<h1> ile </h1> arasındaki yazıyı silip kendi başlığını yaz.', 'Delete the text between <h1> and </h1> and type your own heading.'],
      ['<style> içindeki button { … } kuralına şu satırı ekle: background: #8fb8de;', 'Add this line to the button { … } rule inside <style>: background: #8fb8de;'],
      ['Butondan sonra şunu yaz: <ul><li>HTML</li><li>CSS</li><li>JS</li></ul>', 'After the button, type: <ul><li>HTML</li><li>CSS</li><li>JS</li></ul>']
    ],
    kur: function (alan, bitir) {
      var ilkBaslik = L('Merhaba Dünya', 'Hello World');
      var bas = '<style>\n  body { font-family: system-ui, sans-serif; padding: 18px; color: #1d2a40; }\n  button { padding: 10px 18px; border: 0; border-radius: 8px; }\n</style>\n\n' +
        '<h1>' + ilkBaslik + '</h1>\n<p>' + L('İlk web sayfam.', 'My first web page.') + '</p>\n<button>' + L('Kaydol', 'Sign up') + '</button>\n';
      alan.innerHTML = '<div class="lab-web">' +
        '<div class="lab-pane"><div class="lab-bar"><i></i><i></i><i></i><span>index.html</span></div>' +
          '<textarea class="lab-code" spellcheck="false" autocapitalize="off" aria-label="' + L('HTML ve CSS kodu', 'HTML and CSS code') + '"></textarea></div>' +
        '<div class="lab-pane lab-light"><div class="lab-bar"><i></i><i></i><i></i><span>' + L('Önizleme', 'Preview') + '</span></div>' +
          '<iframe sandbox="" title="' + L('Sayfa önizlemesi', 'Page preview') + '"></iframe></div>' +
      '</div>';
      var ta = $('textarea', alan), fr = $('iframe', alan), zaman;
      ta.value = bas;
      function kontrol() {
        var kod = ta.value;
        fr.srcdoc = kod;
        var doc = new DOMParser().parseFromString(kod, 'text/html');
        var h1 = doc.querySelector('h1'), yazi = h1 ? h1.textContent.trim() : '';
        if (yazi && yazi !== ilkBaslik) bitir(0);
        var css = $$('style', doc).map(function (s) { return s.textContent; }).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
        var btn = doc.querySelector('button'), bg = false;
        function renkVar(govde) {
          var m = /background(?:-color)?\s*:\s*([^;}]+)/i.exec(govde || '');
          return !!(m && m[1].trim() && !/^(none|transparent|initial|inherit|unset)$/i.test(m[1].trim()));
        }
        css.replace(/([^{}]+)\{([^}]*)\}/g, function (_, sec, govde) {
          if (/(^|[\s,>+~])button\b/i.test(sec) && renkVar(govde)) bg = true;
        });
        if (btn && renkVar(btn.getAttribute('style'))) bg = true;
        if (btn && bg) bitir(1);
        if ($$('ul, ol', doc).some(function (l) { return l.querySelectorAll('li').length >= 3; })) bitir(2);
      }
      ta.addEventListener('input', function () { clearTimeout(zaman); zaman = setTimeout(kontrol, 220); });
      kontrol();
      return function () { clearTimeout(zaman); };
    }
  };

  /* =========================================================
     2) PYTHON & VERİ BİLİMİ — mini pandas oyuncağı
     ========================================================= */
  FE.labs['python-veri-bilimi'] = {
    ad: ['Veri oyuncağı: satışlar.csv', 'Data playground: sales.csv'],
    ozet: ['İşlemi seç ve çalıştır. Seçimin pandas koduna dönüşür; sonuç tablosu ve grafik anında çizilir.', 'Pick an operation and run it. Your choice becomes pandas code and the result table and chart are drawn instantly.'],
    gorevler: [
      ['Toplam satış tutarını hesapla', 'Calculate the total sales amount'],
      ['Satışları şehre göre grupla ve topla', 'Group sales by city and sum them'],
      ['Şehirleri azalan sırala ve en çok satanı bul', 'Sort the cities descending and find the best seller']
    ],
    ipucu: [
      ['İşlem listesinden "Toplam" seçeneğini seçip Çalıştır\'a bas.', 'Choose "Total" from the operation list and press Run.'],
      ['"Şehre göre grupla" seçeneğini seç ve çalıştır.', 'Choose "Group by city" and run it.'],
      ['Gruplamayı seçiliyken "Azalan sırala" kutusunu işaretle ve tekrar çalıştır.', 'With grouping selected, tick "Sort descending" and run again.']
    ],
    kur: function (alan, bitir) {
      var S = { sam: ['Samsun', 'Samsun'], ber: ['Berlin', 'Berlin'], ams: ['Amsterdam', 'Amsterdam'], vrs: ['Varşova', 'Warsaw'] };
      var veri = [['sam', 'Python', 42], ['ber', 'Bulut', 68], ['ams', 'Oyun', 37], ['vrs', 'Siber', 51], ['ber', 'YZ', 74], ['sam', 'Web', 29],
        ['vrs', 'Python', 33], ['ams', 'UI/UX', 45], ['ber', 'Web', 39], ['sam', 'SQL', 26], ['ams', 'Python', 31], ['vrs', 'Bulut', 40]].map(function (r) {
        return { sehir: L(S[r[0]][0], S[r[0]][1]), kurs: r[1], tutar: r[2] };
      });
      alan.innerHTML = '<div class="lab-py">' +
        '<div class="lp-ctrl">' +
          '<label class="lab-field"><span>' + L('İşlem', 'Operation') + '</span><select data-islem>' +
            '<option value="goster">' + L('Tabloyu göster', 'Show the table') + '</option>' +
            '<option value="toplam">' + L('Toplam tutar', 'Total amount') + '</option>' +
            '<option value="ortalama">' + L('Ortalama tutar', 'Average amount') + '</option>' +
            '<option value="sehir">' + L('Şehre göre grupla + topla', 'Group by city + sum') + '</option>' +
          '</select></label>' +
          '<label class="lab-check"><input type="checkbox" data-sirala disabled> <span>' + L('Azalan sırala', 'Sort descending') + '</span></label>' +
          '<button type="button" class="btn btn-primary lab-run" data-calistir>▶ ' + L('Çalıştır', 'Run') + '</button>' +
        '</div>' +
        '<pre class="lab-term lp-kod" aria-label="' + L('Üretilen kod', 'Generated code') + '"></pre>' +
        '<div class="lp-sonuc" aria-live="polite"></div>' +
      '</div>';
      var sec = $('[data-islem]', alan), sir = $('[data-sirala]', alan), kodK = $('.lp-kod', alan), son = $('.lp-sonuc', alan);
      function kodYaz() {
        var i = sec.value, k = 'import pandas as pd\ndf = pd.read_csv("' + L('satislar', 'sales') + '.csv")\n\n';
        if (i === 'goster') k += 'df.head(12)';
        if (i === 'toplam') k += 'df["tutar"].sum()';
        if (i === 'ortalama') k += 'df["tutar"].mean().round(1)';
        if (i === 'sehir') k += 'df.groupby("sehir")["tutar"].sum()' + (sir.checked ? '.sort_values(ascending=False)' : '');
        kodK.textContent = k;
      }
      function tablo(basliklar, satirlar, vurgu) {
        return '<div class="lab-table-wrap"><table class="lab-table"><thead><tr>' + basliklar.map(function (b) { return '<th>' + esc(b) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          satirlar.map(function (r, i) { return '<tr' + (vurgu && i === 0 ? ' class="vurgu"' : '') + '>' + r.map(function (h) { return '<td>' + esc(h) + '</td>'; }).join('') + '</tr>'; }).join('') +
          '</tbody></table></div>';
      }
      function cubuk(gruplar) {
        var max = Math.max.apply(null, gruplar.map(function (g) { return g[1]; })), h = 34;
        return '<svg class="lp-chart" viewBox="0 0 420 ' + (gruplar.length * h + 10) + '" role="img" aria-label="' + L('Şehre göre satış grafiği', 'Sales by city chart') + '">' +
          gruplar.map(function (g, i) {
            var w = Math.round(g[1] / max * 280), y = i * h + 6;
            return '<text x="0" y="' + (y + 18) + '" class="lp-l">' + esc(g[0]) + '</text>' +
              '<rect x="96" y="' + y + '" width="' + w + '" height="22" rx="5" class="lp-bar' + (i === 0 && sir.checked ? ' top' : '') + '" style="--w:' + w + 'px"/>' +
              '<text x="' + (104 + w) + '" y="' + (y + 16) + '" class="lp-v">' + g[1] + '</text>';
          }).join('') + '</svg>';
      }
      function calistir() {
        kodYaz();
        var i = sec.value;
        if (i === 'goster') son.innerHTML = tablo(['sehir', 'kurs', 'tutar'], veri.map(function (r) { return [r.sehir, r.kurs, r.tutar]; }));
        if (i === 'toplam' || i === 'ortalama') {
          var t = veri.reduce(function (a, r) { return a + r.tutar; }, 0);
          var v = i === 'toplam' ? t : Math.round(t / veri.length * 10) / 10;
          son.innerHTML = '<div class="lp-skaler"><span>' + (i === 'toplam' ? L('Toplam', 'Total') : L('Ortalama', 'Mean')) + '</span><b>' + v + '</b><small>' + L('bin ₺', 'thousand ₺') + '</small></div>';
          if (i === 'toplam') bitir(0);
        }
        if (i === 'sehir') {
          var g = {}, sira = [];
          veri.forEach(function (r) { if (!(r.sehir in g)) { g[r.sehir] = 0; sira.push(r.sehir); } g[r.sehir] += r.tutar; });
          var l = sira.sort(function (a, b) { return a.localeCompare(b, 'tr'); }).map(function (s) { return [s, g[s]]; });
          if (sir.checked) l.sort(function (a, b) { return b[1] - a[1]; });
          son.innerHTML = '<div class="lp-grup">' + tablo(['sehir', 'tutar'], l, sir.checked) + cubuk(l) + '</div>' +
            (sir.checked ? '<p class="lab-ok">✓ ' + L('En çok satan şehir: ', 'Best-selling city: ') + '<b>' + esc(l[0][0]) + '</b> (' + l[0][1] + ' ' + L('bin ₺', 'thousand ₺') + ')</p>' : '');
          bitir(1);
          if (sir.checked) bitir(2);
        }
      }
      sec.addEventListener('change', function () { sir.disabled = sec.value !== 'sehir'; if (sir.disabled) sir.checked = false; kodYaz(); });
      sir.addEventListener('change', kodYaz);
      $('[data-calistir]', alan).addEventListener('click', calistir);
      calistir();
      return function () {};
    }
  };

  /* =========================================================
     3) YAPAY ZEKÂ — perseptron oyun alanı
     ========================================================= */
  FE.labs['yapay-zeka'] = {
    ad: ['Perseptron oyun alanı', 'Perceptron playground'],
    ozet: ['Sürgülerle karar çizgisini ayarla; noktaları iki sınıfa ayırmaya çalış. Sonra modeli kendin eğit.', 'Use the sliders to set the decision line and try to split the points into two classes. Then let the model train itself.'],
    gorevler: [
      ['Sürgülerle elle en az %80 doğruluğa ulaş', 'Reach at least 80% accuracy by hand with the sliders'],
      ['"Eğit" ile modeli %100 doğruluğa getir', 'Train the model to 100% accuracy with "Train"'],
      ['Yeni bir nokta ekle ve modeli yeniden eğit', 'Add a new point and train the model again']
    ],
    ipucu: [
      ['w1 ve w2\'yi aynı işaretli yap (ör. ikisi de pozitif); çizgi iki kümenin arasından geçsin.', 'Give w1 and w2 the same sign (e.g. both positive) so the line passes between the two clusters.'],
      ['"Eğit" butonuna bas; perseptron hatalı noktalara göre ağırlıklarını kendisi günceller.', 'Press "Train"; the perceptron updates its own weights based on misclassified points.'],
      ['Sınıf seçip grafiğe tıkla ya da "Nokta ekle"ye bas, sonra yeniden eğit.', 'Pick a class and click the chart or press "Add point", then train again.']
    ],
    kur: function (alan, bitir) {
      var tohum = 7;
      function r() { tohum = (tohum * 9301 + 49297) % 233280; return tohum / 233280; }
      var noktalar = [], w = { w1: 1, w2: -1, b: 0 }, eklendi = false, egitiliyor = null, W = 360;
      for (var i = 0; i < 10; i++) {
        noktalar.push({ x: .45 + (r() - .5) * .6, y: .4 + (r() - .5) * .6, c: 1 });
        noktalar.push({ x: -.4 + (r() - .5) * .6, y: -.35 + (r() - .5) * .6, c: -1 });
      }
      alan.innerHTML = '<div class="lab-ai">' +
        '<div class="la-sahne"><canvas width="360" height="360" tabindex="0" aria-label="' + L('Noktalar ve karar çizgisi. Tıklayarak nokta ekle.', 'Points and decision line. Click to add a point.') + '"></canvas>' +
          '<div class="la-lejant"><span><i class="la-a"></i>' + L('Sınıf A', 'Class A') + '</span><span><i class="la-b"></i>' + L('Sınıf B', 'Class B') + '</span></div></div>' +
        '<div class="la-ctrl">' +
          ['w1', 'w2', 'b'].map(function (k) {
            return '<label class="lab-range"><span>' + k + ' <output data-o="' + k + '"></output></span><input type="range" min="-2" max="2" step="0.05" data-w="' + k + '"></label>';
          }).join('') +
          '<div class="la-skor" aria-live="polite"><b data-dogruluk>%0</b><span data-tur>' + L('Doğruluk', 'Accuracy') + '</span></div>' +
          '<div class="la-btns"><button type="button" class="btn btn-primary lab-run" data-egit>▶ ' + L('Eğit', 'Train') + '</button></div>' +
          '<fieldset class="la-sinif"><legend>' + L('Eklenecek nokta', 'Point to add') + '</legend>' +
            '<label><input type="radio" name="laSinif" value="1" checked> ' + L('Sınıf A', 'Class A') + '</label>' +
            '<label><input type="radio" name="laSinif" value="-1"> ' + L('Sınıf B', 'Class B') + '</label>' +
            '<button type="button" class="btn btn-ghost lab-mini" data-ekle>+ ' + L('Nokta ekle', 'Add point') + '</button></fieldset>' +
        '</div></div>';
      var cv = $('canvas', alan), c = tuval(cv, W, W);
      function tahmin(p) { return w.w1 * p.x + w.w2 * p.y + w.b > 0 ? 1 : -1; }
      function dogruluk() { var d = 0; noktalar.forEach(function (p) { if (tahmin(p) === p.c) d++; }); return d / noktalar.length; }
      function px(v) { return (v + 1) / 2 * W; }
      function py(v) { return (1 - (v + 1) / 2) * W; }
      function ciz() {
        var A = renk('accent', '#8fb8de'), B = renk('warn', '#d9bd8c');
        c.clearRect(0, 0, W, W);
        var n = 24, s = W / n;
        for (var gx = 0; gx < n; gx++) for (var gy = 0; gy < n; gy++) {
          var x = (gx + .5) / n * 2 - 1, y = 1 - (gy + .5) / n * 2;
          c.fillStyle = w.w1 * x + w.w2 * y + w.b > 0 ? rgba('a', .07) : 'rgba(217,189,140,.07)';
          c.fillRect(gx * s, gy * s, s, s);
        }
        c.strokeStyle = rgba('w', .08); c.lineWidth = 1;
        c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, W); c.moveTo(0, W / 2); c.lineTo(W, W / 2); c.stroke();
        /* karar çizgisi: w1 x + w2 y + b = 0 */
        c.strokeStyle = renk('ink', '#e6ebf2'); c.lineWidth = 2; c.setLineDash([6, 5]); c.beginPath();
        if (Math.abs(w.w2) > 1e-6) { c.moveTo(px(-1), py((-w.b + w.w1) / w.w2)); c.lineTo(px(1), py((-w.b - w.w1) / w.w2)); }
        else if (Math.abs(w.w1) > 1e-6) { var x0 = -w.b / w.w1; c.moveTo(px(x0), 0); c.lineTo(px(x0), W); }
        c.stroke(); c.setLineDash([]);
        noktalar.forEach(function (p) {
          var hata = tahmin(p) !== p.c, X = px(p.x), Y = py(p.y);
          c.fillStyle = p.c === 1 ? A : B; c.strokeStyle = hata ? renk('err', '#d39a9a') : 'rgba(0,0,0,.35)'; c.lineWidth = hata ? 2.5 : 1;
          c.beginPath();
          if (p.c === 1) c.arc(X, Y, 6.5, 0, Math.PI * 2); else c.rect(X - 6, Y - 6, 12, 12);
          c.fill(); c.stroke();
        });
        var d = Math.round(dogruluk() * 100);
        $('[data-dogruluk]', alan).textContent = '%' + d;
        ['w1', 'w2', 'b'].forEach(function (k) { $('[data-o="' + k + '"]', alan).textContent = (Math.round(w[k] * 100) / 100).toFixed(2); });
        return d;
      }
      function surgu() { ['w1', 'w2', 'b'].forEach(function (k) { $('[data-w="' + k + '"]', alan).value = Math.max(-2, Math.min(2, w[k])); }); }
      $$('[data-w]', alan).forEach(function (s) {
        s.addEventListener('input', function () {
          if (egitiliyor) return;
          w[s.getAttribute('data-w')] = parseFloat(s.value);
          if (ciz() >= 80) bitir(0);
        });
      });
      function egit() {
        if (egitiliyor) return;
        var tur = 0, btn = $('[data-egit]', alan), etiket = $('[data-tur]', alan);
        btn.disabled = true;
        function adim() {
          tur++;
          noktalar.forEach(function (p) {
            if (tahmin(p) !== p.c) { w.w1 += .1 * p.c * p.x; w.w2 += .1 * p.c * p.y; w.b += .1 * p.c; }
          });
          var d = ciz(); surgu();
          etiket.textContent = L('Tur ', 'Epoch ') + tur + ' · ' + L('doğruluk', 'accuracy');
          if (d === 100 || tur >= 80) {
            egitiliyor = null; btn.disabled = false;
            if (d === 100) { bitir(1); if (eklendi) bitir(2); }
            else etiket.textContent = L('Ayrılamadı: noktalar düz bir çizgiyle ayrılamıyor olabilir.', 'Not separable: the points may not be separable by a straight line.');
            return;
          }
          egitiliyor = setTimeout(adim, FE.azHareket() ? 0 : 110);
        }
        egitiliyor = setTimeout(adim, 0);
      }
      function sinif() { return parseInt($('input[name="laSinif"]:checked', alan).value, 10); }
      function ekle(x, y, k) {
        noktalar.push({ x: Math.max(-.98, Math.min(.98, x)), y: Math.max(-.98, Math.min(.98, y)), c: k });
        eklendi = true; ciz();
      }
      $('[data-egit]', alan).addEventListener('click', egit);
      $('[data-ekle]', alan).addEventListener('click', function () {
        var k = sinif();
        ekle((k === 1 ? .5 : -.45) + (Math.random() - .5) * .5, (k === 1 ? .45 : -.4) + (Math.random() - .5) * .5, k);
      });
      cv.addEventListener('click', function (e) {
        var b = cv.getBoundingClientRect();
        ekle((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2, sinif());
      });
      function tema() { ciz(); }
      document.addEventListener('fe:tema', tema);
      surgu(); ciz();
      return function () { clearTimeout(egitiliyor); document.removeEventListener('fe:tema', tema); };
    }
  };

  /* =========================================================
     4) SİBER GÜVENLİK — şifre kırma, parola gücü, oltalama
     ========================================================= */
  FE.labs['siber-guvenlik'] = {
    ad: ['Siber tatbikat masası', 'Cyber exercise desk'],
    ozet: ['Üç kısa görev: gizli mesajı çöz, güçlü bir parola üret ve oltalama bağlantısını yakala.', 'Three short tasks: decode the hidden message, create a strong password and catch the phishing link.'],
    gorevler: [
      ['Sezar şifresiyle gizlenmiş mesajı çöz', 'Decode the message hidden with a Caesar cipher'],
      ['En az 60 bit güçte bir parola oluştur', 'Create a password with at least 60 bits of strength'],
      ['Dört bağlantı arasından oltalama adresini bul', 'Find the phishing address among four links']
    ],
    ipucu: [
      ['Sürgüyü kaydır; anlamlı bir Türkçe cümle çıktığında doğru anahtarı bulmuşsun demektir.', 'Move the slider; when a meaningful sentence appears, you have found the key.'],
      ['Dört rastgele kelime ve bir sayıdan oluşan uzun bir parola cümlesi dene.', 'Try a long passphrase of four random words and a number.'],
      ['Alan adını sağdan oku: kayıtlı alan, son noktadan önceki iki parçadır.', 'Read the domain from the right: the registered domain is the last parts before the path.']
    ],
    kur: function (alan, bitir) {
      var ALF = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', ANAHTAR = 11;
      var duz = L('SAMSUNDAN DUNYAYA BAGLANIYORUZ', 'CONNECTING THE WORLD FROM SAMSUN');
      function kaydir(m, n) { return m.replace(/[A-Z]/g, function (h) { return ALF[(ALF.indexOf(h) + n + 26) % 26]; }); }
      var sifreli = kaydir(duz, ANAHTAR);
      var linkler = [
        ['https://ferhategitim.com.tr/giris', false],
        ['https://ogrenci.ferhategitim.com.tr/odeme', false],
        ['https://ferhategitim.com.tr.hesap-dogrula.co/giris', true],
        ['https://www.ferhategitim.com.tr/kurslar', false]
      ];
      alan.innerHTML = '<div class="lab-cyber">' +
        '<section class="lc-kart"><h3>1 · ' + L('Gizli mesaj', 'Hidden message') + '</h3>' +
          '<p class="lc-sifreli" translate="no">' + sifreli + '</p>' +
          '<label class="lab-range"><span>' + L('Anahtar (kaydırma)', 'Key (shift)') + ' <output data-k>0</output></span><input type="range" min="0" max="25" value="0" data-kaydir></label>' +
          '<p class="lc-cozum" aria-live="polite" translate="no"></p></section>' +
        '<section class="lc-kart"><h3>2 · ' + L('Parola gücü', 'Password strength') + '</h3>' +
          '<label class="lab-field"><span>' + L('Bir parola dene (hiçbir yere kaydedilmez)', 'Try a password (never saved anywhere)') + '</span>' +
            '<input type="password" autocomplete="off" data-parola spellcheck="false"></label>' +
          '<label class="lab-check"><input type="checkbox" data-goster> <span>' + L('Göster', 'Show') + '</span></label>' +
          '<div class="bar lc-bar"><i style="width:0"></i></div><p class="lc-guc" aria-live="polite"></p></section>' +
        '<section class="lc-kart"><h3>3 · ' + L('Oltalama avı', 'Phishing hunt') + '</h3>' +
          '<p class="lc-not">' + L('Bir e-postada şu bağlantılar var. Hangisi sahte?', 'An email contains these links. Which one is fake?') + '</p>' +
          '<div class="lc-linkler" role="group" aria-label="' + L('Bağlantılar', 'Links') + '">' + linkler.map(function (l, i) {
            return '<button type="button" class="lc-link" data-l="' + i + '" translate="no">' + esc(l[0]) + '</button>';
          }).join('') + '</div><p class="lc-sonuc" aria-live="polite"></p></section>' +
      '</div>';
      var s = $('[data-kaydir]', alan);
      function coz() {
        var n = parseInt(s.value, 10), cik = kaydir(sifreli, -n);
        $('[data-k]', alan).textContent = n;
        $('.lc-cozum', alan).innerHTML = esc(cik) + (n === ANAHTAR ? ' <b class="lab-ok">✓ ' + L('Çözüldü! Anahtar: ', 'Decoded! Key: ') + ANAHTAR + '</b>' : '');
        if (n === ANAHTAR) bitir(0);
      }
      s.addEventListener('input', coz); coz();
      var yaygin = ['123456', '12345678', '123456789', 'password', 'password1', 'password123', 'parola', 'parola123', 'sifre', 'sifre123', 'şifre', 'qwerty', 'qwerty123', '111111', 'abc123', 'iloveyou', 'admin', 'admin123', 'samsun55', 'galatasaray', 'fenerbahce'];
      function entropi(p) {
        if (!p) return 0;
        if (yaygin.indexOf(p.toLowerCase()) > -1) return 4;
        var havuz = 0;
        if (/[a-zçğıöşü]/.test(p)) havuz += 32;
        if (/[A-ZÇĞİÖŞÜ]/.test(p)) havuz += 32;
        if (/[0-9]/.test(p)) havuz += 10;
        if (/[^a-zA-Z0-9çğıöşüÇĞİÖŞÜ]/.test(p)) havuz += 33;
        var tekil = {}; for (var i = 0; i < p.length; i++) tekil[p[i]] = 1;
        var etkin = Math.min(p.length, Object.keys(tekil).length * 1.5);
        return Math.round(etkin * Math.log(havuz) / Math.LN2);
      }
      function sure(bit) {
        var sn = Math.pow(2, bit) / 1e10 / 2;
        if (sn < 1) return L('bir saniyeden kısa', 'under a second');
        if (sn >= 31536e3 * 1e9) return L('milyarlarca yıl', 'billions of years');
        var b = [[31536e3 * 1e6, L('milyon yıl', 'million years')], [31536e3, L('yıl', 'years')], [86400, L('gün', 'days')], [3600, L('saat', 'hours')], [60, L('dakika', 'minutes')], [1, L('saniye', 'seconds')]];
        for (var i = 0; i < b.length; i++) if (sn >= b[i][0]) return Math.round(sn / b[i][0]).toLocaleString(FE.dil === 'en' ? 'en' : 'tr') + ' ' + b[i][1];
      }
      var pin = $('[data-parola]', alan);
      function guc() {
        var bit = entropi(pin.value), y = Math.min(100, bit / 80 * 100);
        $('.lc-bar i', alan).style.width = y + '%';
        $('.lc-bar', alan).className = 'bar lc-bar ' + (bit >= 60 ? 'iyi' : bit >= 36 ? 'orta' : 'zayif');
        $('.lc-guc', alan).innerHTML = pin.value ? '<b>' + bit + ' bit</b> · ' + L('Tahmini kırılma süresi: ', 'Estimated time to crack: ') + sure(bit) +
          (bit >= 60 ? ' <b class="lab-ok">✓ ' + L('Güçlü', 'Strong') + '</b>' : '') : '';
        if (bit >= 60) bitir(1);
      }
      pin.addEventListener('input', guc);
      $('[data-goster]', alan).addEventListener('change', function (e) { pin.type = e.target.checked ? 'text' : 'password'; });
      $$('.lc-link', alan).forEach(function (b) {
        b.addEventListener('click', function () {
          var l = linkler[+b.getAttribute('data-l')], son = $('.lc-sonuc', alan);
          $$('.lc-link', alan).forEach(function (x) { x.classList.remove('dogru', 'yanlis'); });
          if (l[1]) {
            b.classList.add('dogru');
            son.innerHTML = '<span class="lab-ok">✓ ' + L('Doğru! Kayıtlı alan adı ', 'Correct! The registered domain is ') + '<b translate="no">hesap-dogrula.co</b>' + L('; "ferhategitim.com.tr" yalnızca bir alt alan adı olarak kullanılmış.', '; "ferhategitim.com.tr" is only used as a subdomain.') + '</span>';
            bitir(2);
          } else {
            b.classList.add('yanlis');
            son.innerHTML = '<span class="lab-err">✗ ' + L('Bu bağlantı güvenli: alan adı sağdan okununca ', 'This link is safe: read from the right, the domain is ') + '<b translate="no">ferhategitim.com.tr</b>.</span>';
          }
        });
      });
      return function () {};
    }
  };

  /* =========================================================
     5) BULUT & DEVOPS — sahte terminal
     ========================================================= */
  FE.labs['bulut-devops'] = {
    ad: ['Bulut terminali', 'Cloud terminal'],
    ozet: ['Gerçek komutların küçük bir simülasyonu. Komut yaz, Enter\'a bas; ↑ ↓ ile geçmişte gezin.', 'A small simulation of real commands. Type a command and press Enter; browse history with ↑ ↓.'],
    gorevler: [
      ['Uygulamanın Docker imajını etiketle derle', 'Build the app\'s Docker image with a tag'],
      ['Konteyneri 8080 portunda çalıştır', 'Run the container on port 8080'],
      ['"web" deployment\'ını 3 kopyaya ölçekle', 'Scale the "web" deployment to 3 replicas']
    ],
    ipucu: [
      ['docker build -t web .', 'docker build -t web .'],
      ['docker run -d -p 8080:80 web', 'docker run -d -p 8080:80 web'],
      ['kubectl scale deployment web --replicas=3', 'kubectl scale deployment web --replicas=3']
    ],
    kur: function (alan, bitir) {
      alan.innerHTML = '<div class="lab-term-wrap"><div class="lab-bar"><i></i><i></i><i></i><span>ogrenci@ferhat: ~/web</span></div>' +
        '<div class="lab-term lt-cikti" role="log" aria-live="polite" aria-label="' + L('Terminal çıktısı', 'Terminal output') + '"></div>' +
        '<form class="lt-satir"><label for="ltGirdi" class="lt-prompt" translate="no">$</label>' +
        '<input id="ltGirdi" class="lt-girdi" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + L('Komut', 'Command') + '"></form>' +
        '<div class="lt-hizli">' + ['help', 'ls', 'cat Dockerfile', 'docker ps', 'kubectl get pods'].map(function (k) { return '<button type="button" data-k="' + k + '" translate="no">' + k + '</button>'; }).join('') + '</div></div>';
      var out = $('.lt-cikti', alan), inp = $('.lt-girdi', alan), gecmis = [], gi = 0, zam = [];
      var imajlar = [], konteynerler = [], kopya = 1, podId = 0;
      function pod(yeni) { podId++; return { ad: 'web-7c9d' + 'abcdefgh'[podId % 8] + '-' + ('xx' + (podId * 7919).toString(36)).slice(-5), hazir: !yeni, yeni: !!yeni }; }
      var podlar = [pod(false)];
      function yaz(m, cls) {
        var d = document.createElement('div');
        d.className = 'lt-l' + (cls ? ' ' + cls : ''); d.textContent = m; d.setAttribute('translate', 'no');
        out.appendChild(d); out.scrollTop = out.scrollHeight;
      }
      function sirali(l, gecik) {
        l.forEach(function (m, i) { zam.push(setTimeout(function () { yaz(m[0], m[1]); }, FE.azHareket() ? 0 : (i + 1) * gecik)); });
        return FE.azHareket() ? 0 : l.length * gecik;
      }
      var yardim = [
        L('Kullanılabilir komutlar:', 'Available commands:'),
        '  ls · cat Dockerfile · clear',
        '  docker build -t <ad> .     ' + L('imaj derler', 'builds an image'),
        '  docker images · docker ps',
        '  docker run -d -p 8080:80 <ad>',
        '  curl localhost:8080',
        '  kubectl get pods · kubectl get deployments',
        '  kubectl scale deployment web --replicas=<n>'
      ];
      function podListesi() {
        yaz('NAME               READY   STATUS    RESTARTS   AGE');
        podlar.forEach(function (p) { yaz((p.ad + '          ').slice(0, 19) + (!p.hazir ? '0/1     ContainerCreating   0          1s' : '1/1     Running   0          ' + (p.yeni ? '4s' : '2d'))); });
      }
      function komut(ham) {
        var k = ham.trim().replace(/\s+/g, ' ');
        yaz('$ ' + ham, 'lt-cmd');
        if (!k) return;
        var p = k.split(' ');
        if (k === 'help') return yardim.forEach(function (m) { yaz(m); });
        if (k === 'clear') { out.innerHTML = ''; return; }
        if (k === 'ls') return yaz('Dockerfile  app.js  package.json  k8s/');
        if (k === 'cat Dockerfile') return ['FROM node:20-alpine', 'WORKDIR /app', 'COPY . .', 'RUN npm ci', 'EXPOSE 80', 'CMD ["node", "app.js"]'].forEach(function (m) { yaz(m); });
        if (p[0] === 'docker' && p[1] === 'build') {
          var ti = p.indexOf('-t'), ad = ti > -1 ? p[ti + 1] : null;
          if (p[p.length - 1] !== '.') return yaz(L('hata: derleme bağlamı eksik. Komutun sonuna nokta ekle: docker build -t web .', 'error: build context missing. Add a dot at the end: docker build -t web .'), 'lt-err');
          if (!ad || ad === '.') return yaz(L('uyarı: imaj etiketsiz derlenirdi. -t ile bir ad ver: docker build -t web .', 'warning: the image would be untagged. Give it a name with -t: docker build -t web .'), 'lt-warn');
          inp.disabled = true;
          var t = sirali([['[+] Building 3.2s (8/8) FINISHED'], [' => [1/4] FROM node:20-alpine'], [' => [2/4] WORKDIR /app'], [' => [3/4] COPY . .'], [' => [4/4] RUN npm ci'],
            [' => exporting to image'], [' => naming to docker.io/library/' + ad + ':latest', 'lt-ok']], 140);
          zam.push(setTimeout(function () { if (imajlar.indexOf(ad) < 0) imajlar.push(ad); inp.disabled = false; inp.focus(); bitir(0); }, t + 20));
          return;
        }
        if (k === 'docker images') {
          yaz('REPOSITORY   TAG       IMAGE ID       SIZE');
          return imajlar.forEach(function (a, i) { yaz((a + '            ').slice(0, 13) + 'latest    4f2a9c1b' + i + 'e7    142MB'); });
        }
        if (k === 'docker ps') {
          yaz('CONTAINER ID   IMAGE   PORTS                  STATUS');
          return konteynerler.forEach(function (c) { yaz(c.id + '   ' + (c.imaj + '     ').slice(0, 6) + '  ' + (c.port ? '0.0.0.0:' + c.port + '->80/tcp   ' : '80/tcp                 ') + 'Up 3 seconds'); });
        }
        if (p[0] === 'docker' && p[1] === 'run') {
          var im = p[p.length - 1], pi = p.indexOf('-p'), port = pi > -1 ? (p[pi + 1] || '') : '';
          if (imajlar.indexOf(im) < 0) return yaz(L('hata: "' + im + '" imajı bulunamadı. Önce derle: docker build -t ' + (im.charAt(0) === '-' ? 'web' : im) + ' .', 'error: image "' + im + '" not found. Build it first: docker build -t ' + (im.charAt(0) === '-' ? 'web' : im) + ' .'), 'lt-err');
          var m = /^(\d+):(\d+)$/.exec(port);
          var id = Math.random().toString(16).slice(2, 14);
          konteynerler.push({ id: id, imaj: im, port: m ? m[1] : null });
          yaz(id + 'b7e1c0d9a3f2');
          if (!m) return yaz(L('Konteyner çalışıyor ama dışarıdan erişilemiyor. Portu yayınla: -p 8080:80', 'The container is running but not reachable. Publish the port: -p 8080:80'), 'lt-warn');
          if (m[1] !== '8080') return yaz(L('Konteyner ' + m[1] + ' portunda çalışıyor. Görev için 8080 portunu kullan.', 'The container runs on port ' + m[1] + '. Use port 8080 for the task.'), 'lt-warn');
          yaz(L('✓ Uygulama http://localhost:8080 adresinde yayında.', '✓ The app is live at http://localhost:8080.'), 'lt-ok');
          return bitir(1);
        }
        if (/^curl (http:\/\/)?localhost:8080\/?$/.test(k)) {
          if (!konteynerler.some(function (c) { return c.port === '8080'; })) return yaz('curl: (7) Failed to connect to localhost port 8080: Connection refused', 'lt-err');
          return yaz('<h1>Ferhat ' + L('Eğitim', 'Education') + '</h1> · HTTP 200 OK', 'lt-ok');
        }
        if (k === 'kubectl get pods') return podListesi();
        if (k === 'kubectl get deployments' || k === 'kubectl get deploy') {
          yaz('NAME   READY   UP-TO-DATE   AVAILABLE');
          return yaz('web    ' + podlar.length + '/' + kopya + '     ' + kopya + '            ' + podlar.length);
        }
        var sc = /^kubectl scale (deployment|deploy|deployment\.apps)[ /]web --replicas[= ](\d+)$/.exec(k);
        if (sc) {
          var n = parseInt(sc[2], 10);
          if (n < 0 || n > 20) return yaz(L('hata: kopya sayısı 0 ile 20 arasında olmalı', 'error: replicas must be between 0 and 20'), 'lt-err');
          kopya = n;
          yaz('deployment.apps/web scaled', 'lt-ok');
          while (podlar.length > n) podlar.pop();
          var yeniler = [];
          while (podlar.length < n) { var pd = pod(true); podlar.push(pd); yeniler.push(pd); }
          if (yeniler.length) {
            podListesi();
            zam.push(setTimeout(function () {
              yeniler.forEach(function (x) { x.hazir = true; });
              yaz(L('Yeni pod\'lar hazır:', 'New pods are ready:'), 'lt-ok'); podListesi();
              if (n === 3) bitir(2);
            }, FE.azHareket() ? 0 : 900));
          } else if (n === 3) bitir(2);
          if (n !== 3) yaz(L('Görev için kopya sayısı 3 olmalı.', 'The task needs exactly 3 replicas.'), 'lt-warn');
          return;
        }
        if (/^kubectl scale/.test(k)) return yaz(L('hata: kullanım → kubectl scale deployment web --replicas=3', 'error: usage → kubectl scale deployment web --replicas=3'), 'lt-err');
        yaz(L('komut bulunamadı: ', 'command not found: ') + p[0] + L('  ("help" yazarak komutları gör)', '  (type "help" to see the commands)'), 'lt-err');
      }
      $('form', alan).addEventListener('submit', function (e) {
        e.preventDefault();
        var v = inp.value; inp.value = '';
        if (v.trim()) { gecmis.push(v); gi = gecmis.length; }
        komut(v);
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowUp' && gi > 0) { gi--; inp.value = gecmis[gi]; e.preventDefault(); }
        else if (e.key === 'ArrowDown') { gi = Math.min(gecmis.length, gi + 1); inp.value = gecmis[gi] || ''; e.preventDefault(); }
      });
      $$('.lt-hizli button', alan).forEach(function (b) { b.addEventListener('click', function () { komut(b.getAttribute('data-k')); inp.focus(); }); });
      yaz(L('Ferhat Bulut Lab · Ubuntu 24.04 · "help" yazarak başla', 'Ferhat Cloud Lab · Ubuntu 24.04 · type "help" to start'), 'lt-dim');
      FE.labs['bulut-devops'].komut = komut;
      return function () { zam.forEach(clearTimeout); };
    }
  };

  /* =========================================================
     6) FLUTTER — telefon önizlemeli widget düzenleyici
     ========================================================= */
  FE.labs['flutter-mobil'] = {
    ad: ['Widget düzenleyici', 'Widget editor'],
    ozet: ['Soldaki ayarları değiştir; Dart kodu ve telefon önizlemesi birlikte güncellenir.', 'Change the settings on the left; the Dart code and the phone preview update together.'],
    gorevler: [
      ['AppBar\'a bir başlık ver', 'Give the AppBar a title'],
      ['Ekrana bir ElevatedButton ekle', 'Add an ElevatedButton to the screen'],
      ['Uygulamanın tema rengini değiştir', 'Change the app\'s theme colour']
    ],
    ipucu: [
      ['"AppBar başlığı" alanına ör. "Kurslarım" yaz.', 'Type e.g. "My courses" in the "AppBar title" field.'],
      ['"Buton ekle" anahtarını aç; butonun yazısını da değiştirebilirsin.', 'Turn on "Add button"; you can change its label too.'],
      ['Renk örneklerinden maviden farklı birini seç.', 'Pick a swatch other than blue.']
    ],
    kur: function (alan, bitir) {
      var RENK = [['blue', '#2f80ed', L('Mavi', 'Blue')], ['teal', '#14a39a', L('Camgöbeği', 'Teal')], ['deepPurple', '#6a4cc9', L('Mor', 'Purple')], ['orange', '#ef8a2a', L('Turuncu', 'Orange')], ['pink', '#e0457b', L('Pembe', 'Pink')]];
      var d = { baslik: '', buton: false, yazi: L('Derse başla', 'Start lesson'), renk: 0, sayac: 0 };
      alan.innerHTML = '<div class="lab-flutter">' +
        '<div class="lf-ctrl">' +
          '<label class="lab-field"><span>' + L('AppBar başlığı', 'AppBar title') + '</span><input data-baslik maxlength="24" placeholder="' + L('ör. Kurslarım', 'e.g. My courses') + '"></label>' +
          '<label class="lab-check lab-switch"><input type="checkbox" data-buton> <span>' + L('Buton ekle (ElevatedButton)', 'Add button (ElevatedButton)') + '</span></label>' +
          '<label class="lab-field"><span>' + L('Buton yazısı', 'Button label') + '</span><input data-yazi maxlength="20" value="' + esc(d.yazi) + '"></label>' +
          '<fieldset class="lf-renk"><legend>' + L('Tema rengi', 'Theme colour') + '</legend>' + RENK.map(function (r, i) {
            return '<label title="' + r[2] + '"><input type="radio" name="lfRenk" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><i style="background:' + r[1] + '"></i><span class="sr-only">' + r[2] + '</span></label>';
          }).join('') + '</fieldset>' +
          '<pre class="lab-term lf-kod" translate="no" aria-label="' + L('Dart kodu', 'Dart code') + '"></pre>' +
        '</div>' +
        '<div class="lf-tel" aria-label="' + L('Telefon önizlemesi', 'Phone preview') + '" role="img"><div class="lf-ekran">' +
          '<div class="lf-durum"><span>9:41</span><span>●●● ▲ ▮</span></div>' +
          '<div class="lf-appbar"></div>' +
          '<div class="lf-govde"><p class="lf-hos">' + L('Merhaba Flutter!', 'Hello Flutter!') + '</p><button type="button" class="lf-btn" tabindex="-1"></button><small class="lf-say"></small></div>' +
          '<div class="lf-fab">+</div>' +
        '</div></div></div>';
      function kod() {
        var r = RENK[d.renk][0];
        var s = 'MaterialApp(\n  theme: ThemeData(colorSchemeSeed: Colors.' + r + '),\n  home: Scaffold(\n' +
          '    appBar: AppBar(title: Text("' + d.baslik.replace(/"/g, '\\"') + '")),\n' +
          '    body: Center(\n      child: Column(\n        mainAxisSize: MainAxisSize.min,\n        children: [\n          Text("' + L('Merhaba Flutter!', 'Hello Flutter!') + '"),\n' +
          (d.buton ? '          ElevatedButton(\n            onPressed: () {},\n            child: Text("' + d.yazi.replace(/"/g, '\\"') + '"),\n          ),\n' : '') +
          '        ],\n      ),\n    ),\n  ),\n)';
        return s;
      }
      function guncelle() {
        var r = RENK[d.renk][1], tel = $('.lf-tel', alan);
        tel.style.setProperty('--lf', r);
        $('.lf-appbar', alan).textContent = d.baslik;
        $('.lf-appbar', alan).classList.toggle('bos', !d.baslik);
        var b = $('.lf-btn', alan); b.textContent = d.yazi || 'Button'; b.hidden = !d.buton;
        $('.lf-say', alan).textContent = d.sayac ? L('Tıklandı: ', 'Tapped: ') + d.sayac : '';
        $('.lf-kod', alan).textContent = kod();
        tel.setAttribute('aria-label', L('Telefon önizlemesi: ', 'Phone preview: ') + (d.baslik || L('başlıksız', 'untitled')) + (d.buton ? ', ' + L('buton: ', 'button: ') + d.yazi : '') + ', ' + RENK[d.renk][2]);
        if (d.baslik.trim()) bitir(0);
        if (d.buton) bitir(1);
        if (d.renk !== 0) bitir(2);
      }
      $('[data-baslik]', alan).addEventListener('input', function (e) { d.baslik = e.target.value; guncelle(); });
      $('[data-buton]', alan).addEventListener('change', function (e) { d.buton = e.target.checked; guncelle(); });
      $('[data-yazi]', alan).addEventListener('input', function (e) { d.yazi = e.target.value; guncelle(); });
      $$('input[name="lfRenk"]', alan).forEach(function (x) { x.addEventListener('change', function () { d.renk = +x.value; guncelle(); }); });
      $('.lf-btn', alan).addEventListener('click', function () { d.sayac++; guncelle(); });
      guncelle();
      return function () {};
    }
  };

  /* =========================================================
     7) OYUN (UNITY) — mini platform oyunu
     ========================================================= */
  FE.labs['oyun-unity'] = {
    ad: ['Mini platform oyunu', 'Mini platformer'],
    ozet: ['Oyun alanına tıkla, ← → ile yürü, Space ile zıpla. Fizik sürgüleriyle oyunun hissini değiştir.', 'Click the game area, walk with ← → and jump with Space. Change how the game feels with the physics sliders.'],
    gorevler: [
      ['Sağdaki bayrağa ulaş', 'Reach the flag on the right'],
      ['Platformun üstündeki parayı topla', 'Collect the coin above the platform'],
      ['Fiziği ayarlayıp en yüksek platforma çık', 'Tune the physics and climb onto the highest platform']
    ],
    ipucu: [
      ['Sağ ok tuşuna basılı tutarak yürü.', 'Hold the right arrow to walk.'],
      ['Önce alçak platforma zıpla, oradan paraya doğru bir daha zıpla.', 'Jump onto the low platform first, then jump again towards the coin.'],
      ['Yerçekimini azalt (ör. 0.5) ya da zıplama gücünü artır (ör. 14), sonra alçak platformdan yükseğe zıpla.', 'Lower gravity (e.g. 0.5) or raise jump force (e.g. 14), then jump from the low platform to the high one.']
    ],
    kur: function (alan, bitir) {
      var W = 640, H = 320, ZEMIN = 296;
      var plat = [{ x: 170, y: 246, w: 110 }, { x: 340, y: 150, w: 96, yuksek: true }];
      var para = { x: 225, y: 196, r: 9, alindi: false }, bayrak = { x: 596 };
      var o, tus = {}, fizik = { g: .9, j: 11 }, raf = null, son = 0, gor = true;
      function sifirla() { o = { x: 30, y: ZEMIN - 28, w: 22, h: 28, vx: 0, vy: 0, yerde: true }; }
      sifirla();
      alan.innerHTML = '<div class="lab-game">' +
        '<canvas class="lg-cv" tabindex="0" aria-label="' + L('Platform oyunu. Ok tuşlarıyla yürü, Space ile zıpla.', 'Platform game. Walk with the arrow keys, jump with Space.') + '"></canvas>' +
        '<div class="lg-dok" aria-hidden="true"><button type="button" data-d="sol">◀</button><button type="button" data-d="zipla">⤒</button><button type="button" data-d="sag">▶</button></div>' +
        '<div class="lg-ctrl">' +
          '<label class="lab-range"><span>' + L('Yerçekimi', 'Gravity') + ' <output data-o="g">0.90</output></span><input type="range" min="0.3" max="1.4" step="0.05" value="0.9" data-f="g"></label>' +
          '<label class="lab-range"><span>' + L('Zıplama gücü', 'Jump force') + ' <output data-o="j">11.0</output></span><input type="range" min="8" max="16" step="0.5" value="11" data-f="j"></label>' +
          '<p class="lg-bilgi" aria-live="polite"></p>' +
          '<button type="button" class="btn btn-ghost lab-mini" data-basa>↺ ' + L('Başa dön', 'Restart') + '</button>' +
        '</div></div>';
      var cv = $('canvas', alan), c = tuval(cv, W, H), bilgi = $('.lg-bilgi', alan);
      function maxYuk() { return Math.round(fizik.j * fizik.j / (2 * fizik.g)); }
      function bilgiYaz(m) { bilgi.textContent = m || (L('En yüksek zıplama: ', 'Max jump height: ') + maxYuk() + ' px'); }
      $$('[data-f]', alan).forEach(function (s) {
        s.addEventListener('input', function () {
          var k = s.getAttribute('data-f'); fizik[k] = parseFloat(s.value);
          $('[data-o="' + k + '"]', alan).textContent = k === 'g' ? fizik.g.toFixed(2) : fizik.j.toFixed(1);
          bilgiYaz();
        });
      });
      $('[data-basa]', alan).addEventListener('click', function () { sifirla(); para.alindi = false; cv.focus(); });
      var TUS = { ArrowLeft: 'sol', a: 'sol', A: 'sol', ArrowRight: 'sag', d: 'sag', D: 'sag', ' ': 'zipla', ArrowUp: 'zipla', w: 'zipla', W: 'zipla' };
      cv.addEventListener('keydown', function (e) { var t = TUS[e.key]; if (t) { tus[t] = true; e.preventDefault(); } });
      cv.addEventListener('keyup', function (e) { var t = TUS[e.key]; if (t) { tus[t] = false; e.preventDefault(); } });
      cv.addEventListener('blur', function () { tus = {}; });
      cv.addEventListener('pointerdown', function () { cv.focus(); });
      $$('.lg-dok button', alan).forEach(function (b) {
        var t = b.getAttribute('data-d');
        b.addEventListener('pointerdown', function (e) { e.preventDefault(); tus[t] = true; });
        ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { tus[t] = false; }); });
      });
      function adim() {
        o.vx = (tus.sag ? 3.2 : 0) - (tus.sol ? 3.2 : 0);
        if (tus.zipla && o.yerde) { o.vy = -fizik.j; o.yerde = false; }
        o.vy = Math.min(o.vy + fizik.g, 18);
        var eskiAlt = o.y + o.h;
        o.x = Math.max(0, Math.min(W - o.w, o.x + o.vx));
        o.y += o.vy; o.yerde = false;
        if (o.y + o.h >= ZEMIN) { o.y = ZEMIN - o.h; o.vy = 0; o.yerde = true; }
        var yuksekte = false;
        plat.forEach(function (p) {
          if (o.vy >= 0 && eskiAlt <= p.y + .01 && o.y + o.h >= p.y && o.x + o.w > p.x && o.x < p.x + p.w) {
            o.y = p.y - o.h; o.vy = 0; o.yerde = true;
            if (p.yuksek) yuksekte = true;
          }
        });
        if (yuksekte && !o.ustte) { bitir(2); bilgiYaz(L('✓ En yüksek platformdasın!', '✓ You are on the highest platform!')); }
        o.ustte = yuksekte;
        if (!para.alindi) {
          var cx = Math.max(o.x, Math.min(para.x, o.x + o.w)), cy = Math.max(o.y, Math.min(para.y, o.y + o.h));
          if ((cx - para.x) * (cx - para.x) + (cy - para.y) * (cy - para.y) < para.r * para.r) { para.alindi = true; bitir(1); bilgiYaz(L('✓ Para toplandı!', '✓ Coin collected!')); }
        }
        if (o.x + o.w >= bayrak.x) { bitir(0); if (!o.bayrakta) bilgiYaz(L('✓ Bayrağa ulaştın!', '✓ You reached the flag!')); o.bayrakta = true; } else o.bayrakta = false;
      }
      function ciz() {
        var ink = renk('ink', '#e6ebf2'), acc = renk('accent', '#8fb8de'), warn = renk('warn', '#d9bd8c');
        c.clearRect(0, 0, W, H);
        c.fillStyle = rgba('w', .03); c.fillRect(0, 0, W, H);
        c.strokeStyle = rgba('w', .05); c.lineWidth = 1;
        for (var gx = 0; gx < W; gx += 32) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, ZEMIN); c.stroke(); }
        c.fillStyle = rgba('a', .22); c.fillRect(0, ZEMIN, W, H - ZEMIN);
        c.fillStyle = acc; c.fillRect(0, ZEMIN, W, 2);
        plat.forEach(function (p) {
          c.fillStyle = p.yuksek ? rgba('a', .45) : rgba('a', .3); c.fillRect(p.x, p.y, p.w, 10);
          c.fillStyle = acc; c.fillRect(p.x, p.y, p.w, 2);
          if (p.yuksek) { c.fillStyle = ink; c.font = '600 12px system-ui'; c.textAlign = 'center'; c.fillText('★', p.x + p.w / 2, p.y - 8); }
        });
        if (!para.alindi) { c.fillStyle = warn; c.beginPath(); c.arc(para.x, para.y, para.r, 0, Math.PI * 2); c.fill(); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(para.x - 1.5, para.y - 5, 3, 10); }
        c.strokeStyle = ink; c.lineWidth = 2; c.beginPath(); c.moveTo(bayrak.x, ZEMIN); c.lineTo(bayrak.x, ZEMIN - 70); c.stroke();
        c.fillStyle = acc; c.beginPath(); c.moveTo(bayrak.x, ZEMIN - 70); c.lineTo(bayrak.x + 30, ZEMIN - 60); c.lineTo(bayrak.x, ZEMIN - 50); c.fill();
        c.fillStyle = ink; c.fillRect(o.x, o.y, o.w, o.h);
        c.fillStyle = renk('bg', '#0d1220'); c.fillRect(o.x + (o.vx < 0 ? 4 : 13), o.y + 8, 4, 4);
        if (document.activeElement !== cv) {
          c.fillStyle = rgba('b', .55); c.fillRect(0, 0, W, H);
          c.fillStyle = ink; c.font = '500 15px system-ui'; c.textAlign = 'center';
          c.fillText(L('Oynamak için tıkla', 'Click to play'), W / 2, H / 2);
        }
      }
      /* sabit 60 adım/sn fizik, ekran yenilemesinden bağımsız */
      function dongu(t) {
        raf = requestAnimationFrame(dongu);
        if (!gor) return;
        if (!son) son = t;
        var n = 0;
        while (t - son >= 1000 / 60 && n < 5) { adim(); son += 1000 / 60; n++; }
        if (n === 5) son = t;
        ciz();
      }
      var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (e) { gor = e[0].isIntersecting; son = 0; }) : null;
      if (io) io.observe(cv);
      bilgiYaz(); raf = requestAnimationFrame(dongu);
      FE.labs['oyun-unity'].durum = function () { return { o: o, para: para, fizik: fizik, adim: adim, tus: tus }; };
      return function () { cancelAnimationFrame(raf); if (io) io.disconnect(); };
    }
  };

  /* =========================================================
     8) VERİTABANI & SQL — mini SQL motoru
     ========================================================= */
  var OGR = [
    [1, 'Ece Yılmaz', 'Samsun', 'Web', 88], [2, 'Jonas Weber', 'Berlin', 'Bulut', 92], [3, 'Lotte de Vries', 'Amsterdam', 'Oyun', 79],
    [4, 'Kacper Nowak', 'Varşova', 'Siber', 95], [5, 'Deniz Kaya', 'Samsun', 'SQL', 71], [6, 'Lena Schmidt', 'Berlin', 'YZ', 97],
    [7, 'Mert Aydın', 'Berlin', 'Web', 64], [8, 'Zofia Kowalska', 'Varşova', 'Python', 86], [9, 'Sem Bakker', 'Amsterdam', 'UI/UX', 90],
    [10, 'Elif Demir', 'Samsun', 'Flutter', 83], [11, 'Paul Müller', 'Berlin', 'Python', 76], [12, 'Ayşe Şahin', 'Samsun', 'YZ', 99]
  ];
  var SUTUN = ['id', 'ad', 'sehir', 'kurs', 'puan'];
  /* SELECT <liste> FROM ogrenciler [WHERE …] [ORDER BY …] [LIMIT n] */
  FE.miniSQL = function (sorgu, L) {
    var q = sorgu.trim().replace(/;\s*$/, '').replace(/\s+/g, ' ');
    var m = /^select (.+?) from (\w+)(?: where (.+?))?(?: order by (\w+)(?: (asc|desc))?)?(?: limit (\d+))?$/i.exec(q);
    if (!m) {
      if (!/^select\b/i.test(q)) throw new Error(L('Sorgu SELECT ile başlamalı.', 'The query must start with SELECT.'));
      if (!/\bfrom\b/i.test(q)) throw new Error(L('FROM eksik: SELECT … FROM ogrenciler', 'FROM is missing: SELECT … FROM ogrenciler'));
      throw new Error(L('Sorgu çözümlenemedi. Sıra: SELECT … FROM … WHERE … ORDER BY … LIMIT …', 'Could not parse the query. Order: SELECT … FROM … WHERE … ORDER BY … LIMIT …'));
    }
    if (m[2].toLowerCase() !== 'ogrenciler') throw new Error(L('"' + m[2] + '" adında bir tablo yok. Tablo: ogrenciler', 'There is no table named "' + m[2] + '". Table: ogrenciler'));
    function sutun(ad) {
      var a = ad.toLowerCase(); if (a === 'şehir') a = 'sehir';
      var i = SUTUN.indexOf(a); if (i < 0) throw new Error(L('Bilinmeyen sütun: ', 'Unknown column: ') + ad + ' (' + SUTUN.join(', ') + ')');
      return i;
    }
    var satir = OGR.slice();
    if (m[3]) {
      var parca = [], kalan = m[3], re = /^\s*(\w+)\s*(>=|<=|!=|<>|=|>|<|like)\s*('(?:[^']*)'|-?\d+(?:\.\d+)?)\s*(?:(and|or)\b|$)/i, x;
      while (kalan.trim()) {
        x = re.exec(kalan);
        if (!x) throw new Error(L('WHERE koşulu anlaşılamadı. Örnek: sehir = \'Berlin\' AND puan > 80', 'Could not read the WHERE condition. Example: sehir = \'Berlin\' AND puan > 80'));
        parca.push({ s: sutun(x[1]), op: x[2].toLowerCase(), v: x[3].charAt(0) === "'" ? x[3].slice(1, -1) : parseFloat(x[3]), bag: (x[4] || '').toLowerCase() });
        kalan = kalan.slice(x[0].length);
        if (!x[4] && kalan.trim()) throw new Error(L('Koşullar AND ya da OR ile bağlanmalı.', 'Conditions must be joined with AND or OR.'));
      }
      function tut(r, k) {
        var a = r[k.s], b = k.v;
        if (typeof a === 'string') { a = a.toLocaleLowerCase('tr'); b = String(b).toLocaleLowerCase('tr'); }
        switch (k.op) {
          case '=': return a === b; case '!=': case '<>': return a !== b;
          case '>': return a > b; case '<': return a < b; case '>=': return a >= b; case '<=': return a <= b;
          case 'like': return new RegExp('^' + String(b).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$', 'i').test(String(a));
        }
      }
      /* AND, OR'dan önce gelir: koşulları OR gruplarına böl */
      var gruplar = [[]];
      parca.forEach(function (k, i) { gruplar[gruplar.length - 1].push(k); if (k.bag === 'or' && i < parca.length - 1) gruplar.push([]); });
      satir = satir.filter(function (r) { return gruplar.some(function (g) { return g.every(function (k) { return tut(r, k); }); }); });
    }
    if (m[4]) { var si = sutun(m[4]), yon = (m[5] || 'asc').toLowerCase() === 'desc' ? -1 : 1; satir.sort(function (a, b) { return (a[si] > b[si] ? 1 : a[si] < b[si] ? -1 : 0) * yon; }); }
    var liste = m[1].trim(), agg = /^(count|sum|avg|min|max)\((\*|\w+)\)(?: as (\w+))?$/i.exec(liste);
    if (agg) {
      var f = agg[1].toLowerCase(), deg;
      if (f === 'count') deg = satir.length;
      else {
        if (agg[2] === '*') throw new Error(L(f.toUpperCase() + '(*) yerine bir sütun ver: ' + f.toUpperCase() + '(puan)', 'Use a column instead of *: ' + f.toUpperCase() + '(puan)'));
        var ci = sutun(agg[2]), say = satir.map(function (r) { return r[ci]; });
        if (typeof OGR[0][ci] !== 'number') throw new Error(L('Bu fonksiyon yalnızca sayısal sütunlarla çalışır.', 'This function only works with numeric columns.'));
        deg = !say.length ? null : f === 'sum' ? say.reduce(function (a, b) { return a + b; }, 0) : f === 'avg' ? Math.round(say.reduce(function (a, b) { return a + b; }, 0) / say.length * 10) / 10 : Math[f].apply(null, say);
      }
      return { basliklar: [agg[3] || agg[1].toUpperCase() + '(' + agg[2] + ')'], satirlar: [[deg]], agg: f, idler: null };
    }
    if (m[6]) satir = satir.slice(0, parseInt(m[6], 10));
    var idx = liste === '*' ? SUTUN.map(function (_, i) { return i; }) : liste.split(',').map(function (s) { return sutun(s.trim()); });
    return { basliklar: idx.map(function (i) { return SUTUN[i]; }), satirlar: satir.map(function (r) { return idx.map(function (i) { return r[i]; }); }), idler: satir.map(function (r) { return r[0]; }) };
  };
  FE.labs['veritabani-sql'] = {
    ad: ['SQL konsolu', 'SQL console'],
    ozet: ['ogrenciler tablosuna gerçek SQL sorguları yaz. Ctrl + Enter ile de çalıştırabilirsin.', 'Write real SQL queries against the ogrenciler table. You can also run them with Ctrl + Enter.'],
    gorevler: [
      ['Berlin\'deki öğrencilerin tümünü listele', 'List all students in Berlin'],
      ['Puanı en yüksek 3 öğrenciyi büyükten küçüğe getir', 'Fetch the 3 highest-scoring students, highest first'],
      ['Tablodaki toplam öğrenci sayısını hesapla', 'Count the total number of students in the table']
    ],
    ipucu: [
      ['SELECT * FROM ogrenciler WHERE sehir = \'Berlin\';', 'SELECT * FROM ogrenciler WHERE sehir = \'Berlin\';'],
      ['SELECT ad, puan FROM ogrenciler ORDER BY puan DESC LIMIT 3;', 'SELECT ad, puan FROM ogrenciler ORDER BY puan DESC LIMIT 3;'],
      ['SELECT COUNT(*) FROM ogrenciler;', 'SELECT COUNT(*) FROM ogrenciler;']
    ],
    kur: function (alan, bitir) {
      alan.innerHTML = '<div class="lab-sql">' +
        '<div class="ls-sema"><b translate="no">ogrenciler</b>' + SUTUN.map(function (s) { return '<code translate="no">' + s + '</code>'; }).join('') + '</div>' +
        '<div class="lab-pane"><div class="lab-bar"><i></i><i></i><i></i><span>sorgu.sql</span></div>' +
          '<textarea class="lab-code ls-girdi" rows="4" spellcheck="false" autocapitalize="off" aria-label="' + L('SQL sorgusu', 'SQL query') + '">SELECT * FROM ogrenciler;</textarea></div>' +
        '<div class="ls-btns"><button type="button" class="btn btn-primary lab-run" data-calistir>▶ ' + L('Çalıştır', 'Run') + '</button>' +
          '<span class="ls-not">Ctrl + Enter</span></div>' +
        '<div class="ls-sonuc" aria-live="polite"></div></div>';
      var ta = $('.ls-girdi', alan), son = $('.ls-sonuc', alan);
      function sirala(l) { return l.slice().sort(function (a, b) { return a - b; }).join(','); }
      var berlin = sirala(OGR.filter(function (r) { return r[2] === 'Berlin'; }).map(function (r) { return r[0]; }));
      var ilk3 = OGR.slice().sort(function (a, b) { return b[4] - a[4]; }).slice(0, 3).map(function (r) { return r[0]; }).join(',');
      function calistir() {
        var r;
        try { r = FE.miniSQL(ta.value, L); }
        catch (e) { son.innerHTML = '<p class="lab-err">✗ ' + esc(e.message) + '</p>'; return; }
        son.innerHTML = '<div class="lab-table-wrap"><table class="lab-table"><thead><tr>' + r.basliklar.map(function (b) { return '<th translate="no">' + esc(b) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          (r.satirlar.length ? r.satirlar.map(function (s) { return '<tr>' + s.map(function (h) { return '<td translate="no">' + esc(h === null ? 'NULL' : h) + '</td>'; }).join('') + '</tr>'; }).join('') :
            '<tr><td colspan="' + r.basliklar.length + '">' + L('Sonuç yok', 'No rows') + '</td></tr>') +
          '</tbody></table></div><p class="ls-say">' + r.satirlar.length + L(' satır', ' row(s)') + '</p>';
        if (r.idler && sirala(r.idler) === berlin) bitir(0);
        if (r.idler && r.idler.join(',') === ilk3) bitir(1);
        if (r.agg === 'count' && r.satirlar[0][0] === OGR.length) bitir(2);
      }
      $('[data-calistir]', alan).addEventListener('click', calistir);
      ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); calistir(); } });
      calistir();
      return function () {};
    }
  };

  /* =========================================================
     9) UI/UX — kontrast denetleyici ve dokunma hedefi
     ========================================================= */
  function lum(hex) {
    var h = hex.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&');
    return [0, 2, 4].map(function (i) { var v = parseInt(h.substr(i, 2), 16) / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); })
      .reduce(function (a, v, i) { return a + v * [.2126, .7152, .0722][i]; }, 0);
  }
  FE.kontrast = function (a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  FE.labs['ui-ux'] = {
    ad: ['Kontrast ve dokunma hedefi denetleyici', 'Contrast and touch-target checker'],
    ozet: ['Kart renklerini ve buton yüksekliğini ayarla; WCAG oranları canlı ölçülür.', 'Adjust the card colours and button height; WCAG ratios are measured live.'],
    gorevler: [
      ['Buton yazısı ile zemini arasında en az 4.5:1 kontrast sağla (AA)', 'Reach at least 4.5:1 contrast between button text and its fill (AA)'],
      ['Başlık ile kart zemini arasında en az 7:1 kontrast sağla (AAA)', 'Reach at least 7:1 contrast between the heading and card background (AAA)'],
      ['Butonun dokunma hedefini en az 44 px yap', 'Make the button\'s touch target at least 44 px']
    ],
    ipucu: [
      ['Buton zeminini koyulaştır (ör. #1d4f80) ya da yazıyı beyazdan koyuya çevir.', 'Darken the button fill (e.g. #1d4f80) or switch the text from white to a dark colour.'],
      ['Başlığı çok koyu bir renk yap (ör. #1d2a40).', 'Make the heading a very dark colour (e.g. #1d2a40).'],
      ['Yükseklik sürgüsünü 44 veya üstüne getir.', 'Move the height slider to 44 or above.']
    ],
    kur: function (alan, bitir) {
      var d = { zemin: '#f4f1ea', baslik: '#b9b2a2', btnZemin: '#9cc3e6', btnYazi: '#ffffff', boy: 32 };
      function alanRenk(k, ad) {
        return '<label class="lu-renk"><input type="color" data-r="' + k + '" value="' + d[k] + '"><span>' + ad + '</span><code data-hex="' + k + '" translate="no">' + d[k] + '</code></label>';
      }
      alan.innerHTML = '<div class="lab-ux">' +
        '<div class="lu-ctrl">' +
          alanRenk('zemin', L('Kart zemini', 'Card background')) + alanRenk('baslik', L('Başlık rengi', 'Heading colour')) +
          alanRenk('btnZemin', L('Buton zemini', 'Button fill')) + alanRenk('btnYazi', L('Buton yazısı', 'Button text')) +
          '<label class="lab-range"><span>' + L('Buton yüksekliği', 'Button height') + ' <output data-o="boy">32 px</output></span><input type="range" min="24" max="64" step="1" value="32" data-boy></label>' +
        '</div>' +
        '<div class="lu-sag">' +
          '<div class="lu-kart"><span class="lu-ust">' + L('Duyuru', 'Announcement') + '</span><h3>' + L('Bahar kayıtları başladı', 'Spring enrolment is open') + '</h3>' +
            '<p>' + L('Yerini ayırtmak için hemen kaydol.', 'Sign up now to reserve your place.') + '</p><button type="button" tabindex="-1">' + L('Kaydol', 'Sign up') + '</button></div>' +
          '<ul class="lu-olcum" aria-live="polite"></ul>' +
        '</div></div>';
      function rozet(oran, esik, ad) { return '<span class="lu-rozet ' + (oran >= esik ? 'gec' : 'kal') + '">' + ad + (oran >= esik ? ' ✓' : ' ✗') + '</span>'; }
      function guncelle() {
        var kart = $('.lu-kart', alan), btn = $('button', kart);
        kart.style.background = d.zemin; $('h3', kart).style.color = d.baslik;
        btn.style.background = d.btnZemin; btn.style.color = d.btnYazi; btn.style.height = d.boy + 'px';
        Object.keys(d).forEach(function (k) { var h = $('[data-hex="' + k + '"]', alan); if (h) h.textContent = d[k]; });
        $('[data-o="boy"]', alan).textContent = d.boy + ' px';
        var bo = FE.kontrast(d.btnYazi, d.btnZemin), ho = FE.kontrast(d.baslik, d.zemin);
        $('.lu-olcum', alan).innerHTML =
          '<li><span>' + L('Buton yazısı / zemini', 'Button text / fill') + '</span><b>' + bo.toFixed(2) + ':1</b>' + rozet(bo, 4.5, 'AA') + rozet(bo, 7, 'AAA') + '</li>' +
          '<li><span>' + L('Başlık / kart zemini', 'Heading / card') + '</span><b>' + ho.toFixed(2) + ':1</b>' + rozet(ho, 4.5, 'AA') + rozet(ho, 7, 'AAA') + '</li>' +
          '<li><span>' + L('Dokunma hedefi', 'Touch target') + '</span><b>' + d.boy + ' px</b>' + rozet(d.boy, 44, '≥ 44 px') + '</li>';
        if (bo >= 4.5) bitir(0);
        if (ho >= 7) bitir(1);
        if (d.boy >= 44) bitir(2);
      }
      $$('[data-r]', alan).forEach(function (x) { x.addEventListener('input', function () { d[x.getAttribute('data-r')] = x.value; guncelle(); }); });
      $('[data-boy]', alan).addEventListener('input', function (e) { d.boy = +e.target.value; guncelle(); });
      guncelle();
      return function () {};
    }
  };
})();
