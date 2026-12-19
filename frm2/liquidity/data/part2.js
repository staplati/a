window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 71 ====================
  {
    id: 71,
    part: 2,
    partName: "日间监控、压测与应急",
    titleZh: "R71 日间流动性风险管理",
    titleEn: "Intraday Liquidity Risk Management",
    los: [
      { id: "LO 71.a", textZh: "识别并解释日间流动性（Intraday Liquidity）的五大用途与六大来源。", textEn: "Identify and explain the uses and sources of intraday liquidity." },
      { id: "LO 71.b", textZh: "讨论日间流动性风险管理的治理架构（四大支柱与三道防线）。", textEn: "Discuss the governance structure of intraday liquidity risk management." },
      { id: "LO 71.c", textZh: "区分追踪日间资金流的六种方法与监控风险水平的四项核心指标。", textEn: "Differentiate between methods for tracking intraday flows and monitoring risk levels." }
    ],
    bigIdea: "即使一家银行在日终结算时资产充裕、资金平衡，如果在白天某个时刻现金流出猛增而突破央行的日间透支限额（Intraday Credit Limit），同样会引发支付瘫痪与系统性风险。本章拆解日间流动性的来源与用途、以第二道防线为核心的治理结构，以及追踪资金流与量化系统性风险的实务指标。",
    mindMapNodes: [
      { title: "5 大用途 (Uses)", items: ["对外电汇（最主要用途，可略微延迟）", "支付清算结算系统 (PCS) 结算", "往来账户 (Nostro) 拨付", "抵押品质押（如保证金交易）", "资产购买与客户放款"] },
      { title: "6 大来源 (Sources)", items: ["现金余额（央行与代理行）", "流入资金流（最主要来源）", "央行日间信贷（最具显性财务成本）", "高流动资产（1 年内近现金）", "隔夜拆借 / 其他期限融资"] },
      { title: "三大管理难点", items: ["日内现金流剧烈波动", "宏观与价格波动触发突然追保", "缺乏跨行实时账户余额数据"] },
      { title: "治理与监控指标", items: ["四大支柱 + 三道防线（重在第二道企业风控）", "6 种资金流追踪法", "4 项风险指标（无担保可用日间信贷/Tier 1 测系统风险）"] }
    ],
    causalChain: [
      { step: "日内收付时点错配", detail: "对外电汇、PCS 结算与追保在日内高频发生，流入资金流可能延迟或成批到达。" },
      { step: "透支触碰硬性限额", detail: "因缺乏实时余额数据，若不及时管控或略微延迟对外支付，极易突破日间透支上限。" },
      { step: "三道防线主动治理", detail: "在企业风控（第二道防线）主导下，将结算风险明确纳入风险偏好并联动 IT 与司库。" },
      { step: "系统性指标闭环监控", detail: "通过日最大使用量、无担保可用信贷/一级资本与支付吞吐量持续监测并防范外溢。" }
    ],
    sections: [
      {
        num: "71.1",
        titleZh: "日间流动性的五大用途、六大来源与三大挑战",
        titleEn: "Uses, Sources & Key Challenges of Intraday Liquidity",
        summary: "**五大用途（Uses）**：\n1. **对外电汇（Outgoing Wire Transfers）**：**日间流动性最主要的用途**。行内电汇通常提前 1-2 天可知，客户电汇往往不可预测。全天平稳发生，为严守零例外日间透支限额，必要时可略微延迟或控制对外付款，待流入资金冲减透支后再释放。\n2. **支付清算与结算系统（PCS）结算**：通常每日临近营业结束结算一次（净流入或净流出）；同日结算较难预测，多日结算较易预测。\n3. **往来账户（Nostro Accounts）拨付**：本行在国外代理行开设的外币账户；证券结算较易预测，客户活动较难预测。\n4. **抵押品质押（Collateral Pledging）**：如保证金交易需获取并质押担保品导致现金流出，依赖交易量与日价格波动预测。\n5. **资产购买与资金投放**：含投资证券、固定资产（易预测）和客户新贷款/额度提取（难预测）。\n\n**六大来源（Sources）**：\n1. **现金余额**：存放于央行及代理行的现金；2. **流入资金流（Incoming Funds Flow）**：含客户回款与金融市场基础设施（FMU）结算，是**最主要的来源**（即时或批量到达）；3. **央行日间信贷（Intraday Credit）**：日内临时透支、日终必须归零；部分需**显性支付利息**，部分需质押高质量资产（机会成本）——在主要来源中**最可能产生最大显性财务成本**；4. **高流动资产**：1 年内近现金工具（货币市场工具、定存、短期国债）；5. **隔夜拆借**：次日偿还，需权衡资金冗余与不足成本；6. **其他期限融资**：如一周或一月，仅作补充/偶发来源。\n\n**三大核心挑战**：现金流日度剧烈波动、宏观及证券价格波动引发突发追保或央行政策冲击、**缺乏跨账户实时余额数据**（资产本身信用质量极高，通常**不是**制约因素）。",
        keyPoints: [
          "最主要用途 = 对外电汇（Outgoing wire transfers）；最主要来源 = 流入资金流（Incoming funds flow）。",
          "最大显性财务成本来源 = 央行日间信贷（Intraday credit，可能直接计息）。",
          "日间流动性管理难题包括现金流波动、证券价格波动和实时数据缺失，但不包括高流动性资产信用质量差。"
        ],
        figures: [
          {
            id: "gen_71_intraday_flow",
            figNum: "补充图 71.1",
            titleZh: "日间流动性来源、用途与风险监控全景",
            captionZh: "一览 6 大资金来源、5 大用途、三大难点与 4 项核心风险监控指标。",
            kind: "generated"
          }
        ]
      },
      {
        num: "71.2",
        titleZh: "治理架构、资金流追踪与风险水平监控",
        titleEn: "Governance Structure, Flow Tracking & Risk Metrics",
        summary: "**健全治理架构覆盖四大领域**：1. **主动风险管理**（将结算与系统性风险正式纳入风险偏好）；2. **融入全行风险治理（三道防线）**：第一道司库（Treasury）、第二道**企业风险管理（Corporate Risk Management，核心专业强调所在）**、第三道内部审计（Internal Audit）；监督委员会需平衡纳入司库与 IT 人员（注意 IT 本身不是一道防线）；3. **风险评估**（重点评估结算风险及内部控制有效性）；4. **风险计量与监控**（从“提供给客户的日间信贷金额”与“银行自身使用的日间信贷金额”双向监控；技术进步后可将央行日间透支费精准回溯转嫁给透支客户）。\n\n**六种日间资金流追踪方法**：总支付额（Total payments，记录每笔金额、时间、付收款方）、其他现金交易（各 FMU 证券结算账户与担保品余额）、结算头寸（与 FMU 的截止时点与大额头寸）、时间敏感性义务（晚付哪怕同日也招致罚金）、对客户和对手的总日间授信额度、银行自身可用及已用日间信贷总额。\n\n**四项风险水平监控指标**：\n1. **日最大日间流动性使用量**：当日最负余额除以日间信贷额度（承诺或非承诺），可事后汇总无需实时数据。\n2. **日间信贷与一级资本之比（Intraday Credit Relative to Tier 1 Capital）**：对比总信贷与无担保信贷，**无担保且可用（而非已用）日间信贷与一级资本之比**是最适合衡量银行**系统性风险 / 日间结算风险**的指标。\n3. **客户日间信贷使用率**：客户最高日间借款除以授信额度，识别长期透支客户并追责/收费。\n4. **支付吞吐量（Payment Throughput）**：监测日内各时段对外支付占比，防逾期违约并识别高峰支付期（也可用最大日间信贷使用量占与该 FMU 总交易额比例衡量 FMU 效率）。",
        keyPoints: [
          "必考三道防线：治理强调第二道防线（企业风险管理 Corporate Risk Management）的专业能力；IT 不是三道防线之一。",
          "系统性风险核心指标：无担保且**可用**日间信贷 / 一级资本（Tier 1 Capital）。",
          "追踪 vs 监控区分：“总支付额（Total payments）”属于追踪资金流方法，其余三项（日最大使用量、相对一级资本比、客户使用率、支付吞吐量）属于监控风险水平指标。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "日最大日间流动性使用率",
        latex: "\\text{Daily Max Usage} = \\frac{|\\min_{t} \\text{Balance}_t|}{\\text{Credit Line Limit}}",
        meaning: "取当日所有现金账户合并后的最负余额绝对值除以承诺或非承诺信贷额度，可事后统计而无需强依赖实时数据。"
      },
      {
        name: "系统性日间结算风险代理指标",
        latex: "\\text{Systemic Ratio} = \\frac{\\text{Unsecured and Available Intraday Credit}}{\\text{Tier 1 Capital}}",
        meaning: "质押合格担保品可降低结算风险；分母采用一级资本，衡量极端情境下银行对市场的外溢冲击。"
      }
    ],
    misconceptions: [
      {
        myth: "在日间流动性治理的三道防线中，IT 部门属于核心防线并主导风险政策制定。",
        reality: "标准三道防线为司库（第一道）、企业风险管理（第二道，核心强调）、内部审计（第三道）；IT 参与监督委员会但本身不是防线。"
      },
      {
        myth: "衡量系统性风险应采用“已使用的有担保日间信贷除以一级资本”。",
        reality: "教材明确规定应使用**无担保且可用（unsecured and available，而非 used）**日间信贷除以一级资本。"
      }
    ],
    terms: [
      { zh: "往来账户", en: "Nostro Accounts", def: "本行在外国代理行开设的外币账户，用于办理当地货币支付与证券结算。" },
      { zh: "日间信贷", en: "Intraday Credit", def: "央行在日内向银行提供的临时透支额度，营业日结束前必须结清归零。" },
      { zh: "支付吞吐量", en: "Payment Throughput", def: "衡量一天中不同时段已完成对外支付占总支付的比例，确保满足 FMU 截止时间规定。" },
      { zh: "金融市场基础设施", en: "Financial Market Utilities (FMUs)", def: "负责大额支付、清算与证券结算的核心系统，银行需严格监测其在各 FMU 的时效性义务。" }
    ]
  },

  // ==================== READING 72 ====================
  {
    id: 72,
    part: 2,
    partName: "日间监控、压测与应急",
    titleZh: "R72 流动性监控",
    titleEn: "Monitoring Liquidity",
    los: [
      { id: "LO 72.a", textZh: "区分确定性（Deterministic）与随机性（Stochastic）现金流，并给出各自示例。", textEn: "Differentiate between deterministic and stochastic cash flows and provide examples." },
      { id: "LO 72.b", textZh: "描述并识别流动性期权（Liquidity Options）实例，解释其对银行流动性头寸与管理的影响。", textEn: "Describe and identify examples of liquidity options and explain their impact." },
      { id: "LO 72.c", textZh: "描述并应用流动性风险、资金成本风险、流动性生成能力（LGC）、预期流动性（TSL）及在险现金流（CFaR）。", textEn: "Describe and apply liquidity risk, funding cost risk, LGC, expected liquidity, and CFaR." },
      { id: "LO 72.d", textZh: "解读预期现金流期限结构（TSECF）与累计预期现金流期限结构（TSECCF）。", textEn: "Interpret the term structure of expected cash flows and cumulative cash flows." },
      { id: "LO 72.e", textZh: "讨论可用资产交易对现金流和流动性生成能力（TSAA/TSLGC/TSECCF）的影响。", textEn: "Discuss the impact of available asset transactions on cash flows and LGC." }
    ],
    bigIdea: "银行的现金流远非整齐划一的固定账单，而是交织着时间与金额双重随机性，并内嵌着客户随时行权的流动性期权。本章构建一套严密的量化期限结构仪表盘：将合同与行为现金流汇总为 **TSECCF**，叠加非合同流动性生成能力 **TSCLGC** 得到预期流动性 **TSL(e)**，并用 **CFaR/TSLaR** 刻画尾部冲击、用 **TSAA（占有权决定可用性）** 追踪可质押资产池。",
    mindMapNodes: [
      { title: "现金流双维度矩阵", items: ["时间：确定 vs 随机", "金额：确定 vs 随机（信用/行为/挂钩/新业务）", "新发债务/续期：时间确定、金额随机", "违约回收/美式期权/早偿：时间金额双随机"] },
      { title: "流动性期权特征", items: ["客户行权出于“流动性便利”，而非必然盈利", "实例：授信额度提款/活期取款/按揭早偿", "双影响：资产负债规模变动 + 利差损益"] },
      { title: "期限结构体系", items: ["TSECF（到期阶梯）-> TSECCF（累计）", "TSLGC（AS/RP/USF）-> TSCLGC（累计）", "TSL(e) = TSECCF + TSCLGC（须恒为正）", "CFaR / TSLaR（均值与下界极端差）"] },
      { title: "TSAA 与交易影响", items: ["核心铁律：占有权决定可用性，而非所有权", "增加 TSAA：逆回购/买断返售/借券", "减少 TSAA：回购/卖断回购/出借证券"] }
    ],
    causalChain: [
      { step: "刻画合同与随机现金流", detail: "按时间与金额梳理固定、信用、行为（流动性期权）、指数挂钩与新业务五类现金流。" },
      { step: "合成预期与累计现金流", detail: "建立 TSECF 并按日累加为 TSECCF；若某期 TSECCF 为负，预示破产前兆。" },
      { step: "评估流动性生成能力 LGC", detail: "统计资产出售 AS、回购 RP（缩表/中性）及无担保融资 USF（扩表），合成 TSL(e)。" },
      { step: "管理可用资产池 TSAA", detail: "跟踪回购、借券等交易对占有权与现金流的影响，确保极端负向冲击下 TSLaR 可控。" }
    ],
    sections: [
      {
        num: "72.1",
        titleZh: "确定性与随机性现金流矩阵及流动性期权",
        titleEn: "Deterministic vs. Stochastic Cash Flows & Liquidity Options",
        summary: "任何现金流均按**时间**和**金额**两维度划分（详见原书 **Figure 72.1**）。时间上分为确定（已知时点）与随机（不确定时点）；金额上分为确定（固定金额）与随机，其中随机金额细分为四类：\n1. **信用相关（Credit Related）**：客户违约致现金流缺失、违约净现值回收（时间与金额均随机）；\n2. **行为相关（Behavioral）**：客户提前还贷、活期取款、授信额度提取（时间与金额均随机）；\n3. **指数/或有挂钩（Indexed/Contingent）**：欧式期权行权支付、无风险浮息债票息（时间确定、金额随机）；**美式期权行权**（时间与金额均随机）；\n4. **新业务（New Business）**：到期合同续期与**银行发行新债**（时间确定、金额随机）；新发贷款、新吸收存款与新购资产（时间与金额均随机）。\n\n**流动性期权（Liquidity Option）**是持有人按约定条件向银行交付或提取现金的权利，如客户**随时提款的信用额度**、**活期储蓄取款**、**按揭提前还款**。它与标准金融期权的关键区别在于：标准金融期权仅在实值盈利时行权，而**流动性期权的行权由流动性需求驱动，行权本身未必在财务上盈利**（例如客户利差收窄仍为便利而动用额度）。行权产生双重影响：一是资产负债表规模变动（提款或还款金额）；二是财务盈亏（初始合同利率/利差与行权时市场利率/利差之差）。",
        keyPoints: [
          "必考 Figure 72.1：银行发行新债 = 时间确定、金额随机（并非双随机）；客户违约回收/美式期权/按揭早偿 = 时间与金额双随机。",
          "流动性期权 vs 金融期权：金融期权行权与盈利挂钩；流动性期权因便利/缺钱而行权，可能盈利也可能不盈利。"
        ],
        figures: [
          {
            id: "fig_72_1",
            figNum: "Figure 72.1",
            titleZh: "确定性与随机性现金流分类矩阵",
            captionZh: "原书图示：按时间与金额双维度完整列举固定、信用、行为、挂钩及新业务五大类现金流示例。",
            kind: "original"
          }
        ]
      },
      {
        num: "72.2",
        titleZh: "现金流期限结构、LGC、TSL(e) 与 CFaR/TSLaR",
        titleEn: "TSECF, TSECCF, LGC, TSL(e) & Cash Flow at Risk",
        summary: "将普通业务、新业务与续期等合同现金流按日期汇总正负预期值形成**预期现金流期限结构（TSECF，又称到期阶梯 maturity ladder）**，按时间累加即得**累计预期现金流期限结构（TSECCF）**。某单日净流量可为负，但只要前期累计为正且足以覆盖仍可安全度过；一旦 TSECCF 转负即成为破产预警。\n\n**流动性风险双维度**：**定量流动性风险**（未来收到低于预期的现金流，内含以低于公允价变卖资产的市场流动性风险）与**资金成本风险（Funding Cost Risk）**（必须支付高于预期的无风险利差才能筹资）。二者共同构成经济损失。\n\n**流动性生成能力（LGC）**指合同以外产生正现金流的能力，是弥补 TSECCF 负值的主要工具。来源分两类：**资产负债表扩张**（发行新债、提用授信、新增存款——即无担保融资 **USF**）与**资产负债表收缩/中性**（资产出售 **AS**、回购质押 **RP**——实质即资产负债表流动性 BSL）。LGC 也可分为证券关联型（有担保/BSL）与非证券关联型（无担保）。\n\n**预期流动性期限结构（\\(\\text{TSL}_e\\)）= TSECCF + TSCLGC**（机构存续要求任一时点 \\(\\text{TSL}_e > 0\\)）。考虑随机波动后，**在险现金流（CFaR）**衡量极端正/负现金流与期望值之差；**在险流动性期限结构（TSLaR）**度量置信度 \\(1-\\alpha\\) 下平均预期水平与极端下界现金流之间的缺口。",
        keyPoints: [
          "TSECF/TSECCF 模型必须纳入随机现金流、负债展期、行为/流动性期权调整及违约相关性。",
          "资金成本风险关键词：高于预期的借贷利率/利差（而非单纯无法卖出资产）。",
          "AS（资产出售）与 RP（回购）使资产负债表收缩或持平；USF（无担保融资）使资产负债表扩张。"
        ],
        example: {
          title: "TSECCF 与 TSL(e) 计算（原书双例题）",
          given: "例1（King Bank）：年初资产 \\(\\$125\\text{M}\\)（利率 6%）、负债 \\(\\$75\\text{M}\\)（利率 5%），第 1 年末资产到期 \\(\\$25\\text{M}\\)，第 2 年末负债到期 \\(\\$15\\text{M}\\)（不考虑利息再投资）。\n例2（Leland Bank）：第 1-5 年 TSECF 为 3.9, 5.8, 18.2, -6.9, 2.5；TSCLGC 为 0, 2.0, 2.0, 4.8, 4.8。",
          solution: "例1：第 1 年 TSECCF \\(= 25 + 125\\times 6\\% - 75\\times 5\\% = 25 + 7.5 - 3.75 = \\$28.75\\text{M}\\)；第 2 年 TSECCF \\(= 28.75 + 100\\times 6\\% - 15 - 75\\times 5\\% = 28.75 + 6 - 15 - 3.75 = \\$16.00\\text{M}\\)。\n例2：TSECCF 逐年累加为 3.9, 9.7, 27.9, 21.0, 23.5；TSL(e) = TSECCF + TSCLGC 依次为 3.9, 11.7, 29.9, 25.8, 28.3。"
        },
        figures: [
          {
            id: "gen_72_tsl_tsecf",
            figNum: "补充图 72.1",
            titleZh: "现金流期限结构合成架构: TSECCF + TSCLGC = TSL(e)",
            captionZh: "结合 Leland Bank 算例展示合同现金流与 LGC 叠加，以及 TSLaR 极端风险刻画。",
            kind: "generated"
          }
        ]
      },
      {
        num: "72.3",
        titleZh: "可用资产期限结构（TSAA）与八类交易影响",
        titleEn: "Term Structure of Available Assets (TSAA)",
        summary: "**TSAA** 用于监控银行可动用产生流动性的资产池，其**核心铁律是：占有权（Possession）而非所有权（Ownership）决定资产是否可用于流动性抵押**。\n\n**增加 TSAA 的交易**（银行获得资产占有权）：**逆回购（Reverse Repo）**（银行付出现金、对手拥有所有权但银行占有证券，故影响 TSAA 和 TSECF/TSECCF，不直接影响 TSLGC）；**买断返售（Buy/Sellback）**（所有权与占有权均转给银行）；**借入证券（Security Borrowing）**（银行占有但不付现金，仅到期付息费影响 TSECF/TSECCF）。\n\n**减少 TSAA 的交易**（银行让渡资产占有权）：**回购（Repo）**（银行留所有权但失占有权，TSAA 降、TSLGC 增、期间票息仍归银行故不影响 TSECF/TSECCF）；**卖断回购（Sell/Buyback）**（所有权与占有权均转给对手）；**出借证券（Security Lending）**（失占有权但获手续费收入，TSAA 降、TSLGC 不变、费用增 TSECF/TSECCF）。完整 8 类交易对照见原书 **Figure 72.2**。",
        keyPoints: [
          "必考铁律：占有权（Possession）驱动 TSAA 可用性，而非法律所有权。",
          "Figure 72.2 唯一“No”项记忆：回购（Repo）对 TSECF/TSECCF 的资产票息现金流为 **No**（票息仍归银行）；融出证券（Security Lending）对 TSLGC 为 **No**。"
        ],
        figures: [
          {
            id: "fig_72_2",
            figNum: "Figure 72.2",
            titleZh: "八类资产与融资交易对 TSAA、TSLGC 和 TSECCF 的影响矩阵",
            captionZh: "原书图示：逐一列明资产买/卖、回购/逆回购、卖断/买断回购、借/贷证券的占有权、所有权与三大指标变动。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "累计预期现金流与预期流动性期限结构",
        latex: "\\text{CF}(t_0, t_a, t_b) = \\sum_{i=a}^{b} \\left(\\text{cf}_e^+(t_0, t_i) + \\text{cf}_e^-(t_0, t_i)\\right), \\qquad \\text{TSL}_e = \\text{TSECCF} + \\text{TSCLGC}",
        meaning: "所有期限节点上的 TSECCF 加总累积流动性生成能力 TSCLGC 须持续为正。"
      },
      {
        name: "在险现金流（CFaR）与在险流动性（TSLaR）",
        latex: "\\text{cfaR}_{1-\\alpha}^-(t_0, t_i) = \\text{cf}_{1-\\alpha}^-(t_0, t_i; x) - \\text{cf}_e(t_0, t_i; x)",
        meaning: "度量特定置信水平下极端负向现金流相对于预期平均值的偏离量。"
      },
      {
        name: "可用资产期限结构（TSAA）",
        latex: "\\text{TSAA}(t_0, t_b) = \\left\\{ \\sum_{m=1}^{M} A_m^P(t_0),\\; \\sum_{m=1}^{M} A_m^P(t_1),\\; \\dots,\\; \\sum_{m=1}^{M} A_m^P(t_b) \\right\\}",
        meaning: "\\(A_m^P(t_i)\\) 为时点 \\(t_i\\) 银行实际**占有**（Possession）的第 \\(m\\) 项资产数量。"
      }
    ],
    misconceptions: [
      {
        myth: "只要银行拥有某笔国债的法律所有权，即使已通过回购质押出去，依然可以计入 TSAA。",
        reality: "可用性由**占有权**决定；回购质押后对手占有国债，银行无法再动用，TSAA 必须扣减。"
      },
      {
        myth: "TSECF 和 TSECCF 只纳入确定性合同现金流，随机现金流放在其他模型里单独计算。",
        reality: "现实中大量现金流是随机的，TSECF/TSECCF 建模必须涵盖随机现金流、负债展期、行为期权调整及违约相关性。"
      },
      {
        myth: "客户只有在能赚取正价差利润时才会动用银行授信额度这一流动性期权。",
        reality: "流动性期权的行权核心驱动是流动性便利与资金需求，即便融通成本高于市场水平，急需现金时依然会行权。"
      }
    ],
    terms: [
      { zh: "流动性期权", en: "Liquidity Option", def: "客户按预设条款向银行存入或提取现金的权利，行权由流动性需求而非单纯盈利驱动。" },
      { zh: "流动性生成能力", en: "Liquidity Generation Capacity (LGC)", def: "合同现金流以外，银行通过卖资产（AS）、回购（RP）或无担保融资（USF）创造正现金流的能力。" },
      { zh: "预期现金流期限结构", en: "TSECF (Maturity Ladder)", def: "按到期日依次排列的预期正负现金流集合。" },
      { zh: "可用资产期限结构", en: "TSAA", def: "基于银行实际占有权汇总的各时点可用于质押变现的资产集合。" }
    ]
  },

  // ==================== READING 73 ====================
  {
    id: 73,
    part: 2,
    partName: "日间监控、压测与应急",
    titleZh: "R73 交易商银行的倒闭机制",
    titleEn: "The Failure Mechanics of Dealer Banks",
    los: [
      { id: "LO 73.a", textZh: "比较并对比交易商银行经营的主要业务线及各业务线面临的风险因素。", textEn: "Compare and contrast the major lines of business in which dealer banks operate and the risk factors they face." },
      { id: "LO 73.b", textZh: "识别可能引发交易商银行流动性危机的情形，并解释可缓释这些风险的应对机制。", textEn: "Identify situations that can cause a liquidity crisis at a dealer bank and explain responses." },
      { id: "LO 73.c", textZh: "评估旨在缓解大型交易商银行个体及系统性风险的政策措施。", textEn: "Assess policy measures that can alleviate firm-specific and systemic risks related to large dealer banks." }
    ],
    bigIdea: "大型交易商银行（如倒闭前的雷曼与贝尔斯登）表面看是投行与衍生品中介，但本质上同时充当回购市场借款人、OTC 衍生品对手、主经纪商与商业银行；一旦市场对其偿付能力产生动摇，四大新型挤兑通道会同时抽取现金与抵押品，其系统破坏力远超传统储蓄挤兑。",
    mindMapNodes: [
      { title: "五大核心业务线", items: ["OTC 衍生品中介（匹配账簿，互为对手）", "短期回购融资（危机前杠杆 > 30 倍）", "投行承销与商品业务", "主经纪商 Prime Brokerage（对冲基金）", "表外载体 SPE/SIV 与传统商业银行"] },
      { title: "范围不经济", items: ["规模经济：IT/营销/金融创新", "范围不经济：风险管理与公司治理"] },
      { title: "四大新型挤兑机制", items: ["OTC 衍生品对手要求 Novation/对冲/平值化", "回购债权人拒绝展期并强售抵押品", "主经纪商对冲基金撤回现金与抵押证券", "清算银行取消日间透支（完全抵消权）"] },
      { title: "危机后政策防线", items: ["中央清算对手方 CCP（仅限标准化衍生品）", "三方回购公用设施与应急银行", "2008 TARP -> 2009 PPIP（缓释逆向选择）", "提高资本含表外 + 过桥银行 Bridge Bank"] }
    ],
    causalChain: [
      { step: "高杠杆与表外风险失控", detail: "以隔夜回购支撑长期次贷抵押物，通过 SIV 规避资本要求，范围不经济致董事会无法有效监控。" },
      { step: "偿付能力遭质疑", detail: "房价下跌引发 SIV 违约，银行出于声誉被迫表外回表救助，市场信心崩塌。" },
      { step: "三方抽血加速流动性枯竭", detail: "衍生品对手请求 Novation 抽走现金抵押品，回购方停续，对冲基金集体逃离主经纪商。" },
      { step: "丧失清算权导致瞬间破产", detail: "清算银行（如摩根大通之于雷曼）行使完全抵消权并拒绝日间垫付，触发最终倒闭。" }
    ],
    sections: [
      {
        num: "73.1",
        titleZh: "交易商银行五大业务线与范围不经济",
        titleEn: "Dealer Bank Business Lines & Diseconomies of Scope",
        summary: "大型交易商银行在控股公司伞盖下跨界经营多种业务：\n1. **OTC 衍生品市场（利率互换、CDS、CDO、CMO）**：采用“匹配账簿（matched book）”转移风险，交易对手往往是**其他大型交易商银行**，单家出险迅速引发系统性传染与破产摩擦成本。\n2. **短期回购市场**：危机前依赖隔夜回购为机构债、国债、按揭及 CDO 融资，几乎无需额外资本，杠杆率逾 30 倍；一旦抵押品质疑导致拒续，债权人被迫急售抵押品形成踩踏。\n3. **投资银行业务**：一级市场承销（买断后分销）、并购顾问及商品贸易，偿付能力受疑时发行人抽离业务加剧现金流入中断。\n4. **主经纪商（Prime Brokerage）**：为对冲基金提供托管、清算、融券与现金管理。危机时对冲基金要求以证券质押借现金，而交易商已无法用该证券向外界融资；客户集体逃离导致抵押池枯竭。\n5. **表外融资载体（SPE/SIV）与商业银行**：向 SPE 出售按揭分散风险；但 SIV 用短债买长按揭且危机前不计最低资本，2007 年地产暴跌后银行出于声誉被迫自愿救助。危机前交易商银行既无法使用美联储贴现窗口，也无联邦存款保险。\n\n**范围不经济（Diseconomies of Scope）**：大型银行控股公司在**信息技术、营销和金融创新**上可能享有范围经济，但在**风险管理和公司治理**上暴露出显著的**范围不经济**——高管与董事会根本无法完全理解并控制内部庞杂的高杠杆冒险活动。",
        keyPoints: [
          "必考选择题：大型银行控股公司带来范围不经济（diseconomies of scope）的领域是**风险管理与公司治理**，而非技术/营销/创新。",
          "分散按揭等单一资产类别敞口的典型方式是打包出售给**特殊目的实体（SPE）**。"
        ],
        figures: []
      },
      {
        num: "73.2",
        titleZh: "四大新型挤兑机制与系统性风险政策措施",
        titleEn: "Liquidity Crisis Mechanics & Policy Measures",
        summary: "传统银行挤兑源于储户提款；**交易商银行新型挤兑**的四大加速机制为：\n1. **OTC 衍生品对手减敞口**：通过借款、新签反向对冲合约、要求实值期权改为平值提取现金、或请求**合同更替（Novation）**将头寸转给另一家交易商（贝尔斯登曾拒绝 Novation 请求，反而加剧恐慌并导致现金抵押品外流）。若银行勉强报出有竞争力的买入价试图彰显实力，反而会被接受并被迫掏出现金。\n2. **回购债权人出逃**：拒续隔夜回购并立即抛售抵押品。应对方式：建立备用银行授信、持有现金及高流动资产、**负债期限阶梯化（Laddering）**避免集中到期。2008 年美联储设一级交易商信贷便利（PDCF），雷曼倒闭后摩根士丹利与高盛转型银行控股公司以获取贴现窗口与 FDIC 保障。\n3. **主经纪商客户流失**：英国允许混同客户资产，美国要求将客户资金汇入独立于自营的账户池（仍可用 A 客户现金满足 B 客户需求）。客户集中撤离引发全市场抵押品荒，对冲基金由此转向多元化主经纪商与托管行。\n4. **丧失清算结算特权（最终崩盘）**：雷曼倒闭当日，清算行**摩根大通（JPMorgan Chase）**行使“**完全抵消权（Full Right of Offset）**”，用雷曼现金抵扣敞口并拒绝执行任何令余额变负的日间付款，直接迫使雷曼破产。\n\n**关键政策改革措施**：\n- **中央清算对手方（CCP）**：将标准化 OTC 衍生品转入 CCP，有效隔绝单一交易商违约传染；但**无法解决高度定制化衍生品**（如 AIG 臭名昭著的定制 CDS）。\n- **三方回购公用设施（Tri-Party Repo Utility）与应急银行（Emergency Bank）**：减少利益冲突、获准接入贴现窗口以隔离清算行风险并有序平仓。\n- **2009 公私投资伙伴计划（PPIP，属 2008 TARP 旗下）**：缓解“有毒资产”市场**逆向选择（Adverse Selection）**，通过提供**低于市场利率的融资**并**吸收预设水平以上亏损**补贴竞购者（**绝不是**强迫贱卖非流动资产！）。\n- **资本监管与过桥银行（Bridge Bank）**：将表外敞口纳入资本约束、分离三方回购与清算账户；对“大而不倒”机构适用类似传统银行的过桥银行接管处置机制。",
        keyPoints: [
          "必考陷阱：中央清算（CCP）可缓解**标准化** OTC 衍生品风险，但对定制化合约（如 AIG）无效；Novation 转单本身会抽走交易商现金抵押品、**加剧**危机。",
          "TARP/PPIP 目的：低息融资 + 承担超额亏损 + 缓解逆向选择；**不包含**“强制抛售非流动资产以发现真实价格”。",
          "传统储户取款并非交易商银行新型挤兑中最核心加速项；最致命的是回购停续、主经纪商流失、衍生品 Novation 与丧失清算权。"
        ],
        figures: [
          {
            id: "gen_73_dealer_run",
            figNum: "补充图 73.1",
            titleZh: "交易商银行四大挤兑加速链与制度防线",
            captionZh: "从高杠杆与范围不经济起笔，全景还原四大抽血通道及 CCP、三方回购公用设施、应急银行与 PPIP 应对防线。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "未质押自由资产比率（抗挤兑韧性代理指标）",
        latex: "\\text{Unencumbered Asset Ratio} = 1 - \\frac{\\text{已用作抵押的金融工具}}{\\text{所持有金融工具总额}}",
        meaning: "用作回购抵押的资产比例越高（自由资产越低），在偿付能力遭质疑时越容易陷入流动性危机。"
      }
    ],
    misconceptions: [
      {
        myth: "通过 Novation（合同更替）将衍生品转移给另一家交易商银行，可以缓解原交易商银行的流动性危机。",
        reality: "Novation 会导致原交易商银行的现金抵押品被抽走并转移至新交易商，反而加剧其流动性压力并释放负面信号。"
      },
      {
        myth: "2008 年 TARP/PPIP 计划的核心目标之一是强迫金融机构尽快抛售非流动有毒资产以发现真实市价。",
        reality: "强迫抛售只会加重危机；PPIP 旨在通过低息融资和分担亏损吸引买方、缓解逆向选择。"
      }
    ],
    terms: [
      { zh: "范围不经济", en: "Diseconomies of Scope", def: "大型金融集团在风控与公司治理层面因业务过于庞杂反而效率下降、难以全面管控风险。" },
      { zh: "合同更替", en: "Novation", def: "衍生品交易对手将其与原交易商的合约转移至另一家信用更佳交易商银行的机制。" },
      { zh: "完全抵消权", en: "Full Right of Offset", def: "清算行在对手信用受疑时扣留其账户现金以抵销敞口并拒绝日间超支支付的法律权利。" },
      { zh: "公私投资伙伴计划", en: "PPIP", def: "美国财政部 2008 TARP 框架下的救市计划，提供低息融资并吸收超额损失以缓解有毒资产逆向选择。" }
    ]
  },

  // ==================== READING 74 ====================
  {
    id: 74,
    part: 2,
    partName: "日间监控、压测与应急",
    titleZh: "R74 流动性压力测试",
    titleEn: "Liquidity Stress Testing",
    los: [
      { id: "LO 74.a", textZh: "区分各类流动性：融资、运营、战略、应急与受限流动性。", textEn: "Differentiate between funding, operational, strategic, contingent, and restricted liquidity." },
      { id: "LO 74.b", textZh: "通过流动性资产缓冲（Liquid Asset Buffer）估算应急流动性。", textEn: "Estimate contingent liquidity via the liquid asset buffer." },
      { id: "LO 74.c", textZh: "讨论流动性压力测试设计议题（范围、情景构建、假设、输出、治理及与其他风险模型的整合）。", textEn: "Discuss liquidity stress test design issues including scope, scenarios, assumptions, outputs, governance, and integration." }
    ],
    bigIdea: "流动性压力测试旨在量化极端情景下机构能撑多久、需要多少高质量“应急流动性缓冲”。它不仅是一道简单的加减法，更是一套贯穿法人跨境隔离、情景设计（历史/假设/反向）、GIGO 假设管控、ALCO 与三道防线治理以及与资本压测/ALM/FTP 深度耦合的系统工程。",
    mindMapNodes: [
      { title: "融资流动性四大子类", items: ["运营流动性（日常清算，不可挪用）", "应急流动性（压测核心，高质资产缓冲）", "战略流动性（并购/资本支出，极端可调拨）", "受限流动性（已质押等预设用途，不可动用）"] },
      { title: "压力流动性资产缓冲", items: ["正常高流动资产缓冲", "减：压力流出（提款/追保/断贷）", "加：压力流入（还款/到期/剩余额度提用）"] },
      { title: "情景与六大假设", items: ["历史情景 / 假设情景（系统/特质/混合）/ 反向压测", "6 大假设：折扣率、存款流失、无担保批发、抵押品、其他或有、业务缩减", "存款流失共同行为因子：关系持续时间"] },
      { title: "输出、治理与整合", items: ["至少每季度一次，4 类交付输出", "ALCO + 一线司库 + 二线风控 + 三线内审 + 模型风控", "整合对象：资本压测 / ALM / FTP"] }
    ],
    causalChain: [
      { step: "界定测试范围与基准", detail: "从合并层面出发，识别境外子公司资金转移限制与币种兑换障碍，必要时单独建模。" },
      { step: "设定情景与分层行为假设", detail: "兼顾历史、假设（系统/特质/混合）与反向压测；重点建模最大威胁“存款流失”。" },
      { step: "测算压力缓冲与四类输出", detail: "输出假设说明、当期战术/结构指标（30天 vs 12月）、未来头寸与资本表现。" },
      { step: "治理问责与跨模型联动", detail: "由 ALCO 批准、内审定期检查（而非执行测试），并将缓冲成本通过 FTP 回传业务线。" }
    ],
    sections: [
      {
        num: "74.1",
        titleZh: "五大流动性定义与压力资产缓冲测算",
        titleEn: "Types of Liquidity & Stressed Liquidity Asset Buffer",
        summary: "**融资流动性（Funding Liquidity）**下辖四大子类别：\n1. **运营流动性（Operational）**：日常支付清算所需资金（因运营波动需备额外现金），**不可用于非运营负债**；\n2. **应急流动性（Contingent）**：在压力情景下满足一般负债的高质量流动资产与授信额度，是**流动性压力测试估算的核心**；\n3. **战略流动性（Strategic）**：为潜在投资机会（固定资产购置、并购）预留的资金；虽非专为压力设，但最具流动性的部分**必要时可调拨支持应急**；\n4. **受限流动性（Restricted）**：具有预设特定用途的流动资产（如**已质押作担保**），不可用于一般运营。\n\n**压力流动性资产缓冲（Stressed Liquidity Asset Buffer）**估算公式为：正常高流动资产缓冲 - 压力现金流出 + 压力现金流入。正常缓冲资产必须能抵御最极端冲击（低信用与市场风险、易估值、深市场）。常见压力流出：零售存款流失、有/无担保融资中断、衍生品追保与提前结算、提前偿债；常见压力流入：到期投资回流、客户偿贷、动用**剩余可用**授信额度（注意：若题目写“1 亿美元额度已动用 1000 万”，则剩余可用 **9000 万**才是流入！）。",
        keyPoints: [
          "必考分类：为并购/资本支出准备的资金 = 战略流动性（Strategic）；已质押作贷款担保的国债 = 受限流动性（Restricted）。",
          "压力测试算缓冲陷阱：已使用的信贷额度不能再算流入，只能加回**尚未动用的可用额度**（注意原书 Quiz 74.1 措辞与 S1-Q41 的口径差异，在对应题目解析中会逐一写明）。"
        ],
        figures: [
          {
            id: "gen_74_stress_buffer",
            figNum: "补充图 74.1",
            titleZh: "融资流动性四大分类与压力流动性资产缓冲瀑布图",
            captionZh: "直观划分四类流动性边界，并按瀑布图分步拆解正常缓冲扣除压力流出加回流入后的净缓冲。",
            kind: "generated"
          }
        ]
      },
      {
        num: "74.2",
        titleZh: "压力测试六大设计议题",
        titleEn: "Liquidity Stress Test Design Issues",
        summary: "1. **范围（Scope）**：以全集团合并测试为起点，但**绝不能只做单一合并测试**——因为存在**流动性转移限制**（母子公司间、跨境外汇管制及不同监管辖区），必须针对关键子公司/币种单独开展更严格测试。\n2. **情景构建（Scenario Development）**：先建基准情景。含三类：历史情景（真实但样本少且未来异于过去）、**假设情景**（前瞻性，须分**系统性仅、特质性仅、混合**三类并区分严重度）、**反向压力测试（Reverse Stress Test）**（从倒闭结果倒推最致命诱因，作为假设情景补充）。\n3. **假设（Assumptions）**：谨防“垃圾进垃圾出（GIGO）”。六大核心假设：投资组合折价率（危机期显著走阔）、**存款流失（Deposit Run-off，通常是银行流动性最大威胁！）**、无担保批发融资（大危机下假设几乎不可得）、担保品要求、其他或有负债（含维护声誉的非合同义务）、业务缩减能力。**存款流失行为细分**：**关系持续时间（Relationship Tenure）**对个人、小企业、商业/机构**全部三类客户都适用**（FDIC 保险不适用于大机构，信贷使用不适用于个人，行业细分不适用于个人）。\n4. **输出（Outputs）**：建议**至少每季度**开展一次报送 ALCO。含 4 项交付物：压测假设说明、当期流动性指标（战术 30 天 vs 结构/生存期 12 个月）、未来流动性指标（集中度及救命交易需求）、资本与绩效指标。\n5. **治理（Governance）**：**ALCO**（负责总体框架、批准政策与情景、定限额、升级例外）、**司库（第一道防线）**（执行测试、建议情景、生成报告）、**风险管理（第二道防线）**（独立管理政策、挑错、核查合规与行业惯例、审批限额）、**内部审计（第三道防线）**（定期**检查**流程控制，**而非亲自执行压力测试或推荐方案**）、**模型风险管理（MRM）**（独立模型验证）。\n6. **与其他风险模型整合**：与**资本压力测试**整合（子公司注资联动资本充足率）、与**ALM**整合（升息引发存款脱媒 disintermediation 风险）、与**资金转移定价（FTP）**整合（准确计量并向对应业务线收取压测现金缓冲成本）。",
        keyPoints: [
          "最大流动性威胁 = 存款流失（Deposit run-off）；对三类客户都适用的共同行为因子 = 关系持续时间（Relationship tenure）。",
          "压测最低频次建议 = **每季度一次（Quarterly）**。",
          "内部审计职责红线：仅作事后独立检查确认合规，**绝不亲自执行**压力测试或推荐情景。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "压力流动性资产缓冲",
        latex: "\\text{Stressed LAB} = \\text{Normal LAB} - \\text{Stressed Outflows} + \\text{Stressed Inflows}",
        meaning: "衡量极端情景后是否仍有足够高质量无负担流动资产维持生存。"
      }
    ],
    misconceptions: [
      {
        myth: "跨国银行只要做好集团总部的单一合并流动性压力测试即可全面掌握风险。",
        reality: "跨境资金转移受法律、监管与小币种结算限制，合并视图可能掩盖子公司缺口，必须对受限实体单独压测。"
      },
      {
        myth: "在存款流失建模中，FDIC 存款保险覆盖范围适用于个人、小企业与大型商业机构全部三类客户。",
        reality: "FDIC 保险主要适用于个人与小企业账户；对三类客户普遍适用的行为评估因子是**关系持续时间（Relationship tenure）**。"
      },
      {
        myth: "内部审计（第三道防线）应定期亲自运行流动性压力测试并向 ALCO 推荐压力情景。",
        reality: "测试由第一道司库执行、政策和情景由 ALCO 批准、第二道风控独立监督；内审仅负责独立检查控制合规性。"
      }
    ],
    terms: [
      { zh: "应急流动性", en: "Contingent Liquidity", def: "压力情景下用于覆盖一般负债的高质量流动资产与授信额度，是流动性压测核心。" },
      { zh: "反向压力测试", en: "Reverse Liquidity Stress Test", def: "假设机构已经倒闭失败，反向推演最可能导致该结果的致命风险驱动因子。" },
      { zh: "受限流动性", en: "Restricted Liquidity", def: "已明确指定并锁定于特定运营用途（如贷款质押担保）的流动资产，不可动用。" },
      { zh: "存款脱媒风险", en: "Disintermediation Risk", def: "利率上升（曲线变陡）时储户撤离低息存款转投高收益长债引发的流动性外流。" }
    ]
  },

  // ==================== READING 75 ====================
  {
    id: 75,
    part: 2,
    partName: "日间监控、压测与应急",
    titleZh: "R75 流动性风险报告与压力测试",
    titleEn: "Liquidity Risk Reporting and Stress Testing",
    los: [
      { id: "LO 75.a", textZh: "描述银行流动性头寸报告的最佳实践（含英国 FSA 报送频次与保守处理原则）。", textEn: "Describe best practices for the reporting of a bank's liquidity position." },
      { id: "LO 75.b", textZh: "比较并解读各类流动性风险报告（存款跟踪、每日流动性、融资期限缺口、集中度、未提款承诺、负债概况、批发定价与规模）。", textEn: "Compare and interpret different types of liquidity risk reports." },
      { id: "LO 75.c", textZh: "解释流动性压力测试的报告流程并解读压力测试报告（现金流生存期、负债黏性、季度压测表）。", textEn: "Explain the process of reporting a liquidity stress test and interpret a liquidity stress test report." }
    ],
    bigIdea: "再精妙的模型若无法以标准化报表及时送达 ALCO 与监管手中，便沦为空谈。本章以英国金融服务局（FSA）体系为最佳实践蓝本，全景拆解 18 张原书经典实务报表——从每日现金流、存款跟踪 LTD、到期错配到最核心的 **30 天巴塞尔 III 现金流生存报告（Cash Flow Survival Report）**与季度逐行压力测试矩阵。",
    mindMapNodes: [
      { title: "FSA 报送频次最佳实践", items: ["每日：全市场压力现金流与增强错配", "每周：个体压力现金流/错配 + 批发负债", "每月：缓冲资产/融资集中度/表外承诺/管理层 MI", "每季：零售及企业融资结构/币种分析/逐行压测"] },
      { title: "非到期与表外保守原则", items: ["可随时赎回/活期存款按 1 天期限处理", "衍生品不计入流动性比率（付息日利息除外）", "银行内模另计 ISDA/CSA 应付应收担保品", "未提款承诺作为现金流出计入"] },
      { title: "七大核心实务报告", items: ["存款跟踪报告（LTD 目标与调增调减）", "每日流动性报告（抗衡能力与流动性风险因子）", "融资期限缺口 / 生存报告（30 天红线）", "集中度（5% 大额红线）/ 未提承诺 / 负债概况 / 批发定价"] },
      { title: "压力测试报告核心", items: ["现金流生存报告（BAU vs 缓释后）", "观测行为预测 OBF（负债黏性测试）", "季度逐行压力测试表（轻/中/重/组合冲击）"] }
    ],
    causalChain: [
      { step: "按保守原则归集头寸", detail: "将活期与无到期存款视作 1 天期、未提承诺计作流出，避免高估流动性缓冲。" },
      { step: "分层生成七大监控报表", detail: "覆盖 LTD 存贷比、各期限错配、单一客户集中度、表外承诺与批发融资成本曲线。" },
      { step: "编译现金流生存期报告", detail: "由期限缺口报告生成 BAU 与采取缓释动作后的累计曲线，严格检验 30 天生存红线。" },
      { step: "向 ALCO 汇总单页 MI", detail: "按月（压力期加密）呈报核心摘要与季度多档冲击情景，支撑董事会决策。" }
    ],
    sections: [
      {
        num: "75.1",
        titleZh: "英国 FSA 最佳实践与非到期/表外保守处理",
        titleEn: "FSA Reporting Best Practices & Conservative Treatment",
        summary: "管理信息（MI）流动性报告由监管制定频次与口径，**ALCO** 负责全面督导。个人流动性充足标准（ILAS）大行须遵循完整标准（详见原书 **Figure 75.1**）：\n- **每日报告**：全市场（Market-wide）压力测试用的**每日现金流**与**增强错配（maturity gap）**；\n- **每周报告**：个体（Firm-specific）压力测试用的每日现金流与增强错配、以及**批发负债**（周二日终）；\n- **每月报告**：合格流动性缓冲证券、融资集中度、表外报告（以及单页高管 MI 摘要）；\n- **每季度报告**：零售/SME/大企业融资与黏性分析、外汇币种分析、季度逐行压力测试表。\n\n**保守处理原则**：1. **无到期日项目（活期/可随时支取存款）**：监管统一按 **1 天期限（1-day tenor）**处理（稳健零售存款最多可经行为调整允许至多 50% 划入较长期限）；2. **表外项目**：FSA 要求衍生品**不纳入**流动性比率计算（但应付/应收票息按付息日纳入），实务中银行内部模型常额外纳入 ISDA/CSA 下的担保品收付；**未提款承诺敞口**一律作为现金流出计入流动性比率。",
        keyPoints: [
          "报送频次高频考点：个体压力（Firm-specific）= **每周**；全市场压力（Market-wide）= **每日**（千万别记反！）。",
          "无到期活期存款在监管报表中默认期限 = **1 天**。"
        ],
        figures: [
          {
            id: "fig_75_1",
            figNum: "Figure 75.1",
            titleZh: "英国 FSA 流动性风险报告最佳实践频次表",
            captionZh: "原书图示：逐项列出报告名称、描述、频次与报送截止时点。",
            kind: "original"
          }
        ]
      },
      {
        num: "75.2",
        titleZh: "七大流动性风险报告逐表精读（存款跟踪、缺口与集中度）",
        titleEn: "Interpreting the Seven Liquidity Risk Reports",
        summary: "1. **存款跟踪报告（Deposit Tracker Report，图 75.2-75.5）**：汇总实际与预测存款及**存贷比（LTD = 总贷款 / 总存款）**，含董事会目标 LTD 下需增负债或减资产的测算表。如图 75.2-75.3 例：若目标 LTD 为 85%，11 月末在负债不变下需增加贷款 **189,400** 千美元才能恰好达 85%；图 75.4 显示 2019 年下半年预计从超标改善至约 80%。\n2. **每日流动性报告（Daily Liquidity Report，图 75.6-75.7）**：列示可质押证券明细、**累计现金缺口**、**抗衡能力（Counterbalancing Capacity，可变现证券总额）**与**流动性缺口（累计现金缺口 - 抗衡能力）**，以及流动性风险因子（资产与负债平均剩余期限比）。\n3. **融资期限缺口报告（Funding Maturity Gap / Mismatch，图 75.8）**与**现金流生存报告（图 75.9）**：按时间桶披露净错配与证券调整后的累计错配，并据此绘出 30 天生存期图。图 75.9 例：正常累计仅撑 **8 天**，调整后仅撑 **27 天**，均未达巴塞尔 III 的 **30 天**要求！\n4. **融资集中度报告（图 75.10）**：追踪大额储户集中度（英国监管建议将占总负债 **>= 5%** 视为大储户）。例中上限设为 10%，ABC 客户占 A 国外部融资 **11.1%**（超标 1.1%），须增总负债或要求其迁出。\n5. **未提款承诺报告（图 75.11）**：监控总部与子公司表外授信、信用证、循环额度敞口趋势。\n6. **负债概况（Liability Profile，图 75.12）**：饼图/表格展示各类负债占比（例中个人客户占 65%）。\n7. **批发定价与规模（图 75.13-75.14）**与**高管单页 MI 摘要（图 75.15）**：将本行专属收益率曲线与同业对标，曲线显著抬升即警示融资压力。",
        keyPoints: [
          "图 75.2-75.15 对应报告功能速记：未提承诺报告 = 识别表外融资产品；融资集中度报告 = 追踪单一资金来源依赖；负债概况 = 明细负债构成；期限缺口 = 各时间桶错配；批发定价规模 = 收益率曲线预警。"
        ],
        figures: [
          { id: "fig_75_2", figNum: "Figure 75.2", titleZh: "存款跟踪报告（实际与预测存贷比 LTD）", captionZh: "原书图示：按存款类型拆分并对比历史与预测月度 LTD 比率。", kind: "original" },
          { id: "fig_75_3", figNum: "Figure 75.3", titleZh: "存款跟踪报告：目标 LTD 敏感性测算表", captionZh: "原书图示：展示达到目标存贷比需增加的负债或缩减的资产规模。", kind: "original" },
          { id: "fig_75_4", figNum: "Figure 75.4", titleZh: "存款跟踪柱线组合图", captionZh: "原书图示：直观反映客户存款、贷款与 LTD 趋势走势。", kind: "original" },
          { id: "fig_75_5", figNum: "Figure 75.5", titleZh: "存款类型与期限（Tenor）分布图", captionZh: "原书图示：零售活期与滚动存款高度集中在短端，代理行及地方当局定存偏长。", kind: "original" },
          { id: "fig_75_6", figNum: "Figure 75.6", titleZh: "按期限分类的流动证券清单", captionZh: "原书图示：列出非 ECB 合格 CD 与可质押有价证券分布。", kind: "original" },
          { id: "fig_75_7", figNum: "Figure 75.7", titleZh: "流动性缺口与流动性风险因子汇总", captionZh: "原书图示：包含累计现金缺口、抗衡能力、流动性缺口与平均剩余期限因子。", kind: "original" },
          { id: "fig_75_8", figNum: "Figure 75.8", titleZh: "部分融资期限缺口（错配）报告", captionZh: "原书图示：展示各时间桶流入流出、净错配与证券调整后的累计错配。", kind: "original" },
          { id: "fig_75_9", figNum: "Figure 75.9", titleZh: "现金流生存期报告（未达 30 天例）", captionZh: "原书图示：正常累计 8 天、调整后 27 天，均未满足巴塞尔 III 30 天要求。", kind: "original" },
          { id: "fig_75_10", figNum: "Figure 75.10", titleZh: "大额储户融资集中度报告", captionZh: "原书图示：客户 ABC 占比 11.1%，超出 ALCO 10% 单一来源限额。", kind: "original" },
          { id: "fig_75_11", figNum: "Figure 75.11", titleZh: "未提款表外承诺趋势图", captionZh: "原书图示：区分总部与子公司的表外循环额度及担保余额趋势。", kind: "original" },
          { id: "fig_75_12", figNum: "Figure 75.12", titleZh: "负债结构概况饼图", captionZh: "原书图示：个人客户占比 65%，大型企业客户占比 15%。", kind: "original" },
          { id: "fig_75_13", figNum: "Figure 75.13", titleZh: "本行专属批发融资收益率曲线", captionZh: "原书图示：对比现金、一级发行、担保债券及 ABCP/ABS 利差曲线。", kind: "original" },
          { id: "fig_75_14", figNum: "Figure 75.14", titleZh: "按产品与期限桶的批发融资规模", captionZh: "原书图示：揭示短期 1-3 个月集中度及长端结构。", kind: "original" },
          { id: "fig_75_15", figNum: "Figure 75.15", titleZh: "高管月度单页流动性 MI 摘要报告", captionZh: "原书图示：集缺口表、1 周/1 月比率趋势与风险因子/LTD 对比于一页。", kind: "original" }
        ]
      },
      {
        num: "75.3",
        titleZh: "流动性压力测试报告：生存期、黏性与季度逐行矩阵",
        titleEn: "Cash Flow Survival, Stickiness & Quarterly Stress Reports",
        summary: "**现金流生存报告（Cash Flow Survival Report）**是最重要的流动性压力测试报告，同时绘制两条累计现金流曲线：**常态经营（BAU）条件**与**采取缓释措施（变现流动证券与动用应急融资）后**。如图 75.16 所示，缓释动作令银行生存期由 **43 天翻倍提升至 86 天**。报告还配合**观测行为预测（OBF）**评估各类负债**黏性（Stickiness）**——即压力下不快速流失的倾向（图 75.17）。最后，FSA 要求**每季度提交逐行压力测试报告（图 75.18）**，分轻/中/重三档量化回购条件变更、盯市下跌、折价率上升、回购不可用、零售/公司/集团内存款流失以及**多重并发组合冲击（Combined Shocks）**对 8 天/1 个月流动性比率与发生概率的影响。",
        keyPoints: [
          "现金流生存报告两条曲线：常态 BAU 与“变现证券 + 动用应急融资”调整后曲线。",
          "黏性（Stickiness）= 压力下不易迅速流失的倾向；活期存款实证黏性可能为负（快速流出）。"
        ],
        figures: [
          { id: "fig_75_16", figNum: "Figure 75.16", titleZh: "现金流生存报告对比（BAU 43 天 vs 缓释后 86 天）", captionZh: "原书图示：采取流动证券变现与应急融资后，生存期接近翻倍。", kind: "original" },
          { id: "fig_75_17", figNum: "Figure 75.17", titleZh: "负债黏性压力测试报告（OBF）", captionZh: "原书图示：对比非计息、活期、零售定期、回购与外汇负债的黏性与存续期。", kind: "original" },
          { id: "fig_75_18", figNum: "Figure 75.18", titleZh: "季度逐行流动性压力测试报告（跨页完整版）", captionZh: "原书图示：完整涵盖轻/中/重三档单一冲击及两类并发组合冲击（Slow crunch 与 Reputational change）。", kind: "original" }
        ]
      }
    ],
    equations: [
      {
        name: "存贷比（LTD）与流动性缺口",
        latex: "\\text{LTD} = \\frac{\\text{总客户贷款}}{\\text{总客户存款}}, \\qquad \\text{Liquidity Gap} = \\text{Cumulative Cash Gap} - \\text{Counterbalancing Capacity}",
        meaning: "抗衡能力（Counterbalancing Capacity）为所有可快速变现以覆盖突发流出的可用证券总和。"
      }
    ],
    misconceptions: [
      {
        myth: "个体压力（Firm-specific）现金流生存报告需每日提交，而全市场压力报告只需每周提交。",
        reality: "恰恰相反！英国 FSA 最佳实践规定：**全市场压力测试为每日**，**个体压力测试为每周**。"
      },
      {
        myth: "对拥有多家分行的银行，每日流动性报告只须提交汇总报表即可，无需关注单家分行。",
        reality: "由于流动性转移可能受限，仅看汇总报表会掩盖局部分行或子公司的严重缺口。"
      }
    ],
    terms: [
      { zh: "现金流生存报告", en: "Cash Flow Survival Report", def: "最重要的流动性压力测试报告，追踪 BAU 与缓释调整后累计现金流维持正值的天数（Basel III 要求至少 30 天）。" },
      { zh: "抗衡能力", en: "Counterbalancing Capacity", def: "银行可用于迅速变现弥补突发资金流出的全部合格证券总和。" },
      { zh: "负债黏性", en: "Liability Stickiness", def: "在压力环境下某类融资来源不易迅速流失的倾向程度。" },
      { zh: "存贷比", en: "Loan-to-Deposit Ratio (LTD)", def: "客户总贷款除以客户总存款，存款跟踪报告中衡量流动性的核心比率。" }
    ]
  },

  // ==================== READING 76 ====================
  {
    id: 76,
    part: 2,
    partName: "日间监控、压测与应急",
    titleZh: "R76 应急融资计划",
    titleEn: "Contingency Funding Planning",
    los: [
      { id: "LO 76.a", textZh: "讨论应急融资计划（CFP）与流动性压力测试之间的关系。", textEn: "Discuss the relationship between contingency funding planning and liquidity stress testing." },
      { id: "LO 76.b", textZh: "描述制定健全应急融资计划（CFP）的五大最佳实践设计原则。", textEn: "Describe best practices in the design of a sound contingency funding plan." },
      { id: "LO 76.c", textZh: "评估 CFP 的五大核心构成要素（治理与监督、情景与缺口分析、应急行动、监控与升级、数据与报告）。", textEn: "Assess the key components of a contingency funding plan." }
    ],
    bigIdea: "压力测试告诉你“暴雨来临时屋顶会漏多少水”，而**应急融资计划（CFP）**则是写明“谁拿桶、用哪笔备用金、先关哪道闸门”的实战剧本。CFP 专用于应对**高严重度、低频率（High-Severity, Low-Frequency）**的极端流动性危机，通过限额架构与 EWI 同压测紧密咬合。",
    mindMapNodes: [
      { title: "CFP 与压测关系", items: ["压测结果是 CFP 核心输入", "两者通过限额结构与升级级别衔接", "正常时期风险指标是开发 EWI 的基线", "专治“高严重度、低频率”极端事件"] },
      { title: "五大设计原则", items: ["匹配业务与风险画像", "融入 ERM/资本/BCP 更广框架", "可操作、可执行且灵活的剧本", "广泛吸纳利益相关方参与", "配套统一沟通预案（控舆情保声誉）"] },
      { title: "四大治理角色", items: ["公司司库：常态监控、启动 CFP 召集 LCT", "流动性危机团队 LCT：编制/协调/升降级审批", "管理委员会：直接督导 LCT、批准执行建议", "董事会：危机战略领导与建议指导"] },
      { title: "三级危机升级阶梯", items: ["Level 1：加强监控与内外部适度沟通", "Level 2：深剖恶化根因、缩贷卖长期资产", "Level 3：聚焦存续保命、高管或董事会批重大行动"] }
    ],
    causalChain: [
      { step: "压测输出识别极端缺口", detail: "流动性压力测试提供情景与脆弱点，CFP 情景需与压测及恢复/处置计划一致。" },
      { step: "EWI 与双类指标触发警报", detail: "联合监控“市场与业务指标”（宏微观）及“流动性健康指标”（内部财务强度）。" },
      { step: "分级升级并统筹信号效应", detail: "由 LCT 掌控 Level 1/2/3 升降级，审慎评估应急行动释放的市场信号以防“自证恐慌”。" },
      { step: "定期演练与快速沟通", detail: "模拟发债与卖券检验 CFP 实操有效性，通过集中沟通稳定外部信心。" }
    ],
    sections: [
      {
        num: "76.1",
        titleZh: "CFP 与压力测试关系及五大设计原则",
        titleEn: "Link to Stress Testing & CFP Design Principles",
        summary: "**应急融资计划（CFP）**将流动性压力测试结果作为关键输入，专门应对**高严重度、低频率（High-severity, low-frequency）**的极端应急事件（只在压力期启动，而非常态）。CFP 与压测通过**限额结构（limit structure）与升级级别**联动，且**正常时期**使用的流动性风险指标构成制定 EWI 的基线（不是压力时期指标）。\n\n**健全 CFP 的五大设计原则**：1. **匹配业务与风险画像**（覆盖业务活动、产品、资产类别、地域与外汇，并融入战略规划）；2. **融入更广泛风险管理框架**（整合进 LRM、ERM、资本管理、业务连续性 BCP 与危机管理）；3. **可操作、可执行且灵活的剧本（Playbook）**（预设多严重度情景及对应行动，同时保留临机决断空间）；4. **吸纳适当利益相关方**（管理委员会、业务线、公司司库、风控、IT 技术等，并非全部股东）；5. **配套沟通预案**（结构化对外信息披露以维护声誉与控制损失）。",
        keyPoints: [
          "必考三陷阱：CFP 用于高严重度/**低**频率（非高频）；仅用于**压力期**（非常态）；以**正常时期**风险度量作为开发 EWI 的基线（非压力期）。"
        ],
        figures: []
      },
      {
        num: "76.2",
        titleZh: "CFP 五大构成要素与三级危机升级机制",
        titleEn: "Five Key Components of a CFP",
        summary: "1. **治理与监督**：四大核心角色——**公司司库**（常态监测，必要时触发启动 CFP 并召集 LCT）、**流动性危机团队（LCT）**（设计 CFP、内外部协调沟通、监控并决定升降级）、**管理委员会**（**直接监督管理 LCT**，对接董事会并审批执行建议）、**董事会**（提供危机领导与指导建议，不直接管日常）。强调集中统一沟通及**定期测试演练**（如模拟发债与变现组合）。\n2. **情景与流动性缺口分析**：CFP 情景必须与流动性压测一致，并与机构恢复计划（recovery provisions）衔接，同时可补充压测范围外的小概率极端情形。\n3. **应急行动（Contingent Actions）**：示例包括保留无苛刻限制的授信额度、**收紧放贷/提高贷款标准**、提高存款利率吸储、到期证券不再投资、由短期转长期融资、**增加资产证券化**、出售流动资产、发行次级债/可赎回贷款、出售应收款、剥离业务线、**削减资本分配（分红/回购）**、削减成本。**切忌**：降贷款利率、增分红、长转短融资。须警惕制约应急行动的阻力（如证券化市场关闭、回购受限、降级追保、托管行提要求），并审慎考量行动的**负面市场信号效应**（早期过激举措可能加剧长期恐慌）。\n4. **监控与升级**：EWI 分为**市场与业务指标**（股指暴跌、主权降级、波动飙升、负面舆情、CDS 利差走阔）和**流动性健康指标**（核心/非核心占比、隔夜借款占比、融资集中度、到期分布、未质押合格担保品占比、贷款/承诺比等）。**三级升级**：**Level 1**（预警起点：压测缓冲降幅超预期，加强前瞻监控与内部协调）；**Level 2**（明显受损：**重点深度剖析流动性恶化原因与同业/对手反应**，开始缩贷与卖长期资产）；**Level 3**（生死存亡：聚焦持续经营，重大应急举措须管理层或董事会审批）。\n5. **数据与报告**：危机期需加密至每日上报，兼顾定量数据与定性说明，覆盖日间头寸、或有负债与融资来源动用情况。",
        keyPoints: [
          "治理必考：谁直接监督 LCT？**管理委员会（Management Committee）**（不是董事会，不是司库）。",
          "升级必考：重点深度剖析恶化根因属于 **Level 2**；聚焦存续保命属于 **Level 3**。",
          "有效应急行动：资产证券化、削减分红、短转长融资、提高存款利率（反向选项如降贷款利率、长转短均错误）。"
        ],
        figures: [
          {
            id: "gen_76_cfp_escalation",
            figNum: "补充图 76.1",
            titleZh: "CFP 四大治理角色与三级危机升级阶梯",
            captionZh: "展现从司库触发到董事会领导的治理链条，以及 Level 1 至 Level 3 的升级重点与审批权限。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [],
    misconceptions: [
      {
        myth: "应急融资计划（CFP）直接归董事会日常管理，董事会负责直接督导 LCT 的每一步行动。",
        reality: "直接督导 LCT 的是**管理委员会（Management Committee）**；董事会提供战略领导与建议并审批极端重大行动。"
      },
      {
        myth: "危机爆发时将长期资金来源转为短期资金来源、降低贷款利率是缓解缺口的有效应急行动。",
        reality: "这两项举措都会**加剧**现金流出与展期脆弱性；正确的应急行动是短转长融资、提高贷款门槛/缩贷、资产证券化与暂停分红。"
      },
      {
        myth: "应急融资计划是流动性压力测试的输入项，二者互不依赖限额结构。",
        reality: "顺序相反：流动性压力测试的结果是 **CFP** 的输入项，二者通过限额结构与升级级别紧密挂钩，且情景必须保持一致。"
      }
    ],
    terms: [
      { zh: "应急融资计划", en: "Contingency Funding Plan (CFP)", def: "针对高严重度、低频率极端压力事件制定的危机应对与应急筹资行动剧本。" },
      { zh: "流动性危机团队", en: "Liquidity Crisis Team (LCT)", def: "跨部门高级管理团队，负责编制 CFP、危机期间协调沟通、监控流动性并审批升级/降级。" },
      { zh: "流动性健康指标", en: "Liquidity Health Measures", def: "直接刻画机构自身当前及未来流动性强度的聚焦指标（如非核心资金占比、未质押资产比）。" },
      { zh: "市场信号效应", en: "Signaling Effect", def: "危机早期缩贷或动用应急手段可能向市场传递“财务虚弱”信号，反而恶化后续融资环境。" }
    ]
  }
);
