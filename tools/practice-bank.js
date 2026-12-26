'use strict';

const { LEVELS } = require('./render.js');
const { createHash } = require('node:crypto');
const { asksForParameterM } = require('./parameter-m-filter.js');

/*
 * Publish only the topics, levels and positions of questions here. The student
 * loads the existing question files after choosing a set.
 */
function practiceBank(base, extra, needsContext) {
  const index = extra?.idx;
  const chapters = index?.chapters || base.chapters;
  const topicItems = new Map();
  const seen = new Set();
  const normalize = (html) => html.trim().replace(/\s+/g, ' ');

  function add(items, file, lessonId) {
    items.forEach((item, at) => {
      if (item.legacy || !item.e?.trim() || !item.q?.trim() || (file !== 'base' && needsContext.test(item.q)) ||
          asksForParameterM(item.q + ' ' + (item.o || []).join(' '))) return;
      if (item.y === 'mc' && (!/^[A-D]$/.test(item.k) || item.o?.length !== 4)) return;
      if (item.y === 'tf' && (!/^[TF]{4}$/.test(item.k) || item.o?.length !== 4)) return;
      if (item.y === 'sa' && (!/^[+-]?\d+(?:[,.]\d+)?$/.test(item.k) || !Number.isFinite(Number(item.k.replace(',', '.'))))) return;
      if (!['mc', 'tf', 'sa'].includes(item.y)) return;

      const lesson = lessonId(item.l);
      if (lesson === undefined) return;
      const key = JSON.stringify([item.y, normalize(item.q), ...(item.o || []).map(normalize)]);
      const signature = JSON.stringify([lesson, key]);
      if (seen.has(signature)) return;
      seen.add(signature);

      const tags = Array.isArray(item.v) ? item.v : [item.v];
      const level = LEVELS.findLast((tag) => tags.includes(tag)) || '';
      if (!topicItems.has(lesson)) topicItems.set(lesson, []);
      topicItems.get(lesson).push({ file, at, level, key, generated: item.g === 1 });
    });
  }

  const baseIds = index && new Map(chapters.flatMap((ch) => ch.lessons.filter((ls) => ls.b >= 0).map((ls) => [ls.b, ls.i])));
  add(base.items, 'base', (id) => baseIds ? baseIds.get(id) : id);
  if (extra) extra.files.forEach(([chapter, items]) => add(items, String(chapter), (id) => id));

  // A content-based ID keeps recent practice valid when questions are added or reordered.
  const ids = new Map();
  return {
    sources: index?.src || [],
    chapters: chapters.map((ch) => ({
      id: ch.id,
      title: ch.t,
      lessons: ch.lessons.filter((ls) => topicItems.has(ls.i)).map((ls) => ({
        ...(ls.id ? { id: ls.id } : {}),   // T2 "Ôn trộn" (Đợt 2): the practice tool mixes chapters the learner has studied
        title: ls.t,
        items: topicItems.get(ls.i).map(({ file, at, level, key, generated }) => {
          if (!ids.has(key)) ids.set(key, {
            id: ids.size, key: createHash('sha256').update(key).digest('hex').slice(0, 16)
          });
          const ref = { file, at, level, ...ids.get(key) };
          if (generated) ref.generated = true;
          return ref;
        })
      }))
    })).filter((ch) => ch.lessons.length)
  };
}

module.exports = practiceBank;
