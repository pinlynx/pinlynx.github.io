(() => {
  document.documentElement.classList.add('js');
  const stage = document.querySelector('.stage');
  if (!stage) return;
  const tabs = [...document.querySelectorAll('.picker a')];
  const panels = [...stage.querySelectorAll('.panel')];
  const caption = stage.querySelector('[data-caption]');
  const motionButton = stage.querySelector('.motion-control');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let autoTimer = null;

  function select(name, focusPanel) {
    const panel = panels.find(p => p.dataset.panel === name);
    if (!panel) return;
    stage.dataset.active = name;
    caption.textContent = panel.dataset.caption;
    tabs.forEach(t => t.setAttribute('aria-selected', String(t.dataset.if === name)));
    panels.forEach(p => { p.hidden = p !== panel; });
    if (focusPanel) panel.focus({ preventScroll: true });
  }

  function stopAuto() { clearInterval(autoTimer); autoTimer = null; }

  panels.forEach(p => { p.setAttribute('role', 'tabpanel'); p.tabIndex = -1; });
  tabs.forEach(tab => tab.addEventListener('click', event => {
    event.preventDefault();
    stopAuto();
    select(tab.dataset.if, false);
    history.replaceState(null, '', tab.getAttribute('href'));
  }));

  const fromHash = location.hash.replace('#if-', '');
  select(panels.some(p => p.dataset.panel === fromHash) ? fromHash : 'i2c', false);

  function setPaused(paused) {
    document.body.classList.toggle('motion-paused', paused);
    document.querySelectorAll('svg').forEach(svg => {
      if (svg.pauseAnimations) paused ? svg.pauseAnimations() : svg.unpauseAnimations();
    });
    motionButton.textContent = paused ? 'Play animation' : 'Pause animation';
    if (paused) stopAuto();
  }

  if (!reducedMotion) {
    motionButton.hidden = false;
    motionButton.addEventListener('click', () => setPaused(!document.body.classList.contains('motion-paused')));
    if (!fromHash || !panels.some(p => p.dataset.panel === fromHash)) {
      autoTimer = setInterval(() => {
        const i = tabs.findIndex(t => t.dataset.if === stage.dataset.active);
        select(tabs[(i + 1) % tabs.length].dataset.if, false);
      }, 5000);
      stage.addEventListener('pointerenter', stopAuto, { once: true });
      stage.addEventListener('focusin', stopAuto, { once: true });
    }
  }
})();
