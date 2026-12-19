window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 77 ====================
  {
    id: 77,
    part: 3,
    partName: "存贷款、回购与转移定价",
    titleZh: "R77 存款服务的管理与定价",
    titleEn: "Managing and Pricing Deposit Services",
    los: [
      { id: "LO 77.a", textZh: "区分各类交易性（Transaction）与非交易性（Nontransaction）存款账户。", textEn: "Differentiate between the various transaction and non-transaction deposit types." },
      { id: "LO 77.b", textZh: "比较存款定价方法，并使用成本加成法、边际成本法与条件定价法计算存款价格。", textEn: "Compare methods used to price deposits and calculate deposit prices using cost-plus, marginal cost, and conditional pricing." },
      { id: "LO 77.c", textZh: "解释银行提供存款账户面临的挑战，包括存款保险（FDIC）、信息披露（Reg DD）、透支保护与基本（生命线）银行服务。", textEn: "Explain challenges faced by banks offering deposit accounts, including deposit insurance, disclosures, overdraft protection, and basic (lifeline) banking." }
    ],
    bigIdea: "存款是绝大多数存款机构最大且最具黏性的资金来源（核心存款有效久期长达数年）。银行在定价时最大的陷阱是把“历史平均利率”误当成“新增资金成本”——如果为了吸引新存款而给全量老储户同步提息，边际成本率会瞬间飙升远超贷款收益。",
    mindMapNodes: [
      { title: "交易 vs 非交易存款", items: ["交易型（支付）：无息活期/NOW/MMDA/SNOW/移动支票", "非交易型（储蓄）：存折储蓄/定期 CD/退休存款(IRA, Keogh)", "4 类创新 CD：Bump-up / Step-up / Liquid / Index"] },
      { title: "四大存款定价法", items: ["成本加成法（运营 + 分摊管理费 + 利润）", "边际成本法（含全量提息代价！）", "条件定价法（固定/免费/条件免费）", "关系定价法（综合多项业务降费增黏性）"] },
      { title: "FDIC 保险与 Reg DD 披露", items: ["FDIC 单机构单持有人上限 $250,000（按法律归属拆分可叠加）", "DRR 目标 1.25%（范围 1.15%-1.5%）", "Truth in Savings (1991) 必披露 APY（30天降息提前通知）"] },
      { title: "伦理与社会争议", items: ["透支保护（高APR被批掠夺性借贷，不属传统道德风险）", "基本/生命线银行（无银行账户 unbanked 与欠充分服务 underbanked）"] }
    ],
    causalChain: [
      { step: "识别客户需求与存款组合", detail: "交易账户利率低、管理成本高但整体最便宜；定期/退休账户利率高（约 3 倍）但更稳定。" },
      { step: "运用边际成本测算新筹资成本", detail: "对同一账户全量提息会导致新资金边际成本率远高于票面利率，需对比大额 CD 等替代源。" },
      { step: "设计条件与关系定价锁定核心存款", detail: "按余额与交易笔数分层定价吸引目标客群（如学生 vs 富裕社区），靠打包服务降低流失率。" },
      { step: "严守 FDIC 与披露合规边界", detail: "依风险缴保费、按 Reg DD 准确披露 APY，并妥善应对透支保护与普惠金融社会责任。" }
    ],
    sections: [
      {
        num: "77.1",
        titleZh: "交易性与非交易性存款类型及创新 CD",
        titleEn: "Transaction vs. Nontransaction Deposit Types",
        summary: "**交易（活期）存款**主要用于支付，须按需立即兑付、无提前通知，期限最短且最难预测。含：**无息活期存款**（2009 年改革允许向企业支付利息）、**NOW 账户**（可转让支付命令账户，仅限个人与非营利机构，源自 1970 年代突破禁止付息与利率上限的 **Regulation Q**）、**MMDA（货币市场存款账户）**（1982 年法案设立，市场化利率，企业/个人均可持有，监管分类为储蓄存款；**SNOW** 超级 NOW 类似）、**移动支票存款**。\n\n**非交易（储蓄/节俭）存款**利率通常高于交易存款（定期利息成本约为交易存款 3 倍），但管理与清算成本较低：\n- **存折储蓄（Passbook）**：低门槛无固定取款限制；\n- **定期存款（CDs）**：7 天至 5 年以上，部分按滚存期（roll/leg period）调息。**大额可转让 CD**（\\(\\ge \\$100\\text{k}\\)）可提前在二级市场转手，零售 CD 不行（提前支取须罚息）。**四类创新 CD**：1. **Bump-up CD**（利率上行时储户可**主动切换**至更高利率）；2. **Step-up CD**（利率**定期自动阶梯上调**）；3. **Liquid CD**（允许部分无罚息提款）；4. **Index CD**（收益挂钩股指如标普 500）。\n- **退休储蓄存款（Keogh / 传统 IRA / Roth IRA）**：罚息高，是极稳定的资金来源（占 FDIC 投保银行总存款不足 5%）。\n\n通常期限越长利率越高（一年期 CD > MMDA > NOW > 活期）。**核心存款（Core Deposits）**涵盖利率敏感度低的支票、储蓄与定期存款，是成本最低、最稳定的资金源（实际有效期限可达数年）。",
        keyPoints: [
          "利率排序一般规律：1 年期定期存款（CD） > MMDA > NOW 账户 > 无息活期存款。",
          "必考 CD 辨析：**Step-up CD** = 定期自动上调；**Bump-up CD** = 若市场利率上升可选择切换上调。"
        ],
        figures: []
      },
      {
        num: "77.2",
        titleZh: "存款服务定价四大方法与边际成本陷阱",
        titleEn: "Deposit Services Pricing Methods",
        summary: "在 Reg Q 禁止付息时期，银行靠送泰迪熊、烤面包机、机票支付**隐性利息（Implicit Interest）**；去管制化后转向分项定价（Unbundled Pricing）：\n1. **成本加成法（Cost-Plus Pricing）**：单位价格 = 单位运营成本 + 分摊间接管理费用（overhead） + 计划利润率（并非仅算运营成本和利润！）。\n2. **边际成本法（Marginal Cost Method）**：银行决策必须**前瞻**，比较新增 1 美元存款的边际成本率与贷款边际收益（在 **边际成本率 = 边际收益率** 时达到利润最大！）。若为吸引新存款必须将**新旧账户全量提息**，新增资金的边际成本率会远超新票面利率（详见原书 **Figure 77.1**）。注：如今银行常定向针对特定客户提息，对黏性储户维持低息，缓解了该极端效应。\n3. **条件定价法（Conditional Pricing）**：依据日均余额、交易笔数或期限设阶梯费率（如高净值社区设高门槛免月费，大学校区设**低/零最低余额 + 低至中等交易费**吸引学生）。Dunham 将支票账户条件定价分为三类：**固定费率（Flat-rate）**、**免费定价（Free pricing，隐含零息机会成本，易吸引小而活跃的高成本账户及高息期热钱）**、**条件免费（Conditionally free，具市场信号筛选作用）**。\n4. **关系定价法（Relationship Pricing）**：结合客户全行多项业务打包优惠定价，提高转移成本、**降低客户对竞争对手价格的敏感度**、提升忠诚度。",
        keyPoints: [
          "必考陷阱：成本加成法包含**三项**——直接运营成本 + 分摊管理费用（overhead） + 计划利润率。",
          "最优存款利率决策点：**边际成本率 = 边际收益率**（高于此点继续提息吸储将侵蚀利润）。",
          "关系定价效果：提升客户忠诚度并**降低**对竞品报价的敏感度。"
        ],
        example: {
          title: "成本加成与边际成本对比（原书 Example）",
          given: "例1（Bank of the Bluegrass）：服务成本 \\(\\$2.50\\)/月，分摊管理费 \\(\\$1.25\\)/月，目标利润 \\(\\$0.25\\)/月。\n例2（Green Back Bank）：现有 MMDA \\(\\$400\\text{M}\\) 利率 2.0%；拟增筹 \\(\\$10\\text{M}\\)，选项一将全量 MMDA 提至 2.5%，选项二直接按 4.0% 发行大额可转让 CD。",
          solution: "例1：月费 \\(= 2.50 + 1.25 + 0.25 = \\$4.00\\)。\n例2：MMDA 方案增量成本 \\(= 2.5\\% \\times 410 - 2.0\\% \\times 400 = \\$10.25\\text{M} - \\$8.00\\text{M} = \\$2.25\\text{M}\\)，边际成本率高达 **\\(22.5\\%\\)**；大额 CD 方案仅对新资金付息，增量成本 \\(= 4.0\\% \\times 10 = \\$0.40\\text{M}\\)，边际成本率仅 **\\(4.0\\%\\)**！显然大额 CD 更划算。"
        },
        figures: [
          {
            id: "fig_77_1",
            figNum: "Figure 77.1",
            titleZh: "筹集额外存款的边际成本测算表",
            captionZh: "原书图示：当贷款收益率为 8% 时，筹资 150M 的边际成本率已达 8.5%（超收益），但总利润仍可对照边际增量判断。",
            kind: "original"
          },
          {
            id: "gen_77_deposit_pricing",
            figNum: "补充图 77.1",
            titleZh: "存款利率-期限光谱与全量提息边际成本率陷阱",
            captionZh: "左图展示交易性与非交易性存款的利率与稳定性对比；右图直观还原 Green Back Bank 22.5% vs 4.0% 的惊人差异。",
            kind: "generated"
          }
        ]
      },
      {
        num: "77.3",
        titleZh: "FDIC 存款保险、信息披露、透支保护与生命线银行",
        titleEn: "Deposit Insurance, Disclosures, Overdraft & Lifeline Banking",
        summary: "**FDIC 存款保险（1934 年设立）**：降低银行融资成本。2008 年危机临时由 \\(\\$100\\text{k}\\) 提至 **\\(\\$250\\text{k}\\)**，2010 年多德-弗兰克法案永久化。按**同一机构、同一法律所有权**合并计算（如夫妻可通过个人户+个人户+联名户实现最高 \\(\\$750\\text{k}\\) 保障；若两家银行合并，原各存 25 万上限缩水为 25 万）。**不承保**：国债等政府证券、共同基金份额、保险箱物品、被盗资金及一般公司账户（独资企业除外，计入个人账户）。**风险定价保费**与**指定准备金率（DRR）**硬目标 **1.25%**（法定区间 1.15%-1.5%）挂钩。\n\n**银行信息披露（1991《储蓄真相法》与 Reg DD）**：须提前披露最低余额、收费条件、复利频次、自动续存规则、降低收益率提前 **30 天**通知，并必须披露**年百分比收益率（APY）**（按每日全额余额计息，而非月内最低余额）。\n\n**透支保护（Overdraft Protection）争议**：虽避免退票费并创收，但批评集中于：1. 开户费加高利率（短期限内折算 APR 或逾 200%）形同**掠夺性借贷**；2. 低收入脆弱群体过度依赖；3. 诱发乱开空头支票；4. 客户怠于核对月度对账单（**注意原书强调：客户仍需付费承担代价，因此“应让其尴尬以防传统道德风险”并不构成原书列举的批评**）。\n\n**基本（生命线）银行服务（Lifeline Banking）**：围绕“金融服务是否是基本人权”及谁来承担成本的社会伦理争议（区分无银行账户 **unbanked** 与欠充分服务 **underbanked**）。",
        keyPoints: [
          "FDIC 合并陷阱：A、B 两行各存 25 万原本全额承保（50 万），两行合并后合并上限回落至 **25 万**。",
          "透支保护常见考题：“造成传统道德风险、应让乱开支票者蒙羞”属于**不是**教材所列批评项（A 项）。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "边际成本与边际成本率",
        latex: "\\text{MC} = (i_{\\text{new}} \\times D_{\\text{new}}) - (i_{\\text{old}} \\times D_{\\text{old}}), \\qquad \\text{MCR} = \\frac{\\text{MC}}{D_{\\text{new}} - D_{\\text{old}}}",
        meaning: "当新利率适用于全部老账户时，边际成本率会急剧放大；当 MCR = 边际收益率时利润最大化。"
      },
      {
        name: "年百分比收益率（APY，Reg DD 必披露）",
        latex: "\\text{APY} = 100 \\times \\left[ \\left(1 + \\frac{\\text{期间赚取利息}}{\\text{账户平均余额}}\\right)^{365 / \\text{期间天数}} - 1 \\right]",
        meaning: "例如 30 天均余 \\(\\$500\\) 赚息 \\(\\$3\\)，则 \\(\\text{APY} = 100 \\times [(1 + 3/500)^{365/30} - 1] = 7.55\\%\\)。"
      }
    ],
    misconceptions: [
      {
        myth: "银行成本加成法定价时，只需加总运营费用与计划利润率即可。",
        reality: "必须包含**分摊的间接管理费用（overhead expense）**，即三项之和。"
      },
      {
        myth: "为吸引新资金，给全行现有储户同步提息 0.5% 永远比以高出 1.5% 的利率新发大额 CD 便宜。",
        reality: "全量提息会把新增利息成本施加到庞大的存量资金池上，边际成本率往往高达两位数，远贵于定向发行大额 CD。"
      }
    ],
    terms: [
      { zh: "核心存款", en: "Core Deposits", def: "对利率变化不敏感、成本最低且高度稳定的支票、储蓄与定期存款基础。" },
      { zh: "边际成本率", en: "Marginal Cost Rate", def: "筹集额外资金引起的总利息增量除以新增资金金额，是存款定价的核心标尺。" },
      { zh: "阶梯升息存单", en: "Step-up CD", def: "利率按约定周期自动向上调整的创新定期存单（区别于需主动切换的 Bump-up CD）。" },
      { zh: "指定准备金率", en: "Designated Reserve Ratio (DRR)", def: "FDIC 保险基金与受保存款总额之比，硬目标为 1.25%（法定弹性区间 1.15% - 1.5%）。" }
    ]
  },

  // ==================== READING 78 ====================
  {
    id: 78,
    part: 3,
    partName: "存贷款、回购与转移定价",
    titleZh: "R78 非存款负债管理",
    titleEn: "Managing Nondeposit Liabilities",
    los: [
      { id: "LO 78.a", textZh: "区分银行八大非存款负债资金来源。", textEn: "Distinguish between the various sources of non-deposit liabilities at a bank." },
      { id: "LO 78.b", textZh: "描述并计算可用资金缺口（Available Funds Gap, AFG）。", textEn: "Describe and calculate the available funds gap." },
      { id: "LO 78.c", textZh: "讨论影响选择非存款资金来源的五大因素。", textEn: "Discuss factors affecting the choice of non-deposit funding sources." },
      { id: "LO 78.d", textZh: "分别运用历史平均成本法与资金池法计算总体资金成本。", textEn: "Calculate overall cost of funds using both the historical average cost approach and the pooled-funds approach." }
    ],
    bigIdea: "基于“客户关系准则”，银行绝不能因存款不足而拒绝优质贷款请求；填补资金缺口须依赖货币与资本市场的**非存款负债**。非存款资金灵活快捷（大银行使用占比约为小银行 4 倍：16% vs 4%），但利率高度敏感、需每日重定价。本章掌握八大来源特性、**AFG 缺口**及回顾性（历史 WACC）与前瞻性（资金池门槛率）两套总成本测算方法。",
    mindMapNodes: [
      { title: "八大非存款资金来源", items: ["无抵押：联邦基金 / 欧洲美元 / 商业票据(<=270天)", "有抵押：回购协议 / 贴现窗口 / FHLB (房贷抵押)", "其他：大额可转让 CD ($100k+) / 长期债务 (5-12年)"] },
      { title: "贴现窗口与 FHLB 考点", items: ["贴现窗口利率排序：季节性 < 主要 < 次级", "FHLB（1932年）：支持按揭，清偿优先于 FDIC"] },
      { title: "AFG 缺口与五大选择因素", items: ["AFG = 预计贷款与投资 - 预计净存款流入", "考量：相对成本/风险/期限/机构规模/监管要求", "中小银行缺口 < $1M 首选联邦基金"] },
      { title: "总体资金成本双方法", items: ["历史平均成本法（回顾性）：盈亏平衡率 + 税前股权成本 = WACC", "资金池法（前瞻性）：筹资均费 vs 生息资产门槛率 Hurdle Rate"] }
    ],
    causalChain: [
      { step: "测算可用资金缺口 AFG", detail: "预计新贷款 + 证券投资 + 额度提用减去预计净新增存款（注意扣减大额预期提款！），必要时加安全边际。" },
      { step: "择优匹配非存款资金来源", detail: "综合比较有效成本率（剔除准备金/现金需求得到净可投资资金）、交易门槛（$1M）、可得性与期限。" },
      { step: "评估历史综合资金成本 WACC", detail: "计入利息与非利息运营费求出盈亏平衡率，再叠加税前调整后的股东要求回报。" },
      { step: "锚定新筹资金投资门槛率", detail: "前瞻性用预计总费用除以可投入生息资产额，确立新业务定价下限。" }
    ],
    sections: [
      {
        num: "78.1",
        titleZh: "八大非存款负债来源与可用资金缺口（AFG）",
        titleEn: "Sources of Nondeposit Liabilities & AFG",
        summary: "依据**客户关系准则（Customer Relationship Doctrine）**，只要贷款与客户关系预期带来净正收益就应发放。八大非存款来源为：\n1. **联邦基金（Fed Funds）**：存款机构间存放于联储的超额资金短期无抵押拆借（隔夜、定期、持续合同），**即时可得、小额可借**，但利率波动极大。\n2. **回购协议（Repos）**：有抵押短期借款（起脚卖券收钱、终脚按约定价买回），按 **实际天数/360** 计息；GCF 回购允许交付同类合格抵押品并在 FICC 净额结算。\n3. **贴现窗口借款（Discount Window）**：向联储抵押借款。分三类：**主要信贷**（优质机构隔夜）、**次级信贷**（高于联邦基金目标至多 150 bps）、**季节性信贷**（联邦基金与 90 天 CD 均值）。**利率由低到高：季节性 < 主要 < 次级**。\n4. **联邦住房贷款银行（FHLB，1932）**：以住房按揭作抵押向社区银行、储蓄机构和按揭放贷人提供低息稳定长资金；**若机构倒闭，FHLB 享有高于 FDIC 的第一顺位受偿权**。\n5. **大额可转让存单（Negotiable CDs）**：法律上属存款但实务类似货币市场工具，面额 \\(\\ge \\$100\\text{k}\\)（常按 \\(\\$1\\text{M}\\) 整数倍发行），按 360 天计息。四类：国内 CD、欧洲美元 CD、扬基 CD（外资行在美发行）、储蓄机构 CD。\n6. **欧洲货币/欧洲美元存款**：美国境外银行美元存款（外方分行借给美国总行记入 \"liabilities to foreign branches\"）。\n7. **商业票据（CP）**：大企业折价发行（最长 **270 天**），分产业票据与金融票据；注意**CP 无需缴纳存款保险费**。\n8. **长期非存款债务（5-12 年）**：资本票据与无担保债券，常视作二级资本。\n\n**可用资金缺口（AFG）** = 当期及预期贷款和其他投资（含新额度提用） - 当期及预期净存款流入和其他可用资金（注意减去预期大额客户提款）。",
        keyPoints: [
          "必考抵押判定：需要抵押品的是**回购协议与贴现窗口借款**（以及 FHLB）；联邦基金与商业票据无抵押。",
          "贴现窗口利率排序：季节性（最低） < 主要（居中） < 次级（最高）。",
          "专门为按揭放贷机构提供流动性的渠道 = **FHLB 借款**。"
        ],
        example: {
          title: "Ravens Bank AFG 含安全边际测算（原书 Example）",
          given: "预期新贷款 \\(\\$100\\text{M}\\)、购入 MBS \\(\\$15\\text{M}\\)、客户提用循环额度 \\(\\$30\\text{M}\\)、新增存款 \\(\\$75\\text{M}\\)，加 10% 安全边际。",
          solution: "\\(\\text{AFG} = (100 + 15 + 30) - 75 = \\$70\\text{M}\\)；加 10% 安全边际后拟借 \\(1.10 \\times 70 = \\$77\\text{M}\\)。"
        },
        figures: [
          {
            id: "gen_78_nondeposit_wacc",
            figNum: "补充图 78.1",
            titleZh: "八大非存款负债来源图谱与总资金成本双方法对比",
            captionZh: "左图速览 8 大来源特性；右图以 Orange Tree Bank 例题展现回顾性 WACC 与前瞻性门槛率的递进阶梯。",
            kind: "generated"
          }
        ]
      },
      {
        num: "78.2",
        titleZh: "来源选择五要素、历史平均成本法与资金池法",
        titleEn: "Choice Factors, Historical Average Cost & Pooled-Funds",
        summary: "**选择非存款资金的五大要素**：1. **相对成本与有效成本率**（计入非利息成本并剔除法定准备金等不可投资现金得到“净可投资资金”）；2. **风险**（利率风险以联邦基金波动最大；信贷可得性风险以 CD、欧洲美元和 CP 更易断供）；3. **期限**；4. **机构规模**（中小银行难以进入按 \\(\\$1\\text{M}\\) 单位交易的 CD、CP 与欧洲美元市场，需用联邦基金或贴现窗口）；5. **监管要求**（如 CD 最低 7 天）。\n\n**两大总资金成本估算方法**：\n1. **历史平均成本法（Historical Average Cost，回顾性）**：依次计算（1）加权平均利息支出率 = 总利息 / 总筹资；（2）**盈亏平衡成本率（Breakeven Cost Rate）** = （总利息 + 非利息运营费用） / **生息资产**；（3）**加权平均资本成本（WACC）** = 盈亏平衡率 + [税后股东要求回报 / (1 - 税率)] \\(\\times\\) (股权 / **生息资产**)。\n2. **资金池法（Pooled Funds Approach，前瞻性）**：计算新筹资金的综合成本——（1）**资金池平均费用率** = 预计全部费用 / 预计全部新筹资金；（2）**生息资产门槛率（Hurdle Rate）** = 预计全部费用 / 投入**生息资产**的新资金。",
        keyPoints: [
          "必考易错分母：计算“加权平均利息率”与“资金池平均费用率”用**总筹资金额**；计算“盈亏平衡成本率”、“WACC 股权项”与“Hurdle Rate”一律用**生息资产（Earning Assets）**！",
          "典型选择场景：中型银行急需 **85 万美元**（低于 100 万交易单位），最优来源是**联邦基金借款（Fed Funds）**。"
        ],
        example: {
          title: "Orange Tree Bank 双方法完整验算（原书 Example）",
          given: "历史法：总筹资 \\(\\$900\\text{M}\\)、总利息 \\(\\$24.75\\text{M}\\)、非利息费 \\(\\$11\\text{M}\\)、生息资产 \\(\\$800\\text{M}\\)、股权 \\(\\$100\\text{M}\\)、税后股东回报 12%、税率 20%。\n资金池法：新筹 \\(\\$270\\text{M}\\)，其中仅 \\(\\$221\\text{M}\\) 投向生息资产，预计利息与费用 \\(\\$22.60\\text{M}\\)。",
          solution: "历史法：加权利息率 \\(=24.75/900=2.75\\%\\)；盈亏平衡率 \\(=(24.75+11)/800=4.47\\%\\)；\\(\\text{WACC}=4.47\\% + \\frac{12\\%}{1-0.2}\\times\\frac{100}{800}=6.35\\%\\)。\n资金池法：资金池平均费用率 \\(=22.60/270=8.37\\%\\)；生息资产门槛率 \\(=22.60/221=10.23\\%\\)。"
        },
        figures: []
      }
    ],
    equations: [
      {
        name: "回购与固定利率 CD 利息成本（Actual/360）",
        latex: "\\text{Interest Cost} = \\text{Principal} \\times r \\times \\frac{\\text{Days}}{360}",
        meaning: "多数货币市场工具（回购、固定利率大额 CD）惯例按 360 天为一年计息。"
      },
      {
        name: "可用资金缺口（AFG）与有效融资成本率",
        latex: "\\text{AFG} = (\\text{Loans} + \\text{Investments}) - \\text{Net Deposit Inflows}, \\qquad \\text{ECR} = \\frac{\\text{利息成本} + \\text{非利息成本}}{\\text{净可投资资金}}",
        meaning: "净可投资资金须扣除法定准备金、存款保险等不可生息留存。"
      },
      {
        name: "历史平均成本法 WACC 与资金池法 Hurdle Rate",
        latex: "\\text{WACC} = \\frac{I + \\text{NIE}}{\\text{EA}} + \\frac{r_{E,\\text{after-tax}}}{1 - t} \\times \\frac{E}{\\text{EA}}, \\qquad \\text{Hurdle Rate} = \\frac{\\text{预计总费用}}{\\text{拟投生息资产}}",
        meaning: "其中 \\(\\text{EA}\\) 为生息资产，\\(\\text{NIE}\\) 为非利息运营费用，\\(E\\) 为股东投入资本。"
      }
    ],
    misconceptions: [
      {
        myth: "计算商业票据（CP）的有效融资成本率时，必须计入 FDIC 存款保险费用。",
        reality: "商业票据是非存款负债，不属 FDIC 承保范围，无需缴纳存款保险费；大额 CD 则属于法定存款，需考虑存款保险费。"
      },
      {
        myth: "历史平均成本法中的 WACC 和资金池法中的 Hurdle Rate 都应以总筹资金额为分母。",
        reality: "只有将分母收缩为实际赚取收益的**生息资产（EA）**，才能算出银行必须在生息资产上赚取的真实最低盈亏平衡回报率。"
      }
    ],
    terms: [
      { zh: "客户关系准则", en: "Customer Relationship Doctrine", def: "只要贷款及相关客户关系预期创造净正收益，机构就应放贷并用非存款负债补足缺口。" },
      { zh: "可用资金缺口", en: "Available Funds Gap (AFG)", def: "当期及预期贷款与证券投资减去当期及预期净存款流入和其他可用资金的差额。" },
      { zh: "FHLB 借款", en: "Federal Home Loan Bank Borrowing", def: "以住房按揭为抵押的低息稳定长周期资金来源，银行破产时享有优先于 FDIC 的受偿权。" },
      { zh: "门槛收益率", en: "Hurdle Rate", def: "资金池法下新筹资金投向生息资产所必须赚取的最低税前回报率。" }
    ]
  },

  // ==================== READING 79 ====================
  {
    id: 79,
    part: 3,
    partName: "存贷款、回购与转移定价",
    titleZh: "R79 回购协议与融资",
    titleEn: "Repurchase Agreements and Financing",
    los: [
      { id: "LO 79.a", textZh: "描述回购协议（Repos）的运作机制，并计算回购交易结算价格。", textEn: "Describe the mechanics of repurchase agreements and calculate the settlement." },
      { id: "LO 79.b", textZh: "讨论参与回购的常见动机，包括现金管理与流动性管理。", textEn: "Discuss common motivations for entering into repos, including cash and liquidity management." },
      { id: "LO 79.c", textZh: "解释回购交易如何产生交易对手风险与流动性风险。", textEn: "Explain how counterparty risk and liquidity risk can arise through repo transactions." },
      { id: "LO 79.d", textZh: "评估 2007-2009 金融危机中回购交易在雷曼兄弟与贝尔斯登倒闭中的角色。", textEn: "Assess the role of repos in the collapses of Lehman Brothers and Bear Stearns." },
      { id: "LO 79.e", textZh: "比较回购交易中一般抵押品（GC）与特殊抵押品（Special）的使用。", textEn: "Compare the use of general and special collateral in repo transactions." },
      { id: "LO 79.f", textZh: "识别特殊利差（Special Spreads）的特征，解释美国国债特殊利差在拍卖周期中的典型走势。", textEn: "Identify characteristics of special spreads and explain their behavior over an auction cycle." },
      { id: "LO 79.g", textZh: "计算债券在回购交易中按特殊利率交易时的融资优势（Financing Advantage）。", textEn: "Calculate the financing advantage of a bond trading special in a repo transaction." }
    ],
    bigIdea: "回购协议（Repo）经济实质是“抵押短期贷款”，法律形式是“即期卖券 + 远期回购”。它既是大型机构低成本融钱的血管，也是对冲基金获取稀缺债券做空的通道；危机中抵押品折扣率飙升与拒续曾直接击垮雷曼与贝尔斯登。特别注意 **OTR 新券特殊利差在拍卖前走阔、拍卖后收窄**这一经典考点！",
    mindMapNodes: [
      { title: "机制与结算", items: ["借钱方 = Repo；借出钱方 = Reverse Repo", "按实际天数/360 计算回购价", "脏价（含应计利息）扣 haircut = 融资金额"] },
      { title: "动机与两大风险", items: ["借方：债券融资/流动性管理（权衡成本与断融风险）", "贷方：现金管理（投资）/融券做空（融资）", "信用风险靠抵押品缓释；流动性风险靠 haircut/追保/短期限缓释"] },
      { title: "危机双案与 GC vs 特殊", items: ["雷曼：摩根大通三方代理利益冲突，追缴 $14B", "贝尔斯登：2008.3 挤兑停续，被摩根大通收购", "一般抵押品 GC（最高利率）vs 特殊抵押品 Special（低于 GC）"] },
      { title: "特殊利差与拍卖周期", items: ["特殊利差 = GC 利率 - 特殊利率", "Fed funds-GC 利差（勿与特殊利差混淆！）", "OTR 拍卖后供给增->收窄；拍卖前替代增->走阔", "2009 交割失败罚息上限 = max(3% - FedFunds, 0)"] }
    ],
    causalChain: [
      { step: "发起回购获取资金或券源", detail: "借款方交付证券换取现金（含 haircut 折扣），贷方借出现金收取低于无担保的利率。" },
      { step: "危机中抵押品贬值触发挤兑", detail: "低质担保品流动性枯竭，贷方缩短期限、拉高 haircut、追加保证金直至停止展期。" },
      { step: "稀缺新券催生特殊利差", detail: "做空与高流动需求集中于新发行国债 OTR，压低其特殊利率，产生低于 GC 的融资优势。" },
      { step: "交割失败罚息封顶利差", detail: "2009 年引入交割失败罚息公式 max(3% - 联邦基金利率, 0)，确立特殊利差新上限。" }
    ],
    sections: [
      {
        num: "79.1",
        titleZh: "回购机制、动机与信用/流动性双风险",
        titleEn: "Mechanics, Motivations, Counterparty & Liquidity Risk",
        summary: "经济上回购是抵押短期贷款；从**借款方（卖券借钱）**视角称 **Repo（回购）**，从**贷款方（借钱收券）**视角称 **Reverse Repo（逆回购）**（见原书 **Figure 79.1-79.3**，若换新对手展期称**背靠背回购 Back-to-Back Repo**）。利率一律按年化报价，货币市场惯例按 **实际天数/360（actual/360）** 计算。**含应计利息与折价率计算技巧**：如果题目给定债券报价（净价）与距上次付息月数，须先算**全价/脏价 = 净价 + 应计利息**，再乘以 \\((1 - \\text{haircut})\\) 得到实际借入本金，最后计入回购利息得到到期应偿还总现金流出。\n\n**参与动机**：**借款方**用于低成本融资持仓债券、进行**流动性管理**（权衡融资成本与断融风险；股权最稳但最贵，回购最便宜但最不稳）；**贷款方（逆回购）**用于现金管理（货币基金、市政机构用闲置资金投资隔夜/开放式回购）或**融券做空债券**（逆回购取得债券后立即卖出做空）。\n\n**两大风险与缓释工具**：1. **交易对手（信用）风险**：借款方违约风险，主要靠**质押抵押品**缓释；2. **流动性风险**：抵押品价值在回购期内下跌且难变现的风险，主要靠**折价率（Haircuts）、每日追缴保证金（Margin Calls）、缩短回购期限、仅接受高质量抵押品**四大工具缓释。",
        keyPoints: [
          "必考配对：抵押品（Collateral）主要缓释**信用风险**；折价率（Haircut）主要缓释**流动性风险**。",
          "“权衡融资成本与断融风险”的定义术语 = **流动性管理（Liquidity Management）**。"
        ],
        example: {
          title: "回购结算价计算（原书 Example）",
          given: "5 月 1 日借入 \\(\\$11\\text{M}\\)，期限 31 天，质押面值 \\(\\$10\\text{M}\\)、市值 \\(\\$11\\text{M}\\) 的 ABC 债券，年化回购利率 0.30%。",
          solution: "6 月 1 日回购结算价 \\(= \\$11{,}000{,}000 \\times (1 + \\frac{0.003 \\times 31}{360}) = \\$11{,}002{,}841.67 \\approx \\$11{,}002{,}842\\)。"
        },
        figures: [
          { id: "fig_79_1", figNum: "Figure 79.1", titleZh: "回购发起阶段资金与债券流向（Repo Initiation）", captionZh: "原书图示：A 交付债券获得 1100 万美元资金。", kind: "original" },
          { id: "fig_79_2", figNum: "Figure 79.2", titleZh: "回购终止结算阶段（Repo Termination）", captionZh: "原书图示：31 天后 A 偿还本息 11,002,842 美元并赎回债券。", kind: "original" },
          { id: "fig_79_3", figNum: "Figure 79.3", titleZh: "更换对手展期的背靠背回购交易", captionZh: "原书图示：A 结束与 B 的旧回购并与 C 开启新回购。", kind: "original" }
        ]
      },
      {
        num: "79.2",
        titleZh: "雷曼与贝尔斯登回购案例、GC vs 特殊利差及拍卖周期",
        titleEn: "Crisis Cases, General vs. Special Collateral & Auction Cycle",
        summary: "**危机双案**：\n- **雷曼兄弟（Lehman，2008.9，资产 \\(\\$600\\text{B}\\)）**：**摩根大通（JPM）**充当其**三方回购清算代理**（选券、结算、托管），并在白天无 haircut 垫付超 \\(\\$100\\text{B}\\) 日间贷款以桥接隔夜到期缺口。雷曼指责 JPM 存在代理与放贷人利益冲突、倒闭前抽走近 \\(\\$14\\text{B}\\) 抵押品；JPM 反驳称雷曼抵押品严重高估且缺流动性。\n- **贝尔斯登（Bear Stearns，2008.3）**：虽 2007 年从 CP 转向更长期回购，但危机中市场全面缩短期限、拉高 haircut；2008 年 3 月遭遇信心崩溃挤兑、现金与未质押资产大量外流、对手拒续回购，最终由纽约联储援助出售给摩根大通。\n\n**一般抵押品（GC）与特殊抵押品（Special）**：\n- **一般抵押品（GC）**：贷方不在意具体哪一只债券，只定可接受类别，可获得**最高回购利率（GC 利率）**。**联邦基金-GC 利差（Fed funds - GC spread）**在国债稀缺或金融危机时**走阔**（因为市场抢国债避险压低 GC 利率）。\n- **特殊抵押品（Special）**：贷方指定必须接收某一特定债券（如做空目标），愿接受**低于 GC 的“特殊利率（Special Rate）”**。\n- **特殊利差（Special Spread）= GC 利率 - 特殊利率**。\n\n**美国国债拍卖周期规律（超高频考点！）**：最新发行的国债称**新券（On-the-Run, OTR）**，其余称**旧券（Off-the-Run, OFR）**。OTR 流动性极佳、买卖价差极窄，极受做空者追捧而交易最“特殊”。**周期规律**：**拍卖后立即收窄**（新券供给骤增压低特殊利差），**下次拍卖前走阔**（旧券替代性增强推高特殊需求）。\n\n**利差上下界与 2009 交割失败罚息**：此前特殊利率下限为 0%（即特殊利差上限等于 GC 利率）。2009 年监管引入**交割失败罚息率 = \\(\\max(3\\% - \\text{联邦基金利率}, 0)\\)**，成为特殊利差的新上限。",
        keyPoints: [
          "两大易混利差：联邦基金 - GC 利差 \\(\\ne\\) 特殊利差（GC - 特殊利率）！危机期二者都会走阔。",
          "OTR 拍卖周期必背：**拍卖后立即收窄（缩小），拍卖前走阔（扩大）**（千万别记反成“拍卖后达峰值”！）。",
          "债券融资优势（Financing Value）：\\(\\$100 \\times \\frac{\\text{天数} \\times \\text{特殊利差}}{360}\\)。"
        ],
        example: {
          title: "OTR 特殊债券融资优势计算（原书 Example）",
          given: "1 月 1 日发行的 OTR 国债特殊利差为 0.18%，预计 90 天后回归 GC 利率。",
          solution: "每 \\(\\$100\\) 市值债券的融资价值 \\(= \\$100 \\times \\frac{90 \\times 0.18\\%}{360} = \\$0.045\\)（即 4.5 美分）。"
        },
        figures: [
          {
            id: "gen_79_special_spread",
            figNum: "补充图 79.1",
            titleZh: "美国国债新券 (OTR) 特殊利差拍卖周期与上下界约束",
            captionZh: "直观描绘新券拍卖日后供给激增利差骤降、下次拍卖前替代性走强推升利差的锯齿周期，以及 3% 罚息上限。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "含折价率与应计利息的回购到期流出",
        latex: "\\text{Loan} = \\text{Dirty Price} \\times (1 - h), \\qquad \\text{Repurchase Price} = \\text{Loan} \\times \\left(1 + r_{\\text{repo}} \\times \\frac{\\text{Days}}{360}\\right)",
        meaning: "计算实务回购现金流时，抵押品价值务必使用含应计利息的脏价（Dirty Price），再扣减折价率 \\(h\\)。"
      },
      {
        name: "特殊利差与 2009 后交割失败罚息上限",
        latex: "\\text{Special Spread} = r_{\\text{GC}} - r_{\\text{special}}, \\qquad \\text{Penalty Rate} = \\max(3\\% - r_{\\text{fed funds}},\\; 0)",
        meaning: "联邦基金利率越低，交割失败罚息越高（最高达 3%）。"
      },
      {
        name: "特殊债券融资价值（每 100 美元）",
        latex: "\\text{Financing Value} = \\$100 \\times \\frac{\\text{Days} \\times \\text{Special Spread}}{360}",
        meaning: "按特殊利率借出债券获取低息资金，再按 GC 利率贷出所锁定的无风险收益。"
      }
    ],
    misconceptions: [
      {
        myth: "“特殊利差（Special Spread）”是指联邦基金利率减去一般抵押品回购利率（GC）。",
        reality: "联邦基金利率减 GC 是 **fed funds-GC spread**；特殊利差是 **GC 利率减去特定债券的特殊回购利率**。"
      },
      {
        myth: "新发国债（OTR）的特殊利差在拍卖后立即达到峰值，随后不断缩小至下次拍卖前最低。",
        reality: "完全相反！新券刚拍卖发行时供给充裕，特殊利差**最小（最窄）**；临近下次拍卖前替代性增强，特殊利差**走阔**。"
      },
      {
        myth: "在回购交易中，如果投资者要求 10% 的折价率（haircut），提交 1 亿美元证券只能借到 1000 万美元。",
        reality: "10% 折价率意味着折扣扣掉 1000 万美元，借款人实际可获得 **9000 万美元**（即 \\(1-h = 90\\%\\)）。"
      }
    ],
    terms: [
      { zh: "一般抵押品回购", en: "General Collateral (GC) Repo", def: "贷方不指定具体证券仅规定大类标准，借款人交付合格券种，利率为基准最高 GC 利率。" },
      { zh: "特殊抵押品回购", en: "Specials Trade", def: "贷方指定借入某只特定稀缺债券（如做空 OTR），为此接受低于 GC 水平的特殊利率。" },
      { zh: "三方回购", en: "Tri-Party Repo", def: "由第三方清算代理银行负责抵押品筛选、估值、托管与结算的回购安排。" },
      { zh: "融资优势", en: "Financing Advantage", def: "持有交易特殊的债券所能享受的低息融资并在 GC 市场转贷套取的利差价值。" }
    ]
  },

  // ==================== READING 80 ====================
  {
    id: 80,
    part: 3,
    partName: "存贷款、回购与转移定价",
    titleZh: "R80 流动性转移定价：最佳实践指南",
    titleEn: "Liquidity Transfer Pricing: A Guide to Better Practice",
    los: [
      { id: "LO 80.a", textZh: "讨论流动性转移定价（LTP）流程，并识别治理与实施 LTP 的最佳实践。", textEn: "Discuss the process of LTP and identify best practices for governance and implementation." },
      { id: "LO 80.b", textZh: "讨论银行在实施 LTP 过程中可能面临的挑战。", textEn: "Discuss challenges that may arise for banks during the implementation of LTP." },
      { id: "LO 80.c", textZh: "比较流动性转移定价的不同方法（零成本、合并平均成本、分离平均成本、期限匹配边际成本法）。", textEn: "Compare zero cost, average cost, and matched-maturity marginal cost approaches to LTP." },
      { id: "LO 80.d", textZh: "描述或有流动性风险定价流程，并计算或有流动性风险成本。", textEn: "Describe the contingent liquidity risk pricing process and calculate its cost." }
    ],
    bigIdea: "危机前许多银行把流动性当成“免费午餐”（一年期 LIBOR/Swap 利差仅 0.5 bps），导致业务部门疯狂堆积长期非流动资产却赚取虚假高奖金。**流动性转移定价（LTP）**通过中央司库按真实边际期限利差向放贷与衍生品业务**收费**、向吸收稳定存款业务**计息奖励**，彻底终结内部套利与期限错配。",
    mindMapNodes: [
      { title: "集中司库与七大危机缺陷", items: ["全部批发融资归口中央司库（图 80.1）", "危机前 38 家银行缺陷：分散/人工/薪酬失真/零与平均成本/缺压测/短融长投/平均摊销缓冲成本"] },
      { title: "治理最佳实践与挑战", items: ["高管与独立风控每月开会监控（非每季）", "LMIS 实现业务线细颗粒度归因", "高管薪酬必须挂钩流动性成本", "交易账簿须对衍生品与追保计提成本"] },
      { title: "四大 LTP 定价法", items: ["零成本法（仅用互换曲线，无流动性溢价）", "合并平均成本法（同利差，错配扭曲）", "分离平均成本法（存贷分别定固定利差）", "期限匹配边际成本法（最佳实践！）"] },
      { title: "实务测算与或有定价", items: ["子弹贷款 vs 摊还贷款（类似久期加权）", "加权平均寿命 WAL（早偿按揭组合）", "或有流动性费用 = (未动用/限额)*提款概率*缓冲成本"] }
    ],
    causalChain: [
      { step: "建立中央司库与 LMIS", detail: "废除分散融资中心消除内部套利，每月高频召开跨部门资金成本监测会。" },
      { step: "剔除利率成分提取期限流动性溢价", detail: "通过内部互换将固定借款转浮动，剥离出基于互换曲线（如 SOFR）之上的真实期限溢价。" },
      { step: "按现金流结构精准收费与计功", detail: "长期贷款付高溢价、摊还贷款按 WAL/久期加权、稳定定期存款获高贷记、交易台付追保费。" },
      { step: "挂钩薪酬与压力测试缓冲成本", detail: "按提款概率向表外未用额度精准收取流动性缓冲携带成本，矫正道德风险。" }
    ],
    sections: [
      {
        num: "80.1",
        titleZh: "集中司库 LTP 流程、最佳实践与实施挑战",
        titleEn: "LTP Governance, Best Practices & Implementation Challenges",
        summary: "2009 年监管调查 9 国 38 家银行发现七大危机前缺陷：分散融资依赖手工调整、LMIS 缺乏颗粒度、基于虚高利润发奖金、零/平均成本法严重低估长期非流动资产成本、未用压测确定缓冲规模、依赖隔夜短融支持长投、对所有资产摊销微薄缓冲费忽视表外或有风险。\n\n**最佳实践（见原书 Figure 80.1）**：建立**集中化资金中心（中央司库）**统一管理全部批发融资；中央司库向**放贷业务线**收取流动性融资成本、向**吸储业务线**给予流动性贡献贷记、向**交易业务线**收取衍生品与追保或有成本（售出有价证券则予贷记）。高管与独立风控及财务每月（**非每季！**）开会监控；LMIS 须细颗粒度归因；**薪酬激励必须计入流动性成本**。最大实施挑战包括：维持适当督导、惩罚长期非流动资产并合理奖励稳定存款、建设高质 LMIS、改造绩效薪酬体系。",
        keyPoints: [
          "必考频次：资金成本监督会议与 LMIS 高质量报告应为**每月（Monthly）**，而非每季度或每半年。",
          "交易账户衍生品与或有抵押品追缴**必须**纳入 LTP 流程定价，不可另行孤立管理。"
        ],
        figures: [
          {
            id: "fig_80_1",
            figNum: "Figure 80.1",
            titleZh: "集中化中央司库管理 LTP 流程架构图",
            captionZh: "原书图示：中央司库统管同业批发市场与流动性缓冲，对资产线收费、对负债线贷记、对交易台双向结算。",
            kind: "original"
          }
        ]
      },
      {
        num: "80.2",
        titleZh: "四大 LTP 定价法对比与或有流动性风险定价",
        titleEn: "LTP Approaches & Contingent Liquidity Risk Pricing",
        summary: "基准参考曲线历来为 LIBOR/Swap 曲线（未来转向 SOFR 等替代无风险曲线）。四大定价法演变见原书 **Figure 80.2-80.6**：\n1. **零成本法（Zero-Cost，图 80.2）**：仅用互换曲线，无任何流动性溢价（2005-2007 Q1 1 年期 LIBOR/Swap 利差仅 0.5 bps，2008 年飙升超 120 bps）。后果：严重堆积长期非流动资产、长期负债极度匮乏。\n2. **合并平均成本法（Pooled Average Cost，图 80.3）**：所有期限资产和负债一律在互换曲线上加减同一固定历史平均利差。弊端：低估长贷风险、激励不足难拉长存，且下调利差会同时诱使放贷增加、存款减少而恶化存贷比。\n3. **分离平均成本法（Separate Average Cost，图 80.4-80.5）**：资产与负债分别设定固定利差（如贷款 9 bps、存款 3 bps），可单独激励放贷而不影响存款侧；但因仍无视期限差异、基于滞后历史利率，依然扭曲业绩评估并助长期限错配。\n4. **期限匹配边际成本法（Matched-Maturity Marginal Cost，图 80.6，最佳实践！）**：以当前市场真实边际融资成本确定随期限递增的**期限流动性溢价（Term Liquidity Premium）**。固定利率债务可通过内部互换转为浮动以剥离流动性溢价。相比平均法，它对**长期资产收费更高、对短期资产收费更低**，彻底消除套利与错配扭曲。\n\n**实务计算**：子弹贷款直接套用对应期限溢价；分期摊还贷款按本金加权（类似久期）；早偿不确定按揭组合用**加权平均寿命（WAL）**确定收费期限。\n\n**或有流动性风险定价（图 80.8）**：LCR 所需流动性缓冲应由高流动优质资产组成并依赖长债（非隔夜资金）支撑，通过压力测试定规模。携带成本须精准分摊至引发风险的业务（例如未动用信贷额度按**提款概率**计费，而非对所有资产均摊）。",
        keyPoints: [
          "最佳实践 = **期限匹配边际资金成本法**（Matched-Maturity Marginal Cost of Funds）。",
          "子弹贷款 vs 摊还贷款：5 年等额还本摊还贷款的实际 LTP 费率近似于略低于 4 年的子弹贷款（而非满 5 年！）。",
          "或有信贷额度定价必考：金额费用 = 未动用余额 \\(\\times\\) 提款概率 \\(\\times\\) 缓冲融资成本（注：与原书公式 \\(\\frac{\\text{剩余}}{\\text{限额}} \\times P \\times c \\times \\text{限额}\\) 数学完全等价！）。"
        ],
        example: {
          title: "子弹/摊还贷款、WAL 与或有信贷额度收费（原书全套 Example）",
          given: "1. 图 80.7 当前期限溢价：1-5 年分别为 4, 8, 15, 24, 35 bps；平均法统一为 7 bps。\n2. WAL 例：每月新签 \\(\\$1\\text{B}\\) 15 年期按揭，早偿后预期 WAL=8 年，对应溢价 58 bps。\n3. 或有额度例：总限额 \\(\\$20\\text{M}\\)、已用 \\(\\$5\\text{M}\\)，剩余提款概率 70%，缓冲成本 15 bps。",
          solution: "1. **5 年 \\(\\$100\\text{k}\\) 子弹贷款**：边际法收 \\(35\\text{ bps} = \\$350\\)（平均法仅 \\(\\$70\\)）；**5 年 \\(\\$500\\text{k}\\) 每年等额还本 \\(\\$100\\text{k}\\) 摊还贷款**：\\(\\frac{1(4)+2(8)+3(15)+4(24)+5(35)}{1+2+3+4+5}=\\frac{336}{15}=22.4\\text{ bps}\\)（近似 4 年子弹贷款 24 bps）。\n2. **WAL 费用**：\\(0.0058 \\times \\$1\\text{B} = \\$5.8\\text{M}\\)。\n3. **或有信贷额度**：费率 \\(= (15/20) \\times 70\\% \\times 15\\text{ bps} = 7.88\\text{ bps}\\)；美元费用 \\(= 0.0007875 \\times \\$20\\text{M} = \\$15{,}750\\)。"
        },
        figures: [
          { id: "fig_80_2", figNum: "Figure 80.2", titleZh: "零成本法 LTP 示意图", captionZh: "原书图示：资产与负债曲线重合于互换曲线，无流动性溢价。", kind: "original" },
          { id: "fig_80_3", figNum: "Figure 80.3", titleZh: "合并平均成本法 LTP 示意图", captionZh: "原书图示：所有期限在互换曲线上平行加减相同平均利差。", kind: "original" },
          { id: "fig_80_4", figNum: "Figure 80.4", titleZh: "分离平均成本与收益法 LTP 示意图", captionZh: "原书图示：资产与负债各自采用独立的固定平均利差。", kind: "original" },
          { id: "fig_80_5", figNum: "Figure 80.5", titleZh: "分离平均法下 1-5 年存贷款收费/贷记明细", captionZh: "原书图示：无论 1 年还是 5 年，贷款一律收 $90、存款一律贷记 $30。", kind: "original" },
          { id: "fig_80_6", figNum: "Figure 80.6", titleZh: "期限匹配边际成本法 vs 平均成本法曲线对比", captionZh: "原书图示：长端边际法收费高于平均法，短端边际法低于平均法。", kind: "original" },
          { id: "fig_80_7", figNum: "Figure 80.7", titleZh: "危机前后边际成本法与平均成本法利差表", captionZh: "原书图示：Bank MMM（期限递增）与 Bank AVG（固定不变）危机前后利差飙升对比。", kind: "original" },
          { id: "fig_80_8", figNum: "Figure 80.8", titleZh: "应对意外资金流出的流动性缓冲架构图", captionZh: "原书图示：缓冲须抵御零售存款流失、批发断融、授信提用、衍生品追保与有担保融资收缩。", kind: "original" }
        ]
      }
    ],
    equations: [
      {
        name: "加权平均寿命（WAL）",
        latex: "\\text{WAL} = \\sum_{i=1}^{n} \\frac{p_i}{P} \\, t_i",
        meaning: "\\(p_i\\) 为第 \\(i\\) 期偿还本金，\\(P\\) 为贷款总本金，\\(t_i\\) 为还款时间（年）。"
      },
      {
        name: "或有流动性风险费率与美元成本",
        latex: "\\text{Charge Rate} = \\frac{\\text{未动用余额}}{\\text{总限额}} \\times P(\\text{提款}) \\times c_{\\text{cushion}}, \\qquad \\text{Dollar Cost} = \\text{未动用余额} \\times P(\\text{提款}) \\times c_{\\text{cushion}}",
        meaning: "将流动性缓冲的期限融资携带成本 \\(c_{\\text{cushion}}\\) 精准归因至表外承诺业务。"
      }
    ],
    misconceptions: [
      {
        myth: "只要在互换曲线上加固定利差（合并平均法），就能消除短期存款支撑长期贷款的期限错配激励。",
        reality: "固定利差令 5 年期贷款与 1 年期贷款承担相同流动性成本，反而变相补贴长期非流动资产、打击长期存款积极性。"
      },
      {
        myth: "计算 3 年期信贷额度的或有流动性风险成本时，应采用“平均资金成本”或“隔夜缓冲成本”。",
        reality: "必须使用匹配该承诺期限（如 3 年期）流动性溢价的**定期缓冲融资资产成本**（而非隔夜或历史平均成本）。"
      }
    ],
    terms: [
      { zh: "流动性转移定价", en: "Liquidity Transfer Pricing (LTP)", def: "由中央司库将流动性成本、收益与风险按期限匹配精确分配至银行各业务单元的内部定价机制。" },
      { zh: "期限流动性溢价", en: "Term Liquidity Premium", def: "边际资金成本曲线相对于基准互换曲线（如 SOFR）的期限递增利差。" },
      { zh: "加权平均寿命", en: "Weighted-Average Life (WAL)", def: "考虑提前还款行为后收回 1 美元贷款本金的加权平均年限。" },
      { zh: "或有流动性费用", en: "Contingent Liquidity Charge", def: "依据未动用额度比例、预期提款概率与缓冲融资成本向表外业务收取的流动性携带费。" }
    ]
  }
);
