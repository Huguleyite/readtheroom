/* SEASONAL:christmas
   Self-expiring holiday layer. Active through Jan 1, 2027 (US Eastern).
   Preview any time with ?season=christmas. Rollback: delete this file and the one tagged loader line. */
(function () {
  'use strict';
  if (window.self !== window.top) return;
  var forced = /[?&]season=christmas(&|$)/.test(location.search);
  var day;
  try { day = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
  catch (e) { day = new Date().toISOString().slice(0, 10); }
  if (!forced && !(day >= '2026-12-04' && day <= '2027-01-01')) return;
  var hero = document.querySelector('.hero');
  if (!hero || document.getElementById('sx-xmas-style')) return;
  var scene = document.createElement('div'); scene.id = 'sx-scene'; hero.parentNode.insertBefore(scene, hero); scene.appendChild(hero);
  function tidy() { var after = scene.nextSibling; [].slice.call(scene.children).forEach(function (el) { if (el !== hero && el.id !== 'ss-player' && !el.hasAttribute('data-sx') && el.tagName !== 'SCRIPT') scene.parentNode.insertBefore(el, after); }); }
  new MutationObserver(tidy).observe(scene, { childList: true });
  function add(css) { var s = document.createElement('style'); s.id = 'sx-xmas-style'; s.textContent = css; document.head.appendChild(s); }
  function drift(n, make, step, draw) {
    var c = document.createElement('canvas'); c.className = 'sx-fx'; c.setAttribute('aria-hidden', 'true'); c.setAttribute('data-sx', ''); scene.appendChild(c);
    var x = c.getContext('2d'), w, h, p = [], on = true;
    function size() { w = c.width = scene.clientWidth; h = c.height = scene.clientHeight; p = []; var k = Math.round(n * Math.min(1, w / 1100) + 14); for (var i = 0; i < k; i++) p.push(make(w, h)); paint(); }
    function paint() { x.clearRect(0, 0, w, h); p.forEach(function (f) { draw(x, f); }); }
    function tick() { if (on) { p.forEach(function (f) { step(f, w, h); }); paint(); } requestAnimationFrame(tick); }
    size(); window.addEventListener('resize', size); if ('ResizeObserver' in window) new ResizeObserver(function () { if (scene.clientHeight !== h) size(); }).observe(scene);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { on = e[0].isIntersecting; }).observe(scene);
    if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) requestAnimationFrame(tick);
  }
  function lights(cols) {
    var s = '<svg viewBox="0 0 1600 70" preserveAspectRatio="xMidYMin slice" aria-hidden="true">', wire = 'M0 8', b = '';
    for (var i = 0; i < 10; i++) { var a = i * 160; wire += ' Q' + (a + 80) + ' 52 ' + (a + 160) + ' 8';
      [0.2, 0.4, 0.6, 0.8].forEach(function (t, j) { var y = 8 + 88 * t * (1 - t), col = cols[(i * 4 + j) % cols.length];
        b += '<ellipse class="sx-b sx-b' + (j % 3) + '" cx="' + (a + 160 * t) + '" cy="' + (y + 8) + '" rx="4" ry="7" fill="' + col + '" style="color:' + col + '"/>'; }); }
    var d = document.createElement('div'); d.className = 'sx-lights'; d.innerHTML = s + '<path d="' + wire + '" fill="none" stroke="rgba(207,220,239,.45)" stroke-width="1.5"/>' + b + '</svg>'; return d;
  }
  var LIGHTCSS = '#sx-scene{position:relative;overflow:hidden}#sx-scene>#ss-player{position:relative;z-index:3;background:transparent!important}@media(max-width:900px){#sx-scene>#ss-player{margin-left:1rem;margin-right:1rem}}' +
    '.sx-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}' +
    '.sx-lights{position:absolute;left:0;right:0;height:70px;overflow:hidden;pointer-events:none;z-index:2}.sx-lights svg{width:100%;height:70px;min-width:900px}' +
    '.sx-b{filter:drop-shadow(0 0 6px currentColor)}@media (prefers-reduced-motion:no-preference){.sx-b{animation:sxg 3.2s ease-in-out infinite}.sx-b1{animation-delay:1.1s}.sx-b2{animation-delay:2.2s}}@keyframes sxg{50%{opacity:.45}}';

  add(LIGHTCSS +
    '#sx-scene{padding-bottom:84px;background:radial-gradient(ellipse at 50% 0%,rgba(120,150,210,.28),transparent 45%),linear-gradient(180deg,#08122b,#13264d)}#sx-scene>.hero{position:relative;background:transparent!important}' +
    '.hero-inner{position:relative;z-index:1}.sx-lights{top:0}' +
    '.sx-eye{display:block;font:600 11px/1 "DM Sans",sans-serif;letter-spacing:.32em;text-transform:uppercase;color:#cfdcef;margin:0 0 18px}' +
    '.sx-ribbon{position:absolute;left:0;right:0;bottom:0;width:100%;height:56px;z-index:0;pointer-events:none}' +
    '.split-panel{border-top:3px solid #cfdcef;box-shadow:inset 0 0 0 1px rgba(207,220,239,.35)}');
  drift(150, function (w, h) { return { x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2 + .6, v: Math.random() * .5 + .2, s: Math.random() * 6 }; },
    function (f, w, h) { f.y += f.v; f.s += .01; f.x += Math.sin(f.s) * .25; if (f.y > h) { f.y = -4; f.x = Math.random() * w; } },
    function (x, f) { x.fillStyle = 'rgba(235,242,255,.75)'; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.29); x.fill(); });
  hero.appendChild(lights(['#e8c96a', '#d9534f', '#e9f0f8', '#5fae7a']));
  var inner = hero.querySelector('.hero-inner'), eye = document.createElement('span'); eye.className = 'sx-eye'; eye.textContent = 'Winter Edition'; inner.insertBefore(eye, inner.firstChild);
  scene.insertAdjacentHTML('beforeend', '<svg data-sx="" class="sx-ribbon" viewBox="0 0 1600 56" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 40C260 4 480 56 800 30S1330 4 1620 26" fill="none" stroke="#dfe8f4" stroke-width="3" opacity=".75"/><path d="M-20 52C270 16 490 66 810 42S1340 16 1620 38" fill="none" stroke="#dfe8f4" stroke-width="1" opacity=".5"/></svg>');
})();
