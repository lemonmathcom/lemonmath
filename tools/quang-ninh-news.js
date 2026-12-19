'use strict';
module.exports = pick => {
  const rows = [
    ['2','0,50','Hệ phương trình và bất phương trình bậc nhất','Linear systems and inequalities',0],
    ['4','1,00','Căn bậc hai, điều kiện xác định và hằng đẳng thức','Square roots, domains and identities',1],
    ['2','0,50','Tỉ số lượng giác của góc nhọn','Trigonometric ratios of acute angles',1],
    ['4','1,00','Đường tròn, góc ở tâm, vị trí tương đối và tiếp tuyến','Circles, central angles, relative positions and tangents',0],
    ['1','2,00','Phương trình tích, bất phương trình và nghiệm của phương trình bậc nhất hai ẩn','Product equations, inequalities and solutions of linear equations in two variables',1],
    ['1','1,00','Cân bằng phương trình hóa học và tính cước taxi điện','Balancing a chemical equation and calculating taxi fares',2],
    ['1','1,00','Tính giá trị và rút gọn biểu thức chứa căn','Evaluating and simplifying radicals',3],
    ['1','1,00','Hệ thức lượng trong tam giác vuông','Right triangle relationships',3],
    ['1','1,25','Đường tròn và tiếp tuyến','Circles and tangents',4],
    ['1','0,75','Chi phí làm khuôn cửa thép','Cost of a steel door frame',5]
  ];
  const levels=pick(['Nhận biết','Nhận biết – Thông hiểu','Thông hiểu – Vận dụng','Thông hiểu','Thông hiểu – Vận dụng cao','Vận dụng'],
    ['Recall','Recall to understanding','Understanding to application','Understanding','Understanding to advanced application','Application']);
  const table='<div class="marks" tabindex="0"><table><thead><tr>'+
    pick(['Phần','Mạch kiến thức','Số câu','Điểm','Mức độ'],['Section','Topic','Questions','Marks','Level']).map(x=>'<th scope="col">'+x+'</th>').join('')+
    '</tr></thead><tbody>'+rows.map(([n,m,v,e,l],i)=>'<tr><th scope="row">'+(i<4?pick('Trắc nghiệm','Multiple choice'):pick('Tự luận ','Written ')+(i-3))+
    '</th><td>'+pick(v,e)+'</td><td>'+n+'</td><td>'+pick(m,m.replace(',','.'))+'</td><td>'+levels[l]+'</td></tr>').join('')+'</tbody></table></div>';
  return {
    slug:'quang-ninh-toan-9-hk1-2026',
    title:pick('Đề Toán lớp 9 cuối học kỳ I Quảng Ninh 2026–2027','Quảng Ninh Grade 9 maths · Term 1 exam 2026–2027'),
    lead:pick('Trong 90 phút, học sinh làm 12 câu trắc nghiệm (3 điểm) và 6 câu tự luận (7 điểm). Cùng LemonMath xem bảng phân bổ điểm và cách xử lý các câu về căn thức, tiếp tuyến và chi phí vật liệu.',
      'The 90-minute paper has 12 multiple-choice questions worth 3 marks and 6 written questions worth 7. Review the mark breakdown and tips for radicals, tangents and material costs.'),
    body:`<div class="prose"><aside id="luyen-tap">
    <h2>${pick('Đề gốc, lời giải và 10 đề luyện Toán 9','Original paper, worked solutions and 10 practice papers')}</h2>
    <p>${pick('Bản PDF 48 trang gồm đề Quảng Ninh được đánh máy lại, lời giải chi tiết, phân tích đề và 10 đề luyện có đáp án. Chọn số trang trong mục lục để đến từng đề hoặc lời giải.','The 48-page Vietnamese PDF includes the typeset Quảng Ninh paper, worked solutions, an exam analysis and 10 practice papers with answer keys and explanations.')}</p>
    <p><a class="btn" download href="/assets/quang-ninh-2026/toan-9-hk1-quang-ninh-tron-bo.pdf">${pick('Tải trọn bộ PDF · 48 trang A4','Download the complete PDF · 48 A4 pages')}</a></p>
    <p><small>${pick('In đề gốc ở trang 3–4 và 10 đề luyện ở trang 8–27. Đáp án nhanh của 10 đề nằm ở trang 28.','Print pages 3–4 for the original paper and 8–27 for the practice papers. The practice answer key is on page 28.')}</small></p>
    </aside></div><div class="exam-shots">${[[1086,1448],[1100,1556]].map(([w,h],i)=>{
      const path='/assets/quang-ninh-2026/trang-'+(i+1)+'.jpg';
      const label=pick('Đề Toán 9 Quảng Ninh · Trang ','Quảng Ninh Grade 9 · Page ')+(i+1);
      return '<figure><a href="'+path+'"><img width="'+w+'" height="'+h+'" src="'+path+'" alt="'+label+'"></a><figcaption><a href="'+path+'">'+label+'</a></figcaption></figure>';
    }).join('')}</div><div class="prose">
    <h2>${pick('Lời giải tham khảo của LemonMath','Worked solutions by LemonMath')}</h2>
    <aside><details><summary>${pick('Xem đáp án 12 câu trắc nghiệm','Show all 12 multiple-choice answers')}</summary>
    <p><strong>1B · 2D · 3B · 4A · 5C · 6D · 7C · 8D · 9C · 10C · 11C · 12B</strong></p>
    ${pick('<p>16 có hai căn bậc hai là −4 và 4. Căn bậc hai số học của 7 là √7. Ở câu 6, √(a²b) = |a|√b vì b ≥ 0. Câu 8 yêu cầu chọn khẳng định sai. Ta có cot C = AC/AB = 3/4 nên chọn D.</p>',
    '<p>16 has two square roots, −4 and 4. The principal square root of 7 is √7. In question 6, √(a²b) = |a|√b for b ≥ 0. Question 8 asks for the false statement. Since cot C = AC/AB = 3/4, choose D.</p>')}</details></aside>
    <aside><details><summary>${pick('Xem lời giải 6 câu tự luận','Show solutions to the six written questions')}</summary>
    ${pick(`<h3>Câu 1 · Phương trình và bất phương trình</h3>
    <p>a) Tích bằng 0 khi x − 2 = 0 hoặc 3x + 1 = 0. Vậy x = 2 hoặc x = −1/3.</p>
    <p>b) 3x + 2 ≥ 5x − 3 tương đương 2x ≤ 5, tức x ≤ 5/2.</p>
    <p>c) Có, vì 3 × (−1) + 2 × 2 = 1.</p>
    <h3>Câu 2 · Cân bằng phản ứng và tính cước taxi</h3>
    <p>a) Trong xH₂O₂ → 2H₂O + yO₂, bảo toàn hiđro cho 2x = 4. Bảo toàn oxi cho 2x = 2 + 2y. Vậy <strong>x = 2, y = 1</strong>.</p>
    <p>b) Sau 2 km đầu, An còn 200 000 − 29 000 = 171 000 đồng. Số tiền này đủ đi thêm 13 km với giá 169 000 đồng. Đi thêm 14 km sẽ tốn 182 000 đồng. Vậy An đi được tối đa <strong>15 km</strong>.</p>
    <h3>Câu 3 · Rút gọn căn thức</h3>
    <p>a) A = 5√2 + 3√2 = 8√2.</p>
    <p>b) Với x &gt; 0 và x ≠ 4, quy đồng hai phân thức trong ngoặc rồi nhân với nghịch đảo của số chia. Ta được B = [2√x/(x − 4)] × [(√x − 2)/√x] = <strong>2/(√x + 2)</strong>.</p>
    <h3>Câu 4 · Hình chiếu trên cạnh huyền</h3>
    <p>cos B = AB/BC = 6/10 = 3/5. Trong tam giác ABH vuông tại H, BH = AB × cos B = 3,6 cm.</p>
    <h3>Câu 5 · Tiếp tuyến và đường vuông góc</h3>
    <p>a) Vì OA nằm trên AB nên OA ⟂ AC. Đường thẳng AC đi qua A và vuông góc với bán kính OA nên là tiếp tuyến tại A.</p>
    <p>b) CA = CM do hai tiếp tuyến cùng xuất phát từ C. Lại có OA = OM nên C và O cùng thuộc đường trung trực của AM. Vậy OC là đường trung trực của AM.</p>
    <p>Do OD ∥ AM nên OD ⟂ OC. Lại có BD ⟂ AB. Hai tam giác vuông OAC và DBO đồng dạng vì ∠AOC = ∠BDO (các cạnh tương ứng vuông góc). Suy ra AC · BD = OA · OB.</p>
    <p>Vì AB = 2OA và BI = OB/2 nên AC · BD = AB · BI. Do đó AB/BD = AC/BI. Hai tam giác vuông BAC và DBI đồng dạng theo cạnh – góc – cạnh. Suy ra ∠ABC = ∠BDI. Vì AB ⟂ BD và C, D cùng phía đối với AB nên <strong>BC ⟂ ID</strong>.</p>
    <h3>Câu 6 · Chi phí làm khuôn cửa</h3>
    <p>Khung vuông dài 4 × 0,8 = 3,2 m. Bốn cung tròn ghép thành một đường tròn bán kính 0,4 m, dài 2 × 3,14 × 0,4 = 2,512 m. Tiền thép là (3,2 + 2,512) × 320 000 = 1 827 840 đồng. Làm tròn đến hàng nghìn được <strong>1 828 000 đồng</strong>.</p>`,
    `<p><strong>1.</strong> Set each factor to zero to obtain x = 2 or −1/3. The inequality reduces to 2x ≤ 5, so x ≤ 5/2. The pair works because 3(−1) + 2(2) = 1.</p>
    <p><strong>2.</strong> In xH₂O₂ → 2H₂O + yO₂, counting atoms gives 2x = 4 and 2x = 2 + 2y, so x = 2 and y = 1. After the first 2 km, 171,000 VND covers 13 more whole kilometres at 13,000 VND each. The maximum is 15 km.</p>
    <p><strong>3.</strong> A = 5√2 + 3√2 = 8√2. For x &gt; 0 and x ≠ 4, B = [2√x/(x − 4)] × [(√x − 2)/√x] = 2/(√x + 2).</p>
    <p><strong>4.</strong> cos B = AB/BC = 3/5, so BH = AB cos B = 3.6 cm.</p>
    <p><strong>5.</strong> AC is tangent at A because OA ⟂ AC. Since CA = CM and OA = OM, OC is the perpendicular bisector of AM. Thus OD ⟂ OC. Right triangles OAC and DBO are similar since ∠AOC = ∠BDO. Hence AC · BD = OA · OB = AB · BI. Now AB/BD = AC/BI, so triangles BAC and DBI are similar by SAS. Since ∠ABC = ∠BDI and AB ⟂ BD with C and D on the same side of AB, BC ⟂ ID.</p>
    <p><strong>6.</strong> The four arcs form a circle of radius 0.4 m. The steel costs (4 × 0.8 + 2 × 3.14 × 0.4) × 320,000 = 1,827,840 VND, or 1,828,000 VND to the nearest thousand.</p>`)}
    </details></aside>
    <h2>${pick('Bảng phân bổ kiến thức và điểm số','Topics and marks')}</h2>${table}
    <p>${pick('Phần trắc nghiệm và bốn câu tự luận đầu chiếm 8 điểm. Để hướng tới 9–10 điểm, hãy dành thời gian cho câu 5b và kiểm tra đơn vị ở câu 6.','The multiple-choice section and the first four written questions total 8 marks. Allow time for 5b and check units in question 6.')}</p>
    <p><a href="../">← News</a></p></div>`
  };
};
