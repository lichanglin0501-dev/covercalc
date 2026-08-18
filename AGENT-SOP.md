# CoverCalc 后续 Agent SOP

把本文完整交给后续 agent。先读完再动手。站点已经存在，不要重做、不要换栈、不要另开仓库。

操作者：changlin li（GitHub `lichanglin0501-dev`，联系邮箱 `lichanglin0501@gmail.com`）。与用户沟通用简体中文。

---

## 1. 项目现状（2026-08-16）

| 项 | 值 |
| --- | --- |
| 仓库 | https://github.com/lichanglin0501-dev/covercalc |
| 生产地址 | https://covercalc-seven.vercel.app |
| 主机 | Vercel Hobby，连 GitHub `main`，推送即部署 |
| 技术 | 纯静态 HTML/CSS/JS，无框架、无构建 |
| 定位 | 英文、面向美国屋主和小承包商的用量计算器 + 教程 |
| 变现 | Google AdSense（尚未申请，页面里没有广告代码） |
| 联系邮箱 | lichanglin0501@gmail.com（也是 GitHub 登录邮箱） |
| 自定义域名 | 用户自己买，agent 不要代付。计划用便宜后缀（如 covercalc.xyz），不要坚持 .com |

公开页面 23 个：首页 1、About/Privacy/Contact 3、计算器 5（总览+油漆/地板/混凝土/围栏）、教程 14（总览+13 篇）。

计算器公式（不要改数字除非有实测依据）：

- 油漆默认 350 sq ft / gallon 乳胶漆，损耗默认 10%
- 地板按品类损耗（laminate 8–10%，tile 10–15%，斜铺另加）
- 混凝土输出立方码和 80-lb 袋，注明不是结构出图
- 围栏按板宽、柱距、门洞计板和柱

---

## 2. 目标与原则

1. 让站点能被 Google 收录，并达到 AdSense 审核能过的内容/政策页质量。
2. 流量目标是美国/海外英文访客。不要做简体中文大陆站，Google 广告在大陆不稳定。
3. 每篇教程必须让人不用点计算器也能看懂：公式、默认损耗、带数字的例题。
4. 禁止薄内容、批量 AI 列表、工具站空壳。Google 对 scaled content abuse 和 “Valuable Inventory: No Content” 会拒 AdSense。
5. 未获 AdSense 批准前，不要插入真实广告代码。占位注释 `ADSENSE PLACEHOLDER` 可以留着。

---

## 3. 日常改站流程

1. 在仓库里改文件（或用户本机 clone 后改）。
2. 提交并 `git push origin main`。
3. 等 Vercel 自动部署（一两分钟）。
4. 打开 https://covercalc-seven.vercel.app 对应页面确认。
5. 自定义域名接好后，改完还要更新 canonical / OG / JSON-LD / sitemap.xml / robots.txt 里的主机名。

提交信息用英文短句说明为什么，例如：`Add guide for exterior paint coverage.`

作者邮箱用 `lichanglin0501@gmail.com`。不要改全局 git config。可用环境变量：

```bash
GIT_AUTHOR_NAME='lichanglin0501-dev'
GIT_AUTHOR_EMAIL='lichanglin0501@gmail.com'
GIT_COMMITTER_NAME='lichanglin0501-dev'
GIT_COMMITTER_EMAIL='lichanglin0501@gmail.com'
```

不要 `git clone` 到无关机器凑合看。已有仓库就在上面改。

---

## 4. 新增一篇教程

文件放 `guides/<slug>.html`。复制现有一篇教程的头尾（nav、footer、CSS/JS 路径），不要换视觉风格。

每页必须有：

- `lang="en"`
- 独立 `<title>` 和 meta description
- canonical + OG，主机用当时的生产域名
- 一个 `h1`
- 页脚 `lichanglin0501@gmail.com` + independent-site 声明
- 正文约 900–1300 英文词，含公式和完整例题
- 链到对应计算器
- JSON-LD（HowTo 或 FAQPage），内容必须来自正文，禁止假评分、假评论
- 美国英语，不要翻译腔

然后：

1. `guides/index.html` 加卡片
2. 相关计算器页加 related 链接
3. 首页若有教程列表则加上
4. `sitemap.xml` 加一条 `<loc>`

不要为了凑数量一天灌 20 篇空文。优先高意向查询：how much paint for X, how many boxes, bags vs truck, fence panels for N feet。

---

## 5. 选题搜索 SOP

没有付费关键词工具也可以搜。先搜「有没有人会这样问」，再决定写不写。不要编造搜索量。

### 用什么搜

分两个阶段：

**A. 还没有 Search Console 数据（现在）**

用 Google **美国结果**，不要用国内百度，也不要开翻译页当需求。

1. 打开 https://www.google.com  ，搜索设置地区为 United States，语言 English。
2. 种子词（每次只搜一类）：
   - paint: `how much paint for`, `paint calculator`, `gallons of paint 12x12`, `paint coverage 350`
   - flooring: `how many boxes of flooring`, `flooring waste factor`, `laminate vs tile waste`
   - concrete: `80 lb bags for slab`, `concrete calculator cubic yards`, `shed pad concrete`
   - fence: `how many fence panels for 100 feet`, `fence post spacing 6 or 8`
3. 看四块免费信号，全部记下来（原句，不要改写）：
   - 搜索框 **自动补全**（停在词中间等它出建议）
   - 结果页的 **People Also Ask**
   - 页底 **Related searches**
   - 前 10 条里别人标题怎么写（学问法，不要抄正文）
4. 可选：同一词再搜一遍，加上 `calculator` 或房间尺寸（`10x10`, `12x12`, `8x10 shed`）。带尺寸的问法优先写。

**B. 有 Search Console 之后（更准）**

1. https://search.google.com/search-console → 效果 → 查询。
2. 国家筛 United States。点「查询」看真实问法。
3. 优先：有展示、几乎没页面占住的词（有 impression、点击少或没有对应 URL）。
4. 有点击但 CTR 低的：改旧文标题，不要新开一篇重复页。
5. Search Console 只告诉你「写什么」，数字仍以计算器为准。

不要用：百度指数、国内 5118、买来的 Ahrefs 账号、随机「2026 最高 RPM 关键词」列表。那些和这个站的美国用量查询对不上。

### 一条问法能不能写

必须同时满足，否则丢掉：

1. **能接到现有四个计算器之一**。接到不了就不要写（例如「最好的油漆品牌 2026」）。
2. **能写出一组具体尺寸并算完**。没有数字的资讯稿不要写。
3. **`guides/` 里没有同一问法**。近重复（只是尺寸从 12x12 换成 12x13）也不要新开，去改旧文加一张尺寸表。
4. **意图是估算用量**，不是购物比价站、不是 DIY 人生鸡汤。
5. 标题像人会打进 Google 的句子：`How much paint for a 10x12 bedroom`，不要 `The Complete Painting Bible`。

### 一次搜索的产出（交给写作）

搜完只留下 **1 个** 题目再写（本周 1–2 篇就搜 1–2 次，不要一次囤 30 个）。写给下一篇用的便条：

```
query: How many 80-lb bags for a 10x10x4 slab
calculator: /calculators/concrete.html
example: 10 ft x 10 ft x 4 in, 10% waste
PAA to answer in-page: (贴原句)
not writing because duplicate?: no
```

然后按第 4 节成文，按第 6 节发布。

### 搜索时禁止

- 为了「覆盖长尾」用 AI 生成 50 个问法再批量写页
- 把竞品计算器的文案搬过来
- 用中文搜索中文问法再翻译成英文当美国需求
- 编造月搜索量数字写进文章或 SOP 记录

---

## 6. 持续更新文章

这是长期内容运营，不是一次性写完。后续 agent 按这个节奏做，不要等用户每次催。

### 节奏

- 正常：每周 **1–2 篇** 新教程（900–1300 词），质量优先。
- 有 Search Console 数据后：每周 **1 篇新文 + 1 篇改旧文**（补例题、补内链、按实际查询改标题）。
- 不要一天发 5 篇以上。AdSense 和 Google 都把短时间大量近重复页面当 scaled content。
- 用户如果说「先停更新」，立刻停，不要自己加更。

### 每轮怎么选题（先选再写）

1. 打开 `guides/` 列出已有 slug，**禁止重写已有题目**。
2. 只做四个垂直：油漆、地板、混凝土、围栏。不要写理财、VPN、泛家居资讯。
3. 优先「带数字的用量问题」，因为能接到现有计算器，也更好排：
   - 油漆：房间尺寸表、天花板、门框踢脚线、深色盖浅色、新石膏板、外墙（注明覆盖率不同）
   - 地板：盒数、房间不规则、楼梯、地砖对角、underlayment
   - 混凝土： shed pad、人行道厚度、袋装 vs 搅拌车临界点
   - 围栏：坡地、转角柱、大门柱、100/150/200 英尺
4. 标题用用户会搜的英文，例如 `How many 80-lb bags for a 10x10 slab`，不要 `Ultimate Guide to Concrete 2026`。
5. 写之前在正文里准备 **一组具体尺寸**（长宽高、损耗%、覆盖率），全文只用这一组，算完要自洽。

### 已有文章（不要再写一遍）

paint-waste-factor, how-much-paint-12x12-room, how-much-paint-for-a-ceiling, primer-and-second-coat, flooring-waste-factor, how-many-boxes-of-flooring, tile-vs-plank-waste, concrete-bags-vs-truck, concrete-slab-bags-for-shed, fence-post-spacing, how-many-fence-panels-for-100-feet, measure-a-room, common-estimating-mistakes。

### 单篇发布清单

按第 4 节做完 HTML 后：

1. 推 `main`，等 Vercel。
2. 生产环境打开新页，检查计算器链接、例题数字、邮箱页脚。
3. 告诉用户新 URL（生产主机 + `/guides/<slug>.html`）。
4. 若用户已接 Search Console：提醒他用 URL 检查提交该页。sitemap 已含新 URL 即可，不必每次重交整张图。
5. 在本 SOP 的「已有文章」列表末尾补上新 slug，避免下一任 agent 重复写。

### 改旧文（比硬写新文更重要）

出现这些情况就改旧文，不要再开一篇近重复：

- Search Console 里有展示但 CTR 低：改 title/description，不要改 URL。
- 有人搜了近似词但点到不相关页：在旧文顶部加 2–3 句澄清并内链。
- 公式和计算器不一致：以计算器为准改文章。

改旧文同样推 `main`。不要改文件名/URL，否则外链和收录会断。

### 用户一句话怎么响应

| 用户说 | 做 |
| --- | --- |
| 持续更新 / 按 SOP 更新 | 按第 5 节搜 1 个问法，按第 4 节写，回报 URL |
| 本周更新 | 同上，只做 1 篇，除非用户明确要两篇 |
| 暂停更新 | 不写新文 |
| 把某篇改一下 | 只改该 URL，不新建 |

---

## 7. 域名接到 Vercel（用户买好之后）

用户自己在 Spaceship 等注册商付款。agent 不要用公网隧道代替域名。

买好后：

1. 在 Vercel 项目 CoverCalc → Settings → Domains 添加域名
2. 按 Vercel 提示在注册商加 DNS（通常是 A/CNAME 或 nameserver）
3. HTTPS 自动即可
4. 全站替换生产主机：
   - 现在：`https://covercalc-seven.vercel.app`
   - 换成：`https://<用户的域名>`
   - 涉及：所有 HTML 的 canonical/OG/JSON-LD、`sitemap.xml`、`robots.txt`、`README.md`、本 SOP 的表格
5. 推 `main`，确认新域名能打开且证书正常

AdSense 申请 URL 必须是用户自己的标准域名，不要用 `*.vercel.app` / `*.github.io`。

---

## 8. 收录（用户可自己点，agent 可指导）

站内 SEO 已做：独立标题描述、canonical、OG、JSON-LD、robots、sitemap、内链。站外需要账号验证，agent 不能代替用户完成 Google 登录。

让用户做：

1. [Google Search Console](https://search.google.com/search-console)  
   用 `lichanglin0501@gmail.com` 登录。先加 URL 前缀（有域名后改成域名属性更好）。验证后 Sitemaps 提交：  
   `https://<生产主机>/sitemap.xml`
2. [Bing Webmaster Tools](https://www.bing.com/webmasters)  
   可从 Search Console 导入。sitemap 同样提交。
3. Google 已关闭旧 ping。IndexNow 只对 Bing/Yandex 等有效，对 Google 无效。不要买外链、不要群发目录。GitHub 仓库本身算一条正常链接。

---

## 9. 何时申请 AdSense

同时满足再申请：

- 自定义域名已解析、HTTPS 正常
- About / Privacy / Contact 可从页脚点到，Privacy 含尚未投放但将来投放时的 Google 广告/cookie 说明，并链到 https://policies.google.com/technologies/partner-sites
- 每篇工具页离开计算器仍可读（公式+例题）
- 不要在审核前插入广告 JS
- 申请账号国家填中国（用户在国内），收款走电汇或 Hyperwallet，不要填假地址

入口：https://www.google.com/adsense  
站点 URL 填自定义域名根，不要带子路径。

若被拒 “low value content” / “no content”：加真正能教东西的教程，不要加空博客。工具站常见失败是只有输入框、教程是清单凑数。

批准后：把 publisher id 填进 `ADSENSE PLACEHOLDER`，遵守广告对内容比例，不要把广告放进无内容屏。

---

## 10. 验收清单（每次改动后）

- [ ] 计算器输入仍能算出结果，公式没被改乱
- [ ] 全站没有 `covercalc.example`
- [ ] 联系邮箱仍是 `lichanglin0501@gmail.com`
- [ ] 新页已进 sitemap
- [ ] 生产 URL 能打开新页
- [ ] 没有误加 AdSense 脚本（批准前）

---

## 11. 禁止事项

- 重写视觉或迁移到 React/Next（无必要）
- 批量生成 AI 薄页、标签页、doorway
- 伪造公司名、电话、街道地址、作者履历
- 把站点做成简体中文大陆流量站再接 AdSense
- 购买外链、点击、流量
- 在对话里让用户粘贴密码或支付卡；域名付款用户自己在注册商完成
- 对 main 做破坏性 force push

---

## 12. 用户可能说的下一句话 → 做什么

| 用户说 | Agent 做 |
| --- | --- |
| 域名买好了 xxx | 按第 7 节接到 Vercel 并替换主机名 |
| 再写几篇 / 持续更新 | 按第 5 节搜索选题，按第 4 节写，按第 6 节发布 |
| 本周更新 | 只发 1 篇：第 5 节搜索 + 第 4 节写 |
| 帮我交收录 | 给出 Search Console / Bing 链接和 sitemap URL，需要的话准备 HTML 验证文件 |
| 申请 AdSense | 先跑第 9 节清单，缺什么补什么，再指导申请 |
| 怎么搜索 / 选题 SOP | 按第 5 节做一轮美国 Google 搜索，交出 1 条便条，不要编搜索量 |
| 改文案/改公式 | 小改后推 main，核对计算器 |
