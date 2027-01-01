const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const es = require('../assets/es.json');

test('One language switch per public page except Primària', () => {
  function check(dir) {
    for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
      if (entry.name.startsWith('.') || ['node_modules','tests'].includes(entry.name)) continue;
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) check(file);
      else if (file.endsWith('.html')) {
        const html = fs.readFileSync(file, 'utf8');
        const expected = path.relative(root,file).split(path.sep)[0] === 'primaria' ? 0 : 1;
        for (const asset of ['/assets/language.css','/assets/language.js'])
          assert.equal(html.split(asset).length-1, expected, file);
      }
    }
  }
  check(root);
});

test('Spanish labels preserve variable slots and chemical symbols', () => {
  for (const [source,translation] of Object.entries(es)) {
    assert.equal(source.split('99999').length,translation.split('99999').length,source);
    assert.ok(translation.trim(),source);
  }
  for(const name of ['Ca','Au','Os','Pa','Ho','Ta']) assert.equal(es[name],undefined);
  assert.equal(es['Mitjana'],'Media');
  assert.equal(es['Sessió diària'],'Sesión diaria');
});
