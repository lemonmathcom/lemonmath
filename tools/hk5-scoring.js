'use strict';
// Each unit is half a point. Keys follow the written questions of each paper.
const weights = [
  '4442','42442','24442','4255','3445',
  '32344','4345','22345','2455','4255',
  '44332','44422','4355','43232','24442',
  '32245','4444','34453','4455','4444'
];
const rules = {
  calc: '1 Đặt và tính đúng ý a|1 Ý b|1 Ý c|1 Ý d',
  interest: '2 Tính tiền lãi|2 Tính tổng vốn và lãi',
  find: {4:'2 Tìm đúng x ở ý a|2 Tìm đúng x ở ý b',2:'1 Tìm đúng x ở ý a|1 Tìm đúng x ở ý b'},
  quick: {2:'1 Nhóm theo thừa số chung|1 Tính đúng kết quả',3:'1 Nhóm thừa số chung|1 Tính trong ngoặc|1 Tính tích'},
  stock: {3:'1 Tính lượng xuất buổi sáng|1 Tính lượng còn sau buổi sáng|1 Tính lượng cuối ngày',4:'1 Tính lượng xuất buổi sáng|1 Tính lượng còn sau buổi sáng|2 Tính lượng cuối ngày'},
  rect: {4:'1 Tính nửa chu vi|1 Tìm chiều rộng|1 Tìm chiều dài|1 Tính diện tích',5:'1 Tính nửa chu vi|2 Tìm chiều rộng|1 Tìm chiều dài|1 Tính diện tích'},
  compare:'1 So sánh đúng|1 Giải thích dựa vào thừa số nhỏ hơn 1',
  sort:'1 Quy về cùng số chữ số thập phân hoặc so sánh theo hàng|1 Xếp đúng thứ tự',
  reverse:{4:'1 Tìm tỉ lệ còn lại|2 Tìm số vở ban đầu|1 Tìm số vở đã bán',5:'1 Tìm tỉ lệ còn lại|2 Tìm số vở ban đầu|2 Tìm số vở đã bán'},
  cut:{4:'1 Tính AM|1 Tính diện tích tam giác|1 Tính diện tích hình chữ nhật|1 Tính phần còn lại',5:'1 Tính AM|2 Tính diện tích tam giác|1 Tính diện tích hình chữ nhật|1 Tính phần còn lại'},
  mental:'1 Tính tích|1 Tính thương|1 Giải thích cách dịch dấu phẩy',
  tile:'1 Tính diện tích nền|1 Đổi cạnh ra mét|1 Tính diện tích viên gạch|1 Tìm số viên',
  units:'1 Đổi sang kg|1 Đổi sang m²|1 Đổi sang km²',
  sumPct:'1 Tính tỉ lệ đã làm|1 Tính tỉ lệ còn lại',
  fish:'1 Xác định tổng số phần|1 Tính khối lượng đầu|1 Tính khối lượng đuôi|1 Tính khối lượng thân',
  check:{2:'1 Chỉ ra và sửa phép sai|1 Giải thích hai phép tính',3:'1 Chỉ ra phép sai|1 Sửa kết quả|1 Giải thích cách dịch dấu phẩy'},
  percentW:'2 Tính tỉ lệ đã dán|2 Tính tỉ lệ chưa dán',
  harvest:{3:'1 Tính diện tích|1 Tính số kg thóc|1 Đổi ra tấn',4:'1 Tính diện tích|2 Tính số kg thóc|1 Đổi ra tấn',5:'1 Tính diện tích|1 Tìm số nhóm 100 m²|2 Tính số kg thóc|1 Đổi ra tấn'},
  convert:'1 Số thập phân thứ nhất|1 Tỉ lệ thứ nhất|1 Số thập phân thứ hai|1 Tỉ lệ thứ hai',
  wage:'1 Tìm tổng số phần|2 Tính công ngày đầu|2 Tính công ngày sau',
  height:{4:'2 Tính chiều cao|2 Tính diện tích tăng thêm',5:'2 Tính chiều cao|1 Xác định đáy phần tăng thêm|2 Tính diện tích tăng thêm'},
  buy:'1 Tính đơn giá|2 Tìm số bộ tối đa|1 Tính tiền thừa',
  travel:'1 Tính chặng đầu|1 Trừ cả hai chặng|1 Tính đúng quãng đường còn lại',
  triW:'1 Đổi chiều cao ra dm|1 Lập phép tính diện tích|1 Tính đúng diện tích',
  class:{2:'1 Tìm số bạn nam|1 Tính tỉ lệ nam',4:'1 Tìm số bạn nam|1 Lập tỉ số|2 Tính tỉ lệ phần trăm'},
  expr:{3:'1 Tính trong ngoặc|1 Tính tích và thương|1 Tính tổng',4:'1 Tính trong ngoặc|1 Tính tích|1 Tính thương|1 Tính tổng'},
  pair:{5:'1 Xác định tỉ số|2 Tìm số bé|2 Tìm số lớn',2:'1 Tìm số bé theo tỉ số|1 Tìm số lớn'},
  workers:'1 Nhận ra số người gấp đôi|1 Tính thời gian mới',
  salt:'2 Tính khối lượng muối|2 Tính khối lượng dung dịch mới|1 Tính lượng nước thêm',
  trees:'2 Tính chu vi|1 Tìm số khoảng|1 Giải thích số cây bằng số khoảng|1 Kết luận số cây',
  equal:'1 Tìm cạnh hình vuông|1 Tính diện tích chung|2 Tính chiều cao tam giác',
  tank:'1 Tính dung tích|1 Tính số lít nước|1 Tìm chiều cao theo dm|1 Đổi ra mét'
};
const fmt = n => String(n/2).replace('.',',');
function scoring(i,mc,keys) {
  const scores = [...weights[i%20]].map(Number);
  if(scores.length!==keys.length || scores.reduce((a,b)=>a+b,mc)!==20) throw Error('Sai tổng điểm đề '+(i+1));
  const marks={};
  for(let j=1;j<=mc;j++) marks['mc'+j]={points:'0,5',guide:''};
  keys.forEach((key,j)=>{
    const rule=rules[key], units=scores[j];
    const parts=(typeof rule==='string'?rule:rule[units]).split('|');
    if(parts.reduce((n,s)=>n+Number(s[0]),0)!==units) throw Error('Sai điểm '+key);
    const guide=parts.map(s=>s.slice(2)+' ('+fmt(+s[0])+' đ)').join(' · ');
    marks['tl'+(j+1)]={points:fmt(units),guide};
  });
  return {marks, totals:[fmt(mc),fmt(20-mc)]};
}
module.exports=scoring;
