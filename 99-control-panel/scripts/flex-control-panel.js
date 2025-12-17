// Flexbox Control Room — wiring up the knobs

(function () {
  const track = document.querySelector('#control-track');
  const crates = Array.from(track.querySelectorAll('.crate'));
  const liveCssEl = document.querySelector('#live-css');

  if (!track || !crates.length || !liveCssEl) return;

  const directionSelect = document.querySelector('#ctrl-direction');
  const wrapSelect = document.querySelector('#ctrl-wrap');
  const justifySelect = document.querySelector('#ctrl-justify');
  const alignSelect = document.querySelector('#ctrl-align');
  const gapSelect = document.querySelector('#ctrl-gap');
  const flexModeRadios = Array.from(
    document.querySelectorAll('input[name="flex-mode"]')
  );

  const state = {
    direction: directionSelect.value,
    wrap: wrapSelect.value,
    justify: justifySelect.value,
    align: alignSelect.value,
    gap: gapSelect.value,
    mode: flexModeRadios.find((r) => r.checked)?.value || 'equal',
  };

  function applyContainerStyles() {
    track.style.flexDirection = state.direction;
    track.style.flexWrap = state.wrap;
    track.style.justifyContent = state.justify;
    track.style.alignItems = state.align;
    track.style.gap = state.gap;
  }

  function applyItemStyles() {
    // reset
    crates.forEach((crate) => {
      crate.style.flex = '';
      crate.style.flexGrow = '';
      crate.style.flexShrink = '';
      crate.style.flexBasis = '';
    });

    if (state.mode === 'equal') {
      crates.forEach((crate) => {
        crate.style.flex = '1 1 8rem';
      });
    } else if (state.mode === 'grow-middle') {
      crates.forEach((crate) => {
        crate.style.flex = '1 1 8rem';
      });
      const middle = crates[2]; // C
      if (middle) {
        middle.style.flex = '2 1 10rem';
      }
    } else if (state.mode === 'shrink-last') {
      crates.forEach((crate) => {
        crate.style.flex = '1 1 8rem';
      });
      const last = crates[crates.length - 1];
      if (last) {
        last.style.flexShrink = '0';
        last.style.flexBasis = '9.5rem';
      }
    }
  }

  function buildCssSnippet() {
    const lines = [
      '#control-track {',
      '  display: flex;',
      `  flex-direction: ${state.direction};`,
      `  flex-wrap: ${state.wrap};`,
      `  justify-content: ${state.justify};`,
      `  align-items: ${state.align};`,
      `  gap: ${state.gap};`,
      '}',
      '',
    ];

    if (state.mode === 'equal') {
      lines.push('.crate {', '  flex: 1 1 8rem;', '}');
    } else if (state.mode === 'grow-middle') {
      lines.push(
        '.crate {',
        '  flex: 1 1 8rem;',
        '}',
        '',
        '.crate-c {',
        '  flex: 2 1 10rem;',
        '}'
      );
    } else if (state.mode === 'shrink-last') {
      lines.push(
        '.crate {',
        '  flex: 1 1 8rem;',
        '}',
        '',
        '.crate-d {',
        '  flex-shrink: 0;',
        '  flex-basis: 9.5rem;',
        '}'
      );
    }

    liveCssEl.textContent = lines.join('\n');
  }

  function update() {
    applyContainerStyles();
    applyItemStyles();
    buildCssSnippet();
  }

  // Wire events
  directionSelect.addEventListener('change', () => {
    state.direction = directionSelect.value;
    update();
  });

  wrapSelect.addEventListener('change', () => {
    state.wrap = wrapSelect.value;
    update();
  });

  justifySelect.addEventListener('change', () => {
    state.justify = justifySelect.value;
    update();
  });

  alignSelect.addEventListener('change', () => {
    state.align = alignSelect.value;
    update();
  });

  gapSelect.addEventListener('change', () => {
    state.gap = gapSelect.value;
    update();
  });

  flexModeRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (radio.checked) {
        state.mode = radio.value;
        update();
      }
    });
  });

  // Initial draw
  update();
})();
