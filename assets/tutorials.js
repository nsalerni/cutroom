(() => {
  const search = document.querySelector('#search');
  const input = search.querySelector('input');
  const status = search.querySelector('[role=status]');
  const groups = [...document.querySelectorAll('.lessons section')];
  const guides = [...document.querySelectorAll('.lessons details')].map(guide => ({
    guide,
    text: (guide.closest('section').querySelector('h2').textContent + ' ' + guide.textContent).toLowerCase()
  }));

  function filter() {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const {guide, text} of guides) {
      guide.hidden = !words.every(word => text.includes(word));
      if (!guide.hidden) count++;
    }
    for (const group of groups) group.hidden = !group.querySelector('details:not([hidden])');
    status.textContent = !words.length ? '' : count === 0 ? 'No guides found. Try a shorter search.' :
      count + (count === 1 ? ' guide' : ' guides');
  }

  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !target.matches('section, details')) return;
    input.value = '';
    filter();
    if (target.matches('details')) {
      target.open = true;
      target.querySelector('summary').focus({preventScroll: true});
    }
    target.scrollIntoView();
  }

  search.hidden = false;
  function pauseHidden() {
    for (const {guide} of guides) {
      if (guide.hidden || !guide.open) guide.querySelector('video')?.pause();
    }
  }
  document.addEventListener('play', event => {
    for (const video of document.querySelectorAll('video')) {
      if (video !== event.target) video.pause();
    }
  }, true);
  document.addEventListener('toggle', pauseHidden, true);
  input.addEventListener('input', filter);
  input.addEventListener('input', pauseHidden);
  window.addEventListener('hashchange', reveal);
  // Following the current link again doesn't fire hashchange.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && location.hash === link.hash) reveal();
  });
  reveal();
})();
