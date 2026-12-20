window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 31 ====================
  {
    id: 31,
    part: 3,
    partName: "信用衍生品、CCR 与中央清算",
    titleZh: "R31 信用衍生品",
    titleEn: "Credit Derivatives",
    los: [
      { id: "LO 31.a", textZh: "描述信用衍生品、信用违约互换（CDS）、总收益互换（TRS）与担保债务凭证（CDO）。", textEn: "Describe a credit derivative, credit default swap (CDS), total return swap, and collateralized debt obligation (CDO)." },
      { id: "LO 31.b", textZh: "解释在 CDS 估值中如何考虑信用风险敞口并计算 CDS 利差。", textEn: "Explain how to account for credit risk exposure in valuing a CDS." },
      { id: "LO 31.c", textZh: "识别用于给 CDS 估值的违约概率（风险中性违约概率）。", textEn: "Identify the default probabilities used to value a CDS." },
      { id: "LO 31.d", textZh: "评估信用指数与固定票息在 CDS 交易定价中的运用。", textEn: "Evaluate the use of credit indices and fixed coupons in pricing CDS transactions." },
      { id: "LO 31.e", textZh: "定义 CDS 远期与 CDS 期权。", textEn: "Define CDS forwards and CDS options." },
      { id: "LO 31.f", textZh: "描述使用利差支付法与违约时间高斯 Copula 模型为合成 CDO 估值的过程。", textEn: "Describe the process of valuing a synthetic CDO using the spread payments approach and the Gaussian copula model of time to default approach." },
      { id: "LO 31.g", textZh: "定义隐含相关性的两种度量：复合（分级）相关性与基准相关性。", textEn: "Define the two measures of implied correlation: compound (tranche) correlation and base correlation." },
      { id: "LO 31.h", textZh: "讨论估计违约相关性的替代方法。", textEn: "Discuss alternative approaches used to estimate default correlation." }
    ],
    bigIdea: "信用衍生品首次将信用风险从底层债券或贷款中“剥离（unbundle）”出来，使其成为可独立定价、对冲和交易的资产。本章以 CDS 为核心主线，打通无套利基差（CDS-Bond Basis）、风险中性违约强度定价、逐日盯市、二元 CDS、信用指数与固定票息预付金结算，进而延伸至同时对冲利率与信用风险的 TRS，以及依赖违约相关性（Copula 微笑与偏斜）分层的合成 CDO 定价。",
    mindMapNodes: [
      { title: "核心信用衍生品", items: ["CDS：剥离信用风险，事后付息（arrears）", "CDS-Bond Basis = CDS 利差 - 债券利差（无套利约为 0）", "TRS：交换总收益与基准利率+利差（含利率风险）", "CDO：按瀑布分配现金流与违约损失"] },
      { title: "CDS 定价与风险中性概率", items: ["生存概率与违约概率（恒定违约强度）", "PV(预期保费+应计保费) = PV(预期赔付)", "市场隐含风险中性 PD 与回收率假设的联动", "二元 CDS（Binary CDS）：RR = 0"] },
      { title: "标准化、指数与衍生品", items: ["CDX NA IG 与 iTraxx Europe（125 家等权）", "违约后剔除该实体，其余 124 家名义本金不变", "固定票息与前端预付金（Up-front Payment）", "CDS 远期与期权：提前违约则合约终止"] },
      { title: "合成 CDO 与违约相关性", items: ["权益层（0-5%）/ 夹层（5-25%）/ 优先层（25-100%）", "利差支付法：s = C / (A + B)", "单因子高斯 Copula（同质假设与常数相关系数）", "复合相关性微笑 vs 基准相关性偏斜与 5 类替代模型"] }
    ],
    causalChain: [
      { step: "传统缓释难以剥离信用风险", detail: "直接出售贷款会连同客户关系与利率敞口一并转移，交易成本高且流动性差。" },
      { step: "CDS 实现违约风险独立定价", detail: "保护买方定期后付保费，换取参照实体违约时按最便宜可交割债券（CTD）差额获赔。" },
      { step: "标准化指数与固定票息扩容流动性", detail: "CDX/iTraxx 覆盖 125 家实体，统一票息与季度结算日将利差差异一次性折算为预付金。" },
      { step: "合成 CDO 打包违约相关性风险", detail: "单因子高斯 Copula 暴露肥尾不足与微笑/偏斜缺陷，推动随机回收率与动态模型发展。" }
    ],
    sections: [
      {
        num: "31.1",
        titleZh: "信用衍生品框架、CDS 结构与定价估值",
        titleEn: "Credit Derivatives, CDS Structure & Valuation",
        summary: "传统信用风险缓释工具的一大缺陷在于无法将信用风险从底层资产中**剥离（unbundle）**。信用衍生品（CDS、TRS、CDO）作为场外（OTC）合约，其收益取决于特定发行人信用质量变化，使机构无需出售基础资产即可转移违约风险并实现**价格发现（price discovery）**。例如，专攻航空业的银行 A 与专攻能源业的银行 B，可通过信用衍生品低成本对冲行业负相关敞口，而不必直接互售贷款。\n\n**信用违约互换（CDS）**是最主流的信用衍生品：保护买方（insured）向保护卖方（insurer）定期支付 CDS 利差，直至到期或违约（以先到者为准）。与普通保险在期初预付保费不同，CDS 保费采取**期末后付（in arrears）**方式。因此一旦发生违约，保护买方需补交上一结算日至违约日的**应计保费（accrual payment）**，保护卖方赔付违约损失。ISDA 标准化 CDS 常见期限为 1、3、7、10 年，季度结算日固定为 3 月 20 日、6 月 20 日、9 月 20 日和 12 月 20 日。为防止套利，同期限的 CDS 利差应近似等于风险债券相对基准利率的收益率利差，两者之差称为 **CDS-债券基差（CDS-bond basis）**，无套利均衡下接近于零。\n\n违约后的**回收率（recovery rate, RR）**指债券在违约后即刻的市场交易价格占面值比例。由于实物交割时合同允许买方从同等级债券池中挑选任意一只交割，保护买方必然会选择**最便宜可交割债券（CTD）**，故回收率以 CTD 价格为准。\n\n给 CDS 估值需要四项输入：(1) 互换期限；(2) 无风险利率；(3) **违约强度/风险率（hazard rate, \\(\\lambda\\)）**；(4) 回收率。尽管风险率 \\(\\lambda\\) 假定为常数，但随着生存概率 \\(PS_t = e^{-\\lambda t}\\) 逐年下降，各年度边际违约概率 \\(PD_t = PS_{t-1} - PS_t\\) 会逐年递减。CDS 公平利差 \\(s\\) 满足核心均衡：**保护买方预期支付现值（常规保费现值 + 应计保费现值）= 保护卖方预期赔付现值**。",
        keyPoints: [
          "必考区别：CDS 保费期末后付（in arrears），违约时买方必须补付上一付息日至违约日的应计保费（accrual payment）。",
          "无套利条件：CDS-bond basis = CDS spread - bond yield spread 约为 0，计算债券利差时必须匹配相同期限的基准互换固定利率。",
          "回收率锚定 CTD（最便宜可交割债券）违约即刻市场价，而非债券池平均价。",
          "定价恒等式：PV(E[常规保费]) + PV(E[应计保费]) = PV(E[赔付])。"
        ],
        analogy: "CDS 就像给邻居的房子买火险并按季度后付保费：房子只要安然无恙你就按期交费；若在季度过了一半时起火，保险公司赔偿房子损失（扣除残值 RR），同时你也要结清那半个季度的应计保费。",
        example: {
          title: "3 年期 CDS 公平利差计算（原书 Example）",
          given: "3 年期 CDS 名义本金 \\(\\$1\\)，风险率 \\(\\lambda = 3\\%\\)，回收率 \\(RR = 35\\%\\)，连续复利无风险利率 \\(r = 4\\%\\)，按年结算，假定违约均发生在年中（\\(t = 0.5, 1.5, 2.5\\)）。",
          solution: "1. **生存与违约概率**（见图 31.2）：\\(PS_1 = e^{-0.03} = 0.97045\\)，\\(PS_2 = 0.94176\\)，\\(PS_3 = 0.91393\\)；边际违约概率 \\(PD_1 = 0.0296\\)，\\(PD_2 = 0.0287\\)，\\(PD_3 = 0.0278\\)。\n2. **常规保费现值**：按 \\(e^{-0.04t}\\) 折现，\\(PV = (0.97045 \\times 0.9608 + 0.94176 \\times 0.9231 + 0.91393 \\times 0.8869)s = 2.6123s\\)。\n3. **应计保费现值**：年中违约需支付半个周期利差 \\(s/2\\)，按 \\(t-0.5\\) 折现，合计 \\(0.0406s\\)。故总预期流入现值为 \\(2.6123s + 0.0406s = 2.6529s\\)。\n4. **预期赔付现值**：每年预期赔付 \\((1 - 0.35) \\times PD_t\\)，如第 2 年为 \\(0.65 \\times 0.0287 = 0.0187\\)；三年折现总和为 \\(0.0528\\)。\n5. **求解公平利差**：\\(2.6529s = 0.0528 \\implies s = 0.0199 = 1.99\\%\\)（199 bps）。"
        },
        figures: [
          {
            id: "fig_31_1",
            figNum: "图 31.1",
            titleZh: "信用违约互换（CDS）基本交易结构",
            captionZh: "展示保护买方定期支付利差（Spread）与违约发生时保护卖方支付赔付金的双向现金流机制。",
            kind: "original"
          },
          {
            id: "fig_31_2",
            figNum: "图 31.2",
            titleZh: "生存概率与边际违约概率（风险率 = 3%）",
            captionZh: "在恒定风险率 3% 假设下，第 1 至第 3 年末累计生存概率逐步下降，各年度违约概率从 0.0296 递减至 0.0278。",
            kind: "original"
          }
        ]
      },
      {
        num: "31.2",
        titleZh: "风险中性概率、盯市估值、信用指数与 CDS 衍生品",
        titleEn: "Risk-Neutral PD, MtM, Binary CDS, Indices & Options",
        summary: "CDS 估值使用的并非真实世界（历史）违约概率，而是市场报价隐含的**风险中性违约概率（Risk-Neutral PD）**。风险中性违约概率近似与 \\(1/(1-RR)\\) 成正比：在保持市场 CDS 报价不变的前提下，若假设较高的回收率，反推隐含的风险中性 PD 也必然较高（两者的乘积大致锚定市场利差）。因此，只要用风险中性 PD 定价，初始回收率假设偏差对市场利差复原影响不大。\n\nCDS 每日执行**逐日盯市（MtM）**：利差走阔时，保护买方盈利、保护卖方亏损；利差收窄时相反。对保护卖方而言，\\(\\text{MtM} = \\text{PV}(E[\\text{payments}]) - \\text{PV}(E[\\text{payoff}])\\)。**二元 CDS（Binary CDS）**无论实际回收率高低，违约时均赔付全部名义本金（等价于 \\(RR = 0\\)），故其利差等于普通 CDS 利差除以 \\(1 - RR\\)（上例为 \\(1.99\\% / 0.65 = 3.06\\%\\)）。\n\n**信用指数**支持一键交易一篮子发行人信用风险，最具代表性的是 **CDX NA IG**（北美）与 **iTraxx Europe**（欧洲），各包含 **125 家等权重**投资级公司。当某一家成分公司违约时，卖方按该公司对应名义本金赔付 \\((1 - RR)\\)，**合约并不终止也不替换新公司，而是继续保留剩余 124 家公司且每家名义本金不变**，后续年付保费等比例调降（指数每半年滚动更新成分，但仅适用于新签合约）。为提升流动性，标准化 CDS 采用**固定票息（fixed coupon）**，固定票息 \\(c\\) 与市场公平利差 \\(s\\) 之差通过**前端预付金（up-front payment）**一次结清：报价 \\(\\text{price} = 100 - [100 \\times D \\times (s - c)]\\)。若 \\(s < c\\)，报价大于 100，买方多付了定期票息，故保护卖方需向买方支付预付金。\n\n**CDS 远期**约定未来某时点以固定利差签入指定期限的 CDS（按市场利率签订时**无需支付期权费**）；**CDS 期权**赋予持有人在到期时以行权利差买入或卖出 CDS 保护的权利（**必须向期权卖方支付期权费**）。若参照实体在远期或期权到期前违约，合约自动**终止失效（ceases to exist）**。",
        keyPoints: [
          "风险中性 PD 特性：给定市场报价，假设 RR 越高 -> 隐含风险中性 PD 越高（按 1/(1-RR) 缩放）。",
          "MtM 方向记忆：市场利差走阔（信用恶化）-> 保护买方赚钱、保护卖方亏钱。",
          "CDX NA IG / iTraxx 单一违约处置：赔付后继续以 124 家等权存续，每家名义本金保持不变。",
          "固定票息预付金方向：若实际利差 s < 固定票息 c，价格 > 100，保护卖方付钱给保护买方；反之买方付给卖方。"
        ],
        example: {
          title: "CDS 盯市价值与固定票息预付金（原书 Example）",
          given: "(1) 一份原期限 3.5 年、名义本金 \\(\\$1\\text{M}\\)、合同利差 \\(1.50\\%\\) 的 CDS 经过半年后，当前 3 年期利差升至 \\(1.99\\%\\)（\\(PV_{\\text{payoff}} = 0.0528\\)，年化保费因子 \\(2.6529\\)）。(2) 5 年期 CDX NA IG 固定票息 \\(100\\text{ bps}\\)，当前利差 \\(65\\text{ bps}\\)，久期 \\(D = 4.125\\)，每家公司名义本金 \\(\\$100{,}000\\)。",
          solution: "(1) **CDS 盯市价值**：保护卖方收到原保费现值为 \\(2.6529 \\times 0.015 = 0.0398\\)，预期赔付现值 \\(0.0528\\)，故卖方 MtM = \\(0.0398 - 0.0528 = -0.0130\\)（即每 \\(\\$1\\text{M}\\) 亏损 \\(\\$13{,}000\\)，买方盈利 \\(\\$13{,}000\\)）。\n(2) **预付金**：\\(\\text{price} = 100 - [100 \\times 4.125 \\times (0.0065 - 0.01)] = 101.44\\)，即预付比例 \\(1.44\\%\\)。因价格 > 100，保护卖方支付给买方：\\(125 \\times 100{,}000 \\times 0.0144 = \\$180{,}000\\)。"
        },
        figures: []
      },
      {
        num: "31.3",
        titleZh: "总收益互换（TRS）、合成 CDO 与违约相关性",
        titleEn: "Total Return Swaps, Synthetic CDOs & Default Correlation",
        summary: "**总收益互换（TRS）**是指一方支付参照资产的总收益（票息/股息 + 价格变动），换取固定或浮动利率（市场基准利率 + 利差）。由于标的债券价格波动涵盖利率与信用两方面，TRS **不是纯粹的信用衍生品**，它同时对冲信用风险与利率风险，并常被用作间接融资工具（收取债券总收益的一方等价于以“基准利率 + 利差”借款购债）。该利差同时补偿 TRS 支付方承受的接收方信用风险以及**债券与接收方信用风险之间的相关性**。\n\n**担保债务凭证（CDO）**是对风险债务组合的**分级（tranched）**索取权，按**分配瀑布（distribution waterfall）**依次向优先层、夹层与权益层分配现金流并逆序吸收违约损失。**合成 CDO** 不直接购买现货债券，而是通过卖出 CDS 保护复制现金 CDO 的损益，通常无需初始现金出资，仅需提交保证金。以 \\(\\$100\\text{M}\\)（25 只债券各 \\(\\$4\\text{M}\\)，均利差 \\(2\\%\\)）为例：权益层（0-5%，\\(\\$5\\text{M}\\)）最先吸损、获息 \\(10\\%\\)；夹层（5-25%，\\(\\$20\\text{M}\\)）次之、获息 \\(5.625\\%\\)；优先层（25-100%，\\(\\$75\\text{M}\\)）最后受冲、获息 \\(0.5\\%\\)。\n\n合成 CDO 分级定价有两大方法：(1) **利差支付法**：令预期利差流入现值 \\(s(A+B)\\) 等于预期违约赔付现值 \\(C\\)，解出盈亏平衡利差 \\(s = C / (A+B)\\)；(2) **单因子高斯 Copula 模型**：假设所有实体具有同质违约时间分布 \\(Q(t) = 1 - e^{-\\lambda t}\\)，任意两家实体相关性为常数 \\(\\rho\\)，在给定共同宏观因子 \\(F\\) 条件下各实体违约彼此独立，从而可用**二项分布**计算恰好 \\(k\\) 家违约的概率与各层级损失。\n\n给定行业标准回收率 \\(40\\%\\)，可通过市场分级报价反推**隐含相关性（implied correlation）**：**复合（分级）相关性（compound/tranche correlation）**在实务中呈现**“相关性微笑（correlation smile）”**（初级层高、中间层低、优先层再升高）；**基准相关性（base correlation）**则呈现随优先级上升而递增的**“相关性偏斜（correlation skew）”**。微笑与偏斜均说明单因子高斯 Copula 模型未能充分刻画现实中的肥尾风险。替代模型包括五类：**异质模型**、**其他 Copula（Student-t、Archimedean、Clayton、Marshall-Olkin）**、**随机回收率与因子载荷**、**隐含 Copula 模型**及**动态模型（结构化与约化模型）**。",
        keyPoints: [
          "TRS 并非纯信用衍生品：它同时转移信用风险与利率风险，兼具表外融资属性。",
          "合成 CDO 无需初始全额现金购债，各层级利差须与其风险优先级（seniority）一致。",
          "隐含相关性形态必考：复合相关性（compound）呈微笑（smile）；基准相关性（base）呈偏斜（skew，随优先级上升）。",
          "五类高斯 Copula 替代模型中，结构化与约化模型属于动态模型（dynamic models）。"
        ],
        figures: [
          {
            id: "fig_31_7",
            figNum: "图 31.7",
            titleZh: "总收益互换（TRS）结构",
            captionZh: "TRS 支付方将底层贷款或债券的总收益转付给接收方，接收方支付市场基准利率加信用利差以完成融资与风险转移。",
            kind: "original"
          },
          {
            id: "fig_31_8",
            figNum: "图 31.8",
            titleZh: "包含 N 只底层证券的 CDO 分级结构",
            captionZh: "SPV 聚合 N 只底层证券现金流，通过分级结构发行权益层、夹层与优先层以满足不同风险偏好投资者。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "CDS-债券基差与无套利关系",
        latex: "\\text{CDS-bond basis} = \\text{CDS spread} - \\text{bond yield spread} \\approx 0",
        meaning: "债券收益率利差相对同期限市场基准利率（如互换固定利率）计算；均衡时基差趋近于零。"
      },
      {
        name: "生存概率与第 t 年违约概率",
        latex: "PS_t = e^{-\\lambda t}, \\qquad PD_t = PS_{t-1} - PS_t",
        meaning: "\\(\\lambda\\) 为恒定违约强度（hazard rate），边际年度违约概率随时间递减。"
      },
      {
        name: "二元 CDS 与固定票息报价",
        latex: "s_{\\text{binary}} = \\frac{s_{\\text{vanilla}}}{1 - RR}, \\qquad \\text{price} = 100 - [100 \\times D \\times (s - c)]",
        meaning: "二元 CDS 假设零回收率；固定票息 \\(c\\) 与市场利差 \\(s\\) 的差异乘以久期 \\(D\\) 后在期初以预付金结清。"
      },
      {
        name: "合成 CDO 分级盈亏平衡利差（利差支付法）",
        latex: "s = \\frac{C}{A + B}, \\qquad \\text{NP} = (s - s^*)(A + B)",
        meaning: "\\(C\\) 为层级预期违约损失现值，\\(A\\) 为剩余本金定期利差现值因子，\\(B\\) 为违约期间应计利差现值因子。"
      },
      {
        name: "单因子高斯 Copula 条件违约概率与二项分布",
        latex: "Q(t \\mid F) = \\Phi\\left(\\frac{\\Phi^{-1}(Q(t)) - \\sqrt{\\rho}\\,F}{\\sqrt{1 - \\rho}}\\right), \\qquad P(k) = \\binom{n}{k} Q(t \\mid F)^k [1 - Q(t \\mid F)]^{n-k}",
        meaning: "在共同宏观因子 \\(F\\) 条件下，\\(n\\) 家同质公司违约相互独立，\\(\\rho\\) 为违约时间 Copula 相关系数。"
      }
    ],
    misconceptions: [
      {
        myth: "CDS 像车险一样在期初预付保费，违约时无需再补交任何保费。",
        reality: "CDS 保费在结算期末**后付（in arrears）**，因此违约时保护买方必须支付上一结算日至违约日的应计保费（accrual payment）。"
      },
      {
        myth: "当 CDX NA IG 指数中有一家公司违约后，管理人会立刻用另一家投资级公司将其替换。",
        reality: "已有合约不替换！违约方获赔后退出，现有 CDS 合约继续以剩余 124 家公司运行且每家名义本金保持不变；成分更新每半年一次，仅适用于新签合约。"
      },
      {
        myth: "复合（分级）相关性与基准相关性都随层级优先级升高而单调上升（偏斜）。",
        reality: "只有**基准相关性（base correlation）**呈单调上升的偏斜（skew）；**复合相关性（compound correlation）**呈现 U 型的相关性微笑（smile）。"
      },
      {
        myth: "TRS 是纯粹的信用衍生品，只转移违约风险。",
        reality: "TRS 交换资产总收益（含价格变动与票息），因此同时转移信用风险与利率风险，并具备融资功能。"
      }
    ],
    terms: [
      { zh: "最便宜可交割债券", en: "Cheapest-to-Deliver (CTD)", def: "在允许一篮子同顺位债券实物交割的 CDS 中，违约后市价最低、保护买方会优先交割以最大化赔付的债券。" },
      { zh: "违约强度 / 风险率", en: "Hazard Rate", def: "给定存续至今的条件下瞬时违约概率密度，CDS 简化模型中常设为常数 \\(\\lambda\\)。" },
      { zh: "风险中性违约概率", en: "Risk-Neutral PD", def: "由市场交易的 CDS 报价反推隐含的理论违约概率，区别于历史统计得到的真实违约概率。" },
      { zh: "前端预付金", en: "Up-front Payment", def: "标准化固定票息 CDS 在成交期初，为平衡固定票息与公允利差差异而一次性结算的款项。" },
      { zh: "高斯 Copula", en: "Gaussian Copula", def: "将各边际违约时间分布联合为多元分布的连接函数，单因子形式假定两两违约时间相关性恒定。" },
      { zh: "相关性微笑与偏斜", en: "Correlation Smile / Skew", def: "复合隐含相关性呈微笑状、基准隐含相关性呈递增偏斜状的现象，暴露单因子高斯 Copula 缺乏肥尾。" }
    ]
  },

  // ==================== READING 32 ====================
  {
    id: 32,
    part: 3,
    partName: "信用衍生品、CCR 与中央清算",
    titleZh: "R32 衍生品市场与清算",
    titleEn: "Derivatives",
    los: [
      { id: "LO 32.a", textZh: "定义衍生品并解释衍生品交易如何产生交易对手信用风险。", textEn: "Define derivatives and explain how derivative transactions create counterparty credit risk." },
      { id: "LO 32.b", textZh: "比较场内衍生品与场外（OTC）衍生品并讨论其市场特征。", textEn: "Compare and contrast exchange-traded derivatives and over-the-counter (OTC) derivatives, and discuss the features of their markets." },
      { id: "LO 32.c", textZh: "描述衍生品交易的清算（clearing）流程。", textEn: "Describe the process of clearing a derivative transaction." },
      { id: "LO 32.d", textZh: "识别衍生品市场参与者类型并描述担保品（collateralization）的使用。", textEn: "Identify the participants and describe the use of collateralization in the derivatives market." },
      { id: "LO 32.e", textZh: "定义 ISDA 主协议及其风险缓释特性与违约事件。", textEn: "Define the ISDA Master Agreement, the risk-mitigating features it provides, and the default events it covers." },
      { id: "LO 32.f", textZh: "描述信用衍生品的特征、用途及可能带来的风险。", textEn: "Describe the features and use of credit derivatives and discuss potential risks they may create." },
      { id: "LO 32.g", textZh: "描述 OTC 衍生品中央清算及 CCP 的角色、授权、优势与不足。", textEn: "Describe central clearing of OTC derivatives and discuss the roles, mandate, advantages, and disadvantages of the central counterparty (CCP)." },
      { id: "LO 32.h", textZh: "解释中央清算与非中央清算衍生品的保证金要求。", textEn: "Explain the margin requirements for both centrally-cleared and non-centrally-cleared derivatives." },
      { id: "LO 32.i", textZh: "定义 SPV、DPC、单一险种保险公司（monolines）和 CDPC 并说明其局限。", textEn: "Define special purpose vehicles (SPVs), derivatives product companies (DPCs), monolines, and credit derivatives product companies (CDPCs) and describe the limitations of using them as risk mitigating methods." },
      { id: "LO 32.j", textZh: "描述衍生品风险建模方法（VaR、PFE、ES）及其面临的挑战。", textEn: "Describe the approaches used and the challenges faced in modeling derivatives risk." }
    ],
    bigIdea: "衍生品原本用于对冲利率、汇率与商品价格风险，却因合约市值随市场双向波动而催生了“市场风险 + 信用风险”叠加的交易对手信用风险（CCR）。本章勾勒全球衍生品市场全景（场内 9% vs OTC 91%），厘清执行—清算—结算链路、ISDA 主协议、四类传统信用中介（SPV、DPC、Monoline、CDPC）在 2008 年危机中的成败得失，并确立 CCP 中央清算与 VaR/PFE/ES 建模的核心定位。",
    mindMapNodes: [
      { title: "场内 vs OTC 与清算链路", items: ["场内标准化、流动性高（占比约 9%）", "OTC 定制灵活、平仓困难（占比约 91%）", "执行 -> 清算（记录/计算保证金）-> 结算（交割划款）", "CCP 成为每个买方的卖方、每个卖方的买方"] },
      { title: "三大参与者与四大市场分层", items: ["大型玩家（全球大行，约占 OTC 名义 80%）", "中型玩家（区域性银行）/ 终端用户（企业/主权）", "场内 9% / OTC 中央清算（约占 OTC 60%）", "双边 OTC 约 40%：已担保 80%、担保不足 20%"] },
      { title: "ISDA 主协议与 CCP 权衡", items: ["ISDA 四部分：主协议、附表、CSA、确认书", "8 类违约事件（最常见：未付款、破产）", "CCP 优势：多边净额、亏损共担、规范违约拍卖", "CCP 不足：系统性集中、优先保护衍生品方、跨境法律冲突"] },
      { title: "风险中介与定量建模", items: ["SPV（法律合并风险 / 翻转条款）", "DPC（独立资本 / 镜像对冲，危机中未能有序清算）", "Monoline / CDPC（高杠杆且正常期不缴保证金）", "VaR（短线损失）/ PFE（长线盈利敞口）/ ES（尾部均值）"] }
    ],
    causalChain: [
      { step: "衍生品对冲引发双边 CCR", detail: "合约价值随标的波动，盈利方始终面临亏损方违约不履约的双重风险。" },
      { step: "法律协议与早期中介缓释", detail: "ISDA 统一违约与净额条款，SPV/DPC/Monoline 尝试隔离风险，但危机暴露法律与顺周期漏洞。" },
      { step: "GFC 后全面转向中央清算", detail: "标准化 OTC 纳入 CCP 并强缴初始与变动保证金，双边交易亦逐步引入保证金规则。" },
      { step: "风险度量与相关性挑战", detail: "VaR、PFE、ES 辅助量化敞口，但危机期间相关性骤变与尾部依赖削弱历史模型预测力。" }
    ],
    sections: [
      {
        num: "32.1",
        titleZh: "衍生品类型、清算流程、参与者与市场规模",
        titleEn: "Derivatives Types, Clearing Process & Market Structure",
        summary: "衍生品是双方约定未来买卖标的资产或进行支付的合约（很多合约在期初公允价值为零）。尽管衍生品旨在对冲利率、外汇或商品价格风险，却伴生**交易对手信用风险（Counterparty Credit Risk, CCR）**——市场风险与信用风险的结合体，即在合约市值变化后对手方违约不履约的风险。\n\n**场内衍生品（Exchange-traded）**由交易所统一制定条款、高度标准化与透明、流动性强；**场外衍生品（OTC）**通过做市商网络私下定制，具备极高灵活性，但私下平仓困难且成本高，若需转让（novation）通常须经原对手同意。**执行（Execution）**、**清算（Clearing）**与**结算（Settlement）**构成完整交易生命周期：清算是执行与结算之间的阶段，负责记录对手身份并计算/促进保证金与款项义务；结算则是到期平仓时实际划转资金与证券履行法律义务。\n\n按衍生品组合规模，市场参与者分为三类：**大型玩家（Large players）**（全球大行做市商，覆盖全资产类别并掌控约 **80%** 的 OTC 名义本金）、**中型玩家（Medium-sized players）**（小型或区域银行，通常不涉足信用/奇异衍生品）及**终端用户（End users）**（企业、养老金、主权机构，通常少交或不交抵押品，但高信用主权方有时可要求单向有利条件）。按交易与担保方式，市场分为四层（见图 32.2）：场内仅占约 **9%**（全中央清算与逐日盯市）；OTC 占约 **91%**，其中约 **60%** 为中央清算、**40%** 为双边交易（双边中又约 **80%** 已担保、**20%** 担保不足或无担保，风险最高）。",
        keyPoints: [
          "Clearing（清算）vs Settlement（结算）：清算负责身份记录与保证金/义务计算；结算负责最终资金与资产交付。",
          "市场规模占比（见图 32.2）：场内 9%，OTC 91%；OTC 中央清算占 60%，双边占 40%（其中已担保 80%、未充分担保 20%）。",
          "大型做市商银行控制约 80% 的 OTC 衍生品名义规模，而终端用户通常厌恶频繁缴纳流动性担保品。"
        ],
        figures: [
          {
            id: "fig_32_1",
            figNum: "图 32.1",
            titleZh: "金融交易的执行、清算与结算流程",
            captionZh: "展示从达成法律义务（Execution）到保证金与现金流管理（Clearing）再到最终交付履约（Settlement）的完整链路。",
            kind: "original"
          },
          {
            id: "fig_32_2",
            figNum: "图 32.2",
            titleZh: "按市场规模与清算担保方式划分的衍生品结构",
            captionZh: "场内衍生品仅占约 9%，OTC 占 91%；OTC 中约 60% 已中央清算，剩余 40% 双边交易中 80% 已担保、20% 担保不足。",
            kind: "original"
          }
        ]
      },
      {
        num: "32.2",
        titleZh: "ISDA、中央清算、传统中介机构与风险建模",
        titleEn: "ISDA, CCPs, Risk Intermediaries & Derivatives Modeling",
        summary: "**ISDA 主协议**（1985 年推出、1992 年广泛采用，通常适用英国法或纽约法）由四部分构成：主协议（Master Agreement）、附表（Schedule）、信用支持附件（CSA）及交易确认书（Confirmation）。它通过四项机制缓释双边风险：担保品条款、违约与终止事件、义务净额结算、平仓结算流程。8 类违约事件包括未付款/未交割、违约、信用支持违约、虚假陈述、特定交易违约、交叉违约（cross-default）、破产、未承继合并，其中**未付款与破产**最常见。\n\n**信用衍生品**（如 CDS）虽旨在对冲第三方违约风险，却在买卖双方之间引入了新的交易对手信用风险，成为推动中央清算的重要动因。**中央对手方（CCP）**成为每个买方的卖方和每个卖方的买方，执行四项核心职能：设定准入规则、平仓违约会员头寸、收取初始/变动保证金与违约基金、制定极端情景应急方案（如违约基金补缴或变动保证金折价）。CCP **并不能彻底消除**交易对手风险，而是通过多边净额、逐日盯市与亏损共担大幅降低风险；其不足包括：CCP 自身倒闭将引发系统性冲击、可能以牺牲债券持有人等其他债权人利益为代价优先保障衍生品交易方、跨境监管与法律框架冲突。\n\n历史上四类**交易对手风险中介**的局限在 2007-2009 危机中暴露无遗：(1) **SPV/SPE**：破产隔离表外实体，本质上是将信用风险转化为**法律风险**（美国法院有实质合并判例，且雷曼破产案中美国法院否决了优先顺位“翻转条款 flip provision”，与英国法院判例相左）；(2) **DPC**：独立资本化获取 AAA 评级并保持镜像市场中性，但危机中雷曼旗下两家 DPC 申请破产、贝尔斯登旗下 DPC 由摩根大通接管清算，未能实现“有序平仓”；(3) **Monoline 单一险种保险公司**：高杠杆信用增级（credit wraps），正常期不交保证金，危机评级下调触发巨额追保导致破产；(4) **CDPC**：类似 Monoline 运作模式出售信用保护但不做对冲，同样无常规保证金、高杠杆且大量倒闭。\n\n在**衍生品风险建模**方面：**VaR** 衡量给定置信水平下短期内最大损失（或显著性水平下最小损失），直观简洁但不揭示超阈值尾部大小且未必满足**次可加性（subadditivity）**；**PFE（潜在未来敞口）**是信用风险版的 VaR，时间跨度长（以年计），衡量头寸**盈利**时的信用敞口；**ES（期望短缺）**衡量损失超过 VaR 时的平均尾部损失。三者均高度依赖历史模拟与相关性假设，但危机期间相关性与因子依赖性剧变，模型有效性取决于机构如何正确使用而非“非好即坏”。",
        keyPoints: [
          "CCP 核心考点：不能消除（eliminate）交易对手风险，也不能提供比双边市场更高的合约灵活性（合约必须标准化）。",
          "四类中介对比：SPV 转化信用风险为法律风险（美英法院对 flip provision 裁决相反）；DPC 保持镜像中性；Monoline/CDPC 正常期均不缴保证金且高杠杆。",
          "VaR vs PFE vs ES：VaR 看短期损失且缺尾部信息；PFE 看长期盈利敞口；ES 看超越 VaR 后的条件平均损失。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "在险价值（VaR）概率诠释",
        latex: "P(\\text{Loss} \\le \\text{VaR}_{\\alpha}) = \\alpha, \\qquad P(\\text{Loss} \\ge \\text{VaR}_{\\alpha}) = 1 - \\alpha",
        meaning: "例如 95% 置信水平下一周 VaR 为 100 万美元，表示 95% 的周度损失不超过 100 万美元（5% 概率至少损失 100 万美元）。"
      },
      {
        name: "期望短缺（ES）定义",
        latex: "\\text{ES}_{\\alpha} = E[\\text{Loss} \\mid \\text{Loss} \\ge \\text{VaR}_{\\alpha}]",
        meaning: "刻画超出 VaR 阈值后的平均尾部损失，弥补 VaR 忽略尾部严重程度的缺陷。"
      }
    ],
    misconceptions: [
      {
        myth: "中央对手方（CCP）能够彻底消除所有衍生品交易对手信用风险。",
        reality: "CCP 只能**大幅降低**而非彻底消除交易对手风险；它同时将风险集中于自身，一旦大型 CCP 失效将触发系统性冲击。"
      },
      {
        myth: "相比双边市场，中央清算市场允许自由定制合约并提供更高的灵活性。",
        reality: "恰恰相反。中央清算要求合约高度标准化且保证金规则不可协商，灵活性远低于自由协商的双边市场。"
      },
      {
        myth: "一周 95% VaR 为 100 万美元，意味着在 5% 的情形下平均亏损 100 万美元。",
        reality: "错！那是混淆了 VaR 与 ES 的说法。正确解读是：95% 的情况下周度损失不超过 100 万美元（或 5% 情况下损失至少为 100 万美元）。"
      }
    ],
    terms: [
      { zh: "清算与结算", en: "Clearing vs. Settlement", def: "清算负责记录交易对手身份及计算保证金和款项义务；结算负责完成最终资金与资产交付。" },
      { zh: "翻转条款", en: "Flip Provision", def: "SPV 结构中赋予特定债权人在发起人破产时变更清偿优先顺位的条款；雷曼案中美英法院裁决相反。" },
      { zh: "单一险种保险公司", en: "Monoline Insurer", def: "高杠杆、专注债券违约担保（credit wrap）的保险公司，正常条件下不缴纳保证金，易遭评级下调追保挤兑。" },
      { zh: "潜在未来敞口", en: "Potential Future Exposure (PFE)", def: "信用风险维度的长周期 VaR 对应指标，度量未来头寸盈利（正市值）时面临的潜在违约损失。" },
      { zh: "期望短缺", en: "Expected Shortfall (ES)", def: "条件尾部均值风险度量，衡量损失已达到或超过 VaR 时的平均亏损。" }
    ]
  },

  // ==================== READING 33 ====================
  {
    id: 33,
    part: 3,
    partName: "信用衍生品、CCR 与中央清算",
    titleZh: "R33 交易对手风险与 xVA",
    titleEn: "Counterparty Risk and Beyond",
    los: [
      { id: "LO 33.a", textZh: "描述交易对手信用风险（CCR）并区分其与传统贷款风险。", textEn: "Describe counterparty risk and differentiate it from lending risk." },
      { id: "LO 33.b", textZh: "描述包含交易对手风险的交易类型并解释各类交易如何产生该风险。", textEn: "Describe transactions that carry counterparty risk and explain how counterparty risk can arise in each transaction." },
      { id: "LO 33.c", textZh: "识别并描述承担重大交易对手风险的三类机构。", textEn: "Identify and describe institutions that take on significant counterparty risk." },
      { id: "LO 33.d", textZh: "描述信用敞口、信用迁徙、回收、盯市、重置成本、违约概率、违约损失率与回收率。", textEn: "Describe credit exposure, credit migration, recovery, mark-to-market, replacement cost, default probability, loss given default, and the recovery rate." },
      { id: "LO 33.e", textZh: "描述信用估值调整（CVA），并比较 CVA 与信用限额在评估与缓释 CCR 中的互补作用。", textEn: "Describe credit value adjustment (CVA) and compare the use of CVA and credit limits in evaluating and mitigating counterparty risk." },
      { id: "LO 33.f", textZh: "识别并描述机构量化、管理与缓释交易对手风险的不同方法。", textEn: "Identify and describe the different ways institutions can quantify, manage, and mitigate counterparty risk." },
      { id: "LO 33.g", textZh: "识别并解释 OTC 衍生品生命周期中的成本构成。", textEn: "Identify and explain the costs of an OTC derivative." },
      { id: "LO 33.h", textZh: "解释 X-估值调整（xVA）体系中的各项组成。", textEn: "Explain the components of the X-Value Adjustment (xVA) term." }
    ],
    bigIdea: "传统贷款风险是“单向、本金确定”的，而交易对手信用风险（CCR）是“双向、未来价值与盈亏方向均不确定”的。本章系统梳理含 CCR 的两大类交易（证券融资与 OTC 衍生品）、错向风险（WWR）、信用迁徙均值回归、三大层级量化（交易/对手/组合）以及 CVA 与信用限额的张力互补，并将抵押品、融资、资本、保证金的终身经济成本整合进统一的 xVA 框架。",
    mindMapNodes: [
      { title: "CCR 本质与交易类型", items: ["贷款风险：单向、本金已知", "CCR：双向、价值与盈亏方向均随机（预结算风险为主）", "证券融资：回购/逆回购（折价率 haircut）、证券借贷", "OTC 衍生品：IRS（规模最大）/ FX 远期 / CDS（错向风险）"] },
      { title: "核心术语与违约期限结构", items: ["重置成本（零回收假设）与盯市 MtM", "违约概率均值回归：高评级渐升、低评级渐降", "远期边际违约概率总体随时间递减", "真实（历史）PD vs 风险中性（市场隐含）PD"] },
      { title: "管理缓释与 CVA 互补", items: ["高评级对手、跨产品净额、平仓、担保、退出条款", "缓释手段副作用：对冲生市场风险、CCP 生系统性风险", "CVA（交易与对手级，追求少对手以最大化净额）", "信用限额（组合级，追求多对手以最大化分散）"] },
      { title: "生命周期成本与 xVA", items: ["正 MtM：未担保部分生 CCR 与融资成本", "负 MtM：自身违约风险 + 未缴担保带来融资收益", "CVA / DVA / FVA（融资估值调整）", "ColVA / KVA（资本成本）/ MVA（保证金成本）"] }
    ],
    causalChain: [
      { step: "双向随机敞口形成 CCR", detail: "回购与 OTC 衍生品合约市值波动，盈利方时刻暴露于对手方预结算违约。" },
      { step: "错向风险与期限结构叠加", detail: "CDS 等工具在对手信用恶化时敞口同步放大（如向希腊银行买希腊主权 CDS）。" },
      { step: "缓释工具降低直接敞口并伴生新风险", detail: "净额/担保/对冲/CCP 显著压降违约损失，但引入法律、流动性、市场与系统性风险。" },
      { step: "xVA 实现全生命周期定价", detail: "CVA/DVA/FVA/ColVA/KVA/MVA 将信用、资金与资本成本统一计入衍生品公允价值。" }
    ],
    sections: [
      {
        num: "33.1",
        titleZh: "CCR 与贷款风险区分、交易载体与核心术语",
        titleEn: "CCR vs. Lending Risk, Transactions & Terminology",
        summary: "**交易对手信用风险（CCR）**通常特指**预结算风险（presettlement risk）**，即对手在到期交割前违约导致未来款项无法兑现的风险（区别于交割时点时间差引发的**结算风险 settlement risk**——交割时刻本金敞口虽最大但非默认语境）。与传统**贷款风险**（单向、风险本金确定）不同，CCR 具备两大特征：(1) 未来合约价值**绝对金额不确定**，且连**哪一方盈利或亏损也不确定**；(2) **双向性（bilateral）**，任何盈利方均面临亏损方违约风险。\n\n交易所场内衍生品由交易所担保，一般不视作存在 CCR；含 CCR 的两类主要交易是**证券融资交易（SFT）**和 **OTC 衍生品**：\n- **回购/逆回购（Repos/Reverse Repos）与证券借贷**：以高流动性证券作担保的短期融资，通过**折价率（haircut）**缓释违约及担保品跌价风险（如 \\(2\\%\\) 折价率对应 \\(\\$100\\text{M}\\) 贷款需质押 \\(100 / (1 - 0.02) = \\$102.04\\text{M}\\) 证券）。\n- **利率互换（IRS）**：**存量名义本金规模最大**的衍生品市场；不交换本金且支持净额支付，CCR 相对较低。\n- **外汇远期（FX Forwards）**：需全额交换名义本金且期限较长，CCR 较大。\n- **信用违约互换（CDS）**：波动大且易现**错向风险（Wrong-Way Risk, WWR）**——即敞口上升时对手信用质量同步恶化（典型案例：向希腊银行买入针对希腊主权债的 CDS）。\n\n机构按交易规模、资产覆盖和担保意愿分为大（做市商银行）、中（小型银行）、小（主权/企业/仅涉单一资产、常不缴或缴非流动担保品）三类。术语上：**重置成本（replacement cost）**结合零回收率假设刻画违约损失，与**盯市价值（MtM）**接近但因交易成本和买卖价差而不完全等同。信用迁徙存在**均值回归（mean reversion）**：高评级对手远期恶化概率升、低评级对手改善概率升；整体而言，**远期边际违约概率趋于下降**（因为越往后，对手很可能已提前违约）。违约概率有两套口径：**真实（历史）PD** 与 **风险中性（市场隐含）PD**（后者直接由市场报价反推，无需先算历史 PD）。",
        keyPoints: [
          "必考对比：贷款风险单向且本金确定；CCR 双向且金额与盈亏方向均未知；默认指预结算风险。",
          "规模最大：在所有含 CCR 的产品中，利率互换（IRS）名义存量最大。",
          "远期违约概率：随期限拉长总体趋于下降（因早期已可能违约）；高评级均值回归向上（变差），低评级向下（改善）。",
          "风险中性 PD 不依赖于先计算真实历史 PD，两者是独立口径。"
        ],
        figures: [
          {
            id: "gen_r33_ccr_pillars",
            figNum: "补充图 33.1",
            titleZh: "R33 交易对手信用风险（CCR）知识全景框架图",
            captionZh: "汇总 CCR 与贷款风险本质差异、结算与预结算风险、错向风险（WWR）、三大缓释机制、CVA/DVA 及主要风险机构。",
            kind: "generated"
          }
        ]
      },
      {
        num: "33.2",
        titleZh: "管理缓释工具、CVA 与限额互补及 xVA 框架",
        titleEn: "Mitigation, CVA vs. Credit Limits & xVA Components",
        summary: "管理 CCR 的七种手段包括：仅与高评级（AAA）对手交易、跨产品净额结算、平仓结算（close-out）、担保化（保证金）、**退出条款（walkaway feature）**（对手违约时若自身处于负 MtM 亏损状态，可合法取消合约免于赔付）、交易对手分散化及交易所/CCP。须警惕各类缓释手段往往**伴生新的风险**：净额伴生法律不可执行与操作风险；担保品伴生变现流动性与法律确权风险；信用衍生品对冲引入市场风险与新的对手风险；**中央对手方（CCP）则因风险集中而产生系统性风险**并弱化机构自我监督动机。\n\n量化 CCR 分为三个层级：**交易级（trade level）**、**对手级（counterparty level，含净额与担保）**、**组合级（portfolio level）**。**CVA（信用估值调整）**在定价中刻画对手违约风险（交易与对手级），交易员目标是赚取超过 CVA 的回报；**信用限额（credit limits）**则从组合级控制集中度风险。两者**高度互补却方向相反**：CVA 倾向于**减少**对手数量以最大化净额抵消收益，而信用限额倾向于**增加**对手数量以实现更充分的分散化。\n\n**OTC 衍生品终身经济成本与 xVA**：正 MtM（实值）产生未担保部分的 CCR 与融资成本（且由对手选择提交何种合格担保品）；负 MtM（虚值）面临自身违约风险，但未缴担保部分带来融资收益（且由己方选择提交何种担保品）。无论正负 MtM，交易资本与初始保证金均会产生融资成本。这些成本与收益统一纳入 **xVA 体系**：**CVA**（对手信用估值调整）、**DVA**（债务估值调整，反映自身违约风险）、**FVA**（融资估值调整，资金成本/收益）、**ColVA**（担保估值调整，担保条款内嵌选择权成本/收益）、**KVA**（资本估值调整，存续期资本占用成本）、**MVA**（保证金估值调整，存续期缴纳保证金成本）。",
        keyPoints: [
          "退出条款（Walkaway）必考：当己方为负 MtM 且对手违约时，Walkaway 允许取消合约直接免付，明显优于 Close-out 和 Netting。",
          "次生风险对应：CCP 缓释双边 CCR，但最容易引发系统性风险（systemic risk）。",
          "CVA vs 信用限额：CVA 在交易/对手级（偏好少对手 -> 最大化净额）；信用限额在组合级（偏好广分散 -> 多对手）。",
          "xVA 六大成员：CVA、DVA、FVA、ColVA、KVA、MVA，各司其职刻画衍生品全生命周期经济影响。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "违约损失率（LGD）与折价率担保计算",
        latex: "\\text{LGD} = 1 - \\text{RR}, \\qquad \\text{Collateral Required} = \\frac{\\text{Loan Amount}}{1 - h}",
        meaning: "如 2% 回购折价率 \\(h\\) 对应 \\(\\$100\\text{M}\\) 贷款需质押 \\(\\$102.04\\text{M}\\) 证券。"
      },
      {
        name: "xVA 全生命周期估值调整构成",
        latex: "\\text{xVA} = \\text{CVA} + \\text{DVA} + \\text{FVA} + \\text{ColVA} + \\text{KVA} + \\text{MVA}",
        meaning: "统合对手信用、自身信用、资金成本、担保选择权、监管资本与保证金占用六项核心经济调整（部分项可能为收益）。"
      }
    ],
    misconceptions: [
      {
        myth: "计算风险中性违约概率时，必须先估算出历史真实违约概率。",
        reality: "错！风险中性 PD 由市场交易价格（如 CDS 利差）直接隐含反推；历史真实 PD 是基于过往违约数据统计得出，两者口径独立。"
      },
      {
        myth: "违约时间越往远期推移，未来的年度边际违约概率越高。",
        reality: "通常恰恰相反。整体而言越远的时期边际违约概率趋于**下降**，因为对手有更大概率已在更早时点发生违约。"
      },
      {
        myth: "CVA 与信用限额都是为了鼓励机构尽可能多找交易对手以分散风险。",
        reality: "只有信用限额倾向于增加对手数量实现组合分散；CVA 则倾向于减少对手数量以最大化同一对手下的净额结算效益。"
      }
    ],
    terms: [
      { zh: "错向风险", en: "Wrong-Way Risk (WWR)", def: "信用风险敞口上升与交易对手违约概率上升呈正相关的不利情形，如向某国银行买该国主权 CDS。" },
      { zh: "重置成本", en: "Replacement Cost", def: "对手违约后在市场上重新建立相同合约的成本，结合零回收假设用于度量当前违约敞口。" },
      { zh: "退出条款", en: "Walkaway Feature", def: "允许非违约方在对手违约时单方取消合约、免除负 MtM 赔付义务的条款。" },
      { zh: "信用估值调整", en: "Credit Value Adjustment (CVA)", def: "无风险衍生品价格与计入交易对手违约风险后价格之差，在交易与对手层面量化 CCR。" },
      { zh: "债务估值调整", en: "Debt Value Adjustment (DVA)", def: "从己方自身违约可能性出发计算的估值调整，与 CVA 视角对称。" }
    ]
  },

  // ==================== READING 34 ====================
  {
    id: 34,
    part: 3,
    partName: "信用衍生品、CCR 与中央清算",
    titleZh: "R34 净额结算、终止平仓与交易压缩",
    titleEn: "Netting, Close-Out, and Related Aspects",
    los: [
      { id: "LO 34.a", textZh: "解释 ISDA 主协议的目的。", textEn: "Explain the purpose of an International Swaps and Derivatives Association (ISDA) master agreement." },
      { id: "LO 34.b", textZh: "总结净额结算与平仓结算（含多边净额）流程，解释其优缺点及在 ISDA 框架中的定位。", textEn: "Summarize netting and close-out procedures (including multilateral netting), explain their advantages and disadvantages, and describe how they fit into the framework of the ISDA master agreement." },
      { id: "LO 34.c", textZh: "描述净额结算在不同情景下降低信用敞口的有效性。", textEn: "Describe the effectiveness of netting in reducing credit exposure under various scenarios." },
      { id: "LO 34.d", textZh: "描述终止条款与交易压缩机制并解释其优缺点。", textEn: "Describe the mechanics of termination provisions and trade compressions and explain their advantages and disadvantages." },
      { id: "LO 34.e", textZh: "给出衍生品交易压缩案例，计算净名义敞口并识别持有净头寸的对手方。", textEn: "Provide examples of trade compression of derivative positions, calculate net notional exposure amount, and identify the party holding the net contract position in a trade compression." },
      { id: "LO 34.f", textZh: "识别并描述各类终止事件并讨论其对交易双方的影响。", textEn: "Identify and describe termination events and discuss their potential effects on parties to a transaction." }
    ],
    bigIdea: "净额结算（Netting）打破了敞口的“可加性”魔咒，使现代 OTC 衍生品名义规模得以几何级扩容；平仓结算（Close-out）则在对手破产瞬间冻结并终结所有合约以便重做对冲。本章对比支付净额与平仓净额、双边与多边净额，厘清哪些工具能真正受益于净额，并剖析重置协议、中止条款（银行家悖论）、退出条款与无需 CCP 即可消除冗余名义本金的交易压缩（Trade Compression）。",
    mindMapNodes: [
      { title: "ISDA 与两类净额结算", items: ["单一无限期法律合约，降低跨境破产不确定性", "支付净额（Payment netting）：降结算与操作风险", "平仓净额（Close-out netting）：降预结算违约风险", "无净额按正 MtM 相加；有净额按代数和抵消"] },
      { title: "双边 vs 多边净额与有效性", items: ["双边仅限两方；多边借助 CCP 解决循环三角债", "多边弊端：风险共担削弱监控、交易披露泄密、冗余堆积", "有益净额：生命周期内可出现负 MtM（如期货/互换）", "纯正 MtM 工具（预付期权）仍宜纳入协议便于担保/平仓"] },
      { title: "终止条款（破产前止损）", items: ["重置协议（Reset）：定期调回平值（如可重置交叉货币互换）", "中止条款/ATE（Break Clause）：强制/可选/触发三类", "银行家悖论：本该早行使却为护关系拖太晚", "退出条款（Walkaway）：滋生道德风险，1992 后少用"] },
      { title: "交易压缩（Trade Compression）", items: ["无需加入会员组织即可实现多边冗余消除", "同标的同到期多空相抵，票息取加权平均", "大幅削减总名义规模与合约笔数而不改变净风险", "案例：X 多 200 / Y 空 100 / Z 空 75 -> 净多 25（X）"] }
    ],
    causalChain: [
      { step: "无净额下正敞口线性叠加", detail: "对冲头寸 +10 与 -10 若无净额仍暴露 +10 损失，违约时需全额赔负头寸却难追正头寸。" },
      { step: "ISDA 平仓净额实现非加性", detail: "单一主协议授权违约后单方终止所有交易并轧差，冻结敞口便于即时重对冲。" },
      { step: "破产前终止条款补充管控", detail: "重置协议与中止条款尝试提前止损，但银行家悖论削弱了中止条款实战效果。" },
      { step: "交易压缩清理多边冗余", detail: "利用 TriOptima 等服务抵消跨对手冗余仓位，在保持风险不变前提下削减总名义敞口。" }
    ],
    sections: [
      {
        num: "34.1",
        titleZh: "ISDA 主协议、净额平仓与有效性分析",
        titleEn: "ISDA Master Agreement, Netting & Effectiveness",
        summary: "**ISDA 主协议**将多个场外衍生品整合在**单一、无限期的法律合约**下，通过统一担保、净额和终止条款消除不同司法辖区破产法的法律不确定性。**净额结算（netting / set-off）**分两类：**支付净额（payment netting）**合并同一对手多笔现金流，主要降低**结算风险与操作风险**；**平仓净额（close-out netting）**在对手违约时授予守约方两项权利——(1) 单方终止所有合同（close-out），(2) 将终结合同价值抵消为单一净额，主要降低**预结算风险（presettlement risk）**。\n\n**有无净额的本质差异**：无净额时总敞口具有**可加性（additive）**，等于所有正 MtM 之和（例如 +10 与 -10 两笔对冲交易敞口仍为 +10）；有净额时总敞口非加性，直接轧差为 0。平仓结算不同于**加速条款（acceleration clause）**：加速条款仅在信用事件（如评级下调）时令未来付款立即到期，而平仓条款彻底终结合同并产生净赔偿请求，令守约方得以**冻结敞口**并立即在市场上重建对冲（法院有时会施加短暂的**中止令 stay** 以避免债务人流动性瞬间恶化）。净额优缺点：显著降低敞口、便利反向交易平仓（但原对手可能趁机加价）、提升市场稳定性；缺点是净额敞口波动率较高。\n\n**多边净额（Multilateral Netting）**通常依托 CCP 消除多方环形敞口（A-B-C），但伴随三项弊端：风险共担削弱相互监控动机、容易累积冗余仓位增加操作成本、需披露交易头寸不利于商业保密。\n\n**净额有效性（LO 34.c）**：只有在存续期内**可能出现负 MtM 价值**的工具（如期货、常规互换等）才能从净额中显著获益。生命周期内**只能为正 MtM** 的工具——如**预付期权费的期权（股票期权、外汇期权、利率互换期权、上限/下限期权）**——本身净额收益有限，但仍建议纳入主协议，原因有三：(1) 未来可能出现负 MtM 新交易与之抵消；(2) 全面担保管理要求纳入所有交易；(3) 未来若需做镜像反向交易平仓可消除残余对手风险。",
        keyPoints: [
          "必考辨析：Payment netting 降结算与操作风险；Close-out netting 降预结算违约风险。",
          "敞口计算：有净额 = max(0, 所有 MtM 代数和)；无净额 = 所有正 MtM 之和。",
          "净额有益条件：工具存续期可出现负 MtM（如期货）；纯正 MtM 工具（预付期权费期权）单独看无直接净额收益。"
        ],
        figures: []
      },
      {
        num: "34.2",
        titleZh: "终止条款（银行家悖论）与交易压缩",
        titleEn: "Termination Provisions & Trade Compression",
        summary: "终止事件允许机构在对手**尚未正式破产前**提前退出交易，主要包括三类：\n1. **重置协议（Reset Agreements）**：在付息日或触发阈值时将大幅实值的交易重新调整为平值（at the money）并结清 MtM，例如可重置交叉货币互换（会相应调整一条腿的名义本金）。\n2. **额外终止事件（ATEs）/ 中止条款（Break Clauses / Liquidity Put）**：允许在未来指定日期按重置价值提前终止长久期交易，分**强制性（Mandatory）**、**可选性（Optional）**和**触发型（Trigger-based，如评级下调）**三类。中止条款实践中并不流行，原因有二：一是其本质上是离散化担保，不如持续追保有效；二是面临**“银行家悖论（banker's paradox）”**——中止条款本该在对手信用尚可时尽早行使才有效，但机构为维护客户关系往往拖延，结果**行使太晚、且雪上加霜令弱势公司更弱**。\n3. **退出条款（Walkaway Clauses）**：允许守约方在对手违约时逃避自身负 MtM 赔付义务同时照常追索正 MtM 债权。1992 年 ISDA 主协议后已少用，因其滋生道德风险、加重破产方成本并掩盖真实定价风险。\n\n**交易压缩（Trade Compression）**是一种**无需加入 CCP 会员组织**即可实现多边净额降敞口的机制（如 TriOptima 服务）。参与者提交可压缩交易与风险容忍度，算法将同一参照实体、相同到期日的多空交易轧差合并为单一净合约，票息取三笔原合约的加权平均值，从而在**不改变机构整体净风险特征**的前提下显著压降总名义本金和合约数量。如图 34.1 所示，对同一 XYZ 指数（2025 年 3 月 20 日到期、票息 100 bps）的多头 200（对手 X）、空头 100（对手 Y）、空头 75（对手 Z）压缩后，净合约为**多头 25、由对手 X 持有**。",
        keyPoints: [
          "银行家悖论（Banker's paradox）高频考题：中止条款应在信用恶化早期行使，实务中却因顾及关系行使太晚，导致弱者更弱。",
          "交易压缩核心特征：不需要 CCP 会员资格、不改变净风险特征、大幅降低总名义本金与合约笔数。",
          "图 34.1 计算复核：200 Long (X) - 100 Short (Y) - 75 Short (Z) = 25 Long (X)。"
        ],
        figures: [
          {
            id: "fig_34_1",
            figNum: "图 34.1",
            titleZh: "单名/指数 CDS 交易压缩示例",
            captionZh: "将 XYZ 指数三笔相同到期日与票息的合约（X 多 200、Y 空 100、Z 空 75）压缩为单笔净合约（X 多 25），总名义从 375 降至 25。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "无净额与有净额总敞口对比",
        latex: "E_{\\text{no-netting}} = \\sum_{i=1}^{n} \\max(V_i, 0), \\qquad E_{\\text{netting}} = \\max\\left(\\sum_{i=1}^{n} V_i,\\, 0\\right)",
        meaning: "无净额按所有正 MtM 线性叠加；有净额先代数抵消再取非负值，因此净额只会降低或维持敞口，绝不会增加敞口。"
      },
      {
        name: "交易压缩净名义敞口计算",
        latex: "N_{\\text{net}} = \\left| \\sum N_{\\text{long}} - \\sum N_{\\text{short}} \\right|",
        meaning: "多空完全相同标的与到期日的交易合并为单一净头寸，票息按名义加权平均计算。"
      }
    ],
    misconceptions: [
      {
        myth: "支付净额（payment netting）与平仓净额（close-out netting）功能相同，都可以消除预结算风险。",
        reality: "支付净额只合并当期应付现金流，主要降低**结算与操作风险**；**平仓净额**才在对手违约时终结全部合约并轧差，降低**预结算风险**。"
      },
      {
        myth: "银行家悖论指的是中止条款行使过早会破坏市场流动性。",
        reality: "恰恰相反！中止条款需要**早行使**才有效，但银行出于关系顾虑往往**行使太晚**，加剧弱势对手的财务困境。"
      },
      {
        myth: "预付期权费的股票期权和外汇期权最能受益于净额结算协议。",
        reality: "这类期权存续期内 MtM 始终为正，单独来看无法互相抵消；可出现负 MtM 的工具（如期货、互换）净额效果最显著。"
      }
    ],
    terms: [
      { zh: "平仓净额结算", en: "Close-Out Netting", def: "对手违约时单方终止所有交易并将市值代数汇总轧差为单一净额的法律机制。" },
      { zh: "中止条款", en: "Break Clause / ATE", def: "又称流动性看跌期权，允许一方在未来特定日期按重置价值提前终止长久期交易。" },
      { zh: "银行家悖论", en: "Banker's Paradox", def: "中止条款须在信用恶化早期行使才有效，但机构因维系客户关系而延迟行使导致效果大减的困境。" },
      { zh: "交易压缩", en: "Trade Compression", def: "在不改变净风险轮廓的前提下，取消多边冗余交易并合并为更少合约以压降总名义本金的机制。" }
    ]
  },

  // ==================== READING 35 ====================
  {
    id: 35,
    part: 3,
    partName: "信用衍生品、CCR 与中央清算",
    titleZh: "R35 保证金（担保品）与结算",
    titleEn: "Margin (Collateral) and Settlement",
    los: [
      { id: "LO 35.a", textZh: "描述担保品管理（collateral management）的动机与原理。", textEn: "Describe the rationale for collateral management." },
      { id: "LO 35.b", textZh: "描述 ISDA 主协议下 CSA 的核心条款：阈值、初始保证金、最小转移额、取整、折价率、信用质量与信用支持金额。", textEn: "Describe the terms of a collateral agreement and features of a credit support annex (CSA) within the ISDA Master Agreement including threshold, initial margin, minimum transfer amount and rounding, haircuts, credit quality, and credit support amount." },
      { id: "LO 35.c", textZh: "计算不同情景下的信用支持金额（保证金）。", textEn: "Calculate the credit support amount (margin) under various scenarios." },
      { id: "LO 35.d", textZh: "描述估值代理（valuation agent）的角色。", textEn: "Describe the role of a valuation agent." },
      { id: "LO 35.e", textZh: "描述担保机制及典型合格担保品类型。", textEn: "Describe the mechanics of collateral and the types of collateral that are typically used." },
      { id: "LO 35.f", textZh: "解释担保品争议核对（reconciliation）流程。", textEn: "Explain the process for the reconciliation of collateral disputes." },
      { id: "LO 35.g", textZh: "解释担保协议的关键特征（阈值、IM、MTA、折价率、替代等）。", textEn: "Explain the features of a collateralization agreement." },
      { id: "LO 35.h", textZh: "区分双向与单向 CSA 协议，并说明参数如何与信用质量挂钩。", textEn: "Differentiate between a two-way and one-way CSA agreement and describe how collateral parameters can be linked to credit quality." },
      { id: "LO 35.i", textZh: "解释担保品的融资、再质押（rehypothecation）与隔离（segregation）。", textEn: "Explain aspects of collateral including funding, rehypothecation, and segregation." },
      { id: "LO 35.j", textZh: "解释担保化如何引发市场风险、操作风险及流动性/融资流动性风险。", textEn: "Explain how market risk, operational risk, and liquidity risk (including funding liquidity risk) can arise through collateralization." },
      { id: "LO 35.k", textZh: "描述非可清算 OTC 衍生品的监管保证金与资本要求。", textEn: "Describe the various regulatory capital requirements." }
    ],
    bigIdea: "担保品（保证金）是一把双刃剑：它在降低信用敞口、释放交易额度、节约资本与提升定价竞争力的同时，也将风险转化为市场缺口风险（MPoR）、操作与争议风险、流动性变现风险以及剧烈的融资流动性压力。本章以 1994 年引入的 ISDA CSA 为骨架，精准拆解 TH、IM、MTA、Rounding、Haircut 与单/双向协议的计算与联动逻辑，对比再质押与隔离的对立，并落地 G20 对非清算 OTC 衍生品的双边保证金监管要求。",
    mindMapNodes: [
      { title: "CSA 定位、估值代理与争议", items: ["ISDA 主协议 1985/1992，CSA 1994 年引入", "四大动机：降敞口 / 获准交易 / 降资本 / 定价更具竞争力", "估值代理计算敞口/市值/CSA 金额/收付调拨", "争议 3 步：次日通知 -> 先付无争议 -> 通常找 4 家做市商询价"] },
      { title: "核心参数与计算规则", items: ["阈值 TH（未担保敞口上限）vs 初始保证金 IM（独立超额担保）", "TH 与 MTA 可累加：敞口须同时超出两者之和才追保", "折价率 haircut：信用比例 = 1 - x%；现金 0% 最优", "有 IM 时通常设 TH = 0，IM 不与变动保证金净额轧差"] },
      { title: "单/双向协议与担保品管理", items: ["单向 CSA（大行对对冲基金占优）/ 双向 CSA（资质接近）", "评级挂钩易引发“死亡螺旋”，宜改用信用利差/市值/NAV", "再质押（Rehypothecation）增流动性但生违约链式风险", "隔离（Segregation）法律护担保但加重融资负担"] },
      { title: "衍生风险与监管新规", items: ["市场风险（MPoR 缺口）、操作风险、变现流动性与错向风险", "融资流动性风险、担保品自身违约与汇率风险", "G20 2011：非清算 OTC 须双边互换 VM 与 IM（均须隔离）", "IM 须高流动、不净额、破产隔离、按 10 日极端波动计算"] }
    ],
    causalChain: [
      { step: "双边信用敞口催生 CSA 担保", detail: "负 MtM 一方按日向正 MtM 一方提交现金或合格证券，显著压降信用敞口与资本占用。" },
      { step: "参数设计权衡操作负担与保护力度", detail: "TH、MTA 与 Rounding 减少零碎划转，IM 抵御跳空缺口，Haircut 缓冲担保品市价下跌。" },
      { step: "评级触发与再质押放大压力传导", detail: "评级下调瞬间集中追保形成死亡螺旋；第三方违约令再质押链条产生双重损失。" },
      { step: "新规强化 IM/VM 隔离与流动性管理", detail: "强制双边保证金与 10 日 IM 压缩了监管套利，但显著抬升机构日常融资流动性成本。" }
    ],
    sections: [
      {
        num: "35.1",
        titleZh: "担保管理动机、CSA 参数、估值代理与争议核对",
        titleEn: "Collateral Rationale, CSA, Valuation Agents & Disputes",
        summary: "担保品管理（Collateral Management）的四大动机为：(1) 降低信用敞口以扩大交易容量；(2) 获得与对手交易的资格（评级限制下无担保可能被禁止交易）；(3) 降低监管资本要求；(4) 实现更具竞争力的对手风险定价。请注意历史顺序：**ISDA 主协议率先于 1985/1992 年确立框架，随后才在 1994 年引入嵌入主协议的信用支持附件（CSA）**以细化担保标准。CSA 界定了合格担保品、利率、转移时点、折价率、替换、再使用、争议处理及触发变更等全部细则。\n\n**估值代理（Valuation Agent）**负责计算 (1) 信用敞口、(2) 市值、(3) 信用支持金额及 (4) 担保品交付或退回。大型机构与小对手交易时常要求担任唯一估值代理；双方实力相当时可互任估值代理，但易引发争议和延误，故亦可聘请**第三方估值代理**。**合格担保品**涵盖现金（最常用，但极端行情下紧缺）、政府及机构债、MBS、公司债/商票、信用证与股票。\n\n**覆盖范围与争议解决**：理想上应将尽量多交易纳入 CSA，但极难估值的复杂/低流动产品（如奇异期权、特定信用衍生品）或小体量跨时区交易可考虑剔除以防频繁扯皮。争议处理分三步：(1) 异议方在追保次日日终前通知对方；(2) **所有无争议金额须先行划转**并注明异议原因；(3) 若仍无法解决，双方通常向**多家做市商（通常为 4 家）**询价以确定 MtM 估值。事先进行模拟对账（dummy reconciliations）与定期周/月度对账可预防争议。",
        keyPoints: [
          "常考陷阱：担保化减少信用风险与资本占用，但**不会**减少市场、操作与流动性风险（反而产生新风险）。",
          "先后顺序：ISDA 主协议（1985/1992）早于 CSA（1994），CSA 嵌入主协议之中。",
          "争议三步法：次日通知 -> 先划无争议款 -> 未决时向约 4 家做市商询价。"
        ],
        figures: []
      },
      {
        num: "35.2",
        titleZh: "CSA 关键参数计算、单/双向协议、再质押、风险与监管",
        titleEn: "CSA Calculations, Types, Rehypothecation, Risks & Rules",
        summary: "各核心参数方向务必清晰：**阈值（Threshold, TH）**是免于追保的敞口上限（信用评级越低，TH 越低甚至为零）；**初始保证金（IM / 独立金额 Independent Amount）**是在任何变动保证金之外提前缴纳的超额担保，将信用风险转化为**缺口风险（gap risk）**（信用越弱，IM 越高）；**最小转移额（MTA）**是单笔可触发调拨的最小金额，且 **TH 与 MTA 具有可加性（敞口须超出 TH + MTA 才会发生追保）**；**取整（Rounding）**避免处理零碎尾数；**折价率（Haircut, \\(x\\%\\)）**代表担保品折扣比例，现金为 \\(0\\%\\)（计价 \\(100\\%\\)），风险越高折价率越大，若某债券折价率 \\(x\\%\\)，为满足 \\(C\\) 追保额须提交市值为 \\(C / (1 - x\\%)\\) 的债券。将参数与信用评级挂钩虽省力，但降级瞬间全市场同时追保极易引发**“死亡螺旋（death spiral）”**，改挂信用利差、股权市值或净资产值（NAV）更为平稳。\n\n**再质押（Rehypothecation）**指将收到的担保品继续转质押给第三方：虽提升市场流动性，但一旦第三方违约，中间方不仅无法追回担保品，还要向原始出质方承担返还义务（2008 危机后明显降温）。**隔离（Segregation）**则从法律上保护所质押担保品不受收款方破产波及，与再质押方向相反，但会加剧替代担保品的融资压力。\n\n**单向 CSA vs 双向 CSA**：双向 CSA 用于实力接近的对手（但具体 TH/IM 参数仍可不对等）；单向 CSA 仅要求一方缴担保品，用于实力悬殊情景——例如**银行与对冲基金交易时通常争取对银行有利的单向 CSA**。\n\n**信用支持金额（CSA Calculation）**计算中，变动保证金仅计入敞口与阈值（不包含独立核算的 IM），且**双方互缴的 IM 不得净额轧差**。图 35.1（无 IM）与图 35.2（有 IM，TH 设为 0）展示了两期动态结算。最后，**担保品衍生风险**包括市场风险（来自 **MPoR 保证金风险期间**的市价跳空）、操作风险、**变现流动性风险（liquidation risk，抛售规模相对成交量过大压垮价格）**、融资流动性风险、担保品自身违约风险与汇率风险。**G20（2011）监管要求**：受覆盖机构（金融机构及系统重要性非金融实体）的非清算 OTC 交易必须双边互换 **VM**（高频、全额、阈值不超 \\(\\$650{,}000\\)）与 **IM**（高流动、**不净额**、破产隔离、**10 日**极端波动期、分阶段实施），且两者均须隔离。",
        keyPoints: [
          "TH 与 IM 反向联动：信用越差 TH 越低、IM 越高；有 IM 时通常设 TH = 0，且 IM 独立核算不得净额抵消。",
          "折价率计算必背：给定 x% 折价率，提交市值 M 仅计价 M(1-x%)；满足追保额 C 须提交 C/(1-x%)。",
          "变现风险（Liquidation risk）区分：大额抛售相对于市场成交量过大会显著压低变现价格，区别于操作失误与汇率对冲。"
        ],
        figures: [
          {
            id: "fig_35_1",
            figNum: "图 35.1",
            titleZh: "保证金计算示例（无初始保证金）",
            captionZh: "TH 固定为 100。Time 1 组合值 250、余额 0，可追保 150；Time 2 组合值降至 225、余额 150，须退回（-25）多余变动保证金。",
            kind: "original"
          },
          {
            id: "fig_35_2",
            figNum: "图 35.2",
            titleZh: "保证金计算示例（含独立初始保证金）",
            captionZh: "存在 IM 时通常设 TH = 0。Time 2 组合升至 275、余额 250，变动保证金缺口 25；独立 IM 由 40 变为 35，绝不与变动保证金净额轧差。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "单边接收情景信用支持金额（含 TH 与 IM）",
        latex: "\\text{CSA}_{\\text{receive}} = \\max(\\text{Exposure} - \\text{TH} + \\text{IM},\\, 0)",
        meaning: "阈值 TH 降低所需担保，初始保证金 IM 提高所需担保，二者作用方向相反。"
      },
      {
        name: "双边变动保证金信用支持金额（不含独立 IM）",
        latex: "\\text{CSA}_{\\text{VM}} = \\max(V - \\text{TH},\\, 0) - C",
        meaning: "\\(V\\) 为当前组合估值，\\(C\\) 为当前已持担保余额；结果为正可追保、为负须退回（均须绝对值超过 MTA）。"
      },
      {
        name: "折价率（Haircut）与所需担保品市值",
        latex: "\\text{Credited Value} = M(1 - h), \\qquad M_{\\text{required}} = \\frac{\\text{Call}}{1 - h}",
        meaning: "若主权债折价率 \\(h = 5\\%\\)，提交 \\(\\$100{,}000\\) 仅抵 \\(\\$95{,}000\\)；欲抵 \\(\\$100{,}000\\) 须提交 \\(\\$105{,}263\\)。"
      }
    ],
    misconceptions: [
      {
        myth: "CSA 协议早于 ISDA 主协议建立，随后才并入主协议体系。",
        reality: "恰恰相反：ISDA 主协议率先于 1985 年推出（1992 年普及），CSA 于 1994 年作为附件嵌入主协议之中。"
      },
      {
        myth: "收取担保品能同时消除信用风险、市场风险、操作风险和流动性风险。",
        reality: "担保化降低信用敞口与资本要求，但反而**引入或放大**市场缺口风险（MPoR）、操作失误与争议风险、变现流动性风险与融资流动性风险。"
      },
      {
        myth: "计算变动保证金追保额时，可以把独立初始保证金（IM）一并净额抵消进去。",
        reality: "不可净额！IM 称为独立金额（independent amount），双方各自缴纳的 IM 必须分开核算与隔离，不得与变动保证金互抵。"
      }
    ],
    terms: [
      { zh: "阈值", en: "Threshold (TH)", def: "免于触发追保的未担保敞口上限；设为 0 表示全额担保，设为无穷大等同无担保。" },
      { zh: "最小转移额", en: "Minimum Transfer Amount (MTA)", def: "每次可追保或退回的最小担保金额，与 TH 可累加，用于降低零碎划转的操作成本。" },
      { zh: "保证金风险期间", en: "Margin Period of Risk (MPoR)", def: "从发出追保通知（或最近一次足额缴保）到违约头寸彻底平仓/收到担保之间的有效时间缺口。" },
      { zh: "再质押", en: "Rehypothecation", def: "接收方将客户质押的担保品再次质押给第三方的操作，虽释放流动性但带来连环违约风险。" },
      { zh: "隔离", en: "Segregation", def: "在法律与账户上保护质押担保品不受接收方破产清算波及的安排，与再质押相互对立。" }
    ]
  },

  // ==================== READING 36 ====================
  {
    id: 36,
    part: 3,
    partName: "信用衍生品、CCR 与中央清算",
    titleZh: "R36 中央清算与违约瀑布",
    titleEn: "Central Clearing",
    los: [
      { id: "LO 36.a", textZh: "定义中央对手方（CCP）并描述中央清算机制与可清算产品特征。", textEn: "Define a central counterparty (CCP) and describe the mechanics of central clearing." },
      { id: "LO 36.b", textZh: "解释中央清算下的合约更新/替代（novation）概念。", textEn: "Explain the concept of novation under central clearing." },
      { id: "LO 36.c", textZh: "定义净额结算、多边抵消与交易压缩并给出示例。", textEn: "Define netting, multilateral offset, and compression and provide examples of each." },
      { id: "LO 36.d", textZh: "描述中央清算下保证金与违约基金的应用及估算。", textEn: "Describe the application and estimation of margin and default funds under central clearing." },
      { id: "LO 36.e", textZh: "讨论 CCP 面临的风险及其敞口管理方式（含 MPoR 三阶段）。", textEn: "Discuss the risks faced by a CCP and the ways it manages its exposures." },
      { id: "LO 36.f", textZh: "给出 CCP 违约损失瀑布（loss waterfall）示例。", textEn: "Provide examples of a loss waterfall." },
      { id: "LO 36.g", textZh: "解释吸收亏损与处置单一或多会员违约的不同方法（追缴权、VMGH、撕毁合约、强制分配）。", textEn: "Explain the different methods of absorbing losses and managing the default of one or more members of a CCP." },
      { id: "LO 36.h", textZh: "比较双边清算与中央清算的七项核心维度。", textEn: "Compare bilateral and central clearing." },
      { id: "LO 36.i", textZh: "从损失覆盖、清算成本与道德风险角度比较初始保证金与违约基金配置。", textEn: "Compare initial margin and default fund requirements for clearing members in relation to loss coverage, cost of clearing, and moral hazard." },
      { id: "LO 36.j", textZh: "描述中央清算的优势与不足。", textEn: "Describe the advantages and disadvantages of central clearing." }
    ],
    bigIdea: "CCP 是后危机时代抑制系统性传染的核心基础设施：它通过合约更新（Novation）站在所有买方与卖方之间实现多边抵消，利用会员准入、每日现金变动保证金、高置信初始保证金以及 MPoR（违约前—宏观对冲—拍卖）管控日常风险，并通过六层违约损失瀑布（Loss Waterfall）及极端恢复工具（追缴权、VMGH、撕毁合约、强制分配）吸收尾部冲击。但集中化也带来道德风险、逆向选择、市场分化与顺周期性四大隐忧。",
    mindMapNodes: [
      { title: "CCP 架构与可清算五要素", items: ["垂直架构（交易所控股）vs 水平架构（会员共同拥有，利竞争）", "CCP 盈利主靠交易手续费，其次为持有资产收益", "可清算五要素：标准化 / 低复杂度 / 高流动性 / 无错向风险 / 足够交易量", "CCP 数量权衡：太少易系统性崩溃，太多损失多边净额效益"] },
      { title: "合约更新、多边抵消与压缩", items: ["Novation：CCP 替代原对手维持匹配账簿（matched book）", "多边抵消不取消交易即可压降循环债务（图 36.4）", "交易压缩真实取消冗余合同降总敞口，维持净敞口不变", "可与中央清算协同使用降低 IM 与监管资本"] },
      { title: "保证金、MPoR 与违约处置", items: ["VM 通常仅接受现金（同币种净额，跨币种不可）；IM 接受现金/优质国债", "MPoR 三阶段：违约前 -> 宏观对冲（快速降主险）-> 拍卖清算", "优先移植（Porting）客户头寸，失败则启动违约拍卖"] },
      { title: "六层瀑布与双边/中央对比", items: ["1违约方IM -> 2违约方DF -> 3 CCP自有资本 -> 4守约方DF -> 5追缴权 -> 6外部援助/倒闭", "极端工具：VMGH（盈利方VM打折）、撕毁合约 Tear-up、强制分配", "IM高/DF小：成本高、道德风险低、利移植；反之成本低、道德风险高", "四大缺点：道德风险、逆向选择、市场分化、顺周期性"] }
    ],
    causalChain: [
      { step: "双边互联滋生多米诺传染", detail: "A 欠 B、B 欠 C、C 欠 A 形成高总额循环债务，单点违约易引爆连环破产。" },
      { step: "CCP 更新替代与多边抵消", detail: "CCP 介入中心形成匹配账簿，净额显著压降敞口并提升市场透明度。" },
      { step: "会员违约打破匹配账簿", detail: "CCP 迅速启动宏观对冲与分组合拍卖，严控 MPoR 三阶段内敞口波动。" },
      { step: "多层瀑布与共担机制吸收冲击", detail: "违约方资金耗尽后动用 CCP 资本、守约方违约基金与极端恢复工具阻止崩溃。" }
    ],
    sections: [
      {
        num: "36.1",
        titleZh: "CCP 市场架构、可清算产品特征、更新替代与多边抵消",
        titleEn: "CCP Structure, Product Eligibility, Novation & Offset",
        summary: "在双边结构（图 36.1）中各机构彼此直连、直接暴露于对手违约；在 CCP 结构（图 36.2）中，CCP 作为“每个买方的卖方和每个卖方的买方”居于中心降低互联度并提高透明度；完整市场全景（图 36.3）则包含不可清算的双边交易（虚线）、直接清算（黑线）以及**非清算会员 C 通过清算会员 D 作为通道间接清算**（灰线，增加了保证金划转与违约处置复杂度）。CCP 主要靠**收取交易手续费**盈利，其次是持有保证金资产的投资收益。组织架构分两类：**垂直模式**（交易所拥有 CCP，仅清算本所产品）和**水平模式**（清算会员共同拥有，跨市场竞争更充分，监管更青睐）。在全球 CCP 数量上存在权衡：多边净额与规模经济倾向少数 CCP；但**司法辖区割裂、产品多样性、竞争需求与系统性风险分散**倾向更多 CCP。\n\n并非所有 OTC 产品都能纳入 CCP，必须评估**五项特征**：(1) **标准化**（便于净额与估值）；(2) **复杂度**（奇异产品难以及时准确估值）；(3) **流动性**（缺历史价格难以校准 IM/VM 且违约平仓周期过长）；(4) **错向风险（WWR）**（违约与敞口同向飙升）；(5) **足够交易量**（覆盖开发清算基础设施的前期投入）。\n\n**合约更新（Novation）**是指由 CCP 替代原合同双方成为新对手方，使原双方解除直接法律义务并保持 CCP 账簿平衡（matched book）。**多边抵消（Multilateral Offset）**在不取消任何原始交易的情况下轧差净额：如图 36.4 所示，双边总债务为 \\(30 + 60 + 90 = 180\\)（A 欠 B 60、B 欠 C 30、C 欠 A 90）；经 CCP 更新并净额后，A 转为向 CCP 应收 30、CCP 向 B 应付 30、C 向 CCP 应付 60，总敞口骤降。相比之下，**交易压缩（Compression）**则是真实取消多笔冗余合约并替换为更少合约，降低总名义本金而不改变净风险（如 10 笔总 \\(\\$1\\text{M}\\)、净 \\(\\$250\\text{k}\\) 的交易压缩为 5 笔总 \\(\\$350\\text{k}\\)、净仍为 \\(\\$250\\text{k}\\)）。",
        keyPoints: [
          "OTC 纳入 CCP 四大核心挑战：产品复杂、缺乏流动性、存在错向风险（WWR）、缺乏标准化。",
          "盈利来源顺序：交易手续费为主，持有担保资产收益为辅（注意防考试选项颠倒）。",
          "多边抵消 vs 交易压缩：多边抵消无需取消交易即可轧差风险；交易压缩真实取消冗余合同以降低总名义规模。"
        ],
        figures: [
          {
            id: "fig_36_1",
            figNum: "图 36.1",
            titleZh: "传统双边市场互联结构",
            captionZh: "A、B、C 三方两两直接建立交易敞口，违约风险由各交易对手直接承担。",
            kind: "original"
          },
          {
            id: "fig_36_2",
            figNum: "图 36.2",
            titleZh: "中央对手方（CCP）星形清算结构",
            captionZh: "CCP 介入成为所有买卖双方的共同对手，显著削减市场直接互联度并提升头寸透明度。",
            kind: "original"
          },
          {
            id: "fig_36_3",
            figNum: "图 36.3",
            titleZh: "中央清算市场完整全景",
            captionZh: "同时包含双边交易（虚线）、清算会员 D 与 CCP 的直接清算（黑线）及非清算会员 C 通过 D 间接清算（灰线）。",
            kind: "original"
          },
          {
            id: "fig_36_4",
            figNum: "图 36.4",
            titleZh: "多边净额与合约更新抵消示例",
            captionZh: "双边循环负债 180（60+30+90）经 CCP 更新后净额化为 C 付 60、B 收 30、A 收 30，显著化解连环违约风险。",
            kind: "original"
          }
        ]
      },
      {
        num: "36.2",
        titleZh: "保证金管理、MPoR 三阶段与六层违约损失瀑布",
        titleEn: "Margins, MPoR & CCP Loss Waterfall",
        summary: "CCP 通过**会员准入要求**（信用资质、流动性、合规意愿）及最低资本、违约基金缴款和参与违约处置管理风险。保证金方面：**变动保证金（VM）通常仅接受现金**（仅允许**同一币种内**净额，**不可跨币种净额**）；**初始保证金（IM）接受现金与高流动性政府债券**，主要取决于市场风险（而非会员信用等级）及高置信水平（如 \\(99\\%\\) 以上）。\n\n会员违约是 CCP 面临的首要风险，会打破匹配账簿。CCP 优先尝试将违约方客户头寸**原样移植（porting）**至健康会员；失败后进入违约处置流程。**保证金风险期间（MPoR / 清算期）**分为三个阶段：(1) **违约前（Predefault）**：自最后一次缴保至正式宣布违约；(2) **宏观对冲（Macro-hedging）**：使用高流动工具**迅速大幅削减主要市场风险**；(3) **拍卖（Auctions）**：将对冲后的子组合公开拍卖给会员，直至风险清零（因已做对冲且会员为避免触发自身违约基金有动力积极出价，拍卖价通常优于公开市场）。\n\n图 36.5 展示了经典的**六层 CCP 违约损失瀑布（Loss Waterfall）**：\n1. **违约会员已缴保证金（IM 等担保品）**；\n2. **违约会员的违约基金缴款**；\n3. **CCP 自有股权资本（Skin in the game）**——动用至仍能维持正常运营的底线；\n4. **非违约会员的违约基金（损失共担启动）**；\n5. **追加缴款追缴权（Rights of assessment）**——通常设每期上限防经济下行期压垮会员；\n6. **进一步外部流动性支持（如央行）或 CCP 倒闭**。\n\n极端情况下的其他损失分摊工具包括：**变动保证金盈利折价（VMGH）**（对当期盈利方应获 VM 打折，而亏损方须全额缴纳；若被迫以大幅偏离中间价成交可能失效）、**撕毁合约（Tear-up）**（取消未匹配对手合同以恢复平衡，无需支付拍卖风险溢价，可将冲击转嫁给客户）、**强制分配（Forced allocation）**（强制会员接盘反向交易但不取消原合同，会员不要求已持相关仓位，且无法转嫁客户）。特别注意：CCP **无权动用非违约会员的初始保证金（IM）**，但 Tear-up 和强制分配可能带来潜在无限责任。",
        keyPoints: [
          "VM 与币种净额必考：变动保证金通常仅收现金，仅限同币种净额抵消、绝不可跨币种净额。",
          "MPoR 最大降险阶段：是**宏观对冲（macro-hedging）**而非拍卖迅速压低主要市场风险！",
          "瀑布前三层顺序高频必考：违约会员 IM+DF -> **CCP 自有资本** -> 非违约会员 DF -> 追缴权 -> 外部支持/倒闭。"
        ],
        figures: [
          {
            id: "fig_36_5",
            figNum: "图 36.5",
            titleZh: "CCP 六层违约损失瀑布（Loss Waterfall）",
            captionZh: "自上而下依次消耗违约方保证金、违约方违约基金、CCP 自有资本、守约方违约基金、追缴权与外部流动性支持。",
            kind: "original"
          }
        ]
      },
      {
        num: "36.3",
        titleZh: "双边与中央清算对比、IM/DF 权衡及四大优缺点",
        titleEn: "Bilateral vs. Central Clearing, IM vs. DF & Pros/Cons",
        summary: "双边市场与中央清算市场在七个维度截然不同：对手方（原对手 vs CCP 替代）、可用产品（无限制 vs 标准化非奇异高流动）、参与者（任意市场主体 vs 仅限大型清算会员直接参与）、净额机制（手动协商 vs 自动市场中性）、保证金规则（可定制协商 vs 静态固定不可协商、每日或日内追缴）、违约平仓（混乱易波及整体 vs 有序瀑布协同隔离）、吸损成本（主要靠资本 vs 主要靠 IM 与违约基金）。\n\n**初始保证金（IM）与违约基金（DF）配置权衡**：IM 覆盖日常高置信度损失（“违约者自付”）；DF 通过风险池分摊超越 IM 的极端尾部损失（通常通过压力测试按可承受 1-2 家会员违约来定规模）。若采用 **大 IM + 小 DF**：清算成本**高**，但更符合违约者自付原则、**道德风险低**，且会员更愿意提供客户头寸**可移植性（portability）**；反之若采用 **小 IM + 大 DF**：清算成本**低**，但**道德风险升高**、移植意愿下降。\n\n**CCP 六大优势**：透明度提升、多边抵消、亏损共担、法律与操作效率高、市场流动性改善、违约处置有序。**CCP 四大不足**：(1) **道德风险（Moral hazard）**：会员放松对其他会员信用的核查；(2) **逆向选择（Adverse selection）**：衍生品专精会员信息占优，挑拣定价最便宜的 CCP 交易；(3) **市场分化（Bifurcations）**：只能清算标准化产品导致市场割裂，削弱多边抵消效益；(4) **顺周期性（Procyclicality）**：市场动荡时 CCP 同步提高保证金要求，可能加剧违约螺旋。",
        keyPoints: [
          "IM vs DF 权衡：大 IM + 小 DF = 成本高、道德风险低、利移植；小 IM + 大 DF = 成本低、道德风险高、不利移植。",
          "CCP 四大缺点记忆：道德风险、逆向选择、市场分化（bifurcations）、顺周期性（procyclicality）。",
          "再次强调：CCP 不提供更高的合约灵活性，也不能彻底消除交易对手风险。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "CCP 双边转多边净额总债务压降（图 36.4）",
        latex: "\\sum \\text{Gross}_{\\text{bilateral}} = 60 + 30 + 90 = 180 \\quad \\to \\quad \\text{Net}_{\\text{CCP}}: A(+30),\\; B(+30),\\; C(-60)",
        meaning: "通过 CCP 合约更新替代（Novation）后，净现金流总额从 180 降至 60，杜绝 C 违约连带压垮 A 与 B。"
      },
      {
        name: "违约损失瀑布剩余缺口递推",
        latex: "L_{k} = \\max(L_{k-1} - \\text{Layer}_k,\\, 0)",
        meaning: "每一层缓冲耗尽后方才向下穿透至下一层：违约方 IM -> 违约方 DF -> CCP 自有资本 -> 守约方 DF -> 追缴权 -> 外部援助/倒闭。"
      }
    ],
    misconceptions: [
      {
        myth: "CCP 违约损失瀑布中，应该先动用非违约会员的违约基金，最后才动用 CCP 自身资本。",
        reality: "错！为了强化风控激励（skin in the game），**CCP 自有股权资本排在非违约会员违约基金之前**被消耗。"
      },
      {
        myth: "在 MPoR 三个阶段中，大部分市场风险是通过最终拍卖（auctions）阶段才降下来的。",
        reality: "错！CCP 首先通过**宏观对冲（macro-hedging）**迅速大幅压低主要市场风险，随后子组合才更易于高价拍卖清零。"
      },
      {
        myth: "提高违约基金占比、压低初始保证金占比能够同时降低清算成本和道德风险。",
        reality: "压低 IM 确实降低日常清算成本，但减少了违约者自付比例、把更多风险推给风险池，反而会**推高道德风险**并抑制客户头寸移植。"
      }
    ],
    terms: [
      { zh: "合约更新替代", en: "Novation", def: "CCP 介入双边合同中间并分别成为买卖双方新交易对手方的法律替换机制。" },
      { zh: "追缴权", en: "Rights of Assessment", def: "当违约基金被大量消耗时，CCP 要求守约会员在每期上限内额外补缴资金的权利。" },
      { zh: "变动保证金盈利折价", en: "Variation Margin Gains Haircutting (VMGH)", def: "极端违约下 CCP 对盈利会员应收变动保证金打折支付，同时要求亏损方全额补足的损失分摊工具。" },
      { zh: "撕毁合约", en: "Tear-Up", def: "拍卖失败时 CCP 取消与违约会员相反方向的未匹配合同以恢复账簿平衡的恢复手段。" },
      { zh: "顺周期性", en: "Procyclicality", def: "市场波动加剧时 CCP 同步提高担保与保证金要求，反向加剧会员流动性枯竭和违约风险的特性。" }
    ]
  }
);
