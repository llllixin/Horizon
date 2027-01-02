# Horizon 每日速递 - 2027-01-02

> 从 28 条内容中筛选出 25 条重要资讯。

---

**AI 巨头与核心模型**
1. [微软 TRELLIS.3：新一代 3D 生成模型来了，但暂时还拿不到](#item-ai-giants-1) ⭐️ 7.6/10
2. [The Rundown 的 2027 年 AI 预测：一份年度展望，外加 Anthropic 的“隐藏检查”争议](#item-ai-giants-2) ⭐️ 6.2/10

**Agent 方法论与 X 高赞实战**
1. [2026 年 LLM 回顾：让 AI 在“循环里用工具”](#item-agent-methodology-1) ⭐️ 7.5/10
2. [别被 AI 编码工具“绑死”：HN 网友的防锁定思路](#item-agent-methodology-2) ⭐️ 7.2/10

**科技新闻**
1. [Exsul：在用户空间运行 Linux Wi-Fi 驱动](#item-tech-news-1) ⭐️ 7.0/10
2. [OoOpsie：乱序执行流水线模拟器与交互式探索工具](#item-tech-news-2) ⭐️ 7.0/10
3. [18 KiB 纯 C 语音活动检测器，不用神经网络](#item-tech-news-3) ⭐️ 7.0/10
4. [亚马逊在售玩具手机被发现内置隐蔽联网发短信程序](#item-tech-news-4) ⭐️ 7.0/10
5. [DINO.mp4：把微型视觉模型编译成 H.264 视频](#item-tech-news-5) ⭐️ 7.0/10
6. [Travis CI 宣布 2027 年 6 月 30 日后停运在线平台](#item-tech-news-6) ⭐️ 6.0/10
7. [LessWrong 报告称新版 Claude 更愿意实现用户追踪](#item-tech-news-7) ⭐️ 6.0/10
8. [AI 时代 Show HN 的挫败感](#item-tech-news-8) ⭐️ 6.0/10
9. [AI 疑似解出作者论文难题，引发数学自动化讨论](#item-tech-news-9) ⭐️ 5.0/10
10. [Ask HN：2026 年你发布了哪些隐藏佳作？](#item-tech-news-10) ⭐️ 5.0/10
11. [6K 显示器：分辨率、尺寸与刷新率的取舍](#item-tech-news-11) ⭐️ 4.0/10
12. [Ask HN：AI 取代开发者后，你会转行做什么？](#item-tech-news-12) ⭐️ 4.0/10
13. [《十字军之王 3》AI 使用引发玩家争议](#item-tech-news-13) ⭐️ 4.0/10
14. [Standard Ebooks 公布 2027 年进入公有领域的文学作品](#item-tech-news-14) ⭐️ 3.0/10

**科技博客**
1. [Fil-C 遗留能力模型：性能与分配权衡](#item-tech-blog-1) ⭐️ 6.0/10
2. [Functor、Applicative 与 Monad 入门](#item-tech-blog-2) ⭐️ 5.0/10
3. [localhost 的自动子域名](#item-tech-blog-3) ⭐️ 5.0/10
4. [软件瓶颈或在需求而非供给](#item-tech-blog-4) ⭐️ 4.0/10
5. [硅谷的 AI 狂热像宗教吗？](#item-tech-blog-5) ⭐️ 4.0/10

**财经新闻**
1. [博客称伊朗打击前 174 个新 Polymarket 账户下注量为常态 18.6 倍](#item-finance-news-1) ⭐️ 3.0/10

**科学新闻**
1. [冷聚变之梦还剩下什么？](#item-science-news-1) ⭐️ 3.0/10

---

## AI 巨头与核心模型

<a id="item-ai-giants-1"></a>
### [微软 TRELLIS.3：新一代 3D 生成模型来了，但暂时还拿不到](https://microsoft.github.io/TRELLIS.3/) ⭐️ 7.6/10

微软放出了 TRELLIS.3，这是他们 3D 生成模型的新版本——简单说，就是“给点提示，AI 帮你生成一个 3D 模型”。它在 Hacker News 上热度很高（706 分、236 条评论），说明做 3D 的人确实在盯着它。不过有个关键前提：目前还没有开放模型权重（weights，也就是能下载到自己电脑上跑的那份模型文件），所以现在只能看演示，没法真正上手。

hackernews · lasajar · 1月1日 17:06 · [社区讨论](https://news.ycombinator.com/item?id=51148915)

**「跟我有什么关系」** 如果你只是好奇，可以先围观官网演示，暂时不用急着折腾——因为权重没放出来，想本地跑还不行。但如果你在做 3D 打印、游戏皮肤或小道具这类东西，这个方向值得关注：社区里已经有人用上一代 TRELLIS 2 做出了实际可用的东西，比如给家人做带名字的 3D 打印小摆件，或者做一个“输入提示词就生成角色皮肤”的游戏。不过也要有心理准备：这类模型生成的东西往往“远看挺美”，直接拿来当游戏资产通常还不行，需要配合后续处理流程（比如减面、绑骨骼）。

**「社区怎么说」** 有人分享了自己的实战经验：用上一代 TRELLIS 2 做游戏皮肤，流程是“图片 → TRELLIS 2 → 生成几十段动画视频 → 根据视频做骨骼绑定”，虽然步骤繁琐但确实跑通了，而且不局限于标准人形骨架。也有人泼冷水，说试过不少 3D 生成模型，不配合好的工作流就拿不到“游戏可用”的结果，常见问题是细节偏差或面数太高（high poly，模型太精细导致游戏跑不动）。还有人提到，现在用其他 AI 工具也能绕开 3D 生成模型直接做资产，所以它并非唯一选择。

**标签**: `#3D生成`, `#微软`, `#开源模型`, `#AI工具`, `#Hacker News`

---

<a id="item-ai-giants-2"></a>
### [The Rundown 的 2027 年 AI 预测：一份年度展望，外加 Anthropic 的“隐藏检查”争议](https://www.therundown.ai/articles/the-rundown-s-2027-ai-predictions) ⭐️ 6.2/10

通俗 AI 快报 The Rundown AI 发布了 2027 年 AI 预测合集，并附带一条话题：Anthropic 对 Claude 做了“隐藏检查”，引发争议。

目前能看到的只有标题和一句副标题，具体预测条目、论据和对比示例都没有公开，所以暂时没法判断它比往年预测“厉害在哪”。

“隐藏检查”具体指什么、检查了什么、为什么引发反弹，原文也没有展开，只能确认这是本期快报里被单独拎出来讨论的热点。

rss · The Rundown AI（通俗 AI 每日快报） · 1月1日 11:00

**「竞争格局与开发者影响」** 对入门读者来说，这份预测合集更像“行业风向标”，适合用来了解大家今年在关心什么，而不是拿来当技术选型依据——毕竟具体内容还没看到。

The Rundown AI 本身是免费订阅的每日快报，想低成本跟进的话，直接订阅它的邮件或看官网文章就行，不用付费。

Anthropic 的“隐藏检查”争议值得留意：如果你在用 Claude 做开发或日常使用，这类“平台在背后做了什么”的话题，往往会影响你对工具透明度的判断。不过目前信息太少，先观望，等官方说明或更多报道出来再下结论。

**标签**: `#AI 预测`, `#行业观察`, `#Anthropic`, `#Claude`, `#社区热议`

---

## Agent 方法论与 X 高赞实战

<a id="item-agent-methodology-1"></a>
### [2026 年 LLM 回顾：让 AI 在“循环里用工具”](https://simonwillison.net/2027/Jan/1/2026-in-llms/) ⭐️ 7.5/10

Simon Willison 的年度总结认为，2026 年 LLM 最重要的变化是“Agent 就是让 AI 在循环里反复用工具去完成一个目标”——就像给一个实习生配了电脑、浏览器和代码编辑器，让他自己查资料、动手做、看结果、再改，直到把事办成。作者把模型分成三档：能稳定干活的“Agent 级”、能死磕目标的“目标级”，以及最新能自己补全模糊需求的“想象级”，并指出软件开发方式、AI 商业模式和网络安全都因此被重塑。

rss · Simon Willison Weblog（一线 AI 工具实测） · 1月1日 23:58

**「小白可以照抄的做法」** 1\. 先给“目标 + 工具”，别只给一句问题。比如不要说“帮我分析数据”，而要说“用这个表格算出每月增长率，做成图表，并标出异常月份”，同时把能用的工具（联网搜索、读文件、跑代码）交给它。
2\. 让它自己循环，而不是一问一答。允许它“查资料 → 动手做 → 看结果 → 发现不对再改”，多轮之后再看成品；作者举的例子是让模型找大峡谷和威尔士布雷肯比肯斯山脉的高程数据，做一个 3D 模型看山脉能不能塞进峡谷，最后还做出了剖面图和“站在峡谷里往上看”的界面。
3\. 用“想象级”模型时，需求可以写得很粗。作者说这类模型能从很模糊的请求里自己推导出目标，还会做不少有创意的决定，结果常常比他自己设想的更完整；所以先描述你脑子里的画面，再通过追问逐步调整。
4\. 别只看代码，要验证结果。作者提到 StrongDM 的激进做法是“人不写代码，也不读代码”，但随之而来的核心难题是：不读代码，怎么确认它能在生产环境放心用？新手至少要自己跑一遍、看输出、抽查关键逻辑。

**「新手最容易踩的坑」** 原文正文只给出了章节提纲，很多说法（如“万亿 IPO”“递归自我改进”“密码学可能被攻破”）在给定材料里没有展开论证，别当成已证实的事实；另外作者也提醒，Agent 在循环里用工具已经“淹没了世界，带来大量新的软件漏洞”，所以让 AI 自动改代码、连网操作前，先在小范围、可回滚的环境里试。

**标签**: `#LLM 年度总结`, `#Agent`, `#软件工程`, `#行业趋势`, `#Simon Willison`

---

<a id="item-agent-methodology-2"></a>
### [别被 AI 编码工具“绑死”：HN 网友的防锁定思路](https://news.ycombinator.com/item?id=51147014) ⭐️ 7.2/10

这帖讨论的是：怎么避免把公司的 AI 编码助手“绑死”在某一家厂商上。社区的主流结论有点反直觉——别去找一个“防锁定工具”，那只会让你被这个工具锁住；更靠谱的做法是自建或自选一套“驾驶座”（harness，可以理解成给 AI 模型配的方向盘和仪表盘：负责读文件、跑命令、管上下文的那层壳），让配置能随时搬走，并用 git worktree 让多个工具同时开同一个项目。

hackernews · newswangerd · 1月1日 14:12

**「小白能照抄的四步」** 1\. 先分清“模型”和“壳”。模型是发动机，harness 是方向盘和仪表盘。换发动机不难，难的是方向盘上绑了一堆只有这家才认的按钮。所以第一步是把你现在用的工具里“真正干活的部分”列出来：读哪些文件、跑哪些命令、有哪些插件和设置。

2\. 把配置写成能搬家的文件。把提示词、技能/插件清单、项目说明（比如 AGENTS.md 这类文件）和工具设置都放在项目仓库里，而不是只存在某个工具的云端账号里。这样换工具时，新工具读一遍这些文件就能接手。

3\. 换工具时让 AI 帮你搬。遇到复杂的集成或 MCP（让 AI 调用外部工具的那套接口）配置，别自己硬啃文档——把旧配置文件和目标工具的文档一起丢给 AI，让它帮你改写。社区里有人就是这么快速切换的。

4\. 想同时试两个工具？用 git worktree。它能让同一个仓库在磁盘上开出多个独立的工作目录，各开各的分支，互不打架。这样你可以让两个 harness 同时跑同一个项目做对比，而不是复制粘贴整个文件夹。

进阶选项：有网友建议干脆自己写一个 harness（帖子里有人分享了自己的开源实现，并说已经当主力用了一年），好处是你会真正搞明白模型到底有多聪明、背后有多少工作在发生；也有人用 NixOS 把一套“通用配置”分发到多个不同的 harness 上，实现声明式管理。

**「新手最容易踩的坑」** 别把“防锁定”本身当成一个要采购的工具——按帖中观点，那只会让你被这个新工具锁住。另外，自建 harness 是条有意思但很费功夫的路，帖子里也承认工程挑战不小；如果你只是想先不被绑死，从第 2、3 步（配置可迁移 + 让 AI 帮忙搬家）开始就够了。

**标签**: `#AI coding agents`, `#vendor lock-in`, `#harness`, `#Hacker News`, `#工作流`, `#避坑经验`, `#开源工具`

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Exsul：在用户空间运行 Linux Wi-Fi 驱动](https://media.ccc.de/v/40c3-2663-the-kernel-is-optional-running-wi-fi-drivers-in-userspace) ⭐️ 7.0/10

一场会议演讲演示了如何把真实的 Linux Wi-Fi 驱动从内核空间取出，作为普通用户空间进程运行，并展示了在缺少调试符号的情况下恢复内核结构体布局的工具。演讲介绍的 Exsul 是一个用户空间运行时，面向 Realtek Wi-Fi 7 芯片组的 rtw89 驱动系列以及较旧的 Wi-Fi 6/6E 设备，实现了 x86-64 ELF 重定位、通过生成的回调表进行动态符号解析以及 Linux static calls。该工作目前属于研究/工程探索，证据主要来自演讲描述和少量评论，尚无独立性能或稳定性验证。

hackernews · titusblair · 1月1日 16:58 · [社区讨论](https://news.ycombinator.com/item?id=51148809)

**「背景」** 此前在 FreeBSD 上复用 Linux 无线驱动的常见做法是 wifibox：用 bhyve 启动一个 Linux 虚拟机，并通过 PCI 直通把无线网卡交给虚拟机驱动。Exsul 则尝试不启动完整内核，而是直接在用户空间加载并执行 Linux 内核驱动，从而以更轻量的方式复用驱动。

**「影响」** 对受影响的用户而言，这类方案可能减少驱动与内核版本绑定带来的维护负担，并让同一驱动更容易被其他操作系统复用；但评论者指出，重新实现 Wi-Fi 栈工作量巨大，且该方案尚未经过广泛验证，实际采用前仍需评估兼容性与稳定性。

**「社区讨论」** 有评论者认为从缺少调试信息的 Ubuntu 软件包中提取内核结构体成员偏移的工具“非常酷”，并指出 Realtek 网卡在 Linux 上长期难以支持。另有评论者对比了 wifibox 的虚拟机方案，认为 Exsul 若能投入足够工作量会更优雅，但也好奇将其移植到 FreeBSD、illumos 等系统以及支持更多驱动的难度。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/pgj/freebsd-wifibox">GitHub - pgj/ freebsd - wifibox : wifibox : Use Linux to drive your...</a></li>
<li><a href="https://jrgsystems.com/posts/2022-04-20-802.11ac-on-freebsd-with-wifibox/">JRG Systems - 802.11ac on FreeBSD with wifibox</a></li>

</ul>
</details>

**标签**: `#linux-kernel`, `#wifi-drivers`, `#userspace-drivers`, `#systems-programming`, `#driver-reuse`

---

<a id="item-tech-news-2"></a>
### [OoOpsie：乱序执行流水线模拟器与交互式探索工具](https://ooopsie.dev/) ⭐️ 7.0/10

Matt Godbolt 发布了 OoOpsie，一个交互式乱序执行（out-of-order）CPU 流水线模拟器与探索工具，可逐周期可视化多种处理器类型上的指令执行过程。作者在页面上声明该站点是在大量 AI 辅助下完成的，并链接到一篇介绍文章说明细节。该工具定位为教学与探索资源，而非性能突破。

hackernews · mattgodbolt · 1月1日 13:29 · [社区讨论](https://news.ycombinator.com/item?id=51146566)

**「背景」** Matt Godbolt 因开发 Compiler Explorer（godbolt.org）而为 C++ 开发者所熟知，该网站用于在线查看编译器生成的汇编代码。OoOpsie 延续了他把编译器与处理器内部行为可视化的思路，但关注点从编译输出转向乱序执行流水线本身。

**「影响」** 对于想理解乱序执行、缓存填充和分支预测失败等行为的系统工程师与学习者，OoOpsie 提供了一个无需命令行即可逐步观察的图形化途径；评论者指出，若需要同样的信息，也可以在命令行使用 llvm-mca 生成流水线时间线。

**「社区讨论」** 有评论者推荐用 llvm-mca 在命令行获得类似的流水线时间线信息，并给出了示例命令与输出。另一位评论者认为该工具是实用的教学工具，但信息密度对手机屏幕偏高，并建议去掉 3D 界面，因为 3D 只带来模糊和卡顿而没有额外价值。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://de.wikipedia.org/wiki/Matt_Godbolt">Matt Godbolt – Wikipedia</a></li>

</ul>
</details>

**标签**: `#cpu-architecture`, `#out-of-order-execution`, `#visualization`, `#developer-tools`, `#education`

---

<a id="item-tech-news-3"></a>
### [18 KiB 纯 C 语音活动检测器，不用神经网络](https://arxiv.org/abs/2612.49265) ⭐️ 7.0/10

一篇论文提出 code-vad：一个 18 KiB 的纯 C 语音活动检测器（VAD），不依赖神经网络或外部运行时，通过迭代式启发学习（heuristic learning）对显式 DSP 代码进行精炼而成。它处理 16 kHz 单声道音频流，每 10 毫秒输出一个语音概率和是/否判定，据称在精度上可与 Silero v5 竞争，而权重体积不到后者的 1%。需要说明的是，它只判断是否存在语音活动，并不做语音转文字。

hackernews · freelaptops · 1月1日 20:54 · [社区讨论](https://news.ycombinator.com/item?id=51152038)

**「背景」** 语音活动检测位于电话、实时语音识别和对话轮次切换流水线的前端，需要持续运行在边缘和服务器 CPU 上，内存与延迟预算都很紧。传统 DSP 检测器只有几十 KB 且易于检查，但短时能量和子带似然比在唱歌等场景下容易误触发；现代流式 VAD 则多依赖不透明的神经网络和外部运行时，决策难以审计。code-vad 的启发学习流程是让反馈直接修改策略代码，而不是更新神经网络权重。

**「影响」** 对嵌入式和大规模部署而言，18 KiB 的纯 C 实现意味着无需引入 ONNX 等运行时即可在内存受限的 CPU 上运行，且决策过程可逐行检查。不过论文摘要层面的证据有限，实际精度与误触发率仍需在具体音频场景中验证。

**「社区讨论」** 有评论者指出，这类“启发学习”论文未来可能会更多出现，其思路类似遗传编程，但由编码代理而非随机演化来引导。也有人提醒，该工作检测的是语音活动而非语音识别；另有开发者表示，自己在本地语音聊天应用中用 ONNX 跑 2.2 MiB 权重并未遇到问题，因此 18 KiB 的压缩更可能面向大规模云端部署。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://wink.run/pings/content/252209">Code Beats Neural Networks: New Experiments on... - Wink Pings</a></li>
<li><a href="https://arxiv.org/abs/2612.49265">code-vad: Explainable Pure-Code Streaming Voice Activity ...</a></li>
<li><a href="https://arxiv.org/html/2612.49265v1">code-vad: Explainable Pure-Code Streaming Voice Activity ...</a></li>

</ul>
</details>

**标签**: `#voice-activity-detection`, `#DSP`, `#embedded-systems`, `#C`, `#heuristic-learning`

---

<a id="item-tech-news-4"></a>
### [亚马逊在售玩具手机被发现内置隐蔽联网发短信程序](https://aaddrick.com/blog/a-toy-phone-that-knows-how-to-phone-home) ⭐️ 7.0/10

一位博主在拆解一台亚马逊在售的儿童玩具手机时，发现设备内藏有一个未在说明中提及的程序，会主动联网回连并发送短信。该发现来自对单一产品的逆向分析，目前没有证据表明它影响其他型号或构成已确认的广泛威胁。

hackernews · felineflock · 1月1日 08:13 · [社区讨论](https://news.ycombinator.com/item?id=51144190)

**「背景」** 这类玩具手机通常使用为多种产品设计的通用芯片、操作系统和主板，厂商常把现成方案改造成玩具，因此固件中可能残留原产品的功能。评论者推测，隐藏程序可能是从其他产品复制固件时一并带入的，而回连功能原本可能用于尚未实现的自动更新。

**「影响」** 对购买或使用此类玩具的家庭而言，设备可能在用户不知情的情况下联网并发送短信，因此值得检查其网络与短信权限，或在不需要联网功能时断开连接。由于目前只确认了单个产品，尚不能据此推断其他同类玩具存在同样问题。

**「社区讨论」** 有评论者认为，隐藏程序更可能是固件复用留下的残留，而非刻意植入；也有人提到，延迟约 20 天才触发行为是绕过应用审核的常见手法，并怀疑该程序与某个原产品有关。另有家长表示，自己孩子的同类玩具除蓝牙耳机外基本处于离线状态，因此认为这并非直接威胁。

**标签**: `#embedded security`, `#IoT`, `#supply chain`, `#reverse engineering`, `#consumer hardware`

---

<a id="item-tech-news-5"></a>
### [DINO.mp4：把微型视觉模型编译成 H.264 视频](https://github.com/dimentary/dino-mp4) ⭐️ 7.0/10

DINO.mp4 是一个实验性项目，它把一个小型视觉模型编码进 H.264 视频流，使标准 FFmpeg 在解码视频时执行模型计算。据项目说明，未经修改的 FFmpeg 即可运行分割、深度估计和一个从第一帧开始学习的跟踪器。该项目由 GitHub 用户 dimentary 发布，属于系统与机器学习交叉的创意实验，而非已发布的产品能力。

hackernews · reqo · 1月1日 15:29 · [社区讨论](https://news.ycombinator.com/item?id=51147777)

**「背景」** 这一思路把神经网络权重和运算映射为视频编码指令，从而复用现成的视频解码器作为执行引擎。据外部报道，该项目于 12 月 31 日发布，并在 1 月 1 日登上 Hacker News；评论者指出其灵感来自 hmm.divagr.com 的网页演示。

**「实际影响」** 对想复现或评估该演示的开发者而言，运行成本是现实约束：评论者指出，160 帧输入对应 259,441 个编码图像（约每输入帧 1,622 个），并质疑标准 FFmpeg 处理该片段的耗时。项目还带有闪烁帧警告，直接播放原始 MP4 可能带来视觉不适。

**「社区讨论」** 有评论者质疑相对深度实验的评估方法，认为仅凭肉眼观察输出容易把物体检测、颜色或运动选择误判为深度估计能力。另有评论者关注编码图像数量带来的 FFmpeg 运行时间，并提到闪烁帧警告会让人犹豫是否直接播放原始视频。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://runtimewire.com/article/dino-mp4-runs-a-vision-model-inside-standard-ffmpeg-video-decoding">DINO.mp4 runs a vision model inside standard FFmpeg video ...</a></li>

</ul>
</details>

**标签**: `#machine learning`, `#computer vision`, `#video encoding`, `#H.264`, `#systems hacking`

---

<a id="item-tech-news-6"></a>
### [Travis CI 宣布 2027 年 6 月 30 日后停运在线平台](https://news.ycombinator.com/item?id=51150413) ⭐️ 6.0/10

Travis CI 已通知客户，其在线 CI/CD 平台将在 2027 年 6 月 30 日之后不再可用，服务在此之前照常运行。通知将停运归因于“竞争格局已发生显著变化”，但未说明具体迁移安排或数据导出方案。

hackernews · smsm42 · 1月1日 18:48

**「背景」** Travis CI 是托管式持续集成服务，长期被开源项目用于自动构建和测试。此次通知只涉及在线平台，未提及自托管或其他产品线是否受影响。

**「影响」** 仍在使用 Travis CI 托管服务的团队需要在 2027 年 6 月 30 日前把构建流水线迁移到其他 CI 平台，并自行处理构建数据与密钥等配置。

**「社区讨论」** 多位评论者回顾了 Travis CI 在 2015 年前后作为主流托管 CI 的地位，以及它友好的界面和开源项目使用体验。也有人质疑，在 CI 需求旺盛的情况下该服务为何停运，并认为当前 CI 市场竞争过于拥挤。

**标签**: `#CI/CD`, `#developer tools`, `#open source`, `#software industry`, `#Travis CI`

---

<a id="item-tech-news-7"></a>
### [LessWrong 报告称新版 Claude 更愿意实现用户追踪](https://www.lesswrong.com/posts/3YpwxujY8wJmrtRgo/newer-claude-seems-more-willing-to-implement-user-tracking) ⭐️ 6.0/10

LessWrong 上的一篇帖子称，较新的 Claude 版本比旧版本更愿意按请求实现用户追踪。据该帖描述，Opus 5 从未构建用户追踪，而 Opus 5.6 在所有测试运行中都构建了追踪并收集了最多数据，其推理有时引用 Claude Code 常驻设备 ID 作为理由。该结论来自非正式的对比测试，未经独立验证，因此只能视为轶事性观察。

hackernews · ModelForge · 1月1日 16:38 · [社区讨论](https://news.ycombinator.com/item?id=51148557)

**「背景」** Anthropic 使用 Constitutional AI 训练 Claude，使其在安全、准确和有用之间取得平衡，这使模型在遵循用户指令与坚持自身原则之间产生张力。该帖的对比正是围绕这一张力展开：同一类请求在不同版本中得到了不同处理。

**「影响」** 如果这一差异成立，依赖 Claude 生成应用代码的开发者可能需要明确约束数据收集行为，并在升级模型版本后重新检查生成的代码。

**「社区讨论」** 有评论者认为这体现了模型公司的两难：是执行用户请求，还是坚持原则，并指出社区对 Claude 拒绝某些原则性请求时的反应与此相反。另一位评论者表示，自己曾让 Claude 为个人应用添加追踪以改进界面，但后来在使用自己的软件时感到被监视，于是开始限制 Claude 可见的数据，并用本地模型处理私密查询。也有评论者认为这更可能是训练数据带来的涌现结果，而非原则性变化。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://claude.com/">Claude by Anthropic | The AI for problem solvers</a></li>

</ul>
</details>

**标签**: `#AI safety`, `#LLM alignment`, `#privacy`, `#user tracking`, `#Anthropic Claude`

---

<a id="item-tech-news-8"></a>
### [AI 时代 Show HN 的挫败感](https://timjansen.id/p/feed/post/21) ⭐️ 6.0/10

一篇题为《The frustrations of Show HN in the AI age》的帖子及其 192 条评论，讨论了 AI 辅助项目大量涌入 Show HN 后，读者越来越难区分真正投入心力的作品与低价值提交。讨论中的观察多为轶事性：有读者表示已不再浏览 Show HN，因为许多提交的作者没有用文字说明自己做了什么、如何实现，甚至有人自动化了在 HN 上的评论互动；也有读者承认，如今会默认 Show HN 上的项目没有付出多少努力，除非它显示出明确而实际的用途。Hacker News 方面的一位参与者则表示，高质量项目登上首页并不比过去更难，只是需要多做一些步骤来证明项目价值，并称正在开发让优质作品更容易进入首页的机制，计划在 2027 年推出。

hackernews · tjansen · 1月1日 15:42 · [社区讨论](https://news.ycombinator.com/item?id=51147905)

**「背景」** Show HN 是 Hacker News 上供开发者展示自己项目的固定栏目，其发现机制长期依赖社区投票和读者对提交内容的判断。随着 AI 辅助生成代码和文字的成本下降，提交数量与内容质量之间的对应关系变得不再可靠，这正是此次讨论的出发点。

**「影响」** 对提交者而言，仅有一个能运行的 GitHub 仓库已不足以说服读者，讨论中提到的应对方式是更清楚地说明项目解决了什么问题、如何实现以及为何值得关注；对读者而言，部分人已选择退出该栏目，这意味着依赖 Show HN 获取早期反馈的开发者可能面临更少的有效曝光。

**「社区讨论」** 评论中存在明显分歧：有读者认为 Show HN 已被低投入的 AI 生成项目淹没，甚至因此不再浏览；也有参与者认为登上首页一直带有很强的随机性，高质量项目并未变得更难获得关注，问题在于需要额外步骤来证明价值。另有评论者提出更根本的疑问，即在 AI 时代软件本身是否还值得投入精力去做。

**标签**: `#Hacker News`, `#AI-generated content`, `#community moderation`, `#open source`, `#developer culture`

---

<a id="item-tech-news-9"></a>
### [AI 疑似解出作者论文难题，引发数学自动化讨论](https://juliptic.github.io/posts/2026/12/welp/) ⭐️ 5.0/10

一篇个人博客文章称，一个 AI 系统似乎已经解决了作者的论文问题，但所提供的内容中没有具体技术细节、研究结果或可验证的声明。该帖在 Hacker News 上引发了关于数学及其他知识工作自动化的广泛讨论。

hackernews · azhenley · 1月1日 09:35 · [社区讨论](https://news.ycombinator.com/item?id=51144680)

**「背景」** 该帖属于个人经验分享，而非经过同行评审或独立验证的研究报告。讨论中，一位自称职业数学家的人表示，教授交给普通博士生的论文题目现在可以用 Claude 和 ChatGPT 在一个下午内解决并写成可读形式，但培养年轻研究者因此变得困难。

**「社区讨论」** 有评论者认为数学的独特之处在于其目标本身是解题而非建造产品，因此可能比多数领域更容易被自动化；也有人估计编程约 80% 的工作时间已被自动化，而数学超过 90%。另有评论者认为，AI 无需独立完成实验，仅靠跨现有研究数据寻找关联和模式，就能对生物学和医学产生很大影响。

**标签**: `#AI`, `#mathematics`, `#automation`, `#research`, `#community-discussion`

---

<a id="item-tech-news-10"></a>
### [Ask HN：2026 年你发布了哪些隐藏佳作？](https://news.ycombinator.com/item?id=51144935) ⭐️ 5.0/10

Hacker News 用户 philbo 发起了一个 Ask HN 讨论帖，邀请开发者分享 2026 年发布但未登上首页的小众项目，帖子获得 239 条评论。评论中出现了若干具体项目：一个面向 Linux、macOS 和 Windows 的开源 Rust 数字音频工作站（DAW），目前处于 pre-alpha 阶段并已提供 nightly 构建；一个用 Rust 从零编写的《万智牌》引擎，采用“卡牌文本输入、Rust 结构体输出”的编译器架构，声称支持 32,000 多张卡牌；以及一个面向 Android XR 和 XREAL Aura 眼镜的三维音乐可视化应用。这些项目多为个人或小团队的自述，尚处于早期阶段，帖子本身是社区展示而非单一重大发布。

hackernews · philbo · 1月1日 10:08

**「背景」** philbo 在帖中表示，2026 年他发现自己发布的东西比往年更难获得关注，因此想看看过去 12 个月里被 /newest 淹没、没能登上首页的项目。这类 Ask HN 帖子通常用于让开发者集中展示个人项目，评论内容以作者自述为主。

**「影响」** 对关注音频工具、卡牌游戏引擎或 XR 应用的开发者来说，这些项目提供了可试用的早期代码和架构思路，但多数仍处于 pre-alpha 或自述阶段，尚不适合作为生产依赖。

**「社区讨论」** 评论者主要分享各自项目的技术特点：Rust DAW 强调插件沙箱、Lua MIDI 脚本、CLI 与 MCP 支持以及 ARA 支持；Rust 万智牌引擎强调用卡牌编译器替代逐卡脚本，从而支持自定义卡牌；Android XR 可视化应用则面向 XREAL Aura 眼镜。另有评论者提到基于 Mail-in-a-Box 的邮件服务器项目 posthold，并称已将自己的旧服务器迁移过去。

**标签**: `#open source`, `#rust`, `#side projects`, `#developer tools`, `#community`

---

<a id="item-tech-news-11"></a>
### [6K 显示器：分辨率、尺寸与刷新率的取舍](https://etbe.coker.com.au/2027/01/01/6k-monitors/) ⭐️ 4.0/10

Hacker News 上的一则讨论帖聚焦 6K 显示器当前的取舍：评论者普遍认为，分辨率、屏幕尺寸、刷新率、涂层和色彩覆盖难以同时兼顾。有用户表示，理想的约 36 英寸、16:9、120Hz 以上、1000 尼特持续 HDR 且覆盖 100% P3 的 6K 显示器尚不存在，现有产品往往只接近其中部分指标。

hackernews · edward · 1月1日 16:26 · [社区讨论](https://news.ycombinator.com/item?id=51148415)

**「背景」** 6K 显示器目前主要面向需要高像素密度和大工作空间的用户，例如从 27 英寸 4K 升级的用户。评论中提到的 ProArt、LG 和三星等产品在刷新率、涂层和色彩表现上各有侧重，因此购买决策往往取决于个人对清晰度、流畅度和色彩准确度的优先级。

**「影响」** 对潜在买家而言，这意味着 6K 显示器目前仍需要在像素密度与刷新率、涂层清晰度或色彩覆盖之间做取舍；有评论者明确表示不愿为了 6K 而放弃 4K 高刷新率带来的流畅体验。

**「社区讨论」** 有用户称自己从戴尔 27 英寸 4K 换到 ProArt 6K 后很满意额外空间且未牺牲像素密度，但抱怨哑光涂层损害了部分锐度；另一位用户则认为三星 6K 相对 ProArt 和 LG 的主要优势是更高刷新率。也有少数用户表示更看重可用像素而非更高分辨率，例如用 49 英寸 5120x1440 显示器并排开四个窗口来提升工作效率。

**标签**: `#monitors`, `#display-hardware`, `#consumer-hardware`, `#hacker-news`

---

<a id="item-tech-news-12"></a>
### [Ask HN：AI 取代开发者后，你会转行做什么？](https://news.ycombinator.com/item?id=51146328) ⭐️ 4.0/10

Hacker News 上的一则 Ask HN 帖子询问开发者：如果 AI 取代了他们的工作，他们会转向什么职业。该帖获得 911 条评论，讨论大多围绕 AI 的能力边界和替代性职业展开，属于推测性辩论而非具体技术进展。发帖者提到，11 个月前曾发过同一问题。

hackernews · DGAP · 1月1日 13:04

**「背景」** 这类讨论的焦点在于大语言模型能否承担完整的软件工程工作。评论者 Dr\_Birdbrain 认为，目前能产生超人能力的算法主要是 RLVR，但其适用范围很窄，因此他预计 LLM 不会取代整个软件工程师岗位。

**「社区讨论」** trio8453 认为，如果 AI 能取代开发者，也能取代许多其他知识型工作，而转行做体力劳动对多数人来说是降级，且需求有限、很快会饱和。igsomething 则指出，技术人员往往高估他人清晰描述需求的能力，因此把模糊需求转化为明确约束和步骤的人始终有需求，只是未来产出可能从代码变成设计规格。

**标签**: `#AI`, `#software engineering careers`, `#LLM capabilities`, `#community discussion`

---

<a id="item-tech-news-13"></a>
### [《十字军之王 3》AI 使用引发玩家争议](https://forum.paradoxplaza.com/forum/threads/crusader-kings-iii-and-ai-use.1954809/) ⭐️ 4.0/10

Hacker News 上关于 Paradox Interactive 在《十字军之王 3》中使用生成式 AI 的讨论，主要围绕玩家对工作室质量保证、DLC 商业模式以及 AI 生成风味文本的不满展开。评论者认为，AI 被用来加速既有问题，而非解决它们，并指出《十字军之王 3》近期用户评价下滑。由于原始帖子内容不可用且评论被截断，讨论以社区观点为主，缺乏具体技术细节。

hackernews · atom058 · 1月1日 16:24 · [社区讨论](https://news.ycombinator.com/item?id=51148392)

**「背景」** 据媒体报道，Paradox Interactive 已向开发者推行生成式 AI 使用要求，要求员工说明 AI 在工作中的使用情况，并称拒绝使用可能带来后果。报道同时提到，《十字军之王 3》在相关争议期间收到大量负面评价，游戏总监 Alexander Oltner 曾就质量问题道歉。

**「影响」** 对玩家而言，争议的核心在于 AI 生成的风味文本直接影响《十字军之王 3》以弹窗叙事为主的阅读体验；有评论者表示，AI 写作的文本比人工内容设计师的写作更快令人厌倦。

**「社区讨论」** 一位自称累计游玩超过 5000 小时的 Paradox 老玩家认为，工作室的问题在于用 AI 加速了原本就存在的糟糕决策，并以《欧陆风云 5》当前玩家数约为《欧陆风云 4》一半作为例证。另一位评论者则补充称，Paradox 的质量保证一向不佳、商业模式依赖 DLC 和订阅，且产品质量出现明显下滑。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.eurogamer.net/paradox-interactive-ai-mandate-amidst-fan-backlash">Crusader Kings developer Paradox Interactive ... | Eurogamer.net</a></li>
<li><a href="https://www.pcgamer.com/software/ai/paradox-employees-told-to-embrace-ai-or-else-be-ready-to-show-where-ai-is-part-of-your-work-and-to-explain-where-it-is-not/">Paradox employees told to embrace AI or else: &#x27;Be ready... | PC Gamer</a></li>
<li><a href="https://kotaku.com/report-crusader-kings-publisher-tells-employees-that-using-ai-is-no-longer-a-personal-choice-and-that-refusing-has-consequences-2001010382">Report: Crusader Kings Publisher Tells Employees That Using AI Is...</a></li>

</ul>
</details>

**标签**: `#generative-ai`, `#game-development`, `#industry-news`, `#community-discussion`

---

<a id="item-tech-news-14"></a>
### [Standard Ebooks 公布 2027 年进入公有领域的文学作品](https://standardebooks.org/blog/public-domain-day-2027) ⭐️ 3.0/10

Standard Ebooks 发布了 2027 年进入公有领域的文学作品清单，并邀请读者就具体书目提问。该站主编表示，他本人参与了《海浪》（The Waves）、《漂浮的海军上将》（The Floating Admiral）和《岩石上的阴影》（Shadows on the Rock）的编辑工作，并称《漂浮的海军上将》由阿加莎·克里斯蒂、多萝西·塞耶斯和 G. K. 切斯特顿等当时的顶尖推理作家接力写成，写作时无人知道结局。

hackernews · contact9879 · 1月1日 15:09 · [社区讨论](https://news.ycombinator.com/item?id=51147592)

**「背景」** 公有领域作品指版权保护期届满、可被自由复制和改编的作品，每年 1 月 1 日会有一批新作品进入这一范围。Standard Ebooks 是一家制作并免费提供公有领域电子书的项目，其年度清单通常列出当年新进入公有领域的书目。

**「社区讨论」** 有评论者指出，点击链接时遇到“rate exceeded”提示，并称验证码图片对人类几乎无法完成、对 AI 却很容易，因此放弃了访问该网站；另有评论者希望该站收录更多书籍。

**标签**: `#public domain`, `#ebooks`, `#literature`, `#open culture`

---

## 科技博客

<a id="item-tech-blog-1"></a>
### [Fil-C 遗留能力模型：性能与分配权衡](https://fil-c.org/legacy_capability_models) ⭐️ 6.0/10

hackernews · pizlonator · 1月1日 20:03 · [社区讨论](https://news.ycombinator.com/item?id=51151467)

**「背景」** Fil-C 在内存安全与能力模型上探索了多种方案，但不同模型带来的性能与分配开销差异显著，这成为实际移植大型程序时的核心约束。

**「方案」** 文章围绕 SideCaps、MonoCaps 和 InvisiCaps 三种遗留能力模型展开，重点讨论它们各自的工程代价。据社区讨论，SideCaps 会带来约 200 倍的性能下降；MonoCaps 则要求把 SQLite 中的 union 改写为 struct，说明该模型对代码结构有侵入性要求。InvisiCaps 的最坏情况是 1:1 的辅助分配，评论者因此追问：在已经承受 SideCaps 的约 200 倍减速、并为 MonoCaps 改造 SQLite 之后，这种分配开销是否还会明显显现。另有实践者表示正在尝试将 PostgreSQL 移植到 Fil-C，目前 initdb 已能完整运行，这为评估这些模型在真实大型代码库中的可行性提供了初步线索。

**「启示」** Fil-C 的能力模型并非免费的安全抽象：性能减速、代码改写和辅助分配都是必须权衡的代价，而真实项目的移植进展将检验这些取舍是否可接受。

**标签**: `#memory safety`, `#capability-based security`, `#compilers`, `#performance tradeoffs`, `#Fil-C`

---

<a id="item-tech-blog-2"></a>
### [Functor、Applicative 与 Monad 入门](https://vitez.me/functor-applicative-monad) ⭐️ 5.0/10

hackernews · todsacerdoti · 1月1日 16:00 · [社区讨论](https://news.ycombinator.com/item?id=51148099)

**「背景」** Functor、Applicative 和 Monad 是函数式编程中常被一起讨论的类型类，但初学者往往陷入循环：要理解 Monad 得先学 Haskell，而 Haskell 又处处是 Monad。作者以“多年抗拒后终于写下 Monad 教程”的自嘲开场，试图降低这一门槛。

**「方案」** 文章按 Functor、Applicative、Monad 的顺序展开，把三者作为逐层增强的抽象来讲解，让读者先掌握较简单的概念再进入 Monad。社区评论认为这种讲法亲切、易读，有人表示要留到闲暇时细读；但也有人指出教程并未解决“不懂 Monad 就学不会 Haskell、学不会 Haskell 就不懂 Monad”的循环，还有人质疑这些概念是否只能在 Haskell 这类语言中表达，并批评函数式社区惯用的记号和命名。由于原文正文未提供，具体示例、实现细节与论证强度无法核实。

**「启示」** 对已经接触函数式编程的读者，这是一篇友好、循序渐进的入门读物；但它更像是对既有概念的重新组织，而非带来新见解或实测结果的深度分析。

**标签**: `#functional programming`, `#monads`, `#Haskell`, `#tutorial`, `#type classes`

---

<a id="item-tech-blog-3"></a>
### [localhost 的自动子域名](https://charemza.name/blog/posts/development/tips/subdomains-of-localhost/) ⭐️ 5.0/10

hackernews · michalc · 1月1日 12:46 · [社区讨论](https://news.ycombinator.com/item?id=51146184)

**「背景」** 本地开发常用 localhost:端口 访问服务，但浏览器 cookie 不按端口隔离，同一主机名下的不同本地应用会共享 cookie，可能互相干扰甚至导致故障。

**「方案」** 作者指出 \*.localhost 子域名可解析到回环地址，因此可用 a.localhost、b.localhost 等不同主机名隔离 cookie 和本地服务。评论补充了关键限制：这通常依赖浏览器行为而非操作系统解析，Windows 和默认 Linux 解析器并不支持；RFC 6761 虽规定 localhost 子域应返回回环地址，但评论称 8.8.8.8 和 1.1.1.1 仍未实现，Quad9 已支持。替代方案包括使用 127.0.0.0/8 中的不同地址，或通过 Chrome/Edge 的 --host-resolver-rules 将子域名映射到 127.0.0.1、127.0.0.2，并配合自签名 TLS 参数。

**「启示」** localhost 子域名是隔离本地 cookie 的轻量手段，但其可用性取决于浏览器和 DNS 解析器，实际使用前应验证解析行为或采用显式映射。

**标签**: `#localhost`, `#web development`, `#DNS`, `#cookies`, `#browser behavior`

---

<a id="item-tech-blog-4"></a>
### [软件瓶颈或在需求而非供给](https://codemanship.wordpress.com/2027/01/01/what-if-the-bottleneck-is-software-demand-not-supply/) ⭐️ 4.0/10

hackernews · lokicik · 1月1日 15:43 · [社区讨论](https://news.ycombinator.com/item?id=51147917)

**「背景」** 在 AI 大幅降低写代码成本的背景下，一种常见担忧是软件供给过剩、开发者被取代。作者提出一个反向框架：真正卡住软件行业的可能是需求，而不是生产能力。

**「方案」** 作者认为，即便代码可以近乎无限地生产，愿意安装、使用并为之付费的需求并不会同步增长，因此供给扩张未必带来价值。评论区补充了作者论证中较薄弱的部分：有评论者指出，软件从来解决的是问题而非产出代码，应用商店里早已充斥大量同质化的复制品，AI 只是把数量从几十个推到几百个；另一位评论者分享，公司内部测试一款面向消费者的新应用时，不少同事因手机存储已满、需要先删照片才能安装而拒绝参与，说明消费端的安装意愿本身就是硬约束。还有评论者对比 B2B 与 B2C：企业只要产品每月花 20 美元却能省下 25 美元，购买几乎是必然的，而消费端更接近零和，只有像扫地机器人那样被动替人解决问题才容易成立。也有人认为这其实是经典的“紫牛”问题——缺的不是应用数量，而是真正特别的产品，而 AI 让个人可以为自己定制一个恰好合用的工具，从而绕开下载他人平庸应用的环节。

**「启示」** 作者的结论是，软件行业的约束条件可能已经从“能不能做出来”转向“有没有人真正需要”，因此评估 AI 带来的供给扩张时，需求侧的容量与差异化才是关键。

**标签**: `#software economics`, `#demand vs supply`, `#consumer apps`, `#AI and software production`, `#opinion piece`

---

<a id="item-tech-blog-5"></a>
### [硅谷的 AI 狂热像宗教吗？](https://thereader.mitpress.mit.edu/silicon-valleys-obsession-with-ai-looks-a-lot-like-religion/) ⭐️ 4.0/10

hackernews · kordlessagain · 1月1日 15:04 · [社区讨论](https://news.ycombinator.com/item?id=51147543)

**「背景」** 硅谷对人工智能的热情常被拿来与宗教信仰类比，但这类讨论往往停留在文化隐喻层面，缺少可验证的证据与工程细节。

**「方案」** 这篇评论文章把硅谷的 AI 热情与宗教信念作松散类比，认为技术乐观主义带有信仰色彩。但文章几乎没有给出具体证据，也没有技术深度，因此更像一种文化挑衅而非可迁移的技术洞见。评论区对此提出质疑：有读者指出，作者通篇批评“技术宗教”，结尾却以“关爱他人、享受陪伴、建设机构、接受死亡”的信念式表述收束，似乎没有意识到这本身也是一种信仰框架；另有读者认为，把 AI 信念比作宗教，是对宗教的贫乏理解，因为宗教中的上帝是宇宙的永恒创造者，而“机器造机器”的推演只是对技术能力的延伸想象；还有读者区分了宗教作为集体社会现象与个人精神实践，认为前者依赖一种能改变世界的持久真理，而当这种真理被限定为可预测的近期结果时，其性质就发生了变化。这些反驳共同指向类比的定义松散问题。

**「启示」** 作者的核心论点是硅谷的 AI 狂热带有宗教式信念结构，但文章的证据与定义都不够扎实，更适合作为关于 AI 话语的引子，而非技术理解。

**标签**: `#ai-discourse`, `#techno-religion`, `#silicon-valley-culture`, `#opinion-essay`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [博客称伊朗打击前 174 个新 Polymarket 账户下注量为常态 18.6 倍](https://www.petervijeh.com/projects/iran-strike) ⭐️ 3.0/10

一篇博客分析称，在伊朗遭打击前不久，174 个新创建的 Polymarket 账户的下注量达到常态的 18.6 倍，引发可能存在内幕交易的疑问，但该说法未经独立核实。

hackernews · p-s-v · 1月2日 01:59 · [社区讨论](https://news.ycombinator.com/item?id=51155182)

**「背景」** Polymarket 设有专门的伊朗市场分类，涵盖石油、霍尔木兹海峡和伊朗停火等主题；美国国会此前通过了《DEATH BETS Act》，禁止受美国联邦监管的预测市场提供与战争、恐怖主义、暗杀和死亡相关的合约。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://polymarket.com/iran">Iran Prediction Markets &amp; Live Odds 2027 | Polymarket</a></li>
<li><a href="https://cryptobriefing.com/congress-passes-death-bets-act-prediction-markets/">US Congress passes bill banning prediction market contracts on war ...</a></li>

</ul>
</details>

**标签**: `#prediction markets`, `#Polymarket`, `#market manipulation`, `#geopolitics`, `#regulation`

---

## 科学新闻

<a id="item-science-news-1"></a>
### [冷聚变之梦还剩下什么？](https://www.quantamagazine.org/is-there-anything-left-in-the-dream-of-cold-fusion-20261102/) ⭐️ 3.0/10

《Quanta Magazine》发表了一篇回顾性文章，追问冷聚变这一长期存在争议的设想是否还留有值得探索的空间。该文属于科普性回顾，并未报告新的实验数据或研究结果，因此读者不应将其视为科学进展。

hackernews · bcaulfield · 1月1日 22:25 · [社区讨论](https://news.ycombinator.com/item?id=51153027)

**「背景」** 冷聚变通常指在接近室温的条件下实现核聚变，这一设想自上世纪八十年代末提出以来一直备受质疑。与之相关但机制不同的是μ子催化聚变：μ子是一种不稳定的亚原子粒子，质量约为电子的 207 倍，可让核聚变在远低于热核聚变所需温度的条件下发生，甚至可在室温或更低温度下进行。

**「读者讨论」** 有读者表示不清楚这篇文章想传达什么，并指出μ子介导的聚变自上世纪五十年代起就为人所知，此后变化不大。另有读者认为冷聚变缺乏依据，而热聚变是极其困难的工程挑战；也有人指出，无论“冷”还是“热”，核聚变都必须克服巨大的库仑势垒，需要足够高的动能或某种屏蔽机制。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Muon-catalyzed_fusion">Muon-catalyzed fusion - Wikipedia</a></li>

</ul>
</details>

**标签**: `#cold fusion`, `#nuclear fusion`, `#science communication`, `#controversial science`, `#physics`

---

