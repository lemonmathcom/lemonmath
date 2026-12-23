'use strict';

// The same scales apply to every setting of an experiment.
const { esc } = require('../render');
const { fractionLabel } = require('../svg-fractions.js');
const teal = '#087e78', orange = '#cc5919', ink = '#193459', light = '#d5eee8', gold = '#ffcf69';
const seq = (n, f) => Array.from({length:n}, (_, i) => f(i)).join('');
const round = n => +n.toFixed(2);
const line = (x,y,u,v,c=ink,w=2) => `<path d="M${round(x)} ${round(y)}L${round(u)} ${round(v)}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
const disc = (x,y,r,c) => `<circle cx="${round(x)}" cy="${round(y)}" r="${round(r)}" fill="${c}"/>`;
const box = (x,y,w,h,c,stroke='none',r=0) => `<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" rx="${r}" fill="${c}" stroke="${stroke}"/>`;
const poly = (points,fill,c=ink) => `<polygon points="${points.map(p=>p.map(round).join(',')).join(' ')}" fill="${fill}" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/>`;
const icons = {
  apple:'<path d="M0-7 C-15-14-12 13 0 9 C12 13 15-14 0-7Z"/><path d="M0-6Q-2-14 8-12Q6-6 0-6" fill="#378242"/><path d="M-6 0Q-6-4-3-4" stroke="white" fill="none" stroke-width="2"/>',
  star:'<path d="M0-11L3-4L11-3L5 2L7 10L0 6L-7 10L-5 2L-11-3L-3-4Z"/>',
  fish:'<path d="M-6 0L-12-6V6ZM-7 0Q2-13 11 0Q2 13-7 0"/><circle cx="5" cy="-1" r="1.5" fill="white"/>',
  book:'<rect x="-8" y="-10" rx="2" width="16" height="20"/><path d="M-4-9V9M-1-5H5M-1-1H4" stroke="white" stroke-width="1.3"/>',
  box:'<rect x="-10" y="-9" width="20" height="18" rx="2"/><path d="M-10-3H10M0-9V9" stroke="white" stroke-width="2"/>',
  flower:seq(5,i=>`<ellipse rx="4" ry="6" cy="-5" transform="rotate(${72*i})"/>`)+disc(0,0,3,gold),
  ball:'<circle r="10"/><path d="M0-10V10M-10 0H10M-7-7Q0 0-7 7M7-7Q0 0 7 7" stroke="white" fill="none" stroke-width="1.3"/>',
  dot:'<circle r="9"/>'
};

function picture(draw, family, lang) {
  const num = v => typeof v !== 'number' ? v : lang === 'en'
    ? v.toLocaleString('en-GB', {maximumFractionDigits: 4})
    : String(+v.toFixed(4)).replace('.', ',');
  function text(x,y,t,size=14,fill=ink,max=110) {
    const drawn = fractionLabel(String(num(t)), x, y, size, fill, max);      // 1/3: numerator above denominator; "1\\/3" is a date
    if (drawn) return drawn;
    const s = String(num(t)).replace(/\\\//g, '/');
    const fit = s.length*size*.62 > max ? ' textLength="'+max+'" lengthAdjust="spacingAndGlyphs"' : '';
    return `<text x="${round(x)}" y="${round(y)}" font-size="${size}" fill="${fill}" text-anchor="middle"${fit}>${esc(s)}</text>`;
  }
  const [kind,a,b,c] = draw;
  const same = family.filter(f=>f[0]===kind);
  const peak = col => Math.max(...same.map(f=>f[col]));
  const rad = x => x*Math.PI/180;
  switch(kind) {
    case 'shares': {
      const w=276/b;
      return seq(b,i=>box(22+w*i,66,w,48,i<a?teal:orange,'white')+
        text(22+(i+.5)*w,95,c,16,'white',w-4));
    }
    case 'frames':
      return seq(a,i=>{
        const x=61+i%3*72,y=9+Math.floor(i/3)*56;
        return box(x,y,64,48,teal)+box(x+12.8,y+8,38.4,32,'white');
      });
    case 'group': {
      const w=284/b;
      return seq(b,i=>box(18+w*i,65,w,50,i<a?teal:'white',i<a?'white':ink))+
        seq(Math.floor(a/c),i=>box(19+w*i*c,61,w*c-2,58,'none',ink,2))+
        seq(c,i=>box(18+i*w,133,w,22,orange,'white'));
    }
    case 'rulers': {
      const n=b;
      return [4,c,n].map((cols,j)=>seq(cols,i=>box(18+284*i/cols,22+52*j,284/cols,33,i===0&&j===1?orange:i<(j===0?1:j===2?a:0)?teal:'white',ink))).join('');
    }
    case 'svg': return a;
    case 'dots': {
      const n=a+b, cols=Math.min(10, Math.max(...same.map(f=>f[1]+f[2])))||1;
      const step=Math.min(57,288/cols,146/Math.ceil(n/cols));
      return seq(n,i=>{
        const len=Math.min(cols,n-Math.floor(i/cols)*cols);
        const x=160+(i%cols-(len-1)/2)*step, y=90+(Math.floor(i/cols)-(Math.ceil(n/cols)-1)/2)*step;
        return `<g transform="translate(${round(x)} ${round(y)}) scale(${round(step/28)})" fill="${i<a?teal:orange}">${icons[c]||icons.dot}${i>=a?disc(0,0,2,'white'):''}</g>`;
      }) || text(160,96,'0',26);
    }
    case 'bars': {
      const top=Math.max(1,...same.flatMap(f=>f[1])),gap=288/a.length;
      return line(14,140,306,140)+seq(a.length,i=>{
        const x=16+gap*(i+.5), h=a[i]*106/top, w=Math.min(46,gap*.62);
        return box(x-w/2,140-h,w,h,[teal,orange,'#596fb4'][i%3],'none',Math.min(h/2,4))+
          text(x,132-h,a[i],14,ink,gap-3)+text(x,161,b?.[i]??i+1,13,ink,gap-3);
      });
    }
    case 'grid':
    case 'strip': {
      const grid=kind==='grid', cols=grid?a:b, rows=grid?b:1, filled=grid?c:a;
      const w=grid?Math.min(284/peak(1),144/peak(2)):284/cols,h=grid?w:56;
      return seq(cols*rows,i=>box(160-w*cols/2+i%cols*w,90-h*rows/2+Math.floor(i/cols)*h,w,h,i<filled?teal:'#fff',i<filled?'#f5ffff':ink));
    }
    case 'line': {
      const lo=c,hi=draw[4],x=v=>28+264*(v-lo)/(hi-lo);
      const n=hi-lo, tick=Number.isInteger(n)&&n<=24?seq(n+1,i=>line(x(lo+i),95,x(lo+i),105,ink,1)):'';
      const side=b>=a?1:-1;
      return line(20,100,300,100)+tick+text(28,150,lo,13,ink,52)+text(292,150,hi,13,ink,52)+
        line(x(a),68,x(a),100,teal)+disc(x(a),100,5,teal)+text(x(a),49,a,16,teal,54)+
        line(x(a),68,x(b),68,orange,3)+line(x(b),68,x(b),100,orange)+disc(x(b),100,5,orange)+text(x(b),126,b,16,orange,54)+
        (a!==b?poly([[x(b),68],[x(b)-side*7,63],[x(b)-side*7,73]],orange,orange):'');
    }
    case 'rect':
    case 'triangle': {
      const k=Math.min(231/peak(1),117/peak(2)),w=k*a,h=k*b,x=171-w/2,y=84+h/2;
      return (kind==='rect'?poly([[x,y],[x+w,y],[x+w,y-h],[x,y-h]],light):poly([[x,y],[x+w,y],[x,y-h]],light)+line(x+9,y,x+9,y-9)+line(x+9,y-9,x,y-9))+
        text(171,y+22,a)+text(x-24,y-h/2+4,b,14,ink,45);
    }
    case 'cube': {
      const k=Math.min(226/(peak(1)+.53*peak(2)),119/(peak(3)+.38*peak(2)));
      const w=a*k,u=.53*b*k,v=.38*b*k,h=c*k,x=166-(w+u)/2,y=84+(h+v)/2;
      return poly([[x,y],[x+w,y],[x+w,y-h],[x,y-h]],light)+poly([[x+w,y],[x+w+u,y-v],[x+w+u,y-v-h],[x+w,y-h]],'#8acacb')+
        poly([[x,y-h],[x+u,y-h-v],[x+u+w,y-h-v],[x+w,y-h]],'#ffe5a7')+
        text(x+w/2,y+19,a,14,ink,48)+text(x-20,y-h/2+4,c,14,ink,42)+text(x+w+u/2+17,y-v/2+15,b,14,ink,42);
    }
    case 'pie':
    case 'circle':
    case 'clock': {
      const r=kind==='circle'?70*a/peak(1):72;
      const at=(deg,len=r)=>[160+len*Math.sin(rad(deg)),90-len*Math.cos(rad(deg))];
      const hand=(deg,len,col,w)=>line(160,90,...at(deg,len),col,w);
      let s=disc(160,90,r+2,ink)+disc(160,90,r,'#fff');
      if(kind==='pie'){
        if(a===b)s+=disc(160,90,r,teal);
        else if(a)s+=`<path d="M160 90V18A72 72 0 ${2*a>b?1:0} 1 ${at(360*a/b).map(round).join(' ')}Z" fill="${teal}"/>`;
        if(c) return '<g transform="translate(160 90) scale('+round(Math.sqrt(c/peak(3)))+') translate(-160 -90)">'+s+'</g>';
        return s+(b<=60?seq(b,i=>hand(360*i/b,r,i>0&&i<a?'white':ink,1.2)):'');
      }
      if(kind==='circle')return s+hand(90,r,orange,3)+disc(160,90,4,ink)+text(160,84,a,13,ink,66);
      return s+seq(60,i=>line(...at(i*6,71),...at(i*6,i%5?68:64),ink,1))+
        seq(12,i=>{const [x,y]=at(30*(i+1),54);return text(x,y+4,i+1,13)})+
        hand(a*30+b/2,34,teal,6)+hand(b*6,48,orange,3)+disc(160,90,5,ink);
    }
    case 'angle': {
      const theta=rad(a),y=a>180?90:137,r=a>180?70:109;
      const ray=n=>[160+n*Math.cos(theta),y-n*Math.sin(theta)];
      return line(160,y,160+r,y,ink,3)+line(160,y,...ray(r),teal,3)+
       `<path d="M191 ${y}A31 31 0 ${a>180?1:0} 0 ${ray(31).map(round).join(' ')}" fill="none" stroke="${orange}" stroke-width="3"/>`+
       disc(160,y,4,ink)+text(40,26,num(a)+'°',16);
    }
    case 'flow': {
      const gap=304/a.length;
      return seq(a.length,i=>{
        const x=8+gap*(i+.5);
        return box(x-gap/2+7,60,gap-14,60,i%2?'#ffe5a7':light,ink,9)+text(x,95,a[i],15,ink,gap-22)+
          (i<a.length-1?text(x+gap/2,94,'›',20,ink,14):'');
      });
    }
    case 'segments':
    case 'plot': {
      const seg=kind==='segments';
      const pts=same.flatMap(f=>seg?f[1].flatMap(([x,y,u,v])=>[[x,y],[u,v]]):f[1]);
      const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
      const x0=Math.min(0,...xs),x1=Math.max(0,...xs),y0=Math.min(0,...ys),y1=Math.max(0,...ys);
      const sx=255/(x1-x0||1),sy=123/(y1-y0||1),k=Math.min(sx,sy);
      const X=x=>160+(x-(x1+x0)/2)*(seg?k:sx),Y=y=>87-(y-(y0+y1)/2)*(seg?k:sy);
      const point=([x,y])=>[X(x),Y(y)];
      let s=seq(9,i=>line(32+i*32,19,32+i*32,153,'#e0e6ec',1))+seq(5,i=>line(26,27+i*30,294,27+i*30,'#e0e6ec',1));
      s+=line(21,Y(0),297,Y(0),ink,1)+line(X(0),13,X(0),156,ink,1)+text(303,Y(0)+4,'x',12)+text(X(0),12,seg && b==='z'?'z':'y',12)+text(X(0)-10,Y(0)+15,'0',12);
      if(seg)return s+seq(a.length,i=>{
        const [x,y,u,v]=a[i],c=[teal,orange,'#6a4cb1'][i%3];
        return line(X(x),Y(y),X(u),Y(v),c,3)+disc(X(u),Y(v),3.5,c);
      });
      const pick=Number.isInteger(b)?b:a.length-1;
      return s+`<polyline points="${a.map(p=>point(p).map(round).join(',')).join(' ')}" fill="none" stroke="${teal}" stroke-width="3" stroke-linejoin="round"/>`+
        (a.length<=12?a.map(p=>disc(...point(p),3.5,teal)).join(''):'')+
        disc(...point(a[pick]),6,orange)+disc(...point(a[pick]),2,'white')+
        text(160,173,'('+num(a[pick][0])+(lang === 'en' ? ', ' : '; ')+num(a[pick][1])+')',13,ink,150);
    }
    default: throw new Error('Unknown drawing '+kind);
  }
}
module.exports = function diagram(draw, family, lang = 'vi') {
  const html=picture(draw,family,lang);
  if(!html || /NaN|Infinity|undefined|<script|<foreignObject|on\w+\s*=\s*["']javascript:/i.test(html))throw new Error('Invalid diagram: '+JSON.stringify(draw).slice(0,180));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" width="320" height="180" aria-hidden="true" focusable="false" font-family="Arial,sans-serif" font-weight="600" stroke-linecap="round">${html}</svg>`;
};
