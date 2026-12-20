window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 89 ====================
  {
    id: 89,
    part: 2,
    partName: "组合风险、预算与业绩评估",
    titleZh: "R89 组合风险解析方法",
    titleEn: "Portfolio Risk: Analytical Methods",
    los: [
      { id: "LO 89.a", textZh: "定义、计算并比较分散化与未分散化组合 VaR、个体 VaR、增量 VaR、边际 VaR 与成分 VaR。", textEn: "Define, calculate, and compare the following portfolio VaR measures: diversified and undiversified portfolio VaR, individual VaR, incremental VaR, marginal VaR, and component VaR." },
      { id: "LO 89.b", textZh: "解释相关性对投资组合风险的影响。", textEn: "Explain the impact of correlation on portfolio risk." },
      { id: "LO 89.c", textZh: "应用边际 VaR 概念进行投资组合管理决策。", textEn: "Apply the concept of marginal VaR in making portfolio management decisions." },
      { id: "LO 89.d", textZh: "解释并计算风险最小化头寸以及最大化预期收益风险比的头寸。", textEn: "Explain and calculate the risk-minimizing position and the position that maximizes the ratio of expected return to risk." },
      { id: "LO 89.e", textZh: "解释风险管理与投资组合管理的区别，并说明如何在组合管理中使用边际 VaR。", textEn: "Explain the difference between risk management and portfolio management and describe how to use marginal VaR in portfolio management." }
    ],
    bigIdea: "单只资产的独立风险（个体 VaR）往往会误导组合经理，因为在分散化组合中，真正重要的是该头寸与组合整体的协同波动。本章围绕椭圆分布（涵盖正态分布）假设，构建完整的 VaR 分解工具箱——分散/未分散 VaR、边际 VaR（MVaR）、增量 VaR（IVaR）与成分 VaR（CVaR），并严格区分两大最优化目标：**各资产 MVaR 相等对应“风险最小化”**，而**各资产超额收益/MVaR（或超额收益/\\(\\beta\\)）相等才对应“夏普/收益风险比最大化”的最优组合**。",
    mindMapNodes: [
      { title: "五大 VaR 概念", items: ["分散化 VaR = 组合总 VaR", "未分散化 VaR = 个体 VaR 之和", "个体 VaR：用权重绝对值 \\(|w_i|\\)", "增量 IVaR：新增整笔头寸的 VaR 变化"] },
      { title: "MVaR 与 CVaR", items: ["\\(\\text{MVaR}_i = Z_c \\frac{\\text{cov}(R_i,R_P)}{\\sigma_P} = \\frac{\\text{VaR}_P}{P}\\beta_i\\)", "\\(\\text{CVaR}_i = \\text{MVaR}_i \\cdot w_i P = \\text{VaR}_P \\beta_i w_i\\)", "加总性：\\(\\sum \\text{CVaR}_i = \\text{VaR}_P\\)", "剔除资产 \\(i\\) 约降低 \\(\\text{CVaR}_i\\)"] },
      { title: "相关性与等权简化", items: ["\\(\\rho = 0\\)：平方和开方", "\\(\\rho = +1\\)：直接相加（无分散收益）", "等权同波同相关公式：", "\\(\\sigma_P = \\sigma \\sqrt{\\frac{1}{N} + (1 - \\frac{1}{N})\\rho}\\)"] },
      { title: "风险管理 vs 组合管理", items: ["风险最小化：令所有 \\(\\text{MVaR}_i\\) 相等", "最优组合：令 \\(\\frac{E(R_i)-R_F}{\\text{MVaR}_i}\\) 相等", "等价于令 \\(\\frac{E(R_i)-R_F}{\\beta_i}\\) 相等", "先增配比率更高、减配比率更低资产"] }
    ],
    causalChain: [
      { step: "确定组合协方差矩阵与总 VaR", detail: "借助矩阵乘法 \\(\\sigma_P^2 V^2 = W^T \\Sigma W\\) 得到组合美元方差，开方乘 \\(Z_c\\) 得分散化组合 VaR。" },
      { step: "求解边际 VaR 与增量 VaR", detail: "MVaR 是组合 VaR 对每增加 1 美元头寸的偏导数；小额增持时可用 \\(\\text{IVaR} \\approx \\Delta w_i \\cdot \\text{MVaR}_i\\) 近似，大额/非线性则需完全重估。" },
      { step: "利用成分 VaR 分解风险贡献", detail: "将各资产 MVaR 乘以持仓市值得到 CVaR，所有 CVaR 精确加总等于组合总 VaR，直观识别最大风险来源。" },
      { step: "执行再配置逼近最优组合", detail: "比较各资产的超额收益/MVaR 比率，向比率高的资产倾斜资金、削减比率低的资产，直到各资产比率趋于相等。" }
    ],
    sections: [
      {
        num: "89.1",
        titleZh: "五大 VaR 指标、相关性作用与非椭圆分布分解",
        titleEn: "Portfolio VaR Measures & Role of Correlation",
        summary: "本节默认收益率服从**椭圆分布（elliptical distribution）**（正态分布为其特例），使 \\(\\beta\\) 等线性风险指标成立。\n\n**分散化 VaR（Diversified/Portfolio VaR）**：计入资产间分散化效应后的组合总 VaR，公式为 \\(\\text{VaR}_P = Z_c \\sigma_P P\\)。\n**个体 VaR（Individual VaR）**：单项资产独立持有的风险：\\(\\text{VaR}_i = Z_c \\sigma_i |w_i| P\\)。**务必使用绝对值 \\(|w_i|\\)**，因为多头和空头都会产生风险且 VaR 不可为负。\n\n**相关性的边界作用（LO 89.b）**：对于两资产组合：\n- 当 **\\(\\rho_{1,2} = 0\\)（不相关）**：\\(\\text{VaR}_P = \\sqrt{\\text{VaR}_1^2 + \\text{VaR}_2^2}\\)（例：\\(\\$2.4\\text{M}\\) 与 \\(\\$1.6\\text{M}\\) 不相关时，组合 VaR = \\(\\$2.8844\\text{M}\\)）。\n- 当 **\\(\\rho_{1,2} = +1\\)（完全正相关）**：无分散化收益，**未分散化 VaR** = \\(\\text{VaR}_1 + \\text{VaR}_2\\)（例：\\(\\$2.4 + \\$1.6 = \\$4\\text{M}\\)，仅针对均无空头的组合）。\n- **等权、同标准差 \\(\\sigma\\)、两两相关性相同 \\(\\rho\\) 的简化公式**：\\(\\sigma_P = \\sigma\\sqrt{\\frac{1}{N} + (1-\\frac{1}{N})\\rho}\\)（见图 89.1：\\(\\sigma=20\\%\\) 时，N 从 4 增至 10，低相关下组合波动率从 11.40% 降至 8.72%）。\n\n**边际 VaR（Marginal VaR, MVaR）**：额外增加 1 单位头寸引起组合 VaR 的变动量（偏导数）：\\(\\text{MVaR}_i = Z_c \\frac{\\text{cov}(R_i, R_P)}{\\sigma_P} = \\frac{\\text{VaR}_P}{P} \\times \\beta_i\\)。\n\n**增量 VaR（Incremental VaR, IVaR）**：新增一笔完整头寸引起的组合 VaR 变动（新 VaR 减旧 VaR）。**完全重新估值法（full revaluation）更精确但计算耗时**；小额增持时可用线性近似：将新头寸分解为风险因子向量 \\(\\eta\\)，与现有组合各因子 MVaR 向量做点积。\n\n**成分 VaR（Component VaR, CVaR）**：某项头寸对组合总 VaR 的风险贡献（近似等于剔除该头寸后组合 VaR 的下降额）：\\(\\text{CVaR}_i = \\text{MVaR}_i \\times (w_i P) = \\text{VaR}_P \\times \\beta_i \\times w_i = \\text{VaR}_i \\times \\rho_i\\)。满足精确加总性 \\(\\sum_{i=1}^N \\text{CVaR}_i = \\text{VaR}_P\\)（因为 \\(\\sum w_i \\beta_i = 1\\)）。\n\n**非椭圆分布下计算 CVaR（欧拉定理）**：利用组合收益一次齐次性（\\(kR_P = \\sum k w_i R_i\\)），四步法：（1）排序组合历史收益；（2）找到对应目标 VaR 分位点的组合收益 \\(R_{P(\\text{VaR})}\\)；（3）取该时点各头寸的同期收益（或邻近均值）；（4）作为各头寸的成分 VaR。",
        keyPoints: [
          "个体 VaR 必须使用权重绝对值 \\(|w_i|\\)，因为空头同样承担风险。",
          "增量 VaR 计算对比：完全重估法最准确但最耗时；MVaR 近似法成本低但忽略非线性效应。",
          "成分 VaR 的精确关系：\\(\\text{CVaR}_i = \\text{VaR}_i \\times \\rho_{i,P}\\)，因此资产与组合相关性 \\(\\rho_{i,P} = \\text{CVaR}_i / \\text{VaR}_i\\)！",
          "高估资产相关性会扭曲资产配置，导致给定预期风险水平下的组合回报低于最优水平。"
        ],
        example: {
          title: "矩阵法 VaR、MVaR、IVaR 与 CVaR 综合演练（教材核心例题）",
          given: "两资产不相关：A 投资 \\(\\$4\\text{M}\\)（\\(\\sigma_A=6\\%\\)），B 投资 \\(\\$2\\text{M}\\)（\\(\\sigma_B=14\\%\\)），\\(Z_c = 1.65\\)。",
          solution: "美元方差：\\(4^2(0.06)^2 + 2^2(0.14)^2 = 0.0576 + 0.0784 = 0.136\\)（百万美元平方），组合 VaR = \\(1.65 \\times \\sqrt{0.136} \\times 10^6 = \\$608,490\\)。每美元协方差：A 为 \\(0.06^2 \\times 4 = 0.0144\\)，B 为 \\(0.14^2 \\times 2 = 0.0392\\)。故 \\(\\text{MVaR}_A = 1.65 \\times \\frac{0.0144}{\\sqrt{0.136}} = 0.064428\\)，\\(\\text{MVaR}_B = 0.175388\\)。增持 \\(\\$10,000\\) A 的增量 VaR \\(\\approx 10,000 \\times 0.064428 = \\$644.28\\)。成分 VaR：\\(\\text{CVaR}_A = 0.064428 \\times 4\\text{M} = \\$257,713\\)（占 42.35%），\\(\\text{CVaR}_B = 0.175388 \\times 2\\text{M} = \\$350,777\\)（占 57.65%）。"
        },
        figures: [
          { id: "fig_89_1", figNum: "图 89.1", titleZh: "等权组合标准差随持仓数 N 与相关性 \\(\\rho\\) 的变化", captionZh: "假设单资产波动率为 20%，低相关性（0.1）下分散化效果远高于高相关性（0.5）；增加持仓数 N 也能进一步降低组合波动率。", kind: "original" }
        ]
      },
      {
        num: "89.2",
        titleZh: "风险最小化与收益风险比最大化（边际 VaR 决策）",
        titleEn: "Managing Portfolios With Marginal VaR",
        summary: "**风险最小化（LO 89.c, 89.d）**：总投资金额不变时，应削减 MVaR 较高的头寸、增持 MVaR 较低的头寸。当所有资产满足 **\\(\\text{MVaR}_i = \\text{MVaR}_j\\)** 时，组合达到**全局最小 VaR**（上例调至 A=\\(\\$5\\text{M}\\)、B=\\(\\$1\\text{M}\\) 后，VaR 从 \\(\\$608,490\\) 降至 \\(\\$546,247\\)，\\(\\text{MVaR}_A=0.08971\\)、\\(\\text{MVaR}_B=0.09769\\) 已非常接近）。\n\n**风险管理 vs 投资组合管理（LO 89.e）**：风险管理聚焦于压低风险，但最小方差组合并非最优组合。**组合管理必须同时权衡收益与风险**，目标是最大化夏普比率（或超额收益/VaR 比率）。在椭圆分布下，最优组合满足：\n- 所有资产的 **超额收益 / 边际 VaR 相等**：\\(\\frac{E(R_i)-R_F}{\\text{MVaR}_i} = \\frac{E(R_j)-R_F}{\\text{MVaR}_j}\\)\n- 等价条件：所有资产的 **超额收益 / 组合 \\(\\beta\\) 相等**：\\(\\frac{E(R_i)-R_F}{\\beta_i} = \\frac{E(R_j)-R_F}{\\beta_j}\\)\n\n承上例，设超额收益 \\(A = 6\\%\\)、\\(B = 11\\%\\)：在 \\$4M/\\$2M 处，\\(A\\) 的比率 = \\(0.06/0.064428 = 0.9313\\)，\\(B\\) 的比率 = \\(0.11/0.175388 = 0.6272\\)，说明 **B 配多了、A 配少了**。调至 \\$4.5M/\\$1.5M 后，两者比率收敛至 0.7678 与 0.7756，组合整体超额收益/VaR 比从 **0.7559 提升至 0.7707**！",
        keyPoints: [
          "全局最小风险组合条件：\\(\\text{MVaR}_i = \\text{MVaR}_j\\)。",
          "最优夏普组合条件：\\((E(R_i)-R_F)/\\text{MVaR}_i = (E(R_j)-R_F)/\\text{MVaR}_j\\)，等价于 \\((E(R_i)-R_F)/\\beta_i\\) 相等。",
          "方向判断口诀：超额收益/MVaR 更高的资产应当“增配”，更低的应当“减配”。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "分散化 VaR、个体 VaR 与两资产极值",
        latex: "\\text{VaR}_P = Z_c \\sigma_P P, \\quad \\text{VaR}_i = Z_c \\sigma_i |w_i| P, \\quad \\text{VaR}_P^{(\\rho=0)} = \\sqrt{\\text{VaR}_1^2 + \\text{VaR}_2^2}",
        meaning: "完全正相关（\\(\\rho=+1\\)）且无空头时，未分散化 VaR 等于个体 VaR 之和。"
      },
      {
        name: "等权同波同相关组合标准差",
        latex: "\\sigma_P = \\sigma \\sqrt{\\frac{1}{N} + \\left(1 - \\frac{1}{N}\\right)\\rho}",
        meaning: "当 \\(N \\to \\infty\\) 时，组合标准差收敛于 \\(\\sigma\\sqrt{\\rho}\\)（无法消除的系统性相关性风险）。"
      },
      {
        name: "边际 VaR（MVaR）与组合 Beta",
        latex: "\\text{MVaR}_i = Z_c \\frac{\\text{cov}(R_i, R_P)}{\\sigma_P} = \\frac{\\text{VaR}_P}{P} \\times \\beta_i, \\quad \\beta_i = \\frac{\\text{cov}(R_i, R_P)}{\\sigma_P^2}",
        meaning: "衡量资产 \\(i\\) 每增加 1 美元头寸引起组合总 VaR 的边际变化。"
      },
      {
        name: "成分 VaR（CVaR）与加总性",
        latex: "\\text{CVaR}_i = \\text{MVaR}_i (w_i P) = \\text{VaR}_P \\beta_i w_i = \\text{VaR}_i \\rho_{i,P}, \\quad \\sum_{i=1}^N \\text{CVaR}_i = \\text{VaR}_P",
        meaning: "各资产成分 VaR 之和精确等于组合总 VaR；占比为 \\(\\text{CVaR}_i / \\text{VaR}_P\\)。"
      },
      {
        name: "全局最小风险 vs 最优组合条件",
        latex: "\\text{Min VaR: } \\text{MVaR}_i = \\text{MVaR}_j \\qquad \\text{Optimal: } \\frac{E(R_i)-R_F}{\\text{MVaR}_i} = \\frac{E(R_j)-R_F}{\\text{MVaR}_j}",
        meaning: "风险管理追求 MVaR 相等；组合管理追求超额收益与 MVaR（或组合 \\(\\beta\\)）之比相等。"
      }
    ],
    misconceptions: [
      {
        myth: "令所有资产的边际 VaR（MVaR）相等，就能得到夏普比率最高的最优投资组合。",
        reality: "MVaR 相等仅得到“最小风险（最小 VaR）组合”；最优组合要求各资产“超额收益 / MVaR”（或超额收益 / \\(\\beta\\)）相等。"
      },
      {
        myth: "计算空头头寸的个体 VaR 时应代入负权重，得到负的 VaR。",
        reality: "风险不可为负，空头同样带来波动风险，因此个体 VaR 必须对权重取绝对值 \\(|w_i|\\)。"
      },
      {
        myth: "当组合存在非线性衍生品或大额新增仓位时，用 MVaR 乘以头寸变动即可得到精确的增量 VaR。",
        reality: "MVaR 仅是局部一阶线性近似，大额变动或非线性头寸必须采用完全重新估值法（full revaluation）。"
      },
      {
        myth: "成分 VaR（CVaR）与信用风险课程中的条件在险价值（CVaR / Expected Shortfall）是同一个概念。",
        reality: "此处 Component VaR 是组合风险分解贡献量，加总等于组合 VaR；切勿与 Expected Shortfall 混淆。"
      }
    ],
    terms: [
      { zh: "分散化组合 VaR", en: "Diversified (Portfolio) VaR", def: "考虑资产间相关性分散效应后的整个投资组合 VaR。" },
      { zh: "未分散化 VaR", en: "Undiversified VaR", def: "假设资产完全正相关（无空头）时各头寸个体 VaR 的直接加总。" },
      { zh: "边际 VaR", en: "Marginal VaR (MVaR)", def: "组合中某一头寸每增加 1 货币单位引起组合总 VaR 的变化率。" },
      { zh: "增量 VaR", en: "Incremental VaR (IVaR)", def: "向组合新增一笔完整头寸后组合总 VaR 的变化量（新 VaR 减旧 VaR）。" },
      { zh: "成分 VaR", en: "Component VaR (CVaR)", def: "某一头寸对组合总 VaR 的风险贡献额，全部头寸加总等于组合总 VaR。" },
      { zh: "椭圆分布", en: "Elliptical Distribution", def: "包含正态分布在内的更广泛对称分布族，满足 \\(\\beta\\) 与 MVaR 线性分解性质。" }
    ]
  },

  // ==================== READING 90 ====================
  {
    id: 90,
    part: 2,
    partName: "组合风险、预算与业绩评估",
    titleZh: "R90 VaR 与风险预算",
    titleEn: "VaR and Risk Budgeting in Investment Management",
    los: [
      { id: "LO 90.a", textZh: "定义风险预算（Risk Budgeting）。", textEn: "Define risk budgeting." },
      { id: "LO 90.b", textZh: "描述投资视界、换手率与杠杆对投资管理行业风险管理流程的影响。", textEn: "Describe the impact of horizon, turnover, and leverage on the risk management process in the investment management industry." },
      { id: "LO 90.c", textZh: "描述大型投资者（如养老基金）的投资流程。", textEn: "Describe the investment process of large investors such as pension funds." },
      { id: "LO 90.d", textZh: "描述投资于对冲基金所面临的风险管理挑战。", textEn: "Describe the risk management challenges associated with investments in hedge funds." },
      { id: "LO 90.e", textZh: "描述并比较绝对风险、相对风险、政策组合风险、主动管理风险、融资风险与发起人风险。", textEn: "Describe and compare absolute risk, relative risk, policy-mix risk, active management risk, funding risk, and sponsor risk." },
      { id: "LO 90.f", textZh: "解释如何利用 VaR 监控风险。", textEn: "Explain the use of VaR to monitor risk." },
      { id: "LO 90.g", textZh: "解释如何利用 VaR 制定投资准则并改进投资流程。", textEn: "Explain how VaR can be used in the development of investment guidelines and for improving the investment process." },
      { id: "LO 90.h", textZh: "描述风险预算流程，并计算跨资产类别与跨主动管理人的风险预算。", textEn: "Describe the risk budgeting process and calculate risk budgets across asset classes and active managers." }
    ],
    bigIdea: "传统的投资管理分配的是“资金权重”，而现代机构投资管理分配的是**“风险预算”**（自上而下确定组合总风险上限，再分配至各资产类别与基金经理）。本章对比卖方银行与买方资管的风控差异，梳理养老金盈余在险价值（SaR）的双算法、六大风险类型，掌握**跨主动管理人最优权重分配公式**（剩余权重配给基准），并补充了题库高频考察的**市场驱动情景（MDS）与情景 z 值**。",
    mindMapNodes: [
      { title: "卖方 vs 买方特征", items: ["卖方银行：短视界、高换手、高杠杆", "买方资管：长视界、低换手、低杠杆", "卖方用前瞻 VaR/压力测试/止损", "全球化/复杂化推动买方引入 VaR"] },
      { title: "六大风险与养老金 SaR", items: ["绝对风险 vs 相对风险（跟踪误差）", "政策组合风险 vs 主动管理风险", "融资风险：\\(\\text{Surplus} = A - L\\)", "发起人风险：经济风险 + 现金流风险"] },
      { title: "VaR 监控与投资准则", items: ["抓“流氓交易员”与监控被动基准演变", "三大风险激增原因：超预算/同质押注/高波", "全球托管行整合全盘头寸风险", "替代低效名义本金限额"] },
      { title: "风险预算与 MDS 延伸", items: ["跨资产类别：看增量 VaR 而非独立 VaR", "跨主动经理：\\(w_i = \\frac{\\text{IR}_i \\cdot TE_P}{\\text{IR}_P \\cdot TE_i}\\)", "余下权重 \\(1 - \\sum w_i\\) 配给基准", "延伸：MDS 条件压测与马氏距离/z 分解"] }
    ],
    causalChain: [
      { step: "自上而下设定组合总风险预算", detail: "先确定机构愿意承受的总波动率/VaR（如 95% 置信度、20% 波动、\\$100M 规模对应 \\$33M VaR），且风险预算中忽略预期收益。" },
      { step: "区分资产负债与政策/主动风险", detail: "固定收益型（DB）养老金面临最高融资风险：利率下跌时负债现值升幅往往大于资产，须结合相关系数计算 SaR。" },
      { step: "按增量 VaR 与最优权重分配预算", detail: "选资产时选组合总 VaR 仍不超限的标的（低相关优先）；选主动经理时用 IR 公式分配跟踪误差并留余量配给基准。" },
      { step: "通过全球托管与 VaR 反向工程监控", detail: "持续识别单经理超限、多经理同向风格押注（如同时押注降息）或全市场波动飙升。" }
    ],
    sections: [
      {
        num: "90.1",
        titleZh: "风险预算、买卖方差异、养老金 SaR 与六大风险",
        titleEn: "Risk Budgeting, Sell Side vs Buy Side & Surplus at Risk",
        summary: "**风险预算定义（LO 90.a）**：自上而下（top-down）选择并管理风险敞口的过程——先为整个组合设定风险预算，再据此分配给单个头寸。区别于“市值配置”，它分配的是**风险**。\n\n**卖方 vs 买方特征（LO 90.b, 图 90.1）**：卖方银行视界短（天）、换手快、杠杆高，无法依赖历史风险，主要使用前瞻性 VaR、压力测试、VaR 限额与止损规则；买方机构视界长（月/年）、换手慢、杠杆低，传统偏重跟踪误差与投资准则。\n\n**大型投资者流程与对冲基金挑战（LO 90.c, 90.d）**：（1）确定长期战略资产配置（SAA，常借均值-方差优化与被动基准）；（2）遴选并监控被动/主动经理（审查是否符合 Beta/久期限制及跟踪误差）。由于全球化、工具复杂化与多经理动态调仓，历史计量已不足够，需引入 VaR。**对冲基金**因高杠杆高换手更像卖方，且叠加**低流动性**（平仓冲击 + 估值困难 + 历史价格平滑低估波动率与相关性）和**低透明度**挑战。\n\n**六大风险类型对比（LO 90.e）**：\n- **绝对风险**（资产总损失） vs **相对风险**（相对基准的超额收益 shortfall；Jorion 将主动收益称为 tracking error，但教材与 FRM 考试统一按超额收益标准差定义 TE）。\n- **政策组合风险（Policy-mix risk）**（来自目标配置权重，通常远大于主动风险） vs **主动管理风险（Active risk）**（来自经理偏离目标权重；通常问题不大，因为各基金偏离小、经理间可分散、且可能与政策组合 VaR 相互对冲；**例外：若所有经理同时朝同一风格转移，风险将放大！**）。\n- **融资风险（Funding risk）**：资产不足以覆盖负债的风险（DB 养老金最高，其名义负债类似空头债券；利率下跌时负债现值增幅常超资产，吞噬盈余）。聚焦盈余 \\(\\text{Surplus} = A - L\\)。\n- **计划发起人风险（Sponsor risk）**：（1）**经济风险**（公司整体经济盈利波动，含盈余与主业利润相关性）；（2）**现金流风险**（须补缴资金波动）。",
        keyPoints: [
          "风险预算忽略预期收益（保守原则）：若考题给出预期收益计算资产风险预算，应忽略预期收益。",
          "卖方特征：短视界、快换手、高杠杆；买方特征：长视界、慢换手、低杠杆。",
          "DB 养老金两大特性：名义养老金义务类似空头债券；利率下降会推高负债现值并加剧融资风险。",
          "记住盈余在险价值（SaR）的两种考题算法（见下方例题），需灵活辨认题目所给波动率口径。"
        ],
        example: {
          title: "养老金盈余在险价值（SaR）两种计算口径",
          given: "XYZ 退休基金资产 \\(A = \\$200\\text{M}\\)，负债 \\(L = \\$180\\text{M}\\)，\\(Z_{95\\%} = 1.65\\)。",
          solution: "**口径一（给定盈余波动率，教材例 1）**：盈余预期增长 4%\\(\\times 200\\text{M} = \\$8\\text{M}\\)，预期年末盈余 \\(= 20 + 8 = \\$28\\text{M}\\)；给定盈余波动率 10%，\\(\\text{VaR} = 1.65 \\times 10\\% \\times 200\\text{M} = \\$33\\text{M}\\)，对应赤字缺口 \\(33 - 28 = \\$5\\text{M}\\)。\n**口径二（给定资产/负债各自预期与波动率，FRM 高频考点！）**：设资产预期 4%、波动 10%，负债预期 3%、波动 7%，相关性 0.4。预期盈余增长 = \\(200 \\times 0.04 - 180 \\times 0.03 = \\$2.6\\text{M}\\)；盈余方差 = \\(200^2(0.10)^2 + 180^2(0.07)^2 - 2(200)(180)(0.10)(0.07)(0.4) = 357.16\\)，标准差 \\(= \\$18.8987\\text{M}\\)。\\(95\\%\\text{ SaR} = 2.6 - 1.65 \\times 18.8987 = -\\$28.58\\text{M}\\)（惯例报正数 \\$28.58M）。"
        },
        figures: [
          { id: "fig_90_1", figNum: "图 90.1", titleZh: "卖方（银行）与买方（资管机构）风险管理特征对比", captionZh: "对比双方在投资视界、换手率、杠杆水平、常用风险指标及风控手段上的结构性差异。", kind: "original" }
        ]
      },
      {
        num: "90.2",
        titleZh: "VaR 监控、投资准则、风险预算计算与 MDS 延伸",
        titleEn: "Monitoring Risk, Guidelines, Risk Budgets & MDS Extension",
        summary: "**VaR 监控风险（LO 90.f）**：不仅能抓出**流氓交易员（rogue traders）**，对**被动组合**同样必要（基准自身风险结构会漂移，如 1990s 末标普 500 科技股集中度激增）。组合风险骤增有三大主因：（1）单个经理突破风险预算；（2）多个经理**扎堆同类风格押注**（如同时押注降息，债基买长债、股基买公用事业/REITs）；（3）全市场波动率上升。使用**全球托管行（global custodian）**便于汇总全盘头寸进行集中前瞻风控；大型机构也可自建系统以增强控制力并摊薄成本。\n\n**改进投资准则与流程（LO 90.g）**：传统名义本金或敏感度限额在存在杠杆和衍生品时极易被规避且忽视相关性，VaR 限额可综合反映风险波动与相关性。交易层面通过比较新头寸的 MVaR 或超额收益/MVaR 来优化配置。\n\n**跨资产与跨主动经理风险预算（LO 90.h）**：\n- **跨资产类别**：不能只看单项资产独立 VaR（例：W=\\$500M、\\(\\sigma=10\\%\\)；拟加 \\$500M 的 X（\\(\\sigma=9\\%, \\rho=0.7\\)）或 Y（\\(\\sigma=12\\%, \\rho=0\\)）。虽 \\(\\text{VaR}_X < \\text{VaR}_Y\\)，但 W+X 组合 VaR=\\$204M 超 \\$200M 预算，而 W+Y=\\$182M 合规！）。\n- **跨主动管理人**（假设经理超额收益彼此独立）：最优权重为 \\(w_i = \\frac{\\text{IR}_i \\times TE_P}{\\text{IR}_P \\times TE_i}\\)。权重之和不必等于 1，差额配给基准（\\(\\text{IR}_{\\text{bench}} = 0\\)）。如图 90.2：经理 A（51%）+ 经理 B（37%）= 88%，剩余 12% 配给基准。\n\n**考纲延伸：市场驱动情景（MDS）压力测试与情景 z 值**（题库补充）：MDS 采用**条件压力测试**方法，先遵循**简约原则**（避免选择相对于已选变量调整后 \\(R^2 > 90\\%\\) 的冗余变量）挑选政策风险因子并施加主观冲击，其余非政策因子通过回归关系内生确定。衡量冲击合理性/极端性的指标为**情景 z 值 / 马氏距离（Mahalanobis Distance）**，其可分解为**波动率 z 值**（各变量冲击幅度）与**相关性 z 值**（取决于单因子 z 分数的相对大小和正负符号，检验协动方向是否违背历史相关性）。注意：z 值越高说明情景越极端、发生概率越低。",
        keyPoints: [
          "即使是被动的指数追踪基金也需要风险监控，因为基准本身的行业/因子风险结构会随时间变化。",
          "跨主动经理分配权重之和小于 1 时，剩余部分配置于基准指数（因为基准 IR = 0、TE = 0）。",
          "两个等风险预算经理若相关性 \\(\\rho < 1\\)，每人获得的 VaR 预算会大于总 VaR 的一半（如 \\(\\rho=0.5\\) 时，\\(w\\sqrt{2+2\\rho}=\\text{VaR}_P \\Rightarrow \\text{VaR}_i = \\text{VaR}_P / \\sqrt{3}\\)）。",
          "MDS 延伸：政策因子遵循简约原则；马氏距离/情景 z 值越高表示越极端，可分解为波动率 z 值与相关性 z 值。"
        ],
        figures: [
          { id: "fig_90_2", figNum: "图 90.2", titleZh: "跨主动管理人的最优风险预算权重分配示例", captionZh: "经理 A（TE 5%、IR 0.70）分配 51%，经理 B（TE 5%、IR 0.50）分配 37%，剩余 12% 投向基准（IR=0、TE=0），组合整体实现 TE 3% 与 IR 0.82。", kind: "original" }
        ]
      }
    ],
    equations: [
      {
        name: "养老金盈余与盈余收益率",
        latex: "\\text{Surplus} = A - L, \\qquad R_{\\text{surplus}} = R_A - R_L \\left(\\frac{L}{A}\\right)",
        meaning: "将盈余名义变化除以资产规模，转化为以资产计价的盈余收益率。"
      },
      {
        name: "盈余增长波动率与 SaR（双变量公式）",
        latex: "\\text{Var}(\\Delta A - \\Delta L) = A^2\\sigma_A^2 + L^2\\sigma_L^2 - 2AL\\sigma_A\\sigma_L\\rho_{A,L}, \\quad \\text{SaR} = E(\\Delta S) - Z_c \\sigma_{\\Delta S}",
        meaning: "当资产与负债正相关（\\(\\rho > 0\\)）时，协方差项为负，起到自然免疫降险作用。"
      },
      {
        name: "主动管理人最优风险预算权重",
        latex: "w_i = \\frac{\\text{IR}_i \\times TE_P}{\\text{IR}_P \\times TE_i}, \\qquad w_{\\text{benchmark}} = 1 - \\sum_{i} w_i",
        meaning: "适用于超额收益相互独立的多经理配置；剩余权重投入跟踪误差为 0 的基准。"
      },
      {
        name: "跟踪误差与两经理风险预算公式",
        latex: "TE = \\sqrt{\\sigma_P^2 + \\sigma_B^2 - 2\\rho\\sigma_P\\sigma_B}, \\qquad \\text{VaR}_P = \\sqrt{\\text{VaR}_1^2 + \\text{VaR}_2^2 + 2\\rho \\text{VaR}_1 \\text{VaR}_2}",
        meaning: "若 \\(\\text{VaR}_1 = \\text{VaR}_2 = V\\)，则 \\(V = \\text{VaR}_P / \\sqrt{2(1+\\rho)}\\)。"
      }
    ],
    misconceptions: [
      {
        myth: "养老金的总 VaR 等于政策组合 VaR 与主动管理 VaR 的简单相加。",
        reality: "由于政策组合与主动偏离之间通常相关性远低于 1，存在分散化效应，总 VaR 小于二者之和（且政策组合 VaR 远大于主动 VaR）。"
      },
      {
        myth: "多个主动经理各自管理风险，风格同时同向漂移会相互抵消风险。",
        reality: "恰恰相反，所有经理同时做相同的风格转移（如集体押注降息）会急剧放大组合总体风险。"
      },
      {
        myth: "选择新增资产时，应优先挑选自身独立 VaR 最小的资产以控制风险预算。",
        reality: "应看边际/增量 VaR 与相关性。波动率较高但相关性为 0 的资产，加入后可能比低波动高相关资产更易满足风险预算。"
      },
      {
        myth: "情景分析（MDS）中情景 z 值越高，表明该压力情景发生的概率越大。",
        reality: "z 值（马氏距离）衡量的是偏离历史均值的极端程度，z 值越高说明越异常、发生概率越低。"
      }
    ],
    terms: [
      { zh: "风险预算", en: "Risk Budgeting", def: "自上而下设定组合总体风险限额，并将其分配给各资产类别或主动管理人的管理流程。" },
      { zh: "盈余在险价值", en: "Surplus at Risk (SaR)", def: "衡量养老金等资产负债机构在给定置信水平和期限内盈余可能遭受的最大恶化程度。" },
      { zh: "政策组合风险", en: "Policy-Mix Risk", def: "由战略资产配置目标权重所决定的组合风险，通常是养老金总体风险的最主要来源。" },
      { zh: "财政/发起人风险", en: "Plan Sponsor Risk", def: "固定收益养老金发起企业承担的盈余波动对其盈利（经济风险）与现金缴款（现金流风险）的影响。" },
      { zh: "市场驱动情景", en: "Market-Driven Scenario (MDS)", def: "先对简约的政策风险因子施加冲击，再经回归关系内生推导非政策因子冲击的条件压力测试方法。" },
      { zh: "马氏距离", en: "Mahalanobis Distance (MD)", def: "考虑变量波动率与相关性结构的多元极端性度量指标，用于检验压力情景冲击的合理性。" }
    ]
  },

  // ==================== READING 91 ====================
  {
    id: 91,
    part: 2,
    partName: "组合风险、预算与业绩评估",
    titleZh: "R91 风险监控与绩效衡量",
    titleEn: "Risk Monitoring and Performance Measurement",
    los: [
      { id: "LO 91.a", textZh: "描述风险管理的三大基本维度及其与 VaR 和跟踪误差的关系。", textEn: "Describe the three fundamental dimensions behind risk management, and their relation to VaR and tracking error." },
      { id: "LO 91.b", textZh: "描述风险规划及其目标、作用与参与方。", textEn: "Describe risk planning, including its objectives, effects, and the participants in its development." },
      { id: "LO 91.c", textZh: "描述风险预算及量化方法在风险预算中的作用。", textEn: "Describe risk budgeting and the role of quantitative methods in risk budgeting." },
      { id: "LO 91.d", textZh: "描述风险监控及其在内部控制环境中的作用。", textEn: "Describe risk monitoring and its role in an internal control environment." },
      { id: "LO 91.e", textZh: "识别组织内部风险意识的来源。", textEn: "Identify sources of risk consciousness within an organization." },
      { id: "LO 91.f", textZh: "描述资产管理公司中风险管理部门（RMU）的目标与行动。", textEn: "Describe the objectives and actions of a risk management unit in an investment management firm." },
      { id: "LO 91.g", textZh: "解释风险监控如何确认投资活动是否与预期一致。", textEn: "Explain how risk monitoring can confirm that investment activities are consistent with expectations." },
      { id: "LO 91.h", textZh: "描述流动性久期统计量（Liquidity Duration）及其衡量流动性的方法。", textEn: "Describe the Liquidity Duration Statistic and how it can be used to measure liquidity." },
      { id: "LO 91.i", textZh: "描述绩效衡量工具的目标。", textEn: "Describe the objectives of performance measurement tools." },
      { id: "LO 91.j", textZh: "解释 Alpha、基准与同行组在绩效衡量工具中的应用。", textEn: "Explain the use of alpha, benchmarks, and peer groups as inputs in performance measurement tools." }
    ],
    bigIdea: "“风险是收益的成本。”本章构建了资管机构自上而下的治理闭环：**风险规划（设定目标）-> 风险预算（量化配资）-> 风险监控（由独立汇报给高管的 RMU 排查偏离与风格漂移）**，同时引入衡量变现天数的流动性久期（LD）、高盛绿/黄/红区颜色监控、基准 vs 同行组（含幸存者偏差）回归，并补充了题库高频的**基金流动性风险管理延伸**（三道防线、摆动定价、赎回门限、清算曲面与打碎玻璃测试）。",
    mindMapNodes: [
      { title: "三维框架与三大来源", items: ["规划 -> 预算 -> 监控", "VaR 管绝对美元损失；TE 管主动偏离", "风险意识来源：放贷银行、", "董事会/高管/发起人、投资者"] },
      { title: "RMU 独立性与风险分解", items: ["独立汇报线直通高级管理层", "最核心活跃场景：风险监控", "预期 TE 对比预算：控总量", "风险分解：防风格漂移与集中度"] },
      { title: "流动性久期与颜色分区", items: ["\\(\\text{LD} = Q / (0.10 \\times V)\\)", "高盛：绿区正常 / 黄区异常 / 红区急查", "业绩评估四步：比预期/归因/比率/基准", "同行组缺陷：幸存者偏差与规模差异"] },
      { title: "基金流动性管理延伸", items: ["三道防线：投管团队为第一道防线", "摆动定价：削弱先动优势（需基建）", "清算曲面：容量/成本约束下的最优清算", "打碎玻璃测试：确保危机急用措施可行"] }
    ],
    causalChain: [
      { step: "高管主导风险规划五大目标", detail: "设定收益/波动目标、量化 ROE/RORC 成败标准、分配风险资本回报目标、区分一般与严重损害、规划关键资源应急预案。" },
      { step: "量化编制风险预算", detail: "采用均值-方差优化（非情景分析！）确定资产权重，开展模拟与敏感性分析，并为各业务计算 RORC。" },
      { step: "独立 RMU 持续监控与分解", detail: "核查预测 TE 是否超预算，并通过子维度风险分解防范价值经理偷配成长股的“风格漂移”。" },
      { step: "绩效衡量与归因闭环", detail: "将实际表现对标合理基准而非同行组（避免幸存者偏差），用 t 检验区分真实技能与运气。" }
    ],
    sections: [
      {
        num: "91.1",
        titleZh: "风险规划、风险预算与风险监控三维体系",
        titleEn: "Risk Planning, Budgeting & Monitoring",
        summary: "**三大基本维度（LO 91.a）**：**VaR** 衡量给定置信度与期限内的绝对最大美元损失（指导跨资产资本配置）；**跟踪误差（TE）**衡量组合相对**基准**（非同行组！）超额收益的标准差（约束主动经理偏离自由度）。**风险规划**制定预期，**风险预算**量化分配资本，**风险监控**排查预算偏离。\n\n**风险规划五大目标（LO 91.b）**：（1）设定预期收益与波动目标（可辅以情景分析）；（2）定义量化成败标准（如 ROE、RORC）；（3）规划风险资本使用（各活动最低可接受 RORC 及相关性）；（4）区分一般损害与威胁生存的严重损害（权衡买看跌期权外部保险 vs 自保）；（5）识别内外关键任务资源（核心员工、融资渠道）并做极端情景演练。须由所有者与最高管理层积极参与批准。\n\n**风险预算与量化方法（LO 91.c）**：将规划量化，具体应用：（1）设定最低可接受 RORC 与 ROE；（2）用**均值-方差优化**（**注意：不是情景分析！**）确定资产权重；（3）模拟组合多期业绩并对收益与协方差估计变动做**敏感性分析**。\n\n**风险监控与风险意识来源（LO 91.d, 91.e）**：在内控环境中及时发现并调查显著预算偏离。机构内部风险意识主要源自三大力量：（1）**放贷银行**；（2）**客户董事会、高管与养老金发起人**；（3）**日益成熟的终端投资者**（如 DC 养老金个人参与者）。",
        keyPoints: [
          "跟踪误差（TE）是相对“基准（benchmark）”超额收益的标准差，不是相对“同行组（peer group）”。",
          "确定各资产类别权重时应使用均值-方差优化（mean-variance optimization），而非情景分析。",
          "风险规划必须获得所有者与最高管理层的深度参与与审批。"
        ],
        figures: []
      },
      {
        num: "91.2",
        titleZh: "RMU、流动性久期、绩效衡量及基金流动性延伸",
        titleEn: "RMU, Liquidity Duration, Performance & Fund Liquidity Extension",
        summary: "**风险管理部门（RMU, LO 91.f）**：又称独立风险监督单元。为保证职责分离，**必须拥有直通高层的独立汇报线**，最活跃于**风险监控**环节。**一致性核查（LO 91.g）**问两个问题：（1）预测 TE 是否符合预算？（2）风险资本是否投向预期领域？总 TE 达标并不足够，必须通过**风险分解（risk decomposition）**来发现**风格漂移（style drift）**与过度风险集中（注：风险分解用于抓风格漂移与集中度，而非检测总体 TE 是否过大）。\n\n**流动性久期统计量（LO 91.h）**：近似估算在不产生显著市场冲击前提下清空某证券所需天数：\\(\\text{LD} = \\frac{Q}{0.10 \\times V}\\)（假设每日最多卖出该证券日均成交量 \\(V\\) 的 10%）。危机时流动性骤降，因此流动性评估是压力测试优先项。\n\n**绩效衡量框架（LO 91.i, 91.j）**：（1）**与预期对比**：高盛资产管理采用**绿/黄/红区**（绿区正常、黄区偶发异常需讨论、红区重大偏离立即调查）；（2）**收益归因**（方差分析、因子归因）；（3）**夏普与信息比率**（优点：直观、易跨行业/国家应用；缺点：数据不足时受限、使用已实现风险而非潜在风险可能高估业绩）；（4）**回归对标基准 vs 同行组**：回归可得 **Alpha（管理技能，非运气！）**与 **Beta（相对杠杆或市场超/低配）**。**同行组（peer group）回归缺陷**：存在**幸存者偏差（survivorship bias）**且基金规模差异极大降低可比性。\n\n**考纲延伸：开放式基金流动性风险管理**（题库补充）：\n- **三道防线**：**投资组合管理团队是第一道防线**，对组合流动性风险负主要责任；风控合规独立为第二道；内审为第三道。\n- **固定收益流动性建模挑战**：赎回行为受基金特定因素驱动且颗粒度精细的投资者数据稀缺；交易不频繁债券的交易成本（t-cost）建模数据质量比数量更关键。\n- **清算曲面（Liquidation Surface）**：在市场容量与交易成本约束下，刻画不同清算策略对组合价值与风险影响的优化工具。\n- **非常规赎回管理工具**：**摆动定价（Swing Pricing）**可削弱危机中的**先动优势（first-mover advantage）**，但其有效性取决于监管许可及运营/市场基础设施；**赎回门限（gates）**为临时性措施而非永久限制；启用前须定期演练**打碎玻璃测试（break glass testing）**以确保关键时刻可及时部署。",
        keyPoints: [
          "RMU 最活跃于“风险监控”，且必须拥有独立的汇报线直达高级管理层。",
          "风险分解的目的：防范风格漂移、识别集中风险、确保活动符合预期（不包括检测总体 TE 是否超标）。",
          "Alpha 代表管理人技能（skill），不是纯粹运气；Beta 反映杠杆与市场权重偏离。",
          "摆动定价削弱先动优势；打碎玻璃测试保障非常规赎回工具在危机中能即时生效。"
        ],
        figures: [
          { id: "gen_r91_rmu_zones", figNum: "图解 91.1", titleZh: "风险规划-预算-监控三维框架与高盛绿/黄/红区监控", captionZh: "左侧展现自上而下的三维治理闭环，右侧展示高盛资产管理如何以标准差区间划分跟踪误差正常（绿）、复核（黄）与立即调查（红）区域。", kind: "generated" }
        ]
      }
    ],
    equations: [
      {
        name: "流动性久期（Liquidity Duration）",
        latex: "\\text{LD} = \\frac{Q}{0.10 \\times V}",
        meaning: "\\(Q\\) 为持股数量，\\(V\\) 为该证券日均成交量，假设单日最大变现占比为 10% 以免引发市场冲击。"
      },
      {
        name: "基准回归与同行组回归",
        latex: "R_{\\text{mgr}} - R_F = \\alpha + \\beta(R_{\\text{bench}} - R_F) + \\varepsilon, \\qquad R_{\\text{mgr}} - R_F = \\alpha + \\beta(R_{\\text{peer}} - R_F) + \\varepsilon",
        meaning: "截距 \\(\\alpha\\) 检验超额收益是否源于管理技能，斜率 \\(\\beta\\) 反映相对杠杆或超/低配；同行组回归面临幸存者偏差。"
      }
    ],
    misconceptions: [
      {
        myth: "跟踪误差是组合收益超过“同行组”收益的标准差。",
        reality: "跟踪误差是组合收益超过恰当“基准（benchmark）”收益的标准差，同行组存在幸存者偏差。"
      },
      {
        myth: "风险分解（risk decomposition）的主要目的是检测总体跟踪误差是否过大。",
        reality: "检测总体 TE 是否超标直接比较预测 TE 与预算即可；风险分解旨在排查风格漂移（style drift）与过度风险集中。"
      },
      {
        myth: "在基金流动性风险“三道防线”中，内部审计部门作为第一道防线管理组合流动性。",
        reality: "投资组合管理团队才是第一道防线，风控与合规为第二道，内部审计为第三道。"
      },
      {
        myth: "只要监管允许，基金在流动性危机发生时无需事前准备即可直接启用赎回门限等非常规措施。",
        reality: "非常规措施必须定期开展“打碎玻璃测试（break glass testing）”，确保治理、运营与系统可即时启用。"
      }
    ],
    terms: [
      { zh: "风险管理部门", en: "Risk Management Unit (RMU)", def: "独立于业务团队、直报高管层并负责监控风险敞口与预算执行一致性的职能部门。" },
      { zh: "风格漂移", en: "Style Drift", def: "基金经理虽保持整体跟踪误差达标，却将风险资本偏离既定投资风格（如价值基金买成长股）。" },
      { zh: "流动性久期", en: "Liquidity Duration (LD)", def: "以每日不超过日均成交量 10% 的假设估算清空某持仓所需的交易天数。" },
      { zh: "摆动定价", en: "Swing Pricing", def: "在大额净申赎时调整基金单位净值以由交易者承担流动性成本、削弱先动优势的工具。" },
      { zh: "清算曲面", en: "Liquidation Surface", def: "在市场容量与交易成本约束下，刻画不同清算策略对组合价值与风险影响的优化模型。" },
      { zh: "打碎玻璃测试", en: "Break Glass Testing", def: "对非常规赎回管理工具开展的事前演练，确保危机来临时可合法、迅速部署生效。" }
    ]
  },

  // ==================== READING 92 ====================
  {
    id: 92,
    part: 2,
    partName: "组合风险、预算与业绩评估",
    titleZh: "R92 投资组合业绩评估",
    titleEn: "Portfolio Performance Evaluation",
    los: [
      { id: "LO 92.a", textZh: "区分时间加权收益率与资金加权收益率并说明各自的适用场景。", textEn: "Differentiate between the time-weighted and dollar-weighted returns of a portfolio and describe their appropriate uses." },
      { id: "LO 92.b", textZh: "描述夏普比率、特雷诺比率、詹森 Alpha 与信息比率及其各自最适用情形。", textEn: "Describe risk-adjusted performance measures, such as Sharpe's measure, Treynor's measure, Jensen's measure (Jensen's alpha), and the information ratio, and identify the circumstances under which the use of each measure is most relevant." },
      { id: "LO 92.c", textZh: "描述 Modigliani 平方（\\(M^2\\)）与特雷诺比率在双组合比较中的用途及图形表示。", textEn: "Describe the uses for the Modigliani-squared and Treynor's measure in comparing two portfolios and the graphical representation of these measures." },
      { id: "LO 92.d", textZh: "使用标准误和 t 统计量判断业绩指标（Alpha）的统计显著性。", textEn: "Determine the statistical significance of a performance measure using standard error and the t-statistic." },
      { id: "LO 92.e", textZh: "描述风格分析（Style Analysis）。", textEn: "Describe style analysis." },
      { id: "LO 92.f", textZh: "解释衡量主动管理组合（尤其是对冲基金）业绩的困难。", textEn: "Explain the difficulties in measuring the performance of actively managed portfolios." },
      { id: "LO 92.g", textZh: "描述业绩操纵以及传统业绩指标在动态风险水平下的问题。", textEn: "Describe performance manipulation and the problems associated with using conventional performance measures." },
      { id: "LO 92.h", textZh: "描述用回归模型与看涨期权模型衡量市场择时能力的技术并计算择时收益。", textEn: "Describe techniques to measure the market timing ability of fund managers with a regression and with a call option model and calculate a manager's return due to market timing." },
      { id: "LO 92.i", textZh: "描述并应用业绩归因流程，包括资产配置决策、行业/证券选择决策及总贡献。", textEn: "Describe and apply performance attribution procedures, including the asset allocation decision, sector and security selection decision, and the aggregate contribution." }
    ],
    bigIdea: "评价一位基金经理绝不能只看绝对收益：首先要剔除外部申赎时点干扰（用 **TWR** 而非 DWR），其次要按正确风险口径调整收益（**独立总风险用夏普/\\(M^2\\)，已分散子组合用特雷诺/詹森 \\(\\alpha\\)，对标基准用 IR**），再用 **t 检验**排除运气成分。此外，本章涵盖对冲基金数据平滑偏差、动态切换风险导致的夏普比率向下偏差、市场择时回归与看涨期权模型，以及 **Brinson 资产配置 + 证券选择业绩归因**——堪称 FRM 二级投资管理最密集的计算大章。",
    mindMapNodes: [
      { title: "DWR vs TWR", items: ["DWR = 现金流 IRR（受申赎时点影响）", "TWR = 子期复利几何平均（评经理首选）", "大涨前加仓 / 择时强：DWR > TWR", "高位加仓 / 大跌前加仓：TWR > DWR"] },
      { title: "五大风险调整指标", items: ["Sharpe 与 \\(M^2\\)：用总风险 \\(\\sigma\\)（排名一致）", "Treynor 与 Jensen \\(\\alpha\\)：用系统风险 \\(\\beta\\)", "IR：超额收益 / 跟踪误差（主动管理）", "未充分分散组合下两类排名会反转！"] },
      { title: "显著性、对冲基金与择时", items: ["\\(t = \\alpha / (\\sigma / \\sqrt{N})\\)，显著约 \\(|t| \\ge 1.96\\)", "对冲基金：非线性、低流动平滑、序列相关", "动态调仓波动率变化会向下扭曲夏普", "择时：哑变量 \\(M_P\\) 回归 / 看涨期权价值"] },
      { title: "风格分析与业绩归因", items: ["Sharpe：麦哲伦 97.3% 由风格决定", "资产配置 = \\(\\sum (w_P - w_B) R_B\\)", "证券选择 = \\(\\sum w_P (R_P - R_B)\\)", "总贡献 = 配置 + 选择 = \\(R_{\\text{port}} - R_{\\text{bogey}}\\)"] }
    ],
    causalChain: [
      { step: "剥离现金流时点扭曲", detail: "私募/个人投资者控制出入金用 DWR；评估无法控制申赎的基金经理必须用时间加权收益率 TWR。" },
      { step: "匹配分散程度选择业绩指标", detail: "组合整体评估看夏普/\\(M^2\\)；作为大型基金的子组合（已消除非系统风险）评估看特雷诺比率或詹森 Alpha。" },
      { step: "检验 Alpha 是否超越随机运气", detail: "计算 \\(t\\) 统计量或反解所需观测年数 \\(N = (t_c \\cdot TE / \\alpha)^2\\)，防止将短期噪音误认为真实技能。" },
      { step: "拆解超额收益的真实来源", detail: "用 Sharpe 风格回归估算资产配置解释力 \\(R^2\\)，再用 Brinson 法把主动回报拆成大类资产配置与资产内选股贡献。" }
    ],
    sections: [
      {
        num: "92.1",
        titleZh: "资金加权收益率（DWR）与时间加权收益率（TWR）",
        titleEn: "Dollar-Weighted & Time-Weighted Returns",
        summary: "**资金加权收益率（DWR, LO 92.a）**：即组合全部现金流入与流出的内部收益率（IRR）。\n**时间加权收益率（TWR）**：衡量 \\(\\$1\\) 在投资期内的复利增长率——在每次大额存取款前估值并切分子期，分别计算各子期持有期收益率（HPR），再连乘求几何平均年化。\n\n**教材经典对比例题**：\\(t=0\\) 以 \\(\\$100\\) 买 1 股，\\(t=1\\) 以 \\(\\$120\\) 再买 1 股，\\(t=2\\) 以 \\(\\$130/\\)股全部卖出，每年末每股派息 \\(\\$2\\)。\n- **DWR**：净现金流 \\(CF_0 = -100, CF_1 = +2 - 120 = -118, CF_2 = +4 + 260 = +264\\)，解 IRR 得 **13.86%**（图 92.1 给出 TI BA II Plus 按键步骤）。\n- **TWR**：子期 1 \\(HPR_1 = (120+2)/100 - 1 = 22\\%\\)；子期 2 \\(HPR_2 = (260+4)/240 - 1 = 10\\%\\)；几何平均 \\(\\sqrt{1.22 \\times 1.10} - 1 =\\) **15.84%**。\n- **结论**：因第 2 年仓位翻倍而回报较低（10% vs 22%），DWR 低于 TWR。行业评估基金经理首选 **TWR**（不受无法控制的申赎影响）；若投资者完全自主决定出入金或评估**择时能力**，则 DWR 更合适（择时能力强则 DWR > TWR）。",
        keyPoints: [
          "TWR 不受增减仓股数影响（改变第 2 年买入股数不改变 TWR），而 DWR 会随股数权重改变。",
          "在上涨前/低位加仓则 DWR > TWR；在高位/下跌前加仓则 TWR > DWR。",
          "TI BA II Plus 快捷法：输入净现金流后按 [IRR] [CPT]。"
        ],
        figures: [
          { id: "fig_92_1", figNum: "图 92.1", titleZh: "用 TI BA II Plus 计算器求解资金加权收益率（DWR）", captionZh: "展示录入 CF0=-100、C01=-118、C02=264 并计算 IRR=13.86122% 的完整按键步骤。", kind: "original" }
        ]
      },
      {
        num: "92.2",
        titleZh: "五大风险调整业绩指标与排名差异（含 \\(M^2\\) 图解）",
        titleEn: "Risk-Adjusted Performance Measures",
        summary: "仅按回报排名忽视风险，按风格同业比较（universe comparison）又无法消除同风格内风险差异，因此需使用五大指标（LO 92.b, 92.c）：\n1. **夏普比率（Sharpe Ratio）**：\\(S_A = (\\bar{R}_A - \\bar{R}_F) / \\sigma_A\\)，以**总风险**衡量，适合独立投资组合或未充分分散组合。\n2. **特雷诺比率（Treynor Measure）**：\\(T_A = (\\bar{R}_A - \\bar{R}_F) / \\beta_A\\)，以**系统性风险**衡量（应使用当期实际 \\(\\beta\\)），适合**作为大组合中的子组合**。\n3. **詹森 Alpha（Jensen's Alpha）**：\\(\\alpha_A = R_A - [R_F + \\beta_A(E(R_M) - R_F)]\\)，直接度量相对 CAPM 的超额回报，仅看系统风险。\n4. **信息比率（Information Ratio, IR）**：\\(IR_A = (\\bar{R}_A - \\bar{R}_B) / \\sigma_{A-B}\\)（亦称 appraisal ratio；备选形式为 \\(\\alpha_A / \\sigma(\\varepsilon_A)\\)），衡量主动经理每单位跟踪误差换取的超额收益。\n5. **莫迪利亚尼平方（\\(M^2\\)）**：由 Leah & Franco Modigliani 祖孙提出（**无平方项！**）。将组合 P 与无风险资产混合为与市场等波动率（\\(\\sigma_{P'} = \\sigma_M\\)）的组合 P'，\\(M^2 = R_{P'} - R_M = [R_F + S_P \\sigma_M] - R_M\\)（见图 92.2）。\n\n**排名一致性铁律**：**Sharpe 与 \\(M^2\\) 排名恒一致**；**Treynor 与 Jensen \\(\\alpha\\) 排名恒一致**。当组合充分分散时两派排名接近；若两派排名明显反转（如教材图 92.3 中 Fund 2 与 Fund 3 互换第 1、2 名），表明某基金含有大量**非系统性风险（分散化不足）**。",
        keyPoints: [
          "\\(M^2\\) 的含义不是“平方”，而是以两位 Modigliani 姓氏命名。",
          "如果一个未分散组合作为子组合并入大型多元基金，应优先选用 **Treynor 比率**（只需关心系统风险 \\(\\beta\\)）。",
          "教材图 92.3 结论：Fund 2 在 Alpha/Treynor 排第 1，但在 Sharpe/\\(M^2\\) 排第 2，因 Fund 2 总波动高而 \\(\\beta\\) 低，说明非系统风险占比更高。"
        ],
        figures: [
          { id: "fig_92_2", figNum: "图 92.2", titleZh: "\\(M^2\\) 测度的几何图形表示（CAL 与 CML 对比）", captionZh: "通过与无风险资产混合将组合 P 沿其 CAL 移至与市场标准差相同的 P' 点，P' 与市场组合的纵轴收益差即为 \\(M^2\\)。", kind: "original" },
          { id: "fig_92_3", figNum: "图 92.3", titleZh: "四只基金综合业绩评估数据表（教材例题）", captionZh: "在 Rf=3%、Rm=6% 下对比四只基金的 Jensen Alpha、Treynor、Sharpe、IR 与 \\(M^2\\) 计算及排名反转现象。", kind: "original" }
        ]
      },
      {
        num: "92.3",
        titleZh: "Alpha 显著性、对冲基金难点、动态风险、择时与业绩归因",
        titleEn: "Statistical Significance, Hedge Funds, Market Timing & Attribution",
        summary: "**Alpha 统计显著性（LO 92.d）**：检验原假设 \\(H_0: \\alpha = 0\\)，\\(t = \\frac{\\alpha}{\\sigma / \\sqrt{N}}\\)（95% 双尾临界值 1.96，粗略用 2；单尾 95% 为 1.645，双尾 99% 为 2.576）。实务难题：等你统计上确信某经理有技能时，他可能早已跳槽。\n\n**对冲基金评估三大难点（LO 92.f）**：多空对冲基金可产生**可移植 Alpha（portable alpha）**，但评估面临：（1）风险随时间剧变（**非线性风险**）；（2）持仓**低流动性**导致依赖估值价格而产生**数据平滑与序列自相关**（低估真实波动率）；（3）危机时期与传统市场相关性飙升，牛市反而下降。\n\n**动态风险操纵夏普比率（LO 92.g）**：如果经理第 1 年运行低风险策略（\\(\\alpha=1\\%, \\sigma=3\\%, S=0.333\\)），第 2 年切换高风险策略（\\(\\alpha=5\\%, \\sigma=15\\%, S=0.333\\)），两段单独看均高于市场夏普 0.30，但**合并两年计算时均值为 3%、合并波动率升至 11%，夏普跌至 0.2727（低于市场）！**\n\n**市场择时能力两大模型（LO 92.h）**：\n1. **哑变量回归模型**：\\(R_P - R_F = \\alpha + \\beta_P(R_M - R_F) + M_P(R_M - R_F)D + \\varepsilon_P\\)，其中上涨市场（\\(R_M > R_F\\)）\\(D=1\\)，下跌市场 \\(D=0\\)。熊市 \\(\\beta = \\beta_P\\)，牛市 \\(\\beta = \\beta_P + M_P\\)。成功择时者 **\\(M_P > 0\\)**（实证中多数公募基金 \\(M_P < 0\\)）。\n2. **看涨期权模型**：完美预测者在牛市 100% 投市场、熊市 100% 投国库券，其收益等同于“持有现值 \\(S_0\\) 的国库券 + 持有执行价为 \\(S_0(1+R_F)\\) 的市场指数看涨期权”，因此**完美择时能力的公允价值（合理费用）等于该看涨期权价格**。\n\n**Sharpe 风格分析与 Brinson 业绩归因（LO 92.e, 92.i）**：Sharpe (1985-1989) 对麦哲伦基金回归发现 **97.3%（\\(R^2\\)）**收益由大类资产配置（风格押注）解释，仅 **2.7%（\\(1 - R^2\\)）**源于个股选择与择时。回归约束为权重**非负且加总为 100%**。业绩归因三大公式：\n- **资产配置贡献**：\\(\\sum (w_{P,j} - w_{B,j}) \\times R_{B,j}\\)\n- **证券选择（含行业内选择）贡献**：\\(\\sum w_{P,j} \\times (R_{P,j} - R_{B,j})\\)\n- **总主动贡献**：\\(\\sum w_{P,j} R_{P,j} - \\sum w_{B,j} R_{B,j} = \\text{资产配置} + \\text{证券选择}\\)。",
        keyPoints: [
          "反算显著性所需年数公式：\\(N = (t_c \\times TE / \\alpha)^2\\)（高频必考，如 \\(t_c=1.96, TE=4\\%, \\alpha=2.5\\% \\Rightarrow N \\approx 9.8\\) 年）。",
          "对冲基金评估三坑：非线性风险、非流动数据平滑（自相关）、危机期相关性骤升。",
          "记住 Brinson 归因权重方向：**资产配置用基准收益 \\(R_B\\)，证券选择用组合权重 \\(w_P\\)**，二者相加严格等于总超额收益。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "时间加权收益率（TWR）",
        latex: "\\text{TWR} = \\left[\\prod_{t=1}^n (1 + \\text{HPR}_t)\\right]^{1/T} - 1",
        meaning: "消除现金流入流出时点干扰，是评价基金经理投资能力的首选指标。"
      },
      {
        name: "Sharpe、Treynor、Jensen、IR 与 \\(M^2\\)",
        latex: "S = \\frac{\\bar{R}_P - \\bar{R}_F}{\\sigma_P}, \\; T = \\frac{\\bar{R}_P - \\bar{R}_F}{\\beta_P}, \\; \\alpha_J = R_P - [R_F + \\beta_P(R_M - R_F)], \\; \\text{IR} = \\frac{\\bar{R}_P - \\bar{R}_B}{\\sigma_{P-B}}, \\; M^2 = R_F + S_P \\sigma_M - R_M",
        meaning: "Sharpe 与 \\(M^2\\) 基于总风险 \\(\\sigma\\)；Treynor 与 Jensen 基于系统风险 \\(\\beta\\)。"
      },
      {
        name: "Alpha 统计显著性 t 检验与所需样本量",
        latex: "t = \\frac{\\alpha}{\\sigma / \\sqrt{N}}, \\qquad N = \\left(\\frac{t_c \\times \\text{TE}}{\\alpha}\\right)^2",
        meaning: "已知年化 Alpha、跟踪误差与目标置信度临界值 \\(t_c\\)，可反解需观测年数 \\(N\\)。"
      },
      {
        name: "市场择时哑变量回归模型",
        latex: "R_P - R_F = \\alpha + \\beta_P(R_M - R_F) + M_P(R_M - R_F)D + \\varepsilon_P",
        meaning: "上涨期 \\(D=1\\)，下跌期 \\(D=0\\)；成功的择时经理满足 \\(M_P > 0\\)。"
      },
      {
        name: "Brinson 业绩归因分解",
        latex: "\\text{AA} = \\sum (w_{P,j} - w_{B,j}) R_{B,j}, \\qquad \\text{SS} = \\sum w_{P,j} (R_{P,j} - R_{B,j}), \\qquad \\text{Total} = \\text{AA} + \\text{SS}",
        meaning: "将组合相对基准的超额收益精确拆解为资产配置（AA）与证券选择（SS）。"
      }
    ],
    misconceptions: [
      {
        myth: "评价任何基金经理都应当使用资金加权收益率（DWR），因为它反映了投资者实际赚到的钱。",
        reality: "基金经理无法控制客户何时申购或赎回，因此评价经理必须使用时间加权收益率（TWR）；DWR 用于评价拥有出入金控制权的投资者或择时能力。"
      },
      {
        myth: "詹森 Alpha（Jensen's Alpha）可以用信息比率乘以跟踪误差直接计算得出。",
        reality: "信息比率乘以跟踪误差得到的是相对基准的平均主动收益（\\(\\bar{R}_P - \\bar{R}_B\\)），而非 CAPM 调整后的詹森 Alpha。"
      },
      {
        myth: "如果基金经理在低风险和高风险两个阶段分别都跑赢市场夏普比率，那么合并全年看夏普比率也一定跑赢市场。",
        reality: "波动率水平动态切换会拉高合并方差，导致整体夏普比率被向下拉低（可能反而不如市场）。"
      },
      {
        myth: "Brinson 证券选择归因中应乘以基准权重 \\(w_B\\)，而资产配置归因应乘以组合收益 \\(R_P\\)。",
        reality: "恰恰相反（否则交叉项无法归并）：配置效应 = \\(\\sum (w_P - w_B) R_B\\)，选择效应 = \\(\\sum w_P (R_P - R_B)\\)。"
      }
    ],
    terms: [
      { zh: "时间加权收益率", en: "Time-Weighted Return (TWR)", def: "按外部现金流切分子期并计算几何平均的复合收益率，不受申赎时点扭曲。" },
      { zh: "资金加权收益率", en: "Dollar-Weighted Return (DWR)", def: "计入所有现金流入流出的内部收益率（IRR），受仓位变动时点影响。" },
      { zh: "莫迪利亚尼平方", en: "M-Squared (\\(M^2\\))", def: "将组合波动率调整至与市场组合一致后，相对于市场组合的超额收益率。" },
      { zh: "可移植 Alpha", en: "Portable Alpha", def: "由市场中性策略产生的独立超额收益，可叠加移植到任意基准资产组合之上。" },
      { zh: "完美择时看涨期权价值", en: "Call Option Value of Market Timing", def: "等于执行价为 \\(S_0(1+R_F)\\) 的市场指数看涨期权价格，衡量 100% 完美择时的公允费用。" },
      { zh: "资产配置归因", en: "Asset Allocation Attribution", def: "衡量因偏离基准资产类别权重所带来的超额收益贡献：\\(\\sum (w_P - w_B) R_B\\)。" }
    ]
  }
);
