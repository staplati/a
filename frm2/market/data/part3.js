window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 8 ====================
  {
    id: 8,
    part: 3,
    partName: "相关性建模与固收对冲定价",
    titleZh: "R8 相关性基础：定义、应用与术语",
    titleEn: "Correlation Basics: Definitions, Applications, and Terminology",
    los: [
      { id: "LO 8.a", textZh: "描述金融相关性风险（financial correlation risk）及其在金融各领域的表现形式。", textEn: "Describe financial correlation risk and the areas in which it appears in finance." },
      { id: "LO 8.b", textZh: "解释相关性错误理解如何引发 2007-2009 年全球金融危机。", textEn: "Explain how correlation contributed to the global financial crisis of 2007-2009." },
      { id: "LO 8.c", textZh: "描述相关性如何影响双币种期权（quanto options）及其他多资产奇异期权价格。", textEn: "Describe how correlation impacts the price of quanto options as well as other multi-asset exotic options." },
      { id: "LO 8.d", textZh: "描述相关性互换（correlation swap）的结构、用途与到期收益。", textEn: "Describe the structure, uses, and payoffs of a correlation swap." },
      { id: "LO 8.e", textZh: "估算交易账簿资产间不同相关性对 VaR 资本要求的影响。", textEn: "Estimate the impact of different correlations between assets in the trading book on the VaR capital charge." },
      { id: "LO 8.f", textZh: "解释相关性风险在市场风险与信用风险中的作用。", textEn: "Explain the role of correlation risk in market risk and credit risk." },
      { id: "LO 8.g", textZh: "解释相关性风险如何与系统性风险及集中度风险（concentration risk）相关联。", textEn: "Explain how correlation risk relates to systemic and concentration risk." }
    ],
    bigIdea: "分散化投资之所以奏效，全靠资产相关性低于 1；可一旦危机来袭，所有资产相关性飙升，分散化瞬间失灵。本章打通相关性在五大金融板块的应用：从 **CDS 错向风险**、**马科维茨收益/风险比**、**奇异相关性期权（含 Quanto）**、**相关性互换**与 **VaR 3 倍资本金**，到 **2005 汽车降级 CDO 悲剧与 2007-2009 次贷危机**，最后量化**集中度比率与双贷款联合违约概率 \\(P(AB)\\)**。",
    mindMapNodes: [
      { title: "相关性风险与 CDS", items: ["静态（VaR/CDO Copula）vs 动态（配对交易）", "CDS 买方面临参考资产与对手正相关 -> **错向风险**", "负相关极端区间下 CDS 利差具非单调性", "低相关性大幅推高组合收益/风险比"] },
      { title: "相关性交易工具", items: ["多资产期权：多数随相关性下降而**升值**", "例外：最差表现两股期权 min 随相关性下降而贬值", "Quanto 看涨：标的与外币汇价正相关越高价格越低", "相关性互换：支付固定 \\(\\rho\\)，收取实际 \\(\\rho\\)"] },
      { title: "VaR 与 2007-2009 危机", items: ["协方差矩阵驱动 10 日 VaR，Basel 资本 = 3xVaR", "125 资产 CDO 需估算 7,750 个两两相关系数", "2005 GM/Ford 降级致多权益空夹层双杀", "AAA 高级档因次贷相关性飙升亏损 20%"] },
      { title: "信用、系统性与集中度", items: ["行业内违约相关性 > 跨行业（能源板块独立）", "投资级违约曲线缓升，非投资级近期高远期降", "危机时美股相关性从 27% 飙升至 50%+", "集中度与联合违约率正相关"] }
    ],
    causalChain: [
      { step: "静态与动态共动度量", detail: "区分特定窗口的静态相关与随时间演变的动态相关，构建协方差矩阵与相关系数。" },
      { step: "衍生品定价与相关性交易", detail: "通过多资产期权、Quanto 期权、指数 vs 个股期权/方差互换以及相关性互换直接交易相关系数。" },
      { step: "相关性突变引爆危机", detail: "2005 汽车降级与 2007 次贷违约打破假设，杠杆放大 CDO 与 CDS 的联合违约冲击。" },
      { step: "管控系统性与集中度风险", detail: "跨行业分散化降低违约相关系数和集中度比率，压缩最坏情景联合违约概率。" }
    ],
    sections: [
      {
        num: "8.1",
        titleZh: "金融相关性风险、CDS 错向风险与组合收益/风险比",
        titleEn: "Correlation Risk, CDS WWR & Portfolio Return/Risk",
        summary: "**相关性风险（correlation risk）**指金融或非金融资产之间相关性发生不利变化所引发的损失风险，分为两类：**静态相关性**（如 VaR、CDO 的 Copula 相关性、二项违约相关模型）与**动态相关性**（如**配对交易 pairs trading**、确定性/随机相关过程）。\n\n在 **CDS（信用违约互换）**中，假设投资者买入法国国债并向德意志银行买入 CDS 保护（零回收率、无应计利息）。固定 CDS 利差取决于参考资产违约概率与对手/参考资产的**联合违约相关性**。若德意志银行与法国的违约相关性**上升（为正相关）**，CDS 买方面临**错向风险（wrong-way risk, WWR）**，CDS 价值下跌使买方出现账面损失（paper loss）；若两者同时违约，买方损失全部本金。注意两者关系可能呈现**非单调性**：在极高负相关区间（如 -1 至 -0.4），德意志银行违约后买方需重购 CDS 且成本上升，CDS 利差可能随相关性升高而微升。\n\n根据马科维茨投资组合理论，两资产相关性越低，组合波动率越低，**经风险调整回报率（Return/Risk 比）越高**（Figure 8.4：相关性 -0.9 时比值超 250%，+0.9 时接近 50%）。",
        keyPoints: [
          "牢记：**正违约相关**（参考资产与 CDS 卖方同好同坏）才会给 CDS 买方带来错向风险（WWR）。",
          "组合相关性**上升**会令分散化减弱、风险上升、风险调整后收益**下降**。"
        ],
        figures: [
          {
            id: "fig_8_1",
            figNum: "Figure 8.1",
            titleZh: "买入 CDS 对冲外国国债违约风险结构图",
            captionZh: "投资者支付固定利差 s 向对手方购买违约保护；若参考资产（法国债）与对手方（德银）正相关，买方面临错向风险。",
            kind: "original"
          },
          {
            id: "fig_8_2",
            figNum: "Figure 8.2",
            titleZh: "资产 X 与 Y 的历史价格与年度收益率",
            captionZh: "2009-2014 年两资产价格及算术回报率，平均回报分别为 30.19% 与 20.32%。",
            kind: "original"
          },
          {
            id: "fig_8_3",
            figNum: "Figure 8.3",
            titleZh: "资产 X 与 Y 的方差、协方差与相关系数计算表",
            captionZh: "样本方差按 n-1=4 计算，协方差为 -0.1284，标准化得相关系数 -0.7501。",
            kind: "original"
          },
          {
            id: "fig_8_4",
            figNum: "Figure 8.4",
            titleZh: "收益/风险比与相关系数的反向曲线关系",
            captionZh: "随着两资产相关系数从 -0.9 升至 +1.0，等权组合收益/风险比单调急降。",
            kind: "original"
          }
        ]
      },
      {
        num: "8.2",
        titleZh: "相关性期权（含 Quanto）、相关性互换与 VaR 资本金",
        titleEn: "Correlation Options, Swaps & VaR Capital Charge",
        summary: "**多资产相关性期权**：几乎所有常见策略（较高两股期权、价差期权、交换期权、一篮子期权等）都符合“**相关性越低、期权价格越高**”（低相关让价差/分散更易出现极端收益）；唯一例外是**最差表现两股期权（worse of two stocks, min）**，低相关反而压低其价值。\n\n**双币种期权（Quanto option）**允许国内投资者以**购买时锁定的固定汇率**将外币标的资产收益兑换为本币。然而如果标的资产（如日经指数）与外汇（如日元兑美元）呈**正相关**，标的大涨时日元也升值，卖方需较少日元即可兑付，因此 **标的与汇率越正相关，Quanto 看涨期权价格越低**；反之相关系数越低（或越负），Quanto 价格**越高**（若买方对冲了固定汇率，并不能消除相关性带来的隐含定价/损益波动）。\n\n**相关性互换（Correlation swap）**：买方支付固定相关系数 \\(\\rho_{\\text{fixed}}\\)，收取到期实际实现的平均两两相关系数 \\(\\rho_{\\text{realized}}\\)。此外，做多相关性的等价方式还有：**买入股指期权 + 卖出个股期权**（看涨或看跌均可），或者**在股指方差互换中付固定（买波动率）、在个股方差互换中收固定（卖波动率）**。\n\n**VaR 与相关性**：组合 10 日 99% VaR 通过协方差矩阵 \\(C\\) 与投资金额向量 \\(\\beta\\) 计算；巴塞尔协议要求交易账簿最低市场风险资本金至少为 **\\(3 \\times \\text{10-day VaR}\\)**。",
        keyPoints: [
          "预期相关性**上升**的三种做多相关交易：（1）做**买方**（付固定、收实际）进相关性互换；（2）**买指数期权 + 卖个股期权**；（3）**指数方差互换付固定 + 个股方差互换收固定**。",
          "Quanto 看涨期权：标的与汇价（本币/外币）**相关性越低（越负），价格越高**；正相关会降低买方 Quanto 期权价格。"
        ],
        example: {
          title: "三资产相关性互换与两资产 10 日 VaR（原书 Example）",
          given: "（1）3 资产相关性互换：固定 \\(\\rho=0.2\\)，名义本金 \\(\\$1\\text{M}\\)，实际成对相关 0.6、0.2、0.04。（2）组合：A 投 8M（日波 1.5%）、B 投 4M（日波 2%）、\\(\\rho=0.6\\)。",
          solution: "（1）实现相关 \\(= \\frac{2}{9-3}(0.6+0.2+0.04) = 0.28\\)；买方收益 \\(= 1\\text{M} \\times (0.28 - 0.20) = \\$80{,}000\\)。\n（2）\\(\\sigma_p = \\sqrt{0.03232} = 0.1798\\text{M}\\)；10 日 99% VaR \\(= 0.1798 \\times 2.33 \\times \\sqrt{10} = \\$1.3248\\text{M}\\)；巴塞尔资本金 \\(= 3 \\times 1.3248 = \\$3.9744\\text{M}\\)。"
        },
        figures: [
          {
            id: "fig_8_5",
            figNum: "Figure 8.5",
            titleZh: "多资产相关性期权策略收益表",
            captionZh: "列出六大常见相关性期权收益结构；除最差表现两股期权外，低相关均抬高期权价格。",
            kind: "original"
          },
          {
            id: "fig_8_6",
            figNum: "Figure 8.6",
            titleZh: "固定相关性利率互换现金流示意",
            captionZh: "买方支付固定相关性（如 30%）、收取实现相关性 \\(\\rho\\)。",
            kind: "original"
          },
          {
            id: "fig_8_7",
            figNum: "Figure 8.7",
            titleZh: "两资产组合 VaR 随相关系数上升曲线",
            captionZh: "资产相关性从 -1 增至 +1 时，组合 VaR 单调攀升，直观体现分散化价值。",
            kind: "original"
          }
        ]
      },
      {
        num: "8.3",
        titleZh: "2007-2009 危机、信用/系统性与集中度风险",
        titleEn: "GFC, Credit, Systemic & Concentration Risk",
        summary: "含有 125 只标的资产的 CDO 需管理 \\(125 \\times 124 / 2 = 7{,}750\\) 个两两相关系数。2005 年 5 月通用与福特被降级为垃圾债后，大量对冲基金持有“**多头权益档（equity tranche）+ 空头夹层档（mezzanine tranche）**”的伪对冲头寸：权益档利差飙升导致多头亏损，同时投资级债券违约相关性下降拉低夹层档利差导致空头也亏损，引发多家基金破产。2007-2009 年次贷崩盘则导致违约率与跨档相关性同步暴涨，连 **AAA 高级档也贬值 20%**；AIG 售出 5,000 亿美元 CDS 缺少再保，雷曼兄弟杠杆达股本 30.7 倍最终倒闭。\n\n**信用与系统性风险**：行业内违约相关性显著高于跨行业（**能源板块**与其他行业相关性极低）。**违约概率期限结构**：投资级债券随期限延长略微上升；非投资级/困境债券则是**短期极高、若熬过近期危机则随期限下降**。2008 年 8 月至 2009 年 3 月，美股平均相关性从 **27% 飙升至 50% 以上**，标普 500 仅 11 只股票上涨。\n\n**集中度风险（Concentration risk）**用**集中度比率**（如均分 \\(n\\) 笔贷款则为 \\(1/n\\)）衡量。集中度比率越低，或债务人违约相关系数越低，最坏情景下的**联合违约概率 \\(P(AB)\\)** 与预期损失均越小。",
        keyPoints: [
          "2005 年危机教训：对冲基金持有的典型失败组合是**多权益档 + 空夹层档**。",
          "困境/非投资级债券违约率期限结构是**先高后低（向下倾斜）**，投资级债券才是温和向上。",
          "能量记双贷款联合违约公式：当违约相关为 1 时，两笔 \\(\\$2.5\\text{M}\\) 贷款的最坏期望损失等价于一笔 \\(\\$5\\text{M}\\) 贷款。"
        ],
        figures: [
          {
            id: "fig_8_8",
            figNum: "Figure 8.8",
            titleZh: "A 级（投资级）与 CC 级（高收益）债券违约期限结构",
            captionZh: "A 级随到期期限延长略微上升；CC 级近期违约率极高（20%），熬过短期后逐年递减。",
            kind: "original"
          },
          {
            id: "fig_8_9",
            figNum: "Figure 8.9",
            titleZh: "两家公司（A 与 B）联合违约概率维恩图",
            captionZh: "中间重叠面积 P(AB) 随违约相关系数与集中度下降而收缩。",
            kind: "original"
          },
          {
            id: "fig_8_10",
            figNum: "Figure 8.10",
            titleZh: "三家公司（A、B、C）联合违约概率维恩图",
            captionZh: "贷款分散至 3 家后集中度降至 0.333，三者同时违约的重叠核心 P(ABC) 进一步大幅缩小。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "协方差、相关系数与两资产组合波动率",
        latex: "\\text{cov}_{XY} = \\frac{\\sum_{t=1}^n (X_t - \\mu_X)(Y_t - \\mu_Y)}{n-1}, \\quad \\rho_{XY} = \\frac{\\text{cov}_{XY}}{\\sigma_X \\sigma_Y}, \\quad \\sigma_P = \\sqrt{w_X^2\\sigma_X^2 + w_Y^2\\sigma_Y^2 + 2w_X w_Y \\text{cov}_{XY}}",
        meaning: "协方差刻画共动方向与幅度，除以标准差乘积即标准化至 [-1, 1] 的相关系数。"
      },
      {
        name: "交换期权价差波动率",
        latex: "\\sigma_E = \\sqrt{\\sigma_X^2 + \\sigma_Y^2 - 2\\text{cov}_{XY}}",
        meaning: "当两资产相关性趋近 +1 时波动率与交换期权价格趋近 0；相关性下降则价差波动率与期权价格上升。"
      },
      {
        name: "相关性互换实现相关性与买方收益",
        latex: "\\rho_{\\text{realized}} = \\frac{2}{n^2 - n}\\sum_{i>j} \\rho_{i,j}, \\qquad \\text{Payoff}_{\\text{buyer}} = \\text{Notional} \\times (\\rho_{\\text{realized}} - \\rho_{\\text{fixed}})",
        meaning: "\\(n\\) 为标的资产数，两两配对数为 \\(n(n-1)/2\\)；实际相关高于固定相关时买方获利。"
      },
      {
        name: "方差-协方差组合 VaR 与 Basel 资本要求",
        latex: "\\text{VaR}_P = \\sigma_P \\alpha \\sqrt{x}, \\qquad \\sigma_P = \\sqrt{\\beta_h \\times C \\times \\beta_v}, \\qquad \\text{Capital} = 3 \\times \\text{10-day VaR}",
        meaning: "\\(\\beta\\) 为投资金额向量，\\(C\\) 为收益率协方差矩阵，\\(x\\) 为持有期交易日数。"
      },
      {
        name: "两公司联合违约概率",
        latex: "P(AB) = \\rho_{AB} \\sqrt{PD_A(1-PD_A) \\cdot PD_B(1-PD_B)} + PD_A \\cdot PD_B",
        meaning: "\\(\\rho_{AB}=0\\) 时退化为独立乘积 \\(PD_A \\cdot PD_B\\)；\\(\\rho_{AB}=1\\)（且 \\(PD_A=PD_B\\)）时等于单个 \\(PD_A\\)。"
      }
    ],
    misconceptions: [
      {
        myth: "当 CDS 参考资产与对手方违约相关性为负时，CDS 买方面临错向风险。",
        reality: "错误！只有**正违约相关**（参考资产倒闭时对手方也大概率同时倒闭）才会给 CDS 买方造成错向风险（WWR）。"
      },
      {
        myth: "双币种期权（Quanto）通过购买时锁定汇率消除了与汇率波动相关的全部风险，且正相关推高价格。",
        reality: "错误！正相关（标的涨时外币升）使发行人赔付变便宜，从而**压低** Quanto 看涨期权价格；同时相关系数变化本身仍影响期权估值与损益。"
      },
      {
        myth: "对于非投资级/困境债券，违约概率随到期时间延长单调上升；投资级债券则逐渐下降。",
        reality: "刚好写反！困境债券近期最危险，若能撑过短期则违约率随时间**下降**；投资级债券违约率才随时间**缓慢上升**。"
      }
    ],
    terms: [
      { zh: "错向风险", en: "Wrong-Way Risk (WWR)", def: "交易对手违约概率与参考资产违约或风险敞口呈正相关的不利联动风险。" },
      { zh: "双币种期权", en: "Quanto Option", def: "以购买时锁定的固定汇率将外币资产收益兑付为本币的多资产奇异期权。" },
      { zh: "相关性互换", en: "Correlation Swap", def: "用固定相关系数交换到期一篮子资产实际实现平均两两相关系数的衍生品。" },
      { zh: "迁移风险", en: "Migration Risk", def: "债务人信用评级下调引发资产公允价值缩水的账面损失风险。" },
      { zh: "集中度比率", en: "Concentration Ratio", def: "衡量债权人敞口集中于少数借款人的指标，等额分散至 \\(n\\) 笔贷款时为 \\(1/n\\)。" },
      { zh: "系统性风险", en: "Systemic Risk", def: "危机期间相关性飙升（如 2008 年股债同跌），引致整个金融体系崩溃的风险。" }
    ]
  },

  // ==================== READING 9 ====================
  {
    id: 9,
    part: 3,
    partName: "相关性建模与固收对冲定价",
    titleZh: "R9 相关性的实证性质",
    titleEn: "Empirical Properties of Correlation: How Do Correlations Behave in the Real World?",
    los: [
      { id: "LO 9.a", textZh: "描述股票相关性与相关性波动率在不同经济状态（扩张、正常、衰退）下的表现。", textEn: "Describe how equity correlations and correlation volatilities behave throughout various economic states." },
      { id: "LO 9.b", textZh: "使用标准回归模型计算均值回归率（mean reversion rate）以及对应的一阶自相关系数。", textEn: "Calculate a mean reversion rate using standard regression and calculate the corresponding autocorrelation." },
      { id: "LO 9.c", textZh: "识别股票相关性、债券相关性与违约概率相关性的最佳拟合分布。", textEn: "Identify the best-fit distribution for equity, bond, and default correlations." }
    ],
    bigIdea: "真实世界的相关系数绝非静止常数。对道琼斯 30 只成分股 1972-2017 年共 480,600 个月度相关性的实证揭示了三大铁律：（1）**衰退期相关性水平最高（37%），而正常期相关性波动率最高（83%）**；（2）相关性存在显著的**均值回归**，且均值回归率与一阶自相关系数之和**恒等于 100%**；（3）**股票与违约相关性最佳拟合为 Johnson SB 分布，债券相关性最佳拟合为 GEV 分布**。",
    mindMapNodes: [
      { title: "经济三状态实证 (Dow)", items: ["扩张期（GDP > 3.5%）：水平 27.5%，波率 71.2%", "正常期（0% - 3.5%）：水平 33.0%，波率 **83.0%（最高）**", "衰退期（连续两季负增）：水平 **37.0%（最高）**，波率 80.5%", "正常期方向最不确定，故波动率高于衰退期"] },
      { title: "均值回归回归方程", items: ["\\(Y = S_t - S_{t-1} = \\alpha + \\beta X\\)，其中 \\(X = S_{t-1}\\)", "均值回归率 \\(a = -\\beta\\)（取回归斜率负值）", "截距 \\(\\alpha = a \\cdot \\mu\\)（可反推长期均值 \\(\\mu\\)）", "预期下期值：\\(S_t = S_{t-1} + a(\\mu - S_{t-1})\\)"] },
      { title: "自相关系数（Autocorrelation）", items: ["含义：维持近期历史水平的持续性（与回归相反）", "一阶自相关 = \\(1 - \\text{均值回归率 } a\\)", "滞后越长，自相关通常逐步衰减", "Dow 实证：两月滞后最高 26%，十月滞后约 10%"] },
      { title: "最佳拟合分布汇总", items: ["股票相关性：均值 35%，波率 80%，回归 78%，**Johnson SB**", "债券相关性：均值 42%，波率 64%，回归 26%，**GEV**（正态亦佳）", "违约相关性：均值 30%，波率 88%，回归 30%，**Johnson SB**", "正态/对数正态/Beta 拟合股票相关性均不佳"] }
    ],
    causalChain: [
      { step: "观察经济周期切换", detail: "扩张期依赖行业个股逻辑导致相关性低；衰退期系统性恐慌同跌推高相关性至 37%。" },
      { step: "拟合回归提取均值回归", detail: "用当期差分对滞后一期水平回归，斜率相反数即为回归速度 \\(a\\)，截距除以 \\(a\\) 即长期均值。" },
      { step: "换算一阶自相关系数", detail: "利用恒等式“回归率 + 一阶自相关 = 100%”判断相关性是快速回撤还是高度粘性持续。" },
      { step: "匹配分布校准风控模型", detail: "拒绝盲目正态假设：股与违约相关性选用 Johnson SB，债券相关性选用 GEV。" }
    ],
    sections: [
      {
        num: "9.1",
        titleZh: "不同经济状态下的股票相关性与波动率",
        titleEn: "Correlations Across Economic States (1972-2017)",
        summary: "针对道琼斯工业平均指数（Dow）30 只股票从 1972 至 2017 年（534 个月，计算 \\(30 \\times 30 \\times 534 = 480{,}600\\) 个月度相关系数）的实证研究将美国经济分为三类状态（含 6 次衰退、5 次扩张、5 次正常）：\n- **扩张期（GDP > 3.5%）**：平均相关性 **27.5%（最低）**，波动率 **71.2%（最低）**。原因：繁荣期估值更多取决于行业和公司自身基本面。\n- **正常期（0% < GDP < 3.5%）**：平均相关性 **33.0%**，波动率 **83.0%（最高！）**。原因：投资者明确知道衰退会跌、扩张会涨，但正常期对市场整体方向最不确定，引发最高相关性波动。\n- **衰退期（连续两季负增长）**：平均相关性 **37.0%（最高！）**，波动率 **80.5%**。原因：股票在衰退中普遍同向暴跌。",
        keyPoints: [
          "必考反直觉结论：相关性**水平**最高在**衰退期（37.0%）**；相关性**波动率**最高在**正常期（83.0%）**！",
          "扩张期两者均最低（水平 27.5%，波动率 71.2%）。"
        ],
        figures: [
          {
            id: "gen_9_corr_states",
            figNum: "补充图 9.1",
            titleZh: "Dow 经济三状态对比与三类资产均值回归速度",
            captionZh: "左图直观展示衰退期水平最高、正常期波动率最高；右图对比股票（快回归 78%）、违约（30%）与债券（26%）的收敛轨迹。",
            kind: "generated"
          }
        ]
      },
      {
        num: "9.2",
        titleZh: "均值回归、一阶自相关与最佳拟合分布",
        titleEn: "Mean Reversion, Autocorrelation & Best-Fit Distributions",
        summary: "**均值回归（mean reversion）**指变量向长期均值回落的引力，统计上体现为差分 \\(S_t - S_{t-1}\\) 与前期值 \\(S_{t-1}\\) 的负相关。将回归方程写成 \\(Y = \\alpha + \\beta X\\)（其中 \\(Y = S_t - S_{t-1}, X = S_{t-1}\\)），则**均值回归率 \\(a = -\\beta\\)**，长期均值 **\\(\\mu = \\alpha / a\\)**。例如 1972-2017 年 Dow 实证得 \\(Y = 0.256 - 0.7903X\\)，均值回归率高达 **79.03%**。\n\n**一阶自相关系数（autocorrelation）**与均值回归性质完全相反，刻画相关性粘附于近期数值的持续性。**恒等关系：一阶自相关 = 1 - 均值回归率**（例如回归率 78%，则一阶自相关为 22%）。通常滞后阶数越长自相关衰减越明显，但 Dow 实证中滞后 2 个月反而略高于滞后 1 个月（26% vs 20.97%），至 10 个月衰减至约 10%。\n\n通过 KS、AD 与卡方三大拟合优度检验，三类相关性的实证规律总结见 Figure 9.1：股票与违约概率相关性最佳拟合均为 **Johnson SB 分布**（两形状 + 一位置 + 一规模，共 4 参数），债券相关性最佳拟合为 **GEV 分布**（正态分布亦表现良好）。",
        keyPoints: [
          "必记表格 **Figure 9.1**：股票（35% / 80% / 78% / Johnson SB）、债券（42% / 64% / 26% / GEV）、违约（30% / 88% / 30% / Johnson SB）。",
          "计算预期相关性时两种等价写法：直接代 \\(S_t = S_{t-1} + (\\alpha + \\beta S_{t-1})\\)，或 \\(S_t = S_{t-1} + a(\\mu - S_{t-1})\\)。"
        ],
        example: {
          title: "Dow 股票预期相关性与一阶自相关计算（原书 Example）",
          given: "长期均值 \\(\\mu = 35\\%\\)，回归方程 \\(Y = 0.273 - 0.78X\\)，2022 年 10 月相关性为 \\(30\\%\\)。",
          solution: "1. 均值回归率 \\(a = -(-0.78) = 78\\%\\)；一阶自相关 \\(= 1 - 78\\% = 22\\%\\)。\n2. 11 月预期相关性 \\(= 0.30 + 0.78 \\times (0.35 - 0.30) = 0.339 = 33.9\\%\\)（直接代入 \\(0.30 + 0.273 - 0.78 \\times 0.30 = 0.339\\) 完全一致）。"
        },
        figures: [
          {
            id: "fig_9_1",
            figNum: "Figure 9.1",
            titleZh: "股票、债券与违约相关性的实证参数与最佳拟合分布",
            captionZh: "汇总三类相关性的平均水平、波动率、均值回归率及最优分布（股票与违约为 Johnson SB，债券为 GEV）。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "均值回归随机过程（简化为回归形式）",
        latex: "S_t - S_{t-1} = a(\\mu - S_{t-1})\\Delta t + \\sigma_S \\varepsilon \\sqrt{\\Delta t} \\implies Y = \\alpha + \\beta X",
        meaning: "当 \\(\\Delta t = 1\\) 且忽略随机项时，\\(Y = S_t - S_{t-1}\\)，\\(X = S_{t-1}\\)，回归系数 \\(\\beta = -a\\)，截距 \\(\\alpha = a\\mu\\)。"
      },
      {
        name: "一阶自相关系数与均值回归率恒等式",
        latex: "AC(\\rho_t, \\rho_{t-1}) = \\frac{\\text{cov}(\\rho_t, \\rho_{t-1})}{\\sigma(\\rho_t)\\sigma(\\rho_{t-1})} = 1 - a",
        meaning: "均值回归率 \\(a\\) 与一阶自相关系数之和恒等于 100%。"
      }
    ],
    misconceptions: [
      {
        myth: "在经济衰退时期，股票相关性的水平和波动率同时达到最高。",
        reality: "衰退期确实是相关性**水平最高（37.0%）**，但相关性**波动率最高**出现在**正常经济期（83.0%）**，因为正常期市场方向最不明朗。"
      },
      {
        myth: "回归方程 \\(Y = 0.288 - 0.72X\\) 的长期均值就是截距项 28.8%，均值回归率为 -72%。",
        reality: "错误！回归率必须是正数 \\(a = -\\beta = 72\\%\\)，长期均值是 \\(\\mu = \\alpha / a = 0.288 / 0.72 = 40\\%\\)。"
      },
      {
        myth: "股票、债券与违约相关性的最佳拟合分布分别为正态、对数正态和 Beta 分布。",
        reality: "错！实证为：股票 -> **Johnson SB**；债券 -> **GEV**；违约概率 -> **Johnson SB**。"
      }
    ],
    terms: [
      { zh: "均值回归率", en: "Mean Reversion Rate", def: "变量从当前偏离值拉回长期均值的速度，等于差分回归斜率的相反数 \\(-\\beta\\)。" },
      { zh: "自相关系数", en: "Autocorrelation", def: "度量当前值与过去滞后值之间持续粘性的指标，一阶自相关等于 \\(1 - a\\)。" },
      { zh: "Johnson SB 分布", en: "Johnson SB Distribution", def: "含两个形状、一个位置和一个规模参数的有界分布，实证最契合股票与违约相关性。" },
      { zh: "GEV 分布", en: "Generalized Extreme Value Distribution", def: "实证中最契合债券相关性的分布（正态分布亦拟合良好）。" }
    ]
  },

  // ==================== READING 10 ====================
  {
    id: 10,
    part: 3,
    partName: "相关性建模与固收对冲定价",
    titleZh: "R10 金融相关性建模：自下而上 Copula 方法",
    titleEn: "Financial Correlation Modeling—Bottom-Up Approaches",
    los: [
      { id: "LO 10.a", textZh: "解释连接函数（copula functions）的目的及其在金融中的应用。", textEn: "Explain the purpose of copula functions and how they are applied in finance." },
      { id: "LO 10.b", textZh: "描述高斯连接函数（Gaussian copula）并解释如何用其推导两项资产的联合违约概率。", textEn: "Describe the Gaussian copula and explain how to use it to derive the joint probability of default of two assets." },
      { id: "LO 10.c", textZh: "总结使用高斯连接函数结合 Cholesky 分解寻找多资产组合中相关违约时间的流程。", textEn: "Summarize the process of finding the default time of an asset correlated to all other assets in a portfolio using the Gaussian copula." }
    ],
    bigIdea: "现实金融变量的边际分布各异（偏态、肥尾、无界或有界），直接定义相关性非常困难。**Copula（连接函数）**的核心魔法是“**拆分与缝合**”：保留每个变量各自的未知边际分布不变，通过**分位数到分位数（percentile-to-percentile）**映射将其投射到性质优良的联合分布（如标准多元正态分布，即**高斯 Copula**）中刻画相依结构，从而求解联合违约概率与多资产相关违约时间。",
    mindMapNodes: [
      { title: "相关性局限与 Copula 目的", items: ["皮尔逊相关仅适用于多元椭圆分布", "相关系数为 0 未必代表统计独立", "方差未定义时相关性失效", "Copula 将**边际分布**与**相依结构**分离建模"] },
      { title: "高斯连接函数", items: ["将各边际分布按**百分位**映射至标准正态 \\(N^{-1}(G)\\)", "双资产仅需单一相关系数 \\(\\rho\\)（无需矩阵）", "多资产使用 \\(n\\times n\\) 相关矩阵 \\(\\rho_M\\)", "保留原边际分布形态不被破坏"] },
      { title: "高斯违约时间 Copula", items: ["输入：各公司累积违约概率 \\(Q_i(t)\\)", "映射百分位：\\(X_i = N^{-1}(Q_i(t))\\)", "联合违约概率：\\(M_2(X_B \\le x_B \\cap X_C \\le x_C; \\rho)\\)", "注意使用**累积**违约概率与**标准正态分位数**"] },
      { title: "多资产相关违约时间模拟", items: ["无闭式解，需通过蒙特卡洛重复抽样", "用 **Cholesky 分解**从多元正态生成相关样本 \\(M_n(\\cdot)\\)", "令 \\(M_n(\\cdot) = Q_i(\\tau_i)\\) 反解违约时间 \\(\\tau_i\\)", "重复约 100,000 次得预期违约时间"] }
    ],
    causalChain: [
      { step: "提取未知边际分布", detail: "获取各风险类型或各债券的独立边际分布（无需同分布，也不必是参数分布）。" },
      { step: "百分位映射到标准正态", detail: "利用逆累积正态函数 \\(N^{-1}(Q(t))\\) 将累积概率逐点映射至标准正态坐标。" },
      { step: "注入相关结构连接", detail: "在多元标准正态 \\(M_n\\) 中赋予相关矩阵 \\(\\rho_M\\) 求出多资产联合违约概率。" },
      { step: "Cholesky 抽样反解时间", detail: "多资产情形下重复抽取相关随机数并匹配市场违约曲线反推各资产违约时间 \\(\\tau_i\\)。" }
    ],
    sections: [
      {
        num: "10.1",
        titleZh: "Copula 通用定义与高斯连接函数",
        titleEn: "Copula Purpose & Gaussian Copula",
        summary: "传统线性相关性存在严重局限：（1）仅在**多元椭圆分布**（如正态分布）下才是相依性的良好度量；（2）相关系数为 0 未必意味着统计独立；（3）当分布方差未定义时相关性失效；（4）单调非线性变换会改变相关系数。\n\n**Copula（连接函数）**是一个将 \\([0,1]^n\\) 映射至 \\([0,1]\\) 的函数 \\(C\\)，最大优势在于**允许将变量之间的相依性结构与各自未知的边际分布 \\(G_i(u_i)\\) 分开建模**（边际分布可以是任意形状的参数或非参数分布）。2000 年 David Li 将多元 Copula 引入金融后一度风靡 CDO 定价，但 2007-2009 年危机暴露了过度依赖单一高斯相关参数的缺陷。\n\n**高斯连接函数（Gaussian Copula）**将每个变量的边际分布按**百分位一一对应（percentile-to-percentile）**映射至均值 0、标准差 1 的标准正态分布（如 5% 分位映射为 -1.645），再连接成一个联合多元标准正态分布 \\(M_n\\)。应用于违约风险时称为**高斯违约时间 Copula（\\(C_{GD}\\)）**，输入为各资产的**累积违约概率 \\(Q_i(t)\\)**，计算时**绝不可直接代入违约率本身或边际违约概率**。",
        keyPoints: [
          "Copula 的核心价值：**分离建模边际分布与相依结构**；它不仅能连接参数分布，也能连接非参数边际分布。",
          "两资产高斯 Copula 只需**一个相关系数 \\(\\rho\\)**，不需要相关矩阵 \\(\\rho_M\\)。",
          "求第 \\(t\\) 年末前两公司联合违约概率必须写成：\\(M_2(X_B \\le N^{-1}(Q_B(t)) \\cap X_C \\le N^{-1}(Q_C(t)))\\)。"
        ],
        figures: [
          {
            id: "fig_10_1",
            figNum: "Figure 10.1",
            titleZh: "高斯 Copula 将未知分布百分位映射至标准正态分布",
            captionZh: "两个形状截然不同的未知边际分布 X 与 Y，分别按百分位点映射至标准正态分布，再定义相关结构。",
            kind: "original"
          },
          {
            id: "fig_10_2",
            figNum: "Figure 10.2",
            titleZh: "B 级与 C 级公司 1-5 年违约概率表",
            captionZh: "高收益债券第 1 年违约率最高（C 级 23.8%），随后逐年下降。",
            kind: "original"
          },
          {
            id: "fig_10_3",
            figNum: "Figure 10.3",
            titleZh: "累积违约概率向标准正态分位数的映射表",
            captionZh: "先累加求 Q_B(t) 与 Q_C(t)，再通过 NORMSINV 映射为 -1.513、-0.712 等标准正态分位数；得 1 年内联合违约概率 3.4%。",
            kind: "original"
          }
        ]
      },
      {
        num: "10.2",
        titleZh: "多资产相关违约时间的模拟流程",
        titleEn: "Correlated Default Time via Cholesky Decomposition",
        summary: "当组合资产数量超过 2 个时，使用高斯 Copula 推导某个资产相对其他所有资产的**相关违约时间 \\(\\tau_i\\)** 没有闭式解析解，必须通过数值模拟实现：\n1. 对多元正态相关矩阵 \\(\\rho_M\\) 执行 **Cholesky 分解**，抽样得到相关的多元 Copula 样本 \\(M_n(\\cdot) \\in [0,1]\\)。\n2. 通过 Excel 或牛顿-拉夫逊（Newton-Raphson）搜索，令抽样概率等于市场隐含的个体累积违约概率：**\\(M_n(\\cdot) = Q_i(\\tau_i)\\)**，反解出该次抽样对应的违约时间 \\(\\tau_i\\)（例如 Figure 10.4 中抽得 0.25 对应约 3.5 年）。\n3. 将上述抽样重复例如 **100,000 次**，统计平均违约时间与联合违约分布。",
        keyPoints: [
          "多资产模拟关键词：**Cholesky 分解** + **无闭式解需蒙特卡洛重复抽样** + 核心映射方程 \\(M_n(\\cdot) = Q_i(\\tau_i)\\)。"
        ],
        figures: [
          {
            id: "fig_10_4",
            figNum: "Figure 10.4",
            titleZh: "随机抽样映射资产违约时间示意图",
            captionZh: "在纵轴定位抽样所得 25% 累积违约概率，沿水平线相交个体累积违约曲线后垂直读取违约时间 3.5 年。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "通用连接函数（Copula）",
        latex: "C[G_1(u_1), \\ldots, G_n(u_n)] = F_n\\left[F_1^{-1}(G_1(u_1)), \\ldots, F_n^{-1}(G_n(u_n)); \\rho_F\\right]",
        meaning: "\\(G_i(u_i)\\) 为各自未知的边际分布，\\(F_n\\) 为选定的联合累积分布函数，\\(\\rho_F\\) 为其相关矩阵。"
      },
      {
        name: "高斯违约时间 Copula（多元与二元）",
        latex: "C_{GD}[Q_1(t), \\ldots, Q_n(t)] = M_n\\left[N^{-1}(Q_1(t)), \\ldots, N^{-1}(Q_n(t)); \\rho_M\\right]",
        meaning: "二元情形下简化为 \\(M_2[N^{-1}(Q_B(t)), N^{-1}(Q_C(t)); \\rho]\\)，仅需单一相关系数 \\(\\rho\\)。"
      },
      {
        name: "违约时间反解方程",
        latex: "M_n(\\cdot) = Q_i(\\tau_i)",
        meaning: "结合 Cholesky 分解生成的随机样本概率与个体累积违约曲线反推违约时间 \\(\\tau_i\\)。"
      }
    ],
    misconceptions: [
      {
        myth: "通用 Copula 公式中的 \\(G_i(u_i)\\) 是标准正态单变量分布，且所有基础分布必须相同。",
        reality: "恰恰相反！\\(G_i(u_i)\\) 是**未知且可能形态各异的原始边际分布**；被映射到标准正态的是 \\(N^{-1}(G_i(u_i))\\)。"
      },
      {
        myth: "使用高斯 Copula 计算两家公司 2 年内联合违约概率时，直接把累积违约概率本身（如 0.1133、0.2969）代入联合分布。",
        reality: "错误！必须先将**累积违约概率**经逆标准正态函数映射为**标准正态百分位数**（如 -1.209、-0.533），再代入双元正态分布。"
      },
      {
        myth: "即使在方差未被定义的重尾分布中，线性相关系数仍是有效的相依性度量。",
        reality: "错误！方差未定义时皮尔逊相关性无意义，且仅在多元椭圆分布下线性相关才是良好度量。"
      }
    ],
    terms: [
      { zh: "连接函数", en: "Copula Function", def: "将多个独立且形态各异的边际分布耦合为单一联合多元分布，同时保留各边际特征的函数。" },
      { zh: "高斯违约时间 Copula", en: "Gaussian Default Time Copula", def: "将个体累积违约概率按百分位映射至多元标准正态分布以估计联合违约概率的模型。" },
      { zh: "多元椭圆分布", en: "Elliptical Distribution", def: "包括正态与 t 分布在內的对称分布族，在此族内线性相关系数是良好的相依性度量。" },
      { zh: "Cholesky 分解", en: "Cholesky Decomposition", def: "在多资产高斯 Copula 蒙特卡洛模拟中生成满足目标相关矩阵样本的矩阵分解方法。" }
    ]
  },

  // ==================== READING 11 ====================
  {
    id: 11,
    part: 3,
    partName: "相关性建模与固收对冲定价",
    titleZh: "R11 回归对冲与主成分分析",
    titleEn: "Regression Hedging and Principal Component Analysis",
    los: [
      { id: "LO 11.a", textZh: "解释对债券头寸使用 DV01 中性对冲（DV01-neutral hedge）的局限性。", textEn: "Explain the drawbacks to using a DV01-neutral hedge for a bond position." },
      { id: "LO 11.b", textZh: "描述回归对冲（regression hedge）并解释其如何改进标准 DV01 中性对冲。", textEn: "Describe a regression hedge and explain how it can improve a standard DV01-neutral hedge." },
      { id: "LO 11.c", textZh: "计算回归对冲调整因子 \\(\\beta\\)。", textEn: "Calculate the regression hedge adjustment factor, beta." },
      { id: "LO 11.d", textZh: "计算实施单变量回归对冲所需的对冲工具面值。", textEn: "Calculate the face value of an offsetting position needed to carry out a regression hedge." },
      { id: "LO 11.e", textZh: "计算实施双变量回归对冲所需的多个互换对冲工具面值。", textEn: "Calculate the face value of multiple offsetting swap positions needed to carry out a two-variable regression hedge." },
      { id: "LO 11.f", textZh: "对比水平回归（level regression）与变动回归（change regression）。", textEn: "Compare and contrast level and change regressions." },
      { id: "LO 11.g", textZh: "解释回归对冲为何不同于反向回归对冲（reverse regression hedge）。", textEn: "Explain why and how a regression hedge differs from a hedge based on a reverse regression." },
      { id: "LO 11.h", textZh: "描述主成分分析（PCA）及其在构建对冲组合中的应用。", textEn: "Describe principal component analysis and explain how it is applied to constructing a hedging portfolio." }
    ],
    bigIdea: "传统的 **DV01 中性对冲**天真地假设“名义债收益率与 TIPS 实际收益率同涨同跌 1:1”，在现实中往往失灵。**回归对冲**利用历史最小二乘回归估计斜率 \\(\\beta\\)，不仅精准调整对冲面值，还能**直接给出对冲后组合波动率的估计**；进一步可拓展至**双变量互换对冲**，并用 **PCA 主成分分析**将 30 年期收益率曲线浓缩为 3 个互不相关的因子（水平、斜率、曲率）。",
    mindMapNodes: [
      { title: "DV01 中性 vs 回归对冲", items: ["DV01 中性假设两收益率 1:1 变动", "实证中名义收益率变动通常大于实际收益率", "回归对冲乘以调整因子 \\(\\beta\\)", "额外优势：自动给出对冲组合波动率估计"] },
      { title: "单/双变量对冲面值", items: ["单变量：\\(F^R = F^N (DV01^N / DV01^R) \\beta\\)", "双变量（如 10Y+30Y 对冲 20Y 互换）：", "风险权重 \\(= \\beta^{10}, \\beta^{30}\\)", "假设局限：\\(\\beta\\) 随时间恒定（须分期检验）"] },
      { title: "水平/变动与反向回归", items: ["水平回归 vs 变动回归：系数均无偏一致", "两者误差项均存在**序列相关**（非有效）", "反向回归对调自/因变量 -> 对冲比例不同", "选择取决于**哪一端头寸面值固定**"] },
      { title: "主成分分析（PCA）", items: ["30 个期限利率转化为 30 个互不相关因子", "所有 PC 方差之和 = 原利率方差总和", "每个 PC 依次提取剩余最大可能方差", "仅前 3 个 PC 即可逼近整条曲线风险"] }
    ],
    causalChain: [
      { step: "发现 DV01 中性失真", detail: "名义收益率与实际收益率（或公司债与国债）并非完全同幅变动，导致裸露利差波动。" },
      { step: "回归估计对冲系数 beta", detail: "将目标债收益率变动对对冲工具变动回归，得到最小化组合损益方差的最优 \\(\\beta\\)。" },
      { step: "拓展双变量与核查稳健性", detail: "用相邻流动期限（10Y+30Y）对冲非流动期限（20Y），警惕序列相关与 \\(\\beta\\) 时变。" },
      { step: "PCA 降维统一描述曲线", detail: "跳过繁琐的两两回归，以少量正交主成分高效刻画全期限结构对冲敞口。" }
    ],
    sections: [
      {
        num: "11.1",
        titleZh: "DV01 中性对冲缺陷与单/双变量回归对冲",
        titleEn: "DV01-Neutral vs Single- & Two-Variable Regression Hedge",
        summary: "标准 **DV01 中性对冲**假设被对冲债券（如美国国债名义收益率）与对冲工具（如 TIPS 实际收益率）永远上涨或下跌相同基点数。然而实证表明，实际收益率每变动 1 bp，名义收益率变动通常**超过 1 bp** 且存在显著离散度。\n\n**回归对冲**通过历史最小二乘回归 \\(\\Delta y_t^N = \\alpha + \\beta \\Delta y_t^R + \\varepsilon_t\\) 估计斜率调整因子 \\(\\beta\\)，对冲面值修正为 \\(F^R = F^N (DV01^N / DV01^R) \\times \\beta\\)。其核心优势在于：**能直接评估对冲后组合的预计波动率**（结合 \\(R^2\\) 与回归标准误 SER）。但必须警惕：它假设 **\\(\\beta\\) 跨时间恒定**，最佳实践是在不同样本时段分别估计以核查 \\(\\beta\\) 的稳定性。\n\n**双变量回归对冲**常用于对冲流动性较差的中间期限互换（如用 10 年和 30 年互换组合对冲 20 年互换）：\\(\\beta^{10}\\) 与 \\(\\beta^{30}\\) 直接充当风险权重（Risk Weights），即分别对冲 20 年互换总 DV01 的对应百分比，比单变量对冲提供更高的 \\(R^2\\)。",
        keyPoints: [
          "必记对比：若题干已给出当前 DV01 中性下的 TIPS 面值（如 8,980 万美元）和回归 \\(\\beta = 1.0274\\)，调整后应持有 \\(89.8 \\times 1.0274 = 92.26\\)M，需**增持 246 万美元** TIPS。",
          "双变量对冲面值公式：\\(F^{10} = F^{20} \\cdot \\frac{DV01^{20}}{DV01^{10}} \\cdot \\beta^{10}\\)，\\(F^{30} = F^{20} \\cdot \\frac{DV01^{20}}{DV01^{30}} \\cdot \\beta^{30}\\)。"
        ],
        example: {
          title: "1 亿美元名义国债的 DV01 中性与回归对冲（原书 Example）",
          given: "卖出 \\(\\$100\\text{M}\\) 国债（DV01=0.068），买入 TIPS（DV01=0.084），回归得 \\(\\beta = 1.0198\\)。",
          solution: "1. DV01 中性：\\(F^R = 100 \\times (0.068 / 0.084) = \\$80.95\\text{M}\\)。\n2. 回归对冲：\\(F^R = 80.95 \\times 1.0198 = \\$82.55\\text{M}\\)。"
        },
        figures: [
          {
            id: "gen_11_reg_hedge_pca",
            figNum: "补充图 11.1",
            titleZh: "回归对冲斜率修正与 PCA 主成分因子载荷示意",
            captionZh: "左图展示实际收益率变动与名义收益率变动的回归拟合线（斜率 \\(\\beta=1.18\\)）与 DV01 中性 45 度线的偏差；右图展示 PCA 前三因子（水平、斜率、曲率）的典型期限载荷。",
            kind: "generated"
          }
        ]
      },
      {
        num: "11.2",
        titleZh: "水平 vs 变动回归、反向回归与 PCA 主成分分析",
        titleEn: "Level/Change, Reverse Regression & PCA",
        summary: "**水平回归（level-on-level）与变动回归（change-on-change）**：两者估计出的回归系数均为**无偏且一致（unbiased and consistent）**，但**两种方法下的误差项均存在序列相关（serially correlated）**，导致系数估计并非有效（efficient）。因此引入第三种自回归误差建模：\\(\\varepsilon_t = \\rho \\varepsilon_{t-1} + v_t\\)。\n\n**反向回归对冲（Reverse Regression）**：把因变量与自变量互换（例如用国债对公司债回归）。原书算例中：对冲 1 亿美元 XYZ 公司债（DV01=0.30），正向回归 \\(\\beta=0.75\\) 需卖 9,000 万国债（DV01=0.25）；反向回归 \\(\\beta=0.95\\) 对冲同样 9,000 万国债只需买 7,125 万 XYZ 公司债！两笔交易的风险权重和损益标准差（60 万 vs 45 万）截然不同，因为回归是非对称的：**选择哪一种取决于哪个头寸面值是固定的**（固定公司债面值 -> 正向回归最小化 P&L 方差；固定国债面值 -> 反向回归最小化 P&L 方差）。\n\n**主成分分析（PCA）**：对 1 至 30 年互换利率构建 30 个主成分（PCs），满足三大性质：（1）所有 PC 方差之和等于原 30 个利率方差总和；（2）所有 PC **彼此不相关（正交）**；（3）每个 PC 在给定先前 PC 后**包含尽可能大的方差**。实践中仅需**前 3 个 PC**（水平、斜率、曲率）即可高度逼近整条 30 年曲线的波动。",
        keyPoints: [
          "必考陷阱：反向回归斜率并不等于正向回归斜率的倒数（除非 \\(R^2 = 1\\)），因此两种交易的风险敞口**不等价**。",
          "PCA 三性质口诀：**方差守恒、彼此正交、依次极大**。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "单变量回归与面值计算",
        latex: "\\Delta y_t^N = \\alpha + \\beta \\Delta y_t^R + \\varepsilon_t, \\qquad F^R = F^N \\left(\\frac{\\text{DV01}^N}{\\text{DV01}^R}\\right) \\beta",
        meaning: "通过历史收益率变动回归得到 \\(\\beta\\)，修正传统 DV01 中性对冲面值。"
      },
      {
        name: "双变量回归对冲风险权重",
        latex: "\\Delta y_t^{20} = \\alpha + \\beta^{10}\\Delta y_t^{10} + \\beta^{30}\\Delta y_t^{30} + \\varepsilon_t, \\qquad \\frac{-F^k \\cdot \\text{DV01}^k}{F^{20} \\cdot \\text{DV01}^{20}} = \\beta^k",
        meaning: "\\(k \\in \\{10, 30\\}\\)，以两只高流动性互换按回归风险权重 \\(\\beta^k\\) 对冲 20 年互换。"
      },
      {
        name: "水平回归、变动回归与误差自回归模型",
        latex: "y_t = \\alpha + \\beta x_t + \\varepsilon_t, \\quad \\Delta y_t = \\alpha + \\beta \\Delta x_t + \\Delta \\varepsilon_t, \\quad \\varepsilon_t = \\rho \\varepsilon_{t-1} + v_t",
        meaning: "水平与变动回归系数均无偏一致，但误差项均呈现时间序列相关。"
      }
    ],
    misconceptions: [
      {
        myth: "变动回归（change-on-change）的误差项完全不相关，只有水平回归存在序列相关。",
        reality: "错误！原书明确指出：**水平回归与变动回归两种方法的误差项都随时间存在相关性**。"
      },
      {
        myth: "若回归建议卖出 9,360 万国债对冲 1 亿公司债，那么对冲 1 亿国债就等价于卖出 1 亿公司债。",
        reality: "错误！由于回归是非对称的，反向回归得到的斜率并非正向斜率倒数，两者对冲比率、风险权重和波动率完全不同。"
      },
      {
        myth: "回归对冲的调整因子 \\(\\beta\\) 就是对冲工具与目标组合收益率标准差之比。",
        reality: "漏了相关系数！标准 OLS 斜率是 \\(\\beta = \\rho \\cdot (\\sigma_Y / \\sigma_X)\\)，只有在完全相关（\\(\\rho=1\\)）时才等于标准差之比。"
      }
    ],
    terms: [
      { zh: "DV01 中性对冲", en: "DV01-Neutral Hedge", def: "令被对冲头寸与对冲工具美元久期相等的对冲方法，隐含收益率 1:1 变动的强假设。" },
      { zh: "回归对冲", en: "Regression Hedge", def: "用历史收益率回归斜率 \\(\\beta\\) 调整 DV01 中性比例，并估计对冲后组合波动率。" },
      { zh: "反向回归对冲", en: "Reverse Regression Hedge", def: "将原回归的因变量与自变量互换所构建的对冲，适用于固定原对冲工具面值的情形。" },
      { zh: "主成分分析", en: "Principal Component Analysis (PCA)", def: "将多期限相关利率转化为少数互不相关（正交）且按方差降序排列因子的降维技术。" }
    ]
  },

  // ==================== READING 12 ====================
  {
    id: 12,
    part: 3,
    partName: "相关性建模与固收对冲定价",
    titleZh: "R12 期限结构模型套利定价",
    titleEn: "Arbitrage Pricing With Term Structure Models",
    los: [
      { id: "LO 12.a", textZh: "使用二叉树（binomial tree）计算零息债券的期望贴现值。", textEn: "Calculate the expected discounted value of a zero-coupon security using a binomial tree." },
      { id: "LO 12.b", textZh: "构建并运用无套利论证与复制组合为债券看涨期权定价。", textEn: "Construct and apply an arbitrage argument to price a call option on a zero-coupon security using replicating portfolios." },
      { id: "LO 12.c", textZh: "定义风险中性定价（risk-neutral pricing）并应用于期权定价。", textEn: "Define risk-neutral pricing and apply it to option pricing." },
      { id: "LO 12.d", textZh: "解释真实概率与风险中性概率的差异及其与利率漂移的关系。", textEn: "Explain the difference between true and risk-neutral probabilities and apply this difference to interest rate drift." },
      { id: "LO 12.e", textZh: "解释如何将固收衍生品套利定价扩展至多期二叉树。", textEn: "Explain how the principles of arbitrage pricing of derivatives on fixed-income securities can be extended over multiple periods." },
      { id: "LO 12.f", textZh: "定义期权调整利差（OAS）并应用于证券定价。", textEn: "Define option-adjusted spread (OAS) and apply it to security pricing." },
      { id: "LO 12.g", textZh: "描述在期权定价中使用重组树（recombining trees）的原因。", textEn: "Describe the rationale behind the use of recombining trees in option pricing." },
      { id: "LO 12.h", textZh: "给定利率树与风险中性概率，计算固定期限国债互换（CMT swap）价值。", textEn: "Calculate the value of a constant-maturity Treasury swap, given an interest rate tree and the risk-neutral probabilities." },
      { id: "LO 12.i", textZh: "评估缩小时间步长对固收衍生品定价的利弊。", textEn: "Evaluate the advantages and disadvantages of reducing the size of the time steps on the pricing of derivatives on fixed-income securities." },
      { id: "LO 12.j", textZh: "评估 Black-Scholes-Merton（BSM）模型应用于固收衍生品估值的适用性。", textEn: "Evaluate the appropriateness of the Black-Scholes-Merton model when valuing derivatives on fixed-income securities." }
    ],
    bigIdea: "为什么股票的 BSM 公式不能直接给债券期权定价？因为**债券有价格上限、短期利率并非恒定、债券波动率随到期归零**。本章确立了固收衍生品定价的黄金范式——**无套利风险中性利率二叉树**：先通过**倒推归纳法（backward induction）**让基准债券模型价匹配市场价，再逐步给期权与 CMT 互换定价，并引入 **OAS** 衡量相对便宜或昂贵，以及分析**可赎回/可回售债券**的凸性特征。",
    mindMapNodes: [
      { title: "无套利与风险中性", items: ["铁律：二叉树生成的活跃国债价 = 市价", "倒推法：各节点价值 = 下期两状态期望现值", "风险中性概率与真实概率之差 = 利率漂移", "两种等价校准法：调利率或调概率"] },
      { title: "多期期权与 CMT 互换", items: ["期权三步：定债券价 -> 算到期内在价值 -> 倒推", "付息债贴现时务必加上当期票息 PMT", "CMT 互换倒推：当期期望现值 + 当期现金流", "缩小时间步长：更精准但计算剧增"] },
      { title: "重组树与 OAS", items: ["重组树：先上后下 = 先下后上（节节点）", "状态依赖波动率 -> 非重组树（难计算）", "OAS：加到所有**折现率**上使模型价=市价", "模型价 > 市价 => 便宜（正 OAS）"] },
      { title: "BSM 缺陷与含权债券", items: ["BSM 三大失效：无价格上限/利率恒定/波动恒定", "可赎回债（Callable）：低利率端**负凸性**、封顶", "可回售债（Putable）：高利率端设价格**下限保护**", "低利率下可赎回债再投资风险加剧"] }
    ],
    causalChain: [
      { step: "识别 BSM 债期失效", detail: "债券价格存在上限、价格波动率收敛至零且利率随机变动，迫使我们改用整条利率树。" },
      { step: "校准无套利利率树", detail: "利用风险中性概率（或调整节点利率）确保二叉树精确复现活跃国债的市场价格。" },
      { step: "倒推定价衍生品与 OAS", detail: "自到期日逐期向第 0 期折现求债券期权与 CMT 互换价值，并反解 OAS 评估相对价值。" },
      { step: "刻画含权债券凸性变形", detail: "发行人赎回权在低利率端压缩价格形成负凸性；持有人回售权在高利率端托底。" }
    ],
    sections: [
      {
        num: "12.1",
        titleZh: "风险中性利率二叉树与倒推归纳法",
        titleEn: "Binomial Trees, Backward Induction & Risk-Neutral Pricing",
        summary: "**利率二叉树**刻画每期利率仅能上升（U）或下降（L）两种可能路径，各节点利率为对应的 1 期远期利率。构造铁律是**禁止套利机会**：模型生成的活跃发行债券（on-the-run）价值必须精确等于其市场价格。**倒推归纳法（Backward induction）**从到期日出发，每个节点的价值等于下一期两个可能状态现金流（**付息债必须加回当期票息**）以本节点利率折现后的期望值。\n\n使用 0.5/0.5 等概率未必能精确匹配市价，因为 0.5 往往是真实世界概率。为消除套利，我们需采用**风险中性定价（risk-neutral pricing）**，两种方法殊途同归：（1）调整树上各节点利率使模型价等于市价，再用给定概率倒推；（2）保持树上利率不变，调整**风险中性概率**使模型价等于市价。**风险中性概率与真实概率之间的差异即对应利率漂移（interest rate drift）**。",
        keyPoints: [
          "重组树（recombining tree）满足 \\(i_{2, LU} = i_{2, UL}\\)，节点数随期数线性增长；若存在**状态依赖波动率（state-dependent volatility）**则成为**非重组树**，多期下节点呈指数爆炸、难以计算。"
        ],
        figures: [
          {
            id: "fig_12_1",
            figNum: "Figure 12.1",
            titleZh: "2 期重组利率二叉树结构",
            captionZh: "展示从 t=0 到第 2 期的节点命名规则，重组属性确保先下后上与先上后下汇于同一节点。",
            kind: "original"
          },
          {
            id: "fig_12_2",
            figNum: "Figure 12.2",
            titleZh: "2 年期零息无含权债券倒推定价树",
            captionZh: "面值 100 的零息债经第 1 期 7.1826%/5.3210% 与第 0 期 4.5749% 倒推得现价 90.006，证明树无套利。",
            kind: "original"
          }
        ]
      },
      {
        num: "12.2",
        titleZh: "多期债券期权、CMT 互换定价与 OAS",
        titleEn: "Bond Options, CMT Swaps & OAS",
        summary: "**债券期权定价三步法**：（1）用利率树倒推算出各节点标的债券价格（欧式期权只需到期日节点价，但养成算全树习惯更稳妥）；（2）在期权到期节点计算内在价值 \\(\\max(P - K, 0)\\) 或 \\(\\max(K - P, 0)\\)；（3）利用风险中性概率与节点利率逐期倒推回第 0 期。\n\n**固定期限国债互换（CMT swap）**将浮动利率与国债收益率互换。倒推时注意：每个中间节点的互换价值 = **下期两状态期望折现值 + 该节点当期支付的互换现金流**！\n\n**期权调整利差（OAS）**是将一个固定利差加到二叉树上**所有用于折现的风险中性利率上**（**不改变用于生成现金流的利率**），使得模型定价恰好等于当前市场价格。若最初模型价高于市价，说明证券**便宜（trading cheap，需正 OAS）**；若模型价低于市价，说明**昂贵（trading rich，需负 OAS）**。\n\n**时间步长（time steps）权衡**：缩小时间步长（如日度步长）会大幅提升定价真实度与精度，但代价是树规模和计算复杂度急剧上升。",
        keyPoints: [
          "必记细节：计算 OAS 时只调整**折现率**，不改变用来计算现金流的参考利率。",
          "原书欧式看涨期权例题（3 年 7% 债，2 年到期，K=100）答案 0.45；配套 MQ 看跌期权（K=101）答案 1.17。"
        ],
        figures: [
          {
            id: "fig_12_3",
            figNum: "Figure 12.3",
            titleZh: "3 年期 7% 付息债欧式看涨期权未完成二叉树",
            captionZh: "已知第 1 年风险中性上涨概率 0.76、第 2 年 0.60 及各节点利率。",
            kind: "original"
          },
          {
            id: "fig_12_4",
            figNum: "Figure 12.4",
            titleZh: "3 年期 7% 付息债欧式看涨期权完整定价树",
            captionZh: "经倒推得债券现价 105.01，欧式看涨期权（K=100）当前价值为 0.45。",
            kind: "original"
          },
          {
            id: "fig_12_5",
            figNum: "Figure 12.5",
            titleZh: "CMT 互换未完成定价树",
            captionZh: "半年付息一次，名义本金 100 万，现金流为 (1M/2)*(y_CMT - 7%)。",
            kind: "original"
          },
          {
            id: "fig_12_6",
            figNum: "Figure 12.6",
            titleZh: "CMT 互换完整定价树",
            captionZh: "含当期现金流倒推得第 0 期互换价值 1,466.63；若市价为 1,464.40 则需加 20 bps 的 OAS。",
            kind: "original"
          }
        ]
      },
      {
        num: "12.3",
        titleZh: "BSM 债期三大失效假设与含权债券凸性",
        titleEn: "BSM Limitations & Callable / Putable Bonds",
        summary: "**Black-Scholes-Merton（BSM）**模型不适用于固定收益衍生品定价，因为其三大假设与债券现实冲突：\n1. **无价格上限**：股票理论上可无限上涨，但**债券存在价格上限**（零利率下零息债最高等于面值，付息债等于本金加全部票息）。\n2. **无风险利率恒定**：债券衍生品价值本身由利率曲线变动驱动，绝不能假设利率不变。\n3. **价格波动率恒定**：债券接近到期日时价格被拉回面值，波动率逐步趋近于 0（拉向面值效应）。\n\n**含权债券的价格-收益率曲线**：\n- **可赎回债券（Callable bond）**：赋予**发行人**赎回权（投资者空头看涨期权）。收益率高于临界值 \\(y'\\) 时呈正常正凸性；一旦收益率**低于 \\(y'\\)**，价格受赎回价封顶出现**价格压缩 / 负凸性（negative convexity）**，价格波动率更低，且投资者面临更严重的**再投资风险**。\n- **可回售债券（Putable bond）**：赋予**投资者**回售权（投资者多头看跌期权）。收益率低于 \\(y'\\) 时贴近无含权债；收益率**高于 \\(y'\\)** 时，回售价构成坚实的**价格下限（floor）**。",
        keyPoints: [
          "必记辨析：可赎回债是在**收益率下降时**封顶资本利得（而非收益率上升时），并加剧低利率下的再投资风险。"
        ],
        figures: [
          {
            id: "fig_12_7",
            figNum: "Figure 12.7",
            titleZh: "可赎回债券价格-收益率曲线（负凸性）",
            captionZh: "当收益率跌破 y' 时，发行人赎回权压制价格继续上涨，曲线向赎回价水平线收敛。",
            kind: "original"
          },
          {
            id: "fig_12_8",
            figNum: "Figure 12.8",
            titleZh: "可回售债券价格-收益率曲线（下限保护）",
            captionZh: "当收益率升破 y' 时，持有人回售权在下方托底，跌幅远小于无含权债券。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "二叉树单步倒推定价公式（含票息）",
        latex: "V_t = \\frac{q (V_{t+1, U} + C_{t+1}) + (1-q)(V_{t+1, L} + C_{t+1})}{1 + i_t}",
        meaning: "\\(q\\) 为风险中性上涨概率，\\(i_t\\) 为当前节点 1 期远期利率，\\(C_{t+1}\\) 为下期支付的票息。"
      },
      {
        name: "CMT 互换半年现金流公式",
        latex: "\\text{Payoff} = \\frac{\\text{Notional}}{2} \\times (y_{\\text{CMT}} - K)",
        meaning: "倒推中间节点时，须在折现下期期望价值之外加上本节点已发生的现金流。"
      },
      {
        name: "期权调整利差（OAS）折现",
        latex: "V_t = \\frac{q V_{t+1, U} + (1-q) V_{t+1, L}}{1 + (i_t + \\text{OAS})/m} + CF_t",
        meaning: "OAS 仅加在**折现率**上，使模型价格恰好等于市场成交价；\\(m\\) 为年复利频次。"
      }
    ],
    misconceptions: [
      {
        myth: "风险中性定价是指用真实世界历史概率对未来预期现金流按无风险利率折现。",
        reality: "错误！必须使用**风险中性概率**折现（风险中性概率与真实概率之差反映风险溢价/漂移），才能消除套利机会。"
      },
      {
        myth: "计算 OAS 时，需要同步提高二叉树上用来计算浮动现金流与折现的利率。",
        reality: "错误！OAS **只加在折现率上**，不改变用来生成现金流的参考利率。"
      },
      {
        myth: "可赎回债券在收益率上升时资本利得封顶，呈现正凸性。",
        reality: "错！是在收益率**下降**时价格逼近赎回价而被封顶，呈现**负凸性**（价格压缩）。"
      }
    ],
    terms: [
      { zh: "倒推归纳法", en: "Backward Induction", def: "从二叉树到期节点出发，逐期折现并加回当期现金流推算当前第 0 期价值的方法。" },
      { zh: "重组二叉树", en: "Recombining Tree", def: "满足先上后下等于先下后上的利率树，能大幅减少多期节点数量。" },
      { zh: "期权调整利差", en: "Option-Adjusted Spread (OAS)", def: "加在树上各折现率上的常数利差，用于使含权证券模型价精确等于市场价。" },
      { zh: "固定期限国债互换", en: "CMT Swap", def: "交换浮动利率与特定期限国债收益率（如 10 年期）的利率互换。" },
      { zh: "负凸性", en: "Negative Convexity", def: "可赎回债券在低利率端因赎回上限压制导致价格涨幅递减的特性。" }
    ]
  },

  // ==================== READING 13 ====================
  {
    id: 13,
    part: 3,
    partName: "相关性建模与固收对冲定价",
    titleZh: "R13 预期、风险溢价、凸性与期限结构形状",
    titleEn: "Expectations, Risk Premium, Convexity, and the Shape of the Term Structure",
    los: [
      { id: "LO 13.a", textZh: "解释利率预期在决定期限结构形状中的作用。", textEn: "Explain the role of interest rate expectations in determining the shape of the term structure." },
      { id: "LO 13.b", textZh: "应用风险中性利率树评估利率波动率对期限结构形状的影响。", textEn: "Apply a risk-neutral interest rate tree to assess the effect of volatility on the shape of the term structure." },
      { id: "LO 13.c", textZh: "利用詹森不等式（Jensen's inequality）估计凸性效应（convexity effect）。", textEn: "Estimate the convexity effect using Jensen's inequality." },
      { id: "LO 13.d", textZh: "识别债券回报的三要素分解，并计算风险厌恶投资者的预期回报与远期利率。", textEn: "Identify the components into which the return on a bond can be decomposed, and calculate the expected return on a bond for a risk-averse investor." }
    ],
    bigIdea: "收益率曲线为什么有时向上倾斜、有时平坦、有时倒挂？答案藏在三大力量之中：**市场对未来短期利率的预期（Expectations）**、**风险厌恶投资者索取的久期风险溢价（Risk Premium）**以及由**利率波动率与詹森不等式共同催生的凸性效应（Convexity Effect）**。其中凸性会推高债券价格、压低远期/即期收益率，且随期限和波动率递增。",
    mindMapNodes: [
      { title: "纯预期理论与曲线形状", items: ["预期不变 -> 平坦曲线", "预期上升（8%, 10%, 12%）-> 向上倾斜", "预期下降（8%, 6%, 4%）-> 向下倾斜", "几何平均求多年期即期利率"] },
      { title: "利率波动与决策树", items: ["无确定性时用风险中性决策树倒推零息债价", "由债价反解隐含即期利率 \\(\\hat{r}(T)\\)", "波动率推高期望债价、**压低隐含即期利率**", "凸性价值 = 零波动预期率 - 隐含即期率"] },
      { title: "詹森不等式与凸性效应", items: ["\\(E[1/(1+r)] > 1/E[1+r]\\)", "因为折现因子是利率的**严格凸函数**", "期限越长，凸性效应越大（2Y 1.84 bps -> 3Y 5 bps）", "波动率越高，凸性效应越大（1.84 bps -> 4.2 bps）"] },
      { title: "回报分解与风险溢价", items: ["回报 = 远期利率 - 久期x利率变动 + 0.5x凸性x波率平方", "风险中性：预期回报 = 短期无风险利率 \\(r_0\\)", "风险厌恶：预期回报 = \\(r_0 + \\lambda D\\)", "远期利率 = 预期变化 + 风险溢价 - 凸性扣减"] }
    ],
    causalChain: [
      { step: "确定无波动预期基准", detail: "对未来各期预期 1 年利率取几何平均，奠定短期曲线形状（上倾/平坦/下倾）。" },
      { step: "注入利率波动率", detail: "借助决策树和詹森不等式发现波动率令期望债券价格高于均值折现价格。" },
      { step: "量化凸性压低利率幅度", detail: "期限越长、利率波动越大，价格-收益率曲线越凸，隐含即期与远期利率被压低越多。" },
      { step: "叠加风险溢价完成统一", detail: "合成“预期 + 久期风险溢价 - 凸性效应”的完整远期利率三要素框架。" }
    ],
    sections: [
      {
        num: "13.1",
        titleZh: "利率预期与波动率决策树",
        titleEn: "Rate Expectations & Volatility Decision Trees",
        summary: "在无不确定性的纯预期框架下，\\(n\\) 年期即期利率 \\(\\hat{r}(n)\\) 是未来 \\(n\\) 个 1 年期预期利率的几何平均减 1：预期升（8%、10%、12%）曲线向上倾斜（2Y 8.995%，3Y 9.988%）；预期平则曲线平；预期降则曲线倒挂。短期内预期主导曲线形状；长期内投资者很难准确预判 30 年后的短期利率，但可借助长期实际利率加长期通胀率判断大致水平。\n\n引入**利率波动率**后（风险中性决策树），未来 1 年利率存在多种可能（如 1 年后各 50% 概率为 10% 或 6%，均值仍为 8%），但债券现价不再等于按 8% 两年贴现的 0.85734，而是 **0.85763**，反解隐含 2 年即期利率为 **7.9816%**——低于 8% 的差额 **1.84 bps** 正是**凸性价值（value of convexity）**！",
        keyPoints: [
          "波动率存在时，风险中性定价下隐含的 2 年期即期利率**一定低于**预期未来利率均值（因凸性推高了债价）。"
        ],
        figures: [
          {
            id: "fig_13_1",
            figNum: "Figure 13.1",
            titleZh: "2 年期预期 1 年期利率决策树（波动范围 4%-12%）",
            captionZh: "第 1 年 10%/6%（均值 8%），第 2 年 12%/8%/4%（联合概率 25%/50%/25%，均值 8%）。",
            kind: "original"
          },
          {
            id: "fig_13_2",
            figNum: "Figure 13.2",
            titleZh: "2 年期零息债券风险中性定价决策树",
            captionZh: "倒推得现价 0.85763（大于无波动的 0.85734），隐含即期利率 7.9816%，凸性价值 1.84 bps。",
            kind: "original"
          }
        ]
      },
      {
        num: "13.2",
        titleZh: "詹森不等式（Jensen's Inequality）与凸性效应",
        titleEn: "Convexity Effect via Jensen's Inequality",
        summary: "由于零息债价格函数 \\(1/(1+r)\\) 是利率 \\(r\\) 的**严格凸函数**，根据**詹森不等式**：\\(E[1/(1+r)] > 1/E[1+r]\\)。这意味着利率随机波动时，**债券的期望价格始终高于按平均利率贴现得到的价格**，从而迫使其隐含收益率**低于**平均利率。\n\n两大递变规律（原书数字验证）：\n1. **凸性价值随到期期限增加而增大**：2 年期零息债（波幅 2% 一步）凸性价值为 **1.84 bps**；延伸至 3 年期（Figure 13.3 & 13.4）价格 0.79493、隐含利率 7.95%，凸性价值跃升至 **5 bps**。\n2. **凸性价值随利率波动率增加而增大**：仍为 2 年期但第 1 年波幅扩至 11%/5%（Figure 13.5 & 13.6），现价升至 0.85800、隐含利率降至 7.958%，凸性价值由 1.84 bps 飙升至 **4.2 bps**。",
        keyPoints: [
          "必记规律：到期期限越长、利率波动率越高，价格-收益率曲线越凸，凸性价值（收益率压降幅度）越大。"
        ],
        figures: [
          {
            id: "fig_13_3",
            figNum: "Figure 13.3",
            titleZh: "3 年期预期 1 年期利率决策树",
            captionZh: "第 3 年利率分布于 14%、10%、6%、2%，仍保持期望均值 8%。",
            kind: "original"
          },
          {
            id: "fig_13_4",
            figNum: "Figure 13.4",
            titleZh: "3 年期零息债券定价树（凸性增至 5 bps）",
            captionZh: "现价 0.79493，反解隐含 3 年期即期利率 7.95%，较 2 年期的 1.84 bps 明显扩大。",
            kind: "original"
          },
          {
            id: "fig_13_5",
            figNum: "Figure 13.5",
            titleZh: "加大波动率后的 2 年期利率决策树",
            captionZh: "第 1 年利率波幅由 6%-10% 扩至 5%-11%，均值保持 8%。",
            kind: "original"
          },
          {
            id: "fig_13_6",
            figNum: "Figure 13.6",
            titleZh: "高波动率下的 2 年期零息债定价树（凸性 4.2 bps）",
            captionZh: "价格升至 0.85800，隐含即期利率降至 7.958%，凸性价值从 1.84 bps 增至 4.2 bps。",
            kind: "original"
          }
        ]
      },
      {
        num: "13.3",
        titleZh: "债券回报三要素分解、风险溢价与远期利率",
        titleEn: "Bond Return Decomposition & Risk Premium",
        summary: "利用泰勒展开/伊藤引理，债券持有期回报率可精准分解为三大来源：\n1. **远期利率（时间流逝项）**：假定曲线不变时随时间推移赚取的回报（即瞬时远期利率，**不是**瞬时即期利率）。\n2. **利率变动项（久期效应）**：与久期 \\(D\\) 和利率变动 \\(\\Delta r\\) 反向成比例；利率**上升**降低回报，利率**下降**推高回报。\n3. **波动率项（凸性效应）**：\\(\\frac{1}{2} C \\sigma_r^2\\)，与凸性及波动率平方成正比；**无论涨跌，高波动率均增厚债券回报**（波动率下降反而降低回报）。\n\n引入每单位久期风险的风险溢价 \\(\\lambda\\) 后：对于**风险中性**投资者，预期回报等于短期无风险利率 \\(r_0\\)；对于**风险厌恶**投资者，预期回报为 **\\(r_0 + \\lambda D\\)**。将之代入回报分解并整理，可得**远期利率的完整三要素决定式**：\\(f(t) = [r_0 + D \\cdot E(\\Delta r)] + \\lambda D - \\frac{1}{2} C \\sigma_r^2\\)。注意：**凸性虽然提升债券实现回报，却压低了远期利率**，两者在风险厌恶预期回报方程中恰好相互抵消！",
        keyPoints: [
          "计算半年持有期预期回报时，务必将年化预期回报率乘以 0.5（或按题目口径先折半年再计算）。",
          "远期利率公式符号极其重要：预期升息（+）、风险溢价（+）、凸性效应（-）。"
        ],
        example: {
          title: "风险厌恶投资者预期回报与远期利率（原书 Example）",
          given: "短期利率 \\(r_0 = 2.5\\%\\)，久期 \\(D = 7\\)，每单位久期风险溢价 \\(\\lambda = 15\\text{ bps}\\)，预期利率变动 \\(E(\\Delta r) = 0.3\\%\\)，凸性扣减 \\(0.65\\%\\)。",
          solution: "1. 风险厌恶预期回报 \\(= 2.5\\% + 7 \\times 0.15\\% = 3.55\\%\\)。\n2. 远期利率 \\(f(t) = 2.5\\% + 7 \\times 0.3\\% + 7 \\times 0.15\\% - 0.65\\% = 5.00\\%\\)。"
        },
        figures: []
      }
    ],
    equations: [
      {
        name: "纯预期理论下的即期利率几何平均",
        latex: "\\hat{r}(2) = \\sqrt[2]{(1+r_1)(1+r_2)} - 1, \\qquad \\hat{r}(3) = \\sqrt[3]{(1+r_1)(1+r_2)(1+r_3)} - 1",
        meaning: "无不确定性条件下，多年期即期利率等于未来各期预期短期利率的几何平均。"
      },
      {
        name: "詹森不等式（凸性效应）",
        latex: "E\\left[\\frac{1}{1+r}\\right] > \\frac{1}{E[1+r]}",
        meaning: "因折现因子是利率的凸函数，随机利率下的期望债价严格高于按期望利率折现的债价。"
      },
      {
        name: "债券回报三要素分解与风险厌恶预期回报",
        latex: "\\text{return} = f(t) - D\\Delta r + \\frac{1}{2} C \\sigma_r^2, \\qquad E(\\text{return}) = r_0 + \\lambda D",
        meaning: "利率下降推高回报，波动率上升通过凸性增厚回报；风险厌恶者额外索取 \\(\\lambda D\\) 久期溢价。"
      },
      {
        name: "远期利率三要素结构公式",
        latex: "f(t) = [r_0 + D \\cdot E(\\Delta r)] + \\lambda D - \\frac{1}{2} C \\sigma_r^2",
        meaning: "远期利率同时受预期利率变化（+）、久期风险溢价（+）与凸性效应（-）驱动。"
      }
    ],
    misconceptions: [
      {
        myth: "如果未来 3 年预期 1 年期利率为 6%、8%、10%，则 3 年期即期利率等于算术平均值 8.000%。",
        reality: "错误！必须按**几何平均**计算：\\((1.06 \\times 1.08 \\times 1.10)^{1/3} - 1 = 7.988\\%\\)，严格略小于算术平均 8.000%。"
      },
      {
        myth: "债券回报分解中，因时间流逝产生的回报率等于瞬时即期利率，且利率下降降低回报。",
        reality: "双重错误！时间流逝项对应**远期利率**（非即期）；利率下降会**提高**债券回报；波动率下降才会**降低**债券回报。"
      },
      {
        myth: "因为高凸性使债券回报更高，所以风险厌恶投资者可以免费获得额外期望回报。",
        reality: "不会！高凸性在推高债券实现回报的同时，会以完全等量的幅度**压低远期利率**，两者净效应在预期回报中恰好抵消。"
      }
    ],
    terms: [
      { zh: "詹森不等式", en: "Jensen's Inequality", def: "对于严格凸函数，随机变量函数值的期望大于期望值的函数值，是凸性效应的数学本质。" },
      { zh: "凸性价值", en: "Value of Convexity", def: "利率波动导致隐含即期利率低于无波动预期利率的基点差值，随期限和波动率递增。" },
      { zh: "久期风险溢价", en: "Duration Risk Premium", def: "风险厌恶投资者为承担利率变动风险而要求的超额预期回报 \\(\\lambda D\\)。" },
      { zh: "远期利率分解", en: "Forward Rate Decomposition", def: "将远期利率拆分为预期利率变动、久期风险溢价以及负向凸性扣减三部分。" }
    ]
  }
);
