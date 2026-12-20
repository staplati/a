window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 19 ====================
  {
    id: 19,
    part: 1,
    partName: "信用基础、治理与评级评分",
    titleZh: "R19 信用风险基础",
    titleEn: "Fundamentals of Credit Risk",
    los: [
      { id: "LO 19.a", textZh: "定义信用风险，并通过实例解释信用风险如何产生。", textEn: "Define credit risk and explain how it arises using examples." },
      { id: "LO 19.b", textZh: "解释资不抵债（Insolvency）、违约（Default）与破产（Bankruptcy）之间的区别。", textEn: "Explain the differences between insolvency, default, and bankruptcy." },
      { id: "LO 19.c", textZh: "识别并描述会产生信用风险的主要交易类型。", textEn: "Identify and describe transactions that generate credit risk." },
      { id: "LO 19.d", textZh: "描述面临信用风险敞口的各类主体，并解释其敞口产生的情形。", textEn: "Describe the entities that are exposed to credit risk and explain circumstances under which exposure occurs." },
      { id: "LO 19.e", textZh: "讨论管理或承担信用风险的动机。", textEn: "Discuss the motivations for managing or taking on credit risk." }
    ],
    bigIdea: "信用风险并非仅源自银行放贷，而是渗透于一切跨期履约契约之中：只要一方可能因无力偿还、不愿偿还或延迟偿还而违背财务义务，债权人就面临损失。本章奠定整本书的三大基石：厘清资不抵债、违约与破产的边界；梳理七大信用风险交易与三类敞口主体（金融机构、企业、个人）；明确企业主动管理信用风险的终极目标——生存（Survival）、盈利（Profitability）与股东回报（ROE）。",
    mindMapNodes: [
      { title: "定义与核心三要素", items: ["无力偿还 / 不愿偿还 / 延迟偿还", "信用风险金额 (Amount)", "违约概率 (PD)", "回收金额与时间 (Recovery & Timing)"] },
      { title: "三大易混概念", items: ["资不抵债 Insolvency：负债 > 资产", "违约 Default：未能履约", "破产 Bankruptcy：寻求法院法律保护", "Chapter 7 清算 vs Chapter 11 重组"] },
      { title: "七大信用交易类型", items: ["贷款、租赁、应收账款、预付款", "银行存款、或有求偿权", "衍生品（全球名义本金最大来源）", "美国公司债集中于本土金融机构"] },
      { title: "三大敞口主体与动机", items: ["金融机构：银行/资管/对冲基金/险企/养老金", "企业：应收/存款/衍生品/供应商融资/供应链", "个人：预付款/银行存款/资管投资", "动机：生存、盈利、优化股本回报率"] }
    ],
    causalChain: [
      { step: "跨期契约生成敞口", detail: "贷款、租赁、赊销、预付或衍生品合约在未来产生现金流或实物交割义务，期限越长通常风险越高。" },
      { step: "触发偿付障碍或争议", detail: "因经营失败、产品过时、宏观冲击（如新冠疫情）、合同纠纷或主权强制换汇（如 2002 年阿根廷比索化），债务人停止或延迟履约。" },
      { step: "演化为资不抵债/违约/破产", detail: "资产跌破负债形成资不抵债；未能按约付款构成违约；进一步向法院申请保护则进入清算或重组程序。" },
      { step: "主动管理守住生存与 ROE", detail: "信用风险源于管理层可控决策，需以充足权益缓冲吸收损失，平衡债务杠杆以兼顾生存、盈利与 ROE 最大化。" }
    ],
    sections: [
      {
        num: "19.1",
        titleZh: "信用风险定义、核心三概念与七大交易类型",
        titleEn: "Credit Risk Definition, Key Distinctions & Transaction Types",
        summary: "**信用风险（Credit Risk）**是指交易对手因以下三类原因之一未能履行财务义务，导致债权人蒙受损失的概率：（1）**无力偿还（Inability to repay）**，例如资本扩张失败、产品淘汰（如录像带、传真机）或遭遇未投保的宏观冲击（如新冠疫情期间停业的餐厅）；（2）**不愿偿还（Unwillingness to repay）**，例如因合同有效性争议拒付，或主权国家主动违约、强制将外币债转为本币债引发本币剧烈贬值（如 2002 年阿根廷的“比索化”pesification）；（3）**未按时偿还（Nontimeliness）**，即使最终足额付款，延迟仍造成利息或再投资收益损失。\n\n在评估信用风险时，债权人最关心**三大核心要素**：信用风险金额、交易对手违约概率，以及违约后的回收金额与回收时间。通常合同**期限越长**，信用风险越大。术语上，借款人（borrower）、债务人（obligor）、交易对手（counterparty）与债券发行人（bond issuer）通常可互换使用；贷款人（lender）、债权人（creditor）与受偿人（obligee）指提供信用的一方。\n\n**高频辨析：资不抵债 vs 违约 vs 破产**\n- **资不抵债（Insolvency）**：负债大于资产（即所有者权益为负）。资不抵债的企业未必已经违约或破产，只要现金流足以覆盖近期应付账款，仍可正常履约。\n- **违约（Default）**：未能履行合同义务（通常源自无力或不愿按期付款）。\n- **破产（Bankruptcy）**：通常已在违约的企业向法院寻求法律保护的法定程序，由法院与管理层、债权人及其他利益相关方协商。分为**解散/清算（美国 Chapter 7）**与**重组/重整（美国 Chapter 11）**两类。\n\n**七大信用风险交易类型**：在美国，企业债务是信用敞口的最大来源（集中于国内金融机构）；但在全球范围内，按名义本金衡量的最大来源是**衍生品**（2020 年 6 月估计约 600 万亿美元，主要为利率衍生品）。主要交易类型包括：1. **贷款（Lending）**；2. **租赁（Leases）**（出租人承担承租人欠租风险）；3. **应收账款（Receivables）**（赊销收款风险）；4. **预付款（Prepayment）**（已付款但对方破产未交货或未提供服务）；5. **银行存款（Deposits）**（储户无法及时取款的风险，大型企业通常对银行开展深入尽调）；6. **或有求偿权（Contingent claims）**（依赖于未来事件触发，如保单持有人面临保险公司拒赔/无力赔付风险，养老金参与者面临发起人资产不足风险）；7. **衍生品（Derivatives）**（即使期初无现金流，远期、互换、回购和期权等都在存续期内令双方相互暴露于对手信用风险）。",
        keyPoints: [
          "债权人评估信用风险的三大核心要素：信用风险金额（Amount）、违约概率（PD）、回收金额与时间（Recovery & Timing）。",
          "三大概念绝不等同：Insolvency 看资产负债表（负债 > 资产）；Default 看合同履约；Bankruptcy 看法院法律程序（Chapter 7 清算 / Chapter 11 重组）。",
          "全球名义本金最大的信用敞口来源是衍生品（约 600 万亿美元）；美国国内信用敞口最大的来源是企业债务。",
          "合同期限越长，不确定性越高，债权人承受的信用风险通常越大。"
        ],
        analogy: "可以把三概念类比成个人财务状况：房子贬值导致“资不抵债”（卖掉所有资产也不够还房贷）；只要你每月工资还能按时还月供，就没有“违约”；一旦失业断供，就构成“违约”；如果最后申请法院保护并协商分期或拍房抵债，才进入“破产”。",
        figures: [
          {
            id: "fig_19_1",
            figNum: "图 19.1",
            titleZh: "产生信用风险的七大主要交易类型及损失特征",
            captionZh: "汇总贷款、租赁、应收账款、预付款、存款、或有求偿权与衍生品各自的核心信用敞口与损失类型（如货币时间价值、资产回收/重置成本、摩擦成本等）。",
            kind: "original"
          }
        ]
      },
      {
        num: "19.2",
        titleZh: "面临信用风险的三大主体与主动管理动机",
        titleEn: "Entities Exposed to Credit Risk & Management Motivations",
        summary: "在美国，金融部门是信用敞口最大的板块（主要是存款机构和共同基金，其次是保险公司、养老金和财务公司）。\n\n**一、金融机构（Financial Institutions）**\n- **银行（Banks）**：通过个人和企业贷款、回购协议等抵押融资以及衍生品对冲暴露于信用风险。即使回购有足额抵押品，在剧烈波动市场中抵押品价值仍可能跌破欠款金额（例如 2020 年摩根大通衍生品应收信用敞口超 7000 亿美元）。\n- **资产管理公司（Asset Managers）**：代表客户投资，承担所投债券/股票等发行人的信用风险，依赖风控团队持续评估发行人信用资质。\n- **对冲基金（Hedge Funds）**：风险容忍度较高，不仅直接投资高收益私募债/另类资产，还可能将**违约视为投资机会**（通过做空困境企业股债或交易 CDS 间接获利）。但反向挤压同样致命：2021 年 Melvin Capital 做空 GameStop（股价从 10-15 美元飙升至 350 美元），巨亏后不得不接受其他基金救助以避免违约。\n- **保险公司（Insurance Companies）**：敞口来自三大业务线——**承保（Underwriting）**（收保费后投资并平衡股东收益与保单安全）；**投资与独立账户（Investments / Separate Accounts）**（客户独立账户资产与股东隔离，亏损虽不直接冲击股东收益，但会造成声誉损失并影响新业务）；**再保险（Reinsurance）**（将巨灾等风险转移给瑞士再保险、慕尼黑再保险等，理赔核验与支付之间常隔数月甚至数十年，资产负债表上的“应收再保险款 reinsurance recoverable”构成重大或有求偿权信用风险）。\n- **养老基金（Pension Funds）**：代表计划成员投资于含信用风险的证券，受日趋严格的监管护栏约束。\n\n**二、企业（Corporations）**\n企业的信用风险有五大主要来源：1. **应收账款**：缓释三大法定手段为**购买应收账款保险（Insurance）**、**保理出售应收账款（Factoring）**以及**在跨境交易中使用跟单信用证（Documentary Credit）**（注意：一般不用衍生品对冲应收账款）；2. **短期投资与银行存款**：通过分散存放于多家银行缓释；3. **衍生品**：交易所期货有保证金和清算所担保，风险较小；场外（OTC）远期与互换非标准化，产生双向信用风险；4. **供应商/厂商融资（Vendor Financing）**：旗下金融子公司赊销或租赁产品面临客户违约；5. **供应链（Supply Chain）**：依赖单一关键供应商或海运物流中断（如 2021 年苏伊士运河集装箱船搁浅导致数十亿美元损失）。\n\n**三、个人（Individuals）**\n个人主要通过**预付款**（装修款、预付房租）、**银行存款**（部分国家如美加有联邦存款保险缓释）及**资管投资**暴露于信用风险。\n\n**管理或承担信用风险的动机**：信用风险是企业管理层自身决策的产物，因此属于**可控风险敞口（Controllable risk exposure）**。成功企业维持充足的权益缓冲以吸收预期与部分非预期损失，围绕三大目标运作：**生存（Survival）**（避免巨亏与破产）、**盈利（Profitability）**（减少坏账损失以提升利润）、**股本回报率（Return on Equity, ROE）**（寻找最优债务与权益配比）。",
        keyPoints: [
          "回购协议（Repo）并非零信用风险：即使抵押品名义价值超过融资金额且对手为投资级，剧烈行情中抵押品仍可能贬值而无法足额覆盖欠款。",
          "企业缓释应收账款信用风险的三大经典手段：应收账款保险、保理（Factoring）、跟单信用证（Documentary Credit）；不包含衍生品。",
          "对冲基金的独特性：常将违约视作投资机会（做空困境证券或利用 CDS），而非单纯规避。",
          "保险公司独立账户（Separate Accounts）亏损不直接影响股东回报，但带来声誉风险；再保险应收款存在长达数十年的支付时滞风险。"
        ],
        figures: []
      }
    ],
    equations: [
      {
        name: "资不抵债（Insolvency）判定条件",
        latex: "\\text{Total Liabilities} > \\text{Total Assets} \\iff \\text{Equity} < 0",
        meaning: "企业净资产为负即处于资不抵债状态，但不必然触发违约或进入破产法律程序。"
      }
    ],
    misconceptions: [
      {
        myth: "一家公司负债超过资产（资不抵债），就等于已经违约或破产。",
        reality: "三者含义不同。只要现金流还能按约付息还本，资不抵债的公司仍未违约；只有向法院寻求法律保护（清算或重组）才是破产。"
      },
      {
        myth: "回购协议中只要抵押品面值大于借款额，且对手是投资级企业，银行就完全没有信用风险。",
        reality: "抵押品仅能缓释而非消除信用风险。一旦对手违约且市场暴跌，变现抵押品可能不足以全额覆盖欠款。"
      },
      {
        myth: "企业通常会通过衍生品来缓释日常贸易应收账款的信用风险。",
        reality: "企业缓释应收账款的三大主流手段是：购买信用保险、保理（出售应收款）与跨境跟单信用证，衍生品并非首选。"
      },
      {
        myth: "全球名义本金最大的信用风险来源是传统银行贷款。",
        reality: "在美国企业债务是最大信用敞口来源；但在全球范围内，按名义本金计最大来源是衍生品（2020 年中约 600 万亿美元）。"
      }
    ],
    terms: [
      { zh: "信用风险", en: "Credit Risk", def: "交易对手因无力、不愿或延迟履行财务义务而导致债权人损失的概率。" },
      { zh: "资不抵债", en: "Insolvency", def: "企业负债总额超过资产总额（所有者权益为负）的财务状态。" },
      { zh: "违约", en: "Default", def: "交易对手未能按期履行合同规定的财务义务（如偿还本金或利息）。" },
      { zh: "破产", en: "Bankruptcy", def: "通常在违约状态下向法院申请法律保护的程序，分为清算（Chapter 7）与重组（Chapter 11）。" },
      { zh: "或有求偿权", en: "Contingent Claim", def: "取决于特定未来事件是否发生才触发支付义务的求偿权，如保单赔付与养老金权益。" },
      { zh: "保理", en: "Factoring", def: "企业将未到期应收账款出售给第三方（保理商）以提前回笼资金并转移信用风险的做法。" },
      { zh: "跟单信用证", en: "Documentary Credit", def: "国际贸易中由银行提供的付款担保工具，保障卖方在满足单据条件后获得货款。" },
      { zh: "应收再保险款", en: "Reinsurance Recoverable", def: "保险公司预计可从再保险公司获得的赔付估计值，在资产负债表上构成长期或有信用风险敞口。" }
    ]
  },

  // ==================== READING 20 ====================
  {
    id: 20,
    part: 1,
    partName: "信用基础、治理与评级评分",
    titleZh: "R20 信用风险治理",
    titleEn: "Governance",
    los: [
      { id: "LO 20.a", textZh: "界定组织中的风险管理职责，并解释有效风险管理与控制的三道防线框架。", textEn: "Define risk management responsibilities in an organization and explain the three lines of defense framework for effective risk management and control." },
      { id: "LO 20.b", textZh: "解释导致风险承担的三大核心流程：授信发起、信用风险评估与授信审批。", textEn: "Explain the processes that lead to risk taking including credit origination, credit risk assessment, and credit approval processes." },
      { id: "LO 20.c", textZh: "讨论信用风险治理体系最佳实践的四大核心原则：准则（Guidelines）、技能（Skills）、限额（Limits）与监督（Oversight）。", textEn: "Discuss the following key principles underlying best practice for the governance system of credit risk: Guidelines, Skills, Limits, and Oversight." },
      { id: "LO 20.d", textZh: "描述信用敏感型交易最常见的三大参数。", textEn: "Describe the most common parameters of a credit-sensitive transaction." },
      { id: "LO 20.e", textZh: "描述信用委员会在组织中的角色。", textEn: "Describe the roles of the credit committee in an organization." }
    ],
    bigIdea: "优秀的风险治理不是阻挡业务的“刹车片”，而是帮助组织在可控边界内稳健增长的“护栏与导航”。本章以三道防线为骨架，梳理授信发起—评估—审批全流程，提炼四大最佳实践原则（准则、技能、限额、监督），并借助授权升级矩阵（Figure 20.1）与信用委员会章程，确保每一笔风险承担都权责明晰、独立制衡。",
    mindMapNodes: [
      { title: "三道防线与 CEO 职责", items: ["第一道：业务部门（拥有并管理风险）", "第二道：ERM / 合规 / 法务（监控与政策）", "第三道：内外部审计与审计委员会", "CEO 对建立治理准则负总责"] },
      { title: "风险承担三大流程", items: ["授信发起 (Origination)：追求规模与利差", "信用风险评估 (Assessment)：识别缓释风险", "授信审批 (Approval)：防止劣质资产积聚", "缺失治理将导致误判、失效与舞弊"] },
      { title: "四大治理核心原则", items: ["Guidelines：易懂、简洁、精确、易获取", "Skills：两步授权与顾问定位（无一票否决）", "Limits：绝对美元上限与分项限额", "Oversight：独立性、胜任力、贴近业务、开放"] },
      { title: "交易参数与信用委员会", items: ["参数：敞口金额、信用质量、期限 (Tenor)", "高风险/大额交由信用委员会决策", "明确章程、客观主席、投票机制、会议纪要", "委员会须兼具批准与拒绝的历史记录"] }
    ],
    causalChain: [
      { step: "制定清晰可执行的准则", detail: "CFO/CRO 发起并由董事会及风险委员会批准准则，涵盖流程、权限、新产品及违规后果，并留出非主观违规豁免。" },
      { step: "按交易三参数分层授权", detail: "先为每笔交易分配敞口金额、信用质量与期限参数，再据授权矩阵将低风险留给基层、高风险逐级上报至高管或委员会。" },
      { step: "独立监督与顾问式协作", detail: "风险管理部门不属利润中心、薪酬独立、直报 CRO；既坚持绝对限额底线，又以顾问角色协助业务合规促成交易。" },
      { step: "动态复审与异常纠偏", detail: "定期或在监管变更、并购、重大亏损及极端假设情景（如负油价、负利率）后更新准则，维持三道防线有效运转。" }
    ],
    sections: [
      {
        num: "20.1",
        titleZh: "三道防线与风险承担核心流程",
        titleEn: "Three Lines of Defense & Risk-Taking Processes",
        summary: "有效的风险管理与控制建立在**三道防线（Three Lines of Defense）**框架之上：\n1. **第一道防线**：业务拥有者（Business owners），负责在日常经营中直接拥有和管理风险。\n2. **第二道防线**：企业全面风险管理（ERM）、合规（Compliance）与法务（Legal）职能部门，负责制定政策流程并监控和监督第一道防线。\n3. **第三道防线**：内部与外部审计人员及审计委员会，提供独立的风险监测与评估。\n\n首席执行官（CEO）有责任确保组织建立了充分的治理准则，并借助团队落实执行。若缺乏充分治理，组织可能因个人判断失误、流程崩溃或内外部欺诈而蒙受重创。导致组织承担信用风险的三大核心流程依次为：（1）**授信发起（Credit origination）**——发起人天然受交易量和利润率驱动，可能偏向高风险交易；（2）**信用风险评估（Credit risk assessment）**；（3）**信用审批（Credit approval）**——后两者是控制发起端风险偏好的关键防线。",
        keyPoints: [
          "必考归属：第二道防线包括 ERM、合规（Compliance）与法务（Legal）；审计属于第三道防线；业务部门属于第一道防线。",
          "监督方向：第二道防线监督第一道防线，绝非相反。",
          "授信发起人的激励偏向提高成交量与利差，因此必须配套独立的风险评估与审批制衡。"
        ],
        figures: []
      },
      {
        num: "20.2",
        titleZh: "四大治理原则、交易三参数与信用委员会",
        titleEn: "Four Governance Principles, Transaction Parameters & Credit Committee",
        summary: "最佳信用风险治理依托四大原则：**准则（Guidelines）、技能（Skills）、限额（Limits）与监督（Oversight）**。\n\n**1. 准则（Guidelines）**：定义交易执行规则的政策文件，必须具备**四项特质**：**易懂（Understandable）**、**简洁（Concise）**、**精确（Precise）**、**易获取（Accessible）**（最佳实践是在内网提供 1-2 页摘要）。通常由 CFO 或 CRO 发起，**董事会（含其风险委员会）最终批准**；而 **CRO 办公室**负责起草、审批维护与更新。须定期或在监管变化、并购、重大亏损、极端假设事件（如 2020 年 4 月负油价、负利率）后重审。六大核心内容包括：目的、方法论、审批流与授权、新产品/新市场流程、重审更新机制及违规后果。对于非主观故意或外部不可控因素导致的超限（如**汇率波动引发限额突破**），最佳实践是在准则中设置**豁免条款（Carve-out）**，同时建立中央敞口数据库进行**交易前检查（Pretrade checks）**以拦截未授权交易。\n\n**2. 技能与授权（Skills & Delegation）**：由于 CRO 或董事会无法逐笔审批，需将权限下放给具备合适技能的资深风控人员。风控部门并非利润中心，**通常不拥有最终审批权或交易一票否决权（veto rights）**，而是扮演**顾问角色（Advisory role）**，可通过书面备忘录将异议升级至信用委员会。**授权两步法**：第一步，为每笔交易分配风险参数；第二步，基于参数授予审批权限。交易越复杂、风险越高，审批层级越高（见图 20.1 授权升级矩阵）。\n\n**3. 限额（Limits）**：又称授信额度（credit lines），指组织愿意承受的**绝对美元最大损失**（包含全行总限额及单一对手、行业、国家子限额）。限额设定既依赖量化评估，也结合管理层经验直觉以及监管、评级机构与股东期望。衍生品与长期大宗商品合约等动态敞口较难估算。\n\n**4. 监督（Oversight）**：有效监督要求四大特质——**独立性（Independence）**、**过硬资质（Strong qualifications）**、**贴近业务（Closeness to the business）**与**开放心态（Open mind）**。独立性要求风控部门不得隶属利润中心，薪酬须与业务盈利脱钩，且风控人员**直接向 CRO 汇报**（CRO 直报 CEO 并可直达董事会风险与审计委员会，而非让普通风控员工直报董事会）。参与客户会议时应基于绝对限额坚持清晰底线，避免受情绪或客户施压影响。\n\n**交易三大核心参数（LO 20.d）**：（1）**敞口金额（Amount of exposure）**；（2）**信用质量（Credit quality）**；（3）**敞口期限（Length of exposure / Tenor）**。\n\n**信用委员会（Credit Committee, LO 20.e）**：由资深高管组成，负责重大或高风险交易决策。须制定清晰章程、提前收到申报材料；成员须覆盖业务、风控、财税会计、合规、法务等关键职能且具决策权（仅有限授权）；设客观主持并引导投票的主席，及时记录分发会议纪要。一个有效运作的委员会**既要有批准记录，也要有拒绝记录**。",
        keyPoints: [
          "准则四特质：易懂、简洁、精确、易获取（内网 1-2 页摘要）；汇率波动等不可控超限应设豁免条款（Carve-out）。",
          "风险经理定位：顾问角色而非利润中心，通常无最终审批权或一票否决权，但可递交书面异议升级至信用委员会。",
          "汇报架构铁律：风险经理直报 CRO（确保独立性且具可行性），而非向业务主管或直接向董事会汇报。",
          "图 20.1 查表示例：R4 评级、敞口 1.1 亿美元交易，超出交易主管上限（75M）并落在交易委员会区间（100M-125M），且超过 75M 须获信用风险评估部门推荐。"
        ],
        analogy: "可将信用审批矩阵比作医院分级诊疗：普通感冒（低风险小额）由全科医生（交易主管）当场处理；复杂疑难病（中等风险或超 75M）先由专科会诊给出建议（信用风险评估部门），再由专家组（交易委员会）拍板；危重特例（极高敞口/低评级）则直接上交院务会（执行风险委员会）。",
        example: {
          title: "授权升级矩阵查表实战（原书 Figure 20.1）",
          given: "某笔交易的敞口金额为 \\(\\$110\\text{ M}\\)，交易对手内部评级为 R4。",
          solution: "对照图 20.1 中 R4 这一行：交易主管独立审批上限为 \\(\\$75\\text{ M}\\)；\\(\\$75\\text{ M}\\) 至 \\(\\$100\\text{ M}\\) 由交易主管审批但需信用风险评估部门推荐；\\(\\$100\\text{ M}\\) 至 \\(\\$125\\text{ M}\\) 由**交易委员会（Transaction committee）**审批；超过 \\(\\$125\\text{ M}\\) 升级至执行风险委员会。因此该 \\(\\$110\\text{ M}\\) 交易须由**交易委员会**批准，并附带**信用风险评估部门**的书面推荐意见。"
        },
        figures: [
          {
            id: "fig_20_1",
            figNum: "图 20.1",
            titleZh: "信用交易授权升级矩阵示例（Escalation of Delegation）",
            captionZh: "按交易对手内部评级（R1-R6）与美元敞口（百万美元）划分审批层级：交易主管、交易委员会与执行风险委员会，并标注需信用风险评估部门推荐的触发区间。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "信用敏感型交易三维评估框架",
        latex: "\\text{Transaction Risk Profile} = f(\\text{Exposure Amount},\\; \\text{Credit Quality},\\; \\text{Tenor})",
        meaning: "授信授权矩阵与审批层级升级的三大基础输入参数。"
      }
    ],
    misconceptions: [
      {
        myth: "为了绝对独立，普通风险经理应该直接向董事会汇报。",
        reality: "董事会负责宏观监督而非日常细节；风险经理直接向 CRO 汇报才既独立又可行，再由 CRO 向 CEO 及董事会风险/审计委员会汇报。"
      },
      {
        myth: "只要出现任何形式的信用限额突破（包括汇率波动导致），都必须视为发起人失误并立即问责。",
        reality: "非主观故意且超出控制范围的外部因素（如汇率波动）超限，应在准则中设立豁免条款（Carve-out），避免无效升级和误伤业务。"
      },
      {
        myth: "风险管理部门对所有不满意的交易都天然拥有最终一票否决权。",
        reality: "风险管理通常扮演顾问角色而非利润中心或最终审批者，虽一般无否决权，但可以通过书面备忘录将异议升级至信用委员会。"
      },
      {
        myth: "合规与法务属于第三道防线，内外部审计属于第二道防线。",
        reality: "恰恰相反：ERM、合规与法务属于第二道防线（监控与政策），内外部审计与审计委员会属于第三道防线（独立保证）。"
      }
    ],
    terms: [
      { zh: "三道防线", en: "Three Lines of Defense", def: "风险治理控制框架：第一道业务部门、第二道 ERM/合规/法务、第三道内外部审计。" },
      { zh: "豁免条款", en: "Carve-out", def: "在信用准则中为非故意、外部不可控因素（如汇率波动）引发的限额突破预留的容忍条款。" },
      { zh: "交易前检查", en: "Pretrade Check", def: "利用中央敞口数据库在交易达成前自动校验是否符合限额与授权准则的防误机制。" },
      { zh: "授权升级", en: "Escalation of Delegation", def: "依据交易敞口金额、信用质量与期限，将高风险交易逐级提交更高审批层级的机制。" },
      { zh: "期限", en: "Tenor", def: "交易存在潜在信用损失敞口的持续时间，即距离对手履约到期的长度。" },
      { zh: "信用委员会", en: "Credit Committee", def: "由高管与多职能专家组成的决策机构，负责审批高风险或重大信用敏感型交易。" }
    ]
  },

  // ==================== READING 21 ====================
  {
    id: 21,
    part: 1,
    partName: "信用基础、治理与评级评分",
    titleZh: "R21 信用风险管理",
    titleEn: "Credit Risk Management",
    los: [
      { id: "LO 21.a", textZh: "描述有效贷款或融资政策的关键要素。", textEn: "Describe key elements of an effective lending or financing policy." },
      { id: "LO 21.b", textZh: "解释设定敞口限额与集中度限额的重要性及挑战。", textEn: "Explain the importance and challenges of setting exposure and concentration limits." },
      { id: "LO 21.c", textZh: "描述银行授信额度的范围与分配流程，并解释降低信用风险的银行特定政策与举措。", textEn: "Describe the scope and allocation processes of a bank's credit facility and explain bank-specific policies and actions to reduce credit risk." },
      { id: "LO 21.d", textZh: "讨论信用资产分类过程中应考虑的因素。", textEn: "Discuss factors that should be considered during the credit asset classification process." },
      { id: "LO 21.e", textZh: "描述并解释贷款损失准备金（Provisions）与贷款损失准备（Reserves）。", textEn: "Describe and explain loan loss provisions and loan loss reserves." },
      { id: "LO 21.f", textZh: "识别并解释预期损失（EL）的构成要素，并区分预期损失与非预期损失（UL）。", textEn: "Identify and explain the components of expected loss and differentiate between expected loss and unexpected loss." },
      { id: "LO 21.g", textZh: "解释 IFRS 9 下估算预期损失的三阶段要求。", textEn: "Explain the requirements for estimating expected loss under IFRS 9." },
      { id: "LO 21.h", textZh: "描述损失资产的重组清收（Workout）程序，并比较保留损失资产与核销损失资产两种处置方式。", textEn: "Describe a workout procedure for loss assets and compare the following two approaches used to manage loss assets: retaining loss assets and writing off loss assets." },
      { id: "LO 21.i", textZh: "解释信用风险分析的构成要素。", textEn: "Explain the components of credit risk analysis." },
      { id: "LO 21.j", textZh: "解释信用风险管理能力的构成要素，并识别银行董事会应提出的关键问题。", textEn: "Explain the components of credit risk management capacity, and identify key questions that the board of directors of a bank should ask." }
    ],
    bigIdea: "信用风险关乎银行约 70% 的资产负债表，是银行倒闭的首要原因。本章从银行实务全生命周期出发，串联“贷前政策与限额—贷中五级分类—IFRS 9 三阶段拨备与 EL/UL 量化—贷后清收重组与英美处置模式—组合层分析与董事会治理能力评估”，形成完整的商业银行信用风险管理闭环。",
    mindMapNodes: [
      { title: "信贷政策与限额管控", items: ["三大类别：限险 / 资产分类 / 损失拨备", "集中度限额（通常 10%-25% 资本）", "关联方限额（挂钩一级资本）", "组合抽查：75% 金额 / 30% 笔数 / 50% 外币"] },
      { title: "五级分类与不良贷款", items: ["正常 Standard / 关注 Specially Mentioned", "次级 Substandard (>90 天)", "可疑 Doubtful (>180 天)", "损失 Loss (>1 年)"] },
      { title: "拨备、EL 与 IFRS 9", items: ["EL = PD * LGD * EAD（拨备覆盖）", "UL = 尾部风险（资本覆盖）", "Stage 1：正常，12 个月 EL，总额计息", "Stage 2/3：逾期/不良，全周期 EL，总/净额计息"] },
      { title: "清收处置与管理能力", items: ["四步 Workout：增信/咨询/第三方/非诉清算", "英国保留法（准备金显大）vs 美国核销法（显小）", "组合分析：品种/分群/担保/分类/账龄年份", "能力评估：流程、人员、信息流直达董事会"] }
    ],
    causalChain: [
      { step: "正式信贷政策与限额设防", detail: "书面明确授权、估值、定价、期限、财务预测匹配与集中度/关联方上限，计量敞口时不扣除抵押品并纳入或有信用。" },
      { step: "五级动态分类与逾期监测", detail: "结合还款账龄（90/180/365 天）、现金流与根本原因划分五级，将重组债务与逾期贷款纳入重点复审。" },
      { step: "前瞻性拨备与 IFRS 9 分阶", detail: "计提贷款损失准备（计入二级资本），区分正常（12 个月 EL）、逾期（全周期 EL/总额）与不良（全周期 EL/净额）。" },
      { step: "清收处置与董事会能力审视", detail: "按四步法灵活清收并采用保留或核销入账；持续评估流程、人员及信息流是否及时准确直达高管与董事会。" }
    ],
    sections: [
      {
        num: "21.1",
        titleZh: "有效信贷政策、集中度限额与五级资产分类",
        titleEn: "Lending Policies, Concentration Limits & Five-Tier Asset Classification",
        summary: "信用风险与银行约 **70%** 的资产负债表相关，一旦失控将外溢至流动性危机，是银行倒闭的首要元凶。监管对信贷政策的最低要求归为三大类：（1）限制或降低信用风险的政策；（2）按信用风险敞口与可回收性对资产分类的政策；（3）计提潜在损失准备金的政策。\n\n**集中度与关联方限额（LO 21.b）**：监管聚焦三大领域——单一客户、关联方融资、行业或地域过度集中。多国对单一客户设定 **10%-25% 资本**的上限。“单一客户”不仅指单个法人，还涵盖受共同控制的**关联集团（Connected group）**。计量敞口时须纳入承兑汇票、保函、信用证等或有信用，且**实务中计量风险敞口规模不应考虑抵押品**。关联方（母子公司、大股东、董事高管等）可能绕过政策给予优于市场的条件，通常按**一级资本（Tier 1 capital）**比例设限。\n\n**降险信贷政策与定期组合复审（LO 21.c）**：涵盖放贷授权、贷款类型与分布、独立评估流程与 LTV 上限、覆盖成本与损失的风险定价、匹配资金来源与抵押品寿命的最长期限、地域/行业监测、财务信息审计及**财务预测期须匹配贷款期限**、逾期催收与董事会报告、总贷款与资本/存款比例上限、质押证券保证金与重估、减值识别、**重组债务（Renegotiated debt）**处理（降息或减本金；仅展期不算重组，大量重组是严重风险信号）以及全部**书面化内部指引**。定期组合抽查须覆盖：**总贷款金额至少 75%**、**笔数至少 30%**、**境外贷款笔数至少 50%**、以及**全部期限超 1 年的贷款**；并强制覆盖单一客户超资本 5% 者、关联方及股东贷款、条款变更贷款、逾期超 30 天贷款以及次级/可疑/损失类贷款。同时还须审视同业存款与表外承诺。\n\n**五级信用资产分类（LO 21.d）**：\n1. **正常（Standard / Pass）**：无逾期疑虑；现金或等价物（如存单）全额质押者通常维持该级别。\n2. **关注（Specially mentioned / Watch）**：存在可能削弱偿债能力的潜在弱点。\n3. **次级（Substandard）**：存在明确信用缺陷，第一还款来源常已失效并转向抵押品等第二来源；**逾期超 90 天**通常归入此类。\n4. **可疑（Doubtful）**：损失预期更显著，但仍有部分回收希望；**逾期超 180 天**（除非抵押充足）归入此类。\n5. **损失（Loss）**：回收几乎不可能且不宜再延迟核销（并非概率绝对为零）；**逾期超 1 年**（除非抵押充足）归入此类。\n\n狭义“不良贷款（NPL）”通常指停付本息超 90 天者。分析不良贷款需关注账龄（Age）、根本原因（Reasons）、逐笔评估（Case-by-case）与分档拨备阈值。",
        keyPoints: [
          "计量单一客户敞口铁律：必须计入承兑汇票、保函、信用证等表外或有信用，且**不得**在计量敞口规模时扣除抵押品。",
          "组合定期复审四大比例数字必背：金额 >= 75%，笔数 >= 30%，境外笔数 >= 50%，期限 > 1 年全查；单一客户 > 资本 5% 全查。",
          "五级分类时间锚点：>90 天 = 次级（Substandard）；>180 天 = 可疑（Doubtful）；>1 年 = 损失（Loss）。",
          "重组债务界定：降低利率或减免本金才算重组（Renegotiated debt），单纯展期（Extension）不算。"
        ],
        figures: []
      },
      {
        num: "21.2",
        titleZh: "贷款拨备、EL/UL、IFRS 9 三阶段、清收与管理能力",
        titleEn: "Provisions, EL vs UL, IFRS 9, Workout & Capacity Review",
        summary: "**贷款损失拨备与准备金（LO 21.e）**：**贷款损失准备金/计提（Loan loss provisions）**是为抵御未来潜在损失而计提的资源；**贷款损失准备（Loan loss reserves）**是历年累计计提并在资产负债表上列示的总额。两者通常均计入**二级资本（Tier 2 capital）**。确定合适水平时需考量信贷质量政策、**历史损失经验**、贷款增速、信贷管理层素质、催收回收政策及宏观商业环境变化。\n\n**预期损失（EL）与非预期损失（UL）（LO 21.f）**：\n- **PD（违约概率）**：衡量“**贷给了谁（Who）**”，参考历史同类客户、CDS 恶化、外部评级与内部评分。\n- **LGD（违约损失率）**：衡量“**用了什么产品（What product）**”，指违约时的预期损失百分比。\n- **EAD（违约风险敞口）**：衡量“**放贷过了多久（How long）**”，指违约时的美元敞口金额。\n- **EL = PD * LGD * EAD** 衡量均值损失，而 **UL（非预期损失）** 是超出 EL 的尾部波动风险（如 99% 分位事件）。\n\n**IFRS 9 三阶段预期信用损失模型（LO 21.g）**：自 2018 年 1 月 1 日起取代 IAS 39 的“已发生损失模型”，转向三阶段前瞻性模型：\n- **第一阶段（Stage 1）**：正常履约资产（无逾期）——采用 **12 个月预期损失**，实际利息按**账面总额（Gross）**计算。\n- **第二阶段（Stage 2）**：出现任何程度逾期或信用显著恶化（但尚未不良）——采用**全生命周期预期损失（Lifetime EL）**，实际利息仍按**账面总额（Gross）**计算。\n- **第三阶段（Stage 3）**：不良资产（Nonperforming）——采用**全生命周期预期损失（Lifetime EL）**，实际利息改按**账面净额（Net carrying amount）**计算。\n\n**损失资产清收（Workout）与英美账务对比（LO 21.h）**：四步清收流程（顺序可灵活调整）：1. 补充资本、抵押品或担保以降低敞口；2. 协同借款人诊断经营（顾问式降本增效、变卖资产或重组）；3. 引入第三方合资或收购；4. 非诉清算（止赎、变现抵押品、追索担保）。资产负债表处置有两大流派：**英国保留法（Retention）**将损失资产留在账上准备金中以便继续催收，导致资产负债表上贷款损失准备相对**更大**；**美国核销法（Write-off）**立即核销并冲减准备金科目，导致准备金占贷款组合比例显得**较小**（这本身未必是坏信号）。\n\n**信用风险分析（LO 21.i）与管理能力评估（LO 21.j）**：组合层分析涵盖五大要素——主要贷款品种汇总、组合分布与客户分群（币种/期限/行业/客户类别）、有政府或其他机构担保贷款清单、按风险分类检视、按**发放年份（Vintage year）**分析不良贷款。管理能力审查三大支柱：（1）**放贷流程**（含近 6-12 个月评估与批准申请量对比、访谈中层经理）；（2）**人员配置**（人数、年龄、资历、职责及培训充分性）；（3）**信息流（Information flows）**（是否及时、可获取、高质量、具成本效益地流向高管、董事会及风险委员会）。董事会须持续追问贷款定价竞争力、利息收入分散化、模型（PD/LGD/EAD）历史准确性、压力测试频率及集中度披露充分性等问题。",
        keyPoints: [
          "EL 三要素速记：PD = Who（客户）；LGD = What product（产品/抵质押）；EAD = How long（存续时间与提款）。",
          "IFRS 9 三阶段表格速记：S1（12m / Gross）、S2（Lifetime / Gross）、S3（Lifetime / Net）。",
          "英美拨备比率陷阱：同样质量的组合，美国核销法会让账面准备金显得明显小于英国保留法，分析银行时不可仅凭比例偏小就亮红灯。",
          "管理能力评估关注近 6-12 个月“申请量 vs 批准量”，以及信息流能否及时准确直达董事会。"
        ],
        example: {
          title: "三类评级借款人的 EL 对比（原书 Figure 21.1）",
          given: "三笔贷款本金均为 \\(\\$1{,}000{,}000\\)：借款人 1（AAA）：PD=\\(0.09\\%\\), LGD=\\(30.0\\%\\), EAD=\\(\\$550{,}000\\)；借款人 2（B+）：PD=\\(3.78\\%\\), LGD=\\(45.0\\%\\), EAD=\\(\\$785{,}000\\)；借款人 3（D 违约）：PD=\\(100\\%\\), LGD=\\(100\\%\\), EAD=\\(\\$1{,}000{,}000\\)。",
          solution: "1. AAA 借款人：\\(\\text{EL}_1 = 0.0009 \\times 0.30 \\times 550{,}000 = \\$148.50\\)。\n2. B+ 借款人：\\(\\text{EL}_2 = 0.0378 \\times 0.45 \\times 785{,}000 = \\$13{,}352.85\\)。\n3. D 级已违约借款人：\\(\\text{EL}_3 = 1.00 \\times 1.00 \\times 1{,}000{,}000 = \\$1{,}000{,}000\\)。"
        },
        figures: [
          {
            id: "fig_21_1",
            figNum: "图 21.1",
            titleZh: "不同信用评级借款人的预期损失（EL）构成对比",
            captionZh: "展示 AAA、B+ 与已违约 D 级三笔等额 100 万美元贷款在 PD、LGD 与 EAD 组合作用下的预期损失量级差异。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "预期损失（Expected Loss）公式",
        latex: "\\text{EL} = \\text{PD} \\times \\text{LGD} \\times \\text{EAD}",
        meaning: "PD 刻画客户违约概率，LGD 刻画产品违约损失率，EAD 刻画违约时刻的风险敞口金额。"
      }
    ],
    misconceptions: [
      {
        myth: "贷款展期（Loan extension）就等同于重组债务（Renegotiated debt）。",
        reality: "在 R21 定义中，重组债务指通过下调利率或减免本金进行的债务重整，单纯的贷款展期不算重组债务。"
      },
      {
        myth: "计量单一客户信用敞口时，应当直接扣除抵押品市值。",
        reality: "实务中计量风险敞口规模不应扣减抵押品；但承兑汇票、保函、信用证等或有信用必须计入单一客户敞口。"
      },
      {
        myth: "IFRS 9 第二阶段（逾期但未不良）应按账面净额计算实际利息。",
        reality: "Stage 2 虽然改用全生命周期 EL 计提拨备，但实际利息仍按账面总额（Gross）计算；只有 Stage 3（不良）才改按净额（Net）计息。"
      },
      {
        myth: "银行账面贷款损失准备金占总贷款比例明显偏小，一定意味着该银行拨备不足。",
        reality: "可能只是会计处置差异：美国核销法立即冲减准备金使余额显得偏小，而英国保留法将损失资产保留在账上使准备金显得更大。"
      },
      {
        myth: "五级分类中的“损失类（Loss）”意味着回收概率严格等于 0%。",
        reality: "损失类并非表示绝对零回收，而是指违约确定性极高、继续推迟核销已无现实意义。"
      }
    ],
    terms: [
      { zh: "关联集团", en: "Connected Group", def: "彼此存在共同控制关系、在计量单一客户集中度限额时须合并计算敞口的客户集合。" },
      { zh: "重组债务", en: "Renegotiated Debt", def: "通过降低利率或减免本金进行重组的贷款，不含单纯展期；数量激增是信用恶化警讯。" },
      { zh: "贷款损失拨备", en: "Loan Loss Provisions", def: "当期为抵御潜在未来信用损失而计提的费用/准备资源。" },
      { zh: "贷款损失准备", en: "Loan Loss Reserves", def: "历年累计计提并在资产负债表上列示的损失准备总额，通常计入二级资本。" },
      { zh: "非预期损失", en: "Unexpected Loss (UL)", def: "超出预期损失均值之外的尾部波动损失，通常需由经济资本缓冲覆盖。" },
      { zh: "发放年份", en: "Vintage Year", def: "贷款最初发放的年度；按发放年份追踪不良贷款有助于揭示信贷标准随周期的松紧变化。" },
      { zh: "英国保留法", en: "Retention Approach", def: "将损失资产暂时保留在资产负债表准备金中以继续催收，使准备金账面显得相对较大的做法。" },
      { zh: "美国核销法", en: "Write-off Approach", def: "及时核销损失资产并从准备金中移除，使准备金占贷款余额比率相对较小的做法。" }
    ]
  },

  // ==================== READING 22 ====================
  {
    id: 22,
    part: 1,
    partName: "信用基础、治理与评级评分",
    titleZh: "R22 银行资本结构",
    titleEn: "Capital Structure in Banks",
    los: [
      { id: "LO 22.a", textZh: "结合银行的信用风险水平评估其经济资本。", textEn: "Evaluate a bank's economic capital relative to its level of credit risk." },
      { id: "LO 22.b", textZh: "识别并描述计算信用风险经济资本的关键因子：违约概率、风险敞口与损失率。", textEn: "Identify and describe important factors used to calculate economic capital for credit risk: probability of default, exposure, and loss rate." },
      { id: "LO 22.c", textZh: "定义并计算预期损失（EL）。", textEn: "Define and calculate expected loss (EL)." },
      { id: "LO 22.d", textZh: "定义并计算非预期损失（UL）。", textEn: "Define and calculate unexpected loss (UL)." },
      { id: "LO 22.e", textZh: "在二项分布假设下估计违约概率的方差。", textEn: "Estimate the variance of default probability assuming a binomial distribution." },
      { id: "LO 22.f", textZh: "在不同组合构成、资产特征与规模情景下计算信用资产组合的 UL 及各资产的风险贡献（RC / ULC）。", textEn: "Calculate UL for a credit asset portfolio and the UL contribution of each asset under various scenarios of portfolio composition, asset characteristics and size." },
      { id: "LO 22.g", textZh: "描述经济资本如何推导得出。", textEn: "Describe how economic capital is derived." },
      { id: "LO 22.h", textZh: "解释信用损失分布如何建模。", textEn: "Explain how the credit loss distribution is modeled." },
      { id: "LO 22.i", textZh: "描述量化信用风险面临的三大挑战。", textEn: "Describe challenges to quantifying credit risk." }
    ],
    bigIdea: "预期损失（EL）用信用准备金消化，非预期损失（UL）靠**经济资本（Economic Capital）**缓冲。本章采用“自下而上”的量化视角：先给出单笔资产在二项违约假设下的 EL 与 UL 公式，再拓展至组合层面的分散化效应与欧拉风险贡献分解（\\(\\text{RC}_1 + \\text{RC}_2 = \\text{UL}_P\\)），最后用资本乘数（CM）和偏态 Beta 分布刻画尾部经济资本，并点明三大建模局限。",
    mindMapNodes: [
      { title: "三大因子与单笔 EL", items: ["PD / EDF：违约概率", "EA / EAD：当前风险敞口金额", "LR / LGD = 1 - RR：损失率", "EL = EA * PD * LR（线性可加）"] },
      { title: "单笔 UL 与二项方差", items: ["UL_H = sqrt(var(V_H))", "违约方差：sigma_PD^2 = PD * (1 - PD)", "UL = EA * sqrt(PD*sigma_LR^2 + LR^2*sigma_PD^2)", "UL 同时捕捉违约与信用迁移风险"] },
      { title: "组合分散化与风险贡献", items: ["EL_P = sum(EL_i)（与相关性无关）", "UL_P <= sum(UL_i)（分散化红利）", "相关系数配对数：n*(n-1)/2", "风险贡献 RC_i 加总恒等于 UL_P"] },
      { title: "经济资本与 Beta 分布", items: ["EC_P = UL_P * CM（常见 99.97%）", "信用损失高度偏态，常用 Beta 分布", "尾部拟合结合 Beta + 蒙特卡洛模拟", "三大挑战：非流动、1年期限、风险隔离"] }
    ],
    causalChain: [
      { step: "确定单笔资产三因子与方差", detail: "取实际已动用敞口 EA（而非授信总额度），估计 PD、LR（1-RR）及各自波动率，计算单笔 EL 与 UL。" },
      { step: "相关性聚合形成组合 UL", detail: "组合 EL 直接加总且不受相关性影响；组合 UL 借助相关性矩阵大幅低于单笔 UL 之和，凸显分散化效应。" },
      { step: "偏导分解不可分散风险贡献", detail: "用 RC_i 衡量资产 i 对组合 UL 的边际贡献（不可分散风险）；相关性越高，集中度风险越大。" },
      { step: "乘数放大得出经济资本缓冲", detail: "结合 Beta 分布与蒙特卡洛拟合极端左偏尾部，取置信区间（如 99.97%）与 EL 之差作为 UL_P * CM 经济资本。" }
    ],
    sections: [
      {
        num: "22.1",
        titleZh: "预期损失、非预期损失与组合风险贡献分解",
        titleEn: "EL, UL, Portfolio Diversification & Risk Contribution",
        summary: "衡量信用风险经济资本的三大基础因子是：**违约概率（PD / EDF）**、**敞口金额（EA / EAD）**与**损失率（LR / LGD = 1 - RR）**。其中 PD 衡量违约可能性，LR 衡量违约严重程度，二者缺一不可（短暂技术性违约若零损失影响远小于永久高损违约）。**预期损失（EL = EA * PD * LR）**刻画风险资产价值的均值劣化，可通过历史评级统计或 Merton 期权视角估计。除直接违约外，**信用迁移（Credit migration）**（即信用资质恶化但尚未违约）同样会导致资产价值波动。\n\n**非预期损失（UL）**刻画资产价值围绕均值的波动性（标准差）。在两状态（违约/不违约）二项分布假设下，违约概率方差为 \\(\\sigma_{\\text{PD}}^2 = \\text{PD}(1-\\text{PD})\\)。由此推导出单笔资产 UL 公式为 \\(\\text{UL} = \\text{EA} \\times \\sqrt{\\text{PD}\\,\\sigma_{\\text{LR}}^2 + \\text{LR}^2\\,\\sigma_{\\text{PD}}^2}\\)。根号内各项均不超过 1，故 UL 是敞口金额 EA 的一部分；当违约与回收都完全确定（方差皆为 0）时，UL 为 0。\n\n**组合层面的核心区别**：组合预期损失 \\(\\text{EL}_P\\) 等于各资产 EL 之和，**完全不受相关性影响**。然而组合非预期损失 \\(\\text{UL}_P\\) 因存在交叉协方差项，在相关性小于 1 时**显著小于各资产 UL 之和**（仅当所有 \\(\\rho_{ij} = 1\\) 时才相等）。在 \\(n\\) 个资产的组合中，共需估计 \\(n(n-1)/2\\) 对相关性（例如 20 笔资产需 190 对，100 笔资产需 **4,950 对**），这是实务中极难精准实施的两大痛点之一（另一痛点是跨不相关主体难以测度违约相关性）。\n\n通过将 \\(\\text{UL}_P\\) 对 \\(\\text{UL}_i\\) 求偏导，得到每笔资产在组合中的**风险贡献（RC，又称 ULC）**，它隔离出了组合中无法被分散化的系统性风险残余，且满足完备分解性质：\\(\\sum \\text{RC}_i = \\text{UL}_P\\)。",
        keyPoints: [
          "必考细节：计算 EA 时取**当前已动用余额（outstanding）**，而不是授信承诺总额（total commitment）！",
          "相关性升高只推高组合 UL_P，绝不改变组合 EL_P。",
          "配对计算公式：n(n-1)/2。20 资产 = 190 对；100 资产 = 4,950 对。",
          "资产在孤立状态下承担可分散（特质）与不可分散（市场）风险；入组后 RC_i 仅反映不可分散风险，且 RC_1 + RC_2 = UL_P。"
        ],
        example: {
          title: "两资产组合 EL、UL 与风险贡献 RC 完整演练（原书 Figure 22.1）",
          given: "Bigger Bank 持有资产 A 与资产 B：资产 A 的 \\(\\text{EA}=\\$8{,}250{,}000,\\; \\text{PD}=0.50\\%,\\; \\text{LR}=50.00\\%,\\; \\sigma_{\\text{PD}}=7.05\\%,\\; \\sigma_{\\text{LR}}=25.00\\%\\)；资产 B 的 \\(\\text{EA}=\\$1{,}800{,}000,\\; \\text{PD}=1.00\\%,\\; \\text{LR}=40.00\\%,\\; \\sigma_{\\text{PD}}=10\\%,\\; \\sigma_{\\text{LR}}=30.00\\%\\)。先假定相关性 \\(\\rho = 0.3\\)，再对比 \\(\\rho = 0.1\\)。",
          solution: "1. **单笔 EL**：\\(\\text{EL}_A = 8{,}250{,}000 \\times 0.005 \\times 0.50 = \\$20{,}625\\)；\\(\\text{EL}_B = 1{,}800{,}000 \\times 0.01 \\times 0.40 = \\$7{,}200\\)；组合 \\(\\text{EL}_P = \\$27{,}825\\)。\n2. **单笔 UL**：\\(\\text{UL}_A = 8{,}250{,}000 \\times \\sqrt{0.005 \\times 0.25^2 + 0.5^2 \\times 0.0705^2} = \\$325{,}333\\)；\\(\\text{UL}_B = 1{,}800{,}000 \\times \\sqrt{0.01 \\times 0.3^2 + 0.4^2 \\times 0.1^2} = \\$90{,}000\\)。\n3. **组合 UL（\\(\\rho = 0.3\\)）**：\\(\\text{UL}_P = \\sqrt{325{,}333^2 + 90{,}000^2 + 2(0.3)(325{,}333)(90{,}000)} = \\$362{,}642\\)（远低于两者之和 \\(\\$415{,}333\\)）。\n4. **风险贡献**：\\(\\text{RC}_A = 325{,}333 \\times \\frac{325{,}333 + 0.3 \\times 90{,}000}{362{,}642} = \\$316{,}084\\)；\\(\\text{RC}_B = 90{,}000 \\times \\frac{90{,}000 + 0.3 \\times 325{,}333}{362{,}642} = \\$46{,}558\\)，验证之和 \\(= \\$362{,}642\\)。\n5. **当相关性降至 \\(\\rho = 0.1\\)**：\\(\\text{EL}_P\\) 仍为 \\(\\$27{,}825\\)，\\(\\text{UL}_P\\) 降至 \\(\\$346{,}118\\)。"
        },
        figures: [
          {
            id: "fig_22_1",
            figNum: "图 22.1",
            titleZh: "Bigger Bank 双资产信贷组合特征参数表",
            captionZh: "汇总资产 A 与资产 B 的风险敞口（EA）、违约概率（PD）、损失率（LR）及其标准差，用于演示组合 EL、UL 与 RC 计算。",
            kind: "original"
          }
        ]
      },
      {
        num: "22.2",
        titleZh: "经济资本推导、Beta 分布建模与三大局限",
        titleEn: "Economic Capital, Beta Distribution & Quantification Challenges",
        summary: "因为非预期损失（UL）往往远超预期损失（EL），银行用**信用准备金覆盖 EL**，用**经济资本（Economic Capital）覆盖 UL**，以确保在极端冲击下保持偿付能力并继续经营。\n\n经济资本等于给定高置信水平（如 **99.97%**）下的极端不利损失与预期损失之间的距离，通常表达为组合 UL 的倍数，即乘以**资本乘数（Capital Multiplier, CM）**：\\(\\text{Economic Capital}_P = \\text{UL}_P \\times \\text{CM}\\)。\n\n**信用损失分布建模（LO 22.h）**：信用资产收益上限被锁定在按约收回本息，而极小概率违约可能带来惨重损失，因此信用损失分布**并非正态分布，而是高度偏态（highly skewed）**。实务中常采用 **Beta 分布**：其取值范围天然位于 \\([0, 1]\\)（对应 \\(0\\%\\) 至 \\(100\\%\\) 损失率），通过形状参数 \\(\\alpha\\) 与 \\(\\beta\\) 灵活刻画对称或偏态形态（参数相等时对称）。为精准刻画极难拟合的尾部风险，实务常将 **Beta 分布与蒙特卡洛模拟（Monte Carlo simulation）**结合使用。\n\n**自下而上量化框架的三大挑战（LO 22.i）**：\n1. **假设信贷资产缺乏流动性**：按边际风险贡献衡量，忽略了流动市场中各风险因子间的动态联动。\n2. **仅采用一年期评估窗口（one-year horizon）**：未能完整反映跨多年期借款人信用质量迁移与违约动态。\n3. **风险类别相互割裂**：市场风险、操作风险与信用风险由不同部门独立计量与管理，缺乏整体联合测度。",
        keyPoints: [
          "铁律对应：EL 对应信用准备金（Credit Reserves）；UL 对应经济资本（Economic Capital）。",
          "Beta 分布两大优势：定义域天然在 [0, 1]（0%-100% 损失）且形状灵活；尾部拟合需联合蒙特卡洛模拟。",
          "三大局限关键词：非流动假设、一年期窗口（one-year horizon）、跨风险类别隔离管理。"
        ],
        analogy: "可以把银行风险缓冲比作两笔钱：日常零钱包里的“常规预算”（信用准备金）用于支付几乎必然发生的平均损失（EL）；而保险箱里的“救命应急基金”（经济资本）则用来抵御几年一遇的极端暴风雨（UL）。",
        figures: []
      }
    ],
    equations: [
      {
        name: "单笔资产预期损失（EL）",
        latex: "\\text{EL} = \\text{EA} \\times \\text{PD} \\times \\text{LR}, \\qquad \\text{LR} = 1 - \\text{RR}",
        meaning: "EA 为当前已动用风险敞口，PD 为违约概率，LR 为违约损失率，RR 为回收率。"
      },
      {
        name: "二项分布违约方差与单笔非预期损失（UL）",
        latex: "\\sigma_{\\text{PD}}^2 = \\text{PD}(1 - \\text{PD}), \\qquad \\text{UL} = \\text{EA} \\times \\sqrt{\\text{PD}\\,\\sigma_{\\text{LR}}^2 + \\text{LR}^2\\,\\sigma_{\\text{PD}}^2}",
        meaning: "UL 衡量损失的标准差波动，在 PD=0 或方差全为 0 时等于 0。"
      },
      {
        name: "组合 EL 与组合 UL",
        latex: "\\text{EL}_P = \\sum_i \\text{EL}_i, \\qquad \\text{UL}_P = \\sqrt{\\sum_i \\sum_j \\rho_{ij}\\,\\text{UL}_i\\,\\text{UL}_j}",
        meaning: "当两两相关系数小于 1 时，组合 UL 严格小于单笔 UL 之和，体现分散化收益。"
      },
      {
        name: "风险贡献（RC / ULC）一般式与双资产式",
        latex: "\\text{RC}_i = \\text{UL}_i \\frac{\\partial \\text{UL}_P}{\\partial \\text{UL}_i} = \\frac{\\text{UL}_i \\sum_j \\text{UL}_j \\rho_{ij}}{\\text{UL}_P}, \\qquad \\text{RC}_1 = \\text{UL}_1 \\frac{\\text{UL}_1 + \\rho_{1,2}\\text{UL}_2}{\\text{UL}_P}",
        meaning: "隔离各资产对组合的不可分散风险贡献，满足所有 RC 之和等于组合 UL_P。"
      },
      {
        name: "组合经济资本公式",
        latex: "\\text{Economic Capital}_P = \\text{UL}_P \\times \\text{CM}",
        meaning: "CM 为由损失分布与目标置信度（如 99.97%）决定的资本乘数。"
      }
    ],
    misconceptions: [
      {
        myth: "计算贷款预期损失（EL）时，敞口 EA 应使用银行授信承诺总额度（Total Commitment）。",
        reality: "若题干同时给出授信总额与当前已提取余额，EA 应取当前已动用风险敞口（例如承诺 2000 万、已借 1800 万时取 1800 万）。"
      },
      {
        myth: "违约损失率 LR 升高会推高 UL，但资产间相关性升高会同时推高 EL_P 和 UL_P。",
        reality: "相关性仅影响组合非预期损失 UL_P，对组合预期损失 EL_P 没有任何影响。"
      },
      {
        myth: "非预期损失（UL）永远严格大于预期损失（EL）。",
        reality: "通常情形下 UL 大于 EL，但在 PD = 0 等极端情况下两者均等于 0（或者违约/回收完全确定时 UL = 0 而 EL > 0）。"
      },
      {
        myth: "信用损失分布近似对称正态分布，因此无需特殊分布建模。",
        reality: "信用收益封顶而尾部损失巨大，呈现高度偏态特征；实务中常用定义域为 [0,1] 的 Beta 分布并结合蒙特卡洛模拟。"
      }
    ],
    terms: [
      { zh: "经济资本", en: "Economic Capital", def: "银行用于吸收极端非预期损失（UL）以维持偿付能力的超额缓冲资本。" },
      { zh: "损失率", en: "Loss Rate (LR / LGD)", def: "违约发生时的预期损失百分比，恒等于 1 减去回收率（RR）。" },
      { zh: "信用迁移", en: "Credit Migration", def: "借款人信用资质发生恶化或改善（评级变动）但尚未触发违约的现象。" },
      { zh: "风险贡献", en: "Risk Contribution (RC / ULC)", def: "单笔资产对组合非预期损失 UL_P 的边际贡献，反映其不可分散的系统性风险。" },
      { zh: "资本乘数", en: "Capital Multiplier (CM)", def: "连接组合非预期损失（UL_P）与目标高置信水平（如 99.97%）经济资本的倍数。" },
      { zh: "Beta 分布", en: "Beta Distribution", def: "定义域位于 [0,1] 之间的灵活连续分布，常用于刻画高度偏态的信用损失率分布。" }
    ]
  },

  // ==================== READING 23 ====================
  {
    id: 23,
    part: 1,
    partName: "信用基础、治理与评级评分",
    titleZh: "R23 信用风险建模与评估导论",
    titleEn: "Introduction to Credit Risk Modeling and Assessment",
    los: [
      { id: "LO 23.a", textZh: "解释用于评估银行财务状况的 CAMEL 体系（资本充足性、资产质量、管理、盈利与流动性）。", textEn: "Explain the capital adequacy, asset quality, management, earnings, and liquidity (CAMEL) system used for evaluating the financial condition of a bank." },
      { id: "LO 23.b", textZh: "描述信用风险量化指标与因子，包括 PD、LGD、EAD、EL 及时间窗口。", textEn: "Describe quantitative measurements and factors of credit risk, including probability of default, loss given default, exposure at default, expected loss, and time horizon." },
      { id: "LO 23.c", textZh: "估算金融机构的风险加权资产（RWA）与资本充足率（CAR）。", textEn: "Estimate risk-weighted assets and capital adequacy ratio of a financial institution." },
      { id: "LO 23.d", textZh: "描述预测违约的三大主要方法：判断法、实证模型与金融模型。", textEn: "Describe the judgmental approaches, empirical models, and financial models to predict default." },
      { id: "LO 23.e", textZh: "应用 Merton 模型计算违约概率与违约距离，并描述其局限性。", textEn: "Apply the Merton model to calculate default probability and the distance to default and describe the limitations of using the Merton model." },
      { id: "LO 23.f", textZh: "对比不同的信用风险建模方法，包括 Merton、CreditRisk+、CreditMetrics 与 Moody's-KMV 模型。", textEn: "Compare and contrast different approaches to credit risk modeling, such as those related to the Merton model, Credit Risk Plus (CreditRisk+), CreditMetrics, and the Moody's-KMV model." },
      { id: "LO 23.g", textZh: "应用风险调整后资本回报率（RAROC）衡量单笔贷款的盈利表现。", textEn: "Apply risk-adjusted return on capital (RAROC) to measure the performance of a loan." }
    ],
    bigIdea: "本章是信用风险量化模型的全景导航图：先以 CAMEL 体系和巴塞尔资本充足率（标准法 vs IRB 渐近单风险因子模型）建立监管视角，再系统对比违约预测三大家族（判断法、实证模型、金融模型）及四大经典机构模型（Merton、Moody's-KMV、CreditMetrics、CreditRisk+），最终以 RAROC 打通风险与定价决策。",
    mindMapNodes: [
      { title: "CAMEL 与监管资本", items: ["C 资本、A 资产质量（逾期）、M 管理", "E 盈利、L 流动性", "CAR = 资本 / RWA >= 8% (B2) / 10.5% (B3)", "IRB：资产相关性 R 与期限调整 beta"] },
      { title: "违约预测三大家族", items: ["判断法（专家/5C）：个人+企业，主观难验证", "实证模型（数据/ML）：个人+企业，滞后依赖历史", "金融模型（市场）：仅企业！", "结构模型（内生违约）vs 简约模型（外生泊松）"] },
      { title: "四大经典信用模型", items: ["Merton：看涨期权，正态，仅短期债务", "Moody's-KMV：历史经验分布，ST + 0.5*LT", "CreditMetrics：盯市法、评级转移矩阵、同业对比", "CreditRisk+：泊松分布、不看评级/资本结构"] },
      { title: "RAROC 绩效衡量", items: ["分子：loan value*(s+f-l-c)*(1-x)", "分母法 1：利率冲击下 Delta L（久期）", "分母法 2：alpha * LGD * EAD", "决策：RAROC > 银行资金成本则盈利"] }
    ],
    causalChain: [
      { step: "CAMEL 与 CAR 确立稳健基线", detail: "从五大维度体检银行健康，用标准化法或 IRB 渐近风险因子模型计算 RWA 并满足巴塞尔 III 10.5% CAR 下限。" },
      { step: "按数据可得性选定 PD 模型", detail: "唯一无先例项目适用 5C 判断法；数据丰富的零售/企业适用实证或机器学习模型；上市公司适用基于市场数据的金融模型。" },
      { step: "结构/转移/泊松建模度量风险", detail: "Merton 与 KMV 从资产-负债期权推导违约距离；CreditMetrics 用转移矩阵刻画盯市变动；CreditRisk+ 仅聚焦违约事件。" },
      { step: "RAROC 驱动信贷风险定价", detail: "将税后净利差收益除以利率久期或非预期损失对应的风险资本，筛选高于资本成本的优质贷款。" }
    ],
    sections: [
      {
        num: "23.1",
        titleZh: "CAMEL 评级、EL 因子与巴塞尔 CAR/IRB 框架",
        titleEn: "CAMEL System, Risk Factors & Basel CAR/IRB",
        summary: "**CAMEL 体系（LO 23.a）**用于全面评估银行财务状况：**C（Capital adequacy）资本充足性**（历史与当前法定最低资本）；**A（Asset quality）资产质量**（关注贷款是否正常履约或出现逾期违约，兼顾利率与流动性关联）；**M（Management）管理**（风控架构、战略、内控）；**E（Earnings）盈利**（核心盈利稳定性、净息差、ROA 及压力情景盈利韧性）；**L（Liquidity）流动性**（短期流动性危及生存的可能性及利率影响）。\n\n**信用风险核心指标（LO 23.b）**：通常以 1 年为观察窗口，违约一般界定为**逾期 90 天及以上**；\\(\\text{EL} = \\text{PD} \\times \\text{EAD} \\times \\text{LGD}\\)，其中 \\(\\text{RR} = 100\\% - \\text{LGD}\\)\\%。\n\n**资本充足率（CAR, LO 23.c）**：\\(\\text{CAR} = \\text{Capital} / \\text{RWA} \\ge \\alpha\\)，其中资本含一级与二级资本，监管下限 \\(\\alpha\\) 从巴塞尔 II 的 **8%** 提升至巴塞尔 III 的 **10.5%**（巴塞尔 III 还新增了流动性、杠杆率、衍生品/证券化对手风险及压力测试与模型验证要求）。计算 RWA 有两种方法：\n1. **标准化法（Standardized approach）**：采用监管预设的外部风险权重，简单但权重偏高、资本成本较贵。\n2. **内部评级法（IRB approach）**：利用银行自有历史数据估算 PD、LGD 与 EAD，并通过**渐近单风险因子（ASFR）模型**假设组合高度分散以消除全部特质风险（仅剩系统性风险）。单笔公司贷款 \\(\\text{RWA} = K \\times 12.5 \\times \\text{EAD}\\)。\n\n**两个关键参数特征（高频考题！）**：\n- **资产相关性 \\(R\\)**（由巴塞尔委员会设定）：**PD 越高，\\(R\\) 越低**（高 PD 企业更多受特质风险驱动）；**企业规模越大，\\(R\\) 越高**（大企业更受宏观经济左右）。\n- **期限调整因子 \\(\\beta = [0.11852 - 0.05478 \\ln(\\text{PD})]^2\\)**：反映（1）**期限越长资本要求越高**（长期更易发生评级下调）；（2）**低 PD 借款人的期限调整大于高 PD 借款人**（高 PD 违约率本已高企，低 PD 下调空间更大）。",
        keyPoints: [
          "CAMEL 中专注“逾期/不良贷款”的是 Asset quality（资产质量）。",
          "IRB ASFR 模型三大必考结论：无特质风险；PD 升 -> R 降、规模升 -> R 升；期限越长资本越高、低 PD 的期限调整更大。",
          "CAR 下限：Basel II = 8%，Basel III = 10.5%。"
        ],
        figures: []
      },
      {
        num: "23.2",
        titleZh: "违约预测三大家族、四大经典模型与 RAROC",
        titleEn: "Default Prediction Approaches, Key Models & RAROC",
        summary: "**一、违约预测三大方法（LO 23.d）**\n- **判断法/专家法（Judgmental / Expert System）**：依赖专家定性评估，经典框架为 **5C 分析**——品格（Character）、偿债能力（Capacity）、自有资本（Capital）、抵押品（Collateral）、经营环境（Conditions）。适用**个人与企业**，在缺乏历史数据的独特项目（如项目融资）极具价值；但缺乏透明性与一致性，难验证且更新慢。\n- **实证模型（Empirical Models）**：数据驱动，利用历史违约/正常样本挖掘非线性规律，可结合机器学习（ML）引入公司治理、社交网络与实时市场信息。适用**个人与企业**，透明一致、可实证检验、可按行业微调；缺点是过度依赖历史数据（高波动期易失真），且财报仅按季更新。\n- **金融模型/市场模型（Financial / Market Models）**：依托规范金融理论与市场价格数据，因此**仅适用于企业借款人（尤其是上市公司）**。下分两类：**结构模型（Structural）**视违约为由企业内部资本结构决定的内生过程（如 Merton）；**简约模型（Reduced-form）**视违约为随机外生跳变（如泊松过程），依托债券与信用衍生品市场数据。\n\n**二、Merton 模型（LO 23.e）**：将股东视为**企业资产的看涨期权买方**，债权人为卖方，到期日偿还债务面值 \\(L\\) 即为行权价。到期股东收益为 \\(\\max(A_T - L, 0)\\)，从而用 BSM 方程联立求解不可直接观测的当前资产价值 \\(A\\) 与资产波动率 \\(\\sigma_A\\)。**风险中性违约概率**为 \\(N(-d_2)\\)；将无风险利率 \\(r\\) 替换为资产预期回报率 \\(\\mu\\)，即得**真实世界违约概率（Real-world PD）**与**违约距离（DD）**。局限性之一是仅考虑企业的**短期债务**作为违约点。\n\n**三、四大经典模型对比（LO 23.f）**\n1. **Merton 模型**：期权定价、标准正态分布、违约点仅含**短期债务**。\n2. **Moody's-KMV（EDF）模型**：在 Merton 基础上作**两大关键改进**——第一，改用**历史经验数据**构建违约频率分布而非标准正态；第二，违约点定义为**全部短期债务 + 一半长期债务**。\n3. **CreditMetrics 模型**：**盯市（Mark-to-market）**与**同业对比（Peer set）**模型，基于借款人评级、**评级转移矩阵**、历史回收率与利差计算债/贷价值分布；可涵盖各类金融产品，评估分三步（报告概况、评级变动波动、组合相关性）。争议点在于假设评级同质及回收率假设固定利率。\n4. **CreditRisk+ 模型**（瑞士信贷 1997）：**不考虑资本结构、不使用信用评级**，只聚焦破产或坏账等负向冲击，假定违约事件独立且罕见，服从**泊松分布（均值 = 方差）**，所需数据极少。\n\n**四、RAROC（LO 23.g）**：\\(\\text{RAROC} = \\text{贷款净收益} / \\text{风险资本}\\)。若 RAROC 高于银行自身资金/资本成本，则贷款盈利。分子计入利差 \\(s\\)、手续费 \\(f\\)、预期损失 \\(l\\)、运营成本 \\(c\\) 与税率 \\(x\\)。分母“风险资本（capital at risk）”有两种算法：（1）市场久期法：利率变动 \\(\\Delta i\\) 导致的贷款价值变化 \\(|\\Delta L|\\)；（2）历史损失法：\\(\\alpha \\times \\text{LGD} \\times \\text{EAD}\\)（正态 99.5% 下 \\(\\alpha = 2.6\\sigma\\)，因偏态实务常取 5 或 6）。",
        keyPoints: [
          "适用对象必考：判断法 & 实证模型 = 个人 + 企业；金融模型 = 仅企业（依赖市场数据）。",
          "Merton vs Moody's-KMV 两大差别：（1）正态分布 vs 历史经验分布；（2）仅短期债 vs 全部短债 + 0.5*长债。",
          "选型速记：要盯市与同业评级转移对比 -> CreditMetrics；数据极少且不要评级/资本结构 -> CreditRisk+（泊松分布）。",
          "RAROC 决策准则：大于银行资本成本即创造价值，小于则亏损。"
        ],
        example: {
          title: "RAROC 贷款盈利性测算（原书 XYZ Bank 示例）",
          given: "XYZ 银行发放 \\(\\$1{,}000{,}000\\) 正常贷款（\\(l=0\\)）：利差 \\(s=0.65\\%\\)，手续费 \\(f=0.1\\%\\)，运营成本 \\(c=0.2\\%\\)，税率 \\(x=11.1\\%\\)；久期 \\(D=3.75\\)，当前利率 \\(i=10.5\\%\\)，预计上升 \\(\\Delta i=1.5\\%\\)。",
          solution: "1. **税后净收益**：\\(1{,}000{,}000 \\times (0.0065 + 0.001 - 0 - 0.002) \\times (1 - 0.111) = \\$4{,}889.50\\)。\n2. **风险资本（利率冲击）**：\\(\\Delta L = -1{,}000{,}000 \\times 3.75 \\times \\frac{0.015}{1.105} = -\\$50{,}904.98\\)。\n3. **RAROC**：\\(\\frac{4{,}889.50}{50{,}904.98} = 9.61\\%\\)。只要银行资金成本低于 \\(9.61\\%\\)，该贷款即为盈利。"
        },
        figures: [
          {
            id: "gen_r23_merton",
            figNum: "补充图 23.1",
            titleZh: "Merton 结构模型与 KMV 违约距离（DD）示意图",
            captionZh: "展示到期企业资产价值分布相对于违约点 K（全部短期债 + 0.5 倍长期债）的位置，左侧阴影为违约概率 PD = N(-d2)，横轴箭头刻画违约距离 DD。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "资本充足率（CAR）与 IRB 风险加权资产",
        latex: "\\text{CAR} = \\frac{\\text{Capital}}{\\text{RWA}} \\ge \\alpha, \\qquad \\text{RWA} = K \\times 12.5 \\times \\text{EAD}",
        meaning: "Basel II 下限为 8%，Basel III 提升至 10.5%；K 为 ASFR 模型给出的单笔资本要求。"
      },
      {
        name: "IRB 资本要求 K 与期限调整因子",
        latex: "K = \\left[\\text{LGD}\\cdot N\\!\\left(\\frac{N^{-1}(\\text{PD})}{\\sqrt{1-R}} + N^{-1}(0.999)\\sqrt{\\frac{R}{1-R}}\\right) - \\text{PD}\\cdot\\text{LGD}\\right]\\frac{1+(M-2.5)\\beta}{1-1.5\\beta}",
        meaning: "其中 \\(\\beta = [0.11852 - 0.05478\\ln(\\text{PD})]^2\\)，R 为巴塞尔设定的资产相关性参数。"
      },
      {
        name: "Merton 股权价值与违约距离（DD）",
        latex: "E = A\\,N(d_1) - L e^{-rT} N(d_2), \\qquad \\text{DD} = \\frac{\\ln(A/L) + (\\mu - \\sigma_A^2/2)T}{\\sigma_A\\sqrt{T}}",
        meaning: "真实世界违约概率为 \\(\\text{PD} = N(-\\text{DD})\\)，风险中性违约概率为 \\(N(-d_2)\\)。"
      },
      {
        name: "Merton 方程组中 d1、d2 与股权波动率",
        latex: "d_1 = \\frac{\\ln(A/L) + (r + \\sigma_A^2/2)T}{\\sigma_A\\sqrt{T}}, \\quad d_2 = d_1 - \\sigma_A\\sqrt{T}, \\quad \\sigma_E = \\frac{\\sigma_A A N(d_1)}{E}",
        meaning: "联立股权市值 E 与股权波动率方程，反解不可直接观测的资产价值 A 与波动率。"
      },
      {
        name: "CreditMetrics 评级状态折现现值",
        latex: "\\text{PV}_{it} = \\frac{\\text{CF}_{it}}{(1 + r_t + s_{it})^t}",
        meaning: "信用等级 i 在时间 t 的风险溢价 s_it 随评级转移矩阵变化，驱动债券或贷款市值重估。"
      },
      {
        name: "RAROC 净收益与两种风险资本公式",
        latex: "\\text{RAROC} = \\frac{L(s+f-l-c)(1-x)}{\\text{Capital at Risk}}, \\quad \\Delta L \\approx -L\\cdot D\\cdot\\frac{\\Delta i}{1+i}, \\quad \\text{UL} = \\alpha\\cdot\\text{LGD}\\cdot\\text{EAD}",
        meaning: "分母可按久期法估算利率冲击损失，也可按历史违约分布计算非预期损失。"
      }
    ],
    misconceptions: [
      {
        myth: "金融（市场）模型信息最先进，因此可以同时用于评估个人消费贷和企业贷款。",
        reality: "金融模型严重依赖股票与信用衍生品市场数据，因此**仅适用于企业借款人**；只有判断法和实证模型可兼顾个人与企业。"
      },
      {
        myth: "在巴塞尔 IRB 模型中，违约概率（PD）越高的借款人，期限调整系数越大。",
        reality: "恰恰相反！高 PD 借款人已体现高违约风险，**低 PD 借款人**面临更大的评级下调潜力，因此期限调整系数更高。"
      },
      {
        myth: "Merton 模型与 Moody's-KMV 模型在违约点定义上完全一致，都是全部短期债加一半长期债。",
        reality: "仅考虑短期债是 Merton 的局限；将违约点扩展为“全部短债 + 一半长债”并改用历史经验分布是 Moody's-KMV 的两大改进。"
      },
      {
        myth: "CreditRisk+ 模型依赖企业信用评级和评级转移矩阵。",
        reality: "不看评级、不看资本结构正是 CreditRisk+ 的特点；使用转移矩阵进行同业盯市对比的是 CreditMetrics。"
      }
    ],
    terms: [
      { zh: "CAMEL 体系", en: "CAMEL System", def: "从资本充足性、资产质量、管理、盈利与流动性五维评估银行健康的监管分析工具。" },
      { zh: "风险加权资产", en: "Risk-Weighted Assets (RWA)", def: "按资产信用风险水平加权后的总资产规模，是计算资本充足率（CAR）的分母。" },
      { zh: "5C 分析", en: "5C Analysis", def: "经典判断法信用评估框架：品格、能力、资本、抵押品与经营环境。" },
      { zh: "违约距离", en: "Distance to Default (DD)", def: "企业预期资产价值高于债务面值（违约点）的标准差倍数；DD 越大违约概率越低。" },
      { zh: "CreditMetrics", en: "CreditMetrics", def: "基于评级转移矩阵与盯市估值的组合信用风险模型，支持同业对比与评级变动风险测度。" },
      { zh: "CreditRisk+", en: "CreditRisk+", def: "瑞士信贷提出的泊松违约模型，不依赖评级与资本结构，数据需求极低。" },
      { zh: "风险调整后资本回报率", en: "RAROC", def: "贷款税后净收益与所需风险资本之比，用于衡量单笔贷款经风险调整后的盈利能力。" }
    ]
  },

  // ==================== READING 24 ====================
  {
    id: 24,
    part: 1,
    partName: "信用基础、治理与评级评分",
    titleZh: "R24 信用评分与信用评级",
    titleEn: "Credit Scoring and Rating",
    los: [
      { id: "LO 24.a", textZh: "比较信用评分体系与信用评级体系在信用质量评估中的异同，并描述各自的不同类型。", textEn: "Compare the credit scoring system to the credit rating system in assessing credit quality and describe the different types of each system." },
      { id: "LO 24.b", textZh: "区分跨周期（Through-the-cycle）与时点（Point-in-time）信用评级体系。", textEn: "Differentiate between through-the-cycle credit rating system and point-in-time credit rating system." },
      { id: "LO 24.c", textZh: "描述开发信用风险评分与评级模型的流程和方法。", textEn: "Describe the process for developing credit risk scoring and rating models." },
      { id: "LO 24.d", textZh: "描述评级机构分配债项评级与发行人评级的方法论，并识别市场对信用评级机构评级的主要批评。", textEn: "Describe rating agencies' assignment methodologies for issue and issuer ratings, and identify the main criticisms of the credit rating agencies' ratings." }
    ],
    bigIdea: "信用评分（300-850 数字）面向小微与个人，信用评级（AAA-D 字母）面向大型企业与政府，两者共同消除主观偏差、提升透明度并降低评估成本。本章厘清跨周期（TTC）与时点（PIT）两大哲学，梳理行为评分、利润评分与 P2P 社交借贷，完整拆解评级机构开发五步闭环（含前向滚动验证与基准对比），并直面五大经典行业批评。",
    mindMapNodes: [
      { title: "评分 vs 评级与四大益处", items: ["评分：300-850 数字（个人/小微）", "评级：AAA/Aaa/BBB+ 字母（大企/政府）", "内部自建 vs 外部（标普/穆迪/惠誉）", "四益处：降主观/促分析/增透明/省时省钱"] },
      { title: "TTC 与 PIT 哲学对比", items: ["TTC 跨周期：评级机构用，长视角，适合长期贷款", "PIT 时点：银行内部用，<=1 年，波动大", "PIT 贴近实时违约风险，适合短期贷款", "TTC 稳定性强但对短期冲击迟钝"] },
      { title: "三大特色评分领域", items: ["行为评分：近实时更新支付/消费行为", "利润评分：账户级 vs 客户级（跨账户汇总）", "P2P 社交借贷：AI 决策快但违约率较高", "核心关注：大数据合规与透明度"] },
      { title: "五步流程与五大批评", items: ["采集预处理->拟合->验证->评级定义->实施监控", "样本外测试、前向滚动测试与基准对比", "巴塞尔五项基本规范（至少年审一次）", "五批评：不透明/利益冲突/助债/预测差/顺周期"] }
    ],
    causalChain: [
      { step: "依据客群与久期选定体系", detail: "个人与小微采用数字评分，大型上市公司与主权采用字母评级；长期贷款侧重 TTC，短期监控侧重 PIT。" },
      { step: "多维采集与清洗数据", detail: "纳入正常与逾期超 90 天样本；企业侧综合财务比率、交易、规模年龄、竞争格局、市场数据、公司治理与新闻舆情。" },
      { step: "模型拟合与样本外反复验证", detail: "通过损失函数最小化求解参数，结合样本外/时间外回测、前向滚动测试及外部评级基准对比，常需多轮迭代。" },
      { step: "风险分档、监控与辩证使用", detail: "将评分映射至分散均匀的 PD 风险等级并持续监控衰退；将外部评级作为辅助参考，警惕五大结构性缺陷。" }
    ],
    sections: [
      {
        num: "24.1",
        titleZh: "信用评分与评级体系、TTC vs PIT 及行为/利润评分",
        titleEn: "Scoring vs Rating, TTC vs PIT & Specialized Scoring",
        summary: "**评分 vs 评级（LO 24.a）**：**信用评分（Credit score）**是介于 **300 至 850** 之间的三位数字（分值越高偿债能力越强），主要用于**小微企业与个人**；**信用评级（Credit rating）**是字母等级符号（如 AAA、AA、A、BBB，或大小写 Aaa、加减号 BBB+），主要用于**大型企业（尤其是上市企业）与政府**。两者均具备**四大核心益处**：（1）降低贷款审批主观性；（2）支撑信用风险情景分析与压力测试；（3）以统一框架促进透明度与一致性；（4）降低评估时间与成本。系统既可由银行内部自建，也可购自三大外部评级机构（**标普 S&P、穆迪 Moody's、惠誉 Fitch**）。\n\n**跨周期（TTC）vs 时点（PIT）（LO 24.b）**：\n- **跨周期（Through-the-cycle, TTC）**：主要由**外部信用评级机构**采用，着眼于至少一个完整经济周期，更新频率低、对短期波动不敏感，**最适合长期贷款**。\n- **时点（Point-in-time, PIT）**：主要由**银行内部流程**采用，聚焦当下及未来至多一年情景，对短期事件敏感、波动更高，能近乎实时捕捉违约风险，**最适合短期贷款**。\n\n**特色评分模型（LO 24.c）**：评分与评级既可针对**发行人（Issuer）**，也可针对**特定债项（Issue）**。常见消费者衍生方法包括：\n1. **行为评分（Behavioral scoring）**：针对存量零售客户，观察其支付、消费与实时违约估计等历史行为，**近乎实时动态更新**，用于额度管理、催收与交叉营销。\n2. **利润评分（Profit scoring）**：仅聚焦贷款的**预期盈利能力**（综合定价、运营、风险与违约预测），分为忽略账户关联的**账户级（Account-level）**与汇总客户名下全部账户的**客户级（Customer-level）**。\n3. **社交借贷（Social / P2P lending）**：依托 AI 与金融科技跳过传统中介，决策极快但通常违约率高于中介贷款，大数据合理使用与透明度仍受高度关切。",
        keyPoints: [
          "客群对应：大型上市企业/政府 -> 字母信用评级；小微/个人 -> 300-850 数字信用评分。",
          "周期哲学：TTC（外部评级机构、长期贷款、低频稳健）；PIT（银行内部、短期贷款、高频灵敏）。",
          "行为评分近乎实时更新消费/还款记录；利润评分只看盈利（账户级 vs 客户级）。"
        ],
        figures: []
      },
      {
        num: "24.2",
        titleZh: "评级开发五步流程、风险等级分布与五大行业批评",
        titleEn: "Development Process, Risk Grade Distribution & CRA Criticisms",
        summary: "**巴塞尔委员会五项基本规范**：（1）**有意义的风险区分**（以真实风险而非套利监管资本为据，同级可因交易差异区别对待，避免过度集中于单一等级）；（2）**持续评估借款人**（实务中**至少每年重评一次**）；（3）**运行监督**（持续监测、压力测试与反馈）；（4）**恰当选择风险指标**；（5）**收集充分数据**（历史评分、违约与还款记录）。\n\n**评分/评级开发五步流程（LO 24.d，见图 24.1）**：\n1. **数据采集与预处理（Data collection & preprocessing）**：纳入正常与逾期超 90 天贷款，清洗异常值并筛选变量。个人看收入、资产、负债、还款历史、就业、担保与贷款品种；企业看七大维度——**财务比率**（盈利 ROA/ROE、偿债 D/E 与利息保障、流动性流动/速动比率、营运效率周转率）、**交易数据**（比静态财报更新鲜）、**规模与年龄**（上市看市值，私企看总资产/营收）、**市场与竞争地位**、**金融市场数据**（股价/波动率/估值，**短期适用市场数据，长期适用会计数据**）、**公司治理**以及**企业新闻与另类舆情分析**。\n2. **模型拟合（Model fitting）**：类似二元（违约/非违约）回归的优化过程，最小化训练样本损失函数 \\(L(\\beta, X)\\) 以求最优参数 \\(\\beta^*\\)。\n3. **模型验证（Model validation）**：使用未参与训练的**样本外（out-of-sample）**及**时间外（out-of-time）**数据检验拟合模型（前三个步骤往往需多次迭代！）。增强方法包括**前向滚动测试（Walk-forward testing）**（如用 \\(t-2, t-1\\) 测 \\(t\\)，再推进窗口）、重抽样（自助法/交叉验证），以及定性的**基准对比（Benchmarking）**（对比外部机构评级以理解偏差并校准，而非机械复制）。\n4. **风险等级定义与验证（Definition & validation of risk ratings）**：将分数映射至挂钩实证 PD 的风险等级，确保相邻等级区分明确且借款人分布合理（见图 24.2：9 个等级中中间 4 档最集中，其中两档略超 25%，属可接受的适度集中）。\n5. **实施、监控与复核（Implementation, monitoring & review）**：上线实时评估，持续监测模型表现退化并适时重校。\n\n**对外部评级机构（CRA）的五大常见批评**：（1）**缺乏透明度**（专有黑箱，外部难验证）；（2）**潜在利益冲突**（“发行人付费”模式）；（3）**助推债务膨胀**（风险溢价降低使借贷过易，易引发信贷泡沫与危机）；（4）**预测能力欠佳**（安然、世通与雷曼兄弟倒闭前均未能及时预警，实证显示常弱于会计与市场模型）；（5）**顺周期性（Procyclicality）**（虽宣称跨周期，但实务中常在繁荣期过于乐观、衰退期过于悲观）。尽管如此，CRA 评级仍可作为整体信用风险分析的有益补充。",
        keyPoints: [
          "必考区分：在样本外数据上检验已拟合模型并发现问题，属于第 3 步“模型验证（Model validation）”。",
          "前向滚动测试（Walk-forward testing）动态推进观测窗；基准对比（Benchmarking）是定性比较外部评级以查找偏差原因。",
          "市场数据更适合短期评估，会计财务数据更适合长期贷款评估。",
          "CRA 五大批评：不透明、利益冲突、助推债务泡沫、预测失败（安然/世通/雷曼）、顺周期性。"
        ],
        figures: [
          {
            id: "fig_24_1",
            figNum: "图 24.1",
            titleZh: "信用风险评分/评级开发五步闭环流程图",
            captionZh: "展示从数据采集预处理、模型拟合、模型验证、风险等级定义与验证到实施监控的完整流程，以及发现问题时向前期步骤回溯迭代的反馈回路。",
            kind: "original"
          },
          {
            id: "fig_24_2",
            figNum: "图 24.2",
            titleZh: "借款人九级风险等级分布示例",
            captionZh: "低风险端 PD 低于 0.25%，高风险端高于 50%；中间四个等级集中了大部分借款人（其中两档占比超 25%），属于未过度集中的健康分布。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "线性信用评分模型与参数拟合目标",
        latex: "f(x) = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\dots + \\beta_n x_n, \\qquad \\beta^* = \\arg\\min_{\\beta \\in \\mathbb{R}} L(\\beta, X)",
        meaning: "通过最小化训练集分类偏差损失函数 L，求解最优风险属性权重向量（含常数项与各指标系数）。"
      }
    ],
    misconceptions: [
      {
        myth: "只要面对借款人，银行无论对个人还是大型上市企业都可以统一使用信用评分（300-850）。",
        reality: "数字信用评分（300-850）主要用于小微与个人；大型上市企业与政府应使用字母信用评级（如 AAA-BBB）。"
      },
      {
        myth: "跨周期（TTC）评级依赖内部高频数据，最适合用于短期贷款并实时捕捉违约。",
        reality: "说反了！TTC 由外部评级机构采用，着眼完整经济周期，最适合**长期贷款**；捕捉近实时违约风险的是银行内部的时点（PIT）评级，适合短期贷款。"
      },
      {
        myth: "基准对比（Benchmarking）的目的是将内部模型输出调整到完全复制外部评级机构结果。",
        reality: "基准对比是一种定性校验，目的并非机械复制外部评级，而是识别偏差并深入分析原因以优化校准模型。"
      },
      {
        myth: "外部评级机构宣称采用 TTC 跨周期法，因此其评级完全不受经济周期影响。",
        reality: "实证表明外部评级具有显著顺周期性（Procyclicality），常在繁荣期过于乐观、在衰退期过于悲观。"
      }
    ],
    terms: [
      { zh: "信用评分", en: "Credit Score", def: "通常位于 300-850 区间的数字代码，分值越高代表个人或小微企业偿债能力越强。" },
      { zh: "跨周期评级", en: "Through-the-Cycle (TTC)", def: "覆盖至少一个完整经济周期的长期评级理念，稳定性高，多为评级机构采用。" },
      { zh: "时点评级", en: "Point-in-Time (PIT)", def: "聚焦当下及至多一年内的短期评级理念，对实时冲击灵敏，多为银行内部采用。" },
      { zh: "行为评分", en: "Behavioral Scoring", def: "依据存量客户还款、消费与违约更新动态实时调整的消费者短期评分。" },
      { zh: "利润评分", en: "Profit Scoring", def: "仅聚焦贷款预期盈利能力的评分方法，分为账户级与客户级两类。" },
      { zh: "前向滚动测试", en: "Walk-Forward Testing", def: "随时间逐步推进观测窗口与测试期的动态样本外验证技术。" },
      { zh: "基准对比", en: "Benchmarking", def: "将内部信用模型输出与外部机构评级进行定性对比，以查明偏差原因并改善校准。" },
      { zh: "顺周期性", en: "Procyclicality", def: "评级在经济上行期过于乐观、下行期过于悲观从而加剧经济周期波动的现象。" }
    ]
  }
);
