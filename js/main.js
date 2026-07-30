/* ============================================================
   Pão da Hora — interações da landing
   ============================================================ */
(function () {
  'use strict';

  /* ---- WhatsApp (mude só aqui) ---- */
  var WHATS = '5561985612324'; // 55 + 61 + 98561-2324
  var DEFAULT_MSG = 'Oi! Vim pelo site e queria fazer um pedido na Pão da Hora.';
  var CTX = {
    pizza_salgada: 'Oi! Vim pelo site e quero pedir uma pizza salgada. Me manda o cardápio?',
    pizza_doce:    'Oi! Vim pelo site e quero uma pizza doce. Quais sabores tem hoje?',
    prato_feito:   'Oi! Vim pelo site e quero o prato feito de hoje.',
    tortas:        'Oi! Vim pelo site e quero encomendar uma torta. Quais as opções?',
    salgados:      'Oi! Vim pelo site e quero pedir salgados e porções.',
    cafe:          'Oi! Vim pelo site e queria saber do café da manhã de vocês.',
    signature:     'Oi! Vim pelo site e quero provar a pizza doce de vocês.'
  };

  function link(ctx) {
    return 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent(CTX[ctx] || DEFAULT_MSG);
  }
  document.querySelectorAll('.js-wa').forEach(function (el) {
    el.href = link(el.getAttribute('data-ctx'));
    el.target = '_blank';
    el.rel = 'noopener';
  });

  /* ---- Reveal on scroll ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (r) { io.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add('in'); });
  }

  /* ---- Parallax sutil no fundo do hero ---- */
  var heroBg = document.getElementById('heroBg');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroBg && !reduce) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        if (y < window.innerHeight) heroBg.style.transform = 'scale(1.08) translateY(' + (y * 0.12) + 'px)';
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---- Ano ---- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
