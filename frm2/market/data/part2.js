window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 4 ====================
  {
    id: 4,
    part: 2,
    partName: "回测、映射与模型验证",
    titleZh: "R4 VaR 回测",
    titleEn: "Backtesting VaR",
    los: [
      { id: "LO 4.a", textZh: "描述回测（backtesting）与例外值（exceptions），并解释回测 VaR 模型的重要性。", textEn: "Describe backtesting and exceptions and explain the importance of backtesting VaR models." },
      { id: "LO 4.b", textZh: "解释回测 VaR 模型时面临的重大实践困难。", textEn: "Explain the significant difficulties in backtesting a VaR model." },
      { id: "LO 4.c", textZh: "利用例外值或失败率（failure rates），通过模型验证检验评估 VaR 模型准确性。", textEn: "Evaluate the accuracy of a VaR model based on exceptions or failure rates by using a model verification test." },
      { id: "LO 4.d", textZh: "识别并描述回测过程中的一类错误（Type I error）与二类错误（Type II error）。", textEn: "Identify and describe Type I and Type II errors in the context of a backtesting process." },
      { id: "LO 4.e", textZh: "解释在回测框架中纳入条件覆盖（conditional coverage）检验的必要性。", textEn: "Explain the need to consider conditional coverage in the backtesting framework." },
      { id: "LO 4.f", textZh: "描述巴塞尔委员会（Basel Committee）的 VaR 回测规则及红黄绿惩罚区。", textEn: "Describe the Basel rules for backtesting." }
    ],
    bigIdea: "VaR 模型建好后必须接受现实损益的检验。**回测（Backtesting）**就是把模型预测的损失阈值与实际发生的损益对比，统计“超限/例外（exceptions）”次数是否与置信水平相符。它既要通过 **Kupiec \\(LR_{uc}\\)** 检查总次数（无条件覆盖），也要通过 **Christoffersen \\(LR_{cc}\\)** 检查是否扎堆聚集（独立性/条件覆盖），并在**一类错误**（错杀好模型）与**二类错误**（放过坏模型）之间权衡。巴塞尔协议则以 250 日 99% VaR 划定绿/黄/红三区实施资本乘数惩罚。",
    mindMapNodes: [
      { title: "回测核心与实践难点", items: ["例外值：实际亏损突破 VaR 的天数", "静态假设 vs 动态调仓/日间交易", "实际回报 vs 假想回报 vs 净化回报", "缩短至日度持有期可缓解日间干扰"] },
      { title: "失败率与正态近似检验", items: ["失败率 \\(= N/T\\)，期望例外数 \\(= pT\\)", "计算检验统计量 \\(z = (x - pT)/\\sqrt{p(1-p)T}\\)", "回测置信水平与 VaR 置信水平相互独立", "置信水平越高，例外过少越难检验"] },
      { title: "一/二类错误与覆盖检验", items: ["一类错误：拒绝准确模型（\\(\\alpha\\)）", "二类错误：接受不准确模型（\\(\\beta\\)）", "Kupiec \\(LR_{uc} > 3.84\\) 拒绝无条件覆盖", "Christoffersen \\(LR_{cc} = LR_{uc} + LR_{ind} > 5.99\\)"] },
      { title: "巴塞尔红黄绿惩罚区", items: ["250 日 99% VaR，期望例外 2.5 次", "绿区 0-4（\\(k=3.00\\)）；黄区 5-9（3.40-3.85）", "红区 \\(\\ge 10\\)（\\(k=4.00\\) 自动惩罚）", "四类原因：完整性/准确性/日间交易/坏运气"] }
    ],
    causalChain: [
      { step: "构建对比基准回报", detail: "同时追踪假想回报（冻结期初头寸）与净化回报（扣除日间非盯市损益），剔除杂音。" },
      { step: "统计例外频率（无条件）", detail: "比较实际例外数 \\(N\\) 与理论期望 \\(pT\\)，利用正态近似 \\(z\\) 值或 Kupiec \\(LR_{uc}\\) 判定是否无偏。" },
      { step: "检验时间聚集（条件）", detail: "引入 \\(LR_{ind}\\) 检查例外是否连续扎堆，合并得到 \\(LR_{cc}\\) 评估条件覆盖。" },
      { step: "落实监管资本惩罚", detail: "依据巴塞尔红黄绿区及四类例外归因决定是否上调市场风险资本乘数 \\(k\\)。" }
    ],
    sections: [
      {
        num: "4.1",
        titleZh: "回测定义、实践难点与三类回报口径",
        titleEn: "Backtesting Basics & Practical Difficulties",
        summary: "**回测（Backtesting）**是将 VaR 模型预测的损失阈值与实际发生的损益结果进行系统对比，是模型验证（model validation）的核心手段。实际损失突破 VaR 阈值的次数称为**例外值（exceptions）**或**超限值（exceedances）**。若 VaR 模型完全准确，例外值频率应接近 \\(p = 1 - c\\)（例如 95% VaR 约 5% 时间超限）。若例外过多，说明模型**低估**风险（分配给交易部门的资本不足）；若例外过少，说明模型**高估**风险（资本配置过于保守、效率低下）。\n\n回测面临两大现实难点：\n1. **静态组合假设 vs 动态现实**：VaR 模型假设组合持有期内固定不变，但真实组合受日间交易、手续费、佣金、利息收入与买卖价差影响。采用较短的**日度持有期（daily holding period）**可以最大程度缓解这些干扰。同时，风险管理者应同时回测**假想回报（hypothetical return，冻结期初头寸）**与**净化回报（cleaned return，实际回报扣除日间非盯市损益如手续费与资金成本）**；若假想回报未通过回测，必须调整 VaR 建模方法。\n2. **有限样本代表性**：在有限样本窗口内，即便模型完全准确，例外值也不会恰好等于期望值，因此必须建立统计区间判定何时拒绝模型。",
        keyPoints: [
          "必记回报搭配：回测中最应使用的是**假想回报（hypothetical return）**与**净化回报（cleaned return）**。",
          "缓解日间变动和损益因子干扰最有效的办法是采用**日度持有期回报率**（而不是缩短样本期或提高置信水平）。",
          "持有期选择的两大理论依据：（1）平仓或对冲组合所需时间；（2）组合因非风险活动（交易）而保持不变的周期。在此意义上，持有期比置信水平更重要。"
        ],
        figures: []
      },
      {
        num: "4.2",
        titleZh: "失败率正态近似检验与一类、二类错误",
        titleEn: "Failure Rates, z-Test & Type I / Type II Errors",
        summary: "在 \\(T\\) 个交易日内若出现 \\(N\\)（或 \\(x\\)）次例外，**失败率（failure rate）**定义为 \\(N/T\\)。检验模型是否无偏校准，可利用正态分布近似二项分布计算 \\(z\\) 统计量，并与回测所选**双尾检验**临界值对比（例如 95% 检验置信水平对应 1.96，90% 对应 1.645/1.65）。需特别注意：**回测假设检验的置信水平与 VaR 本身的置信水平相互独立、毫无关联！**\n\n任何有限样本检验都面临两类错误之间的权衡：\n- **一类错误（Type I error）**：**拒绝一个实际上准确的模型**（误杀好模型）。巴塞尔规定 250 日 99% VaR 出现 5 次或以上例外即进入黄区惩罚，准确模型发生此情况的概率为 **10.8%**。\n- **二类错误（Type II error）**：**未能拒绝一个实际上不准确的模型**（放过坏模型）。若银行偷偷按 97% 置信水平计算 VaR（而非要求的 99%），其在 250 日内出现少于 5 次例外的概率仍有 **12.8%**，监管者将因此未能识别其低估风险（用 99% 比 97% 所需资本高约 **1.24 倍**，银行存在强烈动机犯二类错误）。\n\n**高置信水平回测困境**：VaR 置信水平越高（如 99% vs 95%），例外值期望数量越少（250 日仅 2.5 次 vs 12.6 次），难以提供足够统计信息，区分“准确模型”与“不准确模型”的可靠性**更低**。若降至 95% VaR（年期望约 13 次，超 17 次触发惩罚），一类错误仍约 12.5%（接近 10.8%），但二类错误大幅降至 **7.4%**（对比 12.8%）。增大样本容量 \\(T\\) 也可在显著性水平不变时降低二类错误，提高检验效力（power）。",
        keyPoints: [
          "一类错误（拒真）与二类错误（存伪）互为消长；提高测试临界值（允许更多例外）会**降低一类错误**，但同时**增大二类错误**。",
          "样本量 \\(T\\) 增加且显著性水平保持不变时，二类错误概率**降低**。",
          "相比 95% VaR，99% VaR 的例外值太少，导致检验结论可靠性**更低**。"
        ],
        example: {
          title: "252 日 95% VaR 失败率 z 检验（原书 Example）",
          given: "过去 \\(T = 252\\) 天内，95% VaR（\\(p = 0.05\\)）出现 \\(x = 22\\) 次例外。回测置信水平为 95%（双尾临界值 1.96）。",
          solution: "计算 \\(z = \\frac{22 - 0.05 \\times 252}{\\sqrt{0.05 \\times 0.95 \\times 252}} = \\frac{22 - 12.6}{\\sqrt{11.97}} = \\frac{9.4}{3.4598} = 2.72\\)。因 \\(2.72 > 1.96\\)，拒绝原假设，认为该 VaR 模型校准有偏、例外过多。"
        },
        figures: [
          {
            id: "fig_4_1",
            figNum: "Figure 4.1",
            titleZh: "一类错误示意（准确模型下的例外分布）",
            captionZh: "当 99% VaR 模型正确时（250 日期望 2.5 次），出现 5 次及以上例外的概率达 10.8%，触发误拒正确模型的一类错误。",
            kind: "original"
          },
          {
            id: "fig_4_2",
            figNum: "Figure 4.2",
            titleZh: "二类错误示意（错误模型下的例外分布）",
            captionZh: "当模型实际仅为 97% 置信度却伪装成 99% 时，出现少于 5 次例外的概率仍有 12.8%，监管者会漏判并接受坏模型。",
            kind: "original"
          }
        ]
      },
      {
        num: "4.3",
        titleZh: "Kupiec 无条件覆盖与 Christoffersen 条件覆盖",
        titleEn: "Unconditional & Conditional Coverage Tests",
        summary: "**Kupiec（1995）无条件覆盖检验（Unconditional Coverage）**构造对数似然比统计量 \\(LR_{uc}\\)，仅考察**总例外次数**是否匹配理论概率 \\(p\\)，**不关心例外发生的时点或是否聚集**。大样本下 \\(LR_{uc}\\) 服从自由度为 1 的卡方分布，在 95% 检验置信水平下临界值为 **3.84**（恰好等于 \\(1.96^2\\)）；若 \\(LR_{uc} > 3.84\\)，则拒绝“模型正确”的原假设。\n\n从 Figure 4.3 可见，样本量 \\(T\\) 越大，可接受的失败率区间越窄（更容易拒绝错误模型）；VaR 置信水平越高（如 99%），可接受上限越紧、低端无法识别是否过度保守。例如 \\(T = 252\\)、95% VaR 时不拒绝区间为 \\(6 < N < 20\\)（期望 12.6 次）：\\(N \\le 6\\) 提示过于保守，\\(N \\ge 20\\) 提示低估尾部风险。\n\n**Christoffersen（1998）条件覆盖检验（Conditional Coverage）**弥补了无条件检验忽略**聚集性（bunching/clustering）**的缺陷。例外扎堆可能意味着市场波动率或相关性已发生变化，或交易头寸发生改变。他在 \\(LR_{uc}\\) 基础上加入检验序列独立性的 \\(LR_{ind}\\)（自由度 1，95% 临界值 3.84），合成 \\(LR_{cc} = LR_{uc} + LR_{ind}\\)（服从自由度为 2 的卡方分布，95% 临界值为 **5.99**）。若 \\(LR_{cc} > 5.99\\) 或单独 \\(LR_{ind} > 3.84\\)，说明例外存在序列相关，模型必须纳入时变风险特征。",
        keyPoints: [
          "牢记三大卡方临界值（均在 95% 检验置信水平下）：\\(LR_{uc} > 3.84\\)（df=1）、\\(LR_{ind} > 3.84\\)（df=1）、\\(LR_{cc} > 5.99\\)（df=2）。",
          "考试常见判断：\\(T=252, c=95\\%\\) 时 \\(N=12\\) 算出 \\(LR_{uc} = 0.03 < 3.84\\)，不拒绝原假设；\\(N=7\\) 时 \\(LR_{uc} = 3.10 < 3.84\\)，仍不拒绝。"
        ],
        figures: [
          {
            id: "fig_4_3",
            figNum: "Figure 4.3",
            titleZh: "不同置信水平与样本量下的 Kupiec 不拒绝区间",
            captionZh: "展示 T=252 与 T=1,000 下各置信水平对应的可接受例外数 N 范围：样本量越大，失败率相对区间越窄，检验分辨力越强。",
            kind: "original"
          },
          {
            id: "fig_4_4",
            figNum: "Figure 4.4",
            titleZh: "T=252 时不同例外数对应的 LR_uc 数值表",
            captionZh: "加粗数字代表 LR_uc > 3.84（拒绝原假设）；例如 95% VaR 下 7 到 19 次例外均不拒绝。",
            kind: "original"
          }
        ]
      },
      {
        num: "4.4",
        titleZh: "巴塞尔委员会回测规则与四类例外归因",
        titleEn: "Basel Committee Penalty Zones & Exception Causes",
        summary: "为防止银行蓄意犯二类错误低估资本，**巴塞尔委员会**要求银行以 **99% 置信水平、过去 250 个交易日（1 年）**的数据对内部 VaR 模型回测（期望例外 2.5 次），并设立**红黄绿惩罚区（Basel Penalty Zones）**调整资本乘数 \\(k\\)（常态 \\(k=3\\)，最高升至 \\(4\\)）：\n- **绿区（Green）**：0 至 4 次例外，\\(k = 3.00\\)（无需惩罚）。\n- **黄区（Yellow）**：5 至 9 次例外，\\(k\\) 递增为 3.40、3.50、3.65、3.75、3.85（由监管当局酌情裁定）。\n- **红区（Red）**：10 次及以上例外，\\(k = 4.00\\)（**自动强制惩罚**）。\n\n针对黄区（5-9 次），监管机构依据以下**四类原因**决定是否施加惩罚：\n1. **模型基本完整性缺失**（如错误数据或编程 bug）-> **应当惩罚**。\n2. **模型准确性亟待改进**（如未能准确刻画风险结构，例如误用中位数久期度量债券组合利率风险）-> **应当惩罚**。\n3. **日间交易活动**（静态 VaR 无法反映日内频繁交易）-> **考虑惩罚**。\n4. **坏运气（Bad Luck）**（突发利率/汇率剧烈波动、新兴市场危机、政治事件或自然灾害等）-> 无明确惩罚指引（可酌情豁免）。",
        keyPoints: [
          "必记黄区对应乘数阶梯：5->3.40, 6->3.50, 7->3.65, 8->3.75, 9->3.85, >=10->4.00。",
          "“样本量过小”**不属于**巴塞尔四类例外归因之一。",
          "最可能导致监管惩罚的例外成因是**模型基本完整性缺陷或模型准确性不足**（如错误简化风险度量）。"
        ],
        figures: [
          {
            id: "fig_4_5",
            figNum: "Figure 4.5",
            titleZh: "巴塞尔回测惩罚区与资本乘数 k 阶梯表",
            captionZh: "250 个交易日内 1 天期 99% VaR 例外数超过 4 次进入黄区（酌情惩罚），达到 10 次进入红区（自动将乘数拉满至 4.00）。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "失败率与正态近似 z 检验统计量",
        latex: "\\text{Failure Rate} = \\frac{N}{T}, \\qquad z = \\frac{x - pT}{\\sqrt{p(1-p)T}}",
        meaning: "\\(x\\)（或 \\(N\\)）为实际例外次数，\\(T\\) 为交易日样本量，\\(p = 1 - c\\) 为理论超限概率。"
      },
      {
        name: "Kupiec（1995）无条件覆盖对数似然比",
        latex: "LR_{uc} = -2\\ln\\left[(1-p)^{T-N} p^N\\right] + 2\\ln\\left\\{\\left[1 - \\frac{N}{T}\\right]^{T-N}\\left(\\frac{N}{T}\\right)^N\\right\\} \\sim \\chi^2_1",
        meaning: "95% 置信水平下临界值为 3.84；若 \\(LR_{uc} > 3.84\\) 则拒绝原假设。"
      },
      {
        name: "Christoffersen（1998）条件覆盖检验",
        latex: "LR_{cc} = LR_{uc} + LR_{ind} \\sim \\chi^2_2",
        meaning: "联合检验覆盖频率与序列独立性；95% 置信水平下 \\(LR_{cc} > 5.99\\) 拒绝模型，\\(LR_{ind} > 3.84\\) 单独拒绝独立性。"
      }
    ],
    misconceptions: [
      {
        myth: "低置信水平（如 95%）的 VaR 模型比高置信水平（99%）更难回测，因为例外值个数不足。",
        reality: "恰好相反！是**高置信水平（如 99%）**例外值太少难以提供有意义的统计信息；95% VaR 例外更多，检验力更高。"
      },
      {
        myth: "只要在回测中发现实际例外数超过 VaR 模型预期，监管机构就会对银行处以经济罚款。",
        reality: "只有 250 日内 99% VaR 例外超过 4 次才进入惩罚区，且惩罚形式是**提高资本乘数 \\(k\\)**（而非直接罚款）；5-9 次由监管酌情判断原因，满 10 次才自动升至 4.00。"
      },
      {
        myth: "在回测检验中，检验置信水平必须等于 VaR 本身的置信水平。",
        reality: "完全无关！VaR 置信水平（如 99%）决定 \\(p=0.01\\)，而假设检验置信水平（如 95% 双尾）决定临界值（如 1.96 或 3.84）。"
      }
    ],
    terms: [
      { zh: "回测", en: "Backtesting", def: "对比 VaR 模型预测损失与实际损益结果，验证模型校准是否充分的统计过程。" },
      { zh: "例外值/超限", en: "Exception / Exceedance", def: "实际日度损失超过上一日预测 VaR 阈值的观测事件。" },
      { zh: "净化回报", en: "Cleaned Return", def: "将实际总回报剔除手续费、佣金、资金成本等非盯市损益后的回报序列。" },
      { zh: "一类错误 / 二类错误", en: "Type I / Type II Error", def: "一类错误指拒绝真实准确的模型；二类错误指未能拒绝不准确的模型。" },
      { zh: "无条件覆盖", en: "Unconditional Coverage", def: "仅检验样本总例外次数是否与理论置信水平一致，不检验例外发生的先后时点。" },
      { zh: "条件覆盖", en: "Conditional Coverage", def: "同时检验总例外次数无偏性与例外序列时间独立性（是否存在聚集）。" }
    ]
  },

  // ==================== READING 5 ====================
  {
    id: 5,
    part: 2,
    partName: "回测、映射与模型验证",
    titleZh: "R5 VaR 映射",
    titleEn: "VaR Mapping",
    los: [
      { id: "LO 5.a", textZh: "解释 VaR 映射的基本原理并描述映射流程。", textEn: "Explain the principles underlying VaR mapping and describe the mapping process." },
      { id: "LO 5.b", textZh: "解释映射过程如何捕获一般市场风险与特定风险，并给定原始风险因子计算两者。", textEn: "Explain how the mapping process captures general and specific risks, and calculate these risks in a portfolio given a set of primitive risk factors." },
      { id: "LO 5.c", textZh: "区分固定收益组合的三种映射方法：本金映射、久期映射与现金流映射。", textEn: "Differentiate among the three methods for mapping portfolios of fixed-income securities." },
      { id: "LO 5.d", textZh: "总结如何将固定收益组合映射为标准工具头寸并计算无分散化与分散化 VaR。", textEn: "Summarize how to map a fixed-income portfolio into positions of standard instruments." },
      { id: "LO 5.e", textZh: "描述风险因子映射如何支持压力测试（stress testing）。", textEn: "Describe how mapping of risk factors can support stress testing." },
      { id: "LO 5.f", textZh: "解释如何相对业绩基准计算跟踪误差 VaR（tracking error VaR）与方差改进。", textEn: "Explain how VaR can be calculated and used relative to a performance benchmark." },
      { id: "LO 5.g", textZh: "描述远期合约、远期利率协议（FRA）、利率互换与期权的映射方法。", textEn: "Describe the method of mapping forwards, forward rate agreements, interest rate swaps, and options." }
    ],
    bigIdea: "大型机构往往持有成千上万个头寸（比如 5,000 只股票需估算约 1,250 万个协方差项），且债券到期、新股 IPO 缺乏历史数据。**VaR 映射（Mapping）**将复杂头寸的市值拆解并替换到少数**一般（原始）风险因子**上，既大幅降维提速，又将无法被公共因子解释的部分归为**特定风险**；进一步通过本金/久期/现金流三种映射法衡量固定收益风险，并推广至基准跟踪误差 VaR 与线性/非线性衍生品。",
    mindMapNodes: [
      { title: "VaR 映射原则与降维", items: ["头寸市值 -> 风险因子敞口向量", "解决计算爆炸、到期特征变化、缺历史数据", "一般风险（系统性）vs 特定风险（残差）", "风险因子越多，特定风险越小、建模越慢"] },
      { title: "固收三大映射法", items: ["本金映射：平均到期期限，忽略票息", "久期映射：等组合麦考利久期的零息债", "现金流映射：所有现金流现值按期限分组", "最精确的是现金流映射（计入相关性）"] },
      { title: "压力测试与跟踪误差", items: ["相关系数为 1 时，逐一压测零息债 = 非分散 VaR", "跟踪误差 VaR（TE-VaR）衡量偏离基准风险", "最小化绝对 VaR 不等于最小化 TE-VaR", "现金流贴合基准越紧，TE-VaR 越小"] },
      { title: "衍生品映射方法", items: ["远期外汇：拆为本币债空头+外币债多头+即期多头", "FRA（6x12）：拆为借 6 个月 + 投 12 个月", "利率互换：拆为固息债 + 浮息债（FRN）", "期权：非线性特征，Delta-正态仅短期近似"] }
    ],
    causalChain: [
      { step: "识别公共风险因子", detail: "将众多资产归结到股票指数、汇率、各期限即期利率等一般风险因子（零息债本身是映射工具，其利率才是风险因子）。" },
      { step: "拆解一般与特定风险", detail: "通过回归得到组合 \\(\\beta_p\\)，将组合方差分解为市场风险与各资产特质方差加权和。" },
      { step: "选择固收/衍生品映射粒度", detail: "在简便（本金/久期）与精准（现金流现值 + 相关性矩阵）之间权衡，处理远期/互换/期权。" },
      { step: "应用压力测试与基准对比", detail: "对各期限零息债施加极端冲击估算非分散 VaR，或计算相对基准组合的 TE-VaR 优化复制策略。" }
    ],
    sections: [
      {
        num: "5.1",
        titleZh: "VaR 映射原理与一般/特定风险分解",
        titleEn: "Mapping Principles, General & Specific Risk",
        summary: "**VaR 映射**是将组合当前市值替换为对**原始/一般风险因子（primitive / general risk factors）**的敞口。五大核心原则包括：（1）海量头寸时汇总风险敞口；（2）简化为少数公共因子（如数千个外汇头寸汇总为一个汇率因子）；（3）风险计量允许聚合（与定价不同）；（4）适应特征随时间演变的头寸（如债券接近到期、期权临近行权）；（5）解决新证券（如 IPO）缺乏历史数据的问题。\n\n**一般风险 vs 特定风险**：特定风险是无法被选定公共因子解释的残差/非系统性风险。**风险因子定义得越精细、数量越多，特定风险就越小**（例如债券只用久期时特定风险大，加上信用与汇率因子后特定风险逐步缩小），但建模和计算耗时也越高。以 \\(N\\) 只股票回归市场指数为例，若假设特质误差项相互独立且与市场不相关，则组合总方差精准分解为一般市场风险 \\(\\beta_p^2 \\sigma_M^2\\) 与特定风险 \\(\\sum w_i^2 \\sigma_{\\varepsilon, i}^2\\)。",
        keyPoints: [
          "5,000 只股票两两协方差项高达 \\(5{,}000 \\times 4{,}999 / 2 \\approx 1{,}250\\) 万个，映射到市场指数后大幅降维。",
          "必考陷阱：**汇率、利率**属于一般市场风险因子；**零息债券本身是映射工具**，不是一般风险因子（但其利率是风险因子）。"
        ],
        figures: [
          {
            id: "fig_5_1",
            figNum: "Figure 5.1",
            titleZh: "头寸市值映射至公共风险因子流程",
            captionZh: "将多个独立头寸（MV1 至 MV5）按敞口归集至少数公共风险因子（Risk Factor 1-3），最终完成风险聚合。",
            kind: "original"
          },
          {
            id: "fig_5_2",
            figNum: "Figure 5.2",
            titleZh: "风险敞口映射矩阵示例",
            captionZh: "每一行将单项投资市值分配至各风险因子敞口 \\(x_{ij}\\)，按列求和即得组合风险因子敞口向量。",
            kind: "original"
          }
        ]
      },
      {
        num: "5.2",
        titleZh: "固定收益组合三大映射方法与计算",
        titleEn: "Principal, Duration & Cash Flow Mapping",
        summary: "固定收益组合有三种经典映射方法（均映射至零息债券风险因子），核心区别在于如何处理**现金流金额与时点**：\n1. **本金映射（Principal Mapping）**：最简单但最不精确，**忽略所有期间票息**，仅按组合本金权重计算**平均到期期限（weighted average life）**，直接取该期限零息债的 VaR% 乘以组合总市值。\n2. **久期映射（Duration Mapping）**：计算组合的**麦考利久期（Macaulay duration）**，用一只到期期限恰好等于组合久期的单一零息债替代原组合，并对相邻期限零息债的 VaR% 进行线性插值。\n3. **现金流映射（Cash Flow Mapping）**：最精确但也最复杂，将每笔票息和本金按对应即期利率折现为**现值（PV）**，按到期期限分组映射到对应零息债节点上，进一步利用期限间相关系数矩阵 \\(R\\) 算出**分散化 VaR（Diversified VaR）**；若忽略分散化（假设相关系数全为 1）直接相加则得**无分散化 VaR（Undiversified VaR）**。",
        keyPoints: [
          "排序规律（原书两债例题，1Y 100M 3.5% 与 5Y 100M 5%）：本金映射（2.968M）> 久期映射（2.737M）> 无分散化现金流（2.674M）> 分散化现金流（2.615M）。",
          "现金流映射产生更低分散化 VaR 的根本原因是：**不同期限风险因子之间并非完全相关（相关性 < 1）**。"
        ],
        example: {
          title: "1Y 与 5Y 债券组合三大映射对比（原书 Example）",
          given: "面值各 \\(\\$100\\text{M}\\) 平价债：1 年期票息 3.5%、5 年期票息 5%。零息债 95% VaR% 为 1Y: 0.4696%, 2Y: 0.9868%, 3Y: 1.4841%, 4Y: 1.9714%, 5Y: 2.4261%。",
          solution: "1. **本金映射**：平均期限 \\(0.5 \\times 1 + 0.5 \\times 5 = 3\\) 年，VaR \\(= 200 \\times 1.4841\\% = \\$2.968\\text{M}\\)。\n2. **久期映射**：麦考利久期 \\(= 553.69 / 200 = 2.768\\) 年；线性插值 VaR% \\(= 0.9868 + (1.4841 - 0.9868) \\times 0.768 = 1.3687\\%\\)；VaR \\(= 200 \\times 1.3687\\% = \\$2.737\\text{M}\\)。\n3. **现金流映射**：无分散化 VaR \\(= 2.674\\text{M}\\)；计入 5x5 相关系数矩阵后 \\(\\sqrt{6.840} = \\$2.615\\text{M}\\)。"
        },
        figures: [
          {
            id: "fig_5_3",
            figNum: "Figure 5.3",
            titleZh: "三种固定收益映射法的现金流时点与金额对比",
            captionZh: "本金映射集中于 3 年（200M），久期映射集中于 2.768 年（200M），现金流映射则分散于 1 至 5 年各现值节点。",
            kind: "original"
          },
          {
            id: "fig_5_4",
            figNum: "Figure 5.4",
            titleZh: "麦考利久期计算表",
            captionZh: "计算各年现金流现值 PV(CF) 与 t*PV(CF)，相除得到组合麦考利久期 553.69/200 = 2.768 年。",
            kind: "original"
          },
          {
            id: "fig_5_5",
            figNum: "Figure 5.5",
            titleZh: "现金流映射与相关系数矩阵（Diversified VaR）",
            captionZh: "左列求和得无分散化 VaR=2.674；结合期限间相关矩阵 R 进行二次型运算开根号得分散化 VaR=2.615。",
            kind: "original"
          }
        ]
      },
      {
        num: "5.3",
        titleZh: "压力测试、基准跟踪误差 VaR 与衍生品映射",
        titleEn: "Stress Testing, Benchmarking & Derivatives Mapping",
        summary: "**压力测试**：若假设各期限零息债完全正相关（相关系数为 1），把每只零息债价格直接下调其自身 VaR% 并对组合重估值，新旧市值之差恰好等于**无分散化 VaR**（原书算得 \\(200.00 - 197.33 = \\$2.67\\text{M}\\)）。但一旦相关性小于 1，此简化压测方法便不再成立。\n\n**业绩基准与跟踪误差 VaR（TE-VaR）**：将目标组合 \\(x\\) 相对基准组合 \\(x_0\\) 的偏差视为一个独立组合计算 VaR，即跟踪误差 VaR（由收益率曲线非平行移动引起）。原书构建了 5 个久期均为 4.77 的双零息债组合 A-E：尽管杠铃型组合 E（1 个月 + 30 年）拥有**最低的绝对 VaR（1.76M）**，但它的**跟踪误差 VaR 却最高（0.84M）**；而现金流分布最贴合基准重仓节点（2Y）的组合 C，TE-VaR 最低（仅 0.17M，方差改进 \\(1 - (0.17/1.99)^2 = 99.3\\%\\)）。\n\n**衍生品映射**：\n- **线性衍生品**（适用 Delta-正态法）：（1）**外汇远期**（1 年期买欧元卖美元）拆分为**三头寸**：1 年期美债空头 + 1 年期欧元债多头 + 欧元即期多头；（2）**远期利率协议（FRA，如卖出 6x12）**等价于借入 6 个月资金并投资 12 个月；（3）**利率互换**拆分为固定端（付息债券）与浮动端（浮息债 FRN）。\n- **非线性衍生品（期权）**：期权价值与标的呈非线性关系，仅在**极短持有期（如 1 天）且 Delta 相对稳定**时可用 Delta-正态线性近似；长持有期或 Delta 不稳定时应改用泰勒展开的 **Delta-Gamma 法**。",
        keyPoints: [
          "必记基准测试结论：**最小化绝对 VaR 不等于最小化跟踪误差 VaR**；杠铃组合绝对 VaR 最低但跟踪误差最大；现金流分布在多个贴合基准权重顶点上才能有效降 TE-VaR。",
          "远期外汇 = 本币短期零息债空头 + 外币短期零息债多头 + 外汇即期多头。"
        ],
        figures: [
          {
            id: "fig_5_6",
            figNum: "Figure 5.6",
            titleZh: "零息债 VaR 冲击压力测试表",
            captionZh: "将各期折现因子按 (1 - VaR%) 下调并重新估值，价值损耗 2.67 恰好等于无分散化 VaR。",
            kind: "original"
          },
          {
            id: "fig_5_7",
            figNum: "Figure 5.7",
            titleZh: "基准组合与五个双零息债组合市值权重表",
            captionZh: "展示 1 亿美元基准组合（重仓 2Y、3Y、1Y）及 A 至 E 五种替代组合的期限权重。",
            kind: "original"
          },
          {
            id: "fig_5_8",
            figNum: "Figure 5.8",
            titleZh: "久期匹配验证（均等于 4.77 年）",
            captionZh: "所有五个双零息债组合的久期贡献之和均精确匹配基准久期 4.77。",
            kind: "original"
          },
          {
            id: "fig_5_9",
            figNum: "Figure 5.9",
            titleZh: "绝对 VaR 与相对基准跟踪误差 VaR 对比",
            captionZh: "组合 E 绝对 VaR 最低（1.76）但 TE-VaR 最高（0.84）；组合 C 跟踪误差最低（0.17）。",
            kind: "original"
          },
          {
            id: "fig_5_10",
            figNum: "Figure 5.10",
            titleZh: "外汇远期三风险因子参数与相关矩阵",
            captionZh: "购买 1 亿欧元远期对应的欧元即期、1Y 欧元债与 1Y 美债月度 VaR% 及相关系数。",
            kind: "original"
          },
          {
            id: "fig_5_11",
            figNum: "Figure 5.11",
            titleZh: "外汇远期合约无分散化与分散化 VaR 计算",
            captionZh: "无分散化 VaR 为 6.010M，计入相关矩阵后的分散化 VaR 降至 5.588M。",
            kind: "original"
          },
          {
            id: "fig_5_12",
            figNum: "Figure 5.12",
            titleZh: "6x12 FRA 现金流映射与 VaR 计算",
            captionZh: "借入 6 个月、投资 12 个月的无分散化 VaR 为 0.620M，计入 0.79 相关性后分散化 VaR 为 0.348M。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "组合市场风险与特定风险方差分解",
        latex: "V(R_p) = \\beta_p^2 V(R_M) + \\sum_{i=1}^N w_i^2 \\sigma_{\\varepsilon, i}^2, \\qquad \\beta_p = \\sum_{i=1}^N w_i \\beta_i",
        meaning: "第一项为一般市场风险（系统性），第二项为特定风险（各资产残差相互独立假设下）。"
      },
      {
        name: "无分散化 VaR 与分散化 VaR（矩阵形式）",
        latex: "\\text{Undiversified VaR} = \\sum_{i=1}^N |x_i| V_i, \\qquad \\text{Diversified VaR} = \\sqrt{(x \\times V)' R (x \\times V)}",
        meaning: "\\(x\\) 为各期限现金流现值向量，\\(V\\) 为各期限零息债 VaR% 向量，\\(R\\) 为期限间相关系数矩阵。"
      },
      {
        name: "跟踪误差 VaR 与方差改进度",
        latex: "\\text{TE-VaR} = \\alpha \\sqrt{(x - x_0)' \\Sigma (x - x_0)}, \\qquad \\text{Variance Improvement} = 1 - \\left(\\frac{\\text{TE-VaR}}{\\text{Benchmark VaR}}\\right)^2",
        meaning: "衡量目标组合 \\(x\\) 相对基准 \\(x_0\\) 的偏离风险及对基准风险的解释比例。"
      },
      {
        name: "远期合约现值表达",
        latex: "\\text{forward}_t = (F_t - K) e^{-rt}",
        meaning: "当前远期价格与锁定交割价之差的现值，呈现清晰的线性风险因子结构。"
      }
    ],
    misconceptions: [
      {
        myth: "零息债券本身就是固定收益组合映射中的一般市场风险因子（general risk factor）。",
        reality: "严格来说，零息债券只是用于映射头寸的标准金融工具；真正的一般市场风险因子是其背后的**零息利率/收益率**（以及汇率、股指等）。"
      },
      {
        myth: "本金映射考虑了票息支付，因此其计算出的 VaR 总是小于现金流映射。",
        reality: "错误！本金映射**完全忽略期间票息**，只取平均到期期限对应的零息债，往往比久期映射和现金流映射更粗略且数值偏高。"
      },
      {
        myth: "只要把两只期限跨度最大的债券（如 1 个月和 30 年）按比例配成同久期，就能最小化跟踪误差 VaR。",
        reality: "恰恰相反！这种杠铃组合可能绝对 VaR 很低，但由于现金流严重偏离基准主要分布节点，**跟踪误差 VaR 反而是最高的**。"
      }
    ],
    terms: [
      { zh: "VaR 映射", en: "VaR Mapping", def: "将复杂投资组合的头寸市值替换并汇总至少数公共一般风险因子的降维过程。" },
      { zh: "特定风险", en: "Specific Risk", def: "无法由所选公共风险因子解释的资产特质/非系统性残差风险；风险因子越多则越小。" },
      { zh: "本金映射", en: "Principal Mapping", def: "忽略票息、仅按组合加权平均到期期限映射到单一零息债的简化映射法。" },
      { zh: "久期映射", en: "Duration Mapping", def: "将组合映射到到期期限等于组合麦考利久期的单一零息债的风险映射法。" },
      { zh: "现金流映射", en: "Cash Flow Mapping", def: "将每笔现金流现值按期限分别映射到对应零息债并计入期限间相关矩阵的最精准映射法。" },
      { zh: "跟踪误差 VaR", en: "Tracking Error VaR (TE-VaR)", def: "目标组合与基准组合头寸差异所对应的相对风险度量。" }
    ]
  },

  // ==================== READING 6 ====================
  {
    id: 6,
    part: 2,
    partName: "回测、映射与模型验证",
    titleZh: "R6 银行控股公司市场风险 VaR 模型验证",
    titleEn: "Validating Bank Holding Companies' VaR Models for Market Risk",
    los: [
      { id: "LO 6.a", textZh: "描述银行在验证 VaR 模型概念合理性（conceptual soundness）时的核心考量。", textEn: "Describe some important considerations for a bank in assessing the conceptual soundness of a VaR model during the validation process." },
      { id: "LO 6.b", textZh: "解释如何对 VaR 模型开展敏感性分析（sensitivity analysis），并描述其潜在收益与挑战。", textEn: "Explain how to conduct sensitivity analysis for a VaR model, and describe the potential benefits and challenges of performing such an analysis." },
      { id: "LO 6.c", textZh: "描述金融机构为 VaR 计算置信区间时面临的挑战与实证发现。", textEn: "Describe the challenges a financial institution could face when calculating confidence intervals for VaR." },
      { id: "LO 6.d", textZh: "探讨基准测试（benchmarking）VaR 模型的挑战及克服方法。", textEn: "Discuss the challenges in benchmarking VaR models and various approaches proposed to overcome them." }
    ],
    bigIdea: "回测看的是“结果准不准”，而**模型验证（Model Validation）**要审视整个模型的“骨架与内脏”：它是否符合业务目标（**概念合理性** + 伪历史回报）、输入变动时输出是否合理反应（**敏感性分析**与边际 VaR）、点估计的不确定性有多宽（**非对称置信区间**），以及对比独立标杆表现如何（**基准测试**：持仓 VaR vs 损益 GARCH VaR）。",
    mindMapNodes: [
      { title: "概念合理性", items: ["检验方法合理性、输入数据质量、假设有效性", "模型必须匹配既定风控目标", "用**伪历史回报**捕捉当前头寸动态（如衍生品对冲）", "无法反映持仓变化的模型判定失败"] },
      { title: "敏感性分析", items: ["三步：识别关键输入 -> 逐一调整重算 -> 对比分析", "边际 VaR = 组合变动对头寸变动的回归斜率", "敏感性取决于：头寸权重 & 价值敏感度", "挑战：数据稀缺、代理变量误差、组合频繁变动"] },
      { title: "VaR 置信区间", items: ["挑战：数据质量、非正态性、分布选择", "非参法：顺序统计量 & 自举法（两者宽度相近）", "实证：**非对称**；样本越大区间越紧", "P&L GARCH 区间显著紧于 HS；压力期 HS 更宽"] },
      { title: "基准测试", items: ["通常仅在模型切换过渡期短期开展", "单纯画图对比信息有限（只看谁更保守）", "频繁调仓导致回归误差非 i.i.d.", "头寸 VaR 受资本惩罚约束更保守，准度不如 GARCH"] }
    ],
    causalChain: [
      { step: "审查概念合理性", detail: "核查方法、假设与数据，确保采用伪历史回报实时反映组合结构变动与衍生品覆盖。" },
      { step: "执行敏感性分析", detail: "微调单个头寸权重测算边际 VaR，甄别关键风险驱动并检验遗漏头寸是否可忽略。" },
      { step: "量化估计不确定性", detail: "利用顺序统计量或自举法构建非对称置信区间，对比正常期与压力期估计精度。" },
      { step: "开展基准测试", detail: "将银行头寸 VaR 与 P&L GARCH VaR 对照验证，揭示保守性与准确度之间的权衡。" }
    ],
    sections: [
      {
        num: "6.1",
        titleZh: "概念合理性与敏感性分析",
        titleEn: "Conceptual Soundness & Sensitivity Analysis",
        summary: "1996 年巴塞尔协议确立了 VaR 作为银行市场风险监管资本核心指标的地位（\\(c=1\\%\\)、日度）。在验证**概念合理性（conceptual soundness）**时，需从方法论健全性、输入数据质量、模型假设有效性三维度审视，最关键的是判断模型**是否适用于其既定风险管理目标**。实证研究发现，银行传统历史模拟 VaR 往往跑输基于银行历史损益建立的简单 **GARCH VaR**。尤其重要的是：直接用历史组合实际 P&L 忽略了组合成分的动态变化，应当使用**伪历史回报（pseudo historical returns）**——即按**当前最新头寸**重新计算历史市场变动下的损益序列（例如加入衍生品对冲层后，历史实际回报 VaR 不变，但伪历史回报 VaR 会正确下降）。\n\n**敏感性分析（Sensitivity Analysis）**是检验概念合理性的定量工具，分三步：（1）识别关键输入与简化假设（监管愈发要求追踪代理变量与未纳入模型的风险）；（2）逐一微调输入重新计算 VaR，其中**边际 VaR（Marginal VaR）**可通过组合价值变动对某头寸价值变动回归的斜率估计；（3）对比结果。VaR 对某头寸的敏感性取决于两因素：**该头寸在组合中的权重**，以及**组合整体价值对该头寸价值的敏感度**。四大益处为：风险评估、模型验证、监管合规、优化决策（注意：**降低监管资本并不是其直接益处**）。",
        keyPoints: [
          "每当组合发生变动，使用**伪历史回报**重新模拟历史盈亏才能准确及时捕捉风险变化。",
          "数据缺失时可用代理变量（proxy），或通过历史关系反推缺失成分的条件变动，但代理的波动率与相关性可能存在偏差。",
          "敏感性分析能够帮机构检验特定估值/简化假设的影响，但**大型交易台调仓频繁**和**数据稀缺**仍是实施难点。"
        ],
        figures: [
          {
            id: "gen_6_var_validation",
            figNum: "补充图 6.1",
            titleZh: "BHC VaR 模型验证四支柱与置信区间相对宽度",
            captionZh: "左图梳理概念合理性、敏感性分析、置信区间与基准测试四大验证模块；右图示意不同方法与市场环境下非对称置信区间的相对宽窄。",
            kind: "generated"
          }
        ]
      },
      {
        num: "6.2",
        titleZh: "VaR 置信区间与基准测试实证发现",
        titleEn: "Confidence Intervals & Benchmarking VaR Models",
        summary: "为评估 VaR 点估计的可靠性，可围绕估计值构建**置信区间（confidence interval）**。面临三大挑战：数据质量与可得性（缺漏、非正态肥尾偏度）、模型假设（分布误设）及实证特征。除基于单分位数渐近标准误外，还可采用非参数法绕开正态假设：**顺序统计量法（order statistics）**对伪历史回报排序求解；**自举法（bootstrapping）**对伪历史回报有放回重抽样生成 VaR 的抽样分布再读区间。**核心实证发现**：\n- VaR 的置信区间是**非对称（not symmetric）**的。\n- 样本数据越多，置信区间**越紧（越精确）**。\n- 顺序统计量与自举法**两者之间没有哪一种能系统产生更窄的区间**。\n- **P&L GARCH VaR** 的置信区间显著紧于历史模拟 VaR；在**压力时期**，历史模拟 VaR 会产生异常宽的置信区间（估计精度骤降）。\n\n**基准测试（Benchmarking）**是将银行模型（positional VaR）与另一个备择模型正式比较，通常仅在**模型切换过渡期短期实施**（因为搭建并维护双套模型成本极高）。常见做法是把两条 VaR 曲线画在一起目视对比，但信息量极少（仅看出谁更保守）。正式统计检验则面临一大障碍：**因交易组合频繁变动，回归误差项并非独立同分布（not i.i.d.）**。因此实践中常将银行头寸 VaR 与 **P&L GARCH VaR** 对照回测：因头寸 VaR 的超限直接挂钩监管资本惩罚，银行倾向将其设得**更保守**，结果准确度反而罕有胜过 P&L GARCH VaR（2013H2-2016 期间部分大行 99% VaR 平均超限率仅约 0.4%，显著低于 1%，属于偏保守而非激进）。",
        keyPoints: [
          "必考对比：顺序统计量与自举法均解决非正态假设问题，但**都不比对方产生更窄的置信区间**。",
          "基准测试高频考点：交易组合频繁变动导致**误差非独立同分布（neither independent nor identically distributed）**。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "单变量与多变量边际 VaR 回归近似",
        latex: "\\Delta V_p = \\alpha + \\beta_i \\Delta V_i + \\varepsilon",
        meaning: "通过组合价值变动对单个头寸价值变动回归所得斜率 \\(\\beta_i\\)，可近似刻画该头寸对应的边际 VaR 敏感性。"
      },
      {
        name: "顺序统计量伪历史排序（降序/升序约定）",
        latex: "\\Delta V_{(1)} \\le \\Delta V_{(2)} \\le \\cdots \\le \\Delta V_{(T)}",
        meaning: "对伪历史组合价值变动进行排序即可在不依赖正态假设下构建非参数置信区间。"
      }
    ],
    misconceptions: [
      {
        myth: "敏感性分析的主要益处之一是可以直接降低银行的监管资本要求。",
        reality: "敏感性分析仅用于验证模型的稳健性、风险评估与决策优化；监管资本取决于组合真实敞口与 VaR 水平，而非敏感性分析本身。"
      },
      {
        myth: "基于标普 500 的实证表明，1 天 99% VaR 的置信区间对称且样本量越大区间越宽。",
        reality: "恰好相反！实证显示 VaR 置信区间是**非对称的**，且数据样本量越大，区间**越窄（越精确）**。"
      },
      {
        myth: "在模型基准测试中，把两种 VaR 曲线画在同一张图上能够提供最丰富准确的统计信息。",
        reality: "画图只能粗略看出哪个模型更保守，几乎不提供定量统计效力；正式评估需依靠统计检验（如回测或损失函数检验）。"
      }
    ],
    terms: [
      { zh: "概念合理性", en: "Conceptual Soundness", def: "审查 VaR 模型方法论、假设、数据质量及其是否匹配既定业务用途的核心验证环节。" },
      { zh: "伪历史回报", en: "Pseudo Historical Returns", def: "固定当前最新组合头寸权重，按历史风险因子变动重新计算的模拟盈亏序列。" },
      { zh: "敏感性分析", en: "Sensitivity Analysis", def: "逐一调整输入参数并重算 VaR，检验模型对头寸与假设变动响应的定量测试。" },
      { zh: "边际 VaR", en: "Marginal VaR", def: "组合中某一头寸权重发生微小变动时，整体组合 VaR 的边际变化量。" },
      { zh: "基准测试", en: "Benchmarking", def: "将银行内部头寸 VaR 模型与独立备择模型（如 P&L GARCH VaR）进行对比评估的验证方法。" },
      { zh: "头寸 VaR", en: "Positional VaR", def: "基于当前持仓结构计算的监管 VaR 模型，因挂钩资本惩罚往往比 P&L GARCH VaR 更保守。" }
    ]
  },

  // ==================== READING 7 ====================
  {
    id: 7,
    part: 2,
    partName: "回测、映射与模型验证",
    titleZh: "R7 超越超限回测：概率积分变换（PIT）",
    titleEn: "Beyond Exceedance-Based Backtesting of VaR Models: Using PIT",
    los: [
      { id: "LO 7.a", textZh: "识别超限回测表明 VaR 模型准确的三大性质，并描述这些性质如何映射至 PIT 回测。", textEn: "Identify the properties of an exceedance-based backtest that indicate a VaR model is accurate, and describe how these properties are reflected in a PIT-based backtest." },
      { id: "LO 7.b", textZh: "解释在验证 VaR 模型时如何推导概率积分变换（PIT）序列。", textEn: "Explain how to derive probability integral transforms (PITs) in the context of validating a VaR model." },
      { id: "LO 7.c", textZh: "描述 PIT 分布形状如何作为衡量 VaR 模型质量与误设类型的指标。", textEn: "Describe how the shape of the distribution of PITs can be used as an indicator of the quality of a VaR model." },
      { id: "LO 7.d", textZh: "比较评估 PIT 分布的三大拟合优度检验：Kolmogorov-Smirnov（KS）、Anderson-Darling（AD）与 Cramér-von Mises（CVM）。", textEn: "Describe backtesting using PITs, and compare the various goodness-of-fit tests: KS, AD, and CVM." }
    ],
    bigIdea: "传统的超限回测只盯着尾部一条红线（例如 95% 或 99%），丢掉了分布主体和更极端尾部的大量信息。**概率积分变换（PIT）**将每一天已实现的实际损益投入当日风险模型预测的累积分布函数（CDF）中，把动态变化的损益统一转换成 \\([0,1]\\) 区间内的概率值。如果模型**完全准确**，整个 PIT 序列必然**独立同分布于标准均匀分布 \\(U(0,1)\\)**，进而用 KS、AD 或 CVM 拟合优度检验全面评估模型质量。",
    mindMapNodes: [
      { title: "超限回测三大性质", items: ["无条件覆盖：总超限频率符合置信水平", "独立性：马尔可夫链检验 \\(H_0: \\pi_{01} = \\pi_{11}\\)", "条件覆盖：联合满足无条件 + 独立性", "二项分布建模每日超限次数"] },
      { title: "PIT 四步推导法", items: ["1. 获取当日预测损益分布（CDF）", "2. 收集当日实际已实现损益", "3. 计算模型预测**低于**实际损益的概率", "4. 检验 PIT 序列是否 i.i.d. \\(U(0,1)\\)"] },
      { title: "PIT 分布形状误设诊断", items: ["完美模型：10 等分直方图平坦（各 10%）", "理想 QQ 图：从 (0,0) 至 (1,1) 的直线", "驼峰形（中间凸）：**保守性误设**（预测分布过宽）", "U 形（两尾凸）：**激进性误设**（预测分布过窄）"] },
      { title: "拟合优度与独立性检验", items: ["KS 检验：最大垂直距离 \\(D\\)（对中部敏感、轻尾部）", "CVM 检验：均方偏差 \\(W^2\\)", "AD 检验：加权**强调尾部**，最受风控青睐", "Berkowitz：逆正态转换后检验独立性"] }
    ],
    causalChain: [
      { step: "超越单一尾部阈值", detail: "超限法仅验证单一分位点，PIT 将动态变化的预测分布拉到统一的 [0,1] 标准标尺。" },
      { step: "对应无条件覆盖与独立性", detail: "无条件覆盖映射为 PIT 服从标准均匀分布；独立性映射为 PIT 序列彼此独立无聚集。" },
      { step: "目视诊断模型误设方向", detail: "直方图驼峰提示过宽/保守，U 形双尾凸起提示过窄/激进；QQ 图对照 45 度直线。" },
      { step: "量化拟合优度与独立性", detail: "选用最重视尾部的 AD 检验（或 KS/CVM），并通过 Berkowitz 变换检验序列相关性。" }
    ],
    sections: [
      {
        num: "7.1",
        titleZh: "超限回测三大性质与马尔可夫链独立性",
        titleEn: "Exceedance-Based Backtest Properties",
        summary: "超限回测评估 VaR 模型准确性的三大核心性质为：（1）**无条件覆盖（Unconditional coverage）**——总超限数符合置信水平，每日是否超限如同抛一枚极偏的硬币（二项分布），Kupiec \\(LR_{uc}\\) 对 252 日 95% VaR 的 95% 不拒绝区间为 6 至 20 次；（2）**独立性（Independence）**——昨日是否超限不应改变今日超限概率，将其刻画为两状态**马尔可夫链**，原假设为 \\(H_0: \\pi_{01} = \\pi_{11}\\)，检验统计量 \\(LR_{ind} \\sim \\chi^2_1\\)；（3）**条件覆盖（Conditional coverage）**——联合检验 \\(H_0: \\pi_{01} = \\pi_{11} = p\\)，\\(LR_{cc} = LR_{uc} + LR_{ind} \\sim \\chi^2_2\\)（95% 临界值 5.99）。\n\n在 **PIT 回测**框架下，上述性质全面升级：**无条件覆盖对应于 PIT 序列服从标准均匀分布 \\(U(0,1)\\)**（即在所有置信水平上超限概率均准确）；**独立性对应于 PIT 观测值彼此独立**。",
        keyPoints: [
          "\\(\\pi_{01}\\) 指“第 1 期未超限、第 2 期超限”的条件转移概率；\\(\\pi_{11}\\) 指“连续两期均超限”。无聚集要求两者相等。",
          "二项分布概率公式：如 100 天内 5% 超限概率，恰好出现 3 次超限的概率为 \\(13.96\\%\\)，峰值在 5 次。"
        ],
        figures: [
          {
            id: "fig_7_1",
            figNum: "Figure 7.1",
            titleZh: "100 个观测值（p=0.05）下超限次数的二项分布",
            captionZh: "理论峰值位于期望超限数 5 次处（概率约 18%），向两侧递减。",
            kind: "original"
          },
          {
            id: "fig_7_2",
            figNum: "Figure 7.2",
            titleZh: "VaR 超限独立性的马尔可夫链转移图",
            captionZh: "展示两期之间四种转移状态（\\(\\pi_{11}, \\pi_{01}, \\pi_{10}, \\pi_{00}\\)），检验 \\(H_0: \\pi_{01} = \\pi_{11}\\) 判断是否聚集。",
            kind: "original"
          }
        ]
      },
      {
        num: "7.2",
        titleZh: "PIT 四步推导与分布误设形状诊断",
        titleEn: "Deriving PITs & Diagnosing Misspecification",
        summary: "由于真实投资组合每天波动率与持仓都在变化，预测损益分布是动态的。**PIT 的四步推导**将所有每日损益放到统一平台：\n1. 获取第 \\(T\\) 日风险模型预测的损益概率分布（CDF）。\n2. 收集第 \\(T\\) 日**实际已实现的损益**。\n3. 在预测 CDF 上读取**低于该实际损益的概率**，即得该日的 PIT 值（例如正态预测均值 0、标准差 500，实际损益 -250 为 -0.5 个标准差，查表 CDF 得 **0.308**）。\n4. 检验整个 PIT 序列的**均匀性（uniformity）**、**独立性（independence）**与条件覆盖。\n\n**模型质量诊断**：若预测分布完全精准，大量 PIT 落入 10 个等分桶（0-0.1, ..., 0.9-1.0）的比例均应为 **10%**（平坦直方图），其 **QQ 图**是一条从 \\((0,0)\\) 到 \\((1,1)\\) 的直线。若偏离均匀分布则提示两类误设：\n- **保守性误设（conservative misspecification）**：模型预测分布**过宽**，实际损益扎堆落在分布中部，PIT 直方图呈**驼峰形（中间凸起、两端塌陷）**。\n- **激进性误设（aggressive misspecification）**：模型预测分布**过窄**，实际损益频繁冲到两端尾部，PIT 直方图呈 **U 形（两尾凸起、中间凹陷）**。",
        keyPoints: [
          "PIT 推导必记方向：取模型预测分布中**低于（less than）已实现损益**的累积概率，而不是高于或等于。",
          "PIT 直方图两端凸起（U 形）= 风险低估 / **激进性误设**；中间凸起（驼峰）= 风险高估 / **保守性误设**。"
        ],
        figures: [
          {
            id: "fig_7_3",
            figNum: "Figure 7.3",
            titleZh: "单日预测损益累积分布函数（CDF）示例",
            captionZh: "将实际实现收益（如 +0.005）投影至纵轴读取对应的分位概率（如 0.691）即得当日 PIT。",
            kind: "original"
          },
          {
            id: "fig_7_4",
            figNum: "Figure 7.4",
            titleZh: "完美预测模型的 PIT 直方图（标准均匀分布）",
            captionZh: "十个等宽区间（deciles）内观测占比全部稳定在 10%。",
            kind: "original"
          },
          {
            id: "fig_7_5",
            figNum: "Figure 7.5",
            titleZh: "不完美预测模型的 PIT 直方图",
            captionZh: "两侧尾部（0-0.1 与 0.9-1.0）显著超过 10%，显示模型预测分布过窄，低估极端损益概率。",
            kind: "original"
          },
          {
            id: "fig_7_6",
            figNum: "Figure 7.6",
            titleZh: "完美与不完美 PIT 分布的 QQ 图",
            captionZh: "完美模型重合于从 (0,0) 到 (1,1) 的对角直线；不完美模型呈 S 形偏离。",
            kind: "original"
          }
        ]
      },
      {
        num: "7.3",
        titleZh: "三大拟合优度检验与 Berkowitz 独立性检验",
        titleEn: "KS, AD, CVM Goodness-of-Fit & Berkowitz Test",
        summary: "为定量检验实证 PIT 是否等于标准均匀分布 \\(U(0,1)\\)（原假设均为：**实证 CDF 是标准均匀 CDF**；完美拟合时检验统计量趋近于 **0**），常用三大拟合优度检验：\n1. **Kolmogorov-Smirnov（KS）检验**：衡量理论直线与实际累积分布之间的**最大垂直距离** \\(D = \\max_j |z_j - A_j|\\)。局限性：平等对待所有偏离，**对尾部不如中心区域敏感**。\n2. **Anderson-Darling（AD）检验**：对**分布尾部观测值赋予更高权重**，因此最契合关注极端损失的金融风险管理！\n3. **Cramér-von Mises（CVM）检验**：与 KS 相似，但不再只看最大单点距离，而是考察整体**均方偏差（mean squared deviation）**。\n\n**独立性检验（Berkowitz, 2001）**：在有界区间 \\([0,1]\\) 上直接检验独立性较为不便，Berkowitz 建议将 PIT 通过逆标准正态函数转换为**标准正态等价序列**（消除边界约束），再利用对数似然函数检验序列独立性，也可目视检查 PIT 与滞后 PIT 的散点图是否无聚集且均匀铺开。",
        keyPoints: [
          "对比记忆：**KS = 最大垂直距离**；**CVM = 均方偏差**（非平均绝对偏差）；**AD = 最重尾部差异**（最受风控师欢迎）。",
          "三大检验的原假设都是“**实证 CDF 等于标准均匀 CDF**”，统计量越小越好，完美拟合下趋近于 0。"
        ],
        figures: [
          {
            id: "fig_7_7",
            figNum: "Figure 7.7",
            titleZh: "KS 检验统计量 D 的几何确定",
            captionZh: "D 即实际 PIT 累积曲线与理想均匀分布对角线之间的最大垂直差距。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "超限次数二项分布概率",
        latex: "p(x) = \\frac{n!}{(n-x)!\\,x!}(1-p)^{n-x} p^x",
        meaning: "在独立且超限概率恒为 \\(p\\) 的 \\(n\\) 个观测日内，恰好出现 \\(x\\) 次超限的概率。"
      },
      {
        name: "Kolmogorov-Smirnov（KS）检验统计量",
        latex: "D = \\max_j |z_j - A_j|",
        meaning: "\\(z_j\\) 为理论标准均匀分布，\\(A_j\\) 为实证累积分布；度量两者的最大垂直距离。"
      },
      {
        name: "Anderson-Darling（AD）检验统计量",
        latex: "A^2 = -n - \\frac{1}{n}\\sum_{j=1}^n (2j-1)\\left[\\ln(z_j) + \\ln(1 - z_{n+1-j})\\right]",
        meaning: "因包含 \\(\\ln(z_j)\\) 与 \\(\\ln(1-z_{n+1-j})\\)，对接近 0 与 1 的尾部偏差高度敏感。"
      },
      {
        name: "Cramér-von Mises（CVM）检验统计量",
        latex: "W^2 = \\sum_{j=1}^n \\left[z_j - \\frac{2j-1}{2n}\\right]^2 + \\frac{1}{12n}",
        meaning: "考量实证分布与标准均匀分布之间的整体均方偏差。"
      }
    ],
    misconceptions: [
      {
        myth: "PIT 回测的无条件覆盖对应于 PIT 序列服从标准正态分布。",
        reality: "错！PIT 序列对应的是**标准均匀分布 \\(U(0,1)\\)**；只有做 Berkowitz 独立性检验时，才人为把它转换为标准正态变量。"
      },
      {
        myth: "当风险模型预测分布过宽、实际损益聚集在中部时，称为激进性误设。",
        reality: "恰好相反！分布过宽（高估风险）导致损益聚集中部，是**保守性误设**；分布过窄（低估风险）导致损益频落尾部，才是**激进性误设**。"
      },
      {
        myth: "Cramér-von Mises 检验依赖平均绝对偏差，KS 检验对分布中心缺乏敏感性。",
        reality: "双重错误！CVM 依赖**均方偏差（mean squared deviation）**；KS 检验恰恰是对**尾部不够敏感**（而非中心）。"
      }
    ],
    terms: [
      { zh: "概率积分变换", en: "Probability Integral Transform (PIT)", def: "将每日实际损益映射到模型预测 CDF 上得到的 [0,1] 区间概率值，用于检验整个预测分布。" },
      { zh: "保守性误设", en: "Conservative Misspecification", def: "模型预测分布过宽导致实际结果集中在中部，PIT 呈驼峰形。" },
      { zh: "激进性误设", en: "Aggressive Misspecification", def: "模型预测分布过窄导致实际结果频繁落入尾部，PIT 呈 U 形。" },
      { zh: "KS 检验", en: "Kolmogorov-Smirnov Test", def: "计算理论均匀 CDF 与实证 CDF 之间最大垂直距离的拟合优度检验，对尾部偏弱。" },
      { zh: "AD 检验", en: "Anderson-Darling Test", def: "对尾部偏差赋予更高权重的拟合优度检验，最适合金融尾部风控验证。" },
      { zh: "CVM 检验", en: "Cramér-von Mises Test", def: "衡量实证 CDF 与均匀 CDF 间均方偏差的拟合优度检验。" }
    ]
  }
);
