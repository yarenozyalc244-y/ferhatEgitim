/* =========================================================
   ŞABLON 3 — GECE / AĞ  ·  main.js
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE || {};

  var reduce = window.FE.azHareket();
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  /* ---------- Iris geçişi: giriş ---------- */
  /* Örtünün ortasında logo: çıkarken çizilir, yeni sayfada parlayıp kaybolur */
  var iris = document.createElement('div');
  iris.className = 'iris' + (reduce ? '' : ' enter');
  iris.setAttribute('aria-hidden', 'true');
  iris.innerHTML =
    '<div class="ir-logo"><svg viewBox="12 12 96 96"><defs><linearGradient id="fe-gI" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f4f8"/><stop offset="1" stop-color="#8fb8de"/></linearGradient></defs>' +
      '<circle class="ir-halo" cx="60" cy="60" r="45" fill="none" stroke="#8fb8de" stroke-width="1"/>' +
      '<circle class="ir-ring" cx="60" cy="60" r="45" pathLength="100" fill="#131a2c" stroke="url(#fe-gI)" stroke-width="2.4"/>' +
      '<circle class="ir-ring2" cx="60" cy="60" r="39" pathLength="100" fill="none" stroke="#8fb8de" stroke-opacity=".35" stroke-width="1"/>' +
      '<path class="ir-f" d="M48 78V42h24M48 60h18" pathLength="100" fill="none" stroke="url(#fe-gI)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g fill="#131a2c" stroke="#8fb8de" stroke-width="1.8"><circle class="ir-node n1" cx="48" cy="42" r="3.6"/><circle class="ir-node n2" cx="72" cy="42" r="3.6"/><circle class="ir-node n3" cx="66" cy="60" r="3.6"/></g>' +
      '<circle class="ir-home" cx="48" cy="78" r="4" fill="#f1f4f8"/></svg>' +
    '<span class="ir-word">Ferhat<small>Eğitim Kurumları</small></span></div>';
  document.body.appendChild(iris);
  /* Animasyon bitince (ya da herhangi bir sebeple çalışmazsa) örtüyü kaldır.
     İçerideki logonun animasyonları da kabarcıklanır; yalnızca örtünün kendi bitişi sayılır. */
  function clearEnter() { if (iris.classList.contains('enter')) iris.className = 'iris'; }
  iris.addEventListener('animationend', function (e) { if (e.target === iris) clearEnter(); });
  setTimeout(clearEnter, 1700);

  /* ---------- Header: yüzen cam hap, kaydırınca küçülür ---------- */
  var header = $('.site-header');
  function onScroll() { header.classList.toggle('small', scrollY > 60); }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Navbar sığmıyorsa (uzun dil, giriş/kayıt butonları, dar ekran) menüye geç */
  var navWrap = $('.nav-wrap'), kok = document.documentElement, olcBekliyor = false;
  function navOlc() {
    olcBekliyor = false;
    if (!navWrap) return;
    var acik = document.body.classList.contains('menu-open');
    kok.classList.remove('nav-dar', 'nav-sik');
    function tasiyor() {
      /* Kaydırınca navbar daralır (1100px): ölçüm hep bu dar hâle göre yapılır,
         böylece daralma efekti sırasında da içerik taşmaz. */
      var st = getComputedStyle(navWrap), gerek = 16 + 5, cocuk = navWrap.children, n = 0;
      for (var i = 0; i < cocuk.length; i++) if (getComputedStyle(cocuk[i]).display !== 'none' && getComputedStyle(cocuk[i]).position !== 'absolute') { gerek += cocuk[i].scrollWidth; n++; }
      gerek += Math.max(0, n - 1) * (parseFloat(st.columnGap) || 0);
      var dar = Math.min(1100, document.documentElement.clientWidth * .95) - 2;
      return gerek > dar;
    }
    /* 1. adım: boşlukları daralt; 2. adım: hâlâ sığmıyorsa hamburger menü */
    if (!matchMedia('(max-width: 1080px)').matches && tasiyor()) {
      kok.classList.add('nav-sik');
      if (tasiyor()) { kok.classList.remove('nav-sik'); kok.classList.add('nav-dar'); }
    }
    if (acik && !kok.classList.contains('nav-dar') && !matchMedia('(max-width: 1080px)').matches) document.body.classList.remove('menu-open');
  }
  function navOlcIste() { if (!olcBekliyor) { olcBekliyor = true; requestAnimationFrame(navOlc); } }
  navOlc();
  addEventListener('resize', navOlcIste);
  addEventListener('load', navOlcIste);
  document.addEventListener('fe:oturum', navOlcIste);
  document.addEventListener('fe:erisim', navOlcIste);   /* yazı boyutu değişince */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(navOlcIste);

  var current = location.pathname.split('/').pop() || 'index.html';
  if (current === 'kurs-detay.html') current = 'kurslar.html';
  if (current === 'akademisyen.html') current = 'akademisyenler.html';
  if (current === 'yazi.html') current = 'blog.html';
  $$('.nav > a').forEach(function (a) { if (a.getAttribute('href') === current) a.classList.add('active'); });

  var toggle = $('.nav-toggle');
  if (toggle) toggle.addEventListener('click', function () {
    toggle.setAttribute('aria-expanded', document.body.classList.toggle('menu-open'));
  });

  /* ---------- İmleç ışığı + sade imleç + spotlight kartlar + manyetik butonlar ---------- */
  if (finePointer && !reduce) {
    var glow = document.createElement('div');
    glow.className = 'glow';
    document.body.appendChild(glow);

    /* Ağ düğümü imleci: imleci birebir izleyen parlak düğüm + arkasından
       çizgiyle bağlı 3 küçük düğüm. Link/buton üstünde düğümler dönen bir
       halka olur, basılıyken halka sıkışır. */
    var SVGNS = 'http://www.w3.org/2000/svg', html = document.documentElement;
    var dot = document.createElement('div');
    dot.className = 'cursor-dot';
    var net = document.createElementNS(SVGNS, 'svg');
    net.setAttribute('class', 'cursor-net');
    net.setAttribute('aria-hidden', 'true');
    var cizgiler = [], dugumler = [];
    for (var ci = 0; ci < 3; ci++) {
      var ln = document.createElementNS(SVGNS, 'line'); net.appendChild(ln); cizgiler.push(ln);
    }
    for (var di = 0; di < 3; di++) {
      var c = document.createElementNS(SVGNS, 'circle');
      c.setAttribute('r', 3.2 - di * 0.5);
      net.appendChild(c); dugumler.push({ el: c, x: 0, y: 0 });
    }
    document.body.appendChild(net); document.body.appendChild(dot);
    /* Fare ilk kez hareket edene kadar gizli */
    html.classList.add('has-cursor', 'cursor-out');

    var gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
    var ilk = true, aci = 0, cap = 0;
    var takip = [0.32, 0.22, 0.15];
    addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (ilk) { dugumler.forEach(function (d) { d.x = tx; d.y = ty; }); ilk = false; }
      dot.style.transform = 'translate(' + tx + 'px,' + ty + 'px)';
      html.classList.remove('cursor-out');
    });
    document.addEventListener('mouseleave', function () { html.classList.add('cursor-out'); });
    function cizgi(ln, a, b, alfa) {
      ln.setAttribute('x1', a.x); ln.setAttribute('y1', a.y);
      ln.setAttribute('x2', b.x); ln.setAttribute('y2', b.y);
      ln.style.opacity = alfa;
    }
    (function loop() {
      gx += (tx - gx) * 0.08; gy += (ty - gy) * 0.08;
      glow.style.transform = 'translate(' + (gx - 280) + 'px,' + (gy - 280) + 'px)';

      var halka = html.classList.contains('cursor-hover');
      var hedefCap = halka ? (html.classList.contains('cursor-down') ? 12 : 22) : 0;
      cap += (hedefCap - cap) * 0.2;
      aci += halka ? 0.035 : 0.01;
      var bas = { x: tx, y: ty };
      dugumler.forEach(function (d, i) {
        var hx, hy, k;
        if (halka) {   /* çevrede 120° arayla dönen halka */
          var a = aci + i * 2.0944;
          hx = tx + Math.cos(a) * cap; hy = ty + Math.sin(a) * cap; k = 0.28;
        } else {       /* bir öncekini yaylanarak izleyen iz */
          var onceki = i ? dugumler[i - 1] : bas;
          hx = onceki.x; hy = onceki.y; k = takip[i];
        }
        d.x += (hx - d.x) * k; d.y += (hy - d.y) * k;
        d.el.setAttribute('cx', d.x.toFixed(1)); d.el.setAttribute('cy', d.y.toFixed(1));
      });
      if (halka) {     /* düğümler arasında üçgen */
        for (var j = 0; j < 3; j++) cizgi(cizgiler[j], dugumler[j], dugumler[(j + 1) % 3], Math.min(cap / 22, 1) * 0.6);
      } else {         /* baş → 1 → 2 → 3; çizgi uzadıkça belirginleşir, durunca kaybolur */
        var onc = bas;
        for (var m = 0; m < 3; m++) {
          var d2 = dugumler[m], uz = Math.hypot(d2.x - onc.x, d2.y - onc.y);
          cizgi(cizgiler[m], onc, d2, Math.min(uz / 26, 1) * 0.55);
          d2.el.style.opacity = Math.min(uz / 10, 1);
          onc = d2;
        }
      }
      if (halka) dugumler.forEach(function (d) { d.el.style.opacity = 1; });
      requestAnimationFrame(loop);
    })();
    /* Link/buton üzerinde düğümler halka olur, yazı alanlarında imleç gizlenir */
    document.addEventListener('mouseover', function (e) {
      var t = e.target;
      document.documentElement.classList.toggle('cursor-text', !!t.closest('input, textarea, select'));
      document.documentElement.classList.toggle('cursor-hover', !!t.closest('a, button, label, [role="button"]'));
    });
    document.addEventListener('mousedown', function () { document.documentElement.classList.add('cursor-down'); });
    document.addEventListener('mouseup', function () { document.documentElement.classList.remove('cursor-down'); });

    /* Spotlight: sonradan eklenen kartlarda da çalışsın diye tek dinleyici */
    document.addEventListener('mousemove', function (e) {
      var card = e.target.closest && e.target.closest('.spot');
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });

    /* 3D kart eğimi: kurs, akademisyen ve blog kartları fareye doğru hafifçe yatar,
       fotoğraf katmanı ters yönde kayarak derinlik verir */
    if (!window.FE.azHareket()) {
      var TILT = '.course, .person, .post, .post-feature';
      var aktifKart = null;
      document.addEventListener('mousemove', function (e) {
        var card = e.target.closest && e.target.closest(TILT);
        if (aktifKart && aktifKart !== card) birak(aktifKart);
        if (!card) return;
        aktifKart = card;
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width * 2 - 1, py = (e.clientY - r.top) / r.height * 2 - 1;
        var guc = card.classList.contains('post-feature') || card.classList.contains('big') ? 0.45 : 1;
        card.classList.add('tilting');
        card.style.setProperty('--rx', (-py * 5 * guc).toFixed(2) + 'deg');
        card.style.setProperty('--ry', (px * 7 * guc).toFixed(2) + 'deg');
        card.style.setProperty('--px', px.toFixed(3));
        card.style.setProperty('--py', py.toFixed(3));
      });
      function birak(card) {
        card.classList.remove('tilting');
        ['--rx', '--ry', '--px', '--py'].forEach(function (k) { card.style.removeProperty(k); });
        if (aktifKart === card) aktifKart = null;
      }
      document.addEventListener('mouseleave', function () { if (aktifKart) birak(aktifKart); });
    }

    $$('.magnetic').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        el.style.transform = 'translate(' + x * 0.3 + 'px,' + y * 0.4 + 'px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transition = 'transform .6s cubic-bezier(.22,.9,.3,1)';
        el.style.transform = '';
        setTimeout(function () { el.style.transition = ''; }, 600);
      });
    });
  }

  /* ---------- Hero: bağlanan parçacık ağı ---------- */
  var canvas = $('#net');
  if (canvas && !reduce) {
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(devicePixelRatio || 1, 2);
    var W, H, pts = [], mouse = { x: -999, y: -999 }, running = true;
    /* ağ renkleri temadan gelir ("r, g, b") */
    var RA, RA2;
    function renkler() { RA = (FE.renk && FE.renk('a')) || '143, 184, 222'; RA2 = (FE.renk && FE.renk('a2')) || '201, 214, 230'; }
    renkler();
    document.addEventListener('fe:tema', renkler);
    function resize() {
      W = canvas.offsetWidth; H = canvas.offsetHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(110, Math.floor(W * H / 12000));
      pts = [];
      for (var i = 0; i < count; i++) {
        pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6 });
      }
    }
    resize();
    addEventListener('resize', resize);
    canvas.parentElement.addEventListener('mousemove', function (e) {
      var r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    canvas.parentElement.addEventListener('mouseleave', function () { mouse.x = mouse.y = -999; });
    new IntersectionObserver(function (en) { running = en[0].isIntersecting; if (running) draw(); }).observe(canvas);

    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        var dxm = mouse.x - p.x, dym = mouse.y - p.y, dm = Math.sqrt(dxm * dxm + dym * dym);
        if (dm < 160) { p.x -= dxm * 0.006; p.y -= dym * 0.006; }
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 15000) {
            ctx.strokeStyle = 'rgba(' + RA + ',' + (1 - d / 15000) * 0.32 + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        if (dm < 180) {
          ctx.strokeStyle = 'rgba(' + RA2 + ',' + (1 - dm / 180) * 0.5 + ')';
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = 'rgba(' + RA2 + ',.8)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(draw);
    }
  }

  /* ---------- Görünce canlandır + sayaçlar ---------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10), suffix = el.getAttribute('data-suffix') || '';
    if (reduce) { el.textContent = target.toLocaleString(FE.yerel) + suffix; return; }
    var start = performance.now();
    (function step(t) {
      var p = Math.min((t - start) / 1800, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString(FE.yerel) + suffix;
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      if (e.target.hasAttribute('data-count')) countUp(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  $$('.blur-in, [data-count]').forEach(function (el) { io.observe(el); });

  /* ---------- Kurs filtresi (kayan seçim) ---------- */
  var seg = $('.seg');
  if (seg) {
    var segPill = document.createElement('span');
    segPill.className = 'seg-pill';
    seg.appendChild(segPill);
    function place(b) { segPill.style.left = b.offsetLeft + 'px'; segPill.style.top = b.offsetTop + 'px'; segPill.style.width = b.offsetWidth + 'px'; segPill.style.height = b.offsetHeight + 'px'; }
    var btns = $$('button', seg);
    place(btns[0]);
    addEventListener('load', function () { place($('button.active', seg)); });
    addEventListener('resize', function () { place($('button.active', seg)); });
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); place(b);
        var f = b.getAttribute('data-filter');
        $$('.course-grid .course').forEach(function (c, i) {
          var show = f === 'hepsi' || c.getAttribute('data-cat') === f;
          c.classList.toggle('hide', !show);
          if (show && !reduce) { c.classList.remove('in'); c.style.setProperty('--d', (i % 3) * .08 + 's'); void c.offsetWidth; c.classList.add('in'); }
        });
      });
    });
  }

  /* ---------- 3D harita <-> liste vurgusu ---------- */
  $$('.campus-list [data-node]').forEach(function (li) {
    var key = li.getAttribute('data-node');
    var parts = $$('.map3d [data-node="' + key + '"]');
    if (!parts.length) return;
    function on() { li.classList.add('hl'); parts.forEach(function (p) { p.classList.add('hl'); }); }
    function off() { li.classList.remove('hl'); parts.forEach(function (p) { p.classList.remove('hl'); }); }
    li.addEventListener('mouseenter', on); li.addEventListener('mouseleave', off);
    parts.forEach(function (p) { p.addEventListener('mouseenter', on); p.addEventListener('mouseleave', off); });
  });

  /* ---------- 3D harita: fareyle sahneyi hafifçe döndür ---------- */
  var map3d = $('.map3d');
  if (map3d && finePointer && !reduce) {
    var plane = $('.map-plane', map3d);
    map3d.addEventListener('mousemove', function (e) {
      var r = map3d.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      plane.style.setProperty('--tx', (-py * 10).toFixed(2) + 'deg');
      plane.style.setProperty('--tz', (px * 14).toFixed(2) + 'deg');
    });
    map3d.addEventListener('mouseleave', function () {
      plane.style.setProperty('--tx', '0deg');
      plane.style.setProperty('--tz', '0deg');
    });
  }

  /* ---------- SSS ---------- */
  $$('.faq-item').forEach(function (item) {
    var q = $('.faq-q', item), a = $('.faq-a', item);
    q.addEventListener('click', function () {
      var open = item.classList.toggle('open');
      a.style.maxHeight = open ? a.scrollHeight + 'px' : '0';
      q.setAttribute('aria-expanded', open);
    });
  });

  /* ---------- Form ---------- */
  var form = $('#contactForm');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    $$('[required]', form).forEach(function (input) {
      var v = input.value.trim();
      var valid = input.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : v !== '';
      input.closest('.field').classList.toggle('error', !valid);
      if (!valid) ok = false;
    });
    $('.form-msg', form).textContent = '';
    if (!ok) return;
    form.reset();
    /* gönderildi: Lottie animasyonlu teşekkür kutusu */
    var kutu = document.createElement('div');
    kutu.className = 'sent-box';
    kutu.setAttribute('role', 'status');
    kutu.innerHTML = '<div class="sent-anim" data-lottie="mesaj"></div><b>Mesajın iletildi!</b><span>En kısa sürede dönüş yapacağız.</span>' +
      '<button type="button" class="btn btn-ghost" data-yeni-mesaj>Yeni mesaj yaz</button>';
    form.classList.add('sent');
    form.appendChild(kutu);
    $('[data-yeni-mesaj]', kutu).focus();
  });
  if (form) form.addEventListener('click', function (e) {
    if (!e.target.closest('[data-yeni-mesaj]')) return;
    form.classList.remove('sent');
    var k = $('.sent-box', form); if (k) k.remove();
    var ilk = $('input, textarea', form); if (ilk) ilk.focus();
  });

  /* ---------- Iris geçişi: çıkış (tıklanan noktadan açılır) ---------- */
  /* Tek dinleyici: JS ile sonradan eklenen linklerde de çalışır */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || reduce) return;
    var a = e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || a.target === '_blank' || /^(https?:|mailto:|tel:|javascript:)/.test(href)) return;
    e.preventDefault();
    document.body.classList.remove('menu-open');
    /* Klavyeyle (Enter) açılan linklerde tıklama noktası yok: ekranın ortasından aç */
    var kb = !e.clientX && !e.clientY;
    iris.style.setProperty('--x', (kb ? innerWidth / 2 : e.clientX) + 'px');
    iris.style.setProperty('--y', (kb ? innerHeight / 2 : e.clientY) + 'px');
    iris.className = 'iris leave';
    /* Örtü açılır, logo çizilir, sonra yeni sayfaya geçilir */
    setTimeout(function () { location.href = href; }, 950);
  });
  addEventListener('pageshow', function (e) { if (e.persisted) iris.className = 'iris'; });
})();
