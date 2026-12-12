/* =========================================================
   ŞABLON 3 — kure3d.js
   Anasayfa hero: noktalardan oluşan 3D dünya küresi (Three.js).
   - Kıtalar: kara.js maskesinden örneklenen noktalar
   - Samsun'dan Amsterdam, Berlin ve Varşova'ya ışık yayları,
     yaylarda akan veri paketleri
   - 68 ülkeye uzanan sönük yaylar, atmosfer parlaması
   - Yavaşça salınır, fareyle eğilir, sürüklenerek çevrilir
   - Ekran dışındayken durur; renkler temaya uyar
   WebGL yoksa çalışmaz; hero'daki 2D ağ (main.js) görünür.
   "Hareketi azalt" açıksa küre tek kare olarak, durağan çizilir.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE, THREE = window.THREE;
  var hero = document.querySelector('.hero'), net = document.getElementById('net');
  var reduce = window.FE.azHareket();
  if (!hero || !THREE || !window.FE_KARA) return;

  var tuval = document.createElement('canvas');
  var renderer;
  /* WebGL var mı? (yoksa Three.js'i hiç başlatma) */
  try { var dene = document.createElement('canvas'); if (!(dene.getContext('webgl2') || dene.getContext('webgl'))) return; } catch (e) { return; }
  try {
    renderer = new THREE.WebGLRenderer({ canvas: tuval, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return; }
  if (!renderer.getContext()) return;
  tuval.className = 'globe';
  tuval.setAttribute('aria-hidden', 'true');
  hero.insertBefore(tuval, hero.firstChild);
  hero.classList.add('has-globe');
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  var pitchG = new THREE.Group(), yawG = new THREE.Group();
  scene.add(pitchG); pitchG.add(yawG);

  /* ---------- Renkler (tema) ---------- */
  function rgb(ad) { var p = FE.renk(ad).split(',').map(function (x) { return +x / 255; }); return new THREE.Color(p[0], p[1], p[2]); }
  function hex(ad) { return new THREE.Color(FE.renk(ad) || '#131a2c'); }

  /* ---------- Yardımcılar ---------- */
  var R = 1, RAD = Math.PI / 180;
  function nokta(lat, lon, r) {
    var phi = (90 - lat) * RAD, th = (lon + 180) * RAD; r = r || R;
    return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
  }
  var kara = atob(window.FE_KARA);
  function karadaMi(lat, lon) {
    var x = Math.min(359, Math.floor(lon + 180)), y = Math.min(179, Math.floor(90 - lat)), i = y * 360 + x;
    return (kara.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1;
  }
  /* yuvarlak nokta dokusu */
  function daireDoku(yumusak) {
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(yumusak ? 0.25 : 0.62, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.beginPath(); x.arc(32, 32, 32, 0, Math.PI * 2); x.fill();
    var t = new THREE.CanvasTexture(c); return t;
  }
  var dokuNokta = daireDoku(false), dokuParlak = daireDoku(true);

  /* ---------- Kıta noktaları (Fibonacci küresi) ---------- */
  var N = window.innerWidth < 700 ? 14000 : 30000, poz = [], olc = [];
  var altin = Math.PI * (3 - Math.sqrt(5));
  for (var i = 0; i < N; i++) {
    var y = 1 - (i / (N - 1)) * 2, rr = Math.sqrt(1 - y * y), th = altin * i;
    var lat = Math.asin(y) / RAD, lon = ((Math.atan2(Math.sin(th) * rr, Math.cos(th) * rr) / RAD) + 540) % 360 - 180;
    if (!karadaMi(lat, lon)) continue;
    var v = nokta(lat, lon, R * 1.001);
    poz.push(v.x, v.y, v.z);
  }
  var gNokta = new THREE.BufferGeometry();
  gNokta.setAttribute('position', new THREE.Float32BufferAttribute(poz, 3));
  var mNokta = new THREE.PointsMaterial({ size: 0.0145, map: dokuNokta, transparent: true, depthWrite: false, opacity: 0.95, sizeAttenuation: true });
  yawG.add(new THREE.Points(gNokta, mNokta));

  /* Arka yüzü gizleyen iç küre */
  var mIc = new THREE.MeshBasicMaterial({ color: 0x131a2c });
  yawG.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.995, 64, 48), mIc));

  /* Enlem / boylam çizgileri (çok sönük) */
  var mIzgara = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.08, depthWrite: false });
  for (var la = -60; la <= 60; la += 30) {
    var pts = []; for (var lo = -180; lo <= 180; lo += 4) pts.push(nokta(la, lo, R * 1.0005));
    yawG.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mIzgara));
  }
  for (var bo = -180; bo < 180; bo += 30) {
    var pts2 = []; for (var la2 = -90; la2 <= 90; la2 += 4) pts2.push(nokta(la2, bo, R * 1.0005));
    yawG.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts2), mIzgara));
  }

  /* Atmosfer: kenarlarda parlayan dış küre */
  var mAtmos = new THREE.ShaderMaterial({
    uniforms: { renk: { value: new THREE.Color(0x8fb8de) }, guc: { value: 1 } },
    vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 renk; uniform float guc; varying vec3 vN; void main(){ float i = pow(clamp(0.6 - dot(vN, vec3(0.0,0.0,1.0)), 0.0, 1.0), 5.0); gl_FragColor = vec4(renk, i * guc); }',
    side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
  });
  pitchG.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.07, 64, 48), mAtmos));

  /* ---------- Şehirler + yaylar ---------- */
  var SEHIR = [
    { ad: 'Samsun', alt: 'Merkez', lat: 41.29, lon: 36.33, ev: true },
    { ad: 'Amsterdam', lat: 52.37, lon: 4.90, sol: true },
    { ad: 'Berlin', lat: 52.52, lon: 13.40 },
    { ad: 'Varşova', lat: 52.23, lon: 21.01 }
  ];
  var mYay = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.95, depthWrite: false });
  var mYaySonuk = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.22, depthWrite: false });
  var mPaket = new THREE.SpriteMaterial({ map: dokuParlak, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  var mSehir = new THREE.MeshBasicMaterial({ color: 0xffffff });
  var mHalka = new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false });
  var yaylar = [], paketler = [], halkalar = [];

  function egri(a, b) {
    var va = nokta(a.lat, a.lon, R * 1.002), vb = nokta(b.lat, b.lon, R * 1.002);
    var mesafe = va.distanceTo(vb), orta = va.clone().add(vb).normalize().multiplyScalar(R + mesafe * 0.42);
    return new THREE.QuadraticBezierCurve3(va, orta, vb);
  }
  var ev = SEHIR[0];
  SEHIR.forEach(function (s, i) {
    var v = nokta(s.lat, s.lon, R * 1.003);
    var m = new THREE.Mesh(new THREE.SphereGeometry(s.ev ? 0.014 : 0.009, 16, 12), mSehir);
    m.position.copy(v); yawG.add(m);
    var h = new THREE.Mesh(new THREE.RingGeometry(0.014, 0.017, 40), mHalka.clone());
    h.position.copy(v); h.lookAt(v.clone().multiplyScalar(2)); yawG.add(h);
    halkalar.push({ m: h, faz: i * 0.6 });
    s.v = v;
    if (s.ev) return;
    var c = egri(ev, s);
    var g = new THREE.TubeGeometry(c, 80, 0.0032, 6, false);
    var yay = new THREE.Mesh(g, mYay); yay.geometry.setDrawRange(0, 0); yawG.add(yay);
    yaylar.push({ m: yay, toplam: g.index.count, gecikme: 0.5 + i * 0.35 });
    for (var p = 0; p < 2; p++) {
      var sp = new THREE.Sprite(mPaket); sp.scale.setScalar(0.045); yawG.add(sp);
      paketler.push({ m: sp, egri: c, hiz: 0.32, faz: p * 0.5, gecikme: 1.4 + i * 0.35 });
    }
  });

  /* 68 ülkeye uzanan sönük yaylar (tohumlanmış rastgele kara noktaları) */
  var tohum = 7;
  function rnd() { tohum = (tohum * 16807) % 2147483647; return tohum / 2147483647; }
  var hedef = 0, deneme = 0;
  while (hedef < 26 && deneme++ < 4000) {
    var la3 = -50 + rnd() * 115, lo3 = -170 + rnd() * 340;
    if (!karadaMi(la3, lo3) || (lo3 > -15 && lo3 < 45 && la3 > 35)) continue;
    var c2 = egri(ev, { lat: la3, lon: lo3 });
    yawG.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(c2.getPoints(60)), mYaySonuk));
    if (hedef % 3 === 0) {
      var sp2 = new THREE.Sprite(mPaket); sp2.scale.setScalar(0.03); yawG.add(sp2);
      paketler.push({ m: sp2, egri: c2, hiz: 0.12 + rnd() * 0.08, faz: rnd(), gecikme: 2, sonuk: true });
    }
    hedef++;
  }

  /* ---------- Şehir etiketleri (HTML) ---------- */
  var etiketKutu = document.createElement('div');
  etiketKutu.className = 'globe-labels';
  etiketKutu.setAttribute('aria-hidden', 'true');
  SEHIR.forEach(function (s) {
    var e = document.createElement('span');
    e.className = 'g-label' + (s.ev ? ' home' : '') + (s.sol ? ' left' : '');
    e.innerHTML = s.ad + (s.alt ? '<small>' + s.alt + '</small>' : '');
    etiketKutu.appendChild(e); s.el = e;
  });
  hero.insertBefore(etiketKutu, tuval.nextSibling);

  /* ---------- Yönelim: Avrupa + Türkiye kameraya, ufkun hemen üstünde ---------- */
  var oLat = 47, oLon = 22, ust = 55 * RAD;   /* Avrupa küre yüzeyinde 55° yükseklikte dursun */
  var v0 = nokta(0, oLon);
  var yaw0 = Math.atan2(-v0.x, v0.z), pitch0 = oLat * RAD - ust;   /* x ekseninde + dönüş yüksekliği azaltır */
  var surY = 0, surX = 0, hizY = 0, hizX = 0, egY = 0, egX = 0, hedefEgY = 0, hedefEgX = 0;

  function temaUygula() {
    var a = rgb('a'), a2 = rgb('a2'), acik = FE.tema && FE.tema() === 'acik';
    mNokta.color.copy(a2);
    mIc.color.copy(hex('bg-2'));
    mIzgara.color.copy(a); mIzgara.opacity = acik ? 0.12 : 0.08;
    mAtmos.uniforms.renk.value.copy(a); mAtmos.uniforms.guc.value = acik ? 0.9 : 0.7;
    mAtmos.blending = acik ? THREE.NormalBlending : THREE.AdditiveBlending; mAtmos.needsUpdate = true;
    mYay.color.copy(acik ? a : a2);
    mYaySonuk.color.copy(a);
    mPaket.color.copy(acik ? a : new THREE.Color(1, 1, 1));
    mPaket.blending = acik ? THREE.NormalBlending : THREE.AdditiveBlending; mPaket.needsUpdate = true;
    mSehir.color.copy(acik ? a : new THREE.Color(0xf1f4f8));
    halkalar.forEach(function (h) { h.m.material.color.copy(a); });
  }
  temaUygula();
  document.addEventListener('fe:tema', function () { temaUygula(); ciz(performance.now()); });

  /* ---------- Boyut: küre hero'nun altından ufuk gibi yükselir ---------- */
  var W, H, cap;
  function boyut() {
    W = hero.clientWidth; H = hero.clientHeight;
    renderer.setSize(W, H, false);
    var icerik = hero.querySelector('.hero-actions'), alt = icerik ? icerik.getBoundingClientRect().bottom - hero.getBoundingClientRect().top : H * 0.6;
    cap = Math.max(W * 0.48, 430);
    var tepe = Math.max(H * 0.55, alt + 40);
    var D = H / (2 * Math.tan(camera.fov / 2 * RAD) * cap);   /* 1 birim = cap piksel */
    var k = (tepe + cap - H / 2) / cap;
    camera.aspect = W / H; camera.position.set(0, k, D + 0); camera.lookAt(0, k, 0);
    camera.updateProjectionMatrix();
  }
  boyut();
  addEventListener('resize', function () { boyut(); ciz(performance.now()); });

  /* ---------- Etkileşim: fareyle eğme + sürükleyerek çevirme ---------- */
  var surukle = null;
  hero.addEventListener('pointermove', function (e) {
    var r = hero.getBoundingClientRect();
    hedefEgY = ((e.clientX - r.left) / r.width - 0.5) * 0.25;
    hedefEgX = ((e.clientY - r.top) / r.height - 0.5) * 0.08;
    if (surukle) {
      var dx = e.clientX - surukle.x, dy = e.clientY - surukle.y;
      hizY = dx * 0.0035; hizX = dy * 0.002;
      surY += hizY; surX = Math.max(-0.35, Math.min(0.35, surX + hizX));
      surukle.x = e.clientX; surukle.y = e.clientY;
    }
  });
  hero.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || e.target.closest('a, button, input')) return;
    surukle = { x: e.clientX, y: e.clientY }; hero.classList.add('dragging');
  });
  addEventListener('pointerup', function () { surukle = null; hero.classList.remove('dragging'); });
  hero.addEventListener('pointerleave', function () { hedefEgY = hedefEgX = 0; });

  /* ---------- Çizim döngüsü ---------- */
  var t0 = performance.now(), calisiyor = true, son = t0;
  var gecici = new THREE.Vector3(), kameraYonu = new THREE.Vector3();
  function ciz(now) {
    var t = (now - t0) / 1000, dt = Math.min((now - son) / 1000, 0.05); son = now;
    /* sürükleme ataleti ve yavaşça yerine dönme */
    if (!surukle) { surY += hizY; surX += hizX; hizY *= 0.94; hizX *= 0.9; surY *= 0.985; surX *= 0.95; }
    egY += (hedefEgY - egY) * 0.05; egX += (hedefEgX - egX) * 0.05;
    yawG.rotation.y = yaw0 + Math.sin(t * 0.12) * 0.22 + surY + egY;
    pitchG.rotation.x = pitch0 + surX + egX;
    /* açılışta küre aşağıdan yükselir */
    var giris = Math.min(t / 1.6, 1), e3 = 1 - Math.pow(1 - giris, 3);
    pitchG.position.y = (1 - e3) * -0.35; pitchG.scale.setScalar(0.92 + e3 * 0.08);
    mNokta.opacity = 0.95 * e3;
    /* yaylar çizilerek uzar */
    yaylar.forEach(function (y) {
      var p = Math.max(0, Math.min((t - y.gecikme) / 1.1, 1)), e = 1 - Math.pow(1 - p, 3);
      y.m.geometry.setDrawRange(0, Math.floor(y.toplam * e / 3) * 3);
    });
    paketler.forEach(function (p) {
      var g = t - p.gecikme;
      if (g < 0) { p.m.visible = false; return; }
      p.m.visible = true;
      var u = (g * p.hiz + p.faz) % 1;
      p.m.position.copy(p.egri.getPoint(u));
      var s = Math.sin(u * Math.PI);
      p.m.material.opacity = p.sonuk ? s * 0.6 : s;
    });
    halkalar.forEach(function (h) {
      var f = ((t * 0.7 + h.faz) % 1);
      h.m.scale.setScalar(1 + f * 1.1); h.m.material.opacity = (1 - f) * 0.7 * e3;
    });
    renderer.render(scene, camera);
    /* etiketler: ön yüzdeyse göster */
    camera.getWorldDirection(kameraYonu);
    SEHIR.forEach(function (s) {
      gecici.copy(s.v); yawG.localToWorld(gecici);
      var normal = gecici.clone().sub(pitchG.getWorldPosition(new THREE.Vector3())).normalize();
      var gorunur = normal.dot(camera.position.clone().sub(gecici).normalize()) > 0.15;
      gecici.project(camera);
      s.el.style.transform = 'translate(' + ((gecici.x + 1) / 2 * W).toFixed(1) + 'px,' + ((1 - gecici.y) / 2 * H).toFixed(1) + 'px)';
      s.el.style.opacity = gorunur && t > 1.6 ? 1 : 0;
    });
  }
  if (reduce) {   /* durağan tek kare */
    t0 = performance.now() - 60000;
    ciz(performance.now());
    document.addEventListener('fe:tema', function () { ciz(performance.now()); });
    if (net) net.classList.add('dim');
    return;
  }
  function dongu(now) {
    if (!calisiyor) return;
    ciz(now);
    requestAnimationFrame(dongu);
  }
  new IntersectionObserver(function (g) {
    var once = calisiyor;
    calisiyor = g[0].isIntersecting && !document.hidden;
    if (calisiyor && !once) { son = performance.now(); requestAnimationFrame(dongu); }
  }).observe(hero);
  document.addEventListener('visibilitychange', function () {
    var once = calisiyor; calisiyor = !document.hidden && hero.getBoundingClientRect().bottom > 0;
    if (calisiyor && !once) { son = performance.now(); requestAnimationFrame(dongu); }
  });
  requestAnimationFrame(dongu);
  if (net) net.classList.add('dim');
})();
