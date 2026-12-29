'use strict';
// Vectors pasted from Word arrive as a letter and a combining arrow (assets/vec-arrows.js, 29/12/2026)
const test = require('node:test');
const assert = require('node:assert');
const A = require('../../assets/vec-arrows.js');

test('one letter, several letters, Word linear format and indices', () => {
  assert.deepStrictEqual(A.split('Cho u\u20d7 = (1;2;0), độ dài u\u20d7+tv\u20d7'),
    ['Cho ', '\\vec{u}', ' = (1;2;0), độ dài ', '\\vec{u}', '+t', '\\vec{v}', '']);
  assert.deepStrictEqual(A.split('u \u20d7=(1;2;0)'), ['', '\\vec{u}', '=(1;2;0)']);
  assert.deepStrictEqual(A.split('(AB) \u20d7+(BC)\u20d7'), ['', '\\overrightarrow{AB}', '+', '\\overrightarrow{BC}', '']);
  assert.deepStrictEqual(A.split('AB\u20d7·AC\u20d7'), ['', '\\overrightarrow{AB}', '·', '\\overrightarrow{AC}', '']);
  assert.deepStrictEqual(A.split('u_1 \u20d7 và n2\u20d1'), ['', '\\vec{u}_{1}', ' và ', '\\vec{n}_{2}', '']);
  assert.deepStrictEqual(A.split("(AB') \u20d7"), ['', "\\overrightarrow{AB'}", '']);
});

test('text without arrows is left alone', () => {
  assert.deepStrictEqual(A.split('Cho vectơ $\\vec u$ và tam giác ABC.'), ['Cho vectơ $\\vec u$ và tam giác ABC.']);
  assert.deepStrictEqual(A.split(''), ['']);
});
