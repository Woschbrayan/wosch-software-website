// Every local file, anchor and stylesheet reference must exist.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const read = (file) => fs.readFileSync(path.join(__dirname, file), 'utf8');
const html = read('index.html');
const matches = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);

test('links and images point to something that exists', () => {
  const ids = new Set(matches(html, /\bid="([^"]+)"/g));
  const targets = matches(html, /\b(?:href|src)="([^"]+)"/g).filter((target) => !/^https?:/.test(target));
  assert.ok(targets.length > 20);
  for (const target of targets) {
    if (target.startsWith('#')) assert.ok(ids.has(target.slice(1)), target);
    else assert.ok(fs.existsSync(path.join(__dirname, target.split('?')[0])), target);
  }
});

test('stylesheets use files that exist', () => {
  for (const sheet of fs.readdirSync(path.join(__dirname, 'css'))) {
    for (const target of matches(read(`css/${sheet}`), /url\(['"]?((?!data:|#)[^'")]+)/g)) {
      assert.ok(fs.existsSync(path.join(__dirname, 'css', target)), `${sheet}: ${target}`);
    }
  }
});

test('no image is larger than 200 KB', () => {
  for (const file of fs.readdirSync(path.join(__dirname, 'img'), { recursive: true })) {
    const { size } = fs.statSync(path.join(__dirname, 'img', file));
    assert.ok(size < 200 * 1024, `${file}: ${Math.round(size / 1024)} KB`);
  }
});
