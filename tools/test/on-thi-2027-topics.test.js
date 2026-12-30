'use strict';
// Câu hỏi Toán 12 theo bài (data/nbv12-cdNN.md): đủ đáp án, đáp số tô vừa 4 ô, số câu ghi ở đầu tệp khớp số câu có thật.
const test=require('node:test'),assert=require('node:assert');
const {topics}=require('../on-thi-2027');
for(const t of topics) test(t.name+': '+t.count+' câu, mỗi câu có đáp án đúng khuôn',()=>{
 assert.match(t.text,new RegExp('Tổng số câu: '+t.count+' \\(trắc nghiệm '+t.parts[0]+', đúng sai '+t.parts[1]+', trả lời ngắn '+t.parts[2]+'\\)'));
 const questions=t.text.split(/^(?=\*\*Câu \d+\*\* \()/m).slice(1).map(s=>s.split(/^## PHẦN/m)[0]);
 assert.equal(questions.length,t.count);
 assert.equal(new Set(questions.map(q=>q.match(/nbv12-cd\d\d-[CDE]\d{3}/)[0])).size,t.count,'mã câu bị trùng');
 for(const q of questions){
  const [,code,kind]=q.match(/(nbv12-cd\d\d-([CDE])\d{3})/), prompt=q.split('**Đáp án')[0], key=(q.match(/^\*\*Đáp án:\*\* (.+?)\s*$/m)||[])[1];
  assert.ok(key&&q.includes('**Lời giải'),code+' thiếu đáp án hoặc lời giải');
  if(kind==='C'){assert.match(key,/^[ABCD]$/,code);assert.equal((prompt.match(/^[ABCD]\. /gm)||[]).length,4,code+' không đủ 4 phương án');}
  if(kind==='D'){assert.match(key,/^a\) [ĐS], b\) [ĐS], c\) [ĐS], d\) [ĐS]$/,code);assert.equal((prompt.match(/^[abcd]\) /gm)||[]).length,4,code+' không đủ 4 ý');}
  if(kind==='E'){assert.match(key,/^-?\d+(,\d+)?$/,code);assert.ok(key.length<=4,code+' đáp số dài hơn 4 ô');}
  assert.equal((q.match(/\$/g)||[]).length%2,0,code+' lệch dấu $');
  for(const m of q.match(/\$[^$]+\$/g)||[])if(!m.includes('\n\n'))assert.doesNotMatch(m.replace(/_\{\d,\d\}/g,''),/\d,\d/,code+' dấu phẩy thập phân trong công thức phải là {,}');
 }
});
