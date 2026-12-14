(() => {
  'use strict';
  const root = document.querySelector('.core12');
  if (!root) return;
  const vi = document.documentElement.lang.startsWith('vi');
  const t = (v,e) => vi ? v : e;
  const switcher = document.querySelector('a.lang-btn');
  function updateLink() {
    if (switcher) switcher.hash = /^#S\d\d(-[ABC])?$/.test(location.hash) ? location.hash : '';
  }
  window.addEventListener('hashchange',updateLink);
  updateLink();
  const cleanup = () => document.querySelectorAll('.c-print-path,.c-print-target').forEach(el=>el.classList.remove('c-print-path','c-print-target'));
  window.addEventListener('afterprint',cleanup);
  root.addEventListener('change', e => {
    const box=e.target.closest('.c-task');
    if (box) box.querySelector('[role=status]').textContent='';
  });
  root.addEventListener('click', e => {
    const btn=e.target.closest('button');
    if (!btn) return;
    const box=btn.closest('details');
    if (btn.hasAttribute('data-print')) {
      cleanup();
      const target=box.querySelector('.c-printable');
      target.classList.add('c-print-target');
      for (let p=target.parentElement;p;p=p.parentElement) p.classList.add('c-print-path');
      window.print();
      return;
    }
    const status=box.querySelector('[role=status]');
    const selected=box.querySelector('input:checked');
    if (btn.hasAttribute('data-reset')) {
      if (selected) selected.checked=false;
      status.textContent='';
      box.querySelector('input').focus();
    } else if (!selected) {
      status.textContent=t('Hãy chọn một đáp án.','Choose an answer.');
      box.querySelector('input').focus();
    } else {
      const section=box.closest('section');
      const index=Array.from(section.querySelectorAll('.c-task')).indexOf(box);
      const answer=section.querySelectorAll('.c-guide li')[index].textContent;
      const correct=selected.value==='0';
      const hint = section.querySelector('.c-guide p:nth-of-type(3)').textContent;
      status.textContent=correct ? t('Đúng lựa chọn. Đối chiếu cách làm của em với lời giải. ','Correct choice. Compare your reasoning with this solution. ')+answer
        : t('Chưa đúng. ','Try again. ')+(index===1 ? hint : t('Kiểm tra lại cách làm.','Check your reasoning.'));
    }
  });
})();
