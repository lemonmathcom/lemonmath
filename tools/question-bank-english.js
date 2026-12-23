'use strict';

const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const FILE = path.join(__dirname, '../data/question-bank-english.json');
const VI = /[ÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝàáâãèéêìíòóôõùúýĂăĐđĨĩŨũƠơƯưẠ-ỹ]/u;
const TOKEN = /\[\[LM(?:ONE)?\d+\]\]/g;
const needsTranslation = (source) => {
  const prose = source.replace(TOKEN, '').trim();
  return /[a-zÀ-ỹ]/i.test(prose) && !/^[A-DTF]$|^[TF]{4}$/.test(prose);
};

// Keep mathematical expressions, HTML, entities and numbers out of the translator.
// Parameterised questions then share one translation without sharing their values.
function mask(value) {
  const values = [];
  const source = String(value).replace(/<span class="tex"[^>]*>[\s\S]*?<\/span>|\$\$[\s\S]*?\$\$|\$[^$\n]+\$|<[^>]+>|&(?:#\d+|#x[\da-f]+|\w+);|\d+(?:[,.]\d+)*/gi,
    (part) => {
      const one = /^(?:1(?:[,.]0+)?|\$1\$|<span class="tex">1<\/span>)$/.test(part);
      return `[[LM${one ? 'ONE' : ''}${values.push(part) - 1}]]`;
    });
  return { source, values, id: createHash('sha256').update(source).digest('hex').slice(0, 24) };
}

function validate(source, target) {
  if (typeof target !== 'string' || (source.trim() && !target.trim())) throw new Error('Empty translation');
  const tokens = (text) => (text.match(TOKEN) || []).sort();
  if (JSON.stringify(tokens(source)) !== JSON.stringify(tokens(target))) throw new Error('Changed protected tokens');
  if (/<[^>]*>|\d/.test(target.replace(TOKEN, ''))) throw new Error('Added HTML or numbers');
}

function repairParagraphTokens(source, target, values) {
  if (typeof target !== 'string' || !values) return target;
  const original = source.match(TOKEN) || [], present = target.match(TOKEN) || [];
  if (new Set(present).size !== present.length || present.some((token) => !original.includes(token))) return target;
  const isTag = (token) => /^<\/?[A-Za-z][^>]*>$/.test(values[Number(token.match(/\d+/)[0])]);
  let en = target, changed = true;
  while (changed) {
    changed = false;
    for (let index = 0; index < original.length; index++) {
      const token = original[index];
      if (en.includes(token)) continue;
      const value = values[Number(token.match(/\d+/)[0])], position = source.indexOf(token);
      if (value === '<p>') {
        const previous = original[index - 1];
        if (!previous && !source.slice(0, position).trim()) { en = token + en; changed = true; }
        else if (previous && isTag(previous) && en.includes(previous) && !source.slice(source.indexOf(previous) + previous.length, position).trim()) {
          const at = en.indexOf(previous) + previous.length;
          en = en.slice(0, at) + token + en.slice(at); changed = true;
        }
      } else if (value === '</p>') {
        const next = original[index + 1];
        if (!next && !source.slice(position + token.length).trim()) { en += token; changed = true; }
        else if (next && isTag(next) && en.includes(next) && !source.slice(position + token.length, source.indexOf(next)).trim()) {
          const at = en.indexOf(next); en = en.slice(0, at) + token + en.slice(at); changed = true;
        }
      }
    }
  }
  return en;
}

function refine(source, target) {
  let en = target;
  // Vietnamese A trừ B is A minus B. An English "subtract A from B"
  // reverses that operation. Correct only pairs explicitly present in that order.
  const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const match of source.matchAll(/(\[\[LM(?:ONE)?\d+\]\])[^\[.!?]*trừ[^\[.!?]*(\[\[LM(?:ONE)?\d+\]\])/gi)) {
    const pattern = new RegExp('\\b(subtract(?:ed|ing)?)([^\\[.!?]*' + escape(match[1]) + '[^\\[.!?]*)\\bfrom\\b([^\\[.!?]*' + escape(match[2]) + ')', 'gi');
    en = en.replace(pattern, (_, verb, left, right) => {
      const replacement = { subtract: 'take', subtracted: 'took', subtracting: 'taking' }[verb.toLowerCase()];
      return (verb[0] === verb[0].toUpperCase() ? replacement[0].toUpperCase() + replacement.slice(1) : replacement) + left + 'minus' + right;
    });
  }
  if (/số bé trừ số lớn/i.test(source)) en = en.replace(/subtract(?:ed|ing)? the smaller (number|digit) from the larger (?:number|digit)/gi,
    'used the smaller $1 minus the larger $1');
  if (/số lớn trừ số bé/i.test(source)) en = en.replace(/subtract(?:ed|ing)? the larger (number|digit) from the smaller (?:number|digit)/gi,
    'used the larger $1 minus the smaller $1');
  if (/không trừ được/i.test(source)) en = en.replace(/(\[\[LM(?:ONE)?\d+\]\]) cannot be subtracted by (\[\[LM(?:ONE)?\d+\]\])/g,
    '$1 is too small to subtract $2 directly');
  en = en.replace(/(how many )(result|point|student|number|way|pen|book|ball|line|triangle|square|circle)\b(?![-\w])/gi, '$1$2s');
  const singular = { tens: 'ten', units: 'unit', cups: 'cup', balloons: 'balloon', hours: 'hour', minutes: 'minute', days: 'day', years: 'year', students: 'student', books: 'book', marbles: 'marble', pencils: 'pencil' };
  en = en.replace(/(\[\[LMONE\d+\]\] )(tens|units|cups|balloons|hours|minutes|days|years|students|books|marbles|pencils)\b/g, (_, one, noun) => one + singular[noun]);
  en = en.replace(/(there )are(?= \[\[LMONE)/gi, '$1is').replace(/(there )were(?= \[\[LMONE)/gi, '$1was');
  return en;
}

// Word imports sometimes encode Vietnamese prose as one \mathrm group per
// letter. Decode only runs that are recognisably prose, never algebra.
function normalizeFormulaProse(value) {
  // Word imports can encode an entire figure reference as a formula.
  value = value.replace(/^(<span class="tex">)?\(\s*Hinh\s*(\d+)\s*\)(<\/span>)?$/i, '$1(\\text{Figure $2})$3');
  if (!/\{\s*\\mathrm\s*\{/.test(value)) return value;
  const groupEnd = (text, start) => {
    let depth = 0;
    for (let at = start; at < text.length; at++) {
      if (text[at] === '\\') { at++; continue; }
      if (text[at] === '{') depth++;
      if (text[at] === '}' && --depth === 0) return at;
    }
    return -1;
  };
  const fragment = (start) => {
    const head = /^\{\s*\\mathrm\s*\{/.exec(value.slice(start));
    if (!head) return null;
    const open = start + head[0].length - 1, close = groupEnd(value, open);
    if (close < 0) return null;
    const tail = /^\s*\}/.exec(value.slice(close + 1));
    return tail ? { end: close + 1 + tail[0].length, text: value.slice(open + 1, close).trim() } : null;
  };
  let result = '', at = 0;
  while (at < value.length) {
    const first = fragment(at);
    if (!first) { result += value[at++]; continue; }
    const parts = [first.text || ' '];
    let end = first.end;
    while (true) {
      const next = end + (/^\s*/.exec(value.slice(end))[0].length);
      const item = fragment(next);
      if (!item) break;
      parts.push(item.text || ' '); end = item.end;
    }
    let words = parts.join('');
    const accents = { acute: '\u0301', grave: '\u0300', tilde: '\u0303', hat: '\u0302', breve: '\u0306', dot: '\u0307' };
    for (let round = 0; round < 8; round++) {
      const before = words;
      words = words.replace(/\\underset\{\.\}\{([^{}]*)\}/g, '$1\u0323')
        .replace(/\\(acute|grave|tilde|hat|breve|dot)\{([^{}]*)\}/g, (_, accent, letter) => letter + accents[accent]);
      if (words === before) break;
    }
    words = words.replace(/([\p{L}])([\u0300-\u036f]+)/gu, (_, letter, marks) =>
      letter + [...marks].sort((a, b) => Number(!/[\u0302\u0306\u031b]/.test(a)) - Number(!/[\u0302\u0306\u031b]/.test(b))).join('')).normalize('NFC');
    result += VI.test(words) && /^[\p{L}\p{M}\p{N}\s.,;:()\/\-–!?]+$/u.test(words) ? `\\text{${words}}` : value.slice(at, end);
    at = end;
  }
  return result;
}

// Deduplicate both languages using the original wording, even when two English
// translations happen to phrase the same question differently.
function teacherKey(q) {
  const plain = (html) => String(html)
    .replace(/<span class="tex"[^>]*>([\s\S]*?)<\/span>/g, (_, t) => '$' + t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&') + '$')
    .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase().replace(/\s+/g, '');
  const key = q.sourceKind === 'generated'
    ? JSON.stringify([q.tags[0].lesson, q.type, q.prompt, ...q.options])
    : [q.grade, q.type, plain(q.prompt), ...q.options.map(plain)].join('|');
  return createHash('sha256').update(key).digest('hex');
}

function visit(bank, translate) {
  const mathText = (value) => normalizeFormulaProse(value).replace(/\\(text|mathrm|operatorname)\{([^{}]*)\}/g, (all, cmd, words) =>
    VI.test(words) || /\b(?:BCNN|Sai|hay)\b/.test(words) ? `\\${cmd}{${translate(words)}}` : all);
  const text = (value) => {
    if (typeof value !== 'string' || !value) return value;
    const prepared = value.replace(/<span class="tex"[^>]*>[\s\S]*?<\/span>|\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g, mathText)
      .replace(/\b(alt|aria-label|title)="([^"]*)"/g, (all, attr, words) => VI.test(words)
        ? `${attr}="${translate(words).replace(/"/g, '&quot;')}"` : all);
    return translate(prepared);
  };
  return { ...bank, language: 'en', papers: Object.fromEntries(Object.entries(bank.papers).map(([id, title]) => [id, text(title)])),
    questions: bank.questions.map((q) => ({ ...q, teacherKey: q.teacherKey || teacherKey(q), language: 'en', title: text(q.title), prompt: text(q.prompt),
      options: q.options.map(text), answers: q.answers.map((answer) => {
        const translated = text(answer);
        return q.type === 'tf' ? translated.replace(/\bIncorrect\b/gi, 'False').replace(/\bCorrect\b/gi, 'True') : translated;
      }), answerHtml: text(q.answerHtml), explanation: text(q.explanation),
      originalSource: text(q.originalSource),
      sourceHref: q.sourceHref?.replace(/^\/vi\/lop-(\d+)\//, '/grade-$1/').replace(/^\/vi\/tai-lieu\//, '/resources/'),
      tags: q.tags.map((tag) => ({ ...tag, marker: text(tag.marker), skill: text(tag.skill) })) })) };
}

function collect(bank, withValues = false) {
  const entries = new Map();
  visit(bank, (value) => {
    const item = mask(value);
    if (needsTranslation(item.source) && !entries.has(item.id)) entries.set(item.id, { id: item.id, source: item.source, ...(withValues ? { values: item.values } : {}) });
    return value;
  });
  return [...entries.values()];
}

function localize(bank, dictionary = JSON.parse(fs.readFileSync(FILE, 'utf8'))) {
  const missing = new Set();
  const output = visit(bank, (value) => {
    const item = mask(value);
    if (!needsTranslation(item.source)) return value;
    const entry = dictionary.entries[item.id];
    if (!entry || entry.source !== item.source) { missing.add(item.id); return value; }
    const en = refine(item.source, entry.en);
    validate(item.source, en);
    // HTML element boundaries must keep their order, even if prose moves math tokens.
    const tags = (s) => (s.match(TOKEN) || []).filter((token) => /^<(?!span class="tex")/.test(item.values[Number(token.match(/\d+/)[0])])).join('|');
    if (tags(item.source) !== tags(en)) throw new Error('Changed HTML structure: ' + item.id);
    return en.replace(TOKEN, (token) => item.values[Number(token.match(/\d+/)[0])]);
  });
  if (missing.size) throw new Error(`English question bank is incomplete: ${missing.size} missing text templates. Run tools/translate-question-bank.js.`);
  return { ...output, questions: output.questions.map(localizeQuestionFigures) };
}

const figureImages = require('../data/question-bank-english-figures.json');
const figureLabels = {
  'Bình': 'Binh', 'Dũng': 'Dung', 'Hà': 'Ha',
  'ngôi sao': 'star', 'quả cam': 'orange', 'chiếc lá': 'leaf',
  'nhãn vở': 'notebook label', 'que tính': 'counting stick', 'bông hoa': 'flower',
  'quả bóng': 'ball', 'cây bút': 'pen', 'chiếc cốc': 'cup', 'viên bi': 'marble'
};

function localizeQuestionFigures(question) {
  const localizeField = (html) => typeof html === 'string' ? html
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, (svg) =>
      svg.replace(/(<(?:text|tspan)\b[^>]*>)([^<]+)(?=<)/gi, (match, tag, label) => {
        const key = label.trim();
        const en = Object.hasOwn(figureLabels, key) ? figureLabels[key] : key;
        // Keep long labels within the space before the first dot or the next bar.
        if (/^(?:counting (?:stick|rod)s?|notebook labels?)$/i.test(en) && !/\btextLength=/i.test(tag)) {
          tag = tag.replace(/>$/, ' textLength="74" lengthAdjust="spacingAndGlyphs">');
        }
        return tag + label.replace(key, en);
      }))
    .replace(/(<img\b[^>]*?\s+src=")([^"]+)(")/gi, (match, open, url, close) =>
      Object.hasOwn(figureImages, url) ? open + figureImages[url] + close : match)
    : html;
  return { ...question, prompt: localizeField(question.prompt), options: question.options.map(localizeField),
    answers: question.answers.map(localizeField), answerHtml: localizeField(question.answerHtml),
    explanation: localizeField(question.explanation) };
}

module.exports = { FILE, VI, needsTranslation, mask, validate, refine, repairParagraphTokens, normalizeFormulaProse, teacherKey, collect, localize };
