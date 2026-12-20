window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 37 ====================
  {
    id: 37,
    part: 4,
    partName: "敞口曲线、CVA 与结构化证券化",
    titleZh: "R37 未来价值与信用敞口",
    titleEn: "Future Value and Exposure",
    los: [
      { id: "LO 37.a", textZh: "描述并计算信用敞口指标：预期盯市价值（Expected MtM）、预期敞口（EE）、潜在未来敞口（PFE）、预期正敞口与负敞口（EPE/ENE）、有效预期正敞口（Effective EPE）以及最大敞口。", textEn: "Describe and calculate the following metrics for credit exposure: expected mark-to-market, expected exposure, potential future exposure, expected positive exposure and negative exposure, effective expected positive exposure, and maximum exposure." },
      { id: "LO 37.b", textZh: "将信用敞口特征与在险价值（VaR）方法进行比较，并说明确定信用敞口时的额外考量因素。", textEn: "Compare the characterization of credit exposure to VaR methods and describe additional considerations used in the determination of credit exposure." },
      { id: "LO 37.c", textZh: "识别影响信用敞口曲线计算的因素，并总结抵押品对敞口的影响。", textEn: "Identify factors that affect the calculation of the credit exposure profile and summarize the impact of collateral on exposure." },
      { id: "LO 37.d", textZh: "识别各类衍生品合约及组合敞口的典型信用敞口曲线（PFE 形状）。", textEn: "Identify typical credit exposure profiles for various derivative contracts and combination profiles." },
      { id: "LO 37.e", textZh: "解释支付频率和行权日期如何影响各类证券的敞口曲线。", textEn: "Explain how payment frequencies and exercise dates affect the exposure profile of various securities." },
      { id: "LO 37.f", textZh: "解释聚合（净额结算）对敞口的一般影响，以及交易价值之间存在相关性时的净额结算效果。", textEn: "Explain the general impact of aggregation on exposure, and the impact of aggregation on exposure when there is correlation between transaction values." },
      { id: "LO 37.g", textZh: "描述融资敞口（Funding Exposure）与信用敞口（Credit Exposure）之间的差异。", textEn: "Describe the differences between funding exposure and credit exposure." },
      { id: "LO 37.h", textZh: "解释抵押化对敞口的影响，并评估追保风险期（MPoR）、阈值（Threshold）和最低转移金额（MTA）相关的风险。", textEn: "Explain the impact of collateralization on exposure and assess the risk associated with the remargining period, threshold, and minimum transfer amount." },
      { id: "LO 37.i", textZh: "评估在有无隔离（Segregation）或再质押（Rehypothecation）的情况下，不同抵押品对交易对手风险和融资成本的影响。", textEn: "Assess the impact of collateral on counterparty risk and funding, with and without segregation or rehypothecation." }
    ],
    bigIdea: "衍生品的信用敞口不像贷款那样固定在面值附近，而是随市场变量、支付频率、行权选择和风险缓释措施在未来整条时间轴上动态演化。本章从基础指标（MtM、EE、PFE、EPE、Effective EPE）出发，剖析债券/贷款、IRS、CCS、期权与 CDS 的典型敞口曲线，揭示净额结算相关性公式与抵押品参数（MPoR、阈值、MTA、独立金额、隔离与再质押）如何共同塑造最终的交易对手信用风险与融资敞口。",
    mindMapNodes: [
      { title: "核心敞口指标体系", items: ["预期 MtM（含正负值）vs EE（仅正值平均）", "PFE（高置信度上界）与最大 PFE", "EPE（EE 时间均值）与 ENE（对手方视角）", "Effective EE（非递减）与 Effective EPE（捕捉展期风险）"] },
      { title: "衍生品典型 PFE 曲线", items: ["债券/贷款/回购：近似名义本金", "利率互换 IRS：扩散与摊销博弈呈单峰驼峰状", "跨币种互换 CCS / FX 远期：期末本金交换单调上升", "期权：行权前上升；CDS：信用事件峰值 = 1 - R"] },
      { title: "支付频率、行权与净额结算", items: ["收款频率高于付款频率可压低敞口", "互换期权 vs 远期互换：行权日前后大小反转", "相关性越负、交易笔数越多，净额因子越低", "零相关时净额因子 = 1 / sqrt(n)"] },
      { title: "抵押品参数与融资敞口", items: ["MPoR 五步骤（估值/收押/结算/宽限/平仓重对冲）", "阈值、MTA、舍入、初始保证金与路径依赖", "信用敞口（违约情景）vs 融资敞口（非违约日常）", "非隔离现金与可再质押证券兼顾降风险与降成本"] }
    ],
    causalChain: [
      { step: "市场变量演化与合约结构", detail: "未来不确定性随时间扩散（drift/波动率/相关性），结合本金交换、现金流频率和期权行权规则决定原始 MtM 分布。" },
      { step: "截断正部提取敞口指标", detail: "仅当己方盯市价值为正（MtM > 0）时对手违约才造成损失，由此计算 EE、PFE、EPE 及捕捉短期展期风险的 Effective EPE。" },
      { step: "净额结算协议聚合抵消", detail: "在同一净额结算集内按情景逐笔净额轧差，负相关度越高、独立头寸越多、负 MtM 交易权重越大，敞口降幅越显著。" },
      { step: "抵押品缓释与剩余风险", detail: "追保协议压低大部分敞口，但受制于 MPoR 期间波动、阈值、MTA、舍入以及隔离/再质押条款，仍残留信用与融资双维度风险。" }
    ],
    sections: [
      {
        num: "37.1",
        titleZh: "信用敞口指标、与 VaR 的对比及影响因素",
        titleEn: "Credit Exposure Metrics, Comparison to VaR & Exposure Factors",
        summary: "**预期盯市价值（Expected MtM）**指交易在未来某一时点的期望价值，受长期限与现金流时点影响可能与当前 MtM 差异巨大。**预期敞口（Expected Exposure, EE）**是交易处于正 MtM 状态时对手违约所造成的期望损失，因为 Expected MtM 同时计入正负价值而 EE 仅取正部平均，所以 **EE 恒大于或等于 Expected MtM**。**潜在未来敞口（Potential Future Exposure, PFE）**是在给定未来时点与高置信水平（如 95% 或 99%）下的最坏正敞口估计，实质上代表己方的“盈利”上限（对手违约时的潜在风险金额）；整个考察期内的 PFE 最高点即为**最大 PFE（Maximum PFE）**。\n\n**预期正敞口（EPE）**是 EE 在时间轴上的加权平均值，用单一数字刻画敞口规模；**预期负敞口（ENE）**则是对手方视角的 EPE（即负未来价值的平均）。对于期限在一年以内的短期交易，为正确捕捉**展期风险（Rollover Risk）**，监管引入了**有效预期敞口（Effective EE）**（对 EE 施加非递减包络处理，即历史最大值）及其时间平均值**有效预期正敞口（Effective EPE）**。\n\n**信用敞口 vs VaR**：两者都度量潜在损失，但在三大维度显著不同：1. **应用场景（Application）**：VaR 仅用于风险管理，信用敞口同时用于风险管理与衍生品定价（如 CVA）；2. **时间跨度（Time Horizon）**：VaR 聚焦短期（如 1 天/10 天），可忽略市场变量的漂移（drift）、长期相关性及中间现金流/行权事件；信用敞口横跨多期限甚至合约全寿命，必须计入漂移、波动率、联合相关性及合约支付/行权/取消带来的**路径依赖（Path Dependency）**；3. **风险缓释（Risk Mitigants）**：信用敞口必须精细建模净额结算规则与未来抵押品类型、收到时间等主观假设。\n\n**影响信用敞口曲线的四大核心因素**：1. **未来不确定性**：期末一次性结算的工具（如外汇远期、FRA），价值不确定性随时间持续放大；2. **周期性现金流**：定期付款会削弱期末积累的敞口不确定性，但若现金流随市场变量变动（如浮息端）且两端不等频，仍会带来额外风险；3. **曲线组合（Combination of Profiles）**：如跨币种互换（CCS）将外汇远期与利率互换叠加；4. **期权性（Optionality）**：如实物互换交割的利率互换期权（swaption），其行权决策会显著改变敞口曲线。此外，抵押品虽通常大幅压低敞口，但因存在**接收延迟、非现金抵押品估值波动、粒度效应（threshold/MTA 导致无法全额追保）及路径依赖**，无法将风险完全清零。",
        keyPoints: [
          "大小关系牢记：EE >= Expected MtM（前者仅截断正值，后者正负相抵）；Effective EE >= EE（单调非递减）；Effective EPE >= EPE。",
          "EPE 是 EE 在时间轴上的均值，对应原书 MQ 37.1 Q1 曲线中那条贯穿始终的水平虚线。",
          "VaR 与信用敞口的三大差异：用途（仅风控 vs 风控+定价）、期限（短期无路径依赖 vs 多期含漂移/现金流/行权）、风险缓释（净额与抵押品建模）。",
          "抵押品无法实现 100% 零风险，四大原因：延迟（MPoR）、抵押品自身波动、粒度效应（阈值/MTA）、路径依赖。"
        ],
        analogy: "把未来 MtM 想象成一座山脉在不同时刻的海拔分布：Expected MtM 是含谷底的平均海拔；EE 是把海平面以下全填平（设为 0）后的平均海拔；PFE 是 99% 置信度下的最高峰海拔；而 Effective EE 则是爬山者携带的“历史最高海拔记录仪”——只许升、不许降，用来防范短期合约不断展期带来的风险低估。",
        figures: [
          {
            id: "fig_37_1",
            figNum: "图 37.1",
            titleZh: "潜在未来敞口（PFE）的概率分布",
            captionZh: "阴影区域代表未来 MtM 为正的风险敞口部分，PFE 位于该分布的高置信度分位点。",
            kind: "original"
          },
          {
            id: "fig_37_2",
            figNum: "图 37.2",
            titleZh: "信用敞口主要指标关系示意图",
            captionZh: "在同一时间轴上展示当前 MtM、预期 MtM、预期敞口（EE）与潜在未来敞口（PFE）的相对位置。",
            kind: "original"
          },
          {
            id: "fig_37_3",
            figNum: "图 37.3",
            titleZh: "预期正敞口（EPE）示意图",
            captionZh: "EPE 为 EE 曲线在时间维度上的平均值，以单一数值概括整个期限内的平均信用敞口。",
            kind: "original"
          },
          {
            id: "fig_37_4",
            figNum: "图 37.4",
            titleZh: "有效 EE 与有效 EPE 示意图",
            captionZh: "对短期交易施加非递减包络得到 Effective EE，其时间均值即为捕捉展期风险的 Effective EPE。",
            kind: "original"
          }
        ]
      },
      {
        num: "37.2",
        titleZh: "各类衍生品典型 PFE 曲线、支付频率、行权日与净额结算",
        titleEn: "Security Exposure Profiles, Payment Frequencies, Exercise Dates & Netting",
        summary: "以下 PFE 曲线均基于 **99% 置信水平**构建：\n- **债券、贷款与回购（Bond / Loan / Repo）**：PFE 近似等于名义本金（100%）。4 年期固息债券在利率下行时价值上升，敞口会略高于 100%；8 年期浮息贷款利率敏感度低，但随借款人提前还款（prepayments）本金敞口逐步下降。\n- **利率互换（IRS）**：呈现经典的**单峰驼峰状（peaked shape）**，源于两大反向力量博弈：随时间推移利率波动累积推高未来不确定性（**扩散效应**），以及剩余未付现金流不断减少（**摊销/滚落效应 roll-off risk**）。\n- **跨币种互换（CCS）与外汇远期**：因汇率波动率高、期限长且期末存在大额名义本金交换，PFE 呈**单调上升**形态，其中绝大部分敞口来自汇率风险而非利率风险。\n- **期权多头（Long Option）**：期初支付期权费后，在行权前敞口随时间单调上升（反映标的可能深度实值的潜力），具体斜率受实值/平值/虚值状态影响。\n- **信用违约互换（CDS）买方**：早期的敞口上升源自信用利差走阔；最大敞口发生在信用事件时点，等于名义本金减去回收值（如原书示例回收率 \\(45\\%\\)，则最终最大敞口为 \\(55\\%\\)）。\n\n**支付频率与行权日影响**：对于利率互换，若己方**收款频率高于付款频率**（如季度收浮息、半年付固息），由于己方更快回收现金流，敞口曲线会低于等频互换；反之，若付款频率高于收款频率，敞口更高。对于**实物互换交割的利率互换期权（swap-settled swaption）**与**远期互换（forward swap）**（假设 1 年后行权），**在 1 年行权日之前，swaption 敞口大于远期互换**；**在行权日之后，关系反转**，远期互换敞口更高——因为在部分未来情景下远期互换价值为正而 swaption 未被行权。\n\n**净额结算（Netting）与相关性**：净额结算协议在对手违约时将多笔交易盯市价值相互轧差，仅当两笔交易 **MtM 符号相反**时才产生净额收益，因此必须在计算组合 EE 之前先逐情景执行净额轧差。相关性越高，净额收益越小（完全正相关时无收益，净额因子 = \\(100\\%\\)）；相关性越负，净额收益越大（完全负相关时风险完全抵消，净额因子 = \\(0\\%\\)）。零相关下，\\(n\\) 笔相同敞口的净额因子简化为 \\(\\frac{1}{\\sqrt{n}}\\)（2 笔为 \\(71\\%\\)，4 笔为 \\(50\\%\\)）。需注意平均相关性须满足下界约束 \\(\\bar{\\rho} \\ge -\\frac{1}{n-1}\\) 以确保根号内非负。此外，初始强负 MtM 的交易能抵消其他交易的正敞口从而放大净额收益，反之强正 MtM 交易会削弱净额收益。",
        keyPoints: [
          "常考 PFE 形状速记：债券/贷款近似 100%；IRS 单峰驼峰状；FX 远期/CCS/期权多头单调上升；CDS 买方最大值为 1 - R（受错向风险显著影响）。",
          "不等频 IRS：收款更频繁 -> 敞口更低；付款更频繁 -> 敞口更高。",
          "Swaption vs Forward Swap：行权日前 swaption 敞口更高，行权日后 forward swap 敞口更高。",
          "净额因子公式陷阱：平均相关性不可低于 \\(-1/(n-1)\\)；零相关 2 笔 = 71%，4 笔 = 50%。"
        ],
        example: {
          title: "净额因子与相关性计算示例",
          given: "某交易对手净额结算集内包含 \\(n = 4\\) 笔规模与波动率相同的衍生品交易，分别计算平均相关系数 \\(\\bar{\\rho} = 1\\)、\\(\\bar{\\rho} = 0\\) 与 \\(\\bar{\\rho} = -0.2\\) 时的净额因子。",
          solution: "代入净额因子公式 \\(\\text{NF} = \\frac{\\sqrt{n + n(n-1)\\bar{\\rho}}}{n}\\)：\n1. \\(\\bar{\\rho} = 1\\)：\\(\\text{NF} = \\sqrt{4 + 12}/4 = 100\\%\\)（无净额收益）。\n2. \\(\\bar{\\rho} = 0\\)：\\(\\text{NF} = 1/\\sqrt{4} = 50\\%\\)（敞口减半）。\n3. \\(\\bar{\\rho} = -0.2\\)（满足下界 \\(-1/3 \\approx -0.333\\)）：\\(\\text{NF} = \\sqrt{4 + 12 \\times (-0.2)}/4 = \\sqrt{1.6}/4 \\approx 31.6\\%\\)（净额收益达 \\(68.4\\%\\)）。"
        },
        figures: [
          { id: "fig_37_5", figNum: "图 37.5", titleZh: "贷款与债券的 PFE 曲线", captionZh: "4 年期固息债券受利率下行风险影响敞口略超 100%；8 年期浮息贷款受提前还款影响敞口逐步递减。", kind: "original" },
          { id: "fig_37_6", figNum: "图 37.6", titleZh: "利率互换（IRS）的 PFE 曲线", captionZh: "扩散效应（未来波动累积）与摊销滚落效应（剩余现金流递减）平衡形成典型的单峰驼峰状。", kind: "original" },
          { id: "fig_37_7", figNum: "图 37.7", titleZh: "3 年期跨币种互换（CCS）PFE 曲线", captionZh: "对比利率风险（IR）与汇率风险（FX）贡献：期末名义本金交换带来的 FX 风险占绝大比重，呈单调上升。", kind: "original" },
          { id: "fig_37_8", figNum: "图 37.8", titleZh: "期权多头（Long Option）PFE 曲线", captionZh: "期权行权前敞口随时间持续上升，反映标的资产走向深度实值的潜力。", kind: "original" },
          { id: "fig_37_9", figNum: "图 37.9", titleZh: "信用违约互换（CDS）PFE 曲线", captionZh: "展示 95% 与 99% 置信水平下 CDS 买方敞口；本例回收率 45%，信用事件时最大敞口达到 55%。", kind: "original" },
          { id: "fig_37_10", figNum: "图 37.10", titleZh: "等频与不等频利率互换 PFE 对比", captionZh: "当浮动端收款频率高于固定端付款频率时，不等频互换的信用敞口明显低于等频互换。", kind: "original" },
          { id: "fig_37_11", figNum: "图 37.11", titleZh: "利率互换期权与远期互换 PFE 对比", captionZh: "1 年行权日前 swaption 敞口高于远期互换；1 年行权日后两者相对大小反转。", kind: "original" },
          { id: "fig_37_12", figNum: "图 37.12", titleZh: "正相关情形下的净额结算效应", captionZh: "两笔交易高度正相关时 MtM 多同向变动，符号相同导致净额抵消收益非常有限。", kind: "original" },
          { id: "fig_37_13", figNum: "图 37.13", titleZh: "负相关情形下的净额结算效应", captionZh: "两笔交易负相关时 MtM 常符号相反，净额轧差能大幅削减总信用敞口。", kind: "original" }
        ]
      },
      {
        num: "37.3",
        titleZh: "抵押品参数、MPoR、融资敞口与隔离/再质押",
        titleEn: "Collateral Parameters, MPoR, Funding Exposure & Segregation/Rehypothecation",
        summary: "**追保风险期（Margin Period of Risk, MPoR / remargin period）**是从发出追加抵押品通知（margin call）到抵押品实际交付清算完成之间的时间窗口，期间假设应交付方违约将暴露极端风险。计算 MPoR 天数包含**五个标准步骤**：1. **估值/发出追保通知（Valuation/margin call）**；2. **接收抵押品（Receiving collateral）**（注意原书考点：是收到指令并释放接收，而非“提交抵押品”）；3. **结算（Settlement）**（现金可日内结算，国债约 1 天，公司债约 3 天）；4. **宽限期（Grace period）**（未按期送达时在判定违约前给予的缓冲期）；5. **变现/平仓与重新对冲（Liquidation/close-out and re-hedge）**。根据原书图 37.14，**OTC 衍生品合计 10 天（Basel II 最低 10 天）；回购（Repos）合计 3 天（Basel II 最低 5 天）**。\n\n**抵押品协议五大关键参数**：1. **MPoR**：追保延迟直接产生敞口；2. **阈值（Threshold）**：低于该水平不触发追保，构成无抵押敞口；3. **最低转移金额（Minimum Transfer Amount, MTA）**：单次转移的最小批量，避免频繁小额操作，低于 MTA 的缺口仍无抵押（**注意 MTA 不同于 Threshold**）；4. **初始保证金（Initial Margin / Independent Amount）**：独立于后续变动保证金预先缴纳的缓冲，可视为负阈值；5. **舍入（Rounding）**：追保金额按固定步长取整，可能产生微小的无抵押敞口。\n\n**融资敞口 vs 信用敞口**：正信用敞口带来融资成本，负信用敞口带来融资收益，但两者在五个维度存在本质差异：1. **价值定义**：信用敞口依赖违约平仓假设（主观），融资敞口在非违约下也存在（客观）；2. **MPoR**：信用敞口考虑违约期风险，融资延迟不假设对手违约（因此即使 CVA 非零，FVA 也可能为零）；3. **聚合范围**：信用敞口严格按违约净额结算集聚合，融资敞口可跨全组合考虑（因不同对手的保证金可合并复用）；4. **错向风险（WWR）**：是信用敞口核心问题，并非融资敞口主要考量；5. **隔离（Segregation）**：限制保证金再使用，对两者影响不同。\n\n**不同抵押品对交易对手风险与融资成本的影响**：\n- **非隔离现金（Unsegregated cash）**：同时降低交易对手风险与融资成本；\n- **可再质押证券（Rehypothecable securities）**：在折价率（haircut）充足前提下，同时降低交易对手风险与融资成本；\n- **必须隔离、不可再质押的现金与证券**：降低交易对手风险，但**不提供融资收益**（非违约下无法复用）；\n- **可再质押的交易对手自身债券**：可降低融资成本，但**缓释交易对手风险极差**（对手违约时其自身债券同步违约/大幅贬值，构成典型错向风险）。",
        keyPoints: [
          "MPoR 五步骤高频陷阱：估值/追保、接收抵押品（receiving）、结算、宽限期、平仓重对冲。不包含“主动缴纳/提交（posting）”步骤。",
          "Basel II 最低 MPoR：OTC 衍生品 10 天；回购（Repos）5 天（尽管示例实务合计仅 3 天）。",
          "Threshold 不等于 MTA：Threshold 是“起算免赔额”，MTA 是“最小划转批量”。初始保证金相当于负阈值。",
          "抵押品最优组合：无错向风险 + 可复用（非隔离/可再质押），方可兼顾降低信用风险与融资成本。"
        ],
        figures: [
          {
            id: "fig_37_14",
            figNum: "图 37.14",
            titleZh: "追保风险期（MPoR）时间轴分解与巴塞尔 II 最低要求",
            captionZh: "展示 OTC 衍生品（总计 10 天，Basel II 最低 10 天）与回购交易（总计 3 天，Basel II 最低 5 天）在五个步骤上的天数分配。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "净额结算因子（均匀相关性假设）",
        latex: "\\text{Netting Factor} = \\frac{\\sqrt{n + n(n-1)\\bar{\\rho}}}{n}, \\qquad \\bar{\\rho} \\ge -\\frac{1}{n-1}",
        meaning: "\\(n\\) 为独立同类交易笔数，\\(\\bar{\\rho}\\) 为平均两两相关系数；\\(\\bar{\\rho}=0\\) 时简化为 \\(1/\\sqrt{n}\\)。"
      },
      {
        name: "不完全抵押下的无抵押敞口",
        latex: "E_{\\text{uncol}}(t) = \\max\\bigl(V(t) - C(t - \\Delta t),\\, 0\\bigr)",
        meaning: "\\(V(t)\\) 为当前盯市价值，\\(C(t - \\Delta t)\\) 为追保风险期（MPoR = \\(\\Delta t\\)）之前实际收到的抵押品价值；考虑阈值、MTA 与舍入后，未覆盖敞口随追保间隔波动放大。"
      },
      {
        name: "有效预期敞口与有效预期正敞口",
        latex: "\\text{EffEE}(t_k) = \\max\\bigl(\\text{EffEE}(t_{k-1}),\\, \\text{EE}(t_k)\\bigr), \\qquad \\text{EffEPE} = \\frac{1}{T}\\int_0^T \\text{EffEE}(t)\\,dt",
        meaning: "对 EE 曲线施加非递减约束得到 EffEE，取其平均得到用于捕捉短期交易展期风险的 EffEPE。"
      }
    ],
    misconceptions: [
      {
        myth: "预期敞口（EE）可能小于预期盯市价值（Expected MtM）。",
        reality: "不会。Expected MtM 同时包含正值与负值（相互抵消），而 EE 仅对正 MtM 取期望（负值记为零），因此 EE 恒大于或等于 Expected MtM。"
      },
      {
        myth: "只要对手方每日提交现金抵押品，交易对手信用敞口就完全降为零。",
        reality: "由于存在追保风险期（MPoR）、阈值、MTA、舍入以及抵押品估值波动和路径依赖，抵押化无法彻底消除信用敞口。"
      },
      {
        myth: "在利率互换中，己方付款频率越高于收款频率，信用敞口就越低。",
        reality: "恰恰相反！己方收款频率高于付款频率时，资金更快落袋，敞口降低；付款频率高于收款频率时，敞口反而增大。"
      },
      {
        myth: "要求对手将现金或优质国债抵押品隔离托管（不可再质押），既能降信用风险又能降融资成本。",
        reality: "隔离条款保护了违约时的抵押品归属（降低信用风险），但在非违约期间无法复用这笔资产，因此无法带来融资成本收益。"
      }
    ],
    terms: [
      { zh: "潜在未来敞口", en: "Potential Future Exposure (PFE)", def: "在给定未来时点和高置信水平（如 95% 或 99%）下的最坏正盯市敞口估计。" },
      { zh: "预期正敞口", en: "Expected Positive Exposure (EPE)", def: "预期敞口（EE）在整个考察期内的时间加权平均值。" },
      { zh: "有效预期正敞口", en: "Effective EPE", def: "非递减有效预期敞口（Effective EE）的时间平均值，用于捕捉一年内短期交易的展期风险。" },
      { zh: "追保风险期", en: "Margin Period of Risk (MPoR)", def: "从发出追加保证金通知至抵押品实际变现、交易平仓与重新对冲完成之间的风险窗口期。" },
      { zh: "最低转移金额", en: "Minimum Transfer Amount (MTA)", def: "协议允许单次划转抵押品的最小金额批量，区别于免追保起算阈值（Threshold）。" },
      { zh: "再质押", en: "Rehypothecation", def: "担保品接收方在非违约状态下将对手提交的抵押品再次用于质押融资或转借的行为。" }
    ]
  },

  // ==================== READING 38 ====================
  {
    id: 38,
    part: 4,
    partName: "敞口曲线、CVA 与结构化证券化",
    titleZh: "R38 信用估值调整（CVA）与错向风险",
    titleEn: "CVA",
    los: [
      { id: "LO 38.a", textZh: "解释对交易对手风险进行定价的动机及挑战。", textEn: "Explain the motivation for and the challenges of pricing counterparty risk." },
      { id: "LO 38.b", textZh: "描述信用估值调整（CVA）。", textEn: "Describe credit value adjustment (CVA)." },
      { id: "LO 38.c", textZh: "在无错向风险、无净额结算和无抵押品假设下计算 CVA 及点差形式的 CVA。", textEn: "Calculate CVA and CVA as a spread with no wrong-way risk, netting, or collateralization." },
      { id: "LO 38.d", textZh: "评估信用利差与回收率假设变化对 CVA 的影响。", textEn: "Evaluate the impact of changes in the credit spread and recovery rate assumptions on CVA." },
      { id: "LO 38.e", textZh: "描述债务估值调整（DVA）与双边 CVA（BCVA）。", textEn: "Describe debt value adjustment (DVA) and bilateral CVA (BCVA)." },
      { id: "LO 38.f", textZh: "解释单边 CVA（UCVA）与 BCVA、单边 DVA（UDVA）与 BCVA 之间的差异。", textEn: "Explain the differences between unilateral CVA (UCVA) and BCVA, and between unilateral DVA (UDVA) and BCVA." },
      { id: "LO 38.g", textZh: "计算 DVA、BCVA 以及点差形式的 BCVA。", textEn: "Calculate DVA, BCVA, and BCVA as a spread." },
      { id: "LO 38.h", textZh: "解释如何将净额结算纳入 CVA 计算。", textEn: "Explain how netting can be incorporated into the CVA calculation." },
      { id: "LO 38.i", textZh: "定义并计算增量 CVA 与边际 CVA，并解释如何将 CVA 转换为持续利差（Running Spread）。", textEn: "Define and calculate incremental CVA and marginal CVA and explain how to convert CVA into a running spread." },
      { id: "LO 38.j", textZh: "解释抵押化纳入 CVA 计算后的影响，包括 MPoR、阈值和初始保证金的作用。", textEn: "Explain the impact of incorporating collateralization into the CVA calculation, including the impact of margin period of risk, thresholds, and initial margins." },
      { id: "LO 38.k", textZh: "描述错向风险（WWR）并将其与顺向风险（RWR）对比。", textEn: "Describe wrong-way risk and contrast it with right-way risk." },
      { id: "LO 38.l", textZh: "识别不同交易工具中的错向风险与顺向风险案例。", textEn: "Identify examples of wrong-way risk and examples of right-way risk." },
      { id: "LO 38.m", textZh: "讨论抵押品对错向风险的影响。", textEn: "Discuss the impact of collateral on wrong-way risk." },
      { id: "LO 38.n", textZh: "识别错向抵押品（Wrong-Way Collateral）示例。", textEn: "Identify examples of wrong-way collateral." },
      { id: "LO 38.o", textZh: "讨论错向风险对中央对手方（CCP）的影响。", textEn: "Discuss the impact of wrong-way risk on central counterparties (CCPs)." },
      { id: "LO 38.p", textZh: "描述各类错向风险建模方法：风险率法、结构化法、参数法与跳跃法。", textEn: "Describe the various wrong-way modeling methods including hazard rate approaches, structural approaches, parametric approaches, and jump approaches." },
      { id: "LO 38.q", textZh: "解释中央清算对错向风险的含义与启示。", textEn: "Explain the implications of central clearing on wrong-way risk." }
    ],
    bigIdea: "CVA 是交易对手信用风险的市场定价——把违约风险从定性准备金变成可报价、可对冲的金融调整项。本章打通单边 CVA 与点差近似、增量与边际 CVA 归因、后危机时代的双边视角（BCVA = CVA + DVA），再深入敞口与违约概率不再独立的现实痛点——错向风险（WWR）与顺向风险（RWR）在期权、CDS、外汇、利率、商品、抵押品及 CCP 中央清算中的全链路表现。",
    mindMapNodes: [
      { title: "单边 CVA 与参数敏感度", items: ["风险价值 = 无风险价值 - CVA（或记作负成本）", "持续利差近似：CVA = -EPE * s_C", "信用利差升则 CVA 升（临近违约略降，违约归零）", "上倾曲线 CVA 低于下倾曲线；高回收率降低 CVA"] },
      { title: "增量、边际与双边 BCVA", items: ["增量 CVA：评估新增交易前后的净额增量", "边际 CVA：将组合总 CVA 事后拆分至单笔交易", "BCVA = CVA + DVA（可正可负，理论全市场加总归零）", "DVA 主导时净额结算反倒可能不利"] },
      { title: "错向风险（WWR）与顺向风险（RWR）", items: ["WWR：敞口与违约概率正相关（CVA 升、DVA 降）", "RWR：正常套期保值自动产生（CVA 降、DVA 升）", "典型案例：CDS 买方遇单线险企、日元互换、欧债利率互换", "信用资质越高，违约越意外，WWR 相对越显著"] },
      { title: "WWR 建模、抵押品与 CCP", items: ["四大建模法：风险率/结构化/参数/跳跃法", "渐进敞口下抵押品有效；跳跃敞口下效果受限", "WWR 抵押品：付固息 IRS 押国债、自身债券、同币种", "CCP 须对高信用成员或错向抵押品设更高保证金/haircut"] }
    ],
    causalChain: [
      { step: "独立假设下的基础定价", detail: "先假设违约与敞口独立，用折现 EE 与边际风险中性违约概率估算单边 CVA 及持续利差。" },
      { step: "净额/抵押品与双边拓展", detail: "纳入净额结算与抵押品压低 EE，并叠加自身违约收益（DVA）构成对称的双边 CVA（BCVA）。" },
      { step: "市场-信用联动引爆错向风险", detail: "宏观冲击同时推高敞口并恶化对手资质（如 2008 单线保险公司、欧债危机），条件敞口大幅飙升。" },
      { step: "模型升级与 CCP 缓释", detail: "采用跳跃法/参数法刻画联动，防范错向抵押品，并强化 CCP 初始保证金与折价率瀑布。" }
    ],
    sections: [
      {
        num: "38.1",
        titleZh: "单边 CVA 定价、点差近似、参数敏感度与抵押化影响",
        titleEn: "Unilateral CVA, Running Spread, Sensitivity & Collateralization",
        summary: "对交易对手信用风险定价的核心动机在于建立吸收潜在违约损失的储备金、合理计入净额与抵押品等风险缓释工具，以及明确机构内部定价权责。与债券等单向支付工具不同，互换等**双边衍生品合约**的敞口方向可变，定价更具挑战。\n\n**信用估值调整（CVA）**是交易对手信用风险的期望价值或价格，记为风险较强一方对风险较弱一方收取的成本（在本章公式体系中以负号起头表示损失）：\\(\\text{风险价值} = \\text{无风险价值} + \\text{CVA}\\)（若将 CVA 取正值表示成本，则为 \\(\\text{无风险价值} - \\text{CVA}\\)）。在无错向风险、无净额结算、无抵押品假设下，CVA 由违约损失率、折现预期敞口与边际违约概率乘积求和得到。为快速报价，可将 CVA 除以风险年金（risky annuity）转换为**持续利差（Running Spread）**，在 EPE 与违约概率恒定或对称的简化假设下，直接等于 \\(-\\text{EPE} \\times s_C\\)。\n\n**信用利差与回收率假设的影响**：\n- **信用利差水平**：多数情况下利差上升推高 CVA；但因违约概率上限为 100%，呈非线性关系——当对手极其接近违约时，CVA 反而略微回落，真正违约时跌至零。\n- **信用利差曲线形状**：**向上倾斜**曲线的 CVA 低于平坦或向下倾斜曲线；**向下倾斜**曲线的 CVA 最高（前端违约风险更重）。\n- **回收率（Recovery Rate）**：提高回收率虽然会推高隐含违约概率，但整体上**降低 CVA**。需区分违约时市场**结算回收率（settled recovery）**与最终破产受偿的**实际回收率（actual recovery）**：若实际回收率（如 40%）高于结算回收率（如 10%），最终 CVA 会低于两者均为 40% 的假设。\n\n**净额结算与抵押化**：净额结算降低敞口，从而**降低 CVA 成本**。抵押化仅改变对手的预期敞口 EE，**不改变其违约概率**，同样降低 CVA。阈值（threshold）和最低转移金额（MTA）线性增加敞口并推高 CVA；初始保证金相当于负阈值，降低 CVA。追保风险期（MPoR）越长，CVA 越逼近无抵押 CVA（MPoR 达 40 天时约为无抵押 CVA 的一半），可按**时间平方根法则**缩放（例如 20 天 MPoR 约是 10 天 MPoR 的 \\(\\sqrt{2} \\approx 1.414\\) 倍）。",
        keyPoints: [
          "CVA 符号约定：R38（Gregory）将 CVA 记为负值（代表损失/成本）；计算持续利差直接用 \\(-\\text{EPE} \\times \\text{credit spread}\\)。",
          "信用利差曲线形状对比：上倾曲线 CVA 最低，平坦居中，下倾曲线 CVA 最高。",
          "回收率上升 -> 隐含 PD 上升，但净效应是 CVA 下降；实际回收率高于结算回收率时 CVA 更低。",
          "抵押化只影响 EE 不影响 PD；MPoR 缩放遵循时间平方根法则 \\(\\sqrt{\\text{MPoR}_2 / \\text{MPoR}_1}\\)。"
        ],
        example: {
          title: "快速估算 CVA 持续利差（原书 Example）",
          given: "交易员需快速估算某笔互换的 CVA 持续利差。敞口管理组测得 \\(\\text{EPE} = 6\\%\\)，交易对手信用利差约 \\(375\\text{ bps}/\\text{年}\\)。",
          solution: "\\(\\text{CVA}_{\\text{spread}} = -\\text{EPE} \\times s_C = -6\\% \\times 375\\text{ bps} = -22.5\\text{ bps} = -0.225\\%\\)。交易员可在该笔互换条款中扣除约 \\(22.5\\text{ bps}\\) 作为对客户的信用风险收费。"
        },
        figures: []
      },
      {
        num: "38.2",
        titleZh: "增量 CVA、边际 CVA 与双边估值调整（BCVA）",
        titleEn: "Incremental CVA, Marginal CVA & Bilateral CVA (BCVA)",
        summary: "独立（Standalone）CVA 仅用于快速初估。实务中评估净额结算集必须依赖两项工具：\n- **增量 CVA（Incremental CVA）**：衡量**新增一笔交易**在考虑净额结算后引起的 CVA 变化（有新交易与无新交易之差，即用 \\(\\Delta \\text{EE}\\) 替代 EE）。净额结算下的增量 CVA 绝不会高于独立 CVA，但交易规模越大，净额抵消比例越小，增量 CVA 会逐渐趋近独立 CVA。\n- **边际 CVA（Marginal CVA）**：采用**事后归因（ex-post）**视角，用边际 EE 将整个净额结算集的总 CVA 拆解为**单笔交易的贡献值**，且各笔边际 CVA 之和精确等于组合总 CVA，帮助识别哪笔交易对对手 CVA 影响最大。\n\n**将前置 CVA 转化为持续利差**：例如某 5 年期付固息利率互换名义本金 1 亿、风险久期（risky duration）为 3.75、独立 CVA 为 \\(-90{,}000\\)，则初始调整利差为 \\(-90{,}000 / (100{,}000{,}000 \\times 3.75) = -2.4\\text{ bps}\\)。由于调整利差本身又会反过来改变 CVA，精确值需通过递归求解 \\(V(C') + \\text{CVA}(C') = 0\\) 获得（\\(C'\\) 即为盈利门槛利率）。对奇异衍生品和路径依赖产品，常需蒙特卡洛模拟或近似简化（如将互换期权近似为远期互换、百慕大期权近似为欧式期权）。\n\n**双边 CVA（BCVA）**：2007-2009 金融危机打破了“大型银行不会违约”的幻想，交易对手风险必须双向看待（假设双方不会同时违约）。\\(\\text{BCVA} = \\text{CVA} + \\text{DVA}\\)，其中机构自身的 CVA 即为**债务估值调整（DVA）**——当机构先于对手违约且 MtM 为负时，机构只需按回收率偿付部分负债，差额反而构成账面“收益”。\n\n**BCVA 模型的四大关键推论**：1. 若 DVA 大于 CVA 绝对值，**BCVA 可以为正**（即风险衍生品价值高于无风险价值），而单边 CVA 只能为负；2. **对称性**：若双方参数一致，一方 BCVA 为 \\(+X\\)，对手必为 \\(-X\\)；3. **净额结算的反直觉效应**：当机构自身比对手更危险（DVA 占主导）时，净额结算反而可能对机构不利（无净额时破产清算可“挑拣”正 MtM 结算、舍弃负 MtM 债务）；4. 理论上所有参与者参数一致时，全市场 BCVA 总和为零。",
        keyPoints: [
          "必考辨析：新增交易定价用**增量 CVA**（Incremental）；拆分净额组合看哪笔交易贡献最大用**边际 CVA**（Marginal）。",
          "BCVA = CVA + DVA。R38 的基础 BCVA 公式暂未加入存活概率（R39 讨论压力测试时会正式补入生存概率 \\(S_I\\) 与 \\(S_C\\)）。",
          "点差形式 BCVA：\\(-(\\text{EPE} \\times s_C) - (\\text{ENE} \\times s_I)\\)，注意 ENE 为负值，因此第二项为正的 DVA 抵减项。"
        ],
        example: {
          title: "计算双边 CVA（BCVA）持续利差（原书 Example）",
          given: "某互换交易中 \\(\\text{EPE} = 5\\%\\)、\\(\\text{ENE} = -3\\%\\)（对手方视角正敞口 3%），交易对手信用利差 \\(s_C = 300\\text{ bps}\\)，本金融机构信用利差 \\(s_I = 200\\text{ bps}\\)。",
          solution: "从金融机构视角：\\(\\text{BCVA}_{\\text{spread}} = -(5\\% \\times 300\\text{ bps}) - (-3\\% \\times 200\\text{ bps}) = -15\\text{ bps} + 6\\text{ bps} = -9\\text{ bps}\\)。金融机构可就净交易对手风险向对手收取约 \\(9\\text{ bps}\\) 的持续利差。"
        },
        figures: []
      },
      {
        num: "38.3",
        titleZh: "错向风险（WWR）、顺向风险（RWR）、建模方法与 CCP",
        titleEn: "Wrong-Way Risk, Right-Way Risk, Modeling Methods & CCPs",
        summary: "**错向风险（Wrong-Way Risk, WWR）**是指信用敞口与交易对手违约概率之间存在不利联动，导致整体交易对手风险上升——结果是 **CVA 上升、DVA 下降**。相反，**顺向风险（Right-Way Risk, RWR）**是两者存在有利联动，整体风险下降——**CVA 下降、DVA 上升**。在正常运转的衍生品市场中，**套期保值（Hedging，而非投机）**天然产生 RWR。值得注意的是，**交易对手信用资质越高，WWR 反而相对越显著**，因为高评级机构违约本属极小概率的意外事件。\n\n**七大经典工具的 WWR 与 RWR 识别**：\n1. **OTC 看跌期权多头（Put，标的与对手同一主体）**：标的股价下跌令期权盈利飙升（敞口上升），同时该发行人违约概率上升 -> **WWR**（且虚值期权 OTM 比实值期权 ITM 具有更强的 WWR）；\n2. **OTC 看涨期权多头（Call，标的与对手同一主体）**：股价上涨令期权盈利上升，同时对手信用改善、违约率下降 -> **RWR**；\n3. **信用违约互换（CDS 买方）**：2007-2009 危机中 AMBAC、MBIA 等单线保险商过度集中卖出 MBS/CDO 保护，资产违约令 CDS 买方账面暴赚（敞口飙升），同时保险商遭遇巨额赔付濒临违约 -> 典型 **WWR**；\n4. **外汇远期/交易**：发达国家银行与新兴市场银行做本币兑硬通货交易，主权危机令本币贬值（敞口上升）且当地银行承压违约率上升 -> **WWR**；\n5. **跨币种互换（雷曼倒闭案例）**：日本银行质押日元向美国银行换取美元；危机爆发后**日元大幅升值**（日方盈利、敞口上升），同时美国银行违约概率急剧恶化 -> 日本银行遭受 **WWR**；\n6. **利率互换（欧债危机案例）**：固定利率接收方在**利率下降**时盈利（敞口上升），若经济衰退同时推高付固息方（如意大利金融机构）违约概率 -> **WWR**；\n7. **商品远期**：航空公司做多原油远期对冲油价上涨，若做市商高度集中持仓，油价暴涨引发集中索赔压垮做市商信用 -> **WWR**。\n\n**WWR 四大建模方法**：1. **风险率法（Hazard rate / Intensity）**：模拟随机信用利差并计算违约路径下的条件 EPE，最易实现但常低估相关性；2. **结构化法（Structural）**：将违约分布与敞口分布映射至二元联合分布（早期违约+高敞口对应高 CVA），可复用现有敞口分布但未必贴合新情景；3. **参数法（Parametric）**：直接拟合历史组合价值与信用利差的关联参数，前提是历史反映未来；4. **跳跃法（Jump）**：假设违约瞬间市场变量跳变（如主权违约伴随汇率按 \\(1 - \\text{RV}\\) 骤贬，RV 为残值因子），最贴合极端 WWR 现实。\n\n**抵押品与中央对手方（CCP）对 WWR 的影响**：当违约前敞口**渐进增长**时，抵押品能有效追保压制 WWR；但若违约伴随**敞口跳变**（如汇率骤贬），抵押品几乎来不及补足，效果大打折扣。典型**错向抵押品**包括：付固息利率互换抵押高评级国债（利率涨则互换升值而国债跌价）、跨币种互换抵押交易中任一币种，以及企业抵押**自身债券**。在 **CCP 中央清算**下，CCP 通过**合约更新（Novation）**充当所有买卖双方的共同对手，实施多边净额与违约基金**损失共担（loss mutualization）**。但若初始保证金与违约基金未计入 WWR，瀑布防线可能被击穿；CCP 应对**信用质量更高**的成员要求更高的保证金/违约基金，并对具有 WWR 或低流动性特征的抵押品施加**更高折价率（haircuts）**。",
        keyPoints: [
          "WWR 判定金律：看宏观冲击是否同时推高敞口与违约概率（整体风险上升即 WWR）；OTM Put 的 WWR 强于 ITM Put。",
          "经典陷阱区分：雷曼危机中是日元**升值**（而非贬值）令日资银行产生 WWR；利率互换固定端接收方在利率**下降**（而非上升）时盈利。",
          "套期保值（Hedging）产生 RWR，而非投机（Speculation）；历史上是 WWR 受关注、RWR 被相对忽视。",
          "CCP 对冲 WWR：对高信用评级成员（违约更意外）提高保证金与违约基金要求，对高风险/错向抵押品加收更高 haircut。"
        ],
        figures: [
          {
            id: "gen_r38_cva_wwr",
            figNum: "补充图 38.1",
            titleZh: "错向风险（WWR）与顺向风险（RWR）对条件预期敞口及 CVA 的影响",
            captionZh: "对比独立假设基准（虚线）：WWR（红线，正相关）大幅抬升条件预期敞口与 CVA；RWR（绿线，负相关）显著压低风险敞口。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "单边 CVA 与持续利差近似",
        latex: "\\text{CVA} = -\\text{LGD} \\sum_{i=1}^{T} \\text{EE}^*(t_i) \\times \\text{PD}(t_{i-1}, t_i), \\qquad \\text{CVA}_{\\text{spread}} \\approx -\\text{EPE} \\times s_C",
        meaning: "\\(\\text{EE}^*(t_i)\\) 为折现预期敞口，\\(\\text{PD}(t_{i-1}, t_i)\\) 为边际违约概率，\\(s_C\\) 为交易对手信用利差；负号表示 CVA 为成本。"
      },
      {
        name: "MPoR 时间平方根缩放法则",
        latex: "\\text{CVA}(\\text{MPoR}_2) \\approx \\text{CVA}(\\text{MPoR}_1) \\times \\sqrt{\\frac{\\text{MPoR}_2}{\\text{MPoR}_1}}",
        meaning: "用于快速估算不同追保风险期天数下的 CVA 量级（如 20 天约等于 10 天 CVA 的 \\(\\sqrt{2}\\) 倍）。"
      },
      {
        name: "增量 CVA 与前置转持续利差递归方程",
        latex: "\\Delta\\text{CVA} = -\\text{LGD} \\sum_{i=1}^{T} \\Delta\\text{EE}^*(t_i) \\times \\text{PD}(t_{i-1}, t_i), \\qquad V(C') + \\text{CVA}(C') = 0",
        meaning: "增量 CVA 评估新增交易的净额边际成本；通过调整互换利率至 \\(C'\\) 可使 CVA 被初始合同正价值恰好抵消。"
      },
      {
        name: "双边 CVA（BCVA，不含存活概率）及持续利差",
        latex: "\\text{BCVA} = -\\text{LGD}_C \\sum_{i=1}^{T} \\text{EE}^*(t_i) \\cdot \\text{PD}_C(t_{i-1},t_i) - \\text{LGD}_I \\sum_{i=1}^{T} \\text{ENE}^*(t_i) \\cdot \\text{PD}_I(t_{i-1},t_i)",
        meaning: "持续利差形式为 \\(\\text{BCVA}_{\\text{spread}} = -(\\text{EPE} \\times s_C) - (\\text{ENE} \\times s_I)\\)，其中 \\(\\text{ENE} \\le 0\\)。"
      }
    ],
    misconceptions: [
      {
        myth: "交易对手的信用利差越高，单边 CVA 成本就一定线性无限增大。",
        reality: "错。由于违约概率被限制在 100% 以内，CVA 对利差呈非线性反应；当对手极其接近违约时 CVA 会略微回落，一旦实际违约则归零。"
      },
      {
        myth: "在双边 CVA（BCVA）框架下，净额结算总是对金融机构有利的。",
        reality: "未必。当机构自身违约风险高于对手（DVA 项占主导）时，没有净额结算协议反而允许破产清算人选择性结算正 MtM 交易、舍弃负 MtM 负债。"
      },
      {
        myth: "在利率或外汇市场中，交易对手信用质量越高，错向风险（WWR）越微不足道。",
        reality: "相反。高信用质量对手通常违约概率极低，一旦发生违约意味着遭遇更极端的系统性冲击，因此错向风险在相对意义上更加显著。"
      },
      {
        myth: "只要对手每天缴纳抵押品，就可以完全化解所有类型的错向风险。",
        reality: "抵押品仅对违约前“渐进增长”的敞口有效；对于主权违约伴随汇率骤贬等“跳跃式”WWR，追保延迟导致抵押品缓释作用极其有限。"
      }
    ],
    terms: [
      { zh: "信用估值调整", en: "Credit Value Adjustment (CVA)", def: "交易对手违约风险的预期价值（市场定价），反映风险交易相对于无风险交易的信用折价。" },
      { zh: "债务估值调整", en: "Debt Value Adjustment (DVA)", def: "己方自身违约概率所对应的账面估值调整（己方负敞口下的违约收益）。" },
      { zh: "增量 CVA", en: "Incremental CVA", def: "在现有净额结算组合中新增一笔交易后所引发的组合 CVA 变化额。" },
      { zh: "边际 CVA", en: "Marginal CVA", def: "将净额结算组合总 CVA 按单笔交易贡献进行事后拆分的归因指标，各项之和等于总 CVA。" },
      { zh: "错向风险", en: "Wrong-Way Risk (WWR)", def: "交易敞口与交易对手违约概率之间存在不利正相关联动，从而推高整体信用风险与 CVA。" },
      { zh: "合约更新", en: "Novation", def: "违约发生后，CCP 将非履约方的双边合同终止并与具备履约能力的新交易对手重新建立对应头寸的过程。" }
    ]
  },

  // ==================== READING 39 ====================
  {
    id: 39,
    part: 4,
    partName: "敞口曲线、CVA 与结构化证券化",
    titleZh: "R39 交易对手敞口压力测试的演进",
    titleEn: "The Evolution of Stress Testing Counterparty Exposures",
    los: [
      { id: "LO 39.a", textZh: "区分当前敞口（Current Exposure）、峰值敞口（Peak Exposure）、预期敞口（EE）与预期正敞口（EPE）。", textEn: "Differentiate among current exposure, peak exposure, expected exposure, and expected positive exposure." },
      { id: "LO 39.b", textZh: "解释将交易对手信用风险（CCR）分别视为信用风险与市场风险的处理方式，并描述其对金融机构交易活动和风险管理的含义。", textEn: "Explain the treatment of counterparty credit risk (CCR) both as a credit risk and as a market risk and describe its implications for trading activities and risk management for a financial institution." },
      { id: "LO 39.c", textZh: "描述可针对贷款组合和衍生品组合执行的压力测试。", textEn: "Describe a stress test that can be performed on a loan portfolio, and on a derivative portfolio." },
      { id: "LO 39.d", textZh: "区分信用组合的压力预期损失（Stressed EL）与压力损失（Stress Loss），并计算贷款组合和衍生品组合的压力损失。", textEn: "Differentiate between stressed expected loss and stress loss of a credit portfolio, and calculate the stress loss on a loan portfolio and the stress loss on a derivative portfolio." },
      { id: "LO 39.e", textZh: "描述可针对 CVA 执行的压力测试。", textEn: "Describe a stress test that can be performed on CVA." },
      { id: "LO 39.f", textZh: "计算压力 CVA（Stressed CVA）以及 CVA 的压力损失。", textEn: "Calculate the stressed CVA and the stress loss on CVA." },
      { id: "LO 39.g", textZh: "计算 DVA（含双边生存概率的 BCVA），并解释对 DVA 施压如何纳入 CCR 压力测试聚合。", textEn: "Calculate the DVA and explain how stressing DVA enters into aggregating stress tests of CCR." },
      { id: "LO 39.h", textZh: "描述交易对手信用风险（CCR）压力测试中的常见陷阱。", textEn: "Describe the common pitfalls in stress testing CCR." }
    ],
    bigIdea: "传统对“当前敞口（Current Exposure）”做简单加总压力测试忽略了违约概率、未来波动与错向风险，极易在平值（ATM）衍生品上严重失真。本章系统梳理 CCR 作为“信用风险（贷款 EL 框架）”与“市场风险（CVA/BCVA 框架）”的双重属性，给出贷款与衍生品压力预期损失、压力 CVA 以及补入存活概率的双边 BCVA 压力测试公式，并揭示线性 Delta 近似等常见陷阱。",
    mindMapNodes: [
      { title: "四大 CCR 敞口度量", items: ["当前敞口 CE / 重置成本：max(0, MtM)", "峰值敞口 Peak Exposure：95%/99% 分位数", "预期敞口 EE：未来日期的均值分布", "EPE：EE 时间加权平均（用于资本计算）"] },
      { title: "信用风险 vs 市场风险双视角", items: ["信用视角：关注违约与 EL（物理概率，特定期限）", "市场视角：关注 CVA 波动（风险中性，全生命周期）", "仅看信用暴露 CVA 波动；仅看市场暴露对手违约", "双重度量使压力结果数量 >= 2N + 1"] },
      { title: "三大压力测试框架", items: ["当前敞口压力测试（难以加总、忽略质量与 WWR）", "EL 压力测试：贷款用 EAD，衍生品用 alpha * EPE", "CVA / BCVA 压力测试：补入存活概率 S_I 与 S_C"] },
      { title: "CCR 压力测试四大陷阱", items: ["未将 CCR 与贷款/交易账户压力测试聚合", "误用当前敞口替代 EE 或 EPE", "在平值（ATM）衍生品上误差尤为剧烈", "线性 Delta 近似在非线性敞口下严重失真"] }
    ],
    causalChain: [
      { step: "历史与假设情景冲击", detail: "对利率、汇率、权益及信用利差施加瞬时冲击，并评估追保延迟与 MPoR 扩大效应。" },
      { step: "双视角分轨压力重估", detail: "信用视角计算压力 EL（PD 与 EPE 同步受冲击）；市场视角重估风险中性压力 CVA 与含生存概率的 BCVA。" },
      { step: "联合压力与错向风险排查", detail: "通过相关系数敏感度与重点对手排查识别市场变量与违约概率同向恶化的 WWR 脆弱点。" },
      { step: "聚合治理与克服陷阱", detail: "摒弃仅盯当前敞口与线性 Delta 的做法，将压力 CCR 纳入机构级风险限额、资本与对冲预案。" }
    ],
    sections: [
      {
        num: "39.1",
        titleZh: "CCR 四大敞口指标与信用/市场双重风险属性",
        titleEn: "CCR Exposure Measures & Dual Risk Treatment",
        summary: "金融机构对交易对手信用风险（CCR）的度量经历了从“名义本金附加项”到“潜在敞口”，再到允许与贷款组合并模的 **EPE 模型**（Basel II 监管资本基础）的演进。四大核心定义如下：\n1. **当前敞口（Current Exposure / Replacement Cost）**：\\(\\max(0, \\text{MtM})\\)，即假设零回收下对手即刻违约导致的重置损失。\n2. **峰值敞口（Peak Exposure）**：在净额结算集最长到期日之前的未来各时点，敞口分布的高分位数（95% 或 99%）。\n3. **预期敞口（Expected Exposure）**：未来各时点敞口分布的**均值（average）**。\n4. **预期正敞口（EPE）**：EE 在时间维度上的加权平均（计算最低监管资本时通常取第一年或最长合约期限）。需注意**固定利率贷款不产生错向风险**（敞口相对固定）。\n\n**CCR 的双重处理视角**：\n- **视为信用风险**：强调违约时的合同重置与缓释，多在交易达成时通过抵押品管控，之后较少主动交易对冲；但忽略 CVA 会令衍生品估值剧烈波动。\n- **视为市场风险**：允许对冲市场风险损失（甚至按对手 PD 比例逐步将合同置换至其他对手以对冲 CCR），但若仅按市场视角管理，会暴露于对手信用资质骤降与违约风险。\n- **同时视为双重风险**：最审慎但高度复杂——信用视角追踪 CE/PE/EE，市场视角追踪 CVA/CVA VaR。若对 \\(N\\) 个对手及总组合同时运行双视角压力测试，压力结果数量至少为 **\\(2N + 1\\)**；若再叠加瞬时冲击，结果数量至少再翻倍。",
        keyPoints: [
          "必考概念辨析：未来某一特定日期敞口分布的**均值** = Expected Exposure（而非 EPE）；时间加权平均 = EPE；高分位数 = Peak Exposure。",
          "市场视角管理 CCR 的实务优势：可对冲市场风险损失，或按 PD 比例提前置换合同；但其盲区是对对手信用恶化与违约暴露敞口。",
          "固定利率贷款通常不产生错向风险（WWR），因为其敞口不像 OTC 衍生品那样随市场变量波动扩张。"
        ],
        figures: []
      },
      {
        num: "39.2",
        titleZh: "当前敞口、EL、CVA/BCVA 压力测试与常见陷阱",
        titleEn: "Stress Testing CE, EL, CVA, BCVA & Common Pitfalls",
        summary: "**1. 压力测试当前敞口（最常见方法）**：例如假设股市暴跌 25%，对所有对手重新估值并列示最大压力敞口表（含评级、MtM、抵押品与当前敞口）。但它有**两大致命缺陷**：(a) **结果难以聚合且忽略对手信用质量**——简单加总等于假设所有对手同时违约，极不现实，且同等对待高风险初创企业与高评级巨头；(b) **无法识别错向风险（WWR）**——既然不含信用质量，就无法捕捉敞口与 PD 的相关性。\n\n**2. 压力测试预期损失（EL 与压力损失）**：\n- **贷款组合**：对 PD 施加宏观变量（失业率、汇率等）压力得 \\(\\text{EL}_S\\)，**压力损失（Stress Loss）= \\(\\text{EL}_S - \\text{EL}\\)**。\n- **衍生品组合**：用随机市场驱动的 **\\(\\alpha \\times \\text{EPE}_i\\)** 替代固定的 EAD。市场变量冲击（如互换利率、股价）对 EPE 的影响方向因组合方向与保证金配置而异，不像贷款那样通常同向恶化。**特别注意**：金融机构**无需**将对 EPE 的市场压力单独与贷款组合聚合，因为**贷款对市场变量不敏感**、不会随市场波动改变敞口。\n\n**3. 压力测试 CVA 与 BCVA（含 DVA）**：信用视角 EL 与市场视角 CVA 的核心区别有两点：**CVA 采用风险中性（risk-neutral）参数而非物理（physical）参数，且横跨交易全生命周期（而非单一期限）**。对市场变量（利差、互换利率、衍生品价值）施加瞬时冲击重估得 \\(\\text{CVA}_S\\)，压力损失 = \\(\\text{CVA}_S - \\text{CVA}\\)。进一步考虑己方违约期权时，**BCVA** 相对单边 CVA 有两大改动：(a) 引入对手视角的**预期负敞口（ENE）**；(b) 引入**对方存活概率**（\\(S_I\\) 为己方存活概率，\\(S_C\\) 为对手存活概率，取决于 CDS 利差）。注意 DVA 会带来反直觉现象：机构自身信用资质改善反而产生账面亏损。\n\n**4. CCR 压力测试的四大常见陷阱**：(1) 未能将 CCR 压力测试与贷款组合及交易账簿压力测试聚合；(2) 错误地用**当前敞口（Current Exposure）**替代 EE 或 EPE 融入信用/交易测试；(3) 上述错误在**平值（at-the-money, ATM）衍生品**上尤为严重；(4) 使用线性 **Delta 敏感度**近似敞口变化，而真实衍生品敞口呈高度非线性，导致严重误差。",
        keyPoints: [
          "当前敞口压力测试两大缺陷：难以有意义聚合（忽略信用质量）+ 无法揭示错向风险（WWR）。",
          "为何 EPE 压力无需与贷款组合聚合？因为贷款敞口对市场变量不敏感。",
          "CVA vs EL 两大核心差异：风险中性 vs 物理概率；交易全寿命 vs 特定时间区间。",
          "BCVA 相对 CVA 的两处关键补充：ENE（而非 EPE）+ 存活概率（\\(S_I, S_C\\)）。",
          "常见陷阱必考：平值（ATM）衍生品误用当前敞口误差极大；线性 Delta 忽略非线性曲率。"
        ],
        figures: [
          {
            id: "gen_r39_stress_ccr",
            figNum: "补充图 39.1",
            titleZh: "交易对手信用敞口压力测试与反向压力测试流程图",
            captionZh: "展示从历史/假设情景设定、敞口路径与 MPoR 重估、违约相关性与 WWR 联动计算 sCVA，到反向压力测试与治理落地的演进闭环。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "贷款组合预期损失与压力损失",
        latex: "\\text{EL} = \\sum_{i=1}^{N} \\text{PD}_i \\cdot \\text{EAD}_i \\cdot \\text{LGD}_i, \\qquad \\text{EL}_S = \\sum_{i=1}^{N} \\text{PD}_{S,i} \\cdot \\text{EAD}_i \\cdot \\text{LGD}_i, \\qquad \\text{Stress Loss} = \\text{EL}_S - \\text{EL}",
        meaning: "贷款 EAD 相对固定，压力测试主要通过宏观变量冲击违约概率 \\(\\text{PD}_{S,i}\\)。"
      },
      {
        name: "衍生品组合预期损失与压力损失",
        latex: "\\text{EL} = \\sum_{i=1}^{N} \\text{PD}_i \\cdot (\\alpha \\cdot \\text{EPE}_i) \\cdot \\text{LGD}_i, \\qquad \\text{EL}_S = \\sum_{i=1}^{N} \\text{PD}_{S,i} \\cdot (\\alpha \\cdot \\text{EPE}_{S,i}) \\cdot \\text{LGD}_i",
        meaning: "以 \\(\\alpha \\cdot \\text{EPE}_i\\) 替代贷款中的 EAD，使 CCR 敞口可纳入信用组合模型。"
      },
      {
        name: "组合单边 CVA 与压力损失（R39 正成本符号约定）",
        latex: "\\text{CVA} = \\sum_{j=1}^{N} \\text{LGD}_j \\sum_{i=1}^{T} \\text{EE}_j^*(t_i) \\cdot \\text{PD}_j(t_{i-1}, t_i), \\qquad \\text{Stress Loss}_{\\text{CVA}} = \\text{CVA}_S - \\text{CVA}",
        meaning: "使用风险中性边际违约概率与折现预期敞口；对市场变量施加瞬时冲击重算 \\(\\text{CVA}_S\\) 后取差值。"
      },
      {
        name: "含存活概率的双边 CVA（BCVA）",
        latex: "\\text{BCVA} = \\text{LGD}_C \\sum_{i=1}^{T} \\text{EE}^*(t_i) \\cdot \\text{PD}_C(t_{i-1}, t_i) \\cdot S_I(t_{i-1}) + \\text{LGD}_I \\sum_{i=1}^{T} \\text{ENE}^*(t_i) \\cdot \\text{PD}_I(t_{i-1}, t_i) \\cdot S_C(t_{i-1})",
        meaning: "\\(S_I\\) 为金融机构存活概率，\\(S_C\\) 为交易对手存活概率；一方违约产生损失或收益的前提是另一方在此之前尚未违约。"
      }
    ],
    misconceptions: [
      {
        myth: "对全组合所有交易对手的“压力当前敞口”直接相加，即可得到银行最真实的压力信用损失。",
        reality: "简单加总暗含所有对手同时违约且零回收的极端假设，既忽视了各对手自身的信用质量差异，也无法反映错向风险。"
      },
      {
        myth: "把 CCR 仅当作市场风险并用 CVA 管理，就能完全防范交易对手违约风险。",
        reality: "市场视角便于对冲市场波动，但若忽视信用视角仍会暴露于对手信用资质恶化与实际违约损失。"
      },
      {
        myth: "当机构自身信用评级上升、CDS 利差收窄时，BCVA 中的 DVA 项一定会令机构盈利。",
        reality: "恰恰相反！自身信用改善降低了己方违约期权的价值（DVA 收益减少），在 BCVA 会计口径下反而表现为账面亏损。"
      },
      {
        myth: "对衍生品组合执行快速压力测试时，使用当前敞口（Current Exposure）和一阶 Delta 近似足够精确。",
        reality: "对平值（ATM）衍生品，当前敞口接近零但未来敞口波动巨大，误用会严重低估风险；且衍生品敞口高度非线性，线性 Delta 会引入显著误差。"
      }
    ],
    terms: [
      { zh: "当前敞口 / 重置成本", en: "Current Exposure / Replacement Cost", def: "衍生品盯市价值与零的较大值，衡量零回收假设下对手即刻违约造成的损失。" },
      { zh: "峰值敞口", en: "Peak Exposure", def: "未来某一日期敞口概率分布的高置信分位数（通常为 95% 或 99%）。" },
      { zh: "压力损失", en: "Stress Loss", def: "压力情景下的预期损失（或压力 CVA）减去基准预期损失（或基准 CVA）后的增量。" },
      { zh: "存活概率", en: "Survival Probability", def: "某实体在特定未来时点之前未发生违约的概率，在双边 BCVA 公式中由 CDS 利差推得。" },
      { zh: "反向压力测试", en: "Reverse Stress Testing", def: "从击穿资本或限额的不可承受损失出发，反推最可能引发该结果的市场与信用极端情景组合。" }
    ]
  },

  // ==================== READING 40 ====================
  {
    id: 40,
    part: 4,
    partName: "敞口曲线、CVA 与结构化证券化",
    titleZh: "R40 结构化信用风险",
    titleEn: "Structured Credit Risk",
    los: [
      { id: "LO 40.a", textZh: "描述常见结构化产品的类型。", textEn: "Describe common types of structured products." },
      { id: "LO 40.b", textZh: "描述证券化中的分层（Tranching）与信用损失分配机制。", textEn: "Describe tranching and the distribution of credit losses in a securitization." },
      { id: "LO 40.c", textZh: "描述证券化中的现金流瀑布（Waterfall）结构。", textEn: "Describe a waterfall structure in a securitization." },
      { id: "LO 40.d", textZh: "识别证券化流程中的关键参与方并描述可能产生的利益冲突。", textEn: "Identify the key participants in the securitization process and describe conflicts of interest that can arise in the process." },
      { id: "LO 40.e", textZh: "计算并评估三层证券化结构中一至两期的期中现金流。", textEn: "Calculate and evaluate one or two iterations of interim cashflows in a three-tiered securitization structure." },
      { id: "LO 40.f", textZh: "描述证券化结构中超额利差的处理方式，并估算每年末超额抵押（OC）账户价值。", textEn: "Describe the treatment of excess spread in a securitization structure and estimate the value of the overcollateralization account at the end of each year." },
      { id: "LO 40.g", textZh: "解释托管人在每年末为确定流向 OC 账户与股权档现金流所执行的超额利差测试。", textEn: "Explain the tests on the excess spread that a custodian must go through at the end of each year to determine the cash flow to the overcollateralization account and to the equity noteholders." },
      { id: "LO 40.h", textZh: "描述用于计算证券化不同分层信用损失的模拟法。", textEn: "Describe a simulation approach to calculating credit losses for different tranches in a securitization." },
      { id: "LO 40.i", textZh: "解释违约概率与违约相关性如何影响证券化的信用风险（均值与信用 VaR）。", textEn: "Explain how the default probabilities and default correlations affect the credit risk in a securitization." },
      { id: "LO 40.j", textZh: "解释如何衡量各分层的违约敏感度（Default '01）。", textEn: "Explain how default sensitivities for tranches are measured." },
      { id: "LO 40.k", textZh: "描述影响结构化产品的风险因素（系统性风险、分层厚度、贷款粒度）。", textEn: "Describe risk factors that impact structured products." },
      { id: "LO 40.l", textZh: "定义隐含相关性（Implied Correlation）并描述其计量方法。", textEn: "Define implied correlation and describe how it can be measured." },
      { id: "LO 40.m", textZh: "识别发起人与投资者使用结构化信用产品的动机。", textEn: "Identify the motivations for using structured credit products." }
    ],
    bigIdea: "结构化信用产品通过“资产池打包 + 优先劣后分层 + 现金流瀑布”将底层资产风险重新切割分配。本章核心不仅在于掌握三层 CDO 的超额利差测试与期末清算计算，更在于理解**违约相关性（Default Correlation）**这一反直觉杠杆——相关性上升会让损失极端化（要么全好、要么全崩），从而**压低优先档均值却抬高股权档均值**，并在高违约率时令夹层档表现酷似股权档。",
    mindMapNodes: [
      { title: "产品谱系与增信机制", items: ["担保债券 Covered Bond（表内非真实证券化）", "过手 MBS（表外无信用风险，主风险为早偿）与 CMO", "CDO / CLO / CBO / CDO 平方（按信用风险分层）", "增信：外部担保 vs 内部（超额抵押硬增信 / 超额利差软增信）"] },
      { title: "瀑布结构与利益冲突", items: ["期中：先付优先/夹层票息，余钱过 OC 触发器进信托", "期末：不再进信托，全额按优先 -> 夹层 -> 股权分配", "托管人与受托人利益冲突最低", "评级机构（推高优先档）/ 服务商（拖延止赎）冲突显著"] },
      { title: "违约概率与相关性冲击", items: ["PD 上升：所有分层均值全降；股权 VaR 降、优先 VaR 升", "相关性升：优先均值降、股权均值升、全分层 VaR 皆升", "夹层档：低违约似优先档，高违约似股权档", "相关性往往比违约概率本身更关键"] },
      { title: "Default '01、风险与隐含相关性", items: ["Default '01：PD 上下冲击 10 bps，恒正，附着点附近最大", "三大风险：系统性风险、分层过薄、低粒度大额贷款", "隐含相关性：类似 BSM 隐含波动率，不同档呈相关性偏斜"] }
    ],
    causalChain: [
      { step: "资产池打包与分层增信", detail: "发起人将贷款池装入 SPV，切分为优先、夹层、股权档，并配置超额抵押、超额利差或外部担保。" },
      { step: "现金流瀑布按序分配", detail: "每期托管人校验利息覆盖与 OC 触发阈值，在缺口时动用储备信托兜底，期末全额清算分红。" },
      { step: "相关性重塑损失分布形态", detail: "低相关下损失集中于均值附近（股权档必亏、优先档稳如磐石）；高相关下呈双峰极端分布（股权档反而获益）。" },
      { step: "定价校准与尾部风险暴露", detail: "通过 Copula 从市场价格反推各档隐含相关性偏斜，警惕分层过薄和低粒度带来的极端跳跃损失。" }
    ],
    sections: [
      {
        num: "40.1",
        titleZh: "结构化产品类型、分层增信与基础瀑布结构",
        titleEn: "Types of Structured Products, Tranching & Waterfall Structure",
        summary: "资产证券化将产生现金流的信用敏感资产打包并发行新证券。常见产品包括：\n- **担保债券（Covered Bonds）**：**表内**证券化，投资者对发起人享有追索权，并非真正破产隔离的证券化。\n- **抵押贷款过手证券（Mortgage Pass-Through）**：真正的**表外**证券化；多为机构 MBS，无显著违约风险，主要风险是**早偿风险（prepayment risk）**。\n- **担保抵押债务（CMOs）**：对 MBS 现金流分层（如顺序支付 sequential pay，A 档先拿全部本金，早偿风险低于过手证券）。\n- **结构化信用产品（ABS / CBO / CLO / CDO / CDO-squared）**：底层为有风险的债务工具，按信用风险切分为不同优先劣后等级（池子可分为被动静态、主动管理或循环型 revolving）。\n\n**资本结构与信用增信**：\n- **优先档（Senior）**：体量最大、最安全、票息最低，受下层资产垫保护（subordination / credit enhancement）。\n- **夹层档（Mezzanine / Junior）**：下附着于股权档、上分离于优先档，票息/利差较高，常被刻意设计得较薄。\n- **股权档（Equity）**：承担**首损（first loss）**，无固定票息仅享剩余现金流，通常体量**最小/最薄**。\n- **外部增信**：第三方单线保险公司担保（wrap）；**内部增信**：**超额抵押（Overcollateralization, OC）**（如 101 笔贷款对应 100 份债券，期初即存在，属**硬增信**）与**超额利差（Excess Spread）**（资产收益率减去各档承诺成本的差额存入信托账户，期初为零，属**软增信**）。\n\n**瀑布结构数值示例（原书图 40.1 与 40.2）**：1,000 笔相同贷款各 100 万（总本金 10 亿），浮息 = 基准 5% + 300 bps = 8%。优先/夹层/股权占比 80% / 15% / 5%，优先与夹层利差分别为 1% 与 5%（票息 6% 与 10%），OC 触发上限为 1,500 万（超过部分转入信托）。违约率 0% 时，总流入 8,000 万，付优先 4,800 万、夹层 1,500 万，剩余 1,700 万——股权得 1,500 万，**200 万转入信托**；违约率 4% 时，总流入降至 7,680 万，付完优先 4,800 万与夹层 1,500 万后剩余 **1,380 万**全归股权档，**信托转入 0**。",
        keyPoints: [
          "必考辨析：Covered Bond 在表内（非破产隔离、有追索权）；Pass-through MBS 在表外。",
          "分层体量陷阱：股权档通常是**最小/最薄**的切片（而非夹层档），且**无固定票息**。",
          "硬增信 vs 软增信：超额抵押（OC）是硬增信；超额利差（Excess Spread）是软增信（期初为零）。"
        ],
        figures: [
          { id: "fig_40_1", figNum: "图 40.1", titleZh: "瀑布结构现金流分配（违约率 = 0%）", captionZh: "10 亿贷款池流入 8,000 万，优先档 4,800 万、夹层档 1,500 万，剩余 1,700 万中股权得上限 1,500 万、超额 200 万进入信托账户。", kind: "original" },
          { id: "fig_40_2", figNum: "图 40.2", titleZh: "瀑布结构现金流分配（违约率 = 4%）", captionZh: "违约致总流入降至 7,680 万，支付优先与夹层后剩余 1,380 万低于 1,500 万触发线，全部归股权档，信托转入为 0。", kind: "original" }
        ]
      },
      {
        num: "40.2",
        titleZh: "证券化参与方利益冲突与三层现金流瀑布迭代",
        titleEn: "Participants, Conflicts of Interest & Three-Tiered Cash Flows",
        summary: "**核心参与方与利益冲突**：\n- **发起人/赞助人（Originator / Sponsor）**：发放并出售贷款。\n- **承销商（Underwriter）**：设计分层、票息、触发器并承担包销与仓储期间抵押品跌价风险。\n- **信用评级机构（CRAs）**：通过决定附着点实质性参与结构设计，为扩大业务盈利可能存在过度给予高评级、扩大低息优先档规模的利益冲突。\n- **服务商（Servicer）**：收付现金流并在违约时提供流动性及处置止赎；存在拖延止赎以多收服务费、损害投资者利益的冲突。\n- **主动管理者（Manager）**：可能懈怠持续信用监控，因此实务常要求发起人或管理者**自持首损（股权档）**以对齐利益。\n- **托管人与受托人（Custodians and Trustees）**：主要履行文件核验、账户划转等行政职能，**利益冲突最小**。\n\n**三层结构期中与期末现金流测试**：\n设期中贷款利息流入为 \\(L_t\\)，违约回收为 \\(R_t = 0.4 d_t \\cdot \\text{par}\\)，优先与夹层应付票息合计为 \\(B\\)，年度最高转入信托上限为 \\(K\\)，期初信托余额按货币市场利率 \\(r\\) 计息。\n- **情景一（\\(L_t - B \\ge 0\\)）**：若 \\(L_t - B \\ge K\\)，则 \\(K\\) 转入信托（与 \\(R_t\\) 一并积累），股权获得 \\(L_t - B - K\\)；若 \\(0 \\le L_t - B < K\\)，则 \\(L_t - B\\) 全数转入信托，股权得 **0**。\n- **情景二（\\(L_t - B < 0\\)）**：利息不足以覆盖债券票息，缺口为 \\(B - L_t\\)。托管人检验信托账户加当期回收 \\(\\text{OC}_{t-1}(1+r) + R_t\\) 是否足以弥补缺口：足够则债券全额兑付，否则信托耗尽、债券发生减记。\n- **期末（Final Year）**：存续贷款返还本金与最后一期利息，**不再向信托账户划转资金**，无需再做 OC 触发测试。全部现金流（存续本息 + 期末回收 + 信托余额连本带息）按优先 -> 夹层 -> 股权顺序全额清算。",
        keyPoints: [
          "利益冲突最低的参与方：托管人（Custodian）与受托人（Trustee）。",
          "缓解管理者/发起人道德风险的核心安排：要求其自持首损股权档（First-loss piece）。",
          "三层瀑布关键区分：期中先填 OC 信托再分股权；期末不再向信托划转，直接全池汇总按优先劣后顺序清偿。"
        ],
        figures: []
      },
      {
        num: "40.3",
        titleZh: "模拟法、违约概率与相关性冲击、Default '01 及隐含相关性",
        titleEn: "Simulation, PD & Correlation Impacts, Default '01 & Implied Correlation",
        summary: "**模拟法三步**：1. 估计参数（从市场利差推断违约强度/风险率，并设定两两违约相关性参数）；2. 生成违约时间模拟（借助 Copula 确定每笔贷款是否违约与违约时点）；3. 计算组合与各分层信用损失及尾部 Credit VaR。\n\n**违约概率（PD）上升的影响（相关性恒定，图 40.3）**：所有分层的**平均价值（Mean Value）一律下降**。风险（Credit VaR）则分化：**股权档 VaR 下降**（几乎必亏、收益波动变小）；**优先档 VaR 上升**（被波及的尾部风险上升）；**夹层档 VaR 先升后降**（低相关性时似优先档，高相关性时似股权档）。在凸性上，股权档对违约率呈**正凸性**（初跌猛烈后平缓），优先档呈**负凸性**（违约越高跌得越快），夹层档介于两者之间。\n\n**违约相关性上升的影响（PD 恒定，图 40.4）**：相关性升会令违约出现**极端聚集效应**（要么极少违约、要么集中爆发），因此**所有分层的 Credit VaR 均上升**。对平均价值而言：**优先档均值下降**（尾部更易击穿次级垫）；**股权档均值上升**（“极少/零违约”情景概率增加）；**夹层档在低违约率时均值下降（似优先），在高违约率时均值上升（似股权）**。需留意在高相关（如 0.6 vs 0.9）时不同 PD 下的优先档 VaR 非常接近，说明**相关性往往比违约概率本身更关键**。\n\n**违约敏感度（Default '01）**：类似债券 DV01，将 PD 上下各冲击 **10 bps** 并重估各分层：\\(\\text{Default '01} = \\frac{V(p-10\\text{bps}) - V(p+10\\text{bps})}{2}\\)。三大特征：1. 对所有分层和参数组合**恒为正**；2. 违约率高至一定程度后趋近于 0；3. 当违约损失接近分层**附着点（attachment point）**时变化最剧烈（类似平值期权的高 Gamma）。\n\n**结构化产品其他三大风险**：**系统性风险**（即使分散化仍无法消除高相关冲击）、**分层厚度薄**（股权与夹层很薄，导致 95% 与 99% Credit VaR 非常接近，一旦击穿几乎全损）、**贷款粒度低**（如 CMBS 仅包含少数大额贷款，尾部风险高于由大量小额贷款组成的等额池）。\n\n**隐含相关性（Implied Correlation）**：类比 BSM 期的隐含波动率——从可观察的 CDS 利差期限结构提取风险中性违约概率与回收率，假定两两相关性恒定，输入 Copula 模型并校准**使分层模型价格等于市场观察价格**，反推出的相关性即为隐含相关性（或基础相关性 base correlation）。各档隐含相关性并非恒定，从而呈现**相关性偏斜（correlation skew）**。例如 PD 不变但股权档市价上涨，可推断市场隐含相关性**上升**。",
        keyPoints: [
          "必背口诀（相关恒定、PD 上升）：均值全降；VaR 股权降、优先升、夹层先升后降。",
          "必背口诀（PD 恒定、相关上升）：VaR 全升；均值优先降、股权升、夹层低违约降/高违约升。",
          "Default '01 冲击幅度为上下 10 bps，恒正，附着点处类似 ATM 期权高 Gamma。",
          "隐含相关性校准：使用可观察的分层市价 + 风险中性 PD（来自 CDS）反推，而非用于预测分层市价。"
        ],
        figures: [
          { id: "fig_40_3", figNum: "图 40.3", titleZh: "违约概率上升对各分层均值与 Credit VaR 的影响（相关性恒定）", captionZh: "股权档均值与 VaR 同降；优先档均值降而 VaR 升；夹层档均值降而 VaR 先升后降。", kind: "original" },
          { id: "fig_40_4", figNum: "图 40.4", titleZh: "违约相关性上升对各分层均值与 Credit VaR 的影响（违约概率恒定）", captionZh: "所有分层 VaR 一律上升；均值方面股权档上升、优先档下降、夹层档在低违约率下降而在高违约率上升。", kind: "original" }
        ]
      }
    ],
    equations: [
      {
        name: "三层结构超额抵押账户递推与现金流分配",
        latex: "\\text{OC}_{\\text{acc}, t} = \\text{OC}_{\\text{acc}, t-1}(1+r) + \\text{OC}_t + R_t, \\qquad R_t = 0.4\\, d_t \\cdot \\text{par}",
        meaning: "当 \\(L_t - B \\ge 0\\) 时转入 \\(\\text{OC}_t = \\min(L_t - B, K)\\)，股权现金流为 \\(\\max(L_t - B - K, 0)\\)；当 \\(L_t - B < 0\\) 时检验 \\(\\text{OC}_{\\text{acc}, t-1}(1+r) + R_t \\ge B - L_t\\) 能否填补缺口。"
      },
      {
        name: "违约敏感度（Default '01）",
        latex: "\\text{Default '01} = \\frac{V(p - 0.001) - V(p + 0.001)}{2}",
        meaning: "上下对称冲击违约概率 10 个基点（0.001）后的分层价格变动均值，对所有分层恒为正值。"
      }
    ],
    misconceptions: [
      {
        myth: "违约相关性上升会同时拉低 CDO 所有分层的平均价值。",
        reality: "错。相关性上升虽然打击优先档，但增加了“零违约或极少违约”的概率，反而抬升**股权档**（以及高违约率下**夹层档**）的平均价值。"
      },
      {
        myth: "在资本结构分层中，夹层档通常是体量最小的，且与股权档一样支付固定票息。",
        reality: "错。股权档才是通常体量最小、最薄的切片，并且股权档无固定票息，只享有剩余现金流。"
      },
      {
        myth: "隐含相关性计算是用市场观察到的隐含相关系数去给 CDS 定价。",
        reality: "方向反了。隐含相关性是从观察到的 CDS 利差提取风险中性违约概率，再配合观察到的分层市价校准 Copula 模型反推出来的。"
      },
      {
        myth: "证券化过程中受托人与托管人面对的利益冲突最为严重。",
        reality: "恰恰相反，托管人与受托人主要承担行政核验与账户划转，利益冲突最小；冲突主要出现在评级机构、服务商、承销商与管理者身上。"
      }
    ],
    terms: [
      { zh: "担保债券", en: "Covered Bond", def: "资产留在发起人表内、无破产隔离但投资者对发起人享有追索权的债券工具。" },
      { zh: "超额抵押", en: "Overcollateralization (OC)", def: "底层抵押池本金规模超过发行各档债券总面值的安排，属期初即生效的硬信用增信。" },
      { zh: "超额利差", en: "Excess Spread", def: "底层资产池利息收入扣除各档承诺票息与费用后的剩余差额，属软信用增信。" },
      { zh: "违约敏感度", en: "Default '01", def: "将资产池违约概率上下对称冲击 10 bps 时分层价值的平均变动额。" },
      { zh: "隐含相关性", en: "Implied Correlation", def: "在给定风险中性违约概率下，使分层定价模型输出值恰好等于市场观察价格的相关系数。" },
      { zh: "相关性偏斜", en: "Correlation Skew", def: "不同优先劣后分层所对应的隐含（基础）相关性并不相同的市场现象。" }
    ]
  },

  // ==================== READING 41 ====================
  {
    id: 41,
    part: 4,
    partName: "敞口曲线、CVA 与结构化证券化",
    titleZh: "R41 资产证券化导论",
    titleEn: "An Introduction to Securitization",
    los: [
      { id: "LO 41.a", textZh: "定义证券化，描述证券化流程并解释流程中各参与方的角色。", textEn: "Define securitization, describe the securitization process, and explain the roles of participants in the process." },
      { id: "LO 41.b", textZh: "解释证券化流程中的超额抵押、首损档、股权档与现金流瀑布术语。", textEn: "Explain the terms over-collateralization, first-loss piece, equity piece, and cash waterfall within the securitization process." },
      { id: "LO 41.c", textZh: "分析通过信托与公司型 SPV 发行证券化产品的机制差异，并区分三大 SPV 结构：摊销型、循环型与主信托结构。", textEn: "Analyze the differences in the mechanics of issuing securitized products using a trust versus a special purpose vehicle (SPV) and distinguish between the three main SPV structures: amortizing, revolving, and master trust." },
      { id: "LO 41.d", textZh: "解释开展证券化的原因与益处（对金融机构与投资者）。", textEn: "Explain the reasons for and the benefits of undertaking securitization." },
      { id: "LO 41.e", textZh: "描述并评估各类信用增信措施。", textEn: "Describe and assess the various types of credit enhancements." },
      { id: "LO 41.f", textZh: "解释各类证券化结构的绩效分析工具，并识别各工具最适用的资产类别。", textEn: "Explain the various performance analysis tools for securitized structures and identify the asset classes they are most applicable to." },
      { id: "LO 41.g", textZh: "定义并计算相关证券化结构的拖欠率、违约率、月度还款率（MPR）、偿债备付率（DSCR）、加权平均票息（WAC）、加权平均期限（WAM）与加权平均寿命（WAL）。", textEn: "Define and calculate the delinquency ratio, default ratio, monthly payment rate (MPR), debt service coverage ratio (DSCR), the weighted average coupon (WAC), the weighted average maturity (WAM), and the weighted average life (WAL) for relevant securitized structures." },
      { id: "LO 41.h", textZh: "解释早偿预测方法，并计算条件早偿率（CPR）与公共证券协会（PSA）速率。", textEn: "Explain the prepayment forecasting methodologies and calculate the constant prepayment rate (CPR) and the Public Securities Association (PSA) rate." }
    ],
    bigIdea: "资产证券化通过独立破产隔离载体（SPV）以“真实出售（True Sale）”方式将非流动性资产移出发起人表外，重塑风险与期限特征并降低融资成本与监管资本。本章完整梳理从发起、三大 SPV 架构（摊销/循环/主信托）、五大增信机制到资产池体检工具的全谱系：车贷看损失曲线与 APS，信用卡看拖欠/违约/MPR，商业与住宅 MBS 看 DSCR、WAC、WAM、WAL，早偿预测则掌握 SMM、CPR 与 PSA 阶梯标准。",
    mindMapNodes: [
      { title: "SPV 流程与真实出售", items: ["无追索权真实出售 -> 移出发起人表外", "欧陆常设公司型；美国因会计隔离常用信托型 SPV", "常见离岸注册地：开曼、都柏林、荷兰", "三大收益：低成本融资、监管资本释放（提 ROE）、资产风险隔离"] },
      { title: "三大 SPV 结构", items: ["摊销型（过手）：按揭贷款、消费贷（按 WAL 估值）", "循环型：信用卡、汽车贷（受控摊销或软子弹一次偿付）", "主信托：双 SPV（主信托+让与人信托），多期发行共享超额利差"] },
      { title: "五大信用增信", items: ["超额抵押（多放入底层资产保护低评级档）", "池保险（复合保险公司承保本金损失）", "次级分层（B 档从属于 A 档）", "利差上调（Margin Step-up：赎回日后上调票息）", "超额利差（资产收益高于负债票息存入储备账户）"] },
      { title: "分资产类别绩效体检工具", items: ["汽车贷 ABS：损失曲线 + 绝对早偿速度（APS）", "信用卡 ABS：拖欠率（90天+）、违约率、MPR", "商业/住宅 MBS：DSCR、WAC、WAM、WAL", "按揭与助学贷款早偿：SMM、CPR、PSA（30个月爬坡至6%）"] }
    ],
    causalChain: [
      { step: "资产真实出售入 SPV", detail: "发起人无追索权转让资产 pool，实现破产隔离与出表，释放监管资本并消除期限错配。" },
      { step: "匹配资产挑选 SPV 架构", detail: "长久期分期还款资产用摊销型；短期无固定期限应收款用循环型；高频多系列发行用双 SPV 主信托。" },
      { step: "叠加分层与现金流增信", detail: "配置超额抵押、池保险、次级从属、利差上调与超额利差储备账户，并通过现金流瀑布覆盖测试把关。" },
      { step: "监控池性能与早偿速率", detail: "依资产类别持续跟踪拖欠/违约/MPR/DSCR 或 SMM/CPR/PSA 指标，必要时触发加速摊销保护投资者。" }
    ],
    sections: [
      {
        num: "41.1",
        titleZh: "证券化定义、真实出售与核心参与方角色",
        titleEn: "Securitization Process & Roles of Participants",
        summary: "资产证券化是将非流动性、能产生现金流的资产（抵押贷款、信用卡应收款、车贷等）打包出售给独立的第三方法律实体——**特殊目的载体（SPV / SPE）**，由其发行 ABS 或 MBS 的过程。核心前提是**无追索权的“真实出售（True Sale）”**：一旦完成真实出售，资产即从发起人资产负债表中**移除（出表）**，信用风险全部转移至买方，即便发起人日后破产亦不影响 SPV 资产池。\n\n出于税务考虑，SPV 常设在开曼群岛、都柏林或荷兰。欧洲会计准则允许 SPV 采用**公司型（corporation）**，但美国会计规则要求更严格的隔离，因此美国最常见的是**信托型（trust）**。核心参与方包括：**发起人（Originator）**、**发行人（Issuer / SPV）**、**结构设计代理（Structuring Agent）**（常与赞助人重合，负责期限/评级/增信设计与现金流预测）、**受托人（Trustee）**（违约时代表投资者履行信义义务）、**财务担保人（Financial Guarantor）**（常见于主信托，为违约提供保险增信）、**托管人（Custodian）**（保管与分发资金）以及**信用评级机构（CRAs）**（如穆迪、标普、惠誉）。",
        keyPoints: [
          "无追索权出售贷款的直接结果：资产从卖方资产负债表移除，买方承担全部信用风险。",
          "SPV 形态差异：欧洲多用公司型（corporation）；美国因会计出表隔离要求多用信托型（trust）。",
          "第三方发行人/SPV 不参与底层资产的原始发放（origination）。"
        ],
        figures: [
          { id: "fig_41_1", figNum: "图 41.1", titleZh: "资产证券化核心流程示意图", captionZh: "展示发起人将现金流资产池出售给破产隔离的 SPV，SPV 通过发行分级票据向投资者筹资回付发起人的闭环。", kind: "original" }
        ]
      },
      {
        num: "41.2",
        titleZh: "现金流瀑布、三大 SPV 结构、益处与五大信用增信",
        titleEn: "Cash Waterfall, SPV Structures, Benefits & Credit Enhancements",
        summary: "**瀑布与首损档**：证券化通过优先劣后分层将现金流按序分配。如果第一重覆盖测试通过，则向次级档支付利息；一旦**覆盖测试失败**，现金流将转而优先**偿还最高优先档的本金**。最低评级的切片即**首损档（first-loss piece）**，因发起人常自持该无评级最劣后切片，也常称**股权档（equity piece）**。\n\n**三大 SPV 架构对比**：\n1. **摊销型结构（Amortizing / Pass-through）**：按既定分期还本付息表向投资者过手支付，适合住宅/商业按揭及消费贷，估值依赖**加权平均寿命（WAL）**（需纳入早偿假设）。\n2. **循环型结构（Revolving）**：底层无固定摊销计划、本金大额集中偿付，适合**信用卡债务**与汽车贷；回收本金在循环期内用于购买符合标准的新应收款，到期通过受控摊销或**软子弹支付（soft bullet payments）**一次性偿付。\n3. **主信托结构（Master Trust）**：专为高频多系列发行人设计（如信用卡 ABS 与按揭）。在信托安排下常设**双 SPV（主信托 SPV 1 + 让与人信托 grantor trust SPV 2）**进一步实现资产隔离；票据索赔权基于主信托受益权，多个发行系列可**共享超额利差**储备池抵御损失。\n\n**证券化的核心益处**：对金融机构而言有三大动机——**多元化低成本融资与消除期限错配**（SPV 票据评级往往高于发起人本身）、**监管资本管理（提升 ROE）**（Basel I 下移出 8% 资本占用资产；虽自持首损仍需部分资本，但大幅降低总要求）、**风险管理**（移出不良资产）。对投资者而言，获得了分散化、高流动性且经结构定制的风险收益工具。\n\n**五大信用增信措施**：1. **超额抵押（Overcollateralization）**（发债面值低于底层资产本金，常用于保护最低评级切片吸收初损）；2. **池保险（Pool Insurance）**（由复合保险公司承保本金损失）；3. **次级分层（Subordination）**（B 档从属于 A 档）；4. **利差上调（Margin Step-up）**（赎回日后若未赎回则提高票息，激励投资者并促使发行人再融资）；5. **超额利差（Excess Spread）**（资产端收益率高于 SPV 负债端成本，扣除管理费后存入储备账户，无损失则退回发起人）。",
        keyPoints: [
          "必考结构匹配：信用卡 ABS 典型采用**循环型/主信托**；住宅与商业按揭采用**摊销型**。",
          "双重 SPV 架构（主信托 + 让与人信托）是多系列共享超额利差的信用卡 ABS 核心特征。",
          "利差上调（Margin Step-up）：赎回日后票息**上调**（增强吸引力的增信手段）；超额利差前提是**负债端成本低于资产端收益**。"
        ],
        figures: [
          { id: "fig_41_2", figNum: "图 41.2", titleZh: "现金流瀑布分配与覆盖测试流程", captionZh: "覆盖测试通过时次级档正常获息；测试失败则触发保护机制，优先清偿最高等级票据本金。", kind: "original" },
          { id: "fig_41_3", figNum: "图 41.3", titleZh: "信用卡 ABS 主信托双 SPV 结构", captionZh: "发起人将应收款售予主信托（SPV 1），再存入让与人信托（SPV 2）；多个发行系列共享超额利差与财务担保。", kind: "original" }
        ]
      },
      {
        num: "41.3",
        titleZh: "证券化绩效比率与资产池体检计算",
        titleEn: "Securitized Structure Performance Ratios",
        summary: "ABS/MBS 与 CDO 的重要区别在于**底层贷款分散度**：CDO 通常少于 200 笔贷款，而 ABS/MBS 常涵盖数千名借款人。\n- **汽车贷款 ABS**：抵押车变现流动性高、期限短（3-5 年）、早偿稳定，适用**损失曲线（Loss Curve）**（优质贷较平稳，次级贷前期陡峭）和**绝对早偿速度（APS）**（实际期间偿付占总池余额比例）。\n- **信用卡 ABS**（无固定期限，多数 6 个月内还清，触发提前摊销）：\n  1. **拖欠率（Delinquency Ratio）** = 逾期 **90 天以上**应收款 / 总应收款池；\n  2. **违约率（Default Ratio）** = 已核销（written off）应收款 / 总应收款池；\n  3. **月度还款率（MPR）** = 月度本息还款总额 / 总应收款池（评级机构要求设最低 MPR 触发提前摊销）。\n- **MBS 绩效工具**：\n  1. **偿债备付率（DSCR）** = 净营业收入（NOI）/ 总偿债支出（小于 1 表示入不敷出，住宅按揭典型 2.5-3.0）；\n  2. **加权平均票息（WAC）** = 各贷款池票息按余额加权平均；\n  3. **加权平均期限（WAM）** = 各池剩余到期时间按余额加权平均（按法定到期日计含流动性风险，按重置日计捕捉早偿影响）；\n  4. **加权平均寿命（WAL）** = \\(\\sum \\frac{a_t}{365} \\times \\text{PF}(t)\\)（\\(a_t\\) 为距下次付款实际天数，\\(\\text{PF}(t)\\) 为按还款比例调整的池因子）。",
        keyPoints: [
          "信用卡拖欠率口径：严格取逾期 **90 天以上**（不含 30/60 天档）。",
          "DSCR < 1 意味着底层商业物业净营业收入不足以偿付本息。",
          "WAM 对比：按法定到期日衡量流动性风险；按重置日捕捉早偿对期限的压缩效应。"
        ],
        example: {
          title: "信用卡指标与 MBS WAC/WAM 综合计算（原书 Examples）",
          given: "信用卡池总额 \\(\\$57.8\\text{M}\\)（逾期 90 天+ \\(\\$0.88\\text{M}\\)、核销 \\(\\$1.1\\text{M}\\)、月还款 \\(\\$1.56\\text{M}\\)）；另有一 MBS 由三池构成：\\(\\$6\\text{M}\\)（票息 7.8%，180 天）、\\(\\$10\\text{M}\\)（6.0%，360 天）、\\(\\$4\\text{M}\\)（5.0%，90 天）。",
          solution: "1. 信用卡指标：拖欠率 \\(= 0.88/57.8 = 1.522\\%\\)；违约率 \\(= 1.1/57.8 = 1.903\\%\\)；MPR \\(= 1.56/57.8 = 2.699\\%\\)。\n2. MBS WAC（总池 20M）\\(= (6 \\times 7.8\\% + 10 \\times 6.0\\% + 4 \\times 5.0\\%)/20 = 6.34\\%\\)。\n3. MBS WAM \\(= (6 \\times 180 + 10 \\times 360 + 4 \\times 90)/20 = 5{,}040/20 = 252\\text{ 天}\\)。"
        },
        figures: []
      },
      {
        num: "41.4",
        titleZh: "早偿预测方法：SMM、CPR 与 PSA 标准",
        titleEn: "Prepayment Forecasting Methodologies (SMM, CPR & PSA)",
        summary: "以**抵押贷款（mortgages）和助学贷款（student loans）**为底层的 MBS/ABS，最常用的早偿预测工具是 **SMM、CPR 与 PSA**（在固定计划还款下，早偿会压低 MBS 收益率）。\n- **单月早偿率（SMM）**：单月按比例提前偿还的本金比例（扣除计划偿还本金后）。\n- **条件早偿率（CPR）**：年化早偿速率，\\(\\text{CPR} = 1 - (1 - \\text{SMM})^{12}\\)。\n- **公共证券协会（PSA）基准**：**100% PSA** 假设新发放池子的早偿率从 **0% 起步，前 30 个月每月线性递增 0.2%**，在第 30 个月达到 **6.0%** 后保持恒定直至到期。其他情景按倍数同比缩放：如 **50% PSA** 每月递增 0.1%（平台期 3%）；**150% PSA** 每月递增 0.3%（平台期 9%）。",
        keyPoints: [
          "必考资产匹配：SMM / CPR / PSA 最适用于**抵押贷款**与**助学贷款**证券化产品。",
          "100% PSA 关键数字：30 个月爬坡期，每月 +0.2%，第 30 个月起平台期恒为 6.0%。",
          "CPR 与 SMM 换算是指数复利公式 \\(1 - (1-\\text{SMM})^{12}\\)，而非简单乘以 12。"
        ],
        example: {
          title: "SMM 转 CPR 计算（原书 Example）",
          given: "某 ABS 的单月早偿率 \\(\\text{SMM} = 1.5\\%\\)。",
          solution: "\\(\\text{CPR} = 1 - (1 - 0.015)^{12} = 1 - 0.985^{12} = 1 - 0.8341 = 16.59\\%\\)（低于简单年化 \\(1.5\\% \\times 12 = 18\\%\\)）。"
        },
        figures: [
          {
            id: "fig_41_5",
            figNum: "图 41.5",
            titleZh: "不同 PSA 早偿情景下的 CPR 曲线",
            captionZh: "对比 50% PSA（平台 3%）、100% PSA（平台 6%）与 150% PSA（平台 9%）在前 30 个月线性爬坡后的恒定早偿路径。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "信用卡 ABS 三大核心触发指标",
        latex: "\\text{Delinquency} = \\frac{\\text{90天+逾期额}}{\\text{总池}}, \\quad \\text{Default} = \\frac{\\text{核销额}}{\\text{总池}}, \\quad \\text{MPR} = \\frac{\\text{月本息还款}}{\\text{总池}}",
        meaning: "用于监测无固定期限循环池的信用质量恶化与还款速度，触发提前摊销保护机制。"
      },
      {
        name: "MBS 偿债备付率、WAC、WAM 与 WAL",
        latex: "\\text{DSCR} = \\frac{\\text{NOI}}{\\text{总偿债支出}}, \\quad \\text{WAC} = \\sum w_i c_i, \\quad \\text{WAM} = \\sum w_i m_i, \\quad \\text{WAL} = \\sum \\frac{a_t}{365}\\,\\text{PF}(t)",
        meaning: "DSCR 评估商业按揭偿付安全垫；WAC/WAM/WAL 刻画贷款池加权票息、剩余期限与本金回收加权平均寿命。"
      },
      {
        name: "条件早偿率（CPR）与单月早偿率（SMM）换算",
        latex: "\\text{CPR} = 1 - (1 - \\text{SMM})^{12}, \\qquad \\text{SMM} = 1 - (1 - \\text{CPR})^{1/12}",
        meaning: "复利折算单月与年化早偿速率；100% PSA 前 30 个月每月 CPR 递增 0.2%，之后恒定 6.0%。"
      }
    ],
    misconceptions: [
      {
        myth: "计算条件早偿率（CPR）时，只需将单月早偿率 SMM 乘以 12。",
        reality: "必须使用复利公式 \\(1 - (1 - \\text{SMM})^{12}\\)；例如 SMM = 1.5% 时 CPR = 16.59%，而非 18%。"
      },
      {
        myth: "助学贷款证券化产品主要使用汽车贷的损失曲线与绝对早偿速度（APS）。",
        reality: "错。抵押贷款和助学贷款最适用 SMM、CPR 与 PSA；损失曲线与 APS 主要适用于汽车贷款 ABS。"
      },
      {
        myth: "证券化设计中 SPV 的资产端利率低于负债端发行票息以制造超额利差。",
        reality: "恰恰相反。负债端（SPV 发行票据）融资成本必须低于资产端（底层贷款）收益率，差额扣除费用后才形成超额利差。"
      },
      {
        myth: "信用卡 ABS 最典型采用摊销型（过手）结构。",
        reality: "信用卡应收款无固定摊销期且短期内大额偿还，典型采用循环型或主信托（Master Trust）结构。"
      }
    ],
    terms: [
      { zh: "特殊目的载体", en: "Special Purpose Vehicle (SPV)", def: "专为证券化设立的独立法律实体（公司或信托），实现资产破产隔离。" },
      { zh: "真实出售", en: "True Sale", def: "无追索权的资产转移方式，将资产与信用风险彻底从发起人表内移除。" },
      { zh: "主信托结构", en: "Master Trust", def: "通过双 SPV 架构允许高频发行人多次发债并跨系列共享超额利差储备池的证券化结构。" },
      { zh: "绝对早偿速度", en: "Absolute Prepayment Speed (APS)", def: "汽车贷款 ABS 常用指标，衡量实际当期偿付金额占总抵押池余额的百分比。" },
      { zh: "月度还款率", en: "Monthly Payment Rate (MPR)", def: "信用卡 ABS 指标，等于月度本息还款额除以总应收款池余额，常设最低触发线。" },
      { zh: "公共证券协会早偿标准", en: "PSA Prepayment Benchmark", def: "100% PSA 设定前 30 个月 CPR 从 0% 起每月升 0.2%，第 30 个月达 6% 后保持恒定。" }
    ]
  }
);
