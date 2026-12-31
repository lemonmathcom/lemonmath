'use strict';
// Expand the full chain of disclosures for links into an exam, review or test.
(() => {
  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !target.closest('.hm-hub')) return;
    let changed = false;
    for (let node = target; node; node = node.parentElement) {
      if (node.tagName === 'DETAILS' && !node.open) {
        node.open = true;
        changed = true;
      }
    }
    if (changed) requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
  }
  addEventListener('hashchange', reveal);
  document.addEventListener('click', e => {
    const a = e.target.closest('.hm-hub a[href^="#"]');
    if (a && a.hash === location.hash) reveal();
  });
  reveal();
})();
