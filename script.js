(function () {
  var root = document.documentElement;
  var toggle = document.querySelector('.board-toggle');
  var label = document.querySelector('.board-toggle__label');
  var meta = document.querySelector('meta[name="theme-color"]');

  function render() {
    var white = root.dataset.board === 'white';
    toggle.setAttribute('aria-pressed', String(white));
    label.textContent = white ? 'Chalkboard' : 'Whiteboard';
    toggle.setAttribute('aria-label', white ? 'Switch to chalkboard (dark) theme' : 'Switch to whiteboard (light) theme');
    meta.setAttribute('content', white ? '#F7F8F6' : '#1E2A24');
  }

  toggle.addEventListener('click', function () {
    root.dataset.board = root.dataset.board === 'white' ? 'chalk' : 'white';
    try { localStorage.setItem('board', root.dataset.board); } catch (e) {}
    render();
  });
  render();

  var copy = document.querySelector('.copy');
  var status = document.querySelector('.copy__status');
  copy.addEventListener('click', function () {
    var text = copy.dataset.copy;
    if (!navigator.clipboard) {
      status.textContent = 'Copy not supported here. The address is ' + text;
      return;
    }
    navigator.clipboard.writeText(text).then(function () {
      status.textContent = 'Copied to clipboard.';
      copy.textContent = 'Copied';
      setTimeout(function () { copy.textContent = 'Copy email'; status.textContent = ''; }, 2400);
    }, function () {
      status.textContent = "Couldn't copy. Select the address above instead.";
    });
  });
  // Chalk writing tied to scroll position
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduce.matches && 'IntersectionObserver' in window) {
    var selector = [
      '.h2', '.h3', '.lede', '.ticks li', '.stack', '.others li > p', '.about__lede', '.contact__lede',
      '.link', '.btn', '.contact__actions', '.socials',
      '.sets > div', '.facts > div', '.job',
      '.feature__shot', '.contact__box .box'
    ].map(function (s) { return 'main .section ' + s; }).join(',');
    var targets = Array.prototype.slice.call(document.querySelectorAll(selector));
    var near = new Set();
    var queued = false;

    function update() {
      queued = false;
      var vh = window.innerHeight;
      var items = [];
      near.forEach(function (el) { items.push([el, el.getBoundingClientRect().top]); });
      items.forEach(function (it) {
        var p = (0.98 * vh - it[1]) / (0.28 * vh);
        p = p < 0 ? 0 : p > 1 ? 1 : p;
        it[0].style.setProperty('--p', p.toFixed(3));
        it[0].style.setProperty('--tip', p > 0.02 && p < 0.98 ? '1' : '0');
      });
    }
    function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) near.add(e.target);
        else {
          near.delete(e.target);
          // settle off-screen items: above the screen = written, below = blank
          var above = e.boundingClientRect.top < 0;
          e.target.style.setProperty('--p', above ? '1' : '0');
          e.target.style.setProperty('--tip', '0');
        }
      });
      queue();
    }, { rootMargin: '25% 0px 25% 0px' });

    // first paint: compute every target once so nothing flashes
    var vh0 = window.innerHeight;
    targets.forEach(function (el) {
      var top = el.getBoundingClientRect().top;
      var p = Math.max(0, Math.min(1, (0.98 * vh0 - top) / (0.28 * vh0)));
      el.style.setProperty('--p', p.toFixed(3));
      el.style.setProperty('--tip', '0');
      io.observe(el);
    });
    root.classList.add('scrub');
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
  }
})();
