'use strict';

const { parseQuiz, LEVELS } = require('./render.js');
const { hash, rng } = require('./question-gen.js');

const TARGET_LEVELS = [0, 0, 0, 1, 1, 1, 1, 1, 2, 2];
const STANDALONE = /\n|!\[|\]\(|<(?:img|svg|table)\b/i;

// Use the published lesson quizzes, with a spread of levels and chapters. Each
// retake form uses different prompts so recall alone does not lift the score.
function journeyDiagnostic(grade, lang, needsContext, renderInline) {
  const random = rng(hash('journey|' + grade.n));
  const questions = grade.chapters.flatMap((chapter) => chapter.lessons.flatMap((lesson) => {
    const { body, meta } = lesson.content[lang];
    if (meta.type === 'paper') return [];
    return [...body.matchAll(/^:::quiz[ \t]*[^\n]*\n([\s\S]*?)^:::[ \t]*$/gm)]
      .flatMap((box) => parseQuiz(box[1]))
      .filter((item) => item.type === 'mc' && /^[A-D]$/.test(item.key) && item.opts.length === 4 &&
        item.q && !needsContext.test(item.q) && [item.q, ...item.opts].every((part) => !STANDALONE.test(part)))
      .map((item) => ({ item, chapter: chapter.id, lesson: lesson.id,
        level: Math.max(0, LEVELS.indexOf(item.lv[0])), tie: random() }));
  }));
  const pool = [...new Map(questions.map((row) => [row.item.q.replace(/\s+/g, ' '), row])).values()];
  if (pool.length < TARGET_LEVELS.length * 2) return null;

  return [0, 1].map(() => {
    const chapters = new Map(), lessons = new Map();
    return TARGET_LEVELS.map((level) => {
      pool.sort((a, b) => Math.abs(a.level - level) - Math.abs(b.level - level) ||
        (chapters.get(a.chapter) || 0) - (chapters.get(b.chapter) || 0) ||
        (lessons.get(a.lesson) || 0) - (lessons.get(b.lesson) || 0) || a.tie - b.tie);
      const { item, chapter, lesson } = pool.shift();
      chapters.set(chapter, (chapters.get(chapter) || 0) + 1);
      lessons.set(lesson, (lessons.get(lesson) || 0) + 1);
      return { lesson, prompt: renderInline(item.q), options: item.opts.map(renderInline), answer: item.key.charCodeAt(0) - 65 };
    });
  });
}

module.exports = { journeyDiagnostic };
