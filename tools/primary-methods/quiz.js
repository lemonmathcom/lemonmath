const stars=new Set();
document.querySelectorAll('form').forEach((f,i)=>{
 const out=f.querySelector('output'),a=f.dataset.answer;
 f.onsubmit=e=>{e.preventDefault();const right=f.querySelector('input').valueAsNumber===Number(a);
 if(right)stars.add(i);
 out.textContent=right?'★ Đúng rồi! '+f.dataset.solution:'Thử lại nhé. '+f.dataset.hint;
 $('#score').textContent=stars.size+' / 3 ★';
 if(stars.size===3){try{localStorage.setItem('lm.method.'+id,'done')}catch{}}
 };
 f.querySelector('input').oninput=()=>out.textContent='';
});
