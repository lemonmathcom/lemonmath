'use strict';
const fs=require('node:fs'),path=require('node:path');
const base='Toan-12-Ha-Noi-18-12-2026-ma-1216';
const text=(x,y,s)=>'<text x="'+x+'" y="'+y+'">'+s+'</text>';
const line=(d,dash=false)=>'<path d="'+d+'"'+(dash?' stroke-dasharray="4 3"':'')+'/>';
const svg=(w,h,alt,s)=>'<svg role="img" viewBox="0 0 '+w+' '+h+'" aria-label="'+alt+'">'+s+'</svg>';
function graph(i){
 const [ox,oy,scale,fn,points,guides,alt]={
  6:[120,105,32,x=>x**3-3*x,[[76,121,'−1'],[148,99,1],[126,45,2],[96,175,'−2']],'M88 105V41H120M152 105V169H120','Cực đại tại (−1; 2), cực tiểu tại (1; −2)'],
  9:[68,145,33,x=>-(x**3)+3*x*x-1,[[12,140,'−1'],[129,140,2],[74,41,3],[42,184,'−1']],'M35 145V46H134V145','Đồ thị đi qua (−1; 3), (0; −1) và (2; 3)'],
  11:[80,166,39,x=>2+1/(x-1),[[123,182,1],[65,84,2]],'M119 8V202M6 88H234','Hai đường nét đứt đi qua hoành độ 1 và tung độ 2'],
  17:[90,129,27,x=>x+1/(x-1),[[120,145,1],[93,156,'−1']],'M117 6V204M18 201L211 8','Tiệm cận đứng qua hoành độ 1 và đồ thị cắt trục tung tại −1']
 }[i];
 let d='',pen='M';
 for(let a=7;a<233;a+=.25){
   const b=oy-scale*fn((a-ox)/scale);
   if(!(b>6&&b<203)){pen='M';continue}
   d+=pen+a+' '+b.toFixed(2);pen='L';
 }
 return svg(245,210,alt,line('M5 '+oy+'H235l-6 -3m6 3l-6 3M'+ox+' 204V6l-3 6m3 -6l3 6')+
 line(guides,true)+line(d)+text(ox-16,oy-5,'O')+text(231,oy+16,'x')+text(ox+7,15,'y')+points.map(p=>text(...p)).join(''));
}
function table(row1,row2){
 return '<div class="scroll"><table>'+[row1,row2].map(r=>'<tr>'+r.split('|').map((v,i)=>i?'<td>'+v+'</td>':'<th>'+v+'</th>').join('')+'</tr>').join('')+'</table></div>';
}
function fig(i){
 if([6,9,11,17].includes(i))return graph(i);
 if(i===8)return table('Thời gian (phút)|[30;40)|[40;50)|[50;60)|[60;70)|[70;80)','Số học sinh|6|22|25|34|13');
 if(i===13)return table('Khối lượng (gam)|[496;498)|[498;500)|[500;502)|[502;504)|[504;506)|[506;508)','Số gói|2|5|17|15|8|3');
 if(i===2)return svg(510,138,'Bảng biến thiên, x bằng −3, −1 và 1. Giá trị tại −3 là −5, tại 1 là 3.',
 line('M45 0V137M1 26H509M1 53H509M269 26V137M274 26V137M78 122L148 69l-8 1m8 -1l-3 8M177 69L234 121l-8 -1m8 1l-2 -8M310 70L368 121l-8 -1m8 1l-2 -8M395 122L472 69l-8 1m8 -1l-3 8')+
 [[17,18,'x'],[8,45,'f′(x)'],[9,98,'f(x)'],[50,18,'−∞'],[148,18,'−3'],[262,18,'−1'],[377,18,1],[478,18,'+∞'],[102,45,'+'],[154,45,0],[208,45,'−'],[325,45,'−'],[377,45,0],[435,45,'+'],[50,131,'−∞'],[150,69,'−5'],[239,131,'−∞'],[278,70,'+∞'],[378,131,3],[477,69,'+∞']].map(a=>text(...a)).join(''));
 if(i===12)return svg(250,193,'Lăng trụ ABC.A′B′C′',line('M59 19H210L111 52ZM59 19L39 147L91 180L190 147L210 19M111 52L91 180')+line('M39 147H190',true)+[[43,16,'A'],[106,45,'B'],[214,19,'C'],[19,155,'A′'],[96,192,'B′'],[192,157,'C′']].map(a=>text(...a)).join(''));
 if(i===15)return svg(305,226,'Lăng trụ đứng, gốc A, các trục qua B, C, A′',line('M90 46H238L36 90ZM36 90V190L238 146V46M90 46V8l-3 6m3 -6l3 6M238 146H289l-6 -3m6 3l-6 3M36 190L10 211l7 -2m-7 2l3 -7')+line('M36 190L90 146V46M90 146H238',true)+[[73,143,'A'],[19,187,'B'],[243,139,'C'],[96,40,'A′'],[15,90,'B′'],[242,47,'C′'],[97,102,3],[155,141,3],[47,165,6],[15,225,'x'],[288,140,'y'],[76,13,'z']].map(a=>text(...a)).join(''));
 if(i===20)return svg(300,200,'Khung chóp cụt tứ giác đều với hai đáy hình vuông',line('M15 183H219L285 123L195 16H127L105 36H173L195 16M105 36L15 183M173 36L219 183')+line('M15 183L81 123H285M81 123L127 16',true));
 return '';
}
const headings={1:'PHẦN I. Học sinh trả lời từ câu 1 đến câu 12. Mỗi câu hỏi học sinh chỉ chọn một phương án.',13:'PHẦN II. Học sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, học sinh chọn đúng hoặc sai.',17:'PHẦN III. Học sinh trả lời từ câu 1 đến câu 6.'};
function item(r,i,rich){
 return (headings[i]?'<h2>'+headings[i]+'</h2>':'')+'<article id="c'+i+'"><div><b>Câu '+r.label.split('.')[1]+'. </b>'+rich(r.question)+'</div>'+fig(i)+(r.tail?'<div>'+rich(r.tail)+'</div>':'')+(r.options.length?'<div class="'+(i<=12?'opt':'tf')+'">'+r.options.map((v,k)=>'<div><b>'+(i<=12?'ABCD'[k]+'. ':'abcd'[k]+') ')+'</b>'+rich(v)+'</div>').join('')+'</div>':'');
}
const common='.exam12 svg{display:block;width:100%;max-width:245px;margin:.4em auto;overflow:visible}.exam12 svg[viewBox^="0 0 510"]{max-width:510px}.exam12 svg text{font:16px "Times New Roman",serif;fill:currentColor}.exam12 path{stroke:currentColor;stroke-width:1.45;fill:none}.exam12 .scroll{overflow:auto;margin:.6em 0}.exam12 table{border-collapse:collapse;margin:auto;font-size:.94em}.exam12 td,.exam12 th{border:1px solid;padding:.2em .45em;text-align:center;white-space:nowrap}.exam12 .opt{display:grid;grid-template-columns:repeat(4,1fr);gap:.25em;margin:.3em 0}.exam12 .tf>div{margin:.2em 0}.exam12 .reason{white-space:pre-line}';
module.exports={item,common,base};
