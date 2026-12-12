/* =========================================================
   ŞABLON 3 — video.js
   Ders videoları: her modülün içeriğinden (js/dersler.js) sahne
   sahne animasyonlu, seslendirmeli (tarayıcı sesi) ve altyazılı
   bir anlatım üretir. Gerçek oynatıcı gibi: oynat/duraklat,
   sarma, hız, altyazı, tam ekran, klavye.
   İzlenme kuralı: video 1 sn'lik kovalara bölünür; yalnızca
   gerçekten oynayan saniyeler sayılır (sarma sayılmaz). Kovaların
   en az %90'ı dolup video sona erince izlendi() çağrılır.
   js/videolar.js'te o modül için MP4 tanımlıysa onu oynatır.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE = window.FE || {};
  function L(tr, en) { return FE.dil === 'en' ? en : tr; }
  function T(c) { return Array.isArray(c) ? (FE.dil === 'en' ? c[1] : c[0]) : c; }
  function $(s, k) { return k.querySelector(s); }
  function $$(s, k) { return Array.prototype.slice.call(k.querySelectorAll(s)); }
  function esc(s) { return FE.esc ? FE.esc(s) : String(s); }
  function sure(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  var K_IZLEME = 'ferhat-video-izleme', K_SES = 'ferhat-video-ses', K_CC = 'ferhat-video-cc', ORAN = 0.9;
  var HIZLAR = [1, 1.25, 1.5, 0.75];

  /* ---------- Kursa özel motifler (çizilerek gelir) ---------- */
  var P = ' pathLength="1"';
  var MOTIF = {
    'full-stack-web': '<rect x="10" y="18" width="100" height="84" rx="9"' + P + '/><path d="M10 36H110"' + P + '/><path d="M46 58 33 70l13 12M74 58l13 12-13 12M65 54 55 86"' + P + '/>',
    'python-veri-bilimi': '<path d="M16 104H106M16 104V16"' + P + '/><path d="M34 104V72M52 104V52M70 104V62M88 104V34"' + P + ' class="kalin"/><path d="M28 64 50 42l18 12 24-30"' + P + '/>',
    'yapay-zeka': '<path d="M22 30 60 22M22 30 60 60M22 60 60 22M22 60 60 98M22 90 60 60M22 90 60 98M60 22 98 60M60 60 98 60M60 98 98 60"' + P + '/><circle cx="22" cy="30" r="7"' + P + '/><circle cx="22" cy="60" r="7"' + P + '/><circle cx="22" cy="90" r="7"' + P + '/><circle cx="60" cy="22" r="7"' + P + '/><circle cx="60" cy="60" r="7"' + P + '/><circle cx="60" cy="98" r="7"' + P + '/><circle cx="98" cy="60" r="9"' + P + '/>',
    'siber-guvenlik': '<path d="M60 10 100 24v32c0 28-18 46-40 54-22-8-40-26-40-54V24Z"' + P + '/><rect x="44" y="54" width="32" height="26" rx="4"' + P + '/><path d="M50 54v-8a10 10 0 0 1 20 0v8M60 64v7"' + P + '/>',
    'bulut-devops': '<path d="M32 62a16 16 0 0 1 4-31 22 22 0 0 1 42-4 18 18 0 0 1 10 35Z"' + P + '/><rect x="20" y="76" width="22" height="22" rx="3"' + P + '/><rect x="49" y="76" width="22" height="22" rx="3"' + P + '/><rect x="78" y="76" width="22" height="22" rx="3"' + P + '/><path d="M31 76v-8M60 76v-8M89 76v-8"' + P + '/>',
    'flutter-mobil': '<rect x="34" y="8" width="52" height="104" rx="10"' + P + '/><path d="M52 98h16"' + P + '/><path d="M68 32 48 52l8 8 22-22M56 60l8 8-8 8 14 0 8-8-8-8"' + P + '/>',
    'oyun-unity': '<path d="M30 40h60c12 0 18 10 20 24l4 22c2 10-10 16-18 8L84 82H36L24 94c-8 8-20 2-18-8l4-22c2-14 8-24 20-24Z"' + P + '/><path d="M34 56v16M26 64h16"' + P + '/><circle cx="82" cy="58" r="4"' + P + '/><circle cx="92" cy="68" r="4"' + P + '/>',
    'veritabani-sql': '<ellipse cx="60" cy="22" rx="36" ry="11"' + P + '/><path d="M24 22v76c0 6 16 11 36 11s36-5 36-11V22"' + P + '/><path d="M24 48c0 6 16 11 36 11s36-5 36-11M24 74c0 6 16 11 36 11s36-5 36-11"' + P + '/>',
    'ui-ux': '<rect x="12" y="16" width="96" height="72" rx="8"' + P + '/><path d="M12 32h96M26 46h32M26 58h24"' + P + '/><rect x="66" y="44" width="30" height="30" rx="4"' + P + '/><path d="m70 112 30-30 8 8-30 30h-8Z"' + P + '/>'
  };
  function motif(slug, cls) {
    return '<svg class="' + cls + '" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (MOTIF[slug] || MOTIF['full-stack-web']) + '</svg>';
  }

  /* Sahnenin arkasındaki ağ deseni: kurs+modüle göre hep aynı çıkar */
  function zemin(tohum) {
    var s = 0; for (var i = 0; i < tohum.length; i++) s = (s * 31 + tohum.charCodeAt(i)) >>> 0;
    function r() { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }
    var n = [], out = '';
    for (i = 0; i < 16; i++) n.push([Math.round(r() * 160), Math.round(r() * 90)]);
    n.forEach(function (a, i) { n.slice(i + 1).forEach(function (b) { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 34) out += '<path d="M' + a + 'L' + b + '"/>'; }); });
    n.forEach(function (a, i) { out += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="' + (i % 5 ? 0.9 : 1.6) + '"/>'; });
    return '<svg class="dv-zemin" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g>' + out + '</g></svg>';
  }

  /* Metni cümlelere böler; çok kısa parçaları (ör. "150.528") öncekine ekler */
  function cumleler(yazi) {
    var p = yazi.match(/[^.!?…]+[.!?…]*\s*/g) || [yazi], out = [];
    p.forEach(function (c) {
      c = c.trim(); if (!c) return;
      if (out.length && (c.length < 24 || /^\d/.test(c))) out[out.length - 1] += (/^[\d,]/.test(c) ? '' : ' ') + c;
      else out.push(c);
    });
    return out;
  }
  function cue(yazi, ek) {
    var c = { yazi: yazi, sure: Math.max(2.6, yazi.length / 15) };
    for (var k in ek || {}) c[k] = ek[k];
    return c;
  }
  function ve(l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + L(' ve ', ' and ') + l[l.length - 1]; }

  /* ---------- Senaryo: modül içeriğinden sahneler ---------- */
  function senaryo(o) {
    var M = o.D, kursAd = FE.t(o.kurs.ad), modAd = FE.t(o.kurs.mufredat[o.mi][0]);
    var basliklar = M.kartlar.map(function (c) { return T(c.b); });
    var sh = [];
    sh.push({ tur: 'giris', cues: [
      cue(L('Merhaba! ', 'Hello! ') + kursAd + L(', modül ', ', module ') + (o.mi + 1) + ': ' + modAd + '.'),
      cue(L('Bu videoda ', 'In this video we will cover ') + ve(basliklar) + L(' konularını göreceğiz.', '.'), { konular: true })
    ] });
    M.kartlar.forEach(function (c, i) {
      var cs = [cue(L('Ders ', 'Lesson ') + (i + 1) + ': ' + T(c.b) + '.', { baslik: true })];
      cumleler(T(c.m)).forEach(function (y) { cs.push(cue(y, { madde: true })); });
      if (c.kod) cs.push(cue(L('Şimdi bunu kodda görelim.', 'Now let\'s see it in code.'), { kod: true, sure: Math.max(4.5, c.kod.split('\n').length * 0.7) }));
      if (c.ip) cs.push(cue(L('İpucu: ', 'Tip: ') + T(c.ip), { ip: true }));
      sh.push({ tur: 'kart', i: i, kart: c, cues: cs });
    });
    sh.push({ tur: 'ozet', cues: [cue(L('Özetleyelim.', 'Let\'s recap.'))].concat(basliklar.map(function (b, i) { return cue(b + '.', { ozet: i, sure: 2.6 }); })) });
    sh.push({ tur: 'kapanis', cues: [cue(L('Hepsi bu kadar! Şimdi ders notlarına göz at ve mini quizle kendini sına. Başarılar!', 'That\'s it! Now skim the lesson notes and test yourself with the mini quiz. Good luck!'))] });
    /* mutlak zamanlar */
    var t = 0, tum = [];
    sh.forEach(function (s, si) {
      s.t0 = t; t += 0.6;              /* sahne geçişi için kısa nefes */
      s.cues.forEach(function (c) { c.t0 = t; c.t1 = t + c.sure; c.si = si; c.rel = t - s.t0; c.n = tum.length; tum.push(c); t = c.t1; });
      t += 0.5; s.t1 = t;
    });
    return { sahneler: sh, cues: tum, toplam: t, modAd: modAd, kursAd: kursAd };
  }

  function sahneHTML(s, o, S) {
    var at = function (x) { return ' data-at="' + x.toFixed(2) + '"'; };
    if (s.tur === 'giris') {
      var e = o.egitmen || {}, k2 = s.cues[1];
      return '<div class="dv-s dv-giris">' + motif(o.slug, 'dv-motif dv-motif-buyuk on') +
        '<span class="dv-etiket"' + at(0.25) + '>' + L('Modül ', 'Module ') + (o.mi + 1) + ' / ' + o.kurs.mufredat.length + ' · ' + esc(S.kursAd) + '</span>' +
        '<h3 class="dv-baslik"' + at(0.6) + '>' + esc(S.modAd) + '</h3>' +
        (e.ad ? '<div class="dv-hoca"' + at(1.4) + '>' + (e.foto ? '<img src="' + e.foto + '" alt="">' : '<i>' + esc(e.bas || '') + '</i>') + '<span><b>' + esc(FE.t(e.ad)) + '</b><small>' + L('Eğitmen', 'Instructor') + '</small></span></div>' : '') +
        '<ol class="dv-konular">' + o.D.kartlar.map(function (c, i) { return '<li' + at(k2.rel + 0.3 + i * 0.9) + '><span>' + (i + 1) + '</span>' + esc(T(c.b)) + '</li>'; }).join('') + '</ol></div>';
    }
    if (s.tur === 'kart') {
      var c = s.kart, kod = '', ip = '', maddeler = '';
      s.cues.forEach(function (q) {
        if (q.madde) maddeler += '<li data-cue="' + q.n + '"' + at(q.rel) + '>' + esc(q.yazi) + '</li>';
        if (q.kod) kod = '<div class="dv-kod"' + at(q.rel) + ' data-yaz="' + q.rel.toFixed(2) + ',' + q.sure.toFixed(2) + '"><div class="dv-kod-bar"><i></i><i></i><i></i></div><pre><code></code></pre></div>';
        if (q.ip) ip = '<p class="dv-ip"' + at(q.rel) + '><b>' + L('İpucu', 'Tip') + '</b>' + esc(T(c.ip)) + '</p>';
      });
      return '<div class="dv-s dv-kart' + (kod ? ' dv-kodlu' : '') + '"><div class="dv-sol">' +
        '<span class="dv-etiket"' + at(0.15) + '>' + L('Ders ', 'Lesson ') + (s.i + 1) + ' / ' + o.D.kartlar.length + '</span>' +
        '<h3 class="dv-baslik"' + at(0.35) + '>' + esc(T(c.b)) + '</h3><ul class="dv-maddeler">' + maddeler + '</ul>' + ip + '</div>' +
        (kod || '<div class="dv-sag"' + at(0.5) + '>' + motif(o.slug, 'dv-motif') + '</div>') + '</div>';
    }
    if (s.tur === 'ozet') {
      return '<div class="dv-s dv-ozet"><span class="dv-etiket"' + at(0.15) + '>' + L('Özet', 'Recap') + '</span>' +
        '<h3 class="dv-baslik"' + at(0.35) + '>' + esc(S.modAd) + '</h3><ol class="dv-ozet-l">' +
        s.cues.filter(function (q) { return q.ozet != null; }).map(function (q) {
          return '<li' + at(q.rel) + '><span class="dv-tik">✓</span>' + esc(T(o.D.kartlar[q.ozet].b)) + '</li>';
        }).join('') + '</ol></div>';
    }
    return '<div class="dv-s dv-kapanis"><div class="dv-q"' + at(0.3) + '>?</div>' +
      '<h3 class="dv-baslik"' + at(0.7) + '>' + L('Sıra sende: mini quiz', 'Your turn: mini quiz') + '</h3>' +
      '<p class="dv-alt"' + at(1.2) + '>' + L('3 soru · en az 2 doğru', '3 questions · at least 2 correct') + '</p></div>';
  }

  var IC = {
    oynat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5Z" fill="currentColor"/></svg>',
    durdur: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',
    ses: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
    sessiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/></svg>',
    tam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    tekrar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5"/></svg>'
  };

  /* İzleme kayıtları: kurs/modül/dil başına kova dizisi */
  function kayitOku(anahtar) { var d = FE.depo.oku(K_IZLEME, {}) || {}; return d[anahtar] || null; }
  function kayitYaz(anahtar, v) { var d = FE.depo.oku(K_IZLEME, {}) || {}; d[anahtar] = v; FE.depo.yaz(K_IZLEME, d); }

  /* =========================================================
     FE.dersVideo(kutu, o) → temizleme fonksiyonu
     o: { slug, mi, kurs, D (modül içeriği), egitmen, renk(kod)->html,
          izlendiMi (bool), izlendi(), ilerleme(oran), sonra() }
     ========================================================= */
  FE.dersVideo = function (kutu, o) {
    var dosya = FE.videoDosyalar && FE.videoDosyalar[o.slug + '-' + (o.mi + 1)];
    if (dosya) return gercekVideo(kutu, o, dosya);

    var S = senaryo(o), N = Math.ceil(S.toplam), anahtar = o.slug + '/' + o.mi + '/' + (FE.dil === 'en' ? 'en' : 'tr');
    var eski = kayitOku(anahtar), kova = [];
    for (var i = 0; i < N; i++) kova.push(!!(eski && eski.k && eski.k.charAt(i) === '1'));
    var st = {
      t: eski && !eski.bitti && eski.t < S.toplam - 1 ? eski.t : 0,
      oynuyor: false, hiz: 1, sonaGeldi: !!(eski && eski.son), bitti: false, basladi: false,
      ses: FE.depo.oku(K_SES, true) !== false, cc: FE.depo.oku(K_CC, true) !== false,
      sahne: -1, cue: -1, son: 0, raf: 0, izlendi: !!o.izlendiMi, yuzde: -1
    };
    var sesDestek = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    var konusma = { cue: -1, bitti: true, basladi: false, u: null, zaman: 0, bekle: 0 };

    kutu.innerHTML =
      '<div class="dv" role="region" aria-label="' + esc(L('Ders videosu: ', 'Lesson video: ') + S.modAd) + '">' +
        '<div class="dv-ekran" data-v="ekran">' + zemin(anahtar) + motif(o.slug, 'dv-motif dv-kose') +
          '<div class="dv-sahne" aria-hidden="true"></div>' +
          '<p class="dv-altyazi" aria-hidden="true"></p>' +
          '<button type="button" class="dv-buyuk" data-v="oynat" aria-label="' + L('Videoyu oynat', 'Play video') + '">' + IC.oynat + '</button>' +
          '<div class="dv-son" hidden></div>' +
        '</div>' +
        '<div class="dv-kontrol">' +
          '<div class="dv-cubuk" role="slider" tabindex="0" aria-label="' + L('Video konumu', 'Video position') + '" aria-valuemin="0" aria-valuemax="' + Math.round(S.toplam) + '">' +
            '<div class="dv-ray"><div class="dv-izlenen"></div><div class="dv-dolu"></div>' +
            S.sahneler.slice(1).map(function (s) { return '<i class="dv-isaret" style="left:' + (s.t0 / S.toplam * 100).toFixed(2) + '%"></i>'; }).join('') +
            '<span class="dv-tutamac"></span></div></div>' +
          '<div class="dv-tuslar">' +
            '<button type="button" class="dv-btn" data-v="oynat" aria-label="' + L('Oynat', 'Play') + '">' + IC.oynat + '</button>' +
            '<button type="button" class="dv-btn" data-v="ses"></button>' +
            '<span class="dv-sure" aria-hidden="true"></span>' +
            '<span class="dv-bosluk"></span>' +
            '<button type="button" class="dv-btn dv-yazi" data-v="hiz" aria-label="' + L('Oynatma hızı', 'Playback speed') + '">1×</button>' +
            '<button type="button" class="dv-btn dv-yazi" data-v="cc" aria-label="' + L('Altyazı', 'Subtitles') + '">CC</button>' +
            '<button type="button" class="dv-btn" data-v="tam" aria-label="' + L('Tam ekran', 'Full screen') + '">' + IC.tam + '</button>' +
          '</div>' +
        '</div>' +
        '<p class="dv-not" aria-live="polite"></p>' +
      '</div>' +
      '<details class="dv-dokum"><summary>' + L('Video metnini göster', 'Show the video transcript') + '</summary>' +
        S.sahneler.map(function (s) {
          var bas = s.tur === 'giris' ? L('Giriş', 'Introduction') : s.tur === 'kart' ? T(s.kart.b) : s.tur === 'ozet' ? L('Özet', 'Recap') : L('Kapanış', 'Wrap-up');
          return '<h4>' + sure(s.t0) + ' · ' + esc(bas) + '</h4><p>' + s.cues.map(function (q) { return esc(q.yazi); }).join(' ') + '</p>';
        }).join('') + '</details>';

    var dv = $('.dv', kutu), ekran = $('.dv-ekran', kutu), sahneEl = $('.dv-sahne', kutu), altyazi = $('.dv-altyazi', kutu);
    var cubuk = $('.dv-cubuk', kutu), dolu = $('.dv-dolu', kutu), tutamac = $('.dv-tutamac', kutu), izlenenEl = $('.dv-izlenen', kutu);
    var buyuk = $('.dv-buyuk', kutu), sonEl = $('.dv-son', kutu), notEl = $('.dv-not', kutu), sureEl = $('.dv-sure', kutu);
    var yazilan = {};

    function oran() { var n = 0; kova.forEach(function (b) { if (b) n++; }); return N ? n / N : 0; }
    function kaydet() {
      kayitYaz(anahtar, { k: kova.map(function (b) { return b ? '1' : '0'; }).join(''), t: +st.t.toFixed(2), son: st.sonaGeldi, bitti: st.bitti });
    }
    function izlenenCiz() {
      var g = [], bas = -1;
      for (var i = 0; i <= N; i++) {
        if (i < N && kova[i]) { if (bas < 0) bas = i; }
        else if (bas >= 0) { g.push('transparent ' + (bas / N * 100) + '%', 'var(--dv-iz) ' + (bas / N * 100) + '%', 'var(--dv-iz) ' + (i / N * 100) + '%', 'transparent ' + (i / N * 100) + '%'); bas = -1; }
      }
      izlenenEl.style.background = g.length ? 'linear-gradient(90deg,' + g.join(',') + ')' : 'none';
      var y = Math.round(oran() * 100);
      if (y !== st.yuzde) { st.yuzde = y; if (o.ilerleme) o.ilerleme(oran()); }
    }

    /* ----- Sahne / zaman çizimi ----- */
    function cueBul(t) {
      for (var i = S.cues.length - 1; i >= 0; i--) if (t >= S.cues[i].t0) return i;
      return 0;
    }
    function sahneBul(t) {
      for (var i = S.sahneler.length - 1; i >= 0; i--) if (t >= S.sahneler[i].t0) return i;
      return 0;
    }
    function ciz(poster) {
      var si = sahneBul(st.t), s = S.sahneler[si];
      if (si !== st.sahne) {
        st.sahne = si; yazilan = {};
        sahneEl.innerHTML = sahneHTML(s, o, S);
        sahneEl.className = 'dv-sahne dv-tur-' + s.tur;
      }
      var rel = poster ? 1e9 : st.t - s.t0, ci = cueBul(st.t), c = S.cues[ci];
      $$('[data-at]', sahneEl).forEach(function (el) { el.classList.toggle('on', rel >= +el.getAttribute('data-at')); });
      $$('[data-cue]', sahneEl).forEach(function (el) { el.classList.toggle('simdi', +el.getAttribute('data-cue') === ci && !poster); });
      $$('[data-yaz]', sahneEl).forEach(function (el) {
        var p = el.getAttribute('data-yaz').split(','), satir = s.kart.kod.split('\n');
        var n = poster ? satir.length : Math.max(0, Math.min(satir.length, Math.ceil((rel - +p[0]) / +p[1] * satir.length * 1.15)));
        if (yazilan[si] === n) return;
        yazilan[si] = n;
        $('code', el).innerHTML = (o.renk ? o.renk(satir.slice(0, n).join('\n')) : esc(satir.slice(0, n).join('\n'))) + (n < satir.length && !poster ? '<span class="dv-imlec"></span>' : '');
      });
      altyazi.textContent = poster || !st.basladi ? '' : c.yazi;
      altyazi.hidden = !st.cc || poster || !st.basladi;
      st.cue = ci;
      var y = st.t / S.toplam * 100;
      dolu.style.width = y + '%'; tutamac.style.left = y + '%';
      sureEl.textContent = sure(st.t) + ' / ' + sure(S.toplam);
      cubuk.setAttribute('aria-valuenow', Math.round(st.t));
      cubuk.setAttribute('aria-valuetext', sure(st.t) + ' / ' + sure(S.toplam));
    }

    /* ----- Seslendirme ----- */
    function sesSec() {
      if (FE.sesSec) return FE.sesSec();
      var dil = FE.dil === 'en' ? 'en' : 'tr';
      return speechSynthesis.getVoices().filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(dil) === 0; })[0] || null;
    }
    function sustur() {
      if (konusma.u) { konusma.u.onend = konusma.u.onerror = konusma.u.onstart = null; konusma.u = null; }
      konusma.cue = -1; konusma.bitti = true;
      clearTimeout(konusma.zaman);
      if (sesDestek) try { speechSynthesis.cancel(); } catch (er) {}
    }
    function sesYok(mesaj) {
      sustur();
      st.ses = false; tuslar();
      notEl.textContent = mesaj || L('Bu tarayıcıda seslendirme sesi bulunamadı; videoyu altyazıyla izleyebilirsin.', 'No narration voice is available in this browser; you can watch with subtitles.');
      if (!st.cc) { st.cc = true; tuslar(); }
    }
    function konus(ci) {
      sustur();
      if (!st.ses || !sesDestek) return;
      var c = S.cues[ci], u = new SpeechSynthesisUtterance(c.yazi), v = sesSec(), sesler = speechSynthesis.getVoices();
      if (!v && sesler.length) return sesYok(L('Bu tarayıcıda Türkçe seslendirme sesi yok; videoyu altyazıyla izleyebilirsin.', 'There is no English narration voice in this browser; you can watch with subtitles.'));
      u.lang = FE.dil === 'en' ? 'en-US' : 'tr-TR'; if (v) u.voice = v;
      u.rate = Math.max(0.7, Math.min(1.6, st.hiz));
      konusma.cue = ci; konusma.bitti = false; konusma.u = u; konusma.bekle = 0;
      u.onstart = function () { konusma.basladi = true; clearTimeout(konusma.zaman); };
      u.onend = function () { if (konusma.u === u) konusma.bitti = true; };
      u.onerror = function (ev) {
        if (konusma.u !== u) return;
        konusma.bitti = true;
        if (ev.error !== 'interrupted' && ev.error !== 'canceled') sesYok();
      };
      if (FE.okumaDurdur) FE.okumaDurdur();
      speechSynthesis.speak(u);
      if (!konusma.basladi) konusma.zaman = setTimeout(function () { if (konusma.u === u && !konusma.basladi) sesYok(); }, 2500);
    }

    /* ----- Oynatma döngüsü ----- */
    /* Saat 50 ms'lik zamanlayıcıyla ilerler (animasyonların akıcılığını CSS geçişleri sağlar) */
    function adim() {
      if (!st.oynuyor) return;
      var simdi = performance.now(), dt = Math.max(0, Math.min(0.25, (simdi - st.son) / 1000)) * st.hiz; st.son = simdi;
      var c = S.cues[st.cue], yeni = st.t + dt;
      /* Seslendirme cümleyi bitirmediyse saat cümlenin sonunda bekler */
      if (st.ses && konusma.cue === st.cue && konusma.basladi && !konusma.bitti && yeni >= c.t1 - 0.05) {
        konusma.bekle += dt;
        yeni = konusma.bekle > 12 ? yeni : Math.max(st.t, c.t1 - 0.05);
      }
      for (var b = Math.floor(st.t); b <= Math.floor(Math.min(yeni, S.toplam - 0.001)); b++) if (b >= 0 && b < N && !kova[b]) { kova[b] = true; izlenenCiz(); }
      st.t = Math.min(yeni, S.toplam);
      var onceki = st.cue;
      ciz(false);
      if (st.cue !== onceki && st.ses) konus(st.cue);
      if (st.t >= S.toplam - 0.02) return sonaGeldi();
      if (simdi - (st.kayit || 0) > 2000) { st.kayit = simdi; kaydet(); }
      st.raf = setTimeout(adim, 50);
    }
    function oynat() {
      if (st.oynuyor) return;
      if (st.t >= S.toplam - 0.05) { st.t = 0; st.bitti = false; }
      st.oynuyor = true; st.basladi = true; st.son = performance.now();
      sonEl.hidden = true; dv.classList.add('oynuyor'); dv.classList.remove('bitti', 'duraklatildi');
      ciz(false); tuslar();
      if (st.ses) konus(st.cue);
      clearTimeout(st.raf); st.raf = setTimeout(adim, 50);
    }
    function duraklat() {
      if (!st.oynuyor) return;
      st.oynuyor = false; clearTimeout(st.raf);
      sustur(); dv.classList.remove('oynuyor'); dv.classList.add('duraklatildi'); tuslar(); kaydet();
    }
    function kontrolEt() {
      if (!st.izlendi && st.sonaGeldi && oran() >= ORAN) {
        st.izlendi = true;
        if (o.izlendi) o.izlendi();
      }
    }
    function sonaGeldi() {
      st.t = S.toplam; st.oynuyor = false; st.bitti = true; st.sonaGeldi = true;
      clearTimeout(st.raf); sustur();
      dv.classList.remove('oynuyor'); dv.classList.add('bitti');
      ciz(false); tuslar(); kaydet(); izlenenCiz(); kontrolEt();
      var y = Math.round(oran() * 100), ilk = kova.indexOf(false);
      sonEl.innerHTML = st.izlendi
        ? '<p class="dv-son-ok">✓ ' + L('Video tamamlandı', 'Video complete') + '</p><div class="dv-son-btn">' +
            '<button type="button" class="dv-pill" data-v="bas">' + IC.tekrar + L('Tekrar izle', 'Watch again') + '</button>' +
            (o.sonra ? '<button type="button" class="dv-pill dv-pill-ana" data-v="sonra">' + L('Ders notlarına geç', 'Go to the lesson notes') + ' →</button>' : '') + '</div>'
        : '<p class="dv-son-uyari">' + L('Bazı bölümleri atladın; izlenen kısım: %' + y + '.', 'You skipped some parts: ' + y + '% of the video was watched.') + '</p>' +
          '<p class="dv-son-alt">' + L('Quizin açılması için en az %90\'ını izlemelisin.', 'Watch at least 90% to unlock the quiz.') + '</p><div class="dv-son-btn">' +
            (ilk > -1 ? '<button type="button" class="dv-pill dv-pill-ana" data-v="atlanan" data-t="' + ilk + '">' + L('Atlanan yere git', 'Go to the skipped part') + '</button>' : '') +
            '<button type="button" class="dv-pill" data-v="bas">' + IC.tekrar + L('Baştan izle', 'Start over') + '</button></div>';
      sonEl.hidden = false;
    }
    function sar(t) {
      var calisiyor = st.oynuyor;
      st.t = Math.max(0, Math.min(S.toplam - 0.05, t));
      st.bitti = false; sonEl.hidden = true; dv.classList.remove('bitti');
      st.son = performance.now();
      if (!st.basladi) st.basladi = true;
      ciz(false);
      if (calisiyor && st.ses) konus(st.cue); else sustur();
      tuslar(); kaydet();
    }
    function tuslar() {
      $$('[data-v="oynat"]', dv).forEach(function (b) {
        if (b === buyuk) return;
        b.innerHTML = st.oynuyor ? IC.durdur : IC.oynat;
        b.setAttribute('aria-label', st.oynuyor ? L('Duraklat', 'Pause') : L('Oynat', 'Play'));
      });
      buyuk.hidden = st.oynuyor || st.bitti || st.basladi;   /* büyük düğme yalnızca kapakta */
      var s = $('[data-v="ses"]', dv);
      s.innerHTML = st.ses ? IC.ses : IC.sessiz;
      s.setAttribute('aria-label', st.ses ? L('Seslendirmeyi kapat', 'Mute narration') : L('Seslendirmeyi aç', 'Unmute narration'));
      s.setAttribute('aria-pressed', st.ses ? 'false' : 'true');
      var h = $('[data-v="hiz"]', dv); h.textContent = String(st.hiz).replace('.', FE.dil === 'en' ? '.' : ',') + '×';
      var c = $('[data-v="cc"]', dv); c.setAttribute('aria-pressed', st.cc ? 'true' : 'false'); c.classList.toggle('acik', st.cc);
      altyazi.hidden = !st.cc || !st.basladi;
      dv.classList.toggle('dv-cc-kapali', !st.cc);
    }
    function tamEkran() {
      var el = dv;
      if (document.fullscreenElement) document.exitFullscreen();
      else if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
    }

    /* ----- Olaylar ----- */
    function eylem(v, b) {
      if (v === 'oynat' || v === 'ekran') { st.oynuyor ? duraklat() : oynat(); }
      else if (v === 'ses') {
        st.ses = !st.ses; FE.depo.yaz(K_SES, st.ses); notEl.textContent = '';
        if (st.ses && st.oynuyor) konus(st.cue); else if (!st.ses) sustur();
        tuslar();
      }
      else if (v === 'hiz') {
        st.hiz = HIZLAR[(HIZLAR.indexOf(st.hiz) + 1) % HIZLAR.length]; tuslar();
        if (st.oynuyor && st.ses) konus(st.cue);
      }
      else if (v === 'cc') { st.cc = !st.cc; FE.depo.yaz(K_CC, st.cc); tuslar(); }
      else if (v === 'tam') tamEkran();
      else if (v === 'bas') { st.t = 0; st.bitti = false; oynat(); }
      else if (v === 'atlanan') { sar(+b.getAttribute('data-t')); oynat(); }
      else if (v === 'sonra' && o.sonra) o.sonra();
    }
    dv.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-v]'); if (!b || !dv.contains(b)) return;
      if (b.getAttribute('data-v') === 'ekran' && ev.target.closest('.dv-son')) return;
      eylem(b.getAttribute('data-v'), b);
    });
    ekran.addEventListener('dblclick', function (ev) { if (!ev.target.closest('.dv-son')) tamEkran(); });
    dv.addEventListener('keydown', function (ev) {
      if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
      var k = ev.key.toLowerCase(), btn = ev.target.closest && ev.target.closest('button');
      if ((k === ' ' && !btn) || k === 'k') { ev.preventDefault(); eylem('oynat'); }
      else if (k === 'arrowright' || k === 'arrowleft') { ev.preventDefault(); ev.stopPropagation(); sar(st.t + (k === 'arrowright' ? 5 : -5)); }
      else if (k === 'home' && ev.target === cubuk) { ev.preventDefault(); sar(0); }
      else if (k === 'end' && ev.target === cubuk) { ev.preventDefault(); sar(S.toplam); }
      else if (k === 'm') eylem('ses');
      else if (k === 'c') eylem('cc');
      else if (k === 'f') eylem('tam');
    });
    var surukle = false;
    function cubukX(ev) { var r = $('.dv-ray', cubuk).getBoundingClientRect(); return (ev.clientX - r.left) / r.width * S.toplam; }
    cubuk.addEventListener('pointerdown', function (ev) { surukle = true; try { cubuk.setPointerCapture(ev.pointerId); } catch (er) {} sar(cubukX(ev)); });
    cubuk.addEventListener('pointermove', function (ev) {
      var r = $('.dv-ray', cubuk).getBoundingClientRect(), x = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
      cubuk.style.setProperty('--dv-ip', (x * 100) + '%'); cubuk.setAttribute('data-ip', sure(x * S.toplam));
      if (surukle) sar(cubukX(ev));
    });
    cubuk.addEventListener('pointerup', function () { surukle = false; });
    cubuk.addEventListener('pointercancel', function () { surukle = false; });
    function gorunurluk() { if (document.hidden) duraklat(); }
    function tamDegisti() { dv.classList.toggle('dv-tam', document.fullscreenElement === dv); }
    document.addEventListener('visibilitychange', gorunurluk);
    document.addEventListener('fullscreenchange', tamDegisti);
    addEventListener('pagehide', duraklat);

    /* İlk görünüm: kaldığı yer varsa oradan, yoksa giriş sahnesi poster olarak */
    if (st.t > 0) { st.basladi = true; ciz(false); } else ciz(true);
    tuslar(); izlenenCiz();
    if (o.ilerleme) o.ilerleme(oran());
    if (st.t > 0) notEl.textContent = L('Kaldığın yerden devam edebilirsin: ', 'You can resume where you left off: ') + sure(st.t);

    var api = {
      sahneler: S.sahneler.map(function (s) { return { tur: s.tur, t0: s.t0, t1: s.t1 }; }), toplam: S.toplam,
      oynat: oynat, duraklat: duraklat, sar: sar, durum: function () { return { t: st.t, toplam: S.toplam, oynuyor: st.oynuyor, oran: oran(), izlendi: st.izlendi, hiz: st.hiz, cc: st.cc, ses: st.ses, sahne: st.sahne, sahneSayisi: S.sahneler.length, cue: S.cues[st.cue].yazi }; }
    };
    dv.__video = api;
    return function temizle() {
      duraklat(); kaydet();
      document.removeEventListener('visibilitychange', gorunurluk);
      document.removeEventListener('fullscreenchange', tamDegisti);
      removeEventListener('pagehide', duraklat);
      if (document.fullscreenElement === dv) try { document.exitFullscreen(); } catch (er) {}
    };
  };

  /* ---------- Gerçek video (js/videolar.js'te tanımlı MP4) ---------- */
  function gercekVideo(kutu, o, src) {
    var anahtar = o.slug + '/' + o.mi + '/dosya', eski = kayitOku(anahtar) || {}, kova = [], N = 0, son = 0, izlendi = !!o.izlendiMi, sonaGeldi = !!eski.son;
    kutu.innerHTML = '<div class="dv dv-gercek"><div class="dv-ekran"><video controls playsinline preload="metadata"></video></div><p class="dv-not" aria-live="polite"></p></div>';
    var v = $('video', kutu), notEl = $('.dv-not', kutu);
    v.src = src;
    function oran() { var n = 0; kova.forEach(function (b) { if (b) n++; }); return N ? n / N : 0; }
    function kaydet() { kayitYaz(anahtar, { k: kova.map(function (b) { return b ? '1' : '0'; }).join(''), t: v.currentTime || 0, son: sonaGeldi }); }
    function kontrol() { if (!izlendi && sonaGeldi && oran() >= ORAN) { izlendi = true; if (o.izlendi) o.izlendi(); } }
    v.addEventListener('loadedmetadata', function () {
      N = Math.max(1, Math.ceil(v.duration || 0));
      for (var i = 0; i < N; i++) kova.push(!!(eski.k && eski.k.charAt(i) === '1'));
      if (eski.t && eski.t < v.duration - 1) v.currentTime = eski.t;
      son = v.currentTime;
      if (o.ilerleme) o.ilerleme(oran());
    });
    v.addEventListener('timeupdate', function () {
      var t = v.currentTime;
      if (!v.seeking && t >= son && t - son < 1.5) {
        for (var b = Math.floor(son); b <= Math.floor(t); b++) if (b < N) kova[b] = true;
        if (o.ilerleme) o.ilerleme(oran());
      }
      son = t;
    });
    v.addEventListener('seeked', function () { son = v.currentTime; kaydet(); });
    v.addEventListener('pause', kaydet);
    v.addEventListener('ended', function () {
      sonaGeldi = true; kaydet(); kontrol();
      if (!izlendi) notEl.textContent = L('Bazı bölümleri atladın; izlenen kısım: %' + Math.round(oran() * 100) + '. Quiz için en az %90 gerekiyor.', 'You skipped some parts: ' + Math.round(oran() * 100) + '% watched. The quiz needs at least 90%.');
    });
    v.addEventListener('error', function () { notEl.textContent = L('Video dosyası açılamadı.', 'The video file could not be opened.'); });
    function gorunurluk() { if (document.hidden) v.pause(); }
    document.addEventListener('visibilitychange', gorunurluk);
    $('.dv', kutu).__video = { video: v, durum: function () { return { oran: oran(), izlendi: izlendi, N: N }; } };
    return function () { v.pause(); kaydet(); document.removeEventListener('visibilitychange', gorunurluk); };
  }
})();
