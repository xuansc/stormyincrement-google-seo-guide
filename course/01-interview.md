# 第 1 课　把询盘拆成产品、采购条件和内容缺口

[课程目录](README.md)　·　[练习资料](lab/README.md)　·　[风暴增长相关服务](https://www.stormyincrement.com/fu-wu/local-seo/)

**本课交付**　业务访谈纪要与证据清单。

先打开[开课资料](lab/README.md)，只读英文来信，遮住内部答复。试着回一封能推动报价的邮件。若你的第一句是 “Yes, we can supply 60 pieces”，先停一下。你已经把客户想买的规格，当成了工厂能够确认的供货条件。

## 1　从原句提取事实

把邮件复制到内部表格，按意思拆行。每行只放一个判断，保留英文原文，尤其不要把数字和修饰对象拆开。

| 买家原话 | 现在知道的 | 不能推断 | 交给谁追问 |
|---|---|---|---|
| Our old label says | 信息来自旧标签 | 现场设备仍与原来一致 | 销售问照片对应哪条线 |
| 20 in, 5 micron | 两个旧件标识 | 实际总长、连接方式或本厂等级定义 | 工程核对图纸和标识 |
| 60 replacements for two water lines | 合计需求 60 支 | 两条线各 30 支 | 销售取分项数量 |
| One housing was changed | 至少有一台设备改过 | 两条线可用同一款 | 工程分别建档 |
| quote both together | 希望集中报价 | 能把两个型号算作同一个采购项目明细 | 业务确认是否能分项列价 |

这一步会改变选题。单看前两个数字，很容易写成“20 英寸滤芯多少钱”。读到换过壳体，才发现买家首先需要知道两套设备能否放在一张询价单上、要交几份资料。后者能同时改善网站内容和业务回复。

## 2　约销售和工程各谈一次

销售访谈先复盘最近一笔卡住的报价。把报价单里最后才补齐的一列找出来。问“当对方第一次来信时，你为什么没法直接填这一列？”比问“我们有什么优势？”更容易得到具体答案。

工程访谈带着图 A 和图 B。依次问“目录里哪一列能区分它们”“哪张图能证明”“买家能看到哪一部分”“如果资料不足，最保守且准确的说法是什么”。比如图能证明两种端部示意有区别，不能证明 A 适用于买家第一条线。把这两个结论同时记入[证据表](../templates/evidence.csv)。

**资料取得后，写成三类可执行动作。**

1. 已核实且可公开。把系列名、两种代号和图示说明放入产品底表，注明来源版本。
2. 内部可用，公开受限。保留客户照片用于一对一核查，编辑只得到可公开的文字摘要。
3. 待确认。把“是否通用”改成“如何申请核对”，交由工程回复。待确认项不应阻塞整页中已经核实的部分。

## 3　写出第一封业务回复

> Thank you for the details. Could you label the two lines A and B and list the number of cartridges needed for each? Please tell us which housing was replaced. If drawings are unavailable, send the existing part references and any approved photos you already have for each line. We will review the two configurations separately before confirming what can be quoted together.

注意邮件里的 A、B 是现场编号，和演示产品 FC20-A、FC20-B 没有对应关系。将现场行名改成 Line 1、Line 2 更不容易让接手业务员误会。真正发给客户时采用后一种写法。

## 4　把访谈交给网站团队

在[范围表](../templates/scope.csv)填一行。市场填美国英语，产品填工业替换滤芯，买家填设备维护与采购，排除家用滤水壶，主入口为 `/cartridges/`。将“可跟进、有工业采购任务、在供货范围内”作为有效询盘的业务标准。技术资料不完整另记状态。

最后把客户要做的动作写成测试题。请一位不熟悉业务的编辑用手机找出两种端部的区别，并给两条线分别递交数量。如果他只能找到一张公司介绍和一个通用联系框，记录具体卡点。下一课据此选择要采集的数据。

## 课后实操

买家补充 “Line 1 needs 40, Line 2 needs 20. Only Line 2 has a new housing.” 该更新哪几项？能否直接把两个产品代号写入报价？

<details>
<summary>展开参考答案与判断依据</summary>

更新数量拆分、变更设备归属和资料状态。40 + 20 与总量 60 一致。仍缺两套设备各自的匹配依据，不能把两条线直接指派给 FC20-A 和 FC20-B。内部跟进表按一个采购机会、两行需求保存。网站报价区增加“设备是否变更”和“每组数量”即可复用这个发现。

</details>

[← 开课准备](lab/README.md)　·　[下一课 · 从零接手 GSC、GA4 与询盘记录 →](02-measure.md)
