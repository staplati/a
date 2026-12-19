window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 14 ====================
  {
    id: 14,
    part: 4,
    partName: "利率期限模型、波动率微笑与 FRTB",
    titleZh: "R14 期限结构模型的艺术：漂移项",
    titleEn: "The Art of Term Structure Models: Drift",
    los: [
      { id: "LO 14.a", textZh: "构建并描述正态利率假设下（无漂移与含漂移）短期利率树的有效性。", textEn: "Construct and describe the effectiveness of a short-term interest rate tree assuming normally distributed rates, both with and without drift." },
      { id: "LO 14.b", textZh: "使用无漂移正态模型（Model 1）计算短期利率变动量及变动标准差。", textEn: "Calculate the short-term rate change and standard deviation of the rate change using a model with normally distributed rates and no drift." },
      { id: "LO 14.c", textZh: "描述应对期限结构模型中出现负短期利率可能性的处理方法。", textEn: "Describe methods for addressing the possibility of negative short-term rates in term structure models." },
      { id: "LO 14.d", textZh: "在含时变漂移项的 Ho-Lee 模型下构建短期利率树。", textEn: "Construct a short-term rate tree under the Ho-Lee Model with time-dependent drift." },
      { id: "LO 14.e", textZh: "描述无套利模型的用途与优势，并评估将模型拟合市场价格时的问题。", textEn: "Describe uses and benefits of the arbitrage-free models and assess the issue of fitting models to market prices." },
      { id: "LO 14.f", textZh: "描述在均值回归 Vasicek 模型下构建简单非重组树与强制重组树的流程。", textEn: "Describe the process of constructing a simple and recombining tree for a short-term rate under the Vasicek Model with mean reversion." },
      { id: "LO 14.g", textZh: "计算 Vasicek 模型的利率变动、变动标准差、T 年后预期利率与半衰期（half-life）。", textEn: "Calculate the Vasicek Model rate change, standard deviation of the rate change, expected rate in T years, and half-life." },
      { id: "LO 14.h", textZh: "描述 Vasicek 模型的有效性及经济冲击持续性。", textEn: "Describe the effectiveness of the Vasicek Model." }
    ],
    bigIdea: "短期利率怎么演进？本章沿着“给漂移项升级”的主线逐层演化四大正态单因子模型：**Model 1（无漂移）** -> **Model 2（常数漂移）** -> **Ho-Lee（时变漂移，无套利拟合整条曲线）** -> **Vasicek（均值回归漂移，刻画利率向均衡回归与非平行移动）**。掌握每一代模型解决了什么痛点、又留下什么新局限，以及**无套利 vs 均衡模型**的根本区别。",
    mindMapNodes: [
      { title: "Model 1（无漂移正态）", items: ["\\(dr = \\sigma dw\\)，\\(dw \\sim N(0, \\sqrt{dt})\\)", "自然重组，期数 2 中间节点仍为 \\(r_0\\)", "局限：负利率、曲线下倾、平坦波率、平行移动", "负利率应对：非负分布 或 **强设为 0（影子利率）**"] },
      { title: "Model 2（常数漂移）", items: ["\\(dr = \\lambda dt + \\sigma dw\\)", "漂移 = 预期利率变动 + 风险溢价", "更容易拟合现实向上倾斜的收益率曲线", "局限：校准漂移偏高，长期难维持恒升预期"] },
      { title: "Ho-Lee（时变漂移）", items: ["\\(dr = \\lambda(t) dt + \\sigma dw\\)", "逐期校准 \\(\\lambda_1, \\lambda_2\\) 拟合市价", "可为正、负或零，比 Model 2 更灵活", "属于**无套利模型**（Model 1/2 为其特例）"] },
      { title: "Vasicek（均值回归）", items: ["\\(dr = k(\\theta - r)dt + \\sigma dw\\)", "风险中性长期均值 \\(\\theta \\approx r_l + \\lambda/k\\)", "半衰期 \\(\\tau = \\ln(2)/k\\)", "波动率递减、非平行移动；树**非自然重组**"] }
    ],
    causalChain: [
      { step: "从最简无漂移树起步", detail: "Model 1 仅靠正态随机冲击，导致长期可能出现负利率且隐含期限结构向下倾斜。" },
      { step: "加入常数或时变漂移", detail: "Model 2 纳入常数漂移塑造上倾曲线；Ho-Lee 升级为时变漂移精确匹配市场即期曲线。" },
      { step: "辨析无套利与均衡定位", detail: "无套利模型适合给非流动/定制衍生品报价；相对价值分析必须使用均衡模型。" },
      { step: "引入均值回归 Vasicek", detail: "用 \\(k(\\theta-r)\\) 驱动利率向长期均衡回归，得到递减波动率与非平行移动，并可通过调概率强制重组。" }
    ],
    sections: [
      {
        num: "14.1",
        titleZh: "Model 1（无漂移）、负利率应对与 Model 2（常数漂移）",
        titleEn: "Model 1, Negative Rates & Model 2",
        summary: "**Model 1（无漂移正态模型）**：\\(dr = \\sigma dw\\)，其中 \\(\\sigma\\) 为年化基点波动率，\\(dw\\) 均值 0、标准差 \\(\\sqrt{dt}\\)。利率二叉树上下概率各 50%、自然重组，且第 2 期中间节点严格回到 \\(r_0\\)。它的四大缺陷在于：（1）**存在负利率概率**（周期越长、当前利率越低，负利率概率越大）；（2）因凸性效应，预测的期限结构**向下倾斜**（而非水平！）；（3）隐含**平坦的波动率期限结构**（现实为驼峰型）；（4）单因子导致短期变动引起曲线**平行移动**。\n\n**应对负利率的两大方法**：（1）改用永非负分布（如对数正态或卡方），但会引入偏度和不恰当波动率；（2）在低利率环境下直接将模型出现的负短期利率**设为 0（影子利率思想）**，仅在极低利率处修正，不扭曲整体分布，通常更受青睐（对付息债影响小，对非对称收益的期权影响大）。\n\n**Model 2（常数漂移模型）**：\\(dr = \\lambda dt + \\sigma dw\\)，漂移项 \\(\\lambda\\) 融合了“预期利率变动”与“风险溢价”。该树仍自然重组，第 2 期中间节点为 \\(r_0 + 2\\lambda dt\\)，能够拟合现实中常见的**向上倾斜**收益率曲线。缺点是校准出的漂移往往偏高，且隐含长期利率无限攀升。",
        keyPoints: [
          "必记陷阱：计算 \\(dr = \\sigma dw\\) 时若题干已直接给出 \\(dw\\) 实现值（如 -0.5），**不要再乘以 \\(\\sqrt{dt}\\)**，直接计算 \\(\\sigma \\times dw\\) 即可！",
          "Model 1 隐含的期限结构是**向下倾斜的（因凸性效应）**，而不是所有期限完全水平相等。"
        ],
        figures: [
          {
            id: "fig_14_1",
            figNum: "Figure 14.1",
            titleZh: "Model 1 无漂移 2 期重组利率二叉树",
            captionZh: "上下概率各 0.5，每步振幅 \\(\\sigma\\sqrt{dt}\\)，第 2 期中间节点回到 \\(r_0\\)。",
            kind: "original"
          },
          {
            id: "fig_14_2",
            figNum: "Figure 14.2",
            titleZh: "Model 1 数值算例（r0=6%, 波动 120 bps, 月度步长）",
            captionZh: "每月标准差 0.346%，第 1 月升至 6.346% 或降至 5.654%，第 2 月中节点为 6.000%。",
            kind: "original"
          },
          {
            id: "fig_14_3",
            figNum: "Figure 14.3",
            titleZh: "Model 2 常数漂移 2 期重组利率二叉树",
            captionZh: "每个节点每步叠加常数漂移 \\(\\lambda dt\\)，第 2 期中间节点升至 \\(r_0 + 2\\lambda dt\\)。",
            kind: "original"
          }
        ]
      },
      {
        num: "14.2",
        titleZh: "Ho-Lee 时变漂移模型与无套利 vs 均衡模型",
        titleEn: "Ho-Lee Model & Arbitrage-Free vs Equilibrium",
        summary: "**Ho-Lee 模型**将漂移拓展为随时间变化的 **\\(\\lambda(t)\\)**（可增可减、可正可负），逐期校准市场价格（用 1 期即期率定 \\(r_0\\)，用 2 期市价校 \\(\\lambda_1\\)，用 3 期市价校 \\(\\lambda_2\\)），完美包含 Model 1 与 Model 2 作为特例，**属于无套利模型（arbitrage-free model）**，其漂移为**可加的（additive）**。\n\n**无套利模型 vs 均衡模型**：\n- **无套利模型**（如 Ho-Lee）：强行校准以精确匹配活跃市场价格，适合给非流动或定制衍生品报价。\n- **两大缺陷**：（1）若原始模型本身假设失真（如平行移动），拟合再准仍有缺陷；（2）假定底层市场价格完全准确（若遭遇强平挤兑等外部暂时冲击则失真）。\n- **相对价值分析**（比较一只券相对另一只券便宜还是贵）时，**绝对不能用无套利模型**（因为它先假设全市场已合理定价），必须使用**均衡模型（equilibrium model）**。",
        keyPoints: [
          "在 Ho-Lee 模型中，第 2 期**预期短期利率**就是 \\(r_0 + (\\lambda_1 + \\lambda_2) dt\\)（忽略长期均值回归干扰项）。",
          "Ho-Lee 漂移项是**可加的（additive）**；对数正态模型漂移项是**可乘的（multiplicative）**。"
        ],
        figures: [
          {
            id: "fig_14_4",
            figNum: "Figure 14.4",
            titleZh: "Ho-Lee 时变漂移 2 期重组利率二叉树",
            captionZh: "第 1 期叠加 \\(\\lambda_1 dt\\)，第 2 期叠加 \\(\\lambda_2 dt\\)，中间节点为 \\(r_0 + (\\lambda_1 + \\lambda_2)dt\\)。",
            kind: "original"
          }
        ]
      },
      {
        num: "14.3",
        titleZh: "Vasicek 均值回归模型、树重组与半衰期",
        titleEn: "Vasicek Model, Recombining & Half-Life",
        summary: "**Vasicek 模型** \\(dr = k(\\theta - r)dt + \\sigma dw\\) 假设短期利率向风险中性长期均值 **\\(\\theta \\approx r_l + \\lambda/k\\)** 回归（\\(k\\) 为回归速度，\\(r_l\\) 为真实长期利率，\\(\\lambda\\) 为漂移/风险溢价）。当 \\(r < \\theta\\) 时产生正漂移，反之产生负漂移。但在恶性通胀等结构断点下均值回归会失效。\n\n**为什么不自然重组？**因为第 1 期下跌后的低节点距离 \\(\\theta\\) 更远，第 2 期的正向均值回归拉升幅度大于上节点（Figure 14.8：先上后下 6.258%，先下后上 6.260%）。**强制重组法**：将两个不等中节点取均值（6.259%），放弃 50/50 概率改为 \\((p, 1-p)\\) 与 \\((q, 1-q)\\)，联合均值与标准差方程求解新概率与两端极值节点。\n\n**长期预测与半衰期**：\\(T\\) 年后的预期利率是当前利率与长期目标 \\(\\theta\\) 的指数加权平均；**半衰期（half-life）** \\(\\tau = \\ln(2)/k\\) 衡量收敛一半距离所需的年数（\\(k\\) 越大半衰期越短）。\n\n**模型特性对比**：Vasicek 隐含**递减的波动率期限结构**（高估短期波率、低估长期波率），且外生冲击对短期利率影响更大、对长期影响更小（**非平行移动**）。\\(k\\) 越大表示经济新闻冲击越**短暂（short-lived）**；\\(k\\) 越小表示冲击越**持久（long-lived）**。",
        keyPoints: [
          "必记两公式：\\(E[r_T] = r_0 e^{-kT} + \\theta(1 - e^{-kT})\\) 以及半衰期 \\(\\tau = \\ln(2)/k\\)。",
          "Vasicek 与 Model 1 对比：**Model 1 平坦波率 + 平行移动**；**Vasicek 递减波率 + 非平行移动**。"
        ],
        figures: [
          {
            id: "fig_14_5",
            figNum: "Figure 14.5",
            titleZh: "Vasicek 模型第 1 期上下节点计算",
            captionZh: "r0=6.2%, k=0.03, 风险中性 theta=18%, 月度步长算得上节点 6.663%、下节点 5.796%。",
            kind: "original"
          },
          {
            id: "fig_14_6",
            figNum: "Figure 14.6",
            titleZh: "Vasicek 模型第 2 期上分支计算",
            captionZh: "从 6.663% 出发得 7.124% 与 6.258%。",
            kind: "original"
          },
          {
            id: "fig_14_7",
            figNum: "Figure 14.7",
            titleZh: "Vasicek 模型第 2 期下分支计算",
            captionZh: "从 5.796% 出发得 6.260% 与 5.394%，与上分支中节点 6.258% 不重合。",
            kind: "original"
          },
          {
            id: "fig_14_8",
            figNum: "Figure 14.8",
            titleZh: "Vasicek 非重组 2 期利率树",
            captionZh: "直观显示下-上路径（6.260%）略高于上-下路径（6.258%）。",
            kind: "original"
          },
          {
            id: "fig_14_9",
            figNum: "Figure 14.9",
            titleZh: "通过调整概率强制重组的 Vasicek 树",
            captionZh: "取中间节点均值 6.259%，改用概率 p、q 匹配均值与方差实现重组。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "Model 1、Model 2 与 Ho-Lee 短期利率过程",
        latex: "\\text{M1: } dr = \\sigma dw, \\qquad \\text{M2: } dr = \\lambda dt + \\sigma dw, \\qquad \\text{Ho-Lee: } dr = \\lambda(t) dt + \\sigma dw",
        meaning: "三者均假设利率服从正态分布且波动率恒定，漂移项依次从 0 升级为常数和时变函数。"
      },
      {
        name: "Vasicek 均值回归模型与长期目标",
        latex: "dr = k(\\theta - r)dt + \\sigma dw, \\qquad \\theta \\approx r_l + \\frac{\\lambda}{k}",
        meaning: "\\(k\\) 为均值回归速度，\\(\\theta\\) 为风险中性长期均值（包含风险溢价调整）。"
      },
      {
        name: "Vasicek T 年预期利率与半衰期",
        latex: "E[r_T] = r_0 e^{-kT} + \\theta(1 - e^{-kT}), \\qquad \\tau = \\frac{\\ln(2)}{k}",
        meaning: "\\(k\\) 越大，回归速度越快，半衰期越短，短期经济冲击消散越快。"
      }
    ],
    misconceptions: [
      {
        myth: "Model 1 与 Vasicek 模型都假设短期利率变动引发收益率曲线的平行移动。",
        reality: "错误！仅 Model 1（无均值回归）引发平行移动；Vasicek 具有均值回归，对短期影响大、对长期影响小，属于**非平行移动**。"
      },
      {
        myth: "Ho-Lee 模型假设漂移项为常数且是均衡模型，Model 2 比 Ho-Lee 更灵活。",
        reality: "全部颠倒！**Ho-Lee 允许时变漂移项**，是**无套利模型**，比常数漂移的 Model 2 灵活得多。"
      },
      {
        myth: "Vasicek 模型中的风险中性长期均值 \\(\\theta\\) 不包含任何风险溢价。",
        reality: "错！公式 \\(\\theta \\approx r_l + \\lambda/k\\) 明确将风险溢价（漂移项 \\(\\lambda\\)）吸收在 \\(\\theta\\) 之中。"
      }
    ],
    terms: [
      { zh: "无套利模型", en: "Arbitrage-Free Model", def: "通过校准时变参数（如 Ho-Lee 漂移）精确拟合当前市场债券价格的定价模型。" },
      { zh: "均衡模型", en: "Equilibrium Model", def: "基于宏观经济均衡设定少数常数参数（如 Model 2），不强制匹配市价，适用于相对价值分析。" },
      { zh: "Ho-Lee 模型", en: "Ho-Lee Model", def: "在正态恒定波动基础上引入可加时变漂移项 \\(\\lambda(t)\\) 的无套利短期利率模型。" },
      { zh: "Vasicek 模型", en: "Vasicek Model", def: "含均值回归漂移 \\(k(\\theta-r)\\) 的单因子正态利率模型，波动率递减、非平行移动。" },
      { zh: "半衰期", en: "Half-Life", def: "均值回归过程中利率从当前偏离位置回归一半距离至长期目标所需的年数 \\(\\ln(2)/k\\)。" }
    ]
  },

  // ==================== READING 15 ====================
  {
    id: 15,
    part: 4,
    partName: "利率期限模型、波动率微笑与 FRTB",
    titleZh: "R15 期限结构模型的艺术：波动率与分布",
    titleEn: "The Art of Term Structure Models: Volatility and Distribution",
    los: [
      { id: "LO 15.a", textZh: "描述具有时变波动率（time-dependent volatility）模型的短期利率过程。", textEn: "Describe the short-term rate process under a model with time-dependent volatility." },
      { id: "LO 15.b", textZh: "使用 Model 3 计算短期利率变动量及变动标准差的行为。", textEn: "Calculate the short-term rate change and determine the behavior of the standard deviation of the rate change using a model with time-dependent volatility." },
      { id: "LO 15.c", textZh: "评估时变波动率模型的有效性。", textEn: "Assess the efficacy of time-dependent volatility models." },
      { id: "LO 15.d", textZh: "描述 CIR 与对数正态模型下的短期利率过程。", textEn: "Describe the short-term rate process under the Cox-Ingersoll-Ross (CIR) and lognormal models." },
      { id: "LO 15.e", textZh: "使用 CIR 和对数正态模型计算短期利率变动并区分基点波动率与收益率波动率。", textEn: "Calculate the short-term rate change and describe the basis point volatility using the CIR and lognormal models." },
      { id: "LO 15.f", textZh: "描述含确定性漂移的对数正态模型与含均值回归的 Black-Karasinski 对数正态模型。", textEn: "Describe lognormal models with deterministic drift and mean reversion." }
    ],
    bigIdea: "上一章只改造了漂移项，假设波动率恒定且利率正态分布（可能变负）。本章全面升级**波动率与概率分布**：**Model 3** 让波动率随时间指数衰减（拟合 Cap/Floor）；**CIR 模型**让基点波动率与 \\(\\sqrt{r}\\) 成正比消除负利率；**对数正态模型**保持收益率波动率恒定、漂移变为**可乘的**，并延伸至 **Black-Karasinski** 均值回归对数正态树。",
    mindMapNodes: [
      { title: "Model 3（时变波动率）", items: ["通用：\\(dr = \\lambda(t)dt + \\sigma(t)dw\\)", "Model 3：\\(dr = \\lambda(t)dt + \\sigma e^{-\\alpha t} dw\\)", "特别适合定价多期利率期权（Caps / Floors）", "特定条件下终值分布可与 Vasicek 完全相同"] },
      { title: "CIR 模型（平方根）", items: ["\\(dr = k(\\theta - r)dt + \\sigma \\sqrt{r} dw\\)", "基点波动率 \\(= \\sigma\\sqrt{r}\\)（随利率**递减增速上升**）", "正漂移下利率**永不为负**、终值右偏", "缺陷：期权定价与正态/对数正态差异显著"] },
      { title: "对数正态确定性漂移", items: ["Model 4：\\(dr = ar dt + \\sigma r dw\\)", "对数形式：\\(d[\\ln(r)] = a(t)dt + \\sigma dw\\)", "收益率波动率 \\(\\sigma\\) 恒定，基点波率 \\(\\sigma r\\) 线性增", "漂移为**可乘的（multiplicative）**，永正"] },
      { title: "Black-Karasinski", items: ["对数正态 + 均值回归 + 时变波动率", "\\(d[\\ln(r)] = k(t)[\\ln\\theta(t) - \\ln(r)]dt + \\sigma(t)dw\\)", "树**不自然重组**", "通过调整时间步长 **\\(dt\\)** 强制树重组"] }
    ],
    causalChain: [
      { step: "升级为时变波动率", detail: "Model 3 用 \\(\\sigma e^{-\\alpha t}\\) 捕捉未来不同到期日的波动率变化，赋能利率上下限（Cap/Floor）定价。" },
      { step: "基点波率挂钩利率水平", detail: "高通胀波率大、零利率附近波率收敛，促使模型从常数波率转向 CIR（\\(\\sigma\\sqrt{r}\\)）与对数正态（\\(\\sigma r\\)）。" },
      { step: "区分可加 vs 可乘漂移", detail: "Ho-Lee 漂移可加（可能负利率）；对数正态树指数化后漂移可乘（利率恒正右偏）。" },
      { step: "融合回归与对数正态", detail: "Black-Karasinski 兼得非负、均值回归与时变波率，代价是需要动态调整 \\(dt\\) 实现重组。" }
    ],
    sections: [
      {
        num: "15.1",
        titleZh: "Model 3 时变波动率模型与 Cap/Floor 定价",
        titleEn: "Time-Dependent Volatility Models (Model 3)",
        summary: "将短期利率拓展至通用时变形式 \\(dr = \\lambda(t)dt + \\sigma(t)dw\\)（\\(\\sigma(t)\\) 可增可减也可恒定）。为便于操作，**Model 3** 设定指数衰减参数化：**\\(dr = \\lambda(t)dt + \\sigma e^{-\\alpha t} dw\\)**（\\(\\alpha > 0\\)，波动率自 \\(\\sigma\\) 指数衰减至 0）。\n\n**优势与对比**：极其适合为多期利率衍生品——**利率上限（Caps）与下限（Floors）**（由单期 caplet/floorlet 组成）定价。有趣的等价性：当初始波动率相等、Model 3 衰减率 \\(\\alpha\\) 等于 Vasicek 回归率 \\(k\\) 时，两者终值分布标准差完全相同；若 \\(\\lambda(t)\\) 再匹配 Vasicek 平均路径，两者终值分布完全一致。但区别依然鲜明：**Model 3 仍是平行移动模型**，用于**插值期权市场价格**；Vasicek 是**非平行移动**，更适合**固收估值与对冲**。",
        keyPoints: [
          "注意：时变波动率模型并不要求波动率必须随时间递增，它可增、可减、可恒定。",
          "批评意见：市场很难可靠预测遥远未来的短期波动率（折中做法是令波率趋近某个正稳态常数而非 0）。"
        ],
        figures: []
      },
      {
        num: "15.2",
        titleZh: "CIR 平方根模型与对数正态模型家族",
        titleEn: "CIR, Lognormal Drift & Black-Karasinski Models",
        summary: "前面模型共同缺陷是基点波动率独立于利率水平本身。现实中高通胀（高利率）期变动幅度更大，而近零利率下存在“零下限缓冲”压低波动。两大经典非负解决方案：\n1. **Cox-Ingersoll-Ross（CIR）模型**：\\(dr = k(\\theta - r)dt + \\sigma \\sqrt{r} dw\\)。参数 \\(\\sigma\\) 恒定，**基点波动率 \\(\\sigma\\sqrt{r}\\) 与利率平方根成正比**（以递减速度上升）。兼具均值回归与**非负右偏**特性；缺点是期权价格可能与正态/对数正态存在显著差异。\n2. **对数正态模型（Model 4）**：\\(dr = ar dt + \\sigma r dw\\)。其**收益率波动率（yield volatility）\\(\\sigma\\) 恒定**，而**基点波动率（basis point volatility）\\(\\sigma r\\) 与利率本身成线性正比**。\n\n进一步把对数正态写入二叉树（以 \\(\\ln r\\) 为节点）：\n- **含确定性漂移对数正态模型**：\\(d[\\ln(r)] = a(t)dt + \\sigma dw\\)。指数化还原为利率树后（Figure 15.3），**漂移项是可乘的（multiplicative）**，确保利率严格为正（对比 Ho-Lee 漂移为可加的 additive）。\n- **Black-Karasinski 模型（对数正态 + 均值回归）**：\\(d[\\ln(r)] = k(t)[\\ln\\theta(t) - \\ln(r)]dt + \\sigma(t)dw\\)。非常灵活，但**不自然重组**，需通过**重新校准时间步长 \\(dt\\)**（而非 Vasicek 的调整概率）强制节点重组。",
        keyPoints: [
          "必记基点波率对比：**正态/Ho-Lee/Vasicek = 常数 \\(\\sigma\\)**；**CIR = \\(\\sigma\\sqrt{r}\\)**；**对数正态 = \\(\\sigma r\\)**。",
          "必记强制重组对比：**Vasicek** 调整上下移动**概率 (p, q)**；**Black-Karasinski** 调整时间步长 **\\(dt\\)**。"
        ],
        figures: [
          {
            id: "fig_15_1",
            figNum: "Figure 15.1",
            titleZh: "10 年后正态、CIR 与对数正态终值分布对比",
            captionZh: "相同均值与标准差下，正态左尾穿越 0% 出现负利率；CIR 与对数正态均严格非负且呈右偏。",
            kind: "original"
          },
          {
            id: "fig_15_2",
            figNum: "Figure 15.2",
            titleZh: "含确定性漂移对数正态模型（对数空间）二叉树",
            captionZh: "在 ln(r) 空间内结构类似 Ho-Lee，节点间可加。",
            kind: "original"
          },
          {
            id: "fig_15_3",
            figNum: "Figure 15.3",
            titleZh: "指数化还原后的对数正态利率树（可乘漂移）",
            captionZh: "所有节点乘以指数项 e^{(a1+a2)dt}，确保利率永远为正。",
            kind: "original"
          },
          {
            id: "fig_15_4",
            figNum: "Figure 15.4",
            titleZh: "Black-Karasinski 对数正态均值回归利率树",
            captionZh: "包含时变回归速度 k(t)、时变均值与时变波率，须调整 dt 才能强制重组。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "Model 3 时变波动率模型",
        latex: "dr = \\lambda(t)dt + \\sigma e^{-\\alpha t} dw",
        meaning: "初始波动率 \\(\\sigma\\) 随时间按速率 \\(\\alpha > 0\\) 指数衰减趋向 0。"
      },
      {
        name: "CIR 与对数正态（Model 4）对比",
        latex: "\\text{CIR: } dr = k(\\theta - r)dt + \\sigma\\sqrt{r}\\,dw, \\qquad \\text{Lognormal: } dr = ar\\,dt + \\sigma r\\,dw",
        meaning: "CIR 基点波率 \\(\\sigma\\sqrt{r}\\) 随利率根号递增；对数正态收益率波率 \\(\\sigma\\) 恒定，基点波率 \\(\\sigma r\\) 线性递增。"
      },
      {
        name: "对数正态漂移与 Black-Karasinski（对数形式）",
        latex: "d[\\ln(r)] = a(t)dt + \\sigma dw, \\qquad d[\\ln(r)] = k(t)[\\ln\\theta(t) - \\ln(r)]dt + \\sigma(t)dw",
        meaning: "前者对应可乘漂移；后者融合均值回归与时变波动率，需通过调整 \\(dt\\) 重组。"
      },
      {
        name: "Black-Karasinski 重组条件（调 dt）",
        latex: "k(2) = \\frac{1}{dt_2}\\left[1 - \\frac{\\sigma(2)\\sqrt{dt_2}}{\\sigma(1)\\sqrt{dt_1}}\\right]",
        meaning: "选定 \\(dt_1\\) 后反解 \\(dt_2\\)，即可强制第 2 期树节点重合。"
      }
    ],
    misconceptions: [
      {
        myth: "在 CIR 模型中，基点波动率与利率水平本身成正比（而非平方根），且收益率波动率为常数。",
        reality: "混淆了对数正态与 CIR！基点波率与利率**本身**成正比且收益率波率恒定的是**对数正态模型**；CIR 的基点波率与利率**平方根**成正比。"
      },
      {
        myth: "Ho-Lee 模型与对数正态模型的漂移项都是可乘的。",
        reality: "错误！**Ho-Lee 漂移是可加的（additive）**，**对数正态模型漂移是可乘的（multiplicative）**。"
      },
      {
        myth: "Black-Karasinski 模型天然产生重组二叉树，无需额外调整。",
        reality: "错！它不自然重组，必须重新校准时间步长 **\\(dt\\)** 才能强制重组。"
      }
    ],
    terms: [
      { zh: "Model 3", en: "Model 3 (Time-Dependent Volatility)", def: "含时变漂移和指数衰减波动率的模型，特别适用于定价利率上限与下限。" },
      { zh: "CIR 模型", en: "Cox-Ingersoll-Ross (CIR) Model", def: "基点波动率与短期利率平方根成正比、具备均值回归且避免负利率的模型。" },
      { zh: "基点波动率 vs 收益率波动率", en: "Basis Point vs Yield Volatility", def: "基点波动率度量利率绝对变动标准差（如 \\(\\sigma\\sqrt{r}\\) 或 \\(\\sigma r\\)）；收益率波动率度量相对变动比例。" },
      { zh: "Black-Karasinski 模型", en: "Black-Karasinski Model", def: "将对数正态分布与均值回归、时变波动率结合的高度灵活模型，须调整 \\(dt\\) 重组。" }
    ]
  },

  // ==================== READING 16 ====================
  {
    id: 16,
    part: 4,
    partName: "利率期限模型、波动率微笑与 FRTB",
    titleZh: "R16 Vasicek 与 Gauss+ 多因子模型",
    titleEn: "The Vasicek and Gauss+ Models",
    los: [
      { id: "LO 16.a", textZh: "描述 Gauss+ 模型的三因子级联结构及其复刻实证利率动态的含义。", textEn: "Describe the structure of the Gauss+ model and discuss the implications of this structure for the model's ability to replicate empirically observed interest rate dynamics." },
      { id: "LO 16.b", textZh: "对比 Vasicek 单因子模型与 Gauss+ 多因子模型的动态、特征与应用场景。", textEn: "Compare and contrast the dynamics, features, and applications of the Vasicek model and the Gauss+ model." },
      { id: "LO 16.c", textZh: "使用 Gauss+ 模型计算短期、中期与长期利率因子的变动。", textEn: "Calculate changes in the short-term, medium-term, and long-term interest rate factors under the Gauss+ model." },
      { id: "LO 16.d", textZh: "解释如何从实证数据中分阶段估计 Gauss+ 模型参数。", textEn: "Explain how the parameters of the Gauss+ model can be estimated from empirical data." }
    ],
    bigIdea: "单因子 Vasicek 模型虽然简洁，但只有一个波动率参数，无法复刻现实中**“短端低、中端高、长端回落”的驼峰型（hump-shaped）波动率期限结构**。**Gauss+ 模型**以极其直观优雅的**三因子级联均值回归结构**破解难题：政策短期利率 \\(r_t\\) 快速追随中期周期因子 \\(m_t\\)，\\(m_t\\) 渐进追随长期趋势因子 \\(l_t\\)，\\(l_t\\) 缓慢回归至唯一固定目标 \\(\\mu\\)。",
    mindMapNodes: [
      { title: "三因子级联结构", items: ["短期利率 \\(r_t\\)：央行政策利率（**无独立随机项**）", "中期因子 \\(m_t\\)：经济周期/货币政策（双冲击+相关 \\(\\rho\\)）", "长期因子 \\(l_t\\)：长期通胀与生产率（受 \\(dw^1\\) 驱动）", "唯一常数目标 \\(\\mu\\)：含预期与风险溢价"] },
      { title: "速度排序与驼峰波率", items: ["回归速度：**\\(\\alpha_r > \\alpha_m > \\alpha_l\\)**", "短端低波（政策钉住）、中端高波、长端衰减", "完美复刻实证观测到的**驼峰型**波动率曲线", "可兼容债券、互换及 Cap/Floor 等衍生品定价"] },
      { title: "Vasicek vs Gauss+", items: ["因子数：单因子 vs 三因子级联", "波动率：常数（单调递减曲线） vs **驼峰型**", "历史贴合度：有限 vs 高度贴合", "应用：简单债与基础对冲 vs 衍生品/自营/风控"] },
      { title: "六步分阶段参数估计", items: ["比全最大似然估计（MLE）更易实施", "1-3 步：选短率代理 -> 回归 -> 校准 \\(\\alpha_r, \\alpha_m, \\alpha_l\\)", "4-5 步：匹配波动率期限结构 -> 定 \\(\\sigma_m, \\sigma_l, \\rho\\)", "6 步：最小化收益率误差平方和 -> 定 \\(\\mu\\)"] }
    ],
    causalChain: [
      { step: "突破单因子局限", detail: "Vasicek 单一波动率参数无法贴合整条收益率与波动率曲线，且忽略宏观政策周期。" },
      { step: "搭建三因子级联", detail: "令 \\(r_t \\to m_t \\to l_t \\to \\mu\\)，仅中期与长期因子引入随机冲击且通过 \\(\\rho\\) 关联。" },
      { step: "模拟三因子一步变动", detail: "依次代入 \\(dw^1, dw^2\\) 与回归速度 \\(\\alpha_r, \\alpha_m, \\alpha_l\\) 推进各因子月度演化。" },
      { step: "分阶段从数据校准", detail: "先用回归定回归速度，再用波率曲线定 \\(\\sigma, \\rho\\)，最后最小二乘定长期目标 \\(\\mu\\)。" }
    ],
    sections: [
      {
        num: "16.1",
        titleZh: "Gauss+ 三因子级联结构与 Vasicek 全面对比",
        titleEn: "Gauss+ Cascade Structure vs Vasicek",
        summary: "**Gauss+ 模型**将单因子 Vasicek 扩展为三个相互咬合的级联因子：\n- **短期利率 \\(r_t\\)**（代理央行隔夜政策利率，如联邦基金利率）：**没有直接的随机扰动项**，只以最快速度 \\(\\alpha_r\\) 向中期因子 \\(m_t\\) 均值回归（体现央行盯住短端目标利率）。\n- **中期因子 \\(m_t\\)**（反映经济周期与货币政策效应）：以适中速度 \\(\\alpha_m\\) 向长期因子 \\(l_t\\) 回归，并同时受 \\(dw_t^1\\) 与独立 \\(dw_t^2\\) 驱动（相关系数为 \\(\\rho\\)）。\n- **长期因子 \\(l_t\\)**（反映长期通胀与生产率预期）：以最慢速度 \\(\\alpha_l\\) 向**唯一固定常数目标 \\(\\mu\\)** 回归，受 \\(dw_t^1\\) 驱动。\n\n注意：**\\(m_t\\) 与 \\(l_t\\) 并非直接对应某个具体的远期利率**，而是共同驱动 \\(r_t\\) 分布的潜因子。凭借该结构，Gauss+ 能复刻**短端低波动、中端高波动、长端缓慢回落的“驼峰型（hump-shaped）”波动率期限结构**，且既保持数学可处理性与经济直观性，又能同时一致定价基础债券与利率期权。",
        keyPoints: [
          "必记三因子方程差异：\\(dr_t\\) **没有随机项 \\(dw\\)**；\\(dm_t\\) 含 \\(\\rho dw^1 + \\sqrt{1-\\rho^2} dw^2\\)；\\(dl_t\\) 含 \\(\\sigma_l dw^1\\)。",
          "回归速度实证顺序：**\\(\\alpha_r (1.0547) > \\alpha_m (0.6358) > \\alpha_l (0.0165)\\)**（长期半衰期高达 \\(\\ln(2)/0.0165 = 42.01\\) 年！）。"
        ],
        figures: [
          {
            id: "fig_16_1",
            figNum: "Figure 16.1",
            titleZh: "Vasicek 模型与 Gauss+ 模型核心差异对照表",
            captionZh: "从动态结构、均值回归方式、波动率曲线、历史贴合度与应用场景五维度全面对比两模型。",
            kind: "original"
          },
          {
            id: "gen_16_gauss_cascade",
            figNum: "补充图 16.1",
            titleZh: "Gauss+ 三因子级联机制与驼峰型波动率曲线",
            captionZh: "左图直观展示 r_t -> m_t -> l_t -> mu 的级联回归链路；右图对比 Model 1 平坦、Vasicek 递减与 Gauss+ 驼峰型波动率期限结构。",
            kind: "generated"
          }
        ]
      },
      {
        num: "16.2",
        titleZh: "Gauss+ 数值模拟与六步分阶段参数估计",
        titleEn: "Simulating Gauss+ Factors & Empirical Calibration",
        summary: "**原书模拟算例**（参数：\\(\\alpha_r=1.0547, \\alpha_m=0.6358, \\alpha_l=0.0165, \\sigma_m=1.092\\%, \\sigma_l=0.964\\%, \\rho=0.212, \\mu=10.555\\%\\)；初值 \\(r_t=4.50\\%, m_t=5.25\\%, l_t=4.00\\%, dt=0.083\\)）：模拟得 \\(dw^1=0.1585, dw^2=-0.2737\\)，代入方程计算三因子增量即可推进至下一月状态（\\(r_{t+1} \\approx 4.57\\%, m_{t+1} \\approx 4.73\\%, l_{t+1} \\approx 4.16\\%\\)）。\n\n**六步分阶段估计法**（比传统全联合最大似然估计 MLE **更易于实施**）：\n1. 选取短期利率代理变量（如联邦基金利率）。\n2. 将**短期利率变动**对**中期（如 2Y）与长期（如 10Y）利率变动**做回归。\n3. 寻找能复刻第 2 步敏感性的回归速度 **\\(\\alpha_r, \\alpha_m, \\alpha_l\\)**（回归系数仅依赖回归速度、不依赖波动率）。\n4. 从市场数据提取波动率期限结构。\n5. 校准波动率与相关参数 **\\(\\sigma_m, \\sigma_l, \\rho\\)** 以匹配第 4 步波动率曲线。\n6. 最小化观测收益率与模型估计收益率的**误差平方和**，确定长期目标 **\\(\\mu\\)**。",
        keyPoints: [
          "牢记六步对应关系：**回归定 \\(\\alpha\\)** -> **匹配波率曲线定 \\(\\sigma_m, \\sigma_l, \\rho\\)** -> **最小化收益率误差平方和定 \\(\\mu\\)**。",
          "在计算题中求解 3 个月后预期 \\(r_t\\) 时，可以直接用单步方程 \\(dr_t = -\\alpha_r (r_t - m_t) dt\\)（如 \\(dt=0.25\\)）计算。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "Gauss+ 三因子级联随机微分方程",
        latex: "\\begin{aligned} dr_t &= -\\alpha_r (r_t - m_t) dt \\\\ dm_t &= -\\alpha_m (m_t - l_t) dt + \\sigma_m \\left(\\rho\\,dw_t^1 + \\sqrt{1-\\rho^2}\\,dw_t^2\\right) \\\\ dl_t &= -\\alpha_l (l_t - \\mu) dt + \\sigma_l\\,dw_t^1 \\end{aligned}",
        meaning: "\\(\\alpha_r, \\alpha_m, \\alpha_l > 0\\)，\\(dw_t^1\\) 与 \\(dw_t^2\\) 相互独立且服从 \\(N(0, \\sqrt{dt})\\)；仅 \\(\\mu\\) 为固定常数。"
      },
      {
        name: "长期因子半衰期（与 Vasicek 形式相同）",
        latex: "\\tau_l = \\frac{\\ln(2)}{\\alpha_l}",
        meaning: "由于 \\(\\alpha_l\\) 极小（如 0.0165），长期因子的半衰期往往长达数十年（约 42 年）。"
      }
    ],
    misconceptions: [
      {
        myth: "Gauss+ 模型中短期利率向中期、中期向长期的回归速度相等，且长期因子独立于中期因子。",
        reality: "双重错误！实证中速度差异显著（\\(\\alpha_r > \\alpha_m > \\alpha_l\\)）；且 \\(m_t\\) 与 \\(l_t\\) 共同受 \\(dw^1\\) 影响，通过相关系数 \\(\\rho\\) **相互关联**。"
      },
      {
        myth: "在分阶段估计中，应通过匹配波动率期限结构来估计长期目标 \\(\\mu\\)。",
        reality: "错误！匹配波动率期限结构估计的是 **\\(\\sigma_m, \\sigma_l, \\rho\\)**；长期目标 **\\(\\mu\\)** 是通过**最小化收益率误差平方和**确定的。"
      },
      {
        myth: "尽管 Gauss+ 拟合实证更好，但它的假设缺乏直观性且完全丧失可处理性。",
        reality: "恰好相反！Gauss+ 的三因子经济含义（政策利率/周期/长期趋势）非常直观，且分阶段估计使其具有良好可实施性。"
      }
    ],
    terms: [
      { zh: "Gauss+ 模型", en: "Gauss+ Model", def: "由短期、中期、长期三个级联均值回归因子组成的多因子利率期限结构模型。" },
      { zh: "驼峰型波动率", en: "Hump-Shaped Volatility", def: "短端低、中端高、长端回落的实证波动率期限结构，Gauss+ 能准确复刻。" },
      { zh: "中期因子", en: "Medium-Term Factor (m_t)", def: "代表商业周期与货币政策效应的潜因子，承上启下连接短期政策利率与长期趋势。" },
      { zh: "长期目标水平", en: "Long-Term Target (mu)", def: "Gauss+ 模型中唯一的固定常数目标，融合长期利率预期与风险溢价。" }
    ]
  },

  // ==================== READING 17 ====================
  {
    id: 17,
    part: 4,
    partName: "利率期限模型、波动率微笑与 FRTB",
    titleZh: "R17 波动率微笑",
    titleEn: "Volatility Smiles",
    los: [
      { id: "LO 17.a", textZh: "描述波动率微笑（volatility smile）与波动率偏斜（volatility skew）。", textEn: "Describe a volatility smile and volatility skew." },
      { id: "LO 17.b", textZh: "解释看涨-看跌平价关系（put-call parity）对看涨与看跌期权隐含波动率的含义。", textEn: "Explain the implications of put-call parity on the implied volatility of call and put options." },
      { id: "LO 17.c", textZh: "比较波动率微笑（或偏斜）形状与底层资产隐含分布及期权定价之间的关系。", textEn: "Compare the shape of the volatility smile (or skew) to the shape of the implied distribution of the underlying asset price and to the pricing of options." },
      { id: "LO 17.d", textZh: "描述外汇汇率分布的特征及其对期权价格和隐含波动率的含义。", textEn: "Describe characteristics of foreign exchange rate distributions and their implications on option prices and implied volatility." },
      { id: "LO 17.e", textZh: "描述股票期权与外汇期权的波动率微笑形态及可能成因。", textEn: "Describe the volatility smile for equity options and foreign currency options and provide possible explanations for its shape." },
      { id: "LO 17.f", textZh: "描述刻画波动率微笑的替代方法（\\(K, K/F_0, \\Delta\\)）。", textEn: "Describe alternative ways of characterizing the volatility smile." },
      { id: "LO 17.g", textZh: "描述波动率期限结构与波动率曲面（volatility surface）及其在期权定价中的应用。", textEn: "Describe volatility term structures and volatility surfaces and how they may be used to price options." },
      { id: "LO 17.h", textZh: "解释波动率微笑对期权希腊字母风险度量和最小方差 Delta 的影响。", textEn: "Explain the impact of the volatility smile on the calculation of an option's Greek letter risk measures." },
      { id: "LO 17.i", textZh: "解释单一资产重大价格跳跃（price jump）对波动率微笑形态的影响（皱眉）。", textEn: "Explain the impact of a single asset price jump on a volatility smile." }
    ],
    bigIdea: "如果 BSM 模型的恒定波动率与对数正态假设完全正确，同一标的所有期权的隐含波动率应是一条水平直线。然而现实市场反驳了它：**外汇期权呈 U 型“微笑”**（双侧肥尾，因波动率跳跃）；**股票期权呈右下倾斜的“假笑/偏斜”**（肥左尾瘦右尾，因**杠杆效应**与**崩盘恐惧症**）；**重大事件前呈倒 U 型“皱眉”**（双峰分布）。把不同行权价的微笑与不同到期日的期限结构拼起来，就构成交易员报价的**隐含波动率曲面**。",
    mindMapNodes: [
      { title: "看涨-看跌平价推论", items: ["\\(p_{mkt} - p_{BSM} = c_{mkt} - c_{BSM}\\)", "同标的/同行权价/同到期：偏离金额完全相等", "欧式看涨与看跌期权**隐含波动率完全相同**", "平价为无套利关系，不依赖对数正态假设"] },
      { title: "外汇微笑 vs 股票假笑", items: ["外汇（U 型微笑）：非平值 > 平值（**左肥右也肥**）", "外汇成因：波动率非常数 + 汇率经常跳跃", "股票（偏斜/假笑）：低行权价 > 高行权价（**左肥右瘦**）", "股票成因：**杠杆效应**（异方差）+ **崩盘恐惧症**"] },
      { title: "替代刻画与波动率曲面", items: ["横轴可替换为：\\(K\\)（不稳定）、\\(K/F_0\\)（降期限依赖）、\\(\\Delta\\)", "期限结构：短期波率低则上倾，高则下倾（均值回归）", "波动率曲面 = 微笑 + 期限结构（二维插值报价）", "定价应取市场最相似期权隐含波率"] },
      { title: "希腊字母与价格跳跃", items: ["股价变动引发沿曲线移动 + 整条曲线反向平移", "**整条曲线平移效应主导**沿曲线移动", "最小方差 Delta < BSM Delta（因股价与波率负相关）", "单一重大跳跃（双峰分布）-> **波动率皱眉（frown）**"] }
    ],
    causalChain: [
      { step: "平价锁死同价位隐波一致", detail: "欧式看涨与看跌期权市价相对 BSM 偏离相等，故同一 K 与 T 必有相同隐含波动率。" },
      { step: "反推隐含风险中性分布", detail: "从市场微笑/偏斜形状对比对数正态分布，直接判断哪一侧尾部更肥（左肥/右肥/双肥）。" },
      { step: "拼接曲面实现一致报价", detail: "用 K/F0 或 Delta 刻画微笑并结合期限结构形成曲面，通过双线性插值为任意非标期权定价。" },
      { step: "修正希腊字母与跳跃皱眉", detail: "计入股价-波率负相关修正为最小方差 Delta，并理解事件驱动双峰跳跃将微笑翻转为皱眉。" }
    ],
    sections: [
      {
        num: "17.1",
        titleZh: "看涨-看跌平价、外汇微笑与股票偏斜",
        titleEn: "Put-Call Parity, FX Smile & Equity Skew",
        summary: "**看涨-看跌平价（Put-Call Parity）**是无套利均衡关系，无论资产是否服从对数正态均成立。两式相减立得 **\\(p_{mkt} - p_{BSM} = c_{mkt} - c_{BSM}\\)**，意味着对于**相同行权价与到期日**的欧式看涨和看跌期权，市价偏离 BSM 理论价的金额完全相同，因此两者的**隐含波动率完全相等**。\n\n**外汇期权波动率微笑（Figure 17.1）**：深实值与深虚值（即非平值）期权隐含波动率**高于**平值期权，形成 U 型“微笑”。这映射出交易员认为汇率**隐含分布左尾更肥、右尾也更肥**（极端波动概率高于对数正态）。成因是汇率波动率并非恒定且频繁跳跃。随着期权**到期期限延长，外汇微笑变得不那么明显**。\n\n**股票期权波动率偏斜/假笑（Figure 17.2）**：呈右下倾斜曲线——低行权价（实值看涨、虚值看跌）隐含波动率**高于**高行权价（虚值看涨、实值看跌）。这映射出股票**隐含分布左尾更肥、右尾更瘦**（即左偏：暴跌概率高于暴涨）。两大经典成因：\n1. **杠杆效应（Leverage）**：股价下跌时权益占比下降、公司债务杠杆上升，推高实际波动率（异方差性）；股价上涨时杠杆下降。\n2. **崩盘恐惧症（Crashophobia，Rubinstein）**：1987 年股灾后投资者恐惧再次暴跌，抢购深度虚值看跌期权推高其价格与隐波（注意：它解释的是**市场对暴跌概率的恐惧溢价**，而非声称实际波动率必然上升）。",
        keyPoints: [
          "必记定价偏差：若忽略股票偏斜而强行用平值（或恒定）波动率估值，**低行权价期权（ITM Call / OTM Put）将被严重低估**；若改用隐含分布估股票多头 ES，**ES 将高于正态估计值**。",
          "必记反向对比：与隐含分布相比，若强行采用对数正态分布，则 **外汇深度虚值看涨期权定价偏低**，而 **股票深度虚值看涨期权定价偏高**！"
        ],
        example: {
          title: "利用看涨-看跌平价反推看跌期权市场价",
          given: "同 K、同 T 欧式看涨期权市价 \\(\\$3.00\\)、BSM 理论价 \\(\\$3.50\\)；看跌期权 BSM 理论价 \\(\\$2.00\\)。",
          solution: "由 \\(p_{mkt} - p_{BSM} = c_{mkt} - c_{BSM}\\)，得 \\(p_{mkt} - 2.00 = 3.00 - 3.50 = -0.50\\)，故 \\(p_{mkt} = \\$1.50\\)。"
        },
        figures: [
          {
            id: "fig_17_1",
            figNum: "Figure 17.1",
            titleZh: "外汇期权波动率微笑（U 型曲线）",
            captionZh: "平值期权隐含波动率最低，向两侧深实值与深虚值逐渐升高，对应双尾肥于对数正态。",
            kind: "original"
          },
          {
            id: "fig_17_2",
            figNum: "Figure 17.2",
            titleZh: "股票期权波动率偏斜/假笑（右下倾斜）",
            captionZh: "低行权价隐含波动率显著高于高行权价，对应左尾肥、右尾瘦的左偏隐含分布。",
            kind: "original"
          }
        ]
      },
      {
        num: "17.2",
        titleZh: "替代刻画、波动率曲面、希腊字母与价格跳跃",
        titleEn: "Alternative Measures, Surfaces, Greeks & Jumps",
        summary: "**替代刻画方法**（替换横轴 \\(K/S_0\\)）：（1）仅用行权价 \\(K\\)（依赖现货价格，微笑不稳定）；（2）用 **\\(K/F_0\\)**（以远期价格代替现货，降低微笑对**到期期限**的依赖性）；（3）用期权 **Delta**（可拓展至非欧/美式期权）。\n\n**波动率期限结构与曲面**：期限结构列示平值期权隐波随到期日的变化（短波低时通常上倾，短波高时通常下倾）。将各期限微笑拼接成二维表格即**波动率曲面（volatility surface）**，实务中对任意非标期限与行权价采用双线性插值生成报价。\n\n**对希腊字母的影响**：股价上升时同时发生两股力量：（1）沿倾斜曲线向左移动导致 \\(K/S_0\\) 下降、隐波**上升**；（2）因股价与波动率负相关，**整条微笑曲线向下平移**。实践中**第二种效应（整条曲线平移）主导第一种效应**！将曲线平移纳入考量所得的 **最小方差 Delta（minimum variance delta）低于 BSM Delta**。\n\n**单一资产价格跳跃（Figure 17.3）**：若市场预期重大消息（如药企审批、技术发布）将引发大幅单次上跳或下跳，底层价格变为**双峰分布（bimodal）**，结果**平值期权隐含波动率高于非平值**，形成倒 U 型的**波动率皱眉（volatility frown）**。",
        keyPoints: [
          "实务按市值计价期权时，应为每一期权选用**市场上最相似期权的隐含波动率**（不能全用平值或历史波率）。",
          "必记：BSM Delta **高于**最小方差 Delta；整条曲线平移主导沿曲线移动。"
        ],
        figures: [
          {
            id: "fig_17_3",
            figNum: "Figure 17.3",
            titleZh: "单一重大价格跳跃引发的波动率皱眉（Frown）",
            captionZh: "双峰分布导致平值期权隐含波动率高于两侧实值与虚值期权，形态与微笑相反。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "看涨-看跌平价与市场价格偏离恒等式",
        latex: "c - p = S_0 e^{-qt} - X e^{-rT} \\implies p_{mkt} - p_{BSM} = c_{mkt} - c_{BSM}",
        meaning: "相同执行价与到期日的欧式看涨、看跌期权相对 BSM 的偏离金额完全相等，故隐含波动率必相等。"
      },
      {
        name: "波动率曲面双线性插值示意",
        latex: "\\sigma(T, m) = \\text{LinearInterp}\\left[\\sigma(T_1, m_1), \\sigma(T_1, m_2), \\sigma(T_2, m_1), \\sigma(T_2, m_2)\\right]",
        meaning: "给定目标到期日 \\(T\\) 与价值状态 \\(m = K/S_0\\)，先沿行权价方向插值，再沿期限方向插值。"
      }
    ],
    misconceptions: [
      {
        myth: "外汇期权呈现波动率微笑是因为平值期权的隐含波动率高于非平值期权。",
        reality: "恰恰相反！外汇微笑是**非平值期权**隐含波动率高于平值期权；平值更高的是价格跳跃导致的**波动率皱眉（frown）**。"
      },
      {
        myth: "股票隐含波动率呈右下倾斜，表明其隐含分布左尾更肥且右尾也更肥。",
        reality: "错误！外汇微笑才是双尾肥；股票偏斜（左高右低）对应的是**左尾更肥、右尾更瘦**（暴跌概率大、暴涨概率小）。"
      },
      {
        myth: "最小方差 Delta 会高于标准 BSM Delta，且股价变动沿既有微笑曲线移动占主导。",
        reality: "全部颠倒！因股价与波动率负相关，**整条曲线平移主导沿曲线移动**，导致**BSM Delta 高于最小方差 Delta**。"
      }
    ],
    terms: [
      { zh: "波动率微笑", en: "Volatility Smile", def: "非平值期权隐含波动率高于平值期权的 U 型曲线，常见于外汇期权（双尾肥）。" },
      { zh: "波动率偏斜/假笑", en: "Volatility Skew / Smirk", def: "低行权价隐含波动率高于高行权价的右下倾斜曲线，常见于股票期权（左肥右瘦）。" },
      { zh: "崩盘恐惧症", en: "Crashophobia", def: "1987 年股灾后 Rubinstein 提出的假说：交易员畏惧再次暴跌而推高虚值看跌期权溢价。" },
      { zh: "波动率曲面", en: "Volatility Surface", def: "将波动率微笑与波动率期限结构合二为一的二维表格/曲面，用于跨行权价与跨期限报价。" },
      { zh: "最小方差 Delta", en: "Minimum Variance Delta", def: "纳入隐含波动率随股价反向平移效应后的 Delta，数值低于标准 BSM Delta。" },
      { zh: "波动率皱眉", en: "Volatility Frown", def: "重大事件引发双峰价格跳跃时，平值隐波高于非平值的倒 U 型曲线。" }
    ]
  },

  // ==================== READING 18 ====================
  {
    id: 18,
    part: 4,
    partName: "利率期限模型、波动率微笑与 FRTB",
    titleZh: "R18 交易账簿基本审查（FRTB）",
    titleEn: "Fundamental Review of the Trading Book",
    los: [
      { id: "LO 18.a", textZh: "描述 FRTB 下巴塞尔市场风险资本计算框架的变革及其动因。", textEn: "Describe the changes to the Basel framework for calculating market risk capital under FRTB and the motivations for these changes." },
      { id: "LO 18.b", textZh: "对比 FRTB 为不同资产类别设定的五档流动性期限，并解释如何计算流动性调整后的预期亏空。", textEn: "Compare the various liquidity horizons proposed by the FRTB for different asset classes and explain how a bank can calculate its expected shortfall using the various horizons." },
      { id: "LO 18.c", textZh: "解释 FRTB 在交易账簿 vs 银行账簿分类、回测、损益归因、信用风险与证券化方面的修订。", textEn: "Explain the FRTB revisions in: trading vs banking book classification; backtesting, P&L attribution, credit risk, and securitizations." }
    ],
    bigIdea: "2007-2009 年危机暴露了 Basel I/II.5 依赖 **10 日 99% VaR** 忽略极端尾部风险、忽视不同资产流动性差异、以及银行借交易账簿与银行账簿界限模糊搞监管套利的三大硬伤。**FRTB** 由此推出三大革命：（1）弃用 VaR + 压力 VaR，改用单一的 **97.5% 压力预期亏空（ES）**；（2）引入 **5 档流动性期限（10/20/40/60/120 天）**与嵌套瀑布聚合公式；（3）设立严格的**双标准账簿边界、交易台级回测/PLA 归因与证券化回归标准法**。",
    mindMapNodes: [
      { title: "从 VaR 走向 97.5% ES", items: ["Basel I：10 日 99% VaR（近 1-4 年数据）", "Basel II.5：叠加 250 日压力 VaR + IRC + CRM", "FRTB：**废除压力 VaR**，单用 97.5% **压力 ES**", "正态下 99% VaR(2.326) \\(\\approx\\) 97.5% ES(2.338)"] },
      { title: "五档流动性期限（LH）", items: ["10、20、40、60、120 天（废除统一 10 天）", "大盘股 10d、小盘股/IG 主权 20d、IG 公司/FX 波率 40d", "HY 公司/利率波率 60d、**信用利差波率 120d**", "IMA 嵌套瀑布公式按 \\(\\sqrt{\\Delta LH/10}\\) 缩放"] },
      { title: "账簿边界与防套利", items: ["交易账簿双重标准：**能够交易** + **交易台管理风险**", "禁止随意重分类（仅限极端情形如全行会计变更）", "即使允许重分类，**资本降低益处不予认可**", "即便获批 IMA，也须跑标准法作为资本底线"] },
      { title: "回测、PLA 与信用/证券化", items: ["不回测压力 ES；改测 1 日 VaR（12 个月）", "超限阈值：99% > 12 次 或 97.5% > 30 次转标准法", "PLA 双指标：均值比 \\(\\pm 10\\%\\) 内，方差比 < 20%", "IDR（99.9% 1Y VaR）；CRM 取消内部模型转标准法"] }
    ],
    causalChain: [
      { step: "直击旧框架尾部盲区", detail: "VaR 只问“最坏可能亏多少门槛”，不问“一旦爆雷到底亏多少”，促使 FRTB 改用 97.5% 压力 ES。" },
      { step: "按流动性分层计量风险", detail: "流动性越差的风险因子平仓越慢，赋予更长流动性期限并通过嵌套瀑布公式合成总 ES。" },
      { step: "堵死账簿间监管套利", detail: "用“可交易 + 交易台管理”双准则划清交易/银行账簿，严禁重分类套利且锁定旧资本要求。" },
      { step: "强化交易台模型问责", detail: "通过 1 日 VaR 回测、PLA 损益归因双指标检验模型质量，不达标即强行打回标准法。" }
    ],
    sections: [
      {
        num: "18.1",
        titleZh: "从 Basel I/II.5 到 FRTB：97.5% 压力预期亏空",
        titleEn: "Basel I, II.5 & FRTB Transition to 97.5% Stressed ES",
        summary: "巴塞尔市场风险监管资本经历三代演进：\n- **Basel I**：采用 **10 日 99% VaR**（基于近期 1-4 年市场数据）。\n- **Basel II.5**：在 10 日 99% VaR 之外**额外叠加 250 日压力 VaR（stressed VaR）**（银行自选对自身组合最艰难的 250 日窗口），并增设 IRC 与 CRM。\n- **FRTB（2012 提出、2014 细化）**：**彻底放弃将 VaR 与压力 VaR 相加的做法**，仅采用基于 250 日压力窗口的 **97.5% 压力预期亏空（Stressed ES）**。\n\n为什么是 97.5% ES？正态分布下，99% VaR 为 \\(\\mu + 2.326\\sigma\\)，而 97.5% ES 为 \\(\\mu + 2.338\\sigma\\)，两者几乎相等；然而一旦遇到**肥尾分布**，97.5% ES 会远高于 99% VaR，精准捕捉尾部惨重损失！\n\n**离散违约例题（Figure 18.1）**：9.5 亿美元债券组合违约率 2%。在 95% 置信水平下，95% VaR 仅显示 **\\(\\$0\\)** 损失；但 95% ES 计算的是 5% 尾部内 2/5=40% 的全额违约概率，即 **\\(0.40 \\times 950 = \\$380\\text{M}\\)**！",
        keyPoints: [
          "高频错误选项：**“FRTB 要求在 ES 之外额外加上压力 VaR”**——错！那是 Basel II.5 的做法，FRTB 只用压力 ES。",
          "正态分布下 99% VaR（2.326）与 97.5% ES（2.338）数值非常接近，**肥尾下 97.5% ES 才显著更高**。"
        ],
        figures: [
          {
            id: "fig_18_1",
            figNum: "Figure 18.1",
            titleZh: "9.5 亿美元债券组合离散违约表（VaR=0 vs ES=3.8 亿）",
            captionZh: "2% 违约率下 95% VaR 掩盖了全部损失（$0），而 95% ES 精准揭示尾部平均损失达 3.8 亿美元。",
            kind: "original"
          },
          {
            id: "gen_18_frtb_waterfall",
            figNum: "补充图 18.1",
            titleZh: "巴塞尔市场风险演进与 FRTB 五档流动性期限瀑布",
            captionZh: "左图梳理 Basel I -> II.5 -> FRTB 规则变化；右图展示 5 档增量流动性期限及平方根缩放系数。",
            kind: "generated"
          }
        ]
      },
      {
        num: "18.2",
        titleZh: "五档流动性期限与内部模型法（IMA）聚合",
        titleEn: "Liquidity Horizons & Nested Waterfall ES",
        summary: "FRTB 定义**流动性期限（LH）**为“压力市场条件下，在不压低对冲工具价格的前提下平掉某风险因子敞口所需的时间”。旧版统一 10 天显然失真，FRTB 引入 **5 档流动性期限：10、20、40、60、120 天**（对应约 2 周、1 月、2 月、1 季、半年），并按资产类别指派（如大盘股 10d，小盘股/IG 主权信用利差/能源贵金属 20d，HY 主权/IG 公司/外汇波率 40d，HY 公司/利率波率/能源贵金属波率 60d，**信用利差波动率 120d**）。市场流动性越**下降**，流动性期限越**延长**，信用风险敞口也越**上升**。\n\n在 **内部模型法（IMA）** 下，采用嵌套瀑布方案以降低实施成本：基准期限为 10 天，依次冲击第 1-5 类得 \\(ES_1\\)、仅冲击 2-5 类得 \\(ES_2\\)、...、仅冲击第 5 类得 \\(ES_5\\)，再按相邻期限差值平方根公式汇总为流动性调整后总 ES。**标准法（Standardized Approach）**下资本要求由三部分构成：敏感性方法风险费用（含 delta、vega 和曲率风险）、违约风险费用与剩余风险附加费用。",
        keyPoints: [
          "必记五档数字：**10 / 20 / 40 / 60 / 120 天**；最长一档（120 天）代表**信用利差波动率**；最短（10 天）代表**大盘股价格**与部分利率。",
          "如果所有因子只属于类别 1（10d）与类别 2（20d），公式简化为 \\(\\sqrt{ES_1^2 + ES_2^2}\\)。"
        ],
        figures: [
          {
            id: "fig_18_2",
            figNum: "Figure 18.2",
            titleZh: "FRTB 各类风险因子的流动性期限分配表",
            captionZh: "列出 16 类典型风险因子的流动性期限（10 天至 120 天），信用利差波动率最长达 120 天。",
            kind: "original"
          }
        ]
      },
      {
        num: "18.3",
        titleZh: "账簿划分、回测、PLA 归因、信用风险与证券化",
        titleEn: "Book Boundary, Backtesting, PLA, Credit & Securitizations",
        summary: "**交易账簿 vs 银行账簿**：旧框架下银行按“交易意图”分类，常把信用资产塞入交易账簿套利。FRTB 设立**双重硬性标准**：（1）机构**能够实际交易**该资产；（2）该资产风险由**交易台（trading desk）物理管理**；且日度波动须影响权益并关乎偿付能力。一经划定**不得随意重分类**（除非全行会计准则变更等极端情形，且重分类带来的任何资本减免**不予认可**）。\n\n**回测（Backtesting）**：FRTB **不对压力 ES 进行回测**，而是在**交易台层面**用最近 12 个月数据回测 **1 日期 VaR**（99% 或 97.5%）。若 **99% 超限 > 12 次** 或 **97.5% 超限 > 30 次**，强制切换至**标准法**计算资本。\n\n**损益归因（P&L Attribution, PLA）**：对比实际损益与内部模型预测损益之差 \\(D\\) 和实际损益 \\(A\\) 的两大比率：（1）\\(\\text{mean}(D)/\\text{std}(A)\\) 须在 **\\(\\pm 10\\%\\)** 以内；（2）\\(\\text{var}(D)/\\text{var}(A)\\) 须 **< 20%**。过去 12 个月内若**有 4 次及以上**不达标，必须强制使用标准法。\n\n**信用风险与证券化**：\n- Basel II.5 的 **增量风险资本（IRC）** 识别**信用利差风险**与**跳转违约风险（jump-to-default）**（注：FRTB 下 IDR 涵盖所有可违约资产含股票，按 **1 年期 99.9% VaR** 计量；原书 MQ 18.1 第 5 题选项亦常作为近似考查）。\n- Basel II.5 的证券化 **综合风险测度（CRM）** 因各行内部模型差异过大，FRTB 规定**证券化产品一律改用标准法**。",
        keyPoints: [
          "即使获监管批准使用内部模型法（IMA），银行也**必须同时执行标准法**作为资本底线参考。",
          "必记阈值：回测 **99% > 12 次 / 97.5% > 30 次**；PLA **均值比 \\(\\pm 10\\%\\)、方差比 < 20%、超标 >= 4 次**。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "正态分布下 99% VaR 与 97.5% ES 比较",
        latex: "\\text{VaR}_{99\\%} = \\mu + 2.326\\sigma, \\qquad \\text{ES}_{97.5\\%} = \\mu + 2.338\\sigma",
        meaning: "正态假设下两者数值接近；但肥尾分布下 97.5% ES 显著高于 99% VaR，更能刻画极端风险。"
      },
      {
        name: "FRTB 流动性调整后预期亏空（嵌套瀑布）",
        latex: "\\text{ES} = \\sqrt{\\text{ES}_1^2 + \\sum_{j=2}^5 \\left(\\text{ES}_j \\sqrt{\\frac{\\text{LH}_j - \\text{LH}_{j-1}}{10}}\\right)^2}",
        meaning: "五档流动性期限 \\(\\text{LH} \\in \\{10, 20, 40, 60, 120\\}\\) 天；相邻差值除以基准 10 天后开根号作为缩放权重。"
      },
      {
        name: "FRTB 损益归因测试（PLA）双指标",
        latex: "\\left|\\frac{\\text{mean}(D)}{\\text{std}(A)}\\right| \\le 10\\%, \\qquad \\frac{\\text{var}(D)}{\\text{var}(A)} < 20\\%",
        meaning: "\\(D\\) 为实际与模型日损益之差，\\(A\\) 为实际日损益；12 个月内出现 4 次及以上超标须转标准法。"
      }
    ],
    misconceptions: [
      {
        myth: "FRTB 要求银行同时计算 97.5% ES 并额外加上压力 VaR。",
        reality: "错误！叠加压力 VaR 是 **Basel II.5** 的要求；**FRTB** 已摒弃压力 VaR，改为单独计算 250 日压力窗口的 **97.5% 压力 ES**。"
      },
      {
        myth: "FRTB 下银行可自由在交易台层或全行层切换，也可不受限制地重分类交易账簿与银行账簿。",
        reality: "全部错误！FRTB 强制在**交易台（trading desk）层面**审批回测与 PLA，并设立极严的双标准与重分类禁令堵死套利。"
      },
      {
        myth: "FRTB 将所有风险因子的流动性期限统一设定为 10 天，且证券化产品仍鼓励使用内部 CRM 模型。",
        reality: "错误！FRTB 设立 **10/20/40/60/120 天**五档流动性期限，并规定证券化产品**一律改用标准法**。"
      }
    ],
    terms: [
      { zh: "交易账簿基本审查", en: "Fundamental Review of the Trading Book (FRTB)", def: "巴塞尔委员会 2012/2014 年推出的市场风险资本大修框架，核心是 97.5% 压力 ES 与五档 LH。" },
      { zh: "流动性期限", en: "Liquidity Horizon (LH)", def: "压力市场下不压低对冲价而平掉敞口所需的时间，分 10/20/40/60/120 天五档。" },
      { zh: "损益归因测试", en: "P&L Attribution (PLA)", def: "检验实际损益与模型损益差异均值比（\\(\\pm 10\\%\\)）与方差比（<20%）的模型准入门槛测试。" },
      { zh: "增量风险资本", en: "Incremental Risk Charge (IRC)", def: "Basel II.5 引入，覆盖信用利差风险与跳转违约风险（Jump-to-Default）。" },
      { zh: "增量违约风险", en: "Incremental Default Risk (IDR)", def: "FRTB 下覆盖所有可违约资产（含股票），按 1 年期 99.9% VaR 计量。" },
      { zh: "综合风险测度", en: "Comprehensive Risk Measure (CRM)", def: "Basel II.5 针对证券化产品（ABS/CDO）的资本计提，FRTB 已将其改归标准法。" }
    ]
  }
);
