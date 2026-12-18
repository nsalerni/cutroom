(() => {
  const library = document.querySelector('#guides');
  const more = document.querySelector('#more');
  const search = more.querySelector('input');
  const status = more.querySelector('[role=status]');
  const topics = [...more.querySelectorAll('section')];
  const title = document.title;
  const guides = [...more.querySelectorAll('section a')].map(link => ({
    link,
    text: (link.parentElement.querySelector('h2').textContent + ' ' +
      document.getElementById(link.hash.slice(1)).textContent).toLowerCase()
  }));

  function filter() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const {link, text} of guides) {
      link.hidden = (!terms.length && link.parentElement.id === 'illustrated') ||
        !terms.every(term => text.includes(term));
      if (!link.hidden) count++;
    }
    for (const topic of topics) topic.hidden = !topic.querySelector('a:not([hidden])');
    status.textContent = !terms.length ? '' : !count ? 'No matches. Try a shorter search.' :
      count + (count === 1 ? ' guide' : ' guides');
  }

  function navigate() {
    const target = document.getElementById(location.hash.slice(1));
    const guide = target?.matches('.guide') ? target : null;
    document.title = guide ? guide.querySelector('h1').textContent + ' · Cutroom' : title;
    // Keep links shared from the old topic index working.
    if (target === more || target?.matches('.topics section')) {
      more.open = true;
      search.value = '';
      filter();
      target.scrollIntoView();
    } else if (guide || target === library) {
      (guide || library).focus({preventScroll: true});
      window.scrollTo(0, 0);
    }
  }

  search.parentElement.hidden = false;
  search.addEventListener('input', filter);
  window.addEventListener('hashchange', navigate);
  navigate();
})();
