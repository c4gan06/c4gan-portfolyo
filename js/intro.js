{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const XS = [-100, -60, -20, 20, 60, 100];
  window.umbSVG = function (a, b) {
    let p = '';
    for (let i = 0; i < 5; i++) {
      const x1 = XS[i], x2 = XS[i + 1];
      p += `<path d="M0,-95 Q${x1 * .8},-88 ${x1},0 Q${(x1 + x2) / 2},-17 ${x2},0 Q${x2 * .8},-88 0,-95Z" fill="${i % 2 ? b : a}"/>`;
    }
    return `<svg viewBox="-120 -120 240 225" aria-hidden="true"><g fill="none" stroke="#0d1b2a" stroke-linecap="round"><path d="M0,-95V-113" stroke-width="6"/><path d="M0,-6V70Q0,94 -18,94Q-33,94 -33,79" stroke-width="9"/></g><g stroke="#0d1b2a" stroke-width="4" stroke-linejoin="round">${p}</g><path d="M-62,-62Q-40,-86 -8,-90" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/></svg>`;
  };
  const I = document.getElementById('intro'), U = document.getElementById('umb');
  U.innerHTML = umbSVG('#ff4a2b', '#ffcf3f');

  // silüet şehir
  let s = '', x = 0;
  while (x < 1200) {
    const w = 46 + Math.random() * 90, h = 60 + Math.random() * 170;
    s += `<rect x="${x.toFixed(0)}" y="${(260 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}"/>`;
    for (let wy = 260 - h + 14; wy < 250; wy += 22) for (let wx = x + 10; wx < x + w - 12; wx += 18)
      if (Math.random() < .22) s += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="8" height="10" fill="${Math.random() < .8 ? '#ffcf6b' : '#8fd3ff'}" opacity=".8"/>`;
    x += w + (Math.random() < .3 ? 14 : 0);
  }
  // Blender'da render alınmış sokak (sokak.webp); yüklenemezse çizilmiş silüet kalır
  const sky = document.getElementById('sky'), skyImg = document.getElementById('skyimg');
  sky.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice"><g fill="#08121d">${s}</g></svg>`);
  const skyOk = () => sky.classList.add('img');
  if (skyImg.complete && skyImg.naturalWidth) skyOk(); else { skyImg.onload = skyOk; skyImg.onerror = () => skyImg.remove(); }

  // 2D yağmur ve camdaki damlalar
  const c = document.getElementById('rain2d'), g = c.getContext('2d');
  let W = 0, H = 0, dpr = 1;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = c.width = innerWidth * dpr; H = c.height = innerHeight * dpr; };
  size(); addEventListener('resize', size);
  const drops = Array.from({ length: reduce ? 90 : 280 }, () => ({ x: Math.random() * 1.1, y: Math.random(), v: 1.1 + Math.random() * .9, l: .02 + Math.random() * .035 }));
  const glass = [];
  let run = true, last = performance.now();
  function loop(t) {
    if (!run) return;
    const dt = Math.min((t - last) / 1000, .05); last = t;
    g.clearRect(0, 0, W, H);
    g.strokeStyle = 'rgba(170,205,240,.42)'; g.lineWidth = 1.3 * dpr; g.beginPath();
    for (const d of drops) {
      d.y += d.v * dt; d.x -= .1 * dt;
      if (d.y > 1.05) { d.y = -.06; d.x = Math.random() * 1.15; }
      const px = d.x * W, py = d.y * H, len = d.l * H;
      g.moveTo(px, py); g.lineTo(px + len * .14, py - len);
    }
    g.stroke();
    for (let i = glass.length - 1; i >= 0; i--) {
      const b = glass[i];
      b.y += b.v * dt; b.v += (Math.random() < .03 ? 40 : 2) * dt * dpr;
      g.strokeStyle = 'rgba(190,215,245,.13)'; g.lineWidth = b.r * 1.1;
      g.beginPath(); g.moveTo(b.x, b.y0); g.lineTo(b.x, b.y); g.stroke();
      g.fillStyle = 'rgba(205,228,255,.42)'; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,.65)'; g.beginPath(); g.arc(b.x - b.r * .3, b.y - b.r * .35, b.r * .28, 0, 7); g.fill();
      if (b.y - b.r > H) glass.splice(i, 1);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  window.stopIntroRain = () => { run = false; };

  // zaman çizelgesi: şemsiye uçar, çarpar, kayar
  const ready = () => I.classList.add('ready');
  function hit() {
    I.classList.add('shake');
    document.getElementById('bam').classList.add('pop');
    const sp = document.getElementById('splash');
    let h = '';
    for (let i = 0; i < 18; i++) h += `<i style="--a:${i * 20 + Math.random() * 10}deg;--d:${180 + Math.random() * 220}px;width:${8 + Math.random() * 14}px;height:${8 + Math.random() * 14}px"></i>`;
    sp.innerHTML = h;
    for (let i = 0; i < 24; i++) {
      const y = H / 2 + (Math.random() - .5) * H * .45;
      glass.push({ x: W / 2 + (Math.random() - .5) * W * .5, y, y0: y, r: (3 + Math.random() * 7) * dpr, v: (8 + Math.random() * 40) * dpr });
    }
    setTimeout(() => { U.className = 'slide'; }, 650);
    setTimeout(ready, 1150);
  }
  U.addEventListener('animationend', e => {
    if (e.animationName === 'fly') { U.className = 'hit'; hit(); }
    else if (e.animationName === 'slide') U.style.display = 'none';
  });
  if (reduce) ready(); else setTimeout(() => { U.className = 'fly'; }, 900);
  document.getElementById('skip').onclick = () => { U.style.display = 'none'; ready(); };
  document.getElementById('go').onclick = () => window.__start ? window.__start() : (window.__pending = 'go');
  document.getElementById('toClassic').onclick = () => window.__classic ? window.__classic() : (window.__pending = 'classic');
}
