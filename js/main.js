/**
 * Wosch Software – scripts globais
 * Incluir com: <script src="js/main.js?v=1"></script>
 * Ao publicar, altere ?v=1 para ?v=2 (ou data) para evitar cache.
 */

(function () {
  'use strict';

  /* ----- Menu mobile (header) ----- */
  var headerInner = document.getElementById('headerInner');
  var headerToggle = document.getElementById('headerToggle');
  function closeMenu() {
    if (headerInner) headerInner.classList.remove('is-open');
    if (headerToggle) {
      headerToggle.setAttribute('aria-expanded', 'false');
      headerToggle.setAttribute('aria-label', 'Abrir menu');
    }
    document.body.classList.remove('menu-open');
  }
  function openMenu() {
    if (headerInner) headerInner.classList.add('is-open');
    if (headerToggle) {
      headerToggle.setAttribute('aria-expanded', 'true');
      headerToggle.setAttribute('aria-label', 'Fechar menu');
    }
    if (window.innerWidth <= 900) document.body.classList.add('menu-open');
  }
  function toggleMenu() {
    if (headerInner && headerInner.classList.contains('is-open')) closeMenu();
    else openMenu();
  }
  if (headerToggle) headerToggle.addEventListener('click', toggleMenu);
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) closeMenu();
  });

  /* ----- Links âncora: scroll suave e fechar menu ----- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      closeMenu();
      if (!href || href === '#') return;
      e.preventDefault();
      var target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
})();

(function () {
  'use strict';

  /* ----- Hero slider (só na página que tem #heroSlider) ----- */
  var slider = document.getElementById('heroSlider');
  var track = document.getElementById('heroSliderTrack');
  if (!slider || !track) return;

  var gap = 24;
  var totalCards = 6;
  var originals = track.querySelectorAll('.hero-slide-card');
  if (originals.length !== totalCards) return;

  var lastCard = originals[originals.length - 1];
  var cloneLast = lastCard.cloneNode(true);
  cloneLast.classList.remove('hero-slide-card--active');
  track.insertBefore(cloneLast, track.firstChild);
  var clone0 = originals[0].cloneNode(true);
  var clone1 = originals[1].cloneNode(true);
  clone0.classList.remove('hero-slide-card--active');
  clone1.classList.remove('hero-slide-card--active');
  track.appendChild(clone0);
  track.appendChild(clone1);

  var cards = track.querySelectorAll('.hero-slide-card');
  var currentIndex = Math.floor(totalCards / 2);
  var isAnimating = false;
  var autoRotateDelay = 3800;
  var autoRotateTimer = null;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getCardWidth() {
    return cards[1] ? cards[1].offsetWidth : 320;
  }
  function isMobile() {
    return slider && slider.offsetWidth <= 900;
  }
  function getTranslateX(centerPhysical, cardWidth) {
    if (isMobile()) {
      var sliderWidth = slider.offsetWidth;
      var trackPaddingLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      return (sliderWidth - cardWidth) / 2 - trackPaddingLeft - centerPhysical * (cardWidth + gap);
    }
    return -centerPhysical * (cardWidth + gap);
  }
  function goToCard(logicalIndex) {
    if (logicalIndex < 0 || logicalIndex >= totalCards || isAnimating) return;
    isAnimating = true;
    currentIndex = logicalIndex;
    var cardWidth = getCardWidth();
    var centerPhysical = logicalIndex + 1;
    var tx = getTranslateX(centerPhysical, cardWidth);
    track.style.transform = 'translateX(' + tx + 'px)';
    for (var j = 0; j < cards.length; j++) {
      cards[j].classList.toggle('hero-slide-card--active', j === centerPhysical);
    }
    setTimeout(function () { isAnimating = false; }, 450);
  }
  function initPosition() {
    var cardWidth = getCardWidth();
    var centerPhysical = currentIndex + 1;
    var tx = getTranslateX(centerPhysical, cardWidth);
    track.style.transform = 'translateX(' + tx + 'px)';
    for (var k = 0; k < cards.length; k++) {
      cards[k].classList.toggle('hero-slide-card--active', k === centerPhysical);
    }
  }

  function nextCard() {
    goToCard((currentIndex + 1) % totalCards);
  }

  function stopAutoRotate() {
    if (!autoRotateTimer) return;
    window.clearInterval(autoRotateTimer);
    autoRotateTimer = null;
  }

  function startAutoRotate() {
    if (reduceMotion || autoRotateTimer) return;
    autoRotateTimer = window.setInterval(function () {
      if (document.hidden) return;
      nextCard();
    }, autoRotateDelay);
  }

  function restartAutoRotate() {
    stopAutoRotate();
    startAutoRotate();
  }

  initPosition();
  window.addEventListener('load', initPosition);
  window.addEventListener('resize', initPosition);

  var prevBtn = document.querySelector('.hero-slider-prev');
  var nextBtn = document.querySelector('.hero-slider-next');
  if (prevBtn) prevBtn.addEventListener('click', function () {
    goToCard((currentIndex - 1 + totalCards) % totalCards);
    restartAutoRotate();
  });
  if (nextBtn) nextBtn.addEventListener('click', function () {
    nextCard();
    restartAutoRotate();
  });

  slider.addEventListener('mouseenter', stopAutoRotate);
  slider.addEventListener('mouseleave', startAutoRotate);
  slider.addEventListener('focusin', stopAutoRotate);
  slider.addEventListener('focusout', startAutoRotate);
  slider.addEventListener('touchstart', stopAutoRotate, { passive: true });
  slider.addEventListener('touchend', startAutoRotate, { passive: true });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopAutoRotate();
    else startAutoRotate();
  });

  startAutoRotate();
})();

(function () {
  'use strict';

  /* ----- Reveal no scroll ----- */
  var sections = document.querySelectorAll('[data-reveal]');
  if (!sections.length) return;
  sections.forEach(function (el) { el.classList.add('is-revealed'); });
})();

(function () {
  'use strict';

  /* ----- Particulas da hero (aleatorias) ----- */
  var container = document.getElementById('heroParticles');
  if (!container) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var particles = [];
  var rafId = null;
  var width = 0;
  var height = 0;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function createParticle() {
    var el = document.createElement('span');
    el.className = 'hero-particle';

    var size = 2 + Math.random() * 4;
    var x = Math.random() * width;
    var y = Math.random() * height;
    var vx = (Math.random() * 0.18 + 0.04) * (Math.random() < 0.5 ? -1 : 1);
    var vy = (Math.random() * 0.12 + 0.03) * (Math.random() < 0.5 ? -1 : 1);

    el.style.width = size + 'px';
    el.style.height = size + 'px';
    el.style.opacity = (0.28 + Math.random() * 0.45).toFixed(2);
    el.style.transform = 'translate3d(' + x.toFixed(2) + 'px, ' + y.toFixed(2) + 'px, 0)';
    container.appendChild(el);

    return { el: el, x: x, y: y, vx: vx, vy: vy, size: size };
  }

  function buildParticles() {
    container.innerHTML = '';
    particles = [];
    var rect = container.getBoundingClientRect();
    width = rect.width || window.innerWidth;
    height = rect.height || window.innerHeight;

    var total = window.innerWidth <= 900 ? 16 : 28;
    for (var i = 0; i < total; i++) particles.push(createParticle());
  }

  function tick() {
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];

      p.vx += (Math.random() - 0.5) * 0.004;
      p.vy += (Math.random() - 0.5) * 0.004;
      p.vx = clamp(p.vx, -0.32, 0.32);
      p.vy = clamp(p.vy, -0.24, 0.24);

      p.x += p.vx;
      p.y += p.vy;

      if (p.x <= 0 || p.x >= width - p.size) p.vx *= -1;
      if (p.y <= 0 || p.y >= height - p.size) p.vy *= -1;

      p.x = clamp(p.x, 0, Math.max(0, width - p.size));
      p.y = clamp(p.y, 0, Math.max(0, height - p.size));
      p.el.style.transform = 'translate3d(' + p.x.toFixed(2) + 'px, ' + p.y.toFixed(2) + 'px, 0)';
    }
    rafId = window.requestAnimationFrame(tick);
  }

  function restart() {
    if (rafId) window.cancelAnimationFrame(rafId);
    buildParticles();
    if (!reduceMotion) rafId = window.requestAnimationFrame(tick);
  }

  restart();
  window.addEventListener('resize', restart);
})();

(function () {
  'use strict';

  /* ----- Mapa do Brasil (usa dados de js/BrazilMap.js) ----- */
  var container = document.querySelector('.quem-spotlight');
  if (!container) return;

  function extractStatesFromSource(source) {
    var anchor = 'const STATES = [';
    var anchorIdx = source.indexOf(anchor);
    if (anchorIdx === -1) return null;

    var start = source.indexOf('[', anchorIdx);
    if (start === -1) return null;

    var depth = 0;
    var end = -1;
    for (var i = start; i < source.length; i++) {
      var ch = source[i];
      if (ch === '[') depth++;
      if (ch === ']') {
        depth--;
        if (depth === 0) {
          end = i;
          break;
        }
      }
    }
    if (end === -1) return null;

    var arrayText = source.slice(start, end + 1);
    try {
      return Function('"use strict"; return (' + arrayText + ');')();
    } catch (e) {
      return null;
    }
  }

  function renderBrazilMap(states) {
    if (!states || !states.length) return;

    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 360 375');
    svg.setAttribute('class', 'quem-brazil-map');
    svg.setAttribute('aria-hidden', 'true');

    for (var i = 0; i < states.length; i++) {
      var state = states[i];
      var node = state.type === 'path'
        ? document.createElementNS(ns, 'path')
        : document.createElementNS(ns, 'polygon');

      if (state.type === 'path') node.setAttribute('d', state.data);
      else node.setAttribute('points', state.data);

      node.setAttribute('class', 'quem-brazil-state');
      svg.appendChild(node);
    }

    var mapLayer = document.createElement('div');
    mapLayer.setAttribute('class', 'quem-map-bg');
    mapLayer.setAttribute('aria-hidden', 'true');
    mapLayer.appendChild(svg);

    var currentMapLayer = container.querySelector('.quem-map-bg');
    if (currentMapLayer) currentMapLayer.remove();

    container.insertBefore(mapLayer, container.firstChild);
  }

  fetch('js/BrazilMap.js')
    .then(function (res) { return res.ok ? res.text() : ''; })
    .then(function (source) {
      if (!source) return;
      var states = extractStatesFromSource(source);
      renderBrazilMap(states);
    })
    .catch(function () {
      /* fallback visual já existe no CSS */
    });
})();
