/*
 * Lemonmath: photos of written work and the teacher's pen marks on them (window.lmInk).
 * Used by the student page (assets/hw.js: take or pick a photo, make it small enough to send) and by the teacher's
 * classroom (assets/classroom-own.js: look at the photos, mark them with a red or green pen).
 * Pen marks are kept as numbers, never as a new picture: each stroke is { c: 'r' | 'g', p: [x0, y0, x1, y1, ...] } with
 * x and y from 0 to 1000 across the photo, so the marks fit the photo at any size on any screen.
 */
(function () {
  'use strict';
  var d = document, SVG = 'http://www.w3.org/2000/svg';
  var COLOUR = { r: '#d62f2f', g: '#1f9d55' };
  var MAX_SIDE = 1600, MAX_BYTES = 850e3;

  /* a photo from the camera or the gallery, made smaller (longest side 1600 px) and saved as JPEG; the server takes up to 900 kB */
  function shrink(file) {
    return new Promise(function (ok, no) {
      if (!file || !/^image\//.test(file.type || 'image/')) { no(new Error('not_image')); return; }
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var side = MAX_SIDE, q = 0.82, tries = 0;
        var go = function () {
          var s = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight)), w = Math.max(1, Math.round(img.naturalWidth * s)), h = Math.max(1, Math.round(img.naturalHeight * s));
          var c = d.createElement('canvas'); c.width = w; c.height = h;
          var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(img, 0, 0, w, h);
          var data = c.toDataURL('image/jpeg', q), bytes = Math.floor((data.length - 23) * 3 / 4);
          if (bytes > MAX_BYTES && tries < 6) { tries++; if (q > 0.6) q -= 0.1; else side = Math.round(side * 0.8); go(); return; }
          ok({ data: data.replace(/^data:image\/jpeg;base64,/, ''), url: data, w: w, h: h });
        };
        try { go(); } catch (e) { no(e); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); no(new Error('not_image')); };
      img.src = url;
    });
  }

  function path(st) {
    var p = st.p || [], s = '';
    for (var i = 0; i + 1 < p.length; i += 2) s += (i ? ' L' : 'M') + p[i] + ' ' + p[i + 1];
    if (p.length === 2) s += ' L' + (p[0] + 1) + ' ' + p[1];   // a dot
    return s;
  }
  function paint(svg, strokes) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    (strokes || []).forEach(function (st) {
      var e = d.createElementNS(SVG, 'path');
      e.setAttribute('d', path(st)); e.setAttribute('stroke', COLOUR[st.c] || COLOUR.r);
      svg.appendChild(e);
    });
  }
  function layer() {
    var s = d.createElementNS(SVG, 'svg');
    s.setAttribute('viewBox', '0 0 1000 1000'); s.setAttribute('preserveAspectRatio', 'none'); s.setAttribute('class', 'ink-layer'); s.setAttribute('aria-hidden', 'true');
    return s;
  }

  /* a photo with its pen marks, to look at (the student's result, the teacher's list) */
  function view(src, strokes, alt) {
    var box = d.createElement('figure'); box.className = 'ink-box';
    var img = d.createElement('img'); img.src = src; img.alt = alt || ''; img.loading = 'lazy';
    var s = layer(); paint(s, strokes);
    box.appendChild(img); box.appendChild(s);
    return box;
  }

  /* the teacher's pen: red or green, undo, clear. The pen is off until chosen, so a finger can still scroll the page on a phone.
     o = { src, strokes, labels: { red, green, off, undo, clear }, alt, change(strokes) } */
  function editor(o) {
    var strokes = (o.strokes || []).map(function (s) { return { c: s.c, p: s.p.slice() }; }), pen = '', cur = null;
    var wrap = d.createElement('div'); wrap.className = 'ink-ed';
    var L = o.labels || {};
    var bar = d.createElement('div'); bar.className = 'ink-tools'; bar.setAttribute('role', 'toolbar');
    var btn = function (k, label) { var b = d.createElement('button'); b.type = 'button'; b.className = 'ink-t ink-' + k; b.textContent = label; b.setAttribute('data-k', k); bar.appendChild(b); return b; };
    var bR = btn('r', L.red || 'Red pen'), bG = btn('g', L.green || 'Green pen'), bOff = btn('off', L.off || 'Scroll'), bU = btn('undo', L.undo || 'Undo'), bC = btn('clear', L.clear || 'Clear');
    var box = view(o.src, strokes, o.alt), s = box.querySelector('svg');
    s.removeAttribute('aria-hidden');
    wrap.appendChild(bar); wrap.appendChild(box);
    var setPen = function (k) {
      pen = k; box.classList.toggle('pen-on', !!k);
      [bR, bG, bOff].forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-k') === (k || 'off'))); });
    };
    setPen('');
    var tell = function () { paint(s, strokes); bU.disabled = bC.disabled = !strokes.length; if (o.change) o.change(strokes); };
    bU.disabled = bC.disabled = !strokes.length;
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var k = b.getAttribute('data-k');
      if (k === 'r' || k === 'g') setPen(pen === k ? '' : k);
      else if (k === 'off') setPen('');
      else if (k === 'undo') { strokes.pop(); tell(); }
      else if (k === 'clear') { strokes = []; tell(); }
    });
    var at = function (e) {
      var r = s.getBoundingClientRect();
      return [Math.max(0, Math.min(1000, Math.round((e.clientX - r.left) / r.width * 1000))), Math.max(0, Math.min(1000, Math.round((e.clientY - r.top) / r.height * 1000)))];
    };
    s.addEventListener('pointerdown', function (e) {
      if (!pen) return;
      e.preventDefault();
      try { s.setPointerCapture(e.pointerId); } catch (x) {}
      cur = { c: pen, p: at(e) }; strokes.push(cur); paint(s, strokes);
    });
    s.addEventListener('pointermove', function (e) {
      if (!cur) return;
      var q = at(e), n = cur.p.length;
      if (Math.abs(q[0] - cur.p[n - 2]) + Math.abs(q[1] - cur.p[n - 1]) < 4 || n >= 800) return;
      cur.p.push(q[0], q[1]); paint(s, strokes);
    });
    var end = function () { if (!cur) return; cur = null; if (strokes.length > 200) strokes.shift(); tell(); };
    s.addEventListener('pointerup', end); s.addEventListener('pointercancel', end);
    return { el: wrap, strokes: function () { return strokes; } };
  }

  window.lmInk = { shrink: shrink, view: view, editor: editor, paint: paint };
})();
