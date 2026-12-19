(function () {
  'use strict';
  var NICHES = window.NEXO_NICHES || [];
  var CITIES = window.NEXO_CITIES || {};
  var UF_LABEL = window.NEXO_UF_LABEL || {};
  var SOURCES = window.NEXO_SOURCES || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sorted = NICHES.slice().sort(function (a, b) { return b.score - a.score; });
  var state = { niche: null, uf: null };

  function mapsUrl(search, city, uf) {
    return 'https://www.google.com/maps/search/' + encodeURIComponent(search + ' ' + city + ' ' + uf);
  }
  function dayIndex() { return Math.floor(Date.now() / 86400000); }
  function citiesOf(uf) { return (CITIES[uf] || []).slice().sort(function (a, b) { return b[1] - a[1]; }); }
  function porteDots(n) { var h = ''; for (var i = 5; i >= 2; i--) h += '<i class="' + (i <= n ? 'on' : '') + '"></i>'; return h; }

  function fmtDate(iso) { var p = String(iso || '').split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : iso; }

  function renderStatic() {
    $('#updated').textContent = 'Atualizado em ' + fmtDate(window.NEXO_UPDATED);
    $('#sources-list').innerHTML = SOURCES.map(function (s) {
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.name) + ' ↗</a></li>';
    }).join('');
  }

  function renderFocus() {
    var top = sorted.slice(0, 6);
    if (!top.length) return;
    var di = dayIndex();
    var n = top[di % top.length];
    var uf = n.states[di % n.states.length];
    var list = citiesOf(uf);
    var city = list.length ? list[di % list.length][0] : (UF_LABEL[uf] || uf);
    $('#focus').innerHTML =
      '<span class="tag">★ FOCO DO DIA</span>' +
      '<h3>' + esc(n.emoji) + ' ' + esc(n.label) + '</h3>' +
      '<p>Comece por <span class="focus-city">' + esc(city) + '/' + esc(uf) + '</span>. ' + esc(n.pitch) + '</p>' +
      '<a class="maps-btn" href="' + esc(mapsUrl(n.search, city, uf)) + '" target="_blank" rel="noopener noreferrer">Buscar no Google Maps ↗</a>';
  }

  function renderNiches() {
    $('#niche-grid').innerHTML = sorted.map(function (n, i) {
      return '<button class="niche-card" data-niche="' + esc(n.key) + '">' +
        '<span class="rank-badge">#' + (i + 1) + '</span>' +
        '<span class="nc-emoji">' + esc(n.emoji) + '</span>' +
        '<h3>' + esc(n.label) + '</h3>' +
        '<span class="score-row"><span class="score-num">' + esc(n.score) + '</span><span class="score-lbl">oportunidade</span></span>' +
        '</button>';
    }).join('');
  }

  function renderRank() {
    $('#rank-list').innerHTML = sorted.map(function (n, i) {
      return '<div class="rank-row" data-niche="' + esc(n.key) + '">' +
        '<span class="rr-pos">' + (i + 1) + '</span>' +
        '<span class="rr-emo">' + esc(n.emoji) + '</span>' +
        '<span class="rr-name">' + esc(n.label) + '<small>Demanda ' + n.demanda + ' · Sem site ' + n.semSite + ' · Venda ' + n.venda + '</small></span>' +
        '<span class="rr-score">' + esc(n.score) + '</span>' +
        '</div>';
    }).join('');
  }

  function metric(label, val) {
    return '<div class="metric"><small>' + label + '</small><div class="bar"><i style="width:' + Math.max(0, Math.min(100, val)) + '%"></i></div><b>' + val + '</b></div>';
  }

  function selectNiche(key, scroll) {
    var n = sorted.filter(function (x) { return x.key === key; })[0];
    if (!n) return;
    state.niche = n; state.uf = null;
    Array.prototype.forEach.call(document.querySelectorAll('.niche-card'), function (el) {
      el.classList.toggle('active', el.getAttribute('data-niche') === key);
    });
    var sum = $('#niche-summary');
    sum.className = 'niche-summary show';
    sum.innerHTML =
      '<div class="ns-top"><span class="emo">' + esc(n.emoji) + '</span><h3>' + esc(n.label) + '</h3></div>' +
      '<p class="ns-why">' + esc(n.why) + '</p>' +
      '<div class="ns-pitch"><strong>Argumento:</strong> ' + esc(n.pitch) + '</div>' +
      '<div class="metrics">' + metric('Demanda', n.demanda) + metric('Sem site', n.semSite) + metric('Venda', n.venda) + '</div>';
    renderUf(n);
    $('#step-state').classList.remove('is-locked');
    $('#step-state').classList.add('in');
    // volta o passo 3 para o estado travado até escolher um novo estado
    $('#step-city').classList.add('is-locked');
    $('#city-list').innerHTML = '';
    $('#city-sub').textContent = '';
    if (scroll !== false) $('#step-state').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderUf(n) {
    var best = n.states.slice();
    var rest = Object.keys(UF_LABEL).filter(function (uf) { return best.indexOf(uf) === -1; })
      .sort(function (a, b) { return (UF_LABEL[a] || a).localeCompare(UF_LABEL[b] || b); });
    var order = best.concat(rest);
    $('#uf-grid').innerHTML = order.map(function (uf) {
      var isBest = best.indexOf(uf) !== -1;
      return '<button class="uf-chip' + (isBest ? ' best' : '') + '" data-uf="' + esc(uf) + '">' +
        '<span class="uf-code">' + esc(uf) + (isBest ? ' <span class="star">★</span>' : '') + '</span>' +
        '<span class="uf-name">' + esc(UF_LABEL[uf] || uf) + '</span>' +
        '</button>';
    }).join('');
  }

  function selectUf(uf) {
    if (!state.niche) return;
    state.uf = uf;
    Array.prototype.forEach.call(document.querySelectorAll('.uf-chip'), function (el) {
      el.classList.toggle('active', el.getAttribute('data-uf') === uf);
    });
    var n = state.niche;
    var list = citiesOf(uf);
    $('#city-sub').innerHTML = 'Buscando <strong>' + esc(n.label) + '</strong> em <strong>' + esc(UF_LABEL[uf] || uf) + '</strong> — ordenado por porte de mercado (capital + interior).';
    $('#city-list').innerHTML = list.map(function (c, i) {
      return '<div class="city-card" style="animation-delay:' + (i * 35) + 'ms">' +
        '<div class="city-info"><div class="city-name">' + esc(c[0]) + '</div><div class="porte" title="Porte de mercado">' + porteDots(c[1]) + '</div></div>' +
        '<a class="maps-btn" href="' + esc(mapsUrl(n.search, c[0], uf)) + '" target="_blank" rel="noopener noreferrer">Maps ↗</a>' +
        '</div>';
    }).join('') || '<p class="step-sub">Sem cidades cadastradas para este estado.</p>';
    $('#step-city').classList.remove('is-locked');
    $('#step-city').classList.add('in');
    $('#step-city').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function bind() {
    document.addEventListener('click', function (e) {
      var nc = e.target.closest ? e.target.closest('[data-niche]') : null;
      if (nc) { selectNiche(nc.getAttribute('data-niche'), true); return; }
      var uf = e.target.closest ? e.target.closest('[data-uf]') : null;
      if (uf) { selectUf(uf.getAttribute('data-uf')); return; }
    });
    // reveal
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { threshold: 0.08 });
      Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { io.observe(el); });
    } else {
      Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { el.classList.add('in'); });
    }
    // back to top
    var bt = $('.back-top');
    window.addEventListener('scroll', function () { bt.classList.toggle('show', window.scrollY > 600); }, { passive: true });
  }

  renderStatic();
  renderFocus();
  renderNiches();
  renderRank();
  bind();
})();
