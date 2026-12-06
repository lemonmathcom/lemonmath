'use strict';

const { generateLesson, generateAdvancedLesson, generateLessonExpansion, primaryCoverage } = require('./question-gen.js');
const { trueFalseBatches, BATCH } = require('./question-gen-true-false.js');

const EXISTING_TARGET = 9312 * 3;
const COVERAGE_PER_LESSON = 100;
const BASE_PER_LESSON = 24;
const ADVANCED_PER_LEVEL = 12;

function lessonBatches(id) {
  return [
    ['tu-sinh', 'Câu tự sinh', generateLesson(id, BASE_PER_LESSON)],
    ['tu-sinh-vd', 'Câu vận dụng tự sinh', generateAdvancedLesson(id, 'VD', ADVANCED_PER_LEVEL)],
    ['tu-sinh-vdc', 'Câu vận dụng cao tự sinh', generateAdvancedLesson(id, 'VDC', ADVANCED_PER_LEVEL)],
    ['tu-sinh-bo-sung-vd', 'Câu vận dụng bổ sung', generateAdvancedLesson(id, 'VD', ADVANCED_PER_LEVEL, { supplemental: true })],
    ['tu-sinh-bo-sung-vdc', 'Câu vận dụng cao bổ sung', generateAdvancedLesson(id, 'VDC', ADVANCED_PER_LEVEL, { supplemental: true })],
    ['tu-sinh-mo-rong-vd', 'Câu vận dụng mở rộng', generateAdvancedLesson(id, 'VD', ADVANCED_PER_LEVEL, { batch: 'additional' })],
    ['tu-sinh-mo-rong-vdc', 'Câu vận dụng cao mở rộng', generateAdvancedLesson(id, 'VDC', ADVANCED_PER_LEVEL, { batch: 'additional' })]
  ];
}

function publicationBatches(grades) {
  const output = new Map();
  const existing = [];
  const coverage = [];
  const seen = new Set();
  for (const grade of grades) {
    for (const chapter of grade.chapters) {
      for (const { id: slug } of chapter.lessons) {
        const id = `g${grade.n}/${slug}`;
        if (Object.hasOwn(primaryCoverage, id)) {
          coverage.push(id);
          output.set(id, []);
          continue;
        }
        const batches = lessonBatches(id);
        output.set(id, batches);
        const questions = batches.flatMap((batch) => batch[2]);
        for (const item of questions) seen.add(item.q);
        if (questions.length) {
          existing.push({ id, batches, questions, extra: [] });
        }
      }
    }
  }

  for (const id of coverage) {
    const items = generateLesson(id, COVERAGE_PER_LESSON, seen);
    if (items.length !== COVERAGE_PER_LESSON) {
      throw new Error(`Cần ${COVERAGE_PER_LESSON} câu tự sinh cho ${id}, hiện có ${items.length}`);
    }
    output.get(id).push(['tu-sinh', 'Câu tự sinh', items]);
  }

  const baseline = existing.reduce((sum, entry) => sum + entry.questions.length, 0);
  const supplement = Math.max(0, EXISTING_TARGET - baseline);
  let running = 0;
  let remaining = supplement;
  for (const entry of existing) {
    const cutoff = Math.round((running + entry.questions.length) * supplement / baseline);
    const base = Math.round(running * supplement / baseline);
    running += entry.questions.length;
    entry.extra = generateLessonExpansion(entry.id, cutoff - base, seen);
    remaining -= entry.extra.length;
  }
  // A small parameter space can run out of distinct prompts. Share its remainder
  // among broad templates without changing generated IDs that already exist.
  while (remaining) {
    const step = Math.max(1, Math.ceil(remaining / existing.length));
    const before = remaining;
    for (const entry of existing) {
      if (remaining === 0) break;
      const more = generateLessonExpansion(entry.id, Math.min(step, remaining), seen);
      entry.extra.push(...more);
      remaining -= more.length;
    }
    if (remaining === before) throw new Error(`Thiếu ${remaining} câu tự sinh tăng cường`);
  }
  for (const entry of existing) {
    if (entry.extra.length) entry.batches.push(['tu-sinh-tang-cuong', 'Câu tự sinh tăng cường', entry.extra]);
  }
  for (const [lesson, items] of trueFalseBatches()) {
    if (Object.hasOwn(primaryCoverage, lesson) || !output.has(lesson)) {
      throw new Error('Mục bài cho chùm đúng/sai chưa hợp lệ: ' + lesson);
    }
    output.get(lesson).push([BATCH, 'Chùm đúng/sai tự sinh', items]);
  }

  // Finish each practice batch before the next one to preserve published prompts and anchors.
  for (const [batch, suffix] of [['targeted', ''], ['targetedFollowup', '-2'], ['targetedReview', '-3'], ['targetedExtension', '-4'], ['contextualEnrichment', '-5']]) {
    for (const { id, batches } of existing) {
      for (const [level, title] of [
        ['VD', 'Câu luyện tập vận dụng'],
        ['VDC', 'Câu luyện tập vận dụng cao']
      ]) {
        const items = generateAdvancedLesson(id, level, ADVANCED_PER_LEVEL, { batch, seen });
        if (items.length) {
          const prefix = 'tu-sinh-luyen-tap' + suffix + '-' + level.toLowerCase();
          batches.push([prefix, title, items]);
        }
      }
    }
  }
  return output;
}

module.exports = { publicationBatches, EXISTING_TARGET, COVERAGE_PER_LESSON };
