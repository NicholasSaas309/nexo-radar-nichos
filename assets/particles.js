/* Rede de partículas — fundo do hero.
   Partículas à deriva, ligadas por linhas finas quando próximas; o cursor as atrai.
   Porte vanilla (sem React/Tailwind) do componente ParticlesNetwork, nas cores do Nexo. */
(function () {
  function mount(host) {
    var canvas = host.querySelector('.hero-particles');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var line = '52, 211, 153';   // esmeralda (--primary-2) para as linhas
    var dot = '52, 211, 153';    // esmeralda para os pontos
    var gold = '227, 195, 107';  // dourado (--gold) para um pingo de brilho
    var density = 0.00012;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var w = 0, h = 0, frame = 0;
    var mouse = { x: -9999, y: -9999 };
    var dots = [];

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      if (!w || !h) return;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.max(30, Math.round(w * h * density));
      dots = [];
      for (var i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          g: Math.random() < 0.16 // ~16% dourados
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var k = 0; k < dots.length; k++) {
        var d = dots[k];
        var dx = mouse.x - d.x, dy = mouse.y - d.y, dist = Math.hypot(dx, dy);
        if (dist < 160 && dist > 0) { d.vx += dx / dist * 0.02; d.vy += dy / dist * 0.02; }
        d.vx *= 0.99; d.vy *= 0.99; d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
      }
      for (var i = 0; i < dots.length; i++) {
        for (var j = i + 1; j < dots.length; j++) {
          var a = dots[i], b = dots[j], ld = Math.hypot(a.x - b.x, a.y - b.y);
          if (ld < 120) {
            ctx.strokeStyle = 'rgba(' + line + ', ' + (0.3 * (1 - ld / 120)) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        var p = dots[i];
        ctx.fillStyle = 'rgba(' + (p.g ? gold : dot) + ', ' + (p.g ? 0.95 : 0.85) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.g ? 1.9 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduced) frame = requestAnimationFrame(draw);
    }

    function onMove(e) {
      var r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }
    function onLeave() { mouse.x = mouse.y = -9999; }

    resize();
    draw();
    if (window.ResizeObserver) { var ro = new ResizeObserver(resize); ro.observe(host); }
    else window.addEventListener('resize', resize);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
  }

  function init() {
    var hero = document.querySelector('.hero');
    if (hero) mount(hero);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
