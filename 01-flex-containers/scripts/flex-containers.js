// Toggle .mode-flex on <body>

(function () {
  const body = document.body;
  const buttons = document.querySelectorAll('.flow-toggle__btn');

  function setMode(mode) {
    const useFlex = mode === 'flex';
    body.classList.toggle('mode-flex', useFlex);

    // Update button states
    buttons.forEach((btn) => {
      const isActive = btn.dataset.flowMode === mode;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.flowMode));
  });
})();
