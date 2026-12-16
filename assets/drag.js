/* Grade 10 explorations. Only requested after pressing Explore. */
(function (root) {
  'use strict';
  function compute(kind, a, b, c) {
    var x = a[0], y = a[1], u = b[0], v = b[1], h, d, l;
    switch (kind) {
      case 'half': return [x + y <= 3 + 1e-9];
      case 'system': return [x >= 0, y >= 0, x + y <= 4 + 1e-9, x <= 3];
      case 'trig': return [y, x, Math.abs(x) < 1e-8 ? null : y / x];
      case 'sum': return [x + u, y + v, x - u, y - v];
      case 'scale': return [c[0] * x, c[0] * y];
      case 'dot':
        d = x * u + y * v;
        l = Math.hypot(x, y) * Math.hypot(u, v);
        return [d, l ? Math.acos(Math.min(1, Math.max(-1, d / l))) * 180 / Math.PI : null];
      case 'sign':
        h = c[0]; d = c[1] ** 2 - 4 * h * c[2];
        if (!h) return c[1] ? [-c[2] / c[1]] : [];
        if (d < 0) return [];
        return d ? [(-c[1] - Math.sqrt(d)) / (2 * h), (-c[1] + Math.sqrt(d)) / (2 * h)].sort(function (a, b) { return a - b; }) : [-c[1] / (2 * h)];
      case 'line': return [y - v, u - x, x * v - y * u];
      case 'circle': return [(u - x) ** 2 + (v - y) ** 2];
      case 'ellipse': return [Math.hypot(x + 4, y), Math.hypot(x - 4, y)];
    }
    throw Error('drag: ' + kind);
  }
  if (!root) { module.exports = compute; return; }
  var questions = {
    half: ['Khi nào điểm vừa chạm đường biên?', 'When does the point touch the boundary?'],
    system: ['Điểm có thể thoả đúng ba điều kiện không?', 'Can the point meet exactly three conditions?'],
    trig: ['Khi góc vượt 90°, tỉ số nào đổi dấu?', 'Which ratios change sign past 90°?'],
    sum: ['Hai vectơ nào có tổng bằng vectơ không?', 'Which vectors add up to zero?'],
    scale: ['Hướng đổi ra sao khi k đi qua 0?', 'How does direction change as k crosses zero?'],
    dot: ['Bạn làm cho tích vô hướng bằng 0 được không?', 'Can you make the dot product zero?'],
    sign: ['Khi hai nghiệm trùng nhau, dấu thay đổi ra sao?', 'What happens to the signs when two roots meet?'],
    line: ['Làm sao để đường thẳng song song trục tung?', 'How can you make the line vertical?'],
    circle: ['Bạn di chuyển hai điểm thế nào để giữ nguyên bán kính?', 'How could you move both points while keeping the radius?'],
    ellipse: ['Khi một khoảng cách tăng, khoảng cách kia thay đổi ra sao?', 'When one distance increases, what happens to the other?']
  };
  root.lmDrag = function (host, api, kind, vi) {
    var board = api.board, d = document, blue = '#3684ed', orange = '#ec8528', green = '#169965';
    var c = kind === 'sign' ? [1, -5, 6] : [2], pts = [], O = [0, 0];
    var out = d.createElement('output'), ask = d.createElement('p');
    function fmt(n) {
      if (n === null) return vi ? 'không xác định' : 'undefined';
      return Number(n.toFixed(3)).toLocaleString(vi ? 'vi-VN' : 'en-GB', { maximumFractionDigits: 3 });
    }
    function pair(x, y) { return '(' + fmt(x) + (vi ? '; ' : ', ') + fmt(y) + ')'; }
    function pos(pt) { return pt ? [pt.X(), pt.Y()] : O; }
    function point(name, x, y, curve) {
      var p = board.create(curve ? 'glider' : 'point', curve ? [x, y, curve] : [x, y], {
        name: name, size: 6, fillColor: blue, strokeColor: '#fff', showInfobox: false, snapToGrid: !curve, snapSizeX: .5, snapSizeY: .5
      });
      pts.push(p);
      var el = p.rendNode;
      el.setAttribute('tabindex', '0'); el.setAttribute('aria-label', name + (vi ? ', dùng phím mũi tên' : ', use arrow keys'));
      el.addEventListener('keydown', function (ev) {
        if (!/^Arrow/.test(ev.key)) return;
        ev.preventDefault(); ev.stopPropagation();
        var dx = +(ev.key === 'ArrowRight') - (ev.key === 'ArrowLeft');
        var dy = +(ev.key === 'ArrowUp') - (ev.key === 'ArrowDown');
        if (curve) {
          var a = Math.atan2(p.Y() / (kind === 'trig' ? 1 : 3), p.X() / (kind === 'trig' ? 1 : 5)) + (dy - dx) * Math.PI / 36;
          if (kind === 'trig') a = Math.max(0, Math.min(Math.PI, a));
          p.moveTo([(kind === 'trig' ? 1 : 5) * Math.cos(a), (kind === 'trig' ? 1 : 3) * Math.sin(a)]);
        } else p.moveTo([p.X() + dx * .5, p.Y() + dy * .5]);
        board.update();
      }, true);
      return p;
    }
    function draw(type, args, color, dash) {
      return board.create(type, args, { fixed: true, highlight: false, strokeWidth: 2.5, strokeColor: color || blue, dash: dash || 0, withLabel: false });
    }
    function slider(i, name, min, max, step) {
      var tag = d.createElement('label'), input = d.createElement('input');
      input.type = 'range'; input.min = min; input.max = max; input.step = step; input.value = c[i];
      input.oninput = function () { c[i] = +input.value; board.update(); };
      tag.textContent = name + ' '; tag.appendChild(input); host.appendChild(tag);
    }
    var A, B, curve;
    if (kind === 'half' || kind === 'system') {
      var poly = kind === 'half' ? [[-20,-20],[23,-20],[-20,23]] : [[0,0],[3,0],[3,1],[0,4]];
      board.create('polygon', poly, { fixed: true, fillColor: green, fillOpacity: .19,
        vertices: { visible: false, fixed: true }, borders: { strokeColor: green, fixed: true } });
      A = point('M', 1, 1);
    } else if (kind === 'trig' || kind === 'ellipse') {
      var trig = kind === 'trig';
      curve = draw('curve', [function (t) { return (trig ? 1 : 5) * Math.cos(t); }, function (t) { return (trig ? 1 : 3) * Math.sin(t); }, 0, Math.PI * (trig ? 1 : 2)]);
      A = point('M', trig ? .6 : 0, trig ? .8 : 3, curve);
      if (trig) draw('segment', [O, A], orange);
      else { draw('segment', [[-4,0], A], green); draw('segment', [[4,0], A], orange); }
    } else if (kind === 'sign') {
      draw('functiongraph', [function (x) { return c[0] * x * x + c[1] * x + c[2]; }]);
      ['a','b','c'].forEach(function (name, i) { slider(i, name, -7, 7, 1); });
    } else if (kind === 'scale') {
      draw('arrow', [[0,1],[2,1]], blue);
      draw('arrow', [O,[function () { return 2 * c[0]; }, 0]], orange);
      slider(0, 'k', -3, 3, .25);
    } else if (kind === 'line' || kind === 'circle') {
      A = kind === 'line' ? point('A', 1, 3) : point('I', 1, 1);
      B = kind === 'line' ? point('B', 4, 9) : point('M', 4, 5);
      draw(kind, [A, B]);
    } else {
      A = point('A', 3, 1); B = point('B', -1, 3);
      draw('arrow', [O, A], blue); draw('arrow', [O, B], orange);
      if (kind === 'sum') {
        var end = [function () { return A.X() + B.X(); }, function () { return A.Y() + B.Y(); }];
        draw('segment', [A, end], orange, 2); draw('segment', [B, end], blue, 2);
        draw('arrow', [O, end], green); draw('arrow', [B, A], '#ac56ca');
      }
    }
    function update() {
      var a = kind === 'scale' ? [2,0] : pos(A), b = pos(B), r = compute(kind, a, b, c), s;
      var x = a[0], y = a[1], undef = fmt(null);
      function term(n) { return (n < 0 ? ' − ' : ' + ') + fmt(Math.abs(n)); }
      if (kind === 'half' || kind === 'system') {
        var ok = r.every(Boolean);
        A.rendNode.setAttribute('fill', ok ? green : orange);
        var tests = kind === 'half' ? ['x + y = ' + fmt(x+y) + ' ≤ 3'] :
          ['x = ' + fmt(x) + ' ≥ 0','y = ' + fmt(y) + ' ≥ 0','x + y = ' + fmt(x+y) + ' ≤ 4','x = ' + fmt(x) + ' ≤ 3'];
        s = 'M' + pair(x,y) + '\n' + tests.map(function (t,i) { return t + (r[i] ? ' ✓' : ' ✗'); }).join('\n');
      } else if (kind === 'trig') s = 'α ≈ ' + fmt(Math.atan2(y,x)*180/Math.PI) + '° · sin ≈ ' + fmt(r[0]) + ' · cos ≈ ' + fmt(r[1]) + ' · tan ≈ ' + fmt(r[2]);
      else if (kind === 'ellipse') s = 'MF₁ + MF₂ ≈ ' + fmt(r[0]) + ' + ' + fmt(r[1]) + ' ≈ ' + fmt(r[0]+r[1]);
      else if (kind === 'sum') s = 'a + b = ' + pair(r[0],r[1]) + ' · a − b = ' + pair(r[2],r[3]);
      else if (kind === 'scale') s = 'k = ' + fmt(c[0]) + ' · ka = ' + pair(r[0],r[1]);
      else if (kind === 'dot') s = 'a · b = ' + fmt(r[0]) + ' · θ ≈ ' + (r[1] === null ? undef : fmt(r[1]) + '°');
      else if (kind === 'line') s = r[0] || r[1] ? fmt(r[0]) + 'x' + term(r[1]) + 'y' + term(r[2]) + ' = 0' : (vi ? 'Chọn hai điểm khác nhau' : 'Choose distinct points');
      else if (kind === 'circle') s = r[0] ? '(x' + term(-x) + ')² + (y' + term(-y) + ')² = ' + fmt(r[0]) : (vi ? 'Bán kính phải dương' : 'Radius must be positive');
      else {
        var lead = c.find(function (n) { return n !== 0; }) || 0;
        var plus = lead > 0 ? '+' : lead < 0 ? '−' : '0', minus = lead > 0 ? '−' : '+';
        s = 'y = ' + c[0] + 'x²' + term(c[1]) + 'x' + term(c[2]) + '\n' +
          (vi ? 'Dấu từ trái sang phải' : 'Signs from left to right') + ' · ' +
          (r.length === 2 ? plus + ' | 0 | ' + minus + ' | 0 | ' + plus : r.length ? (c[0] ? plus : minus) + ' | 0 | ' + plus : plus) +
          (r.length ? '\nx ≈ ' + r.map(fmt).join(' ; ') : '');
      }
      out.textContent = s;
    }
    out.className = 'drag-read'; ask.className = 'lmg-help';
    ask.textContent = questions[kind][vi ? 0 : 1];
    host.append(out, ask);
    board.on('update', update); board.update();
  };
})(typeof window === 'object' ? window : null);
