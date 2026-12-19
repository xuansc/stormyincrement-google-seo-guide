# 结课项目 · 把方法用到另一条产品线

合上工业过滤示例。找一名销售、一名编辑和一位熟悉产品的人，任选下列题目完成一次交接。也可以独立练习，分别扮演三种角色。按[五份交付](answers/README.md)的格式保存作业，无法核实的项目标明待补证据，不能用想象代替已完成的测试。

## 题目 A　工程塑料制品

[官网工程塑料案例](https://www.stormyincrement.com/cases/mailan-web/)展示了从制品形态和规格组织网站的思路。下面的业务题为另设的模拟情景。

工厂提供板、棒、定制加工件。旧站把三类放在同一张合照下。采购甲有一份板材尺寸清单，采购乙只有零件图，希望确认能否加工。企业可公开板、棒的产品照片，尚未批准客户零件图的展示，未提供交期承诺。

1. 以 PTFE sheet supplier、PTFE rod sizes、custom PTFE parts from drawing 三个起点分配入口。每项列出要验证的本地查询、资料与业务边界。
2. 画出首页、总览、形态分类、定制服务与提交需求的路线。解释为什么定制采购需要不同的信息。
3. 写英文首段、比较表和两条 FAQ。给图纸询价设计一条不依赖公开展示客户图纸的路径。
4. 假设旧网址仍有外链却已跳往首页。写出完整的诊断、修复、复测和回退条件。

<details>
<summary>参考解法 · 如何区分材料采购与按图询价</summary>

保留总览承担形态比较。已有资料能说明独立尺寸与供货条件时，为板材、棒材分别设置分类；不足时先在总览内分区。定制加工页解释需要哪些资料、由谁核图和怎样交付反馈，避免承诺当前没有依据的工艺能力。

> **PTFE stock shapes and drawing-based enquiries**<br>
> Choose sheet or rod if you already know the stock shape you need. For a finished component, send a short description and ask how to share the current drawing for review. Keep the drawing revision and required quantity together.

| 采购对象 | 需要核对 | 行动入口 |
|---|---|---|
| Sheet | 厚度、长宽、数量、单位 | Request a sheet quote |
| Rod | 直径、长度、数量、单位 | Check rod availability |
| Custom part | 图号版次、要求和数量 | Ask for a drawing review |

**Can I start without sending a confidential drawing?** — Start with a short description and ask the team to confirm an approved way to share the file.<br>
**Can you confirm lead time from the material name?** — The team needs the item details and quantity before confirming a schedule.

旧链接先朝来源页面和历史正文取证。若旧页指板材，等价新版就应优先到板材目录。对照原跳转配置、实际状态、标题和询价入口，把首跳改成直达等价目标。若目标错误、原有表单丢失或出现循环，恢复原规则后重新检查。没有等价页时复核是否能保留旧入口。

</details>

## 题目 B　多名称产品目录

[官网精细化工项目](https://www.stormyincrement.com/cases/townyuan-seo/)涉及英文名称、产品标识和规格的整理。本题只处理目录信息，企业用虚构编号代替真实标识。

| 记录 | 标识 | 名称 | 资料状态 |
|---|---|---|---|
| A | REF-01 | Example Alpha | 已有完整目录，旧网址有自然访问 |
| B | REF-01 | Alpha Example | 销售说可能为同义名，尚未复核 |
| C | REF-01 | Example Alpha — Grade B | 有独立订货号和不同采购文件 |
| D | 留空 | Example Alpha Plus | 来源未核实 |

完成一份合并决策表。指出谁来确认、哪些旧址需要保护、资料未核实前可做哪些工作。

<details>
<summary>参考解法 · 什么时候不应该合并</summary>

保护 A。B 先由产品负责人比对权威记录、规格与既有订单口径，确认为同一项后才考虑作为 A 的替代名称。合并前保留独有信息、链接和变更依据。C 的采购资料与订货动作不同，先保留独立入口并从 A 的比较区链接过去。D 留作内部待核实项，不凭名称推断标识。先统一字段和查重规则，再抽样复核，最后处理旧网址。

检验方式是让销售分别用主名称、同义名称和独立订货号找到正确资料。逐个检查站内搜索、外部链接、页面标题和表单带入的标识。

</details>

## 自评与讲评

下面是课堂评分，不能用于预测搜索排名。任一作品出现虚构客户成果、公开受限资料或无法证明的产品承诺，先修正再验收。

| 项目 | 10 分的基本要求 | 再得 10 分需要 |
|---|---|---|
| 关键词与页面 | 有原词、任务、目标页和排除项 | 能说明为什么保留旧页，以及什么证据会触发拆分 |
| 技术修复 | 有问题地址、症状、复现方法 | 有改动前后、回退条件和未核实项 |
| 英文内容 | 有可读首段、表格、FAQ 和询价动作 | 有事实出处、审核人和实际内链路径 |
| 站外引用 | 明确适合的来源和投稿理由 | 分清展示、链接、提及、引荐和复查状态 |
| 月度复盘 | 正确复算展示、点击、有效量 | 写出替代解释、负责人、下一步和复查时间 |

验收时把文件交给没参加写作的人，请他指出一个最先要改的网址，说明改哪里、为什么、谁确认、何时复测。若还要依赖作者口头补充，在相应工作表补上缺失的一列。

[回课程目录](README.md) · [开始自己的项目](../workflow/README.md)
