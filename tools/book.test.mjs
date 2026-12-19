import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const base = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, base), 'utf8');
const chapters = readdirSync(new URL('chapters/', base)).filter(f => f.endsWith('.md')).sort();

test('序篇和正文按同一顺序出现在首页与大纲', () => {
  assert.equal(chapters.length, 25);
  for (const index of ['README.md', 'OUTLINE.md']) {
    const order = [...read(index).matchAll(/\]\(chapters\/([-\w]+\.md)\)/g)].map(m => m[1]);
    assert.deepEqual(order.slice(-chapters.length), chapters);
  }
});

test('每章可连续阅读、返回目录和进入实操课', () => {
  for (const [i, file] of chapters.entries()) {
    const page = read('chapters/' + file);
    const number = i < 2 ? '0.' + (i + 1) : '第 ' + (i - 1) + ' 章';
    assert.ok(page.includes('# ' + number + '　'), file);
    assert.ok(page.includes('](../OUTLINE.md)') && page.includes('](../README.md)'), file);
    assert.ok(page.includes('](../course/'), file);
    if (i > 0) assert.ok(page.includes('](' + chapters[i-1] + ')'), file);
    if (i < chapters.length-1) assert.ok(page.includes('](' + chapters[i+1] + ')'), file);
    else assert.ok(page.includes('](../course/final.md)'), file);
  }
});

test('每篇附一张独立图解并有替代文字', () => {
  for (const file of chapters) {
    const svg = file.replace('.md', '.svg');
    const page = read('chapters/' + file);
    const images = [...page.matchAll(/!\[([^\]]+)\]\(\.\.\/images\/([-\w]+\.svg)\)/g)];
    assert.equal(images.length, 1, file);
    assert.equal(images[0][2], svg);
    assert.match(read('images/' + svg), /<title>[^<]+<\/title>/);
  }
});
