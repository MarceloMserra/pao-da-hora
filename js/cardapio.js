/* ============================================================
   Cardápio Pão da Hora — render + filtro + busca
   ============================================================ */
(function () {
  'use strict';

  var WHATS = '5561985612324';
  var MENU = window.MENU || [];
  var PIZZA_NOTE = window.MENU_PIZZA_NOTE || '';

  var menuEl = document.getElementById('menu');
  var chipsEl = document.getElementById('chips');
  var searchEl = document.getElementById('search');
  var emptyEl = document.getElementById('empty');

  function wa(msg) { return 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent(msg); }
  function esc(s) { return (s || '').replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  /* ---- monta as seções ---- */
  function render() {
    var html = '';
    MENU.forEach(function (sec) {
      html += '<section class="menu-sec" id="sec-' + sec.key + '" data-chip="' + esc(sec.chip) + '">';
      html += '<div class="menu-sec-head"><h2>' + esc(sec.label) + '</h2>';
      if (sec.kind === 'pizza') {
        html += '<div class="price-pills">' +
          '<span class="pill"><b>Grande</b> R$ ' + sec.grande + '</span>' +
          '<span class="pill"><b>Média</b> R$ ' + sec.media + '</span></div>';
      }
      html += '</div>';
      if (sec.note) html += '<p class="menu-note">' + esc(sec.note) + '</p>';

      html += '<div class="' + (sec.kind === 'pizza' ? 'menu-grid-2' : 'menu-list') + '">';
      sec.items.forEach(function (it) {
        var msg = sec.kind === 'pizza'
          ? 'Oi! Vim pelo site e quero a pizza ' + it.n + ' (' + sec.label + ').'
          : 'Oi! Vim pelo site e quero: ' + it.n + '.';
        var searchStr = norm(it.n + ' ' + (it.d || '') + ' ' + sec.label);
        html += '<a class="mi" href="' + wa(msg) + '" target="_blank" rel="noopener" data-s="' + searchStr + '">';
        html += '<div class="mi-txt"><span class="mi-name">' + esc(it.n) + '</span>';
        if (it.d) html += '<span class="mi-desc">' + esc(it.d) + '</span>';
        html += '</div>';
        if (it.p) html += '<span class="mi-price">R$ ' + esc(it.p) + '</span>';
        html += '<span class="mi-go"><svg class="ic"><use href="#i-wa"/></svg></span>';
        html += '</a>';
      });
      html += '</div></section>';
    });

    if (PIZZA_NOTE) html += '<p class="pizza-note glass">' + esc(PIZZA_NOTE) + '</p>';
    menuEl.innerHTML = html;
  }

  /* ---- chips de categoria ---- */
  var chipOrder = [];
  MENU.forEach(function (s) { if (chipOrder.indexOf(s.chip) < 0) chipOrder.push(s.chip); });
  var activeChip = 'Todas';

  function renderChips() {
    var all = ['Todas'].concat(chipOrder);
    chipsEl.innerHTML = all.map(function (c) {
      return '<button class="chip' + (c === activeChip ? ' is-active' : '') + '" data-chip="' + esc(c) + '" role="tab">' + esc(c) + '</button>';
    }).join('');
  }

  function applyChip(chip) {
    activeChip = chip;
    renderChips();
    document.querySelectorAll('.menu-sec').forEach(function (sec) {
      sec.hidden = !(chip === 'Todas' || sec.getAttribute('data-chip') === chip);
    });
    // limpa busca ao trocar de categoria
    if (searchEl.value) { searchEl.value = ''; applySearch(''); }
  }

  /* ---- busca ---- */
  function applySearch(q) {
    var term = norm(q.trim());
    var anyVisible = false;
    document.querySelectorAll('.menu-sec').forEach(function (sec) {
      if (activeChip !== 'Todas' && sec.getAttribute('data-chip') !== activeChip) { sec.hidden = true; return; }
      var items = sec.querySelectorAll('.mi');
      var shown = 0;
      items.forEach(function (mi) {
        var match = !term || mi.getAttribute('data-s').indexOf(term) > -1;
        mi.hidden = !match;
        if (match) shown++;
      });
      sec.hidden = shown === 0;
      if (shown > 0) anyVisible = true;
    });
    emptyEl.hidden = anyVisible;
  }

  /* ---- eventos ---- */
  chipsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (b) applyChip(b.getAttribute('data-chip'));
  });
  var t;
  searchEl.addEventListener('input', function () {
    clearTimeout(t);
    t = setTimeout(function () { applySearch(searchEl.value); }, 120);
  });

  /* ---- WhatsApp genérico (nav/fab/footer) ---- */
  document.querySelectorAll('.js-wa').forEach(function (el) {
    el.href = wa('Oi! Vim pelo site e queria fazer um pedido na Pão da Hora.');
    el.target = '_blank'; el.rel = 'noopener';
  });

  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  /* ---- init ---- */
  render();
  renderChips();
})();
