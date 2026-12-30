/* Choosing bank questions at random, shared by the test builder (teacher.js), the worksheet generator and homework
 * (classroom.js). 30/12/2026, owner: tests made from the same few chapters kept coming back with the same questions.
 *
 *  - One pattern, one ticket. A generated pattern has about 20 copies that differ only in their numbers; drawn question by
 *    question it came up 20 times as often as a question written by hand. Here a pattern is one unit, like any single question.
 *  - Memory. The questions of earlier tests are kept on this device only (localStorage, content fingerprints, no names):
 *    units never used come first, then a known pattern with new numbers, then the questions used longest ago.
 *  - Lessons take turns; a lesson with only seen questions left waits while another chosen lesson still has new ones.
 *  - A second question of a pattern already in the same test comes only when nothing else is left.
 * Tests: node --test tools/test/question-pick.test.js
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.lmPick = api;
})(typeof window === 'undefined' ? globalThis : window, function () {
  'use strict';
  var KEY = 'lm-used-questions', KEEP = 4000;

  /* the same fingerprint as LMWorksheetUse.questionId (assets/tools/worksheet-use.js): it survives a growing bank */
  function fingerprint(value) {
    var json = JSON.stringify(value), a = 2166136261, b = 5381;
    for (var i = 0; i < json.length; i++) { var c = json.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = Math.imul(b, 33) ^ c; }
    return ((a >>> 0) * 2097152 + (b >>> 11)).toString(36);
  }
  function id(it) { return it.$id || (it.$id = fingerprint([it.y, it.q, it.o, it.k, it.a, it.x])); }
  function fam(it) { return it.g && it.sk ? it.l + '|' + it.sk : ''; }
  function famId(it) { return it.$fid || (it.$fid = '~' + fingerprint(it.sk)); }   // without the lesson's number, which can change

  /* the memory of one grade; it never throws: where the browser cannot store (private windows, full storage) it lasts as
     long as the page */
  function memory(grade, storage) {
    if (storage === undefined) { try { storage = window.localStorage; } catch (e) { storage = null; } }
    var page = null;   // what could not be stored
    function read() { if (page) return page; try { var v = JSON.parse(storage.getItem(KEY)); if (v && v.g && v.n >= 0) return v; } catch (e) { /* none yet */ } return { n: 0, g: {} }; }
    function write(all) { try { storage.setItem(KEY, JSON.stringify(all)); page = null; } catch (e) { page = all; } }
    var used = read().g[grade] || {};
    return {
      at: function (key) { return used[key] || 0; },
      has: function (it) { return !!used[id(it)]; },
      size: function () { return Object.keys(used).filter(function (k) { return k.charAt(0) !== '~'; }).length; },
      note: function (items) {
        if (!items.length) return;
        var all = read(), mine = all.g[grade] || {}, n = ++all.n;
        items.forEach(function (it) { mine[id(it)] = n; if (fam(it)) mine[famId(it)] = n; });
        var keys = Object.keys(mine);
        if (keys.length > KEEP) keys.sort(function (a, b) { return mine[a] - mine[b]; }).slice(0, keys.length - KEEP).forEach(function (k) { delete mine[k]; });
        all.g[grade] = used = mine;
        write(all);
      },
      clear: function () { var all = read(); delete all.g[grade]; used = {}; write(all); }
    };
  }

  /**
   * n questions out of list.
   * opt.next    () => number in [0, 1); Math.random by default, a seeded generator for a repeatable worksheet
   * opt.memory  memory(grade), or nothing
   * opt.used    { pattern: 1 } the patterns already in this test; filled in, so the parts of a test share it
   * opt.stats   { same, again }: added up: questions that repeat a pattern of this test / that an earlier test had
   */
  function take(list, n, opt) {
    opt = opt || {};
    var next = opt.next || Math.random, mem = opt.memory, used = opt.used || {}, stats = opt.stats || {};
    var at = function (key) { return mem ? mem.at(key) : 0; };
    var lessons = {}, order = [], res = [];
    list.forEach(function (it) {
      var ls = lessons[it.l];
      if (!ls) { ls = lessons[it.l] = { units: [], by: {}, spare: [] }; order.push(ls); }
      var f = fam(it);
      if (f && ls.by[f]) ls.by[f].items.push(it);
      else { var u = { f: f, items: [it] }; ls.units.push(u); if (f) ls.by[f] = u; }
    });
    function less(a, b) { return a.rank - b.rank || a.age - b.age || a.r - b.r; }
    order.forEach(function (ls) {
      ls.r = next();
      ls.units = ls.units.filter(function (u) {
        // inside a pattern: numbers never used first, then the ones used longest ago
        u.items = u.items.map(function (it) { return { it: it, rank: 0, age: at(id(it)), r: next() }; }).sort(less);
        u.r = next();
        u.age = at(u.f ? famId(u.items[0].it) : id(u.items[0].it));
        u.rank = !u.age ? 0 : u.items[0].age ? 2 : 1;
        if (!u.f || !used[u.f]) return true;
        spare(ls, u, 0);
        return false;
      }).sort(less);
    });
    // the other copies of a pattern, one from each pattern in turn
    function spare(ls, u, from) { u.items.slice(from).forEach(function (x, i) { ls.spare.push({ it: x.it, rank: i, age: x.age, r: u.r }); }); }
    function seen(x) { return x.items ? x.rank === 2 : !!x.age; }   // an earlier test had this very question
    function rounds(head, pull) {
      while (res.length < n) {
        var turn = order.filter(head), fresh = turn.filter(function (ls) { return !seen(head(ls)); });
        turn = (fresh.length ? fresh : turn).sort(function (a, b) { var x = head(a), y = head(b); return x.rank - y.rank || x.age - y.age || a.r - b.r; });
        if (!turn.length) return;
        for (var i = 0; i < turn.length && res.length < n; i++) pull(turn[i]);
      }
    }
    function add(x) { if (x.age) stats.again = (stats.again || 0) + 1; res.push(x.it); }
    rounds(function (ls) { return ls.units[0]; }, function (ls) {
      var u = ls.units.shift();
      if (u.f) { used[u.f] = 1; spare(ls, u, 1); }
      add(u.items[0]);
    });
    order.forEach(function (ls) { ls.spare.sort(less); });
    rounds(function (ls) { return ls.spare[0]; }, function (ls) { stats.same = (stats.same || 0) + 1; add(ls.spare.shift()); });
    return res;
  }

  return { id: id, fam: fam, memory: memory, take: take };
});
