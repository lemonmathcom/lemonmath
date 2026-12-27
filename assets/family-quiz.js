(() => {
 const el = document.querySelector('.fq-play');
 if (!el) return;
 const en = el.dataset.en === '1', find = s => el.querySelector(s);
 const options = [...el.querySelectorAll('[data-pick]')];
 const correct = +el.dataset.correct;
 options.forEach((button,i) => button.addEventListener('click', () => {
  for (const [j,b] of options.entries()) {
   b.classList.toggle('fq-yes',j===correct);
   b.classList.toggle('fq-no',i===j && i!==correct);
   b.setAttribute('aria-pressed', String(i===j));
  }
  const result = find('.fq-answer');
  result.hidden = false;
  find('[role=status]').textContent = (i===correct ? (en?'Correct! ':'Đúng rồi! ') : (en?'Answer: ':'Đáp án đúng là '))+options[correct].textContent;
  if(result.getBoundingClientRect().top > window.innerHeight - 125) button.parentElement.scrollIntoView({block:'center'});
 }));
 const coins = [true,false,true];
 el.querySelectorAll('[data-flip]').forEach(b=> b.addEventListener('click',()=>{
  const j=+b.dataset.flip;
  [j,j+1].forEach(i=>{
   coins[i]=!coins[i];
   find('.fq-answer [data-fqcoin="'+i+'"] text').textContent=coins[i]?(en?'H':'N'):(en?'T':'S');
  });
  find('.fq-flips output').textContent=(en?'Tails: ':'Số mặt sấp còn lại là ')+coins.filter(x=>!x).length;
 }));
 find('[data-share]').addEventListener('click',async()=>{
  const url=location.origin+location.pathname;
  try {await navigator.clipboard.writeText(url);find('[data-copied]').textContent=en?'Copied. The answer stays hidden for your friend.':'Đã sao chép. Người nhận sẽ không thấy đáp án trước khi đoán.'}
  catch {find('[data-copied]').textContent=url}
 });
})();
