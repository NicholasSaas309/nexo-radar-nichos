/* Rede de partículas — fundo do hero.
   Partículas à deriva, ligadas por linhas finas quando próximas; o cursor as atrai.
   Porte vanilla (sem React/Tailwind) do componente ParticlesNetwork, nas cores do Nexo.
   O tamanho é medido a cada quadro: funciona mesmo se o hero ainda não tinha altura no load. */
(function () {
  function mount(host) {
    var canvas = host.querySelector('.hero-particles');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var line = '52, 211, 153';   // esmeralda (--primary-2) para as linhas
    var dot = '52, 211, 153';    // esmeralda para os pontos
    var gold = '227, 195, 107';  // dourado (--gold) para um pingo de brilho
    var density = 0.00018;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var w = 0, h = 0;
    var dots = [];
    var mouse = { x: -9999, y: -9999 };

    function build() {
      var count = Math.max(40, Math.round(w * h * density));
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

    // Mede o hero; se mudou de tamanho, redimensiona o canvas e recria as partículas.
    function syncSize() {
      var r = host.getBoundingClientRect();
      var nw = Math.round(r.width), nh = Math.round(r.height);
      if (!nw || !nh) return false;
      if (nw !== w || nh !== h) {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = nw; h = nh;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        build();
        return true;
      }
      return false;
    }

    function render() {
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
          if (ld < 130) {
            ctx.strokeStyle = 'rgba(' + line + ', ' + (0.5 * (1 - ld / 130)) + ')';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        var p = dots[i];
        ctx.fillStyle = 'rgba(' + (p.g ? gold : dot) + ', ' + (p.g ? 1 : 0.95) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.g ? 2.2 : 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      var changed = syncSize();
      if (w && h) {
        if (!reduced) render();      // animação normal
        else if (changed) render();  // "reduzir movimento": desenha estático e só refaz ao mudar de tamanho
      }
      requestAnimationFrame(loop);
    }

    host.addEventListener('pointermove', function (e) {
      var r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    host.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; });

    requestAnimationFrame(loop);
  }

  function init() {
    var hero = document.querySelector('.hero');
    if (hero) mount(hero);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
