(() => {
 const el=document.querySelector('.fq-play');
 if(!el)return;
 const en=el.dataset.en==='1', find=s=>el.querySelector(s);
 const options=[...el.querySelectorAll('[data-pick]')],correct=+el.dataset.correct;
 const result=find('.fq-answer'),hint=find('.fq-help'),faces=[...el.querySelectorAll('[data-fqcoin] text')];
 const original=faces.map(t=>t.textContent);
 let first=-1,steps=0;
 const resetCoins=()=>{
   steps=0;
   if(faces.length){
     faces.forEach((t,i)=>{t.textContent=original[i]});
     find('.fq-flips output').textContent='';
   }
 };
 const show=(j)=>{
   hint.hidden=true;
   options.forEach((b,i)=>{
     b.classList.toggle('fq-yes',i===correct);
     b.classList.toggle('fq-no',j===i && i!==correct);
     b.setAttribute('aria-pressed',String(j===i));
   });
   result.hidden=false;
   find('.fq-answer strong').textContent=(j===correct?(en?'Correct! ':'Đúng rồi! '):(en?'Answer: ':'Đáp án đúng là '))+options[correct].textContent;
   if(result.getBoundingClientRect().top>innerHeight-130)find('.fq-options').scrollIntoView({block:'center'});
 };
 options.forEach((button,i)=>button.addEventListener('click',()=>{
   if(!result.hidden)return;
   if(i===correct || (first!==-1 && first!==i))return show(i);
   first=i;
   button.classList.add('fq-no');
   button.setAttribute('aria-pressed','true');
   hint.hidden=false;
   if(hint.getBoundingClientRect().bottom>innerHeight-50)find('.fq-options').scrollIntoView({block:'center'});
 }));
 find('[data-show]').onclick=()=>show(first);
 find('[data-retry]').onclick=()=>{
   first=-1;
   result.hidden=true;
   hint.hidden=true;
   for(const b of options){
    b.classList.remove('fq-yes','fq-no');
    b.removeAttribute('aria-pressed');
   }
   resetCoins();
   find('[data-copied]').textContent='';
   el.scrollIntoView({block:'start'});
   options[0].focus({preventScroll:true});
 };
 if(faces.length){
   find('[data-reset]').onclick=resetCoins;
   el.querySelectorAll('[data-flip]').forEach(b=>b.onclick=()=>{
     const j=+b.dataset.flip,H=en?'H':'N',T=en?'T':'S';
     for(const i of [j,j+1])faces[i].textContent=faces[i].textContent===H?T:H;
     const count=faces.filter(t=>t.textContent===T).length;
     const turn=++steps;
     find('.fq-flips output').textContent=en?'Moves: '+turn+' · Tails: '+count:'Lượt '+turn+' · Còn '+count+' mặt sấp';
   });
 }
 find('[data-share]').addEventListener('click',async()=>{
  const url=location.origin+location.pathname;
  try {await navigator.clipboard.writeText(url);find('[data-copied]').textContent=en?'Copied. The answer stays hidden for your friend.':'Đã sao chép. Người nhận sẽ không thấy đáp án trước khi đoán.'}
  catch {find('[data-copied]').textContent=url}
 });
})();
