window.FRM_MODULE_QUIZZES = window.FRM_MODULE_QUIZZES || {};

// Part 2: Readings 49-55 (27 Module Quiz Questions from 操作风险.pdf)
window.FRM_MODULE_QUIZZES[49] = [
  {
    uid: "MQ-49.1-1",
    module: "49.1",
    subtopic: "原书 Module 49.1 · 行业特定网络安全监管适用特征",
    q: "若 X 国的银行监管机构专门针对银行业制定了行业特定（Sector-specific）的网络安全强制规定，这最有可能反映出 X 国属于：",
    options: ["具有同质化银行体系的新兴经济体", "具有同质化银行体系的发达经济体", "具有高度分散银行体系的新兴经济体", "具有高度分散银行体系的发达经济体"],
    answer: 0,
    explanation: "原书答案 A（LO 49.b）：监管制定行业特定或跨行业网安法规是三大网络监管策略之一，常见于银行体系较为同质化、集中相似的新兴经济体。"
  },
  {
    uid: "MQ-49.1-2",
    module: "49.1",
    subtopic: "原书 Module 49.1 · 网络风险管理与响应四大领域",
    q: "以下哪项概念**不属于**监管总结的网络风险管理与事件应急恢复“四大核心领域”？",
    options: ["架构与标准（Architecture and standard）", "事件响应与恢复（Incident response and recovery）", "网络弹性监管监督（Supervision of cyber-resilience）", "网络安全与弹性指标（Cybersecurity and resilience metrics）"],
    answer: 0,
    explanation: "原书答案 A（LO 49.c）：四大核心领域分别是：网络弹性监管监督、信息安全控制（Information Security Controls）、事件响应与恢复，以及网安与弹性衡量指标。"
  },
  {
    uid: "MQ-49.2-1",
    module: "49.2",
    subtopic: "原书 Module 49.2 · 五类网安信息共享频率对比",
    q: "就实践发生频率而言，以下哪类网络安全信息共享做法相对最不常见（Least Common）？",
    options: ["银行同业之间共享", "各国监管机构之间共享（Sharing among regulators）", "与安全情报部门共享", "由银行向监管机构报告共享"],
    answer: 1,
    explanation: "原书答案 B（LO 49.d）：根据原书监管调研，银行间共享、向安全部门共享及银行报送监管最为常见；而监管机构彼此之间以及监管向银行反向披露相对较少。"
  },
  {
    uid: "MQ-49.2-2",
    module: "49.2",
    subtopic: "原书 Module 49.2 · 外包风险评估框架非涵盖风险",
    q: "在外包管理框架下的供应商风险分析中，以下哪项风险最不可能纳入专项外包分析范围？",
    options: ["战略风险", "流动性风险（Liquidity risk）", "合规风险", "厂商锁定风险（Vendor lock-in risk）"],
    answer: 1,
    explanation: "原书答案 B（LO 49.e）：外包风险评估覆盖战略、合规、信息安全、业务连续、厂商锁定、对手方及访问风险，通常不包含资产负债表的流动性风险。"
  }
];

window.FRM_MODULE_QUIZZES[50] = [
  {
    uid: "MQ-50.1-1",
    module: "50.1",
    subtopic: "原书 Module 50.1 · 信息安全风险四象限分类维度",
    q: "信息安全风险分析中的“四象限法（Four-Quadrant Approach）”按以下哪两个维度对数据事件分类？",
    options: ["内部 vs 外部，以及故意 vs 非故意", "内部 vs 外部，以及自建系统 vs 第三方外包", "故意 vs 非故意，以及数字格式 vs 物理载体", "故意 vs 非故意，以及窃取盗取 vs 篡改破坏"],
    answer: 0,
    explanation: "原书答案 A（LO 50.a）：四象限法以“内部（Internal）/ 外部（External）”及“故意（Intentional）/ 非故意（Unintentional）”两维划分信息安全事件。"
  },
  {
    uid: "MQ-50.1-2",
    module: "50.1",
    subtopic: "原书 Module 50.1 · 误发邮件事件象限归属",
    q: "一名员工无意中将载有客户机密信息的敏感文件用电子邮件发给了错误的外部第三方收件人。该行为最有可能归类为：",
    options: ["内部且故意", "外部且非故意", "内部且非故意（Internal and unintentional）", "外部且故意"],
    answer: 2,
    explanation: "原书答案 C（LO 50.a）：发错邮件收件人或挂错附件属于“内部员工失误、非恶意”的典型内部非故意事件。"
  },
  {
    uid: "MQ-50.1-3",
    module: "50.1",
    subtopic: "原书 Module 50.1 · 外部断电致数据损毁象限归属",
    q: "某地区遭遇严重外部电网断电后，一家机构无法恢复存放关键敏感客户信息的其中一台服务器。该事故最有可能归类为：",
    options: ["内部且故意", "外部且非故意（External and unintentional）", "内部且非故意", "外部且故意"],
    answer: 1,
    explanation: "原书答案 B（LO 50.a）：自然灾害、公用电力故障系统中断与非恶意第三方断供均归为外部且非故意的数据事故。"
  },
  {
    uid: "MQ-50.1-4",
    module: "50.1",
    subtopic: "原书 Module 50.1 · Equifax 案例非核心指控项",
    q: "在复盘 Equifax 2017 年重大数据泄露事件时，以下哪项问题**并未**被认定为 Equifax 信息安全管理的关键缺陷？",
    options: ["糟糕的对外公众危机沟通", "使用了过期失效的数字证书（SSL 证书）", "缺乏完整详细的 IT 资产台账清单", "内部钓鱼演练次数不足（Lack of sufficient internal phishing exercises）"],
    answer: 3,
    explanation: "原书答案 D（LO 50.b）：Equifax 案核心缺陷为资产台账残缺、补丁政策未严格落实、监控 SSL 证书过期、内部沟通矛盾与糟糕公关披露；内部钓鱼演练不足并非该案被点名主因。"
  }
];

window.FRM_MODULE_QUIZZES[51] = [
  {
    uid: "MQ-51.1-1",
    module: "51.1",
    subtopic: "原书 Module 51.1 · AML 外部情报数据源识别",
    q: "为有效识别并缓解洗钱与恐怖主义融资（ML/FT）风险，首席反洗钱/反恐融资官（AML/CFT Officer）应收集分析外部数据，以下哪项属于“外部数据”示例？",
    options: ["本行账户交易流水数据", "本行支付报文信息流", "国际组织国别风险评估报告（Country reports）", "本行采集的客户护照与身份证件"],
    answer: 2,
    explanation: "原书答案 C（LO 51.a）：内部数据包括客户 KYC 证件、内部交易与报文流；外部数据指国家风险评估及国际权威机构（FATF 等）发布的国别评估报告。"
  },
  {
    uid: "MQ-51.1-2",
    module: "51.1",
    subtopic: "原书 Module 51.1 · 柜员与网点行长的防线角色",
    q: "在银行管理及防范洗钱与恐怖融资（ML/FT）风险的三道防线体系中，一线柜员与支行网点经理属于：",
    options: ["第一道防线（The first line of defense）", "第二道防线", "最重要的一道防线", "与金融犯罪风控关系不大的基层人员"],
    answer: 0,
    explanation: "原书答案 A（LO 51.a）：前台面向客户开展日常开户核验、发现可疑异常行为的业务单元及分支行员工正是 ML/FT 防控的第一道防线（首席 AML 官属二道，内审属三道）。"
  },
  {
    uid: "MQ-51.1-3",
    module: "51.1",
    subtopic: "原书 Module 51.1 · 强化客户尽职调查（EDD）触发场景",
    q: "一家大型美国跨国银行的风险经理依巴塞尔委员会推荐实施更严格的反洗钱管控，她应当对以下哪类账户强制要求强化客户尽职调查（Enhanced CDD）？",
    options: ["所有在美国境外地区开立发起的客户账户", "频繁发生大额及定期跨境电汇（Cross-border wire transfers）的账户", "余额低于 25 万美元 FDIC 存款保险限额的个人日常账户", "居住在非出生地国家的普通人员账户"],
    answer: 1,
    explanation: "原书答案 B（LO 51.b）：巴塞尔指南指出对于大额或高频跨境电汇账户以及外国政治公众人物（PEP）等高危主体应执行强化尽职调查（EDD）；低余额日常零售户适用简化尽调（SDD）。"
  },
  {
    uid: "MQ-51.1-4",
    module: "51.1",
    subtopic: "原书 Module 51.1 · 跨境银行监管“从严原则”",
    q: "在金融监管部门履行反洗钱/反恐融资（AML/CFT）跨境集团监督职责时，以下哪项属于其正当职责？",
    options: ["强制要求全球所有银行使用同一套支付清算系统以方便捉漏", "强制要求所有银行设置直接向董事会报告的首席 AML/CFT 风险经理", "强制所有银行每天向监管提交每笔跨境电汇的书面文档", "确保跨国银行集团在两个司法辖区存在规则差异时遵循“较严格一方”的要求"],
    answer: 3,
    explanation: "原书答案 D（LO 51.c）：当母国与东道国监管规定宽严不一，监管机构应当确保存续适用“二者中更严格一方（the stricter of the two jurisdictions' rules）”的标准；并不会强制统一全球支付系统或强迫报送每日所有汇款流水。"
  }
];

window.FRM_MODULE_QUIZZES[52] = [
  {
    uid: "MQ-52.1-1",
    module: "52.1",
    subtopic: "原书 Module 52.1 · “蓝精灵拆存（Smurfing）”识别",
    q: "美国某地区商业银行风险经理标记了一个涉嫌“拆分洗钱（Smurfing）”的企业账户。以下哪种账户行为最能反映被标记的可疑特征？",
    options: ["账户持有人连续进行大额现金支取", "账户持有人在短期内频繁存入一系列略低于法定大额申报门槛的小额资金", "该账户在短时间内被反复销户重开", "账户持有人一次性存入远高于反洗钱申报上限的巨额资金"],
    answer: 1,
    explanation: "原书答案 B（LO 52.a）：Smurfing（蓝精灵/化整为零法）发生在洗钱“放置（Placement）”阶段，指故意把非法现金拆分成多笔刚好躲开反洗钱强制申报门槛的高频小额存款。"
  },
  {
    uid: "MQ-52.1-2",
    module: "52.1",
    subtopic: "原书 Module 52.1 · 洗钱三阶段辨析",
    q: "以下哪一项**不是**经典洗钱过程的三个标准阶段之一？",
    options: ["转换（Conversion）", "归并/融合（Integration）", "离析/分层（Layering）", "放置（Placement）"],
    answer: 0,
    explanation: "原书答案 A（LO 52.a）：洗钱三阶段严格称为 Placement（放置）、Layering（离析）与 Integration（归并），不包含 Conversion。"
  },
  {
    uid: "MQ-52.1-3",
    module: "52.1",
    subtopic: "原书 Module 52.1 · 异常行为监控所属欺诈防控环节",
    q: "对客户交易异常活动和异常操作行为实施持续监控，最直接对应欺诈风险管理框架中的哪一组成部分？",
    options: ["侦测/检查（Detection）", "威慑（Deterrents）", "预防（Prevention）", "甄选（Selection）"],
    answer: 0,
    explanation: "原书答案 A（LO 52.a）：通过有效监督及异常行为持续监控识别正在发生或异常活动属于侦测控制（Detection）支柱。"
  },
  {
    uid: "MQ-52.1-4",
    module: "52.1",
    subtopic: "原书 Module 52.1 · USAA FSB 2022 1.4 亿美元罚单定性",
    q: "以下哪项最能准确概括 USAA 联邦储蓄银行（USAA FSB）于 2022 年被监管罚款 1.4 亿美元的根本原因？",
    options: ["未审核预警积压直接导致 2021 年发生大规模资金盗窃", "第三方长达十年的系统性洗钱导致银行重大损失", "早年监管指出的部分瑕疵仍未彻底令客户满意", "USAA FSB 在其反洗钱（AML）内控与合规管理中长期表现出持续性重大缺陷"],
    answer: 3,
    explanation: "原书答案 D（LO 52.b）：USAA FSB 被重罚并不是由于爆出某起具体客户失窃大案，而是长期暴露出系统性、持续性 AML 内控架构与合规管理严重薄弱并令自身暴露于高风险之中。"
  }
];

window.FRM_MODULE_QUIZZES[53] = [
  {
    uid: "MQ-53.1-1",
    module: "53.1",
    subtopic: "原书 Module 53.1 · 跨境外包泄露之非主要风险",
    q: "位于美国的 Bank 与位于法国的服务公司 Service 签有外包合同。近期 Service 的计算机故障导致大量机密客户数据意外公开。由此泄密事件直接引发的风险中，Bank 最不可能面临：",
    options: ["合规风险", "国家风险（Country risk）", "法律风险", "操作风险"],
    answer: 1,
    explanation: "原书答案 B（LO 53.a）：机密数据因计算机故障泄露会立刻引发操作风险、监管合规罚款与违约法律诉讼，但并不直接属于因当地政治经济动荡引发的“国家风险”。"
  },
  {
    uid: "MQ-53.1-2",
    module: "53.1",
    subtopic: "原书 Module 53.1 · 服务商外包风控计划重点",
    q: "关于管理第三方外包服务提供商风险的项目计划，以下哪项陈述是正确的？",
    options: ["该计划应当把业务连续性计划（BCP）与应急预案作为审查重中之重", "若只把极少数业务外包给成熟老牌厂商，则风控计划反倒应当写得更繁琐详尽", "该计划应当对影响银行的“全部大大小小活动”一视同仁部署重度监督", "风险管理计划应当要求随着风险缓解技术更新而反向去修改初始风险评估"],
    answer: 0,
    explanation: "原书答案 A（LO 53.b）：核心外包一旦意外停摆极易引发灾难损失，因此审查连续性与应急计划是核心关注点；计划详略与影响重要性匹配（成熟外包少项则可简明、聚焦实质重大影响活动，且是依更新后的风险评估去更新缓解措施）。"
  },
  {
    uid: "MQ-53.1-3",
    module: "53.1",
    subtopic: "原书 Module 53.1 · 供应商保险覆盖充分性尽调维度",
    q: "在对拟引入第三方服务商实施尽职调查时，核实其商业保险覆盖额度是否充足最适合纳入哪一审查类别？",
    options: ["商业背景、声誉与战略", "财务绩效与财务状况（Financial performance and condition）", "运营流程与内部控制", "监督与持续监控"],
    answer: 1,
    explanation: "原书答案 B（LO 53.b）：评估供应商赔付承压实力及保险覆盖水准属于“财务绩效与财务状况”尽职调查范围。"
  },
  {
    uid: "MQ-53.1-4",
    module: "53.1",
    subtopic: "原书 Module 53.1 · 服务绩效指标（SLA）所在合同条款",
    q: "利用量化绩效指标（Performance Metrics）评估外包商是否达到可接受交付水准，最恰当纳入外包协议的哪项条款？",
    options: ["客户投诉处理条款", "违约与合同终止条款（Default and termination）", "赔偿免责条款（Indemnification）", "审计权条款"],
    answer: 1,
    explanation: "原书答案 B（LO 53.c）：违约与合同终止条款明确依托 SLA 绩效达标指标来界定不履约或服务恶化是否构成触发解约的违约事件。"
  },
  {
    uid: "MQ-53.1-5",
    module: "53.1",
    subtopic: "原书 Module 53.1 · 外包协议中最属可选项的条款",
    q: "在与第三方服务提供商签订的外包服务协议中，以下哪一项条文相比之下最有可能被视为可选或非首要必须条目？",
    options: ["绩效标准建立与监控条款", "赔偿（Indemnification）条款", "数据所有权与许可（Ownership and license）条款", "审计权条款（Right to audit）"],
    answer: 3,
    explanation: "原书答案 D（LO 53.c）：教材指出在前四项相比中，“审计权（Right to audit）”在某些标准合同文本中常视作可选附加条文（Optional），而绩效标准、过错赔偿界定及银行数据所有权保护属核心必签条文。"
  }
];

window.FRM_MODULE_QUIZZES[54] = [
  {
    uid: "MQ-54.1-1",
    module: "54.1",
    subtopic: "原书 Module 54.1 · 设定三/四方限额所属 TPRM 阶段",
    q: "为第三方和第四方供应商外包关系设定明确的敞口限额与标准，属于第三方风险管理（TPRM）生命周期的哪一步？",
    options: ["商业模式决策（Business model decision）", "补救或终止退出（Remediation or termination）", "评估、风险评级与尽职调查", "合同、服务水平协议与合同管理（Contracts, SLAs, and contract management）"],
    answer: 3,
    explanation: "原书答案 D（LO 54.a）：TPRM 生命周期第 3 步“合同、SLA 与合同管理”明确界定契约条款，包含对第三方及第四方次级分包的允许范围与风险限额标准。"
  },
  {
    uid: "MQ-54.1-2",
    module: "54.1",
    subtopic: "原书 Module 54.1 · TPRM 生命周期五阶段辨析",
    q: "以下哪项任务**不属于**第三方风险管理（TPRM）五步生命周期的具体单步阶段名称？",
    options: ["商业模式决策", "评估、风险评级与尽职调查", "第三方与第四方供应商关系管理（Management of third- and fourth-party vendor relationships）", "合同、SLA 与合同管理"],
    answer: 2,
    explanation: "原书答案 C（LO 54.a）：TPRM 五阶段为：1. 商业模式决策 -> 2. 评估评级尽调 -> 3. 合同与 SLA 管理 -> 4. 持续监控 -> 5. 整改或终止。“三四方关系管理”属于整个体系的总体理念而非单一步骤名。"
  },
  {
    uid: "MQ-54.1-3",
    module: "54.1",
    subtopic: "原书 Module 54.1 · Capital One 与摩根士丹利案例终极启示",
    q: "Capital One 云泄露事件与摩根士丹利第三方资产处置泄露事件得出的最核心结论是：操作风险的最终问责（Accountability）：",
    options: ["是不可转移的（is not transferable）", "最终完全由第三方供应商承担", "最终归属于直接出控制漏洞的供应商或分包商", "由发包银行与第三方供应商完全平分责任"],
    answer: 0,
    explanation: "原书答案 A（LO 54.b）：尽管过失供应商应被追责赔偿，但面向客户和金融监管的最终操作风险问责（Accountability）永远留在使用外包服务的委托方银行手中，绝不可转移。"
  }
];

window.FRM_MODULE_QUIZZES[55] = [
  {
    uid: "MQ-55.1-1",
    module: "55.1",
    subtopic: "原书 Module 55.1 · 沃尔克规则限制自营与对冲基金投资",
    q: "以下哪部监管规则明确禁止商业银行从事自营投机交易并严格限制其对对冲基金和私募股权基金的投资？",
    options: ["《投资者保护法案》（Investor Protection Act）", "欧盟《金融工具市场指令》（MiFID）", "欧盟《金融工具市场指令 II》（MiFID II）", "《沃尔克规则》（The Volcker Rule）"],
    answer: 3,
    explanation: "原书答案 D（LO 55.a）：作为美国《多德-弗兰克法案》核心章节，“沃尔克规则（Volcker Rule）”严禁商业银行利用受存款保险保护资金进行自营交易并严限投资对冲/PE 基金。"
  },
  {
    uid: "MQ-55.1-2",
    module: "55.1",
    subtopic: "原书 Module 55.1 · 举报人保护（Whistleblower）立法",
    q: "以下哪部法规或条款专门针对扩大 SEC 执法权以及加强内部“举报人保护（Whistleblower Protection）”作出了明确规定？",
    options: ["《投资者保护法案》（The Investor Protection Act）", "欧盟 MiFID", "欧盟 MiFID II", "沃尔克规则"],
    answer: 0,
    explanation: "原书答案 A（LO 55.a）：美国《多德-弗兰克法案》中的《投资者保护法案》（Investor Protection Act）扩大了 SEC 权限，强化了对企业内部举报吹哨人的重金激励与反报复法律保护。"
  },
  {
    uid: "MQ-55.1-3",
    module: "55.1",
    subtopic: "原书 Module 55.1 · 监管开具天价罚单的非主要考量",
    q: "金融监管机构对违法违规机构施加高额罚金时，以下哪项原因最不可能是其直接裁量考量？",
    options: ["用来弥补监管机构自身的诉讼律师费用（To cover the cost of litigation）", "震慑行业其他机构勿效仿操纵市场", "确保罚金至少覆盖乃至超过违法所得利益", "向同行释放必须改进合规实践的强烈信号"],
    answer: 0,
    explanation: "原书答案 A（LO 55.b）：监管施以巨额罚单重在没收超额收益、震慑潜在效仿者及推动全行业合规文化转型，“填补政府诉讼花销”并非罚单量刑核心目的。"
  }
];
