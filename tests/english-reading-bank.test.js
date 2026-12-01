const assert = require('node:assert/strict');
const fs = require('node:fs');
const { test } = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../lang-eng.js'), 'utf8');
const window = {};
vm.runInNewContext(source, { window });

const [reading] = window._PENDING_ENG_MODULES_;
const title = question => question.text.match(/class="reading-card__title">(.*?)<\/h3>/)[1];

test('the three courses have 24 distinct texts with three answerable questions each', () => {
  const allTitles = new Set();

  for (let level = 1; level <= reading.levels.length; level++) {
    const questions = reading.generateQuestions(level, 200);
    assert.equal(questions.length, 72);
    assert.equal(new Set(questions.map(question => question.text)).size, 72);

    for (let index = 0; index < questions.length; index += 3) {
      const group = questions.slice(index, index + 3);
      const groupTitle = title(group[0]);
      assert.ok(group.every(question => title(question) === groupTitle));
      assert.ok(!allTitles.has(groupTitle), `Duplicate text title: ${groupTitle}`);
      allTitles.add(groupTitle);
    }

    for (const question of questions) {
      assert.equal(question.options.length, 3);
      assert.equal(new Set(question.options).size, 3);
      assert.ok(question.options.includes(question.answer));
    }

    for (const count of reading.questionCounts) {
      const session = reading.generateQuestions(level, count);
      assert.equal(session.length, count);
      assert.equal(new Set(session.map(title)).size, count / 3);
    }
  }

  assert.equal(allTitles.size, 72);
});
