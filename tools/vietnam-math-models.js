'use strict';

const b = (vi, en) => ({ vi, en });
const m = (expression) => '$' + expression + '$';
function gcd(a, b) {
  return b ? gcd(b, a % b) : Math.abs(a);
}
function f(n, d) {
  const g = gcd(n, d) * Math.sign(d);
  return d === g ? n / g : (n / g) + '/' + (d / g);
}
const C = (n, k) => k === 0 ? 1 : C(n - 1, k - 1) * n / k;
const p = (vi, en, value, work, stepVi, stepEn) => ({
  label: b(vi, en), value, work, hint: b(stepVi, stepEn)
});

// Each model supplies a common premise and independently verifiable quantities.
// The work is an intermediate expression, shown before the simplified answer.
const models = {
  alg: [
    (a, b, c) => {
      const d = a + 2, x = c + 1, y = b + 2, first = x + y, second = a*x + d*y;
      return [
        ['Một xưởng dùng hai máy. Máy I làm ' + m(a) + ' sản phẩm/giờ, máy II làm ' + m(d) +
          ' sản phẩm/giờ. Tổng thời gian chạy của hai máy là ' + m(first) + ' giờ và tổng sản lượng là ' + m(second) + ' sản phẩm.',
        'A workshop has two machines. Machine I makes ' + m(a) + ' items per hour and machine II makes ' + m(d) +
          '. Together they run for ' + m(first) + ' hours and make ' + m(second) + ' items.'],
        [
          p('Số giờ chạy máy I', 'Hours run by machine I', x, `( ${d}\\cdot${first}-${second})/(${d}-${a})`, 'Lấy sản lượng giả định nếu tất cả giờ chạy là của máy II, rồi trừ sản lượng thực tế.', 'Subtract the actual production from the result if machine II ran for all the hours.'),
          p('Số giờ chạy máy II', 'Hours run by machine II', y, `(${second}-${a}\\cdot${first})/(${d}-${a})`, 'Lấy phần sản lượng tăng thêm so với khi chỉ chạy máy I và chia cho chênh lệch năng suất.', 'Divide the extra production over using only machine I by the difference in hourly rates.'),
          p('Số sản phẩm máy II làm được', 'Items made by machine II', d*y, `${d}\\cdot (${second}-${a}\\cdot${first})/(${d}-${a})`, 'Tìm số giờ chạy máy II từ hai điều kiện rồi nhân với năng suất máy II.', 'Find machine II’s hours from both totals, then multiply by its rate.')
        ]
      ];
    },
    (a, b, c) => {
      const u = a + b, v = c + 1, total = u+v, product = u*v;
      const eq = m(`x^2-${total}x+${product}=0`);
      const step = 'Theo Viète, tổng hai nghiệm là ' + m(total) + ' và tích là ' + m(product) + '.';
      const stepEn = 'By Vieta’s formulas, the roots have sum ' + m(total) + ' and product ' + m(product) + '.';
      return [['Phương trình ' + eq + ' có hai nghiệm (tính cả nghiệm lặp) ' + m('x_1,x_2') + '.',
        'The roots of ' + eq + ', counted with multiplicity, are ' + m('x_1,x_2') + '.'], [
        p('Tổng bình phương hai nghiệm', 'Sum of squares of the roots', total**2-2*product, `${total}^2-2\\cdot${product}`, step, stepEn),
        p('Bình phương hiệu hai nghiệm', 'Square of the difference of the roots', total**2-4*product, `${total}^2-4\\cdot${product}`, step, stepEn),
        p('Tổng nghịch đảo hai nghiệm', 'Sum of reciprocals of the roots', f(total,product), `\\dfrac{${total}}{${product}}`, step, stepEn),
        p('Tổng lập phương hai nghiệm', 'Sum of cubes of the roots', total**3-3*total*product, `${total}^3-3\\cdot${total}\\cdot${product}`, step, stepEn)
      ]];
    }
  ],
  model: [
    (a, b, c) => {
      const list = 100*(a+4), d = 5+b, t = 3+c;
      return [['Một thiết bị có giá niêm yết ' + m(list) + ' nghìn đồng. Cửa hàng giảm ' + m(d+'\\%') +
        ', sau đó tính phụ phí ' + m(t+'\\%') + ' trên giá đã giảm.',
      'A device is listed at ' + m(list) + ' thousand dong. The shop gives a ' + m(d+'\\%') +
        ' discount and then adds a ' + m(t+'\\%') + ' surcharge to the discounted price.'], [
        p('Giá sau giảm, trước phụ phí (nghìn đồng)', 'Discounted price before the surcharge (thousand dong)', list*(100-d)/100,
          `${list}\\cdot\\dfrac{${100-d}}{100}`, 'Nhân giá niêm yết với tỉ lệ còn lại sau giảm.', 'Multiply the list price by the remaining percentage.'),
        p('Tiền phụ phí (nghìn đồng)', 'Surcharge (thousand dong)', f(list*(100-d)*t,10000),
          `${list}\\cdot\\dfrac{${100-d}}{100}\\cdot\\dfrac{${t}}{100}`, 'Tính phụ phí trên giá đã giảm.', 'Apply the surcharge to the discounted price.'),
        p('Số tiền phải trả (nghìn đồng)', 'Amount paid (thousand dong)', f(list*(100-d)*(100+t),10000),
          `${list}\\cdot\\dfrac{${100-d}}{100}\\cdot\\dfrac{${100+t}}{100}`, 'Nhân lần lượt với hai hệ số thay đổi giá.', 'Multiply by the two successive price factors.'),
        p('Phần trăm giá thanh toán so với giá niêm yết (chỉ ghi số)', 'Amount paid as a percentage of the list price (number only)',
          f((100-d)*(100+t),100), `\\dfrac{${100-d}\\cdot${100+t}}{100}`, 'Chia giá thanh toán cho giá niêm yết rồi nhân với 100.', 'Divide the amount paid by the list price and multiply by 100.')
      ]];
    },
    (a, b, c) => {
      const v = 4*a + 20, first = 2*b+5, second = first+10+2*c, target = (first+second)/2;
      return [['Có ' + m(v) + ' lít dung dịch nồng độ ' + m(first+'\\%') +
          '. Cần thêm dung dịch cùng chất tan nồng độ ' + m(second+'\\%') + ' để đạt ' + m(target+'\\%') + '. Coi thể tích các dung dịch cộng được.',
        'There are ' + m(v) + ' litres of a ' + m(first+'\\%') + ' solution. A ' + m(second+'\\%') +
          ' solution of the same solute is added to obtain a ' + m(target+'\\%') + ' solution. Assume volumes add.'], [
        p('Thể tích cần thêm (lít)', 'Volume to add (litres)', v, `\\dfrac{${v}(${target}-${first})}{${second}-${target}}`,
          'Gọi lượng thêm là x. Cân bằng lượng chất tan trước và sau khi trộn.', 'Let x be the amount added and equate the amounts of solute before and after mixing.'),
        p('Thể tích dung dịch sau trộn (lít)', 'Volume after mixing (litres)', 2*v, `${v}+${v}`,
          'Nồng độ đích nằm đúng giữa hai nồng độ ban đầu nên hai thể tích bằng nhau.', 'The target concentration is exactly halfway between the starting concentrations, so the volumes are equal.'),
        p('Lượng chất tan ban đầu quy đổi theo thể tích (lít)', 'Initial solute volume equivalent (litres)', f(v*first,100), `${v}\\cdot\\dfrac{${first}}{100}`,
          'Nhân thể tích ban đầu với nồng độ dạng thập phân.', 'Multiply initial volume by its concentration as a decimal.'),
        p('Lượng chất tan sau trộn quy đổi theo thể tích (lít)', 'Final solute volume equivalent (litres)', f(2*v*target,100),
          `${2*v}\\cdot\\dfrac{${target}}{100}`, 'Hai thể tích bằng nhau. Nhân tổng thể tích với nồng độ đích.', 'The two volumes are equal. Multiply total volume by target concentration.')
      ]];
    }
  ],
  quad: [
    (a, b, c) => {
      const h = a+2, d = b+2, k = f(c*d+h*h,d);
      const height = m(`H(x)=${c}+\\dfrac{x(${2*h}-x)}{${d}}`), range = m(`0\\le x\\le ${2*h}`);
      return [['Một vòm trang trí có độ cao (dm) ' + height + ', trong đó x là tọa độ ngang tính bằng dm trên đoạn ' + range + '.',
        'An ornamental arch has height in decimetres ' + height + ', where x is the horizontal position in decimetres on ' + range + '.'], [
        p('Vị trí đạt độ cao lớn nhất (dm)', 'Position of maximum height (dm)', h, `x=${h}`, 'Viết tử số dạng $h^2-(x-h)^2$. Bình phương bằng 0 tại đỉnh.', 'Write the numerator as $h^2-(x-h)^2$. The squared term vanishes at the vertex.'),
        p('Độ cao lớn nhất (dm)', 'Maximum height (dm)', k, `${c}+\\dfrac{${h}^2}{${d}}`, 'Thay trung điểm vào parabol quay xuống.', 'Substitute the midpoint into the downward parabola.'),
        p('Độ cao ở đầu trái (dm)', 'Height at the left end (dm)', c, `${c}+\\dfrac{0\\cdot${2*h}}{${d}}`, 'Thay hoành độ 0 vào hàm độ cao.', 'Evaluate the height at horizontal distance zero.'),
        p('Khoảng cách theo phương ngang giữa hai điểm thấp hơn đỉnh ' + m('1/'+d) + ' dm (đơn vị dm)',
          'Horizontal distance between the two points ' + m('1/'+d) + ' dm below the top (dm)',
          2, `(${h}+1)-(${h}-1)`, 'Bình phương độ lệch bằng 1 nên hai độ lệch là −1 và 1.', 'The squared displacement is 1, so the displacements are −1 and 1.')
      ]];
    },
    (a,b,c) => {
      const q=a+3, cprod=b+1, k=c+1, price=2*q+cprod;
      return [['Giá bán mỗi vé khi bán x vé là ' + m(`${price}-x`) + ' nghìn đồng. Chi phí biến đổi mỗi vé là ' +
          m(cprod) + ' nghìn đồng, chi phí cố định ' + m(k) + ' nghìn đồng. Xét số vé nguyên từ 0 đến ' + m(2*q) + '.',
        'The price per ticket when selling x tickets is ' + m(`${price}-x`) + ' thousand dong. The variable cost per ticket is ' +
          m(cprod) + ' thousand dong and the fixed cost is ' + m(k) + ' thousand dong. Consider integer ticket counts from 0 to ' + m(2*q) + '.'], [
        p('Số vé để lợi nhuận lớn nhất', 'Ticket count that maximises profit', q, `${2*q}/2`,
          'Lợi nhuận là doanh thu trừ chi phí. Sau khi gộp hạng tử, hàm số là parabol quay xuống với đỉnh là một số nguyên trong miền xét.',
          'Profit is revenue minus costs. Collect terms to obtain a downward parabola whose vertex is an admissible integer.'),
        p('Lợi nhuận lớn nhất (nghìn đồng)', 'Maximum profit (thousand dong)', q*q-k, `${q}^2-${k}`,
          `Viết lợi nhuận thành ${m(`${q}^2-${k}-(x-${q})^2`)} rồi đặt số hạng bình phương bằng 0.`,
          `Write profit as ${m(`${q}^2-${k}-(x-${q})^2`)} and set the square to zero.`),
        p('Doanh thu tại mức bán tối ưu theo lợi nhuận (nghìn đồng)', 'Revenue at the profit-maximising output (thousand dong)',
          q*(price-q), `${q}(${price}-${q})`, 'Dùng đỉnh parabol lợi nhuận để xác định số vé. Nhân số vé với giá bán tương ứng.',
          'Use the vertex of the profit parabola to find the output, then multiply that ticket count by its price.')
      ]];
    }
  ],
  diff: [
    (a, b, c) => {
      const t = a+1, y = t**3+(b+1)*t*t+c, slope = 3*t*t+2*(b+1)*t;
      const step = 'Lấy đạo hàm từng hạng tử rồi thay ' + m('x='+t) + '.';
      const stepEn = 'Differentiate term by term and substitute ' + m('x='+t) + '.';
      return [['Xét đồ thị ' + m(`y=x^3+${b+1}x^2+${c}`) + ' và tiếp tuyến của nó tại hoành độ ' + m(t) + '.',
        'Consider the graph ' + m(`y=x^3+${b+1}x^2+${c}`) + ' and its tangent at ' + m('x='+t) + '.'], [
        p('Hệ số góc tiếp tuyến', 'Slope of the tangent', slope, `3\\cdot${t}^2+2\\cdot${b+1}\\cdot${t}`, step, stepEn),
        p('Tung độ giao điểm của tiếp tuyến với trục tung', 'Vertical intercept of the tangent', y-slope*t, `${y}-${slope}\\cdot${t}`,
          'Tiếp tuyến có phương trình $Y=f(t)+f\'(t)(X-t)$. Đặt $X=0$.', 'The tangent is $Y=f(t)+f\'(t)(X-t)$. Set $X=0$.'),
        p('Tung độ tiếp tuyến tại hoành độ ' + m(t+1), 'Tangent height at ' + m('x='+(t+1)), y+slope, `${y}+${slope}`,
          'Tăng hoành độ từ tiếp điểm thêm 1 làm tung độ tiếp tuyến tăng đúng một hệ số góc.', 'One unit to the right of the contact, the tangent height increases by its slope.'),
        p('Giá trị đạo hàm cấp hai tại hoành độ tiếp điểm', 'Second derivative at the contact point', 6*t+2*(b+1), `6\\cdot${t}+2\\cdot${b+1}`, 'Lấy đạo hàm lần hai rồi thay hoành độ tiếp điểm.', 'Differentiate twice and substitute the contact coordinate.')
      ]];
    },
    (a, b, c) => {
      const r = a+1, s = r+b+1, sum = r+s, prod = r*s;
      return [['Cho hàm ' + m(`f(x)=2x^3-${3*sum}x^2+${6*prod}x+${c}`) + '.',
        'Let ' + m(`f(x)=2x^3-${3*sum}x^2+${6*prod}x+${c}`) + '.'], [
        p('Hoành độ điểm cực đại', 'Local maximum coordinate', r, `x=${r}`,
          `Ta có ${m(`f'(x)=6(x-${r})(x-${s})`)}. Đạo hàm đổi dấu từ dương sang âm tại nghiệm nhỏ.`,
          `The derivative is ${m(`f'(x)=6(x-${r})(x-${s})`)}. It switches from positive to negative at the smaller root.`),
        p('Hoành độ điểm cực tiểu', 'Local minimum coordinate', s, `x=${s}`,
          `Ta có ${m(`f'(x)=6(x-${r})(x-${s})`)}. Đạo hàm đổi dấu từ âm sang dương tại nghiệm lớn.`,
          `The derivative is ${m(`f'(x)=6(x-${r})(x-${s})`)}. It switches from negative to positive at the larger root.`),
        p('Hiệu giá trị cực đại trừ giá trị cực tiểu', 'Local maximum value minus local minimum value', (s-r)**3, `(${s}-${r})^3`,
          `Thay ${m(r)} và ${m(s)} vào hàm rồi rút gọn hiệu. Tổng hai nghiệm của đạo hàm là ${m(sum)} và tích là ${m(prod)}.`,
          `Evaluate the function at ${m(r)} and ${m(s)} and simplify the difference. The derivative roots have sum ${m(sum)} and product ${m(prod)}.`),
        p('Hoành độ điểm uốn', 'Inflection coordinate', f(sum,2), `\\dfrac{${sum}}{2}`,
          `Đạo hàm cấp hai ${m(`12x-${6*sum}`)} đổi dấu tại nghiệm duy nhất.`,
          `The second derivative ${m(`12x-${6*sum}`)} changes sign at its only zero.`)
      ]];
    }
  ],
  opt: [
    (a,b,c) => {
      const base = 2*(a+b+c+3), area = base**3/2;
      return [['Một hộp không nắp có đáy vuông và thể tích ' + m(area) + ' cm³. Chi phí vật liệu tỉ lệ với tổng diện tích đáy và bốn mặt bên.',
        'An open box with a square base has volume ' + m(area) + ' cm³. Its material cost is proportional to the total area of the base and four sides.'], [
        p('Cạnh đáy để tốn ít vật liệu nhất (cm)', 'Base side minimising material (cm)', base, `\\sqrt[3]{2\\cdot${area}}`,
          `Đặt cạnh đáy là $x>0$. Diện tích là ${m(`S(x)=x^2+4\\cdot${area}/x`)}. Đạo hàm đổi dấu từ âm sang dương khi ${m(`x^3=2\\cdot${area}`)}.`,
          `Let the base side be $x>0$. The area is ${m(`S(x)=x^2+4\\cdot${area}/x`)}. Its derivative switches from negative to positive where ${m(`x^3=2\\cdot${area}`)}.`),
        p('Chiều cao ứng với diện tích vật liệu nhỏ nhất (cm)', 'Height at minimum material area (cm)', f(base,2), `\\dfrac{${area}}{${base}^2}`,
          `Với cạnh đáy $x$, đạo hàm diện tích ${m(`x^2+4\\cdot${area}/x`)} đổi dấu từ âm sang dương tại ${m('x='+base)}. Suy ra chiều cao bằng thể tích chia diện tích đáy.`,
          `The derivative of ${m(`x^2+4\\cdot${area}/x`)} changes from negative to positive at ${m('x='+base)}. Then divide volume by base area.`),
        p('Diện tích vật liệu nhỏ nhất (cm²)', 'Minimum material area (cm²)', 3*base**2, `${base}^2+4\\cdot\\dfrac{${area}}{${base}}`,
          `Đạo hàm diện tích ${m(`x^2+4\\cdot${area}/x`)} đổi dấu từ âm sang dương tại cạnh đáy ${m(base)}. Thay vào hàm diện tích.`,
          `The area derivative changes from negative to positive at base side ${m(base)}. Evaluate ${m(`x^2+4\\cdot${area}/x`)} there.`)
      ]];
    },
    (a,b,c) => {
      const v = a+b+2, k = c+1;
      return [['Chi phí bình quân khi sản xuất ' + m('x>0') + ' đơn vị liên tục là ' + m(`C(x)=${k}x+\\dfrac{${k*v*v}}{x}+${b}`) + ' nghìn đồng/đơn vị.',
        'The average cost for a positive continuous output ' + m('x') + ' is ' + m(`C(x)=${k}x+\\dfrac{${k*v*v}}{x}+${b}`) + ' thousand dong per unit.'], [
        p('Sản lượng để chi phí bình quân nhỏ nhất', 'Output minimising average cost', v, `x=\\sqrt{${k*v*v}/${k}}`,
          `Đạo hàm ${m(`${k}-${k*v*v}/x^2`)} âm trước nghiệm dương và dương sau nghiệm dương.`,
          `The derivative ${m(`${k}-${k*v*v}/x^2`)} switches from negative to positive at its positive zero.`),
        p('Chi phí bình quân nhỏ nhất (nghìn đồng/đơn vị)', 'Minimum average cost (thousand dong per unit)', 2*k*v+b,
          `${k}\\cdot${v}+\\dfrac{${k*v*v}}{${v}}+${b}`,
          `Tổng ${m(`${k}x+${k*v*v}/x`)} đạt cận dưới AM–GM khi hai số hạng bằng nhau, tức ${m('x='+v)}.`,
          `The sum ${m(`${k}x+${k*v*v}/x`)} reaches its AM–GM lower bound when its terms are equal, at ${m('x='+v)}.`),
        p('Tổng chi phí tại sản lượng tối ưu theo chi phí bình quân (nghìn đồng)', 'Total cost at the output minimising average cost (thousand dong)',
          v*(2*k*v+b), `${v}(2\\cdot${k}\\cdot${v}+${b})`,
          'Sản lượng tối ưu là nghiệm dương của phương trình đạo hàm bằng 0. Nhân chi phí bình quân tại đó với sản lượng.', 'The optimal output is the positive root of the derivative equation. Multiply the corresponding average cost by output.')
      ]];
    }
  ],
  int: [
    (a,b,c) => {
      const t = a+1, A = b+2, B = c+1;
      return [['Cho ' + m(`g(x)=${3*A}x^2+${2*B}x+${a}`) + ' và nguyên hàm ' + m('G') + ' thỏa mãn ' + m('G(0)='+c) + '.',
        'Let ' + m(`g(x)=${3*A}x^2+${2*B}x+${a}`) + ' and let the antiderivative ' + m('G') + ' satisfy ' + m('G(0)='+c) + '.'], [
        p(m('\\int_0^{'+t+'} g(x)\\,dx'), m('\\int_0^{'+t+'} g(x)\\,dx'), A*t**3+B*t*t+a*t, `${A}\\cdot${t}^3+${B}\\cdot${t}^2+${a}\\cdot${t}`, 'Tích phân từng hạng tử, rồi lấy hiệu tại hai cận.', 'Integrate term by term and subtract the endpoint values.'),
        p(m('G('+t+')'), m('G('+t+')'), A*t**3+B*t*t+a*t+c, `${A}\\cdot${t}^3+${B}\\cdot${t}^2+${a}\\cdot${t}+${c}`, 'Tích phân từng hạng tử và dùng điều kiện để xác định hằng số.', 'Integrate term by term and use the initial value to determine the constant.'),
        p('Giá trị trung bình của ' + m('g') + ' trên ' + m('[0,'+t+']'), 'Average of ' + m('g') + ' on ' + m('[0,'+t+']'),
          A*t*t+B*t+a, `\\dfrac{${A}\\cdot${t}^3+${B}\\cdot${t}^2+${a}\\cdot${t}}{${t}}`, 'Chia tích phân xác định cho độ dài đoạn.', 'Divide the definite integral by the interval length.')
      ]];
    },
    (a,b,c) => {
      const d = c+1, t = a+1, u = b+2;
      return [['Cho ' + m(`g(x)=\\dfrac{${d}}{(x+${u})^2}`) + ' trên ' + m('x\\ge0') + '.',
        'Let ' + m(`g(x)=\\dfrac{${d}}{(x+${u})^2}`) + ' on ' + m('x\\ge0') + '.'], [
        p(m(`\\int_0^{${t}} g(x)\\,dx`), m(`\\int_0^{${t}} g(x)\\,dx`), f(d*t,u*(u+t)),
          `${d}\\left(\\dfrac{1}{${u}}-\\dfrac{1}{${u+t}}\\right)`, `Một nguyên hàm là ${m(`-${d}/(x+${u})`)}.`,
          `An antiderivative is ${m(`-${d}/(x+${u})`)}.`),
        p(m(`\\int_{${t}}^{${2*t}} g(x)\\,dx`), m(`\\int_{${t}}^{${2*t}} g(x)\\,dx`), f(d*t,(u+t)*(u+2*t)),
          `${d}\\left(\\dfrac{1}{${u+t}}-\\dfrac{1}{${u+2*t}}\\right)`, `Một nguyên hàm là ${m(`-${d}/(x+${u})`)}.`,
          `An antiderivative is ${m(`-${d}/(x+${u})`)}.`),
        p('Giá trị trung bình của ' + m('g') + ' trên ' + m('[0,'+t+']'), 'Average of ' + m('g') + ' on ' + m('[0,'+t+']'),
          f(d,u*(u+t)), `\\dfrac{${d}}{${t}}\\left(\\dfrac{1}{${u}}-\\dfrac{1}{${u+t}}\\right)`, 'Tính tích phân rồi chia cho độ dài đoạn.', 'Find the definite integral and divide by the interval length.')
      ]];
    }
  ],
  area: [
    (a,b,c) => {
      const h = a+1, A=b+1, L=c;
      return [['Trên đoạn ' + m(`[${L},${L+h}]`) + ', xét hai đường ' + m(`y=${A}(x-${L})^2`) + ' và ' + m(`y=${A*h}(x-${L})`) + '.',
        'On ' + m(`[${L},${L+h}]`) + ', consider ' + m(`y=${A}(x-${L})^2`) + ' and ' + m(`y=${A*h}(x-${L})`) + '.'], [
        p('Diện tích miền nằm giữa hai đồ thị', 'Area between the graphs', f(A*h**3,6), `${A}\\left(\\dfrac{${h}^3}{2}-\\dfrac{${h}^3}{3}\\right)`,
          'Đổi biến $u=x-' + L + '$. Hiệu đường thẳng trừ parabol là $'+A+'u('+h+'-u)$, không âm trên đoạn mới.', 'Set $u=x-'+L+'$. The line minus the parabola is $'+A+'u('+h+'-u)$, nonnegative on the new interval.'),
        p('Thể tích chia cho π khi quay miền giữa hai đồ thị quanh Ox', 'Volume divided by π when the region between the graphs is revolved about the x-axis',
          f(2*A*A*h**5,15), `${A}^2\\left(\\dfrac{${h}^5}{3}-\\dfrac{${h}^5}{5}\\right)`,
          'Theo phương pháp vành khăn, tích phân hiệu bình phương bán kính ngoài và bán kính trong rồi nhân π.', 'Use washers. Integrate the difference of squared outer and inner radii and multiply by π.'),
        p('Khoảng cách lớn nhất theo phương thẳng đứng giữa hai đồ thị', 'Greatest vertical distance between the graphs',
          f(A*h*h,4), `\\dfrac{${A}\\cdot${h}^2}{4}`, 'Hiệu độ cao là parabol quay xuống, đạt cực đại tại trung điểm đoạn.', 'The height difference is a downward parabola with its maximum at the interval midpoint.')
      ]];
    }
  ],
  motion: [
    (a,b,c) => {
      const t = a+2, A=b+1, end=t+c+1;
      const init = A*t, duration = end-t, last = A*duration;
      return [['Vận tốc có dấu của một vật trên đường thẳng là ' + m(`v(t)=${A}(t-${t})`) + ' m/s, với ' + m(`0\\le t\\le ${end}`) + ' giây.',
        'The signed velocity of a particle on a line is ' + m(`v(t)=${A}(t-${t})`) + ' m/s for ' + m(`0\\le t\\le ${end}`) + ' seconds.'], [
        p('Độ dịch chuyển (m)', 'Displacement (m)', f(last*duration-init*t,2), `\\dfrac{${last}\\cdot${duration}-${init}\\cdot${t}}{2}`,
          'Lấy diện tích có dấu dưới đồ thị vận tốc. Tam giác trước lúc đổi chiều mang dấu âm.', 'Take signed area under the velocity graph. The triangle before the direction change is negative.'),
        p('Tổng quãng đường (m)', 'Total distance (m)', f(last*duration+init*t,2), `\\dfrac{${last}\\cdot${duration}+${init}\\cdot${t}}{2}`,
          'Cộng diện tích hai tam giác tạo bởi đồ thị vận tốc và trục thời gian.', 'Add the ordinary areas of the two triangles formed by the velocity graph and the time axis.'),
        p('Tốc độ trung bình (m/s)', 'Average speed (m/s)', f(last*duration+init*t,2*end), `\\dfrac{${last}\\cdot${duration}+${init}\\cdot${t}}{2\\cdot${end}}`,
          'Tích phân trị tuyệt đối vận tốc hoặc cộng hai diện tích tam giác, rồi chia tổng thời gian.', 'Integrate absolute velocity or add the two triangle areas, then divide by elapsed time.'),
        p('Tốc độ tại thời điểm đầu (m/s)', 'Initial speed (m/s)', init, `\\left|${A}(0-${t})\\right|`,
          'Tốc độ là giá trị tuyệt đối của vận tốc.', 'Speed is the absolute value of velocity.')
      ]];
    },
    (a,b,c) => {
      const first=a+1, second=first+b+1, n=c+4, pause=b+2;
      return [['Một người đi hai đoạn đường dài bằng nhau. Mỗi đoạn dài ' + m(n) + ' km. Tốc độ trên hai đoạn lần lượt là ' +
          m(first) + ' và ' + m(second) + ' km/h. Người đó dừng nghỉ ' + m(pause) + ' phút giữa hai đoạn.',
        'A person travels two equal legs, each ' + m(n) + ' km long, at ' + m(first) + ' and ' + m(second) +
          ' km/h respectively, with a ' + m(pause) + '-minute break between them.'], [
        p('Tổng thời gian kể cả nghỉ (phút)', 'Total time including the break (minutes)',
          f(60*n*(first+second)+pause*first*second,first*second), `\\dfrac{${60*n}}{${first}}+\\dfrac{${60*n}}{${second}}+${pause}`,
          'Chia độ dài từng chặng cho tốc độ để có số giờ. Đổi sang phút rồi cộng thời gian nghỉ.',
          'Divide each distance by its speed, convert the times into minutes and add the break.'),
        p('Tốc độ trung bình nếu chỉ tính thời gian di chuyển (km/h)', 'Average speed excluding the break (km/h)',
          f(2*first*second,first+second), `\\dfrac{2\\cdot${n}}{${n}/${first}+${n}/${second}}`,
          'Chia tổng quãng đường cho tổng thời gian di chuyển tính bằng giờ.', 'Divide total distance by total travel time in hours.'),
        p('Tốc độ trung bình tính cả thời gian nghỉ (km/h)', 'Average speed including the break (km/h)',
          f(120*n*first*second,60*n*(first+second)+pause*first*second),
          `\\dfrac{2\\cdot${n}}{${n}/${first}+${n}/${second}+${pause}/60}`,
          'Chia tổng quãng đường cho tổng thời gian, gồm cả thời gian nghỉ đổi sang giờ.', 'Divide total distance by the elapsed time, including the break converted to hours.')
      ]];
    }
  ],
  exp: [
    (a,b,c) => {
      const initial = a+3, ratio = b%2+2, hours = c%4+2, n = a%3+2;
      return [['Một quần thể ban đầu có ' + m(initial) + ' nghìn cá thể. Sau mỗi ' + m(hours) +
          ' giờ, quy mô nhân với ' + m(ratio) + ' theo mô hình tăng trưởng mũ.',
        'A population starts at ' + m(initial) + ' thousand. Under an exponential model it is multiplied by ' +
          m(ratio) + ' every ' + m(hours) + ' hours.'], [
        p('Quy mô sau ' + m(hours*n) + ' giờ (nghìn cá thể)', 'Population after ' + m(hours*n) + ' hours (thousands)',
          initial*ratio**n, `${initial}\\cdot${ratio}^{${n}}`, 'Số chu kỳ bằng thời gian chia cho độ dài một chu kỳ.', 'Divide elapsed time by the period length to obtain the exponent.'),
        p('Thời gian để đạt ' + m(initial*ratio**(n+1)) + ' nghìn cá thể (giờ)', 'Time to reach ' + m(initial*ratio**(n+1)) + ' thousand (hours)',
          hours*(n+1), `${hours}\\log_{${ratio}}\\left(\\dfrac{${initial*ratio**(n+1)}}{${initial}}\\right)`, 'Chia quy mô đích cho quy mô ban đầu, rồi giải phương trình mũ.', 'Divide target by initial population and solve the exponential equation.'),
        p('Số nghìn cá thể tăng thêm trong chu kỳ thứ ' + m(n), 'Increase in thousands during period ' + m(n),
          initial*(ratio**n-ratio**(n-1)), `${initial}(${ratio}^{${n}}-${ratio}^{${n-1}})`, 'Lấy quy mô cuối chu kỳ trừ quy mô đầu chu kỳ.', 'Subtract the population at the start of the period from the population at the end.')
      ]];
    },
    (a,b,c) => {
      const k = a%3+2, e = b%3+2, u=c+1, v=u+k**e-1;
      return [['Xét hàm ' + m(`F(x)=\\log_{${k}}(x-${u})+\\log_{${k}}(x-${v})`) + '.',
        'Consider ' + m(`F(x)=\\log_{${k}}(x-${u})+\\log_{${k}}(x-${v})`) + '.'], [
        p('Cận dưới của tập xác định', 'Lower endpoint of the domain', v, `\\max(${u},${v})`,
          'Cả hai biểu thức trong logarit phải dương.', 'Both logarithm arguments must be positive.'),
        p('Nghiệm của phương trình ' + m('F(x)='+e), 'Solution of ' + m('F(x)='+e), v+1, `${v}+1`,
          `Với ${m('x>'+v)}, hàm $F$ tăng nghiêm ngặt. Tại ${m('x='+String(v+1))}, hai đối số là ${m(k**e)} và 1, nên $F(x)=${e}$.`,
          `For ${m('x>'+v)}, $F$ is strictly increasing. At ${m('x='+String(v+1))}, the arguments are ${m(k**e)} and 1, so $F(x)=${e}$.`),
        p('Tích hai biểu thức trong logarit tại nghiệm của ' + m('F(x)='+e), 'Product of the two logarithm arguments at the solution of ' + m('F(x)='+e),
          k**e, `${k}^{${e}}`, 'Gộp hai logarit thành logarit của tích rồi lấy lũy thừa cùng cơ số.', 'Combine the logarithms into the logarithm of a product, then exponentiate.')
      ]];
    }
  ],
  seq: [
    (a,b,c) => {
      const d = b+1, n=c+4, last = a+(n-1)*d, total=n*(a+last)/2;
      return [['Một rạp bố trí ' + m(n) + ' hàng ghế. Hàng đầu có ' + m(a) + ' ghế, mỗi hàng sau hơn hàng liền trước ' + m(d) + ' ghế.',
        'A theatre has ' + m(n) + ' rows. The first row contains ' + m(a) + ' seats and each following row has ' + m(d) + ' more seats.'], [
        p('Số ghế ở hàng cuối', 'Seats in the last row', last, `${a}+(${n}-1)\\cdot${d}`, 'Từ hàng đầu đến hàng cuối có $n-1$ lần tăng.', 'There are $n-1$ increases from the first to the last row.'),
        p('Tổng số ghế', 'Total seats', total, `\\dfrac{${n}(${a}+${last})}{2}`, 'Lấy số hàng nhân với trung bình cộng của hai số hạng đầu và cuối.', 'Multiply the number of rows by the mean of the first and last terms.'),
        p('Tổng số ghế ở ba hàng cuối', 'Total seats in the last three rows', 3*(last-d), `3(${last}-${d})`, 'Ba hàng cuối đối xứng về số ghế quanh hàng áp chót.', 'The last three terms are symmetric about the penultimate term.'),
        p('Số ghế hàng cuối hơn hàng đầu', 'How many more seats are in the last row than in the first', last-a, `(${n}-1)\\cdot${d}`, 'Lấy công sai nhân số lần tăng.', 'Multiply the common difference by the number of increases.')
      ]];
    },
    (a,b,c) => {
      const v=a+2, r=b%3+2, n=c%4+3, power=r**n;
      return [['Một kho lưu trữ nhận ' + m(v) + ' tệp ở ngày đầu. Mỗi ngày sau, số tệp nhận trong ngày gấp ' + m(r) + ' lần ngày trước.',
        'An archive receives ' + m(v) + ' files on the first day. Its daily intake is multiplied by ' + m(r) + ' each following day.'], [
        p('Số tệp nhận trong ngày thứ ' + m(n), 'Files received on day ' + m(n), v*r**(n-1), `${v}\\cdot${r}^{${n-1}}`,
          'Đếm số lần nhân kể từ ngày đầu.', 'Count multiplications from the first day.'),
        p('Tổng số tệp nhận trong ' + m(n) + ' ngày đầu', 'Total files received in the first ' + m(n) + ' days', v*(power-1)/(r-1), `${v}\\cdot\\dfrac{${r}^{${n}}-1}{${r}-1}`,
          'Dùng công thức tổng cấp số nhân, với số hạng đầu là số tệp ngày đầu.', 'Use the geometric sum formula starting at the first daily intake.'),
        p('Số tệp ngày thứ ' + m(n+1) + ' hơn ngày thứ ' + m(n), 'How many more files arrive on day ' + m(n+1) + ' than on day ' + m(n),
          v*r**(n-1)*(r-1), `${v}\\cdot${r}^{${n-1}}(${r}-1)`, 'Trừ hai số hạng liên tiếp của cấp số nhân.', 'Subtract consecutive terms of the geometric progression.')
      ]];
    }
  ],
  geo: [
    (a,b,c) => {
      const shift=a+2, u=b+1, v=c+1;
      const A=m(`A(${shift};${u})`), B=m(`B(${shift+2*u};${u})`), P=m(`C(${shift+u};${u+2*v})`);
      const premise = A+', '+B+', '+P;
      return [['Trong mặt phẳng tọa độ, cho ba đỉnh của tam giác là '+premise+'.',
        'In the coordinate plane, a triangle has vertices '+premise+'.'], [
        p('Diện tích tam giác', 'Area of the triangle', 2*u*v, `\\dfrac{${2*u}\\cdot${2*v}}{2}`,
          'Đáy AB nằm ngang nên chiều cao từ C là hiệu hai tung độ.', 'Side AB is horizontal, so the altitude from C is the difference of the vertical coordinates.'),
        p('Bình phương độ dài cạnh AC', 'Squared length of AC', u*u+4*v*v, `${u}^2+${2*v}^2`,
          'Lấy tổng bình phương độ lệch hoành độ và tung độ.', 'Add the squares of the two coordinate differences.'),
        p('Hoành độ trọng tâm', 'Horizontal coordinate of the centroid', shift+u, `\\dfrac{${shift}+${shift+2*u}+${shift+u}}{3}`,
          'Lấy trung bình cộng hoành độ ba đỉnh.', 'Average the horizontal coordinates of the three vertices.'),
        p('Tung độ trọng tâm', 'Vertical coordinate of the centroid', f(3*u+2*v,3), `\\dfrac{${u}+${u}+${u+2*v}}{3}`,
          'Lấy trung bình cộng tung độ ba đỉnh.', 'Average the vertical coordinates of the three vertices.')
      ]];
    },
    (a,b,c) => {
      const u=a+2,v=b+1,r=c+2;
      return [['Trong mặt phẳng Oxy, đường tròn ' + m(`(x-${u})^2+(y-${v})^2=${r*r}`) +
          ' cắt đường thẳng ' + m(`y=${v+1}`) + ' tại hai điểm.',
        'The circle ' + m(`(x-${u})^2+(y-${v})^2=${r*r}`) +
          ' meets the line ' + m(`y=${v+1}`) + ' at two points.'], [
        p('Bình phương độ dài dây cung', 'Squared chord length', 4*(r*r-1), `4(${r*r}-1)`,
          'Thay tung độ của đường thẳng vào phương trình. Nửa dây cung có bình phương bằng bình phương bán kính trừ 1.', 'Substitute the line’s vertical coordinate. The squared half-chord is the squared radius minus 1.'),
        p('Tổng hai hoành độ giao điểm', 'Sum of the intersection x-coordinates', 2*u, `2\\cdot${u}`,
          'Hai giao điểm đối xứng qua đường thẳng đứng đi qua tâm.', 'The intersections are symmetric about the vertical line through the centre.'),
        p('Tích hai hoành độ giao điểm', 'Product of the intersection x-coordinates', u*u-r*r+1, `${u}^2-(${r*r}-1)`,
          'Lấy tích của hai số bằng hoành độ tâm cộng và trừ nửa dây cung.', 'Multiply the centre’s horizontal coordinate plus and minus the half-chord.')
      ]];
    }
  ],
  trig: [
    (a,b,c) => {
      const n=a%5+2, t=b%3+1, u=c%4+2;
      const make = (label, e, target) => p(label, e, 2*n*target,
        `2\\cdot${n}\\cdot${target}`, 'Đổi biến $y=nx$. Khoảng theo y chứa đúng số chu kỳ nguyên. Mỗi chu kỳ nửa mở có hai nghiệm.', 'Let $y=nx$. The resulting half-open interval consists of whole periods, each with two solutions.');
      return [['Xét phương trình ' + m(`\\cos(${n}x+\\pi/${u})=\\dfrac{1}{${u}}`) + ' (góc tính theo radian).',
        'Consider ' + m(`\\cos(${n}x+\\pi/${u})=\\dfrac{1}{${u}}`) + ' in radians.'], [
        make('Số nghiệm trên '+m(`[0,${t}\\cdot 2\\pi)`), 'Number of solutions on '+m(`[0,${t}\\cdot 2\\pi)`),t),
        make('Số nghiệm trên '+m(`[0,${t+1}\\cdot 2\\pi)`), 'Number of solutions on '+m(`[0,${t+1}\\cdot 2\\pi)`),t+1),
        make('Số nghiệm trên '+m(`[-${t}\\cdot2\\pi,${t}\\cdot2\\pi)`), 'Number of solutions on '+m(`[-${t}\\cdot2\\pi,${t}\\cdot2\\pi)`),2*t)
      ]];
    }
  ],
  space: [
    (a,b,c) => {
      const x=a+2,y=b+3,z=c+4;
      return [['Một hình hộp chữ nhật có ba cạnh xuất phát từ cùng một đỉnh dài ' + m(x)+', '+m(y)+' và '+m(z)+' cm.',
        'A rectangular box has edge lengths ' + m(x)+', '+m(y)+' and '+m(z)+' cm at one corner.'], [
        p('Thể tích hình hộp (cm³)', 'Box volume (cm³)', x*y*z, `${x}\\cdot${y}\\cdot${z}`, 'Nhân ba kích thước vuông góc.', 'Multiply the three perpendicular dimensions.'),
        p('Bình phương độ dài đường chéo không gian (cm²)', 'Squared space diagonal (cm²)', x*x+y*y+z*z, `${x}^2+${y}^2+${z}^2`, 'Áp dụng định lý Pythagore cho đường chéo đáy rồi cho đường chéo khối.', 'Apply Pythagoras first to a face diagonal and then to the space diagonal.'),
        p('Diện tích toàn phần (cm²)', 'Total surface area (cm²)', 2*(x*y+y*z+z*x), `2(${x}\\cdot${y}+${y}\\cdot${z}+${z}\\cdot${x})`, 'Có ba cặp mặt đối diện bằng nhau.', 'The box has three pairs of equal opposite faces.'),
        p('Thể tích tứ diện tạo bởi đỉnh đó và ba đỉnh kề nó (cm³)', 'Volume of the tetrahedron made from that vertex and its three neighbours (cm³)', f(x*y*z,6),
          `\\dfrac{${x}\\cdot${y}\\cdot${z}}{6}`, 'Đáy là tam giác vuông diện tích bằng nửa tích hai cạnh. Thể tích bằng một phần ba tích diện tích đáy và chiều cao.', 'The base is a right triangle with half the product of its legs as area. Take one third of base area times height.')
      ]];
    },
    (a,b,c) => {
      const r=a+2,h=b+c+6,k=2+b%3;
      return [['Một bình hình nón có đỉnh hướng xuống, bán kính miệng ' + m(r) + ' cm, chiều cao ' + m(h) +
          ' cm. Mực chất lỏng bằng ' + m('1/'+k) + ' chiều cao bình.',
        'A cone-shaped vessel points downwards, has a rim radius of ' + m(r) + ' cm and is ' + m(h) +
          ' cm high. The liquid reaches ' + m('1/'+k) + ' of the full height.'], [
        p('Bán kính mặt thoáng (cm)', 'Radius of the liquid surface (cm)', f(r,k), `\\dfrac{${r}}{${k}}`, 'Hai tam giác qua trục đồng dạng, nên bán kính tỉ lệ với chiều cao.', 'The axial triangles are similar, so radius scales with height.'),
        p('Tỉ số thể tích chất lỏng trên dung tích bình', 'Fraction of the vessel’s capacity occupied by liquid', f(1,k**3), `\\left(\\dfrac{1}{${k}}\\right)^3`, 'Hai khối nón đồng dạng, thể tích tỉ lệ với lập phương tỉ số độ dài.', 'The cones are similar, so their volumes scale as the cube of the length ratio.'),
        p('Thể tích chất lỏng chia cho π (cm³)', 'Liquid volume divided by π (cm³)', f(r*r*h,3*k**3), `\\dfrac{${r}^2\\cdot${h}}{3\\cdot${k}^3}`,
          'Lấy thể tích toàn bình theo công thức khối nón, rồi nhân tỉ số thể tích.', 'Find full capacity using the cone formula and multiply by the volume ratio.')
      ]];
    }
  ],
  xyz: [
    (a,b,c) => {
      const x=a+2, z=b+3, r=c+4, d=2;
      return [['Cho mặt cầu ' + m(`(x-${x})^2+(y+${b})^2+(z-${z})^2=${r*r}`) + ' và mặt phẳng ' + m(`z=${z+d}`) + '.',
        'Consider the sphere ' + m(`(x-${x})^2+(y+${b})^2+(z-${z})^2=${r*r}`) + ' and the plane ' + m(`z=${z+d}`) + '.'], [
        p('Tung độ tâm mặt cầu', 'y-coordinate of the sphere centre', -b, `-${b}`, 'Đưa số hạng theo y về dạng bình phương của y trừ một hằng số.', 'Read the y-term as the square of y minus a constant.'),
        p('Bình phương bán kính đường tròn thiết diện', 'Squared radius of the circular section', r*r-d*d, `${r}^2-${d}^2`,
          'Chiếu tâm mặt cầu vuông góc xuống mặt phẳng. Dùng Pythagore với bán kính mặt cầu và khoảng cách tới mặt phẳng.', 'Project the centre orthogonally onto the plane and use Pythagoras with the sphere radius and plane distance.'),
        p('Tọa độ z nhỏ nhất của một điểm trên mặt cầu', 'Smallest z-coordinate on the sphere', z-r, `${z}-${r}`, 'Đi từ tâm theo phương z âm một đoạn bằng bán kính.', 'Move from the centre in the negative z-direction by one radius.'),
        p('Độ dài đoạn nối hai điểm có z lớn nhất và nhỏ nhất', 'Distance between the points with greatest and least z', 2*r, `2\\cdot${r}`, 'Hai điểm nằm ở hai đầu của một đường kính thẳng đứng.', 'The points are endpoints of a vertical diameter.')
      ]];
    },
    (a,b,c) => {
      const x=a+1,y=b+2,z=c+1, s=a+b+c;
      return [['Trong không gian, cho điểm ' + m(`P(${x};${y};${z})`) + ' và mặt phẳng ' + m(`x+2y+2z=${s}`) + '.',
        'In space, take point ' + m(`P(${x};${y};${z})`) + ' and plane ' + m(`x+2y+2z=${s}`) + '.'], [
        p('Khoảng cách từ P đến mặt phẳng', 'Distance from P to the plane', f(x+2*y+2*z-s,3),
          `\\dfrac{|${x}+2\\cdot${y}+2\\cdot${z}-${s}|}{\\sqrt{1^2+2^2+2^2}}`,
          'Chia giá trị tuyệt đối của vế trái phương trình chuẩn hóa tại P cho độ dài véc-tơ pháp tuyến.', 'Divide the absolute plane expression at P by the length of the normal.'),
        p('Hoành độ hình chiếu vuông góc của P lên mặt phẳng', 'x-coordinate of the orthogonal projection of P', f(9*x-(x+2*y+2*z-s),9),
          `${x}-\\dfrac{${x}+2\\cdot${y}+2\\cdot${z}-${s}}{9}`,
          'Trừ khỏi P một bội của véc-tơ pháp tuyến $(1;2;2)$. Tìm bội đó bằng cách thay hình chiếu vào phương trình mặt phẳng.', 'Subtract a multiple of normal vector $(1;2;2)$ from P and solve for the multiple by substituting into the plane equation.'),
        p('Hoành độ giao điểm của mặt phẳng với Ox', 'x-intercept of the plane', s, `x=${s}`,
          'Trên Ox, hai tọa độ còn lại đều bằng 0.', 'On the x-axis the other two coordinates both vanish.')
      ]];
    }
  ],
  count: [
    (a,b,c) => {
      const u=a%6+4,v=b%6+4,k=c%2+3;
      const all=C(u+v,k), only=C(v,k);
      return [['Một đội chọn ' + m(k) + ' người từ ' + m(u) + ' thành viên nhóm A và ' + m(v) +
          ' thành viên nhóm B. Mỗi người phân biệt và không xét thứ tự chọn.',
        'A team chooses ' + m(k) + ' people from ' + m(u) + ' members of group A and ' + m(v) +
          ' members of group B. People are distinct and order is irrelevant.'], [
        p('Số cách có đúng một người thuộc nhóm A', 'Selections with exactly one person from group A', u*C(v,k-1), `${u}\\binom{${v}}{${k-1}}`, 'Chọn riêng người nhóm A và các thành viên nhóm B theo quy tắc nhân.', 'Choose an A member and the required B members separately, then multiply.'),
        p('Số cách có ít nhất một người thuộc nhóm A', 'Selections with at least one person from group A', all-only, `\\binom{${u+v}}{${k}}-\\binom{${v}}{${k}}`, 'Lấy tổng số cách trừ các cách chỉ gồm người nhóm B.', 'Subtract selections consisting entirely of B members from the total.'),
        p('Số cách có người từ cả hai nhóm', 'Selections including people from both groups', all-only-C(u,k), `\\binom{${u+v}}{${k}}-\\binom{${v}}{${k}}-\\binom{${u}}{${k}}`, 'Bỏ hai trường hợp chỉ chọn từ một nhóm.', 'Remove the two cases in which everyone comes from one group.'),
        p('Số cách có hai người được chỉ định trước ở hai nhóm', 'Selections containing two specified people, one from each group', C(u+v-2,k-2), `\\binom{${u+v-2}}{${k-2}}`, 'Giữ cố định hai người đã chỉ định, sau đó chọn đủ số người còn lại.', 'Keep the two named people and fill the remaining places.')
      ]];
    },
    (a,b,c) => {
      const n=a%4+5, k=b%3+2, u=c+2;
      return [['Khai triển nhị thức ' + m(`(${u}+x)^{${n}}`) + '.',
        'Consider the expansion of ' + m(`(${u}+x)^{${n}}`) + '.'], [
        p('Hệ số của ' + m(`x^{${k}}`), 'Coefficient of ' + m(`x^{${k}}`),
          C(n,k)*u**(n-k), `\\binom{${n}}{${k}}${u}^{${n-k}}`,
          'Chọn k thừa số đóng góp x. Mỗi thừa số còn lại đóng góp hằng số.',
          'Choose k factors to supply x. Each remaining factor supplies the constant.'),
        p('Tổng tất cả các hệ số', 'Sum of all coefficients', (u+1)**n, `(${u}+1)^{${n}}`,
          'Thay $x=1$ để mỗi lũy thừa của x có giá trị 1.', 'Set $x=1$ so each power of x has value 1.'),
        p('Tổng hệ số của các lũy thừa chẵn (kể cả hệ số tự do)', 'Sum of coefficients of even powers, including the constant',
          ((u+1)**n+(u-1)**n)/2, `\\dfrac{(${u}+1)^{${n}}+(${u}-1)^{${n}}}{2}`,
          'Lấy trung bình hai giá trị tại $x=1$ và $x=-1$ để triệt tiêu các hạng tử bậc lẻ.',
          'Average the values at $x=1$ and $x=-1$ to cancel the odd powers.')
      ]];
    }
  ],
  prob: [
    (a,b,c) => {
      const x=a+4,y=b+4,redA=c%3+1,redB=c%4+2,n=x+y;
      return [['Có ' + m(x) + ' sản phẩm từ dây chuyền I, gồm ' + m(redA) + ' sản phẩm lỗi. Có ' + m(y) + ' sản phẩm từ dây chuyền II, gồm ' +
          m(redB) + ' sản phẩm lỗi. Chọn ngẫu nhiên đều một sản phẩm trong kho.',
        'Line I supplies ' + m(x) + ' items, of which ' + m(redA) + ' are defective. Line II supplies ' + m(y) + ' items, of which ' +
          m(redB) + ' are defective. Pick one item uniformly from the combined stock.'], [
        p('Xác suất chọn được sản phẩm lỗi', 'Probability of choosing a defective item', f(redA+redB,n),
          `\\dfrac{${redA}+${redB}}{${n}}`, 'Đếm tổng số sản phẩm lỗi của cả hai dây chuyền.', 'Count defective items across both lines.'),
        p('Xác suất sản phẩm từ dây chuyền II, biết sản phẩm bị lỗi', 'Probability the item came from line II given that it is defective',
          f(redB,redA+redB), `\\dfrac{${redB}}{${redA}+${redB}}`, 'Thu hẹp không gian mẫu về nhóm sản phẩm lỗi.', 'Restrict the sample space to defective items.'),
        p('Xác suất sản phẩm vừa từ dây chuyền I vừa bị lỗi', 'Probability the item is both from line I and defective',
          f(redA,n), `\\dfrac{${redA}}{${n}}`, 'Đếm số sản phẩm đồng thời thỏa cả hai điều kiện, trên toàn bộ kho.', 'Count items meeting both conditions out of the entire stock.'),
        p('Xác suất sản phẩm bị lỗi, biết sản phẩm từ dây chuyền II', 'Probability the item is defective given it came from line II',
          f(redB,y), `\\dfrac{${redB}}{${y}}`, 'Thu hẹp không gian mẫu về các sản phẩm của dây chuyền II.', 'Restrict the sample space to items from line II.')
      ]];
    },
    (a,b,c) => {
      const x=a+2, y=b+c+3, n=x+y;
      return [['Hộp có ' + m(x) + ' bi xanh và ' + m(y) + ' bi đỏ. Rút ngẫu nhiên hai bi liên tiếp không hoàn lại.',
        'A box contains ' + m(x) + ' blue and ' + m(y) + ' red marbles. Draw two at random without replacement.'], [
        p('Xác suất hai bi cùng màu', 'Probability of two of the same colour', f(C(x,2)+C(y,2),C(n,2)),
          `\\dfrac{\\binom{${x}}{2}+\\binom{${y}}{2}}{\\binom{${n}}{2}}`, 'Đếm các cặp toàn xanh hoặc toàn đỏ rồi chia số cặp có thể.', 'Count all-blue and all-red pairs and divide by the total number of pairs.'),
        p('Xác suất bi xanh xuất hiện ở lượt đầu, biết hai bi cùng màu', 'Probability the first marble is blue given both have the same colour',
          f(C(x,2),C(x,2)+C(y,2)), `\\dfrac{\\binom{${x}}{2}}{\\binom{${x}}{2}+\\binom{${y}}{2}}`,
          'Chỉ xét các cặp cùng màu. Điều kiện cần tương ứng với cặp toàn xanh.', 'Within the same-colour pairs, precisely the all-blue pairs qualify.'),
        p('Xác suất bi xanh rồi đến bi đỏ', 'Probability of blue followed by red', f(x*y,n*(n-1)), `\\dfrac{${x}}{${n}}\\cdot\\dfrac{${y}}{${n-1}}`,
          'Nhân xác suất rút bi xanh với xác suất có điều kiện rút bi đỏ ở lượt sau.', 'Multiply the probability of blue by the conditional probability of red on the second draw.'),
        p('Xác suất có ít nhất một bi xanh', 'Probability of at least one blue marble', f(C(n,2)-C(y,2),C(n,2)),
          `1-\\dfrac{\\binom{${y}}{2}}{\\binom{${n}}{2}}`, 'Dùng biến cố đối là cả hai bi đều đỏ.', 'Use the complementary event of two red marbles.')
      ]];
    }
  ],
  data: [
    (a,b,c) => {
      const x=a%5+2,y=b%6+4,z=c%6+2,n=x+y+z, low=a+1, mid=low+3, high=mid+4;
      const tableVi = `\n\n| Số phút | ${low} | ${mid} | ${high} |\n| --- | ---: | ---: | ---: |\n| Số học sinh | ${x} | ${y} | ${z} |`;
      const tableEn = `\n\n| Minutes | ${low} | ${mid} | ${high} |\n| --- | ---: | ---: | ---: |\n| Students | ${x} | ${y} | ${z} |`;
      return [['Bảng ghi thời gian hoàn thành một bài của một nhóm học sinh.'+tableVi,
        'The table shows the time a group of students took to finish a task.'+tableEn], [
        p('Thời gian trung bình (phút)', 'Mean time (minutes)', f(low*x+mid*y+high*z,n),
          `\\dfrac{${low}\\cdot${x}+${mid}\\cdot${y}+${high}\\cdot${z}}{${n}}`, 'Mỗi thời gian xuất hiện theo tần số tương ứng.', 'Weight each time by its frequency.'),
        p('Tỉ số học sinh cần ít nhất ' + m(mid) + ' phút so với cả nhóm', 'Fraction of students taking at least ' + m(mid) + ' minutes',
          f(y+z,n), `\\dfrac{${y}+${z}}{${n}}`, 'Cộng hai tần số của các mức thời gian đạt ngưỡng.', 'Add the frequencies at or above the threshold.'),
        p('Tổng số phút của nhóm', 'Total time for the group (minutes)', low*x+mid*y+high*z, `${low}\\cdot${x}+${mid}\\cdot${y}+${high}\\cdot${z}`,
          'Nhân mỗi mức thời gian với số học sinh ở mức đó rồi cộng.', 'Multiply each time by its frequency and sum.'),
        p('Khoảng biến thiên của thời gian (phút)', 'Range of the recorded times (minutes)', high-low, `${high}-${low}`, 'Lấy thời gian lớn nhất trừ thời gian nhỏ nhất.', 'Subtract the smallest time from the largest.')
      ]];
    },
    (a,b,c) => {
      const x=100*(a+1),y=100*(b+1),r=c%5+1,first=2*r+5, second=3*r+7;
      const t=(l,g)=>`\n\n| ${l} | A | B |\n| --- | ---: | ---: |\n| ${g[0]} | ${x} | ${y} |\n| ${g[1]} | ${first}% | ${second}% |`;
      return [['Hai nhóm cùng tham gia khảo sát sử dụng xe buýt.'+t('Nhóm',['Số người','Tỉ lệ đi xe buýt']),
        'Two groups take part in a survey on bus use.'+t('Group',['People','Percentage taking the bus'])], [
        p('Tỉ lệ chung đi xe buýt (đơn vị %, chỉ ghi số)', 'Overall share taking the bus (percentage number)',
          f(x*first+y*second,x+y), `\\dfrac{${x}\\cdot${first}+${y}\\cdot${second}}{${x+y}}`,
          'Tính trung bình có trọng số theo quy mô hai nhóm.', 'Average the rates with the group sizes as weights.'),
        p('Chênh lệch tỉ lệ B trừ A (điểm phần trăm)', 'Group B rate minus group A rate (percentage points)',
          second-first, `${second}-${first}`, 'Trừ trực tiếp hai tỉ lệ tính theo phần trăm.', 'Subtract the two percentage rates.'),
        p('Tỉ số số người đi xe buýt ở A trên số người đi xe buýt ở B', 'Ratio of bus users in A to bus users in B',
          f(x*first,y*second), `\\dfrac{${x}\\cdot${first}/100}{${y}\\cdot${second}/100}`,
          'Nhân quy mô từng nhóm với tỉ lệ nhóm đó rồi chia hai kết quả.', 'Find each group’s bus users from its size and percentage, then take their ratio.')
      ]];
    }
  ],
  logic: [
    (a,b,c) => {
      const n=10*a+b+c+40,u=2+b%3,v=u+1;
      const A=Math.floor(n/u),B=Math.floor(n/v),both=Math.floor(n/(u*v));
      return [['Người quản lý đánh số các kiện hàng từ 1 đến ' + m(n) + '. Kiện có số chia hết cho ' + m(u) +
          ' được gắn nhãn A. Kiện có số chia hết cho ' + m(v) + ' được gắn nhãn B.',
        'Packages are numbered from 1 to ' + m(n) + '. Multiples of ' + m(u) +
          ' get label A. Multiples of ' + m(v) + ' get label B.'], [
        p('Số kiện có cả hai nhãn', 'Packages with both labels', both, `\\left\\lfloor\\dfrac{${n}}{${u*v}}\\right\\rfloor`,
          'Hai số liên tiếp nguyên tố cùng nhau. Kiện có hai nhãn khi số của nó chia hết cho tích hai số.', 'Consecutive integers are coprime. A package gets both labels exactly when its number is a multiple of their product.'),
        p('Số kiện có đúng một nhãn', 'Packages with exactly one label', A+B-2*both, `${A}+${B}-2\\cdot${both}`,
          'Cộng hai số lượt gắn nhãn rồi trừ hai lần số kiện được gắn cả hai nhãn.', 'Count all label placements and subtract twice the number carrying both labels.'),
        p('Số kiện không có nhãn', 'Unlabelled packages', n-A-B+both, `${n}-(${A}+${B}-${both})`,
          'Dùng nguyên lý bao hàm–loại trừ để đếm hợp rồi lấy phần bù.', 'Use inclusion–exclusion to count the union, then take its complement.'),
        p('Số kiện có nhãn A nhưng không có nhãn B', 'Packages with label A only', A-both, `${A}-${both}`,
          'Trong nhóm được gắn A, bỏ những kiện mang thêm nhãn B.', 'From the A group remove packages also marked B.')
      ]];
    },
    (a,b,c) => {
      const u=a+2, goal=c+2, initial=b+3, max=u*goal+initial;
      return [['Một bộ điều khiển bắt đầu ở mức ' + m(initial) + '. Mỗi lần bấm, mức tăng đúng ' + m(u) +
          '. Có thể dừng sau bất kỳ số lần bấm nguyên không âm nào.',
        'A controller starts at level ' + m(initial) + '. It rises by exactly ' + m(u) +
          ' on each press. It can stop after any nonnegative integer number of presses.'], [
        p('Số lần bấm ít nhất để vượt mức ' + m(max-1), 'Fewest presses to exceed level ' + m(max-1),
          goal, `\\left\\lfloor\\dfrac{${max-1}-${initial}}{${u}}\\right\\rfloor+1`,
          'Giải bất phương trình nghiêm theo số lần bấm, rồi lấy số nguyên nhỏ nhất thỏa mãn.',
          'Solve the strict inequality in the number of presses and take the least integer that satisfies it.'),
        p('Mức lớn nhất có thể đạt mà không vượt quá ' + m(max-1), 'Greatest reachable level at most ' + m(max-1),
          max-u, `${initial}+${u}\\left\\lfloor\\dfrac{${max-1}-${initial}}{${u}}\\right\\rfloor`,
          'Lấy số lần bấm nguyên lớn nhất dưới ngưỡng rồi thay vào công thức mức.',
          'Take the largest admissible integer number of presses and substitute into the level formula.'),
        p('Số mức đạt được từ ' + m(initial+1) + ' đến ' + m(max) + ', tính cả hai đầu',
          'Number of reachable levels from ' + m(initial+1) + ' through ' + m(max),
          goal, `\\left\\lfloor\\dfrac{${max}-${initial}}{${u}}\\right\\rfloor`,
          'Mức ban đầu bị loại. Mỗi lần bấm từ 1 đến số lần tối đa cho một mức phân biệt.',
          'The initial level is excluded. Each positive press count up to the maximum gives one distinct level.')
      ]];
    }
  ]
};

module.exports = { models, f, m };
