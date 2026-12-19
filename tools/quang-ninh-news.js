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
    body:'<div class="prose">'+pick(
      '<p>Sở GD&amp;ĐT Quảng Ninh · Toán 9 · Chương trình GDPT 2018. Thời gian làm bài không kể thời gian phát đề.</p><h2>Bảng phân bổ kiến thức và điểm số</h2>',
      '<p>Quảng Ninh Department of Education and Training · Grade 9 · 2018 curriculum. Distribution time is excluded.</p><h2>Topics and marks</h2>')+table+
    pick(`<h2>Những câu dễ mất điểm</h2>
    <h3>Trắc nghiệm 3, 4 và 6 · Khi nào cần dấu giá trị tuyệt đối?</h3>
    <p>9 có hai căn bậc hai là 3 và −3, nhưng căn bậc hai số học của 9 chỉ là 3. Ở câu 6, với b ≥ 0, ta có √(a²b) = |a|√b. Nếu bỏ dấu giá trị tuyệt đối, hãy thử thay a = −2 và b = 9. Vế trái bằng 6, còn a√b bằng −6.</p>
    <h3>Tự luận 2 · Từ hóa học đến cước taxi</h3>
    <p>Ở câu 2a, đặt xH₂O₂ → yH₂O + O₂. Bảo toàn số nguyên tử hiđro và oxi cho ta 2x = 2y và 2x = y + 2. Suy ra x = y = 2. Phương trình cân bằng là <strong>2H₂O₂ → 2H₂O + O₂</strong>.</p>
    <p>Ở câu 2b, hãy viết chi phí theo quãng đường rồi đặt điều kiện tổng cước không vượt quá số tiền có sẵn. Thay quãng đường vừa tìm được vào biểu giá để kiểm tra.</p>
    <h3>Tự luận 5b · Chứng minh BC ⟂ ID</h3>
    <p>Hãy đánh dấu các đoạn tiếp tuyến bằng nhau xuất phát từ cùng một điểm. Dùng tam giác đồng dạng để suy ra AC · BD = R². Từ đó, so sánh tỉ số các cạnh của hai tam giác vuông ABC và BDI để tìm hai góc phụ nhau.</p>
    <h3>Tự luận 6 · Tính chi phí làm khuôn cửa thép</h3>
    <p>Tách khung cửa thành các đoạn thẳng và cung tròn. Đổi các độ dài về cùng đơn vị với đơn giá thép, cộng chiều dài các phần rồi nhân với đơn giá. Chỉ làm tròn ở bước cuối.</p>
    <aside><h2>Gợi ý ôn tập</h2><p>Nếu đặt mục tiêu 7–8 điểm, hãy luyện chắc phần trắc nghiệm và bốn câu tự luận đầu. Các câu này chiếm 8 điểm. Để hướng tới 9–10 điểm, hãy dành thời gian cho câu 5b và kiểm tra lại đơn vị ở câu 6.</p></aside>`,
    `<h2>Where marks can slip away</h2>
    <h3>Multiple choice 3, 4 and 6 · Square roots</h3><p>Both 3 and −3 square to 9, but √9 is 3. For b ≥ 0, √(a²b) = |a|√b. Try a = −2 and b = 9. The radical gives 6, while a√b gives −6.</p>
    <h3>Written question 2 · Chemistry and fares</h3><p>Write xH₂O₂ → yH₂O + O₂. Counting hydrogen and oxygen atoms gives 2x = 2y and 2x = y + 2, so x = y = 2. For the taxi problem, express the fare in terms of distance, set it at or below the budget and check your distance against the tariff.</p>
    <h3>Question 5b · Proving BC ⟂ ID</h3><p>Mark equal tangent lengths from each external point. Use similar triangles to obtain AC · BD = R². Compare side ratios in right triangles ABC and BDI to find complementary angles.</p>
    <h3>Question 6 · Steel frame costs</h3><p>Separate straight segments from arcs. Convert lengths to the unit used in the price, add them and multiply by the unit price. Round only at the end.</p>
    <aside><h2>Study plan</h2><p>The multiple-choice section and the first four written questions total 8 marks. For a score of 9 or 10, allow time for 5b and check the units in question 6.</p></aside>`)+
    '<p><a href="../">← News</a></p></div>'
  };
};
