/* One drawing routine for the static page, print and live changes. No page data is evaluated. */
(function () {
  'use strict';
  const ink = '#19364a', blue = '#aadfed', gold = '#ffda68', accent = '#b23529';
  const line = (x, y, X, Y, dashed = false, colour = ink) =>
    `<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${colour}"${dashed ? ' stroke-dasharray="5 5"' : ''}/>`;
  const region = (pts, fill) => `<polygon points="${pts}" fill="${fill}" stroke="${ink}"/>`;
  const rect = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${ink}"/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="5" stroke="white" fill="${accent}"/>`;
  const label = (x, y, t, size = 17) =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="650" text-anchor="middle" fill="${ink}" stroke="none">${t}</text>`;
  const corner = (x, y, dir = 1) => `<path d="M${x} ${y-10}h${dir*10}v10" fill="none" stroke="${ink}"/>`;

  // Values are in the units of the exercise. Drawings use a 420 by 230 viewBox.
  const models = {
    shear: {
      range: [0, 5, 1, 2], unit: ' cm',
      name: ['Độ dịch sang phải', 'Shift to the right'],
      challenge: ['Dịch 4 cm. Phần tam giác vàng có vừa vào chỗ nét đứt?', 'Shift by 4 cm. Will the gold triangle fit the dashed outline?'],
      describe: ['Hình bình hành đáy 6 cm, cao 3 cm. Tam giác trái có thể dời sang phải.', 'Parallelogram with base 6 cm and height 3 cm. Move the left triangle to the right.'],
      draw(v, vi) {
        const x = 45 + 30*v, r = x + 180;
        const cut = v ? region(`45,163 ${x},73 ${x},163`, gold) + line(x,73,x,163,true,accent)
          + line(r,73,r,163,true) + line(225,163,r,163,true) : '';
        return {
          svg: region(`45,163 ${x},73 ${r},73 225,163`,blue) + cut + corner(x,163)
            + line(45,73,45,163,true) + line(45,73,x,73,true,'#80909b') + dot(x,73)
            + label(20,125,'3 cm',15) + label(135,190,'6 cm') + label(x+90,54,'6 cm')
            + (v ? label((45+x)/2,54,v) : ''),
          result: (vi ? 'Diện tích' : 'Area') + ' = 6 × 3 = 18 cm²',
          hit: v === 4, note: vi ? 'Hai tam giác khớp nhau. Đáy và chiều cao vẫn giữ nguyên.' : 'The pieces match. The base and height have stayed the same.'
        };
      }
    },
    median: {
      range: [1, 9, 1, 3], unit: ' m',
      name: ['Khoảng cách BM', 'Distance BM'],
      challenge: ['Tìm vị trí cọc M để hai phần đất rộng bằng nhau.', 'Place stake M so the two plots have equal area.'],
      describe: ['Cọc M trượt trên đáy BC dài 10 m. Hai tam giác có chung chiều cao 6 m.', 'M moves along the 10 m base BC. The two triangles share a height of 6 m.'],
      draw(v, vi) {
        const x = 80 + 26*v;
        return {
          svg: region(`184,32 80,188 ${x},188`,blue) + region(`184,32 ${x},188 340,188`,gold)
            + line(184,32,184,188,true) + corner(184,188)
            + line(53,32,173,32,true) + line(53,188,77,188,true) + line(53,32,53,188)
            + label(28,116,'6 m') + label(184,22,'A') + label(73,212,'B') + label(347,212,'C')
            + label(x,212,'M') + line(184,32,x,188,false,accent) + dot(x,188),
          result: `S(ABM) = ${3*v} m²   ·   S(AMC) = ${3*(10-v)} m²`,
          hit: v === 5, note: vi ? 'M là trung điểm. Mỗi phần có diện tích 15 m².' : 'M is the midpoint. Each plot covers 15 m².'
        };
      }
    },
    tiles: {
      range: [1, 8, 1, 4], unit: ' cm',
      name: ['Cạnh hình vuông bị cắt (b)', 'Side of the removed square, b'],
      challenge: ['Tìm b để phần còn lại có diện tích 64 cm².', 'Find b so that the remaining area is 64 cm².'],
      describe: ['Mảnh chữ L bên trái ghép thành hình chữ nhật bên phải bằng cách xoay phần vàng.', 'Rotate the gold piece of the L on the left to make the rectangle on the right.'],
      draw(v, vi) {
        const h = 10-v, w = 10+v, top = 110-5*h;
        return {
          svg: line(38,60,138,60,true) + line(138,60,138,160,true) + rect(38,60+10*v,100,10*h,blue) + rect(38,60,10*h,10*v,gold)
            + label(88,185,10) + label(38+5*h,48,h) + label(138-5*v,48,v)
            + label(20,66+5*v,v) + label(20,166-5*h,h) + label(171,118,'→',29)
            + rect(214,top,100,10*h,blue) + rect(314,top,10*v,10*h,gold)
            + label(264,top-12,10) + label(314+5*v,top-12,v) + label(214+w*5,top+h*10+24,w)
            + label(200,116,h),
          result: `10² − ${v}² = ${h} × ${w} = ${h*w} cm²`,
          hit: v === 6, note: vi ? 'Ghép lại được hình chữ nhật 4 cm × 16 cm.' : 'The rectangle measures 4 cm by 16 cm.'
        };
      }
    },
    hinge: {
      range: [30, 150, 5, 30], unit: '°',
      name: ['Góc mở tại A', 'Opening angle at A'],
      challenge: ['Tìm góc tù cho cùng diện tích với góc 30°.', 'Find the obtuse angle that gives the same area as 30°.'],
      describe: ['Hai thanh AB và AC dài 8 cm và 6 cm. Nét đứt dựng đường cao từ C.', 'Rods AB and AC measure 8 cm and 6 cm. A perpendicular drops from C to the base line.'],
      draw(v, vi, fmt) {
        const a = v*Math.PI/180, c = Math.cos(a), s = Math.sin(a);
        const x = 168+144*c, y = 182-144*s;
        const sign = [30,90,150].includes(v) ? ' = ' : ' ≈ ';
        return {
          svg: '<path d="M43.29 110 A144 144 0 0 1 292.71 110" fill="none" stroke="#8198a1" stroke-dasharray="4 6"/>'
            + region(`168,182 360,182 ${x},${y}`,blue)
            + (v>90 ? line(x,182,168,182,true) : '')
            + line(x,y,x,182,true,accent) + corner(x,182)
            + `<path d="M195 182 A27 27 0 0 0 ${168+27*c} ${182-27*s}" stroke="${accent}" fill="none"/>`
            + dot(168,182) + dot(x,y) + label(x,y-14,'C') + label(368,201,'B') + label(264,224,'8 cm')
            + label(168+72*c-21*s,182-72*s-21*c,'6') + label(168,Math.abs(x-168)<22 ? 224 : 204,v===90 ? 'A = H' : 'A') + (v===90 ? '' : label(x,203,'H',14)),
          result: 'h' + sign + fmt(6*s) + ' cm   ·   S' + sign + fmt(24*s) + ' cm²',
          hit: v === 150, note: vi ? 'Góc 150° cũng cho chiều cao 3 cm và diện tích 12 cm².' : 'At 150° the height is also 3 cm and the area is 12 cm².'
        };
      }
    },
    signed: {
      range: [0, 6, 1, 2], unit: '',
      name: ['Hoành độ giao điểm t', 'Horizontal intercept t'],
      challenge: ['Dịch đường thẳng để tích phân bằng 0.', 'Slide the line until the integral is zero.'],
      describe: ['Đồ thị y = x − t từ 0 đến 6. Vùng trái dưới trục và vùng phải trên trục.', 'Graph of y = x − t from 0 to 6. The left region is below the axis and the right one above it.'],
      draw(v, vi, fmt) {
        const x = 66+48*v, lo = 116+15*v, hi = 116-15*(6-v);
        const L = v*v/2, R = (6-v)**2/2;
        return {
          svg: (v ? region(`66,116 66,${lo} ${x},116`,gold) : '')
            + (v<6 ? region(`${x},116 354,116 354,${hi}`,blue) : '')
            + line(41,116,390,116) + line(66,18,66,218) + line(66,lo,354,hi,false,accent)
            + dot(x,116) + label(51,105,'0') + label(366,136,'6') + label(399,121,'x') + label(49,27,'y')
            + (v>0 ? label(33,lo+9,'−'+v) : '') + (v<6 ? label(373,hi+5,6-v) : '')
            + label(156,37,'y = x'+(v?' − '+v:'')) + label(284,208,'t = '+v)
            + (v>0 && v<6 ? label(x+10,139,v) : ''),
          result: `I = ${fmt(R)} − ${fmt(L)} = ${fmt(R-L)}   ·   S = ${fmt(R)} + ${fmt(L)} = ${fmt(R+L)}`,
          hit: v === 3, note: vi ? 'Hai phần bằng nhau. Tích phân bằng 0 và diện tích bằng 9.' : 'The regions match. The integral is zero and the area is 9.'
        };
      }
    }
  };
  function picture(key, lang, value) {
    const vi = lang === 'vi', m = models[key];
    const fmt = n => Number(n.toFixed(2)).toLocaleString(vi ? 'vi-VN' : 'en-GB');
    const p = m.draw(value, vi, fmt);
    const title = m.describe[vi ? 0 : 1];
    return '<svg viewBox="0 0 420 230" role="img" aria-label="' + title + '" stroke-width="2" stroke-linejoin="round">' +
      '<title>' + title + '</title>' + p.svg + '</svg><div class="area-values">' +
      '<b>' + m.name[vi ? 0 : 1] + ' = ' + value + m.unit + '</b><span>' + p.result + '</span></div>' +
      (p.hit ? '<div class="area-hit">' + (vi ? 'Đúng rồi! ' : 'That’s it! ') + p.note + '</div>' : '');
  }

  function html(key, lang) {
    if (!Object.hasOwn(models, key)) throw new Error('Unknown area model ' + key);
    const i = lang === 'vi' ? 0 : 1, m = models[key], [min,max,step,value] = m.range;
    return '<div class="area-lab" data-area="' + key + '" lang="' + lang + '">' +
      '<div class="area-task"><b>' + ['Bạn thử xem', 'Try it'][i] + '</b> ' + m.challenge[i] + '</div>' +
      '<div class="area-scene" aria-live="polite" aria-atomic="true">' + picture(key, lang, value) + '</div>' +
      '<div class="area-controls" hidden><span>' + min + m.unit + '</span>' +
      `<input type="range" aria-label="${m.name[i]}" min="${min}" max="${max}" step="${step}" value="${value}">` +
      '<span>' + max + m.unit + '</span><button type="button">' + ['Đặt lại','Reset'][i] + '</button></div></div>';
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = { models, html, picture };
    return;
  }
  document.querySelectorAll('.area-lab[data-area]').forEach(root => {
    const slider = root.querySelector('input'), key = root.dataset.area;
    const update = () => {
      const v = Number(slider.value);
      slider.setAttribute('aria-valuetext', v + models[key].unit);
      root.querySelector('.area-scene').innerHTML = picture(key, root.lang, v);
    };
    slider.addEventListener('input', update);
    root.querySelector('button').addEventListener('click', () => {
      slider.value = slider.defaultValue;
      update();
    });
    update();
    root.querySelector('.area-controls').hidden = false;
  });
})();
