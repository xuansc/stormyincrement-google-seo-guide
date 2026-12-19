import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// 保留带引号字段中的逗号、换行和转义双引号。
export function parseCSV(input) {
  const rows = [];
  let row = [], cell = '', quoted = false, closed = false;
  const data = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  for (let i = 0; i <= data.length; i++) {
    const c = i === data.length ? '\n' : data[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (data[i + 1] === '"') { cell += '"'; i++; }
      else { quoted = false; closed = true; }
    } else if (c === ',' || c === '\n') {
      row.push(cell.trim());
      cell = '';
      closed = false;
      if (c === '\n') {
        if (row.length > 1 || row[0]) rows.push(row);
        row = [];
      }
    } else if (c === '"' && !cell && !closed) quoted = true;
    else if (closed || c === '"') throw Error('CSV 引号位置错误');
    else cell += c;
  }
  if (quoted) throw Error('CSV 引号未闭合');
  return rows;
}

function address(value, field) {
  let u;
  try { u = new URL(value); } catch { throw Error(field + ' 需要完整网址'); }
  if (!/^https?:\/\//i.test(value) || u.username || u.password || value.includes('#') || /\s/.test(value))
    throw Error(field + ' 需要无认证信息、空格和片段的 HTTP(S) 网址');
  return u.href;
}

export function audit(input) {
  const [header, ...data] = parseCSV(input);
  const required = ['url','type','status','indexable','canonical','in_sitemap','inlinks','target'];
  if (!header || !required.every(k => header.includes(k)) || new Set(header).size !== header.length)
    throw Error('缺少必要表头或列名重复，请参考 templates/audit.csv');
  if (!data.length) throw Error('没有记录');
  const urls = new Map();
  for (const [i, values] of data.entries()) {
    try {
      if (values.length !== header.length) throw Error('列数与表头不符');
      const r = Object.fromEntries(header.map((k, j) => [k, values[j]]));
      r.url = address(r.url, 'url');
      if (urls.has(r.url)) throw Error('网址重复');
      for (const k of ['canonical','target']) if (r[k]) r[k] = address(r[k], k);
      if (r.status && !/^[1-5]\d\d$/.test(r.status)) throw Error('状态码错误');
      if (r.inlinks && !/^\d+$/.test(r.inlinks)) throw Error('入链数错误');
      for (const k of ['indexable','in_sitemap'])
        if (!['yes','no',''].includes(r[k])) throw Error(k + ' 只接受 yes、no 或空白');
      urls.set(r.url, r);
    } catch (e) { throw Error('数据记录 ' + (i + 1) + '：' + e.message); }
  }
  const findings = [];
  const redirects = r => r && ['301','302','303','307','308'].includes(r.status);
  for (const r of urls.values()) {
    const flag = message => findings.push({url:r.url, message});
    const wanted = r.indexable === 'yes';
    if (!r.status) flag('待核实 HTTP 状态');
    if (wanted && r.status && r.status !== '200') flag('计划收录的地址未返回 200');
    if (wanted && r.status === '200') {
      if (!r.canonical) flag('核查规范页声明是否存在');
      else if (r.canonical !== r.url) flag('声明的规范页与计划收录地址不同');
      if (r.in_sitemap === 'no') flag('检查是否需要补入地图');
      if (r.type !== 'home' && Number(r.inlinks) === 0 && r.inlinks !== '') flag('样本内未发现入链');
    }
    if (r.in_sitemap === 'yes' && (r.indexable === 'no' || (r.status && r.status !== '200')))
      flag('核查地图中的非目标或非 200 地址');
    if (!redirects(r)) continue;
    const seen = new Set();
    let current = r;
    while (redirects(current)) {
      if (seen.has(current.url)) { flag('重定向循环'); break; }
      seen.add(current.url);
      if (!current.target) { flag('缺少下一跳'); break; }
      current = urls.get(current.target);
      if (!current) { flag('下一跳不在清单中'); break; }
      if (!current.status) { flag('下一跳状态未知'); break; }
      if (!redirects(current) && current.status !== '200') flag('跳转终点未返回 200');
    }
    if (seen.size > 1) flag('存在多次跳转');
  }
  return {count: urls.size, findings};
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    if (!process.argv[2]) throw Error('用法：node tools/audit.mjs templates/audit.csv');
    const { count, findings } = audit(readFileSync(process.argv[2], 'utf8'));
    console.log('检查 ' + count + ' 条网址，发现 ' + findings.length + ' 条复核提示');
    for (const item of findings) console.log(JSON.stringify(item.url), item.message);
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
