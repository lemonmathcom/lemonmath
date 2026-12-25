'use strict';

module.exports = ({ G, ri, pick, N, fr, round }) => {
  const n = (x) => '$' + N(x) + '$';
  const sum = (xs) => xs.reduce((a, b) => a + b, 0);
  const number = (dang, q, ans, expl, ds = [ans - 1, ans + 1, ans + 2], level = 'TH') =>
    ({ dang, q, ans, expl, ds, level, fixed: true });
  const choice = (dang, q, options, correct, expl, level = 'TH') => {
    const tex = (label) => '\\text{' + label + '}';
    return { dang, q, ans: tex(options[correct]), ds: options.filter((_, i) => i !== correct).map(tex), expl, level };
  };
  const svg = (label, w, h, body) =>
    '\n\n<svg role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h +
    '" viewBox="0 0 ' + w + ' ' + h + '">' + body + '</svg>';
  const line = (x1, y1, x2, y2, extra = '') =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="currentColor" stroke-width="2" ' + extra + '/>';
  const text = (x, y, value) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="currentColor" font-size="13">' + value + '</text>';
  const dot = (x, y, radius = 4, fill = 'currentColor') => '<circle cx="' + x + '" cy="' + y + '" r="' + radius + '" fill="' + fill + '"/>';
  const rect = (x, y, w, h, fill = 'none') => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
    '" fill="' + fill + '" stroke="currentColor"/>';
  const polygon = (points, fill = 'none') => '<polygon points="' + points + '" fill="' + fill + '" stroke="currentColor" stroke-width="2"/>';
  const cases = (r, len, make) => Array.from({ length: len }, (_, i) => make(i, r));
  const objects = ['ngôi sao', 'bông hoa', 'viên bi', 'quả cam', 'chiếc lá', 'que tính', 'nhãn vở', 'cây bút', 'quả bóng', 'chiếc cốc'];
  const names = ['An', 'Bình', 'Chi', 'Dũng', 'Hà', 'Lan', 'Mai', 'Nam', 'Minh', 'Vy'];
  const days = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'];
  const letters = [...'ABCDEFGH'];
  const chooseDistinct = (r, values, count) => {
    const pool = [...values];
    return cases(r, count, () => pool.splice(ri(r, 0, pool.length - 1), 1)[0]);
  };
  const list = (xs) => xs.map(n).join(', ');
  const ends = (xs, high) => high ? Math.max(...xs) : Math.min(...xs);

  function countObjects(r, low, high, byGroup) {
    const value = ri(r, low, high);
    const object = pick(r, objects);
    const p = pick(r, names);
    const arrangement = ri(r, 0, 5);
    const dots = (count, offset) => cases(r,count,(i) =>
      dot(offset+15+(i%5)*16+arrangement,17+Math.floor(i/5)*15)).join('');
    const answers = cases(r, high-low+1, (i) => low+i);
    if (byGroup) {
      const other = ri(r, 0, high - value);
      const board = rect(3,4,98,36)+rect(109,4,98,36)+dots(value,0)+dots(other,106)+text(50,57,'A')+text(157,57,'B');
      return number('Đếm số đồ vật theo nhóm', p+' dùng một chấm để ghi mỗi '+object+'. Hộp A có bao nhiêu '+object+'?'+
        svg('Hai hộp có nhãn A và B, mỗi vật được ghi bằng một chấm',213,62,board),
      value, 'Chỉ đếm các chấm trong hộp A. Có '+n(value)+' '+object+'.',answers,'NB');
    }
    return number('Đọc số lượng qua hình', p+' vẽ một chấm cho mỗi '+object+'. Có bao nhiêu '+object+'?' +
      svg('Các chấm do '+p+' vẽ',108,48,dots(value,0)),
    value, 'Đếm mỗi dấu chấm đúng một lần. Có ' + n(value) + ' ' + object + '.',
    answers,'NB');
  }

  function compareGroups(r, byNumber) {
    const a = ri(r, 0, 10), b = ri(r, 0, 10);
    const [p, q] = chooseDistinct(r, names, 2), object = pick(r, objects);
    const cmp = a === b ? 'Hai nhóm bằng nhau' : a > b ? p + ' nhiều hơn' : q + ' nhiều hơn';
    const label = byNumber ? 'So sánh số trong phạm vi 10' : 'So sánh hai nhóm đồ vật';
    const drawRow = (count,y) => cases(r,count,(i)=>dot(66+i*14,y)).join('');
    const prompt = byNumber
      ? p+' có '+n(a)+' '+object+'. '+q+' có '+n(b)+' '+object+'. Kết luận nào đúng?'
      : 'Mỗi chấm biểu thị một '+object+'. Ai có nhiều hơn, hay hai nhóm bằng nhau?'+
        svg('Sơ đồ ghi số đồ vật của hai bạn',215,61,text(29,20,p)+text(29,48,q)+drawRow(a,16)+drawRow(b,44));
    return choice(label,prompt,[p+' nhiều hơn',q+' nhiều hơn','Hai nhóm bằng nhau','Chưa đủ dữ kiện'],
      a === b ? 2 : a > b ? 0 : 1,
      'So sánh ' + n(a) + ' với ' + n(b) + '. ' + cmp + '.');
  }

  function numberBond(r, missing) {
    const whole = ri(r, 3, 10), a = ri(r, 1, whole - 1), b = whole - a;
    const object = pick(r, objects), p = pick(r, names);
    if (missing) return number('Tìm phần còn thiếu', p + ' có ' + n(whole) + ' ' + object + ' chia vào hai hộp. Hộp đầu có ' +
      n(a) + '. Hộp sau có bao nhiêu?', b, 'Lấy số cả hai hộp bớt đi số ở hộp đầu: $' + whole + '-' + a + '=' + b + '$.');
    return number('Gộp hai phần', p + ' đặt ' + n(a) + ' ' + object + ' vào ô trái và ' + n(b) + ' vào ô phải. Cả hai ô có bao nhiêu?',
      whole, 'Gộp hai phần bằng phép cộng $' + a + '+' + b + '=' + whole + '$.');
  }

  const flatShapes = ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'];
  const solidShapes = ['Khối lập phương', 'Khối hộp chữ nhật', 'Khối trụ', 'Khối cầu'];
  function shapePicture(kind, w, h) {
    const cuboid = (width, height) => rect(5, 15, width, height) + polygon('5,15 17,5 ' +
      (17 + width) + ',5 ' + (5 + width) + ',15') + polygon((5 + width) + ',15 ' + (17 + width) + ',5 ' +
      (17 + width) + ',' + (5 + height) + ' ' + (5 + width) + ',' + (15 + height));
    return [
      rect(5, 5, h, h),
      '<circle cx="30" cy="29" r="' + Math.floor(h / 2) + '" fill="none" stroke="currentColor" stroke-width="2"/>',
      polygon('5,' + (h + 5) + ' ' + w + ',' + (h + 5) + ' ' + Math.floor(w / 2) + ',5'),
      rect(5, 5, w, h),
      cuboid(h, h), cuboid(w, h),
      '<ellipse cx="28" cy="10" rx="' + Math.floor(h / 2) + '" ry="6" fill="none" stroke="currentColor"/>' +
      line(28 - Math.floor(h / 2), 10, 28 - Math.floor(h / 2), 10 + h) +
      line(28 + Math.floor(h / 2), 10, 28 + Math.floor(h / 2), 10 + h) +
      '<path d="M' + (28 - Math.floor(h / 2)) + ' ' + (10 + h) + ' a' + Math.floor(h / 2) + ' 6 0 0 0 ' +
      (2 * Math.floor(h / 2)) + ' 0" fill="none" stroke="currentColor"/>',
      '<circle cx="28" cy="28" r="' + Math.floor(h / 2) + '" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<ellipse cx="28" cy="28" rx="' + Math.floor(h / 2) + '" ry="6" fill="none" stroke="currentColor" stroke-dasharray="3 2"/>'
    ][kind];
  }

  function shapeSet(r, kind, count) {
    const pool = kind === 'flat' ? [0, 1, 2, 3] : kind === 'g1-solid' ? [4, 5] : kind === 'g2-solid' ? [6, 7] : [0, 2, 3];
    const target = pick(r, pool);
    const kinds = count ? cases(r, 5, () => pick(r, pool)) : chooseDistinct(r, pool, pool.length);
    const isMatch = (shape) => shape===target || (kind==='g3-flat' && target===3 && shape===0);
    const marked = kinds.indexOf(target);
    if (!count && marked < 0) return null;
    const art = kinds.map((shape, i) => {
      const height = ri(r, 19, 32), width = height + ri(r, 9, 17);
      return '<g transform="translate(' + (i * 58) + ' 1)">' + shapePicture(shape, width, height) +
        text(27, 65, letters[i]) + '</g>';
    }).join('');
    let label = (target<4?flatShapes[target]:solidShapes[target-4]).toLocaleLowerCase('vi');
    if (target===5) label = 'khối hộp chữ nhật có một mặt không vuông';
    if (target===3 && kind==='flat') label = 'hình chữ nhật có hai cạnh kề không bằng nhau';
    const illustration = svg('Các hình mang chữ cái bên dưới', kinds.length * 58, 72, art);
    if (count) {
      const matching = kinds.flatMap((shape, i) => isMatch(shape) ? [letters[i]] : []);
      const includeSquare = kind==='g3-flat' && target===3 ? ' Tính cả hình vuông là hình chữ nhật đặc biệt.' : '';
      return number('Đếm hình cùng loại', 'Có bao nhiêu '+label+' trong dãy hình?'+includeSquare+illustration, matching.length,
        matching.length ? 'Các hình cần đếm mang chữ ' + matching.join(', ') + '.' : 'Không có hình nào thuộc loại cần tìm.',
        [0, 1, 2, 3, 4, 5], 'NB');
    }
    if (pool.length < 4) return number('Xác định vị trí hình', 'Đếm từ trái sang phải, ' + label +
      ' ở vị trí thứ mấy?' + illustration, marked + 1, label + ' ở vị trí số ' + (marked + 1) + '.', [1, 2, 3, 4], 'NB');
    return choice('Nhận dạng hình qua hình vẽ', 'Chữ nào nằm dưới ' + label + '?' + illustration,
      kinds.map((_, i) => letters[i]), marked, 'Hình ở vị trí ' + letters[marked] + ' là ' + label + '.', 'NB');
  }

  function position(r, vertical) {
    const [a,b,c,d] = chooseDistinct(r, names, 4);
    const spots = [a,b,c,d];
    const from = ri(r, 0, 3);
    const to = vertical ? from ^ 2 : from ^ 1;
    const relation = vertical ? (from < 2 ? 'ngay dưới' : 'ngay trên') : (from % 2 === 0 ? 'ngay bên phải' : 'ngay bên trái');
    const board = spots.map((p,i) => rect(3 + (i%2)*61, 3 + Math.floor(i/2)*29, 58, 25) +
      text(32 + (i%2)*61, 20 + Math.floor(i/2)*29, p)).join('');
    return choice('Đọc vị trí tương đối', 'Nhìn sơ đồ. Tên nào ở ' + relation + ' ' + spots[from] + '?' +
      svg('Sơ đồ gồm hai hàng và hai cột tên', 128, 63, board), spots, to,
    spots[to] + ' ở ' + relation + ' ' + spots[from] + ' trên sơ đồ.');
  }

  function place(r, digits, form) {
    const min = digits === 2 ? 10 : 100;
    const value = ri(r, min, min * 10 - 1);
    const units = value % 10, tens = Math.floor(value / 10) % 10, hundreds = Math.floor(value / 100);
    if (form === 'compose') {
      const parts = (digits === 3 ? hundreds + ' trăm, ' : '') + tens + ' chục và ' + units + ' đơn vị';
      return number('Ghép số theo hàng', 'Số gồm ' + parts + ' là số nào?', value,
        'Ghép các chữ số theo đúng vị trí được ' + n(value) + '.', [value + 1, value - 1, value + 10, tens + units * 10]);
    }
    const placeIndex = ri(r, 0, digits - 1), valueAt = Math.floor(value / 10**placeIndex) % 10;
    const label = ['đơn vị', 'chục', 'trăm'][placeIndex];
    return number('Đọc chữ số theo hàng', 'Trong số ' + n(value) + ', chữ số hàng ' + label + ' là chữ số nào?',
      valueAt, 'Đọc từ phải sang trái theo các hàng. Chữ số hàng ' + label + ' là ' + n(valueAt) + '.',
      [units, tens, hundreds, valueAt + 1, valueAt - 1], 'NB');
  }

  function comparison(r, step, high, largest, low = step) {
    const choices = chooseDistinct(r, cases(r, Math.floor((high-low)/step)+1, (i) => low+i*step), 4);
    const answer = ends(choices, largest);
    const word = largest ? 'lớn nhất' : 'bé nhất';
    return number('So sánh và sắp xếp số', 'Trong các số ' + list(choices) + ', số nào ' + word + '?',
      answer, 'Xếp từ bé đến lớn được ' + list([...choices].sort((a,b) => a-b)) + '. Số ' + word + ' là ' + n(answer) + '.',
      choices);
  }

  function numberLine(r, high, hundredGrid) {
    const step = hundredGrid ? pick(r,[1,10]) : pick(r,[1,2,5,10]);
    const start = hundredGrid
      ? step === 1 ? ri(r,0,9)*10 + ri(r,1,6) : ri(r,1,50)
      : ri(r,0,high - 4 * step);
    const missing = ri(r,1,3), value = start + missing*step;
    const values = cases(r, 5, (i) => start + i * step);
    const title = hundredGrid
      ? 'Một ' + (step === 1 ? 'hàng' : 'cột') + ' của bảng số từ 1 đến 100 có các ô dưới đây'
      : 'Các vạch trên tia số được chia đều như hình';
    // "như hình" needs the picture itself (12/2026: a question that names a figure it does not show is dropped
    // from the bank, tools/figure-rules.js): five evenly spaced ticks, the missing one marked "?".
    const ray = hundredGrid ? '' : svg('Tia số có năm vạch chia đều, một vạch ghi dấu hỏi', 316, 58,
      line(8, 22, 300, 22) + '<polygon points="308,22 298,17 298,27" fill="currentColor"/>' +
      values.map((v, i) => line(34 + i * 62, 14, 34 + i * 62, 30) +
        text(34 + i * 62, 50, i === missing ? '?' : N(v))).join(''));
    return number('Điền số vào vị trí còn trống', title + '. Điền số vào dấu hỏi ' +
      values.map((v,i) => i === missing ? '$?$' : n(v)).join(' – ') + '.' + ray,
    value, 'Mỗi bước hơn bước trước ' + n(step) + '. Số ở dấu hỏi là ' + n(value) + '.', values);
  }

  function length(r, measure) {
    const a = ri(r,1,9), b = ri(r,1,9);
    const gap = Math.abs(a-b);
    const x = ri(r,0,4);
    if (measure) return number('Đọc số đo trên thước', 'Một ' + pick(r,objects) + ' nằm từ vạch ' + n(x) +
      ' đến vạch ' + n(x+a) + ' trên thước xăng-ti-mét. Vật dài bao nhiêu xăng-ti-mét?',
    a, 'Độ dài bằng số vạch cuối trừ số vạch đầu, $' + (x+a) + '-' + x + '=' + a + '$ cm.');
    return number('So sánh độ dài', 'Hai que tính dài ' + n(a) + ' cm và ' + n(b) + ' cm. Hai độ dài chênh nhau bao nhiêu xăng-ti-mét?',
      gap, 'Lấy số đo lớn trừ số đo nhỏ, $' + Math.max(a,b) + '-' + Math.min(a,b) + '=' + gap + '$ cm.', [a,b,a+b]);
  }

  function clockDrawing(hour, minute) {
    const hand = (turn, radius, extra) => {
      const a = turn * 2 * Math.PI;
      return line(59, 59, round(59 + radius*Math.sin(a), 2), round(59-radius*Math.cos(a), 2), extra);
    };
    const labels = cases(null, 12, (i) => {
      const a = (i+1)*Math.PI/6;
      return text(round(59+43*Math.sin(a), 2), round(63-43*Math.cos(a), 2), i+1);
    });
    return svg('Mặt đồng hồ có hai kim', 118, 118,
      '<circle cx="59" cy="59" r="56" fill="none" stroke="currentColor"/>' + labels.join('') +
      hand((hour%12+minute/60)/12,26,'stroke-linecap="round"') + hand(minute/60,37,'') + dot(59,59,3));
  }

  function clock(r, fullHours, askHour) {
    const hour = ri(r,1,12), minute = fullHours ? 0 : ri(r,0,11)*5;
    if (askHour) return number('Đọc giờ trên mặt đồng hồ',
      pick(r,names) + ' nhìn đồng hồ trong giờ ' + pick(r,['chơi','đọc sách','vẽ','nghỉ','sinh hoạt','tập thể dục','học Toán','tự học','đọc truyện']) +
      '. Đồng hồ chỉ ' + (fullHours ? 'mấy giờ' : 'mấy giờ nếu chỉ ghi phần giờ') + '?' + clockDrawing(hour,minute),
    hour, 'Kim ngắn ' + (minute ? 'đã qua vạch ' : 'chỉ vào số ') + hour + '. Phần giờ là ' + hour + '.',
    [hour%12+1,(hour+10)%12+1,(hour+1)%12+1], 'NB');
    return number('Đọc phút trên mặt đồng hồ', 'Khi đồng hồ chỉ qua ' + n(hour) +
      ' giờ, kim dài cho biết đã qua thêm bao nhiêu phút?' + clockDrawing(hour,minute),
    minute, 'Kim dài đi qua ' + n(minute/5) + ' khoảng, mỗi khoảng 5 phút.', [minute-5, minute+5, minute/5, 60-minute]);
  }

  function calendar(r, grade) {
    const day = ri(r,0,6), date = ri(r,6,24);
    const offset = grade === 1 ? pick(r,[-1,1]) : ri(r,1,5);
    const calculated = (day + offset + 7)%7;
    const options = [days[calculated], days[(calculated+1)%7], days[(calculated+2)%7], days[(calculated+6)%7]];
    const given = 'Tờ lịch ghi ngày ' + date + ' là ' + days[day] + '. ';
    return choice('Đọc thứ trên lịch', given + 'Ngày ' + (date+offset) + ' là thứ mấy?', options, 0,
      'Tiến hoặc lùi ' + Math.abs(offset) + ' ngày trên lịch, ta được ' + days[calculated] + '.');
  }

  function kilogram(r, inverse) {
    const a = ri(r,2,28), b = ri(r,1,20), p = pick(r,names);
    if (inverse) return number('Tìm khối lượng từ kết quả cân', 'Cân cả bao và gạo được ' + n(a+b) + ' kg. Bao rỗng nặng ' +
      n(b) + ' kg. Gạo nặng bao nhiêu ki-lô-gam?', a, 'Bỏ khối lượng bao, ta còn $' + (a+b) + '-' + b + '=' + a + '$ kg.');
    return number('Cộng số đo ki-lô-gam', p + ' cân hai túi lần lượt nặng ' + n(a) + ' kg và ' + n(b) +
      ' kg. Hai túi nặng tổng cộng bao nhiêu ki-lô-gam?', a+b, 'Cộng hai số đo cùng đơn vị: $' + a + '+' + b + '=' + (a+b) + '$ kg.');
  }

  function linesAndPoints(r, askPoint) {
    const [a,b,c,d] = chooseDistinct(r,letters,4);
    const y = ri(r,14,32);
    const picture = line(7,y,109,y) + '<path d="M9 61 Q65 27 111 65" fill="none" stroke="currentColor" stroke-width="2"/>' +
      dot(26,y)+text(26,y-6,a)+dot(81,y)+text(81,y-6,b)+dot(9,61)+text(10,78,c)+dot(111,65)+text(111,81,d);
    if (askPoint) return choice('Điểm thuộc đường', 'Điểm nào nằm trên đường thẳng đi qua ' + a + '?' +
      svg('Một đường thẳng và một đường cong với bốn điểm đã đặt tên', 125, 87, picture),
    [b,c,d,'Không có điểm nào'], 0, 'Đường thẳng đi qua hai điểm ' + a + ' và ' + b + '.');
    return choice('Phân biệt đường thẳng và đường cong', 'Hai điểm nào cùng nằm trên đường cong?' +
      svg('Một đường thẳng và một đường cong với bốn điểm đã đặt tên', 125, 87, picture),
    [c+' và '+d,a+' và '+b,a+' và '+c,b+' và '+d], 0, c + ' và ' + d + ' cùng nằm trên đường cong.');
  }

  function brokenLine(r, inverse) {
    const [a,b,c,d] = chooseDistinct(r,letters,4), lens = cases(r,3,() => ri(r,2,16));
    const total = sum(lens);
    const given = 'Đường gấp khúc ' + a+b+c+d + ' có ' + a+b + ' dài ' + n(lens[0]) + ' cm, ' + b+c + ' dài ' + n(lens[1]) + ' cm. ';
    return inverse ? number('Tìm độ dài đoạn còn thiếu', given + 'Cả đường dài ' + n(total) + ' cm. Đoạn ' + c+d + ' dài bao nhiêu xăng-ti-mét?',
      lens[2], 'Trừ độ dài hai đoạn đã biết: $' + total + '-' + lens[0] + '-' + lens[1] + '=' + lens[2] + '$ cm.')
      : number('Tính độ dài đường gấp khúc', given + 'Đoạn ' + c+d + ' dài ' + n(lens[2]) +
      ' cm. Đường gấp khúc dài bao nhiêu xăng-ti-mét?', total, 'Cộng từng đoạn: $' + lens.join('+') + '=' + total + '$ cm.');
  }

  function roundTensHundreds(r, byHundred) {
    const unit = byHundred ? 100 : 10, scale = 1000/unit;
    const shift = ri(r,1,3);
    const start = ri(r,1,scale-shift-1), value=start*unit;
    return number('Đếm theo chục hoặc trăm', 'Dãy sau tăng đều theo từng bước ' + n(unit) + ': ' +
      list(cases(r,shift, (i)=>value+i*unit)) + ', $?$ , ' + n(value + (shift+1)*unit) + '. Điền số còn thiếu.',
    value+shift*unit, 'Cộng thêm ' + n(unit) + ' vào số ngay trước dấu hỏi.');
  }

  function frequency(r, mode) {
    const things = chooseDistinct(r,objects,3), fs = chooseDistinct(r,[1,2,3,4,5,6,7,8],3);
    const p = pick(r,names), at = ri(r,0,2), questionType = ri(r,0,2);
    const string = things.map((o,i) => o + ' ' + n(fs[i])).join(', ');
    const picture = fs.map((f,i) => text(55,18+22*i,things[i]) + cases(r,f,(j)=>dot(104+15*j,14+22*i,4)).join('')).join('');
    const bars = fs.map((f,i) => rect(35+i*82,105-f*10,24,f*10,'#0e7490') + text(48+i*82,125,things[i])).join('') +
      cases(r,9,(i)=>text(13,109-10*i,i)+line(22,105-10*i,28,105-10*i)).join('') + line(28,25,28,105) + line(28,105,247,105);
    const headline = mode==='picture' ? 'Mỗi chấm biểu thị một đồ vật.' : mode==='bar' ?
      'Biểu đồ cột cho biết số đồ vật.' : mode==='event' ? 'Sổ theo dõi ghi số lần xuất hiện của ba kết quả ' + string + '.' :
        'Bảng ghi số đồ vật theo từng nhóm ' + string + '.';
    const suffix = mode==='picture' ? svg('Biểu đồ tranh có ba hàng kí hiệu',230,69,picture)
      : mode==='bar' ? svg('Biểu đồ cột có ba nhóm, vạch chia từng đơn vị',265,132,bars) : '';
    const q = questionType===0 ? ' Có bao nhiêu ' + things[at] + '?' : questionType===1 ?
      ' Hai loại ' + things[at] + ' và ' + things[(at+1)%3] + ' cộng lại có bao nhiêu?' : ' Tổng số ghi nhận là bao nhiêu?';
    const answer = questionType===0 ? fs[at] : questionType===1 ? fs[at]+fs[(at+1)%3] : sum(fs);
    const expl = questionType===0 ? 'Đọc nhóm ' + things[at] + ' được ' + n(fs[at]) + '.' :
      'Cộng các số của ' + (questionType===1 ? 'hai nhóm được hỏi' : 'ba nhóm') + ' được ' + n(answer) + '.';
    return number(mode==='event' ? 'Đếm số lần xuất hiện' : 'Đọc và tổng hợp dữ liệu',
      p + ' tổng hợp kết quả. ' + headline + q + suffix, answer, expl, [...fs,sum(fs)]);
  }

  function chance(r, listOutcomes) {
    const [a,b,c] = chooseDistinct(r,['đỏ','xanh','vàng','trắng','tím','cam','hồng'],3);
    const x = ri(r,1,7), y = ri(r,1,7), variant = ri(r,0,2);
    const bag = 'Trong túi chỉ có ' + n(x) + ' viên bi màu ' + a + ' và ' + n(y) + ' viên bi màu ' + b + '. Lấy một viên.';
    if (listOutcomes) return choice('Liệt kê khả năng của phép thử', bag + ' Cặp nào liệt kê đúng các màu có thể lấy được?',
      [a+' và '+b,a+' và '+c,b+' và '+c,'Chỉ màu '+c],0,'Túi chỉ chứa bi màu ' + a + ' và ' + b + '.');
    const event = ['bi có màu ' + a + ' hoặc ' + b, 'bi có màu ' + a, 'bi có màu ' + c][variant];
    const answers = ['Chắc chắn', 'Có thể nhưng không chắc chắn', 'Không thể', 'Cần lấy hai viên'];
    return choice('Xác định khả năng xảy ra', bag + ' Việc lấy được ' + event + ' thuộc trường hợp nào?', answers, variant,
      'Đối chiếu các màu có trong túi. Kết quả là ' + answers[variant].toLocaleLowerCase('vi') + '.');
  }

  function midpoint(r, inverse) {
    const [a,b,c] = chooseDistinct(r,letters,3), d=ri(r,2,45);
    return inverse ? number('Tính nửa đoạn qua trung điểm','Điểm '+b+' là trung điểm đoạn '+a+c+' dài '+n(d*2)+' cm. '+a+b+' dài bao nhiêu xăng-ti-mét?',
      d, 'Hai đoạn bằng nhau, mỗi đoạn dài $'+(d*2)+':2='+d+'$ cm.')
      : number('Tính đoạn thẳng qua trung điểm','Điểm '+b+' là trung điểm đoạn '+a+c+'. Đoạn '+a+b+' dài '+n(d)+' cm. Đoạn '+a+c+' dài bao nhiêu xăng-ti-mét?',
      d*2,'Từ trung điểm đến hai đầu đoạn có cùng độ dài, $'+d+'+'+d+'='+(d*2)+'$ cm.');
  }

  function radius(r, inverse) {
    const [a,b,c] = chooseDistinct(r,letters,3), len=ri(r,2,30);
    const given = 'Trên đường tròn tâm '+a+', hai điểm '+b+', '+c+' nằm ở hai đầu đường kính. ';
    return inverse ? number('Tính bán kính từ đường kính', given + b+c+' dài '+n(len*2)+' cm. '+a+b+' dài bao nhiêu xăng-ti-mét?',
      len,'Bán kính bằng nửa đường kính, bằng '+n(len)+' cm.')
      : number('Tính đường kính từ bán kính', given + a+b+' dài '+n(len)+' cm. '+b+c+' dài bao nhiêu xăng-ti-mét?',
      len*2,'Đường kính đi qua tâm và gồm hai bán kính, dài '+n(len*2)+' cm.');
  }

  function anglePicture(r, grade, classify) {
    const target = grade===3 ? 90 : pick(r,classify
      ? [20,30,45,55,65,75,80,90,100,110,130,150,160]
      : [20,25,30,35,40,45,50,55,60,65,70,110,115,120,125,130,135,140,145,150,155,160]);
    const [a,b,c] = chooseDistinct(r,letters,3), base=ri(r,0,3)*90;
    const endpoint = (angle) => [round(65+35*Math.cos(angle*Math.PI/180),2), round(54-35*Math.sin(angle*Math.PI/180),2)];
    const one=endpoint(base), two=endpoint(base+target);
    const picture = line(65,54,...one)+line(65,54,...two)+text(...endpoint(base).map((x,i)=>i===0? x+1:x-5),a)+
      text(...endpoint(base+target).map((x,i)=>i===0?x+3:x-5),c)+text(67,67,b);
    const drawn = svg('Hai tia có chung gốc '+b,130,110,picture);
    if (grade===3) return classify
      ? choice('Nhận biết đỉnh góc vuông','Dùng êke kiểm tra góc. Góc vuông trong hình có đỉnh nào?'+drawn,
        [a,b,c,'Không có đỉnh'],1,'Hai cạnh vuông góc gặp nhau tại '+b+'.')
      : choice('Nhận biết hai cạnh góc vuông','Hai tia nào tạo nên góc vuông trong hình?'+drawn,
        [b+a+' và '+b+c,a+b+' và '+a+c,c+b+' và '+c+a,a+c+' và '+c+a],0,
        'Hai tia cùng xuất phát từ đỉnh '+b+' và vuông góc với nhau.');
    const kind = target<90?0:target===90?1:2;
    if (classify) return choice('Phân loại góc từ số đo', 'Góc '+a+b+c+' đo được '+n(target)+' độ. Đây là loại góc nào?' + drawn,
      ['Góc nhọn','Góc vuông','Góc tù','Góc bẹt'],kind,'So sánh '+n(target)+' độ với 90 độ và 180 độ.');
    const other=180-target;
    return number('Chọn thang trên thước đo góc','Khi đo góc '+a+b+c+', thước hiện hai số '+n(target)+' và '+n(other)+
      '. Dựa vào hình, góc đang đo có số đo bao nhiêu độ?' + drawn,target,
    'Đặt đúng tia gốc và đọc thang chứa mốc 0 của tia đó. Số đo là '+n(target)+' độ.',[other,90,180,target+5]);
  }

  function solidParts(r, face) {
    const cube = r() < 0.5, type = cube ? 'khối lập phương' : 'khối hộp chữ nhật', part = pick(r,['mặt','cạnh','đỉnh']);
    const ans = { mặt:6, cạnh:12, đỉnh:8 }[part];
    const h=ri(r,16,30), w=h+ri(r,7,17), context=pick(r,names);
    if (!face) return number('Đếm mặt, cạnh và đỉnh', context+' quan sát '+type+'. Hình này có bao nhiêu '+part+'?'+
      svg('Hình biểu diễn một '+type,77,66,shapePicture(cube ? 4 : 5,w,h)),ans,
    'Cả khối lập phương và khối hộp chữ nhật đều có 6 mặt, 12 cạnh, 8 đỉnh.',[4,6,8,12]);
    const [a,b,c,d] = chooseDistinct(r,letters,4);
    return choice('Chỉ ra cạnh của khối', context+' thấy mặt trước của '+type+' ghi theo thứ tự '+a+b+c+d+
      '. Cạnh nào nằm đối diện cạnh '+a+b+' trên mặt đó?',
    [a+b,b+c,c+d,d+a],2,'Trên mặt trước, cạnh '+c+d+' là cạnh đối diện cạnh '+a+b+'.');
  }

  function associative(r, multiply, reorder) {
    const base = multiply ? pick(r,[10,20,50,100]) : pick(r,[100,200,300,500,1000]);
    const a = multiply ? pick(r,[2,4,5,10]) : ri(r,15,base-1);
    const b = multiply ? base/a : base-a;
    if (!Number.isInteger(b)) return null;
    const c=ri(r,multiply ? 2 : 13,multiply ? 19 : 240), op=multiply?'\\times':'+', result=multiply?base*c:base+c;
    const expr = reorder ? [a,c,b] : [b,a,c];
    return number(multiply?'Nhóm thừa số thuận tiện':'Nhóm số hạng thuận tiện','Tính nhanh $'+expr.map(N).join(op)+'$.',result,
      'Dùng tính chất giao hoán, kết hợp để nhóm $'+a+op+b+'='+base+'$, sau đó tính $'+base+op+c+'='+result+'$.');
  }

  function parallelPerpendicular(r, parallel) {
    const [a,b,c,d]=chooseDistinct(r,letters,4), w=ri(r,34,59), h=ri(r,28,53);
    const image=rect(19,15,w,h)+text(12,13,a)+text(w+25,13,b)+text(w+25,h+24,c)+text(12,h+24,d);
    const answers=[a+b,b+c,c+d,d+a];
    let question = 'Cạnh nào song song với cạnh '+a+b+'?';
    if (!parallel) question = 'Cạnh nào vừa vuông góc với '+a+b+' vừa đi qua '+b+'?';
    return choice(parallel?'Nhận biết hai cạnh song song':'Nhận biết hai cạnh vuông góc',question+
      svg('Hình chữ nhật có ghi tên các đỉnh',110,85,image),
    answers,parallel?2:1,parallel?'Hai cạnh đối diện của hình chữ nhật song song.':'Hai cạnh kề nhau ở '+b+' tạo góc vuông.');
  }

  function specialQuad(r, count) {
    const labels=['Hình bình hành','Hình thoi','Hình thang','Hình tam giác'];
    const short=ri(r,17,31), height=ri(r,18,28), tilt=ri(r,8,15);
    const kinds = count ? cases(r,4,()=>ri(r,0,3)) : chooseDistinct(r,[0,1,2,3],4);
    const target = count ? ri(r,0,1) : 1;
    const art = kinds.map((k,i) => {
      const shapes=['3,43 '+(3+short*1.45)+',43 '+(3+short*1.45+tilt)+','+(43-height)+' '+(3+tilt)+','+(43-height),
        '27,8 '+(27+short*0.78)+',28 27,48 '+(27-short*0.78)+',28',
        '3,43 55,43 42,12 15,12','4,43 48,43 26,12'];
      return '<g transform="translate('+(i*62)+' 0)">'+polygon(shapes[k])+text(27,66,letters[i])+'</g>';
    }).join('');
    const diagram = svg('Bốn hình được đánh chữ A đến D',250,72,art);
    if (!count) return choice('Nhận ra hình thoi','Hình nào là hình thoi?' + diagram, letters.slice(0,4), kinds.indexOf(target),
      'Hình '+letters[kinds.indexOf(target)]+' có bốn cạnh bằng nhau.');
    // A rhombus is also a parallelogram.
    const matched = kinds.flatMap((k,i)=> (k===target || (target===0 && k===1)) ? [letters[i]] : []);
    return number('Phân loại tứ giác theo tính chất','Có bao nhiêu '+labels[target].toLocaleLowerCase('vi')+' trong dãy?' + diagram,
      matched.length,matched.length?'Các hình đạt điều kiện là '+matched.join(', ')+'.':'Không có hình nào đạt điều kiện.',[0,1,2,3,4]);
  }

  function baseTen(r, divide) {
    const p = pick(r,[10,100,1000]), a = ri(r,11,850);
    return number(divide?'Chia cho 10, 100, 1 000':'Nhân với 10, 100, 1 000',
      'Tính $'+N(divide?a*p:a)+(divide?':':'\\times')+N(p)+'$.',divide?a:a*p,
    (divide?'Bỏ':'Viết thêm')+' '+Math.round(Math.log10(p))+' chữ số 0 ở bên phải để thực hiện phép tính trong trường hợp này.');
  }

  function fraction(r, mode, inverse) {
    const d=ri(r,3,12), top=ri(r,1,d-1), factor=ri(r,2,9);
    if (mode==='division') {
      const people=pick(r,names), context=pick(r,['bánh','tờ giấy','thanh sô-cô-la','quả dưa','dải ruy băng']);
      const part=fr(top,d), options=[fr(d,top),fr(top,d+1),fr(top+1,d)];
      return { dang:'Ghi thương của phép chia dưới dạng phân số', q:(inverse ?
        'Viết thương của phép chia $'+top+':'+d+'$ dưới dạng phân số.' :
        people+' chia đều '+n(top)+' '+context+' cho '+n(d)+' bạn. Mỗi bạn được bao nhiêu phần của một '+context+'?'),
      ans:part, ds:options, level:'TH', expl:'Thương của $'+top+':'+d+'$ được viết là $'+part+'$.' };
    }
    if (mode==='equivalent') {
      const answer=inverse?d*factor:top*factor;
      const relation=inverse?fr(top,d)+'='+fr(top*factor,'\\square'):fr(top,d)+'='+fr('\\square',d*factor);
      return number('Tìm số còn thiếu trong phân số bằng nhau','Điền số thích hợp: $'+relation+'$.',answer,
        'Nhân cả tử và mẫu với '+n(factor)+', được $'+fr(top*factor,d*factor)+'$.',[top,d,factor,answer+1]);
    }
    const shaded=cases(r,d,(i)=>rect(3+17*i,7,16,18,i<top?'#0e7490':'none')).join('');
    const shown=svg('Hình chữ nhật chia thành các phần bằng nhau, một số phần được tô',d*17+6,31,shaded);
    return inverse ? number('Đọc mẫu số từ mô hình','Mẫu số của phân số chỉ phần đã tô là bao nhiêu?' + shown,d,
      'Hình được chia thành '+n(d)+' phần bằng nhau nên mẫu số là '+n(d)+'.',[top,d-top,d+1,d+2])
      : number('Đọc tử số từ mô hình','Tử số của phân số chỉ phần đã tô là bao nhiêu?' + shown,top,
      'Có '+n(top)+' phần được tô nên tử số là '+n(top)+'.',[d,d-top,top+1,top-1]);
  }

  function decimalMeasure(r, area) {
    const whole=ri(r,1,35), remainder=ri(r,1,99), ans=whole+remainder/100;
    const [upper,lower]=area?['m²','dm²']:['m','cm'];
    return number('Viết số đo dưới dạng số thập phân','Viết '+n(whole)+' '+upper+' '+n(remainder)+' '+lower+' thành số đo theo '+upper+'.',
      ans,'Mỗi '+lower+' bằng một phần trăm '+upper+'. Đáp số là '+n(ans)+' '+upper+'.',[whole+remainder/10,whole+remainder/1000,remainder/100]);
  }

  function timeScale(r, inverse) {
    const times=ri(r,2,9), hours=ri(r,0,3), minutes=ri(r,5,59), duration=hours*60+minutes, total=duration*times;
    return inverse ? number('Chia đều thời lượng','Dành '+n(total)+' phút cho '+n(times)+' lượt bằng nhau. Mỗi lượt dài bao nhiêu phút?',
      duration,'Chia tổng cho số lượt: $'+total+':'+times+'='+duration+'$ phút.')
      : number('Nhân số đo thời gian','Một lượt dài '+n(hours)+' giờ '+n(minutes)+' phút. '+n(times)+' lượt như vậy dài bao nhiêu phút?',
      total,'Đổi mỗi lượt thành '+n(duration)+' phút, rồi tính $'+duration+'\\times'+times+'='+total+'$.');
  }

  function nets(r, inverse) {
    const a=ri(r,2,17), b=ri(r,2,17), c=ri(r,2,17);
    const isCube=inverse, x=isCube?a:b, y=isCube?a:c;
    const scale=3, w=a*scale, h=x*scale, d=y*scale;
    const geometry=rect(4,d+4,d,h)+rect(d+4,d+4,w,h)+rect(d+w+4,d+4,d,h)+rect(2*d+w+4,d+4,w,h)+
      rect(d+4,4,w,d)+rect(d+4,d+h+4,w,d);
    const figure=svg('Hình khai triển gồm bốn mặt bên và hai đáy',2*(w+d)+8,h+2*d+8,geometry);
    if (inverse) return number('Tính diện tích các mặt từ hình khai triển', 'Gấp hình khai triển này thành khối lập phương cạnh '+
      n(a)+' cm. Tổng diện tích sáu mặt là bao nhiêu xăng-ti-mét vuông?' + figure,6*a*a,'Sáu mặt vuông có tổng diện tích '+n(6*a*a)+' cm².');
    return number('Đọc cặp mặt bằng nhau từ hình khai triển','Một mặt của hình khai triển hình hộp chữ nhật có hai cạnh '+
      n(a)+' cm và '+n(x)+' cm. Hai mặt đối diện cùng kích thước đó có tổng diện tích bao nhiêu xăng-ti-mét vuông?' + figure,
    2*a*x,'Hai mặt đối diện bằng nhau, tổng diện tích $2\\times'+a+'\\times'+x+'='+(2*a*x)+'$ cm².');
  }

  function pie(r, inverse) {
    const share=ri(r,2,16)*5,total=ri(r,3,20)*20,value=total*share/100;
    const angle=share*Math.PI*2/100,x=round(58+42*Math.sin(angle),2),y=round(56-42*Math.cos(angle),2);
    const sector='<path d="M58 56 L58 14 A42 42 0 '+(share>50?1:0)+' 1 '+x+' '+y+
      ' Z" fill="#0e7490" stroke="currentColor"/>';
    const diagram=svg('Biểu đồ quạt tròn có một phần được tô',126,113,
      '<circle cx="58" cy="56" r="42" fill="none" stroke="currentColor"/>'+sector+text(65,107,share+'%'));
    if (inverse) return number('Tìm tổng từ phần trăm trên biểu đồ','Phần tô trên biểu đồ chiếm '+n(share)+' phần trăm và ứng với '+
      n(value)+' sản phẩm. Hỏi tất cả có bao nhiêu sản phẩm?'+diagram,total,'Lấy '+n(value)+' chia cho '+n(share)+' rồi nhân 100, được '+n(total)+'.');
    return number('Tìm số lượng từ biểu đồ quạt','Có '+n(total)+' sản phẩm. Phần tô trên biểu đồ chiếm '+n(share)+
      ' phần trăm. Phần đó có bao nhiêu sản phẩm?' + diagram,value,
    'Lấy '+n(total)+' nhân '+n(share)+' rồi chia 100, được '+n(value)+'.');
  }

  function payment(r, change) {
    if (!change) {
      const [first,second] = chooseDistinct(r,objects,2);
      const a=ri(r,1,15)*1000, b=ri(r,1,15)*1000;
      return number('Tính tổng số tiền','Một '+first+' giá '+n(a)+' đồng, một '+second+' giá '+n(b)+
        ' đồng. Mua mỗi loại một món, cần bao nhiêu đồng?',a+b,
      'Cộng hai số tiền: $'+N(a)+'+'+N(b)+'='+N(a+b)+'$ đồng.',[a,b,Math.abs(a-b),a+b+1000]);
    }
    const paid=pick(r,[5,10,20,50])*1000;
    const cost=ri(r,1,paid/1000-1)*1000;
    return number('Tính tiền trả lại','Mua '+pick(r,objects)+' giá '+n(cost)+' đồng, '+pick(r,names)+' đưa tờ '+n(paid)+
      ' đồng. Người bán trả lại bao nhiêu đồng?',paid-cost,
    'Lấy số tiền đưa trừ số tiền phải trả: $'+N(paid)+'-'+N(cost)+'='+N(paid-cost)+'$ đồng.',
    [cost,paid,paid+cost,paid-cost+1000]);
  }

  function shapeCorners(r) {
    const [a,b,c,d]=chooseDistinct(r,letters,4);
    const h=ri(r,20,40), w=h+ri(r,8,20), isTriangle=r()<0.5;
    const diagram=isTriangle?polygon('20,15 '+(20+w)+','+(h+15)+' 20,'+(h+15)):rect(20,15,w,h);
    const marks=text(13,13,a)+text(13,h+27,b)+text(w+26,h+27,c)+(isTriangle?'':text(w+26,13,d));
    return choice('Phân biệt tam giác và tứ giác','Hình có các đỉnh '+[a,b,c,...(isTriangle?[]:[d])].join(', ')+' thuộc loại nào?'+
      svg('Hình với tên các đỉnh',104,80,diagram+marks),
    ['Hình tam giác','Hình tứ giác','Hình tròn','Đoạn thẳng'],isTriangle?0:1,
    'Đếm các cạnh của đường bao. Hình có '+(isTriangle?3:4)+' cạnh.');
  }

  function monthLength(r) {
    const month=ri(r,1,12), year=ri(r,2010,2040);
    const last=new Date(Date.UTC(year,month,0)).getUTCDate();
    const start=last-ri(r,1,6);
    return number('Đếm ngày đến cuối tháng','Tờ lịch cho biết tháng '+month+' năm '+year+' có '+last+
      ' ngày. Từ ngày '+start+' đến hết tháng, kể cả ngày '+start+', có bao nhiêu ngày?',last-start+1,
    'Lấy số ngày cuối trừ số ngày đầu rồi cộng 1, được '+n(last-start+1)+' ngày.');
  }

  function dataList(r) {
    const objectsSeen=chooseDistinct(r,objects,3);
    const entries=cases(r,ri(r,6,10),()=>pick(r,objectsSeen));
    const target=pick(r,objectsSeen);
    const count=entries.filter((item)=>item===target).length;
    return number('Kiểm đếm từ danh sách','Các đồ vật được ghi lần lượt: '+entries.join(', ')+'. Có bao nhiêu '+target+'?',
      count,'Đánh dấu mỗi lần thấy '+target+'. Có '+n(count)+' lần.',[0,count-1,count+1,entries.length]);
  }

  function barDifference(r) {
    const [a,b,c]=chooseDistinct(r,objects,3);
    const values=chooseDistinct(r,[5,10,15,20,25,30,35,40],3);
    const marks=[a,b,c].map((name,i)=>rect(42+i*85,105-values[i]*2,27,values[i]*2,'#0e7490')+
      text(55+i*85,123,name)).join('');
    const scale=cases(r,9,(i)=>line(23,105-i*10,34,105-i*10)+text(13,109-i*10,i*5)).join('');
    const difference=Math.abs(values[0]-values[1]);
    return number('So sánh hai cột của biểu đồ','Số lượng '+a+' và '+b+' chênh nhau bao nhiêu?'+
      svg('Biểu đồ cột có vạch chia cách nhau 5 đơn vị',281,130,marks+scale+line(34,24,34,105)+line(34,105,244,105)),
    difference,'Đọc hai cột được '+n(values[0])+' và '+n(values[1])+'. Hiệu giữa số lớn và số bé là '+n(difference)+'.');
  }

  function eventLog(r, inverse) {
    const flips=cases(r,ri(r,7,13),()=>r()<0.5?'N':'S');
    const heads=flips.filter((value)=>value==='N').length;
    const answer=inverse?flips.length-heads:heads;
    return number('Đếm tần số của kết quả tung đồng xu','Nhật ký tung đồng xu: '+flips.join(' ')+
      '. N là ngửa, S là sấp. Mặt '+(inverse?'sấp':'ngửa')+' xuất hiện bao nhiêu lần?',
    answer,'Đếm số chữ '+(inverse?'S':'N')+' trong nhật ký: '+n(answer)+' lần.',[0,flips.length-answer,answer-1,answer+1]);
  }

  function mapScale(r) {
    const scale=pick(r,[100,200,500,1000,2000,5000,10000]);
    const onPaper=ri(r,2,20), metres=onPaper*scale/100;
    return number('Đọc tỉ lệ bản đồ','Trên bản đồ tỉ lệ $1:'+N(scale)+'$, hai điểm cách nhau '+n(onPaper)+
      ' cm. Thực tế hai điểm cách nhau bao nhiêu mét?',metres,
    'Nhân độ dài trên bản đồ với '+n(scale)+' rồi đổi xăng-ti-mét sang mét, được '+n(metres)+' m.',
    [metres*100,metres/100,metres/10,metres+onPaper]);
  }

  function calculator(r, inverse) {
    const a=ri(r,20,98)/10,b=ri(r,12,64)/10,c=ri(r,2,9);
    const result=round((a+b)*c);
    if (inverse) {
      const entered=round(a+b*c);
      return number('Sửa cách nhập biểu thức','Bạn nhập $'+N(a)+'+'+N(b)+'\\times'+c+'$ và được '+n(entered)+
        '. Đề bài cần tính $('+N(a)+'+'+N(b)+')\\times'+c+'$. Sửa cách nhập, kết quả đúng là bao nhiêu?',result,
      'Dùng phím ngoặc để cộng hai số trước khi nhân. Kết quả đúng là '+n(result)+'.',[entered,a+b,a*c+b]);
    }
    return number('Kiểm tra kết quả máy tính','Dùng máy tính để kiểm tra $'+N(a)+'\\times'+c+'+'+N(b)+'$. Kết quả bằng bao nhiêu?',
      round(a*c+b),'Máy tính thực hiện phép nhân trước, sau đó cộng. Kết quả là '+n(a*c+b)+'.',[result,a+b*c,a+b]);
  }

  const use = (name, options = {}) => (r) => G[name](r, options);
  const variants = (make, ...settings) => settings.map((setting) => (r) => make(r,setting));
  const geometryReview = [use('triangleArea'),use('circle'),use('solid'),use('convert',{kind:'area',only:['m^2','dm^2','cm^2']}),...variants(nets,true,false)];
  const numbersReview = [use('compare',{digits:5}),use('placeValue',{digits:5}),use('rounding',{place:1000}),use('evenOdd')];
  const fractionsReview = [use('compareFractions'),use('simplify'),use('addFractions'),use('fractionOf'),use('mixed')];
  return {
    'g1/numbers-0-to-5': [(r)=>countObjects(r,0,5,false),(r)=>countObjects(r,0,5,true)],
    'g1/numbers-6-to-10': [(r)=>countObjects(r,6,10,false),(r)=>countObjects(r,6,10,true)],
    'g1/more-fewer-same': variants(compareGroups,false),
    'g1/g1-comparing-numbers': [...variants(compareGroups,true), (r)=>comparison(r,1,10,false,0),(r)=>comparison(r,1,10,true,0)],
    'g1/number-bonds': variants(numberBond,false,true),
    'g1/squares-circles-triangles-rectangles': [(r)=>shapeSet(r,'flat',false),(r)=>shapeSet(r,'flat',true)],
    'g1/cubes-and-cuboids': [(r)=>shapeSet(r,'g1-solid',true),(r)=>shapeSet(r,'g1-solid',false)],
    'g1/position-and-direction': variants(position,false,true),
    'g1/two-digit-numbers': [(r)=>place(r,2,'compose'),(r)=>place(r,2,'read')],
    'g1/comparing-two-digit-numbers': [(r)=>comparison(r,1,99,false,10),(r)=>comparison(r,1,99,true,10)],
    'g1/hundred-square': [(r)=>numberLine(r,100,true),(r)=>comparison(r,1,100,false),(r)=>comparison(r,1,100,true)],
    'g1/longer-and-shorter': variants(length,true,false),
    'g1/time-to-the-hour': [(r)=>clock(r,true,true),(r)=>calendar(r,1)],
    'g2/number-line-before-after': [(r)=>numberLine(r,99,false),(r)=>numberLine(r,999,false)],
    'g2/kilograms': variants(kilogram,true,false),
    'g2/points-lines-curves': variants(linesAndPoints,true,false),
    'g2/broken-lines-quadrilaterals': variants(brokenLine,false,true),
    'g2/days-hours-minutes': [(r)=>calendar(r,2),(r)=>clock(r,false,true),(r)=>clock(r,false,false)],
    'g2/cylinders-and-spheres': [(r)=>shapeSet(r,'g2-solid',true),(r)=>shapeSet(r,'g2-solid',false)],
    'g2/ones-tens-hundreds-thousands': [(r)=>place(r,3,'compose'),(r)=>place(r,3,'read')],
    'g2/multiples-of-10-and-100': variants(roundTensHundreds,false,true),
    'g2/comparing-multiples-of-10-100': [(r)=>comparison(r,10,1000,false),(r)=>comparison(r,100,1000,false)],
    'g2/vietnamese-money': variants(payment,true,false),
    'g2/collecting-sorting-tallying': [(r)=>frequency(r,'picture'),(r)=>frequency(r,'table')],
    'g2/certain-possible-impossible': variants(chance,false,true),
    'g3/g3-midpoints': variants(midpoint,false,true),
    'g3/circle-centre-radius-diameter': variants(radius,false,true),
    'g3/right-angles': [(r)=>anglePicture(r,3,true),(r)=>anglePicture(r,3,false)],
    'g3/triangles-quadrilaterals-rectangles': [(r)=>shapeSet(r,'g3-flat',true),(r)=>shapeCorners(r)],
    'g3/g3-cubes-and-cuboids': variants(solidParts,false,true),
    'g3/clocks-months-years': [(r)=>calendar(r,3),(r)=>clock(r,false,false),(r)=>monthLength(r)],
    'g3/data-tables': [(r)=>frequency(r,'table'),(r)=>frequency(r,'picture')],
    'g3/likelihood-of-an-event': variants(chance,true,false),
    'g4/measuring-angles': [(r)=>anglePicture(r,4,false),(r)=>anglePicture(r,4,true)],
    'g4/commutative-associative-addition': [(r)=>associative(r,false,false),(r)=>associative(r,false,true)],
    'g4/perpendicular-lines': variants(parallelPerpendicular,false,true),
    'g4/parallelograms-and-rhombuses': variants(specialQuad,false,true),
    'g4/commutative-associative-multiplication': [(r)=>associative(r,true,false),(r)=>associative(r,true,true)],
    'g4/multiply-divide-by-10-100-1000': variants(baseTen,true,false),
    'g4/statistical-data-lists': [(r)=>frequency(r,'table'),(r)=>dataList(r)],
    'g4/g4-bar-charts': [(r)=>frequency(r,'bar'),(r)=>barDifference(r)],
    'g4/event-frequency': [(r)=>eventLog(r,false),(r)=>eventLog(r,true)],
    'g4/what-is-a-fraction': [(r)=>fraction(r,'visual',false),(r)=>fraction(r,'visual',true)],
    'g4/fractions-and-division': [(r)=>fraction(r,'division',false),(r)=>fraction(r,'division',true)],
    'g4/basic-property-of-fractions': [(r)=>fraction(r,'equivalent',false),(r)=>fraction(r,'equivalent',true)],
    'g5/review-natural-numbers': numbersReview,
    'g5/review-fractions': fractionsReview,
    'g5/review-geometry-measures': geometryReview,
    'g5/measures-as-decimals': variants(decimalMeasure,false,true),
    'g5/ratios-and-percentages': [use('ratioPercent'),use('percentOf'),(r)=>mapScale(r)],
    'g5/using-a-calculator': [(r)=>calculator(r,false),(r)=>calculator(r,true)],
    'g5/nets-of-solids': variants(nets,false,true),
    'g5/multiplying-dividing-times': variants(timeScale,false,true),
    'g5/organising-data': [(r)=>dataList(r),(r)=>frequency(r,'table'),(r)=>barDifference(r)],
    'g5/g5-pie-charts': variants(pie,false,true),
    'g5/g5-review-numbers-fractions': [...numbersReview,...fractionsReview],
    'g5/g5-review-geometry-measures': [...geometryReview,use('speed')],
    'g5/g5-practice-paper-1': [...numbersReview,...fractionsReview,...geometryReview,(r)=>pie(r,false)],
    'g5/g5-practice-paper-2': [use('decimal',{op:'mul'}),use('speed'),use('sumRatio'),use('percentOf'),(r)=>pie(r,true),...geometryReview]
  };
};
