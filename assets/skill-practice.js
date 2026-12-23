(() => {
  'use strict';

  function sameAnswer(input, answer) {
    if (Array.isArray(answer)) return Array.isArray(input) && input.length === answer.length &&
      answer.every((part, i) => part === input[i]);
    if (typeof answer !== 'number') return input === answer;
    if (typeof input === 'number') return Math.abs(input-answer) < 1e-8;
    const safe = input.trim().replace(/,/g,'.').replace(/−/g,'-');
    if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:\/[1-9]\d*)?$/.test(safe)) return false;
    const [numerator, denominator=1] = safe.split('/').map(Number);
    return Math.abs(numerator/denominator-answer) < 1e-8;
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = { sameAnswer };
    return;
  }
  const host = document.querySelector('[data-skill-practice]');
  if (!host) return;
  const select = host.querySelector('[data-skill-select]');
  const grade = host.querySelector('[data-skill-grade]');
  const note = host.querySelector('[data-skill-status]');
  const generate = host.querySelector('[data-skill-refresh]');
  const mount = host.querySelector('[data-skill-mount]');
  const last = new Map();
  // ⁅2¦5⁆ in the data is a fraction (tools/skill-practice.js): numerator above denominator, read as "2/5"
  const plain = text => String(text).replace(/⁅([^⁅⁆¦]*)¦([^⁅⁆¦]*)⁆/g,'$1/$2');
  const write = (element, text) => {
    const parts=String(text).split(/⁅([^⁅⁆¦]*)¦([^⁅⁆¦]*)⁆/);
    element.replaceChildren();
    for (let i=0;i<parts.length;i+=3) {
      if (parts[i]) element.append(parts[i]);
      if (i+2>=parts.length) break;
      const fraction=document.createElement('lm-fr');
      [['lm-n',parts[i+1]],['lm-s','/'],['lm-d',parts[i+2]]].forEach(([name,value])=>{
        const part=document.createElement(name);
        part.textContent=value;
        fraction.append(part);
      });
      element.append(fraction);
    }
  };
  const node = (tag, text, attributes={}) => {
    const element = document.createElement(tag);
    if (text) write(element,text);
    for (const [key,value] of Object.entries(attributes)) element.setAttribute(key,value);
    return element;
  };
  const button = (label, call, attributes={}) => {
    const element=node('button',label,{type:'button', ...attributes});
    element.addEventListener('click',call);
    return element;
  };
  const num = value => String(value).replace('.',',');
  const unicode = value => value<0 ? '−'+ -value : String(value);
  const nameFor = value => Array.isArray(value) ? '(' + value.map(unicode).join('; ') + ')' : num(value);
  let currentSection;
  const svgNS='http://www.w3.org/2000/svg';
  function shape(tag, attributes) {
    const result=document.createElementNS(svgNS,tag);
    for (const [key,value] of Object.entries(attributes)) result.setAttribute(key,value);
    return result;
  }
  function diagram(w,h) {
    return shape('svg',{viewBox:`0 0 ${w} ${h}`,'aria-hidden':'true',focusable:'false',class:'sp-diagram'});
  }
  const line = (x1,y1,x2,y2,style='sp-axis') => shape('line',{x1,y1,x2,y2,class:style});
  const dot = (cx,cy,className='sp-user') => shape('circle',{cx,cy,r:3.5,class:className});
  function textAt(x,y,text) {
    const result=shape('text',{x,y,'text-anchor':'middle'});
    result.textContent=text;
    return result;
  }
  const output = () => node('output','',{class:'sp-output','aria-live':'polite'});

  function clockWidget(step) {
    let h=5,m=35;
    const holder=node('div','',{class:'sp-widget'}), view=diagram(122,122), state=output();
    const draw = () => {
      view.replaceChildren(shape('circle',{cx:61,cy:61,r:55,class:'sp-outline'}));
      for (let i=1;i<=12;i++) {
        const a=i*Math.PI/6;
        view.append(textAt(61+43*Math.sin(a),64-43*Math.cos(a),i));
      }
      const hand = (angle, length, style) => line(61,61,61+length*Math.sin(angle),61-length*Math.cos(angle),style);
      view.append(hand((h+m/60)*Math.PI/6,25,'sp-needle'),hand(m*Math.PI/30,37,'sp-accent'),dot(61,61));
      state.textContent=(h||12)+':'+String(m).padStart(2,'0');
    };
    holder.append(view,state,
      button('Kim giờ −',()=>{h=(h+11)%12;draw();}),button('Kim giờ +',()=>{h=(h+1)%12;draw();}),
      button('Kim phút −',()=>{m=(m+55)%60;draw();}),button('Kim phút +',()=>{m=(m+5)%60;draw();}));
    draw();
    return [holder,()=>[h,m]];
  }

  function rulerWidget(step) {
    const holder=node('div','',{class:'sp-widget'}), view=diagram(330,86), state=output();
    const range=node('input','',{type:'range',min:0,max:7,value:0,'aria-label':'Dịch thước theo xăng-ti-mét'});
    const draw = () => {
      const unit=13, start=12, tx=value=>start+unit*value;
      const offset=Number(range.value);
      // The bar is fixed. Only the ruler moves.
      view.replaceChildren(shape('rect',{x:tx(step.answer),y:12,width:step.size*unit,height:12,class:'sp-user'}));
      view.append(shape('rect',{x:tx(offset),y:34,width:unit*15,height:39,class:'sp-outline'}));
      for (let i=0;i<=15;i++) {
        const x=tx(offset+i);
        view.append(line(x,35,x,i%5===0?49:44));
        if (i%2===0 || i===15) view.append(textAt(x,64,i));
      }
      state.textContent='Độ dịch của thước '+offset+' cm';
    };
    range.addEventListener('input',draw);
    holder.append(view,range,state);
    draw();
    return [holder,()=>Number(range.value)];
  }

  function angleWidget(step) {
    const holder=node('div','',{class:'sp-widget'}), view=diagram(222,131), state=output();
    const range=node('input','',{type:'range',min:0,max:180,step:5,value:0,'aria-label':'Số đo tia đang đặt'});
    const draw = () => {
      const center=[111,112], a=Number(range.value), at=(angle,r) =>
        [center[0]+r*Math.cos(angle*Math.PI/180),center[1]-r*Math.sin(angle*Math.PI/180)];
      view.replaceChildren(shape('path',{d:'M16 112 A95 95 0 0 1 206 112',class:'sp-outline'}),line(16,112,206,112));
      for (let i=0;i<=180;i+=15) {
        view.append(line(...at(i,88),...at(i,95)));
        if (i%30===0) view.append(textAt(...at(i,73),i));
      }
      view.append(line(...center,...at(0,94),'sp-needle'),line(...center,...at(a,88),'sp-accent'),dot(...center));
      if (step.outer) view.append(line(...center,...at(step.outer,94),'sp-needle'));
      state.textContent=a+'°';
    };
    range.addEventListener('input',draw);
    holder.append(view,range,state);
    draw();
    return [holder,()=>Number(range.value)];
  }

  function gridWidget(step) {
    const holder=node('div','',{class:'sp-widget'}), view=diagram(248,248), state=output();
    const given=step.given || [], answer=step.answer;
    const bound = Math.max(5,...given.flat().concat(answer).map(Math.abs));
    const unit=208/(2*bound);
    const convert = ([x,y]) => [124+x*unit,124-y*unit];
    const coordinate = axis => node('input','',{type:'number',min:-bound,max:bound,step:1,'aria-label':axis});
    const x=coordinate('Hoành độ'),y=coordinate('Tung độ');
    const coordinates=()=>x.value===''||y.value===''?null:[Number(x.value),Number(y.value)];
    const draw = () => {
      view.replaceChildren(shape('rect',{x:20,y:20,width:208,height:208,class:'sp-outline'}));
      for (let i=-bound;i<=bound;i++) {
        const axis=i===0?'sp-axis':'sp-gridline';
        view.append(line(...convert([i,-bound]),...convert([i,bound]),axis),
          line(...convert([-bound,i]),...convert([bound,i]),axis));
        if (i!==0 && i%(bound>7?2:1)===0) {
          view.append(textAt(124+i*unit,137,unicode(i)),textAt(110,127-i*unit,unicode(i)));
        }
      }
      const value=coordinates();
      given.forEach(p=>view.append(dot(...convert(p),'sp-given')));
      if (value && value.every(n=>Math.abs(n)<=bound)) {
        const [cx,cy]=convert(value);
        if (step.circle) {
          const [a,b]=convert(given[0]);
          view.append(shape('circle',{cx:a,cy:b,r:Math.hypot(cx-a,cy-b),class:'sp-outline sp-accent'}));
        }
        if (step.line || step.arrow) {
          const [a,b]=convert(given[0]);
          view.append(line(a,b,cx,cy,'sp-accent'));
          if (step.arrow) {
            const r=Math.atan2(cy-b,cx-a);
            for (const delta of [-0.65,0.65]) view.append(line(cx,cy,cx-8*Math.cos(r+delta),cy-8*Math.sin(r+delta),'sp-accent'));
          }
        }
        if (step.polygon) {
          const polygon=given.concat([value]).map(p=>convert(p).join(',')).join(' ');
          view.append(shape('polygon',{points:polygon,class:'sp-region'}));
        }
        if (step.parabola && value[0]!==0) {
          const coefficient=value[1]/(value[0]**2);
          const end=Math.min(bound,coefficient===0?bound:Math.sqrt(bound/Math.abs(coefficient)));
          const coords=Array.from({length:41},(_,i)=>{
            const x=-end+2*end*i/40;
            return convert([x,coefficient*x*x]).join(',');
          }).join(' ');
          view.append(shape('polyline',{points:coords,class:'sp-outline sp-accent'}));
        }
        view.append(dot(cx,cy));
      }
      state.textContent=value ? nameFor(value) : 'Chọn một giao điểm trên lưới.';
    };
    view.addEventListener('click', event => {
      const rect=view.getBoundingClientRect();
      const cx=(event.clientX-rect.left)*248/rect.width, cy=(event.clientY-rect.top)*248/rect.height;
      x.value=Math.max(-bound,Math.min(bound,Math.round((cx-124)/unit)));
      y.value=Math.max(-bound,Math.min(bound,Math.round((124-cy)/unit)));
      draw();
    });
    x.addEventListener('input',draw);
    y.addEventListener('input',draw);
    holder.append(view);
    if (step.yScale) holder.append(node('span','Một vạch dọc biểu thị 1/'+step.yScale+' đơn vị thực.'));
    holder.append(state,node('span','x'),x,node('span','y'),y);
    draw();
    return [holder,coordinates];
  }

  function barWidget(step) {
    const holder=node('div','',{class:'sp-widget'}), view=diagram(276,160), state=output();
    const unit=16, xStep=210/step.names.length;
    const ranges=step.names.map(name=>node('input','',{type:'range',min:0,max:step.maximum,value:0,'aria-label':name}));
    const heights=()=>ranges.map(input=>Number(input.value));
    const draw=()=>{
      view.replaceChildren();
      for (let i=0;i<=step.maximum;i++) {
        view.append(line(26,136-i*unit,259,136-i*unit,i===0?'sp-axis':'sp-gridline'),textAt(14,140-i*unit,i));
      }
      heights().forEach((height,i)=>{
        const x=34+i*xStep;
        view.append(shape('rect',{x,y:136-height*unit,height:height*unit,width:Math.min(42,xStep-6),class:i%2===0?'sp-user':'sp-given'}));
        view.append(textAt(x+18,151,step.names[i]));
      });
      state.textContent=step.names.map((name,i)=>name+' '+heights()[i]+' vạch').join(' · ');
    };
    holder.append(view,state);
    ranges.forEach((range,i)=>{
      range.addEventListener('input',draw);
      const label=node('label',step.names[i]);
      label.append(range);
      holder.append(label);
    });
    draw();
    return [holder,heights];
  }

  const widgets={ clock:clockWidget, ruler:rulerWidget, angle:angleWidget, point:gridWidget, bars:barWidget };
  function createField(step) {
    if (widgets[step.kind]) return widgets[step.kind](step);
    const field = step.kind==='choice' ? node('select') : step.kind==='written'
      ? node('textarea','',{rows:4,maxlength:5000}) : node('input','',{inputmode:'decimal',type:'text',size:15});
    if (step.kind==='choice') {
      field.append(node('option','Chọn một đáp án',{value:''}));
      const offset=step.label.length%step.options.length;
      for (const opt of step.options.slice(offset).concat(step.options.slice(0,offset))) field.append(node('option',opt,{value:opt}));
    }
    field.setAttribute('aria-label',plain(step.label));
    return [field,()=>field.value];
  }

  function show(paper, selected, index, total) {
    mount.replaceChildren();
    const title=node('h2',paper.title || selected.title,{tabindex:'-1'});
    mount.append(title,node('p',paper.minutes ? '120 phút · thang 10 điểm · tự đối chiếu lời giải' : 'Biến thể '+(index+1)+'/'+total));
    const marks=[], fieldset=node('div'), rubricArea=node('div','',{hidden:''});
    const score=node('p','',{role:'status'});
    const sections=paper.sections || [paper];
    sections.forEach((part,i)=>{
      const article=node('section','',{class:'sp-card'});
      if (paper.sections) article.append(node('h3','Bài '+(i+1)));
      article.append(node('p',part.prompt,{class:'sp-prompt'}));
      for (const [j,step] of part.steps.entries()) {
        const list=node('fieldset','',{class:'sp-step'});
        const prefix=part.steps.length>1?'abcd'[j]+') ':'';
        const points=step.score?' ('+num(step.score/100)+' điểm)':'';
        const label=prefix+step.label+points;
        const [field,read]=createField(step);
        const feedback=node('p','',{class:'sp-feedback',role:'status'});
        list.append(node('legend',label),field,feedback);
        article.append(list);
        marks.push({ step,list,read,feedback,ref:paper.sections?`Bài ${i+1} ${prefix}`:prefix });
        if (step.kind!=='written') {
          const check=button('Kiểm tra bước này',()=>checkStep(marks.find(entry=>entry.list===list)),{class:'btn btn-ghost'});
          list.insertBefore(check,feedback);
        }
      }
      fieldset.append(article);
    });
    mount.append(fieldset);
    const written=marks.filter(({step})=>step.kind==='written');
    if (written.length) {
      const shown=button('Đối chiếu lời giải',()=>{
        if (rubricArea.hidden) {
          rubricArea.hidden=false;
          rubricArea.querySelector('h3').focus();
        }
      },{class:'btn'});
      let awarded=0;
      const heading=node('h3','Lời giải và tiêu chí tự chấm',{tabindex:'-1'});
      const report=() => { score.textContent=paper.minutes ? 'Điểm tự chấm '+num(Number((awarded/100).toFixed(2)))+'/10'
        : 'Tiêu chí đạt '+awarded+'/'+written.reduce((acc,{step})=>acc+step.criteria.length,0); };
      rubricArea.append(heading);
      for (const {step,ref} of written) {
        const criteria=node('fieldset','',{class:'sp-card'});
        criteria.append(node('legend',ref+step.label),node('p',step.answer));
        for (const description of step.criteria) {
          const label=node('label','',{class:'sp-rubric'});
          const check=node('input','',{type:'checkbox'});
          check.addEventListener('change',()=>{
            awarded+=(check.checked?1:-1)*(paper.minutes?step.score/step.criteria.length:1);
            report();
          });
          label.append(check,node('span',description));
          criteria.append(label);
        }
        rubricArea.append(criteria);
      }
      rubricArea.append(score);
      mount.append(shown,rubricArea);
    } else {
      mount.append(button('Kiểm tra bài làm',()=>{
        const pass=marks.filter(checkStep).length;
        score.textContent='Đúng '+pass+'/'+marks.length+' bước.';
      },{class:'btn'}),score);
    }
    currentSection=title;
  }

  function checkStep({step,list,read,feedback}) {
    const answer=read(), blank=answer===null || answer==='';
    const correct=!blank && sameAnswer(answer,step.answer);
    list.dataset.result=blank?'blank':correct?'correct':'incorrect';
    write(feedback,blank?'Hãy nhập đáp án hoặc thao tác trước.':(correct?'Đúng. ':'Chưa đúng. ')+step.reason);
    return correct;
  }

  async function init() {
    const response=await fetch(host.dataset.skillPractice);
    if (!response.ok) throw new Error('Không tải được bài luyện.');
    const data=await response.json();
    const options=data.skills.concat(data.papers);
    const active=()=>options.find(item=>item.id===select.value);
    const fill = (requested) => {
      const subset=options.filter(item=>grade.value==='' || item.scope===grade.value);
      select.replaceChildren(...subset.map(item=>node('option',item.title,{value:item.id})));
      if (subset.some(item=>item.id===requested)) select.value=requested;
    };
    const run=focus=>{
      const selected=active();
      const previous=last.get(selected.id);
      const count=selected.variants.length;
      let index=Math.floor(Math.random()*(previous===undefined?count:count-1));
      if (previous!==undefined && index>=previous) index+=1;
      last.set(selected.id,index);
      history.replaceState(null,'','#'+selected.id);
      show(selected.variants[index],selected,index,count);
      if (focus) currentSection.focus();
    };
    const distributeHash=()=>{
      const requested=options.find(item=>item.id===location.hash.slice(1));
      grade.value=requested?.scope || 'Lớp 1';
      fill(requested?.id);
      run(false);
    };
    for (const group of [...new Set(options.map(item=>item.scope))]) grade.append(node('option',group,{value:group}));
    grade.addEventListener('change',()=>{fill();run(false);});
    select.addEventListener('change',()=>run(false));
    generate.addEventListener('click',()=>run(true));
    window.addEventListener('hashchange',distributeHash);
    distributeHash();
    note.hidden=true;
    host.querySelector('[data-skill-controls]').hidden=false;
  }
  init().catch(()=>{note.textContent='Chưa tải được bài luyện. Hãy tải lại trang để thử lại.';});
})();
