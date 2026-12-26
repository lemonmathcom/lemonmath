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
  // The model never selects a response or records the learner's work.
  function draw(lab) {
    const slider = lab.querySelector('input');
    const n = Number(slider.value);
    const view = lab.querySelector('.c-view');
    const out = lab.querySelector('output');
    const tokens = (count,style='')=>('<i class="'+style+'"></i>').repeat(count);
    const row = content=>'<div class="c-row">'+content+'</div>';
    const strip = (parts,solid,hatched=0) => '<div class="c-strip">'+
      tokens(solid,'solid')+tokens(hatched,'hatched')+tokens(parts-solid-hatched)+'</div>';
    let html, text;
    switch(lab.dataset.skill) {
      case 'S03':
        html = row(tokens(8)+tokens(5,'ring')) + row(tokens(n)+tokens(4,'ring'));
        text = t('Trên','Top')+' 8 + 5 = 13. '+t('Dưới','Bottom')+' '+n+' + 4 = '+(n+4)+'.';
        break;
      case 'S04': {
        const parts = [[4,5,6],[5,5,5],[4,4,4]][n];
        html = parts.map(k=>row(tokens(k))).join('');
        text = t('Cách ','Pattern ')+(n+1)+' · '+parts.join(' + ')+' = '+parts.reduce((a,b)=>a+b)+' m.';
        break;
      }
      case 'S05': {
        const x=16+22*n;
        html='<svg viewBox="0 0 296 66"><path d="M16 30H280" stroke="currentColor"/>'+
          Array.from({length:13},(_,i)=>'<path d="M'+(16+22*i)+' 23v14" stroke="currentColor"/>'+
          (i%4===0?'<text x="'+(16+22*i)+'" y="55" fill="currentColor" text-anchor="middle">'+i/4+'</text>':'')).join('')+
          '<path d="M'+x+' 22l-7 -13h14z" fill="currentColor"/></svg>';
        text=t('Số bước từ 0','Steps from zero')+' · '+n+'. '+t('Vị trí','Position')+' · '+n+'/4'+(n%4===0?' = '+n/4:'')+'.';
        break;
      }
      case 'S06':
        html=Array.from({length:3},(_,i)=>row(tokens(5,i<n?'':'ring'))).join('');
        text=t('Nhóm được chọn','Groups chosen')+' · '+n+'/3. '+t('Số thẻ đã lấy','Cards taken')+' · '+n+' × 5 = '+(5*n)+'.';
        break;
      case 'S07':
        html=strip(12,8)+strip(3,n);
        text=t('Trên · 8/12. Dưới · ','Top · 8/12. Bottom · ')+n+'/3 = '+(4*n)+'/12.';
        break;
      case 'S08':
        html=strip(n?6:2,n?3:1)+strip(n?6:3,0,n?2:1);
        if (n>=2) html+=strip(6,3,n===3?2:0);
        text=[
          t('Một nửa và một phần ba của hai dải dài bằng nhau.','One half and one third of equal strips.'),
          '1/2 = 3/6. 1/3 = 2/6.',
          t('Đã đặt 3/6 ở dải cuối. Cần ghép thêm bao nhiêu ô?','The last strip starts with 3/6. How many cells should you add?'),
          '3/6 + 2/6 = 5/6.'
        ][n];
        break;
      case 'S09': {
        const grid=k=>'<div class="c-grid">'+tokens(k,'solid')+tokens(100-k)+'</div>';
        const value=t('0,','0.')+(70+n);
        html='<div class="c-pair">'+grid(70+n)+grid(70)+'</div>';
        text=t('Trái','Left')+' · '+value+' = '+(70+n)+'/100. '+t('Phải · 0,7 = 0,70','Right · 0.7 = 0.70')+' = 70/100.';
        break;
      }
      case 'S10': {
        const price=k=>k ? (24*k)+' 000' : '0';
        html=strip(5,5-n,n);
        text=t('Gạch chéo · giảm ','Hatched · save ')+(20*n)+'% = '+price(n)+t(' đồng. Phần đặc · trả ',' dong. Solid · pay ')+price(5-n)+t(' đồng.',' dong.');
        break;
      }
      case 'S16': {
        const x=20+52*n;
        html='<svg viewBox="0 0 300 88"><path d="M20 43H280" stroke="currentColor" stroke-width="2"/>'+
          Array.from({length:6},(_,i)=>'<path d="M'+(20+52*i)+' 34v18" stroke="currentColor" stroke-width="2"/>'+
            (i===0||i===5||i===n?'<text x="'+(20+52*i)+'" y="76" text-anchor="middle" fill="currentColor">'+(20+6*i)+'</text>':'')).join('')+
          '<path d="M'+x+' 31l-8 -14h16z" fill="currentColor"/></svg>';
        text=t('Số khoảng','Intervals')+' · '+n+'/5. 20 + '+n+' × 6 = '+(20+6*n)+'.';
        break;
      }
      case 'S17': {
        const start=[0,50,80,90][n],a=100-start,b=110-start;
        html='<svg viewBox="0 0 300 160"><path d="M44 10V130H282" stroke="currentColor" fill="none"/>'+
          '<text x="38" y="135" text-anchor="end" fill="currentColor">'+start+'</text>'+
          [a,b].map((h,i)=>'<rect x="'+(74+i*109)+'" y="'+(130-h)+'" width="58" height="'+h+'" fill="currentColor"/>'+
            '<text x="'+(103+i*109)+'" y="'+(123-h)+'" fill="currentColor" text-anchor="middle">'+(start+h)+'</text>'+
            '<text x="'+(103+i*109)+'" y="151" fill="currentColor" text-anchor="middle">'+'AB'[i]+'</text>').join('')+'</svg>';
        text=t('Mốc ','Baseline ')+start+t('. Chiều cao hiện ra','. Visible heights')+' · A = '+a+', B = '+b+'. '+
          t('Tỉ số chiều cao','Height ratio')+' B/A = '+b+'/'+a+'. '+t('Số liệu','Data')+' · 110/100.';
        break;
      }
      case 'S20': {
        const steps=[
          [t('Phương trình ban đầu','Original equation'),'4x − 3 = 21'],
          [t('Cộng 3 vào hai vế','Add 3 to both sides'),'4x − 3 + 3 = 21 + 3','4x = 24'],
          [t('Chia hai vế cho 4','Divide both sides by 4'),'4x ÷ 4 = 24 ÷ 4','x = 6'],
          [t('Thay x = 6','Substitute x = 6'),'4 × 6 − 3 = 21','21 = 21']
        ][n];
        html=steps.slice(1).map(eq=>'<div class="c-eq">'+eq+'</div>').join('');
        text=steps.join('. ')+'.';
        break;
      }
      case 'S21': {
        const cost=k=>[12+2*k,5*k];
        const compare=k=>{
          const [a,b]=cost(k);
          return 'x = '+k+' · A = '+a+', B = '+b+'. '+(a===b?t('Bằng giá.','Equal cost.'):a<b?t('A rẻ hơn.','A costs less.'):t('B rẻ hơn.','B costs less.'));
        };
        html=cost(n).map((v,i)=>'<div class="c-cost"><b>'+'AB'[i]+'</b><div><i style="width:'+v*2.5+'%"></i></div><b>'+v+'</b></div>').join('');
        text=compare(n)+(n?t(' Trước đó, ',' Previous, ')+compare(n-1):'');
        break;
      }
    }
    view.innerHTML=html;
    // the text is built above from numbers and fixed words; 3/5 and B/A are shown with the numerator above the denominator
    out.innerHTML=text.replace(/&/g,'&amp;').replace(/</g,'&lt;')
      .replace(/(\d+|\b[A-Z])\/(\d+|[A-Z]\b)/g,'<lm-fr><lm-n>$1</lm-n><lm-s>/</lm-s><lm-d>$2</lm-d></lm-fr>');
    slider.setAttribute('aria-valuetext',text);
    lab.querySelectorAll('[data-step]').forEach(b=>b.disabled=n+Number(b.dataset.step)<0 || n+Number(b.dataset.step)>Number(slider.max));
  }
  function toggleLab(lab,open) {
    lab.querySelector('[data-lab]').setAttribute('aria-expanded',String(open));
    lab.querySelector('.c-sim').hidden=!open;
    if (open) draw(lab);
  }
  root.querySelectorAll('.c-lab').forEach(lab=>{
    lab.hidden=false;
    lab.querySelector('input').addEventListener('input',()=>draw(lab));
  });
  const cleanup = () => document.querySelectorAll('.c-print-path,.c-print-target').forEach(el=>el.classList.remove('c-print-path','c-print-target'));
  window.addEventListener('afterprint',cleanup);
  root.addEventListener('change', e => {
    const box=e.target.closest('.c-task');
    if (box && e.target.type==='radio') box.querySelector('[role=status]').textContent='';
  });
  root.addEventListener('click', e => {
    const btn=e.target.closest('button');
    if (!btn) return;
    const box=btn.closest('details');
    const lab=box.querySelector('.c-lab');
    if (btn.hasAttribute('data-lab')) {
      toggleLab(lab,btn.getAttribute('aria-expanded')!=='true');
      return;
    }
    if (btn.hasAttribute('data-step')) {
      const slider=lab.querySelector('input');
      slider.value=Number(slider.value)+Number(btn.dataset.step);
      draw(lab);
      return;
    }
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
      if (lab) {
        lab.querySelector('input').value=0;
        toggleLab(lab,false);
      }
      status.textContent='';
      box.querySelector('input').focus();
    } else if (!selected) {
      status.textContent=t('Hãy chọn một đáp án.','Choose an answer.');
      box.querySelector('input').focus();
    } else {
      const section=box.closest('section');
      const index=Array.from(section.querySelectorAll('.c-task')).indexOf(box);
      const answer=section.querySelectorAll('.c-guide li')[index].innerHTML;
      const correct=selected.value==='0';
      const hint = section.querySelector('.c-guide p:nth-of-type(3)').innerHTML;
      // HTML written by the build (tools/core-skills.js), so a fraction keeps its numerator above its denominator
      status.innerHTML=correct ? t('Đúng lựa chọn. Đối chiếu cách làm của em với lời giải. ','Correct choice. Compare your reasoning with this solution. ')+answer
        : t('Chưa đúng. ','Try again. ')+(index===1 ? (selected.dataset.feedback || hint) : t('Kiểm tra lại cách làm.','Check your reasoning.'));
    }
  });
})();
