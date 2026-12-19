window.FRM_MODULE_QUIZZES = window.FRM_MODULE_QUIZZES || {};

// Part 1: Readings 42-48 (39 Module Quiz Questions from 操作风险.pdf)
window.FRM_MODULE_QUIZZES[42] = [
  {
    uid: "MQ-42.1-1",
    module: "42.1",
    subtopic: "原书 Module 42.1 · 情景分析在风控流程中的定位",
    q: "在操作风险管理流程的哪个步骤中最有可能使用情景分析（Scenario Analysis）？",
    options: ["风险缓释（Risk mitigation）", "风险监控（Risk monitoring）", "风险评估（Risk assessment）", "风险识别（Risk identification）"],
    answer: 2,
    explanation: "原书答案 C（LO 42.a）：风险评估旨在确定已识别风险的概率与严重度以排出优先级，且需考虑二者随情境与时间变化；压力测试与情景分析正是评估阶段的核心工具。"
  },
  {
    uid: "MQ-42.1-2",
    module: "42.1",
    subtopic: "原书 Module 42.1 · 巴塞尔七大类损失严重度",
    q: "以下哪项《巴塞尔协议 II》操作风险事件类别最有可能给金融机构带来最高的损失严重度（Loss Severity）？",
    options: ["外部欺诈（EF）", "客户、产品和商业实践（CPBP）", "雇佣实践和工作场所安全（EPWS）", "执行、交付和流程管理（EDPM）"],
    answer: 1,
    explanation: "原书答案 B（LO 42.b）：基于 2014–2019 年银行操作损失经验，CPBP 在七大类中占比高达 52% 的损失总金额，严重度居首位；其次为占比 27% 的 EDPM。"
  },
  {
    uid: "MQ-42.2-1",
    module: "42.2",
    subtopic: "原书 Module 42.2 · 操作风险特定性本质",
    q: "操作风险的哪项核心特征最贴切地说明了“操作风险无法通过传统风险管理手段（例如对冲）完全消除”这一概念？",
    options: ["动态性（Dynamic）", "特定性（Idiosyncratic）", "异质性（Heterogeneous）", "互联性（Interconnected）"],
    answer: 1,
    explanation: "原书答案 B（LO 42.c）：特定性（Idiosyncratic）意味着操作风险植根于机构内部特有流程与文化，无法通过规避、对冲或买保险等传统手段完全消弭，始终存在残余风险。"
  },
  {
    uid: "MQ-42.2-2",
    module: "42.2",
    subtopic: "原书 Module 42.2 · 经营弹性主要官方监管机构",
    q: "截至目前教材所述，以下哪家机构最不可能被视为已发布官方经营弹性（Operational Resilience）正式指导准则的关键监管方？",
    options: ["英格兰银行（Bank of England）", "美联储（U.S. Federal Reserve）", "欧洲央行（European Central Bank）", "巴塞尔银行监管委员会（BCBS）"],
    answer: 2,
    explanation: "原书答案 C（LO 42.d）：截至教材统计时点，英国（英格兰银行/FCA/PRA）、美国（美联储等银行监管）以及巴塞尔委员会（BCBS 2021）是发布正式经营弹性指导原则的三大主力。"
  },
  {
    uid: "MQ-42.2-3",
    module: "42.2",
    subtopic: "原书 Module 42.2 · BCBS 经营弹性七原则配对",
    q: "以下哪对经营弹性原则直接聚焦于“在几乎无中断或最小中断下持续交付关键服务”？",
    options: ["第三方依赖管理；事件管理", "绘制互联与相互依赖关系图谱；事件管理", "业务连续性规划与测试；第三方依赖管理", "业务连续性规划与测试；绘制互联与相互依赖关系图谱"],
    answer: 1,
    explanation: "原书答案 B（LO 42.d）：BCBS 经营弹性原则第 4 条（Mapping 依赖映射）与第 6 条（Incident Management 事件管理）直接瞄准在最少中断下维持关键业务服务连续交付。"
  }
];

window.FRM_MODULE_QUIZZES[43] = [
  {
    uid: "MQ-43.1-1",
    module: "43.1",
    subtopic: "原书 Module 43.1 · 商业指标（BI）年度均值计算",
    q: "Rosedale 社区银行（RCB）过去三年的年均经营绩效数据如下表所示。仅依据所提供信息，采用标准法计算的 RCB 年度平均商业指标（\\(\\text{BI}\\)）是多少？",
    tables: [{
      caption: "Rosedale Community Bank 过去三年年均损益数据",
      headers: ["项目", "金额"],
      rows: [
        ["利息、租赁与股息收入（ILDC 口径净值）", "7.40 亿欧元（EUR 740m）"],
        ["手续费收入", "1.85 亿欧元（EUR 185m）"],
        ["手续费支出", "1.25 亿欧元（EUR 125m）"],
        ["其他营业收入", "0.45 亿欧元（EUR 45m）"],
        ["其他营业支出", "0.25 亿欧元（EUR 25m）"],
        ["银行账簿与交易账簿净（亏损）", "（1.00 亿欧元亏损 / EUR 100m）"]
      ]
    }],
    options: ["7.20 亿欧元", "8.70 亿欧元", "9.20 亿欧元", "10.70 亿欧元"],
    answer: 3,
    explanation: "原书答案 D（LO 43.a）：\\(\\text{BI} = \\text{ILDC} + \\text{SC} + \\text{FC}\\)。其中 \\(\\text{ILDC} = 740\\)；服务成分 \\(\\text{SC} = \\max(185, 125) + \\max(45, 25) = 185 + 45 = 230\\)；金融成分 \\(\\text{FC} = |\\text{Net P\\&L}_{\\text{BB}+\\text{TB}}| = 100\\)（亏损取绝对值）。合计 \\(\\text{BI} = 740 + 230 + 100 = 1,070\\) 百万欧元 \\(= 10.70\\) 亿欧元。"
  },
  {
    uid: "MQ-43.1-2",
    module: "43.1",
    subtopic: "原书 Module 43.1 · 损失成分 LC 与内部损失乘数 ILM",
    q: "某银行已知数据：过去连续 10 年的年均操作风险损失 \\(= 8,000\\) 万欧元；商业指标成分 \\(\\text{BIC} = 9\\) 亿欧元。在计算操作风险资本的标准法（SMA）下，以下哪项陈述最准确？",
    options: ["内部损失乘数（ILM）小于 1", "内部损失乘数（ILM）大于 1", "用于计算商业指标成分（BIC）的边际比例为 15%", "用于计算商业指标成分（BIC）的边际比例为 18%"],
    answer: 1,
    explanation: "原书答案 B（LO 43.a）：由于 \\(\\text{BIC} = 9\\) 亿欧元 \\(< 10\\) 亿欧，适用 12% 比例（C/D 错）。损失成分 \\(\\text{LC} = 15 \\times \\text{年均损失} = 15 \\times 8,000\\) 万 \\(= 12\\) 亿欧元。因为 \\(\\text{LC} (12\\text{亿}) > \\text{BIC} (9\\text{亿})\\)，所以 \\(\\text{ILM} > 1\\)，资本需求上浮。"
  },
  {
    uid: "MQ-43.1-3",
    module: "43.1",
    subtopic: "原书 Module 43.1 · 操作风险最终问责主体",
    q: "在银行内部，谁对操作风险管理与经营弹性承担最终责任（Ultimately Responsible）？",
    options: ["一线全体员工", "首席风险官（CRO）", "董事会（Board of directors）", "高级管理层团队（Senior management）"],
    answer: 2,
    explanation: "原书答案 C（LO 43.b）：董事会对全行操作风险管理与经营弹性承担最终责任，尽管具体执行委托给高管层与员工。CRO 属高管团队成员但不承担董事会级终极问责。"
  },
  {
    uid: "MQ-43.2-1",
    module: "43.2",
    subtopic: "原书 Module 43.2 · 风险专员（Risk Champions）归属防线",
    q: "在三道防线模型（Three Lines of Defense）语境下，各业务单元的“风险拥护者/专员（Risk Champions / Specialists）”最有可能属于哪道防线？",
    options: ["仅属于第一道防线（Line 1 only）", "属于第一道或第二道防线", "仅属于第二道防线（Line 2 only）", "仅属于第三道防线（Line 3 only）"],
    answer: 0,
    explanation: "原书答案 A（LO 43.c）：嵌在一线业务部门内部协理风险管理的“风险专员（Risk Champions）”有时被称为“第 1.5 道防线”，按三道防线划分仅归属于第一道防线（Line 1）。"
  },
  {
    uid: "MQ-43.2-2",
    module: "43.2",
    subtopic: "原书 Module 43.2 · 风险偏好声明排除内容",
    q: "以下哪项最不可能出现在银行的《操作风险偏好声明（Risk Appetite Statement）》中？",
    options: ["关键控制要求（Key controls）", "风险敞口限额（Exposure limits）", "预期损失（Expected losses）", "可容忍事故水平（Tolerated incidents）"],
    answer: 2,
    explanation: "原书答案 C（LO 43.d）：风险偏好声明重点围绕敞口限额、关键控制与可容忍事件底线设立边界，而常规预期损失（EL）属于日常定价成本，通常不在风险偏好声明中列作风险限额条目。"
  }
];

window.FRM_MODULE_QUIZZES[44] = [
  {
    uid: "MQ-44.1-1",
    module: "44.1",
    subtopic: "原书 Module 44.1 · 脆弱性（Vulnerability） vs 风险敞口",
    q: "在风险识别框架下，以下哪项最有可能被归类为“脆弱性（Vulnerability）”而非一般“敞口（Exposure）”？",
    options: ["主要监管机构", "关键第三方服务商", "孤立运行的单机 IT 系统（Stand-alone IT systems）", "主要营业收入驱动因素"],
    answer: 2,
    explanation: "原书答案 C（LO 44.a）：脆弱性指业务活动中的薄弱环节，孤立未联网维护的 IT 系统极易因缺少补丁升级和监控成为攻击突破口；其余三项属产生损失的业务风险敞口来源。"
  },
  {
    uid: "MQ-44.1-2",
    module: "44.1",
    subtopic: "原书 Module 44.1 · 自上而下 vs 自下而上工具对比",
    q: "某地方银行首席风险官（CRO）倾向于在更局部、更细致的业务层面开展操作风险评估。以下哪种识别工具最不可能由该 CRO 推荐？",
    options: ["风险轮（Risk wheel）", "流程映射（Process mapping）", "侥幸逃脱事件分析（Analysis of near misses）", "风险与控制自评估（RCSA）"],
    answer: 0,
    explanation: "原书答案 A（LO 44.a）：局部细致层面评估属“自下而上（Bottom-Up）”，涵盖流程映射、侥幸逃脱分析与 RCSA；而“风险轮（Risk Wheel）”是通过头脑风暴集思广益的典型**自上而下（Top-Down）**工具。"
  },
  {
    uid: "MQ-44.1-3",
    module: "44.1",
    subtopic: "原书 Module 44.1 · 情景分析研讨会最佳实践",
    q: "关于大型银行开展情景分析工作坊与头脑风暴会议，以下哪项陈述最准确？",
    options: ["情景分析使用的假设必须仅基于现实经验数据与事实证据", "工作坊主持人应由董事会成员与高级管理层担任", "工作坊参与者应涵盖不同业务部门内所有职级（包含一线新手与资深员工）", "最常见流程是先不发放准备材料，等构思阶段结束后再发给参与者以消除偏见"],
    answer: 0,
    explanation: "原书答案 A（LO 44.b）：为满足监管降低主观性要求，情景假设须立足实证与真实数据（A 正确）；主持人通常是独立 ORM 专家（非高管），参与者多为各业务线高级经理，且最常见做法是在会前先行发放准备资料（Preparation Pack）。"
  },
  {
    uid: "MQ-44.2-1",
    module: "44.2",
    subtopic: "原书 Module 44.2 · 巴塞尔操作风险三层结构辨析",
    q: "关于《巴塞尔协议》操作风险分类法及“内部欺诈（Internal Fraud）”一级类别，以下哪项最适宜列入三级分类（Level 3）？",
    options: ["内幕交易（Insider trading）", "盗窃与欺诈（Theft and fraud）", "未经授权的活动（Unauthorized activity）", "旨在欺诈的蓄意行为导致的损失"],
    answer: 0,
    explanation: "原书答案 A（LO 44.d）：内部欺诈是一级（Level 1）类别并给出概括定义（D）；“未经授权活动”与“盗窃和欺诈”是二级（Level 2）类别（B/C）；“内幕交易”则是具体的三级（Level 3）示例条目。"
  },
  {
    uid: "MQ-44.2-2",
    module: "44.2",
    subtopic: "原书 Module 44.2 · 月度对账控制归类",
    q: "某机构将投资交易录入内部系统，并每月与券商对账单中的持仓清单核对（Reconciliation）。这种对账行为最贴切地属于：",
    options: ["纠正性控制（Corrective control）", "检查性控制（Detective control）", "指令性控制（Directive control）", "预防性控制（Preventive control）"],
    answer: 1,
    explanation: "原书答案 B（LO 44.c）：对账（Reconciliation）旨在尽早侦测已出现的差错以便后续修正，本身并不直接修改账务错误，因此属于检查性控制（Detective Control）。"
  }
];

window.FRM_MODULE_QUIZZES[45] = [
  {
    uid: "MQ-45.1-1",
    module: "45.1",
    subtopic: "原书 Module 45.1 · 操作事件四大关键时间节点",
    q: "一名银行员工长期操纵过渡账户并被认定为重大操作风险事件。就该事件的日期序列而言，以下哪个时间跨度（Time Interval）最有可能最长？",
    options: ["上报日期至会计入账日期", "发现日期至上报日期", "发生日期至发现日期", "发生日期至上报日期"],
    answer: 3,
    explanation: "原书答案 D（LO 45.a）：操作事件按时间先后依次经历“发生（Occurrence）-> 发现（Discovery）-> 上报（Reporting）-> 入账（Accounting）”。由于长期未被发现后仍须经调查才上报，因此“从发生日至上报日”的跨度必然长于“从发生日至发现日”。"
  },
  {
    uid: "MQ-45.1-2",
    module: "45.1",
    subtopic: "原书 Module 45.1 · 风险评估核心目的与偏差",
    q: "以下关于操作风险评估（Risk Assessment）的陈述哪一项最准确？",
    options: ["风险控制自评估（RCSA）很好地结合了定性与定量两个维度", "风险评估的核心目的在于确定风险管理与缓解行动的优先顺序", "将风险评估结果与过往事故回测时，人们倾向于高估操作风险事件的发生概率", "将风险评估结果与过往事故回测时，人们倾向于低估操作风险事件的影响程度"],
    answer: 1,
    explanation: "原书答案 B（LO 45.b）：RCSA 本质上是高度依赖主观判断的定性过程（非定量），且事后回测表明人们通常“低估频率、高估单次影响”；风险评估的根本目的正是排定缓释优先级（B）。"
  },
  {
    uid: "MQ-45.2-1",
    module: "45.2",
    subtopic: "原书 Module 45.2 · KCI 关键控制指标识别",
    q: "银行一名合规经理发现有两份业务连续性计划（BCP）已超过原定审阅截止日期但仍未完成审阅。这种“未按期完成计划审阅”的现象最恰当地归为：",
    options: ["关键评估指标（KAI）", "关键控制指标（KCI）", "关键绩效指标（KPI）", "关键风险指标（KRI）"],
    answer: 1,
    explanation: "原书答案 B（LO 45.c）：KCI 专门衡量既有控制措施是否按设计有效运转；BCP 逾期未审直接说明按期复核这道控制未正常运行（属 KCI），KRI 则是评估某时刻的风险暴露趋势。"
  },
  {
    uid: "MQ-45.2-2",
    module: "45.2",
    subtopic: "原书 Module 45.2 · 故障树分析（FTA）联合概率",
    q: "某银行员工非恶意数据泄露场景需以下五个独立条件同时成立：1. 员工收到钓鱼邮件概率 99%；2. 防火墙正常工作概率 95%（即失效 5%）；3. 员工能立刻删除钓鱼邮件概率 90%（即失误点开 10%）；4. 可疑网络探测控制失效概率 3%；5. 泄露数据成功传出概率 1%。运用故障树分析（FTA），给定期间内发生数据泄露的概率最接近：",
    options: ["0.0001485%", "0.0004365%", "0.0048015%", "0.0253935%"],
    answer: 0,
    explanation: "原书答案 A（LO 45.e）：将“与门”全部失守概率连乘：\\(P = 0.99 \\times (1 - 0.95) \\times (1 - 0.90) \\times 0.03 \\times 0.01 = 0.99 \\times 0.05 \\times 0.10 \\times 0.03 \\times 0.01 = 0.000001485 = 0.0001485\\%\\)。"
  },
  {
    uid: "MQ-45.3-1",
    module: "45.3",
    subtopic: "原书 Module 45.3 · 损失数据筛选过滤（Filtering）",
    q: "一名定量分析师正在整合内部与外部损失数据以校准风险资本模型，并为损失数据是否纳入或剔除建模样本设定了明确准则。分析师采用的这种做法最恰当地称为：",
    options: ["截断混合法（Cut-off mix）", "过滤筛选（Filtering）", "尺度缩放（Scaling）", "基于规则法（Rule based）"],
    answer: 1,
    explanation: "原书答案 B（LO 45.f）：过滤（Filtering）指明确制定数据集纳入与剔除准则以防范人为挑选操纵；截断混合法是在内部大额尾部稀缺时在阈值之上拼入外部数据；尺度缩放是根据机构规模或通胀调整金额。"
  }
];

window.FRM_MODULE_QUIZZES[46] = [
  {
    uid: "MQ-46.1-1",
    module: "46.1",
    subtopic: "原书 Module 46.1 · 4T 风险处置策略（Treating）",
    q: "XYZ 银行刚完成内部重组，大幅强化了业务条线的内部控制与管理层监督以应对操作风险。以下哪种风险处置响应最能准确概括这一情形？",
    options: ["缓解/整治风险（Treating risk）", "容忍/接受风险（Tolerating risk）", "转移风险（Transferring risk）", "终止/规避风险（Terminating risk）"],
    answer: 0,
    explanation: "原书答案 A（LO 46.a）：Treating（缓解）指保留开展该项业务的同时通过健全内部控制、流程自动化及应急预案把风险降至可承受水平。"
  },
  {
    uid: "MQ-46.1-2",
    module: "46.1",
    subtopic: "原书 Module 46.1 · BCP 所属控制类别",
    q: "业务连续性计划（BCP）最有可能被归类为：",
    options: ["纠正性控制（Corrective control）", "检查性控制（Detective control）", "指令性控制（Directive control）", "预防性控制（Preventive control）"],
    answer: 0,
    explanation: "原书答案 A（LO 46.b）：BCP 并不能降低事故发生的可能性，而是在事故发生后最大限度减轻损害并助业务迅速重回正轨，因此属纠正性控制（Corrective）。"
  },
  {
    uid: "MQ-46.1-3",
    module: "46.1",
    subtopic: "原书 Module 46.1 · 人为错误类别（Slip 疏忽失误）",
    q: "某只股票的日交易限额为 10,000 股，一名交易员在录入客户“卖出 3,000 股”指令时不小心手误敲成了“卖出 30,000 股”。该行为最可能属于哪种操作错误？",
    options: ["无意疏忽/笔误（Slip）", "故意违规（Violation）", "基于规则的错误（Rule-based mistake）", "基于知识的错误（Knowledge-based mistake）"],
    answer: 0,
    explanation: "原书答案 A（LO 46.d）：Slip（疏忽失误）指因分心或打字笔误等导致的非自愿无心操作错误（与每日限额大小无关）。违规（Violation）则是明知故犯；规则/知识错误出自选错方案判断。"
  },
  {
    uid: "MQ-46.2-1",
    module: "46.2",
    subtopic: "原书 Module 46.2 · NIRAP 新产品评估商业维度",
    q: "在新举措风险评估流程（NIRAP）的商业论证框架中，项目成本评估与资金筹措安排最有可能包含在哪一个模块中？",
    options: ["初始立项（Initial stage）", "备选方案（Alternatives）", "预期收益（Expected benefits）", "商业方面（Commercial aspects）"],
    answer: 3,
    explanation: "原书答案 D（LO 46.e）：NIRAP 评估包含目标、备选方案、预期收益、商业方面（Commercial aspects：分析成本估算与资金来源安排）及风险五大要件。"
  },
  {
    uid: "MQ-46.2-2",
    module: "46.2",
    subtopic: "原书 Module 46.2 · DRP 所属管理大类",
    q: "灾难恢复计划（Disaster Recovery Plan, DRP）通常被视为哪项工作的具体表现形式？",
    options: ["事件管理（Event management）", "应急规划（Contingency planning）", "业务连续性规划（BCP）", "业务连续性管理（BCM）"],
    answer: 1,
    explanation: "原书答案 B（LO 46.f）：灾难恢复计划（DRP）与业务连续性管理（BCM）在原书危机管理分类中均属于广义应急规划（Contingency Planning）的具体形式。"
  }
];

window.FRM_MODULE_QUIZZES[47] = [
  {
    uid: "MQ-47.1-1",
    module: "47.1",
    subtopic: "原书 Module 47.1 · 委员会监督分工",
    q: "关于董事会及各高管委员会在操作风险监控中的职责，以下哪项陈述最准确？",
    options: ["审计委员会充当第二道防线风险监督", "风险委员会仅负责监控操作类风险", "同一委员会成员不得同时兼任风险委员会和审计委员会", "执行委员会负责监督操作风险管理框架的执行落地"],
    answer: 3,
    explanation: "原书答案 D（LO 47.a）：执行委员会负责推进 ORM 框架具体执行与问题优先级推进；审计委员会属第三道防线监督；风险委员会全盘统筹所有风险类别且成员可交叉兼任。"
  },
  {
    uid: "MQ-47.1-2",
    module: "47.1",
    subtopic: "原书 Module 47.1 · 聚焦 KRI 与对标的层级",
    q: "银行内部最有可能重点紧盯日常关键风险指标（KRIs）与同业对标数据的团队是：",
    options: ["审计委员会", "执行委员会", "业务条线委员会（Business line committee）", "中央操作风险管理职能（CORF）"],
    answer: 2,
    explanation: "原书答案 C（LO 47.a）：业务条线主管及条线委员会离一线运营最近，日常最重度使用 KRIs 追踪敞口异动。"
  },
  {
    uid: "MQ-47.2-1",
    module: "47.2",
    subtopic: "原书 Module 47.2 · 报告蛋糕模型分层",
    q: "运用“报告蛋糕（Reporting Cake）”模型时，先行领先指标与战略规划进度等高度凝练的高阶数据最有可能在哪一层呈报？",
    options: ["第 1 层（Tier 1）", "第 2 层（Tier 2）", "第 3 层（Tier 3）", "第 4 层（Tier 4）"],
    answer: 2,
    explanation: "原书答案 C（LO 47.b）：报告蛋糕顶层为第 3 层（Tier 3），面向高管风委会与董事会呈报领先指标趋势与战略执行概览（底层第 1 层送达一线部门，第 2 层送达操作风险委员会，不存在第 4 层）。"
  },
  {
    uid: "MQ-47.2-2",
    module: "47.2",
    subtopic: "原书 Module 47.2 · Top 10 优先风险演示要素",
    q: "呈交公司高管层审查的“前十大（Top 10）优先风险”演示报告应包含以下全部内容，**除了**：",
    options: ["各风险的具体描述", "风险完全消除的时间表（Timelines for risk eliminations）", "各项风险的固有与剩余风险要素", "按发生可能性与严重度排列的顺位"],
    answer: 1,
    explanation: "原书答案 B（LO 47.b）：Top 10 汇报包括排序、描述、固有/剩余水平与未来展望；在金融实务中几乎不可能“彻底消灭”操作风险，因此不会在报告中设定彻底消除的时间表。"
  },
  {
    uid: "MQ-47.3-1",
    module: "47.3",
    subtopic: "原书 Module 47.3 · 算术均值不适用右偏损失的原因",
    q: "操作风险损失分布不适合直接使用算术平均值（Mean）来代表，其原因包括下列全部各项，**除了**：",
    options: ["损失分布是不对称的", "数据可能具有很大的方差", "可能存在大量离群极值（Outliers）", "右尾和左尾的偏度都很微弱（minimal skewness）"],
    answer: 3,
    explanation: "原书答案 D（LO 47.c）：均值只在对称、无偏、低方差的钟形分布下才有代表性；而操作风险分布恰恰呈现高度右偏与厚尾（偏度绝非微弱）。"
  },
  {
    uid: "MQ-47.3-2",
    module: "47.3",
    subtopic: "原书 Module 47.3 · 联合保证下二道防线深挖（Deep Dives）",
    q: "在联合保证（Combined Assurance）模型下，中央操作风险管理职能作为第二道防线主要执行以下哪项活动？",
    options: ["内部审计复核", "对特定类型风险展开专项深挖（Deep dives）", "开展全面的一线风险与控制自评估", "监督第三道防线的日常运作"],
    answer: 1,
    explanation: "原书答案 B（LO 47.c）：第二道防线中央风控部负责对高危专题风险开展专项深挖（Deep Dives）并监督第一道防线（绝非监督第三道内审；A 属三道、C 属一道）。"
  },
  {
    uid: "MQ-47.4-1",
    module: "47.4",
    subtopic: "原书 Module 47.4 · 重大操作风险触发四大维度",
    q: "识别重大操作风险触发上报的四项评估准则包括下列所有各项，**除了**：",
    options: ["稳定性（Stability）", "重要性/实质性（Materiality）", "职能性（Functional）", "声誉影响（Reputation）"],
    answer: 2,
    explanation: "原书答案 C（LO 47.d）：触发准则四大维度为声誉（Reputation）、弹性（Resilience）、实质重要性（Materiality）与稳定性（Stability），不含“职能性（Functional）”。"
  },
  {
    uid: "MQ-47.4-2",
    module: "47.4",
    subtopic: "原书 Module 47.4 · 历史总损失披露年限要求",
    q: "为满足巴塞尔操作风险对外监管披露要求，银行必须公开披露的历史操作风险总损失数据年限最接近：",
    options: ["3 年", "5 年", "10 年", "15 年"],
    answer: 2,
    explanation: "原书答案 C（LO 47.d）：监管规定银行须披露过去 **10 年**的汇总历史操作损失数据。"
  }
];

window.FRM_MODULE_QUIZZES[48] = [
  {
    uid: "MQ-48.1-1",
    module: "48.1",
    subtopic: "原书 Module 48.1 · 外部审计第四道防线",
    q: "Sovereign 银行已设有内部审计部门，但该行 CEO 仍聘请外部会计师事务所审计财务报表并评估内控体系。该外部审计机构最有可能被视为第几道防线？",
    options: ["第一道", "第二道", "第三道", "第四道（Fourth line of defense）"],
    answer: 3,
    explanation: "原书答案 D（LO 48.a）：业务人员属第一道，风控监督属第二道，内部审计属第三道，独立的外部审计事务所（与监管）在扩展治理架构中被称为**第四道防线**。"
  },
  {
    uid: "MQ-48.1-2",
    module: "48.1",
    subtopic: "原书 Module 48.1 · RAROC 适用风险与分母定义",
    q: "以下关于风险调整资本回报率（RAROC）指标的陈述哪一项最准确？",
    options: ["分子使用的是税前风险调整收益", "分母是监管资本（Regulatory capital）", "对于信用风险，预期损失（EL）通常设为零", "RAROC 更多地应用于信用风险，而非操作风险"],
    answer: 3,
    explanation: "原书答案 D（LO 48.b）：RAROC 主要应用于信用与交易资本归因，很少直接单独给操作风险定 RAROC；其分子标准为**税后**净调整收益，分母是**经济资本**，预期损失设为零的则是市场风险而非信用风险。"
  },
  {
    uid: "MQ-48.1-3",
    module: "48.1",
    subtopic: "原书 Module 48.1 · 目标信用评级与经济资本置信水平",
    q: "假设 A 级信用评级对应的年度违约概率为 \\(0.07\\%\\)，AA 级为 \\(0.04\\%\\)。若某银行力求维持 A 级目标信用评级，其经济资本应当确保在多高的置信水平下覆盖非预期损失？",
    options: ["\\(93.00\\%\\)", "\\(96.00\\%\\)", "\\(99.93\\%\\)", "\\(99.96\\%\\)"],
    answer: 2,
    explanation: "原书答案 C（LO 48.b）：目标置信水平 \\(= 100\\% - \\text{目标评级违约率} = 100\\% - 0.07\\% = 99.93\\%\\)。"
  },
  {
    uid: "MQ-48.2-1",
    module: "48.2",
    subtopic: "原书 Module 48.2 · 反向压力测试起始冲击",
    q: "失去一名最大核心客户、信用评级遭下调以及重大投资组合蒙受巨亏等极端后果，最常作为以下哪种压力测试的“分析起点（Starting Point）”？",
    options: ["模型压力测试", "反向压力测试（Reverse stress testing）", "参数压力测试", "宏观经济压力测试"],
    answer: 1,
    explanation: "原书答案 B（LO 48.c）：反向压力测试专门以既定机构失败或重挫的毁灭性结果作为出发点，再倒推究竟需要什么现实情境组合才会引爆该结局。"
  },
  {
    uid: "MQ-48.2-2",
    module: "48.2",
    subtopic: "原书 Module 48.2 · 操作风险压测法律损失时滞难题",
    q: "在估计操作风险压力测试中的“法律诉讼损失模块（Legal Loss Module）”时，面临的一个显著核心挑战是：",
    options: ["未来诉讼案件无法估计", "银行受法律诉讼损失的冲击微不足道", "操作风险与法律损失无法区分拆解", "宏观经济事件爆发与银行实际发生法律赔付之间存在显著时滞（Lag）"],
    answer: 3,
    explanation: "原书答案 D（LO 48.d）：从经济危机爆发或不当行为发生，到司法起诉、和解判罚并真正实际出账赔付之间往往横跨数年显著时滞（Lag），模型必须准确考虑这一滞后传导期。"
  },
  {
    uid: "MQ-48.2-3",
    module: "48.2",
    subtopic: "原书 Module 48.2 · 银行特质风险情景附加模块",
    q: "仅适用于每一家独特银行自身脆弱性的特定极端情景，在全面操作风险压力测试框架中最好通过哪个模块加以捕获？",
    options: ["法律损失模块（Legal loss）", "个体风险损失模块（Individual risk loss）", "特质情景附加项（Idiosyncratic scenario add-on）", "预期非法律损失预测（Expected nonlegal loss forecast）"],
    answer: 2,
    explanation: "原书答案 C（LO 48.d）：特质情景附加模块（Idiosyncratic Scenario Add-On）专门用于捕捉单家机构所特有的极小概率严重事件。"
  }
];
