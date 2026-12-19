# 实战演练 · 从两款图稿到一张有效询价单

这是一个虚构的训练项目，T500 是演示型号，所有数字只用于练习。可以把这组资料分给销售、编辑、工程师和开发，分别完成下面的任务。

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
