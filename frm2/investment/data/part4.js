window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 96 ====================
  {
    id: 96,
    part: 4,
    partName: "金融市场前沿热点专题",
    titleZh: "R96 2023 银行倒闭潮与处置启示",
    titleEn: "2023 Bank Failures: Preliminary Lessons Learnt for Resolution",
    los: [
      { id: "LO 96.a", textZh: "评估瑞信（Credit Suisse）案例及其对国际处置框架的启示。", textEn: "Evaluate the Credit Suisse case and its implications for the international resolution framework." },
      { id: "LO 96.b", textZh: "评估 2023 年美国银行倒闭潮及其对国际处置框架的启示。", textEn: "Evaluate the US bank failures of 2023 and their implications for the international resolution framework." },
      { id: "LO 96.c", textZh: "识别并描述瑞信与美国银行倒闭潮所暴露的国际处置框架优势与短板。", textEn: "Identify and describe the strengths and weaknesses of the resolution framework as demonstrated by Credit Suisse case and the US bank failures of 2023." },
      { id: "LO 96.d", textZh: "描述国际银行处置框架未来改进需进一步研究开发的遗留问题。", textEn: "Describe the uncovered issues for bank resolution that require further studies and development for future improvements on the implementation of the international resolution framework." }
    ],
    bigIdea: "2023 年初的瑞信（G-SIB）与美国三大区域银行（SVB、Signature、First Republic，均非 G-SIB）倒闭潮检验了金融海啸后的国际处置框架。两大震荡核心在于：**高度集中的未投保存款 + 24/7 数字银行与社交媒体恐慌**让挤兑速度远超历史。瑞信最终绕开 Bail-in 采取政府促成的瑞银并购（AT1 减记近 160 亿瑞郎）；美国则动用“系统性风险例外”建过桥银行并全额保护存款。这场危机证明处置框架虽已备妥（事前协作有效），但**非 G-SIB 的系统性传染、跨境证券法阻碍债转股及存款保险改革**仍是亟待补齐的短板。",
    mindMapNodes: [
      { title: "瑞信（G-SIB）时间线", items: ["2022 下调评级+谣言（LCR 180% 顶住）", "2023.3.15 SNB 紧急 CHF 500 亿流动支持", "3.19 瑞银收购：股东 CHF 30 亿、AT1 减记 160 亿", "二损担保 CHF 90 亿（8 月终止）+ 流动 2000 亿"] },
      { title: "美国区域行与 SVB UK", items: ["SVB：3/8 售债亏 $18 亿 -> 挤兑 $400 亿+", "Signature ($110B) / FRB ($104B, 70% 未保)", "FDIC：系统性风险例外 + 过桥银行 + BTFP", "SVB UK：GBP 1 售汇丰（AT1/T2 减记）"] },
      { title: "处置框架优势与短板", items: ["优势：TLAC 预案、跨境合作、信息透明", "短板：非 G-SIB 传染、未保集中、社交挤兑", "美国跨境证券法阻碍 Bail-in 债转股", "未投保保护耗资：SVB $14.2B / Sig $1.6B"] },
      { title: "未来改进七大重点", items: ["公共后盾资金设计与次序", "灵活选择并切换处置策略", "事前透明沟通与跨境协调", "Bail-in 法律落地、存款保险上限评估"] }
    ],
    causalChain: [
      { step: "脆弱性积聚（未保集中 + 浮亏错配）", detail: "SVB 与 FRB 高度依赖风险投资/高净值客户未投保存款且久期错配；瑞信遭遇经营困境与声誉侵蚀。" },
      { step: "社交媒体放大 24/7 闪电挤兑", detail: "SVB 3 月 8 日公告亏 18 亿美元拟增资引发恐慌，次日即遭提走超 400 亿美元（另有 1000 亿预约）。" },
      { step: "当局灵活选择紧急流动与处置工具", detail: "瑞信弃用准备好的 Bail-in 改推瑞银并购；美国通过系统性风险例外建立过桥银行并推出 BTFP 短期融资。" },
      { step: "反哺国际处置框架升级", detail: "须强化非 G-SIB 的长期债务（TLAC/LTD）缓冲、打通跨境证券法障碍并平衡存款保险与道德风险。" }
    ],
    sections: [
      {
        num: "96.1",
        titleZh: "瑞信案例与 2023 美国银行倒闭潮",
        titleEn: "Credit Suisse & U.S. Bank Failures of 2023",
        summary: "**瑞信（Credit Suisse, LO 96.a）**：后危机时期被列为 G-SIB。2022 年下半年评级下调与社交谣言触发财富管理资金外流，当时凭 **180% LCR** 顶住压力未求助央行。FINMA 与危机管理小组（CMG）早已备妥基于 **TLAC 债券（总损失吸收能力，次级结构用于内部减记/转股，区分于使用纳税人资金的外部救助 Bailout）**的 **Bail-in（自救）** 处置方案。\n\n2023 年 3 月受 SVB 倒闭波及且年报延迟发布，再遭猛烈挤兑。**3 月 15 日瑞士央行（SNB）提供 CHF 500 亿短期流动性工具**（抵押品为瑞士住房按揭与证券）。**3 月 19 日**当局舍弃自救方案，推动 **瑞银（UBS）收购**：瑞信股东获 CHF 30 亿 UBS 股票；政府提供 CHF 90 亿二损担保（覆盖超 CHF 50 亿损失）；SNB 额外提供 CHF 2000 亿流动性后盾；近 **CHF 160 亿 AT1 债券被全额减记**。2023 年 8 月前 UBS 已主动终止担保与公共流动性协议。注：选择并购而非 Bail-in 并非因为自救方案不可行，而是担忧市场传染与重塑信心难度。\n\n**美国三大区域银行与 SVB UK（LO 96.b）**：\n- **硅谷银行（SVB）**：2022 年末资产 \\(\\$209\\text{B}\\)、存款 \\(\\$192\\text{B}\\)。3 月 8 日抛售可供出售债券实现税后亏 **\\(\\$1.8\\text{B}\\)** 并拟增资补亏，触发社交挤兑（3 月 9 日提走超 \\(\\$40\\text{B}\\)，另约 \\(\\$100\\text{B}\\) 待提），次日被关闭交由 FDIC 接管（设 DINB）。\n- **Signature Bank**：3 月 12 日因未保集中存款挤兑倒闭（资产 \\(\\$110\\text{B}\\)）。FDIC 对两行均援引**系统性风险例外**全额保护存款人并设立**过桥银行（bridge banks）**有序处置，股东归零、无担保债权人受损（保护未投保存款耗资 SVB \\(\\$14.2\\text{B}\\)、Sig \\(\\$1.6\\text{B}\\)），美联储同日推出 **BTFP**。\n- **SVB UK**：3 月 10 日遭约 30% 挤兑，英国央行以破产程序减记 AT1/T2 后按 **GBP 1** 售予汇丰。\n- **第一共和银行（First Republic）**：近 70% 存款未投保，5 月 1 日关闭，由摩根大通（JPMC）承接并签五年损失分担协议。\n\n三大启示：非 G-SIB 也可具系统性风险；未投保存款极易引爆危机；系统性风险例外可能滋生**道德风险**。",
        keyPoints: [
          "区分 Bail-in（债权人/股东内部吸收损失）与 Bailout（外部政府纳税人注资救助）。",
          "2023 年 3 月 SNB 对瑞信的即时救急措施是：提供 CHF 500 亿短期流动性工具。",
          "SVB 挤兑直接导火索：出售债券确认 18 亿美元亏损后试图增资补亏。",
          "FDIC 处置 SVB 与 Signature 的核心手段：设立过桥银行（bridge banks）有序剥离处置。"
        ],
        figures: [
          { id: "gen_r96_bank_resolution", figNum: "图解 96.1", titleZh: "瑞信（G-SIB）与美国区域银行处置机制对比及启示", captionZh: "直观对照欧美处置路径、损失吸收顺序以及暴露出的跨境法律、社交挤兑与非 G-SIB 监管盲区。", kind: "generated" }
        ]
      },
      {
        num: "96.2",
        titleZh: "国际处置框架的优势、短板与未来改进方向",
        titleEn: "Strengths, Weaknesses & Future Improvements",
        summary: "**框架优势（LO 96.c）**：（1）G-SIB（基于 TLAC，FINMA 5 天内可执行）与非 G-SIB 均已备妥事前处置预案；（2）跨境合作高度顺畅（FINMA、CMG、SEC、BoE、FDIC 协作密切）；（3）处置计划对市场保持较高透明度与沟通及时性。\n\n**框架短板（LO 96.c）**：（1）**传染风险与市场信心脆弱**（非 G-SIB 亦酿成系统波纹效应）；（2）**商业模式与未投保存款风险**（行业/区域集中、存款增速太快致使来不及建预案、缺长期债务吸收损失）；（3）**数字化加速挤兑**（社交媒体谣言 + 24/7 线上随时转账）；（4）**处置路径两难与大而不倒顾虑**（并购大行反而加剧集中）；（5）**跨境法律障碍**（美国 SEC 证券法将 Bail-in 债转股视作新股发行，需注册/豁免及完整实时财报，周末根本难以完成）。\n\n**未来七大改进方向（LO 96.d）**：（1）有效设计公共后盾资金机制及启用次序；（2）灵活选择与快速切换处置策略工具；（3）强化“事前（ex ante）”透明沟通与跨境协调；（4）推进跨境 Bail-in 可操作性；（5）做好稳定后重组阶段规划；（6）评估是否要求非 G-SIB 发行 TLAC 债务；（7）重新校准**存款保险适当水平**（有限但可信，兼顾稳定与市场纪律）。注：**“设立每日取款限额”并不属于国际处置框架的重点改进事项！**",
        keyPoints: [
          "弱点考点：未投保存款与信息高速传播引发的传染风险（非透明沟通、非预案缺失、非缺乏国际合作）。",
          "美国 SEC 法规障碍：开放式 Bail-in 债转股在美被视为证券发行，周末难以满足注册与披露要求。",
          "排除干扰项：“设立每日取款限额控制挤兑”不是未来处置框架改进的核心议题。"
        ],
        figures: []
      }
    ],
    equations: [],
    misconceptions: [
      {
        myth: "瑞士政府迫使瑞银收购瑞信，是因为 FINMA 事先没有准备好可执行的 Bail-in 处置预案。",
        reality: "FINMA 的 TLAC 自救预案已完全就绪（可在 5 天内实施），当局选择并购只是认为它更能安抚市场、降低传染冲击。"
      },
      {
        myth: "只有全球系统重要性银行（G-SIB）倒闭才会触发系统性金融风险。",
        reality: "SVB、Signature 与 First Republic 均非 G-SIB，却因未投保存款集中与社交恐慌触发了广泛波纹传染。"
      },
      {
        myth: "国际处置框架未来改进的核心措施之一是强制所有银行设立每日取款限额。",
        reality: "核心改进聚焦于公共资金后盾、战略灵活性、沟通协调、跨境 Bail-in 落地、非 G-SIB 预案与存款保险上限校准，不包含每日取款限额。"
      }
    ],
    terms: [
      { zh: "总损失吸收能力", en: "Total Loss-Absorbing Capacity (TLAC)", def: "FSB 要求 G-SIB 持有的次级债务/资本工具，在危机中减记或转股以实现内部自救。" },
      { zh: "自救 vs 救助", en: "Bail-in vs Bailout", def: "Bail-in 由股东与债权人内部承担损失；Bailout 由外部政府动用纳税人资金注资救助。" },
      { zh: "过桥银行", en: "Bridge Bank", def: "监管机构临时设立的过渡银行，用于承接倒闭银行核心资产与存款并维持业务连续。" },
      { zh: "银行定期融资计划", en: "Bank Term Funding Program (BTFP)", def: "美联储于 2023 年 3 月推出的应急流动性工具，接受优质资产抵押提供短期贷款。" },
      { zh: "系统性风险例外", en: "Systemic Risk Exception", def: "FDIC 在重大系统风险下突破标准保额上限、全额保护未投保存款人的法定豁免程序。" },
      { zh: "额外一级资本", en: "Additional Tier 1 (AT1) Bonds", def: "高风险次级应急可转债；瑞信并购案中近 CHF 160 亿 AT1 债券被全额减记。" }
    ]
  },

  // ==================== READING 97 ====================
  {
    id: 97,
    part: 4,
    partName: "金融市场前沿热点专题",
    titleZh: "R97 金融生成式 AI 风险考量",
    titleEn: "Generative Artificial Intelligence in Finance: Risk Considerations",
    los: [
      { id: "LO 97.a", textZh: "比较生成式 AI（GenAI）与传统 AI/ML 算法。", textEn: "Compare generative AI and traditional AI/ML algorithms." },
      { id: "LO 97.b", textZh: "解释 GenAI 给金融业带来的挑战：数据隐私、嵌入式偏见、模型稳健性与可解释性。", textEn: "Explain the challenges generative AI systems pose for the financial sector, including those related to data privacy, embedded bias, model robustness, and explainability." },
      { id: "LO 97.c", textZh: "审视使用合成数据增强 AI 模型及其生成和应用的潜在风险。", textEn: "Examine the use of synthetic data to enhance AI models and the potential risks associated with synthetic data generation and application." },
      { id: "LO 97.d", textZh: "评估 GenAI 给金融业带来的网络安全威胁及其对金融稳定的潜在影响。", textEn: "Evaluate the cybersecurity threats and potential impact on financial stability posed by the use of generative AI in the financial sector." }
    ],
    bigIdea: "传统 AI/ML 用训练数据做**预测（prediction）**，而生成式 AI（GenAI，由大语言模型 LLM 驱动）利用海量多元数据**生成新内容（new content）**。GenAI 虽能提升客户体验、风控合规与效率，但也带来四大挑战（隐私泄露与“反匿名化”、嵌入式偏见、幻觉与稳健性退化、黑箱可解释性不足）、合成数据的继承偏见风险，以及训练期“数据投毒”与运行期“越狱/提示词注入”等新型网络威胁。",
    mindMapNodes: [
      { title: "传统 AI/ML vs GenAI", items: ["传统 AI/ML：基于数据做预测", "GenAI：基于 LLM 提示词生成新内容", "金融收益：精度、合规、界面、降本", "案例：富国/摩根士丹利/Capital One/JPMC"] },
      { title: "四大核心风险挑战", items: ["数据隐私：泄露、长期记忆、反匿名化", "嵌入式偏见：历史歧视与 SEO 数据污染", "模型稳健性：结构突变失准 + 幻觉", "可解释性：参数黑箱，精度 vs 透明权衡"] },
      { title: "合成数据（Synthetic Data）", items: ["优势：成本低、无隐私归属、缓和失衡", "风险：质量缺陷、复制真实数据缺口偏见", "GenAI 内生风险可能隐蔽传导至合成数据"] },
      { title: "网络威胁与金融稳定", items: ["伪冒、深度伪造 (Deepfake)、高仿钓鱼", "训练期：数据投毒；运行期：输入/越狱攻击", "稳定风险：羊群效应、AI 逐利交易失稳", "强化人工监督、持续监控与合规治理"] }
    ],
    causalChain: [
      { step: "LLM 驱动金融业务智能化升级", detail: "提升客户界面个性化、合规报告效率、反欺诈识别及网络事件响应速度。" },
      { step: "暴露隐私/偏见/幻觉/黑箱四大隐患", detail: "模型在训练后仍可能“回忆”个体隐私，或在稳定/动荡环境中均生成看似合理却错误的幻觉内容并强硬辩护。" },
      { step: "防范合成数据与攻击面扩大", detail: "虽可用合成数据降低隐私与成本，但无法自动根除偏见；攻击者在训练期实施数据投毒、运行期实施提示词注入。" },
      { step: "阻断系统性风险放大器", detail: "同质化 AI 报告与只顾逐利的自动交易会引发误定价、羊群效应与流动性危机，必须保留人类最终问责与干预。" }
    ],
    sections: [
      {
        num: "97.1",
        titleZh: "GenAI 对比、四大挑战、合成数据与网络安全威胁",
        titleEn: "GenAI vs AI/ML, Challenges, Synthetic Data & Cyber Threats",
        summary: "**传统 AI/ML vs GenAI（LO 97.a）**：AI/ML 主要基于训练数据执行**预测**，而 **GenAI** 由基于神经网络的**大语言模型（LLM）**驱动，能处理极其多元庞大的数据集以生成直观的新内容。金融业四大收益：（1）提升财务准确性；（2）强化合规与风控；（3）**重构更个性化的客户界面**；（4）降本增效。实践案例：富国银行（客服/文档）、摩根士丹利（顾问数据摘要）、Capital One 与摩根大通（反欺诈增强）。\n\n**四大挑战（LO 97.b）**：\n1. **数据隐私**：训练/输出泄露敏感数据、**长期回忆个体隐私信息**、推断“反匿名化（unmask）”。企业级 GenAI 虽缓和公有模型风险，但爬取广域数据仍可能误用未获授权信息。\n2. **嵌入式偏见**：源于带社会偏见或不具代表性的训练数据及算法设计，造成歧视与金融排斥；未来 **SEO** 内容混入训练集将增加隐蔽偏见。\n3. **模型稳健性**：结构突变期传统预测易发错误信号；GenAI 更易产生**幻觉（hallucinations）**——即**生成错误却看似合理且模型自身会强力辩护的输出**（注意：稳健性问题而非可解释性问题，在稳定或不稳定环境下、所有行业均可能发生！）。\n4. **可解释性**：海量参数与多层网络导致黑箱，模型**灵活性/精度与可解释性存在天然权衡**。理想原则是 AI 提供建议、**人类作出决策并承担问责**。\n\n**合成数据（LO 97.c）**：由深度学习模拟生成、分布近似真实数据。**优势**：**更具成本效益**、无个人隐私归属风险、提供缓解数据失衡的机会。**风险**：数据质量担忧、可能复制真实数据的缺口与偏见（**并非消除偏见！**）、GenAI 内生风险可能隐蔽传递至合成数据。\n\n**网络安全与金融稳定（LO 97.d）**：加剧个人/机构伪冒、**深度伪造（deepfakes）**与高仿钓鱼。三大模型攻击：**数据投毒攻击（data poisoning）**发生在**训练阶段（training stage）**；**输入攻击（input attacks）**发生在**运行阶段（operating stage）**；**越狱/提示词注入（jailbreak / prompt injection）**绕过过滤器窃取敏感信息或破坏运行。宏观上 IMF (2021) 警示同质信贷/风控决策、互联度上升、顺周期性与尾部风险放大；过度依赖缺乏风控训练的 AI 交易会加剧羊群效应、错误定价与流动性/偿付危机。",
        keyPoints: [
          "回忆个体训练信息属于【数据隐私】挑战；输出错误却看似合理且强力辩护属于【幻觉/模型稳健性】。",
          "使用合成数据的核心吸引力是【更具成本效益】与隐私友好，但【不能】消除偏见或质量风险。",
          "攻击阶段高频考点：**数据投毒发生在训练阶段（training）**，输入攻击发生在运行阶段（operating）。"
        ],
        figures: [
          { id: "gen_r97_genai_risks", figNum: "图解 97.1", titleZh: "金融领域生成式 AI 风险全景与防御重点", captionZh: "涵盖数据隐私、嵌入式偏见、模型稳健性与幻觉、可解释性、合成数据及网络/系统性风险六大板块。", kind: "generated" }
        ]
      }
    ],
    equations: [],
    misconceptions: [
      {
        myth: "GenAI 幻觉（hallucination）属于模型可解释性问题，且仅在数据环境不稳定时出现在金融领域。",
        reality: "幻觉属于模型**稳健性（robustness）**问题，无论数据环境稳定与否、在所有行业均可能发生。"
      },
      {
        myth: "采用合成数据（synthetic data）可以彻底消除数据偏见与质量缺陷。",
        reality: "合成数据的主要优势在于成本更低与隐私保护，但它仍可能镜像复制真实数据中的缺口、偏差与质量问题。"
      },
      {
        myth: "数据投毒攻击（data poisoning）主要发生在模型上线运行阶段。",
        reality: "数据投毒发生在**训练阶段（training）**；篡改线上提问以引发异常的是输入/提示词注入攻击（运行阶段）。"
      }
    ],
    terms: [
      { zh: "生成式 AI", en: "Generative AI (GenAI)", def: "由大语言模型驱动、基于海量多元数据生成新文本/图像/代码的 AI 子集。" },
      { zh: "AI 幻觉", en: "Hallucination", def: "模型输出看似合理实则错误、并随后强力辩护该错误结论的稳健性缺陷。" },
      { zh: "合成数据", en: "Synthetic Data", def: "经算法模拟生成、统计分布近似真实数据但不归属于任何具体个人的训练数据。" },
      { zh: "数据投毒攻击", en: "Data Poisoning Attack", def: "黑客在模型**训练阶段**恶意篡改训练数据以破坏模型行为的网络攻击。" },
      { zh: "提示词注入 / 越狱", en: "Prompt Injection / Jailbreak", def: "通过恶意构造输入指令绕过 GenAI 安全护栏以窃取信息或破坏运行的攻击。" }
    ]
  },

  // ==================== READING 98 ====================
  {
    id: 98,
    part: 4,
    partName: "金融市场前沿热点专题",
    titleZh: "R98 AI 与宏观经济及央行启示",
    titleEn: "Artificial Intelligence and the Economy: Implications for Central Banks",
    los: [
      { id: "LO 98.a", textZh: "识别并描述 AI 在金融领域广泛使用所引发的风险。", textEn: "Identify and describe the risks arising from the widespread use of AI applications in the financial sector." },
      { id: "LO 98.b", textZh: "描述央行如何利用 AI 履行其政策目标。", textEn: "Describe how central banks can harness AI to fulfill their policy objectives." },
      { id: "LO 98.c", textZh: "解释 AI 的宏观经济影响（产能、投资、劳动生产率、消费、产出、通胀与财政可持续性）。", textEn: "Explain the macroeconomic impact of AI, including implications for firms' productive capacity and investment, labor productivity, household consumption, economic output, inflation, and fiscal sustainability." },
      { id: "LO 98.d", textZh: "解释 AI 如何为央行带来数据使用/提供方面的新机遇与挑战，以及自研与外部 AI 模型的权衡。", textEn: "Explain how the use of AI presents new opportunities and challenges for central banks, including the central banks' role as users and providers of data, and the trade-offs posed by their use of both internally-developed and external AI models." }
    ],
    bigIdea: "AI 被视为媲美互联网的通用目的技术（GPT）。本章从 BIS（国际清算银行）央行视角拆解 AI 对金融四大业务（支付、信贷、保险、资管）的机遇与风险，列举 BIS 创新中心八大项目（核心为 **Aurora** 反洗钱与 **Agorá** 代币化结算），厘清 AI 对总供给与总需求的宏观作用（**温和预期下促反通胀，乐观预期下促通胀，两者同步扩张必推升总产出**），并分析央行采用外部现成模型 vs 内部自研模型的透明度与成本权衡。",
    mindMapNodes: [
      { title: "金融四大应用与挑战", items: ["支付：AML/KYC 与反洗钱大增效", "信贷：非结构数据替代评分", "保险：理赔图像识别；资管：算法交易", "挑战：数据引力/第三方依赖/模型投毒"] },
      { title: "BIS 创新中心核心项目", items: ["Aurora：神经网络跨境反洗钱", "Agorá：7 家央行代币化原子结算", "Finternet：统一账本互联生态", "实时预测 (Nowcasting) 与通胀四因子"] },
      { title: "宏观经济影响", items: ["AS 右移（产能/生产率）+ AD 右移（投资/消费）", "经济总产出必然上升", "温和预期 -> 反通胀；高预期 -> 通胀", "债务负担缓解但受高利率/失业拖累"] },
      { title: "央行数据治理与模型权衡", items: ["外部现成模型：前期省钱，缺乏透明度", "内部自研模型：高昂算力/人力，高透明", "SDMX 标准化元数据增强机器可读", "央行协作社区共享工具降低成本"] }
    ],
    causalChain: [
      { step: "AI 嵌入金融四大核心领域", detail: "在支付（AML/KYC）、信贷、保险与资管降本增效，同时引入“数据引力”导致的少数厂商依赖与模型投毒风险。" },
      { step: "央行部署 AI 辅助实时监测与通胀分析", detail: "借助 Nowcasting 处理海量非结构数据，并用神经网络拆解通胀四大子成分：历史模式、预期、国际价格与产出缺口。" },
      { step: "AI 同步推动总供给与总需求扩张", detail: "生产率提升扩大总供给，投资与消费增长推升总需求，故总产出确定上升；通胀方向取决于家庭对未来收益的预期。" },
      { step: "权衡外部 vs 内部模型与标准化治理", detail: "外部模型前期成本低但透明度差且供应商集中；须依托 SDMX 元数据与央行协作社区共担基础设施与人才成本。" }
    ],
    sections: [
      {
        num: "98.1",
        titleZh: "金融业 AI 应用机遇与风险（图 98.1）",
        titleEn: "AI Opportunities and Challenges in the Financial Sector",
        summary: "AI 包含机器学习（ML）与依赖多层人工神经元的深度学习，其核心底座是大语言模型（LLM），擅长将非结构化文本/图像转为数值向量嵌入（embeddings）。图 98.1 汇总金融四大领域的共性与个性机遇/挑战（LO 98.a）：\n- **支付（Payments）**：AI 对 **AML（反洗钱）与 KYC（了解你的客户）**的改善最为显著，加速客户审查与异常检测。\n- **信贷评估与借贷**：利用租金、交易流水、学历等非结构化替代数据提升信用评分。\n- **保险**：图像/视频核损、理赔摘要、卫星污染图像评估气候风险。\n- **资管**：优化配置、算法交易与“资产嵌入（asset embeddings）”。\n\n**新型风险**：网络攻击加剧，区分**数据投毒（篡改训练数据）**与**模型投毒（植入恶意软件操控训练过程）**及提示词注入；**第三方依赖风险**源自“**数据引力（data gravity）**”使少数巨头垄断优势累积；金融稳定方面，超高速无人工干预决策可能诱发流动性囤积、羊群效应与火线抛售。",
        keyPoints: [
          "AML/KYC 自动化改善最利好的核心领域是【支付（Payments）】。",
          "篡改训练数据 = 数据投毒（data poisoning）；向训练过程植入恶意程序改写模型 = 模型投毒（model poisoning）。"
        ],
        figures: [
          { id: "fig_98_1", figNum: "图 98.1", titleZh: "AI 在金融业四大核心领域的机遇与挑战汇总", captionZh: "横向覆盖支付、信贷借贷、保险与资产管理，纵向拆解一般/特定机遇、一般/特定挑战及金融稳定风险。", kind: "original" }
        ]
      },
      {
        num: "98.2",
        titleZh: "央行政策应用、宏观影响与内部/外部模型权衡",
        titleEn: "Central Bank Applications, Macro Impacts & Model Trade-offs",
        summary: "**BIS 创新中心八大项目（LO 98.b）**：最重点为 **Project Aurora**（神经网络跨境反洗钱，识别化整为零与钱骡账户，显著优于传统规则）与 **Project Agorá**（联合 7 家央行与私营部门在统一平台整合代币化存款与央行货币，实现原子结算、账务消息合一及隐私保护合规）；其余包括 Ellipse（新闻与监管实体对齐）、Gaia（ESG 气候数据）、Insight（供应链依赖）、Neo（经济指标预测）、Raven（网络韧性评估）、Spectrum（微观物价通胀实时预测）、Symbiosis（碳排放披露）。此外，“**Finternet**”指依托统一账本与代币化的互联金融生态。\n\n**实时预测（Nowcasting）与通胀分析**：Nowcasting 利用少量样本学习（few-shot learning）与嵌入技术处理实时海量数据。神经网络可拆解通胀的**四大核心子成分**：（1）**历史模式（past patterns）**；（2）**通胀预期（inflation expectations）**；（3）**国际价格（international prices）**；（4）**产出缺口（output gap）**（不含债券价格与“投入缺口”）。\n\n**AI 的宏观经济影响（LO 98.c）**：\n- **生产能力 & 劳动生产率**：推升**总供给（AS）**（但可能拉大数字鸿沟与不平等）。\n- **投资 & 家庭消费**：匹配效率提升推动**总需求（AD）**。\n- **经济总产出**：AS 与 AD 同时右移，**经济总产出确定增加**。\n- **通胀（取决于预期！）**：若家庭**不预期**大幅增益，供给扩张大于需求 -> **反通胀（disinflation）**；若家庭**预期**大幅增益 -> **通胀（inflationary）**。\n- **财政可持续性**：增长缓解债务负担，但高利率与失业拖累可能抵消部分利好。\n\n**央行数据与模型权衡（LO 98.d）**：采用**外部现成模型**可获外部专长、**降低前期成本**，但代价是**透明度降低**与高度依赖少数供应商；内部自研透明度高但前期算力/人才成本高昂。须推行 **SDMX** 标准化元数据框架并组建央行**实践社区（community of practice）**协作降本。",
        keyPoints: [
          "通胀四大驱动子成分：历史模式、通胀预期、国际价格、产出缺口。",
          "AS 与 AD 等幅右移 -> 经济总产出（Output）增加。",
          "使用外部 AI 模型的核心弊端是【透明度降低（reduced transparency）】与供应商集中（前期成本实际更低）。"
        ],
        figures: []
      }
    ],
    equations: [],
    misconceptions: [
      {
        myth: "采用外部 AI 模型而非内部自研会导致更高的前期成本与更分散的供应商选择。",
        reality: "外部模型前期成本更低、可借力外部专长，但缺陷是**透明度降低**且供应商高度集中（并非分散）。"
      },
      {
        myth: "AI 应用于经济必然导致通货膨胀。",
        reality: "通胀方向取决于预期：若家庭仅预期温和收益，AS 扩张主导反而引发**反通胀（disinflation）**；唯有预期大幅未来收益时才具通胀性。"
      }
    ],
    terms: [
      { zh: "数据引力", en: "Data Gravity", def: "少数掌握海量数据与算力的科技巨头随时间自我强化垄断优势、放大第三方依赖的现象。" },
      { zh: "实时预测", en: "Nowcasting", def: "基于实时海量非结构化数据与嵌入技术对当下经济状态进行动态高频预测的方法。" },
      { zh: "Project Aurora / Agorá", en: "BIS Aurora & Agorá", def: "Aurora 聚焦神经网络跨境反洗钱；Agorá 推动 7 家央行代币化存款与央行货币原子结算。" },
      { zh: "SDMX 标准", en: "Statistical Data and Metadata Exchange", def: "提供统一元数据结构与语言以促进机器可读性、跨机构数据共享与互操作性的国际标准。" }
    ]
  },

  // ==================== READING 99 ====================
  {
    id: 99,
    part: 4,
    partName: "金融市场前沿热点专题",
    titleZh: "R99 新兴市场银行利率风险管理",
    titleEn: "Interest Rate Risk Management by EME Banks",
    los: [
      { id: "LO 99.a", textZh: "描述市场利率变动影响银行经济价值的机制及银行管理利率风险的主要方法。", textEn: "Describe the mechanisms through which changes in market interest rates affect a bank's economic value and the key methods banks use to manage interest rate risk." },
      { id: "LO 99.b", textZh: "比较新兴市场（EME）与发达经济体（AE）银行历史上管理利率风险的方法及脆弱性差异。", textEn: "Compare the methods banks in emerging market economies (EME) and banks in advanced economies have historically used to manage their interest rate risk and how these methods affected their vulnerability to changes in interest rates." },
      { id: "LO 99.c", textZh: "解释近期 EME 银行利率风险敞口的变化以及对冲该风险的重要性。", textEn: "Explain the recent changes in EME banks' exposure to interest rate risk and the importance of hedging this risk." }
    ],
    bigIdea: "利率波动同时直接冲击银行的**利润表（净利息收入/估值损益）**与**资产负债表（资产负债市值）**。历史上，**EME 银行偏重资产负债表内直接久期匹配**（短期/浮动利率贷款 + 占比逾 30% 的定期存款，NIM > 2%），而 **AE 银行偏重衍生品叠加对冲**（固定利率长期按揭 + 利率互换）。然而疫情后 EME 银行大幅增持长期政府债（占比 > 20%、平均久期升至 7 年以上），迫使其必须转向**全组合维度的利率风险对冲与常态化估值监测**。",
    mindMapNodes: [
      { title: "传导与两大管理路径", items: ["同时冲击利润表与资产负债表", "路径 1：调整表内资产（久期匹配）", "路径 2：表外衍生品叠加（IRS）", "ROA 受利率冲击通常小于 NIM"] },
      { title: "EME vs AE 历史差异", items: ["净利息收入占比：EME 65% vs AE 55%", "NIM：EME > 2% vs AE < 2%", "定存占比：EME > 30% vs AE ~10%", "AE 衍生品名义额为总资产 5 倍（捷克/南非例外）"] },
      { title: "久期缺口与互换对冲", items: ["正缺口（资产 > 负债）：付固定收浮动", "负缺口（资产 < 负债）：收固定付浮动", "进损益表 -> ROA 敏感度更高", "套期会计入权益 -> ROA 更稳定"] },
      { title: "EME 近期风险跃升", items: ["疫情购债致固收占比 > 20%（AE < 20%）", "平均久期从 < 6 年拉长至 > 7 年", "须按组合整体维度对冲", "防被迫抛售时未实现浮亏变实亏"] }
    ],
    causalChain: [
      { step: "利率变动重塑银行损益与净值", detail: "若资产为固定利率长贷、负债为浮动存款，加息令资产贬值、负债重定价升息，双杀净利息收入与权益。" },
      { step: "比较直接匹配 vs 衍生品叠加", detail: "EME 银行依赖浮息短贷与高占比定存自然匹配（提前支取受罚确保资金稳定）；AE 银行广泛运用利率互换弥补久期错配。" },
      { step: "疫情后 EME 久期错配悄然加剧", detail: "大规模承接政府发债拉长了 EME 银行固定收益规模与久期，且本土利率衍生品市场尚处萌芽期。" },
      { step: "常态化估值监测与组合级对冲", detail: "未实现亏损在遭遇挤兑被迫变现时会危及偿付能力，需在整体组合层面而非单一期限执行对冲。" }
    ],
    sections: [
      {
        num: "99.1",
        titleZh: "利率风险机制、EME vs AE 策略对比与对冲紧迫性",
        titleEn: "Mechanisms, EME vs AE Methods & Hedging Importance",
        summary: "**影响机制（LO 99.a）**：利率波动**同时直接影响利润表（盈亏）和资产负债表（头寸价值）**，利润进而留存影响权益。敏感性取决于固定/浮动属性与到期/重定价时间。管理手段分两大类：表内**久期匹配**与表外**衍生品叠加（derivative overlays）**。\n\n**EME vs AE 历史对比（LO 99.b）**：\n- **表内结构**：净利息收入占总收入比 EME 约 **65%**（AE 约 55%）。**净息差（NIM）**= 年度净利息收入 / 平均生息资产，EME 通常 **> 2%**（AE < 2%），主因 EME 多发放短期/浮动利率商业贷款，天然与频繁重定价的短期负债匹配。银行负债按成本从低到高排序为：（1）活期存款；（2）定期存款；（3）市场融资。EME 银行定期存款占比逾 **30%**（AE 约 10%），因限制提前支取而提升资金稳定性。\n- **衍生品与 ROA**：加息常改善 NIM 但因资产估值减记削弱 **ROA**（故利率对 ROA 影响通常小于 NIM）。**负久期缺口**（资产久期 < 负债久期）用**收固定、付浮动**互换拉长资产久期；**正久期缺口**（贷款久期 > 存款久期）用**付固定、收浮动**互换缩短资产久期！衍生品损益若入利润表，ROA 敏感度高于符合套期会计直入权益的情形。AE 银行衍生品总市值约占总资产 7%、名义本金达总资产 **5 倍**；EME 衍生品市场尚不成熟（仅**捷克和南非**为例外）。\n\n**近期变化与对冲重要性（LO 99.c）**：疫情后 EME 银行大量购入政府债，而 AE 央行从 AE 银行买债——导致如今 EME 固定收益占比 **> 20%**（AE < 20%），平均久期从 **< 6 年升至 > 7 年**（**规模与久期双升！**）。因此应从全组合层面统一对冲，并定期重估资产以监控**未实现浮亏**，防止因应付资金流出被迫抛售时转化为危及偿付能力的实质亏损。",
        keyPoints: [
          "利率变动同时直接冲击【利润表】与【资产负债表】。",
          "正久期缺口（资产 > 负债）：使用【付固定、收浮动】的利率互换来降低资产久期。",
          "疫情后 EME 银行固定收益持仓的【规模与久期双双上升】（>20% 占比，>7 年久期）。"
        ],
        figures: [
          { id: "gen_r99_eme_ae_irr", figNum: "图解 99.1", titleZh: "EME 与 AE 银行资产负债结构对比及互换对冲逻辑", captionZh: "左图展示净利息收入占比、定存占比、固收持仓与净息差差异；右图总结正/负久期缺口对应的利率互换方向。", kind: "generated" }
        ]
      }
    ],
    equations: [
      {
        name: "净息差（Net Interest Margin, NIM）",
        latex: "\\text{NIM} = \\frac{\\text{Net Interest Income}}{\\text{Average Interest-Earning Assets}}",
        meaning: "EME 银行普遍 > 2%，AE 银行普遍 < 2%。"
      }
    ],
    misconceptions: [
      {
        myth: "正久期缺口（贷款久期大于存款久期）可通过“接收固定利率”的互换进行对冲。",
        reality: "接收固定利率会进一步拉长资产久期、放大缺口；应使用**支付固定利率、接收浮动利率**的互换缩短资产久期。"
      },
      {
        myth: "利率风险只影响银行的资产负债表市值，不直接影响利润表。",
        reality: "市场利率变动同时直接冲击利润表（损益与估值调整）与资产负债表（头寸价值）。"
      }
    ],
    terms: [
      { zh: "净息差", en: "Net Interest Margin (NIM)", def: "年度净利息收入占平均生息资产之比。" },
      { zh: "衍生品叠加", en: "Derivative Overlay", def: "在不改变表内底层资产结构的前提下利用利率互换等衍生品匹配久期缺口的做法。" },
      { zh: "正久期缺口", en: "Positive Duration Gap", def: "资产久期大于负债久期，加息将导致净值下跌，需通过付固定收浮动互换对冲。" }
    ]
  },

  // ==================== READING 100 ====================
  {
    id: 100,
    part: 4,
    partName: "金融市场前沿热点专题",
    titleZh: "R100 稳健的宏观金融基础",
    titleEn: "Laying a Robust Macro-Financial Foundation for the Future",
    los: [
      { id: "LO 100.a", textZh: "解释 2022 年疫情后通胀骤升为何未引发全面全球衰退。", textEn: "Explain why the sudden increase in inflation that reached a peak in 2022 following the COVID-19 pandemic did not result in a full-scale global recession." },
      { id: "LO 100.b", textZh: "识别并描述过去一年全球反通胀进程中的关键驱动因素。", textEn: "Identify and describe key factors that played a role in the process of disinflation around the world over the past year." },
      { id: "LO 100.c", textZh: "描述各央行推动经济达成通胀目标所采取的政策措施。", textEn: "Describe policy measures introduced and implemented by different central banks aimed at driving their economies toward meeting inflation targets." },
      { id: "LO 100.d", textZh: "讨论央行抗通胀货币政策变动对股价、信用利差、股债波动率及银行放贷的影响。", textEn: "Discuss how monetary policy changes enacted by central banks to reduce inflation impacted equity prices, credit spreads, bond and equity volatilities, and bank lending." },
      { id: "LO 100.e", textZh: "描述促进长期可持续增长与低通胀需采取的货币、财政、审慎与结构四大政策。", textEn: "Describe monetary, fiscal, prudential, and structural policies that need to be adopted to promote (long-term) sustainable economic growth and low inflation." }
    ],
    bigIdea: "2022 年全球通胀见顶后奇迹般避开了全面衰退（2022-2024 增速 3.5%/3.2%/3.0%），核心归功于**强劲劳动力市场、存量低固定利率贷款缓冲及超额储蓄**。随后的**反通胀（disinflation）**伴随了一个罕见市场异象：**债券波动率显著高于股票波动率（价差创 20 年最宽）**。展望长期，政策须守住“安全缓冲”——货币保守渐进（避走走停停）、财政控赤字（AE 需低于 1% GDP）、审慎落实 Basel III 与 NBFI 监管、结构提效率。",
    mindMapNodes: [
      { title: "避免衰退与反通胀动力", items: ["劳动力需求强 -> 收入/总需求稳", "低固定利率存量贷款延迟加息冲击", "反通胀：供给扩张 + 供应链恢复", "周期性行业需求减弱 + 预期锚定"] },
      { title: "全球央行分化与市场影响", items: ["拉美/瑞/瑞典/加/欧/中/美降息", "日本/印尼加息；亚洲 EME 外汇干预", "股价涨(除中国)、信用利差收窄", "债波 > 股波(20 年最宽)；信贷标准收紧"] },
      { title: "四大长期政策支柱", items: ["货币：保守渐进，拒 Stop-and-Go", "财政：停非必要补贴，AE 赤字 <1% GDP", "审慎：落实 Basel III + 纳管 NBFI", "结构：促竞争/市场弹性/研发/国际协作"] }
    ],
    causalChain: [
      { step: "紧缩周期为何未诱发衰退", detail: "劳动密集型服务业需求旺盛维持高收入，叠加疫情储蓄与低息固贷，抵消了加息对消费的抑制。" },
      { step: "供给改善主导平稳反通胀", detail: "供应链堵点缓解、大宗商品回落及多国供给增加推动整体与核心通胀下行，同时通胀预期保持锚定。" },
      { step: "市场呈现乐观与利率不确定并存", detail: "股涨（AI 科技领跑）且信用利差收窄，但对未来利率路径分歧令债券波动率罕见远超股票波动率。" },
      { step: "四管齐下重建长期政策缓冲", detail: "渐进货币、增长型财政整顿、严格宏观审慎（Basel III 与私募信贷等 NBFI）及供给侧结构改革缺一不可。" }
    ],
    sections: [
      {
        num: "100.1",
        titleZh: "软着陆成因、反通胀、市场异象与四大政策支柱",
        titleEn: "Soft Landing, Disinflation, Market Impacts & Four Policy Pillars",
        summary: "**避免衰退（LO 100.a）**：2022 增速 3.5% -> 2023 3.2% -> 2024 估计 3.0%。核心原因：（1）劳动密集型服务业需求强劲，支撑家庭收入与**更强需求**；（2）大量存量贷款仍锁在疫情前低固定利率，延缓紧缩传导；（3）家庭消耗疫情储蓄及政府转移支付支撑消费。\n\n**反通胀过程（LO 100.b）**：2023-2024 整体与核心通胀同步放缓，动因包括商品跌价、**供应链堵点结束（2022 年底起）**、英美南非印尼韩国等国**供给增加**、加/法/墨等国需求走弱、**锚定通胀预期**以及交通食品等**周期性行业**需求回落。\n\n**央行政策与市场影响（LO 100.c, 100.d）**：拉美先行降息；AE 中瑞士/瑞典率先降息，加央行/欧央行随后跟进，美联储后启动降息；中国降息，**日本与印尼加息**，部分亚洲 EME 动用外储稳汇率。市场反应：全球股市（除中国）受 AI 预期带动上涨；投资级与高收益**信用利差收窄**；因利率不确定性剧增，**债券波动率显著高于股票波动率（创 20 年最宽）**；**银行信贷标准提高**、信贷需求下降。\n\n**四大长期政策支柱（LO 100.e）**：\n1. **货币政策**：保守渐进，留出降息/加息缓冲（维持较高利率以保物价稳定），**坚决避免“走走停停（stop-and-go）”政策**；不确定自然/终端利率无需死守；EME 外汇干预仅作补充而非替代。\n2. **财政政策**：AE 须将赤字控在 **GDP 的 1.0% 以下**以稳债务，停发疫情期非必要转移支付，聚焦基建/绿色/劳动发展等增长型支出；AE 扩大公司税基，EME 强化征管并简化税制。\n3. **审慎政策**：不急于放松宏观审慎；**全面完整落实 Basel III** 及处置机制；加强对**非银金融机构（NBFI，如多层杠杆且流动性错配的私募信贷）**的监管。\n4. **结构政策**：促进竞争、提高劳动力与产品市场弹性、支持研发及气候/AI 全球协作。",
        keyPoints: [
          "2023 年央行抗通胀紧缩的罕见市场结果：**债券波动率显著高于股票波动率**（非股价暴跌、非利差不变、非放贷标准下降）。",
          "全面落实 Basel III 属于【审慎政策（prudential policy）】。",
          "货币政策应维持足够高以保物价稳定、保守渐进，避免走走停停；外汇干预是补充而非替代。"
        ],
        figures: [
          { id: "gen_r100_macro_pillars", figNum: "图解 100.1", titleZh: "2022-2024 全球反通胀动力与四大长期政策支柱", captionZh: "上半部总结软着陆与债波超股波异象；下半部对照货币、财政、审慎、结构四大政策核心举措。", kind: "generated" }
        ]
      }
    ],
    equations: [],
    misconceptions: [
      {
        myth: "2023 年的全球反通胀主要是由非周期性行业和供应链问题爆发推动的。",
        reality: "反通胀在周期性行业（交通/食品）更显著，且源自供应链问题【结束】及多国供给增加。"
      },
      {
        myth: "走走停停（stop-and-go）的货币政策更加渐进温和，能增强央行控通胀能力。",
        reality: "走走停停政策急促剧烈，反而会削弱央行对通胀的控制力；推荐的是保守渐进政策。"
      },
      {
        myth: "对于新兴市场（EME），外汇干预可以完全替代常规货币和财政政策。",
        reality: "外汇储备干预只能作为常规货币与财政政策的【补充（complement）】，绝不能作为替代。"
      }
    ],
    terms: [
      { zh: "反通胀", en: "Disinflation", def: "通胀率增速暂时放缓的过程（价格仍在上涨，但涨幅下降；不同于通缩 Deflation）。" },
      { zh: "走走停停政策", en: "Stop-and-Go Policy", def: "大幅剧烈调整后长期停滞的货币操作模式，易损央行公信力与控通胀能力。" },
      { zh: "自然 / 终端利率", en: "Natural / Terminal Rate", def: "理论上允许充分产出并维持通胀稳定的短期利率水平。" },
      { zh: "非银金融机构", en: "Nonbank Financial Institutions (NBFIs)", def: "包括私募信贷基金、保险与对冲基金等，常具多层杠杆与流动性错配风险。" }
    ]
  },

  // ==================== READING 101 ====================
  {
    id: 101,
    part: 4,
    partName: "金融市场前沿热点专题",
    titleZh: "R101 私募信贷的崛起与风险",
    titleEn: "The Rise and Risks of Private Credit",
    los: [
      { id: "LO 101.a", textZh: "描述私募信贷的特征（典型投资者与借款人），并与其他贷款及固收工具对比。", textEn: "Describe characteristics of private credit, including its typical investors and borrowers, and compare private credit to other types of loans and fixed-income instruments." },
      { id: "LO 101.b", textZh: "解释私募信贷资产类别的收益与增长特征，并与其他资产历史收益对比。", textEn: "Explain the return profile and growth profile of the private credit asset class, and compare the historical returns of private credit to those of other asset classes." },
      { id: "LO 101.c", textZh: "描述并评估私募信贷相关风险与脆弱性，解释其如何危及金融稳定。", textEn: "Describe and assess the risks and vulnerabilities related to private credit, and explain how private credit can pose risks to financial stability." },
      { id: "LO 101.d", textZh: "评估有助于缓解私募信贷风险的潜在政策建议。", textEn: "Assess potential policy recommendations that could help mitigate the risks associated with private credit." }
    ],
    bigIdea: "银行因后危机监管趋严逐步退出高风险中型企业信贷，推动**私募信贷（非银双边贷款，2023 年规模约 2.1 万亿美元，北美主导）**爆发式增长。典型借款人为高杠杆、PE 支持的中型企业（多采用**浮动利率**）。尽管历史上损失低于高收益债（受益于抵押品与 PE 支持），但其**估值滞后、不透明、多层杠杆（封闭式/BDC/CLO）、半流动性基金赎回错配及跨部门互联风险**正引起监管高度警惕。",
    mindMapNodes: [
      { title: "特征与市场结构", items: ["服务中型企业（营收 $100M-$1B）", "条款高度定制、契约强、利率更高", "封闭式基金占 > 80%（控流动性风险）", "BDC 约 14%，CLO 约 5%"] },
      { title: "增长与历史收益", items: ["2023 规模 ~$2.1T（近全球高收益债）", "美亚近 5 年年增 ~20%，欧 ~17%", "2020 后：PE > 私募信贷 \\(\\approx\\) 自然资源", "私募信贷 > 标普 500 & 风险投资"] },
      { title: "六大脆弱性风险", items: ["信用：浮动利率 + 高杠杆惧加息", "流动性：半流动永续基金 + 授信提款", "杠杆：投资者/基金/借款人多层嵌套", "估值滞后 / 互联(PE+保险) / 行为风险"] },
      { title: "监管政策建议", items: ["信用：类似银行级严格监控承销", "流动性：限封闭式、长赎回通知与锁定期", "杠杆：压测与杠杆上限", "估值外部审计 + 跨国协作防监管套利"] }
    ],
    causalChain: [
      { step: "银行监管趋严腾挪市场空间", detail: "私募信贷凭借定制条款、更少披露及灵活的违约谈判关系，规模飙升至 2.1 万亿美元（占美企业债 7%）。" },
      { step: "三大载体叠加多层隐性杠杆", detail: "封闭式基金（0-1.3x）、BDC（0.8-1.2x）及中间市场 CLO（~6x）外加借款人与 LP 各自杠杆，总杠杆难以追踪。" },
      { step: "半流动基金与估值滞后埋下隐患", detail: "为吸引零售客户推出半流动基金允许定期赎回；无二级市场致浮亏滞后确认，衰退时可能集中暴雷。" },
      { step: "跨部门/跨境协同补足监管空白", detail: "要求更严格的流动性压测、杠杆披露上限、独立外部估值审计，并消除保险/养老金的监管套利。" }
    ],
    sections: [
      {
        num: "101.1",
        titleZh: "私募信贷特征、载体结构、增长与历史收益",
        titleEn: "Private Credit Characteristics, Growth & Returns",
        summary: "**核心特征（LO 101.a）**：私募信贷是排除公开证券与商业银行的双边非银企业信贷，主要服务年营收 **\\(\\$100\\text{M}-\\$1\\text{B}\\)** 的中型市场企业。相比传统银行贷款，其**总成本（利率）更高**，但条款高度**定制**（如延期付息）、保护性契约更严且违约重组灵活性更高。典型投资者为长线机构（养老金、险企、主权基金、家办）；为最小化流动性风险，**超过 80% 采用封闭式基金（Closed-end funds）**（CLO 约 5%，BDC 约 14%）。典型借款人为信息科技/医疗等高杠杆、现金流偏弱的中小企业（通常有 PE 支持，多为**浮动利率**贷款）。对比：银团贷款由多家放贷；**杠杆贷款**是面向高杠杆企业的非投资级银团贷款。\n\n**增长与收益特征（LO 101.b）**：2007-2009 危机后高速扩张，**2023 年达约 \\(\\$2.1\\text{T}\\)**（接近全球高收益债规模），主要在**北美**管理（美、亚年增 ~20%，欧 ~17%；截至 2023 年中分别占企业信贷总量的 7%、1.6% 与 0.2%）。历史收益：危机后约 10 年私募信贷跑赢 PE 与房地产；但 **2020 年以来，PE 显著跑赢私募信贷**，私募信贷与自然资源相近、略赢房地产，并大幅跑赢标普 500 与风险投资（VC）。",
        keyPoints: [
          "降低私募信贷流动性风险最主流的结构是【封闭式基金（占市场 > 80%）】。",
          "近年来（2020 后）显著跑赢私募信贷的资产类别是【私募股权（Private Equity）】。",
          "私募信贷典型借款人：PE 支持、高杠杆、多采用浮动利率的中型市场企业。"
        ],
        figures: []
      },
      {
        num: "101.2",
        titleZh: "六大金融稳定风险（图 101.1）与监管政策建议",
        titleEn: "Private Credit Risks & Policy Recommendations",
        summary: "**风险与脆弱性（LO 101.c）**：核心隐忧是**互联风险（interconnectedness risk）**与缺乏透明度——\n1. **信用风险**：几乎全为浮动利率，加息重创借款人偿付能力（常见暂缓付息转为本金）。历史上**高收益债损失最高**，私募信贷损失低于高收益债、与杠杆贷款接近（因抵押品与 PE 支持）。\n2. **流动性风险**：封闭式与 CLO 限制赎回；但面向零售扩张的**半流动永续基金（semiliquid evergreen funds）**提供定期赎回，加之借款人同时提取循环授信额度，容易引发流动性错配与赎回挤兑。\n3. **杠杆风险（图 101.1）**：不仅基金本身用杠杆（封闭式 0-1.3x、BDC 0.8-1.2x、CLO ~6x 且**无展期与追保风险**），投资者（养老金/险企）与借款人也在加杠杆，构成难以测度的多层迷宫。\n4. **估值风险**：无活跃二级市场，依赖主观估值导致**估值滞后（stale valuations）**——低估当期波动与亏损、可能多收管理费，衰退期或引发集中大幅减记。\n5. **互联风险**：私募信贷与 PE 高度绑定（同一批管理人且 PE 担保借款人），叠加险企/养老金持有约 3% AUM（受 PE 影响的寿险偿付比率偏低），单一环节违约易形成多米诺溢出。\n6. **承销与行为风险**：竞争加剧压低承销标准与契约保护；非成熟零售投资者涌入加剧销售误导与利益冲突（如允许频繁赎回可能诱使经理**操纵估值以劝阻赎回**或强迫转投自家产品）。\n\n**六大政策建议（LO 101.d）**：（1）信用：比照银行严格监控承销；（2）流动性：优先仅允许封闭式、延长赎回通知与结算期、强压测；（3）杠杆：强化跨境信息披露与压测，必要时设杠杆上限；（4）估值：**强制独立外部估值或强化内部估值治理与审计**；（5）互联：跨部门跨境协作以消除**监管套利**；（6）行为：增强利益冲突披露与投资者适当性保护。",
        keyPoints: [
          "历史损失排序：高收益债损失 > 私募信贷 \\(\\approx\\) 杠杆贷款 > 投资级银团贷款。",
          "三大载体中**唯一没有展期风险与追加保证金频率**的是【CLO】（使用长期结构化票据期限杠杆）。",
          "允许更频繁赎回会诱发经理操纵估值，反而【加剧行为风险（conduct risk）】。"
        ],
        figures: [
          { id: "fig_101_1", figNum: "图 101.1", titleZh: "三类私募信贷基金载体杠杆与风险特征对比", captionZh: "详列封闭式基金（~$1.2T）、BDC（~$300B）与 CLO（~$100B）的出资方、D/E 杠杆倍数、融资来源、展期风险与追保频率。", kind: "original" }
        ]
      }
    ],
    equations: [],
    misconceptions: [
      {
        myth: "历史上私募信贷贷款的违约损失远高于高收益公司债。",
        reality: "受益于抵押品要求与 PE 发起人支持，私募信贷历史损失**低于**高收益债、与杠杆贷款相近。"
      },
      {
        myth: "让私募信贷基金提供更频繁的赎回机会，能有效降低行为风险（conduct risk）。",
        reality: "更频繁的赎回可能诱使经理人操纵估值以劝阻赎回，或附加转投自家基金的条件，反而**催生行为风险**。"
      },
      {
        myth: "跨境监管套利有助于分散并缓释私募信贷在特定地区的集中度风险。",
        reality: "监管套利促使风险流向监管最宽松的司法管辖区与部门，恰恰加剧了集中与传染隐患。"
      }
    ],
    terms: [
      { zh: "私募信贷", en: "Private Credit", def: "排除公开证券与商业银行、由非银资产管理人直接面向中型市场企业发放的双边企业贷款。" },
      { zh: "商业发展公司", en: "Business Development Company (BDC)", def: "约占私募信贷 14% 的受监管融资工具，杠杆受上限约束且融资渠道含无担保债券。" },
      { zh: "估值滞后", en: "Stale Valuations", def: "因缺乏二级市场交易与频繁估值，导致资产账面价值未能及时反映市场下跌的现象。" },
      { zh: "半流动永续基金", en: "Semiliquid Evergreen Fund", def: "持续募资投资并允许定期赎回的开放/半开放私募信贷结构，易诱发流动性错配。" }
    ]
  },

  // ==================== READING 102 ====================
  {
    id: 102,
    part: 4,
    partName: "金融市场前沿热点专题",
    titleZh: "R102 货币与财政政策稳定区间",
    titleEn: "Monetary and Fiscal Policy: Safeguarding Stability and Trust",
    los: [
      { id: "LO 102.a", textZh: "比较财政政策与货币政策影响经济活动和金融市场的渠道，并定义二者的“稳定区间”。", textEn: "Compare and contrast the channels through which fiscal policy and monetary policy influence a country's economic activity and financial markets, and define the 'region of stability' in terms of their joint policy stances." },
      { id: "LO 102.b", textZh: "描述突破稳定区间边界的后果，以及其在发达经济体（AE）和新兴市场（EME）中的历史演变。", textEn: "Describe the consequences of breaching the boundaries of the region of stability, and how these consequences have evolved over time in advanced economies and in emerging market economies." },
      { id: "LO 102.c", textZh: "描述高公共债务给全球经济带来的风险，以及高债务如何加剧财政与货币政策张力。", textEn: "Describe the risks that global economies face as a result of high public debt levels, including the potential for these high debt levels, in combination with other factors, to drive tension between fiscal policy and monetary policy." }
    ],
    bigIdea: "财政政策（税收、借债、支出与转移支付）与货币政策（货币供给、政策利率）共同划定了**“稳定区间（Region of Stability）”**。该区间并非静止统一，而是随国别、人口、金融创新与监管不断演变（**EME 因外币依赖，区间远小于 AE**）。高公共债务下，**财政主导（Fiscal Dominance）**、**利差增长差（\\(r - g\\)）**反转与**主权-银行恶性循环**会严重威胁金融稳定。央行应保持独立并限制扩表，为未来危机留出空间。",
    mindMapNodes: [
      { title: "双政策渠道与稳定区间", items: ["财政：直接支出、税收、转移支付", "货币：公开市场操作、利率、汇价资产价", "边界因国而异、难量化、动态变化", "监管与外汇干预均会改变区间边界"] },
      { title: "AE 两阶段与 EME 外汇依赖", items: ["1960s-80s中：通胀衰退 -> 高利率", "80s中-疫前：低通胀低息 -> 金融衰退", "EME：区间小、资本外流与贬值快", "美货币紧缩产生强烈外溢；转向浮动汇率"] },
      { title: "高债务三重张力", items: ["1. 老龄化/绿能/国防支出推高财政压力", "2. 逆周期冲突与财政主导制约加息", "3. 主权-银行反馈循环（抵押品+兜底）", "关键指标：利差增长差 \\(r - g\\)"] },
      { title: "政策启示与护栏", items: ["货币坚守物价稳定、容忍略低于目标通胀", "限制央行扩表：防挤出、保危机弹性", "财政转向增长型支出（基建/教育）", "保护央行独立性 + 设立财政纪律规则"] }
    ],
    causalChain: [
      { step: "双政策天然交叠并存在安全边界", detail: "低利率放松政府借债约束；过度财政刺激则引爆通胀并迫使央行加息。" },
      { step: "逼近边界导致政策牵引力下降", detail: "低利率下小幅调息无效（需 50/75 bps 大步）；高债务下财政刺激因可持续性疑虑而效力递减。" },
      { step: "高债务引爆财政主导与银行反馈环", detail: "加息推高利息支出至 GDP 6% 并动摇主权债抵押品价值，削弱政府作为最终兜底人的信用评级。" },
      { step: "守住央行独立性与最小化资产负债表", detail: "避免依靠通胀化债；限制扩表以防挤出私营信贷、拉长政府债务久期并保留危机救市弹性。" }
    ],
    sections: [
      {
        num: "102.1",
        titleZh: "政策渠道、稳定区间边界与 AE / EME 历史演变",
        titleEn: "Policy Channels, Region of Stability & Historical Evolution",
        summary: "**渠道与稳定区间（LO 102.a）**：财政政策直接通过支出、税收、公共服务与转移支付作用实体经济；货币政策通过货币供给与利率传导至债息、融资成本、资产价格与汇率。二者兼顾稳增长与稳通胀的安全地带称为**稳定区间（region of stability）**。**六大挑战**：因国而异、难以单一指标量化、形状大小位置持续演变、渐变（人口/创新）与突变（大宗/疫情）并存、**监管与外汇干预会改变区间**。\n\n**AE 演变（LO 102.b）**：**阶段 1（1960s-1980s 中）**迷信微调经济，引发高通胀与极高利率；**阶段 2（1980s 中-疫情前）**金融自由化与全球化带来低通胀，长期低利率助长杠杆与资产失衡，**金融衰退取代通胀衰退**；疫情后巨额刺激撞上历史高债再燃通胀。两大轨迹驱动：（1）**政策牵引力丧失**（高债务下财政效力降，货币需采取更极端动作如 50/75 bps）；（2）**自我强化交互**（低息纵容高债）。\n\n**EME 外汇依赖四大含义（LO 102.b）**：（1）稳定区间远小于 AE；（2）越界引爆**资本外流与本币贬值**（非升值！）；（3）**AE（尤其美国）货币政策变化对 EME 具巨大涟漪外溢效应**；（4）转向更灵活的浮动汇率与通胀目标制。",
        keyPoints: [
          "稳定区间并非各国家相同或一成不变，监管与外汇干预均可改变该区间。",
          "主权债务高企时，财政刺激减弱，货币政策需要采取【更极端】的动作才有效。",
          "AE 货币政策变动在 EME 产生重大外溢效应；越界会导致 EME 货币【贬值】与资本外流。"
        ],
        figures: [
          { id: "gen_r102_stability_region", figNum: "图解 102.1", titleZh: "货币与财政稳定区间边界、财政主导与主权-银行循环", captionZh: "左图对比 AE 与 EME 稳定区间规模；右图浓缩 AE 两阶段演变、利差增长差 (r-g) 与银行主权反馈环。", kind: "generated" }
        ]
      },
      {
        num: "102.2",
        titleZh: "高公共债务风险、财政主导与央行资产负债表政策",
        titleEn: "High Public Debt Risks & Policy Implications",
        summary: "**三重张力（LO 102.c）**：（1）创纪录债务叠加老龄化（20 年内增 4%-5% GDP）、绿色转型与国防刚性支出；（2）**逆周期冲突与财政主导（fiscal dominance）**——高债务与政治支出压力迫使央行投鼠忌器（担心加息触发主权危机），约束货币独立性；（3）**金融稳定风险与主权-银行反馈环**——①**直接敞口**（国债作核心抵押品与定价锚）；②**政府终极兜底**（央行作最后贷款人与最后做市商，**提升而非压低银行信用评级！**）。评级一方下调会触发另一方螺旋下跌（EME 更剧烈）。此外，**利差增长差（interest-growth differential, \\(r - g\\)）**至关重要：\\(r < g\\) 时财政易稳，\\(r > g\\) 时债务滚雪球。\n\n**限制央行扩表的三大理由**：（1）避免足迹过大、**挤出私营放贷**；（2）减少联邦预算对央行利润上缴的依赖；（3）**保留未来危机时临时扩表的政策弹性**。",
        keyPoints: [
          "政府兜底机制会【提升】银行信用评级，而非损害银行信用评级。",
          "央行扩表（买长债）会【缩短】市场流通政府债久期、降低向财政部上缴利润并挤出私营部门。",
          "限制央行资产负债表核心收益：保持未来危机应对弹性。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "利差增长差（Interest-Growth Differential）",
        latex: "\\text{Differential} = r - g",
        meaning: "政策/债务利率 \\(r\\) 低于 GDP 增速 \\(g\\) 时利于公共财政稳健；\\(r > g\\) 时偿债压力加剧。"
      }
    ],
    misconceptions: [
      {
        myth: "政府作为金融体系的终极兜底人会压低商业银行的信用评级。",
        reality: "恰恰相反，政府兜底与央行最后贷款人职能使银行享有【更高】的信用评级。"
      },
      {
        myth: "对于 EME，突破稳定区间边界会导致资本外流和本币大幅升值。",
        reality: "越界引发的是资本外流和**本币大幅贬值**（货币危机）。"
      }
    ],
    terms: [
      { zh: "稳定区间", en: "Region of Stability", def: "财政与货币政策共同维持稳增长与低通胀的安全地带，边界随国别与时间动态演进。" },
      { zh: "财政主导", en: "Fiscal Dominance", def: "高公共债务或政治支出压力导致央行货币政策操作受制于财政约束的局面。" },
      { zh: "利差增长差", en: "Interest-Growth Differential", def: "利率与经济增长率之差（\\(r - g\\)），决定主权债务比率的自然收敛或发散趋势。" },
      { zh: "最后做市商", en: "Market Maker of Last Resort", def: "央行在流动性冻结时直接介入关键资产市场提供定价与买卖流动性。" }
    ]
  },

  // ==================== READING 103 ====================
  {
    id: 103,
    part: 4,
    partName: "金融市场前沿热点专题",
    titleZh: "R103 加密生态系统监管",
    titleEn: "Regulating the Crypto Ecosystem: The Case of Unbacked Crypto Assets",
    los: [
      { id: "LO 103.a", textZh: "定义并描述加密资产，包括全球监管机构常用的六大分类。", textEn: "Define and describe crypto assets, including the categories broadly used by global financial regulators to classify them." },
      { id: "LO 103.b", textZh: "评估加密生态系统的关键组成部分、各环节潜在风险及监管应对。", textEn: "Evaluate the key components within the crypto ecosystem, the potential risks generated by these components, and potential regulatory responses to address those risks." },
      { id: "LO 103.c", textZh: "识别并描述全球对无支持加密资产的监管方法，含 BCBS 对银行加密敞口的处理建议。", textEn: "Identify and describe some of the global approaches to the regulation of unbacked crypto assets, including the BCBS' proposed treatment of banks' exposures to crypto assets." },
      { id: "LO 103.d", textZh: "审视巴厘岛金融科技议程（BFA）为制定加密资产监管框架提出的考量与步骤。", textEn: "Examine the considerations and steps introduced by the Bali Fintech Agenda (BFA) for developing a regulatory framework for crypto assets." }
    ],
    bigIdea: "无支持加密资产（如比特币）依赖分布式账本（DLT/区块链），因**价值波动剧烈且内在价值低**，无法满足货币的三大传统职能（交易媒介、价值储藏、记账单位）。全球监管面临匿名跨境与监管套利难题——**全面禁令在短期和长期均无效且抑制创新**。最优路径是聚焦经济功能与风险特征：按 **IOSCO 框架**纳管交易所、按 **BCBS 提案**对无支持加密资产施加 **1250% 风险权重**、依托 **巴厘岛金融科技议程（BFA）**强化持续风险评估与跨国协作。",
    mindMapNodes: [
      { title: "六大加密资产分类（图 103.1）", items: ["无支持加密资产：去中心化、高波动", "NFT：不可替代所有权收藏品", "证券型代币 / 实用型代币", "稳定币：锚定资产维持币值稳定", "央行数字货币 (CBDC)：主权数字法币"] },
      { title: "生态五大组件与 IOSCO", items: ["发行人：白皮书/通知/适当性/营销", "交易所：兼营托管与自营 -> 风险集中", "IOSCO 重点：审慎治理、准入、市场诚信", "钱包（冷/热；自管/托管）；公链 vs 私链"] },
      { title: "全球路径与 BCBS 资本", items: ["瑞：友好；欧：稳定币；日：专项运营", "尼日利亚：禁银行经办（禁令仍难阻交易）", "全面禁令：短长期均无效且碍创新", "BCBS：无支持加密资产权重 1250%"] },
      { title: "巴厘岛金融科技议程 BFA", items: ["IMF 与世界银行联合制定", "监测新动态 / 合理分配监管资源", "明确监管范围（聚焦系统性中心化实体）", "国内协同 + 持续风险评估（技术中性）"] }
    ],
    causalChain: [
      { step: "去中心化与匿名特征导致监管难", detail: "无支持加密资产可绕开中心机构并跨国匿名交易，信息披露匮乏，预挖矿/ICO 易生拉高出货操纵。" },
      { step: "中心化交易所集聚多重职能风险", detail: "与传统证券交易所不同，加密交易所兼营零售直连、自营流动性与客户托管，易遭黑客破产并操控 PoS 治理。" },
      { step: "区分低风险代币与高风险无支持资产", detail: "BCBS 将代币化资产与稳定币归为低风险，无支持加密货币归为高风险并拟定最高 1250% 风险权重。" },
      { step: "弃全面禁令，建 BFA 灵活协作框架", detail: "通过聚焦经济功能、限制特定衍生品/支付用途及跨境联动执法，在保护投资者与鼓励 DLT 创新间取得平衡。" }
    ],
    sections: [
      {
        num: "103.1",
        titleZh: "加密资产六大分类（图 103.1）与生态系统核心组件",
        titleEn: "Crypto Categories & Ecosystem Components",
        summary: "**分类与货币属性（LO 103.a）**：加密资产基于密码学与 **DLT**（区块链为链式不可篡改结构）。**无支持加密资产**价值仅由供需决定，虽具可转移性（部分满足交易媒介），但因**价格剧烈波动、无法稳定承担价值储藏与记账单位**，不被视为货币。图 103.1 展示六大分类：无支持加密资产、NFT、证券型代币、实用型代币、稳定币、CBDC。\n\n**生态五大组件（LO 103.b）**：\n1. **发行人**：去中心化匿名特性极大阻碍监管监测与执法；预挖矿与 ICO 易生操纵。应对：规范**白皮书**质量、通知机制、**针对散户的适当性测试**、严格营销审核与投资者教育。\n2. **加密交易所**：直接服务散户、自营做市并兼营托管，集聚运营/信用/黑客风险。**IOSCO 框架**聚焦：**审慎治理、规范准入、强健风控、加强市场诚信与透明度、AML/CFT 与利益冲突管控**（注意：不对交易所参与者强制实施类似发行人的适当性测试，亦不强制全部采用冷钱包）。\n3. **钱包供应商**：私钥丢失即资产丢失。热钱包（联网快但易遭黑客） vs 冷钱包（离线安全但有物理损毁/失窃风险）。重点监管客户资产隔离、网络韧性、AML/CFT、网络保险与破产清算安排。\n4. **验证者/矿工与底层技术**：私链/许可链互操作差易碎片化；公链/非许可链抗单点故障强但受用户行为与跨链壁垒制约。\n5. **受监管金融机构与 FMI**：区分直接敞口（持币）与间接敞口（衍生品/借贷/网络保险）；若实体具系统性（如大型稳定币）应认定为金融市场基础设施（FMI）。",
        keyPoints: [
          "无支持加密资产不被视为货币的核心原因：价值不够稳定，无法完整履行货币三大职能。",
          "监管发行人的最大难点：去中心化发行带来的匿名性与披露不足。",
          "IOSCO 监管交易所的核心抓手：审慎治理、规范准入、强化市场诚信（不含强制参与者适当性测试或强制冷钱包）。"
        ],
        figures: [
          { id: "fig_103_1", figNum: "图 103.1", titleZh: "全球监管常用的六大加密资产分类表", captionZh: "按发行控制方式、核心功能与特征对比无支持加密资产、NFT、证券/实用型代币、稳定币与央行数字货币（CBDC）。", kind: "original" }
        ]
      },
      {
        num: "103.2",
        titleZh: "全球监管模式、BCBS 1250% 权重与巴厘岛议程",
        titleEn: "Global Approaches, BCBS Treatment & Bali Fintech Agenda",
        summary: "**全球模式与禁令失效（LO 103.c）**：欧盟聚焦稳定币/本土化发牌；瑞士领先友好；英国由证券型代币扩至稳定币；日本定制资产隔离/审计/资本规则；尼日利亚禁银行经办。但由于用户可用 VPN 掩藏位置或转向离岸平台，**全面禁止加密资产在短期与长期均无效**且妨碍创新（埃及、尼日利亚严控仍活跃；中国 2021 禁交易但仍有挖矿活动）。短期更有效的是**定向限制**（如限制加密衍生品或商品支付用途）。\n\n**BCBS 银行敞口资本处理（LO 103.c）**：将加密资产分为（1）**低风险**（代币化资产与稳定币，风险权重类似或低于传统资产）；（2）**高风险（传统）**（无支持加密货币，拟对最大多空头寸施加高达 **1,250%** 的保守风险权重！）。\n\n**巴厘岛金融科技议程 BFA（LO 103.d）**：由 **IMF 与世界银行**联合发布，五大本土框架要点：（1）**持续监测**；（2）**优先分配资源**（小市场先轻度监测）；（3）**明确监管范围**（重管支撑无支持资产与稳定币的中心化机构；对小众 NFT/实用代币侧重警示教育）；（4）**国内多部门协同**；（5）**持续风险评估**（在技术中性与应对急速演进风险间动态定制）。",
        keyPoints: [
          "全面禁令（general ban）在短期和长期都无效，应聚焦经济功能与定向限制。",
          "BCBS 对无支持加密资产最大多空头寸建议的资本风险权重为 **1,250%**。",
          "BFA 由 IMF 与世界银行共同制定，强调法律确定性、资源优先级与持续风险评估。"
        ],
        figures: []
      }
    ],
    equations: [],
    misconceptions: [
      {
        myth: "无支持加密资产不能作为货币是因为其底层 DLT 不可篡改且不可转让。",
        reality: "它可自由转让且记录安全，真正原因在于供需驱动导致价格剧烈波动，无法稳定履行价值储藏与记账单位职能。"
      },
      {
        myth: "对加密资产实施全面禁令虽然长期会失效，但短期内高度有效。",
        reality: "由于 VPN 与离岸去中心化平台易于规避，全面禁令在**短期与长期均无效**。"
      }
    ],
    terms: [
      { zh: "分布式账本技术", en: "Distributed Ledger Technology (DLT)", def: "在网络多节点同步共享、以密码学保障不可篡改的标准化交易记录技术。" },
      { zh: "无支持加密资产", en: "Unbacked Crypto Assets", def: "无任何储备资产支撑、价值完全由供需决定且波动极大的加密资产。" },
      { zh: "巴厘岛金融科技议程", en: "Bali Fintech Agenda (BFA)", def: "IMF 与世界银行联合发布的全球金融科技及加密资产监管与监测原则框架。" },
      { zh: "1250% 风险权重", en: "1,250% Risk Weight (BCBS)", def: "巴塞尔委员会针对银行高风险无支持加密资产最大多空敞口建议的极度保守资本要求。" }
    ]
  },

  // ==================== READING 104 ====================
  {
    id: 104,
    part: 4,
    partName: "金融市场前沿热点专题",
    titleZh: "R104 数字韧性与金融稳定",
    titleEn: "Digital Resilience and Financial Stability: The Quest for Policy Tools in the Financial Sector",
    los: [
      { id: "LO 104.a", textZh: "描述金融机构面临的网络风险与信息通信技术（ICT）风险特征。", textEn: "Describe characteristics of cyber risks and information/communication technology (ICT) risks faced by financial institutions." },
      { id: "LO 104.b", textZh: "评估网络/ICT 风险与金融风险的交互，解释其如何演化为系统性金融风险。", textEn: "Assess the interactions between cyber and ICT risks and financial risks and explain how cyber and ICT risk events at financial institutions can lead to systemic financial risk." },
      { id: "LO 104.c", textZh: "描述应对网络与 ICT 风险的潜在宏观审慎工具与政策措施及其推行挑战。", textEn: "Describe potential macroprudential tools and policy measures that can be used to address cyber risks and ICT risks and explain challenges to the adoption of each one." }
    ],
    bigIdea: "金融体系高度数字化与集中上云，使**网络风险（恶意攻击）**与**ICT 风险（非攻击性系统故障）**深度交织，甚至被部分机构排在市场风险之上。冲击经由 **CIA 三元组**（完整性与可用性受损比保密性更致命！）产生非线性传染，须借助**基于主体的模型（ABM）**开展压力测试。宏观审慎工具箱包括：**熔断机制（难点是证明属不可抗力）、跨行合作与 ICT 缓冲（如 Sheltered Harbor）以及纳管系统重要性科技机构（SITIs）与“强制分散化”**。",
    mindMapNodes: [
      { title: "网络 vs ICT 与云计算", items: ["网络风险：攻击导致的 CIA 损失", "ICT 风险：非攻击的系统中断", "上云降网络风险但升 ICT 风险", "80% 云客户遇宕机(20% 重大)"] },
      { title: "CIA 传染与 ABM 模型", items: ["技术风险 -> 流动性/杠杆/信心金融风险", "严重度：完整性与可用性 > 保密性", "传染非线性，需用基于主体模型 (ABM)", "系统被锁表象未挤兑实则可能跨行取款"] },
      { title: "微观导向与框架政策", items: ["ITU：认证与标准化", "ESRB：泛欧事件报告协同", "欧盟 DORA：第三方云风险管理", "强制渗透压力测试（攻击演练）"] },
      { title: "三大宏观审慎工具", items: ["熔断器：暂缓规则防挤兑（补而非替）", "合作与 ICT 缓冲：Sheltered Harbor", "纳管 SITIs：强制多云/多软件分散化", "挑战：罚款执法难、跨国标准不一"] }
    ],
    causalChain: [
      { step: "广泛上云交织网络与 ICT 风险", detail: "全部大行均已部署多云（Multicloud），虽降单点攻击损毁，但分散式治理变弱且物理宕机频发（80% 客户曾遇宕机）。" },
      { step: "CIA 受损诱发非线性金融传染", detail: "核心聚焦“技术风险如何触发金融风险”；完整性与可用性瘫痪最易击穿流动性与客户信任。" },
      { step: "用 ABM 揭示隐蔽跨机构挤兑", detail: "单一银行系统瘫痪看似阻止了取款挤兑，但储户仍可转提其他银行存款，ABM 可刻画该交互传染。" },
      { step: "部署熔断器、ICT 缓冲与 SITI 监管", detail: "通过 Sheltered Harbor 实现跨行数据恢复与交易接管，并借助欧盟 DORA 与熔断机制赢得恢复窗口。" }
    ],
    sections: [
      {
        num: "104.1",
        titleZh: "网络/ICT 风险、云计算集中度、CIA 传染与宏观审慎工具",
        titleEn: "Cyber/ICT Risks, Cloud, CIA Contagion & Macroprudential Tools",
        summary: "**网络风险 vs ICT 风险（LO 104.a）**：**网络风险**源于恶意攻击造成的数据与系统保密性、完整性、可用性（**CIA**）损失；**ICT 风险**则是**非攻击性**的信息通信中断（如硬件故障/能源断电）。因缺历史数据，网络保险发展受阻。**云计算**带来低成本与弹性，但**只是转移了部分网络风险，同时推高了 ICT 风险**并令二者高度融合：审计显示约 **80%** 云客户过去三年遭遇过物理宕机（约 **20%** 构成重大中断）。**全部大型银行均已采用多云（multiclouds）**（资管与险企不到一半），虽缓释单点风险却削弱了分布式治理掌控力。\n\n**金融稳定交互与 ABM（LO 104.b）**：关键在于评估**技术风险如何触发金融风险**（流动性枯竭、杠杆失控、信心崩塌）。**CIA 三元组严重度：数据完整性（Integrity）与系统可用性（Availability）> 数据保密性（Confidentiality）**。因传染高度非线性，需采用尚处起步阶段的**基于主体的模型（agent-based models, ABM）**模拟各机构互动与压力测试（例如银行系统宕机虽暂时阻止本行取款，但客户会挤兑其他银行，表面“抑制传染”实属误导）。\n\n**宏观审慎政策与工具（LO 104.c）**：\n- **微观与框架政策**：ITU 推标准化认证；欧盟 **ESRB** 倡议泛欧事件报告协同；欧盟 **DORA（数字运营韧性法案）**专项应对云计算第三方风险并引入**渗透压力测试**。\n- **熔断机制（Circuit Breakers）**：近期才开始用于银行业，是**对现有存款保护规则的“补充”（非替代！）**，属**短期临时暂停**正常规则以防客户失信挤兑并争取恢复时间。核心难点：银行须证明网络攻击严重至构成**不可抗力（force majeure）**。\n- **合作安排与 ICT 缓冲**：美国从“清单式合规”转向“判断式体系”。**Sheltered Harbor LLC** 是典型**合作安排**——由银行共建，任一成员遭重创时客户可通过其他成员行访问账户并恢复交易（统一数据格式与流程）。\n- **结构性措施**：将**系统重要性科技机构（SITIs）**纳入宏观审慎监管，实施**“强制分散化”**激励多云与多软件架构（对集中度罚款面临执法挑战）。",
        keyPoints: [
          "全部大型银行已采用多云；过去 3 年约 80%（非 50%）云客户遭遇过物理宕机。",
          "最重要方向是【技术风险如何引发金融风险】；完整性/可用性受损严重度高于保密性。",
          "允许受攻击银行客户在另一合作银行访问账户（如 Sheltered Harbor）属于【合作安排（cooperative arrangement）】。",
          "熔断机制是【短期临时暂停】、现有管控的【补充】，用于缓解客户失信挤兑。"
        ],
        figures: [
          { id: "gen_r104_digital_resilience", figNum: "图解 104.1", titleZh: "网络/ICT 风险传导机制与宏观审慎数字韧性工具箱", captionZh: "展示冲击经 CIA 三元组与非线性传染演化为系统性金融风险，并汇集 DORA、熔断器、Sheltered Harbor 与 SITI 监管措施。", kind: "generated" }
        ]
      }
    ],
    equations: [],
    misconceptions: [
      {
        myth: "大量采用云计算同时降低了银行的网络风险与 ICT 风险。",
        reality: "云计算虽有助于降低（部分转移）网络风险，却显著**增加了 ICT 风险**并令二者深度交织。"
      },
      {
        myth: "在 CIA 三元组冲击中，数据保密性受损的严重度通常高于数据完整性受损。",
        reality: "恰恰相反，**数据完整性与可用性**瘫痪对金融系统运行与信心的冲击严重度远高于保密性泄露。"
      },
      {
        myth: "银行熔断机制（circuit breakers）旨在长期替代传统存款监管规则。",
        reality: "熔断机制只是**短期临时暂停**，是现有存款管控措施的**补充（complement）**而非替代。"
      }
    ],
    terms: [
      { zh: "CIA 三元组", en: "CIA Triad", def: "保密性（Confidentiality）、完整性（Integrity）与可用性（Availability）三大信息安全维度。" },
      { zh: "基于主体的模型", en: "Agent-Based Model (ABM)", def: "模拟金融主体间非线性交互行为以追踪网络与 ICT 风险传染源的计算机仿真工具。" },
      { zh: "数字运营韧性法案", en: "DORA (EU)", def: "欧盟管控云计算第三方 ICT 风险并强制开展渗透压力测试的监管法案。" },
      { zh: "Sheltered Harbor", en: "Sheltered Harbor LLC", def: "美国银行业共同组建的 ICT 缓冲合作机制，确保受攻击银行客户可在合作行恢复访问。" },
      { zh: "系统重要性科技机构", en: "SITIs", def: "金融业高度依赖、一旦故障即引发系统性外部性的大型云与关键科技服务提供商。" }
    ]
  }
);
