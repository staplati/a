window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 62 ====================
  {
    id: 62,
    part: 4,
    partName: "巴塞尔协议与资本流动性监管改革",
    titleZh: "R62 全球金融危机前的巴塞尔协议 I 与 II",
    titleEn: "Capital Regulation Before the Global Financial Crisis",
    los: [
      { id: "LO 62.a", textZh: "解释推出巴塞尔 I 协议与 Cooke 比率的动机及其历史局限性（粗放 OECD 身份分类）。", textEn: "Explain motivations for Basel regulations and early Basel I rules." },
      { id: "LO 62.b", textZh: "计算巴塞尔 I 下表内资产 RWA（Fig 62.1）与表外信用等值额 CEA（CCF 与现期暴露法 CEM 附加因子，Fig 62.2-62.4）。", textEn: "Calculate risk-weighted assets and capital charges under Basel I." },
      { id: "LO 62.c", textZh: "阐述 1995 年双边净额结算修正（Netting）及 1996 年市场风险内部模型 VaR 与三区回测框架。", textEn: "Describe 1995 netting and 1996 market risk amendments." },
      { id: "LO 62.d", textZh: "说明巴塞尔 II 的三大支柱革新（最低资本、监管检查、市场纪律披露）及四大重大突破。", textEn: "Describe innovations under Basel II and its Three Pillars." },
      { id: "LO 62.e", textZh: "比较巴塞尔 II 信用风险标准法（依赖评级+抵押品简单/全面法）、基础 IRB（F-IRB）与高级 IRB（A-IRB）。", textEn: "Compare Basel II standardized, F-IRB, and A-IRB approaches." },
      { id: "LO 62.f", textZh: "掌握 Vasicek 渐近单因子模型下的 99.9% 最坏违约率（Fig 62.6-62.7）并计算 IRB 意外损失资本要求。", textEn: "Calculate credit risk capital under Basel II IRB." },
      { id: "LO 62.g", textZh: "对比巴塞尔 II 操作风险三大方法：基本指标法（BIA）、标准法（SA / ASA）与高级计量法（AMA）。", textEn: "Compare BIA, SA, and AMA for operational risk." },
      { id: "LO 62.h", textZh: "概述欧盟保险业《偿付能力 II（Solvency II）》三大支柱及 MCR vs SCR 核心要求。", textEn: "Summarize Solvency II capital framework for insurance companies." }
    ],
    bigIdea: "巴塞尔 I 奠定了“8% RWA 最低资本 + 表外折算 CEM + 净额结算 + 市场风险 VaR 三区回测”的根基，但凭“OECD 国籍”一刀切风险权重催生监管套利。巴塞尔 II 构建三大支柱，首次纳入操作风险（BIA / SA / AMA）与信用 IRB 内部模型——谨记**三类风险在支柱 1 下直接算术加总（即不扣减跨风险分散化收益）**！",
    mindMapNodes: [
      { title: "Basel I（1988）+ 1995/1996 修正", items: ["资产负债表外衍生品：\\(\\text{CEA}=\\max(V,0)+a\\times L\\)，重在区分 1–5 年利率/股票附加因子", "1995 Netting 修正：允许对受净额协议保护的多笔正负估值衍生品相互抵消，显著降低信用风险资本", "1996 市场风险：10 日 99% VaR、乘数最小 3、250 天回测绿（0–4）/黄（5–9）/红（\\(\\ge 10\\)）三区（无七区！）"] },
      { title: "Basel II 三大支柱结构", items: ["支柱 1：最低资本要求（信用+市场+新增操作风险，三者简单相加不给跨类分散化扣减）", "支柱 2：监管监督检查（内控审计+银行账簿 200bps 利率冲击），监管可强制加资本", "支柱 3：市场纪律披露（资本细目、浮动薪酬机制、发起 SPE 敞口；不含未来新产品商业战略秘密！）"] },
      { title: "信用风险 IRB 与抵押品调整", items: ["标准法 SA：抛弃 OECD 身份改依外部信用评级；抵押品有“简单替代法”与“全面折算（Haircut）法”", "F-IRB（自估 PD，监管定 LGD/EAD/MA） vs A-IRB（自估 PD/LGD/EAD/M）；零售无 F/A 二分且无 MA", "IRB 计算核心公式：覆盖意外损失 \\(\\text{UL} = \\text{EAD}\\times\\text{LGD}\\times(\\text{DR}_{99.9\\%} - \\text{PD})\\)"] },
      { title: "操作风险与 Solvency II", items: ["BIA（15% 正总收入均值，**负年份从分子分母同时删除**） vs SA（8 条线 \\(\\beta\\)：18%/15%/12%） vs AMA（4 支柱+99.9% 1年期）", "Solvency II：保险三支柱；1 年 99.5% VaR；SCR（触及触发监管介入） > MCR（触及吊销执照强制转移保单）"] }
    ],
    causalChain: [
      { step: "Basel I 权重粗糙（如主权看是否 OECD、企业全 100%）", detail: "催生“卖掉低风险 AAA 资产、留下同权重垃圾债”资本套利。" },
      { step: "1995 净额结算 + 1996 市场 VaR（三区回测乘数 \\(\\ge 3\\)）", detail: "市场风险首次步入定量 VaR 与 250 日例外回测监管。" },
      { step: "Basel II 拓展三大支柱并涵盖操作风险与 IRB 信用模型", detail: "精细匹配违约率与相关度（PD 越高则相关性 \\(\\rho\\) 越低），却因过度仰赖外部评级和无杠杆率防线倒在 2008 危机中。" }
    ],
    sections: [
      {
        num: "62.1",
        titleZh: "巴塞尔 I、表外 CEA 折算、1995 净额与 1996 市场风险回测",
        titleEn: "Basel I RWA, CEM Off-Balance Sheet, Netting & 1996 Market Risk",
        summary: "1988 年《巴塞尔协议 I》建立起全球统一的“监管资本 \\(\\ge 8\\% \\times \\text{RWA}\\)”（其中一级资本至少占 4%）基准，称为 **Cooke 比率**。表内资产（Figure 62.1）粗略分为现金与 OECD 国债（0%）、OECD 银行同业（20%）、居民住房抵押（50%）和企业债（100%）。\n\n表外项目需经过**两步换算**：第一步乘以信用转换系数 CCF（Figure 62.2）得到信用等值额 **CEA**；第二步再乘以交易对手风险权重（衍生品在 Basel I 下风险权重上限固定为 **50%**）。对场外衍生品（如利率/股票互换）采用**现期风险暴露法（CEM，Figure 62.3）**计算 \\(\\text{CEA} = \\max(V, 0) + a \\times L\\)（其中 \\(V\\) 为盯市价值，\\(L\\) 为名义本金，\\(a\\) 取决于标的资产和剩余期限——另见初始暴露法 OEM 图 Figure 62.4，实务远少用）。**1995 年净额修正案**允许法律有效双边净额结算协议（Netting）下的互换组合先将正负盯市净值轧差，仅按净正暴露加折算附加额，大大降低虚高资本。\n\n**1996 年市场风险修正案**允许银行经审批采用内部模型法（IMA）按 **10 天持有期、99% 单尾置信水平**计算 \\(\\text{VaR}\\)，监管资本为 \\(\\max(\\text{VaR}_{t-1}, k\\times\\text{VaR}_{\\text{avg, 60d}}) + \\text{SRC}\\)（且 **IMA 在组合层面直接认可资产间相关性分散化收益**，而市场标准法则是利率、股票、外汇、商品、期权模块直接算术求和）。事后 **250 天每日 99% VaR 回测**决定附加乘数 \\(k\\)（最低为 3）：**0–4 次例外属绿区（\\(+0\\)）**、**5–9 次属黄区（\\(+0.4\\sim+0.85\\)）**、**10 次及以上属红区（\\(+1.0\\implies k=4\\)）**——切记一共**只有三个区域（不是七个区域！）**。",
        keyPoints: [
          "必考表外计算链：看到利率/股票互换求 RWA，先套 \\(\\text{CEA} = \\max(V,0) + a\\times L\\)（注意：若问 RWA 别忘了最后一步乘交易对手 50% 风险权重！）。",
          "1996 市场风险回测常考陷阱：红/黄/绿 **3 个区域**（不是 7 个）；绿区乘数最小永远是 **3**，红区 \\(\\ge 10\\) 次则乘数升至 **4**；只有 IMA（非市场 SA）直接认可分散化收益。"
        ],
        example: {
          title: "原书 & 题库必考算例：利率互换 RWA",
          given: "名义本金 \\(L=3\\) 亿美元的利率互换，剩余期限 4 年（1–5 年档利率附加因子 \\(0.5\\%\\)），当前市值 \\(+300\\) 万美元，衍生品对手权重 50%。",
          solution: "\\(\\text{CEA} = 3 + 0.005\\times 300 = 4.5\\) 百万美元；\\(\\text{RWA} = 4.5\\times 50\\% = 2.25\\) 百万美元。"
        },
        figures: [
          { id: "fig_62_1", figNum: "Figure 62.1", titleZh: "Basel I 表内资产风险权重简表", captionZh: "原书图示：按资产类别及是否属 OECD 成员国划分为 0%/20%/50%/100%。", kind: "original" },
          { id: "fig_62_2", figNum: "Figure 62.2", titleZh: "表外承诺与保函信用转换系数（CCF）", captionZh: "原书图示：将或有承诺按 100%/50%/20%/0% 转为信用等值额。", kind: "original" },
          { id: "fig_62_3", figNum: "Figure 62.3", titleZh: "现期风险暴露法（CEM）衍生品附加因子表", captionZh: "原书图示：按利率、汇率、股票、贵金属及残余期限查表得因子 a。", kind: "original" },
          { id: "fig_62_4", figNum: "Figure 62.4", titleZh: "初始暴露法（OEM）利率与外汇附加因子", captionZh: "原书图示：仅适用于利率与外汇合约的早年简化查表。", kind: "original" }
        ]
      },
      {
        num: "62.2",
        titleZh: "巴塞尔 II 三大支柱、信用 IRB、操作风险（BIA/SA/AMA）与 Solvency II",
        titleEn: "Basel II Pillars, IRB Formula, BIA/SA/AMA & Solvency II",
        summary: "2004 年《巴塞尔协议 II》引入四大核心创新：三大支柱、新增操作风险资本、内部信用评级模型（IRB）与更高风险敏感性（通过多次量化影响研究 QIS 精细校准）。\n• **支柱 1 资本加总硬规定**：即便同时采用 A-IRB、IMA 和 AMA，三大风险类别之间**一律简单算术相加，严禁扣减跨类分散化收益**；\n• **支柱 2 监管检查**：核查内控体系及银行账簿 \\(\\pm 200\\) bps 利率冲击，监管有权强制增提；\n• **支柱 3 披露范围边界**：须披露资本细目、激励薪酬（含浮动奖金挂钩风险指标）及即使银行仅作为发起人/管理方的证券化 SPE，**无需泄露公司长期战略及新产品商业秘密**。\n\n**信用风险三法（LO 62.e-f）**：标准法全面改用**外部评级**替代粗糙的 OECD 身份（Figure 62.5），抵质押物采用简单法或全面折扣（Comprehensive Haircut）法调整；**基础 IRB（F-IRB）**下银行自估 **PD**，LGD、EAD 与有效期限由监管统一给定；**高级 IRB（A-IRB）**允许银行自主估计 PD、LGD（含 \\(1-\\text{回收率}\\)）、EAD 与 M（注意：**零售敞口没有基础/高级二分法，一律自估且不含期限调整因子 \\(\\text{MA}\\)**；公司/主权/银行超 1 年须含 \\(\\text{MA}\\) 覆盖未违约前评级下跌恶化）。**Vasicek 模型**导出一年期 \\(99.9\\%\\) 最坏情况违约率 \\(\\text{DR}_{99.9\\%}\\)（Figure 62.6–62.7）：留意**企业违约相关性 \\(\\rho\\) 与违约概率 PD 成反比**（信用越烂越容易特质违约）。\n\n**操作风险三大方法（LO 62.g）**：（1）**基本指标法（BIA）**：\\(\\text{Capital} = \\frac{15\\%\\sum \\max(\\text{GI}_i, 0)}{n}\\)，**凡总收入 \\(\\le 0\\) 的亏损年份直接从分子和分母中同步剔除**！（2）**标准法（SA）**：划分为 8 条业务线，各条线按 **\\(\\beta\\) 权重**乘以 GI（**18%：公司金融 CF、交易与销售 TS、支付结算 PS**；**15%：商业银行 CB、代理服务 AS**；**12%：零售银行 RB、零售经纪 RBr、资产管理 AM**；不同条线同一年正负资本可相互抵消，若全行某年为负记为 0 计入 3 年均值），另有以贷款规模替代 GI 的替代标准法 ASA；（3）**高级计量法（AMA）**：依托内部损失数据、外部数据、情景分析与 BEICFs（业务环境与内控因素）建模型按 1 年 99.9% 非预期损失计提（注意按总收入映射 8 条线是 SA 而非 AMA 的要求）。\n\n**保险业《偿付能力 II》（LO 62.h）**：三支柱与 Basel II 呼应；计算 1 年期 **99.5% VaR** 覆盖包括承保、市场、信用与操作风险。设 **SCR（偿付能力资本要求） > MCR（最低资本要求）**：跌破 SCR 触发监管干预纠偏，跌破更低的 **MCR** 则引发强制撤销牌照、清盘并转移保单。",
        keyPoints: [
          "BIA 考题金律：负收入年份既不加进分子，也不算进分母年数！（如三年为 +1.3亿、-0.6亿、+2.3亿 -> 平均=(1.3+2.3)/2=1.8亿，资本 \\(=15\\%\\times 1.8=2700\\) 万！）",
          "SA 权重必背：18% 高风险三强（投行/交易销售/支付清算），15% 中档（商行/代理），12% 稳健三项（零售/经纪/资管）。",
          "信用 IRB 陷阱：A-IRB 才可自估回收率（LGD）；银行/公司/主权需期限调整 MA 而零售不含 MA；操作风险包法律风险、**排除战略与声誉风险**。"
        ],
        figures: [
          { id: "fig_62_5", figNum: "Figure 62.5", titleZh: "Basel II 信用风险标准法外部评级权重表", captionZh: "原书图示：废除 OECD 一刀切，改按主权、银行、公司外部信用评级分档赋权。", kind: "original" },
          { id: "fig_62_6", figNum: "Figure 62.6", titleZh: "单因子 IRB 模型：99.9% 置信区间资本覆盖非预期损失（UL）", captionZh: "原书图示：总最坏损失减去预期损失 EL 即所需吸收非预期损失 UL 的监管资本。", kind: "original" },
          { id: "fig_62_7", figNum: "Figure 62.7", titleZh: "99.9% 最坏违约率 DR_99.9 对 PD 与相关性 \\(\\rho\\) 的依赖", captionZh: "原书图示：相关性越高或 PD 越高，最坏年度违约率跳升越显著。", kind: "original" }
        ]
      }
    ],
    equations: [
      {
        name: "Basel I 衍生品信用等值额（CEM）",
        latex: "\\text{CEA} = \\max(V, 0) + a \\times L, \\quad \\text{RWA}_{\\text{deriv}} = \\text{CEA} \\times w_{\\text{counterparty}} \\;(\\text{上限 } 50\\%)",
        meaning: "V 为当前盯市正价值（当期暴露），\\(a\\times L\\) 为潜在未来暴露（PFE）。"
      },
      {
        name: "Basel II 信用 IRB 资本计算式",
        latex: "K_{\\text{IRB}} = \\text{EAD} \\times \\text{LGD} \\times (\\text{DR}_{99.9\\%} - \\text{PD}) \\times \\text{MA}",
        meaning: "直接提取最坏损失与期望损失 EL 之差；若题中直接给出总组合 EL，即 Worst-Case Loss - EL。"
      },
      {
        name: "Vasicek PD 与相关度 \\(\\rho\\) 反比结构",
        latex: "\\rho(\\text{PD}) = 0.12\\left(\\frac{1-e^{-50\\text{PD}}}{1-e^{-50}}\\right) + 0.24\\left(1 - \\frac{1-e^{-50\\text{PD}}}{1-e^{-50}}\\right)",
        meaning: "企业 PD 从 0 增高时，\\(\\rho\\) 从 0.24 单调降至 0.12（烂资产违约更多由特质破产导致，非系统联动）。"
      },
      {
        name: "操作风险 BIA（剔除负年份）与 SA 公式",
        latex: "K_{\\text{BIA}} = 0.15 \\times \\frac{\\sum_{i=1}^{n} \\max(\\text{GI}_i, 0)}{n_{\\text{positive}}}, \\quad K_{\\text{SA}} = \\frac{1}{3}\\sum_{y=1}^{3} \\max\\!\\left(\\sum_{j=1}^{8} \\beta_j \\text{GI}_{y,j},\\, 0\\right)",
        meaning: "BIA 负年剔除、SA 八条线权重加总后对年度负和取零再三年平均。"
      }
    ],
    misconceptions: [
      {
        myth: "如果银行在 Basel II 中全部采用高级内部模型（A-IRB + IMA + AMA），就能以跨三大风险的不完全相关性要求监管减免一部分第一支柱资本。",
        reality: "三大风险在第一支柱内部严格采用算术加总（相当于隐含完全正相关），跨类不提供任何分散化资本折扣！只有市场 IMA 内部或 AMA 单元内部认可一定相关性。"
      },
      {
        myth: "使用基本指标法（BIA）时，亏损年份的负总收入也要当作 0 一起除进 3 年平均分母里（或者与正年份相互抵减）。",
        reality: "大错！BIA 明确要求“凡总收入为负或零的年份，既不参与分子累加，也不参与分母年份计数（仅除以正收入年数）”。"
      }
    ],
    terms: [
      { zh: "现期风险暴露法", en: "Current Exposure Method (CEM)", def: "Basel I 衡量 OTC 衍生品信用等值额方法，等于当前正盯市价值加名义本金乘以期限/标的附加因子。" },
      { zh: "基本指标法", en: "Basic Indicator Approach (BIA)", def: "早期操作风险最简资本法，按过去三年中正总收入年份平均值的 15% 计提。" },
      { zh: "偿付能力资本要求", en: "Solvency Capital Requirement (SCR)", def: "欧盟 Solvency II 下覆盖 99.5% 置信度一年期风险的标尺；跌破触发监管强干预，跌破更低的 MCR 则遭清盘。" }
    ]
  },

  // ==================== READING 63 ====================
  {
    id: 63,
    part: 4,
    partName: "巴塞尔协议与资本流动性监管改革",
    titleZh: "R63 后危机改革：巴塞尔 II.5 与巴塞尔 III 核心体系",
    titleEn: "Solvency, Liquidity, and Other Regulation After the GFC",
    los: [
      { id: "LO 63.a", textZh: "说明并精确计算巴塞尔 II.5 引入的压力在险价值（SVaR）与总市场风险资本要求（MRC）。", textEn: "Describe and calculate stressed VaR (SVaR) and total MRC under Basel 2.5." },
      { id: "LO 63.b", textZh: "解释交易账簿增量风险资本要求（IRC，一年 99.9% 覆盖违约与迁徙）的演进背景与排除证券化规定。", textEn: "Explain the incremental risk charge (IRC)." },
      { id: "LO 63.c", textZh: "阐述针对相关性交易组合的综合风险衡量（CRM，Fig 63.1）及其 8% 标准化下限约束。", textEn: "Describe the comprehensive risk (CR) capital charge." },
      { id: "LO 63.d", textZh: "准确计算巴塞尔 III 下 CET1、AT1、Tier 1、Tier 2（废弃 Tier 3）、调节项、CVA 与一级杠杆率。", textEn: "Define and calculate Basel III capital definitions and leverage ratio." },
      { id: "LO 63.e", textZh: "计算资本保护缓冲（CCB 2.5% 触发留存限制）、逆周期缓冲（CCyB 0-2.5%）与 G-SIB 附加资本（1%-3.5%）。", textEn: "Calculate CCB, CCyB, and G-SIB capital buffers." },
      { id: "LO 63.f", textZh: "阐述并计算两大流动性比率标准：流动性覆盖率（LCR，30 天）与净稳定资金比率（NSFR，1 年，Fig 63.2-63.3）。", textEn: "Define and calculate LCR and NSFR." },
      { id: "LO 63.g", textZh: "描述应急可转换债券（CoCos）在正常期债务免摊薄、危机期自动触发转股/减记缓冲的双重机制。", textEn: "Describe mechanics of contingent convertible bonds (CoCos)." },
      { id: "LO 63.h", textZh: "总结 Dodd-Frank 沃尔克规则/CCP 清算与欧洲 EMIR、MiFID 市场结构重构法案。", textEn: "Provide examples of legislative reforms post-GFC." }
    ],
    bigIdea: "针对 2008 危机暴露出的四大软肋（交易账簿资本过低、资本质量掺水、顺周期与高表外杠杆、流动性瞬间蒸发），**巴塞尔 2.5 + 巴塞尔 III**祭出组合重拳：交易账簿在日常 VaR 上叠加压力时期 **SVaR**、用 **IRC（99.9% 含评级迁徙）+ CRM** 堵住信用套利；严格限定以普通股和留存收益为首的 **CET1（废弃三级资本 Tier 3）**并叠筑三道纯 CET1 防线（**CCB 2.5% + CCyB 0–2.5% + G-SIB 1–3.5%**）；立起 **3%（美国 G-SIB 更高）非风险加权杠杆率防线**，以及 **LCR（30 天高压）+ NSFR（1 年稳健融资）**双流动性锁链！",
    mindMapNodes: [
      { title: "Basel II.5 交易账簿补丁", items: ["总 MRC = VaR 项 + SVaR 项（SVaR 取对当前组合最具压力的连续 12 个月）", "IRC（替代 IDRC）：一年 99.9% 覆盖**违约 + 评级迁徙/利差扩大**（**禁止含证券化产品**）", "CRM（综合风险衡量）：专属相关性交易（如 ABS/CDO），不低于标准化方法 8% 下限"] },
      { title: "Basel III 资本质量与堆栈（补充图 63.1）", items: ["**废除三级资本（Tier 3 = 0）**！扣除项：商誉无形资产、回购自身股、OCI 未实现净损失、DB 养老净资产（非负债）", "基础底线（不含缓冲）：CET1 \\(\\ge 4.5\\%\\)、Tier 1 \\(\\ge 6.0\\%\\)、总资本 \\(\\ge 8.0\\%\\)（总资本未涨底线！）", "纯 CET1 缓冲：CCB 2.5%（合占 7.0%/8.5%/10.5%）、CCyB 0–2.5%、G-SIB 五档（1/1.5/2/2.5/3.5%）", "新增 CVA 风险资本（拉高 RWA）、不降反弃过度依赖外部评级"] },
      { title: "简单杠杆率与 CoCos", items: ["杠杆率 = Tier 1 / 表内外总风险敞口 \\(\\ge 3.0\\%\\)（非风险加权！约合 33 倍杠杆封顶）", "CoCos：平时是债务不摊薄 ROE；触警阈值强制转普通股或减记吸收持续经营期损失"] },
      { title: "双流动性比率：LCR & NSFR", items: ["LCR = HQLA / 30 天压力净流出 \\(\\ge 100\\%\\)（含明确急性危机情境；HQLA 需分散宽深市场无错向）", "NSFR = 可用稳定资金 ASF / 所需稳定资金 RSF \\(\\ge 100\\%\\)（1 年期结构配比；不模拟急性冲击场景）"] }
    ],
    causalChain: [
      { step: "2008 交易账簿违约迁移暴亏 + 虚胖资本与表外杠杆失控", detail: "普通股占比太低（大量混合债与 Tier 3 无法在持续经营期吸损），回购和同业拆借瞬间干涸。" },
      { step: "Basel 2.5 加倍封堵交易账户", detail: "日 99% VaR 外强加 1 年最强压力窗口 SVaR，并设 99.9% 1 年期 IRC（含迁徙）与 CRM。" },
      { step: "Basel III 夯实 CET1 底座与三道缓冲（全部纯 CET1）", detail: "砍掉 Tier 3、加紧扣减，低于 CCB 红线即冻结分红、回购与高管酌情奖金。" },
      { step: "立起 3% 非风险加权杠杆率底线 + LCR/NSFR 流动性防火墙", detail: "确保资本和现金流双轨抗压（注意 Repo 融资越长期限则 Haircut 越大）。" }
    ],
    sections: [
      {
        num: "63.1",
        titleZh: "巴塞尔 II.5（SVaR + IRC + CRM）市场风险全面加码",
        titleEn: "Basel 2.5: Stressed VaR, IRC & CRM",
        summary: "2008 年许多银行交易账簿遭受的毁灭性打击主要源于原本放入“低资本交易盘”的信用结构化债券出现大幅**信用评级下调（迁徙）、利差暴扩、二级市场流动性丧失（以及真实违约）**。巴塞尔 II.5（2009）火速修补三大工具：\n1. **压力在险价值（Stressed VaR, SVaR）**：在日常 \\(\\text{VaR}\\) 基础上，再使用当前持仓数据回放历史上（例如 2007–2008）**连续 12 个月最严峻金融压力期**的波动规律计算 10 天 99% SVaR，并按“乘数加回测结果”直接与常规 VaR 项**相加**（绝不能混为一谈取大者，使市场资本至少翻倍以上！）：\n\\[ \\text{MRC} = \\max\\{\\text{VaR}_{t-1}, m_c \\cdot \\text{VaR}_{\\text{avg,60}}\\}+ \\max\\{\\text{SVaR}_{t-1}, m_s \\cdot \\text{SVaR}_{\\text{avg,60}}\\} \\]\n重要细节：**监管回测（250 天）仅针对常规 VaR 执行（不拿 SVaR 去回测）**，即使绿区通过且无论任何情况，乘数 \\(m_c, m_s\\) **绝不会低于 3**（若过去 250 天出现 11 次例外即进入红区，有效乘数升至 \\(3+1=4\\)）；若给定 1 日数据须用 \\(\\sqrt{10}\\) 缩放至 10 日。\n2. **增量风险资本要求（IRC，于 2009 替代早期仅管违约的 2005/2007 IDRC）**：对交易账簿非证券化信用敏感头寸按**一年期、99.9% 单尾置信度**评估**违约与信用评级迁徙**联合损失——但明确**排除一切证券化产品**！\n3. **综合风险衡量（CRM，Figure 63.1）**：专用于高度依赖违约相关性的资产证券化组合（如 ABS / 合成 CDO 分层头寸），内模下受限于标准化固定费用 8% 下限（对非评级/高风险档施加极高权重，覆盖信用利差、多重违约、隐含相关性波动与再平衡成本）。",
        keyPoints: [
          "考试高频计算陷阱：1. MRC 必须把 VaR 项与 SVaR 项**加总**；2. 回测只查常规 VaR 且红区（\\(\\ge 10\\) 次例外）乘数为 4；3. 乘数永远不低于 3；4. 遇到 S1-Q66 那类表格确认题，留意“99.0% 置信行”才是唯一有效行，绝不用 95% 或 99.9% 行。",
          "IRC 考点三要素：早在巴塞尔 2.5 已引入（不是巴塞尔 III 全新首创！）、用 **99.9%** 置信度 1 年期、且**禁止纳入任何证券化头寸**。"
        ],
        figures: [
          {
            id: "fig_63_1",
            figNum: "Figure 63.1",
            titleZh: "相关性依赖工具（CRM）标准化资本费用简表",
            captionZh: "原书图示：按外部信用评级档位为证券化资产施加递增的资本风险费率。",
            kind: "original"
          }
        ]
      },
      {
        num: "63.2",
        titleZh: "巴塞尔 III 资本结构、三大 CET1 缓冲与杠杆率计算",
        titleEn: "Basel III Capital Stack, CCB/CCyB Buffers & Leverage Ratio",
        summary: "《巴塞尔协议 III》彻底重塑资本定义与缓冲防线（见补充图 63.1）：\n1. **提高资本质量（废除 Tier 3！）**：取消原本用于冲抵市场风险的短期三级资本（计算 Basel III 总资本时 Tier 3 必须踢除不计！）；**CET1** 必须以普通股（持有人承担最终剩余索取权）及留存收益为主体，且强力扣减商誉与无形资产、持有自身普通股、未实现净损失以及确定福利养老基金的“净资产盈余”（注意养老金净负债本身已经在资产负债表全额扣净，不再叠加额外扣减）；提高 **Tier 1 最低比例由 4% 升至 6%（其中 CET1 \\(\\ge 4.5\\%\\)）**，而**基础最低总资本要求仍维持在 8.0% 未变**。\n2. **三大缓冲（全额必须用 CET1 充实，绝不能用 Tier 2 填补！）**：\n   • **资本保护缓冲（CCB）**：在最低基础之上额外要求 **2.5% CET1**（令正常无分配限制有效门槛跃升至 **CET1 7.0%、Tier 1 8.5%、总资本 10.5%**）。若某银行跌入缓冲区间（如只有 CET1 = 8% 且无其他任何资本 -> 在凑够 8% 总资本红线后缓冲剩余 0%，落入 **0%–0.625%** 最底档！），虽仍可照常营业但**将被施加 100% 股息、回购及酌情奖金支付禁令**（且正常期绝不能为抢市场份额主动拆东墙耗尽缓冲）；\n   • **逆周期缓冲（CCyB）**：各国监管在信贷过热期上调 **0%–2.5% CET1**、危机期果断下调至 0%（如 2020 德国央行释放流动性）以平抑顺周期信贷失衡；\n   • **G-SIB 附加资本**：按系统重要性分为五档 **1.0%、1.5%、2.0%、2.5%、3.5%**。\n3. **总 RWA 换算与杠杆率**：题目给定信用 RWA、市场资本 MRC 与操作资本 ORC 时，全行总 \\(\\text{RWA} = \\text{RWA}_{\\text{credit}} + 12.5\\times(\\text{MRC}+\\text{ORC})\\)（或若题目直接把监管资本乘数 12.5 反推 RWA）；**杠杆率 \\(= \\text{Tier 1 资本} / \\text{表内外总杠杆敞口} \\ge 3.0\\%\\)**（属于**非风险加权**硬底线，约 33 倍封顶——美国 G-SIB 往往需遵循更严 4% 或 5%–6% 标准，且注意分母不仅看总资产更包含衍生品潜在暴露等表外项，资产 CVA 恶化上升亦推高 RWA）。",
        keyPoints: [
          "计算三大致命失误自查：1. 总资本忘了踢掉表格里的 **Tier 3（8 百万）**；2. 忘了把市场/操作**资本额乘以 12.5** 换算成 RWA 再相加；3. 一行银行只给了 CET1=8% 且无 AT1/T2，要先满足 **8% 总资本**导致可用保护缓冲=**0%** 从而被施加 100% 留存分配限制！（想要完全自由分红且无其他资本，CET1 必须达到 **10.5%**！）",
          "杠杆率分子永远用 **一级资本（Tier 1 = CET1 + AT1）**（不是仅 CET1，也不是总资本！），分母用 **总风险敞口（含表内外）**！"
        ],
        example: {
          title: "ABC 银行全套 Basel III 比率实战检验（真题 S1-Q102/103/105 原型）",
          given: "CET1=74，AT1=13（Tier 1=87），Tier 2=36，Tier 3=8（已废除）；信用 RWA=889，市场资本要求=26，操作资本要求=20；杠杆总敞口=2,519（百万美元）。",
          solution: "总合格资本 \\(= 74+13+36 = 123\\)（踢除 Tier 3=8）；总 RWA \\(= 889 + 12.5\\times(26+20) = 1,464\\)；\\(\\text{CET1\\%} = 74/1464 = 5.05\\% \\ge 4.5\\%\\)（达标）；\\(\\text{Tier 1\\%} = 87/1464 = 5.94\\% < 6.0\\%\\)（未达标）；总资本比 \\(= 123/1464 = 8.40\\%\\)；杠杆率 \\(= 87/2519 = 3.45\\% \\ge 3.0\\%\\)（达标）。"
        },
        figures: [
          {
            id: "gen_63_basel3_stack",
            figNum: "补充图 63.1",
            titleZh: "R63 巴塞尔 III 资本堆叠（Capital Stack）、杠杆率与双流动性比率",
            captionZh: "直观展示 CET1/AT1/T2 与 CCB/CCyB/G-SIB 层级门槛及 3% 杠杆、LCR/NSFR 标准。",
            kind: "generated"
          }
        ]
      },
      {
        num: "63.3",
        titleZh: "双流动性比率（LCR & NSFR，Fig 63.2-63.3）、CoCos 与立法改革",
        titleEn: "Liquidity Ratios (LCR & NSFR), CoCos & Legislative Reforms",
        summary: "为防范类似硅谷银行（SVB）“账面资可抵债却因瞬间挤兑与资产急售折价而崩盘”的流动性悲剧（注意：融资期限越长的回购融资 Repo，出资方要求的担保折扣率 Haircut 越高！），巴塞尔 III 立起两道流动性标准：\n1. **流动性覆盖率（LCR，30 天急性压力生存率）**：\\(\\text{LCR} = \\frac{\\text{HQLA}}{\\text{未来 30 天压力下总净现金流出}} \\ge 100\\%\\)。合格 **HQLA** 必须具有深度与广度且无错向风险（若买卖双方高度集中于少数寡头主体，绝不是合格 HQLA！）。LCR **明确设定急性特定压力情景**测定 30 天现金流失。\n2. **净稳定资金比率（NSFR，1 年长期结构稳健度）**：\\(\\text{NSFR} = \\frac{\\text{可用稳定资金 (ASF, Fig 63.2)}}{\\text{所需稳定资金 (RSF, Fig 63.3)}} \\ge 100\\%\\)。核心是长期资产（如 65%/85%/100% RSF 的长期按揭/劣质资产）必须由高度稳定的资本（100% ASF）及高粘性零售存款（90%/95% ASF）支撑，**而非靠高风险短期批发资金滚动接续**；注意 NSFR 是静态资产负债系数匹配，**没有明确设定急性压力情景**。计算补充融资额时切记：若需 40 亿缺口而全靠 50% ASF 系数的“批发活期存款”融资，则必须筹集 \\(40 / 0.50 = 80\\) 亿美元方能提供 40 亿净稳定资金！\n\n**应急可转换债券（CoCos）**：正常期以债券形式存在，**不稀释普通股本及 ROE**；一旦资本率或股价大幅下跌触发警报，强制转为普通股股权或直接减记，在银行陷入法定破产前迅速吸损保命（因此当母行股价上涨时，CoCos 转股概率降低）。",
        keyPoints: [
          "LCR vs NSFR 核心考法：LCR = 30 天且模拟明确急性压力；NSFR = 1 年长期且**无急性压力模拟**。",
          "NSFR 经典坑（S2-Q58）：算出 ASF 缺口（比如 40 亿）后，千万别直接选 40 亿！必须除以筹资工具对应的 **ASF 系数**（如批发存款 50% -> 40 / 0.50 = **80 亿**）！",
          "SVB 与回购常识：Repo 回购融资期限越长 -> 抵押品折扣率（Haircut）越**高**！"
        ],
        figures: [
          { id: "fig_63_2", figNum: "Figure 63.2", titleZh: "净稳定资金比率（NSFR）可用稳定资金系数（ASF）", captionZh: "原书图示：按监管资本、稳定/非稳定零售存款及批发融资分配 100% 至 0% 稳定权重。", kind: "original" },
          { id: "fig_63_3", figNum: "Figure 63.3", titleZh: "净稳定资金比率（NSFR）所需稳定资金系数（RSF）", captionZh: "原书图示：按现金（0%）、高等级债券、黄金（50%）与长期按揭贷款配置融资锁定率。", kind: "original" }
        ]
      }
    ],
    equations: [
      {
        name: "Basel II.5 市场风险总资本要求（MRC）",
        latex: "\\text{MRC} = \\max\\!\\left(\\text{VaR}_{t-1},\\, m_c\\text{VaR}_{\\text{avg},60}\\right) + \\max\\!\\left(\\text{SVaR}_{t-1},\\, m_s\\text{SVaR}_{\\text{avg},60}\\right)",
        meaning: "常规 VaR 项与压力窗口 SVaR 项二者相加；最小乘数为 3，回测仅针对 VaR。"
      },
      {
        name: "总风险加权资产（RWA）统一换算",
        latex: "\\text{Total RWA} = \\text{RWA}_{\\text{Credit}} + 12.5 \\times (\\text{MRC} + \\text{ORC})",
        meaning: "由于监管资本底线为 8%（即 1/12.5），市场与操作风险资本金须乘 12.5 折算为等值 RWA。"
      },
      {
        name: "杠杆率与双流动性比率",
        latex: "\\text{LR} = \\frac{\\text{Tier 1 Capital}}{\\text{Total Exposure}} \\ge 3\\%, \\quad \\text{LCR} = \\frac{\\text{HQLA}}{\\text{Net Outflow}_{30\\text{d}}} \\ge 100\\%, \\quad \\text{NSFR} = \\frac{\\text{ASF}}{\\text{RSF}} \\ge 100\\%",
        meaning: "分别构建无权重总杠杆护栏、30 天急性防挤兑池及 1 年长期期限匹配墙。"
      }
    ],
    misconceptions: [
      {
        myth: "既然一家银行普通股一级资本（CET1）达到了 8%，远超 4.5% 门槛，那它肯定完全满足了 2.5% 资本保护缓冲且分红不受限。",
        reality: "若它没有额外的 AT1 或 Tier 2 资本，这 8% 的 CET1 首先必须用来填满“8.0% 最低总资本底线”，可用保护缓冲只剩 0%！落入最严档位，将被施加 100% 股息与奖金分配限制。"
      },
      {
        myth: "在巴塞尔 III 总资本中，把表里的 CET1、AT1、Tier 2 甚至 Tier 3 全部相加最保守稳妥。",
        reality: "巴塞尔协议 III 在 2011 年起已明文彻底取消“三级资本（Tier 3）”，遇到考题表格出现 Tier 3 务必果断剔除！"
      }
    ],
    terms: [
      { zh: "一级核心资本", en: "Common Equity Tier 1 (CET1)", def: "由普通股股本、股本溢价和留存收益组成，经监管调整后具有最强持续吸损能力的最高等级资本。" },
      { zh: "资本保护缓冲", en: "Capital Conservation Buffer (CCB)", def: "最低资本线之上额外储备的 2.5% RWA 纯 CET1 缓冲，跌入区间即递增限制分红、回购与酌情奖金。" },
      { zh: "应急可转债", en: "Contingent Convertible Bonds (CoCos)", def: "在正常期按债券付息、在危机资本跌破预设触发线时自动转为普通股或减记本金的混合吸收损失工具。" },
      { zh: "净稳定资金比率", en: "Net Stable Funding Ratio (NSFR)", def: "可用稳定资金与所需稳定资金在一年维度上的比率，旨在限制短期批发资金支撑长期非流动资产的错配行为。" }
    ]
  },

  // ==================== READING 64 ====================
  {
    id: 64,
    part: 4,
    partName: "巴塞尔协议与资本流动性监管改革",
    titleZh: "R64 2017 年《巴塞尔协议 III》最终版改革总览",
    titleEn: "High-Level Summary of Basel III Reforms",
    los: [
      { id: "LO 64.a", textZh: "说明 2017 年 12 月推出巴塞尔 III 最终版改革（俗称 Basel IV）的四大动因（恢复 RWA 可比性、降低过度依赖内模与外部评级）。", textEn: "Explain motivations for revising the Basel III framework." },
      { id: "LO 64.b", textZh: "总结信用风险 SA（按 LTV 细化按揭权重+无评级 SCRA 分级）、IRB（废除股权与大型企业/银行 A-IRB 并设输入下限）、CVA、操作风险（全面改用 SMA）及 G-SIB 杠杆率缓冲修订。", textEn: "Summarize December 2017 revisions across SA, IRB, CVA, OpRisk, and Leverage." },
      { id: "LO 64.c", textZh: "阐述 72.5% 产出下限（Output Floor）约束规则及跨国协调实施含义。", textEn: "Describe the revised 72.5% output floor." }
    ],
    bigIdea: "初级巴塞尔 III 虽夯实了分母“资本质量”，但全球大型银行靠内部模型算出来的同样资产的 **RWA 分母**却依然相差悬殊、监管套利横行。**2017 年 12 月最终版改革（Basel III Reforms）全面整顿分母 RWA 计算**：废除操作风险内模改由统一 **SMA**（收入+历史损失决定）、大幅约束信用 **A-IRB**（股权全进 SA、大企业与金融机构停用 A-IRB 并设参数下限）、房贷按 **LTV 精细赋权**、给 G-SIB 增设 **50% 附加杠杆率缓冲**，并祭出定海神针——**72.5% 产出下限（Output Floor）**！",
    mindMapNodes: [
      { title: "信用风险 SA 大升级", items: ["减少机械依赖外部评级；未评级银行敞口用**标准信用风险评估（SCRA）**细化 A/B/C 级权重", "住宅与商业抵押贷款：改按每笔贷款的**贷款价值比（LTV）**划分梯度权重（LTV 越高权重越高）"] },
      { title: "信用风险 IRB & CVA 限缩", items: ["**股权（Equities）敞口全面取消 IRB，仅准使用标准法（SA）**", "银行与高营收大企业（>5亿欧）：取消 A-IRB，仅限用 F-IRB 或 SA（因此**同时适用于股权、大企业、银行的唯有 SA**！）", "引入并**强化**各风险因子输入参数下限（PD/LGD/EAD Input Floors）防止过低估算", "CVA 取消内部模型法（仅保留标准法与基础法）"] },
      { title: "操作风险终极改革与 G-SIB 杠杆", items: ["废除 BIA/SA/AMA 全部旧法，统一推行基于“BI 收入代理 + 过去 10 年历史操作损失 ILM”的**标准化计量法（SMA）**", "为**所有全球系统重要性银行（G-SIBs）**增设额外的 **G-SIB 杠杆率缓冲**（等于风险加权 G-SIB 附加费的一半，如 G-SIB 附加 2% 则杠杆缓冲 +1% 至 4%）"] },
      { title: "72.5% 产出下限（Output Floor）", items: ["\\(\\text{RWA}_{\\text{final}} = \\max(\\text{RWA}_{\\text{internal}},\\, 72.5\\% \\times \\text{RWA}_{\\text{SA}})\\)", "彻底封堵大行过度利用 IRB/IMA 模型把资本分母打折低于标准法七成的漏洞"] }
    ],
    causalChain: [
      { step: "发现各银行内部模型算同一投资组合的 RWA 差异离谱", detail: "部分银行激进压低内部模型 PD/LGD 或操作风险 AMA，导致风险相似机构资本天差地别。" },
      { step: "2017 年 12 月发布《巴塞尔 III》终版直指“分母 RWA”公信力", detail: "砍掉高复杂高操纵度内模（操作 AMA / CVA / 股权 IRB / 大企 A-IRB），并给 SA 引入 LTV 与 SCRA 增敏。" },
      { step: "祭出 72.5% Output Floor 与 G-SIB 杠杆率附加缓冲", detail: "把内模优惠封死在最多比标准法省 27.5% 的天花板之内，重塑全球资本充足率横向可比性。" }
    ],
    sections: [
      {
        num: "64.1",
        titleZh: "2017 年 12 月最终版改革细节与 72.5% Output Floor",
        titleEn: "Dec 2017 Revisions: Credit, OpRisk, Leverage & Output Floor",
        summary: "2017 年 12 月完成的最终修订旨在**恢复不同银行间 RWA 的可信度与可比性**，并抑制对内部模型（Internal Models）和外部信用评级的盲目依赖。考生务必精准掌握下列四大板块变革：\n1. **信用风险标准法（SA）**：为了在无外部评级的敞口中依然具备风险区分度，委员会引入了**标准化信用风险评估方法（SCRA）**对未评级银行等敞口更细致分级配权；对于住宅和商业房地产抵押贷款，废除早年单一 35% 做法，改按**贷款价值比（LTV）高低分级赋值（LTV 越高代表借方首付越少风险越高，因此风险权重越高）**！\n2. **信用风险内部评级法（IRB）与 CVA**：彻底禁止把 IRB 用于**股权投资（必须强制采用 SA）**；对于年营收超 5 亿欧元的大型企业和金融机构，**取消使用高级 IRB（A-IRB），只能降级用 F-IRB 或 SA**（注意：题目问“以下哪种方法可同时适用于股权、大型公司和金融机构？”，唯有 **标准法 SA**！）；并在保留 IRB 的资产中新增和**提高 PD、LGD 与 EAD 的输入参数底线（Input Floors，绝非取消底线！）**。CVA 风险同样取消内部模型法。\n3. **操作风险与 G-SIB 杠杆率**：在所有第一支柱风险分类中**彻底废除内部模型法（AMA）与老式 BIA/SA**，改为仅依赖财报代理收入（BI）和过去 10 年**实际历史操作损失（注意绝非未来预期损失！）**的单一非模型**标准化计量法（SMA）**；此外，为**所有全球系统重要性银行（G-SIBs）**引入了等于其风险加权附加资本缓冲 **50%** 的**杠杆率额外缓冲要求**。\n4. **72.5% 产出下限（Output Floor，补充图 64.1）**：规定银行使用任何内部模型算得的总 RWA，**绝不能低于全面采用最新标准法算得总 RWA 的 72.5%**！例如若标准法算得 RWA 为 1000 亿美元而银行内模只算出 600 亿，则必须按 \\(72.5\\%\\times 1000 = 725\\) 亿美元计提资本（即内模减免上限被卡死在 27.5%）。",
        keyPoints: [
          "必杀高频单选：1. 2017 年改革取消**系统性风险以外**诸多内模权限（如信用大企业/股权、操作 AMA、CVA）；2. 为所有 **G-SIB** 引入杠杆率附加缓冲；3. SMA 由**收入（BI）和历史操作损失**决定（不是预期损失！）；4. **房贷按 LTV** 分级（LTV 高权重高）；5. 未评级敞口借助 **SCRA** 细分；6. 同时适用于股权、大企业、银行的唯有 **SA**。",
          "Output Floor 计算极其直接：\\(\\text{RWA}_{\\text{final}} = \\max(\\text{RWA}_{\\text{Internal}}, 0.725\\times\\text{RWA}_{\\text{SA}})\\)。"
        ],
        figures: [
          {
            id: "gen_64_floor",
            figNum: "补充图 64.1",
            titleZh: "R64 巴塞尔 III 最终版 72.5% 产出下限（Output Floor）约束机制",
            captionZh: "柱状对比展示当内部模型 RWA（60）低于标准法 72.5%（72.5）时如何触发硬性监管地板。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "72.5% 产出下限（Output Floor）核心公式",
        latex: "\\text{RWA}_{\\text{Final}} = \\max\\!\\left(\\text{RWA}_{\\text{Internal Models}},\\; 0.725 \\times \\text{RWA}_{\\text{Standardized Approaches}}\\right)",
        meaning: "确保即使采用全套高级内模的大型全球银行，其风险加权资产总量最多也不得低于按全套标准法算得结果的 72.5%。"
      },
      {
        name: "G-SIB 补充杠杆率缓冲（2017 改革）",
        latex: "\\text{LR}_{\\text{G-SIB Min}} = 3.0\\% + 0.5 \\times \\text{G-SIB Risk-Weighted Buffer}",
        meaning: "若某 G-SIB 风险加权附加缓冲为 2.0%，其非风险加权杠杆率要求需同步提升至 3.0% + 1.0% = 4.0%。"
      }
    ],
    misconceptions: [
      {
        myth: "2017 年巴塞尔 III 最终版为了减负，取消了 IRB 中的 PD/LGD 参数输入下限，并且允许大银行统一使用内部模型来算股权与操作风险。",
        reality: "正好搞反！最终版大幅收缩内部模型——新增并强化了 PD/LGD/EAD 输入参数下限，禁止对股权、金融机构与大企业用 A-IRB/内部法，且彻底废除了操作风险内部模型 AMA。"
      },
      {
        myth: "如果用新标准法算得的住宅按揭贷款价值比（LTV）极高（如 95% 按揭），由于有房子押着，权重会设定得比低 LTV 更低。",
        reality: "LTV 越高说明借款人首付款比例极少、房价微跌就变负资产违约，因此风险权重随 LTV 升高而大幅上调！"
      }
    ],
    terms: [
      { zh: "产出下限", en: "Output Floor (72.5%)", def: "巴塞尔 III 终版核心约束，要求所有采用内部模型的银行总 RWA 不得低于全面应用标准法结果之 72.5%。" },
      { zh: "标准信用风险评估", en: "Standardized Credit Risk Assessment (SCRA)", def: "针对所在辖区不采用或缺少外部评级的银行类敞口，基于尽调与财务偿付能力划分 A/B/C 三级的细化赋权法。" },
      { zh: "贷款价值比", en: "Loan-to-Value Ratio (LTV)", def: "抵押贷款本金金额与抵押房地产评估价值之比；2017 改革据此精细划分按揭风险权重梯度。" }
    ]
  },

  // ==================== READING 65 ====================
  {
    id: 65,
    part: 4,
    partName: "巴塞尔协议与资本流动性监管改革",
    titleZh: "R65 巴塞尔 III 后危机最终版：操作风险标准计量法（SMA）",
    titleEn: "Basel III: Finalizing Post-Crisis Reforms (SMA)",
    los: [
      { id: "LO 65.a", textZh: "详解操作风险标准计量法（SMA）三大支柱：商业指标（BI=ILDC+SC+FC）、分档累进商业指标部分（BIC，Fig 65.1）与内部损失乘数（ILM），并熟练计算操作风险资本。", textEn: "Explain and calculate elements of the new standardized approach (SMA)." },
      { id: "LO 65.b", textZh: "对比 SMA 与早期 BIA、SA 及 AMA 在风险敏感度、内部损失应用与模型依赖上的差异。", textEn: "Compare SMA to earlier BIA, SA, and AMA approaches." },
      { id: "LO 65.c", textZh: "说明收集 10 年高质量内部操作损失数据的总体准则、特殊处理规则（计时损失纳入与维护改进支出排除）及第三支柱排除项披露要求。", textEn: "Describe loss data criteria, timing losses, and Pillar 3 disclosure requirements." }
    ],
    bigIdea: "**SMA 是全书唯一替代 BIA、SA、AMA 的新一代操作风险全球统一标准**。关键不在复杂统计，而在两大计算要点：第一，**商业指标部分（BIC）必须用“分段边际累进”计税法**（10 亿欧以内乘 12%，10–300 亿乘 15%，300 亿以上乘 18%），切忌用最高档税率乘以全额 BI！第二，**第 1 档银行（\\(\\text{BI} \\le 10\\) 亿欧）强制或默认令 \\(\\text{ILM} = 1\\)**；即使允许纳入损失，须收集过去 **10 年**高质量损失并严格遵守**计时损失（Timing Losses）纳入而改良升级/日常维护排除**准则！",
    mindMapNodes: [
      { title: "1. 商业指标 BI（3 年均值）", items: ["\\(\\text{BI} = \\text{ILDC} + \\text{SC} + \\text{FC}\\)（利息租赁股息成分 + 服务成分 + 金融成分）", "特点：利息成分取绝对值防亏损反倒压低资本；服务成分取 Max(收入, 支出) 对外包高手续费同样计入规模！"] },
      { title: "2. 累进计算 BIC（Fig 65.1）", items: ["第 1 档（\\(\\text{BI} \\le 10\\) 亿欧）：\\(0.12 \\times \\text{BI}\\)（且 \\(\\text{ILM}=1\\)）", "第 2 档（\\(10 \\text{亿} < \\text{BI} \\le 300\\) 亿欧）：\\(1.2\\text{亿} + 0.15 \\times (\\text{BI} - 10\\text{亿})\\)", "第 3 档（\\(\\text{BI} > 300\\) 亿欧）：\\(44.7\\text{亿} + 0.18 \\times (\\text{BI} - 300\\text{亿})\\)（注：€1B=10亿, €30B=300亿）"] },
      { title: "3. 损失成分 LC 与内部损失乘数 ILM", items: ["\\(\\text{LC} = 15 \\times \\text{过去 10 年年均高质量操作损失}\\)（最低阈值通常 €2 万）", "\\(\\text{ILM} = \\ln\\!\\left(e - 1 + (\\text{LC}/\\text{BIC})^{0.8}\\right)\\) -> 当 \\(\\text{LC}=\\text{BIC}\\) 时 \\(\\text{ILM}=1\\)", "最终操作风险资本 \\(\\text{ORC} = \\text{BIC} \\times \\text{ILM}\\)（各国监管有权裁量将所有本国银行 \\(\\text{ILM}\\) 一律锁为 1）"] },
      { title: "4. 损失入库准则 & 支柱 3 披露", items: ["纳入：**跨期计时损失（Timing Losses）**引发法律或财务重述应纳入损失库", "排除：事故后的系统升级改进投资、厂房设备日常例行维护合同费用均必须**排除**", "第三支柱强制披露：被获准排除的大额损失**总金额与排除事件数量及理由**、连续 3 年 BI 明细及 10 年年度损失"] }
    ],
    causalChain: [
      { step: "汇总最近 3 年财务数据计算 BI = ILDC + SC + FC", detail: "对资产与手续费收支取绝对值或最大值，克服早年净收入负值扭曲风控之痛。" },
      { step: "套用累进三档边际费率算出基准资本 BIC", detail: "牢记 \\(1.2\\text{亿}\\; (10\\text{亿}\\times 12\\%) + 43.5\\text{亿}\\; (290\\text{亿}\\times 15\\%) = 44.7\\text{亿}\\) 两道分段基数。" },
      { step: "乘以反映 10 年历史损失经验的对数调节因子 ILM", detail: "对历史高频暴雷银行给予 > 1 的资本惩罚，对第 1 档小型机构则直接免算固定 ILM=1。" }
    ],
    sections: [
      {
        num: "65.1",
        titleZh: "SMA 三步精确计算法（Fig 65.1）、方法对比与损失数据披露",
        titleEn: "SMA Three-Step Calculation, Comparisons & Loss Criteria",
        summary: "巴塞尔 III 最终版彻底扫清操作风险第一支柱历史包袱，仅保留单一非模型法——**标准化计量法（SMA）**（见补充图 65.1）。考生须熟练完成三步精确运算：\n• **第一步（求商业指标 BI）**：基于最近三年财报均值加总三大成分：\\(\\text{BI} = \\text{ILDC} + \\text{SC} + \\text{FC}\\)。其中利率部分与股息结合（设置 2.25% 生息资产上限抑制单纯极高息差误判），服务费用与金融交易损益均取**绝对值或最大值（\\(\\max\\)）**，确保哪怕外包大量业务或交易大亏同样推高操作复杂性规模敞口！\n• **第二步（按累进档算 BIC，Figure 65.1）**：切记**边际分段累进计算**（切勿把 500 亿全部乘以 18%！）：\n  - 第 1 档（\\(\\text{BI} \\le 10\\) 亿欧 / €1B）：\\(\\text{BIC} = 0.12 \\times \\text{BI}\\)\n  - 第 2 档（\\(10\\text{亿} < \\text{BI} \\le 300\\) 亿欧 / €1B–€30B）：\\(\\text{BIC} = 1.2\\text{亿} + 0.15\\times(\\text{BI} - 10\\text{亿})\\)\n  - 第 3 档（\\(\\text{BI} > 300\\) 亿欧 / > €30B）：\\(\\text{BIC} = 44.7\\text{亿} + 0.18\\times(\\text{BI} - 300\\text{亿})\\)\n  （快速验算基数：\\(0.12\\times 1 = 0.12\\)B = 1.2 亿；\\(0.12 + 0.15\\times 29 = 4.47\\)B = 44.7 亿！）\n• **第三步（ILM 与最终资本 ORC）**：**\\(\\text{ORC} = \\text{BIC} \\times \\text{ILM}\\)**（注意绝对不是 \\(\\text{BI} \\times \\text{ILM}\\)！）。对于**第 1 档银行（\\(\\text{BI} \\le 10\\) 亿欧）**，内部损失数据不进入计算（**\\(\\text{ILM} = 1\\)**，因此资本直接等于 \\(12\\%\\times\\text{BI}\\)）；对于第 2、3 档银行，\\(\\text{LC} = 15\\times\\text{10 年平均年操作损失}\\)，且监管当局若行裁量权将全辖区锁定使用默认值 \\(\\text{ILM}=1\\) 时，资本同样正好等于 \\(\\text{BIC}\\)！\n\n**SMA 方法对比与损失数据入库/披露（LO 65.b–c）**：SMA 虽然融合了历史损失经验从而比 BIA/SA 更具风险敏感性，但所有参数公式由巴塞尔写死，**它绝不是像 AMA 那样的“基于内部模型的方法”**！建造 10 年损失库时须准确区分：**跨越财务会计期间且由操作差错或法律纠纷引起的重大“计时损失（Timing Losses）”应纳入数据集**；而发生事故之后主动为提升竞争力所做的升级改进开支、以及日常物业设备的普通例行维保费，**一律必须排除**。最后，依据第三支柱披露要求，银行除须详细披露 3 年 BI 子项目和 10 年年度总损失外，对经批准**从损失库排除的项目，必须如实公开被排除损失的总金额以及排除条数与原因说明**。",
        keyPoints: [
          "必考陷阱 1：公式是 \\(\\text{BIC} \\times \\text{ILM}\\)（绝不是 \\(\\text{BI} \\times \\text{ILM}\\)！）。第 1 档（\\(\\text{BI} \\le 10\\) 亿欧）或辖区设定默认 ILM=1 时，\\(\\text{ORC} = \\text{BIC}\\)。",
          "必考陷阱 2：计算 BI = 580 亿欧（即 58B）第 3 档 BIC 时，是 \\(44.7 + 0.18\\times (580-300) = 95.1\\) 亿，千万别傻傻算成 \\(0.18\\times 580 = 104.4\\) 亿！",
          "必考陷阱 3：**计时损失（Timing Losses）纳入损失库**；事后增强改良支出 & 日常维护费用排除；AMA 是内部模型法，而 SMA **不是**内部模型法；第三支柱必须披露排除损失总额和条数（窗口是 **10 年**非 5 年）。"
        ],
        example: {
          title: "原书 & 真题典型阶梯计算：BI = 22 亿欧与 BI = 500 亿欧",
          given: "情形一（S2-Q42）：BI=22 亿欧，ILM=1.3。情形二（S4-Q8）：BI=50 billion（500 亿欧），ILM=1.2。",
          solution: "情形一：\\(\\text{BIC} = 1.2 + 0.15\\times(22-10) = 3.0\\) 亿，\\(\\text{ORC} = 3.0\\times 1.3 = 3.9\\) 亿欧元。\n情形二：\\(\\text{BIC} = 4.47 + 0.18\\times(50-30) = 8.07\\) B，\\(\\text{ORC} = 8.07\\times 1.2 = 9.684\\) B（约 9.68 亿）。"
        },
        figures: [
          {
            id: "fig_65_1",
            figNum: "Figure 65.1",
            titleZh: "SMA 商业指标（BI）三档累进计算简表",
            captionZh: "原书图示：按 10 亿欧元与 300 亿欧元为界分别套用 12%、15% 与 18% 边际系数。",
            kind: "original"
          },
          {
            id: "gen_65_sma_flow",
            figNum: "补充图 65.1",
            titleZh: "R65 操作风险标准化衡量方法（SMA）全链条计算流程",
            captionZh: "梳理三年 BI 加总、三档边际 BIC 累计、15 倍 10 年历史损失 LC 及对数 ILM 最终映射。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "商业指标成分（BIC）分段累进公式（单位：十亿欧元 €B）",
        latex: "\\text{BIC} = \\begin{cases} 0.12\\,\\text{BI}, & \\text{BI} \\le 1 \\\\ 0.12 + 0.15(\\text{BI}-1), & 1 < \\text{BI} \\le 30 \\\\ 4.47 + 0.18(\\text{BI}-30), & \\text{BI} > 30 \\end{cases}",
        meaning: "注：€1B = 10 亿欧元（0.12B = 1.2 亿欧），€30B = 300 亿欧元（4.47B = 44.7 亿欧）；严禁直接用单一最高档系数乘以全部 BI。"
      },
      {
        name: "内部损失乘数（ILM）与最终 SMA 操作资本",
        latex: "\\begin{aligned} \\text{LC} &= 15 \\times \\overline{\\text{Annual Loss}}_{10\\text{yr}}, \\quad \\text{ORC} = \\text{BIC} \\times \\text{ILM} \\\\ \\text{ILM} &= \\ln\\!\\left(e - 1 + \\left(\\frac{\\text{LC}}{\\text{BIC}}\\right)^{0.8}\\right) \\end{aligned}",
        meaning: "当过去 10 年损失使得 LC = BIC 时，括号内为 e，自然对数 ln(e) = 1，故 ILM = 1。"
      }
    ],
    misconceptions: [
      {
        myth: "如果一家大型银行的业务指标（BI）达到 580 亿欧元（超 300 亿的第 3 档），就把 580 亿直接整体乘以第 3 档系数 18% 算出 BIC = 104.4 亿。",
        reality: "SMA 采用类似累进所得税的分段边际计税法：前 10 亿按 12%，10–300 亿部分按 15%，仅超过 300 亿的 280 亿部分按 18%，合算仅得 95.1 亿（差了近 10 亿！）。"
      },
      {
        myth: "在 SMA 下，因业务流程故障跨越两个财年才暴雷调整账务的“计时损失（Timing Losses）”属于会计账目调剂而非真实资金流出，可不入损失库；反倒是事后花钱购买的新系统改进支出可以算作损失。",
        reality: "恰好完全颠倒！重大“计时损失（Timing Losses）”若源自操作风险事件引发重述或法律诉讼风险必须计入损失库；而事故后为改善未来业务的主动升级改良与日常维护支出则必须明确剔除！"
      }
    ],
    terms: [
      { zh: "商业指标", en: "Business Indicator (BI)", def: "基于最近三年财务报表计算的操作风险代理尺度，等于利息租赁股息成分（ILDC）、服务成分（SC）与金融成分（FC）之和。" },
      { zh: "内部损失乘数", en: "Internal Loss Multiplier (ILM)", def: "根据过去 10 年损失成分（LC）与商业指标成分（BIC）相对比例缩放最终操作风险资本的对数系数；第 1 档默认为 1。" },
      { zh: "计时损失", en: "Timing Losses", def: "跨越一个以上会计年度才暴露并引发财务报表负向影响或法律诉讼的重大操作事件，必须计入操作损失数据库。" }
    ]
  }
);
