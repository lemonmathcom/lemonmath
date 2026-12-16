/* Seeded, local practice. Coordinates are integers and the displayed key is
   recomputed from the seed, never added to the teachers' question bank. */
(function (root) {
  'use strict';
  var prompts = [
    ['Tìm vectơ AB.', 'Find vector AB.'],
    ['Tính u + v.', 'Find u + v.'],
    ['Tính u − v.', 'Find u − v.'],
    ['Tính ku.', 'Find ku.'],
    ['Tính độ dài u.', 'Find the length of u.'],
    ['Tìm trung điểm AB.', 'Find the midpoint of AB.'],
    ['Tìm trọng tâm tam giác ABC.', 'Find the centroid of triangle ABC.'],
    ['Tính tích vô hướng u · v.', 'Find the dot product u · v.'],
    ['Chọn vectơ vuông góc với u.', 'Which vector is perpendicular to u?']
  ];
  var methods = [
    ['Tìm điểm đầu và điểm cuối của mũi tên.', 'Identify the start and end of the arrow.'],
    ['Ghép hai hoành độ thành một cặp, hai tung độ thành một cặp.', 'Group the horizontal components together and the vertical ones together.'],
    ['Đổi dấu cả hai toạ độ của vectơ đứng sau dấu trừ.', 'Reverse both signs in the vector after the minus sign.'],
    ['Nhân từng toạ độ với cùng một hệ số.', 'Multiply each coordinate by the same factor.'],
    ['Hình dung hai toạ độ là độ dài có dấu theo hai trục.', 'Picture the components as signed steps along the axes.'],
    ['Tìm số nằm chính giữa hai hoành độ, rồi làm tương tự với tung độ.', 'Find the number halfway between the horizontal coordinates. Repeat for the vertical ones.'],
    ['Mỗi đỉnh đóng góp như nhau vào vị trí của trọng tâm.', 'Each vertex contributes equally to the centroid.'],
    ['Nhân các toạ độ cùng vị trí rồi cộng hai tích.', 'Multiply matching coordinates, then add the products.'],
    ['Thử tính tích vô hướng của u với từng vectơ.', 'Test the dot product of u with each vector.']
  ];
  function radical(n) {
    var k = 1;
    for (var i = 2; i*i <= n; i++) while (n % (i*i) === 0) { k *= i; n /= i*i; }
    return n === 1 ? String(k) : (k === 1 ? '' : k) + '\\sqrt{' + n + '}';
  }
  function make(seed, kind, vi) {
    var state = seed >>> 0;
    function rand(n) {
      state = (state + 0x6D2B79F5) >>> 0;
      var z = Math.imul(state ^ state >>> 15, state | 1);
      z ^= z + Math.imul(z ^ z >>> 7, z | 61);
      return Math.floor(((z ^ z >>> 14) >>> 0) * n / 4294967296);
    }
    function coord() { return rand(19) - 9; }
    function pair(x,y) { return '(' + x + (vi ? ';' : ',') + y + ')'; }
    function par(x) { return x < 0 ? '(' + x + ')' : String(x); }
    function tex(x) { return '<span class="tex">' + x + '</span>'; }
    var a,b,c,d,e,f,k;
    do {
      a=coord(); b=coord(); c=coord(); d=coord(); e=coord(); f=coord(); k=rand(7)-3;
    } while (!a || !b || !c || !d || Math.abs(a) === Math.abs(b) || a === c || b === d ||
      !k || k === 1 || (kind === 5 && ((a+c)%2 || (b+d)%2)) ||
      (kind === 6 && ((a+c+e)%3 || (b+d+f)%3 || (c-a)*(f-b)===(d-b)*(e-a))));
    var u = pair(a,b), v = pair(c,d), x, y, answers, work;
    var stem = 'u=' + u + ',\\ v=' + v;
    if (kind === 0 || kind === 5 || kind === 6) stem = 'A'+u+',\\ B'+v;
    if (kind === 0 || kind === 2) {
      var rev = kind === 0;
      x = rev ? c-a : a-c; y = rev ? d-b : b-d;
      work = rev ? pair(c+'-'+par(a),d+'-'+par(b)) : pair(a+'-'+par(c),b+'-'+par(d));
    } else if (kind === 1) {
      x=a+c; y=b+d; work=pair(a+'+'+par(c),b+'+'+par(d));
    } else if (kind === 3) {
      stem = 'u='+u+',\\ k='+k;
      x=k*a; y=k*b; work=pair(k+'\\cdot '+par(a),k+'\\cdot '+par(b));
    } else if (kind === 4) {
      stem = 'u='+u;
      var n = a*a+b*b;
      answers = [radical(n), String(n), String(Math.abs(a)+Math.abs(b)), String(Math.abs(a))];
      work = '\\sqrt{'+par(a)+'^2+'+par(b)+'^2}';
    } else if (kind === 5 || kind === 6) {
      var l = kind === 5 ? 2 : 3;
      if (l === 3) stem += ',\\ C'+pair(e,f);
      x = (a+c+(l===3?e:0))/l; y = (b+d+(l===3?f:0))/l;
      work = pair('\\frac{'+a+'+'+par(c)+(l===3?'+'+par(e):'')+'}{'+l+'}', '\\frac{'+b+'+'+par(d)+(l===3?'+'+par(f):'')+'}{'+l+'}');
    } else if (kind === 7) {
      answers = [a*c+b*d,a*c-b*d,a*d+b*c,a*c,b*d,-a*c-b*d,a*d-b*c].map(String);
      work = par(a)+'\\cdot '+par(c)+'+'+par(b)+'\\cdot '+par(d);
    } else {
      stem = 'u='+u;
      answers = [pair(-b,a),pair(b,a),pair(a,-b),u];
      work = 'u\\cdot(x,y)='+a+'x+'+par(b)+'y=0';
    }
    if (!answers) answers = [pair(x,y),pair(-x,-y),pair(y,x),pair(-x,y),pair(x,-y),pair(a+c,b+d),pair(a-c,b-d),pair(c-a,d-b),pair(a,d),pair(c,b),u,v];
    var options = Array.from(new Set(answers)).slice(0,4);
    if (options.length < 4) return make((seed+1)>>>0, kind, vi);
    var answer = options[0], at = rand(4);
    options[0] = options[at]; options[at] = answer;
    var check = kind === 8 ? tex(par(a)+'\\cdot '+par(-b)+'+'+par(b)+'\\cdot '+par(a)+'=0') + '. ' : '';
    return { seed:seed, kind:kind, args:[a,b,c,d,e,f,k], y:'mc', v:[4,6,7,8].includes(kind)?'TH':'NB',
      q:'<p>'+tex(stem)+'. '+prompts[kind][vi?0:1]+'</p>', o:options.map(tex), k:'ABCD'[at],
      e:'<p>'+methods[kind][vi?0:1]+'</p><p>'+tex(work)+'</p><p>'+check+(vi?'Kết quả là ':'The answer is ')+tex(answer)+'.</p>' };
  }
  if (!root) module.exports = make;
  else root.lmVectorQuestion = make;
})(typeof window === 'object' ? window : null);
