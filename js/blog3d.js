/* =========================================================
   ŞABLON 3 — blog3d.js
   Blog yazıları için animasyonlu 3D kapaklar (Three.js).
   Her yazının içeriğine uygun, kendine özel bir sahnesi var:
     büyük dil modelleri  → katmanlı sinir ağı, akan sinyaller
     ilk iş teklifi       → 5 basamak yükselen portfolyo pencereleri
     Berlin bulut lab.    → sunucu rafları, bulut, veri paketleri
     2027 bahar kayıtları → sayfaları çevrilen 3D takvim, yapraklar
     Varşova siber tatb.  → kalkan kubbe, saldırı parçacıkları
     Amsterdam oyun jam'i → zıplayan küp karakterler, 48 saat halkası

   Tek bir WebGL çizici paylaşılır: ekrandaki her kapak sırayla
   çizilip kendi 2D canvas'ına kopyalanır (çok sayıda kapakta
   WebGL bağlam sınırına takılmamak için). Görünmeyen kapaklar
   durur. WebGL yoksa blog.js'in SVG kapağı olduğu gibi kalır.
   "Hareketi azalt" açıksa her kapak tek, durağan kare çizilir.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE, THREE = window.THREE;
  if (!FE || !THREE) return;
  var reduce = window.FE.azHareket();
  try { var dene = document.createElement('canvas'); if (!(dene.getContext('webgl2') || dene.getContext('webgl'))) return; } catch (e) { return; }
  var renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' }); } catch (e) { return; }
  if (!renderer.getContext()) return;
  renderer.setPixelRatio(1);
  renderer.setScissorTest(true);
  var DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  var tuvalW = 0, tuvalH = 0;
  var V = function (x, y, z) { return new THREE.Vector3(x, y, z); };
  var en = FE.dil === 'en';

  /* ---------- Palet (temaya göre) ---------- */
  var P;
  function palet() {
    var acik = FE.tema() === 'acik';
    var h = acik ? {
      bg1: '#ffffff', bg2: '#e6edf6', ink: '#151c2c', a: '#3f6f9e', a2: '#2c4a6e', soft: '#8fb3d6', dot: '#1f3a5c',
      err: '#c0504b', ok: '#2f8a5b', warn: '#c08a2e', pink: '#d97b98', dim: '#c3cfdf', panel: '#ffffff', metal: '#d9e1ec', glow: 'rgba(63,111,158,.20)'
    } : {
      bg1: '#172038', bg2: '#0a0f1b', ink: '#e6ebf2', a: '#8fb8de', a2: '#c9d6e6', soft: '#4f78a3', dot: '#f1f4f8',
      err: '#e07a75', ok: '#7fd0a4', warn: '#e8bd72', pink: '#eaa6bd', dim: '#26324d', panel: '#18223a', metal: '#2b3856', glow: 'rgba(143,184,222,.24)'
    };
    var p = { acik: acik, hex: h };
    Object.keys(h).forEach(function (k) { if (h[k].charAt(0) === '#') p[k] = new THREE.Color(h[k]); });
    return p;
  }

  /* ---------- Yardımcılar ---------- */
  function tohum(s) { s = s % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function tuval(w, h, ciz) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    ciz(c.getContext('2d'), w, h);
    var t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
  }
  function yuvarlak(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  var BAS = '"Space Grotesk", "Inter", system-ui, sans-serif';
  var PARLAK = tuval(64, 64, function (x) {
    var g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.65)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  });
  function parilti(renk, boy) {
    var m = new THREE.Sprite(new THREE.SpriteMaterial({ map: PARLAK, color: renk, transparent: true, depthWrite: false,
      blending: P.acik ? THREE.NormalBlending : THREE.AdditiveBlending }));
    m.scale.set(boy, boy, 1); return m;
  }
  function yaziSprite(metin, renk, boy) {
    var g = Math.max(128, metin.length * 46);
    var t = tuval(g, 128, function (x, w, h) { x.font = '600 76px ' + BAS; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = renk; x.fillText(metin, w / 2, h / 2 + 4); });
    var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
    s.scale.set(boy * g / 128, boy, 1); return s;
  }
  function mat(renk, ek) {
    var o = { color: renk, roughness: .45, metalness: .2 };
    for (var k in ek || {}) o[k] = ek[k];
    return new THREE.MeshStandardMaterial(o);
  }
  function yeniSahne() {
    var sc = new THREE.Scene();
    sc.background = tuval(256, 256, function (x) {
      var g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, P.hex.bg1); g.addColorStop(1, P.hex.bg2); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
      var r = x.createRadialGradient(128, 105, 0, 128, 105, 150); r.addColorStop(0, P.hex.glow); r.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = r; x.fillRect(0, 0, 256, 256);
    });
    sc.add(new THREE.HemisphereLight(0xffffff, P.acik ? 0xb8c6da : 0x1a2338, P.acik ? .95 : .8));
    var d = new THREE.DirectionalLight(0xffffff, P.acik ? .75 : .85); d.position.set(3, 5, 4); sc.add(d);
    var p = new THREE.PointLight(P.a.getHex(), P.acik ? .6 : 1.3, 18); p.position.set(-3, 2, 3); sc.add(p);
    return sc;
  }
  function zeminIzgara(sc, y, boy) {
    var g = new THREE.GridHelper(boy || 16, (boy || 16) * 2, P.a, P.a);
    g.material.transparent = true; g.material.opacity = P.acik ? .16 : .1; g.position.y = y; sc.add(g); return g;
  }

  /* =========================================================
     1) Büyük dil modelleri sınıfta — sinir ağı
     ========================================================= */
  function sahneYZ() {
    var sc = yeniSahne(), g = new THREE.Group(), r = tohum(11); sc.add(g);
    var katman = [4, 7, 7, 4], X = [-2.5, -.85, .85, 2.5], dugum = [], kure = new THREE.SphereGeometry(.1, 18, 14);
    katman.forEach(function (n, i) {
      dugum[i] = [];
      for (var j = 0; j < n; j++) {
        var a = j / n * Math.PI * 2 + i * .45, rr = n > 5 ? 1.2 : .72;
        var m = new THREE.Mesh(kure, mat(i % 3 ? P.a : P.a2, { emissive: P.a, emissiveIntensity: P.acik ? .15 : .45, roughness: .3 }));
        m.position.set(X[i], Math.sin(a) * rr, Math.cos(a) * rr); g.add(m); dugum[i].push(m);
      }
    });
    var pos = [], kenar = [];
    for (var i = 0; i < 3; i++) dugum[i].forEach(function (a) { dugum[i + 1].forEach(function (b) { pos.push(a.position.x, a.position.y, a.position.z, b.position.x, b.position.y, b.position.z); kenar.push([a, b]); }); });
    var lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: P.a, transparent: true, opacity: P.acik ? .25 : .17 })));
    var sinyal = [];
    for (var s = 0; s < 16; s++) { var sp = parilti(P.acik ? P.a : P.dot, .32); g.add(sp); sinyal.push({ sp: sp, k: kenar[(r() * kenar.length) | 0], f: r() }); }
    var cekirdek = new THREE.Mesh(new THREE.IcosahedronGeometry(.46, 1), mat(P.a2, { emissive: P.a, emissiveIntensity: .6, wireframe: true }));
    var ic = new THREE.Mesh(new THREE.IcosahedronGeometry(.26, 2), mat(P.a, { emissive: P.a, emissiveIntensity: P.acik ? .4 : .9, roughness: .2 }));
    g.add(cekirdek); g.add(ic); var hale = parilti(P.a, 2.1); g.add(hale);
    var yor = new THREE.Group(); g.add(yor);
    ['A', 'I', '∑', 'λ', '{ }', 'Q', 'K', 'V', '</>', 'LLM', '∇', 'π'].forEach(function (tk, i, l) {
      var t = yaziSprite(tk, P.hex.a2, .42), a = i / l.length * Math.PI * 2;
      t.position.set(Math.cos(a) * 3.4, Math.sin(a * 2) * .7, Math.sin(a) * 2); t.material.opacity = .85; yor.add(t);
    });
    return { kam: V(0, .7, 7.4), hedef: V(0, 0, 0), sc: sc, guncelle: function (t, dt) {
      g.rotation.y = Math.sin(t * .25) * .5; g.rotation.x = Math.sin(t * .18) * .08; yor.rotation.y = t * .22;
      cekirdek.rotation.set(t * .3, t * .45, 0); ic.rotation.y = -t * .6;
      hale.material.opacity = .55 + Math.sin(t * 2.2) * .25;
      sinyal.forEach(function (s) {
        s.f += dt * .75; if (s.f > 1) { s.f -= 1; s.k = kenar[(r() * kenar.length) | 0]; }
        s.sp.position.lerpVectors(s.k[0].position, s.k[1].position, s.f); s.sp.material.opacity = Math.sin(s.f * Math.PI);
      });
      dugum.forEach(function (l) { l.forEach(function (m) { m.scale.setScalar(1 + .35 * Math.max(0, Math.sin(t * 2.4 + m.position.y * 3 + m.position.x))); }); });
    } };
  }

  /* =========================================================
     2) İlk iş teklifi — 5 adımda portfolyo merdiveni
     ========================================================= */
  function pencereDoku(tur, no) {
    var h = P.hex;
    return tuval(512, 336, function (x, w, hh) {
      yuvarlak(x, 6, 6, w - 12, hh - 12, 26); x.fillStyle = h.panel; x.fill(); x.lineWidth = 4; x.strokeStyle = h.a; x.globalAlpha = .55; x.stroke(); x.globalAlpha = 1;
      x.fillStyle = h.dim; x.fillRect(8, 8, w - 16, 0);
      [h.err, h.warn, h.ok].forEach(function (c, i) { x.beginPath(); x.arc(38 + i * 26, 36, 8, 0, 7); x.fillStyle = c; x.fill(); });
      x.fillStyle = h.dim; yuvarlak(x, 130, 24, 260, 24, 12); x.fill();
      x.beginPath(); x.arc(w - 44, 36, 20, 0, 7); x.fillStyle = h.a; x.fill();
      x.fillStyle = h.panel; x.font = '700 24px ' + BAS; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(no, w - 44, 37);
      x.textAlign = 'left';
      if (tur === 'kod') {
        var renk = [h.a, h.warn, h.ok, h.a2, h.pink], r = tohum(5);
        for (var i = 0; i < 7; i++) { var g = (i % 3) * 30; x.fillStyle = renk[i % 5]; yuvarlak(x, 40 + g, 82 + i * 32, 60 + r() * 60, 14, 7); x.fill(); x.fillStyle = h.dim; yuvarlak(x, 120 + g + r() * 50, 82 + i * 32, 80 + r() * 150, 14, 7); x.fill(); }
      } else if (tur === 'grafik') {
        [.35, .55, .45, .75, .62, .9].forEach(function (v, i) { x.fillStyle = i === 5 ? h.ok : h.a; yuvarlak(x, 60 + i * 68, 300 - v * 200, 42, v * 200, 8); x.fill(); });
        x.strokeStyle = h.warn; x.lineWidth = 5; x.beginPath(); x.moveTo(80, 230); x.lineTo(150, 190); x.lineTo(220, 205); x.lineTo(290, 140); x.lineTo(360, 160); x.lineTo(430, 92); x.stroke();
      } else if (tur === 'profil') {
        x.beginPath(); x.arc(120, 170, 62, 0, 7); x.fillStyle = h.a; x.fill();
        x.beginPath(); x.arc(120, 152, 22, 0, 7); x.fillStyle = h.panel; x.fill(); x.beginPath(); x.arc(120, 212, 38, Math.PI, 0); x.fill();
        x.fillStyle = h.ink; yuvarlak(x, 210, 118, 210, 22, 11); x.fill(); x.fillStyle = h.dim; yuvarlak(x, 210, 158, 160, 16, 8); x.fill(); yuvarlak(x, 210, 186, 190, 16, 8); x.fill();
        [h.ok, h.warn, h.a].forEach(function (c, i) { x.fillStyle = c; yuvarlak(x, 210 + i * 74, 228, 64, 26, 13); x.fill(); });
      } else if (tur === 'galeri') {
        for (var gy = 0; gy < 2; gy++) for (var gx = 0; gx < 3; gx++) {
          var gr = x.createLinearGradient(0, 80 + gy * 118, 0, 186 + gy * 118); gr.addColorStop(0, [h.a, h.pink, h.ok, h.warn, h.soft, h.a2][gy * 3 + gx]); gr.addColorStop(1, h.dim);
          x.fillStyle = gr; yuvarlak(x, 40 + gx * 148, 80 + gy * 118, 132, 104, 14); x.fill();
        }
      } else {
        x.fillStyle = h.ok; x.beginPath(); x.arc(110, 180, 56, 0, 7); x.fill();
        x.strokeStyle = h.panel; x.lineWidth = 12; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(84, 182); x.lineTo(104, 202); x.lineTo(140, 160); x.stroke();
        x.fillStyle = h.ink; x.font = '700 40px ' + BAS; x.fillText(en ? 'Job offer' : 'İş teklifi', 196, 160);
        x.fillStyle = h.dim; yuvarlak(x, 196, 196, 230, 16, 8); x.fill(); yuvarlak(x, 196, 224, 170, 16, 8); x.fill();
      }
    });
  }
  function yildizSekli(dis, ic) {
    var s = new THREE.Shape();
    for (var i = 0; i < 10; i++) { var a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? ic : dis; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
    return s;
  }
  function sahnePortfolyo() {
    var sc = yeniSahne(), g = new THREE.Group(); sc.add(g); g.position.set(-.2, -.35, 0);
    var kenarMat = mat(P.metal, { roughness: .5 }), paneller = [];
    ['kod', 'grafik', 'profil', 'galeri', 'teklif'].forEach(function (tur, i) {
      var on = new THREE.MeshStandardMaterial({ map: pencereDoku(tur, i + 1), roughness: .55, metalness: .05 });
      var m = new THREE.Mesh(new THREE.BoxGeometry(1.62, 1.06, .06), [kenarMat, kenarMat, kenarMat, kenarMat, on, kenarMat]);
      m.position.set(-2.65 + i * 1.32, -1.15 + i * .62, -i * .38); m.rotation.y = -.32; m.userData.y = m.position.y;
      g.add(m); paneller.push(m);
    });
    var yol = new THREE.CatmullRomCurve3(paneller.map(function (p) { return p.position.clone().add(V(-.15, -.68, .12)); }).concat([paneller[4].position.clone().add(V(.25, .9, .1))]));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(yol, 80, .022, 8, false), mat(P.a, { emissive: P.a, emissiveIntensity: .5, transparent: true, opacity: .7 })));
    var tirman = parilti(P.warn, .5); g.add(tirman);
    var yildiz = new THREE.Mesh(new THREE.ExtrudeGeometry(yildizSekli(.36, .15), { depth: .1, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 2 }), mat(P.warn, { metalness: .6, roughness: .25, emissive: P.warn, emissiveIntensity: .25 }));
    yildiz.position.copy(paneller[4].position).add(V(.25, 1.25, .1)); g.add(yildiz);
    var hale = parilti(P.warn, 1.6); hale.position.copy(yildiz.position); g.add(hale);
    zeminIzgara(sc, -2.2);
    return { kam: V(.5, .75, 6.9), hedef: V(0, .32, 0), sc: sc, guncelle: function (t) {
      paneller.forEach(function (m, i) { m.position.y = m.userData.y + Math.sin(t * 1.3 + i * .9) * .07; m.rotation.y = -.32 + Math.sin(t * .5 + i) * .06; });
      yildiz.rotation.y = t * 1.3; yildiz.position.y = paneller[4].position.y + 1.25 + Math.sin(t * 1.6) * .08; hale.position.copy(yildiz.position);
      hale.material.opacity = .45 + Math.sin(t * 2.5) * .25;
      tirman.position.copy(yol.getPoint((t * .16) % 1)); g.rotation.y = Math.sin(t * .22) * .18;
    } };
  }

  /* =========================================================
     3) Berlin bulut laboratuvarı — sunucu rafları, bulut, TV kulesi
     ========================================================= */
  function sahneBulut() {
    var sc = yeniSahne(), g = new THREE.Group(), r = tohum(23); sc.add(g);
    var govde = mat(P.metal, { roughness: .4, metalness: .5 }), plakaGeo = new THREE.BoxGeometry(.78, .2, .03);
    var plakaMat = mat(P.acik ? P.dim : P.bg2, { roughness: .6 });
    var ledGeo = new THREE.BoxGeometry(.06, .04, .02), ledler = new THREE.InstancedMesh(ledGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), 3 * 7 * 4);
    var plakalar = new THREE.InstancedMesh(plakaGeo, plakaMat, 21), o = new THREE.Object3D(), li = 0, ledVeri = [];
    for (var i = 0; i < 3; i++) {
      var x0 = -1.35 + i * 1.35, raf = new THREE.Mesh(new THREE.BoxGeometry(.92, 2.25, .8), govde); raf.position.set(x0, 0, 0); g.add(raf);
      for (var j = 0; j < 7; j++) {
        var y = -.85 + j * .29;
        o.position.set(x0, y, .41); o.updateMatrix(); plakalar.setMatrixAt(i * 7 + j, o.matrix);
        for (var k = 0; k < 4; k++) { o.position.set(x0 + .14 + k * .075, y, .43); o.updateMatrix(); ledler.setMatrixAt(li, o.matrix); ledVeri.push({ h: 1 + r() * 4, f: r() * 6, c: [P.ok, P.a, P.ok, P.warn][(r() * 4) | 0] }); li++; }
      }
    }
    g.add(plakalar); g.add(ledler);
    var bulut = new THREE.Group(), bMat = mat(P.acik ? P.soft : P.a2, { roughness: .95, metalness: 0, emissive: P.a, emissiveIntensity: P.acik ? .05 : .12, transparent: true, opacity: .93 });
    [[0, 0, 0, .7], [.72, .08, 0, .55], [-.72, .04, .1, .55], [.36, .38, .05, .5], [-.36, .36, 0, .5], [1.22, -.1, 0, .38], [-1.22, -.12, 0, .38]].forEach(function (b) {
      var m = new THREE.Mesh(new THREE.SphereGeometry(b[3], 24, 18), bMat); m.position.set(b[0], b[1], b[2]); bulut.add(m);
    });
    bulut.position.set(0, 2.35, -.2); g.add(bulut);
    var cizgi = [];
    for (var c = 0; c < 3; c++) cizgi.push(-1.35 + c * 1.35, 1.13, 0, (-1.35 + c * 1.35) * .5, 1.85, -.1);
    var lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(cizgi, 3));
    g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: P.a, transparent: true, opacity: .35 })));
    var paket = [], pGeo = new THREE.BoxGeometry(.09, .09, .09);
    for (var p = 0; p < 12; p++) { var yukari = p % 3 !== 0, m2 = new THREE.Mesh(pGeo, mat(yukari ? P.a : P.ok, { emissive: yukari ? P.a : P.ok, emissiveIntensity: .7 })); g.add(m2); paket.push({ m: m2, raf: p % 3, f: r(), yukari: yukari }); }
    var kule = new THREE.Group(), kMat = mat(P.acik ? P.dim : P.soft, { roughness: .6, transparent: true, opacity: .75 });
    var govde2 = new THREE.Mesh(new THREE.CylinderGeometry(.06, .11, 3.4, 12), kMat); govde2.position.y = 1.7; kule.add(govde2);
    var top = new THREE.Mesh(new THREE.SphereGeometry(.34, 24, 18), kMat); top.position.y = 3.1; kule.add(top);
    var anten = new THREE.Mesh(new THREE.CylinderGeometry(.015, .03, 1, 6), kMat); anten.position.y = 3.9; kule.add(anten);
    var isik = parilti(P.err, .4); isik.position.y = 4.42; kule.add(isik);
    kule.position.set(3.4, -1.13, -3.2); sc.add(kule);
    zeminIzgara(sc, -1.13);
    var renk = new THREE.Color();
    return { kam: V(-.3, 1.35, 7.7), hedef: V(.3, 1, 0), sc: sc, guncelle: function (t, dt) {
      g.rotation.y = Math.sin(t * .2) * .28 - .12;
      ledVeri.forEach(function (l, i) { var on = Math.sin(t * l.h + l.f) > -.2; renk.copy(l.c).multiplyScalar(on ? 1 : .18); ledler.setColorAt(i, renk); });
      ledler.instanceColor.needsUpdate = true;
      bulut.position.y = 2.35 + Math.sin(t * .9) * .07; bulut.rotation.y = Math.sin(t * .4) * .15;
      paket.forEach(function (p) {
        p.f = (p.f + dt * .45) % 1; var x0 = -1.35 + p.raf * 1.35, f = p.yukari ? p.f : 1 - p.f;
        p.m.position.set(x0 + (x0 * .5 - x0) * f, 1.13 + .72 * f, -.1 * f); p.m.rotation.set(t * 2, t * 3, 0);
        p.m.scale.setScalar(Math.sin(p.f * Math.PI) * 1.1 + .05);
      });
      isik.material.opacity = Math.sin(t * 3) > .3 ? 1 : .15;
    } };
  }

  /* =========================================================
     4) 2027 Bahar kayıtları — sayfaları çevrilen takvim
     ========================================================= */
  function takvimDoku(ay, yil, son) {
    var h = P.hex;
    return tuval(512, 540, function (x, w, hh) {
      x.fillStyle = h.panel; x.fillRect(0, 0, w, hh);
      x.fillStyle = son ? h.ok : h.a; x.fillRect(0, 0, w, 120);
      x.fillStyle = h.panel; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = '700 58px ' + BAS; x.fillText(ay.toLocaleUpperCase(FE.yerel), w / 2, 64);
      if (son) {
        x.fillStyle = h.ink; x.font = '700 190px ' + BAS; x.fillText(yil, w / 2, 290);
        x.fillStyle = h.ok; yuvarlak(x, 106, 420, 300, 62, 31); x.fill();
        x.fillStyle = h.panel; x.font = '700 30px ' + BAS; x.fillText(en ? 'ENROLLMENT OPEN' : 'KAYITLAR AÇIK', w / 2, 452);
      } else {
        x.fillStyle = h.ink; x.font = '600 34px ' + BAS; x.fillText(yil, w / 2, 160);
        x.font = '500 24px ' + BAS;
        for (var i = 0; i < 30; i++) { var cx = 70 + (i % 7) * 62, cy = 220 + Math.floor(i / 7) * 62; x.fillStyle = h.dim; yuvarlak(x, cx - 24, cy - 22, 48, 44, 8); x.fill(); x.fillStyle = h.ink; x.fillText(i + 1, cx, cy + 1); }
      }
    });
  }
  function sahneTakvim() {
    var sc = yeniSahne(), g = new THREE.Group(); sc.add(g);
    var pano = new THREE.Mesh(new THREE.BoxGeometry(2.7, 3, .12), mat(P.metal, { roughness: .5 })); g.add(pano);
    [-.65, .65].forEach(function (x) { var h = new THREE.Mesh(new THREE.TorusGeometry(.15, .035, 10, 28), mat(P.a2, { metalness: .8, roughness: .2 })); h.position.set(x, 1.45, .14); g.add(h); });
    var ad = function (m) { return new Date(2026, m, 1).toLocaleDateString(FE.yerel, { month: 'long' }); };
    var etiket = [[ad(9), '2026'], [ad(10), '2026'], [ad(11), '2026'], [en ? 'Spring' : 'Bahar', '2027', true]];
    var sayfalar = [];
    etiket.forEach(function (e, i) {
      var geo = new THREE.PlaneGeometry(2.46, 2.6); geo.translate(0, -1.3, 0);
      var m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: takvimDoku(e[0], e[1], e[2]), side: THREE.DoubleSide, roughness: .7 }));
      var pivot = new THREE.Group(); pivot.position.set(0, 1.36, .07 + (etiket.length - i) * .006); pivot.add(m); g.add(pivot); sayfalar.push(pivot);
    });
    var N = 46, yaprak = new THREE.InstancedMesh(new THREE.CircleGeometry(.07, 10), mat(P.pink, { side: THREE.DoubleSide, roughness: .8, emissive: P.pink, emissiveIntensity: .15 }), N);
    var r = tohum(7), yv = [];
    for (var i = 0; i < N; i++) yv.push({ x: (r() - .5) * 8, y: r() * 5 - 2.2, z: (r() - .5) * 3, h: .25 + r() * .35, f: r() * 6, s: .7 + r() * .8 });
    sc.add(yaprak);
    var o = new THREE.Object3D(), CYC = 7.5;
    return { kam: V(0, .15, 7.1), hedef: V(0, -.05, 0), durgunT: 5.2, sc: sc, guncelle: function (t) {
      g.rotation.y = Math.sin(t * .3) * .22 - .1; g.rotation.x = -.06; g.position.y = Math.sin(t * .8) * .05;
      var c = t % CYC;
      sayfalar.forEach(function (p, i) {
        if (i === sayfalar.length - 1) return;
        var bas = .7 + i * 1.15, f = Math.min(Math.max((c - bas) / 1, 0), 1);
        if (c > CYC - .7) f = Math.max(0, 1 - (c - (CYC - .7)) / .6);
        var e = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
        p.rotation.x = -e * Math.PI * 1.93;   /* üstten dönüp panonun arkasına sarkar */
        p.visible = e < .985;
      });
      yv.forEach(function (y, i) {
        var yy = ((y.y - t * y.h) % 5 + 5) % 5 - 2.2;
        o.position.set(y.x + Math.sin(t * .8 + y.f) * .4, yy, y.z); o.rotation.set(t * y.s + y.f, t * .7 * y.s, y.f); o.scale.set(1, .55, 1); o.updateMatrix();
        yaprak.setMatrixAt(i, o.matrix);
      });
      yaprak.instanceMatrix.needsUpdate = true;
    } };
  }

  /* =========================================================
     5) Varşova siber tatbikatı — kalkan kubbe ve saldırılar
     ========================================================= */
  function kalkanSekli() {
    var s = new THREE.Shape();
    s.moveTo(0, .95); s.quadraticCurveTo(.45, .78, .78, .8); s.quadraticCurveTo(.82, -.2, 0, -.95); s.quadraticCurveTo(-.82, -.2, -.78, .8); s.quadraticCurveTo(-.45, .78, 0, .95);
    return s;
  }
  function sahneSiber() {
    var sc = yeniSahne(), g = new THREE.Group(), r = tohum(31); sc.add(g);
    var R = 1.75, ag = new THREE.IcosahedronGeometry(R, 2);
    var kubbe = new THREE.LineSegments(new THREE.WireframeGeometry(ag), new THREE.LineBasicMaterial({ color: P.a, transparent: true, opacity: P.acik ? .45 : .32 }));
    var ic = new THREE.Mesh(new THREE.SphereGeometry(R * .99, 40, 30), mat(P.a, { transparent: true, opacity: P.acik ? .08 : .07, emissive: P.a, emissiveIntensity: .3, depthWrite: false }));
    g.add(kubbe); g.add(ic);
    var amblem = new THREE.Group();
    var kalkan = new THREE.Mesh(new THREE.ExtrudeGeometry(kalkanSekli(), { depth: .16, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 3 }), mat(P.a2, { metalness: .65, roughness: .25, emissive: P.a, emissiveIntensity: .18 }));
    kalkan.position.z = -.08; amblem.add(kalkan);
    var kMat = mat(P.acik ? P.panel : P.bg2, { roughness: .4 });
    var govde = new THREE.Mesh(new THREE.BoxGeometry(.46, .38, .08), kMat); govde.position.set(0, -.16, .16); amblem.add(govde);
    var kanca = new THREE.Mesh(new THREE.TorusGeometry(.15, .045, 10, 24, Math.PI), kMat); kanca.position.set(0, .03, .16); amblem.add(kanca);
    var delik = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .1, 12), mat(P.a, { emissive: P.a, emissiveIntensity: .8 })); delik.rotation.x = Math.PI / 2; delik.position.set(0, -.16, .2); amblem.add(delik);
    amblem.scale.setScalar(.95); g.add(amblem);
    var tarama = new THREE.Mesh(new THREE.TorusGeometry(1, .012, 8, 120), new THREE.MeshBasicMaterial({ color: P.ok, transparent: true, opacity: .85 }));
    tarama.rotation.x = Math.PI / 2; g.add(tarama);
    var saldiri = [], halka = [], hGeo = new THREE.RingGeometry(.05, .085, 28);
    for (var i = 0; i < 14; i++) {
      var sp = parilti(P.err, .32); g.add(sp);
      var yon = V(r() - .5, (r() - .5) * .8, r() - .5).normalize();
      saldiri.push({ sp: sp, yon: yon, d: 3 + r() * 3.5, h: 1.6 + r() * 1.4 });
      var hl = new THREE.Mesh(hGeo, new THREE.MeshBasicMaterial({ color: P.err, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); g.add(hl); halka.push({ m: hl, f: 1 });
    }
    var izgara = new THREE.PolarGridHelper(4.2, 16, 8, 64, P.a, P.a); izgara.material.transparent = true; izgara.material.opacity = P.acik ? .2 : .12; izgara.position.y = -2.05; sc.add(izgara);
    return { kam: V(0, .55, 6.6), hedef: V(0, -.05, 0), sc: sc, guncelle: function (t, dt) {
      kubbe.rotation.y = t * .12; kubbe.rotation.x = Math.sin(t * .2) * .1;
      amblem.rotation.y = Math.sin(t * .7) * .55; amblem.position.y = Math.sin(t * 1.1) * .05;
      var ty = Math.sin(t * .8) * R * .85, tr = Math.sqrt(Math.max(R * R - ty * ty, .01)) * 1.02;
      tarama.position.y = ty; tarama.scale.set(tr, tr, 1);
      saldiri.forEach(function (s, i) {
        s.d -= dt * s.h;
        if (s.d <= R * 1.01) {
          var hl = halka[i]; hl.f = 0; hl.m.position.copy(s.yon).multiplyScalar(R * 1.01); hl.m.lookAt(V(0, 0, 0).add(s.yon.clone().multiplyScalar(5)));
          s.yon = V(r() - .5, (r() - .5) * .8, r() - .5).normalize(); s.d = 4.5 + r() * 2;
        }
        s.sp.position.copy(s.yon).multiplyScalar(s.d); s.sp.material.opacity = Math.min(1, (6.5 - s.d) / 1.5);
      });
      halka.forEach(function (h) { if (h.f < 1) { h.f = Math.min(1, h.f + dt * 1.6); h.m.scale.setScalar(1 + h.f * 6); h.m.material.opacity = 1 - h.f; } });
    } };
  }

  /* =========================================================
     6) Amsterdam oyun jam'i — küp karakterler, 48 saat halkası
     ========================================================= */
  function sahneOyun() {
    var sc = yeniSahne(), g = new THREE.Group(), r = tohum(48); sc.add(g);
    var su = new THREE.Mesh(new THREE.PlaneGeometry(16, 7), mat(P.acik ? P.a : P.soft, { transparent: true, opacity: P.acik ? .16 : .4, metalness: .6, roughness: .25 }));
    su.rotation.x = -Math.PI / 2; su.position.set(0, -1.3, -.5); sc.add(su);
    var evler = new THREE.Group(), pencere = [], pGeo = new THREE.PlaneGeometry(.12, .16);
    for (var e = 0; e < 8; e++) {
      var en0 = .62 + r() * .18, boy = 1.5 + r() * 1.1, ev = new THREE.Group(), eMat = mat(P.acik ? (e % 2 ? P.soft : P.dim) : (e % 2 ? P.dim : P.metal), { roughness: .7 });
      var kutu = new THREE.Mesh(new THREE.BoxGeometry(en0, boy, .6), eMat); kutu.position.y = boy / 2; ev.add(kutu);
      var cati = new THREE.Mesh(new THREE.CylinderGeometry(en0 * .62, en0 * .62, .6, 3), eMat); cati.rotation.set(Math.PI / 2, 0, Math.PI / 2); cati.position.y = boy + en0 * .28; cati.scale.y = 1; ev.add(cati);
      for (var py = 0; py < 3; py++) for (var px = 0; px < 2; px++) {
        var w = new THREE.Mesh(pGeo, new THREE.MeshBasicMaterial({ color: P.warn, transparent: true, opacity: .9 }));
        w.position.set((px - .5) * en0 * .45, boy - .35 - py * .45, .305); ev.add(w); pencere.push({ m: w, f: r() * 6, h: .3 + r() });
      }
      ev.position.set(-4.6 + e * 1.3, -1.3, -4.2); evler.add(ev);
    }
    evler.scale.set(.9, .75, .9); sc.add(evler);
    var tugla = mat(P.a, { roughness: .5 }), tGeo = new THREE.BoxGeometry(.5, .5, .5);
    for (var b = 0; b < 9; b++) { var t0 = new THREE.Mesh(tGeo, b % 2 ? tugla : mat(P.soft, { roughness: .5 })); t0.position.set(-2 + b * .5, -1.05, .55); g.add(t0); }
    var karakter = [];
    [P.a2, P.ok, P.pink].forEach(function (c, i) {
      var k = new THREE.Group(), govde = new THREE.Mesh(new THREE.BoxGeometry(.5, .5, .5), mat(c, { roughness: .35 }));
      k.add(govde);
      var goz = mat(P.acik ? P.ink : P.bg2, { roughness: .3 });
      [-.11, .11].forEach(function (x) { var gz = new THREE.Mesh(new THREE.BoxGeometry(.07, .12, .02), goz); gz.position.set(x, .06, .26); k.add(gz); });
      k.position.set(-1.3 + i * 1.3, -.55, .6); k.userData.f = i * 1.1; g.add(k); karakter.push(k);
    });
    var soru = new THREE.Mesh(new THREE.BoxGeometry(.5, .5, .5), new THREE.MeshStandardMaterial({ map: tuval(128, 128, function (x) {
      x.fillStyle = P.hex.warn; x.fillRect(0, 0, 128, 128); x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 8; x.strokeRect(4, 4, 120, 120);
      x.fillStyle = '#ffffff'; x.font = '700 86px ' + BAS; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 64, 70);
    }), roughness: .4 }));
    soru.position.set(-2.5, 1.35, .2); g.add(soru);
    var para = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .06, 36), mat(P.warn, { metalness: .4, roughness: .3, emissive: P.warn, emissiveIntensity: .3 }));
    para.rotation.x = Math.PI / 2; para.position.set(2.5, 1.45, .2); g.add(para);
    var tetro = new THREE.Group(), tMat = mat(P.a, { emissive: P.a, emissiveIntensity: .2 });
    [[0, 0], [1, 0], [-1, 0], [0, 1]].forEach(function (q) { var c = new THREE.Mesh(new THREE.BoxGeometry(.27, .27, .27), tMat); c.position.set(q[0] * .29, q[1] * .29, 0); tetro.add(c); });
    tetro.position.set(1.4, 2.15, -.4); g.add(tetro);
    var saat = new THREE.Group(), dilim = [], dGeo = new THREE.BoxGeometry(.11, .05, .05);
    for (var s = 0; s < 48; s++) { var a = s / 48 * Math.PI * 2, d = new THREE.Mesh(dGeo, new THREE.MeshBasicMaterial({ color: P.dim })); d.position.set(Math.sin(a) * 1.3, Math.cos(a) * 1.3, 0); d.rotation.z = -a; saat.add(d); dilim.push(d); }
    var baslik = yaziSprite(en ? '48h' : '48 saat', P.hex.ink, .5); baslik.position.y = .12; saat.add(baslik);
    var alt = yaziSprite(en ? '12 games' : '12 oyun', P.hex.a, .26); alt.position.y = -.34; saat.add(alt);
    saat.position.set(0, 1.35, -1.5); g.add(saat);
    return { kam: V(0, .85, 7.4), hedef: V(0, .35, 0), sc: sc, guncelle: function (t) {
      g.rotation.y = Math.sin(t * .25) * .2;
      karakter.forEach(function (k) {
        var z = Math.abs(Math.sin(t * 2.8 + k.userData.f)), ez = Math.pow(1 - z, 6);
        k.position.y = -.55 + z * .75; k.scale.set(1 + ez * .25, 1 - ez * .28, 1 + ez * .25); k.rotation.y = Math.sin(t * 1.4 + k.userData.f) * .4;
      });
      soru.rotation.y = t * 1.1; soru.position.y = 1.35 + Math.sin(t * 1.7) * .1;
      para.rotation.z = t * 2.6; para.position.y = 1.45 + Math.sin(t * 1.9 + 1) * .1;
      tetro.rotation.z = t * .8; tetro.rotation.x = Math.sin(t * .6) * .4;
      var dolu = Math.floor((t * 5) % 56);
      dilim.forEach(function (d, i) { d.material.color.copy(i < dolu ? (i % 12 === 11 ? P.ok : P.warn) : P.dim); });
      pencere.forEach(function (p) { p.m.material.opacity = Math.sin(t * p.h + p.f) > -.6 ? .9 : .25; });
      su.material.opacity = (P.acik ? .15 : .38) + Math.sin(t * 1.3) * .04;
    } };
  }

  var SAHNELER = {
    'buyuk-dil-modelleri-sinifta': sahneYZ,
    'ilk-is-teklifi-portfolyo': sahnePortfolyo,
    'berlin-laboratuvar-haftasi': sahneBulut,
    'bahar-2027-kayitlari': sahneTakvim,
    'varsova-siber-tatbikat': sahneSiber,
    'amsterdam-oyun-jam': sahneOyun
  };

  /* =========================================================
     Kapak yöneticisi
     ========================================================= */
  var kapaklar = [];
  var io = new IntersectionObserver(function (l) {
    l.forEach(function (g) { var k = g.target.__k3; if (!k) return; k.gor = g.isIntersecting; if (reduce && k.gor) kare(k, 0); });
  }, { rootMargin: '120px' });

  function temizle(sc) {
    sc.traverse(function (o) {
      if (o.geometry) o.geometry.dispose();
      (Array.isArray(o.material) ? o.material : o.material ? [o.material] : []).forEach(function (m) { if (m.map && m.map !== PARLAK) m.map.dispose(); m.dispose(); });
    });
    if (sc.background && sc.background.dispose) sc.background.dispose();
  }

  function kur(svg) {
    if (svg.__k3) return;
    var yap = SAHNELER[svg.getAttribute('data-yazi')]; if (!yap) return;
    var kutu = svg.parentNode, cv = document.createElement('canvas');
    cv.className = 'kapak kapak3d'; cv.setAttribute('aria-hidden', 'true');
    kutu.insertBefore(cv, svg.nextSibling);
    var k = { svg: svg, cv: cv, ctx: cv.getContext('2d'), kutu: kutu, yap: yap, s: null, gor: false, w: 0, h: 0,
      mx: 0, my: 0, tmx: 0, tmy: 0, hiz: 1, thiz: 1, t: 0, ilk: true, kam: new THREE.PerspectiveCamera(35, 1.6, .1, 60) };
    svg.__k3 = cv.__k3 = k;
    var olay = kutu.closest('.post, .post-feature, .a-cover') || kutu;
    olay.addEventListener('mousemove', function (e) {
      var b = kutu.getBoundingClientRect();
      k.tmx = ((e.clientX - b.left) / b.width - .5) * 2; k.tmy = ((e.clientY - b.top) / b.height - .5) * 2; k.thiz = 2.2;
      if (reduce) kare(k, 0);
    });
    olay.addEventListener('mouseleave', function () { k.tmx = k.tmy = 0; k.thiz = 1; if (reduce) kare(k, 0); });
    io.observe(cv); kapaklar.push(k);
  }

  function kare(k, dt) {
    var w = Math.max(2, Math.round(k.kutu.clientWidth * DPR)), h = Math.max(2, Math.round(k.kutu.clientHeight * DPR));
    if (w !== k.w || h !== k.h) { k.w = k.cv.width = w; k.h = k.cv.height = h; }
    if (w > tuvalW || h > tuvalH) { tuvalW = Math.max(w, tuvalW); tuvalH = Math.max(h, tuvalH); renderer.setSize(tuvalW, tuvalH, false); }
    if (!k.s) { k.s = k.yap(); if (reduce) k.t = k.s.durgunT || 2.4; }
    if (reduce) { k.mx = k.tmx; k.my = k.tmy; k.s.guncelle(k.t, 0); }
    else {
      k.hiz += (k.thiz - k.hiz) * .05; k.mx += (k.tmx - k.mx) * .08; k.my += (k.tmy - k.my) * .08;
      k.t += dt * k.hiz; k.s.guncelle(k.t, dt * k.hiz);
    }
    var cam = k.kam, s = k.s; cam.aspect = w / h;
    var olc = Math.max(1.1, 1.7 / cam.aspect), ofs = s.kam.clone().sub(s.hedef).multiplyScalar(olc);
    cam.position.copy(s.hedef).add(ofs).add(V(k.mx * .8 + (reduce ? 0 : Math.sin(k.t * .3) * .15), -k.my * .45, 0));
    cam.lookAt(s.hedef); cam.updateProjectionMatrix();
    renderer.setViewport(0, 0, w, h); renderer.setScissor(0, 0, w, h);
    renderer.render(s.sc, cam);
    k.ctx.drawImage(renderer.domElement, 0, tuvalH - h, w, h, 0, 0, w, h);
    if (k.ilk) { k.ilk = false; k.cv.classList.add('hazir'); }
  }

  function bak(kok) {
    if (kok.matches && kok.matches('svg.kapak[data-yazi]')) kur(kok);
    if (kok.querySelectorAll) Array.prototype.forEach.call(kok.querySelectorAll('svg.kapak[data-yazi]'), kur);
  }

  var son = 0;
  function dongu(zaman) {
    requestAnimationFrame(dongu);
    if (document.hidden || zaman - son < 30) return;
    var dt = Math.min((zaman - son) / 1000, .1); son = zaman;
    for (var i = kapaklar.length - 1; i >= 0; i--) {
      var k = kapaklar[i];
      if (!k.cv.isConnected) { io.unobserve(k.cv); if (k.s) temizle(k.s.sc); kapaklar.splice(i, 1); continue; }
      if (k.gor) kare(k, dt);
    }
  }

  function basla() {
    P = palet();
    bak(document);
    new MutationObserver(function (l) {
      l.forEach(function (m) { for (var i = 0; i < m.addedNodes.length; i++) if (m.addedNodes[i].nodeType === 1) bak(m.addedNodes[i]); });
      if (reduce) kapaklar.forEach(function (k) { if (!k.cv.isConnected) { io.unobserve(k.cv); if (k.s) { temizle(k.s.sc); k.s = null; } } });
    }).observe(document.body, { childList: true, subtree: true });
    if (!reduce) requestAnimationFrame(dongu);
  }
  /* Tema değişince sahneleri yeni renklerle yeniden kur */
  document.addEventListener('fe:tema', function () {
    P = palet();
    kapaklar.forEach(function (k) { if (k.s) { temizle(k.s.sc); k.s = null; } if (reduce && k.gor) kare(k, 0); });
  });
  if (reduce) addEventListener('resize', function () { kapaklar.forEach(function (k) { if (k.gor) kare(k, 0); }); });
  /* Kapaklardaki yazılar başlık fontunu kullanır: yüklenmesini bekle */
  if (document.fonts && document.fonts.load) Promise.race([document.fonts.load('600 40px "Space Grotesk"'), new Promise(function (ok) { setTimeout(ok, 1500); })]).then(basla, basla);
  else basla();
})();
