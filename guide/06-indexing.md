# 抓取、收录和改版迁移

[专题索引](README.md) · [第 03 步 · 全站 SEO 审计与问题分级](../workflow/03-audit.md) · [第 06 步 · 落实技术 SEO 与迁移修复](../workflow/06-technical.md)

**排查顺序**　先判断这个网址是否值得出现在搜索里，再看能不能访问、能不能抓取、是否允许索引、Google 最后选了哪个版本。

## 从一条“已抓取，尚未编入索引”开始

把 GSC 导出的示例网址按产品、分类、指南、归档、Feed 和参数页分组。优先查在售型号与重点分类。日期归档或 Feed 未收录，通常无需和产品页排在一起。

| 检查 | 留下什么证据 | 下一步 |
|---|---|---|
| 匿名打开原网址 | 每跳状态码、最终网址、页面主标题 | 200 也要排除空壳、登录墙、伪 404 和跳错语言 |
| 抓取路径 | robots.txt 适用组、导航来源、渲染后正文 | 检查资源阻断、只有点击事件的按钮和孤立页 |
| 索引指令 | HTML robots 与响应头 X-Robots-Tag | 查模板、插件、CDN 是否给出冲突指令 |
| 规范页 | 页面声明 canonical、地图、内链与 Google 所选规范页 | 对比两个页面的商品、内容和 URL 变体 |
| 当前状态 | GSC 网址检查的已索引版本、上次抓取日期与实时测试 | 实时可访问只说明当前条件，记录下一次复查日期 |

过去有曝光，今天出现在未收录样本中，可以同时成立。先对齐报告日期、抓取日期和改动日期。没出现在导出样本中的页面也不能直接写成已收录。详见 [网址检查工具](https://support.google.com/webmasters/answer/9012289)。

## 这些控制手段分别解决什么

- [robots 和 noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)。要让 Google 读到 noindex，抓取必须可达。私密文件用访问控制保护。robots.txt 不能保护客户文件。
- [canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)。相同或高度近似页面推荐一个主要版本。先统一内部链接、站点地图和页面规范声明。不同型号、不同分页有各自内容时不要全部指向第一页。
- [XML 地图](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)。纳入希望被索引的规范网址。检查地图索引和子地图，核对主分类、最新文章及语言版本。lastmod 反映实质更新。提交地图不保证收录。
- [重定向](https://developers.google.com/search/docs/crawling-indexing/301-redirects)。永久迁移且有对应页面时用 301 或 308。临时切换按需求选临时跳转。无替代的已删除内容可返回 404 或 410，并向访客提供可用导航。

## 改版演练

1. 保存旧站网址清单、链接、页面内容、配置和可恢复备份。为迁移后的域名准备证书和可访问环境。先在测试环境验证恢复。
2. 用[迁移表](../templates/redirects.csv)逐条判断。旧分类有同义新分类就直达。一个旧分类拆成两个时，优先保留有说明和两条入口的总览。旧 PDF 也要列入清单。
3. 用无登录窗口请求旧地址，记录第一跳 Location、跳转次数、最终状态、最终商品与语言。对深层分页、编码字符、带参数链接和末尾斜杠分别测。
4. 更新菜单、正文、页面规范声明、hreflang、图片和地图。清除测试域名与上线时不再使用的索引限制，保留测试环境访问保护。
5. 重新抓取新旧页面，检查重定向环、软 404、来源页残留、询盘来源和地图。换域时按 [Google 迁站指南](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) 核实适用的地址变更步骤，继续维护旧域与跳转。
6. 上线当天核对核心页面与真实表单路径，随后按周看新旧域的点击、索引和错误趋势。主产品跳错、整组 noindex 或表单中断时暂停扩量，回退对应规则并复测。

**小陷阱**　定时文章前台可见而地图缺失，先核实文章状态、网站时区、定时任务、地图生成与缓存失效。对照匿名请求和后台记录，再决定修哪一层。

[返回指南目录](../README.md) · [下载工作表](../templates/README.md)
