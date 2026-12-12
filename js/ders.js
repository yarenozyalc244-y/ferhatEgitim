/* =========================================================
   ŞABLON 3 — ders.js
   Ders sayfası (ders.html?kurs=<slug>[&modul=<1-6>]):
   modül listesi, ders videosu (js/video.js), ders kartları, mini quiz, bitirme modülünde
   laboratuvar ve kurs bitince sertifika töreni.
   Kurallar: modüller sırayla açılır; quizde 3 sorudan en az 2
   doğru gerekir; yanlışta doğru cevap ve açıklama gösterilir.
   İçerik js/dersler.js, laboratuvarlar js/lab.js içindedir.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE, esc = FE.esc, kok = document.getElementById('ders');
  if (!kok) return;
  function L(tr, en) { return FE.dil === 'en' ? en : tr; }
  function T(c) { return Array.isArray(c) ? (FE.dil === 'en' ? c[1] : c[0]) : c; }
  function $(s, k) { return (k || document).querySelector(s); }
  function $$(s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function karistir(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }

  var slug = FE.param('kurs'), kurs = slug && FE.kurs(slug), D = kurs && FE.dersler && FE.dersler[slug];
  var lab = kurs && FE.labs && FE.labs[slug], k = FE.hesap.aktif();
  kok.setAttribute('translate', 'no');

  /* ---------- Erişim kontrolü ---------- */
  function engel(baslik, metin, href, yazi, anim) {
    kok.innerHTML = '<section class="d-engel"><div class="container"><div class="h-empty spot">' +
      '<div class="h-empty-anim" data-lottie="' + anim + '"></div><h1>' + esc(baslik) + '</h1><p>' + esc(metin) + '</p>' +
      '<a class="btn btn-primary" href="' + href + '">' + esc(yazi) + ' <span class="arr">→</span></a></div></div></section>';
  }
  if (!kurs || !D) return engel(L('Kurs bulunamadı', 'Course not found'), L('Aradığın kurs kaldırılmış ya da bağlantı hatalı olabilir.', 'The course may have been removed or the link may be wrong.'), 'kurslar.html', L('Kurslara göz at', 'Browse courses'), 'bulunamadi');
  if (!k) return engel(L('Derse başlamak için giriş yap', 'Sign in to start the lesson'), L('Kursların ve ilerlemen hesabında saklanır.', 'Your courses and progress are kept in your account.'), 'giris.html?donus=' + encodeURIComponent('ders.html?kurs=' + slug), L('Giriş yap', 'Sign in'), 'giris-anim');
  if (!FE.hesap.sahip(slug)) return engel(L('Bu kursa kayıtlı değilsin', 'You are not enrolled in this course'), L('Derslere erişmek için önce kursu satın al.', 'Buy the course first to access its lessons.'), 'kurs-detay.html?kurs=' + slug, L('Kurs sayfasına git', 'Go to the course page'), 'bos-kutu');

  document.title = FE.t(kurs.ad) + ' · ' + L('Ders', 'Lesson') + ' | Ferhat ' + L('Eğitim Kurumları', 'Education Institutions');

  /* ---------- Durum ---------- */
  var K_KONUM = 'ferhat-ders-konum', MOD = kurs.mufredat.length, SON = MOD - 1;
  var konumlar = FE.depo.oku(K_KONUM, {}) || {};
  function ilerleme() { return FE.hesap.ilerleme(slug); }
  function acikSon() { return Math.min(ilerleme().bitti, SON); }
  function labTamam() { return !lab || FE.hesap.labDurum(slug).every(Boolean); }
  var m, a, temizle = null, quizTur = 0;
  (function () {
    var qm = parseInt(FE.param('modul'), 10), kn = konumlar[slug];
    if (qm >= 1 && qm <= MOD && qm - 1 <= acikSon()) { m = qm - 1; a = 0; }
    /* "Derse devam et": ilerlemenin vardığı modül açılır; kayıtlı adım aynı modüldeyse geri yüklenir */
    else { m = acikSon(); a = kn && kn.m === m ? kn.a || 0 : 0; }
  })();
  function adimlar(mi) {
    var l = [{ tur: 'video' }].concat(D[mi].kartlar.map(function (c, i) { return { tur: 'kart', i: i }; }));
    if (mi === SON && lab) l.push({ tur: 'lab' });
    l.push({ tur: 'quiz' });
    return l;
  }
  function tekrarMi() { return m < ilerleme().bitti; }
  /* Daha önce geçilen modüllerde video kilidi yok (eski kullanıcılar kilitlenmesin) */
  function videoTamam() { return tekrarMi() || FE.hesap.videoDurum(slug)[m]; }
  function kilitli(ad) { return ad.tur === 'quiz' && (!videoTamam() || (m === SON && !labTamam())); }
  function kilitNeden() {
    return !videoTamam() ? L('Quizin açılması için önce ders videosunu sonuna kadar izle.', 'Watch the lesson video to the end to unlock the quiz.')
      : L('Quize geçmek için laboratuvar görevlerini tamamla.', 'Complete the lab tasks to unlock the quiz.');
  }

  /* ---------- İskelet ---------- */
  var e = FE.egitmen(kurs.egitmen);
  var VID_IC = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5Z" fill="currentColor"/></svg>';
  var LAB_IC = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6L4.5 18.5A1.6 1.6 0 0 0 5.9 21h12.2a1.6 1.6 0 0 0 1.4-2.5L14 9V3"/><path d="M7.5 15h9"/></svg>';
  var KILIT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  kok.innerHTML =
    '<section class="d-top"><div class="container">' +
      '<a href="hesabim.html#kurslar" class="d-geri">← ' + L('Hesabım', 'My account') + '</a>' +
      '<div class="d-top-row">' +
        '<img class="d-top-img" src="' + FE.gorsel(slug) + '" alt="">' +
        '<div class="d-top-tx"><span class="label">' + esc(FE.t(kurs.etiket)) + ' · ' + L('Ders', 'Lesson') + '</span>' +
          '<h1>' + esc(FE.t(kurs.ad)) + '</h1><p class="d-egitmen">' + esc(FE.t(e.ad)) + '</p></div>' +
        '<div class="d-genel"><div class="d-genel-ust"><b data-yuzde></b><span data-modsay></span></div>' +
          '<div class="bar" role="progressbar" aria-label="' + L('Kurs ilerlemesi', 'Course progress') + '" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>' +
      '</div></div></section>' +
    '<div class="container d-wrap">' +
      '<nav class="d-side" aria-label="' + L('Modüller', 'Modules') + '"><ol class="d-mods"></ol></nav>' +
      '<section class="d-stage spot" aria-labelledby="dModAd">' +
        '<header class="d-stage-head"><div><span class="d-mod-no"></span><h2 class="d-mod-ad" id="dModAd"></h2></div>' +
          '<ol class="d-dots" aria-label="' + L('Adımlar', 'Steps') + '"></ol></header>' +
        '<div class="d-body"></div>' +
        '<footer class="d-nav"><button type="button" class="btn btn-ghost" data-geri>← ' + L('Geri', 'Back') + '</button>' +
          '<span class="d-adim"></span><button type="button" class="btn btn-primary" data-ileri>' + L('İleri', 'Next') + ' <span class="arr">→</span></button></footer>' +
      '</section></div>';
  var body = $('.d-body', kok), stage = $('.d-stage', kok);

  /* ---------- Modül listesi + genel ilerleme ---------- */
  function yanCiz() {
    var p = ilerleme();
    $('.d-mods', kok).innerHTML = kurs.mufredat.map(function (md, i) {
      var d = i < p.bitti ? 'bitti' : i === p.bitti ? 'acik' : 'kilit';
      var durum = d === 'bitti' ? L('tamamlandı', 'completed') : d === 'kilit' ? L('kilitli', 'locked') : L('sıradaki', 'up next');
      return '<li><button type="button" class="d-mod ' + d + (i === m ? ' aktif' : '') + '" data-m="' + i + '"' +
        (i === m ? ' aria-current="true"' : '') + (d === 'kilit' ? ' aria-disabled="true"' : '') + '>' +
        '<span class="d-mod-ic" aria-hidden="true">' + (d === 'bitti' ? '✓' : d === 'kilit' ? KILIT : (i + 1)) + '</span>' +
        '<span class="d-mod-tx"><small>' + L('Modül ', 'Module ') + (i + 1) + ' · ' + durum + '</small><b>' + esc(FE.t(md[0])) + '</b>' +
        (d === 'acik' ? '<i class="d-mod-v' + (FE.hesap.videoDurum(slug)[i] ? ' ok' : '') + '">▶ ' + (FE.hesap.videoDurum(slug)[i] ? L('video izlendi', 'video watched') : L('video izlenmedi', 'video not watched')) + '</i>' : '') +
        '</span></button></li>';
    }).join('');
    $('[data-yuzde]', kok).textContent = '%' + p.yuzde;
    if (FE.dil === 'en') $('[data-yuzde]', kok).textContent = p.yuzde + '%';
    $('[data-modsay]', kok).textContent = p.bitti + '/' + p.toplam + ' ' + L('modül', 'modules');
    var bar = $('.d-genel .bar', kok); bar.setAttribute('aria-valuenow', p.yuzde); $('i', bar).style.width = p.yuzde + '%';
  }

  /* ---------- Kod renklendirme (basit) ---------- */
  var KW = /^(function|const|let|var|return|if|else|for|in|of|async|await|try|catch|import|from|class|def|print|public|void|final|new|true|false|null|SELECT|FROM|WHERE|AND|OR|ORDER|BY|DESC|ASC|LIMIT|CREATE|TABLE|INDEX|ON|INT|REFERENCES|PRIMARY|KEY|EXPLAIN|COUNT|RUN|COPY|WORKDIR|AS|FROM|jobs|steps|resource)$/;
  function renkli(kod) {
    var re = /(\/\/[^\n]*|(?:^|[ \t])#\s[^\n]*|--\s[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]+)\b/gm, out = '', son = 0, x;
    while ((x = re.exec(kod))) {
      out += esc(kod.slice(son, x.index)); son = re.lastIndex;
      if (x[1]) out += '<span class="k-yorum">' + esc(x[1]) + '</span>';
      else if (x[2]) out += '<span class="k-yazi">' + esc(x[2]) + '</span>';
      else if (x[3]) out += '<span class="k-sayi">' + esc(x[3]) + '</span>';
      else out += KW.test(x[4]) ? '<span class="k-kelime">' + esc(x[4]) + '</span>' : esc(x[4]);
    }
    return out + esc(kod.slice(son));
  }

  /* ---------- Adım içerikleri ---------- */
  function kartHTML(c, i) {
    return '<article class="d-kart">' +
      '<span class="d-kicker">' + L('Ders ', 'Lesson ') + (i + 1) + ' / ' + D[m].kartlar.length + '</span>' +
      '<h3 tabindex="-1">' + esc(T(c.b)) + '</h3><p class="d-metin">' + esc(T(c.m)) + '</p>' +
      (c.kod ? '<div class="d-kod"><button type="button" class="d-kopya" data-kopya>' + L('Kopyala', 'Copy') + '</button><pre><code>' + renkli(c.kod) + '</code></pre></div>' : '') +
      (c.ip ? '<p class="d-ipucu"><b>' + L('İpucu', 'Tip') + '</b> ' + esc(T(c.ip)) + '</p>' : '') +
    '</article>';
  }

  function videoCiz() {
    body.innerHTML = '<section class="d-video">' +
      '<div class="d-video-head"><h3 tabindex="-1">' + L('Ders videosu', 'Lesson video') + '</h3><span class="d-video-bilgi"></span></div>' +
      '<div class="d-video-kutu"></div><div class="d-video-durum"></div></section>';
    var durumEl = $('.d-video-durum', body), sonOran = 0;
    function durum(oran) {
      if (oran != null) sonOran = oran;
      if (videoTamam()) {
        var once = tekrarMi() && !FE.hesap.videoDurum(slug)[m];
        durumEl.className = 'd-video-durum ok';
        durumEl.innerHTML = '<span class="lab-ok">✓ ' + (once ? L('Bu modülü daha önce tamamladın; videoyu dilediğin gibi izleyebilirsin.', 'You completed this module before; watch the video as you like.')
          : L('Videoyu izledin, quiz açıldı.', 'You watched the video; the quiz is unlocked.')) + '</span>' +
          '<button type="button" class="btn btn-primary" data-notlar>' + L('Ders notlarına geç', 'Go to the lesson notes') + ' <span class="arr">→</span></button>';
      } else {
        var y = Math.round(sonOran * 100);
        durumEl.className = 'd-video-durum';
        durumEl.innerHTML = '<p>' + L('Quizin açılması için videoyu sonuna kadar izle. İleri sarılan kısımlar sayılmaz.', 'Watch the video to the end to unlock the quiz. Skipped parts do not count.') + '</p>' +
          '<div class="d-video-oran"><div class="bar"><i style="width:' + y + '%"></i></div><b>' + L('İzlenen: ', 'Watched: ') + (FE.dil === 'en' ? y + '%' : '%' + y) + '</b></div>';
      }
    }
    durumEl.addEventListener('click', function (ev) { if (ev.target.closest('[data-notlar]')) git(m, 1, true); });
    temizle = FE.dersVideo($('.d-video-kutu', body), {
      slug: slug, mi: m, kurs: kurs, D: D[m], egitmen: e, renk: renkli, izlendiMi: videoTamam(),
      ilerleme: function (oran) { if (!videoTamam()) durum(oran); else sonOran = oran; },
      izlendi: function () {
        var yeni = !videoTamam();
        FE.hesap.videoIzlendi(slug, m);
        if (yeni) FE.toast(L('Video tamamlandı, quiz açıldı!', 'Video complete, the quiz is unlocked!'));
        durum(1); yanCiz(); noktaCiz(); navCiz();
      },
      sonra: function () { git(m, 1, true); }
    });
    var api = $('.dv', body) && $('.dv', body).__video;
    if (api && api.toplam) {
      var dk = Math.max(1, Math.round(api.toplam / 60));
      $('.d-video-bilgi', body).textContent = L('Yaklaşık ' + dk + ' dk · seslendirmeli · altyazılı', 'About ' + dk + ' min · narrated · subtitled');
    } else $('.d-video-bilgi', body).textContent = L('Ders videosu', 'Lesson video');
    durum();
  }

  function labCiz() {
    var durum = FE.hesap.labDurum(slug);
    body.innerHTML = '<section class="d-lab">' +
      '<div class="d-lab-head"><span class="d-kicker">' + L('Laboratuvar', 'Lab') + '</span><h3 tabindex="-1">' + esc(T(lab.ad)) + '</h3><p>' + esc(T(lab.ozet)) + '</p></div>' +
      '<ol class="d-gorevler">' + lab.gorevler.map(function (g, i) {
        return '<li data-g="' + i + '"' + (durum[i] ? ' class="ok"' : '') + '><span class="d-g-ic" aria-hidden="true"></span><span>' + esc(T(g)) + '</span>' +
          '<span class="sr-only" data-g-sr>' + (durum[i] ? L(' (tamamlandı)', ' (done)') : L(' (yapılacak)', ' (to do)')) + '</span></li>';
      }).join('') + '</ol>' +
      '<div class="d-lab-alan"></div>' +
      '<div class="d-lab-foot"><button type="button" class="btn btn-ghost lab-mini" data-ipucu>' + L('İpucu', 'Hint') + '</button>' +
        '<button type="button" class="btn btn-ghost lab-mini" data-sifirla>↺ ' + L('Sıfırla', 'Reset') + '</button>' +
        '<p class="d-lab-ipucu" aria-live="polite"></p></div>' +
      '<div class="d-lab-tamam"' + (durum.every(Boolean) ? '' : ' hidden') + '><span class="lab-ok">✓ ' + L('Laboratuvar tamamlandı!', 'Lab complete!') + '</span>' +
        '<button type="button" class="btn btn-primary" data-quize>' + L('Quize geç', 'Go to the quiz') + ' <span class="arr">→</span></button></div>' +
      '<p class="sr-only" data-lab-live aria-live="polite"></p>' +
    '</section>';
    var alan = $('.d-lab-alan', body);
    function bitir(i) {
      var d = FE.hesap.labDurum(slug);
      if (d[i]) return;
      d = FE.hesap.labGorev(slug, i) || d;
      var li = $('[data-g="' + i + '"]', body);
      if (li) { li.classList.add('ok', 'yeni'); $('[data-g-sr]', li).textContent = L(' (tamamlandı)', ' (done)'); }
      var mesaj = L('Görev tamamlandı: ', 'Task complete: ') + T(lab.gorevler[i]);
      $('[data-lab-live]', body).textContent = mesaj;
      FE.toast(mesaj);
      if (d.every(Boolean)) {
        $('.d-lab-tamam', body).hidden = false;
        navCiz(); noktaCiz();
      }
    }
    temizle = lab.kur(alan, bitir);
    $('[data-ipucu]', body).addEventListener('click', function () {
      var d = FE.hesap.labDurum(slug), i = d.indexOf(false); if (i < 0) i = d.length - 1;
      $('.d-lab-ipucu', body).innerHTML = '<b>' + (i + 1) + '.</b> ' + esc(T(lab.ipucu[i]));
    });
    $('[data-sifirla]', body).addEventListener('click', function () {
      if (temizle) temizle();
      alan.innerHTML = ''; temizle = lab.kur(alan, bitir);
      $('.d-lab-ipucu', body).textContent = '';
    });
    $('[data-quize]', body).addEventListener('click', function () {
      if (kilitli({ tur: 'quiz' })) return FE.toast(kilitNeden());
      git(m, adimlar(m).length - 1, true);
    });
  }

  function quizCiz() {
    var q = D[m].quiz, sira = quizTur ? karistir(q.map(function (_, i) { return i; })) : q.map(function (_, i) { return i; });
    var tekrar = tekrarMi();
    body.innerHTML = '<form class="d-quiz" novalidate>' +
      '<div class="d-quiz-head"><span class="d-kicker">' + L('Mini quiz', 'Mini quiz') + (tekrar ? ' · ' + L('tekrar', 'review') : '') + '</span>' +
        '<h3 tabindex="-1">' + L('Öğrendiklerini sına', 'Test what you learned') + '</h3>' +
        '<p>' + L('Modülü tamamlamak için 3 sorudan en az 2\'sini doğru yanıtla.', 'Answer at least 2 of the 3 questions correctly to complete the module.') + '</p></div>' +
      sira.map(function (qi, n) {
        var s = q[qi], sec = karistir(s.c.map(function (_, i) { return i; }));
        return '<fieldset class="dq" data-q="' + qi + '"><legend><span class="dq-no">' + (n + 1) + '</span><span>' + esc(T(s.s)) + '</span></legend><div class="dq-ops">' +
          sec.map(function (ci, pos) {
            return '<label class="dq-op" data-c="' + ci + '"><input type="radio" name="q' + qi + '" value="' + ci + '">' +
              '<span class="dq-harf" aria-hidden="true">' + 'ABCD'.charAt(pos) + '</span><span class="dq-tx">' + esc(T(s.c[ci])) + '</span></label>';
          }).join('') + '</div><p class="dq-ac" hidden></p></fieldset>';
      }).join('') +
      '<div class="dq-foot"><p class="dq-uyari" aria-live="assertive"></p><button type="submit" class="btn btn-primary" data-kontrol>' + L('Kontrol et', 'Check answers') + '</button></div>' +
      '<div class="dq-sonuc" aria-live="polite"></div></form>';
    var form = $('form', body);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var cevap = sira.map(function (qi) { var x = $('input[name="q' + qi + '"]:checked', form); return x ? +x.value : null; });
      var bos = cevap.indexOf(null);
      if (bos > -1) {
        $('.dq-uyari', form).textContent = L('Lütfen tüm soruları yanıtla.', 'Please answer every question.');
        $('input[name="q' + sira[bos] + '"]', form).focus();
        return;
      }
      $('.dq-uyari', form).textContent = '';
      var dogru = 0;
      sira.forEach(function (qi, n) {
        var s = q[qi], fs = $('[data-q="' + qi + '"]', form), ok = cevap[n] === s.d;
        if (ok) dogru++;
        fs.classList.add(ok ? 'dogru' : 'yanlis');
        $('[data-c="' + s.d + '"]', fs).classList.add('dq-dogru');
        if (!ok) $('[data-c="' + cevap[n] + '"]', fs).classList.add('dq-yanlis');
        $$('input', fs).forEach(function (x) { x.disabled = true; });
        var ac = $('.dq-ac', fs); ac.hidden = false;
        ac.innerHTML = (ok ? '<b>✓ ' + L('Doğru.', 'Correct.') + '</b> ' : '<b>✗ ' + L('Doğru cevap: ', 'Correct answer: ') + esc(T(s.c[s.d])) + '.</b> ') + esc(T(s.a));
      });
      $('[data-kontrol]', form).hidden = true;
      sonucGoster(dogru, tekrar);
    });
  }

  function sonucGoster(dogru, tekrar) {
    var gecti = dogru >= 2, son = $('.dq-sonuc', body), r = null;
    if (gecti && !tekrar) { r = FE.hesap.ilerlet(slug); yanCiz(); noktaCiz(); }
    var bitti = ilerleme().yuzde === 100, cevre = 2 * Math.PI * 26;
    var halka = '<svg class="dq-halka ' + (gecti ? 'gec' : 'kal') + '" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26"/>' +
      '<circle class="dq-dolu" cx="32" cy="32" r="26" style="stroke-dasharray:' + (cevre * dogru / 3) + ' ' + cevre + '"/><text x="32" y="37" text-anchor="middle">' + dogru + '/3</text></svg>';
    var baslik, metin, btn = '';
    if (!gecti) {
      baslik = L('Biraz daha çalışalım', 'Let\'s practise a bit more');
      metin = L('Geçmek için en az 2 doğru gerekiyor. Açıklamaları oku ve tekrar dene; sorular karışık sırayla gelecek.', 'You need at least 2 correct answers. Read the explanations and try again; the questions will be shuffled.');
      btn = '<button type="button" class="btn btn-primary" data-tekrar>↺ ' + L('Tekrar dene', 'Try again') + '</button>';
    } else if (r && r.yuzde === 100) {
      baslik = L('Kurs tamamlandı!', 'Course complete!');
      metin = L('Son modülü de geçtin. Sertifikan hazırlanıyor…', 'You passed the final module too. Your certificate is being prepared…');
      btn = '<button type="button" class="btn btn-primary" data-toren>' + L('Sertifikamı gör', 'See my certificate') + '</button>';
    } else {
      baslik = tekrar ? L('Tekrar tamamlandı', 'Review complete') : L('Modül tamamlandı!', 'Module complete!');
      metin = tekrar ? L('İlerlemen zaten kayıtlıydı; bilgini tazeledin.', 'Your progress was already saved; you refreshed your knowledge.')
        : L('Harika! Sıradaki modülün kilidi açıldı.', 'Great! The next module is now unlocked.');
      if (m < SON) btn = '<button type="button" class="btn btn-primary" data-sonraki>' + L('Sonraki modül', 'Next module') + ' <span class="arr">→</span></button>';
      else if (bitti) btn = '<button type="button" class="btn btn-primary" data-sertifika>' + L('Sertifikamı aç', 'Open my certificate') + '</button>';
      btn += '<button type="button" class="btn btn-ghost" data-tekrar>↺ ' + L('Quizi tekrar çöz', 'Retake the quiz') + '</button>';
    }
    son.innerHTML = '<div class="dq-kutu ' + (gecti ? 'gec' : 'kal') + '">' +
      (gecti ? '<div class="dq-anim" data-lottie="onay-rozeti" aria-hidden="true"></div>' : halka) +
      '<div class="dq-tx">' + (gecti ? halka : '') + '<h4>' + baslik + '</h4><p>' + metin + '</p><div class="dq-btns">' + btn + '</div></div></div>';
    son.scrollIntoView({ behavior: FE.azHareket() ? 'auto' : 'smooth', block: 'nearest' });
    var t = $('[data-tekrar]', son), s = $('[data-sonraki]', son), tr = $('[data-toren]', son), sf = $('[data-sertifika]', son);
    if (t) t.addEventListener('click', function () { quizTur++; quizCiz(); odakla(); });
    if (s) s.addEventListener('click', function () { git(m + 1, 0, true); });
    if (tr) tr.addEventListener('click', toren);
    if (sf) sf.addEventListener('click', function () { var c = sertifikam(); if (c) FE.sertifikaGoster(c); });
    if (r && r.yuzde === 100) setTimeout(toren, FE.azHareket() ? 200 : 1100);
  }

  function sertifikam() { return FE.hesap.sertifikalar().filter(function (x) { return x.kurs === slug; })[0]; }

  /* ---------- Sertifika töreni ---------- */
  function toren() {
    var s = sertifikam(); if (!s || $('.toren')) return;
    var once = document.activeElement, html = document.documentElement;
    if (FE.kutla) FE.kutla();
    var t = document.createElement('div');
    t.className = 'toren'; t.setAttribute('role', 'dialog'); t.setAttribute('aria-modal', 'true'); t.setAttribute('aria-labelledby', 'torenBaslik');
    t.innerHTML = '<div class="toren-ic">' +
      '<button type="button" class="toren-kapat" data-t="kapat" aria-label="' + L('Kapat', 'Close') + '">×</button>' +
      '<span class="label">' + L('Kurs tamamlandı', 'Course completed') + '</span>' +
      '<h2 id="torenBaslik" translate="no">' + L('Tebrikler, ', 'Congratulations, ') + esc(s.ad.split(' ')[0]) + '!</h2>' +
      '<p translate="no">' + esc(FE.t(kurs.ad)) + L(' kursunun 6 modülünü ve laboratuvarını bitirdin. İşte sertifikan.', ': you finished all 6 modules and the lab. Here is your certificate.') + '</p>' +
      '<div class="cert-stage toren-sahne">' + FE.sertifikaKart(s) + '</div>' +
      '<div class="toren-act" translate="no">' +
        '<button type="button" class="btn btn-primary" data-t="ac">' + L('Sertifikamı aç', 'Open my certificate') + '</button>' +
        '<a class="btn btn-ghost" href="' + FE.sertifikaLink(s.no) + '">' + L('Doğrula', 'Verify') + '</a>' +
        '<a class="btn btn-ghost" href="hesabim.html#sertifikalar">' + L('Hesabım\'a dön', 'Back to my account') + '</a>' +
      '</div></div>';
    document.body.appendChild(t);
    html.classList.add('search-open');
    FE.sertifikaCanlandir($('.toren-sahne', t));
    requestAnimationFrame(function () { t.classList.add('show'); });
    setTimeout(function () { t.classList.add('show'); }, 60);
    $('[data-t="ac"]', t).focus({ preventScroll: true });
    function kapat(sonra) {
      t.classList.remove('show'); html.classList.remove('search-open');
      document.removeEventListener('keydown', tus);
      setTimeout(function () { t.remove(); if (sonra) sonra(); else if (once && once.focus) once.focus(); }, FE.azHareket() ? 0 : 350);
    }
    function tus(ev) {
      if (ev.key === 'Escape') kapat();
      if (ev.key === 'Tab') {
        var f = $$('button, a[href], .cert-card', t), i = f.indexOf(document.activeElement);
        if (ev.shiftKey && i <= 0) { ev.preventDefault(); f[f.length - 1].focus(); }
        else if (!ev.shiftKey && i === f.length - 1) { ev.preventDefault(); f[0].focus(); }
      }
    }
    document.addEventListener('keydown', tus);
    t.addEventListener('click', function (ev) {
      if (ev.target === t) return kapat();
      var b = ev.target.closest('[data-t]'); if (!b) return;
      if (b.getAttribute('data-t') === 'kapat') kapat();
      else kapat(function () { FE.sertifikaGoster(s); });
    });
  }

  /* ---------- Sahne çizimi ---------- */
  function adAd(ad) {
    if (ad.tur === 'kart') return T(D[m].kartlar[ad.i].b);
    if (ad.tur === 'video') return L('Ders videosu', 'Lesson video');
    return ad.tur === 'lab' ? L('Laboratuvar', 'Lab') : L('Mini quiz', 'Mini quiz');
  }
  function noktaCiz() {
    var l = adimlar(m);
    $('.d-dots', kok).innerHTML = l.map(function (ad, i) {
      var ic = ad.tur === 'kart' ? (ad.i + 1) : ad.tur === 'lab' ? LAB_IC : ad.tur === 'video' ? VID_IC : '?';
      return '<li><button type="button" class="d-dot d-' + ad.tur + (i === a ? ' aktif' : '') + (i < a ? ' gecti' : '') + '" data-a="' + i + '"' +
        (i === a ? ' aria-current="step"' : '') + (kilitli(ad) ? ' disabled' : '') +
        ' aria-label="' + esc(L('Adım ', 'Step ') + (i + 1) + ': ' + adAd(ad)) + '" title="' + esc(adAd(ad)) + '">' + ic + '</button></li>';
    }).join('');
  }
  function navCiz() {
    var l = adimlar(m), sonAdim = a === l.length - 1, ileri = $('[data-ileri]', kok);
    $('[data-geri]', kok).disabled = a === 0;
    ileri.hidden = sonAdim;
    var kil = !sonAdim && kilitli(l[a + 1]);
    ileri.disabled = kil;
    ileri.title = kil ? kilitNeden() : '';
    var kq = kilitli({ tur: 'quiz' });
    $('.d-adim', kok).textContent = (a + 1) + ' / ' + l.length + (kq && a < l.length - 1 ? ' · ' + (!videoTamam() ? L('quiz kilitli · önce videoyu izle', 'quiz locked · watch the video first') : L('quiz kilitli · önce laboratuvarı bitir', 'quiz locked · finish the lab first')) : '');
  }
  function odakla() {
    var h = $('h3[tabindex]', body); if (h) h.focus({ preventScroll: true });
    var r = stage.getBoundingClientRect();
    if (r.top < 70 || r.top > innerHeight * .6) scrollTo({ top: r.top + scrollY - 96, behavior: FE.azHareket() ? 'auto' : 'smooth' });
  }
  function ciz(odak) {
    if (temizle) { temizle(); temizle = null; }
    var l = adimlar(m); a = Math.max(0, Math.min(a, l.length - 1));
    if (kilitli(l[a])) a = l.length - 2;
    $('.d-mod-no', kok).textContent = L('Modül ', 'Module ') + (m + 1) + ' / ' + MOD + (tekrarMi() ? ' · ' + L('tamamlandı', 'completed') : '');
    $('.d-mod-ad', kok).textContent = FE.t(kurs.mufredat[m][0]);
    var ad = l[a];
    if (ad.tur === 'kart') body.innerHTML = kartHTML(D[m].kartlar[ad.i], ad.i);
    else if (ad.tur === 'video') videoCiz();
    else if (ad.tur === 'lab') labCiz();
    else quizCiz();
    stage.className = 'd-stage spot tur-' + ad.tur;
    yanCiz(); noktaCiz(); navCiz();
    konumlar[slug] = { m: m, a: a }; FE.depo.yaz(K_KONUM, konumlar);
    if (odak) odakla();
  }
  function git(mi, ai, odak) {
    if (mi < 0 || mi > acikSon()) return FE.toast(L('Önce önceki modülü bitir.', 'Finish the previous module first.'));
    if (mi !== m) quizTur = 0;
    m = mi; a = ai; ciz(odak);
  }

  /* ---------- Olaylar ---------- */
  $('.d-mods', kok).addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-m]'); if (!b) return;
    git(+b.getAttribute('data-m'), 0, true);
  });
  $('.d-dots', kok).addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-a]'); if (!b || b.disabled) return;
    git(m, +b.getAttribute('data-a'), true);
  });
  $('[data-geri]', kok).addEventListener('click', function () { if (a > 0) git(m, a - 1, true); });
  $('[data-ileri]', kok).addEventListener('click', ileriGit);
  function ileriGit() {
    var l = adimlar(m);
    if (a >= l.length - 1) return;
    if (kilitli(l[a + 1])) return FE.toast(kilitNeden());
    git(m, a + 1, true);
  }
  body.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-kopya]'); if (!b) return;
    var kod = $('code', b.parentNode).textContent;
    var tamam = function () { b.textContent = L('Kopyalandı ✓', 'Copied ✓'); setTimeout(function () { b.textContent = L('Kopyala', 'Copy'); }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(kod).then(tamam, function () { FE.toast(L('Kopyalanamadı.', 'Could not copy.')); });
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
    var t = ev.target;
    if (t.closest && (t.closest('input, textarea, select, canvas, [contenteditable], .d-lab-alan, .dv, .modal, .toren, .a11y-panel, .search-panel'))) return;
    if ($('.toren') || document.documentElement.classList.contains('search-open')) return;
    ev.preventDefault();
    if (ev.key === 'ArrowRight') ileriGit(); else if (a > 0) git(m, a - 1, true);
  });

  ciz(false);
})();
