/* Lemonmath · the round calculator button (assets/calc-btn.js), on lesson, chapter and grade pages from grade 8 up and on
 * exam pages. The calculator itself (assets/calc.js, about 60 kB) is fetched only when a student opens it, so pages stay
 * light on a weak connection; the service worker keeps both files for offline use. If the calculator was left open on the
 * page before (same tab), it opens again by itself.
 */
(function () {
  'use strict';
  var d = document, vi = /^vi/i.test(d.documentElement.lang || ''), btn, loading = false;
  var me = d.currentScript && d.currentScript.src, src = me ? me.replace(/calc-btn\.js(\?.*)?$/, 'calc.js') : 'assets/calc.js';
  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="3" fill="#fff" stroke="currentColor" stroke-width="1.8"/><rect x="7.6" y="5" width="8.8" height="3.8" rx="1" fill="currentColor"/><g fill="currentColor"><circle cx="9" cy="12.2" r="1.1"/><circle cx="12" cy="12.2" r="1.1"/><circle cx="15" cy="12.2" r="1.1"/><circle cx="9" cy="15.6" r="1.1"/><circle cx="12" cy="15.6" r="1.1"/><circle cx="15" cy="15.6" r="1.1"/><circle cx="9" cy="19" r="1.1"/><circle cx="12" cy="19" r="1.1"/><rect x="14" y="17.9" width="2.2" height="2.2" rx=".5"/></g></svg>';
  var CSS = '.lmc-fab{position:fixed;right:14px;bottom:calc(72px + env(safe-area-inset-bottom,0px));z-index:26;width:52px;height:52px;padding:0;border-radius:50%;border:2px solid #2B2A33;background:#FFD43B;color:#2B2A33;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 3px 0 #2B2A33,0 8px 20px rgba(0,0,0,.18)}' +
    '.lmc-fab:hover{transform:translateY(-1px)}.lmc-fab:active{transform:translateY(2px);box-shadow:0 1px 0 #2B2A33}.lmc-fab svg{width:28px;height:28px}.lmc-fab[hidden]{display:none}.lmc-fab[aria-busy="true"]{opacity:.6;cursor:progress}' +
    '@media print{.lmc-fab{display:none!important}}';
  function load(then) {
    if (window.lmCalc) return then();
    if (loading) return;
    loading = true;
    var s = d.createElement('script'); s.src = src; s.async = true;
    s.onload = function () { loading = false; btn.removeAttribute('aria-busy'); if (window.lmCalc) then(); };
    s.onerror = function () { loading = false; btn.removeAttribute('aria-busy'); };
    d.head.appendChild(s);
  }
  function open() { btn.setAttribute('aria-busy', 'true'); load(function () { btn.removeAttribute('aria-busy'); window.lmCalc.open(); }); }
  function init() {
    if (d.getElementById('lmc-page') || d.querySelector('.lmc-fab')) return;
    var st = d.createElement('style'); st.textContent = CSS; d.head.appendChild(st);
    btn = d.createElement('button');
    btn.type = 'button'; btn.className = 'lmc-fab'; btn.title = vi ? 'Mở máy tính' : 'Open the calculator'; btn.setAttribute('aria-label', btn.title); btn.innerHTML = ICON;
    btn.addEventListener('click', open);
    d.body.appendChild(btn);
    // away while the page is scrolled down, back with the first scroll up, at the top and at the end of the page (style.css
    // .lmc-away: only where the button floats over the text, not on wide screens and not inside the bar at the bottom)
    var last = window.pageYOffset, tick = false;
    window.addEventListener('scroll', function () {
      if (tick) return;
      tick = true;
      requestAnimationFrame(function () {
        tick = false;
        var y = window.pageYOffset, end = d.documentElement.scrollHeight - window.innerHeight;
        if (Math.abs(y - last) < 6) return;
        btn.classList.toggle('lmc-away', !btn.hidden && y > last && y > 80 && y < end - 40);
        last = y;
      });
    }, { passive: true });
    var again = false; try { again = sessionStorage.getItem('lm-calc-open') === '1'; } catch (e) { /* */ }
    if (again) open();
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
