import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { audit, parseCSV } from './audit.mjs';

const base = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, base), 'utf8');
const steps = readdirSync(new URL('workflow/', base)).filter(f => /^\d\d-/.test(f)).sort();

test('十步流程、执行表、示例和交接链接相互对应', () => {
  const [, ...rows] = parseCSV(read('templates/project.csv'));
  assert.equal(rows.length, 10);
  for (const entry of ['workflow/README.md', 'workflow/tumbler.md']) {
    assert.ok(read('README.md').includes('](' + entry + ')'), entry);
  }
  assert.equal(steps.length, rows.length);
  for (const [i, [id, title, , , template]] of rows.entries()) {
    const page = read('workflow/' + steps[i]);
    assert.equal(id, 'S' + steps[i].slice(0, 2));
    assert.ok(page.split('\n')[0].includes(title));
    assert.ok(page.includes('../templates/' + template));
    assert.ok(page.includes('## 交接检查'));
    if (i > 0) assert.ok(page.includes('(' + steps[i-1] + ')'));
    if (i < steps.length - 1) assert.ok(page.includes('(' + steps[i+1] + ')'));
    for (const file of ['workflow/README.md', 'workflow/tumbler.md'])
      assert.ok(read(file).includes('](' + steps[i] + ')'), file + ' → ' + id);
  }
});

test('表格列数一致且所有本地文档链接有效', () => {
  for (const dir of ['', 'chapters/', 'guide/', 'workflow/', 'templates/', 'images/', 'tools/', 'course/', 'course/lab/', 'course/answers/']) {
    for (const name of readdirSync(new URL(dir, base))) {
      const file = dir + name;
      if (name.endsWith('.csv')) {
        const [head, ...rows] = parseCSV(read(file));
        assert.ok(rows.length && rows.every(r => r.length === head.length), file);
      }
      if (!name.endsWith('.md')) continue;
      for (const [, target] of read(file).matchAll(/\]\(([^)]+)\)/g)) {
        const link = new URL(target, new URL(file, base));
        if (link.protocol === 'file:') assert.ok(existsSync(link), file + ' → ' + target);
      }
    }
  }
});

test('按保温杯演练的修法复测，保留旧址跳转', () => {
  const [head, ...rows] = parseCSV(read('templates/audit.csv'));
  const byPath = new Map(rows.map(r => [new URL(r[0]).pathname, r]));
  const change = (path, values) => {
    for (const [k, v] of Object.entries(values)) byPath.get(path)[head.indexOf(k)] = v;
  };
  change('/tumblers/', {in_sitemap:'yes'});
  change('/tumblers/t500/', {canonical:'https://example.com/tumblers/t500/',inlinks:'1'});
  change('/old-order/', {in_sitemap:'no'});
  const guide = '/guides/mixed-logo-orders/';
  change(guide, {status:'200',canonical:'https://example.com' + guide,in_sitemap:'yes'});
  const result = audit([head, ...rows].map(row => row.join(',')).join('\n'));
  assert.equal(result.count, 6);
  assert.deepEqual(result.findings, []);
});
