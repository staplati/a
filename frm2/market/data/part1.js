window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 1 ====================
  {
    id: 1,
    part: 1,
    partName: "风险度量、非参与极值理论",
    titleZh: "R1 市场风险度量估计算法概览",
    titleEn: "Estimating Market Risk Measures: An Introduction and Overview",
    los: [
      { id: "LO 1.a", textZh: "使用历史模拟法（historical simulation approach）估计在险价值（VaR）。", textEn: "Estimate VaR using a historical simulation approach." },
      { id: "LO 1.b", textZh: "在正态分布与对数正态分布假设下，使用参数法（parametric approach）估计 VaR。", textEn: "Estimate VaR using a parametric approach for both normal and lognormal return distributions." },
      { id: "LO 1.c", textZh: "给定损益（P&L）或回报率数据，估计预期亏空（expected shortfall, ES）。", textEn: "Estimate the expected shortfall given profit and loss (P&L) or return data." },
      { id: "LO 1.d", textZh: "通过分位数估计来计算一致性风险测度（coherent risk measures）。", textEn: "Estimate risk measures by estimating quantiles." },
      { id: "LO 1.e", textZh: "通过估计标准误（standard errors）来评估风险测度估计量的精度。", textEn: "Evaluate estimators of risk measures by estimating their standard errors." },
      { id: "LO 1.f", textZh: "解读分位数-分位数图（QQ plot），识别实证分布的偏度与尾部特征。", textEn: "Interpret quantile-quantile (QQ) plots to identify the characteristics of a distribution." }
    ],
    bigIdea: "本章搭建市场风险度量的统计底座：从损益、算术与几何回报的定义出发，先对比**历史模拟法**与**正态/对数正态参数法**计算 VaR；再针对 VaR 忽略尾部损失严重程度的缺陷引入**预期亏空（ES）**及更一般化的**一致性风险测度**；最后用**分位数标准误**刻画估计精度，用 **QQ 图**直观诊断实证分布与理论分布的偏离。",
    mindMapNodes: [
      { title: "回报率与损益口径", items: ["损益数据 \\(P/L_t = P_t + D_t - P_{t-1}\\)", "算术回报假设无再投资（短期适用）", "几何回报假设连续再投资（价格非负）", "风险计量惯例：损失报正值"] },
      { title: "VaR 估计两大流派", items: ["历史模拟法：排序定位 \\((\\alpha \\cdot n)+1\\)", "正态 VaR（P/L 与算术回报）", "对数正态 VaR（几何回报防负价）", "短期小波动下两参数法结果接近"] },
      { title: "ES 与一致性风险测度", items: ["ES 均化尾部 \\(n-1\\) 个等概率切片 VaR", "一致性风险测度对全分布按风险厌恶加权", "ES 为权重等于 \\(1/(1-\\text{CL})\\) 的特例", "对分误差（halving error）确定切片数 \\(n\\)"] },
      { title: "估计精度与分布诊断", items: ["分位数标准误 \\(\\text{se}(q)\\) 与双尾置信区间", "样本量 \\(n\\) 或组距 \\(h\\) 增大均收窄区间", "左尾概率 \\(p\\) 接近 0.5 时标准误最大", "QQ 图直线匹配；S 形提示肥尾"] }
    ],
    causalChain: [
      { step: "确定回报口径与损失符号", detail: "区分算术回报（正态）与几何回报（对数正态），统一将预期损失记为正数。" },
      { step: "刻画阈值损失 VaR", detail: "用非参数历史排序或参数分布假设求取给定置信水平下的分位数阈值。" },
      { step: "升级至尾部与全分布度量", detail: "以 ES 衡量突破 VaR 后的平均尾部损失，或用一致性风险测度覆盖全分布风险厌恶。" },
      { step: "检验估计量精度与分布拟合", detail: "计算分位数标准误评估置信区间宽度，并借助 QQ 图目视核验正态假设是否成立。" }
    ],
    sections: [
      {
        num: "1.1",
        titleZh: "损益、算术回报、几何回报与历史模拟法 VaR",
        titleEn: "Estimating Returns & Historical Simulation VaR",
        summary: "估计市场风险度量的第一步是明确输入数据的定义。在风险计量惯例中，**回报损失通常表示为正值**（例如组合预期下跌 100 万美元，表述为“预期损失为 100 万美元”）。**损益数据（P/L）**衡量期末价值变动加期间现金分配；**算术回报率（arithmetic return）**假设期间分配不再投资，不适合长周期；**几何回报率（geometric return）**假设期间分配连续再投资，对数性质确保资产价格永不为负。\n\n**历史模拟法（historical simulation）**是最直观简单的 VaR 估计方法：将 \\(n\\) 个历史回报从大到小排序，寻找分隔尾部与主体的阈值观测点。在置信水平 \\((1 - \\alpha)\\)（显著性水平 \\(\\alpha\\)）下，教材指定读本采用第 **\\((\\alpha \\cdot n) + 1\\)** 个最差观测值作为近似阈值（注：过往 FRM 考试亦常见直接取第 \\(\\alpha \\cdot n\\) 个观测值）。该方法仅在未来收益生成机制与历史一致时才有效，无法适应经济状态突变或参数骤变。",
        keyPoints: [
          "置信水平记作 \\(1 - \\alpha\\)（如 95%），显著性水平记作 \\(\\alpha\\)（如 5%）；VaR 为**单尾检验**，全部 \\(\\alpha\\) 均落在左尾。",
          "以 1,000 个月度回报、95% 置信水平为例：左尾含 50 个观测值，按原书定义取第 51 个最差观测值；若该回报为 -15.5%，投资 100 万美元则 1 个月 VaR 为 15.5 万美元。",
          "历史模拟法估计值若低于标准正态分位数（如 95% 置信水平下 1.56 < 1.65），说明历史分布尾部比正态分布**更瘦**。"
        ],
        analogy: "历史模拟法如同“按历史洪水记录划警戒线”：把过去 1,000 天水位从低到高排好，第 50 到 51 大的那一刻就是 95% 警戒水位，无需假设水位服从什么数学公式。",
        example: {
          title: "识别 95% VaR 排序位置与正态基准",
          given: "收集到 \\(n = 1{,}000\\) 个日度损益观测值，拟计算 95% 置信水平（\\(\\alpha = 5\\%\\)）的 VaR。另有一组长期数据近似标准正态分布（均值 0，标准差 1）。",
          solution: "1. 排序位置：尾部包含 \\(0.05 \\times 1{,}000 = 50\\) 个最大损失，按教材规则取第 \\((0.05 \\times 1{,}000) + 1 = 51\\) 个损失观测值分隔尾部与主体。\n2. 标准正态基准：5% 单尾临界值为 \\(z_{0.05} = 1.65\\)（精确值约 1.645）。"
        },
        figures: [
          {
            id: "fig_1_1",
            figNum: "Figure 1.1",
            titleZh: "月度回报直方图与 95% VaR 左侧 5% 尾部",
            captionZh: "1,000 个月度回报分布，左侧阴影柱体代表 5% 损失概率，分界点位于 -15.50%（对应投资 100 万美元时 VaR 为 15.5 万美元）。",
            kind: "original"
          }
        ]
      },
      {
        num: "1.2",
        titleZh: "参数法 VaR：正态分布与对数正态分布",
        titleEn: "Parametric Estimation: Normal & Lognormal VaR",
        summary: "与非参数历史模拟不同，**参数法（例如 delta-正态法）**显式假设底层观测值服从某一特定概率分布。\n\n**正态 VaR（Normal VaR）**：适用于损益数据或算术回报率服从正态分布的情形。因为损失通常报为正值，均值项前带负号（正均值会降低损失阈值）。例如若 P/L 均值为 1,500 万美元、标准差 1,000 万美元，则 95% VaR 为 \\(-15 + 10 \\times 1.65 = 1.5\\)（百万美元），99% VaR 为 \\(-15 + 10 \\times 2.33 = 8.3\\)（百万美元）。\n\n**对数正态 VaR（Lognormal VaR）**：对数正态分布右偏、存在正异常值且下界为 0，常用于防止出现负资产价格。当**几何回报率** \\(R_t\\) 服从正态分布 \\((\\mu_R, \\sigma_R)\\) 时，资产价格的对数服从正态分布，期末价格 \\(P_t\\) 服从对数正态分布，由此推出对数正态 VaR 公式。在较短持有期和常规回报率估计下，正态 VaR 与对数正态 VaR 数值非常接近；但在长周期、高波动率下，对数正态 VaR 保证损失绝不超过初始市值 \\(P_{t-1}\\)。",
        keyPoints: [
          "注意正均值且低波动时，公式可能算出负 VaR（如 -350 万美元），其含义是“仍有 5% 概率盈利低于 350 万美元，即 95% 概率盈利至少 350 万美元”。",
          "当波动率很高、周期较长（如 1 年、波动率 40%）时，正态 VaR 与对数正态 VaR 差异显著放大：正态分布忽略价格非负下界，往往得出比对数正态更高的 VaR。",
          "正态法用算术回报均值与标准差；对数正态法用几何回报均值与标准差，并套入指数函数 \\(1 - e^{\\mu_R - \\sigma_R z_{\\alpha}}\\)。"
        ],
        example: {
          title: "期初 100 美元组合的 5% 与 1% 正态 vs 对数正态 VaR",
          given: "组合期初市值 \\(P_{t-1} = \\$100\\)，年化回报均值 \\(10\\%\\)，标准差 \\(20\\%\\)（分别视为算术回报与几何回报参数，\\(z_{0.05} = 1.65, z_{0.01} = 2.33\\)）。",
          solution: "1. **正态 VaR**：\\(\\text{VaR}(5\\%) = (-0.10 + 1.65 \\times 0.20) \\times 100 = \\$23.0\\)；\\(\\text{VaR}(1\\%) = (-0.10 + 2.33 \\times 0.20) \\times 100 = \\$36.6\\)。\n2. **对数正态 VaR**：\\(\\text{VaR}(5\\%) = 100 \\times (1 - e^{0.10 - 0.20 \\times 1.65}) = 100 \\times (1 - e^{-0.23}) = \\$20.55\\)；\\(\\text{VaR}(1\\%) = 100 \\times (1 - e^{0.10 - 0.20 \\times 2.33}) = 100 \\times (1 - e^{-0.366}) = \\$30.65\\)。"
        },
        figures: [
          {
            id: "gen_1_var_es_compare",
            figNum: "补充图 1.1",
            titleZh: "VaR 与 ES 尾部切片及正态 vs 对数正态对比",
            captionZh: "左图展示标准正态分布 95% VaR（1.645）与 95% ES（理论真值 2.063）的等概率尾部切片；右图显示波动率升高时正态 VaR 快于对数正态 VaR 攀升。",
            kind: "generated"
          }
        ]
      },
      {
        num: "1.3",
        titleZh: "预期亏空（ES）与一致性风险测度",
        titleEn: "Expected Shortfall & Coherent Risk Measures",
        summary: "VaR 的重大缺陷是**仅给出阈值，不说明突破阈值后的实际损失有多大**，且一般分布下不满足次可加性（subadditivity）。**预期亏空（expected shortfall, ES）**通过对尾部区域不断提升置信水平并平均对应 VaR 来刻画尾部平均损失：将尾部概率质量均分为 \\(n\\) 个等宽切片，计算内部 **\\(n - 1\\)** 个分界点对应的 VaR 并取算术平均。随着 \\(n\\) 增大，切片深入更极端的尾部，ES 估计值单调递增并趋近理论真值（如标准正态 95% ES 切片 \\(n=5\\) 时平均值为 2.003，理论真值为 2.063）。\n\n**一致性风险测度（coherent risk measure）**比 VaR 和 ES 更为一般化：它是**整个损失分布**分位数的加权平均，权重函数反映投资者的主观风险厌恶。**ES 是其特例**：对所有尾部损失分位数赋予权重 \\(1/(1 - \\text{CL})\\)，对非尾部区域赋予权重 0。由于一致性风险测度对切片数 \\(n\\) 的敏感度高于 ES，实践中可通过不断将 \\(n\\) 加倍（尾部切片宽度减半），观察估计值差异即**对分误差（halving error）**是否趋近于 0 来选定恰当的 \\(n\\)。",
        keyPoints: [
          "ES 只对尾部区域（突破 VaR 之后）的 \\(n-1\\) 个分位数求平均；一般一致性风险测度则对**整个分布**的分位数按风险厌恶权重求平均。",
          "从 Figure 1.2 的 Difference 列可见，为维持相同的 1% 概率质量，越往尾部 VaR 的增量越大（0.1301 -> 0.1729 -> 0.2726），因为分布尾部越来越薄。",
          "同一置信水平下，ES 总是大于或等于 VaR（因此基于 ES 计算的经济资本通常高于 VaR）。"
        ],
        figures: [
          {
            id: "fig_1_2",
            figNum: "Figure 1.2",
            titleZh: "95% 置信水平下的预期亏空（ES）切片估计表",
            captionZh: "将 5% 尾部切成 n=5 份（每份 1%），取 96%、97%、98%、99% 四个 VaR 的平均值 2.003 逼近理论真值 2.063。",
            kind: "original"
          }
        ]
      },
      {
        num: "1.4",
        titleZh: "分位数标准误评估与 QQ 图分布诊断",
        titleEn: "Standard Errors of Quantile Estimators & QQ Plots",
        summary: "风险测度估计量的实用价值取决于其精度。对于样本量为 \\(n\\)、分位数 \\(q\\) 附近直方图组距（bin width）为 \\(h\\) 的估计量，可用区间 \\([q - h/2, q + h/2]\\) 的概率质量 \\(f(q)\\) 与左尾概率 \\(p\\) 近似计算分位数标准误 \\(\\text{se}(q)\\)，进而构建 VaR 的**双尾**置信区间（注意：90% 置信区间双尾各 5%，临界值仍为 1.65，与 5% 单尾 VaR 相同）。比较静态分析显示：\n1. **样本量 \\(n\\) 增大**：标准误减小，置信区间收窄。\n2. **组距 \\(h\\) 增大**：区间概率质量 \\(f(q)\\) 上升且左尾概率 \\(p\\) 下降，标准误减小，区间收窄。\n3. **左尾概率 \\(p\\) 增大（趋向 0.5）**：\\(p(1-p)\\) 在 \\(p=0.5\\) 取最大，标准误增大，区间变宽。\n\n**分位数-分位数图（QQ plot）**是一种无需正式统计检验、直观对比实证分布与参考理论分布（通常为标准正态）的可视化工具。若两者分布一致，散点将贴合一条直线；若经过位置（location）和尺度（scale）的线性变换，仍保持直线（仅截距和斜率改变）。若中间区域贴合良好而两端偏离呈 **S 形**，说明实证分布对称但尾部与正态不同：两端比直线更陡（左下更低、右上更高）表明实证分布**肥尾（尖峰态，超额峰度大于 0）**；反之两端更平缓表明**瘦尾**；若整体呈现单向弯曲则表明存在**偏度**。",
        keyPoints: [
          "必记 QQ 图判读口诀：**中部直、尾部陡 = 肥尾**；**上扬翘尾（右端陡高、左端平缓）= 正偏（右偏）**；**下垂翘尾（左端陡低、右端平缓）= 负偏（左偏）**。",
          "QQ 图仅作**目视检查（visual inspection）**，不构成正式统计假设检验，也不能用于精确测量分位数估计量的精度或消除异常值。",
          "增加分位数切片数 \\(n\\) 主要降低的是**对分误差（halving error）**，不会像增大样本量那样直接消除抽样标准误。"
        ],
        example: {
          title: "标准正态 5% VaR 的 90% 置信区间（原书 Example）",
          given: "样本量 \\(n = 500\\)，组距 \\(h = 0.1\\)，标准正态下 5% VaR 分位数 \\(q = 1.65\\)。",
          solution: "1. 区间为 \\([1.6, 1.7]\\)，对应左尾概率 \\(p = P(Z < -1.7) = 0.045\\)，\\(P(Z < 1.6) = 0.945\\)，故概率质量 \\(f(q) = 1 - 0.045 - 0.945 = 0.01\\)。\n2. 标准误 \\(\\text{se}(q) = \\sqrt{0.045 \\times 0.955 / 500} / 0.01 = 0.927\\)。\n3. 90% 双尾置信区间为 \\(1.65 \\pm 1.65 \\times 0.927\\)，即 \\([0.12, 3.18]\\)（教材舍入为 \\(0.1 < \\text{VaR} < 3.18\\)）。"
        },
        figures: [
          {
            id: "fig_1_3",
            figNum: "Figure 1.3",
            titleZh: "实证 t 分布 vs 理论标准正态分布 QQ 图",
            captionZh: "中心区域（-1 至 +1）紧贴参考虚线，但两端（如 95%、97.5% 处）显著发散且斜率更陡，典型反映对称但肥尾的分布特征。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "损益、算术回报率与几何回报率",
        latex: "P/L_t = P_t + D_t - P_{t-1}, \\quad r_t = \\frac{P_t + D_t - P_{t-1}}{P_{t-1}}, \\quad R_t = \\ln\\left(\\frac{P_t + D_t}{P_{t-1}}\\right)",
        meaning: "\\(P_t\\) 为第 \\(t\\) 期期末价值，\\(D_t\\) 为期间现金分配。算术回报无再投资，几何回报连续再投资且确保资产价格非负。"
      },
      {
        name: "正态 VaR（损益口径与算术回报口径）",
        latex: "\\text{VaR}(\\alpha\\%) = -\\mu_{P/L} + \\sigma_{P/L} z_{\\alpha} = (-\\mu_r + \\sigma_r z_{\\alpha}) P_{t-1}",
        meaning: "\\(z_{\\alpha}\\) 为标准正态分布单尾临界值（如 95% 对应 1.645/1.65，99% 对应 2.326/2.33）。"
      },
      {
        name: "对数正态 VaR（几何回报口径）",
        latex: "\\text{VaR}(\\alpha\\%) = P_{t-1} \\left(1 - e^{\\mu_R - \\sigma_R z_{\\alpha}}\\right)",
        meaning: "\\(\\mu_R, \\sigma_R\\) 为几何回报率的均值与标准差；因 \\(e^x > 0\\)，资产损失永不超过初始市值 \\(P_{t-1}\\)。"
      },
      {
        name: "预期亏空（ES）切片近似公式",
        latex: "\\text{ES}_{\\text{CL}} \\approx \\frac{1}{n-1} \\sum_{k=1}^{n-1} \\text{VaR}\\left(\\text{CL} + \\frac{k(1-\\text{CL})}{n}\\right)",
        meaning: "将尾部概率质量均分为 \\(n\\) 个切片，对内部 \\(n-1\\) 个更高置信水平的 VaR 取算术平均。"
      },
      {
        name: "分位数标准误与置信区间",
        latex: "\\text{se}(q) = \\frac{\\sqrt{p(1-p)/n}}{f(q)}, \\qquad q - z_{\\alpha/2}\\,\\text{se}(q) < \\text{VaR} < q + z_{\\alpha/2}\\,\\text{se}(q)",
        meaning: "\\(n\\) 为样本量，\\(p\\) 为左尾概率，\\(f(q)\\) 为分位数 \\(q\\) 所在区间组距 \\(h\\) 内的概率质量。"
      }
    ],
    misconceptions: [
      {
        myth: "历史模拟法估计出的 95% VaR 为 1.56（小于正态临界值 1.65），说明数据比正态分布更肥尾。",
        reality: "恰好相反！临界值 1.56 小于 1.65，表明 5% 最差损失没有正态分布走得那么远，因此历史分布尾部**更瘦**。"
      },
      {
        myth: "预期亏空（ES）与一致性风险测度一样，都需要对整个损益分布的所有分位数进行加权。",
        reality: "ES 仅对**尾部损失**（超过 VaR 的分位数）赋予等权重 \\(1/(1-\\text{CL})\\)，非尾部权重为 0；只有更一般的一致性风险测度才对全分布加权。"
      },
      {
        myth: "在参数法计算 VaR 时，左尾概率 \\(p\\) 越小（如 99% vs 95%），分位数估计的标准误一定越大。",
        reality: "按公式 \\(\\text{se}(q) = \\sqrt{p(1-p)/n}/f(q)\\)，当 \\(f(q)\\) 与 \\(n\\) 固定时，\\(p(1-p)\\) 在 \\(p=0.5\\) 最大，因此增大左尾概率 \\(p\\)（向 0.5 靠近）会增大分子项（但实操中更极端尾部往往 \\(f(q)\\) 也急剧缩小，需注意题目考察的是比较静态公式）。"
      }
    ],
    terms: [
      { zh: "在险价值", en: "Value at Risk (VaR)", def: "在给定置信水平与持有期内，投资组合预期可能遭受的最大损失阈值。" },
      { zh: "预期亏空", en: "Expected Shortfall (ES)", def: "损失超过 VaR 阈值条件下的平均损失，也称条件 VaR（CVaR），属于一致性风险测度。" },
      { zh: "一致性风险测度", en: "Coherent Risk Measure", def: "满足单调性、次可加性、正齐次性与平移不变性，可表示为全分布分位数加权平均的风险指标。" },
      { zh: "对分误差", en: "Halving Error", def: "将分布切片数 \\(n\\) 加倍（切片宽度减半）前后风险测度估计值的差异，趋近于 0 表示收敛。" },
      { zh: "分位数-分位数图", en: "Quantile-Quantile (QQ) Plot", def: "将实证分布分位数与参考理论分布分位数一一对应绘制的诊断图，贴近直线说明拟合良好。" },
      { zh: "尖峰肥尾", en: "Leptokurtic", def: "超额峰度大于 0、极端值出现频率高于正态分布的分布形态，在 QQ 图上表现为两端斜率更陡。" }
    ]
  },

  // ==================== READING 2 ====================
  {
    id: 2,
    part: 1,
    partName: "风险度量、非参与极值理论",
    titleZh: "R2 非参数估计方法",
    titleEn: "Non-Parametric Approaches",
    los: [
      { id: "LO 2.a", textZh: "应用自举历史模拟法（bootstrap historical simulation）估计一致性风险测度。", textEn: "Apply the bootstrap historical simulation approach to estimate coherent risk measures." },
      { id: "LO 2.b", textZh: "描述使用非参数密度估计（non-parametric density estimation）的历史模拟平滑技术。", textEn: "Describe historical simulation using non-parametric density estimation." },
      { id: "LO 2.c", textZh: "对比时间加权、波动率加权、相关性加权以及滤波历史模拟法四种改进思路。", textEn: "Compare and contrast the age-weighted, the volatility-weighted, the correlation-weighted, and the filtered historical simulation approaches." },
      { id: "LO 2.d", textZh: "识别非参数估计方法的优势与局限性。", textEn: "Identify advantages and disadvantages of non-parametric estimation methods." }
    ],
    bigIdea: "非参数方法“让数据自己说话”，摆脱正态或对数正态等严苛分布假设。然而传统历史模拟法存在三大痛点：数据离散导致只能估计有限置信水平、等权重引发“幽灵效应”（ghost effects），以及对近期波动率与相关性变化反应迟钝。本章依次给出**自举法**、**代理密度函数平滑**，以及**四大加权/半参数改进框架**。",
    mindMapNodes: [
      { title: "自举法（Bootstrapping）", items: ["从原始样本中**有放回**重复抽样", "每个重抽样样本分别计算 VaR 或 ES", "最终最佳估计值为所有样本估计值的**平均值**", "比单次原始历史模拟更精确"] },
      { title: "非参数密度估计", items: ["传统 HS 仅允许 \\(n\\) 个离散置信水平", "连接直方图相邻柱顶中点构成代理密度函数", "面积等量转移（总量仍为 1）", "支持连续任意置信水平（如 95.5%）"] },
      { title: "四大改进历史模拟法", items: ["时间加权（混合法）：指数衰减权重 \\(w(i)\\)", "波动率加权（HW）：按当前/历史波动率缩放回报", "相关性加权：更新整个方差-协方差矩阵", "滤波 HS（FHS）：GARCH 标准化 + 自举抽样"] },
      { title: "非参数法优缺点", items: ["优点：直观、兼容偏态肥尾、免协方差矩阵", "优点：数据易得且可扩展结合加权技术", "缺点：高度依赖历史、受平静/高波窗口误导", "缺点：难识别机制转换、难预测超历史极值"] }
    ],
    causalChain: [
      { step: "发现传统 HS 局限", detail: "离散置信水平、等权重断崖丢弃旧数据引发幽灵效应、假设数据 i.i.d. 忽略时变波动。" },
      { step: "重抽样与密度平滑", detail: "用有放回自举法降低估计方差，用代理密度函数连接中点打通连续分位数。" },
      { step: "引入动态加权与滤波", detail: "依次进化到时间衰减、波动率缩放、协方差更新及 GARCH + 自举的半参数滤波 HS。" },
      { step: "评估方法适用边界", detail: "认清非参法虽免分布假设，但在样本极值以外的外推与制度变迁中仍存盲区。" }
    ],
    sections: [
      {
        num: "2.1",
        titleZh: "自举历史模拟法与非参数密度平滑",
        titleEn: "Bootstrap HS & Nonparametric Density Estimation",
        summary: "**自举历史模拟法（bootstrap historical simulation）**是一种直观的重复抽样技术：从原始历史数据集中随机抽取样本、记录该样本的 VaR（或 ES），然后**将抽取的数据放回（with replacement）**，反复重复成百上千次。最终的最佳 VaR 或 ES 估计值为所有重抽样样本估计值的**算术平均值**（注意：原始数据集直接算出的单一 VaR 不参与平均）。实证表明，自举法对一致性风险测度的估计稳定性始终优于单一原始历史模拟法。\n\n**非参数密度估计（non-parametric density estimation）**解决传统历史模拟的“离散性缺陷”：若仅有 \\(n=100\\) 个观测值，传统法只能算出 95%、96% 等离散置信水平，无法直接估计 95.5%。最简单的平滑做法是连接直方图相邻柱体的顶部中点，形成**代理密度函数（surrogate density function）**。如此高柱体“移出”的面积恰好填补低柱体“接收”的面积，总概率面积保持不变仍为 1，从而实现任意连续置信水平下的 VaR 估计（更复杂的平滑则使用曲线连接）。",
        keyPoints: [
          "自举法核心关键词：**有放回重复抽样（sampling with replacement）** + 取所有重抽样估计值的**均值（average）**，而非中位数或最大值。",
          "代理密度函数平滑法是**线性插值（连接柱顶中点）**，不丢弃概率面积，仅将面积等量位移，使 VaR 可在连续区间上求解。"
        ],
        figures: [
          {
            id: "fig_2_1",
            figNum: "Figure 2.1",
            titleZh: "代理密度函数（Surrogate Density Function）平滑示意",
            captionZh: "连接直方图相邻柱体中点后，较矮柱体从相邻较高柱体获得等量面积，总概率保持为 1，允许对连续置信水平求阴影面积。",
            kind: "original"
          }
        ]
      },
      {
        num: "2.2",
        titleZh: "四大加权与滤波历史模拟法对比",
        titleEn: "Age-, Volatility-, Correlation-Weighted & Filtered HS",
        summary: "传统历史模拟给窗口内所有 \\(n\\) 个观测值赋予相同权重 \\(1/n\\)，给窗口外观测值赋予权重 0。这导致第 \\(n\\) 天与第 \\(n+1\\) 天存在人为断崖，某次极端事件进入窗口后一直影响 VaR，直到第 \\(n+1\\) 天突然消失，引发**幽灵效应（ghost effects）**；同时违背波动率聚集与季节性现实。四种经典改进方案如下：\n\n1. **时间加权历史模拟法（Age-Weighted HS，又称混合法 Hybrid Approach）**：由 Boudoukh、Richardson 与 Whitelaw（1998）提出，近期权重高、远期按衰减因子 \\(\\lambda \\in [0,1]\\) 指数衰减。\\(\\lambda\\) 越接近 1，衰减越慢、数据持续性越强；\\(\\lambda = 1\\) 退化为传统等权 HS。\n2. **波动率加权历史模拟法（Volatility-Weighted HS）**：由 Hull 与 White（1998）提出，使用 GARCH 或 EWMA 波动率预测调整**历史回报率输入**（用当前波动率除以历史当期波动率），但**后续计算 VaR/ES 的步骤完全不变**。优势是能产生超过历史最大亏损的 VaR 估计！\n3. **相关性加权历史模拟法（Correlation-Weighted HS）**：比波动率加权更一般化，通过更新**整个方差-协方差矩阵**（对角线为方差/波动率，非对角线为协方差/相关性），“乘以”历史回报以生成反映当前波动率与相关性的新回报序列。\n4. **滤波历史模拟法（Filtered Historical Simulation, FHS）**：最全面也最复杂的**半参数**方法，结合了非参数 HS 的灵活与条件波动率模型（GARCH 或非对称 GARCH）。流程为：预测样本每日波动率 -> 用实际回报除以预测波动率得到**标准化残差** -> 对标准化残差进行**自举抽样**并乘以当前波动率水平 -> 从模拟分布中读取 VaR。FHS 可捕获波动率聚集与非对称冲击，且能预测超出历史极值的损失，即便对大型组合计算速度也相当合理。",
        keyPoints: [
          "必考辨析：时间加权调整的是**观测值权重**（\\(w(i)\\) 分母幂次是总样本量 \\(n\\)，不是 \\(i\\)）；波动率加权调整的是**历史回报率数值**（\\(r_{t,i}^*\\)），当 \\(\\sigma_T > \\sigma_t\\) 时放大历史回报，当 \\(\\sigma_T < \\sigma_t\\) 时缩小历史回报。",
          "市场加权历史模拟法（market-weighted HS）**不存在**，是 FRM 高频干扰选项。",
          "相关性加权同时更新方差（对角元素）和协方差（非对角元素）；滤波历史模拟法（FHS）是半参数法（非参自举 + GARCH 参数附加）。"
        ],
        example: {
          title: "波动率加权历史模拟法回报率调整",
          given: "30 天前某资产实际日回报率为 \\(1.5\\%\\)，当时日波动率预测为 \\(1.0\\%\\)，今日（当前）日波动率预测为 \\(1.4\\%\\)。",
          solution: "代入公式 \\(r^* = r_t \\times (\\sigma_T / \\sigma_t) = 1.5\\% \\times (1.4\\% / 1.0\\%) = 2.1\\%\\)。因为当前市场比 30 天前更动荡，历史回报幅度被相应放大。"
        },
        figures: [
          {
            id: "gen_2_weighted_hs",
            figNum: "补充图 2.1",
            titleZh: "时间衰减权重曲线与波动率缩放对比图",
            captionZh: "左图对比传统等权与不同衰减因子 \\(\\lambda\\) 的权重分布；右图演示当前波动率高于或低于历史时期时回报幅度的放大与缩小。",
            kind: "generated"
          }
        ]
      },
      {
        num: "2.3",
        titleZh: "非参数估计方法的优势与局限性",
        titleEn: "Advantages & Disadvantages of Nonparametric Methods",
        summary: "**主要优势**：\n- 直观且计算简便（通常在电子表格即可实现）。\n- **不受参数分布假设违背的干扰**，能够自然容纳偏度（skewness）与肥尾（fat tails）。\n- 避免构建高维方差-协方差矩阵，规避“维数诅咒（curse of dimensionality）”。\n- 数据通常唾手可得，无需复杂的财务报表调整。\n- 易于扩展，可叠加时间加权、波动率加权或参数附加项升级为半参数模型。\n\n**主要局限**：\n- **高度依赖历史数据**（这是缺点而非优点！）。\n- 波动率高企的历史窗口导致 VaR/ES **高估**；异常平静的历史窗口导致 VaR/ES **低估**。\n- 难以识别数据中的**结构性断点或机制转换（regime changes）**。\n- 若样本期内未出现某种合理的大额冲击事件，方法无法将其纳入风险预测。\n- 传统 HS 难以预测显著大于历史最大亏损的损失（波动率加权与 FHS 在一定程度上可缓解）。\n- 对新上市金融工具或新兴市场可能缺乏足够历史样本。",
        keyPoints: [
          "考试高频陷阱：“**使用历史数据（use of historical data）**”通常被列为非参数方法的**缺点**（受限于过去窗口），而不是优点。",
          "“**维数诅咒 / 协方差矩阵困难**”是**参数法**的痛点，恰恰是非参数法能够规避的优势。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "时间加权历史模拟法（BRW）权重公式",
        latex: "w(i) = \\frac{\\lambda^{i-1}(1 - \\lambda)}{1 - \\lambda^n}, \\qquad 0 \\le \\lambda \\le 1",
        meaning: "\\(i\\) 为距今天数（\\(i=1\\) 为昨日），\\(n\\) 为总观测窗口长度，\\(\\lambda\\) 为衰减因子。分母幂次必须是总样本量 \\(n\\)。"
      },
      {
        name: "波动率加权历史模拟法（Hull-White）",
        latex: "r_{t,i}^* = \\left(\\frac{\\sigma_{T,i}}{\\sigma_{t,i}}\\right) r_{t,i}",
        meaning: "\\(r_{t,i}\\) 为第 \\(t\\) 天资产 \\(i\\) 的实际回报，\\(\\sigma_{t,i}\\) 为第 \\(t\\) 天预测波动率，\\(\\sigma_{T,i}\\) 为当前（第 \\(T\\) 天）波动率预测。"
      },
      {
        name: "两资产方差-协方差矩阵",
        latex: "\\Sigma = \\begin{pmatrix} \\sigma_{i,i} & \\sigma_{i,j} \\\\ \\sigma_{j,i} & \\sigma_{j,j} \\end{pmatrix} = \\begin{pmatrix} \\text{Variance}(X_i) & \\text{Cov}(X_i, X_j) \\\\ \\text{Cov}(X_j, X_i) & \\text{Variance}(X_j) \\end{pmatrix}",
        meaning: "对角线元素为各资产自身方差（波动率平方），非对角线元素为资产对之间的协方差（相关性）。"
      }
    ],
    misconceptions: [
      {
        myth: "时间加权历史模拟法中第 \\(i\\) 天权重公式为 \\(w(i) = \\lambda^{i-1}(1-\\lambda)/(1-\\lambda^i)\\)。",
        reality: "错误！分母必须对全部 \\(n\\) 天求和归一化，故分母指数应为总样本量 \\(n\\)，即 \\(1 - \\lambda^n\\)，而不是 \\(1 - \\lambda^i\\)。"
      },
      {
        myth: "波动率加权历史模拟法调整的是当期回报率，且后续 VaR 计算步骤变得复杂。",
        reality: "错误！该方法调整的是**历史回报率**（乘以当前波动率/历史当期波动率），调整完后的 VaR 计算步骤与传统历史模拟**完全相同**。"
      },
      {
        myth: "自举历史模拟法中，最佳 ES 估计是 1,000 个重抽样样本 ES 的中位数。",
        reality: "错误！应取所有重抽样样本 ES（或 VaR）估计值的**算术平均值（average）**。"
      }
    ],
    terms: [
      { zh: "自举法", en: "Bootstrapping", def: "从原样本中进行有放回重复抽样，并对每次重抽样计算的 VaR/ES 取平均以提高精度。" },
      { zh: "代理密度函数", en: "Surrogate Density Function", def: "连接直方图相邻柱体顶部中点得到的连续平滑分布，支持任意连续置信水平的 VaR 计算。" },
      { zh: "幽灵效应", en: "Ghost Effects", def: "传统等权历史模拟中，早期极端损失在滚动窗口内持续影响 VaR，直到刚好移出窗口时突然跳变的失真现象。" },
      { zh: "时间加权历史模拟法", en: "Age-Weighted HS (Hybrid Approach)", def: "按指数衰减因子 \\(\\lambda\\) 对近期观测赋予更高权重、对远期观测赋予更低权重。" },
      { zh: "波动率加权历史模拟法", en: "Volatility-Weighted HS", def: "按当前波动率与历史当期波动率之比缩放历史回报率，再执行常规历史模拟。" },
      { zh: "滤波历史模拟法", en: "Filtered Historical Simulation (FHS)", def: "结合 GARCH 条件波动率模型与标准化残差自举抽样的半参数方法，可捕获波动率聚集与非对称性。" }
    ]
  },

  // ==================== READING 3 ====================
  {
    id: 3,
    part: 1,
    partName: "风险度量、非参与极值理论",
    titleZh: "R3 参数方法（二）：极值理论",
    titleEn: "Parametric Approaches (II): Extreme Value",
    los: [
      { id: "LO 3.a", textZh: "解释极端事件在风险管理中的重要性与建模挑战。", textEn: "Explain the importance and challenges of extreme values in risk management." },
      { id: "LO 3.b", textZh: "描述极值理论（EVT）及广义极值分布（GEV）在风险管理中的应用。", textEn: "Describe extreme value theory (EVT) and its use in risk management." },
      { id: "LO 3.c", textZh: "描述超过阈值法（POT）的原理与条件超额损失分布。", textEn: "Describe the peaks-over-threshold (POT) approach." },
      { id: "LO 3.d", textZh: "对比 GEV 与 POT 两种极值风险建模方法的异同。", textEn: "Compare and contrast the generalized extreme value (GEV) and POT approaches to estimating extreme risks." },
      { id: "LO 3.e", textZh: "探讨广义帕累托分布（GPD）在 POT 方法中的应用并计算 VaR 与 ES。", textEn: "Discuss the application of the generalized Pareto (GP) distribution in the POT approach." },
      { id: "LO 3.f", textZh: "解释多变量极值理论（multivariate EVT）与尾相依性（tail dependence）。", textEn: "Explain the multivariate EVT for risk management." }
    ],
    bigIdea: "传统统计依赖中心极限定理描述“常态均值”，但在市场崩盘、主权违约等低频高损（catastrophic）事件面前严重失效。**极值理论（EVT）**专门聚焦分布尾部：既可以通过 **Fisher-Tippett 定理**将样本极大/极小值收束到三参数的 **GEV 分布**，也可以通过 **GPBdH 定理**将高阈值以上的超额损失收束到两参数的 **GPD（POT 方法）**，并推导出闭式 VaR 与 ES 公式。",
    mindMapNodes: [
      { title: "极值建模的挑战", items: ["罕见事件样本量极少", "许多潜在极端损失尚未发生", "传统基于集中趋势的分布误配尾部", "类比水坝设计须预测超历史最高水位"] },
      { title: "GEV 理论（三参数）", items: ["Fisher-Tippett 定理：极值收敛至 GEV", "参数：位置 \\(\\mu\\)、规模 \\(\\sigma\\)、形状/尾指数 \\(\\xi\\)", "\\(\\xi > 0\\) Fréchet（肥尾，金融重点）", "\\(\\xi = 0\\) Gumbel（轻尾）；\\(\\xi < 0\\) Weibull（短尾）"] },
      { title: "POT 与 GPD（两参数）", items: ["GPBdH 定理：超阈值损失收敛至 GPD", "参数：规模 \\(\\beta > 0\\)、尾指数 \\(\\xi\\)（共享）", "阈值 \\(u\\) 权衡：高则适用性强、样本 \\(N_u\\) 少", "闭式求解高置信度 POT VaR 与 ES"] },
      { title: "参数估计与多维 EVT", items: ["估计法：MLE、回归法、半参数 Hill 估计量", "多维 EVT 核心：尾相依性（tail dependence）", "协方差矩阵/椭圆分布失效，需用 EV Copula", "维数增加导致联合极端样本急剧稀缺"] }
    ],
    causalChain: [
      { step: "中心极限定理失效", detail: "极端金融危机频率极低但杀伤力巨大，常规正态分布拟合中心却严重低估尾部。" },
      { step: "单变量极值收敛定理", detail: "块极大值收束至三参数 GEV；超阈值损失收束至两参数 GPD，两者共享尾指数 \\(\\xi\\)。" },
      { step: "量化尾部 VaR 与 ES", detail: "选定合理阈值 \\(u\\) 并估计 \\(\\beta, \\xi\\)，代入闭式公式计算尾部 VaR 与条件平均损失 ES。" },
      { step: "拓展至多维联合极端", detail: "引入 EV Copula 刻画资产同时崩盘的尾相依性，并警惕高维联合极端样本稀缺难题。" }
    ],
    sections: [
      {
        num: "3.1",
        titleZh: "极端事件的挑战与广义极值分布（GEV）",
        titleEn: "Extreme Values & Generalized Extreme Value (GEV)",
        summary: "极端事件罕见却极具破坏力（如市场崩盘、大型机构倒闭、政治或自然灾难）。建模核心困难在于**观测值稀少**且存在**尚未发生的更大极端值**。**极值理论（EVT）**不同于以中心极限定理为核心的“集中趋势”统计，而是专门刻画尾部极值规律。\n\n根据 **Fisher-Tippett 定理**，当样本量 \\(n\\) 足够大时，极值 \\(M_n\\) 的分布收敛于**广义极值（GEV）分布**，包含三个参数：位置参数 \\(\\mu\\)、规模参数 \\(\\sigma\\)（它们与均值、方差有关但并不等同）以及决定尾部厚度的形状参数/尾部指数 **\\(\\xi\\)**。GEV 包含三大特例：\n1. **\\(\\xi > 0\\)（Fréchet 分布）**：**肥尾（heavy-tailed）**，如 \\(t\\) 分布、帕累托分布，是金融风控的核心关注情形。\n2. **\\(\\xi = 0\\)（Gumbel 分布）**：**轻尾（light-tailed）**，如正态、对数正态分布。\n3. **\\(\\xi < 0\\)（Weibull 分布）**：比正态分布更瘦的**短尾**（存在有限上界），金融模型中罕见。\n\n选择 \\(\\xi > 0\\) 还是 \\(\\xi = 0\\) 的三种思路：确信母分布（如 \\(t\\) 分布选 \\(\\xi>0\\)）；统计检验无法拒绝 \\(\\xi=0\\) 则取 0；保守风控为避免模型风险直接设 \\(\\xi > 0\\)。估计 GEV 参数的三种方法为：**最大似然估计（MLE）**（最精确但似然函数复杂）、**回归法**（将有序极端样本做最小二乘，更简单）以及**半参数法**（最流行的是 **Hill 估计量**，核心难题在于选择纳入尾部的观测值数量）。",
        keyPoints: [
          "误将肥尾（\\(\\xi > 0\\)）判定为轻尾（\\(\\xi = 0\\)）会**低估** VaR 和 ES（反之保守假设 \\(\\xi > 0\\) 可避免低估风险）。",
          "应用极值理论**不要求**底层损失分布必须是正态或对数正态分布；它适用于各种未知母分布。",
          "GEV 参数估计法辨析：回归法对有序损失样本求最小二乘；Hill 估计量属于半参数法，核心难点在于确定尾部观测点个数。"
        ],
        figures: [
          {
            id: "gen_3_evt_gev_pot",
            figNum: "补充图 3.1",
            titleZh: "GEV 三类尾部形态与 POT 阈值权衡曲线",
            captionZh: "左图展示 Fréchet（肥尾）、Gumbel（轻尾）、Weibull（短尾）的密度形态差异；右图刻画阈值 u 升高时模型偏差下降而估计方差上升的权衡。",
            kind: "generated"
          }
        ]
      },
      {
        num: "3.2",
        titleZh: "超过阈值法（POT）、广义帕累托分布（GPD）与 VaR/ES",
        titleEn: "Peaks-Over-Threshold (POT) & GPD VaR / ES",
        summary: "**超过阈值法（POT）**研究损失超过某个高阈值 \\(u\\) 后的**条件超额损失分布** \\(F_u(x) = P(X - u \\le x \\mid X > u)\\)。根据 **Gnedenko-Pickands-Balkema-deHaan（GPBdH）定理**，随着阈值 \\(u\\) 足够高，\\(F_u(x)\\) 收敛于**广义帕累托分布（GPD）**，仅需估计两个参数：正规模参数 \\(\\beta > 0\\) 与形状/尾部指数 \\(\\xi\\)（与 GEV 共享同一 \\(\\xi\\)）。\n\n**阈值 \\(u\\) 的选择存在关键权衡（主观性是 POT 的弱点）**：\\(u\\) 设得**越高**，GPBdH 理论收敛的**适用性越强（偏差越小）**，但超过阈值的样本数 \\(N_u\\) **越少**导致参数估计方差增大；反之 \\(u\\) 过低虽样本多，但可能不满足收敛条件。与 GEV 相比，POT 通常需要估计的**参数更少（2 个 vs 3 个）**、数据利用率更高，但引入了阈值选择的不确定性。\n\n基于 GPD 参数估计值，可以直接计算高置信水平下的 **POT VaR** 与 **POT ES**（见下方公式卡片）。",
        keyPoints: [
          "POT 参数个数（2 个：\\(\\beta, \\xi\\)）少于 GEV（3 个：\\(\\mu, \\sigma, \\xi\\)），且两者**共享一个参数**（尾指数 \\(\\xi\\)）。",
          "在 POT 中，提高阈值 \\(u\\) -> 模型适用性提高，但可用于建模的超额观测数量 \\(N_u\\) 下降。",
          "必记 POT ES 与 VaR 关系式：\\(\\text{ES} = \\frac{\\text{VaR}}{1 - \\xi} + \\frac{\\beta - \\xi u}{1 - \\xi}\\)；计算时注意 \\(u\\)、VaR、ES 保持统一单位（全为百分比数字或全为小数）。"
        ],
        example: {
          title: "POT 方法计算 1% 显著性水平（99% CL）VaR 与 ES（原书 Example）",
          given: "\\(\\beta = 0.75\\)，\\(\\xi = 0.25\\)，阈值 \\(u = 1\\%\\)，超阈值比例 \\(N_u / n = 5\\% = 0.05\\)。",
          solution: "1. **VaR**：\\(\\text{VaR} = 1 + \\frac{0.75}{0.25} \\left\\{ \\left[ \\frac{1}{0.05}(1 - 0.99) \\right]^{-0.25} - 1 \\right\\} = 1 + 3 \\times (0.2^{-0.25} - 1) = 1 + 3 \\times 0.49535 = 2.486\\%\\)。\n2. **ES**：\\(\\text{ES} = \\frac{2.486}{1 - 0.25} + \\frac{0.75 - 0.25 \\times 1}{1 - 0.25} = 3.3147 + 0.6667 = 3.981\\%\\)。"
        },
        figures: []
      },
      {
        num: "3.3",
        titleZh: "多变量极值理论（Multivariate EVT）",
        titleEn: "Multivariate Extreme Value Theory",
        summary: "金融危机中多个资产或市场往往同时出现极端下跌（例如油田遇袭冲击油企与整体金融市场）。**多变量 EVT** 将单变量框架拓展至多维随机变量，核心聚焦于**尾相依性（tail dependence）**。在极端尾部，椭圆分布假设和线性协方差矩阵用处有限，必须引入**极值连接函数（EV Copula）**刻画多维极值的联合分布。\n\n然而维度增加会带来严峻的**数据稀缺困境**：若两个独立变量的单变量极端事件发生概率均为 1/100，则两者同时发生极端事件的联合概率仅为 \\(1/(100 \\times 100) = 1/10{,}000\\)；三维独立变量则锐减至 \\(1/1{,}000{,}000\\)。这导致联合极端观测样本急剧减少，同时待估参数激增。",
        keyPoints: [
          "增加多元分布中独立变量的数量会**急剧减少**联合极端观测值（而非增加），使建模难度陡升。",
          "多变量 EVT 不能依赖普通相关系数/协方差矩阵，而应采用 **EV Copula**。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "广义极值分布（GEV）CDF",
        latex: "F(X \\mid \\xi, \\mu, \\sigma) = \\begin{cases} \\exp\\left[-\\left(1 + \\xi \\frac{x - \\mu}{\\sigma}\\right)^{-1/\\xi}\\right], & \\xi \\neq 0 \\\\ \\exp\\left[-\\exp\\left(-\\frac{x - \\mu}{\\sigma}\\right)\\right], & \\xi = 0 \\end{cases}",
        meaning: "需满足 \\(1 + \\xi (x - \\mu)/\\sigma > 0\\)。注：教材排版在 \\(\\xi=0\\) 处漏了内层负号，标准 Gumbel CDF 为 \\(\\exp[-\\exp(-(x-\\mu)/\\sigma)]\\)。"
      },
      {
        name: "超阈值条件超额损失分布",
        latex: "F_u(x) = P\\{X - u \\le x \\mid X > u\\} = \\frac{F(x + u) - F(u)}{1 - F(u)}",
        meaning: "在损失突破阈值 \\(u\\) 的条件下，超额损失不超过 \\(x\\) 的概率；当 \\(u\\) 足够大时收敛至 GPD。"
      },
      {
        name: "广义帕累托分布（GPD）CDF",
        latex: "G_{\\xi, \\beta}(x) = \\begin{cases} 1 - \\left(1 + \\frac{\\xi x}{\\beta}\\right)^{-1/\\xi}, & \\xi \\neq 0 \\\\ 1 - \\exp\\left(-\\frac{x}{\\beta}\\right), & \\xi = 0 \\end{cases}",
        meaning: "\\(\\beta > 0\\) 为规模参数，\\(\\xi\\) 为形状/尾部指数。当 \\(\\xi \\ge 0\\) 时 \\(x \\ge 0\\)；当 \\(\\xi < 0\\) 时 \\(0 \\le x \\le -\\beta/\\xi\\)。"
      },
      {
        name: "POT 法 VaR 与预期亏空（ES）",
        latex: "\\text{VaR} = u + \\frac{\\beta}{\\xi}\\left\\{\\left[\\frac{n}{N_u}(1 - \\text{CL})\\right]^{-\\xi} - 1\\right\\}, \\qquad \\text{ES} = \\frac{\\text{VaR}}{1 - \\xi} + \\frac{\\beta - \\xi u}{1 - \\xi}",
        meaning: "\\(n\\) 为总样本量，\\(N_u\\) 为超过阈值 \\(u\\) 的观测数，\\(\\text{CL}\\) 为置信水平。注意 \\(u\\) 与 \\(\\beta\\) 须使用同量纲数值。"
      }
    ],
    misconceptions: [
      {
        myth: "GEV 分布所需的估计参数比 POT 少，且两者完全没有共享参数。",
        reality: "相反！GEV 需要估计 3 个参数（\\(\\mu, \\sigma, \\xi\\)），POT（GPD）只需 2 个参数（\\(\\beta, \\xi\\)），且两者**共享形状/尾部指数 \\(\\xi\\)**。"
      },
      {
        myth: "POT 方法中阈值 \\(u\\) 选得越高越好，因为这样极端样本最具代表性。",
        reality: "\\(u\\) 越高确实越符合 GPD 渐近收敛假设（适用性提升），但同时超额观测数 \\(N_u\\) 会骤减，导致参数估计误差大幅放大，必须做偏差-方差权衡。"
      },
      {
        myth: "在 POT 的 GPD 模型中，规模参数 \\(\\beta\\) 可以取正数也可以取负数。",
        reality: "错误！规模参数 \\(\\beta\\) 必须**严格为正数（\\(\\beta > 0\\)）**；可正可负可为零的是形状参数（尾指数）\\(\\xi\\)。"
      }
    ],
    terms: [
      { zh: "极值理论", en: "Extreme Value Theory (EVT)", def: "专门研究概率分布极端尾部行为（低频高损事件）的应用统计分支。" },
      { zh: "广义极值分布", en: "Generalized Extreme Value (GEV)", def: "大样本极大值或极小值的极限分布，涵盖 Fréchet、Gumbel 和 Weibull 三种特例。" },
      { zh: "超过阈值法", en: "Peaks-Over-Threshold (POT)", def: "对超过预设高阈值 \\(u\\) 的超额损失分布进行建模的 EVT 方法，参数少于 GEV。" },
      { zh: "广义帕累托分布", en: "Generalized Pareto Distribution (GPD)", def: "随阈值 \\(u\\) 增大时超额损失条件分布的极限分布，含 \\(\\beta > 0\\) 和 \\(\\xi\\) 两个参数。" },
      { zh: "尾部指数", en: "Tail Index / Shape Parameter (xi)", def: "衡量分布尾部厚度的关键参数：大于 0 为肥尾（Fréchet），等于 0 为轻尾（Gumbel），小于 0 为短尾（Weibull）。" },
      { zh: "Hill 估计量", en: "Hill Estimator", def: "最常用的半参数尾部指数估计方法，其最大难点是确定尾部包含的观测值数量。" }
    ]
  }
);
