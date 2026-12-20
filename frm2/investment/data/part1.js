window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 85 ====================
  {
    id: 85,
    part: 1,
    partName: "因子理论、异象与组合构建",
    titleZh: "R85 因子理论",
    titleEn: "Factor Theory",
    los: [
      { id: "LO 85.a", textZh: "描述影响资产价格的因子，并解释因子风险溢价理论。", textEn: "Describe factors that impact asset prices and explain the theory of factor risk premiums." },
      { id: "LO 85.b", textZh: "讨论资本资产定价模型（CAPM）及其假设，并解释 CAPM 如何刻画因子风险。", textEn: "Discuss the capital asset pricing model (CAPM) including its assumptions and explain how factor risk is addressed in the CAPM." },
      { id: "LO 85.c", textZh: "解释使用 CAPM 给资产估值的含义（均衡与最优持有、因子风险敞口、分散化收益）及 CAPM 的局限。", textEn: "Explain the implications of using the CAPM to value assets, including equilibrium and optimal holdings, exposure to factor risk, its treatment of diversification benefits, and shortcomings of the CAPM." },
      { id: "LO 85.d", textZh: "描述多因子模型，并对比多因子模型与 CAPM 的异同。", textEn: "Describe multifactor models and compare and contrast multifactor models to the CAPM." },
      { id: "LO 85.e", textZh: "解释随机折现因子（SDF/定价核）的构建方式并将其应用于资产估值。", textEn: "Explain how stochastic discount factors are created and apply them in the valuation of assets." },
      { id: "LO 85.f", textZh: "描述有效市场理论，并解释市场为何可能出现无效。", textEn: "Describe efficient market theory and explain how markets can be inefficient." }
    ],
    bigIdea: "获得风险溢价补偿的并不是资产本身，而是资产背后所承载的底层因子风险敞口（\"坏时期\"的损失暴露）。本章从因子理论三大基本原则出发，剖析单因子 CAPM 的六大启示与七大现实局限，引入更具一般性的多因子模型与随机折现因子（SDF/定价核），最后借助套利定价理论（APT）、Grossman-Stiglitz 近有效市场悖论与有效市场假说（EMH）解释理性与行为视角下的市场异象。",
    mindMapNodes: [
      { title: "因子理论三大原则", items: ["重要的是因子，而非单个资产", "资产是因子风险的捆绑包", "投资者拥有各异的最优因子敞口", "风险溢价补偿“坏时期”损失"] },
      { title: "CAPM 六大启示", items: ["持有因子组合（市场），非个股", "沿 CAL 配置最优风险敞口", "平均投资者满仓市场组合", "系统性风险必得补偿；\\(\\beta\\) 衡量风险", "坏时期赚钱的资产溢价低"] },
      { title: "多因子与定价核 (SDF)", items: ["APT：宏观与公共因子线性定价", "SDF \\(m\\)：衡量“坏时期”边际效用", "\\(P_i = E[m \\times \\text{payoff}_i]\\)", "允许非线性关系与多维坏时期"] },
      { title: "有效市场与非理性", items: ["Grossman-Stiglitz 信息无成本悖论", "EMH：投机交易昂贵，主动难赢市场", "理性解释：坏时期高风险高回报", "行为解释：反应过度/不足 + 资本壁垒"] }
    ],
    causalChain: [
      { step: "拆解资产为因子捆绑包", detail: "公司债、私募股权与对冲基金并非因子本身，而是权益、利率、波动率、违约等多种底层因子的组合。" },
      { step: "识别坏时期边际效用冲击", detail: "在低增长、高通胀或危机中亏损的资产拥有高 \\(\\beta\\) 与高风险溢价；逆势盈利的避险资产估值高、预期收益低。" },
      { step: "由单因子 CAPM 升级为多因子 SDF", detail: "放松均值-方差、无摩擦、单期与同质预期假设后，利用多因子定价核 \\(m\\) 刻画多维“坏时期”与非线性收益。" },
      { step: "评估市场有效性与主动机会", detail: "在非流动、信息不畅或存在结构/监管壁垒的市场中，主动管理人与套利者无法完全消除偏差，形成可持续机会。" }
    ],
    sections: [
      {
        num: "85.1",
        titleZh: "因子风险溢价、CAPM 六大启示与七大局限",
        titleEn: "Factor Risk Premiums, CAPM Lessons & Shortcomings",
        summary: "在因子投资框架中，资产可被视为**因子风险（factor risks）的捆绑包**。底层因子分为两类：可交易投资因子（如市场、利率、价值/成长、低波动、动量等风格因子）与基本面宏观因子（如通胀、经济增长）。\n\n**因子理论三大核心原则（LO 85.a）**：\n1. **重要的是因子，而非资产本身（Factors are important, not assets）**：投资者须穿透资产表面，识别底层因子风险敞口。\n2. **资产是因子的集合（Assets represent bundles of factors）**：股票和政府债可近似视为因子本身，但公司债、私募股权与对冲基金包含多种因子（权益、利率、波动率、违约风险）。\n3. **投资者有不同的最优风险敞口（Investors have differing optimal risk exposures）**：不同投资者对波动率、经济增长等“坏时期（bad times）”的承受能力不同，并在正常时期要求对应的风险溢价作为补偿。\n\n**CAPM 与六大核心启示（LO 85.b, 85.c）**：CAPM 认为唯一的系统性因子是市场组合，资产风险不由自身波动率衡量，而由其与市场组合的协方差即 **\\(\\beta\\)** 衡量：\n- **启示 1：持有因子而非单个资产**。分散化可消除特质风险（idiosyncratic risk），提升夏普比率，最终收敛到均值-方差有效（MVE）市场组合（见图 85.1 的资本配置线 CAL）。均衡时供需相等，市场风险溢价不会因套利而消失。\n- **启示 2：投资者拥有各自最优的因子风险敞口**。所有人持有同一风险组合 MVE，仅按风险厌恶调整与无风险资产的配比（沿 CAL 移动）。\n- **启示 3：平均投资者满仓市场组合**。具备平均风险厌恶的投资者 100% 持有 MVE 市场组合（极端无限风险厌恶者例外，仅持有无风险资产）。\n- **启示 4：承担因子风险必须获得补偿**。均衡时 CAL 演变为资本市场线（CML），市场风险溢价与平均风险厌恶系数 \\(\\bar{\\gamma}\\) 及市场方差 \\(\\sigma_M^2\\) 成正比。\n- **启示 5：风险由 \\(\\beta\\) 敞口衡量**。证券市场线（SML）由 \\(\\beta_i = \\text{cov}(R_i, R_M)/\\text{var}(R_M)\\) 决定，\\(\\beta\\) 越高代表分散化价值越低、要求回报越高。\n- **启示 6：有价值的资产风险溢价低**。在坏时期（市场下跌）仍能提供正回报的资产（如黄金、国债）极受青睐，价格被推高，预期收益率较低甚至为负。\n\n**CAPM 七大现实局限（LO 85.c）**：（1）假设仅有金融财富（忽略人力资本、负债与通胀）；（2）均值-方差效用对称对待风险（现实中投资者厌恶下行损失）；（3）单期投资视界（忽略长期多期再平衡）；（4）同质预期（现实存在异质预期）；（5）无摩擦市场（无税负、无交易成本、无卖空限制；现实中限制会导致价格只反映乐观者预期）；（6）所有投资者都是价格接受者（机构大额交易会影响价格）；（7）信息免费且人人可得（现实中信息本身即昂贵且稀缺的因子）。",
        keyPoints: [
          "必考辨析：对冲基金、私募股权与公司债不是单一因子，而是多个底层因子的捆绑包。",
          "唯一不持有 MVE 市场组合的 CAPM 投资者例外是：无限风险厌恶者（100% 持有无风险资产）。",
          "在“坏时期”预期收益（payoff）越高的资产，越有价值，价格越高，因此其预期回报率（expected return）越低。",
          "CAPM 假设市场无税负、无交易成本，而不是“存在统一的税负和交易成本”。"
        ],
        analogy: "Andrew Ang 的经典比喻：因子之于资产，犹如营养素之于食物。健康饮食关心的是蛋白质、维生素等营养素（因子），而非具体菜名（资产）；不同人群（投资者）营养需求不同，所以最优风险因子配置也各不相同。",
        figures: [
          {
            id: "fig_85_1",
            figNum: "图 85.1",
            titleZh: "资本配置线（CAL）与均值-方差有效前沿",
            captionZh: "无风险资产与风险资产有效前沿相切于均值-方差有效（MVE）市场组合（最大夏普比率点）；所有投资者均持有同一 MVE 组合，仅按自身风险厌恶沿 CAL 调整无风险资产配比。",
            kind: "original"
          }
        ]
      },
      {
        num: "85.2",
        titleZh: "多因子模型、随机折现因子（SDF）与有效市场理论",
        titleEn: "Multifactor Models, Pricing Kernels & Efficient Market Theory",
        summary: "**多因子模型与 CAPM 对比（LO 85.d）**：CAPM 是单因子模型，将“坏时期”狭隘定义为市场组合下跌；而**多因子模型**（如早期套利定价理论 APT）纳入低经济增长、低 GDP、低消费、高通胀等更多宏观/共同因子。多因子模型同样保有六大核心启示：（1）分散化有益（由可交易因子消除特质风险）；（2）投资者拥有最优因子敞口；（3）平均投资者持有市场组合；（4）每个因子风险均需风险溢价补偿（基于无套利或均衡）；（5）风险由多个因子 \\(\\beta\\) 衡量；（6）坏时期正收益的资产溢价低。\n\n**定价核 / 随机折现因子（SDF, LO 85.e）**：多因子模型用单一随机变量 \\(m\\) 作为“坏时期综合指数”，称为**定价核（pricing kernel）**或**随机折现因子（stochastic discount factor, SDF）**。它将多维宏观因子 \\(f_1, f_2, \\dots, f_k\\) 压缩为“多赚 1 美元的边际效用（marginal utility）”：失业、低 GDP 或消费下滑时，额外 1 美元极其宝贵，\\(m\\) 取值很高。CAPM 只是 \\(m = a + b R_m\\) 线性特例，而一般定价核允许**非线性关系**。\n\n在传统折现模型中，资产价格等于期望现金流按 CAPM 折现率折现；而在 SDF 框架下，资产价格为 \\(P_i = E[m \\times \\text{payoff}_i]\\)。两边同除以 \\(P_i\\) 得 \\(1 = E[m(1+R_i)]\\)；对恒定收益的无风险资产得 \\(\\frac{1}{1+R_F} = E[m]\\)。风险溢价可写为 \\(E(R_i) - R_F = \\beta_{i,m} \\times \\lambda_m\\)，其中“坏时期风险价格”为负值 \\(\\lambda_m = -\\frac{\\text{var}(m)}{E(m)}\\)，刻画逆因子风险特征（与 \\(m\\) 正相关的资产在坏时期赚钱，溢价为负）。\n\n**有效市场理论与非理性解释（LO 85.f）**：\n- **APT** 是最早的有效市场理论之一，认为主动管理人与套利者会推动预期收益回归均衡，唯有无法套利消除的系统性因子获得溢价。\n- **Grossman & Stiglitz (1980)** 指出“近有效市场（near-efficient market）”与**信息无成本循环悖论**：若信息免费且价格已反映全部信息，则无人愿意搜集信息；但若无人搜集信息，信息便无法进入价格。因此现实中主动管理人通过寻找非流动市场的定价偏差赚钱，并在这一过程中使市场接近有效。\n- **有效市场假说（EMH）**：投机交易成本高昂，主动管理人平均难以战胜市场，普通投资者持有市场组合节省交易成本反而胜出。改进后的 EMH 引入不完美信息、交易/融资/代理成本及行为偏差，提供两类解释：**理性解释**认为坏时期亏损须由高回报补偿（对做空者而言下跌反而是好时期）；**行为解释**认为投资者对新闻的过度反应或反应不足产生超额收益，且因**结构性壁垒**（资金无法自由进入）和**监管壁垒**（如最低信用评级限制），套利难以立即消除偏差。",
        keyPoints: [
          "定价核（SDF）本质上衡量边际效用：经济越差、额外 1 美元越珍贵，\\(m\\) 越大。",
          "SDF 定价克服了 CAPM 强制线性假设的局限，允许对“坏时期”进行非线性定价。",
          "EMH 认为投机交易是有成本的（costly），主动管理人平均无法跑赢市场；行为偏差持续存在的原因在于结构性与监管资本壁垒。",
          "Grossman-Stiglitz 悖论：近有效市场中，主动管理人赚取超额收益是其承担信息收集成本的合理回报。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "资本市场线（CML）市场风险溢价",
        latex: "E(R_M) - R_F = \\bar{\\gamma} \\times \\sigma_M^2",
        meaning: "均衡市场风险溢价等于平均投资者风险厌恶系数 \\(\\bar{\\gamma}\\) 乘以市场组合方差 \\(\\sigma_M^2\\)。"
      },
      {
        name: "证券市场线（SML）与贝塔定义",
        latex: "E(R_i) - R_F = \\frac{\\text{cov}(R_i, R_M)}{\\text{var}(R_M)} [E(R_M) - R_F] = \\beta_i [E(R_M) - R_F]",
        meaning: "资产期望超额收益由其与市场的协方差敏感度 \\(\\beta_i\\) 与市场风险溢价共同决定。"
      },
      {
        name: "单因子与多因子随机折现因子（SDF）",
        latex: "m = a + b_1 f_1 + b_2 f_2 + \\dots + b_k f_k",
        meaning: "SDF 将 \\(k\\) 个代表不同“坏时期”的因子综合为单一随机变量 \\(m\\)；CAPM 为 \\(m = a + b R_m\\) 线性特例。"
      },
      {
        name: "SDF 资产定价与无风险利率关系",
        latex: "P_i = E[m \\times \\text{payoff}_i], \\quad 1 = E[m(1 + R_i)], \\quad \\frac{1}{1 + R_F} = E[m]",
        meaning: "资产当前价格等于未来收益与随机折现因子乘积的期望；无风险资产回报仅取决于 \\(E[m]\\)。"
      },
      {
        name: "SDF 风险溢价与坏时期风险价格",
        latex: "E(R_i) - R_F = \\beta_{i,m} \\times \\lambda_m, \\quad \\lambda_m = -\\frac{\\text{var}(m)}{E(m)}",
        meaning: "其中 \\(\\beta_{i,m} = \\text{cov}(R_i, m)/\\text{var}(m)\\)；负号表明坏时期收益高的资产风险溢价较低。"
      }
    ],
    misconceptions: [
      {
        myth: "所有投资工具（如对冲基金、公司债）本身都可以直接被视作风险因子。",
        reality: "对冲基金、私募股权和公司债是多种风险因子的捆绑包（权益、利率、波动率、违约等），并非单一底层因子。"
      },
      {
        myth: "资产在经济衰退或高通胀等“坏时期”预期收益越高，其要求回报率（预期收益率）也越高。",
        reality: "恰好相反。坏时期能赚钱的资产具备极高避险价值，投资者争相买入推高其现价，从而压低未来预期回报率。"
      },
      {
        myth: "CAPM 假设市场存在统一税负与统一交易成本。",
        reality: "CAPM 假设市场完全无摩擦（即零税负、零交易成本、无卖空限制），并非“统一税负”。"
      },
      {
        myth: "EMH 的行为解释认为，坏时期亏损须由高回报来补偿。",
        reality: "“坏时期亏损获高回报补偿”属于理性解释；行为解释强调市场参与者对新闻的反应过度或反应不足导致定价偏差。"
      }
    ],
    terms: [
      { zh: "因子风险溢价", en: "Factor Risk Premium", def: "投资者因承担底层因子在“坏时期”损失风险而要求的额外期望回报补偿。" },
      { zh: "资本配置线", en: "Capital Allocation Line (CAL)", def: "无风险资产与风险资产组合（均衡时为 MVE 市场组合）构成的所有风险-收益组合连线。" },
      { zh: "随机折现因子 / 定价核", en: "Stochastic Discount Factor (SDF) / Pricing Kernel", def: "刻画多维“坏时期”边际效用的随机变量 \\(m\\)，用于对资产未来收益进行跨期折现定价。" },
      { zh: "套利定价理论", en: "Arbitrage Pricing Theory (APT)", def: "最早的多因子模型之一，将预期收益表示为多个公共系统性风险因子敞口的线性函数。" },
      { zh: "有效市场假说", en: "Efficient Market Hypothesis (EMH)", def: "认为投机交易昂贵且价格充分反映信息，主动管理人平均难以战胜市场组合的理论。" },
      { zh: "结构性壁垒", en: "Structural Barriers", def: "阻止理性套利资金自由进入以修正行为偏差定价错误的市场或监管障碍。" }
    ]
  },

  // ==================== READING 86 ====================
  {
    id: 86,
    part: 1,
    partName: "因子理论、异象与组合构建",
    titleZh: "R86 宏观与风格因子",
    titleEn: "Factors",
    los: [
      { id: "LO 86.a", textZh: "描述价值投资的过程，并解释价值溢价可能存在的原因。", textEn: "Describe the process of value investing and explain why a value premium may exist." },
      { id: "LO 86.b", textZh: "解释经济增长、通胀和波动率等不同宏观经济风险因子如何影响资产收益与风险溢价。", textEn: "Explain how different macroeconomic risk factors, including economic growth, inflation, and volatility, affect asset returns and risk premiums." },
      { id: "LO 86.c", textZh: "评估缓解组合波动率风险的方法，并描述管理波动率风险时的挑战。", textEn: "Assess methods of mitigating volatility risk in a portfolio and describe challenges that arise when managing volatility risk." },
      { id: "LO 86.d", textZh: "以 Fama-French 模型为例，解释动态风险因子如何在多因子收益模型中使用。", textEn: "Explain how dynamic risk factors can be used in a multifactor model of asset returns, using the Fama-French model as an example." },
      { id: "LO 86.e", textZh: "对比价值投资与动量投资策略及其收益和风险特征。", textEn: "Compare value and momentum investment strategies, including their return and risk profiles." }
    ],
    bigIdea: "真正冲击资产价格的不是宏观因子的“绝对水平”，而是其“未预期变化（shock）”。本章解析三大核心宏观因子（经济增长、通胀、波动率），并揭示如何用可交易的动态风格因子（Fama-French 三因子 MKT/SMB/HML 与动量因子 WML/UMD）构建组合。务必牢记：规模溢价（SMB）在论文发表后已基本消失，而价值（负反馈稳定）与动量（正反馈易崩盘）不仅长期共存，还各自具有鲜明的理性与行为解释。",
    mindMapNodes: [
      { title: "三大核心宏观因子", items: ["经济增长：股票顺周期，国债逆周期", "通胀：高通胀同时打击股债收益", "波动率 (VIX)：与股市负相关 (-0.39)", "冲击 (Shock) 而非水平主导定价"] },
      { title: "波动率管理与溢价", items: ["方法 1：配置低波动资产（债券）", "方法 2：买入虚值看跌期权保护", "波动率具有负溢价（卖出相当于卖保险）", "美林指数含危机偏度达 -8.26"] },
      { title: "Fama-French 与动态因子", items: ["MKT：市场因子（均值 \\(\\beta = 1\\)）", "SMB：小盘减大盘（已弱化/消失）", "HML：高 B/M 减低 B/M（价值）", "WML/UMD：赢家减输家（动量）"] },
      { title: "价值 vs 动量策略", items: ["价值：负反馈、内在稳定价格", "动量：正反馈、加剧波动、易崩盘", "价值与动量相关性仅约 -0.16", "1965 年起动量收益远超价值与规模"] }
    ],
    causalChain: [
      { step: "宏观未预期冲击重塑折现率与现金流", detail: "通胀意外上升或增长意外放缓导致股债估值承压；波动率飙升经由杠杆效应与折现率上升双路径打压股价。" },
      { step: "将不可交易宏观风险转为动态因子", detail: "除波动率外多数宏观因子难直接交易，Fama-French 通过做多/做空因子模拟组合（SMB、HML）实现可投资配置。" },
      { step: "区分理性风险补偿与行为偏差", detail: "价值溢价既来自固定资产高且不对称的调整成本，也来自过度外推与损失厌恶/心理账户；动量则源于延迟过度反应或反应不足。" },
      { step: "警惕尾部崩盘与政策打断", detail: "做空波动率与动量策略在常态下回报丰厚，但在政策救市（如 2008 银行救助）或极端危机中面临毁灭性亏损。" }
    ],
    sections: [
      {
        num: "86.1",
        titleZh: "价值投资定义与宏观经济风险因子",
        titleEn: "Value Investing & Macroeconomic Factors",
        summary: "**价值投资与账面市值比（LO 86.a）**：每股账面价值（book value per share）等于总资产减去总负债后除以总股本。**价值股（value stocks）**拥有**高账面市值比（high B/M ratio）**，**成长股（growth stocks）**拥有**低账面市值比（low B/M ratio）**。做多价值股同时做空成长股的策略称为价值-成长策略（1965 年投入 1 美元至 2012 年值超 6 美元，2006-2007 年峰值近 8 美元，但 1990 年代末科技泡沫、2007-2009 金融危机及 2011 年均遭遇回撤）。\n\n**宏观经济因子（LO 86.b）**：决定资产价格变动的是宏观因子的**冲击（shock，即未预期变化）**，而非其当前水平。三大核心宏观因子如下：\n1. **经济增长（Economic Growth）**：如图 86.1（1952-2011）所示，衰退期政府债（12.3%）与投资级公司债（12.6%）显著跑赢股票（大盘 5.6%、小盘 7.8%）；扩张期小盘股（16.8%）与大盘股（12.4%）领先。**高收益债（junk bonds）**对经济周期反应最钝感（衰退 7.4% vs 扩张 7.7%）。波动率在衰退期均大幅攀升（大盘股 23.7% vs 14.0%；国债 15.5% vs 9.3%）。\n2. **通货膨胀（Inflation）**：高通胀对股票和债券价格及回报通常均为**负面冲击**，且波动率更高。债券为固定票息证券，通胀直接侵蚀实际收益（低通胀期各类债券回报比高通胀期高出约 3%）。股票虽代表实物资产所有权，但实证上高通胀期表现仍明显走弱（大盘 8.0% vs 14.7%）。\n3. **波动率（Volatility）**：VIX 指数与股票回报历史相关系数约 **\\(-0.39\\)**（1986-2011）。波动率升高打压股价有**两条传导路径**：（1）**杠杆效应（leverage effect）**——股价下跌而债务不变导致公司财务杠杆被动上升，股权风险与波动率进一步飙升；（2）**折现率路径（CAPM 支持）**——高波动率推升要求回报率（折现率），压低当前股价以换取更高的未来预期收益。\n\n**其他宏观因子**：**生产率冲击**（与股市相关性约 50%）；**DSGE 动态随机一般均衡模型**（Smets & Wouters 2007 含七大冲击：生产率、投资、偏好、通胀、货币政策、政府支出、劳动力供给）；**人口结构风险（OLG 世代交叠模型）**（婴儿潮退休抛售资产压低股价，人口老龄化推高风险厌恶与股权风险溢价，研究需采用跨国数据）；**政治/主权风险**（2007-2009 表明发达国家同样存在）。",
        keyPoints: [
          "驱动资产价格的是宏观因子的“未预期冲击（shock）”，而非绝对水平。",
          "衰退期表现最好的是政府债（12.3%）与投资级公司债（12.6%）；扩张与高消费期小盘股（25.0%）显著跑赢大盘股（17.1%）；高收益债在高低增长期收益率最接近。",
          "VIX 与股票收益相关性约 \\(-0.39\\)，与债券收益相关性约 \\(0.12\\)（仅弱正相关，危机时仍可能同步下跌）。",
          "高波动打压股价的双路径：杠杆效应 + 折现率上升。"
        ],
        figures: [
          {
            id: "fig_86_1",
            figNum: "图 86.1",
            titleZh: "不同经济周期、GDP、消费与通胀阶段各类资产收益率（1952-2011）",
            captionZh: "汇总大盘股、小盘股、国债、投资级与高收益公司债在全样本、NBER 衰退/扩张、高低 GDP、高低消费及高低通胀期下的平均年化回报。",
            kind: "original"
          }
        ]
      },
      {
        num: "86.2",
        titleZh: "波动率风险缓释、负溢价与 Fama-French 动态因子",
        titleEn: "Managing Volatility Risk & Dynamic Risk Factors",
        summary: "**管理波动率风险的两种基本方法（LO 86.c）**：（1）**配置低波动资产**（如债券），但极端危机（如 2007-2009）中股票与债券可能同步下跌，债券并非绝对避风港（债券与 VIX 变动相关系数仅 \\(0.12\\)）；货币套利交易等策略在高波动期表现同样惨淡。（2）**在衍生品市场购买波动率保护**（如买入虚值看跌期权 out-of-the-money puts），在波动率飙升时获得赔付。\n\n**波动率负溢价（Volatility Premium）**：多数资产做多享正溢价，但**波动率具有负溢价**。历史上实现波动率（realized volatility）平均比 VIX 隐含波动率低 **2% - 3%**，意味着期权平均偏贵。想要赚取波动率溢价必须**做空波动率（卖保护 / 卖虚值看跌期权）**，这就像卖汽车保险：常态下稳定收保费，但一旦发生 2008 年级灾变便惨遭巨亏。美林波动率互换指数在 2008 年 9-11 月暴跌近 70%，加入危机数据后负偏度从 **\\(-0.37\\)** 急剧恶化至 **\\(-8.26\\)**。\n\n**动态风险因子与 Fama-French 三因子模型（LO 86.d）**：宏观因子通常无法直接交易（波动率是例外），而“风格因子/投资因子/动态因子（Smart Beta）”则可直接通过指数或组合交易。Fama-French (1993) 三因子模型引入三个可交易因子（因子模拟组合 factor-mimicking portfolios）：**市场因子（MKT）**、**规模因子（SMB：小盘减大盘）**、**价值因子（HML：高 B/M 减低 B/M）**。与 CAPM 中平均股票 \\(\\beta = 1\\) 不同，Fama-French 模型中 SMB 和 HML 的 \\(\\beta\\) 均以 **0** 为中心，平均投资者不带风格偏向，仅赚取市场回报。模型假定 \\(\\beta\\) 恒定，但实证发现 \\(\\beta\\) 会随时间变化并在坏时期上升。",
        keyPoints: [
          "缓解波动率风险的两大工具：配置低波动资产（债券）或买入虚值看跌期权（Buy Puts）。",
          "波动率风险溢价为负：卖虚值看跌期权赚溢价，本质是承担极端的负偏度尾部风险（含危机偏度 \\(-8.26\\)）。",
          "Fama-French 三因子为 MKT、SMB、HML，不包含动量因子 WML/UMD（后者为 Carhart/Jegadeesh-Titman 扩展）。",
          "在 FF 模型中，价值股具有正 HML \\(\\beta\\)，成长股具有负 HML \\(\\beta\\)；平均股票 SMB/HML \\(\\beta\\) 均为 0。"
        ],
        analogy: "卖出波动率就像开汽车保险公司：平时风平浪静每月稳收保费（看起来像捡钱），但只要遇到一次特大地震或连环车祸（2008 金融海啸），赔付可能直接掏空多年利润甚至破产。",
        figures: []
      },
      {
        num: "86.3",
        titleZh: "规模效应消退、价值溢价与动量策略深度对比",
        titleEn: "Size Effect, Value Premium & Momentum Strategies",
        summary: "**规模效应（SMB）的消退**：Banz (1981) 与 Reinganum (1981) 发现小盘股调整 \\(\\beta\\) 后跑赢大盘，但自 1980 年代初论文发表后规模溢价几乎消失。两大解释：（1）**数据挖掘（Data mining，Fischer Black 1993）**：仅在样本内成立，样本外无法复现；（2）**投资者行为（Investor actions）**：理性资金迅速抬高小盘股价格直至消除异象（符合 EMH）。（小盘股仍因低流动性呈现微弱规模效应，且价值与动量效应在小盘股中更强。）\n\n**价值溢价的理性与行为解释（LO 86.e）**：与消失的规模效应不同，价值溢价已延续 50 余年（可推广至债市骑乘收益率曲线、商品展期收益 roll return、外汇高息套利 carry）。\n- **理性理论**：价值企业多持有难以重新部署的固定资产（\"老派重资产\"），具备**高且不对称的调整成本（high and asymmetric adjustment costs）**；在劳动收入风险、投资增长放缓、长期消费风险或房地产风险等坏时期，价值股 \\(\\beta\\) 飙升，故需更高风险溢价补偿。\n- **行为理论**：（1）**过度外推与过度反应（overextrapolation & overreaction）**：误将成长股过去的高增速外推至未来而推高股价；（2）**损失厌恶与心理账户（loss aversion & mental accounting，Barberis & Huang 2001）**：投资者逐笔看待盈亏而非组合整体，对近期亏损的价值股索要更高补偿。注：行为解释下价值股并非“更危险”，只是“更便宜”。\n\n**动量策略（Momentum / WML / UMD）**：由 Jegadeesh & Titman (1993) 提出，做多过去（如 6 个月）赢家、做空过去输家，广泛存在于股市、债市、商品、外汇与房地产。**累计收益远超规模与价值策略**（见图 86.2：1965 年投入 1 美元峰值超 60 美元，2007-2009 暴跌至 30 美元以下）。尽管 HML 与 WML **相关系数仅约 \\(-0.16\\)**（并非完全反向），但二者反馈机制截然相反：\n- **价值是负反馈策略**：跌多后被低估吸引买入，内在**稳定资产价格**。\n- **动量是正反馈策略**：涨多后追涨杀跌，内在**破坏资产价格稳定**，且极易发生**动量崩盘（momentum crashes）**（历史上共 11 次：1930s 大萧条 7 次、2007-2009 危机 3 次、2001 年 1 次）。危机中政府救市为大跌金融股托底，导致做空输家的动量策略遭遇剧烈反杀。\n\n**动量的行为解释**：（1）对利好消息的**延迟过度反应**（过度自信）；（2）对利好消息的**反应不足**（\"新闻观察者\"忽略历史价格信号，技术交易者忽略基本面）。",
        keyPoints: [
          "规模效应（SMB）在研究发表后消失，主因是数据挖掘或理性套利资金消灭异常。",
          "价值策略是负反馈（稳定价格）；动量策略是正反馈（破坏价格稳定，易受央行/政府救市触发崩盘）。",
          "动量收益远大于价值与规模（数量级差异），但 HML 与 WML 的相关系数仅为 \\(-0.16\\)。",
          "跨资产类别的“类价值”策略：债券骑乘收益率曲线、商品展期收益（roll return）、外汇息差套利（carry）。"
        ],
        figures: [
          {
            id: "fig_86_2",
            figNum: "图 86.2",
            titleZh: "SMB、HML 与 WML 因子策略累计收益对比（1965 年 1 美元起）",
            captionZh: "动量（WML）累计收益远超价值（HML）与规模（SMB），但 2007-2009 金融危机期间发生逾 50% 的剧烈崩盘；SMB 自 1980 年代初见顶后长期横盘。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "每股账面价值与账面市值比（B/M）",
        latex: "\\text{Book Value per Share} = \\frac{\\text{Total Assets} - \\text{Total Liabilities}}{\\text{Shares Outstanding}}, \\quad \\text{B/M} = \\frac{\\text{Book Value}}{\\text{Market Price}}",
        meaning: "高 B/M 对应价值股，低 B/M 对应成长股。"
      },
      {
        name: "Fama-French 三因子模型",
        latex: "E(R_i) = R_F + \\beta_{i,\\text{MKT}} E(R_M - R_F) + \\beta_{i,\\text{SMB}} E(\\text{SMB}) + \\beta_{i,\\text{HML}} E(\\text{HML})",
        meaning: "引入市场（MKT）、规模（SMB）与价值（HML）三个可交易动态因子；SMB 与 HML 的平均 \\(\\beta\\) 均为 0。"
      },
      {
        name: "Carhart 四因子模型（加入动量因子）",
        latex: "E(R_i) = R_F + \\beta_{i,\\text{MKT}} E(R_M - R_F) + \\beta_{i,\\text{SMB}} E(\\text{SMB}) + \\beta_{i,\\text{HML}} E(\\text{HML}) + \\beta_{i,\\text{WML}} E(\\text{WML})",
        meaning: "WML（Winners Minus Losers，亦称 UMD）捕捉过去赢家相对输家的趋势延续溢价。"
      },
      {
        name: "波动率与期望市场风险溢价",
        latex: "E(R_M) - R_F = \\bar{\\gamma} \\times \\sigma_M^2",
        meaning: "理论系数 \\(\\bar{\\gamma} > 0\\)，但实证研究估计结果不一（可能为正、负或零）。"
      }
    ],
    misconceptions: [
      {
        myth: "高通胀水平本身直接压低股票与债券价格。",
        reality: "真正冲击资产价格的是因子的“未预期变化（shock）”，而不是已经被市场定价的当前水平。"
      },
      {
        myth: "动量策略（WML）是反价值策略，因此 HML 与 WML 的相关系数接近 \\(-1\\)。",
        reality: "二者反馈属性相反（价值稳定、动量破坏稳定），但历史相关系数仅约 \\(-0.16\\)，并非完全负相关。"
      },
      {
        myth: "Fama-French 三因子模型包括市场、规模和动量因子。",
        reality: "FF 三因子为 MKT、SMB、HML；不包含动量因子 WML/UMD。"
      },
      {
        myth: "动量因子仅在股票市场存在，不见于债券、商品或房地产。",
        reality: "动量溢价广泛存在于固定收益、国际股票、大宗商品、房地产及特定行业板块。"
      }
    ],
    terms: [
      { zh: "账面市值比", en: "Book-to-Market Ratio (B/M)", def: "公司每股账面价值与股价之比；高 B/M 为价值股，低 B/M 为成长股。" },
      { zh: "杠杆效应", en: "Leverage Effect", def: "股价下跌导致负债/权益比被动上升，从而推高公司股票风险与波动率的负相关机制。" },
      { zh: "波动率负溢价", en: "Negative Volatility Premium", def: "隐含波动率平均高于实现波动率 2%-3%，需卖出保护方可获取，但伴随严重负偏度尾险。" },
      { zh: "因子模拟组合", en: "Factor-Mimicking Portfolio", def: "通过多空可交易证券构造、用于捕捉特定风格因子（如 SMB、HML）溢价的组合。" },
      { zh: "过度外推", en: "Overextrapolation", def: "投资者盲目假设公司过去的高增长率会在未来无限期延续的行为偏差。" },
      { zh: "动量崩盘", en: "Momentum Crash", def: "市场剧烈反转（常由政府救市托底引发）时，做空前期输家的动量策略遭遇的巨额亏损。" }
    ]
  },

  // ==================== READING 87 ====================
  {
    id: 87,
    part: 1,
    partName: "因子理论、异象与组合构建",
    titleZh: "R87 Alpha 与低风险异象",
    titleEn: "Alpha (and the Low-Risk Anomaly)",
    los: [
      { id: "LO 87.a", textZh: "描述并评估资产回报的低风险异象。", textEn: "Describe and evaluate the low-risk anomaly of asset returns." },
      { id: "LO 87.b", textZh: "定义并计算 Alpha、跟踪误差、信息比率和夏普比率。", textEn: "Define and calculate alpha, tracking error, the information ratio, and the Sharpe ratio." },
      { id: "LO 87.c", textZh: "解释基准选择对 Alpha 的影响，并描述衡量 Alpha 的有效基准特征。", textEn: "Explain the impact of benchmark choice on alpha and describe characteristics of an effective benchmark to measure alpha." },
      { id: "LO 87.d", textZh: "描述 Grinold 主动管理基本定律（含假设与局限），并用其计算最大可达信息比率。", textEn: "Describe Grinold's fundamental law of active management, including its assumptions and limitations, and calculate the maximum attainable information ratio using this law." },
      { id: "LO 87.e", textZh: "应用因子回归构建多因子基准，衡量组合对因子的敏感度及相对该基准的 Alpha。", textEn: "Apply a factor regression to construct a benchmark with multiple factors, measure a portfolio's sensitivity to those factors, and measure alpha against that benchmark." },
      { id: "LO 87.f", textZh: "解释如何使用风格分析处理随时间变化的因子敞口。", textEn: "Explain how to use style analysis to handle time-varying factor exposures." },
      { id: "LO 87.g", textZh: "描述衡量非线性策略 Alpha 时出现的问题。", textEn: "Describe issues that arise when measuring alphas for nonlinear strategies." },
      { id: "LO 87.h", textZh: "比较波动率异象与贝塔异象并分析两者的实证证据。", textEn: "Compare the volatility anomaly and the beta anomaly and analyze evidence of each anomaly." },
      { id: "LO 87.i", textZh: "描述风险异象的潜在解释。", textEn: "Describe potential explanations for the risk anomaly." }
    ],
    bigIdea: "Alpha 并非神秘的投资天赋，而只是“超过所选基准的平均收益”。一旦基准选错（如未按 \\(\\beta\\) 进行风险调整、或包含不可交易的因子），算出的 Alpha 就会被严重扭曲。本章串联低风险异象（波动率异象与贝塔异象）、Grinold 主动管理基本定律（预测质量 IC 与独立押注广度 BR 的权衡）、多因子回归与时变风格分析，并提醒非线性策略在线性回归下会产生“虚假正 Alpha”。",
    mindMapNodes: [
      { title: "核心绩效与基准四特征", items: ["\\(\\alpha\\) = 平均超额收益；TE = 超额收益标准差", "\\(IR = \\alpha / TE\\)；夏普用无风险利率", "有效基准：定义清晰、可交易", "可复制、经风险调整"] },
      { title: "Grinold 基本定律", items: ["\\(IR \\approx IC \\times \\sqrt{BR}\\)", "精玩（高 IC） vs 多玩（高 BR）", "假设：预测彼此独立、忽略下行风险", "实务：规模 AUM 膨胀会稀释 IC"] },
      { title: "因子回归与风格分析", items: ["多因子可提升调整后 \\(R^2\\) 与 t 统计量", "FF 缺陷：SMB/HML 不可直接交易", "风格分析：用可交易 ETF + 时变权重", "约束：\\(\\sum \\beta_i = 1\\) 且逐月重回归"] },
      { title: "低风险异象与非线性陷阱", items: ["波动率异象：高波动收益和夏普更低", "贝塔异象：高 \\(\\beta\\) 夏普更低（非收益低）", "原因：杠杆限制、卖空/TE 约束、偏好、分歧", "非线性策略（期权/套利）致虚假正 Alpha"] }
    ],
    causalChain: [
      { step: "选择恰当的可交易风险调整基准", detail: "对 \\(\\beta = 0.73\\) 的基金误用 \\(\\beta = 1\\) 的标普 500 会把 \\(\\alpha\\) 从 3.44% 压低至 1.50%，IR 从 0.5584 跌至 0.2435。" },
      { step: "回归分解 Beta 与 Alpha（含时变风格）", detail: "加入 SMB/HML/UMD 或采用可交易 ETF 风格分析，剥离风格敞口后的截距才是真正主动 Alpha。" },
      { step: "用 Grinold 定律权衡策略广度与技能", detail: "在给定目标 IR 下，择时（低 BR）要求极高 IC；选股（高 BR）仅需较低 IC 但须保持预测独立。" },
      { step: "警惕线性框架盲区与低风险异象", detail: "对冲基金的期权型负偏度收益会让线性回归误报正 Alpha；杠杆与机构约束则导致低风险资产长期具备更高夏普比率。" }
    ],
    sections: [
      {
        num: "87.1",
        titleZh: "低风险异象、核心指标、有效基准与 Grinold 定律",
        titleEn: "Low-Risk Anomaly, Alpha Metrics, Benchmarks & Grinold's Law",
        summary: "**低风险异象（LO 87.a）**：传统 CAPM 预测风险越高回报越高，但实证却发现低 \\(\\beta\\)、低波动率的公司长期获得更高回报（如 2011-2016 年最小波动率 ETF 累计回报 68.75% 高于标普 500 ETF 的 65.27%）。\n\n**Alpha、跟踪误差、信息比率与夏普比率（LO 87.b）**：超额收益（又称主动收益）为 \\(R_t^{\\text{ex}} = R_t - R_t^B\\)。**Alpha（\\(\\alpha\\)）**是 \\(T\\) 期平均超额收益；**跟踪误差（tracking error, \\(\\bar{\\sigma}\\)）**是超额收益的标准差，衡量偏离基准的自由度；**信息比率（IR）**为 \\(\\alpha / \\bar{\\sigma}\\)。若基准是无风险利率 \\(R_F\\)，风险调整收益用**夏普比率（Sharpe ratio）**衡量。\n\n**基准选择的影响与四大特征（LO 87.c）**：直接对标标普 500 默认 \\(\\beta = 1.0\\)。若基金真实 \\(\\beta = 0.73\\)、跟踪误差 6.16%，回归得到定制基准（27% 无风险 + 73% 标普 500）下 \\(\\alpha = 3.44\\%\\)、\\(IR = 0.5584\\)；若误用标普 500（\\(\\beta = 1\\)），\\(\\alpha\\) 会被低估至 1.50%，IR 跌至 0.2435。有效基准须满足四大标准：（1）**定义清晰（well-defined）**（独立指数提供商发布）；（2）**可交易（tradeable）**；（3）**可复制（replicable）**；（4）**经风险调整（adjusted for risk）**。\n\n**Grinold 主动管理基本定律（LO 87.d）**：\\(IR \\approx IC \\times \\sqrt{BR}\\)，其中 **IC（信息系数）**衡量预测值与实际值的相关性（预测技能），**BR（广度）**为独立投资赌注的次数。这一公式揭示了主动管理的核心权衡：**要么精玩（高 IC），要么多玩（高 BR）**。局限与假设：（1）忽略下行风险；（2）关键假设为**所有预测彼此独立**（挪威主权基金通过聘用大量完全独立的资产管理人来维持独立性）；（3）实务中管理规模（AUM）扩大往往会压低 IC（规模边际收益递减），因此部分公募基金在达到目标规模后封盘。",
        keyPoints: [
          "有效基准四标准：定义清晰、可交易、可复制、经风险调整（不可不顾风险敞口统一套用同一基准）。",
          "基准风险高于组合实际风险时，会系统性低估 Alpha 和 IR，可能导致错失优质基金。",
          "Grinold 定律：若目标 \\(IR = 0.50\\)，每年仅做 4 次择时需 \\(IC = 0.25\\)；若做 200 次独立选股仅需 \\(IC \\approx 0.035\\)。",
          "扩展基本定律（题库进阶）：加入衡量交易成本/约束效率的转移系数 TC，即 \\(IR = IC \\times \\sqrt{BR} \\times TC\\)。"
        ],
        analogy: "Grinold 定律好比赌局胜率：如果每年只押 4 次大小（择时），你必须几乎每次都准（高 IC）；如果每天押很多局彼此独立的微小优势（分散化选股，高 BR），只要每局胜率比抛硬币高一点点就能累积稳健正收益。",
        figures: []
      },
      {
        num: "87.2",
        titleZh: "多因子回归构建基准与伯克希尔实证案例",
        titleEn: "Factor Regression & Berkshire Hathaway Case",
        summary: "若投资 \\(\\beta = 1.3\\)，CAPM 期望收益可代数变形为 \\(E(R_i) = -0.3 R_F + 1.3 E(R_M)\\)，等同于借入 \\$0.30 无风险资金并做多 \\$1.30 市场组合；超过这一复制基准的部分即为 Alpha。\n\n教材用 **伯克希尔·哈撒韦（Berkshire Hathaway，1990.1 - 2012.5）** 进行三组渐进式回归：\n1. **CAPM 单因子回归（图 87.1）**：月度 \\(\\alpha = 0.72\\%\\)（\\(t = 2.02\\)，在 95% 置信水平显著，年化达 8.6%），\\(\\beta = 0.51\\)（隐含定制基准：49% 无风险资产 + 51% 市场），调整后 \\(R^2 = 0.14\\)。注：巴菲特 2010 年致股东信亦承认随资本规模突破 2200 亿美元，超额收益面临规模递减定律。\n2. **Fama-French 三因子回归（图 87.2）**：加入 SMB 与 HML（均为 1 美元多空组合）后，\\(\\alpha\\) 微降至 0.65%（\\(t = 1.96\\)），市场 \\(\\beta\\) 升至 0.67，SMB \\(\\beta = -0.50\\)（偏大盘股），HML \\(\\beta = 0.38\\)（偏价值股），**调整后 \\(R^2\\) 由 0.14 跃升至 0.27**。隐含定制基准：\\(R_B = 0.33(\\text{T-bills}) + 0.67(\\text{MKT}) - 0.5(\\text{Small}) + 0.5(\\text{Large}) + 0.38(\\text{Value}) - 0.38(\\text{Growth})\\)，权重之和仍为 1.0。\n3. **加入动量因子 UMD（图 87.3）**：UMD \\(\\beta = -0.04\\)（\\(t = -0.66\\)，不显著），调整后 \\(R^2\\) 维持 0.27，说明伯克希尔并无动量风格敞口。\n\n**多因子回归的核心挑战**：Fama-French 的 SMB 与 HML 指数是概念性构造，**无法直接交易复制**，因此会扭曲测算出的 Alpha。",
        keyPoints: [
          "多因子回归目的：提高调整后 \\(R^2\\)、提高系数显著性检验可靠性、寻找更贴合组合风格的基准。",
          "系数解读：SMB \\(\\beta < 0\\) 代表偏向大盘股；HML \\(\\beta > 0\\) 代表偏向价值股；HML \\(\\beta < 0\\) 代表偏向成长股。",
          "复制组合构建（高频计算）：100 万美元组合若 SMB \\(\\beta = -0.63\\)，对应做空 63 万小盘、做多 63 万大盘；HML \\(\\beta = +0.36\\)，对应做多 36 万价值、做空 36 万成长；剩余无风险权重为 \\(1 - \\beta_{\\text{MKT}}\\)。"
        ],
        figures: [
          { id: "fig_87_1", figNum: "图 87.1", titleZh: "伯克希尔超额收益 CAPM 单因子回归（1990-2012）", captionZh: "月度 Alpha 为 0.72%（t = 2.02，显著），Beta 为 0.51，调整后 \\(R^2\\) 仅为 0.14。", kind: "original" },
          { id: "fig_87_2", figNum: "图 87.2", titleZh: "伯克希尔 Fama-French 三因子回归结果", captionZh: "SMB Beta = -0.50（显著偏大盘），HML Beta = 0.38（显著偏价值），调整后 \\(R^2\\) 升至 0.27。", kind: "original" },
          { id: "fig_87_3", figNum: "图 87.3", titleZh: "加入动量因子（UMD）后的四因子回归结果", captionZh: "UMD Beta = -0.04（t = -0.66，不显著），表明伯克希尔未暴露于动量风格。", kind: "original" }
        ]
      },
      {
        num: "87.3",
        titleZh: "时变风格分析、非线性 Alpha 陷阱与风险异象解释",
        titleEn: "Style Analysis, Nonlinear Alpha & Risk Anomaly Explanations",
        summary: "**时变因子与风格分析（LO 87.f）**：图 87.4 展示 2001-2011 年四只基金（LSVEX、FMAGX、GSCGX、BRK）的回归结果，此时伯克希尔的月度 Alpha 为 0.22%（\\(t = 0.57\\)，不再显著），仅富达麦哲伦（FMAGX）显著为负（-0.27%/月，年化 -3.24%）。为解决不可交易因子与固定权重缺陷，**风格分析（Style Analysis）**采用**可交易 ETF**（如 SPY、SPYV、SPYG）并施加权重之和为 1 的约束，每月 \\((t+1)\\) 滚动重新回归以捕捉**时变因子载荷（betas）**。\n\n**非线性策略 Alpha 测量陷阱（LO 87.g）**：线性回归在面对期权型（\\(\\max(R_t, 0)\\)）或二次型（\\(R_t^2\\)）非线性收益时（如未覆盖多头看跌期权、并购套利、配对交易、可转债套利），容易**凭空制造“虚假正 Alpha”**。原因在于此类策略回报非正态分布且往往呈现**负偏度**（左尾风险大、中间显得厚实），而线性 Alpha 忽视了偏度风险。\n\n**波动率异象 vs 贝塔异象（LO 87.h）**：Ang, Hodrick, Xing & Zhang (2006) 对 1963-2011 月度数据按五分位检验发现：\n- **波动率异象**：标准差越高，平均回报与夏普比率双双下降（最低三分位回报 > 10%、夏普 0.8；最高波动五分位回报仅 **0.1%**、夏普 **0.0**）。\n- **贝塔异象**：**并非指高 \\(\\beta\\) 股票绝对收益低**，而是指高 \\(\\beta\\) 伴随更高总波动率（夏普分母），从而导致**夏普比率（风险调整收益）更低**（从低 \\(\\beta\\) 的 0.9 降至高 \\(\\beta\\) 的 0.4）。且 CAPM 预测的是**同期（contemporaneous）**而非滞后（lagged）\\(\\beta\\) 与回报的关系；历史 \\(\\beta\\) 预测未来 \\(\\beta\\) 能力差，Buss & Vilkov (2012) 用期权隐含波动率估计未来 \\(\\beta\\) 有所改善。\n\n**风险异象的四大潜在解释（LO 87.i）**：（1）**数据挖掘**（证据不足：跨衰退/扩张、跨多国股市、债市、期权及商品均存在，见 Frazzini & Pedersen 2014、Cao & Han 2013）；（2）**杠杆受限投资者**（散户难以借钱加杠杆，转而追捧“内嵌杠杆”的高 \\(\\beta\\) 股票，推高价格、压低其未来风险调整收益）；（3）**机构管理人约束**（禁卖空、跟踪误差上限导致无法做多低 \\(\\beta\\) 做空高 \\(\\beta\\) 套利）；（4）**投资者偏好与异质分歧**（牛市情绪下偏爱高波动“刺激”股票、嫌弃“无聊”低波股；Hong & Sraer 2012 指出意见分歧越大且受做多约束时，越易出现高 \\(\\beta\\) 高估与反向收益关系）。",
        keyPoints: [
          "风格分析两大改进：（1）用可交易 ETF 替代不可交易的 SMB/HML 指数；（2）滚动回归捕捉时变因子敞口。",
          "贝塔异象考场陷阱：高 \\(\\beta\\) 股票不是回报率一定更低，而是风险调整后的夏普比率更低。",
          "杠杆受限投资者会推高“高 \\(\\beta\\)”股（内嵌杠杆），而非低 \\(\\beta\\) 股。",
          "风险异象无法被“缺乏卖空/跟踪误差约束”解释，恰恰是“存在”这些约束才阻断了套利。"
        ],
        figures: [
          { id: "fig_87_4", figNum: "图 87.4", titleZh: "四只基金四因子超额收益回归对比（2001-2011）", captionZh: "更换样本区间后各基金 Alpha 与风格敞口明显演变，仅 FMAGX 呈统计显著负 Alpha（-0.27%/月）；LSVEX 显著暴露于 HML 价值因子。", kind: "original" }
        ]
      }
    ],
    equations: [
      {
        name: "超额收益、Alpha、跟踪误差与信息比率",
        latex: "R_t^{\\text{ex}} = R_t - R_t^B, \\quad \\alpha = \\frac{1}{T}\\sum_{t=1}^T R_t^{\\text{ex}}, \\quad \\text{IR} = \\frac{\\alpha}{\\bar{\\sigma}}, \\quad \\bar{\\sigma} = \\text{SD}(R_t^{\\text{ex}})",
        meaning: "IR 将平均主动收益按主动风险（跟踪误差）标准化，适合给主动管理人排名。"
      },
      {
        name: "夏普比率（以无风险利率为基准）",
        latex: "\\text{Sharpe Ratio} = \\frac{\\bar{R}_t - \\bar{R}_F}{\\sigma}",
        meaning: "衡量每单位总风险所获得的超过无风险利率的平均超额收益。"
      },
      {
        name: "Grinold 主动管理基本定律（含扩展形式）",
        latex: "\\text{IR} \\approx \\text{IC} \\times \\sqrt{\\text{BR}}, \\qquad \\text{IR} = \\text{IC} \\times \\sqrt{\\text{BR}} \\times \\text{TC}",
        meaning: "IC 为预测相关性，BR 为年度独立押注数；扩展定律加入交易约束效率转移系数 TC。"
      },
      {
        name: "时变风格分析回归与权重约束",
        latex: "R_{t+1} = \\alpha_t + \\beta_{\\text{SPY},t}\\text{SPY}_{t+1} + \\beta_{\\text{SPYV},t}\\text{SPYV}_{t+1} + \\beta_{\\text{SPYG},t}\\text{SPYG}_{t+1} + \\varepsilon_{t+1}, \\quad \\sum \\beta_{j,t} = 1",
        meaning: "使用可交易 ETF 并逐期滚动重估，解决静态 FF 模型的不可交易与参数固定缺陷。"
      }
    ],
    misconceptions: [
      {
        myth: "所有风险资产无论自身风险敞口高低，都应统一用标普 500 指数作为基准计算 Alpha。",
        reality: "有效基准必须经过风险调整；若对低 \\(\\beta\\) 资产套用高风险基准，会严重低估其真实 Alpha 与 IR。"
      },
      {
        myth: "贝塔异象说明高 \\(\\beta\\) 股票的历史绝对回报率低于低 \\(\\beta\\) 股票。",
        reality: "贝塔异象指高 \\(\\beta\\) 股票的风险调整回报（夏普比率）更低，因为它们伴随更高的波动率。"
      },
      {
        myth: "线性回归得出的正 Alpha 足以证明对冲基金经理具备真实的选股技能。",
        reality: "期权型或套利类对冲基金具有非线性收益和负偏度特征，线性回归极易产生“虚假正 Alpha”。"
      },
      {
        myth: "如果年度独立押注次数（BR）翻倍，信息比率（IR）也会随之翻倍。",
        reality: "IR 与 \\(\\sqrt{BR}\\) 成正比；BR 翻倍时，IR 仅乘以 \\(\\sqrt{2} \\approx 1.414\\) 倍（BR 需变为 4 倍才能使 IR 翻倍）。"
      }
    ],
    terms: [
      { zh: "低风险异象", en: "Low-Risk Anomaly", def: "低 \\(\\beta\\) 与低波动率股票在风险调整后（甚至绝对收益上）长期跑赢高风险股票的实证现象。" },
      { zh: "跟踪误差", en: "Tracking Error", def: "组合主动（超额）收益率的标准差，衡量偏离基准的波动幅度。" },
      { zh: "信息系数", en: "Information Coefficient (IC)", def: "投资经理预测收益与资产实际收益之间的相关系数，取值 \\([-1, 1]\\)。" },
      { zh: "策略广度", en: "Breadth (BR)", def: "投资策略在一年内做出的独立投资决策（押注）次数。" },
      { zh: "转移系数", en: "Transfer Coefficient (TC)", def: "衡量交易成本、卖空限制等现实约束导致实际组合偏离最优无约束组合程度的效率指标。" },
      { zh: "风格分析", en: "Style Analysis", def: "使用可交易资产指数并允许因子载荷随时间滚动演变的回归基准分析方法。" }
    ]
  },

  // ==================== READING 88 ====================
  {
    id: 88,
    part: 1,
    partName: "因子理论、异象与组合构建",
    titleZh: "R88 投资组合构建",
    titleEn: "Portfolio Construction",
    los: [
      { id: "LO 88.a", textZh: "描述投资组合构建流程的各项输入参数，并解释使用这些输入时面临的挑战。", textEn: "Describe the inputs to the portfolio construction process and explain challenges faced when using these inputs." },
      { id: "LO 88.b", textZh: "评估在实施过程中提炼 Alpha（Refining Alphas）的动机与方法。", textEn: "Evaluate the motivation for and the methods used for refining alphas in the implementation process." },
      { id: "LO 88.c", textZh: "描述中性化（Neutralization）及提炼中性 Alpha 的不同方法。", textEn: "Describe neutralization and the different approaches used for refining alphas to be neutral." },
      { id: "LO 88.d", textZh: "解释交易成本对投资组合构建的影响。", textEn: "Explain the implications of transaction costs on portfolio construction." },
      { id: "LO 88.e", textZh: "描述组合构建中的实务问题：确定合适风险厌恶、特定风险厌恶及恰当 Alpha 覆盖。", textEn: "Describe practical issues in portfolio construction, including the determination of an appropriate risk aversion, aversions to specific risks, and proper alpha coverage." },
      { id: "LO 88.f", textZh: "描述组合修订与再平衡，并分析 Alpha、风险、交易成本与时间跨度之间的权衡。", textEn: "Describe portfolio revisions and rebalancing, and analyze the tradeoffs between alpha, risk, transaction costs, and time horizon." },
      { id: "LO 88.g", textZh: "确定存在交易成本时再平衡的最优无交易区间。", textEn: "Determine the optimal no-trade region for rebalancing with transaction costs." },
      { id: "LO 88.h", textZh: "评估筛选法、分层法、线性规划和二次规划四种组合构建技术的优缺点。", textEn: "Evaluate the strengths and weaknesses of the following portfolio construction techniques: screens, stratification, linear programming, and quadratic programming." },
      { id: "LO 88.i", textZh: "描述收益离差（Dispersion），解释其成因并说明控制方法。", textEn: "Describe dispersion, explain its causes, and describe methods for controlling forms of dispersion." }
    ],
    bigIdea: "再精准的 Alpha 预测，如果不能通过稳健的组合构建落地，也会被约束条件、协方差估计误差和交易成本吞噬。本章打通了“从 Alpha 到真实持仓”的全流程：识别五大输入（唯独当前组合最可观测）、用缩放/剔除/中性化提炼 Alpha 替代硬性约束、掌握交易成本摊销与无交易区间公式、横向比较四大构建技术（筛选、分层、LP、QP），并理解客户独立账户间“收益离差”的成因与最优权衡。",
    mindMapNodes: [
      { title: "五大输入与 Alpha 提炼", items: ["当前组合（最易精准测量）", "Alpha、协方差、交易成本、风险厌恶", "缩放 (Scaling)：调整标准差", "剔除 (Trimming)：削弱极端离群值"] },
      { title: "中性化与 Alpha 覆盖", items: ["基准中性：消除 \\(\\beta\\) 偏离", "现金中性：无主动现金头寸", "风险因子/行业中性：去非预期押注", "非基准股票设 \\(w_B = 0\\)；缺预测设 \\(\\alpha=0\\)"] },
      { title: "风险厌恶与无交易区间", items: ["\\(\\lambda_A = \\text{IR} / (2 \\times \\text{Active Risk})\\)", "交易成本需在持有期内摊销", "无交易区间受风险厌恶、主动风险", "边际风险贡献与买卖成本共同决定"] },
      { title: "四大技术与业绩离差", items: ["筛选法 / 分层法 / LP / QP", "QP 理论最优，5% 协方差误差致负增值", "离差：独立账户最大最小收益差", "交易成本与高主动风险扩大最优离差"] }
    ],
    causalChain: [
      { step: "输入当前组合与预测参数", detail: "除当前持仓直接可观测外，Alpha、协方差矩阵、交易成本与风险厌恶系数均存在估计误差与偏差。" },
      { step: "提炼 Alpha（缩放、剔除、中性化）", detail: "与其在优化器中堆叠复杂约束，不如逆向调整 Alpha 输入，使无约束优化自然满足投资人及管理人约束。" },
      { step: "引入交易成本与无交易区间", detail: "一次性交易成本须在持有期摊销；仅当调仓边际增值突破买卖成本边界时才值得执行再平衡。" },
      { step: "权衡技术复杂度与账户离差", detail: "400 只股票的 QP 需估计 400 个波动率与 79,800 个协方差；同时交易成本意味着不同历史账户的最优离差不为零。" }
    ],
    sections: [
      {
        num: "88.1",
        titleZh: "组合构建输入、Alpha 提炼、中性化与交易成本",
        titleEn: "Inputs, Alpha Refinement, Neutralization & Transaction Costs",
        summary: "**五大核心输入（LO 88.a）**：（1）**当前组合（Current portfolio）**——**唯一可直接精准观测**的输入；（2）**Alphas**（预期超额收益，易有预测误差与偏差）；（3）**协方差（Covariances）**（存在估计误差）；（4）**交易成本（Transaction costs）**（不确定性通常低于 Alpha）；（5）**主动风险厌恶（Active risk aversion）**。\n\n**提炼 Alpha（LO 88.b）**：面对禁卖空、主动风险上限等约束时，可**先逆向提炼调整 Alpha，再做无约束均值-方差优化**，从而同时兼顾投资者与管理人约束。两大基本手法：\n- **缩放（Scaling）**：常用关系 \\(\\alpha = \\text{volatility} \\times \\text{IC} \\times \\text{score}\\)（score 近似标准正态，均值 0、标准差 1）。因此 Alpha 尺度（scale，标准差）约为 **\\(\\text{residual volatility} \\times \\text{IC}\\)**（如 \\(30\\% \\times 0.10 = 3\\%\\)）。施加约束若缩小了尺度，意味着 IC 被削弱，需重新缩放。\n- **剔除（Trimming）**：针对超过 Alpha 尺度 3 倍等极端正/负离群值重新核查；若源于问题数据则设为 0，其余则截断至某倍数上限。\n\n**中性化（Neutralization, LO 88.c）**：旨在剔除 Alpha 中无意的偏差与多余押注，包括（1）**基准中性化**——令主动组合 \\(\\beta\\) 等于基准 \\(\\beta\\)，修正公式为 \\(\\alpha_{\\text{neutral}} = \\alpha_i - \\beta_i \\times \\alpha_B\\)（例：\\(0.5\\% - 1.2 \\times 0.013\\% = 0.48\\%\\)）；（2）**现金中性化**——消除主动现金头寸（可与基准中性同时满足）；（3）**风险因子与行业中性化**——如在每个行业内减去该行业平均 Alpha，使组合相对基准保持行业中性。\n\n**交易成本的影响（LO 88.d）**：交易成本（佣金与买卖价差）在**单一时间点**发生，而收益在**一段持有期**内逐步实现，因此**必须在收益实现期限内摊销（amortized）**。年化交易成本 \\(\\approx \\text{往返交易成本} / \\text{持有年数}\\)。例如：A 股半年赚 2% 换股、B 股一年赚 4%，往返成本均为 1%，则 A 年化仅 \\((2\\% - 1\\%) \\times 2 = 2\\%\\)，B 年化达 \\(4\\% - 1\\% = 3\\%\\)。因此纳入交易成本后，Alpha 估计精度与尺度选择变得更加关键。",
        keyPoints: [
          "当前组合（current portfolio）是唯一最可精确观测的输入。",
          "“先提炼 Alpha，再进行优化”能够同时纳入投资者与管理人两方的约束条件。",
          "Alpha 尺度 = 残余波动率 \\(\\times\\) IC；剔除（trimming）处理极端离群值，中性化（neutralization）去除系统偏差。",
          "交易成本发生于当下，收益分散在未来，必须在预期持有期内进行摊销。"
        ],
        figures: []
      },
      {
        num: "88.2",
        titleZh: "风险厌恶、无交易区间、四大构建技术与业绩离差",
        titleEn: "Risk Aversion, No-Trade Region, Construction Techniques & Dispersion",
        summary: "**实务问题（LO 88.e）**：管理人对主动风险厌恶系数 \\(\\lambda_A\\) 缺乏直觉，但熟悉自身 IR 与目标主动风险（跟踪误差，**公式中代入百分点数字而非小数！**）。换算式：\\(\\lambda_A = \\frac{\\text{IR}}{2 \\times \\text{Active Risk}}\\)。若 \\(\\text{IR} = 0.8\\)、目标主动风险为 \\(10\\%\\)，则 \\(\\lambda_A = 0.8 / (2 \\times 10) = 0.04\\)。此外，**特定因子风险厌恶**有两个作用：（1）防范单一行业等大额亏损；（2）降低同一管理人多个客户账户间的**离差**。**恰当 Alpha 覆盖**：不在基准内但有预测的股票，赋基准权重 **0**（仍可赋予主动权重）；在基准内但无预测的股票，先按有预测股票算出价值加权均值 Alpha 并从各预测中扣除，再将无预测股票 Alpha 设为 **0** 以保持基准中性。\n\n**再平衡与无交易区间（LO 88.f, 88.g）**：若零交易成本，新信息到达即应调仓；现实中若低估交易成本会造成过度交易，短视界又会使 Alpha 极不确定，因此存在**无交易区间（no-trade region）**：当调整持仓的**边际增值贡献** \\(\\alpha_i - 2 \\lambda_A \\sigma_A \\cdot \\text{MCAR}_i\\) 落在 \\((-\\text{卖出成本}, +\\text{买入成本})\\) 之间时，不应交易。区间宽度由交易成本、风险厌恶、Alpha 与资产风险度共同决定（风险厌恶或边际主动风险贡献越大，区间上移/扩张）。\n\n**四大组合构建技术（LO 88.h）**：目标均为高 Alpha、低主动风险、低交易成本（最大化 \\(\\alpha_P - \\lambda_A \\sigma_A^2 - \\text{TC}\\)）。\n1. **筛选法（Screens）**：仅按 Alpha 排名入选前 N 只（或设买/持/卖评级），简单直接但几乎无额外风险控制。\n2. **分层法（Stratification）**：先按规模/行业划分为**互斥类别**再分别筛选并匹配基准权重。可有效控制类别风险并减轻跨类 Alpha 偏差，但丧失通过偏离类别权重赚取 Alpha 的机会。\n3. **线性规划（Linear Programming, LP）**：较分层法进阶，允许沿规模、波动率、行业、\\(\\beta\\) 等多个风险维度刻画股票，**不要求互斥类别**，并可纳入交易成本与仓位上限；缺点是选出股票数与未纳入维度（及两两相关性）可能与基准大相径庭。\n4. **二次规划（Quadratic Programming, QP）**：同时纳入 Alpha、完整协方差风险与交易成本及各类约束，**理论上最优**；但参数需求极大（400 只股票需 400 个波动率与 \\(400 \\times 399 / 2 = 79,800\\) 个协方差），对估计误差极敏感——**协方差仅 5% 的估计误差即可能令增值为负！**\n\n**组合收益离差（Dispersion, LO 88.i）**：指同一策略下不同客户独立账户的收益率差异（如最高减最低）。可控成因来自持仓与 \\(\\beta\\) 差异，可通过加强监管和提高共同持仓比例控制；**不可控成因**来自客户个性化限制（如禁投石油、禁衍生品）。即便策略完全相同，因**交易成本**的存在，老客户（60/40）与新客户（62/38）之间也会保留**最优离差**（账户数越多、主动风险越高，最优离差越大；长期虽有收敛趋势，但收敛速度不确定）。",
        keyPoints: [
          "最优风险厌恶公式必须以百分点代入主动风险（如 10% 代入 10，而非 0.10）。",
          "若某股票有预测但不在基准内，追踪基准权重应设为 0；若某股票在基准内但无预测，其调整后 Alpha 应设为 0。",
          "分层法要求互斥类别，线性规划不要求互斥类别；二次规划理论最优，但对协方差估计误差（噪音）最敏感。",
          "增加共同持仓比例可控制离差；客户个性化限制导致的离差管理人无法控制。"
        ],
        example: {
          title: "无交易区间与最优主动风险厌恶计算",
          given: "某基金信息比率 \\(\\text{IR} = 0.8\\)，目标跟踪误差为 \\(10\\%\\)。另一笔调仓中卖方/买方交易成本分别为 \\(0.5\\%\\) 与 \\(0.5\\%\\)，且 \\(2\\lambda_A\\sigma_A \\cdot \\text{MCAR} = 0.3\\%\\)。",
          solution: "首先计算主动风险厌恶系数：\\(\\lambda_A = \\frac{0.8}{2 \\times 10} = 0.04\\)，对应效用函数 \\(U = \\text{Active Return} - 0.04 \\times \\text{Active Variance}\\)。无交易区间为 \\(0.3\\% - 0.5\\% < \\alpha_i < 0.3\\% + 0.5\\%\\)，即 \\(-0.2\\% < \\alpha_i < 0.8\\%\\)；只要资产预测 Alpha 落在该区间内，即不执行交易。"
        },
        figures: [
          {
            id: "gen_r88_notrade",
            figNum: "图解 88.1",
            titleZh: "交易成本下的无交易区间与四大组合构建技术定位",
            captionZh: "左图展示资产 Alpha 落在买卖成本边界内时不触发调仓；右图对比筛选法、分层法、线性规划与二次规划在模型复杂度与风险控制精细度上的权衡。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "Alpha 生成公式与尺度（Scale）",
        latex: "\\alpha = \\text{volatility} \\times \\text{IC} \\times \\text{score}, \\qquad \\text{scale}(\\alpha) \\approx \\text{volatility} \\times \\text{IC}",
        meaning: "score 服从标准正态分布时，Alpha 均值为 0、标准差近似为残余波动率与 IC 之积。"
      },
      {
        name: "基准中性化修正 Alpha",
        latex: "\\alpha_{\\text{neutral}} = \\alpha_i - (\\beta_i \\times \\alpha_B)",
        meaning: "剔除主动头寸因 \\(\\beta\\) 敞口而隐含的基准 Alpha 成分。"
      },
      {
        name: "隐含主动风险厌恶系数",
        latex: "\\lambda_A = \\frac{\\text{IR}}{2 \\times \\text{Active Risk (in \\% pts)}}",
        meaning: "注意主动风险以百分点代入（如 10% 代入 10），效用函数为 \\(U = \\alpha_P - \\lambda_A \\sigma_A^2\\)。"
      },
      {
        name: "边际增值贡献与无交易区间",
        latex: "\\left[2\\lambda_A \\sigma_A \\text{MCAR}_i\\right] - c_{\\text{sell}} < \\alpha_i < \\left[2\\lambda_A \\sigma_A \\text{MCAR}_i\\right] + c_{\\text{buy}}",
        meaning: "当资产预期 Alpha 位于该边界区间内时，调仓收益不足以覆盖买卖成本与风险惩罚，应保持不动。"
      },
      {
        name: "主动管理目标函数",
        latex: "\\text{Value Added} = \\alpha_P - \\lambda_A \\sigma_A^2 - \\text{TC}",
        meaning: "所有机构组合构建技术的共同目标是在主动风险惩罚与交易成本之后最大化净主动回报。"
      }
    ],
    misconceptions: [
      {
        myth: "计算最优风险厌恶系数 \\(\\lambda_A\\) 时，分母中的主动风险（跟踪误差）应代入小数形式（如 0.10）。",
        reality: "教材与 FRM 考题均要求代入百分点数值（如 10% 代入 10），此时 \\(0.8/(2 \\times 10) = 0.04\\)。"
      },
      {
        myth: "只要在股票预测上保持中性，且采用相同投资流程，多个客户独立账户的收益离差就必然为零。",
        reality: "存在交易成本时，老客户与新客户的调仓成本权衡不同，必然存在正的最优离差；客户个性化限制也会造成不可控离差。"
      },
      {
        myth: "线性规划（LP）与分层法（Stratification）一样，都要求把股票划分为互斥类别。",
        reality: "只有分层法要求互斥类别；线性规划允许多重重叠风险维度（行业、规模、波动率、\\(\\beta\\)）。"
      },
      {
        myth: "买入某只股票对增值的边际贡献低于买入交易成本时，仍应将其纳入组合。",
        reality: "应保持在无交易区间内不交易，否则扣费后净增值贡献为负。"
      }
    ],
    terms: [
      { zh: "Alpha 提炼", en: "Refining Alphas", def: "通过缩放、剔除与中性化逆向调整 Alpha 输入以替代复杂组合约束的做法。" },
      { zh: "缩放", en: "Scaling", def: "调整提炼后 Alpha 的标准差（尺度），使其恢复与 \\(\\text{volatility} \\times \\text{IC}\\) 相匹配的水平。" },
      { zh: "剔除", en: "Trimming", def: "核查并削弱超过尺度一定倍数（如 3 倍）的极端正/负 Alpha 离群值。" },
      { zh: "中性化", en: "Neutralization", def: "消除 Alpha 中不期望的基准、现金、行业或风险因子偏离押注。" },
      { zh: "无交易区间", en: "No-Trade Region", def: "由于买卖交易成本存在，调整持仓的边际增值不足以覆盖成本而不执行交易的 Alpha 范围。" },
      { zh: "收益离差", en: "Dispersion", def: "同一管理人所管多个独立客户账户在同期内收益率的波动差异（如最大值减最小值）。" }
    ]
  }
);
