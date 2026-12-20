window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 93 ====================
  {
    id: 93,
    part: 3,
    partName: "对冲基金、尽职调查与欺诈预测",
    titleZh: "R93 对冲基金与另类资产延伸",
    titleEn: "Hedge Funds",
    los: [
      { id: "LO 93.a", textZh: "解释对冲基金数据库中常见的偏差。", textEn: "Explain biases that are commonly found in databases of hedge funds." },
      { id: "LO 93.b", textZh: "解释对冲基金行业的演变过程，并描述推动行业重大变革的标志性事件。", textEn: "Explain the evolution of the hedge fund industry and describe landmark events that precipitated major changes in the development of the industry." },
      { id: "LO 93.c", textZh: "解释机构投资者对对冲基金行业的影响，并评估管理规模（AUM）日益集中的原因。", textEn: "Explain the impact of institutional investors on the hedge fund industry and assess reasons for the growing concentration of assets under management (AUM) in the industry." },
      { id: "LO 93.d", textZh: "解释对冲基金中风险（Beta）与 Alpha 的关系及分离方法。", textEn: "Explain the relationship between risk and alpha in hedge funds." },
      { id: "LO 93.e", textZh: "对比不同对冲基金策略，描述其收益特征与固有风险。", textEn: "Compare and contrast the different hedge fund strategies, describe their return characteristics, and describe the inherent risks of each strategy." },
      { id: "LO 93.f", textZh: "描述对冲基金相对股票指数的历史组合构建与业绩趋势。", textEn: "Describe the historical portfolio construction and performance trends of hedge funds compared to those of equity indices." },
      { id: "LO 93.g", textZh: "描述导致不同对冲基金策略风险因子趋同（Convergence）的市场事件及其对分散化策略的影响。", textEn: "Describe market events that resulted in a convergence of risk factors for different hedge fund strategies and explain the impact of such convergences on portfolio diversification strategies." },
      { id: "LO 93.h", textZh: "描述对冲基金行业中委托人与代理人之间的风险分担不对称问题。", textEn: "Describe the problem of risk sharing asymmetry between principals and agents in the hedge fund industry." }
    ],
    bigIdea: "对冲基金并非同质化的“黑箱资产”，而是涵盖趋势跟踪（管理期货/全球宏观）、事件驱动（并购/困境）、相对价值（固收/可转债套利）与股票策略的多元集合。平时分散化良好，但在 **1994、1998（LTCM）、2007.8、2008 危机**中，去杠杆会引发各策略**风险因子急剧趋同**（唯有专注空头与管理期货凸性特征提供缓冲）。此外，“2+20”高水位线（HWM）激励费制造了严重**委托-代理不对称**，最佳缓解手段是管理人投入大量自有资金（Skin in the game）。本章还整合了题库高频考察的**非流动性资产、主从架构、Dodd-Frank/AIFMD 及私募股权/重组延伸**。",
    mindMapNodes: [
      { title: "行业演进与数据库偏差", items: ["1994 加息巨亏催生数据库", "1998 LTCM 倒闭警示杠杆风险", "2000-01 科网泡沫跑赢引爆机构资金", "选择/自报偏差 + 幸存者偏差"] },
      { title: "九大核心策略风格", items: ["趋势型：管理期货（回溯跨式）/全球宏观", "事件型：并购套利（Deal Risk）/困境证券", "相对价值：固收套利 / 可转债套利", "股票型：多空/专注空头/市场中性/新兴市场"] },
      { title: "危机风险趋同与代理问题", items: ["1994/1998/2007.8/2008 全面亏损", "管理期货呈凸性特征可部分对冲", "HWM 20% 绩效费鼓励过度冒险", "缓解：管理人投入自有财富"] },
      { title: "题库高频另类资产延伸", items: ["主从架构：税务监管优化 + 集中管理", "监管：Dodd-Frank ($1.5亿) / 欧盟 AIFMD", "非流动资产：平滑效应低估波动与自相关", "PE/VC：TVPI、DPI、PME、联合投资、OCR/ICR"] }
    ],
    causalChain: [
      { step: "私募结构与高杠杆孕育高不透明", detail: "对冲基金面向合格投资者、监管宽松、双向交易且收费昂贵（固定管理费 + 10%-20% 绩效提成）。" },
      { step: "区分并分离 Alpha 与 Beta", detail: "利用期货对冲不希望承担的系统性 Beta，保留目标市场敞口的同时独立追求主动 Alpha。" },
      { step: "危机中去杠杆触发策略趋同", detail: "市场流动性枯竭迫使各策略同步平仓，信用驱动的尾部风险令分散化失效，仅卖空与管理期货逆势盈利。" },
      { step: "评估委托代理与另类资产偏差", detail: "激励费看涨期权特性诱使冒进，同时自报/幸存者偏差与非流动资产估值平滑均会虚增历史夏普比率。" }
    ],
    sections: [
      {
        num: "93.1",
        titleZh: "对冲基金特征、演进、Alpha-Beta 分离与九大策略",
        titleEn: "Industry Evolution, Alpha-Beta Separation & Hedge Fund Strategies",
        summary: "**特征与偏差（LO 93.a）**：相比共同基金，对冲基金为私募、监管宽松、高杠杆、多空双向操作且透明度低。1994 年美联储意外加息引发巨亏，促使商业数据库诞生。因并非所有基金都愿上报，存在**选择偏差（selection bias / self-reporting bias）**，但大数据库与母基金（FoF）高度相关，表明该偏差在整体上较小（1996 年后数据趋于可靠）。\n\n**演进里程碑与机构涌入（LO 93.b, 93.c）**：**1998 年 LTCM 倒闭**敲响杠杆警钟；**2000-2001 年科网泡沫破裂**期间，对冲基金净流入 20%，以标普 500 一半的波动率跑赢大盘，触发**机构投资者大规模涌入**（AUM 由 1999 年 \\(\\$197\\text{B}\\) 激增至 2007 年 \\(\\$1.39\\text{T}\\)），也带来更高的治理与运营规范要求。2002-2010 年 DJCSI（72.64%）、HFRI（69.82%）均大幅跑赢标普 500（13.5%），且波动率仅约 5.5%-6.5%（标普 16%）。\n\n**Alpha-Beta 分离（LO 93.d）**：区分收益来自承担系统风险（Beta）还是主动管理（Alpha）；进一步可利用期货等衍生品对冲掉不期望的系统 Beta，在维持目标 Beta 的同时独立优化 Alpha。\n\n**九大策略特征对比（LO 93.e）**：\n- **管理期货（Managed Futures）**：全球股债汇商期货趋势跟踪，高杠杆、无多空偏置，收益呈**回溯跨式期权（lookback straddle）**特征。\n- **全球宏观（Global Macro）**：对利率、汇率、商品与股指做方向性大额押注，动态资产配置，**在汇率极端波动时表现尤佳**。\n- **并购/风险套利（Merger Arb）**：做多被收购方、做空收购方，赚取并购价差，核心风险为**交易失败风险（deal risk）**（股市暴跌后易取消交易，呈现非线性左尾风险）。\n- **困境证券（Distressed Securities）**：投资破产或陷入困境公司资本结构，**多头偏置**，以**高收益债券**为最佳收益代理（相关性 0.55）。\n- **固定收益套利（Fixed-Income Arb）**：挖掘相关固收证券定价异常（掉期利差、收益率曲线、MBS 提前还款、利率上限隐含波动率交易等），对冲利率风险。\n- **可转债套利（Convertible Arb）**：买入可转债、按 Delta 中性做空标的股票，赚取发行人支付的**流动性溢价**与波动率 **Gamma 交易**收益（需持续动态再对冲，**股票波动率大幅下降最易导致亏损**）。\n- **股票多空（Long/Short Equity）**：占比 30%-40%，偏重选股，常含做多小盘/做空大盘敞口。\n- **专注空头（Dedicated Short Bias）**：净空头，与股市**负相关**。\n- **新兴市场（Emerging Markets）**：做空受限故具**多头偏置**。\n- **股票市场中性（Equity Market Neutral）**：力求对广泛股指保持**零 Beta**，无单一共同风险因子。",
        keyPoints: [
          "2000-2001 科网泡沫后机构资金大举进入对冲基金，大幅提升了治理与运营透明度要求。",
          "全球宏观与管理期货均属“资产配置/趋势跟踪”型策略，与股市相关性低；管理期货近似回溯跨式期权。",
          "困境证券的最佳代理资产是高收益债（相关性 0.55）；并购套利的核心风险是 deal risk。",
          "可转债套利做多可转债 + 做空股票（正 Gamma、做多隐含波动率），股价波动率大幅下跌会导致亏损。"
        ],
        figures: [
          { id: "gen_r93_hf_strategies", figNum: "图解 93.1", titleZh: "对冲基金策略风格分类、危机趋同与另类资产延伸", captionZh: "汇总趋势/事件驱动/相对价值与股票类策略特征，标注 1994/1998/2007/2008 趋同事件及主从架构/监管/私募股权延伸要点。", kind: "generated" }
        ]
      },
      {
        num: "93.2",
        titleZh: "历史业绩、危机风险趋同、代理冲突及题库延伸",
        titleEn: "Performance, Convergence, Risk Sharing Asymmetry & Extensions",
        summary: "**历史业绩与规模趋势（LO 93.f）**：2000 年前 27 家大型对冲基金月度 Alpha 高达 1.48%；2002-2010 年等权前 50 大基金未显著产生 Alpha（但“事后视角”前 50 基金月 Alpha 为 0.53%，显著于 1%），表明**竞争加剧导致 Alpha 随时间下降**，但大型对冲基金相对 DJCSI/HFRI 指数仍具显著超额收益且美股敞口低。\n\n**四大危机风险趋同事件（LO 93.g）**：看似分散的多种对冲基金策略在系统性融资危机中风险因子急剧**趋同**：（1）**1994.3-4 美联储意外加息**（7/10 风格亏损）；（2）**1998.8 LTCM 崩盘前夕**（8/10 风格亏损）；（3）**2007.8 量化震荡**（首次 9 个细分风格全亏，仅卖空盈利）；（4）**2008.7-10 金融海啸**（7-9 月除卖空外全面亏损）。高杠杆放大利润也放大强平损失，**管理期货（convex 凸性特征）与专注空头**可提供部分缓解。\n\n**委托-代理风险分担不对称（LO 93.h）**：典型的“2% 管理费 + 15%-20% 绩效费（超过历史高水位线 HWM 计提）”激励结构如同一份看涨期权，鼓励管理人**承担过度风险**；即使基金失败，管理人仍可另起炉灶（虽有声誉和记录损失，但不足以完全消除冲突）。**最有效的应对举措：确保基金经理将大量自有财富投入本基金。**\n\n**考纲延伸：题库高频另类资产与监管要点**：\n1. **主从架构（Master-Feeder）**：核心动机是**优化税务与监管安排，同时实现资产集中统一管理**。\n2. **监管演进**：美国《1940 年投资顾问法》曾豁免小型顾问；**《多德-弗兰克法案》（Dodd-Frank）**要求 AUM 超过 **1.5 亿美元**的对冲基金管理人向 SEC 注册；欧盟 **《另类投资基金管理人指令》（AIFMD）**首次将对冲基金纳入统一监管。\n3. **非流动性资产（Illiquid Assets）**：过去二十年机构配置比例总体上升；核心风险特征包括交易不频繁导致**数据平滑（data smoothing）**，从而**低估波动率与相关性、虚高夏普比率**；若数据库剔除停止报告的基金则叠加**幸存者偏差**（高估回报与夏普）；**选择偏差**则源于资产/企业挑高估值时点报告或上市。\n4. **私募市场（PE/VC）与企业重组**：捐赠基金青睐私募资产因久期匹配与通胀对冲（但**最低投资门槛高**，并非低门槛）；母基金（FOF）分散化高但有**双重收费**；**TVPI** 衡量总倍数，**DPI** 衡量已实现分配，**PME**（公开市场等价物，1.0x 代表持平市场）计入基准；高早期分配可虚高 **IRR** 误导投资者；**四分位距**越宽表明管理人选择风险越大；联合投资（Co-investing）面临**逆向选择风险**（GP 可能仅分享非核心项目）。**场外重组（OCR）**成本低、速度快、隐私强，但**无法强制异议债权人**；**庭内重组（ICR）**受法院监督、成本高，但可援引**强制批准（cramdown）**约束异议债权人。",
        keyPoints: [
          "相比早期，2002-2010 年大型对冲基金月度 Alpha 明显下降（竞争加剧）。",
          "缓解“2+20 + HWM”风险分担不对称的最佳方式：管理人投入大量自有财富。",
          "监管数字：Dodd-Frank 强制注册门槛为 AUM > $1.5 亿；欧盟对应法规为 AIFMD。",
          "非流动性资产数据平滑会“低估”波动率与自相关/相关性，从而“高估”夏普比率。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "对冲基金绩效费与高水位线（HWM）收益",
        latex: "\\text{Fee} = f_{\\text{mgmt}} \\cdot \\text{AUM} + f_{\\text{perf}} \\cdot \\max\\left(0, \\text{NAV}_T - \\text{HWM}\\right)",
        meaning: "绩效费具有看涨期权式非对称凸性：上行分享 15%-20% 收益，下行无需分担亏损。"
      },
      {
        name: "私募基金核心倍数指标（TVPI 与 PME）",
        latex: "\\text{TVPI} = \\frac{\\text{DPI} + \\text{RVPI}}{1} = \\frac{\\text{已分配} + \\text{残余估值}}{\\text{实缴出资}}, \\qquad \\text{PME} = 1.0\\text{x} \\iff \\text{持平公开基准}",
        meaning: "IRR 易受早期分配扭曲；TVPI 与 PME 更适合长期机构评价绝对及经市场调整的收益。"
      }
    ],
    misconceptions: [
      {
        myth: "通过把资金分散配置到 10 种不同的对冲基金策略中，就能彻底避免系统性危机亏损。",
        reality: "在 1994、1998、2007.8 与 2008 年等融资危机中，各策略因去杠杆而风险因子急剧趋同、分散化失效；需配置具凸性特征的管理期货或卖空策略。"
      },
      {
        myth: "高水位线（HWM）激励费能完全消除对冲基金经理过度冒险的委托-代理冲突。",
        reality: "恰恰相反，非对称看涨期权式激励费会诱使亏损后的经理加大赌注以博取越线绩效费；必须结合管理人自有资金共投。"
      },
      {
        myth: "交易不频繁导致的估值平滑，会高估非流动性资产的波动率和相关性。",
        reality: "估值平滑会系统性“低估”波动率与相关性（并诱发正自相关），从而误导投资者“高估”其夏普比率。"
      },
      {
        myth: "场外重组（OCR）可以通过法律手段强制异议债权人接受债转股方案。",
        reality: "OCR 属自愿协商，无法约束异议债权人；只有庭内重组（ICR）可在多数类别批准后动用强制批准条款。"
      }
    ],
    terms: [
      { zh: "选择偏差 / 自报偏差", en: "Selection / Self-Reporting Bias", def: "部分对冲基金自行决定是否向商业数据库上报业绩而引发的样本偏差。" },
      { zh: "高水位线", en: "High Water Mark (HWM)", def: "基金必须超越的历史最高净值水平，仅超出部分方可计提业绩绩效费。" },
      { zh: "风险因子趋同", en: "Risk Factor Convergence", def: "系统性流动性危机中，原本低相关的各类对冲基金策略因去杠杆而同步巨亏的现象。" },
      { zh: "主从架构", en: "Master-Feeder Structure", def: "不同税务/监管管辖区投资者通过离岸/在岸联接基金汇入同一主基金集中运作的架构。" },
      { zh: "公开市场等价物", en: "Public Market Equivalent (PME)", def: "将私募基金现金流对标公开市场指数后的业绩倍数，大于 1.0x 表示跑赢市场。" },
      { zh: "场外重组 vs 庭内重组", en: "OCR vs ICR", def: "OCR 成本低且保密但难强制异议债权人；ICR 受法院监督成本高但具强制批准效力。" }
    ]
  },

  // ==================== READING 94 ====================
  {
    id: 94,
    part: 3,
    partName: "对冲基金、尽职调查与欺诈预测",
    titleZh: "R94 管理人与基金尽职调查",
    titleEn: "Performing Due Diligence on Specific Managers and Funds",
    los: [
      { id: "LO 94.a", textZh: "识别历史上对冲基金倒闭的八大原因。", textEn: "Identify reasons for the failures of hedge funds in the past." },
      { id: "LO 94.b", textZh: "解释用于评估投资管理人的尽职调查要素。", textEn: "Explain elements of the due diligence process used to assess investment managers." },
      { id: "LO 94.c", textZh: "识别评估对冲基金经理时需考量的四大主题与关键问题。", textEn: "Identify themes and questions investors can consider when evaluating a hedge fund manager." },
      { id: "LO 94.d", textZh: "描述评估对冲基金风险管理流程的准则。", textEn: "Describe criteria that can be evaluated in assessing a hedge fund's risk management process." },
      { id: "LO 94.e", textZh: "解释如何对对冲基金的运营环境开展尽职调查。", textEn: "Explain how due diligence can be performed on a hedge fund's operational environment." },
      { id: "LO 94.f", textZh: "解释如何评估对冲基金的商业模式风险与欺诈风险。", textEn: "Explain how a hedge fund's business model risk and its fraud risk can be assessed." },
      { id: "LO 94.g", textZh: "描述尽职调查问卷（DDQ）应包含的核心要素。", textEn: "Describe elements that can be included as part of a due diligence questionnaire." }
    ],
    bigIdea: "绝不能被基金经理光鲜的过往业绩冲昏头脑！历史对冲基金倒闭往往源自**决策失误、欺诈、极端事件、过度杠杆、流动性枯竭、内控缺失、投委会缺乏质疑与过度控制忽视收益**。全面尽职调查必须穿透三大维度：**管理人评估（策略/所有权/业绩/访谈背调）、风控流程评估（IT 一致性/估值独立性/融资流动性/尾部风险）、运营环境与商业欺诈核查**，并结合**伯纳德·麦道夫（Madoff）庞氏骗局**识别真实危险信号。",
    mindMapNodes: [
      { title: "基金倒闭八大原因", items: ["错误决策 / 欺诈 / 极端事件", "过度杠杆 / 缺乏流动性", "内控薄弱 / 缺乏质疑（魔鬼代言人）", "过度控制导致费用过高、忽视收益"] },
      { title: "管理人四维评估", items: ["策略：风格/杠杆/流动性/衍生品", "所有权：团队持股绑定长期利益", "业绩：第三方审计、相对同行、留任", "投资管理：访谈、推荐核查、Form ADV"] },
      { title: "风控评估六准则", items: ["风险体系与 IT 计量一致性", "估值独立性（行政管理人 > 经理）", "杠杆与压力期融资流动性", "尾部偏峰度、风控报告、条款一致性"] },
      { title: "运营/商业/欺诈与 DDQ", items: ["内控审计意见、文件交叉核对、服务商", "商业模式：现金、盈亏平衡 AUM、继任", "欺诈信号：关联交易/异常高回报/长非流动", "DDQ 含保险/灾备/AML，不含归因分析"] }
    ],
    causalChain: [
      { step: "摒弃唯过往业绩论", detail: "过往业绩无法预测未来且权重最低；应优先核查投资流程、风控控制、运营架构与商业模式。" },
      { step: "交叉校验估值独立性与 IT 一致性", detail: "独立行政管理人负责估值并严控价格覆盖（Override）；交易员与经理间风控 IT 须口径一致。" },
      { step: "排查内控、商业模式与欺诈红旗", detail: "核查无保留审计意见、重新验算绩效费（防亏损年收费）、评估盈亏平衡 AUM 与关键人保险。" },
      { step: "发放 DDQ 并开展独立验证", detail: "通过问卷收集基础/风控/合规/灾备信息，并在取得资料后由投资者独立执行收益归因分析。" }
    ],
    sections: [
      {
        num: "94.1",
        titleZh: "历史倒闭原因、管理人评估与风险管理流程核查",
        titleEn: "Past Failures, Manager Evaluation & Risk Process Review",
        summary: "**历史基金倒闭的八大原因（LO 94.a）**：（1）**错误投资决策**（多米诺效应或单一重注反噬）；（2）**欺诈**（会计造假、估值虚增、资金盗窃）；（3）**极端事件**（市场崩盘）；（4）**过度杠杆**；（5）**缺乏流动性**（集中赎回挤兑）；（6）**内控薄弱**；（7）**缺乏质疑**（委员会中强势人物一言堂，需鼓励成员扮演**“魔鬼代言人 devil's advocate”**）；（8）**过度控制忽视收益**（费用高企导致无法覆盖成本）。注：**承担更多系统性市场风险**反而是最不可能单独诱发基金倒闭的因素（除非遭遇全局性大跌）。\n\n**尽调要素与管理人四维评估（LO 94.b, 94.c）**：核心评估投资流程、风险控制、运营与商业模式——**过往业绩（past performance）是最次要且绝不可单独依赖的指标**。管理人评估涵盖四大主题：（1）**策略**（风格稳定性、换手、止损、模型、做空/衍生品用途）；（2）**所有权**（投研团队是否持股以绑定利益）；（3）**历史业绩**（相对同行而非绝对水平、**第三方审计验证**、团队留任连续性、与 AUM 规模关系）；（4）**投资管理**（访谈、前雇主/同事/投资者推荐核查、**背景调查**：Form ADV、SEC 诉讼与犯罪记录、个人信用/破产记录、关联方交易）。\n\n**风控流程六大评估准则（LO 94.d）**：（1）**风险体系**（区分系统/非系统风险、书面政策、风控委员会、风险文化、**IT 资源的关键要求是跨交易员与经理“计量一致”**、模型测试）；（2）**证券估值**（市价客观估值 vs 经纪商/模型主观估值；优先**基金行政管理人**独立估值而非基金经理；价格覆盖需审批留痕）；（3）**组合杠杆与流动性**（压力期间融资流动性风险与容量上限）；（4）**尾部风险**（分析偏度与峰度）；（5）**风险报告**（定期提供即可，内部或第三方无绝对偏好）；（6）**条款一致性**（费率、HWM、门槛收益率、是否仅为追求 Beta 支付高额费用、赎回限制）。",
        keyPoints: [
          "承担“非系统性风险”或发生欺诈易致基金倒闭；单纯承担更多“系统性风险”并非最主要倒闭原因。",
          "尽调中最不应过度依赖的是“过往绝对业绩”；风险控制、商业模式与投资流程才是根基。",
          "风控 IT 系统最核心要求是“计量一致性”；估值独立性要求“行政管理人 > 基金经理”。",
          "书面政策与流程本身只能说明“意图”，必须配合内控审计报告验证实际执行有效性。"
        ],
        figures: [
          { id: "gen_r94_dd_framework", figNum: "图解 94.1", titleZh: "对冲基金全面尽职调查三维核查框架与倒闭原因", captionZh: "整合管理人四维评估、风控六大准则及运营/商业模式/欺诈核查要点，并附麦道夫庞氏骗局关键警示。", kind: "generated" }
        ]
      },
      {
        num: "94.2",
        titleZh: "运营尽职调查、商业模式/欺诈风险、DDQ 与麦道夫案例",
        titleEn: "Operational DD, Business/Fraud Risk, DDQ & Madoff Case",
        summary: "**运营环境尽职调查（LO 94.e）**：三大支柱——（1）**内部控制评估**（CEO 与人员合规态度及资质、书面政策+审计意见、职业道德/员工交易限制、场外衍生品**交易对手风险**多对手分散与日度监控、治理有效性）；（2）**文件与信息披露**（向律师核实文件原件与修订、交叉核对募集备忘录与 Form ADV/认购协议一致性、审阅利益冲突与风险披露、确认经理权限及免责边界、**验证无保留审计意见**、检查资产负债表与策略一致性及**财报附注**、**重新验算所有已付费用以防亏损年违规计提绩效费**、核查普通合伙人 GP 净出资/提款）；（3）**第三方服务商评估**（核查其审计内控函与财报，切忌盲目采信而不核查）。\n\n**商业模式风险（LO 94.f）**：评估是否会因缺现金或缺乏继任导致停业。任务包括：区分稳定管理费与波动绩效费、核查管理费与运营费用缺口、营运资金（现金）充裕度、预算频率、**AUM 与业绩盈亏平衡点**、扩张产能、**关键人物保险与继任计划**。\n\n**欺诈风险（LO 94.f）**：警惕六大危险信号：（1）频繁**关联方交易**（如关联经纪商/估值师）；（2）高占比**非流动性资产**（尤指由经理自行估值）；（3）频繁涉诉（尤其欺诈被告）；（4）**高得不合理的账面回报**；（5）经理频繁个人交易相同/相似证券；（6）频繁卖空交易。缓解：核查 SEC 违规记录、法院诉讼/破产记录、独立问询服务商、背景深挖。\n\n**尽职调查问卷（DDQ, LO 94.g）**：包含 8 大类——管理人概况、基金概况（费率/锁定期/主经纪商/管理人/审计/历史回撤）、交易执行与服务商、第三方研究政策、合规/内审法务与**反洗钱（AML）政策**、**灾备与业务连续性计划/保险/关键人条款**、投资流程与组合构建、风控指标与财报。**高频考点：收益归因分析（returns attribution）通常不包含在 DDQ 中**，而是投资者在回收问卷数据后自行开展的事后分析！\n\n**考纲延伸：伯纳德·麦道夫（BMIS）警示信号**（题库必考）：（1）**运营红旗**：关键控制职位由家族成员把持、缺乏独立性；由不知名小会计所审计；向联接基金提供无时间戳的纸质/电子记录。（2）**投资红旗**：长期异常平稳、几乎持续正收益；**13F 披露文件仅含非标普 100 小额头寸，与其宣称超 170 亿美元的“分跨转换策略”规模严重矛盾**。",
        keyPoints: [
          "重新验算历史上支付的所有管理费与绩效费（确认亏损年无违规绩效费），属于运营尽调核心动作。",
          "DDQ 必含：保险覆盖、灾备恢复、AML 反洗钱政策；**通常不含**：收益归因分析。",
          "麦道夫核心铁证：运营层面家族掌控核心岗位；投资层面 13F 持仓与 170 亿美元宣称规模严重矛盾。"
        ],
        figures: []
      }
    ],
    equations: [],
    misconceptions: [
      {
        myth: "只要基金拥有厚重的书面风控政策与流程手册，就足以证明其内控运行有效。",
        reality: "书面政策仅表明“意图”，必须结合第三方内控审计报告、人员资质与实操检查来验证是否真正执行。"
      },
      {
        myth: "为了保持客观性，投资者的风险报告必须由第三方服务商出具，内部报告无效。",
        reality: "报告风控指标本身较客观，内部或第三方出具均可；真正必须追求**独立性**的是**证券估值**（优先行政管理人而非经理）。"
      },
      {
        myth: "收益归因分析（returns attribution analysis）是对冲基金 DDQ 的标准必备请求项。",
        reality: "归因分析通常不在 DDQ 问卷中索取，而是投资者获取问卷及业绩数据后自行开展的独立分析。"
      },
      {
        myth: "麦道夫案中，BMIS 由知名四大会计师事务所审计以掩盖运营风险。",
        reality: "恰恰相反，BMIS 使用的是一家极小的不知名事务所，且关键控制岗位由家族成员担任，严重丧失独立性。"
      }
    ],
    terms: [
      { zh: "魔鬼代言人", en: "Devil's Advocate", def: "在投资委员会审议中主动提出质疑与反面观点的角色，防止一言堂导致决策失误。" },
      { zh: "无保留审计意见", en: "Unqualified Audit Opinion", def: "审计师确认基金财务报表在所有重大方面均公允列报、无重大错报的最高级别审计结论。" },
      { zh: "商业模式风险", en: "Business Model Risk", def: "基金因营运现金不足、管理费难以覆盖开支、未达盈亏平衡 AUM 或缺乏继任计划而倒闭的风险。" },
      { zh: "尽职调查问卷", en: "Due Diligence Questionnaire (DDQ)", def: "向管理人发放的标准化尽调清单，覆盖合规、AML、灾备、保险、服务商与风控等八大类信息。" },
      { zh: "关键人物保险", en: "Key Person Insurance", def: "为基金核心创始人或投研灵魂人物投保的保险，缓解核心人员意外变故引发的运营风险。" },
      { zh: "Form 13F", en: "SEC Form 13F", def: "大型机构管理人须季度披露的美股多头持仓报告，曾直接暴露麦道夫规模与策略的严重矛盾。" }
    ]
  },

  // ==================== READING 95 ====================
  {
    id: 95,
    part: 3,
    partName: "对冲基金、尽职调查与欺诈预测",
    titleZh: "R95 投资管理人欺诈预测",
    titleEn: "Predicting Fraud by Investment Managers",
    los: [
      { id: "LO 95.a", textZh: "解释投资顾问信息披露在预测欺诈方面的用途与有效性。", textEn: "Explain the use and efficacy of information disclosures made by investment advisors in predicting fraud." },
      { id: "LO 95.b", textZh: "描述实施欺诈预测方法的障碍与成本。", textEn: "Describe the barriers and the costs incurred in implementing fraud prediction methods." },
      { id: "LO 95.c", textZh: "讨论改善投资者利用披露数据预测欺诈能力的方法。", textEn: "Discuss ways to improve investors' ability to use disclosed data to predict fraud." }
    ],
    bigIdea: "美国法律并不要求投资顾问具备特定经验或认证，也不禁止利益冲突——**只要如实披露即可**。Dimmock & Gerken 研究证实，仅用 SEC **Form ADV**（AUM > \\$25M 强制申报）中的公开字段就能提前锁定高风险机构（合规成本约 \\$5亿 vs 高风险前 5% 机构造成的逾 \\$40亿欺诈损失）。备考务必精准区分哪些指标**显著提高**欺诈概率、哪些**降低虚假陈述**、哪些**实证无显著预测力**，以及反直觉的 **ICA 1940 注册效应**！",
    mindMapNodes: [
      { title: "Form ADV 强预测（+）", items: ["历史监管违规（盗窃+虚假双强！）", "利益冲突 / 推荐费", "与经纪商存在关联", "客户为代理人 / 投资者规模较小"] },
      { title: "反直觉与分类型效应", items: ["ICA 1940 注册：盗窃(+) / 虚假陈述(-)", "专职 CCO：盗窃(无显著) / 虚假陈述(-)", "企业级高管串谋比流氓员工难预测"] },
      { title: "实证无显著预测力指标", items: ["软美元安排 (Soft dollars)", "公司自任客户托管人", "员工多数控股 (Majority employee owned)", "管理对冲基金（可能仅降低检出率）"] },
      { title: "障碍、成本与数据改进", items: ["100% 根除欺诈成本过高", "可能压抑“欺诈风险溢价”收益", "搭便车问题：总体收益>成本>单人", "卖空限制；SEC 公开标准历史 ADV"] }
    ],
    causalChain: [
      { step: "识别 Form ADV 强制披露边界", detail: "依据 1940 年投资顾问法，美国管理资产超 2500 万美元的顾问须每年或在重大变更时提交 Form ADV。" },
      { step: "区分盗窃与虚假陈述两大欺诈", detail: "盗窃（庞氏/侵占）受违规史、推荐费、小客户与代理客户驱动；虚假陈述受违规史驱动，但被 ICA 注册与 CCO 抑制。" },
      { step: "权衡预测成本与市场外部性", detail: "由于搭便车问题与卖空限制，单个投资者往往缺乏足够经济激励独自承担高昂的数据挖掘成本。" },
      { step: "推动数据标准化与历史留存", detail: "SEC 已从仅提供当前编码文件转向以标准化易读格式同时公开当前与历史 Form ADV 报告。" }
    ],
    sections: [
      {
        num: "95.1",
        titleZh: "Form ADV 预测变量、欺诈分类、成本障碍与数据改进",
        titleEn: "Form ADV Predictors, Fraud Types, Barriers & Improvements",
        summary: "**披露预测的必要性（LO 95.a）**：欺诈常令投资者血本无归且导致机构破产；美国既无投资顾问准入经验/资质强制要求，也不禁止利益冲突（仅要求披露）。**《1940 年投资顾问法》**强制要求管理资产超 **\\(\\$25\\text{M}\\)** 的顾问每年或在发生重大变更时向 SEC 提交 **Form ADV**。\n\n**Form ADV 核心变量实证结果（极高频辨析！）**：\n- **显著提高欺诈概率（+）**：（1）**历史违规记录**（最强预测因子，同时预示盗窃与虚假陈述）；（2）**利益冲突**（推荐自身持股证券、与客户交易、收推荐费）；（3）**关联经纪商**（可能抢先交易或高收费，丧失外部监督）；（4）**较小投资者**（投资者越大越不易遭欺诈）；（5）**客户为代理人**（如养老金经理而非资金直接受益人）。\n- **实证无显著预测力（0）**：（1）**软美元安排（soft dollar arrangements）**；（2）**公司自任现金/证券托管人**（理论风险大但统计上不支持更高欺诈率）；（3）**员工多数控股（majority employee owned）**；（4）**管理对冲基金**（虽不透明但无显著证据表明更易欺诈，可能仅降低检出率）。\n- **两类欺诈差异与反直觉指标**：\n  - **盗窃类（Theft：庞氏/自我交易/挪用）**：违规史、支付推荐费、小客户、代理客户均为强正向预测；**依据 1940 年《投资公司法》（ICA）注册**反而是**盗窃的正向预测因子**（可能因旗下零售客户更脆弱易受骗）！\n  - **虚假陈述（Misrepresentation）**：违规史强正向；而 **ICA 1940 注册**与**专职首席合规官（Dedicated CCO）**均可**显著降低**虚假陈述风险（得益于审计与内部监控）。\n  - 高管合谋的企业级欺诈比流氓员工欺诈更难预测（内控缺陷企业更易发生流氓员工欺诈）。\n\n**实施成本与障碍（LO 95.b）**：（1）**成本-收益权衡**：100% 根除欺诈的成本超过收益（麦道夫案后执法力度增强）；（2）**欺诈风险溢价消失**：若部分投资者甘愿承担较高欺诈风险换取低费率或高回报，过强筛查会剥夺其收益机会；（3）**搭便车问题（free-rider problem）**：收集分析数据的成本**低于全体投资者总收益，但高于单一投资者收益**，其他人坐享其成不愿付费；（4）**卖空限制**：发现高欺诈风险标的却无法做空盈利，只能被动回避获得间接收益。\n\n**改善能力（LO 95.c）**：过去 SEC 仅公开最新一份且为难解析的编码格式；现已提供**标准化格式（standardized format）的当前及历史（current and historical）Form ADV**，极大提升投资者尽调效率。",
        keyPoints: [
          "Form ADV 强制年度/重大变更申报门槛：AUM 超过 **2500 万美元**（区分于 Dodd-Frank 的 1.5 亿美元对冲基金门槛）。",
          "会【增加】欺诈概率：代理客户、小投资者、关联经纪商、利益冲突、历史违规、ICA 注册（盗窃类）。",
          "不会显著预测欺诈：软美元安排、自任托管人、员工多数控股、管理对冲基金。",
          "搭便车问题：数据成本 < 全体投资者总收益，但 > 单一投资者收益。"
        ],
        figures: [
          { id: "gen_r95_form_adv", figNum: "图解 95.1", titleZh: "Form ADV 关键指标对盗窃与虚假陈述欺诈的预测方向", captionZh: "直观对照各披露变量对两类欺诈的实证影响，突出 ICA 1940 注册在盗窃（+）与虚假陈述（-）上的反直觉分化。", kind: "generated" }
        ]
      }
    ],
    equations: [],
    misconceptions: [
      {
        myth: "存在软美元安排（soft dollar）或公司自任托管人会显著提高实证欺诈概率。",
        reality: "尽管存在理论上的利益冲突，但实证研究并未发现软美元、自任托管人、员工控股或管理对冲基金具有显著的欺诈预测力。"
      },
      {
        myth: "在《1940 年投资公司法》（ICA）下注册或设立专职 CCO 能全面降低所有类型的欺诈。",
        reality: "二者仅能降低“虚假陈述”风险；设立专职 CCO 对盗窃无显著抑制效果，而 ICA 注册反而与“盗窃”正相关（客户脆弱）。"
      },
      {
        myth: "搭便车问题是指欺诈检测成本高于所有投资者合起来的总体收益。",
        reality: "搭便车问题指成本【低于】全体投资者总收益，却【高于】单个投资者个人收益，导致无人愿率先付费。"
      },
      {
        myth: "SEC 目前仍仅提供最新一份编码格式的 Form ADV 供投资者手工提取。",
        reality: "SEC 现已转向以标准化、用户友好的格式同时披露**当前与历史** Form ADV 文件。"
      }
    ],
    terms: [
      { zh: "Form ADV", en: "SEC Form ADV", def: "美国管理资产超 2500 万美元的投资顾问须定期申报的注册与利益冲突/违规披露文件。" },
      { zh: "软美元安排", en: "Soft Dollar Arrangements", def: "顾问将客户交易交给收费更高的经纪商以换取研究等服务利益的安排；实证不预测欺诈。" },
      { zh: "盗窃 vs 虚假陈述", en: "Theft vs Misrepresentation", def: "投资欺诈的两大类型：前者为庞氏骗局与资金侵占，后者为夸大或隐瞒关键信息。" },
      { zh: "搭便车问题", en: "Free-Rider Problem", def: "尽调成本低于群体总收益却高于单个投资者收益，导致其他未付费者共享成果的激励失灵。" },
      { zh: "专职首席合规官", en: "Dedicated CCO", def: "不兼任其他职务的独立合规负责人，有助于降低虚假陈述风险。" },
      { zh: "ICA 1940", en: "Investment Company Act of 1940", def: "美国监管公募投资公司的核心法案，注册虽压低虚假陈述但反直觉地关联较高盗窃风险。" }
    ]
  }
);
