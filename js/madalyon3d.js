/* =========================================================
   ŞABLON 3 — madalyon3d.js
   Hakkımızda hero'su: mühür amblemi, kalınlığı olan dönen
   3D bir madalyon (Three.js).
   - Gövde: metal disk, kabarık dış ve iç halka
   - Ön yüz: halka yazısı (tuvalde çizilir) + kabartma F ve düğümler
   - Arka yüz: kuruluş yılı ve dört şehir
   - Yavaşça döner, fareyle eğilir, sürüklenerek çevrilir
   WebGL yoksa #madalyon içindeki düz SVG logo CSS ile döner.
   "Hareketi azalt" açıksa tek kare, durağan çizilir.
   ========================================================= */
(function () {
  'use strict';
  var FE = window.FE, THREE = window.THREE;
  var kutu = document.getElementById('madalyon');
  if (!kutu || !THREE) return;
  try { var dene = document.createElement('canvas'); if (!(dene.getContext('webgl2') || dene.getContext('webgl'))) return; } catch (e) { return; }
  var reduce = window.FE.azHareket();

  var renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  kutu.classList.add('is-3d');
  kutu.appendChild(renderer.domElement);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, 4.6);

  /* ---------- Ortam yansıması: basit bir stüdyo ---------- */
  (function () {
    var env = new THREE.Scene();
    var g = new THREE.SphereGeometry(10, 32, 16), renk = [], ust = new THREE.Color(0xdbe8f6), alt = new THREE.Color(0x0b1020);
    for (var i = 0; i < g.attributes.position.count; i++) {
      var y = g.attributes.position.getY(i) / 10, c = alt.clone().lerp(ust, Math.pow((y + 1) / 2, 1.6));
      renk.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(renk, 3));
    env.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    [[-4, 3, 4, 6, 1.2], [5, 1, 2, 2, 4], [0, -2, 6, 8, .6]].forEach(function (p) {
      var m = new THREE.Mesh(new THREE.PlaneGeometry(p[3], p[4]), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
      m.position.set(p[0], p[1], p[2]); m.lookAt(0, 0, 0); env.add(m);
    });
    var pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(env, 0.03).texture;
    pm.dispose();
  })();

  scene.add(new THREE.AmbientLight(0xffffff, 0.25));
  var isik = new THREE.PointLight(0xbfd9f2, 1.4, 12);
  isik.position.set(1.5, 1.5, 3); scene.add(isik);

  /* ---------- Malzemeler ---------- */
  var gumus = new THREE.MeshStandardMaterial({ color: 0xe4ebf3, metalness: 1, roughness: 0.24 });
  var buz = new THREE.MeshStandardMaterial({ color: 0x9cc2e6, metalness: 1, roughness: 0.3 });
  var lacivert = new THREE.MeshStandardMaterial({ color: 0x141c30, metalness: 0.6, roughness: 0.45 });

  /* ---------- Yüz dokuları (2D tuvalde çizilir) ---------- */
  var BOY = 1024, OLC = BOY / 120;   /* SVG 120 birim → tuval */
  function tuval() { var c = document.createElement('canvas'); c.width = c.height = BOY; return c; }
  function yaziYay(x, metin, r, ortaAci, aralik, alt) {
    /* metni bir çember yayına harf harf diz */
    x.save(); x.translate(BOY / 2, BOY / 2);
    var genis = [], toplam = 0;
    for (var i = 0; i < metin.length; i++) { var w = x.measureText(metin[i]).width + aralik; genis.push(w); toplam += w; }
    var a = ortaAci - (alt ? -1 : 1) * toplam / r / 2;
    for (var j = 0; j < metin.length; j++) {
      var d = genis[j] / r, aci = a + (alt ? -1 : 1) * d / 2;
      x.save(); x.rotate(aci);
      x.translate(0, alt ? r : -r);
      x.fillText(metin[j], 0, 0);
      x.restore();
      a += (alt ? -1 : 1) * d;
    }
    x.restore();
  }
  function zemin(x) {
    var g = x.createRadialGradient(BOY * .42, BOY * .35, 0, BOY / 2, BOY / 2, BOY / 2);
    g.addColorStop(0, '#1d2742'); g.addColorStop(1, '#0d1322');
    x.fillStyle = g; x.fillRect(0, 0, BOY, BOY);
    x.strokeStyle = 'rgba(143,184,222,.45)'; x.lineWidth = .7 * OLC;
    x.beginPath(); x.arc(BOY / 2, BOY / 2, 53.5 * OLC, 0, Math.PI * 2); x.stroke();
  }
  function onYuz() {
    var c = tuval(), x = c.getContext('2d');
    zemin(x);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '600 ' + (7.6 * OLC) + 'px "Space Grotesk", Arial, sans-serif';
    x.fillStyle = '#d5e0ec';
    yaziYay(x, 'FERHAT EĞİTİM KURUMLARI', 45.5 * OLC, 0, 1.5 * OLC, false);
    x.fillStyle = '#8fb8de';
    yaziYay(x, 'SAMSUN · 2004', 45.5 * OLC, 0, 2.6 * OLC, true);
    x.fillStyle = '#8fb8de';
    [[-1], [1]].forEach(function (k) {
      x.save(); x.translate(BOY / 2 + k[0] * 45.5 * OLC, BOY / 2 + 9 * OLC); x.rotate(Math.PI / 4);
      x.fillRect(-1.1 * OLC, -1.1 * OLC, 2.2 * OLC, 2.2 * OLC); x.restore();
    });
    /* iç disk */
    var g = x.createRadialGradient(BOY * .45, BOY * .42, 0, BOY / 2, BOY / 2, 33 * OLC);
    g.addColorStop(0, '#1a2440'); g.addColorStop(1, '#111829');
    x.fillStyle = g; x.beginPath(); x.arc(BOY / 2, BOY / 2, 33 * OLC, 0, Math.PI * 2); x.fill();
    /* ince ağ deseni */
    x.strokeStyle = 'rgba(143,184,222,.10)'; x.lineWidth = 1.2;
    for (var i = -30; i <= 30; i += 6) {
      x.beginPath(); x.moveTo(BOY / 2 + i * OLC, BOY / 2 - 31 * OLC); x.lineTo(BOY / 2 + i * OLC, BOY / 2 + 31 * OLC); x.stroke();
      x.beginPath(); x.moveTo(BOY / 2 - 31 * OLC, BOY / 2 + i * OLC); x.lineTo(BOY / 2 + 31 * OLC, BOY / 2 + i * OLC); x.stroke();
    }
    var t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
  }
  function arkaYuz() {
    var c = tuval(), x = c.getContext('2d');
    zemin(x);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '600 ' + (6.6 * OLC) + 'px "Space Grotesk", Arial, sans-serif';
    x.fillStyle = '#c9d6e6';
    var sehirler = ['SAMSUN', 'AMSTERDAM', 'BERLIN', FE.t('VARŞOVA')].join(' · ');
    yaziYay(x, sehirler, 46 * OLC, 0, 1.4 * OLC, false);
    x.fillStyle = '#8fb8de';
    yaziYay(x, FE.dil === 'en' ? 'NETWORK OF KNOWLEDGE' : 'BİLGİNİN AĞI', 46 * OLC, 0, 2.2 * OLC, true);
    /* dört şehir: Samsun'dan çıkan bağlantılar */
    var cx = BOY / 2, cy = BOY / 2;
    var n = [[-18, -14], [-6, -20], [6, -18], [18, -5]];
    x.strokeStyle = 'rgba(143,184,222,.7)'; x.lineWidth = 1.1 * OLC; x.lineCap = 'round';
    n.slice(0, 3).forEach(function (p) {
      x.beginPath(); x.moveTo(cx + n[3][0] * OLC, cy + n[3][1] * OLC);
      x.quadraticCurveTo(cx + (p[0] + n[3][0]) / 2 * OLC, cy + (Math.min(p[1], n[3][1]) - 9) * OLC, cx + p[0] * OLC, cy + p[1] * OLC); x.stroke();
    });
    n.forEach(function (p, i) {
      x.beginPath(); x.arc(cx + p[0] * OLC, cy + p[1] * OLC, (i === 3 ? 2.8 : 1.9) * OLC, 0, Math.PI * 2);
      x.fillStyle = i === 3 ? '#f1f4f8' : '#8fb8de'; x.fill();
    });
    x.fillStyle = '#eef3f9';
    x.font = '500 ' + (14 * OLC) + 'px "Space Grotesk", Arial, sans-serif';
    x.fillText('2004', cx, cy + 9 * OLC);
    x.fillStyle = '#8fb8de';
    x.font = '500 ' + (3.4 * OLC) + 'px "Inter", Arial, sans-serif';
    x.fillText(FE.dil === 'en' ? 'FOUNDED IN SAMSUN' : 'SAMSUN’DA KURULDU', cx, cy + 20 * OLC);
    var t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
  }

  /* ---------- Gövde ---------- */
  var madalyon = new THREE.Group(); scene.add(madalyon);
  var KAL = 0.13;   /* kalınlık */
  var kenar = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, KAL, 128, 1, true), gumus);
  kenar.rotation.x = Math.PI / 2; madalyon.add(kenar);
  var onMat = new THREE.MeshStandardMaterial({ metalness: 0.35, roughness: 0.5 });
  var arkaMat = new THREE.MeshStandardMaterial({ metalness: 0.35, roughness: 0.5 });
  var on = new THREE.Mesh(new THREE.CircleGeometry(1, 128), onMat); on.position.z = KAL / 2; madalyon.add(on);
  var arka = new THREE.Mesh(new THREE.CircleGeometry(1, 128), arkaMat); arka.position.z = -KAL / 2; arka.rotation.y = Math.PI; madalyon.add(arka);
  function halka(r, kalin, z, mat) { var m = new THREE.Mesh(new THREE.TorusGeometry(r, kalin, 20, 160), mat); m.position.z = z; madalyon.add(m); return m; }
  halka(0.985, 0.04, KAL / 2, gumus); halka(0.985, 0.04, -KAL / 2, gumus);
  var IC = 33 / 58;
  halka(IC, 0.012, KAL / 2 + 0.005, buz); halka(IC, 0.012, -KAL / 2 - 0.005, buz);

  /* ---------- Kabartma F + düğümler (ön yüz) ---------- */
  var S = 1 / 58;
  function p(x, y) { return new THREE.Vector2((x - 60) * S, (60 - y) * S); }
  function kapsul(a, b, r) {
    var d = b.clone().sub(a).normalize(), n = new THREE.Vector2(-d.y, d.x), aci = Math.atan2(n.y, n.x);
    var sh = new THREE.Shape();
    sh.moveTo(a.x + n.x * r, a.y + n.y * r);
    sh.lineTo(b.x + n.x * r, b.y + n.y * r);
    sh.absarc(b.x, b.y, r, aci, aci - Math.PI, true);
    sh.lineTo(a.x - n.x * r, a.y - n.y * r);
    sh.absarc(a.x, a.y, r, aci + Math.PI, aci, true);
    return sh;
  }
  var r = 3.25 * S;
  var fGeo = new THREE.ExtrudeGeometry([kapsul(p(48, 78), p(48, 42), r), kapsul(p(48, 42), p(72, 42), r), kapsul(p(48, 60), p(66, 60), r)],
    { depth: 0.05, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.012, bevelSegments: 4, curveSegments: 24 });
  var fMesh = new THREE.Mesh(fGeo, gumus); fMesh.position.z = KAL / 2; madalyon.add(fMesh);
  [[72, 42], [66, 60], [48, 42]].forEach(function (k) {
    var q = p(k[0], k[1]);
    var dolgu = new THREE.Mesh(new THREE.CylinderGeometry(3.6 * S, 3.6 * S, 0.09, 32), lacivert);
    dolgu.rotation.x = Math.PI / 2; dolgu.position.set(q.x, q.y, KAL / 2 + 0.05); madalyon.add(dolgu);
    var h = new THREE.Mesh(new THREE.TorusGeometry(3.6 * S, 0.9 * S, 12, 40), buz);
    h.position.set(q.x, q.y, KAL / 2 + 0.095); madalyon.add(h);
  });
  var samsun = p(48, 78);
  var parlak = new THREE.Mesh(new THREE.SphereGeometry(4 * S, 32, 20), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xcfe3f7, emissiveIntensity: 0.9, metalness: 0, roughness: 0.3 }));
  parlak.position.set(samsun.x, samsun.y, KAL / 2 + 0.07); madalyon.add(parlak);
  var haleC = document.createElement('canvas'); haleC.width = haleC.height = 128;
  var hx = haleC.getContext('2d'), hg = hx.createRadialGradient(64, 64, 0, 64, 64, 64);
  hg.addColorStop(0, 'rgba(143,184,222,.9)'); hg.addColorStop(.35, 'rgba(143,184,222,.25)'); hg.addColorStop(1, 'rgba(143,184,222,0)');
  hx.fillStyle = hg; hx.fillRect(0, 0, 128, 128);
  var hale = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(haleC), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  hale.scale.setScalar(0.32); hale.position.set(samsun.x, samsun.y, KAL / 2 + 0.08); madalyon.add(hale);

  /* yazı tipleri yüklenince yüz dokularını çiz */
  function dokular() { onMat.map = onYuz(); arkaMat.map = arkaYuz(); onMat.needsUpdate = arkaMat.needsUpdate = true; ciz(); }
  dokular();
  if (document.fonts && document.fonts.load) {
    Promise.all([document.fonts.load('600 40px "Space Grotesk"'), document.fonts.load('500 40px "Inter"')]).then(dokular, function () {});
  }

  /* ---------- Boyut ---------- */
  function boyut() {
    var w = kutu.clientWidth || 300, h = kutu.clientHeight || w;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%';
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  boyut();
  addEventListener('resize', function () { boyut(); ciz(); });

  /* ---------- Etkileşim ---------- */
  var hedefX = 0, hedefY = 0, egX = 0, egY = 0, don = -0.5, hiz = 0, surukle = null;
  var bolge = kutu.closest('section') || kutu;
  bolge.addEventListener('pointermove', function (e) {
    var b = kutu.getBoundingClientRect();
    hedefY = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / b.width)) * 0.45;
    hedefX = Math.max(-1, Math.min(1, (e.clientY - (b.top + b.height / 2)) / b.height)) * 0.35;
    isik.position.x = 1.5 + hedefY * 4; isik.position.y = 1.5 - hedefX * 4;
    if (surukle) { var dx = e.clientX - surukle; surukle = e.clientX; hiz = dx * 0.012; don += hiz; }
  });
  bolge.addEventListener('pointerleave', function () { hedefX = hedefY = 0; });
  kutu.addEventListener('pointerdown', function (e) { surukle = e.clientX; kutu.classList.add('dragging'); e.preventDefault(); });
  addEventListener('pointerup', function () { surukle = null; kutu.classList.remove('dragging'); });

  /* ---------- Döngü ---------- */
  var son = performance.now(), t0 = son, calisiyor = false;
  function ciz() {
    madalyon.rotation.y = don + egY;
    madalyon.rotation.x = egX;
    renderer.render(scene, camera);
  }
  function dongu(now) {
    if (!calisiyor) return;
    var dt = Math.min((now - son) / 1000, 0.05), t = (now - t0) / 1000; son = now;
    if (!surukle) { don += 0.42 * dt + hiz; hiz *= 0.93; }
    egX += (hedefX - egX) * 0.06; egY += (hedefY - egY) * 0.06;
    madalyon.position.y = Math.sin(t * 1.1) * 0.04;
    hale.material.opacity = 0.75 + Math.sin(t * 2.4) * 0.25;
    ciz();
    requestAnimationFrame(dongu);
  }
  if (reduce) { don = -0.45; egX = -0.12; ciz(); return; }
  new IntersectionObserver(function (g) {
    var once = calisiyor; calisiyor = g[0].isIntersecting;
    if (calisiyor && !once) { son = performance.now(); requestAnimationFrame(dongu); }
  }).observe(kutu);
})();
