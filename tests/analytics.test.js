const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const root = require('node:path').resolve(__dirname, '..');
const source = fs.readFileSync(root + '/assets/analytics.js', 'utf8');
const origin = 'https://focusquiz.netlify.app';

test('Each HTML entry point includes one shared loader and no inline beacon', () => {
  const pages = execFileSync('git', ['ls-files', '-z'], {cwd: root, encoding:'utf8'})
    .split('\0').filter(name => /\.html?$/i.test(name));
  assert.ok(pages.length);
  for (const page of pages) {
    const html = fs.readFileSync(root + '/' + page, 'utf8');
    assert.equal(html.split('/assets/privacy.js').length,2,page);
    assert.equal(html.match(/<script (?:defer )?src="\/assets\/analytics.js"><\/script>/g)?.length, 1, page);
    assert.doesNotMatch(html, /cloudflareinsights|data-cf-beacon/, page);
  }
});

function visit(href, storage = new Map(), restricted = false) {
  const scripts = [];
  const location = new URL(href);
  const state = { page: 1 };
  const history = { state, replaceState(value, _, url) {
    if (restricted) throw Error();
    location.href = url;
    this.state = value;
  }};
  const document = {
    querySelector: () => scripts.length || location.pathname === '/reptes.html',
    createElement: () => ({ dataset: {} }),
    head: { appendChild: s => scripts.push(s) }
  };
  const localStorage = { getItem: k => storage.get(k), setItem: (k,v) => storage.set(k,v) };
  const context = { URL, URLSearchParams, location, history, document, localStorage };
  for (let i=0; i<2; i++) vm.runInNewContext(source, context);
  assert.equal(history.state, state);
  return { scripts, url: location.href };
}

test('Production with consent, once per page, including game and rewritten routes', () => {
  for (const path of ['/', '/focusmind', '/focusmind-games/bar/bar.html']) {
    const {scripts} = visit(origin + path, new Map([['focusquiz.metrics.v1','yes']]));
    assert.equal(visit(origin + path).scripts.length,0);
    assert.equal(visit(origin + path+'?analytics=on').scripts.length,0);
    assert.equal(visit(origin + path,new Map([['focusquiz.metrics.v1','no']])).scripts.length,0);
    assert.equal(scripts.length, 1);
    assert.equal(scripts[0].src, 'https://static.cloudflareinsights.com/beacon.min.js');
    assert.equal(scripts[0].type, 'module');
    assert.match(JSON.parse(scripts[0].dataset.cfBeacon).token, /^[a-f0-9]{32}$/);
  }
});

test('Persistent preference, URL cleanup and isolation', () => {
  const storage = new Map([['auth','unchanged'],['focusquiz.metrics.v1','yes']]);
  const first = visit(origin + '/?x=a%20b&analytics=off&x=3#part',storage);
  assert.equal(first.url, origin + '/?x=a%20b&x=3#part');
  assert.equal(first.scripts.length,0);
  assert.equal(visit(origin+'/selectivitat/',storage).scripts.length,0);
  assert.equal(visit(origin+'/portal/supabase-portal.html?analytics=on',storage).scripts.length,1);
  assert.equal(visit(origin+'/',storage).scripts.length,1);
  assert.equal(storage.get('auth'),'unchanged');
  assert.equal(visit(origin+'/reptes.html?analytics=off',storage).scripts.length,0);
  assert.equal(visit(origin+'/app.html',storage).scripts.length,0);
});

test('Local and preview environments, storage and history errors', () => {
  for (const host of ['http://localhost:3000','http://127.0.0.1','https://deploy-preview-12--focusquiz.netlify.app','https://branch--focusquiz.netlify.app']) {
    assert.equal(visit(host+'/?analytics=on').scripts.length,0);
  }
  assert.equal(visit(origin+'/?analytics=off',new Map(),true).scripts.length,0);
  assert.equal(visit(origin+'/',null).scripts.length,0);
  assert.equal(visit(origin+'/?analytics=off',null).scripts.length,0);
});

test('Checking the preference never counts a visit or changes the preference', () => {
  for (const value of [undefined, 'off', 'on']) {
    const storage = new Map([['focusquiz.metrics.v1','yes']]);
    if (value) storage.set('focusquiz.analytics', value);
    const check = visit(origin+'/?analytics=check&x=3#part',storage);
    assert.equal(check.scripts.length,0);
    assert.equal(check.url,origin+'/?x=3#part');
    assert.equal(storage.get('focusquiz.analytics'),value);
    assert.equal(visit(origin+'/primaria/',storage).scripts.length,value==='off'?0:1);
  }
});
