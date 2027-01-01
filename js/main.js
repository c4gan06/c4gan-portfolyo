{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
const umb = window.umbSVG;

// ---------------- İÇERİK ----------------
const P = [
  { id: 'basketbol', ad: 'Basketbol', kisa: 'Basketbol', yil: '2014–2023', renk: ['#ff4a2b', '#f3efe6'], zemin: '#2a5bd7', ozet: 'Dokuz yıl parkede, üç yılı profesyonel ligde.',
    metin: '2014’te başladığım basketbolu 2023’e kadar tam dokuz yıl oynadım. Bu dokuz yılın üçünde profesyonel ligde forma giydim.',
    ozellik: [['Yıllar', '2014–2023'], ['Toplam', '9 yıl'], ['Profesyonel', '3 yıl']], etiket: ['Takım sporu', 'Profesyonel lig'] },
  { id: 'bolge', ad: 'Robotex Batı Karadeniz birinciliği', kisa: 'Bölge 1.si', yil: 2024, renk: ['#ffcf3f', '#1b1b1b'], zemin: '#ff4a2b', ozet: 'Lise Robotex takımıyla bölge birinciliği.',
    metin: 'Lisedeyken okulumun Robotex takımına katıldım. 2024’te Batı Karadeniz bölgesinde takım olarak birinci olduk. Yolculuğumuz burada başladı.',
    ozellik: [['Yarışma', 'Robotex'], ['Derece', 'Bölge 1.si'], ['Yıl', '2024']], etiket: ['Robotik', 'Takım çalışması', 'Lise'] },
  { id: 'turkiye', ad: 'Robotex Türkiye üçüncülüğü', kisa: 'Türkiye 3.sü', yil: 2024, renk: ['#1f3f8f', '#ffcf3f'], zemin: '#7fd1ff', ozet: 'Aynı yılın sonunda Türkiye üçüncülüğü.',
    metin: 'Bölge birinciliğinin ardından, 2024’ün sonlarına doğru Robotex’te takımımızla Türkiye üçüncüsü olduk.',
    ozellik: [['Yarışma', 'Robotex'], ['Derece', 'Türkiye 3.sü'], ['Yıl', '2024']], etiket: ['Robotik', 'Ulusal derece'] },
  { id: 'dunya2', ad: 'Robotex dünya ikinciliği', kisa: 'Dünya 2.si', yil: 2025, renk: ['#e8892b', '#f6e3b4'], zemin: '#1f8a7a', ozet: 'Robotex’te dünya ikinciliği.',
    metin: '2025’te takımımızla dünya sahnesine çıktık ve Robotex’te dünya ikincisi olduk.',
    ozellik: [['Yarışma', 'Robotex'], ['Derece', 'Dünya 2.si'], ['Yıl', '2025']], etiket: ['Robotik', 'Uluslararası derece'] },
  { id: 'muzik', ad: 'Dijital müzik dünya birinciliği', kisa: 'Dünya 1.si', yil: 2025, renk: ['#1f8a7a', '#c9f2d6'], zemin: '#ffcf3f', ozet: 'Dijital müzik geliştirme yarışmasında dünya birinciliği.',
    metin: 'Robotex dünya yarışmasıyla aynı dönemde dijital müzik geliştirme yarışmasına da katıldık ve bu yarışmada dünya birincisi olduk.',
    ozellik: [['Alan', 'Dijital müzik'], ['Derece', 'Dünya 1.si'], ['Yıl', '2025']], etiket: ['Dijital müzik', 'Takım çalışması'] }
];
const SK = [['Robotik', 80], ['Dijital müzik', 60], ['Spor', 99], ['Web sitesi tasarımı', 100]];
const PR = [
  { ad: 'Geri Takip Etmeyenler', renk: '#ff4a2b', repo: 'https://github.com/c4gan06/geri-takip-etmeyenler', canli: 'https://c4gan06.github.io/geri-takip-etmeyenler/',
    ozet: 'Instagram’da seni geri takip etmeyen hesapları bulan web sitesi.',
    metin: 'Instagram’dan indirdiğin veri dosyasını (ZIP ya da JSON) tarayıcıda okuyup takip ettiklerinle takipçilerini karşılaştırıyor. Şifre istemiyor, dosya hiçbir sunucuya gitmiyor. Üç sekme, arama, sıralama, işaretleme ve listeyi kopyalama var.',
    etiket: ['HTML', 'CSS', 'JavaScript', 'JSZip'] },
  { ad: 'AR Tabanca', renk: '#ffcf3f', repo: 'https://github.com/c4gan06/ar-tabanca',
    ozet: 'Telefon kamerasıyla rakibe nişan alınan online AR oyunu.',
    metin: 'Kamera görüntüsünde MediaPipe ile rakibin vücut noktalarını buluyor. Kafaya 60, gövdeye 20, bacağa 15 hasar, şarjörde 8 mermi. Oda kodu ile Firebase üzerinden iki kişi karşılaşıyor, bitince rövanş istenebiliyor. Tek kişilik test modu da var.',
    etiket: ['JavaScript', 'MediaPipe', 'Firebase'] },
  { ad: 'PC Lab 3D', renk: '#7fd1ff', repo: 'https://github.com/c4gan06/pc-lab-3d', canli: 'https://c4gan06.github.io/pc-lab-3d/',
    ozet: 'Parçaları 3D gösterip kendi bilgisayarını kurduran site.',
    metin: 'Masaüstü ya da laptop seçip parçaları listeden veya 3D görselden seçiyorsun. Site parçaların uyumlu olup olmadığını kontrol ediyor; darboğazı, güç ihtiyacını, ısınmayı ve oyunlarda tahmini FPS’yi gösteriyor.',
    etiket: ['Three.js', 'JavaScript', 'CSS'] },
  { ad: 'Şıkırtı Berber', renk: '#2aa3a8', repo: 'https://github.com/c4gan06/sikirti-berber', canli: 'https://c4gan06.github.io/sikirti-berber/',
    ozet: 'Hayali bir berber dükkânı için örnek esnaf sitesi.',
    metin: 'Fiyat listesinde hizmetlere dokununca toplam tutar çıkıyor, WhatsApp mesajı da seçilenlere göre kendiliğinden yazılıyor. Çalışma saatleri ve dükkânın o an açık mı kapalı mı olduğu görünüyor, adres tek tuşla kopyalanıyor. Çizimler elle yapılmış SVG.',
    etiket: ['HTML', 'CSS', 'JavaScript', 'SVG'] }
];
const BIO = 'Ben Murat Çağan Şahin. OSTİM Teknik Üniversitesi’nde Bilgisayar Programcılığı okuyorum. Dokuz yıl basketbol oynadım, bunun üç yılı profesyonel ligdeydi. Lisede Robotex takımıyla bölge, Türkiye ve dünya derecelerine uzandık; dijital müzik geliştirme yarışmasında da dünya birincisi olduk.';
const EDU = [
  ['OSTİM Teknik Üniversitesi', 'Bilgisayar Programcılığı', 'Şu anda okuyorum'],
  ['Beşgen Anadolu Lisesi', 'Lise', '1,5 yıl'],
  ['Yönder Anadolu Lisesi', 'Lise', '2,5 yıl']
];
const TL = [
  ['2014', 'Basketbol', 'Basketbol oynamaya başladım.'],
  ['2023', 'Dokuz yıl', '2023’e kadar oynadığım basketbolun üç yılı profesyonel ligde geçti.'],
  ['2024', 'Robotex', 'Lise Robotex takımıyla Batı Karadeniz birincisi, yıl sonunda Türkiye üçüncüsü olduk.'],
  ['2025', 'Dünya dereceleri', 'Robotex’te dünya ikincisi, dijital müzik geliştirme yarışmasında dünya birincisi olduk.'],
  ['Bugün', 'Üniversite', 'OSTİM Teknik Üniversitesi’nde Bilgisayar Programcılığı okuyorum.']
];
const spec = p => `<dl class="spec">${p.ozellik.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const tags = p => `<p class="tags">${p.etiket.map(t => `<span>${t}</span>`).join('')}</p>`;
const barsHTML = () => SK.map(([n, v]) => `<li><span>${n}</span><b>${v}</b><i style="--w:${v}%"></i></li>`).join('');

// ---------------- KLASİK GÖRÜNÜM ----------------
$('#cards').innerHTML = P.map((p, i) => `<a class="card" href="#k-${p.id}" data-k="k-${p.id}" style="--r:${(i - 2) * 8}deg;--y:${Math.abs(i - 2) * 16}px;--bg:${p.zemin}">${umb(p.renk[0], p.renk[1])}<b class="d">${p.kisa}</b></a>`).join('');
$('#rows').innerHTML = P.map(p => `<details class="row" id="k-${p.id}"><summary><span class="d">${p.ad}</span><small>${p.yil} · ${p.ozet}</small></summary><div class="rowin"><div class="pumb" style="--bg:${p.zemin}">${umb(p.renk[0], p.renk[1])}</div><div><p>${p.metin}</p>${spec(p)}${tags(p)}</div></div></details>`).join('');
$('#bio').textContent = BIO;
$('#edu').innerHTML = EDU.map(([o, b, d]) => `<li><b>${o}</b><span>${b} · ${d}</span></li>`).join('');
$('#tl').innerHTML = TL.map(([y, t, d]) => `<li><b class="d">${y}</b><h3>${t}</h3><p>${d}</p></li>`).join('');
$('#cbars').innerHTML = barsHTML();
$('#pgrid').innerHTML = PR.map(p => `<article class="pcard" style="--c:${p.renk}"><h3 class="d">${p.ad}</h3><p><strong>${p.ozet}</strong></p><p>${p.metin}</p>${tags(p)}<div class="plinks">${p.canli ? `<a href="${p.canli}" target="_blank" rel="noopener">Canlı site</a>` : ''}<a class="alt" href="${p.repo}" target="_blank" rel="noopener">Kodu gör</a></div></article>`).join('');
$('#tlp').onclick = () => $('#tl').scrollBy({ left: -320, behavior: reduce ? 'auto' : 'smooth' });
$('#tln').onclick = () => $('#tl').scrollBy({ left: 320, behavior: reduce ? 'auto' : 'smooth' });
$('#cards').addEventListener('click', e => {
  const a = e.target.closest('a.card'); if (!a) return;
  e.preventDefault(); const d = document.getElementById(a.dataset.k); d.open = true; d.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
});
$$('.cbar nav a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); $(a.getAttribute('href')).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }));
$('#cform').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, ad = f.ad.value.trim(), ep = f.ep.value.trim(), ms = f.ms.value.trim();
  const konu = encodeURIComponent('C4GAN sitesinden mesaj: ' + ad);
  const govde = encodeURIComponent(ms + '\n\n' + ad + ' (' + ep + ')');
  location.href = 'mailto:260501042@ostimteknik.edu.tr?subject=' + konu + '&body=' + govde;
  $('#fres').textContent = `Teşekkürler ${ad}! E-posta uygulaman mesaj hazır şekilde açılıyor, oradan Gönder'e basman yeterli.`;
});

const intro = $('#intro'), classic = $('#classic'), hud = $('#hud'), mini = $('#mini'), hint = $('#hint'), pads = $('#pads'), panel = $('#panel'), fade = $('#fade');
let started = false, running = false, classicOpen = false;

function hideIntro() {
  intro.classList.add('out'); window.stopIntroRain && window.stopIntroRain();
  setTimeout(() => { intro.hidden = true; }, 850);
}
function showHud(on) { hud.hidden = !on; mini.hidden = !on; hint.hidden = !on || coarse; pads.hidden = !on || !coarse || panel.classList.contains('on'); }
function openClassic(target) {
  if (!classicOpen) { classic.hidden = false; classicOpen = true; running = false; stopAuto(); hush(); showHud(false); closePanel(); hideIntro(); }
  const el = target && document.getElementById(target);
  if (el) { if (el.tagName === 'DETAILS') el.open = true; el.scrollIntoView(); } else classic.scrollTop = 0;
  classic.focus({ preventScroll: true });
}
function closeClassic() { classic.hidden = true; classicOpen = false; start(); }
function hush() { try { if (AC && AC.state === 'running') AC.suspend(); } catch (e) {} }

// ---------------- PANEL ----------------
function pAbout() {
  return `<p class="kick">Atölye · Hakkımda</p><h2 class="d">Merhaba, ben Çağan</h2><p>${BIO}</p><p class="ph">Eğitim</p><ul class="edu">${EDU.map(([o, b, d]) => `<li><strong>${o}</strong><span>${b} · ${d}</span></li>`).join('')}</ul><p class="ph">Yolculuk</p><ol class="ptl">${TL.map(([y, t, d]) => `<li><b>${y}</b><span><strong>${t}.</strong> ${d}</span></li>`).join('')}</ol><button class="pill" data-classic="c-about">Klasik görünümde oku</button>`;
}
function pProj(i) {
  const p = P[i], a = P[(i + 4) % 5], b = P[(i + 1) % 5];
  return `<p class="kick">Başarı · ${p.yil}</p><div class="pumb" style="--bg:${p.zemin}">${umb(p.renk[0], p.renk[1])}</div><h2 class="d">${p.ad}</h2><p class="lead">${p.ozet}</p><p>${p.metin}</p>${spec(p)}${tags(p)}<div class="pnav"><button class="pill" data-go="p${(i + 4) % 5}">← ${a.kisa}</button><button class="pill" data-go="p${(i + 1) % 5}">${b.kisa} →</button></div>`;
}
function pSkill() { return `<p class="kick">Ölçüm direkleri · Yetenekler</p><h2 class="d">Neler yaparım</h2><ul class="bars">${barsHTML()}</ul>`; }
function pProjects() {
  return `<p class="kick">Ekran · Projeler</p><h2 class="d">GitHub’daki işlerim</h2>${PR.map(p => `<div class="ppj"><h3 class="d">${p.ad}</h3><p class="lead">${p.ozet}</p><p>${p.metin}</p>${tags(p)}<div class="plinks">${p.canli ? `<a href="${p.canli}" target="_blank" rel="noopener">Canlı site</a>` : ''}<a class="alt" href="${p.repo}" target="_blank" rel="noopener">Kodu gör</a></div></div>`).join('')}<button class="pill" data-classic="c-proj">Klasik görünümde aç</button>`;
}
function pContact() {
  return `<p class="kick">Telefon kulübesi · İletişim</p><h2 class="d">Yağmur yağmadan yaz</h2><p>Birlikte bir proje yapmak, takım kurmak ya da sadece tanışmak istersen yaz.</p><p class="big">260501042@ostimteknik.edu.tr</p><p>OSTİM Teknik Üniversitesi, Ankara</p><p class="soc"><a href="https://github.com/c4gan06" target="_blank" rel="noopener">GitHub: c4gan06</a><a href="https://www.instagram.com/c4gan06/" target="_blank" rel="noopener">Instagram: @c4gan06</a></p><button class="btn" data-classic="c-contact">Mesaj formunu aç</button>`;
}
let panelId = null;
function openPanel(st) {
  panelId = st.id;
  $('#pbody').innerHTML = st.kind === 'about' ? pAbout() : st.kind === 'proj' ? pProj(st.idx) : st.kind === 'skill' ? pSkill() : st.kind === 'projects' ? pProjects() : pContact();
  panel.hidden = false; panel.scrollTop = 0;
  requestAnimationFrame(() => { panel.classList.add('on'); hint.style.visibility = 'hidden'; if (coarse) pads.hidden = true; });
  $$('#nav button').forEach(b => b.setAttribute('aria-current', String(b.dataset.go === st.id || (st.kind === 'proj' && b.dataset.go === 'p0'))));
}
function closePanel() {
  if (!panel.classList.contains('on')) return;
  panel.classList.remove('on'); panelId = null; hint.style.visibility = '';
  $$('#nav button').forEach(b => b.setAttribute('aria-current', 'false'));
  setTimeout(() => { if (!panel.classList.contains('on')) panel.hidden = true; }, 460);
  if (coarse && running) pads.hidden = false;
}

// ---------------- 3D ----------------
let R = null;
try { if (window.THREE) R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch (e) { R = null; }

if (!R) {
  // 3D yoksa: klasik görünüm
  $('#go').textContent = 'Siteye gir';
  $('#back3d').hidden = true;
  window.__start = () => openClassic();
  window.__classic = () => openClassic();
  if (window.__pending) openClassic();
} else {
  window.__start = start;
  window.__classic = () => openClassic();
}

const S = { x: 0, z: 9, h: Math.PI, v: 0, steer: 0 };
const K = {}, T = {};
const OB = [], BX = [], ST = [], UMB = [];
let scene, cam, carG, shell, roof, spinners = [], fronts = [], hemi, rainGeo, rainArr, ripples = [], built = false, snapCam = true;
let auto = null, atolyeProc = null, roofU = null, ringProc = null;
const LAMPS = [];
let cur = null, dismissed = null, t0 = 0, nextBolt = 12, bolt = 0, toastT = 0, mmTick = 0;
const camPos = new THREE_V(), camLook = new THREE_V();
function THREE_V() { return window.THREE ? new THREE.Vector3() : { set() {}, lerp() {}, copy() {} }; }

function M(c, o) { return new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .7 }, o || {})); }
function add(geo, mat, x, y, z, par) { const m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); (par || scene).add(m); return m; }
function flat(m) { m.rotation.x = -Math.PI / 2; return m; }
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function label(t1, t2, col, hgt) {
  t1 = t1.toLocaleUpperCase('tr');
  const c = document.createElement('canvas'), g = c.getContext('2d');
  g.font = '110px Anton, Impact, sans-serif'; const w1 = g.measureText(t1).width;
  g.font = '700 34px Archivo, sans-serif'; const w2 = t2 ? g.measureText(t2).width : 0;
  const W = Math.ceil(Math.max(w1, w2) + 80), H = t2 ? 200 : 150;
  c.width = W; c.height = H;
  g.fillStyle = 'rgba(13,27,42,.84)'; rr(g, 0, 0, W, H, 34); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = col; g.font = '110px Anton, Impact, sans-serif'; g.fillText(t1, W / 2, t2 ? 82 : 78);
  if (t2) { g.fillStyle = '#dbe5ef'; g.font = '700 34px Archivo, sans-serif'; g.fillText(t2, W / 2, 162); }
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false, fog: false, transparent: true }));
  s.scale.set(hgt * W / H, hgt, 1); scene.add(s); return s;
}
function decal(w, h, cw, ch, draw, x, z, op) {
  const c = document.createElement('canvas'); c.width = cw; c.height = ch; draw(c.getContext('2d'), cw, ch);
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 8;
  const m = flat(add(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: op || .9, depthWrite: false }), x, .12, z));
  return m;
}
function striped(geo, c1, c2, segs) {
  geo = geo.toNonIndexed();
  const pos = geo.attributes.position, n = pos.count / 3, col = new Float32Array(n * 9), A = new THREE.Color(c1), B = new THREE.Color(c2);
  for (let i = 0; i < n; i++) {
    let cx = 0, cz = 0;
    for (let k = 0; k < 3; k++) { cx += pos.getX(i * 3 + k); cz += pos.getZ(i * 3 + k); }
    const seg = Math.floor((Math.atan2(cx, cz) + Math.PI) / (Math.PI * 2) * segs + 1e-4) % segs, C = seg % 2 ? B : A;
    for (let k = 0; k < 3; k++) col.set([C.r, C.g, C.b], i * 9 + k * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  return geo;
}
function canopy(c1, c2, r, h, segs) {
  return new THREE.Mesh(striped(new THREE.ConeGeometry(r, h, segs, 1, true), c1, c2, segs),
    new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .45, flatShading: true, emissive: 0x101010 }));
}
function ring(x, z, r, col) {
  const m = flat(add(new THREE.RingGeometry(r - .3, r, 56), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false }), x, .16, z));
  const g = flat(add(new THREE.CircleGeometry(r - .3, 40), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .05, blending: THREE.AdditiveBlending, depthWrite: false }), x, .155, z));
  return { m, g };
}

function build() {
  scene = new THREE.Scene();
  const NIGHT = 0x0d1b2a;
  scene.background = new THREE.Color(NIGHT);
  scene.fog = new THREE.FogExp2(NIGHT, .017);
  cam = new THREE.PerspectiveCamera(40, 1, 2, 320);
  R.setPixelRatio(Math.min(devicePixelRatio || 1, coarse ? 1.3 : 1.75));
  $('#world').appendChild(R.domElement);
  hemi = new THREE.HemisphereLight(0x5a7fb5, 0x0a1420, .8); scene.add(hemi);
  const moon = new THREE.DirectionalLight(0x9db8ff, .35); moon.position.set(-20, 40, 10); scene.add(moon);

  // zemin, meydan, yollar
  const ctex = (w, h, draw, rx, ry) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx || 1, ry || 1);
    t.anisotropy = R.capabilities.getMaxAnisotropy(); return t;
  };
  const speckle = (g, w, h, n, cols) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; const s = 1 + Math.random() * 2.2; g.fillRect(Math.random() * w, Math.random() * h, s, s); } };
  // asfalt: ince taneli, yer yer çatlak ve ıslak lekeler
  const asphalt = (g, w, h) => {
    g.fillStyle = '#1b2a3b'; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 9000, ['#26384c', '#131f2c', '#2d4156', '#18263a']);
    for (let i = 0; i < 6; i++) {
      const x = Math.random() * w, y = Math.random() * h, gr = g.createRadialGradient(x, y, 0, x, y, 40 + Math.random() * 70);
      gr.addColorStop(0, 'rgba(10,18,28,.35)'); gr.addColorStop(1, 'rgba(10,18,28,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
    g.strokeStyle = 'rgba(8,14,22,.8)'; g.lineWidth = 1.4;
    for (let i = 0; i < 4; i++) { let x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) { x += (Math.random() - .5) * 40; y += Math.random() * 22; g.lineTo(x, y); } g.stroke(); }
  };
  const slabs = (g, w, h) => {
    g.fillStyle = '#3b4b5d'; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 2500, ['#46576a', '#324152', '#4d5f73']);
    g.fillStyle = 'rgba(255,255,255,.04)'; g.fillRect(4, 4, w / 2 - 8, h / 2 - 8); g.fillRect(w / 2 + 4, h / 2 + 4, w / 2 - 8, h / 2 - 8);
    g.strokeStyle = '#223041'; g.lineWidth = 5; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
  };
  flat(add(new THREE.PlaneGeometry(260, 260), M(0x13263a, { roughness: .32, metalness: .15 })));
  // taş döşeli meydan: halka halka dizilmiş taşlar
  const plazaTex = ctex(1024, 1024, (g, w) => {
    const c = w / 2; g.fillStyle = '#22354a'; g.fillRect(0, 0, w, w);
    for (let r0 = 46, k = 0; r0 < 500; r0 += 42, k++) {
      const n = Math.max(8, Math.round(2 * Math.PI * (r0 + 21) / 58)), off = (k % 2) * .5;
      for (let i = 0; i < n; i++) {
        const a0 = (i + off) / n * Math.PI * 2, a1 = (i + 1 + off) / n * Math.PI * 2, v = 38 + Math.random() * 14;
        g.fillStyle = `rgb(${v - 4},${v + 12},${v + 30})`;
        g.beginPath(); g.arc(c, c, r0 + 39, a0 + .012, a1 - .012); g.arc(c, c, r0 + 3, a1 - .012, a0 + .012, true); g.closePath(); g.fill();
      }
    }
    g.fillStyle = '#5b6d82'; g.beginPath(); g.arc(c, c, 512, 0, 7); g.arc(c, c, 492, 0, 7, true); g.fill();
    g.fillStyle = '#4a5d73'; g.beginPath(); g.arc(c, c, 42, 0, 7); g.fill();
    speckle(g, w, w, 6000, ['rgba(255,255,255,.05)', 'rgba(0,0,0,.12)']);
  });
  flat(add(new THREE.CircleGeometry(13, 72), M(0xffffff, { map: plazaTex, roughness: .3, metalness: .1 }), 0, .09, 0));
  // yollar
  const roadNS = M(0xffffff, { map: ctex(512, 512, asphalt, 1, 66 / 7), roughness: .26, metalness: .15 });
  const roadEW = M(0xffffff, { map: ctex(512, 512, asphalt, 98 / 7, 1), roughness: .26, metalness: .15 });
  flat(add(new THREE.PlaneGeometry(7, 66), roadNS, 0, .03, 0));
  flat(add(new THREE.PlaneGeometry(98, 7), roadEW, 8, .045, 0));
  // kaldırımlar ve bordür taşları (meydanın dışında, yolun iki yanında)
  const slabM = (len, along) => M(0xffffff, { map: ctex(256, 256, slabs, along === 'z' ? 1 : len / 2.4, along === 'z' ? len / 2.4 : 1), roughness: .4, metalness: .05 });
  const curbM = M(0x6f7f91, { roughness: .45 });
  const walk = (a, b, along) => {
    const len = b - a, mid = (a + b) / 2;
    for (const s of [-1, 1]) {
      if (along === 'z') {
        flat(add(new THREE.PlaneGeometry(2.4, len), slabM(len, 'z'), s * 4.7, .04, mid));
        add(new THREE.BoxGeometry(.25, .12, len), curbM, s * 3.55, .06, mid);
      } else {
        flat(add(new THREE.PlaneGeometry(len, 2.4), slabM(len, 'x'), mid, .04, s * 4.7));
        add(new THREE.BoxGeometry(len, .12, .25), curbM, mid, .06, s * 3.55);
      }
    }
  };
  walk(12.6, 33, 'z'); walk(-24.6, -12.6, 'z'); walk(12.6, 57, 'x'); walk(-41, -12.6, 'x');
  // kenar çizgileri, orta şerit, yaya geçitleri, rögarlar
  const lineM = new THREE.MeshBasicMaterial({ color: 0xc9d4e0, transparent: true, opacity: .55 });
  const dash = new THREE.MeshBasicMaterial({ color: 0xd9b23a }), dg = new THREE.PlaneGeometry(.22, 2), dgx = new THREE.PlaneGeometry(2, .22);
  const XW = [17, -17];                 // yaya geçitlerinin yeri (her iki yolda da merkezden 17 birim)
  const nearX = v => XW.some(c => Math.abs(v - c) < 2.4);
  for (const s of [-1, 1]) {
    flat(add(new THREE.PlaneGeometry(.12, 20.4), lineM, s * 3.2, .07, 23));
    flat(add(new THREE.PlaneGeometry(.12, 11.8), lineM, s * 3.2, .07, -18.9));
    flat(add(new THREE.PlaneGeometry(43.8, .12), lineM, 34.9, .07, s * 3.2));
    flat(add(new THREE.PlaneGeometry(27.8, .12), lineM, -27, .07, s * 3.2));
  }
  for (let z = -31; z <= 31; z += 4) if (Math.abs(z) > 14 && !nearX(z)) flat(add(dg, dash, 0, .07, z));
  for (let x = -39; x <= 56; x += 4) if (Math.abs(x) > 14 && !nearX(x)) flat(add(dgx, dash, x, .07, 0));
  const zebM = new THREE.MeshBasicMaterial({ color: 0xe8edf2, transparent: true, opacity: .72 });
  const zg = new THREE.PlaneGeometry(.55, 2.6), zgx = new THREE.PlaneGeometry(2.6, .55);
  for (const c of XW) for (let i = 0; i < 6; i++) {
    const o = -2.75 + i * 1.1;
    flat(add(zg, zebM, o, .07, c)); flat(add(zgx, zebM, c, .07, o));
  }
  const holeTex = ctex(128, 128, (g, w) => {
    g.fillStyle = '#10161d'; g.beginPath(); g.arc(64, 64, 63, 0, 7); g.fill();
    g.strokeStyle = '#2a3542'; g.lineWidth = 4; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.stroke();
    g.lineWidth = 3; for (let k = -40; k <= 40; k += 12) { g.beginPath(); g.moveTo(64 + k, 14); g.lineTo(64 + k, 114); g.moveTo(14, 64 + k); g.lineTo(114, 64 + k); g.stroke(); }
  });
  const holeM = new THREE.MeshStandardMaterial({ map: holeTex, transparent: true, roughness: .35, metalness: .6, depthWrite: false });
  [[1.6, 24], [-1.5, -20], [24, -1.4], [44, 1.6], [-24, 1.5]].forEach(([x, z]) => flat(add(new THREE.CircleGeometry(.55, 24), holeM, x, .075, z)));
  const pud = M(0x1b3350, { roughness: .06, metalness: 0 });
  for (let i = 0; i < 18; i++) {
    const a = Math.random() * 6.283, r = 6 + Math.random() * 46;
    const m = flat(add(new THREE.CircleGeometry(.6 + Math.random() * 1.1, 24), pud, Math.cos(a) * r, .02, Math.sin(a) * r));
    m.scale.x = 1 + Math.random() * .9;
  }
  // meydandaki boya yazılar
  decal(20, 7, 1200, 420, (g, w, h) => {
    g.fillStyle = '#ffcf3f'; g.font = '330px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('C4GAN', w / 2, h / 2 + 14);
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 900; i++) { g.beginPath(); g.arc(Math.random() * w, Math.random() * h, Math.random() * 3.5, 0, 7); g.fill(); }
  }, 0, -1.5, .92);
  const paint = (t, w, x, z) => decal(w, w / 6, 900, 150, (g, cw, ch) => {
    g.fillStyle = '#c9f2d6'; g.font = '800 92px Archivo, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, cw / 2, ch / 2);
  }, x, z, .75);
  paint('↑ ATÖLYE', 7, 0, -9.5);
  paint('BAŞARILAR →', 8.5, 10, 0);
  paint('← YETENEKLER', 9, -10.5, 0);
  paint('İLETİŞİM ↓', 7, 0, 13.5);

  // şehir halkası
  const wins = [0, 1, 2].map(() => {
    const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#0f1d2c'; g.fillRect(0, 0, 64, 128);
    for (let y = 6; y < 128; y += 16) for (let x = 6; x < 64; x += 16) { const r = Math.random(); g.fillStyle = r < .33 ? '#ffcf6b' : r < .42 ? '#8fd3ff' : '#17293d'; g.fillRect(x, y, 8, 9); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; return t;
  });
  ringProc = new THREE.Group(); scene.add(ringProc);
  for (let i = 0; i < 42; i++) {
    const a = i / 42 * 6.283 + Math.random() * .05, r = 68 + Math.random() * 10, w = 7 + Math.random() * 6, h = 8 + Math.random() * 26, d = 7 + Math.random() * 6;
    const t = wins[i % 3].clone(); t.needsUpdate = true; t.repeat.set(Math.round(w / 3), Math.round(h / 5));
    const b = add(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: 0x9aaabb, map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: .6, roughness: .8 }), Math.cos(a) * r, h / 2, Math.sin(a) * r, ringProc);
    b.rotation.y = -a;
  }

  // sokak lambaları
  const poleM = M(0x22303f, { roughness: .5 }), bulbM = new THREE.MeshBasicMaterial({ color: 0xffe08a });
  const coneM = new THREE.MeshBasicMaterial({ color: 0xffc64d, transparent: true, opacity: .025, blending: THREE.AdditiveBlending, depthWrite: false });
  const poolM = new THREE.MeshBasicMaterial({ color: 0xffa020, transparent: true, opacity: .07, blending: THREE.AdditiveBlending, depthWrite: false });
  [[4.8, -9], [-4.8, -24], [-4.8, 9], [4.8, 18], [18.5, 4.8], [36.5, -4.8], [54, 4.8], [-14, -4.8], [-40, 4.8]].forEach(([x, z]) => {
    const proc = new THREE.Group(); scene.add(proc); LAMPS.push({ x, z, proc });
    add(new THREE.CylinderGeometry(.12, .16, 5.4, 8), poleM, x, 2.7, z, proc);
    add(new THREE.SphereGeometry(.32, 14, 10), bulbM, x, 5.5, z, proc);
    add(new THREE.ConeGeometry(2.6, 5.2, 24, 1, true), coneM, x, 2.75, z);
    flat(add(new THREE.CircleGeometry(3, 28), poolM, x, .15, z));
    const L = new THREE.PointLight(0xffc04d, 1.3, 17, 2); L.position.set(x, 5.2, z); scene.add(L);
    OB.push({ x, z, r: .35 });
  });

  // ATÖLYE (Hakkımda) — Blender modeli gelene kadar basit kutular
  atolyeProc = new THREE.Group(); scene.add(atolyeProc);
  add(new THREE.BoxGeometry(11, 6, 8), M(0xcdbb9c, { roughness: .85 }), 0, 3, -30, atolyeProc);
  const roofM = add(new THREE.ConeGeometry(8.2, 3.4, 4), M(0xff4a2b, { roughness: .6, flatShading: true }), 0, 7.7, -30, atolyeProc);
  roofM.rotation.y = Math.PI / 4; roofM.scale.z = 8 / 11;
  const winM = new THREE.MeshBasicMaterial({ color: 0xffcf6b });
  add(new THREE.PlaneGeometry(2.4, 1.9), winM, -3.2, 3.3, -25.98, atolyeProc); add(new THREE.PlaneGeometry(2.4, 1.9), winM, 3.2, 3.3, -25.98, atolyeProc);
  add(new THREE.PlaneGeometry(1.8, 3.1), M(0x5a3a22), 0, 1.55, -25.98, atolyeProc);
  const aw = add(new THREE.BoxGeometry(4.4, .18, 1.6), M(0xffcf3f), 0, 3.5, -25.3, atolyeProc); aw.rotation.x = .25;
  const wl = new THREE.PointLight(0xffc870, .9, 10, 2); wl.position.set(0, 3, -23.5); scene.add(wl);
  roofU = new THREE.Group(); roofU.position.set(3.4, 7.6, -30); scene.add(roofU);
  add(new THREE.CylinderGeometry(.06, .06, 2.6, 6), poleM, 0, 1.3, 0, roofU);
  const rc = canopy(0xffcf3f, 0xff4a2b, 1.8, .8, 8); rc.position.y = 2.7; roofU.add(rc);
  BX.push({ x: 0, z: -30, hw: 5.7, hd: 4.6 });
  label('Atölye', 'Hakkımda', '#ffcf3f', 2.6).position.set(0, 12.6, -30);
  regStation({ id: 'atolye', kind: 'about', x: 0, z: -21.5, r: 3.6, col: 0xffcf3f, tp: [0, -19.6, Math.PI] });

  // ŞEMSİYE BULVARI (Projeler)
  label('Şemsiye Bulvarı', 'Başarılar →', '#c9f2d6', 2.2).position.set(10, 6.2, -5.5);
  P.forEach((p, i) => {
    const x = 14 + i * 9, z = i % 2 ? 7.5 : -7.5;
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    add(new THREE.CylinderGeometry(.13, .13, 6.6, 8), poleM, 0, 3.3, 0, g);
    add(new THREE.CylinderGeometry(1, 1.2, .35, 20), M(0x2b3b4d), 0, .17, 0, g);
    const can = canopy(new THREE.Color(p.renk[0]).getHex(), new THREE.Color(p.renk[1]).getHex(), 4, 1.8, 10);
    can.position.y = 6.3; g.add(can);
    add(new THREE.SphereGeometry(.18, 10, 8), poleM, 0, 7.3, 0, g);
    flat(add(new THREE.CircleGeometry(4.2, 36), new THREE.MeshBasicMaterial({ color: new THREE.Color(p.renk[0]), transparent: true, opacity: .14, blending: THREE.AdditiveBlending, depthWrite: false }), 0, .15, 0, g));
    const lab = label(p.kisa, String(p.yil), p.renk[0] === '#1f3f8f' ? '#7fb0ff' : p.renk[0], 1.8); lab.position.set(x, 9.6, z);
    UMB.push({ g, can, x, z, wob: 0, act: 0 });
    OB.push({ x, z, r: .5, umb: UMB.length - 1 });
    regStation({ id: 'p' + i, kind: 'proj', idx: i, x, z, r: 4.4, col: new THREE.Color(p.renk[0]).getHex(), tp: [x - 1.5, z * .6, Math.PI / 2] });
  });

  // YETENEKLER direkleri
  const skillCols = [0xffcf3f, 0xff4a2b, 0xc9f2d6, 0x7fd1ff, 0xe8892b];
  SK.forEach(([n, v], i) => {
    const x = -30 + (i - (SK.length - 1) / 2) * 4, h = v / 10;
    add(new THREE.BoxGeometry(1.7, h, 1.7), M(skillCols[i], { roughness: .4, emissive: skillCols[i], emissiveIntensity: .12 }), x, h / 2, -8);
    label(String(v), n, '#ffcf3f', 1.5).position.set(x, h + 1.3, -8);
    OB.push({ x, z: -8, r: 1.2 });
  });
  label('Yetenekler', 'Ölçüm direkleri', '#ffcf3f', 2.4).position.set(-30, 13.8, -8);
  regStation({ id: 'yetenek', kind: 'skill', x: -30, z: 0, r: 4, col: 0xffcf3f, tp: [-28.2, 0, -Math.PI / 2] });

  // PROJELER ekranı (batı yolunun güneyinde, yüzü kameraya dönük)
  const scr = document.createElement('canvas'); scr.width = 1024; scr.height = 576;
  { const g = scr.getContext('2d');
    g.fillStyle = '#0b1622'; g.fillRect(0, 0, 1024, 576);
    g.fillStyle = '#ffcf3f'; g.font = '120px Anton, Impact, sans-serif'; g.textBaseline = 'top'; g.fillText('PROJELER', 56, 40);
    PR.forEach((p, i) => {
      const y = 186 + i * 96;
      g.fillStyle = p.renk; g.fillRect(56, y + 6, 14, 70);
      g.fillStyle = '#f3efe6'; g.font = '52px Anton, Impact, sans-serif'; g.fillText(p.ad.toLocaleUpperCase('tr'), 92, y);
      g.fillStyle = '#a9bccf'; g.font = '600 26px Archivo, sans-serif'; g.fillText(p.etiket.join(' · '), 94, y + 58);
    }); }
  const scrTex = new THREE.CanvasTexture(scr); scrTex.anisotropy = 4;
  add(new THREE.BoxGeometry(6.8, 4, .25), M(0x22303f, { roughness: .5 }), -19, 3.6, 8.2);
  add(new THREE.PlaneGeometry(6.4, 3.6), new THREE.MeshBasicMaterial({ map: scrTex }), -19, 3.6, 8.34);
  for (const sx of [-2.9, 2.9]) { add(new THREE.CylinderGeometry(.12, .14, 1.8, 8), poleM, -19 + sx, .9, 8.3); OB.push({ x: -19 + sx, z: 8.3, r: .3 }); }
  glow(-19, 3.6, 8.6, 9, 6, .16);
  label('Projeler', 'GitHub’daki işlerim', '#7fd1ff', 2.2).position.set(-19, 7.2, 8.3);
  regStation({ id: 'projeler', kind: 'projects', x: -19, z: 0, r: 3.6, col: 0x7fd1ff, tp: [-19, 0, -Math.PI / 2] });

  // İLETİŞİM kulübesi
  add(new THREE.BoxGeometry(2.4, 4.4, 2.4), M(0xff4a2b, { roughness: .5 }), -6, 2.2, 22);
  const glassM = new THREE.MeshBasicMaterial({ color: 0x9fd3ff, transparent: true, opacity: .55 });
  add(new THREE.PlaneGeometry(1.6, 2.6), glassM, -6, 2.4, 23.21);
  const g2 = add(new THREE.PlaneGeometry(1.6, 2.6), glassM, -4.79, 2.4, 22); g2.rotation.y = Math.PI / 2;
  add(new THREE.BoxGeometry(2.6, .4, 2.6), new THREE.MeshBasicMaterial({ color: 0xffe08a }), -6, 4.6, 22);
  const bl = new THREE.PointLight(0xff8a6b, .9, 9, 2); bl.position.set(-6, 3, 24.5); scene.add(bl);
  BX.push({ x: -6, z: 22, hw: 1.3, hd: 1.3 });
  label('İletişim', 'Yağmur yağmadan yaz', '#ff8a6b', 2.2).position.set(-6, 7.6, 22);
  regStation({ id: 'iletisim', kind: 'contact', x: 0, z: 22, r: 3.6, col: 0xff4a2b, tp: [0, 21.2, Math.PI] });

  buildCar();
  buildRain();
  loadModels();
  built = true;
  resize();
}

// ---------------- BLENDER MODELLERİ ----------------
// models.js içindeki .glb dosyaları (Blender'da modellendi, ışığı dokuya pişirildi).
// Işık dokunun içinde olduğu için ışıksız (MeshBasic) malzemeyle gösteriyoruz.
function b64buf(s) { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; }
function prep(root) {
  root.traverse(o => {
    if (!o.isMesh) return;
    const map = o.material && o.material.map;
    if (map) { map.encoding = THREE.LinearEncoding; map.anisotropy = R.capabilities.getMaxAnisotropy(); map.needsUpdate = true; }
    o.material = new THREE.MeshBasicMaterial({ map: map || null, color: map ? 0xffffff : 0x8899aa });
  });
  return root;
}
let glowTex = null;
function glow(x, y, z, sx, sy, op) {
  if (!glowTex) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,214,140,1)'); gr.addColorStop(.25, 'rgba(255,180,90,.55)'); gr.addColorStop(1, 'rgba(255,150,60,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); glowTex = new THREE.CanvasTexture(c);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.position.set(x, y, z); s.scale.set(sx, sy, 1); scene.add(s); return s;
}
function litWindows() {
  // Atölyenin camları: içeride yanan sıcak bir ışık. Cam düzlemleri duvara paralel durur, kameraya dönmez,
  // böylece duvarın içine girip kesilmez.
  const c = document.createElement('canvas'); c.width = 256; c.height = 212; const g = c.getContext('2d');
  const gr = g.createRadialGradient(128, 96, 10, 128, 110, 170);
  gr.addColorStop(0, '#fff1c4'); gr.addColorStop(.45, '#ffc466'); gr.addColorStop(1, '#c9722a');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 212);
  g.fillStyle = 'rgba(120,60,20,.28)'; g.fillRect(0, 168, 256, 44);            // alttaki tezgâh gölgesi
  g.fillStyle = '#2f4a45'; g.fillRect(122, 0, 12, 212); g.fillRect(0, 76, 256, 10); // kayıtlar (artı şeklinde)
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4;
  const paneM = new THREE.MeshBasicMaterial({ map: tex });
  const hc = document.createElement('canvas'); hc.width = hc.height = 128; const h = hc.getContext('2d');
  const hg = h.createRadialGradient(64, 64, 0, 64, 64, 64);
  hg.addColorStop(0, 'rgba(255,200,120,.9)'); hg.addColorStop(.5, 'rgba(255,170,80,.3)'); hg.addColorStop(1, 'rgba(255,150,60,0)');
  h.fillStyle = hg; h.fillRect(0, 0, 128, 128);
  const haloM = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(hc), transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false });
  for (const x of [-3.2, 3.2]) {
    add(new THREE.PlaneGeometry(2.25, 1.85), paneM, x, 3.4, -25.72);
    add(new THREE.PlaneGeometry(4.2, 3.4), haloM, x, 3.4, -25.66);
  }
  for (const sx of [-1, 1]) {
    const p = add(new THREE.PlaneGeometry(1.85, 1.65), paneM, sx * 5.79, 3.4, -30.6); p.rotation.y = sx * Math.PI / 2;
    const q = add(new THREE.PlaneGeometry(3.4, 3), haloM, sx * 5.85, 3.4, -30.6); q.rotation.y = sx * Math.PI / 2;
  }
}
function loadModels() {
  if (!THREE.GLTFLoader || !window.C4_MODELS) return;
  const L = new THREE.GLTFLoader();
  try {
    L.parse(b64buf(C4_MODELS.atolye), '', gl => {
      const m = prep(gl.scene); m.position.set(0, 0, -30); scene.add(m);
      // Blender'da binanın merkez noktası 3 birim yukarıda; gövdeyi yere oturt (lamba zaten yerinde)
      const body = m.getObjectByName('Atolye001') || m.getObjectByName('Atolye'); if (body) body.position.y += 3;
      atolyeProc.visible = false;
      roofU.position.set(-3.4, 7.7, -30);
      litWindows();
    }, e => console.warn('atolye modeli', e));
    if (C4_MODELS.evler) L.parse(b64buf(C4_MODELS.evler), '', gl => {
      // şehrin çevresi: Blender'daki dört evden, yüzleri meydana dönük bir halka
      const kinds = ['ev_a', 'ev_b', 'ev_c', 'ev_d'].map(n => gl.scene.getObjectByName(n)).filter(Boolean).map(prep);
      if (!kinds.length) return;
      const widths = kinds.map(k => new THREE.Box3().setFromObject(k).getSize(new THREE.Vector3()).x);
      const R0 = 65, circ = Math.PI * 2 * R0;
      let arc = 0, i = 0;
      const order = [0, 1, 3, 2, 1, 0, 3, 1, 2, 0, 3, 2];
      while (arc < circ - 6) {
        const k = order[i % order.length] % kinds.length, w = widths[k], a = (arc + w / 2) / R0;
        const h = kinds[k].clone(); h.position.set(Math.cos(a) * R0, 0, Math.sin(a) * R0);
        h.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a)); scene.add(h);
        arc += w + 1.6 + (i % 3) * .6; i++;
      }
      ringProc.visible = false;
    }, e => console.warn('ev modelleri', e));
    L.parse(b64buf(C4_MODELS.lamba), '', gl => {
      const base = prep(gl.scene);
      LAMPS.forEach(l => { const c = base.clone(); c.position.set(l.x, 0, l.z); scene.add(c); l.proc.visible = false; glow(l.x, 5.15, l.z, 3.4, 3.4, .6); });
    }, e => console.warn('lamba modeli', e));
  } catch (e) { console.warn('modeller yüklenemedi', e); }
}

function regStation(o) { const r = ring(o.x, o.z, o.r, o.col); o.ring = r.m; o.glow = r.g; ST.push(o); }

function buildCar() {
  carG = new THREE.Group(); scene.add(carG);
  shell = new THREE.Group(); carG.add(shell);
  const yellow = M(0xffcf3f, { roughness: .35, emissive: 0x4a3300 });
  const body = add(new THREE.SphereGeometry(1, 28, 18), yellow, 0, .88, 0, shell); body.scale.set(1.15, .62, 1.55);
  const bump = add(new THREE.BoxGeometry(2.1, .28, .3), M(0x22303f), 0, .55, 1.5, shell);
  const bump2 = bump.clone(); bump2.position.z = -1.5; shell.add(bump2);
  const cab = add(new THREE.SphereGeometry(1, 22, 14), M(0x1c3d63, { roughness: .08, metalness: .6, emissive: 0x0a1a2e }), 0, 1.28, -.15, shell); cab.scale.set(.82, .56, .86);
  const hl = new THREE.MeshBasicMaterial({ color: 0xfff4c2 }), tl = new THREE.MeshBasicMaterial({ color: 0xff3b2b });
  [-.55, .55].forEach(x => { add(new THREE.SphereGeometry(.17, 10, 8), hl, x, .9, 1.47, shell); add(new THREE.SphereGeometry(.13, 8, 6), tl, x, .9, -1.5, shell); });
  roof = new THREE.Group(); roof.position.set(0, 1.75, -.15); shell.add(roof);
  add(new THREE.CylinderGeometry(.05, .05, 1.1, 6), M(0x22303f), 0, .55, 0, roof);
  const cc = canopy(0xff4a2b, 0xf3efe6, 1.65, .7, 8); cc.position.y = 1.3; roof.add(cc);
  add(new THREE.SphereGeometry(.09, 8, 6), M(0x22303f), 0, 1.72, 0, roof);
  const wg = new THREE.CylinderGeometry(.38, .38, .32, 16), wm = M(0x15191f, { roughness: .9 }), hm = M(0xc9d6e3, { roughness: .4 });
  [[-1.02, .9], [1.02, .9], [-1.02, -.9], [1.02, -.9]].forEach(([x, z]) => {
    const piv = new THREE.Group(); piv.position.set(x, .38, z); carG.add(piv);
    const sp = new THREE.Group(); piv.add(sp);
    const w = add(wg, wm, 0, 0, 0, sp); w.rotation.z = Math.PI / 2;
    const hub = add(new THREE.BoxGeometry(.34, .12, .5), hm, 0, 0, 0, sp);
    spinners.push(sp); if (z > 0) fronts.push(piv);
  });
  const spot = new THREE.SpotLight(0xfff1c9, 2.4, 30, .55, .6, 1.4); spot.position.set(0, 1.1, 1.5); carG.add(spot);
  const tgt = new THREE.Object3D(); tgt.position.set(0, 0, 10); carG.add(tgt); spot.target = tgt;
  const sh = flat(add(new THREE.CircleGeometry(1.6, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .38, depthWrite: false }), 0, .2, 0, carG)); sh.scale.y = 1.3;
}

const RAIN_N = reduce ? 500 : (coarse ? 1100 : 1800), RB = 26, RH = 26;
function buildRain() {
  rainArr = new Float32Array(RAIN_N * 6);
  for (let i = 0; i < RAIN_N; i++) setDrop(i, Math.random() * RH);
  rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rainArr, 3));
  scene.add(new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: 0x9fc3e6, transparent: true, opacity: .5 })));
  const rg = new THREE.RingGeometry(.1, .17, 16);
  for (let i = 0; i < 46; i++) {
    const m = flat(add(rg, new THREE.MeshBasicMaterial({ color: 0xbcd8f5, transparent: true, opacity: 0, depthWrite: false }), 0, .17, 0));
    m.userData.life = 1; ripples.push(m);
  }
}
function setDrop(i, y) {
  const x = S.x + (Math.random() * 2 - 1) * RB, z = S.z + (Math.random() * 2 - 1) * RB, o = i * 6;
  rainArr[o] = x; rainArr[o + 1] = y; rainArr[o + 2] = z; rainArr[o + 3] = x - .08; rainArr[o + 4] = y + .75; rainArr[o + 5] = z;
}
const underUmb = (x, z) => UMB.some(u => (x - u.x) ** 2 + (z - u.z) ** 2 < 15);

// ---------------- SES ----------------
let AC = null, master = null, eng = null, engG = null, noiseBuf = null, soundOn = true;
const ICON_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const ICON_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
$('#snd').innerHTML = ICON_ON;
function initAudio() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    master = AC.createGain(); master.gain.value = soundOn ? .8 : 0; master.connect(AC.destination);
    noiseBuf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = AC.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const hp = AC.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 400;
    const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200;
    const rg = AC.createGain(); rg.gain.value = .11;
    src.connect(hp); hp.connect(lp); lp.connect(rg); rg.connect(master); src.start();
    eng = AC.createOscillator(); eng.type = 'sawtooth'; eng.frequency.value = 40;
    const el = AC.createBiquadFilter(); el.type = 'lowpass'; el.frequency.value = 260;
    engG = AC.createGain(); engG.gain.value = .015;
    eng.connect(el); el.connect(engG); engG.connect(master); eng.start();
  } catch (e) { AC = null; }
}
function beep(f, at, dur) {
  const o = AC.createOscillator(), g = AC.createGain(); o.type = 'square'; o.frequency.value = f;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.07, at + .01); g.gain.setValueAtTime(.07, at + dur - .02); g.gain.linearRampToValueAtTime(0, at + dur);
  o.connect(g); g.connect(master); o.start(at); o.stop(at + dur + .02);
}
function honk() { if (!AC) return; const t = AC.currentTime; [392, 494].forEach(f => { beep(f, t, .13); beep(f, t + .2, .2); }); }
function noise(freq, gain, dur, attack) {
  if (!AC) return; const t = AC.currentTime;
  const s = AC.createBufferSource(); s.buffer = noiseBuf; const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq;
  const g = AC.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + .05);
}
$('#snd').onclick = () => {
  soundOn = !soundOn; initAudio();
  if (master) master.gain.value = soundOn ? .8 : 0;
  $('#snd').innerHTML = soundOn ? ICON_ON : ICON_OFF;
  $('#snd').setAttribute('aria-pressed', String(soundOn)); $('#snd').setAttribute('aria-label', soundOn ? 'Sesi kapat' : 'Sesi aç');
};

// ---------------- KONTROLLER ----------------
const KEYS = ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd', ' '];
addEventListener('keydown', e => {
  if (!running || e.target.closest('input,textarea')) return;
  const k = e.key.toLowerCase();
  if (KEYS.includes(k)) e.preventDefault();
  if (k === ' ' && !e.repeat) honk();
  if (k === 'r') respawn();
  if (k === 'escape') { dismissed = panelId; closePanel(); }
  K[k] = true;
});
addEventListener('keyup', e => { K[e.key.toLowerCase()] = false; });
addEventListener('blur', () => { for (const k in K) K[k] = false; });
$$('.pad[data-k]').forEach(b => {
  const on = e => { e.preventDefault(); T[b.dataset.k] = true; b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch (_) {} };
  const off = () => { T[b.dataset.k] = false; b.classList.remove('on'); };
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off);
  b.addEventListener('contextmenu', e => e.preventDefault());
});
$('#hornBtn').addEventListener('pointerdown', e => { e.preventDefault(); initAudio(); honk(); });
function axis() {
  const f = (K.arrowup || K.w || T.up ? 1 : 0) - (K.arrowdown || K.s || T.down ? 1 : 0);
  const s = (K.arrowleft || K.a || T.left ? 1 : 0) - (K.arrowright || K.d || T.right ? 1 : 0);
  return [f, s];
}
function respawn() { stopAuto(); S.x = 0; S.z = 9; S.h = Math.PI; S.v = 0; snapCam = true; }
// ---------------- OTOMATİK SÜRÜŞ ----------------
// Araba sağ şeritte gider (yolun ortasından 1,6 birim sağda). Rota: önce en yakın yola çık,
// gerekirse meydandan dön, sonra durağın halkasına gir. Rota yola çıkmadan önce engellere
// (lamba, şemsiye direği, bina...) karşı kontrol edilir; araba bu yolu yavaşça, çarpmadan izler.
const NAMES = { atolye: 'Atölye', yetenek: 'Yetenekler', iletisim: 'İletişim', projeler: 'Projeler' };
const LANE = 1.6, CAR_R = 1.2;
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const onNSf = (x, z) => Math.abs(x) < 4 && z > -26 && z < 34;
const onEWf = (x, z) => Math.abs(z) < 4 && x > -42 && x < 58;
function blockers(a, b) {
  const dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz || 1e-6, hit = [];
  for (const c of OB) {
    const t = cl(((c.x - a[0]) * dx + (c.z - a[1]) * dz) / L2, 0, 1);
    if (Math.hypot(a[0] + dx * t - c.x, a[1] + dz * t - c.z) < c.r + CAR_R) hit.push(c);
  }
  const n = Math.ceil(Math.sqrt(L2) / .4);
  for (const bx of BX) for (let i = 0; i <= n; i++) {
    const x = a[0] + dx * i / n, z = a[1] + dz * i / n;
    if (Math.hypot(x - cl(x, bx.x - bx.hw, bx.x + bx.hw), z - cl(z, bx.z - bx.hd, bx.z + bx.hd)) < CAR_R) { hit.push(bx); break; }
  }
  return hit;
}
const clear = (a, b) => blockers(a, b).length === 0;
function detour(a, b) {
  // a→b bir engele takılıyorsa, engelin iki yanından birinden dolaşan bir ara nokta bul
  const h = blockers(a, b)[0]; if (!h) return null;
  const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1, nx = -dz / L, nz = dx / L;
  const cands = h.hw != null
    ? [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz]) => [h.x + sx * (h.hw + CAR_R + .8), h.z + sz * (h.hd + CAR_R + .8)])
    : [1, -1].map(s => [h.x + nx * s * (h.r + CAR_R + 1), h.z + nz * s * (h.r + CAR_R + 1)]);
  cands.sort((p, q) => Math.hypot(p[0] - a[0], p[1] - a[1]) + Math.hypot(p[0] - b[0], p[1] - b[1]) - Math.hypot(q[0] - a[0], q[1] - a[1]) - Math.hypot(q[0] - b[0], q[1] - b[1]));
  return cands.find(q => clear(a, q) && clear(q, b)) || null;
}
function lanePlan(st, ax, pos) {
  // ax: arabanın çıktığı yol ('ns', 'ew' ya da meydan 'c'), pos: o yoldaki konumu
  const tAx = (st.kind === 'proj' || st.id === 'yetenek' || st.id === 'projeler') ? 'ew' : 'ns';
  const tPos = tAx === 'ew' ? st.x : st.z;
  const legs = [];
  if (ax === 'c') legs.push({ ax: tAx, from: tAx === 'ew' ? S.x : S.z });
  else if (ax === tAx) legs.push({ ax, from: pos });
  else { if (Math.abs(pos) > 1) legs.push({ ax, from: pos, to: 0 }); legs.push({ ax: tAx, from: 0 }); }
  const last = legs[legs.length - 1];
  const dirT = Math.sign(tPos - last.from) || 1;
  last.to = st.kind === 'proj' ? tPos - dirT * 3.5 : tPos;
  const pts = [];
  legs.forEach((L, i) => {
    const dir = Math.sign(L.to - L.from) || dirT;
    L.off = L.ax === 'ew' ? [0, dir * LANE] : [-dir * LANE, 0];
    const at = v => L.ax === 'ew' ? [v + L.off[0], L.off[1]] : [L.off[0], v + L.off[1]];
    if (i === 0) pts.push(at(L.from + dir * Math.min(2, Math.abs(L.to - L.from) / 3)));
    else { const pv = legs[i - 1]; pts.push(L.ax === 'ns' ? [L.off[0], pv.off[1]] : [pv.off[0], L.off[1]]); }
    if (i === legs.length - 1) pts.push(at(L.to));
  });
  if (st.kind === 'proj') pts.push([st.x - dirT * 1.2, st.z * .55]);
  return pts;
}
function plan(st) {
  const me = [S.x, S.z], onNS = onNSf(S.x, S.z), onEW = onEWf(S.x, S.z);
  const opts = onNS && onEW ? [['c']] : onNS ? [['ns', S.z]] : onEW ? [['ew', S.x]]
    : [['ns', cl(S.z, -24, 32), Math.abs(S.x)], ['ew', cl(S.x, -40, 56), Math.abs(S.z)]].sort((a, b) => a[2] - b[2]);
  let best = null;
  for (const [ax, pos] of opts) {
    let pts = [me, ...lanePlan(st, ax, pos)];
    // yol üstündeki her parçayı kontrol et, takılan varsa dolaş
    for (let i = 0; i < pts.length - 1; i++) {
      if (!clear(pts[i], pts[i + 1])) { const q = detour(pts[i], pts[i + 1]); if (q) { pts.splice(i + 1, 0, q); i++; } }
    }
    const ok = pts.every((p, i) => i === 0 || clear(pts[i - 1], p));
    if (ok) return pts;
    if (!best) best = pts;
  }
  return best;
}
function smoothPath(pts) {
  // köşeleri 3 birimlik yaylarla yuvarla, sonra sık noktalara böl
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[i - 1], p = pts[i], b = pts[i + 1];
    const la = Math.hypot(p[0] - a[0], p[1] - a[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const r = Math.min(3, la / 2, lb / 2);
    const s0 = [p[0] - (p[0] - a[0]) / la * r, p[1] - (p[1] - a[1]) / la * r], s1 = [p[0] + (b[0] - p[0]) / lb * r, p[1] + (b[1] - p[1]) / lb * r];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10, u = 1 - t;
      out.push([u * u * s0[0] + 2 * u * t * p[0] + t * t * s1[0], u * u * s0[1] + 2 * u * t * p[1] + t * t * s1[1]]);
    }
  }
  out.push(pts[pts.length - 1]);
  const cum = [0];
  for (let i = 1; i < out.length; i++) cum.push(cum[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
  return { pts: out, cum, total: cum[cum.length - 1] };
}
function pointAt(A, s) {
  s = cl(s, 0, A.total);
  let lo = 0, hi = A.cum.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (A.cum[m] <= s) lo = m; else hi = m; }
  const seg = A.cum[hi] - A.cum[lo] || 1, t = (s - A.cum[lo]) / seg, p = A.pts[lo], q = A.pts[hi];
  return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
}
function driveTo(id) {
  const st = ST.find(o => o.id === id); if (!st) return;
  if (classicOpen) closeClassic();
  dismissed = null;
  if (Math.hypot(S.x - st.x, S.z - st.z) < st.r) { stopAuto(); if (!panel.classList.contains('on')) openPanel(st); return; }
  const path = smoothPath(plan(st));
  auto = Object.assign(path, { st, s: 0, v: Math.max(0, S.v * Math.cos(0)), align: true });
  $('#autoTo').textContent = st.kind === 'proj' ? P[st.idx].kisa : NAMES[st.id];
  $('#auto').hidden = false;
}
function stopAuto() { auto = null; $('#auto').hidden = true; }
function autoStep(dt) {
  const A = auto;
  if (A.align) {
    // önce olduğu yerde yavaşça yola doğru dön
    const p = pointAt(A, Math.min(A.total, 1.5)), want = Math.atan2(p[0] - S.x, p[1] - S.z), diff = wrap(want - S.h);
    if (Math.abs(diff) < .15 || A.total < .5) A.align = false;
    else {
      S.h += Math.sign(diff) * Math.min(Math.abs(diff), 2.4 * dt);
      S.v += (0 - S.v) * Math.min(1, dt * 6); S.steer += (Math.sign(diff) - S.steer) * Math.min(1, dt * 8);
      return;
    }
  }
  // hız: düzde 7, virajda 3,5, varışa yaklaşınca yavaşla
  const here = pointAt(A, A.s), n1 = pointAt(A, A.s + 1.2), n2 = pointAt(A, A.s + 5);
  const bend = Math.abs(wrap(Math.atan2(n2[0] - n1[0], n2[1] - n1[1]) - Math.atan2(n1[0] - here[0], n1[1] - here[1])));
  const vt = Math.min(bend > .35 ? 3.5 : 7, .9 + (A.total - A.s) * 1.1);
  A.v += cl(vt - A.v, -9 * dt, 5 * dt);
  A.s = Math.min(A.total, A.s + A.v * dt);
  const p = pointAt(A, A.s), q = pointAt(A, A.s + .8), h0 = S.h;
  if (Math.hypot(q[0] - p[0], q[1] - p[1]) > .05) S.h += cl(wrap(Math.atan2(q[0] - p[0], q[1] - p[1]) - S.h), -3.5 * dt, 3.5 * dt);
  S.x = p[0]; S.z = p[1]; S.v = A.v;
  const st = cl(wrap(S.h - h0) / Math.max(dt, 1e-3) / (2.3 * cl(S.v / 5, .25, 1)), -1, 1);
  S.steer += (st - S.steer) * Math.min(1, dt * 8);
  if (A.s >= A.total - 1e-3) { S.v = 0; stopAuto(); }
}
$('#nav').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) driveTo(b.dataset.go); });
$('#autoStop').onclick = stopAuto;
panel.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) driveTo(g.dataset.go);
  const c = e.target.closest('[data-classic]'); if (c) openClassic(c.dataset.classic);
});
$('#pclose').onclick = () => { dismissed = panelId; closePanel(); };
$('#cls').onclick = () => openClassic();
$('#back3d').onclick = closeClassic;
mini.addEventListener('click', e => {
  const r = mini.getBoundingClientRect(), s = 64 / 60;
  const wx = ((e.clientX - r.left) * 140 / r.width - 70) / s, wz = ((e.clientY - r.top) * 140 / r.height - 70) / s;
  let best = null, bd = 12;
  for (const st of ST) { const d = Math.hypot(st.x - wx, st.z - wz); if (d < bd) { bd = d; best = st; } }
  if (best) driveTo(best.id);
});

function start() {
  if (!R) { openClassic(); return; }
  initAudio();
  hideIntro(); classic.hidden = true; classicOpen = false;
  running = true; showHud(true);
  if (!started) {
    started = true; requestAnimationFrame(frame);
    setTimeout(() => { hint.style.opacity = '.55'; }, 9000);
  }
}

// ---------------- DÖNGÜ ----------------
function toast(t) { if (t0 - toastT < .9) return; toastT = t0; const e = $('#toast'); e.textContent = t; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); }
const OUCH = ['Pardon!', 'Dikkat!', 'Ayy!', 'Sigortan var mı?', 'Yavaş!'];
function bumped(hard, u) {
  if (hard) { toast(OUCH[Math.floor(Math.random() * OUCH.length)]); noise(260, .5, .25, .005); }
  if (u != null) UMB[u].wob = 1;
}
function collide() {
  for (const c of OB) {
    const dx = S.x - c.x, dz = S.z - c.z, d = Math.hypot(dx, dz), m = c.r + 1.25;
    if (d < m && d > 1e-4) { S.x = c.x + dx / d * m; S.z = c.z + dz / d * m; bumped(Math.abs(S.v) > 4, c.umb); S.v *= -.35; }
  }
  for (const b of BX) {
    const px = Math.max(b.x - b.hw, Math.min(S.x, b.x + b.hw)), pz = Math.max(b.z - b.hd, Math.min(S.z, b.z + b.hd));
    let dx = S.x - px, dz = S.z - pz, d = Math.hypot(dx, dz);
    if (d < 1.25) {
      if (d < 1e-4) { dx = 0; dz = 1; d = 1; }
      S.x = px + dx / d * 1.25; S.z = pz + dz / d * 1.25; bumped(Math.abs(S.v) > 4); S.v *= -.35;
    }
  }
  const d = Math.hypot(S.x, S.z);
  if (d > 58) { S.x *= 58 / d; S.z *= 58 / d; S.v *= -.3; toast('Şehir bitti!'); }
}
let accelPrev = 0;
function update(dt, t) {
  const [f, s] = axis();
  if (auto && (f || s)) stopAuto();          // bir tuşa basınca direksiyon sende
  if (auto) autoStep(dt);
  else {
    if (f) S.v += f * (Math.sign(S.v) === -f && Math.abs(S.v) > .5 ? 34 : 18) * dt;
    else S.v *= Math.max(0, 1 - 1.8 * dt);
    S.v = Math.max(-7, Math.min(16, S.v));
    S.steer += (s - S.steer) * Math.min(1, dt * 8);
    S.h += S.steer * 2.3 * dt * Math.max(-1, Math.min(1, S.v / 5));
    S.x += Math.sin(S.h) * S.v * dt; S.z += Math.cos(S.h) * S.v * dt;
    collide();
  }
  carG.position.set(S.x, .06, S.z); carG.rotation.y = S.h;
  const acc = (S.v - accelPrev) / Math.max(dt, 1e-3); accelPrev = S.v;
  shell.rotation.z += (-S.steer * S.v * .014 - shell.rotation.z) * Math.min(1, dt * 6);
  shell.rotation.x += (-acc * .006 - shell.rotation.x) * Math.min(1, dt * 5);
  shell.position.y = Math.abs(S.v) > .5 ? Math.sin(t * 22) * .015 : 0;
  roof.rotation.x = -S.v * .022 + Math.sin(t * 3) * .03; roof.rotation.y += dt * (.4 + Math.abs(S.v) * .25);
  spinners.forEach(w => { w.rotation.x += S.v * dt / .38; });
  fronts.forEach(p => { p.rotation.y = S.steer * .45; });
  if (eng && soundOn) { eng.frequency.setTargetAtTime(38 + Math.abs(S.v) * 7, AC.currentTime, .1); engG.gain.setTargetAtTime(.012 + Math.abs(S.v) * .0035, AC.currentTime, .1); }

  // kamera
  const zoom = innerWidth < innerHeight ? 1.5 : 1;
  const tx = S.x, ty = 27 * zoom, tz = S.z + 23 * zoom;
  if (snapCam) { camPos.set(tx, ty, tz); camLook.set(S.x, .5, S.z - 2); snapCam = false; }
  const k = 1 - Math.exp(-4 * dt);
  camPos.x += (tx - camPos.x) * k; camPos.y += (ty - camPos.y) * k; camPos.z += (tz - camPos.z) * k;
  camLook.x += (S.x - camLook.x) * k; camLook.y = .5; camLook.z += (S.z - 2 - camLook.z) * k;
  cam.position.copy(camPos); cam.lookAt(camLook);

  // duraklar
  let near = null;
  for (const st of ST) {
    const inside = Math.hypot(S.x - st.x, S.z - st.z) < st.r;
    if (inside) near = st;
    st.ring.material.opacity = inside ? .95 : .4 + Math.sin(t * 2.4 + st.x) * .15;
    st.glow.material.opacity = inside ? .16 : .05;
  }
  if (near !== cur) {
    cur = near;
    if (cur) { if (dismissed !== cur.id && (!auto || auto.st === cur)) openPanel(cur); }
    else { dismissed = null; closePanel(); }
  }

  // şemsiyeler
  UMB.forEach((u, i) => {
    const act = cur && cur.kind === 'proj' && cur.idx === i;
    u.act += ((act ? 1 : 0) - u.act) * Math.min(1, dt * 4);
    u.can.rotation.y += dt * (.25 + u.act * 2.2);
    u.g.position.y = u.act * (.4 + Math.sin(t * 3) * .2);
    u.g.rotation.z = Math.sin(t * 16) * .14 * u.wob; u.wob *= Math.pow(.04, dt);
  });

  // yağmur
  const fall = 30 * dt, wind = 2.2 * dt;
  for (let i = 0; i < RAIN_N; i++) {
    const o = i * 6;
    let x = rainArr[o] + wind, y = rainArr[o + 1] - fall, z = rainArr[o + 2];
    if (y < 0 || (y < 6.6 && underUmb(x, z))) { setDrop(i, RH + Math.random() * 3); continue; }
    if (x - S.x > RB) x -= RB * 2; else if (S.x - x > RB) x += RB * 2;
    if (z - S.z > RB) z -= RB * 2; else if (S.z - z > RB) z += RB * 2;
    rainArr[o] = x; rainArr[o + 1] = y; rainArr[o + 2] = z; rainArr[o + 3] = x - .08; rainArr[o + 4] = y + .75; rainArr[o + 5] = z;
  }
  rainGeo.attributes.position.needsUpdate = true;
  let spawn = dt * (reduce ? 20 : 70);
  for (const r of ripples) {
    if (r.userData.life >= 1) {
      if (spawn >= 1 || Math.random() < spawn) {
        spawn--; const x = S.x + (Math.random() * 2 - 1) * 18, z = S.z + (Math.random() * 2 - 1) * 14;
        if (underUmb(x, z)) continue;
        r.position.set(x, .17, z); r.userData.life = 0;
      } else continue;
    }
    r.userData.life += dt * 1.8;
    const l = Math.min(1, r.userData.life); r.scale.setScalar(1 + l * 3.5); r.material.opacity = (1 - l) * .38;
  }

  // şimşek
  if (!reduce && t > nextBolt) { bolt = .5; nextBolt = t + 14 + Math.random() * 16; setTimeout(() => noise(140, .9, 2.8, .25), 700); }
  if (bolt > 0) {
    bolt -= dt; const fl = (bolt > .4 || (bolt < .28 && bolt > .2)) ? 1 : 0;
    hemi.intensity = .8 + fl * 2.6; $('#flash').style.opacity = fl * .3;
    if (bolt <= 0) { hemi.intensity = .8; $('#flash').style.opacity = 0; }
  }
}

const mg = mini.getContext('2d');
function drawMini() {
  const c = 70, s = 64 / 60;
  mg.clearRect(0, 0, 140, 140); mg.save();
  mg.beginPath(); mg.arc(c, c, 69, 0, 7); mg.fillStyle = 'rgba(13,27,42,.88)'; mg.fill(); mg.clip();
  mg.strokeStyle = '#2b4866'; mg.lineWidth = 7 * s; mg.beginPath();
  mg.moveTo(c, c - 33 * s); mg.lineTo(c, c + 33 * s); mg.moveTo(c - 41 * s, c); mg.lineTo(c + 57 * s, c); mg.stroke();
  for (const st of ST) {
    mg.fillStyle = '#' + st.col.toString(16).padStart(6, '0');
    mg.beginPath(); mg.arc(c + st.x * s, c + st.z * s, st === cur ? 6 : 4, 0, 7); mg.fill();
  }
  mg.translate(c + S.x * s, c + S.z * s); mg.rotate(-S.h);
  mg.fillStyle = '#ffffff'; mg.strokeStyle = '#0d1b2a'; mg.lineWidth = 2;
  mg.beginPath(); mg.moveTo(0, 8); mg.lineTo(-5, -5); mg.lineTo(5, -5); mg.closePath(); mg.fill(); mg.stroke();
  mg.restore();
}

let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min((now - last) / 1000, .05); last = now;
  if (!running || !built) return;
  t0 += dt; update(dt, t0); R.render(scene, cam);
  if (++mmTick % 2 === 0) drawMini();
}
function resize() {
  if (!R || !cam) return;
  R.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
}
addEventListener('resize', resize);
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); else if (running && !classicOpen && AC) AC.resume(); });
window.__step = (n, dt) => { for (let i = 0; i < n; i++) { t0 += dt; update(dt, t0); } R.render(scene, cam); drawMini(); };

if (R) {
  Promise.race([Promise.all([document.fonts.load('110px Anton'), document.fonts.load('800 34px Archivo')]), new Promise(r => setTimeout(r, 2500))])
    .catch(() => {}).then(() => {
      build();
      R.render(scene, cam);
      if (window.__pending === 'go') start();
    });
}
if (window.__pending === 'classic') openClassic();
if (location.hash === '#klasik') openClassic();
}
