# 第 13 课　筛选高权重外链并逐条验收

[课程目录](README.md)　·　[练习资料](lab/README.md)　·　[风暴增长相关服务](https://www.stormyincrement.com/fu-wu/gao-quan-zhong-wai-lian/)

**本课交付**　竞品引用差距、联络信和验收单。

收到一份外链报价单。站点 A 的工具评分 89，协会 B 只有 42。预算只能先做一个，该选谁？先打开[五个候选来源](lab/links.csv)，把评分这一列暂时隐藏。

## 1　盘点已有引用

从现有链接报告、引荐流量和合作伙伴资料中取样。按来源域名去重做一张“有多少个网站”的表，再按来源页保留一张“具体在哪里”的表。同一站十篇文章提及品牌是十个页面、一个来源域。保留每条落地页、锚文本、属性、首次发现、最近核验、来源地区和业务用途。

先查经销商 C。它的读者认识这类产品，已有链接还在指向旧分类。确认原授权关系、来源是否仍可访问、目标有没有改成同一产品。如果路径正确但有多次跳转，先完成站内修复，再根据合作关系请求对方直接更新。保留这项为“修复已有引用”，不能算新增域。

## 2　从对手的来源里找机会

选择两个确实与自己争同一采购任务的页面。对比它们被什么网站以何种理由引用。一个对手被协会的维护资料页引用，另一个被媒体引用了产品公告。检查哪个来源也会愿意使用你能提供的材料。记下栏目、编辑要求、实际读者和你能补上的缺口。

重新打开评分列。对每个候选逐项查找证据：

- 工具显示的域名指标属于哪家工具、哪个时间点？近期自然访问估算来自哪些国家和主题？有无与目标人群完全无关的突增？
- 具体栏目是否维护，能否匿名访问，页面能否从网站内部发现？仅凭一次搜索没找到，不能断言未收录。
- 编辑是否核对稿件，正文是否长期塞入互不相关的商业链接？对方是否要求付费且必须使用传递排名信号的锚文本？
- 落地页是否真的回答来源文章提出的问题？若链接被删除，这次合作还会不会给行业读者带来价值？

在样本里优先核对 C，新增机会优先 B。A 要求收费且指定普通精确匹配链接，放弃该条件。D 还没有展示页。E 是已公开的品牌提及。第三方分值可以辅助比较，不能抵消不相关或不合规的发布条件。

## 3　准备一次有具体用途的联络

把第 11 课的拆单表另做成一张空白采购记录，删掉公司机密和客户信息。对协会编辑说明哪一节资料可以用它补充。下面是待审核的英文邮件示范。

> **Subject — A two-line replacement enquiry worksheet for your maintenance resources**<br>
> Hello,<br>
> Your maintenance resources cover part identification. We prepared a one-page worksheet for buyers who have several housings and an older purchase order. It keeps the quantity, equipment change and available reference together for each line.<br>
> Would a blank copy and a worked example be useful for your next update? I can send both for editorial review and clarify the assumptions behind the example.<br>
> Thank you for considering it.

只有实际看过对方资料才保留第一句。按批准的身份发送，尊重对方是否采用和如何引用的决定。广告合作按[链接属性说明](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links)标明赞助关系，避免[链接垃圾行为](https://developers.google.com/search/docs/essentials/spam-policies)。

## 4　交付时拿出页面

假设协会发布了资料。未登录打开，找到正文中的链接，查看元素里实际 href 和 rel。点击后记录最终页面、状态、内容位置和语言。对照[渠道台账](../templates/outreach.csv)填入来源页、目标、锚文本、属性、日期、成本和下次复核。若脚本检查失败，先标待人工复核。若对方只上传了 PDF、没有链接，按实际记录资源采用情况。


## 课后实操

假设 B 发布一个有效新链接，C 完成旧链接更新，D 仍在审核，E 保留纯文字提及。报告里怎样写成果？

<details>
<summary>展开参考答案与判断依据</summary>

记录一个新发布链接、一条已有引用修复、一项待审和一条无链接提及。只有确认 B 以前没有引用过本站，才能另计一个新增引用域。即使链接均可用，也要等引荐访问和业务记录才能讨论询盘贡献。

</details>

[← 上一课](12-internal.md)　·　[下一课 · 实做 AI SEO、AEO 与海外 GEO →](14-geo.md)
