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
})();
