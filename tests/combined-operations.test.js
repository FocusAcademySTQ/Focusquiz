const assert = require('node:assert/strict');
const fs = require('node:fs');
const { test } = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../combined-operations.js'), 'utf8');
let combined;
vm.runInNewContext(source, { window: { addModules: ([module]) => { combined = module; } } });

test('all four combined-operations levels alternate question types and use exact integer answers', () => {
  for (let level = 1; level <= 4; level++) {
    for (const allowNeg of [false, true]) {
      for (const allowNegResult of [false, true]) {
        const questions = combined.generateQuestions(level, 60, { allowNeg, allowNegResult });
        assert.equal(questions.length, 60);
        assert.equal(questions.filter(question => question.options).length, 30);

        for (const question of questions) {
          const expression = question.text.split('<br>')[1];
          const asciiExpression = expression.replaceAll('−', '-').replaceAll('×', '*').replaceAll('÷', '/');
          assert.match(asciiExpression, /^[0-9+*/() -]+$/);
          if (!allowNeg) assert.doesNotMatch(asciiExpression, /\(-\d/);
          const expected = vm.runInNewContext(asciiExpression);
          assert.ok(Number.isInteger(expected));
          if (!allowNegResult) assert.ok(expected >= 0);

          if (question.options) {
            assert.ok(question.options.length >= 2);
            assert.ok(question.options.includes(question.answer));
            assert.ok(question.meta.firstStep.includes(question.answer));
          } else {
            assert.equal(question.answer, expected);
          }
        }
      }
    }
  }
});
