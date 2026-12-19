import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { audit, parseCSV } from './audit.mjs';
const sample = readFileSync(new URL('../templates/audit.csv', import.meta.url), 'utf8');
const header = sample.split('\n')[0].trim() + '\n';
const base = 'https://example.com/';
const run = (...lines) => audit(header + lines.join('\n')).findings.map(x => x.message);

test('演示数据', () => {
  const report = audit(sample);
  assert.equal(report.count,6);
  assert.deepEqual(report.findings.map(x => x.message), [
    '检查是否需要补入地图','声明的规范页与计划收录地址不同','样本内未发现入链',
    '核查地图中的非目标或非 200 地址','计划收录的地址未返回 200'
  ]);
});
test('BOM、引号、逗号和跨行字段', () => {
  assert.deepEqual(parseCSV('\uFEFFa,b\r\n"x,y","a""b\r\nc"\r\n'),[['a','b'],['x,y','a"b\nc']]);
  assert.throws(() => parseCSV('"a'));
});
test('空白不等于零，首页不报孤立', () => {
  assert.deepEqual(run(base+',home,200,yes,'+base+',yes,0,',base+'p,product,200,yes,'+base+'p,,,'),[]);
  assert.deepEqual(run(base+',home,,yes,,yes,,'),['待核实 HTTP 状态']);
});
test('路径大小写和参数不被合并', () => {
  assert.equal(run(...['a','A','a?q=1'].map(x => base+x+',p,200,yes,'+base+x+',yes,1,')).length,0);
});
test('重定向环和异常终点', () => {
  const hop = base+'a,old,301,no,,no,0,'+base+'b';
  assert.ok(run(hop,base+'b,old,302,no,,no,0,'+base+'a').includes('重定向循环'));
  assert.ok(run(hop,base+'b,old,410,no,,no,0,').includes('跳转终点未返回 200'));
  assert.deepEqual(run(hop),['下一跳不在清单中']);
});
test('错误输入必须停止', () => {
  const row = base+',home,200,yes,,yes,0,';
  for (const rows of [[row,row],[row+'extra,field'],['bad'],[row.replace('200','ok')],[row.replace('yes','maybe')],[row.replace('https://','https://user@')]])
    assert.throws(() => run(...rows));
});
