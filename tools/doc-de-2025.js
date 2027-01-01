'use strict';
const bank = '/vi/on-thi/kho-de-thi/toan-tuyen-sinh-2025/';
const no = i => (i + 1).toString().padStart(2, '0');
const countries = a => Array.from(new Set(a.sources.map(x => x.country)));
const duration = a => Math.max(3, Math.ceil(a.lines.join(' ').split(/\s+/).length / 200));
module.exports = function publish({ shell, esc, put, abs, katex, date, firstDate = date, essayDate = date, whole = false, partOne = false, vietnam = partOne || whole }) {
  const posts = whole ? require('./toan-de-2025.json') : partOne ? require('./phan-i-2025.json') : vietnam ? require('./vn-2025.json') : require('./doc-de-2025.json');
  const asset = whole ? 'toan-de-2025' : partOne ? 'phan-i-2025' : vietnam ? 'vn-2025' : 'doc-de-2025';
  const demo = require('../assets/'+asset+'.js');
  const slug = whole ? 'so-sanh-toan-de-2025' : partOne ? 'trac-nghiem-toan-2025' : vietnam ? 'viet-nam-va-7-nuoc-2025' : 'doc-de-toan-2025';
  const root = 'vi/news/'+slug;
  const essay = require('./bai-hoc-2025.json');
  const essayPath = 'so-sanh-toan-de-2025/'+essay.slug+'/';
  const readEssay = '<p class="dd-section-link dd-cross" data-pagefind-ignore>'+
    '<a href="/vi/news/'+essayPath+'">Bài tổng hợp · '+esc(essay.title)+'</a></p>';
  const title = whole ? 'So sánh toàn đề Toán 2025 của Việt Nam với từng nước' : partOne ? '12 câu trắc nghiệm Toán 2025 của Việt Nam qua đề thi 7 nước' : vietnam ? 'So sánh đề Toán tốt nghiệp THPT 2025 của Việt Nam với 7 nước' : 'Đọc đề Toán 2025 của 7 nước';
  const lead = whole ? 'Bảy bài, mỗi bài đặt mã đề 0101 cạnh một kỳ thi khác. Đọc từ câu mở đầu đến câu cuối, đối chiếu thời lượng, cách ra đề và cách tính điểm. Thử thay dữ kiện trên hình rồi tra lời giải theo số câu.' : partOne
    ? 'Đọc từng câu phần I đề tốt nghiệp THPT 2025, mã 0101. Thử thay dữ kiện trên hình, phân tích từng lựa chọn và so sánh cách đặt câu hỏi của Việt Nam với bảy nước.'
    : vietnam
    ? 'Từ hàm bậc ba đến chân đế gỗ, đọc trọn 4 câu đúng sai và 6 câu trả lời ngắn của mã đề 0101. Mỗi bài đặt một câu của Việt Nam bên cạnh những cách hỏi khác trên thế giới.'
    : '10 bài bình luận và so sánh các câu thi từ 7 quốc gia. Đọc lời giải, thử thay dữ kiện và xem cách một giả thiết làm thay đổi kết luận.';
  const topic = a => a.vn && !whole ? a.vn.id+' · '+a.topic : a.topic;
  const count = whole ? 7 : partOne ? 12 : 10;
  const order = partOne ? Array.from({length:count},(_,i) => 'I.'+(i+1)).join(' ') : 'II.1 II.2 II.3 II.4 III.1 III.2 III.3 III.4 III.5 III.6';
  if (whole && (posts.some(a=>countries(a).length!==1) || new Set(posts.flatMap(countries)).size!==7))
    throw Error('One country per comparison required');
  if (vietnam && !whole && (posts.map(a => a.vn.id).join(' ') !== order ||
      new Set(posts.flatMap(countries)).size !== 7)) throw Error('Incomplete comparisons for 0101');
  if (posts.length !== count || new Set(posts.map(x => x.slug)).size !== count) throw Error('Invalid series length or duplicate slug');
  if (partOne && posts.map(a => a.vn.answer).join('') !== 'CCCDACDBACBD') throw Error('Check 0101 answer key');
  const link = (href, label) => '<a href="'+esc(href)+'">'+esc(label)+'</a>';
  const series = abs(root);
  function page(a, body) {
    const dir = a ? root + '/' + a.slug : root;
    const description = a ? a.lead : lead, heading = a ? a.title : title;
    const url = abs(dir);
    const schema = { '@context':'https://schema.org', '@type':a?'Article':'CollectionPage', inLanguage:'vi', url,
      headline:heading, name:heading, description, author:{'@type':'Organization',name:'LemonMath'} };
    const isEssay = a && whole && a.slug===essay.slug;
    const day = isEssay ? essayDate : date;
    if (day) {
      schema.datePublished = isEssay ? day : firstDate || day;
      schema.dateModified = day;
    }
    if (a) {
      schema.isPartOf = {'@type':'CollectionPage',name:title,url:series};
      schema.citation = a.sources.flatMap(x => x.originals || [x.url]);
      if(whole) schema.citation.push(...a.refs.map(r=>r[1]));
      if(a.vn) schema.citation.unshift(a.vn.url,a.vn.key);
    } else {
      schema.mainEntity = {'@type':'ItemList',itemListElement:posts.map((x,i) => ({
        '@type':'ListItem',position:i+1,url:abs(root+'/'+x.slug),name:x.title
      }))};
    }
    const path = [link(a?'../../':'../','News')];
    if(a) path.push(link('../',whole?'So sánh toàn đề':partOne?'Phần I · mã 0101':vietnam?'Việt Nam và 7 nước':'Đọc đề Toán 2025'));
    path.push(link(bank,'Kho đề và lời giải'));
    const container = a ? 'article' : 'div';
    const markup = '<'+container+' class="dd25 '+(a?'dd-story':'dd-index')+'" data-pagefind-body>'+
      '<nav class="crumbs" aria-label="Điều hướng">'+path.join(' <span aria-hidden="true">›</span> ')+'</nav>'+body+'</'+container+'>';
    put('vi', dir, null, shell({lang:'vi',dir,altDir:'news',noHreflang:true,body:markup,wide:true,level:'exam',
      title:heading+' | LemonMath',description,math:!!a,styles:['assets/doc-de-2025.css'],scripts:['assets/'+asset+'.js'],
      ogType:a?'article':'website',jsonld:[schema]}),day);
  }
  const cover = whole ?
    '<svg viewBox="0 0 292 208" class="dd-cover" aria-hidden="true">'+
    '<path d="M15 179H275" stroke="#266d61" stroke-width="3"/>'+
    [112,146,130,160,143,125,151].map((h,i)=>
      '<g transform="translate('+(24+35*i)+' '+(178-h)+')"><rect width="30" height="'+h+'" rx="4" fill="'+['#0a6359','#f5cb67','#82c6ad'][i%3]+'"/>'+
      '<path d="M4 10H26M4 15H26M4 '+(h-10)+'H26" stroke="#fff9e6" stroke-width="2"/>'+
      '<text x="15" y="42" font-size="14" font-weight="700" text-anchor="middle" fill="'+(i%3?'#143c33':'#fff9e6')+'">'+['CN','KR','JP','IN','BR','PT','TR'][i]+'</text></g>').join('')+'</svg>' : partOne ?
    '<svg viewBox="0 0 292 208" class="dd-cover" aria-hidden="true">'+
    '<path d="M36 165L146 104H36Z" fill="#fac977"/><path d="M146 104L256 43V104Z" fill="#87d6bb"/>'+
    '<path d="M12 104H280" stroke="#496c65" stroke-width="1.5"/>'+
    '<path d="M36 165V104M256 43V104" stroke="#375e55" stroke-width="2" stroke-dasharray="4 4"/>'+
    '<path d="M10 179.4L282 28.6" stroke="#085e53" stroke-width="3.4"/>'+
    '<g fill="#85441a"><circle cx="36" cy="165" r="4"/><circle cx="256" cy="43" r="4"/><circle cx="146" cy="104" r="4"/></g>'+
    '<g font-size="18" font-weight="700" text-anchor="middle" fill="#184e48"><text x="36" y="94">1</text><text x="146" y="130">1,5</text><text x="256" y="130">2</text></g>'+
    '<text x="59" y="47" fill="#184e48" font-weight="800" font-size="23">y = 2x − 3</text></svg>' : vietnam ?
    '<svg viewBox="0 0 292 208" class="dd-cover" aria-hidden="true"><path d="M146 21L43 184H249Z" stroke="#09685d" stroke-width="4" fill="#fff7d9"/>'+
    [[146,21,11],[43,184,13],[249,184,17],[94.5,102.5,12],[146,184,15],[197.5,102.5,14]].map(([x,y,v],i)=>
      '<circle cx="'+x+'" cy="'+y+'" r="20" fill="'+(i<3?'#09685d':'#f5cf62')+'"/><text text-anchor="middle" x="'+x+'" y="'+(y+6)+'" font-size="18" font-weight="700" fill="'+(i<3?'white':'#163a30')+'">'+v+'</text>').join('')+
    '<text x="146" y="134" font-size="20" text-anchor="middle" font-weight="750" fill="#174539">0101</text></svg>' :
    '<svg viewBox="0 0 292 208" class="dd-cover" aria-hidden="true"><defs><pattern id="ddgrid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" stroke="#327f75" opacity=".19" fill="none"/></pattern></defs>'+
    '<rect width="292" height="208" rx="18" fill="url(#ddgrid)"/><path d="M20 160H277M58 13V188" stroke="#28665c" stroke-width="1.5"/>'+
    '<circle cx="167" cy="104" r="79" fill="#f8d465" fill-opacity=".6" stroke="#bb671e" stroke-width="2.5"/>'+
    '<path d="M16 29Q147 322 278 29" stroke="#075b50" stroke-width="4" fill="none"/>'+
    '<g fill="#093e3b"><circle cx="58" cy="108" r="5"/><circle cx="147" cy="175.5" r="5"/><circle cx="245" cy="94" r="5"/></g>'+
    '<text x="170" y="111" font-weight="800" font-size="27" text-anchor="middle" fill="#133f37">2025</text></svg>';
  const all = Array.from(new Set(posts.flatMap(countries)));
  const filters = '<div class="dd-filter" hidden data-pagefind-ignore><span>Lọc theo quốc gia</span>'+
    ['Tất cả',...all].map((s,i) => '<button type="button" data-nation="'+(i?esc(s):'')+'" aria-pressed="'+(!i)+'">'+esc(s)+'</button>').join('')+
    '<output aria-live="polite">'+count+' bài</output></div>';
  const cards = posts.map((a,i) => '<li data-places="'+esc(countries(a).join('|'))+'"><a href="'+a.slug+'/">'+
    '<span class="dd-no">'+no(i)+'</span><div><small>'+esc(topic(a))+' · '+duration(a)+' phút đọc</small><h2>'+esc(a.title)+'</h2>'+
    '<p>'+esc(a.lead)+'</p><span class="dd-places">'+esc(countries(a).join('  ·  '))+'</span></div><span aria-hidden="true" class="dd-go">↗</span></a></li>').join('');
  page(null,'<header class="dd-intro"><div><div class="dd-label">Bình luận đề thi &nbsp; / &nbsp; '+count+' bài</div><h1>'+title+'</h1><p>'+esc(lead)+'</p>'+
    '<a href="'+posts[0].slug+'/" class="dd-start">Đọc bài đầu tiên →</a></div>'+cover+'</header>'+
    readEssay+
    (partOne ? '<p class="dd-section-link">'+link('../viet-nam-va-7-nuoc-2025/','Đọc phần II và III của mã 0101 →')+'</p>' :
      '<p class="dd-section-link">'+link('../trac-nghiem-toan-2025/','Đọc 12 câu phần I của mã 0101 →')+'</p>')+
    '<p class="dd-section-link">'+(whole ? link('../viet-nam-va-7-nuoc-2025/','Đọc 10 câu phần II và III của mã 0101 →') :
      link('../so-sanh-toan-de-2025/','So sánh toàn đề Việt Nam với từng nước · 7 bài →'))+'</p>'+
    filters+'<ol class="dd-list">'+cards+'</ol><aside class="dd-end"><h2>Phạm vi đối chiếu</h2>'+
    (vietnam ? '<p>Đề Việt Nam theo chương trình 2018, mã 0101. Các ký hiệu '+(whole?'I.1 đến III.6':partOne?'I.1 đến I.12':'II.1 đến III.6')+' chỉ phần và số câu. Các câu đối chiếu được chọn từ ' : '<p>Loạt bài dùng 10 đề trong ')+link(bank,'kho đề Toán tuyển sinh 2025')+' của LemonMath. Suneung thuộc kỳ tuyển sinh 2025, tổ chức ngày 14/11/2024. Các nhận xét gắn với câu và mã đề cụ thể. Muốn xếp hạng độ khó giữa các nước còn cần dữ liệu thí sinh và cách chuẩn hóa điểm.</p>'+
    '<p>Mỗi bài ghi số câu, nguồn gốc và liên kết đến trang lời giải tiếng Việt. Các tình huống thay số dùng để luyện suy luận.</p><p>'+
    (vietnam ? link('../doc-de-toan-2025/','Đọc thêm 10 bài so sánh đề quốc tế') : link('../viet-nam-va-7-nuoc-2025/','Đọc tiếp 10 bài so sánh đề Việt Nam với 7 nước'))+'</p></aside>');
  function rich(t) {
    const inline = t.split('$');
    if (inline.length % 2 !== 1) throw Error('TeX delimiter: '+t);
    return inline.map((s,j) => j%2 ? '<span class="dd-math">'+katex.renderToString(s,{displayMode:false,throwOnError:true,strict:'ignore',trust:false})+'</span>' : esc(s)).join('');
  }
  function render(lines) {
    let out='', h=0;
    for(let i=0; i<lines.length; i++){
      const line=lines[i];
      if(!line)continue;
      if(line.startsWith('##'))out+='<h2 id="muc-'+(++h)+'">'+rich(line.slice(2))+'</h2>';
      else if(line.startsWith('=')){
        const row = (s,header) => '<tr>'+s.slice(1).split('|').map((v,j) => header?'<th scope="col">'+rich(v)+'</th>':j?'<td>'+rich(v)+'</td>':'<th scope="row">'+rich(v)+'</th>').join('')+'</tr>';
        out+='<div class="dd-scroll" tabindex="0" role="region" aria-label="Bảng số liệu"><table><thead>'+row(line,true)+'</thead><tbody>';
        while(i+1<lines.length && lines[i+1].startsWith('='))out+=row(lines[++i],false);
        out+='</tbody></table></div>';
      }else if(line.startsWith('%'))out+=demo(line.slice(1));
      else if(line.startsWith('>'))out+='<blockquote>'+rich(line.slice(1))+'</blockquote>';
      else if(line.startsWith('?')){
        if(!lines[i+1].startsWith('!'))throw Error('Answer expected');
        out+='<section class="dd-try"><div class="dd-label">Thử sức</div><p>'+rich(line.slice(1))+'</p><details><summary>Xem cách giải</summary><p>'+rich(lines[++i].slice(1))+'</p></details></section>';
      }else if(/^\$[^$]+\$$/.test(line))out+='<div class="dd-eq">'+rich(line)+'</div>';
      else out+='<p>'+rich(line)+'</p>';
    }
    return out;
  }
  const vIndex = whole ? [
    ['trac-nghiem-toan-2025', require('./phan-i-2025.json')],
    ['viet-nam-va-7-nuoc-2025', require('./vn-2025.json')]
  ].map(([dir,items])=>items.map(a=>link('../../'+dir+'/'+a.slug+'/',a.vn.id+' · '+a.topic)).join('')).join('') : '';
  const lookup = (hint,links,style='') => '<details class="dd-map '+style+'"><summary>'+esc(hint)+'</summary><div>'+links+'</div></details>';
  posts.forEach((a,i) => {
    const reserve = s => {
      if (vietnam && (s.id === 'tr' || s.id === 'tr2')) return ' · '+link('https://www.osym.gov.tr/2025yks-tyt-ayt-ve-ydt-temel-soru-kitapciklari-ve-cevap-anahtarlari','Danh mục ÖSYM');
      if (vietnam && s.id === 'pt') return ' · '+link('https://www.aprendermatematica.pt/wp-content/uploads/2025/07/EX-MatA635-F1-2025_net-1.pdf'+(s.url.includes('#')?s.url.slice(s.url.indexOf('#')):''),'Bản dự phòng')+' · '+link(s.pdf.replace('giao-vien','hoc-sinh'),'Đề tiếng Việt');
      if(s.id === 'pt')return ' · '+link('https://mat.absolutamente.net/exames/mat_a/25_f1.pdf','Bản dự phòng')+' · '+link('https://mat.absolutamente.net/exames/mat_a/25_f1_c.pdf','Hướng dẫn chấm');
      if(s.id === 'br')return ' · '+link('https://professorulysses.com.br/wp-content/uploads/provas-anteriores/enem/completa/enem-2025-dia2-prova.pdf'+s.url.slice(s.url.indexOf('#')),'Bản dự phòng');
      return '';
    };
    const vietnamSource = a.vn ? '<li><strong>'+esc(a.vn.name)+'</strong><div>'+link(a.vn.url,'Đề thi · bản lưu PDF')+
      ' · '+link(a.vn.key,'Đáp án của Bộ GDĐT · chọn chương trình 2018')+'</div></li>' : '';
    const fullSources = () => vietnamSource.replace('</li>',lookup('Đọc phân tích từng câu của mã 0101 (22 câu)',vIndex,'dd-vmap')+'</li>')+
      a.sources.map(s=>'<li><strong>'+esc(s.name)+'</strong><div>'+link(s.url,s.id==='cn'?'Đề gốc · câu 1–6':'Đề gốc')+reserve(s)+
        ' · '+link(s.pdf,'Lời giải tiếng Việt (PDF)')+'</div>'+
        lookup('Tra lời giải theo số câu và mục ('+s.items.length+')',
          s.items.map(([id,p])=>link(s.pdf+'#page='+p,s.id==='br'&&id==='174'?'174 · đã hủy':id)).join(''))+
        (['pt','jp','jp2'].includes(s.id)?'<small>Số mục theo bản tiếng Việt của LemonMath.</small>':'')+'</li>').join('');
    const src = whole ? fullSources() : vietnamSource + a.sources.map(s => '<li><strong>'+esc(s.name)+'</strong><div>'+(s.originals ? s.originals.map((u,j)=>link(u,'Đề gốc · câu '+s.items[j][0])).join(' · ') : link(s.url,a.vn ? 'Đề gốc · '+s.items.map(x=>'câu '+x[0]).join(', ') : 'Đề gốc'))+reserve(s)+' &nbsp;·&nbsp; Lời giải PDF '+
      s.items.map(([id,p])=>link(s.pdf+'#page='+p,'câu '+id)).join(', ')+'</div></li>').join('');
    const prev=i?link('../'+posts[i-1].slug+'/', '← '+posts[i-1].title):link('../','← Mục lục');
    const next=i+1<posts.length?link('../'+posts[i+1].slug+'/',posts[i+1].title+' →'):(partOne?link('../../viet-nam-va-7-nuoc-2025/','Sang phần II và III →'):link('../','Xem cả '+count+' bài →'));
    const heading='<header class="dd-head"><div class="dd-label">Bài '+no(i)+' / '+count+' &nbsp; · &nbsp; '+esc(topic(a))+(a.vn?' · Mã 0101':'')+'</div>'+
      '<h1>'+esc(a.title)+'</h1><p class="dd-lead">'+esc(a.lead)+'</p><div class="dd-meta">LemonMath &nbsp; · &nbsp; '+duration(a)+' phút đọc &nbsp; · &nbsp; '+link('#nguon','Xem câu gốc và lời giải')+'</div></header>';
    page(a,heading+'<div class="dd-text">'+render(a.lines)+'</div>'+
      (partOne ? '<aside class="dd-end"><strong>Mã 0101 · câu '+esc(a.vn.id)+' · Đáp án '+esc(a.vn.answer)+'</strong><p>'+link('../','Mục lục 12 câu phần I')+' · '+link('../../viet-nam-va-7-nuoc-2025/','Phần II và III')+'</p></aside>' : '')+
      readEssay+
      '<section id="nguon" class="dd-refs"><h2>Đề thi đối chiếu</h2><ul>'+src+'</ul>'+
      (whole?'<h2>Đọc thêm từ nguồn gốc</h2><p>'+a.refs.map(([label,url])=>link(url,label)).join(' · ')+'</p>':'')+
      '<p>'+link(bank,vietnam?'Tải đề và lời giải quốc tế Word, PDF':'Tải đề và lời giải Word, PDF')+'</p></section><nav class="dd-more" aria-label="Đọc tiếp" data-pagefind-ignore>'+prev+next+'</nav>');
  });
  if(whole){
    const vn=posts[0].vn, sources=posts.flatMap(a=>a.sources);
    const refs=Array.from(new Map(posts.flatMap(a=>a.refs).map(r=>[r[1],r])).values());
    const countryLinks=posts.map(a=>{
      const papers=a.sources.map(s=>link(s.url,s.name.split(' · ').pop())+' · '+link(s.pdf,'Lời giải tiếng Việt')).join('<br>');
      return '<li><strong>'+link('../'+a.slug+'/',a.title)+'</strong><div>'+papers+'</div></li>';
    }).join('');
    const localLinks=lookup('Đọc tiếp từng câu của mã đề 0101',vIndex,'dd-vmap');
    const toc=essay.lines.filter(l=>l.startsWith('##')).map((l,i)=>link('#muc-'+(i+1),l.slice(2))).join('');
    page({...essay,vn,sources,refs},
      '<header class="dd-head"><div class="dd-label">Bình luận · Đề Toán 2025</div><h1>'+esc(essay.title)+'</h1>'+
      '<p class="dd-lead">'+esc(essay.lead)+'</p><div class="dd-meta">LemonMath · '+duration(essay)+' phút đọc · '+link('#nguon','Đề gốc và 7 bài đối chiếu')+'</div></header>'+
      '<details class="dd-map dd-toc" data-pagefind-ignore><summary>Trong bài này</summary><div>'+toc+'</div></details>'+
      '<div class="dd-text">'+render(essay.lines)+'</div>'+
      '<section id="nguon" class="dd-refs"><h2>Đề gốc và các bài đọc tiếp</h2>'+
      '<p>'+link(vn.url,'Đề Việt Nam · mã 0101')+' · '+link(vn.key,'Đáp án của Bộ GDĐT')+'</p>'+localLinks+
      '<ul>'+countryLinks+'</ul>'+lookup('Đối chiếu thời lượng, cách chấm và các nguồn bổ sung',refs.map(([t,u])=>link(u,t)).join(''),'dd-toc')+
      '<p>'+link(bank,'Kho đề và lời giải quốc tế')+' · '+link('../','Bảy bài so sánh theo từng nước')+'</p></section>');
  }
  return (whole?'<aside><h2>'+link(essayPath,essay.title)+'</h2><p>'+esc(essay.lead)+'</p></aside>':'')+
    '<aside><h2>'+link(slug+'/',title)+'</h2><p>'+esc(lead)+'</p><p>'+link(slug+'/'+posts[0].slug+'/',posts[0].title)+'</p></aside>';
};
