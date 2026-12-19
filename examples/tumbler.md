# 实战演练 · 从两款图稿到一张有效询价单

这是一个虚构的训练项目，T500 是演示型号，所有数字只用于练习。可以把这组资料分给销售、编辑、工程师和开发，分别完成下面的任务。

买家想订 500 只保温杯，两个图案分别印 300 只和 200 只。看下面的步骤前，先想想两个问题。销售能答应把两款合起来算起订量吗？网站收到两行明细，月报里该记几条采购机会？

## 先看这笔需求怎样走完十步

| 步骤 | 这一次做什么 | 留下什么 |
|---|---|---|
| [01 定范围](../workflow/01-scope.md) | 面向美国企业礼品采购，零售单件另行处理 | 按图案拆单的采购机会只计一次 |
| [02 留基线](../workflow/02-baseline.md) | 核对 GSC、表单和销售记录 | 上期 240 次点击、6 次有效询盘，见[周期表](../templates/report.csv) |
| [03 查问题](../workflow/03-audit.md) | 复现报价按钮无法定位，另查旧址和型号页 | [A01 问题单](../templates/issues.csv)，记录受影响入口 |
| [04 查需求](../workflow/04-research.md) | 比较定制服务和产品目录能回答什么 | [竞品差距表](../templates/competitors.csv)，发现缺拆单示例 |
| [05 定取舍](../workflow/05-plan.md) | 保留定制页作为报价入口，已失效的指南有独立价值才恢复 | [排期 T01、T02](../templates/plan.csv)，先修按钮再补内容 |
| [06 修技术](../workflow/06-technical.md) | 修报价锚点，给独立型号补入口与正确规范页，清理旧地图记录 | 开发记录和复测结果 |
| [07 做页面](../workflow/07-onpage.md) | 定制页说明询价条件，指南用下方拆单表解释操作 | 一份不承诺合并起订的草稿 |
| [08 做验收](../workflow/08-launch.md) | 模拟从型号页进入表单，按权限实测通知并核对去重 | 页面状态、收件与统计分列记录 |
| [09 做推广](../workflow/09-authority.md) | 选择礼品行业展商目录，核对产品页目标 | 没拿到展示页前，只记待审核 |
| [10 做复盘](../workflow/10-review.md) | 本期 300 次点击、5 次有效询盘，检查 7 条不匹配的原因 | 先核实，再决定是否实施 T03 |

### 怎样验收网址修复

把[演练用的 6 条网址](../templates/audit.csv)复制到本地。运行[检查工具](../tools/README.md)后会看到 5 条提示。下面是本次演练选定的修法。

| 地址 | 先确认 | 在模拟复测清单里如何填 |
|---|---|---|
| /tumblers/ | 主分类需要独立展示，已加入地图 | in_sitemap 改为 yes |
| /tumblers/t500/ | 产品具有独立规格，已加分类入口并修正规范页 | canonical 改为自身完整地址，inlinks 填实测值，本例为 1 |
| /old-order/ | 301 仍准确到达定制页 | 保留跳转，in_sitemap 改为 no |
| /guides/mixed-logo-orders/ | 已补足独立答疑并在原址恢复 | status 填 200，canonical 填自身完整地址，in_sitemap 填 yes |

复测清单应得到 0 条提示。再人工点报价按钮，因为离线表格无法判断页面内的锚点是否真的存在。真实项目须以重新抓取的结果为准。

## 1. 买家问了什么

> We need 500 navy tumblers with two different logos, 300 for one team and 200 for another. Can we combine them for the minimum order and see a sample of each?

销售把需求拆成杯体数量、图案数量和打样三件事。业务团队还没提供分图案的起订规则。页面可以教买家怎样拆单询价，但目前不能承诺按 500 只合算。

## 2. 哪些页面接这笔需求

| 网址 | 内容分工 | 指向哪里 |
|---|---|---|
| /tumblers/ | 比较杯型、容量口径和杯盖 | T500 详情、定制服务 |
| /tumblers/t500/ | 给出经确认的选配和可印区域 | 定制页并带入 T500 |
| /custom-tumblers/ | 说明打样流程、分图报价和询价字段 | 本页询价表单、混图案说明 |
| /guides/mixed-logo-orders/ | 提供拆单例子、费用差异和询问清单 | 定制页的报价区 |

如果独立指南只有一句“请联系我们”，先在定制页补一个小节。资料足以提供独立的拆单示例和多种处理条件时再拆页。

## 3. 交给编辑的英文片段

**Can I combine two logo designs in one order?**

Ask for a quote by design. A shared cup color may simplify sourcing, but each logo can require its own setup and sample approval. List both designs separately and ask which minimum applies to the cup, the print run and each color.

| Cup | Body color | Artwork | Units | Sample requested |
|---|---|---|---:|---|
| T500 | Navy | A | 300 | Yes |
| T500 | Navy | B | 200 | Yes |

**Request a split quote** — Include your preferred lid, artwork files or dimensions, destination and required arrival date. Ask the supplier to separate sample charges, setup fees and production costs.

## 4. 发布之前试着挑错

- **销售**核对两个图案能否共用起订量、两个样品是否分别收费。未确认之前，保留询问句。
- **工程师**核对图稿尺寸、可印区域和盖型。图片中展示的配置若需另购，就在图旁说明。
- **开发**分别从详情、指南和定制页进入表单。第一条保留型号，第二条能跳到报价区，第三条允许没有型号的询价。提交失败时不能触发成功事件。
- **运营**核对目录、新页面、站点地图与内链。把[示例检查表](../templates/audit.csv)交给[离线工具](../tools/README.md)，找到人为设置的错误。

## 5. 怎样知道是否更有用

上线前后按相同市场和页面组记录进入定制页的访问、成功提交、销售确认有效的数量。另加一个销售问题“首次来信是否写清每款图案的数量”。若买家写清了数量，却大量漏填目的地，就在报价示例中补入目的地提示。不要急着再写一篇同题文章。

[返回指南目录](../README.md) · [下载工作表](../templates/README.md)
