/* This summary uses the active profile only. Nothing is posted to the journey API. */
(function (root, plan) {
  'use strict';
  var prompts = {
    vi: ['Con cho ví dụ về % nhé?', 'Ở bài %, chỗ nào khó nhất?', 'Con sẽ giảng % thế nào?', 'Con dùng % ở đâu?', 'Bài % có gì vui?', 'Con kiểm tra kết quả bài % thế nào?', 'Con muốn hỏi gì về %?', 'Con nhớ nhất điều gì về %?'],
    en: ['Can you give an example of %?', 'What was tricky about %?', 'How would you teach %?', 'Where could you use %?', 'What was fun about %?', 'How did you check your work on %?', 'What would you ask about %?', 'What stood out about %?']
  };
  function note(doc, index, mistakes, now, name, lang) {
    var vi = lang === 'vi', w = plan.week(doc, now), latest = Object.create(null);
    if (!w.days) return vi ? 'Tuần này mình thử chọn một bài con thích rồi cùng học nhé!' : 'Let’s pick a lesson you like and try it together this week!';
    (Array.isArray(doc.log) ? doc.log : []).forEach(function (e) {
      if (!e || !index[e.l] || !(e.m > 0 && e.g >= 0 && e.t >= w.start && e.t <= now)) return;
      if (!latest[e.l] || e.t > latest[e.l].t) latest[e.l] = { t: e.t, score: 10 * e.g / e.m };
    });
    var tested = Object.keys(latest), finished = w.completed.filter(function (id) { return index[id]; });
    var trouble = new Set(tested.filter(function (id) { return latest[id].score < 6.5; }));
    mistakes.forEach(function (x) { if (!x.fixed && index[x.l]) trouble.add(x.l); });
    var weak = Array.from(trouble).slice(0, 3);
    var good = tested.filter(function (id) { return latest[id].score >= 8; });
    var topics = Array.from(new Set(weak.concat(finished, tested))), monday = new Date(w.start + 7 * 3600000);
    var date = monday.toLocaleDateString(vi ? 'vi-VN' : 'en-GB', { timeZone: 'UTC' });
    var count = w.completed.length, who = name || (vi ? 'Con' : 'Your child');
    var intro = (vi ? 'Từ thứ Hai ' : 'Since Monday ') + date + ', ' + who +
      (vi ? ' học ' + w.days + ' ngày, xong ' + count + ' bài' :
        ' studied on ' + w.days + (w.days === 1 ? ' day' : ' days') + ' and finished ' + count + (count === 1 ? ' lesson' : ' lessons'));
    function compose(size, limit) {
      function title(id) {
        var words = index[id].title.split(/\s+/);
        return words.slice(0, size).join(' ') + (words.length > size ? '…' : '');
      }
      function list(ids) { return ids.slice(0, limit).map(title).join(', ') + (ids.length > limit ? '…' : ''); }
      var lines = [intro + (finished.length ? ' · ' + list(finished) : '') + '.'];
      if (good.length) lines.push((vi ? 'Làm tốt · ' : 'Strengths · ') + list(good));
      if (weak.length) lines.push((vi ? 'Cùng ôn · ' : 'Revisit · ') + list(weak));
      if (topics.length) [0, 1, 2].forEach(function (i) {
        var prompt = prompts[lang][(Math.floor(w.start / 6048e5) + i) % 8];
        lines.push('• ' + prompt.replace('%', title(topics[i % topics.length])));
      });
      lines.push(vi ? 'Bố mẹ nhớ khen con đã kiên trì nhé!' : 'Remember to praise the effort your child put in this week!');
      return lines.join('\n');
    }
    var text = compose(20, 20);
    for (var size = 9; size > 0 && text.split(/\s+/).length >= 120; size--) text = compose(size, 3);
    return text;
  }
  if (!root) { module.exports = note; return; }
  var vi = document.documentElement.lang === 'vi';
  function mount(app, index) {
    function button(el, label, fn) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn btn-outline'; b.textContent = label; b.onclick = fn;
      el.appendChild(b);
      return b;
    }
    var open = button(app.querySelector('#jr-week') || app, vi ? '📋 Tóm tắt tuần cho bố mẹ' : '📋 Weekly note for parents', function () {
      var profile = root.lmMe && root.lmMe.cur(), dlg = document.createElement('dialog');
      var text = note(root.lmJournal.doc(), index, root.lmMistakes.read(), Date.now(), profile && profile.name, vi ? 'vi' : 'en');
      dlg.id = 'week-note';
      dlg.setAttribute('aria-label', open.textContent);
      var body = document.createElement('p'), privacy = document.createElement('small');
      body.textContent = text;
      privacy.textContent = vi ? 'Tóm tắt này làm từ tiến độ trên máy này. Chỉ gửi đi khi bạn bấm nút.' : 'Based on progress on this device. Shared only when you choose.';
      dlg.append(body, privacy);
      var actions = document.createElement('div');
      actions.className = 'tool-actions';
      dlg.appendChild(actions);
      button(actions, vi ? 'Chép' : 'Copy', function () {
        var b = this;
        function manual() { root.prompt(open.textContent, text); }
        if (!navigator.clipboard) return manual();
        navigator.clipboard.writeText(text).then(function () { b.textContent = vi ? 'Đã chép' : 'Copied'; }, manual);
      });
      if (navigator.share) button(actions, vi ? 'Gửi qua Zalo' : 'Share via Zalo', function () {
        navigator.share({ text: text }).catch(function (e) { if (e.name !== 'AbortError') root.prompt(open.textContent, text); });
      });
      button(actions, vi ? 'In' : 'Print', function () { root.print(); });
      button(actions, vi ? 'Đóng' : 'Close', function () { dlg.close(); });
      dlg.onclose = function () { dlg.remove(); open.focus(); };
      document.body.appendChild(dlg);
      dlg.showModal();
    });
  }
  root.lmWeekNote = { mount: mount };
})(typeof window === 'object' ? window : null, typeof window === 'object' ? window.lmPlan : require('./plan'));
