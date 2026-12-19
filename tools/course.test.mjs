import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { parseCSV, audit } from './audit.mjs';

const base = new URL('../course/', import.meta.url);
const read = path => readFileSync(new URL(path, base), 'utf8');
const table = path => parseCSV(read(path + '.csv')).slice(1);
const sum = (rows, col) => rows.reduce((n, r) => n + Number(r[col]), 0);

test('课程顺序、练习和答案', () => {
  const pages = readdirSync(base).filter(name => /^\d\d-/.test(name)).sort();
  assert.equal(pages.length, 18);
  assert.ok(read('../README.md').includes('](course/README.md)'));
  const lessons = [...read('README.md').matchAll(/^\| \[.*?\]\((\d\d-[-\w]+\.md)\)/gm)].map(m => m[1]);
  assert.deepEqual(lessons, pages);
  for (const [i, page] of pages.entries()) {
    const body = read(page);
    assert.ok(body.includes('## 课后实操'));
    assert.ok(body.includes('<details>') && body.includes('</details>'));
    assert.ok(body.includes(pages[i + 1] ?? 'final.md'));
    assert.ok(body.includes(pages[i - 1] ?? 'lab/README.md'));
  }
});

test('查询覆盖与搜索结果重叠', () => {
  const queries = table('lab/queries').map(r => r[0]).sort();
  const mapped = table('answers/01-map').flatMap(r => r[2].split(' ')).sort();
  assert.equal(queries.length, 12);
  assert.deepEqual(mapped, queries);
  const rows = table('lab/serp');
  const groups = [...new Set(rows.map(r => r[0]))].map(k => new Set(rows.filter(r => r[0] === k).map(r => r[2])));
  assert.deepEqual(groups.map(g => g.size), [4,4,4]);
  assert.deepEqual(groups.slice(1).map(g => [...g].filter(x => groups[0].has(x)).length), [3,1]);
});

test('技术快照和修改记录', () => {
  const before = audit(read('lab/before.csv'));
  assert.equal(before.count, 9);
  assert.equal(before.findings.length, 6);
  const paths = new Set(before.findings.map(item => new URL(item.url).pathname));
  assert.deepEqual(paths, new Set(table('answers/02-repairs').map(r => r[1])));
  assert.deepEqual(audit(read('lab/after.csv')), {count:9,findings:[]});
});

test('销售、报价与广告数字和月报一致', () => {
  const sales = table('lab/performance');
  const totals = ['上期','本期'].map(p => [2,3,4,5,6,7].map(c => sum(sales.filter(r => r[0] === p), c)));
  assert.deepEqual(totals, [[8500,200,185,11,6,4],[15200,340,309,19,5,4]]);
  for (const r of sales) assert.ok(+r[5] >= +r[6] && +r[6] >= +r[7]);
  const ads = table('lab/ads');
  assert.deepEqual([1,2,3,4].map(i => sum(ads,i)), [74,1620,11,4]);
  assert.equal(sum(ads,2)/sum(ads,4),405);
});
