window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 49 ====================
  {
    id: 49,
    part: 2,
    partName: "网络弹性、反洗钱、外包与合规",
    titleZh: "R49 网络弹性监管实践与威胁信息共享",
    titleEn: "Cyber-Resilience: Range of Practices",
    los: [
      { id: "LO 49.a", textZh: "界定网络弹性（Cyber-Resilience）并比较各主要司法辖区（美国、英国、欧盟、新加坡等）的监管框架差异。", textEn: "Define cyber-resilience and compare international regulatory initiatives." },
      { id: "LO 49.b", textZh: "阐述银行与监管机构在网络弹性治理、风控培训及激励/游戏化机制中的当前实践。", textEn: "Describe governance, employee training, and supervision practices." },
      { id: "LO 49.c", textZh: "解释网络弹性测试（渗透测试、红蓝对抗）与异常/签名检测在误报漏报率上的表现及监管检查方式。", textEn: "Explain cyber-resilience testing, detection controls, and incident reporting." },
      { id: "LO 49.d", textZh: "评估银行同业之间及监管机构之间共享网络安全信息的现状、阻碍与政策鼓励方向。", textEn: "Assess current practices in cybersecurity information sharing." },
      { id: "LO 49.e", textZh: "描述互连第三方科技/云供应链引发的网络传染治理与多边应对实践。", textEn: "Describe governance of risks of interconnected third parties." }
    ],
    bigIdea: "“网络弹性”突破传统被动防火墙，强调在遭遇必然发生的网络袭击时，通过持续预测、承受、快速适应与复原保障关键金融职能不停摆；渗透测试拥有最低的误报/漏报干扰，而同业信任障碍与差异化共享深度则是提升全行业免疫力的核心关卡。",
    mindMapNodes: [
      { title: "网络弹性与监管现状", items: ["定义：面临网络威胁时预测、适应并迅速恢复维持核心职能", "多数辖区立足现有 IT 与操作风险监管延伸，各国要求并未完全一致"] },
      { title: "员工防线与技术检测对比", items: ["培训与游戏化（Gamification）：研究表明效果虽有限但呈正向积极", "渗透测试（Penetration Testing）：最不容易出现误报或漏报", "特征码（Signature）/异常行为检测：面对新型攻击易误报或漏报"] },
      { title: "威胁情报信息共享实践", items: ["同业间（如 FS-ISAC）与监管间信息共享均为广泛存在的实务做法", "受参与银行间“信任度”制约，各市场同业共享深度与广度差异很大", "监管通常不直接强制介入同业私密分享，而重在搭建安全港与鼓励自愿共享"] },
      { title: "第三方互联系统集中度", items: ["银行间高度依赖相同云计算或核心清算软件产生共同敞口", "银行仍对发包链条网络弹性负终极责任"] }
    ],
    causalChain: [
      { step: "数字互联拓展网络攻击面", detail: "云平台、开放 API 与远程办公令单个漏洞可在机构及同业间快速扩散。" },
      { step: "结合“渗透测试 + 异常监控 + 员工演练”防御", detail: "借助实操攻防验证真实防御漏洞（误报最低）并与激励培训配合。" },
      { step: "借助脱敏平台开展同业与监管威胁共享", detail: "克服反垄断与隐私顾虑及同业信任落差，实现“一家受攻、全行免疫”。" }
    ],
    sections: [
      {
        num: "49.1",
        titleZh: "网络弹性治理、员工游戏化培训与检测控制比较",
        titleEn: "Cyber-Resilience Governance, Staff Training & Detection Controls",
        summary: "巴塞尔委员会（BCBS）将**网络弹性（Cyber-Resilience）**定义为组织面临网络威胁与事件时，通过**预测（Anticipate）、吸收承受（Withstand）、适应与快速恢复**，持续稳健交付核心金融职能的能力。在监管图谱中，各国虽在加速制定专门网络指引，但目前**并未在全球采用完全统一的单一监管法规**（大多数司法管辖区将其视作更广泛 IT 风险与一般操作风险框架的一部分延伸）。同时，监管并不期望银行完全靠内部少数 IT 人员包办所有外包复杂审计，允许借助独立外部安全专家实施高水准评估。\n\n人员防线与技术测试是两大重要考点：第一，员工是最易受钓鱼攻击的入口，引入基于奖励与趣味竞赛的**激励培训/游戏化机制（Gamification）**研究实证表明，虽不能彻底根除人为失误、**整体效果相对有限，但确实能带来正向积极的安全改善**（切忌强硬强制参与导致员工敷衍反感）；第二，比较检测手段的精度——传统基于特征签名（Signature-based）对已知恶意代码有效但对“零日新变种”极易漏报，机器学习异常检测与网络行为分析虽能抓未知威胁但极易海量**误报（False Positives）**；唯有贴近实战、验证漏洞可利用性的**渗透测试（Penetration Testing / Ethical Hacking）**最不容易出现无意义的误报与漏报。",
        keyPoints: [
          "考试原书原文直接结论 1：关于激励与游戏化安全培训研究——“效果有限，但确实是正向积极的”（并非全员完美投入或彻底无效）。",
          "考试原书原文直接结论 2：四类检测控件对比——“渗透测试（Penetration Testing）”最不容易产生误报或漏报。",
          "跨国监管差异：各国并未实现统一监管标准，银行仍主要遵循所在国 IT/操作风险既有规则。"
        ]
      },
      {
        num: "49.2",
        titleZh: "跨机构网络安全信息共享实践与障碍",
        titleEn: "Cybersecurity Information Sharing Practices",
        summary: "因为黑客往往用同一套战术工具（TTPs）接连袭击多家同业银行，机构间与监管间情报协同尤为迫切。BCBS 调研显示：（1）**银行同业之间的信息共享（如通过 FS-ISAC 等枢纽）以及各国监管机构之间的跨国信息共享均已是广泛观察到的常态实践**；（2）虽然许多国家已强制要求银行在重大网络事件爆发时限内向主监管机构报告，但银行之间共享技术威胁指标则多属于行业**自愿协同**（监管机构一般扮演鼓励、搭建安全免责渠道角色，较少直接硬性命令或直接参与私密同业细节交换）；（3）**受同业机构间信任程度、商业声誉忌惮、客户隐私/GDPR 合规约束以及反垄断顾虑影响，不同国家和金融市场中同业共享的深度与广度差异极大**（部分市场高度活跃互信，另一部分市场仅停留在高层表面通气）。",
        keyPoints: [
          "关于信息共享（R49 高频多变体考点）必须认清以下真实图景：银行同业共享 + 监管间共享**均已广泛存在**；但因银行间**信任度不同**，各国共享深度范围差异显著；监管往往不直接下场替银行主导日常同业分享，而是鼓励支持自愿共享。",
          "共享内容优先级：失陷指标（IOC，如恶意 IP 与木马哈希值）比机构内部客户受损细节更易于匿名共享。"
        ],
        figures: [
          {
            id: "gen_49_sharing",
            figNum: "补充图 49.1",
            titleZh: "R49 网络威胁信息共享主体、核心收益与三大合规约束",
            captionZh: "解析 FS-ISAC 自愿共享、监管联动报告及克服隐私/声誉/反垄断障碍的 TLP 交通灯机制。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "网络检测权衡：漏报率 vs 误报率",
        latex: "\\text{Accuracy Trade-off: } \\text{Signature (高漏报)} \\;\\text{vs}\\; \\text{Anomaly (高误报)} \\;\\text{vs}\\; \\text{Pen-Test (最精准验证)}",
        meaning: "特征库抓已知、异常算法抓未知但告警噪音多，主动渗透测试以真实攻防验证有效链路误漏率最低。"
      }
    ],
    misconceptions: [
      {
        myth: "所有司法管辖区已对银行网络弹性实行了完全一致的全球监管规则，且监管通常禁止或极少之间交换情报。",
        reality: "错！各地监管实践和强制事件报告门槛差异不小；而恰恰相反，银行之间及各国监管之间交换网络威胁情报早已是全球普遍实践。"
      },
      {
        myth: "渗透测试就像杀毒软件扫描一样会产生大批误报和漏报，不如异常检测算法精准。",
        reality: "渗透测试由专业安全工程师人工/半自动真实模拟攻入并拿到实证，在几类常见检测措施中最少出现误报或漏报。"
      }
    ],
    terms: [
      { zh: "网络弹性", en: "Cyber-Resilience", def: "组织面对持续网络威胁与攻击时，通过预测、承受、适应和快速恢复来维持核心职能运转的能力。" },
      { zh: "渗透测试", en: "Penetration Testing", def: "授权安全专家在受控条件下模仿黑客开展真实模拟攻击以验证系统现实可被入侵漏洞，误/漏报率最低。" },
      { zh: "FS-ISAC", en: "Financial Services Information Sharing and Analysis Center", def: "全球金融业自发组建的网络威胁情报实时共享非营利枢纽平台。" }
    ]
  },

  // ==================== READING 50 ====================
  {
    id: 50,
    part: 2,
    partName: "网络弹性、反洗钱、外包与合规",
    titleZh: "R50 网络威胁分类、三大安全标准与 Equifax 泄密案",
    titleEn: "Case Study: Cyberthreats and Information Security Risks",
    los: [
      { id: "LO 50.a", textZh: "列举信息安全与网络攻击典型类型（Figure 50.1），并对比三大主导安全标准：NIST CSF、CIS Controls 与 ISO/IEC 27001。", textEn: "Identify info-sec risks and compare NIST CSF, CIS Controls, and ISO/IEC 27001." },
      { id: "LO 50.b", textZh: "复盘 2017 年 Equifax 数据泄露案件中的治理、补丁、资产盲区与危机响应四重教训。", textEn: "Describe lessons learned from the Equifax case study." }
    ],
    bigIdea: "掌握信息安全全景图（恶意软件、网络钓鱼、勒索病毒、DDoS、SQL 注入等）及三大国际标杆——NIST CSF（五步自愿战略框架）、CIS 控制（动态优先级实战清单）与 ISO/IEC 27001（PDCA 国际认证体系）；2017 Equifax 1.47 亿人资料泄露则是一场“已知漏洞未打补丁 + 内网无分段 + 监控证书过期 10 个月 + 危机公关惨败”的系统性警示录。",
    mindMapNodes: [
      { title: "信息安全威胁图谱（Figure 50.1）", items: ["社会工程与网络钓鱼（Phishing / Whaling）", "恶意软件与勒索病毒（Malware / Ransomware）", "零日漏洞与结构化攻击（Zero-Day / SQL Injection / DDoS）"] },
      { title: "三大主导安全框架对比", items: ["NIST CSF：美国商务部自愿性框架（识别-防护-检测-响应-恢复）", "CIS Controls：民间专家定期更新、按优先顺序排布的实操安全控制清单", "ISO/IEC 27001：唯一国际正式认证标准（ISMS + PDCA 戴明环持续改进）"] },
      { title: "Equifax 2017 惨痛教训（1.47 亿人泄露）", items: ["资产台账不清（未知哪台服务器运行受感染 Apache Struts）", "漏洞补丁延迟 + 内网缺乏横向分段隔离 + 凭据明文存库", "网络流量监测 SSL 证书过期 10 个月致潜伏 76 天未觉察", "迟报 40 天、高管抛股嫌疑与专属理赔网页本身存高危漏洞"] }
    ],
    causalChain: [
      { step: "资产盘点盲区 + 高危框架未打补丁", detail: "Apache Struts CVE 公开数月未更新，给外部攻击敞开正门。" },
      { step: "内网缺乏分段隔离 + 明文密码留存", detail: "黑客突破单点后横向漫游全网数据库，毫无阻力导出近 1.5 亿人隐私。" },
      { step: "解密监控 SSL 证书失效逾十个月", detail: "原本的检查性监控变成聋子和瞎子，数据被持续窃取 76 天无告警。" },
      { step: "延迟披露 + 公关外包网页低级失误", detail: "7 月发现延至 9 月才公开且高管中途减持，最终招致巨额罚款与 CEO 下台。" }
    ],
    sections: [
      {
        num: "50.1",
        titleZh: "信息安全威胁类型、三大标准（NIST/CIS/ISO）与 Equifax 复盘",
        titleEn: "InfoSec Taxonomy, Security Frameworks & Equifax Case Study",
        summary: "Figure 50.1 系统归类了企业面临的四大信息安全风险板块，包括社交工程/钓鱼、恶意载荷（木马/勒索）、网络拒绝服务（DDoS）以及内部人员误操作或恶意窃取。\n\n在网络安全落地方面，业界广泛依据三大差异化标准互为补充：\n1. **NIST 网络安全框架（NIST CSF）**：由美国商务部下属国家标准与技术研究院发布，属**自愿性框架**（非联邦强制法律），围绕**识别（Identify）、防护（Protect）、检测（Detect）、响应（Respond）与恢复（Recover）**五大核心职能打造顶层战略蓝图；\n2. **互联网安全中心关键安全控制（CIS Controls）**：由独立全球安全专家社区定期维护更新，特点是提供**具体可执行、按风险优先级严格排序的操作控制清单**，迅速响应公有云、远程办公等新兴攻击面；\n3. **ISO/IEC 27001**：唯一广泛认可的**国际认证标准**，侧重组织建立全周期信息安全管理体系（ISMS）并通过 **PDCA（计划-执行-检查-处理）戴明环**实施持续改进管理（不规定具体软件配置细则）。\n\n2017 年美国征信巨头 **Equifax 数据泄露案**（波及约 1.47 亿消费者社安号与驾照信息，总损失超 14 亿美元）集中暴露了上述所有环节的崩盘：公开的 Apache Struts 关键补丁下发数月仍遗漏老旧外网接口（识别与防护失效）；服务器之间未设防渗透横向隔离与加密，管理员账号密码以明文存储；用于监控出网加密恶意的 SSL 检查证书已**过期长达 10 个月**却无人问津（检测盲区）；黑客持续窃取 76 天直至补正证书才被意外发现；最后管理层居然压后 **40 天才公开通报**、期间数位高管卖股引起内幕交易审查，匆忙搭建的客户受灾查询专页又使用低级域外模板且隐含隐私坑——成为教科书级技术+治理+公关三重反面典型。",
        keyPoints: [
          "三大框架辨析考点：战略自愿五支柱 = **NIST CSF**；专家维护动态优先级技术控制清单 = **CIS Controls**；PDCA 认证管理体系 = **ISO/IEC 27001**。",
          "必防错误表述：“NIST CSF 是强制性法规标准”或“CIS 由美国 NIST 制定”均为错误陷阱（NIST 属自愿，CIS 由独立互联网安全中心专家制定）。",
          "Equifax 最经典三大技术教训：资产清单失控漏打补丁、缺乏网络分段与凭据明文、监测用数字证书长期过期失效。"
        ],
        figures: [
          {
            id: "fig_50_1",
            figNum: "Figure 50.1",
            titleZh: "信息安全风险核心分类图谱",
            captionZh: "原书图示：涵盖恶意攻击软件、社交欺诈、系统入侵漏洞与数据外泄通道。",
            kind: "original"
          },
          {
            id: "gen_50_equifax",
            figNum: "补充图 50.1",
            titleZh: "R50 NIST 五大职能与 Equifax 2017 泄露四重溃败映射",
            captionZh: "以 NIST CSF 五步为尺，标定 Equifax 在资产台账、补丁隔离、过期证书与危机公关全环节失效。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "ISO/IEC 27001 信息安全持续循环",
        latex: "\\text{Plan} \\longrightarrow \\text{Do} \\longrightarrow \\text{Check} \\longrightarrow \\text{Act} \\quad (\\text{PDCA / ISMS})",
        meaning: "通过计划设定目标与风控政策、执行控制部署、审计监控检查、持续纠正改进实现管理体系动态闭环。"
      }
    ],
    misconceptions: [
      {
        myth: "NIST 网络安全框架是面向金融业的美国强制性合规法律；而 ISO/IEC 27001 则详细写明了防火墙参数与代码实现。",
        reality: "恰好弄反定位！NIST CSF 是自愿采用的高层实践指南；ISO/IEC 27001 是认证级别管理体系规范（不细抠单点技术）；提供具体按优先级排序技术清单的是 CIS 控制。"
      }
    ],
    terms: [
      { zh: "NIST 网络安全框架", en: "NIST CSF", def: "美国 NIST 编制的自愿性网络安全标准，覆盖识别、防护、检测、响应、恢复五大核心职能。" },
      { zh: "CIS 关键安全控制", en: "CIS Controls", def: "互联网安全中心定期更新的按优先级排序可落地技术防御清单，针对高频常见网络攻击提供指南。" },
      { zh: "ISO/IEC 27001", en: "ISO/IEC 27001", def: "全球权威信息安全管理体系（ISMS）认证标准，强制要求遵循戴明 PDCA 环开展持续风险治理。" }
    ]
  },

  // ==================== READING 51 ====================
  {
    id: 51,
    part: 2,
    partName: "网络弹性、反洗钱、外包与合规",
    titleZh: "R51 反洗钱（AML）与反恐怖融资（CFT）稳健管理",
    titleEn: "Sound Management of Risks Related to ML and Financing of Terrorism",
    los: [
      { id: "LO 51.a", textZh: "解释巴塞尔委员会推荐的反洗钱（AML）与反恐怖融资（CFT）三道防线职责与风险为本方法（RBA）。", textEn: "Explain Basel best practices for governance and management of ML/FT risks." },
      { id: "LO 51.b", textZh: "描述客户准入政策、客户身份核验（KYC）、受益所有人（UBO）与强化尽职调查（EDD）合规标准。", textEn: "Describe customer acceptance, verification, and due diligence practices." },
      { id: "LO 51.c", textZh: "说明集团层面与跨境交易（代理行、高风险管辖区、危机 period/RegTech 监测）反洗钱防控机制。", textEn: "Explain practices for managing ML/FT risks group-wide and cross-border." }
    ],
    bigIdea: "反洗钱的核心是“风险为本（Risk-Based Approach）”与“穿透见到人（UBO）”：高风险客户与政治公众人物（PEP）配以高强度的强化尽职调查（EDD），任何机构在未独立完成本行 KYC 身份核实前绝不得开启实质业务，更不得仅以金额门槛一刀切替代风险研判。",
    mindMapNodes: [
      { title: "洗钱三阶段与风险为本", items: ["1. 放置 Placement（拆小存现金最易拦） -> 2. 离析 Layering -> 3. 归并 Integration", "核心指导方针：风险为本方法（RBA）差异化配置资源"] },
      { title: "CDD / KYC / EDD 核心铁律", items: ["开户及任何交易发生**之前**必须完成独立 KYC 身份核验", "穿透识别“最终受益所有人（UBO）”及实际控制/代表人", "严禁真正匿名账户；所谓保密编号账户亦必须完整保留真实 KYC 档案", "绝不可因客户“先前曾在某大行开户”或转入资金来自他行而免除本行 CDD"] },
      { title: "高风险主体与三道防线", items: ["高风险不等于一刀切拒客：对 PEP、跨境代理行实行高管审批下的强化尽调（EDD）", "1LoD 负责日常筛查与在职/新员工道德筛选；合规/首席 AML 官对监管汇报；3LoD 独立审计"] },
      { title: "疫情危机期与合规科技升级", items: ["监管鼓励运用机器学习等自动化监测手段抓异常洗钱行为", "严防“只按单笔固定金额门槛复核”被拆分洗钱（Smurfing）绕过"] }
    ],
    causalChain: [
      { step: "建立以风险为本（RBA）的多层级准入框架", detail: "区分低风险简化尽调（SDD）、标准尽调（CDD）与高风险强化尽调（EDD）。" },
      { step: "严格穿透核实本人、代理人与 UBO 身份", detail: "先核验后交易，独立于他行尽调，杜绝任何真实匿名户头。" },
      { step: "依托自动化模型持续监测跨境与 PEP 异动", detail: "结合客户历史行为画像动态识别异常拆分、贸易对倒与空壳网络。" }
    ],
    sections: [
      {
        num: "51.1",
        titleZh: "巴塞尔 ML/FT 三道防线分工与风险为本（RBA）原则",
        titleEn: "ML/FT Governance, Risk-Based Approach & Group Supervision",
        summary: "洗钱过程包括放置（非法现金切分注入金融系统）、离析（多层复杂跨境转移隐藏轨迹）与归并（伪装合法收益回流）三大环节。金融行动特别工作组（FATF）与巴塞尔指南奠定了全球 AML/CFT 的基石——**风险为本的方法（Risk-Based Approach, RBA）**：高风险国家、高风险产品（如代理银行服务 Correspondent Banking）及高风险客户（如外国政治公众人物 PEPs）必须投入最高等级控制；低风险客群避免无谓浪费资源。\n\n三道防线在 AML 中各司其职：\n• **第一道防线（1LoD）**：业务前沿与人力资源不仅负责第一时间排查客户交易可疑迹象，**还应负责把好雇前及在职员工背景与道德操守筛选**（防止内鬼协助洗钱）；\n• **第二道防线（2LoD）**：**首席反洗钱/反恐怖融资合规官（Chief AML/CFT Officer）**统筹全行与集团层 AML 政策协调、合规指导以及充当对金融情报机构（FIU）报告可疑交易报告（SAR）及应对监管检查的关键窗口（注意：首席 AML 官属于战略政策与督导层，**不能每天代替一线网点承担每一笔日常交易监测执行**；独立 CORF 亦不负责员工筛选）；\n• **第三道防线（3LoD）**：内外部审计师定期独立评估银行 AML 控制网是否健全合规并经受穿透测试。",
        keyPoints: [
          "常考误区 1：谁负责筛选拟招/在职员工职业道德？**一线业务部门与 HR（第一道防线）**，不是企业风险部门（CORF）或首席 AML 官！",
          "常考误区 2：绝不能设定一个单一绝对交易额（如只查超过 1 万美元的交易）作为唯一监测准则，犯罪分子极易拆分小额交易（Smurfing）轻松规避。",
          "监管对特殊危机态度（LO 51.c）：即使在疫情危机期间，监管依然坚决反对放松 KYC 与对外国 PEP 的强化尽调，且大力鼓励使用**先进自动化数据分析/机器学习技术**追踪异常行为。"
        ]
      },
      {
        num: "51.2",
        titleZh: "客户接受、KYC 核验与强化尽调（EDD）硬性底线",
        titleEn: "Customer Acceptance, Verification, UBO & EDD",
        summary: "在客户准入（Onboarding）与持续尽调方面，教材设立了几道**绝对不可妥协的高压红线**（多道题重复围绕下列情景考核）：\n1. **交易发生前必须核验完毕**：即使客户以前已在一家声誉极佳的同业大行开户、或者转入资金来自标准严格的同行，**本行在允许进行任何交易之前，仍必须独立完成本行的身份识别与核实（KYC）**，绝不能直接信赖或跳过重复核验；\n2. **高风险客户（与 PEP）不是一刀切拒绝，而是强化尽调（EDD）**：如 Jack Ryan 或 Erik 被识别为高风险客户，或遇到政治公众人物（PEP）及其亲属密切关系人，银行并非一律拒之门外（无差别“去风险化 De-risking”不可取），而必须升级执行**强化尽职调查（EDD）**——深挖资金与财富真实来源并呈交高级管理层审批后方可在严格监控下服务；\n3. **穿透识别受益所有人（UBO）**：CDD 必须涵盖潜在客户本人、**账户背后的最终自然人受益所有人（Beneficial Owners）**以及**代表客户签署或操作账务的授权代表（Persons acting on their behalf）**；\n4. **绝对禁止真正匿名账户**：不得为拒绝透露身份、坚持匿名者开立账户。实践中部分司法管辖区存在的“保密编号账户（Numbered Accounts）”在法律上**绝不是匿名账户**——银行合规部必须同样留存全套可查核的真实 KYC 档案且保证能被内审和监管随时调阅。",
        keyPoints: [
          "必杀技汇总：看到“在另一家信誉好银行已有户所以跳过尽调/归为低风险” -> **大错**；看到“PEP 所以风险低免筛查” -> **大错**；看到“高风险所以必须完全拒客” -> **大错（应作强化尽调 EDD）**；看到“保护隐私可开真匿名账户或把编号账户当作匿名用” -> **大错**！",
          "正面必选金句：尽职调查覆盖“客户本人 + 受益所有人 UBO + 授权代表”；任何实质交易前必须先完成身份识别与验证；坚持风险为本（RBA）。"
        ],
        figures: [
          {
            id: "gen_51_aml_cdd",
            figNum: "补充图 51.1",
            titleZh: "R51 洗钱三阶段演进路径与三层级尽职调查（SDD/CDD/EDD）",
            captionZh: "对照“放置-离析-归并”链条，厘清常规尽调与针对 PEP/高风险辖区的强化尽调要求。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "风险为本尽调强度映射",
        latex: "\\text{Control Rigor} \\propto \\text{ML/FT Risk Score} \\implies \\text{SDD} < \\text{CDD} < \\text{EDD}",
        meaning: "依据客户背景、PEP 属性、行业现金流、产品复杂性与高危地域，动态匹配由简化到强化的尽职调查级别。"
      }
    ],
    misconceptions: [
      {
        myth: "既然客户转过来的款项源自另一家同样遵守反洗钱法规的大型信誉银行，本行无需浪费成本再重复做客户尽职调查。",
        reality: "违反巴塞尔原则！每家金融机构必须独立履行本行 KYC 法律责任并亲自核实客户、代理人及最终受益所有人。"
      },
      {
        myth: "对于被识别为高风险的客户（如政治公众人物），金融机构必须一律拒绝开户以避免监管麻烦。",
        reality: "监管反对盲目一刀切“去风险化”；正确合规做法是实施强化尽职调查（EDD，查核财富与资金来源+高管批复+高频交易监视）。"
      }
    ],
    terms: [
      { zh: "最终受益所有人", en: "Ultimate Beneficial Owner (UBO)", def: "在幕后实际拥有或控制客户法人实体/账户、并最终享有经济收益的自然人，尽调必须穿透核实。" },
      { zh: "政治公众人物", en: "Politically Exposed Person (PEP)", def: "目前或曾任境内外重要公职的个人及其直系亲属与密切关系人，因潜在腐败涉洗钱风险须强制执行 EDD。" },
      { zh: "保密编号账户", en: "Confidential Numbered Account", def: "对外交易显示代号以保护正常商业保密，但银行后台必须完整执行全套 KYC 档案存档，绝非允许匿名的非法账户。" }
    ]
  },

  // ==================== READING 52 ====================
  {
    id: 52,
    part: 2,
    partName: "网络弹性、反洗钱、外包与合规",
    titleZh: "R52 金融犯罪欺诈、机器学习反洗钱与 USAA 案例",
    titleEn: "Case Study: Financial Crime and Fraud",
    los: [
      { id: "LO 52.a", textZh: "描述金融机构运用监督与无监督机器学习建立金融犯罪与欺诈防控框架的核心要素、优势与挑战。", textEn: "Describe elements of a control framework and ML applications to manage fraud and crime." },
      { id: "LO 52.b", textZh: "总结美国联合服务汽车协会银行（USAA FSB）监管处罚案暴露的反洗钱合规控制缺陷及治理教训。", textEn: "Summarize regulatory findings and lessons from the USAA case study." }
    ],
    bigIdea: "前沿算法不能替代扎实内控！一方面，金融业采用监督学习（大幅压缩静态规则 >90% 误报率）和无监督学习/图神经网络（挖掘未知团伙）；另一方面，USAA 联邦储蓄银行惨遭 OCC/FinCEN 联手重罚深刻证明：如果业务高速狂奔却长期敷衍整改监管发现的系统警报积压与合规缺口，任何名牌声誉都会遭到严厉问责。",
    mindMapNodes: [
      { title: "欺诈与金融犯罪管控要素", items: ["内部合规风控与交易监控系统覆盖率", "及时准确提交可疑活动报告（SAR）", "高质量可信数据（实体解析 Entity Resolution）"] },
      { title: "机器学习双引擎应用", items: ["监督学习：依据过往调查闭环 SAR 标签训练，大幅消减误报（False Positives）", "无监督学习 & 社交网络图谱：不依赖历史标签，聚类挖掘未知新型作案/洗钱网络", "技术挑战：监管可解释性（黑箱质疑）、极端样本不平衡与模型漂移"] },
      { title: "USAA 联邦储蓄银行（FSB）案例复盘", items: ["事实：业务规模急速膨胀而内部 AML 治理与 IT 基础设施脱节", "核心罪状：长期未能纠正监管早已指出的可疑交易监控与 SAR 报告控制漏洞", "教训：对监管 MRA（亟待整改事项）绝不可反复拖延空头承诺"] }
    ],
    causalChain: [
      { step: "静态规则反洗钱触发海啸级误报（False Positives）", detail: "90% 以上人工调查成本消耗在无辜正常交易，导致真犯罪被海量积压警报淹没。" },
      { step: "部署监督学习 + 图算法提质增效", detail: "重排警报优先级并揭露隐蔽关联团体，同时配套模型验证防黑箱偏见。" },
      { step: "警钟（USAA 案）：高速扩张忽视基础设施与整改落地", detail: "积压预警、评级模型不完备与拖延执行 MRA 导致 OCC 与 FinCEN 数千万美元连续重罚。" }
    ],
    sections: [
      {
        num: "52.1",
        titleZh: "机器学习防欺诈反洗钱框架与 USAA 案例深度解析",
        titleEn: "ML Crime Control Framework & USAA Regulatory Case Study",
        summary: "传统反洗钱与防欺诈监测极度依赖静态专家规则（例如“单日跨境转入超 5 万触发预警”），结果是误报率往往高达 90%–98%，耗费大量人工审核并仍让狡猾犯罪者分拆绕过。现代控制框架广泛引入机器学习两大路径：（1）**监督学习（Supervised Learning）**利用大量既往经人工排查确认“是否提交 SAR 或确认为欺诈”的历史带标签样本，优化模型权重大幅过滤无谓误报、聚焦高危线索；（2）**无监督学习（Unsupervised Learning）**及**图网络分析（Graph Analytics）**在没有先验已知黑名单的前提下，自动聚类异常账户交易路径，揭示新型复杂资金对倒网和隐形团伙。然而算法推广同样面对**可解释性不足（需向监管交代拒绝或报 SAR 的客观依据）**、洗钱样本占比极低导致的类别不平衡以及作案手段演化引发的**概念漂移（Concept Drift）**。\n\n**美国联合服务汽车协会（USAA FSB）案例**（LO 52.b 核心考题）：USAA 原以服务现役与退役美军家庭享有崇高口碑，但其在扩张客群过程中，未能同步按体量扩大合规部门团队与更新陈旧监控系统。最终 OCC 与 FinCEN 联合对其处以重罚并发布同意令——**最根本处罚事由在于：USAA 在相当长的一段时间内，多次违背向监管做出的整改承诺，始终未能切实纠正监管早已查明的内部控制缺陷、可疑交易监测失灵、大量未处理预警积压以及 SAR 漏报迟报问题**（切记区别富国银行虚假开户案与高盛 1MDB/巴克莱 LIBOR 等案件）。",
        keyPoints: [
          "必考人物案件对照记住：Equifax = 漏洞未打补丁/过期 SSL 证书致 1.47 亿泄露；**USAA = 长期未修复监管查实的可疑交易监控与 SAR 报告重大缺陷**；Capital One = 云服务商前员工侵入窃密；富国银行 = 业绩激进开假账户。",
          "机器学习在 AML 中最大痛点收益：降低静态阈值海啸般的误报（False Positives），并靠无监督学习发现“从未见过的新型洗钱形态”。"
        ],
        figures: [
          {
            id: "gen_52_ml_usaa",
            figNum: "补充图 52.1",
            titleZh: "R52 机器学习反洗钱闭环架构 vs USAA 合规教训",
            captionZh: "对比监督/无监督智能反欺诈范式，并归纳 USAA 因忽视基础建设和拖延修复监管缺失而遭重罚的启示。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "反洗钱警报精确度与误报率权衡",
        latex: "\\text{Precision} = \\frac{\\text{TP}}{\\text{TP} + \\text{FP}}, \\quad \\text{Recall} = \\frac{\\text{TP}}{\\text{TP} + \\text{FN}}",
        meaning: "TP 为查实真洗钱/欺诈（需保障极高召回率 Recall 防漏网 FN），FP 为误报（ML 旨在压缩巨大分母 FP 提升审核效能）。"
      }
    ],
    misconceptions: [
      {
        myth: "USAA 银行遭遇天价罚款是因为其高管亲自协助海外毒枭集团洗钱十亿美元，或者员工虚开了上百万虚假信用卡账户。",
        reality: "USAA 并非因主动恶意洗钱或虚假开户被罚，而是因为业务暴涨却长期怠慢内部 AML 基建投入，导致监管多次指出的可疑交易监控系统与 SAR 上报缺陷长期未按期整改。"
      }
    ],
    terms: [
      { zh: "可疑交易报告", en: "Suspicious Activity Report (SAR)", def: "金融机构发现疑似洗钱、欺诈或违法交易后向本国金融情报机构（如 FinCEN）秘密报送的法定报告。" },
      { zh: "误报率", en: "False Positive Rate", def: "反洗钱系统中正常合规客户行为却错误触发警报的比例，是传统静态规则系统效率低下的主要痛点。" }
    ]
  },

  // ==================== READING 53 ====================
  {
    id: 53,
    part: 2,
    partName: "网络弹性、反洗钱、外包与合规",
    titleZh: "R53 外包风险管理与服务合同条款设计",
    titleEn: "Guidance on Managing Outsourcing Risk",
    los: [
      { id: "LO 53.a", textZh: "解释银行将业务活动外包给第三方或跨境服务提供商所引发的主要操作、合规与集中度风险。", textEn: "Explain how risks arise through outsourcing activities to third parties." },
      { id: "LO 53.b", textZh: "说明选择供应商之前应实施的全面尽职调查要点（财务健康、第三方审计报告 SOC、激励与连续性）。", textEn: "Explain how financial institutions should perform due diligence." },
      { id: "LO 53.c", textZh: "阐述外包书面合同中发包银行与服务提供商（Outsourcer）各自必载的核心权利、责任与退出保障条款。", textEn: "Describe topics and provisions in outsourcing service agreements." }
    ],
    bigIdea: "工作与执行流程可以外包，但对客户、股东与监管的终极法律问责永远不能外包！谨慎管理外包须做到“事前深度尽调（审查独立 SOC 审计报告与薪酬激励） + 合同严密契约（明确定义违约补救与退出权、要求服务商投保、保障银行审计与审阅其应急预案权） + 事后防集中度及锁定陷阱”。",
    mindMapNodes: [
      { title: "外包衍生核心风险", items: ["操作与数据泄露（不直接引发宏观“国家风险”除非涉及主权/外汇冻结，注意题辨）", "声誉与合规监管连带责任", "集中度风险（极少数云巨头/核心软件独占多银行）与次级分包（第四方）", "服务商财务破产与技术锁定效应（Vendor Lock-in）"] },
      { title: "事前尽职调查（Due Diligence）", items: ["财务稳健度与历史履约声誉", "审阅其全部公开的独立第三方审计报告（如 SOC 1/SOC 2）", "审查供应商员工激励机制——防止纯按推销佣金刺激诱导不当销售", "验证应急计划（BCP/DRP）有效性"] },
      { title: "合同核心权责条文", items: ["服务范围、KPI 与 SLA（服务水平协议）违约罚则", "清晰界定“违约事件”及终止前合理补救整改窗口（Cure Period）", "发包银行对供应商的审计检查权 & 审阅测试供应商 BCP 权（无逆向审计银行权！）", "服务提供商须自行购买足够商业保险并提交保单证明", "次级分包严格限制（须先获银行书面许可）与平稳终止退出衔接机制"] }
    ],
    causalChain: [
      { step: "业务外包追逐效率与专长（云/CRM/营销）", detail: "丧失物理直控权与透明度，增加合规监管检查难度与退出迁移壁垒。" },
      { step: "落地全面尽调（审读 SOC 报告 + 薪酬隐患排雷）", detail: "核验供应商资产负债稳健度、信息安全水平并禁止纯高佣金推销激励。" },
      { step: "签署刚性合同（SLA + 审计权 + 保单 + 违约补救）", detail: "锁定服务商购保义务、银行审阅供应商 BCP 权与和平交接退出通道。" }
    ],
    sections: [
      {
        num: "53.1",
        titleZh: "外包风险版图、供应商尽职调查与合同双方权责边界",
        titleEn: "Outsourcing Risks, Due Diligence & Contractual Provisions",
        summary: "金融机构常将 IT 运维、软件研发、客户服务乃至金融产品营销等外包予具备规模或专长优势的第三方。这虽降低成本却放大操作风险、法律与监管合规风险以及业界高度警惕的**集中度风险（全行业仰赖极少数公有云巨头造成单点崩溃放大）**。需辨析一个常考细微概念：若一家美国银行把客户数据外包给法国服务公司且对方计算机故障导致数据意外泄漏，直接爆发的是**操作、合规与法律风险**，而非直接相关的国家主权风险（Country Risk）。\n\n在**尽职调查（LO 53.b）**阶段，银行应当：（1）全面审查供应商所有可获得的**第三方独立审计报告（如 SOC 1/2 鉴证）**与内部控制成熟度；（2）对于代理营销银行产品的服务商，银行应重点检验其一线代表的**薪酬激励结构**——切忌纯粹依靠高额销售提成佣金激励，以免诱发严重误导销售（与富国银行同理）；（3）虽然银行须合理隔离敏感系统边界，但业务外包本身需要受控访问授权并检查供应商的业务连续性预案。\n\n在**外包书面合同条款（LO 53.c）**中，高频考题着重考察**“哪项属于发包银行权利/义务 vs 哪项属于外包服务提供商（Outsourcer）义务”**：\n• **服务提供商（Outsourcer）核心义务**：（1）必须自行购买足额职业责任险、网络及商业保险，并**向发包银行提供有效的保险证明**；（2）制定和维护其自身的业务连续性与灾难恢复计划（DRP），并配合银行查阅测试；（3）未经银行事先书面批准，**不得擅自再分包或随意修改分包条款**。\n• **发包银行核心权责**：（1）银行保留随时对服务商实施监督及现场/远程审计的权利（**合同绝不会给予供应商反向平等审计银行内部财务运营的权利！**）；（2）负责审查服务提供商针对突发事件的应急预案与 BCP；（3）在协议中**清晰定义违约事件（Events of Default）**、在正式解约前给予合理的违约补救窗口期，以及保留无法补救时的立即终止权与数据平滑迁出销毁保护。",
        keyPoints: [
          "合同权责高频陷阱排雷（见真题多次变换角度提问）：**供应商**有义务购买足额保险并交保单证明；**银行**有权审阅并测试供应商的应急预案、有权审计供应商（绝无“供应商也有权审计银行”的对称条款！）。",
          "外包营销尽调细节：审核供应商所有第三方审计报告 + 严防纯高比例佣金销售激励引发误导销售合规灾难。"
        ],
        figures: [
          {
            id: "gen_53_outsourcing",
            figNum: "补充图 53.1",
            titleZh: "R53 外包管理四阶段全生命周期与核心风险聚焦",
            captionZh: "总结外包尽调、合同刚性条款、SOC/BCP 持续监督、退出防锁定与集中度/第四方渗透治理。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "外包问责不灭定律",
        latex: "\\text{Operational Execution} \\xrightarrow{\\text{Outsource}} \\text{Vendor}, \\quad \\text{Regulatory Accountability} \\equiv \\text{100\\% Bank}",
        meaning: "执行流程与部分经济损失可依约分摊至服务商，但面向客户赔偿与监管最终法律责任永远百分百留在本机构。"
      }
    ],
    misconceptions: [
      {
        myth: "既然我们签合同明确把贷款营销与数据托管权全部移交给专业第三方供应商，那么以后出事由对方独立担责，银行也可给对方对称的互审权显示公平。",
        reality: "监管绝不免除银行终极责任；外包合同是不对等风控契约：银行有权审计供应商并强迫其买保险及禁止擅自转包，绝无允许供应商反向审计银行资产运营的道理。"
      }
    ],
    terms: [
      { zh: "服务水平协议", en: "Service Level Agreement (SLA)", def: "外包合同中量化界定服务响应时间、可用率达标线、故障违约罚金与解约触发标准的约束性附录。" },
      { zh: "厂商锁定效应", en: "Vendor Lock-In", def: "因专有技术架构依赖、数据迁移高成本或缺乏退出替代方案，导致银行对某单一外包商陷入被迫忍受涨价或低质的被动状态。" }
    ]
  },

  // ==================== READING 54 ====================
  {
    id: 54,
    part: 2,
    partName: "网络弹性、反洗钱、外包与合规",
    titleZh: "R54 第三方风险管理（TPRM）与 Capital One 云泄密案例",
    titleEn: "Case Study: Third-Party Risk Management",
    los: [
      { id: "LO 54.a", textZh: "说明依赖第三方（及第四方供应链）产生的隐蔽漏洞、级联风险及全球 TPRM 全生命周期控制要求。", textEn: "Explain how third-party risks arise and best practices in TPRM." },
      { id: "LO 54.b", textZh: "分析 SolarWinds 与 Capital One 2019 等典型第三方灾难案例的致因与深刻风控教训。", textEn: "Describe lessons learned from the presented TPRM case studies." }
    ],
    bigIdea: "即使核心银行自身铜墙铁壁，一条失守的“第三方外包软件”或一个疏漏配置的“公有云账户”都能在数小时内击穿整个机构。2019 年 Capital One 逾 1 亿客户资料遭云供应商前员工利用错误配置权限窃取，正是忽视供应链纵深防御（第四方/权限最小化）的标志性代价。",
    mindMapNodes: [
      { title: "第三方（TPRM）与第四方穿透", items: ["维护完整分级清单（区分关键业务支撑 vs 普通外包）", "追踪次级分包商（第四方，如通用云计算底座/开源软件库）", "软件供应链投毒（如 SolarWinds 补丁渠道植入木马）"] },
      { title: "Capital One（第一资本）2019 泄密案", items: ["作案者：其云服务商（AWS）的前任工程师利用公网错配漏洞", "技术突破口：错误的 Web 应用防火墙（WAF）权限与元数据窃取", "直接后果：逾 1 亿名美加信用卡申请者个人隐私数据遭盗取、天价罚款"] },
      { title: "TPRM 治本举措", items: ["公有云共同责任模型边界厘清（云厂商管云本身安全，银行管云上配置与加密！）", "最小权限原则与关键日志异常外传监控", "常态化模拟“最关键云商突然断供”的退出逃生演练"] }
    ],
    causalChain: [
      { step: "上云与购买第三方软件形成复杂供应链依赖", detail: "自身防火墙边界延伸到第三方云端实例与上游供应商代码库。" },
      { step: "云端误配置（Capital One）或更新源污染（SolarWinds）", detail: "云商前员工看穿错误防火墙授权，如入无人之境提取海量敏感个人数据。" },
      { step: "确立 TPRM 分级生命周期与“云上安全自责”", detail: "建立关键供应商+第四方映射清单、强化加密/权限复核并审计控制实效。" }
    ],
    sections: [
      {
        num: "54.1",
        titleZh: "第三方/第四方供应链透视与 Capital One 案例解析",
        titleEn: "TPRM Lifecycle, Fourth-Party Risk & Capital One Case Study",
        summary: "当代金融业的运营高度依赖云厂商、第三方支付枢纽、征信接口乃至底层开源组件，使得攻击路径迅速外溢至**第三方（Third-Party）**乃至第三方背后所依赖的**第四方（Fourth-Party）**。比如 **SolarWinds 事件**中，黑客攻入软件开发商更新服务器，借由正版签名升级补丁将木马分发至全球上万家金融机构和政府内网。\n\nFRM 教材及题库重点考察 **2019 年第一资本银行（Capital One）重大数据泄露事件**（约 1.06 亿美加客户信用申请与敏感资料被窃，直接罚款加和解费用高达数亿美元）：经查，本次事件并非外部随机黑客暴力硬破银行本地机房，也不是中心机房起火，而是**Capital One 所依赖的公有云服务提供商的一名前任技术人员，利用 Capital One 云服务器上配置错误的 Web 应用防火墙权限与服务器端请求伪造漏洞，侵入存储库并大规模盗取客户机密信息**。此案揭示两条核心警示：其一，哪怕把服务搬到顶级云端，采用**共同责任模型（Shared Responsibility Model）**时，“云端数据加密配置、IAM 权限最小化与 WAF 策略核验”责任仍在银行自己手里；其二，对于能接触敏感数据或承接核心服务的供应商员工（含离职人员残留知识与技术探针能力），必须实施持续穿透式安全监控与配置基线自动合规审查。",
        keyPoints: [
          "必背事实答案：Capital One 巨额损失核心原因 = **其（云）服务提供商的一名前员工侵入存储在供应商云平台上的 Capital One 个人客户信息数据库并窃取大量资料**（绝非定价模型错误或机房失火）。",
          "云上责任边界黄金法则：云服务商只保证底层硬件和云基础设施平台安全（Security OF the Cloud），银行必须自行负全责保证自己在云上存放数据、访问权限和防火墙配置的安全（Security IN the Cloud）。"
        ],
        figures: [
          {
            id: "gen_54_tprm",
            figNum: "补充图 54.1",
            titleZh: "R54 第三方风险管理（TPRM）与第四方级联传染映射",
            captionZh: "展示“银行 -> 核心第三方 -> 多重第四方（公有云/开源库）”级联风险路径与合同控制闭环。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "公有云安全责任共担边界",
        latex: "\\text{Total Cloud Risk} = \\underbrace{\\text{Infra Risk}}_{\\text{云商负责}} + \\underbrace{\\text{Misconfiguration \\& IAM Risk}}_{\\text{发包银行全责（如 Capital One）}}",
        meaning: "即使公有云底座安全无虞，使用方配置错误仍会导致彻底的数据防线洞穿。"
      }
    ],
    misconceptions: [
      {
        myth: "只要把数据和系统全盘迁上大型科技巨头的公有云，云服务商就会包揽全部信息安全配置和客户数据失窃责任。",
        reality: "Capital One 事件血泪证明：云上实例防火墙、身份权限与数据加密配置归客户银行自己控制，云服务商前员工亦可利用银行自身配置疏失突破库房。"
      }
    ],
    terms: [
      { zh: "第四方风险", en: "Fourth-Party Risk", def: "金融机构的直接外包供应商所进一步依赖的下游分包商、公有云底盘或软件元件带来的间接级联隐患。" },
      { zh: "公有云共担模型", en: "Shared Responsibility Model", def: "区分云服务商负责底层设施韧性、用户机构负责云上系统权限配置与数据保护的权责契约。" }
    ]
  },

  // ==================== READING 55 ====================
  {
    id: 55,
    part: 2,
    partName: "网络弹性、反洗钱、外包与合规",
    titleZh: "R55 投资者保护法规、市场操守与经典处罚案例",
    titleEn: "Case Study: Investor Protection and Compliance Risks",
    los: [
      { id: "LO 55.a", textZh: "概述全球重大投资者保护与市场合规监管法案（欧盟 MiFID / MiFID II、美国多德-弗兰克法案、最佳执行规定）。", textEn: "Summarize key investor protection regulations." },
      { id: "LO 55.b", textZh: "复盘瑞银（ARS 不当销售）、德银证券（最佳执行违约）与摩根大通（9.2 亿美元幌骗交易）三大违法案启示。", textEn: "Describe lessons from investor protection and compliance violation cases." }
    ],
    bigIdea: "交易不诚实与产品错销最终必定反噬巨额利润。欧盟 MiFID II 从披露、产品治理到适当性全面把关投资保护，美国多德-弗兰克法案亦设立了强力 CFPB 消费者局；监管惩罚性罚款的设计宗旨在于**大幅高于违法所得**形成强烈威慑，使机构在摩根大通“幌骗案”、德银“订单路由违约案”中付出数倍惨重代价。",
    mindMapNodes: [
      { title: "核心投资者保护法规", items: ["MiFID（欧盟）：引入交易前透明度要求、最佳执行原则", "MiFID II：扩充产品治理、独立投顾规范、限制仅向合适目标客群营销", "多德-弗兰克法案：既控系统性风险，又设 CFPB 强力强化金融消费者保护"] },
      { title: "三大合规违法经典案例", items: ["瑞银（UBS 2008）：把有流动性枯竭隐患的“拍卖利率证券（ARS）”虚伪吹嘘为“安全现金等价物”", "德意志银行证券（Deutsche Bank）：间接订单路由拖累市价单成交延迟率降低，违背最佳执行", "摩根大通（JP Morgan 2020）：金属与美债期货“幌骗交易（Spoofing）”制造虚假买卖压，遭 CFTC 罚 9.2 亿美元"] },
      { title: "监管处罚威慑逻辑", items: ["惩罚性罚款不仅没收非法所得，更要求罚金显著高于非法获利以破除侥幸套利", "要求独立合规官具备新产品审查一票保留权与直达董事会通路"] }
    ],
    causalChain: [
      { step: "短视逐利或忽视对客户最佳实践义务", detail: "诱导客户错买高风险非流动品种（ARS）、劣质订单路由吃回扣或高频虚挂虚假大单操纵价格。" },
      { step: "监管调查与天价惩罚性罚金（如 9.2 亿美元）", detail: "执法原则确保合规成本与声誉打击远超任何短暂交易赚头。" },
      { step: "推动 MiFID II 产品适当性与合规治理升级", detail: "实行全生命周期产品目标客群匹配、最佳执行独立监测及打击电子异常挂撤单。" }
    ],
    sections: [
      {
        num: "55.1",
        titleZh: "投资者保护法规图谱（MiFID / Dodd-Frank）与三大合规案例",
        titleEn: "Investor Protection Rules & Classic Compliance Enforcement Cases",
        summary: "投资者保护与市场诚信合规是操作风险中 CPBP 赔付最大金额的核心来源。\n• **法规架构（LO 55.a）**：欧盟 **MiFID** 率先确立了股票交易前透明度与最佳执行准则，推动市场效率并保障投资人；随后的 **MiFID II** 将保护范围推向纵深，设立强制性产品治理框架（要求产品设计者明确界定目标市场客群并严格监控确保**金融产品仅向合适客户营销销售**）以及严控独立投资建议利益冲突；美国 **《多德-弗兰克法案（Dodd-Frank Act）》**绝非仅仅瞄准“大而不倒”的系统性风险，其第十编更是专门成立了**消费者金融保护局（CFPB）**，重塑了零售金融产品透明披露与消费者护城河。\n• **三大必背判例复盘（LO 55.b）**：\n  1. **瑞银证券（UBS, 2008）**：将结构复杂且在流动性抽离时无法按时拍卖赎回的**拍卖利率证券（Auction-Rate Securities, ARS）**误导性宣传包装成安全无虞的“现金等价物”出售给客户（绝非宣传成“企业债或股票产品”），危机时市场冻结引发巨额和解与监管罚金；\n  2. **德意志银行证券（Deutsche Bank Securities）**：采用迂回**间接订单路由（Indirect Order Routing）**机制处理客户委托，导致市价单（Market Orders）成交出现严重延迟和成交率滑坡，在明确收到性能不佳反馈后仍拒不及时修订路由安排，违背监管“最佳执行（Best Execution）”原则而被重罚；\n  3. **摩根大通（JP Morgan, 2020）**：因部分贵金属（黄金等）及美国国债期货交易员多年频繁实施**“幌骗交易（Spoofing）”**——即通过高频算法先迅速挂入无意图真正成交的巨额买/卖指令、人为制造虚假市场供需假象诱导价格波动，待另一侧真实订单成交牟利后即刻瞬间撤单——遭到美国 CFTC/DOJ 等联合处以创纪录的 **9.2 亿美元**巨额和解罚款！\n此外须切记监管铁律：**作为最佳实践，惩罚性罚款必须设在“显著超过违法所得收益”的高位（绝不是“不超过所得收益”）**，方能真正形成震慑。",
        keyPoints: [
          "必考法规陷阱：问到多德-弗兰克法案时，如果某个选项宣称“主要专注降低系统性风险，因此**不含**消费者保护条款” -> 必错（恰好相反，它极重消费者保护）！",
          "三大案张冠李戴排雷（考题最爱混搭公司与罪名）：**瑞银** = 拍卖利率证券（ARS）伪装成现金等价物（非股票！）；**德银证券** = 间接订单路由违背最佳执行；**摩根大通** = 贵金属/美债期货市场“幌骗”（非美股市场！）。",
          "监管处罚量刑原理：罚款一定要明显“高于（大于）”不当收益，起到强震慑效果。"
        ],
        figures: [
          {
            id: "gen_55_compliance",
            figNum: "补充图 55.1",
            titleZh: "R55 合规风险管理三步闭环与监管容忍度澄清",
            captionZh: "展示法规动态追踪、内部政策红线落地、抽查监测及破除“一概零容忍”误区的现代合规观。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "监管惩罚威慑经济学条件",
        latex: "\\text{Expected Penalty} = P(\\text{Detection}) \\times \\text{Fine} \\gg \\text{Illicit Trading Gain}",
        meaning: "唯有罚金显著超出违法净收益（考虑被查获概率），机构高层与交易台才不会把违规罚单当成“日常营业成本”。"
      }
    ],
    misconceptions: [
      {
        myth: "多德-弗兰克法案纯粹是针对银行业宏观系统性风险与太倒不得的资本改革，并不含消费者保护措施；而监管惩罚性罚款应“不超过”违法收益以保公平。",
        reality: "大错特错！Dodd-Frank 设立 CFPB 专门强化消费者保护；而惩戒罚款只有“大幅超越”不法得利，才能在经济学上扼杀违规激励。"
      }
    ],
    terms: [
      { zh: "幌骗交易", en: "Spoofing", def: "在电子撮合市场迅速挂出无成交意愿的虚假大单诱导价差后极速撤单获利的非法操纵欺诈策略。" },
      { zh: "最佳执行", en: "Best Execution", def: "经纪商与做市商在执行客户订单时，必须综合价格、速度、成交概率考量并定期审查路由以争取最有利结果。" },
      { zh: "拍卖利率证券", en: "Auction-Rate Securities (ARS)", def: "依托周期性荷兰式拍卖重设利率的长久期债务工具；一旦拍卖流拍即丧失流动性（2008 暴雷核心导火索之一）。" }
    ]
  }
);
