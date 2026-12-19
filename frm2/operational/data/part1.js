window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 42 ====================
  {
    id: 42,
    part: 1,
    partName: "操作风险治理与核心框架",
    titleZh: "R42 操作风险与经营弹性导论",
    titleEn: "Introduction to Operational Risk and Resilience",
    los: [
      { id: "LO 42.a", textZh: "描述操作风险管理（ORM）框架，并评估操作风险资本、内部控制与业务连续性在框架中的角色。", textEn: "Describe an operational risk management framework and assess the role of operational risk capital, controls, and business continuity." },
      { id: "LO 42.b", textZh: "阐述《巴塞尔协议 II》七大操作风险事件类别并能准确识别现实损失案例归属。", textEn: "Describe the seven Basel II event risk categories and identify examples." },
      { id: "LO 42.c", textZh: "解释操作风险敞口与损失分布特征（高度异质、特定性、右偏厚尾、大额尾部与大量高频低额事件）。", textEn: "Explain characteristics of operational risk exposures and loss distributions." },
      { id: "LO 42.d", textZh: "阐述经营弹性（Operational Resilience）及其与传统风控的差异、核心构建要素及全球主要监管要求（英国 FCA/PRA、美国、BCBS 七原则）。", textEn: "Describe operational resilience, its building blocks, and international regulatory guidance." }
    ],
    bigIdea: "操作风险是“人员、内部流程、信息系统不完善/失灵及外部事件”引发损失的风险（包含法律风险，但明确排除战略与声誉风险）。传统资本计量只能事后吸收财务损失，而现代“经营弹性”进一步要求机构识别关键业务服务、设定最大可容忍中断界限（冲击容忍度），确保极端冲击下重要社会金融功能不瘫痪。",
    mindMapNodes: [
      { title: "三大防护支点", items: ["风险资本（吸收罕见极端损失）", "内部控制（预防/检查高频常规差错）", "业务连续性与危机管理（抵御外生冲击）"] },
      { title: "巴塞尔七大事件分类", items: ["欺诈类：内部欺诈 IF / 外部欺诈 EF", "流程与客户：CPBP（金额最高） / EDPM（频率最高）", "员工资产系统：EPWS / DPA / BDSF"] },
      { title: "损失分布特征", items: ["高度异质性 Heterogeneous", "强特定性 Idiosyncratic（非系统关联低）", "显著右偏与厚尾（小额高频 + 尾部巨亏）"] },
      { title: "经营弹性五大支柱", items: ["识别重要业务服务与端到端依赖映射", "设定冲击容忍度（Impact Tolerance）", "情景测试、第三道/外包联动与应急恢复"] }
    ],
    causalChain: [
      { step: "流程/人员/系统或外生漏洞", detail: "内控薄弱、恶意欺诈、软件缺陷或极端外部灾害潜伏。" },
      { step: "损失发生（高频低损 vs 极端尾部）", detail: "日常 EDPM/外部欺诈造成常规成本；极端违规交易、网络瘫痪或 CPBP 罚款摧毁资本。" },
      { step: "关键业务服务中断外溢", detail: "支付清算、存贷取现中断引发挤兑与系统性市场诚信受损。" },
      { step: "资本 + 内控 + 经营弹性协同治本", detail: "以 ORM 治理降频率、SMA 资本兜底损失、冲击容忍度守住服务连续底线。" }
    ],
    sections: [
      {
        num: "42.1",
        titleZh: "操作风险定义、管理框架与巴塞尔七大事件分类",
        titleEn: "Operational Risk Framework & Seven Basel Event Categories",
        summary: "巴塞尔委员会将操作风险定义为由不完善或失效的内部流程、人员、系统以及外部事件引起损失的风险。该定义包含法律风险（监管罚款、违约诉讼），但明确排除战略风险和声誉风险（声誉受损往往是操作损失的二次衍生后果）。有效的操作风险管理框架（ORM）统筹风险治理（三道防线）、风险识别评估（RCSA/流程映射）、内部控制、信息系统保障、损失数据采集与资本计提三大支点：常规高频小额损失通过日常内控消除并用产品定价消化预期损失（EL）；罕见严重事件依赖经济资本与监管资本吸收非预期损失（UL）；系统与外部巨灾依赖业务连续性管理（BCP）。\n\n《巴塞尔协议 II》把操作风险损失严格划分为 7 个一级类别：1. 内部欺诈（IF）：如霸菱银行李森、法兴银行凯维埃尔、瑞银阿多博利未经授权衍生品违规交易；2. 外部欺诈（EF）：外部黑客窃密、伪造票据、第三方诈骗；3. 雇佣实践与工作场所安全（EPWS）：劳工歧视赔偿、工伤、薪酬纠纷；4. 客户、产品与商业实践（CPBP）：富国银行虚假账户、次贷不当销售（MBS）、LIBOR 操纵、反洗钱巨额监管罚单——**2014 至 2019 年间给大型银行造成单笔与累计最大金额损失**；5. 实物资产损害（DPA）：火灾、飓风、9/11 恐怖袭击损毁网点大楼；6. 业务中断与系统故障（BDSF）：IT 升级瘫痪、机房断电、网络服务中断；7. 执行、交付与流程管理（EDPM）：交易漏单、数据录入失误、交割延误——**金融机构日常发生频率最高**的一类事件。",
        keyPoints: [
          "必考范围边界：包含法律风险（Legal Risk）；排除战略风险（Strategic）与声誉风险（Reputational）。",
          "损失结构规律：CPBP 往往对应“最高总金额损失”（天价罚单与群体赔偿）；EDPM 往往对应“最高发生频率”（日常琐碎作业差错）。",
          "典型历史大案映射：霸菱银行（1995，13 亿美元）、法国兴业（2008，49 亿欧元）、瑞银（2011，23 亿美元）均属未经授权/欺诈隐藏头寸的“内部欺诈”；富国银行虚假账户属“CPBP”。"
        ],
        analogy: "把银行比作一艘远洋货轮：EDPM 好比水手日常拧错螺丝、漏记货单（频率极高但单次危害不大）；CPBP 好比船长违背海事法规偷偷改航线或违规装载（一旦查处就是天价扣船罚款）；BDSF/DPA 则像引擎故障或撞上冰山（一旦触发直接决定货轮能否继续航行）。",
        example: {
          title: "考点辨析：多事件归类实战",
          given: "A 交易员隐瞒交易头寸造成巨亏；B 数据录入系统错误致期权错价成交；C 零售顾问诱导老人买高风险产品被集体索赔；D 区域暴雨淹没网点机房。",
          solution: "A 属于内部欺诈（IF）；B 属于执行、交付与流程管理（EDPM）；C 属于客户、产品与商业实践（CPBP）；D 同时包含实物资产损害（DPA）及如引发对外服务断供的业务中断（BDSF）。"
        },
        figures: [
          {
            id: "gen_42_events",
            figNum: "补充图 42.1",
            titleZh: "操作风险重大历史事件与频率-严重度象限",
            captionZh: "揭示高频低损（日常定价覆盖）与低频高损（尾部资本与韧性核心）两极分化特性。",
            kind: "generated"
          }
        ]
      },
      {
        num: "42.2",
        titleZh: "操作风险分布特征与经营弹性（Operational Resilience）",
        titleEn: "Exposure Characteristics & Operational Resilience Pillars",
        summary: "与信用风险和市场风险相比，操作风险具有三大鲜明统计与结构特性：1. 高度异质性（Heterogeneous），风险诱因跨越人为失误、IT 架构、自然灾害乃至洗钱制裁；2. 高度特定性（Idiosyncratic），内部运营失灵通常源自本机构独特流程与文化，与宏观市场相关性较弱（但特定合规/网络冲击具备系统传导性）；3. **极度右偏且厚尾（Right-skewed & Heavy-tailed）**，损失分布呈现大量高频低额事件形成低值众数（Mode）、少量极其巨大的尾部损失拉高均值。\n\n在近年监管转向中，“经营弹性”（Operational Resilience）成为核心热词：它指机构预防、适应、响应并从重大运营中断中恢复并持续交付关键职能的能力。传统 BCM 仅盯内部单个“流程”恢复及恢复时间目标（RTO），而英国 FCA/PRA 与 BCBS 推动的现代经营弹性强调：**从“基于流程（process-based）”升级为“基于重要业务服务（service-based）”的连续性视角**——假设严重干扰“必然发生”（而非侥幸认为永不出错），必须先识别对消费者权益或金融市场诚信会造成“不可容忍伤害”的重要业务服务，端到端绘制支持其运行的人员、技术、场所及第三方依赖图谱，进而为每项服务划定定量与时间维度的**冲击容忍度（Impact Tolerance）**。\n\nFigure 42.1 展示了经营弹性的积木建筑：底部地基是“治理（Governance）”；中心三层核心由下至上分别为“操作风险管理”、“第三方风险管理”与“情景分析”；左右两大承重柱分别为“业务连续性管理”和“安全且具弹性的信息系统管理”；顶部横梁为“持续监控与报告”。2021 年 BCBS 正式发布经营弹性七大原则：治理、ORM 整合、业务连续性规划与测试、依赖映射、第三方管理、事件管理以及含网络安全在内的 ICT 建设。",
        keyPoints: [
          "分布对比陷阱：操作风险损失分布不是对称分布，而是高度右偏、众数在低额区、均值显著高于中位数且右尾极肥。",
          "监管视角逆转（高概率考题）：现代经营弹性要求从以内部流程为本（process-based）转向以端到端重要业务服务为本（service-based）。",
          "冲击容忍度（Impact Tolerance）\\(\\neq\\) 风险偏好（RAS）：冲击容忍度针对“重要业务服务最大可容忍中断边界（多按时长及额外业务损失度量）”，帮助高层排定恢复优先级与 IT 投资决策；即使服务全权外包给云厂商，银行对冲击容忍度仍负最终责任。"
        ],
        figures: [
          {
            id: "fig_42_1",
            figNum: "Figure 42.1",
            titleZh: "经营弹性（Operational Resilience）七大建筑积木框架",
            captionZh: "原书图示：以治理为底座、BCM 与 ICT 为双柱、ORM/第三方/情景分析为核心、监控报告封顶。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "分布偏态与分布均值关系",
        latex: "\\text{Mode} < \\text{Median} < \\text{Mean}",
        meaning: "操作风险损失呈典型强右偏肥尾分布：绝大多数常规差错处于低额众数区，少数尾部巨灾（如天价监管罚单）将算术平均数远远拉高。"
      },
      {
        name: "期望损失与资本吸收边界",
        latex: "\\text{UL}_{\\alpha} = \\text{VaR}_{\\alpha} - \\text{EL},\\quad \\alpha = 99.9\\%",
        meaning: "预期损失 EL 由产品定价和日常经营拨备覆盖；非预期损失 UL 须由经济资本或监管资本承担。"
      }
    ],
    misconceptions: [
      {
        myth: "只要建立完善的经营弹性框架并保留大量备份，就能彻底消除单点故障（SPOF）和严重中断。",
        reality: "单点故障与极端冲击永远无法被完全消除。经营弹性假设“致命故障一定会发生”，重在通过映射识别依赖、将中断控制在冲击容忍度之内并优先保住最重要业务服务。"
      },
      {
        myth: "操作风险因为涵盖了法律风险，所以也把品牌声誉受损和战略决策失误一并算作巴塞尔监管操作损失。",
        reality: "巴塞尔定义明确包含法律风险，但明确将“声誉风险”和“战略风险”排除在监管资本计量之外。"
      },
      {
        myth: "公司可以用“风险偏好声明（RAS）”直接替代“冲击容忍度（Impact Tolerance）”。",
        reality: "二者互补而非互替。风险偏好度量愿意承担的风险总量，冲击容忍度针对每一项“重要业务服务”设定中断时间与后果硬红线。"
      }
    ],
    terms: [
      { zh: "重要业务服务", en: "Important Business Services (IBS)", def: "机构向外部客户或金融市场提供的核心服务，一旦长期中断将对消费者或金融稳定造成不可容忍伤害。" },
      { zh: "冲击容忍度", en: "Impact Tolerance", def: "针对每项重要业务服务设定的最大可容忍中断阈值，通常以最大允许中断时间及其他可量化指标界定。" },
      { zh: "经营弹性", en: "Operational Resilience", def: "机构预防、适应、响应并迅速从灾难或网攻中断中恢复并持续交付关键服务的综合能力。" },
      { zh: "CPBP 事件类", en: "Clients, Products, and Business Practices", def: "巴塞尔七大类之一，因未履职、不当销售或合规违法导致的重大客户赔付及监管罚单，行业累计损失占比最大。" }
    ]
  },

  // ==================== READING 43 ====================
  {
    id: 43,
    part: 1,
    partName: "操作风险治理与核心框架",
    titleZh: "R43 操作风险治理体系与三道防线",
    titleEn: "Risk Governance",
    los: [
      { id: "LO 43.a", textZh: "解释巴塞尔委员会对健全操作风险治理框架、问责机制与委员会设置的监管期待。", textEn: "Explain Basel regulatory expectations for operational risk governance." },
      { id: "LO 43.b", textZh: "比较董事会、高级管理层与各类风险专门委员会的核心职责分工。", textEn: "Compare roles of board, senior management, and committees." },
      { id: "LO 43.c", textZh: "阐述操作风险管理“三道防线（Three Lines of Defense）”模型的职责边界与独立质询机制。", textEn: "Describe the Three Lines of Defense model for operational risk." },
      { id: "LO 43.d", textZh: "说明操作风险偏好声明（ORAS）、风险容忍度、激励薪酬与风险文化塑造的最佳实践。", textEn: "Explain best practices for operational risk appetite and risk culture." }
    ],
    bigIdea: "治理失效是一切重大操作灾难的总根源。健全的治理体系要求董事会把控“顶层基调与风险偏好”，高级管理层落地系统与责任链条，并通过职责严格隔离的“三道防线”保证：一线业务勇担责任、二道独立质询、三道独立审计监督。",
    mindMapNodes: [
      { title: "顶层权责二分法", items: ["董事会：批准 ORM 框架、拥有风险偏好与限额、监督问责", "高管层：设计/实施管理体系、分配人员职责与汇报条线"] },
      { title: "三道防线（3LoD）", items: ["1LoD 业务条线：风险责任人（Risk Owner）、日常 RCSA 与控制", "2LoD 独立 CORF：定政策工具、有效质询（Challenge）、聚合报告", "3LoD 内部审计：独立客观验证 1LoD 与 2LoD 有效性"] },
      { title: "风险偏好与指标体系", items: ["定性偏好声明 + 定量容忍度限额", "必须指定 Control Owners 与 Metrics Owners", "经营弹性冲击容忍度嵌入偏好声明"] },
      { title: "风险文化与薪酬机制", items: ["基调在顶层（Tone from the Top）", "无指责上报（No-blame）鼓励主动报送侥幸逃脱", "薪酬递延与追索权（Clawback）抑制短期投机"] }
    ],
    causalChain: [
      { step: "董事会定调并核定 ORAS", detail: "明确全行能忍受的财务损失上限、服务中断极限与合规红线。" },
      { step: "高管层搭建系统并界定 3LoD 汇报线", detail: "确保 CRO / 二道风控与内审拥有直达委员会的独立汇报通道。" },
      { step: "1LoD 履责并接受 2LoD 有效质询", detail: "避免“既当运动员又当裁判员”，由二道质询一线低估风险之嫌。" },
      { step: "3LoD 独立审视与激励纠偏", detail: "审计发现漏洞追踪整改，并与风险调整薪酬考核（而非纯创收）绑定。" }
    ],
    sections: [
      {
        num: "43.1",
        titleZh: "巴塞尔治理期待与董事会 vs 高管层分工",
        titleEn: "Basel Governance Expectations: Board vs Senior Management",
        summary: "《稳健操作风险管理原则》（PSMOR）强调治理必须明确问责、独立制衡并匹配机构规模复杂度。高频考点在于清晰区分**董事会**与**高级管理层**边界：董事会负责“战略监督与批准”，具体包括（1）制定清晰有效的总体治理基调并培育强风险文化；（2）**最终拥有**机构风险偏好与风险限额，定期审阅验证并审批操作风险管理框架（ORM Framework）与政策；（3）监督高级管理层是否妥善履行职责与独立职能资源充足性。\n\n相对地，**高级管理层**承担“执行与日常运行”责任：（1）把董事会批准的框架落地为全行范围的具体系统、流程与制度；（2）清晰指派各级风险管理人员职责、权限与汇报条线；（3）确保三道防线协同运转且前线员工明确知道什么风险可承接、何处禁止越线。在委员会架构中，通常设有董事会风险委员会（BRC）、审计委员会（BAC），以及高管层面的企业风险委员会与操作风险委员会（ORC），专门把关高风险产品、汇总十大风险与推进整改。",
        keyPoints: [
          "考试极高频辨析：看到“approve/review framework（批准/定期审阅框架）”或“ultimately own risk limits（最终拥有风险限额）”选**董事会**；看到“implement ORM system across organization（全行实施系统）”或“assign reporting relationships（分配汇报关系）”选**高级管理层**。",
          "独立报告机制：企业操作风险职能负责人与首席风险官（CRO）应当在不受业务线营收考核干扰下独立运行并直达风险委员会。"
        ],
        analogy: "董事会如同“建筑业主委员会+总规批准方”，决定盖多少层的楼、安全标准多高、预算多严（批准框架与限额）；高级管理层如同“施工总包项目经理”，具体落实水电图纸、分配工头与监督日常施工汇报链。"
      },
      {
        num: "43.2",
        titleZh: "三道防线模型（3LoD）、风险偏好与风险文化",
        titleEn: "Three Lines of Defense, Risk Appetite & Risk Culture",
        summary: "三道防线模型是全球银行业内控治理的标准底座：\n• **第一道防线（1LoD）— 业务条线与职能部门**：是风险的“真正所有者”（Risk Owners）与日常管理人，负责识别业务固有风险、开展 RCSA、设计并运行日常内控、收集/上报损失事件及侥幸逃脱事件。\n• **第二道防线（2LoD）— 独立企业操作风险管理部门（CORF）与合规部门**：保持对一线业务的独立性，负责制定全行统一框架、风险分类法与评估工具，并对一线的风险输入与 RCSA 结果提出**有效且可信的质询（Effective Challenge）**；同时汇总全行风险并向委员会呈报（注意：二道防线**不能**代替一线担任具体业务风险的所有者）。\n• **第三道防线（3LoD）— 内部审计部门**：独立于 1LoD 与 2LoD（同样不得负责风控与合规日常管理），对一线控制运行及二道架构设计进行客观独立保证与审计检查，直接向审计委员会汇报。\n\n制定**操作风险偏好声明（ORAS）**时，应把定性底线（如对故意欺诈、反洗钱/制裁违规实行零容忍）与定量容忍度限额、业务指标 KRI 结合，并且按风险类别分别落实到具体的**控制负责人（Control Owners）**与**指标负责人（Metrics Owners）**。此外，现代 ORAS 必须纳入**重要业务服务的冲击容忍度**。最后，健全的**风险文化**依托“基调在顶层（Tone from the Top）”、鼓励主动如实上报损失与侥幸逃脱的透明机制，以及包含追索/递延条款的均衡激励薪酬制度（防止像富国银行一样激进销售指标逼迫一线造假）。",
        keyPoints: [
          "绝对铁律：1LoD 是风险责任人；2LoD 负责“有效质询”但不能接管一线所有权；3LoD 内部审计必须同时独立于 1LoD 与 2LoD。",
          "ORAS 常见误区：风险偏好必须按核心风险大类拆分细化为限额及指标，不能只写一句笼统的总目标；必须指定控制负责人和指标负责人。",
          "风险文化四抓手：顶层示范、坦诚沟通与容错上报（Near-miss reporting）、与风险合规挂钩的绩效薪酬（含递延/Clawback）、全员培训与问责。"
        ],
        figures: [
          {
            id: "gen_43_3lod",
            figNum: "补充图 43.1",
            titleZh: "操作风险治理：三道防线权责边界与文化传导",
            captionZh: "明确 1LoD（拥有与执行）、2LoD（政策与质询）、3LoD（独立审计）的边界及向董事会的问责链路。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "风险限额监控与升级规则",
        latex: "\\text{Exposure}_i > \\text{Tolerance Limit}_i \\implies \\text{Escalation + Remediation}",
        meaning: "当指标负责人监测到业务线实际风险超过董事会设定的容忍阈值时，必须触发强制上报、高管质询与限期整改。"
      }
    ],
    misconceptions: [
      {
        myth: "既然第二道防线风险管理部门更专业，应当指派风控部门担任各业务条线操作风险的“主要所有者（Risk Owner）”。",
        reality: "严重违反三道防线！业务线经理（1LoD）承担日常风险与收益权衡，才是风险的当然所有者；如果让二道防线兜底所有权，就会破坏二道的独立质疑地位并引发前线道德风险。"
      },
      {
        myth: "只要出现任何操作损失，管理层就应立即惩罚一线经办员工以示威慑。",
        reality: "对“无意过失”或“主动及时上报侥幸逃脱事件”实施惩罚会导致隐瞒与虚报（直到失控爆雷）；问责应当区分恶意违规/掩盖真相与如实主动暴露弱点。"
      }
    ],
    terms: [
      { zh: "有效质询", en: "Effective Challenge", def: "第二道防线以客观、独立姿态深入审查一线业务对风险与控制有效性的评估，挑战过于乐观的结论。" },
      { zh: "基调在顶层", en: "Tone from the Top", def: "董事会及高管层通过公开言行、资源配置及对违规者的果断处分，为全机构树立诚信合规与风险意识的标杆。" },
      { zh: "指标负责人", en: "Metrics Owner", def: "负责持续采集、核验并向风险委员会按时汇报特定 KRI 与风险偏好监测指标的专职责任人。" }
    ]
  },

  // ==================== READING 44 ====================
  {
    id: 44,
    part: 1,
    partName: "操作风险治理与核心框架",
    titleZh: "R44 操作风险识别与损失分类法",
    titleEn: "Risk Identification & Taxonomies",
    los: [
      { id: "LO 44.a", textZh: "比较并应用自上而下（Top-Down）和自下而上（Bottom-Up）的操作风险识别方法与流程映射（Process Mapping）。", textEn: "Discuss top-down and bottom-up approaches to identifying operational risks." },
      { id: "LO 44.b", textZh: "阐述极端尾部操作风险的识别最佳实践与监管对情景分析（Scenario Analysis）的指导要求。", textEn: "Describe best practices in extreme risk identification and scenario analysis." },
      { id: "LO 44.c", textZh: "说明构建“原因-事件-影响-控制”全链条风险分类法（Taxonomy）的逻辑及应用。", textEn: "Describe and apply an operational risk taxonomy." },
      { id: "LO 44.d", textZh: "掌握巴塞尔 Level 1/2/3 事件分类细节以及 ORX 现代 14 大参考分类体系。", textEn: "Apply Basel Level 1-3 categories and ORX reference taxonomy." }
    ],
    bigIdea: "识别不了的风险就无法控制。“流程映射 + 内外部事件/侥幸逃脱剖析 + 情景压力工作坊”构成全面识别组合拳；而将零散事故抽象成标准化的“巴塞尔七大类 / ORX 14 大类 + 原因-影响-控制”分类法（Taxonomy），则是跨部门对标与建模的通用语言。",
    mindMapNodes: [
      { title: "两大识别视角", items: ["自上而下（Top-Down）：专家研判、宏观行业标杆、新兴趋势", "自下而上（Bottom-Up）：敞口脆弱清单、流程映射、损失数据、KRI/RCSA"] },
      { title: "流程映射（Process Mapping）", items: ["梳理输入-处理-输出节点与职责交接", "每步逐一拷问“可能出错处（What can go wrong?）”", "严防过度琐碎与只画图不落地"] },
      { title: "极端情景分析与防偏见", items: ["聚焦高严重度低频率肥尾情景（衔接保险与资本）", "消除锚定效应、从众心理与可获得性偏差", "必须有独立引导人与多背景专家参与"] },
      { title: "三大分类体系", items: ["巴塞尔 Level 1/2/3 事件树（重点：EDPM 与 CPBP 子类）", "ORX 现代化 14 大一级风险分类（新增网络/数据/第三方/模型）", "Actionable 原因（人/流/系/外）- 控制 - 影响分类"] }
    ],
    causalChain: [
      { step: "拆解端到端关键业务流程（Figure 44.1）", detail: "找到数据输入口、系统传输与人工审核断点，标定薄弱单点故障。" },
      { step: "结合侥幸逃脱与外部大案情景推演", detail: "把“尚未爆雷的漏洞”与同业重大危机导入情景工作坊。" },
      { step: "按统一事件与原因分类法编码建库", detail: "确保前台业务与后台风控用同一套语义记录“根本原因 + 直接损失 + 控制失效点”。" }
    ],
    sections: [
      {
        num: "44.1",
        titleZh: "自上而下/自下而上风险识别与流程映射",
        titleEn: "Top-Down vs Bottom-Up Identification & Process Mapping",
        summary: "识别操作风险既需要**自上而下（Top-Down）**——由高管与核心风险专家从宏观战略、监管风向与新兴行业趋势（如 AI、云集中度）切入俯瞰全行盲区；也需要**自下而上（Bottom-Up）**深入具体业务细节，主力工具包括：（1）**敞口与脆弱性清单**（针对特定产品或部门业务痛点极具针对性，缺点是难概括全局新兴大势）；（2）**内外部事件、损失与侥幸逃脱（Near-miss）分析**——注意侥幸逃脱事件因控制凑巧起效而未产生实际赔付，却能无代价揭示脆弱点；（3）**流程映射（Process Mapping，见 Figure 44.1）**：将端到端业务拆解为输入、步骤、系统、交接与产出，在关键节点连续发问“可能出什么错？”，找出控制断点或单点故障。但必须把握“适当颗粒度”，避免画图陷入事无巨细的泥潭导致丧失重点。\n\n在**极端风险识别（Extreme Risk / Scenario Analysis）**中，由于历史内部数据在厚尾处极其稀缺，必须依赖跨部门专家情景分析工作坊评估极端低频巨额事件，并与 BMA/业务连续性计划紧密协同。最佳实践强调严控认知偏见（包括先入为主的锚定效应 Anchoring、可用性偏差 Availability Bias、权威从众效应 Groupthink），使用独立且训练有素的主持人（Facilitator）结构化引导。",
        keyPoints: [
          "千万别漏掉“侥幸逃脱（Near-Miss）”：它们虽然 0 元损失，但揭示控制链只剩最后一根稻草，是成本最低的事故预警金矿。",
          "流程映射黄金原则：专注高价值、高交接与脆弱节点，平衡颗粒度与可执行性。",
          "情景分析的核心认知偏见：锚定效应、从众效应、可获得性偏差、过度自信。"
        ],
        figures: [
          {
            id: "fig_44_1",
            figNum: "Figure 44.1",
            titleZh: "端到端流程映射（Process Mapping）拆解示例",
            captionZh: "原书图示：从前端触发、人工及系统环节交接直至终端交付，定位各步脆弱性。",
            kind: "original"
          }
        ]
      },
      {
        num: "44.2",
        titleZh: "巴塞尔事件分类树、ORX 现代分类法与可行动因果体系",
        titleEn: "Basel L1-L3 Taxonomies, ORX 14 Categories & Causes-Impacts-Controls",
        summary: "统一的**操作风险分类法（Taxonomy）**让全机构用标准化术语统计并汇报风险。巴塞尔协议 II 将事件分作七个一级（Level 1）类别、二十个二级（Level 2）子类（详见 Figure 44.2）：例如在**执行、交付和流程管理（EDPM，Figure 44.3）**下设交易捕获与维护、监控报告、客户开户与文档、客户账户管理、交易对手与供应商纠纷等；在**客户、产品和商业实践（CPBP，Figure 44.4）**下设适当性与披露违约（包括信托违约、不当推销）、不当市场行为（内幕交易、市场操纵、反垄断）、产品缺陷（设计瑕疵）与未筛查客户等。\n\n为了跟进 20 年来金融业新风险（网络攻击、模型错误、外包云集中、行为金融与合规风暴），国际操作风险数据协会 ORX 推出了扩充至 **14 个一级分类的参考分类法（Figure 44.5）**：新增“技术（Technology）”、“行为（Conduct）”、“金融犯罪（Financial Crime）”、“法规合规（Regulatory Compliance）”、“第三方（Third Party）”、“信息安全含网络安全（InfoSec & Cyber）”、“法定报告与税务”、“数据管理”和“模型风险”等更符合当代实际的一级标签。\n\n然而“光看事件名称无法真正治本”（见 Figure 44.6）：可行动的 ORM 分类体系还必须打通**原因（Causes：人员、流程、系统、外部） -> 事件（Event） -> 影响（Impacts：财务损失、监管处罚、服务中断、客户流失）**并映射对应的**控制措施（Controls）**，才能把事后记账转变为事前精准加控。",
        keyPoints: [
          "必看原书表 44.3 vs 44.4：不要把“交易录入失误/价格抓错”（EDPM）混为“未履行风险披露/产品设计缺陷/市场操纵”（CPBP）。",
          "ORX 分类法为何由 7 类扩至 14 类？为了把原本混杂在 BDSF/EDPM/CPBP 中的网络/数据/模型/合规/第三方五大现代热点拆出独立追踪。",
          "Figure 44.6 核心思想：识别根本原因（Causes）与薄弱控制比单纯给损失贴事件标签更关键。"
        ],
        figures: [
          {
            id: "fig_44_2",
            figNum: "Figure 44.2",
            titleZh: "巴塞尔协议 II 七大一级操作风险事件类别总览",
            captionZh: "原书图示：涵盖欺诈、雇佣安全、客户产品、实物损害、系统中断与流程执行七大类。",
            kind: "original"
          },
          {
            id: "fig_44_3",
            figNum: "Figure 44.3",
            titleZh: "一级类别细分：执行、交付与流程管理（EDPM）",
            captionZh: "原书图示：展示交易捕获执行、监控报告、客户建档与供应商等二级子分类。",
            kind: "original"
          },
          {
            id: "fig_44_4",
            figNum: "Figure 44.4",
            titleZh: "一级类别细分：客户、产品与商业实践（CPBP）",
            captionZh: "原书图示：展示适当性披露、不当市场行为、产品缺陷及客户选择等子类。",
            kind: "original"
          },
          {
            id: "fig_44_5",
            figNum: "Figure 44.5",
            titleZh: "ORX 操作与非金融风险 14 大参考分类法",
            captionZh: "原书跨页完整汇总图：新增科技、网络信息安全、合规、第三方、数据与模型等现代风险。",
            kind: "original"
          },
          {
            id: "fig_44_6",
            figNum: "Figure 44.6",
            titleZh: "可行动操作风险管理：原因-事件-影响与控制闭环",
            captionZh: "原书图示：将“事件分类”与“根本原因、多维影响与控制”四要素联通管理。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "可行动分类法逻辑链",
        latex: "\\text{Causes (P, Pr, S, E)} \\xrightarrow{\\text{Controls Fail}} \\text{Event} \\longrightarrow \\text{Impacts}",
        meaning: "原因（人员 People、流程 Process、系统 Systems、外部 External）穿透失效控制触发事件，并造成财务、声誉、客户或监管等具体影响。"
      }
    ],
    misconceptions: [
      {
        myth: "流程映射必须把每个微小按键和手工动作画到最细层级，越细越好。",
        reality: "流程映射应把握恰当颗粒度并聚焦最易出错、交接密集与关键服务依赖环节；过度繁琐的图谱反而无人维护、流于形式。"
      },
      {
        myth: "分析历史数据时只要搜集已经造成赔付的实际损失，没造成亏损的差错（Near Miss）不必记录。",
        reality: "侥幸逃脱（Near Miss）未付出金钱代价却忠实暴露了防御缺口，是性价比最高的风险预警数据源。"
      }
    ],
    terms: [
      { zh: "流程映射", en: "Process Mapping", def: "按先后顺序绘制业务端到端操作节点、信息流及职责交接面，并在每个节点排查潜在失误点的识别技术。" },
      { zh: "侥幸逃脱事件", en: "Near Miss", def: "已发生内控失误但因偶然因素或后手补救未导致实际财务或声誉损失的潜在风险事件。" },
      { zh: "ORX 分类法", en: "ORX Reference Taxonomy", def: "国际操作风险数据协会推出的 14 大一级风险分类框架，将科技、网络、第三方与模型风险单列。" }
    ]
  },

  // ==================== READING 45 ====================
  {
    id: 45,
    part: 1,
    partName: "操作风险治理与核心框架",
    titleZh: "R45 操作风险评估、定量建模与计量",
    titleEn: "Risk Measurement and Assessment",
    los: [
      { id: "LO 45.a", textZh: "说明收集操作风险内部与外部损失数据的最佳实践（阈值、直接总损失、边界事件归集）及外部数据四大挑战。", textEn: "Explain best practices for operational loss data collection and external data challenges." },
      { id: "LO 45.b", textZh: "阐述风险控制自评估（RCSA）与评分矩阵的流程、实施技巧与常见局限（跨部门可比性差）。", textEn: "Explain RCSA processes and tools." },
      { id: "LO 45.c", textZh: "精准区分关键风险指标（KRI）、关键控制指标（KCI）与关键绩效指标（KPI）。", textEn: "Compare KRI, KCI, and KPI." },
      { id: "LO 45.d", textZh: "说明因子模型（贝叶斯网络）量化评估操作风险的方法。", textEn: "Describe factor-based quantitative models." },
      { id: "LO 45.e", textZh: "使用故障树（Fault Tree）与弓箭图（Bow Tie）分析模型计算操作风险联合发生概率与因果路径。", textEn: "Estimate operational risk exposures using fault tree and bow tie models." },
      { id: "LO 45.f", textZh: "阐述损失分布法（LDA）、计量单位（UoM）与 Copula 聚合在确定操作风险资本中的应用。", textEn: "Describe approaches to determine operational risk capital (LDA)." },
      { id: "LO 45.g", textZh: "解释构建稳健经营弹性所需核心步骤（IBS、映射、冲击容忍度、情景测试）。", textEn: "Describe steps to ensure operational resilience." }
    ],
    bigIdea: "定量与定性双轮驱动：损失库采集强调“按总损失记录、多部门同一根因合并、警惕外部数据四大局限”；日常监测区分“KRI 看前瞻风险/KCI 看控制有效/KPI 看运营产出”；定量建模以“故障树与门概率相乘”及“LDA 频率与严重度卷积 + Copula 尾部聚合”为核心引擎。",
    mindMapNodes: [
      { title: "内外部损失数据收集", items: ["按总损失（Gross Loss）记账（不得先扣保险赔付）", "排除机会成本；同根因跨部门按总和比对上报阈值", "外部数据四大挑战：Scale/Relevance/Quantity/Underreporting"] },
      { title: "定性评估：RCSA 与三大指标", items: ["RCSA：1LoD 评估固有与剩余风险（挑战：主观与跨线难比）", "KRI：前瞻风险征兆（如未对账积压笔数）", "KCI：控制失效测度（如核查覆盖率） vs KPI：业务绩效"] },
      { title: "因果结构模型", items: ["故障树（Fault Tree）：AND门事件相乘、OR门事件并联求和", "弓箭图（Bow Tie，Fig 45.1）：左原因与预防、中事件、右后果与纠正"] },
      { title: "定量资本：LDA 复合分布", items: ["计量单位 UoM：同质性与样本量权衡", "频率（泊松/负二项）结合严重度（对数正态/帕累托/威布尔）", "蒙特卡洛模拟卷积 + Copula 汇总（捕捉尾部相关）"] }
    ],
    causalChain: [
      { step: "制定数据标准并汇聚 ILD + ELD", detail: "对总损失设合理阈值，借助比例尺度缩放同业外部大案以补齐尾部。" },
      { step: "1LoD 通过 RCSA 与 KRI/KCI 持续打分", detail: "标明固有风险 -> 扣除现有控制效力 -> 得出剩余风险与红黄绿灯。" },
      { step: "用故障树 / 弓箭图剖析串联路径", detail: "测算“多重控制孔洞同时失效”概率，指导最划算的加控节点。" },
      { step: "通过 LDA + Copula 生成 99.9% 置信总分布", detail: "分 UoM 卷积频率与严重度，输出 1 年期 99.9% VaR/资本。" }
    ],
    sections: [
      {
        num: "45.1",
        titleZh: "内部损失数据（ILD）、外部数据（ELD）与 RCSA 评估",
        titleEn: "Loss Data Collection & RCSA",
        summary: "高质量损失数据库是定量计量的基石。\n• **内部损失数据（ILD）准则**：损失金额按**直接总损失（Gross Loss）**记录（包含直接赔款、监管罚款、诉讼律师费与资产减值），**不得扣除保险理赔收入**（保险另作追偿项单列），且**不计入机会成本或原本就要发生的常规更新改造支出**。跨部门波及的**同一根本原因事件**（例如地震损毁 3 家分行分别损失 7 万、8 万和 12 万，或同一批错销理财引发多位客户赔付）必须加总合计后与收集阈值（如 10 万或 2 万欧元）比较并统一记入同一根因。\n• **外部损失数据（ELD）**：通过 ORX 等行业联盟或公开数据库获取罕见极端事件以克服本行尾部样本不足，但面临四大固有局限：**规模差异（Scale，大行损失如何按资产/收入缩放至小行）**、**业务相关性（Relevance，同业案例商业模式是否与本行匹配）**、**尾部数量不足（Quantity）**以及**系统性漏报/幸存者偏差（Underreporting）**（机构不愿公开非重大诉讼或丑闻）。注意外部数据库已高度集中成熟，不存在只能纯手工采集的障碍。\n• **风险控制自评估（RCSA）**：作为核心自下而上（Bottom-Up）工具，由业务部门（1LoD）主导识别并分别评价“固有风险（不考虑控制）”与“剩余风险（扣除控制后）”，并在热力图上定位优先级。RCSA 最大挑战在于属于主观定性打分，**各部门评分尺度不一导致全行跨条线难以直接横向可比**，推荐采用结构化跨资历工作坊（避免仅靠简单问卷或只问少数资深员工）。",
        keyPoints: [
          "必考陷阱：遇到跨业务线的地震或统一不当建议事件，要先加总再比对 10 万门槛（不能因某子部门低于 10 万而漏报该部分）。",
          "直接总损失（Gross Loss）永远不含“机会成本”，也不先扣除第三方商业保险赔付。",
          "热力图优先级：影响（Impact）为“极端”的情景即便发生可能性“不太可能”，仍最易优先触发整改缓释资源。"
        ]
      },
      {
        num: "45.2",
        titleZh: "KRI / KCI / KPI 辨析、故障树与弓箭图（Bow Tie）",
        titleEn: "Key Indicators, Fault Tree & Bow Tie Diagram",
        summary: "三大核心监测指标定位截然不同：\n• **关键绩效指标（KPI）**：衡量业务正常运营效率、盈利或合规达标完成度（如“当日交易准时结算率 99.8%”）。\n• **关键控制指标（KCI）**：检验特定“控制措施”本身的设计与运行是否有效、可靠（如“合规培训出勤率”、“两套冲突预案数量”、“双人复核异常放行比例”）。\n• **关键风险指标（KRI）**：最强调**前瞻性预警（Forward-looking）**，度量风险驱动因子、风险敞口变化或环境恶化趋势，在事故爆发前提前亮灯（如“后台长期积压未对账交易笔数骤增”、“员工加班及未休强制年假率升高”）。\n\n在因果定量与分析工具中：\n1. **瑞士奶酪模型（Swiss Cheese Model）**：将多层防御比作多片带孔奶酪；仅当各层控制漏洞恰好串联对齐时，危险才会穿透引发实际损失（因此适用于事后事故及侥幸逃脱的根因剖析，也能估算路径失效；注意实务中各层之间受共因影响并非完全相互独立）。\n2. **故障树分析（Fault Tree Analysis, FTA）**：自顶向下演绎失效必要条件；若某事故需要 \\(k\\) 个条件同时满足（AND 与门），其联合发生概率等于各独立分支条件概率的连乘；若任意条件之一即可诱发（OR 或门），采用并集概率。\n3. **弓箭图（Bow Tie Diagram，Figure 45.1）**：将核心危机事件置于中心“领结”，左侧呈“故障树”展开各种致因与**预防性控制（Preventive Controls）**，右侧呈“事件树”发散不同潜在后果与**缓解/纠正性控制（Mitigative/Corrective Controls）**，一图同时量化期望发生频率与严重度分布。",
        keyPoints: [
          "一句话记住 KRI/KCI/KPI：KPI 盯产出效率；KCI 盯控制好不好使；KRI 盯危险是不是正在逼近（前瞻预警）。",
          "FTA 计算题：AND 门直接把各个环节失灵概率相乘（例如 \\(20\\%\\times 5\\%\\times 10\\%\\times 2\\%\\times 30\\% = 0.0006\\%\\)）。",
          "Bow Tie 左测防原因（预防性），右测止蔓延（纠正/缓释性）。"
        ],
        figures: [
          {
            id: "fig_45_1",
            figNum: "Figure 45.1",
            titleZh: "风险弓箭图（Bow Tie Diagram）因果与控制双向架构",
            captionZh: "原书图示：中心为触发事件，左侧拆解根本原因与预防控制，右侧拆解演变后果与缓释措施。",
            kind: "original"
          }
        ]
      },
      {
        num: "45.3",
        titleZh: "损失分布法（LDA）复合建模与经营弹性执行",
        titleEn: "Loss Distribution Approach (LDA) & Resilience Steps",
        summary: "在定量评估操作风险经济资本时，银行广泛采用精算领域的**损失分布法（LDA）**（见补充图 45.1）：首先按业务线和风险特征把全行拆分成均衡的**计量单位（Unit of Measure, UoM）**（必须在“组内高度同质”与“可用数据量足够”之间权衡，切忌为迎合尾部而只保留高损失样本丢弃主体数据）；随后在每个 UoM 内分别为年度损失发生**频率（Frequency）**拟合离散计数分布（常用**泊松分布 Poisson** 或 **负二项分布 Negative Binomial**），以及为单次事件**严重度（Severity）**拟合连续右偏厚尾分布（常用**对数正态 Lognormal**、**威布尔 Weibull** 或 **广义帕累托 Pareto** 分布）；接着用蒙特卡洛模拟（Monte Carlo Simulation）或卷积计算合成单 UoM 年总损失分布；最后利用 **Copula 函数**捕获跨 UoM 的相关性与极端尾部联合依赖，加总得全行年总损失分布，取 \\(99.9\\%\\) 分位数（VaR）减去预期损失即得 1 年期经济资本。\n\n在运营弹性实践步骤（LO 45.g）方面，银行应遵循四步闭环：（1）识别重要业务服务（IBS）；（2）绘制人员、科技、物理设施与关键第三方映射图谱；（3）设定并经董事会批准冲击容忍度；（4）实施极端情景假设“必将发生中断”的压力演练，据此优化资源与恢复能力。",
        keyPoints: [
          "频率-严重度分布选配必背：频率选离散（Poisson / Negative Binomial）；严重度选连续右偏厚尾（Lognormal / Weibull / Pareto）。",
          "计量单位 UoM 核心权衡：过细 -> 同质性高但数据太少无法拟合；过粗 -> 样本足但混杂非同质过程失真。",
          "经营弹性起点永远是“识别重要业务服务 + 映射端到端依赖”，而非一开始就对每个细碎内部流程写指标。"
        ],
        figures: [
          {
            id: "gen_45_swiss_lda",
            figNum: "补充图 45.1",
            titleZh: "瑞士奶酪穿透模型 & 损失分布法（LDA）复合总损失曲线",
            captionZh: "结合控制链串联失效与蒙特卡洛聚合后的右偏 EL / UL / 99.9% 尾部资本划分。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "故障树串联（AND Gate）联合失效概率",
        latex: "P(\\text{Incident}) = \\prod_{i=1}^{k} P(\\text{Control}_i \\text{ Fails})",
        meaning: "若事故发生要求多层彼此独立的防线同时失灵，总体穿透概率等于所有节点失效概率的连乘。"
      },
      {
        name: "LDA 年度复合总损失分布",
        latex: "L_{\\text{annual}} = \\sum_{i=1}^{N} X_i, \\quad N \\sim \\text{Poisson}(\\lambda) \\text{ 或 NB}, \\; X_i \\sim \\text{Lognormal / Pareto / Weibull}",
        meaning: "通过蒙特卡洛模拟或卷积整合离散事件次数 N 与连续单次损失严重度 X，提取 99.9% 尾部 VaR。"
      }
    ],
    misconceptions: [
      {
        myth: "既然我们只关心 99.9% 极高尾部操作风险资本，拟合 LDA 严重度分布时只需直接收集大额损失样本，忽视中小额数据即可。",
        reality: "严重错误！人为丢弃主体中低额数据（或未作正确的左截断条件分布调整）会系统性扭曲拟合曲线的形状与权重，极大高估或扭曲尾部资本估计。"
      },
      {
        myth: "RCSA 可以客观精准地得出全行各部门可加总的精确风险美元金额，取代内部损失数据与情景分析。",
        reality: "RCSA 属于自下而上的主观定性评估（不同团队尺度标准打架），强于排查控制薄弱环节而非提供可比精确资本数值。"
      }
    ],
    terms: [
      { zh: "损失分布法", en: "Loss Distribution Approach (LDA)", def: "分别建模损失事件发生频率与单次严重度，再通过蒙特卡洛卷积与 Copula 聚合推算总损失分布的经典精算模型。" },
      { zh: "计量单位", en: "Unit of Measure (UoM)", def: "在执行 LDA 时将操作风险损失拆分为统计同质样本组的基本计量单元（按业务线+事件类型划分）。" },
      { zh: "弓箭图", en: "Bow Tie Diagram", def: "中心放置风险事件、左侧画故障致因与预防控制、右侧画扩展后果与纠正缓释措施的可视化因果工具。" },
      { zh: "故障树分析", en: "Fault Tree Analysis (FTA)", def: "使用布尔逻辑门（AND/OR）从事故结果自顶向下拆解必要与充分基本失效条件并估算概率的方法。" }
    ]
  },

  // ==================== READING 46 ====================
  {
    id: 46,
    part: 1,
    partName: "操作风险治理与核心框架",
    titleZh: "R46 操作风险缓释、内部控制与危机管理",
    titleEn: "Risk Mitigation",
    los: [
      { id: "LO 46.a", textZh: "比较规避、接受、缓解与转移四种操作风险应对策略及风险成本权衡。", textEn: "Compare ways firms address operational risks." },
      { id: "LO 46.b", textZh: "区分预防性、检查性、纠正性与指令性四类内部控制并识别具体案例。", textEn: "Compare types of internal controls with examples." },
      { id: "LO 46.c", textZh: "阐述控制自动化利弊、四眼复核悖论以及独立控制测试的设计原则。", textEn: "Describe control automation, control design, and control testing." },
      { id: "LO 46.d", textZh: "描述运用精益六西格玛、人为错误认知与纠错设计（Poka-Yoke）提升运营质量的方法。", textEn: "Describe methods to improve operational process quality and minimize human error." },
      { id: "LO 46.e", textZh: "说明新产品审批（NPA）、并购整合与项目变更引入操作风险的路径及治理。", textEn: "Explain how operational risk arises in new products, M&A, and change management." },
      { id: "LO 46.f", textZh: "阐述危机管理（Crisis Management）流程以及 RTO 与 RPO 等业务连续性核心指标。", textEn: "Describe approaches to mitigate impacts through crisis management." },
      { id: "LO 46.g", textZh: "讨论保险与外包在操作风险转移中的作用及其固有局限（索赔延迟、信用风险、不可外包问责）。", textEn: "Describe risk transfer via insurance and outsourcing and their limitations." }
    ],
    bigIdea: "控制设计是一门精准的艺术：按“预防（阻断致因）- 检查（及时发现）- 纠正（恢复止损）- 指令（政策培训）”合理配比；理解自动化将人工失误转为技术/模型风险、识别人的无意失误与违规差异；在危机降临时借助 RTO/RPO 与透明沟通有序复原。",
    mindMapNodes: [
      { title: "四大风控策略（4Ts）", items: ["规避 Terminate（撤出高危业务） / 接受 Tolerate（EL 内自留）", "缓解 Treat（加内控） / 转移 Transfer（保险+外包执行）"] },
      { title: "四大内部控制类型", items: ["预防性 Preventive（MFA、双人复核、职责分离）", "检查性 Detective（IDS、异常欺诈提醒、日终对账）", "纠正性 Corrective（数据备份恢复、危机响应团队）", "指令性 Directive（岗位政策、年度安全培训手册）"] },
      { title: "人为错误与控制设计", items: ["无意失误 Slip/Lapse（疲劳分心） vs 规则错 Mistake vs 故意违规 Violation", "控制自动化：减少手工失误但转化为科技与模型风险", "警惕“过多复核人搭便车效应”与控制设计者自测盲区"] },
      { title: "危机响应与风险转移", items: ["危机沟通须透明及时，切忌拖延遮掩加剧声誉溃败", "RTO（最长允许恢复时长） vs RPO（允许丢失数据时间点）", "保险局限：保费成本/除外条款/理赔时滞；专属自保不移出集团"] }
    ],
    causalChain: [
      { step: "对高频流程推行自动化与 Poka-Yoke 防呆设计", detail: "压缩人工录入失误，用检查/纠正控制补齐残余断点。" },
      { step: "严把新产品审批与并购文化系统整合关", detail: "防止“未先建风控与合规先冲业务”埋下 CPBP 与系统割裂大雷。" },
      { step: "灾难突发时同步启动技术修复 + 危机透明沟通", detail: "严守 RPO 数据断点与 RTO 时限恢复重要服务。" },
      { step: "用商业保险对冲低频高额网络/中断冲击", detail: "认清保险不免除一线管理职责及监管终极问责。" }
    ],
    sections: [
      {
        num: "46.1",
        titleZh: "风险应对策略、四类内控、人为错误与控制自动化",
        titleEn: "Risk Mitigation Strategies, Four Control Types & Human Error",
        summary: "面对已识别操作风险，机构有四大经典对策：规避（退出不可接受风险市场）、接受/自留（高频率小额损失由运营收益消化）、缓解（投入内控降低发生率或损失额）以及转移（向商业保险或合规供应商分摊财务/执行压力）。\n\n内部控制精准划分为四类：**1. 预防性控制（Preventive）**在风险触发前从根因上阻断错误，例如交易前中后台严格职责分离（SoD）、双因素/多因素认证（MFA）、系统交易限额硬拦截；**2. 检查性控制（Detective）**及时侦测已出现的异常并发出告警，例如入侵检测系统（IDS）、信用卡盗刷实时弹窗提示、日终账实核对；**3. 纠正性控制（Corrective）**在事故爆发后止损复原，例如**定期数据备份（减轻电脑/系统崩溃灾难）**、网络安全事件响应小组（CSIRT）、业务灾备切换；**4. 指令性控制（Directive）**通过清晰政策手册、行为准则和员工强制年度培训引导人员做出正确操作。\n\n优化运营质量须理解人类行为与控制心理学：人类犯错可分为非自愿的**疏忽/失误（Slips/Lapses，因注意力分散或疲劳点错数字）**、认知不足的**规则误用（Mistakes）**以及明知故犯的**故意违规（Violations，例如因激进业绩奖金而销售欺诈或绕过风控，属自愿偏离行为）**。采用**控制自动化（Control Automation）**虽然大大提升一致性并减少人工疲劳失误，却会将原本的人为操作风险转化为更隐蔽系统的**技术风险（代码故障）与模型风险（参数误设）**。同时，“四眼复核”过多叠床架屋会导致“每个人以为别人看过了”的社会惰化/搭便车效应，且控制测试绝对不能由设计该控制的原班人马自测！",
        keyPoints: [
          "极易混淆考点 1：员工培训计划、政策指导文件属**指令性控制（Directive）**；安全数据备份属**纠正性控制（Corrective）**；异常监控告警属**检查性控制（Detective）**；访问权限/MFA/职责分离属**预防性控制（Preventive）**。",
          "极易混淆考点 2：自动化并不能让风险彻底消失，而是“把人为操作风险转化成了技术风险与模型风险”。",
          "激励导向下的故意偏离规则（如误导销售或明知规则而绕开）属“违规（Violation）”而非“非自愿错误”或普通认知误解。"
        ]
      },
      {
        num: "46.2",
        titleZh: "变革管理、危机管理（RTO/RPO）与风险转移边界",
        titleEn: "Change Management, Crisis Management & Risk Transfer",
        summary: "重大内部变革（新产品上线 NPA、并购整合 M&A、核心 IT 切换）往往造成操作风险阶段性飙升：系统并行不兼容、并购后“两套旧文化冲突”或追赶营收时间窗口而架空风控审批。因此所有重要变更必须经过风控、法律、合规与 IT 联席签名方可上线。\n\n当重大危机或网络攻击降临时，危机管理团队必须同步协同两件事：（1）**技术团队按恢复优先级急救系统**，重点紧盯两项核心恢复基准：**恢复时间目标（RTO，Recovery Time Objective）**限定事故后最长必须在多少小时内把业务系统重新恢复运行；**恢复点目标（RPO，Recovery Point Objective）**界定灾难发生前最多容忍丢失多长时间间隔的未备份交易数据（二者意义截然不同，例如 RPO=15 分钟指至少每 15 分钟做一次镜像同步，RTO=2 小时指 2 小时内必须拉起服务）；（2）**危机沟通团队及时向客户、员工、媒体与监管保持透明同步披露**（切忌为怕损害声誉拖延隐瞒，延误披露几乎总会导致声誉与监管惩戒加倍放大，如 Equifax 事件）。\n\n最后，银行常利用**保险与外包**实现风险转移：向独立第三方保险商购买网络险、董责险与营业中断险可以转移巨额现金流出；但机构必须认清五大局限：（a）使用**集团内专属自保子公司（Captive Insurer）**并未把极端尾部风险真正移出公司合并报表；（b）在最新巴塞尔标准法（SMA）下保费与保额**不能直接抵扣**监管资本；（c）保单通常存在漫长的赔付谈判与免赔/除外条款争议（导致严重流动性错配与基差风险）；（d）将核心业务外包永远无法转移监管、声誉与最终经营问责。",
        keyPoints: [
          "RTO 管“中断多久恢复上线”，RPO 管“最多允许丢掉多近以前的数据”——绝对不要把二者混为一谈！",
          "重大网络危机爆发后最正确应对：技术团队抢修系统 + 沟通团队同步向所有关键利益相关者透明披露，切忌刻意延后公开。",
          "商业保险转移须由“外部独立保险公司”承保方具备财务转移实质；专属自保（Captive）本质上是内部自留，且保费无法直接冲减巴塞尔监管资本。"
        ],
        figures: [
          {
            id: "gen_46_controls_crisis",
            figNum: "补充图 46.1",
            titleZh: "内部控制三支柱配比 & 危机管理生命线与指标",
            captionZh: "汇总预防/检查/纠正控制分工，以及结合 RTO、RPO 与危机沟通的端到端应急闭环。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "恢复点与恢复时间双重防线",
        latex: "\\text{Data Loss Window} \\le \\text{RPO}, \\quad \\text{Downtime Window} \\le \\text{RTO} \\le \\text{MTPD}",
        meaning: "灾难发生时，实际丢数据时间跨度须控制在 RPO 之内，且系统停机时长 RTO 必须严于最大可容忍中断时长 MTPD。"
      }
    ],
    misconceptions: [
      {
        myth: "通过自设专属自保公司（Captive Insurer）或增加保费支出，银行就能把极端尾部风险转移出去，并按保费额度扣减巴塞尔监管资本。",
        reality: "Captive 属于合并报表内部自留，未实现真正的风险对外转移；且现代巴塞尔 SMA 不再允许因购买保险或扣减保费而机械压降操作风险资本。"
      },
      {
        myth: "遭遇大型黑客宕机时应先瞒着客户和监管悄无声息把系统修好再通报，这样最能保住声誉。",
        reality: "在社交媒体时代信息绝难密不透风；延迟通报往往涉嫌违规隐瞒并引发监管重罚与客户信任彻底破产（透明及时联动才是最佳危机公关）。"
      }
    ],
    terms: [
      { zh: "恢复时间目标", en: "Recovery Time Objective (RTO)", def: "重大故障爆发后，IT 与业务系统从瘫痪恢复至正常运营所需的最长允许时间。" },
      { zh: "恢复点目标", en: "Recovery Point Objective (RPO)", def: "业务容灾体系能够承受的最大数据丢失时间回溯窗口（决定数据快照同步频率）。" },
      { zh: "防呆设计", en: "Poka-Yoke", def: "源自精益管理的“错误预防”设计理念，从表单约束或交互流程上消除犯无意低级错误的空间。" },
      { zh: "专属自保", en: "Captive Insurer", def: "由母集团出资设立、专门承保本集团内部业务风险的保险子公司，风险实质仍在集团合并框架内。" }
    ]
  },

  // ==================== READING 47 ====================
  {
    id: 47,
    part: 1,
    partName: "操作风险治理与核心框架",
    titleZh: "R47 操作风险报告组件、可视化与披露",
    titleEn: "Risk Reporting",
    los: [
      { id: "LO 47.a", textZh: "界定风险治理各层级委员会及管理层在风险报告汇总、审查与决策行动中的职责。", textEn: "Identify roles and responsibilities in risk reporting." },
      { id: "LO 47.b", textZh: "说明操作风险综合报告的核心构成（报告蛋糕、十大核心风险、热力图、KRI/风险偏好、问题与整改进度）。", textEn: "Describe components of operational risk reports and best practices." },
      { id: "LO 47.c", textZh: "分析操作风险定量/定性数据汇报难点（极度偏态分布、汇总可比性、标准化调整）及解决之道。", textEn: "Describe challenges in reporting operational risks." },
      { id: "LO 47.d", textZh: "说明向监管机构、市场及投资人对外披露操作风险信息（支柱三/BCBS 239）的最佳实践。", textEn: "Explain best practices for external reporting to regulators and stakeholders." }
    ],
    bigIdea: "好的风控报告绝非枯燥数字堆砌，而是要按照“报告蛋糕（Reporting Cake）”按层级精准喂料：越往董事会越高度浓缩突出十大重点与趋势展望；统计偏态损失改用中位数与四分位数防均值误导；并在发现超限与问题时强制绑定执行委员会整改行动。",
    mindMapNodes: [
      { title: "汇报治理链条", items: ["1LoD：报送一线敞口、损失与侥幸逃脱", "2LoD 集中 CORF：汇总、核验质量并编制全行风险报告", "执行委员会（ExCo）：审阅报告后负责落地敞口调整与整改"] },
      { title: "报告蛋糕（Figure 47.1）", items: ["底层（全量细节）：一线日常交易监控与控制日志", "中层（聚合趋势）：高管与风险委员会季度专题剖析", "顶层（战略浓缩）：董事会聚焦 Top-10、偏好突破与趋势展望"] },
      { title: "核心汇报组件", items: ["Top-10 重大优先风险及动态升降趋势", "风险热力图（Figure 47.2）与风险登记簿", "KRI 预警灯、重大侥幸逃脱与逾期审计整改进度"] },
      { title: "统计汇总陷阱与外报规范", items: ["右偏厚尾损失用“中位数 + 第一/第三四分位数”代替均值", "损失额须按营收/总成本/资产标准化才具跨部门可比性", "遵循 BCBS 239 准确性、及时性与可聚合性准则对外披露"] }
    ],
    causalChain: [
      { step: "一线收集结构化事件、KRI 与侥幸逃脱", detail: "遵守门槛标准并按总收入/交易规模标准化校准。" },
      { step: "二道 CORF 分层浓缩制作“报告蛋糕”", detail: "针对董事会做 Top-10 浓缩与热力图，防止信息过载掩盖关键矛盾。" },
      { step: "用中位数/分位数稳健刻画高度偏态分布", detail: "剔除极值均值假象，直观预警重大“侥幸逃脱”。" },
      { step: "执行委员会审后下达硬性整改追踪", detail: "把逾期问题（Overdue Issues）纳入高管考核并合规定期外报。" }
    ],
    sections: [
      {
        num: "47.1",
        titleZh: "报告职责、报告蛋糕（Figure 47.1）与风险热力图（Figure 47.2）",
        titleEn: "Reporting Governance, The Reporting Cake & Operational Risk Heatmap",
        summary: "有效的风险报告体系有着严谨分工：第一道防线按标准上报日常异常；**中央企业操作风险职能（CORF，第二道）**负责汇总各部门风险敞口并制作全行统一报告；而**执行委员会（Executive Committee）**与高级管理层在审阅报告后负责下达决定并对业务风险敞口落实实际调整与控制纠偏。\n\n为了满足不同决策层级截然不同的阅读需求，教材以形象的**报告蛋糕（The Reporting Cake，Figure 47.1）**说明分层原则：最底层数据量最大、颗粒度最细，服务于一线部门经理监控日常异常与具体流程指标；越往上至高级风委会和**董事会**，报告应当**愈发精炼浓缩、聚焦高阶战略风险与长期方向趋势**（绝非向董事会倾倒上百条繁琐底层 KRI 数据！）。综合风险报告的核心板块通常涵盖：（1）**Top-10 重大优先风险及其未来变动展望（Outlook）**；（2）**风险登记簿（Risk Register）与操作风险热力图（Heatmap，Figure 47.2）**——以颜色红/琥珀/黄/绿同时标明“固有风险”与“剩余风险”变化轨迹；（3）风险偏好突破监测、KRI 前瞻灯牌、重大侥幸逃脱事件以及内外部审计**问题与整改进度（Issue Monitoring & Overdue Actions）**。",
        keyPoints: [
          "常考反例：千万别错选“给董事会看比部门经理更详细底层的指标”；相反，董事会看高度精炼汇总的顶层战略摘要！",
          "执行整改权责：审查报告后具体动手调整风险敞口和执行整改计划的是**执行委员会/高管**，而不是纯粹的咨询或监督人员。"
        ],
        figures: [
          {
            id: "fig_47_1",
            figNum: "Figure 47.1",
            titleZh: "操作风险分层汇报“报告蛋糕”（The Reporting Cake）",
            captionZh: "原书图示：由底层精细日常业务报告逐级汇总，顶部呈报董事会最精炼战略摘要。",
            kind: "original"
          },
          {
            id: "fig_47_2",
            figNum: "Figure 47.2",
            titleZh: "操作风险矩阵热力图（Operational Risk Heatmap）",
            captionZh: "原书图示：按可能性与严重度二维着色直观排列 RCSA 高优先级剩余风险。",
            kind: "original"
          }
        ]
      },
      {
        num: "47.2",
        titleZh: "统计汇总挑战、标准化与对外监管披露（BCBS 239）",
        titleEn: "Reporting Challenges, Normalization & External Disclosures",
        summary: "汇总并呈现操作风险数据面临两大典型难题：\n1. **高度右偏与厚尾引起的平均值失真**：由于操作损失中存在罕见却巨大的极端赔付，算术平均值会被严重拉偏而失去代表性；因此最佳报告实务是报告**中位数（Median）以及第 1 四分位数（Q1）、第 3 四分位数（Q3）**来忠实反映常规集中区间；同时对尚未造成真实亏损却越过组织容忍度警戒线的**重大侥幸逃脱事件（Near Misses）**必须立即升级上报，且结合前瞻性 KRI 与回顾性真实损失并重。\n2. **规模不可比与定性指标汇总失真**：直接比较大型投行部和微型地方分行的绝对损失金额毫无意义，必须**将操作损失按部门总收入、总成本、预算或资产总额进行标准化（Normalized Ratios）**方可跨条线对标；在汇总多部门定性打分时可配合最坏情况报告（Worst-Case Reporting，发挥提前预警优势但需防过度保守）。对外信息披露遵循巴塞尔原则与 BCBS 239，确保披露数据准确、及时、可追根溯源且向利益相关者清晰展现机构面对极端威胁时的缓释部署。",
        keyPoints: [
          "分位替代均数：针对高度非对称、右偏的操作损失分布，**中位数与四分位距（Q1, Q3）**远比算术均值科学、不易受极端离群点扭曲。",
          "报告绝对值 vs 相对比率：汇报跨部门损失必须标准化（除以总收入/总费用），直接丢出未经标准化处理的绝对金额反而阻碍横向公平比较。"
        ]
      }
    ],
    equations: [
      {
        name: "跨部门标准化损失比率",
        latex: "\\text{Normalized OpLoss}_i = \\frac{\\text{Total Operational Loss}_i}{\\text{Gross Income}_i \\text{ 或 } \\text{Operating Cost}_i}",
        meaning: "消除不同业务部门营业规模差异，使各事业部操作风险强度具备横向可比性。"
      }
    ],
    misconceptions: [
      {
        myth: "既然董事会负责公司最终风控，因此操作风险管理部应当向董事会提交比一线主管更加庞杂明细的所有底层数据指标。",
        reality: "正好相反！遵循“报告蛋糕”原理，给董事会的材料越应当精炼聚焦 Top-10 优先风险、重大偏好越界及趋势展望，避免信息噪音淹没核心洞察。"
      },
      {
        myth: "没有发生实际赔钱的“侥幸逃脱”不必写入风险报告，免得浪费高层注意力。",
        reality: "超过风险容忍度的重大侥幸逃脱是极度珍贵的前瞻警报，必须立即升级并在报告中凸显。"
      }
    ],
    terms: [
      { zh: "报告蛋糕", en: "The Reporting Cake", def: "按组织层级裁剪汇报粒度的金字塔架构，底层支撑一线详细风控，顶层向董事会浓缩展示核心态势。" },
      { zh: "操作风险热力图", en: "Operational Risk Heatmap", def: "以发生概率为纵轴、影响严重度为横轴着色标识剩余风险轻重缓急的可视化工具。" },
      { zh: "最差情况汇总", en: "Worst-Case Reporting", def: "定性风险合并时取子单元中最严重评级作为父单元总评的方法，有利提早报警但可能偏于保守。" }
    ]
  },

  // ==================== READING 48 ====================
  {
    id: 48,
    part: 1,
    partName: "操作风险治理与核心框架",
    titleZh: "R48 全面风险管理（ERM）与压力测试框架",
    titleEn: "Integrated Risk Management",
    los: [
      { id: "LO 48.a", textZh: "说明风险治理、风险偏好与风险文化在全面风险管理（ERM）整合中的核心角色以及 ERM 的战略益处。", textEn: "Describe governance, appetite, and culture in ERM." },
      { id: "LO 48.b", textZh: "对比辨析监管资本（Regulatory Capital）与经济资本（Economic Capital）的目标、风险敏感度与差异。", textEn: "Differentiate between regulatory and economic capital." },
      { id: "LO 48.c", textZh: "阐述健全压力测试框架的七大原则、四类测试方法与设计考量（Figure 48.1）。", textEn: "Describe elements of a sound stress-testing framework." },
      { id: "LO 48.d", textZh: "分析压力测试建模实施挑战（风险相关性不稳、可量化与不可量化情景结合、反向压力测试）。", textEn: "Explain challenges when developing and implementing stress testing." }
    ],
    bigIdea: "全面风险管理（ERM）打破银行内部信用、市场与操作风险“各自为政的孤岛效应”，借助风险分散化效应与经济资本配置提升股东价值——更稳健的 ERM 让银行敢于科学接盘盈利潜力更高的高风险项目；而跨越四大象限的压力测试则成为极端危机下检验资本和经营弹性的终极试金石。",
    mindMapNodes: [
      { title: "ERM 整合效益", items: ["打破孤岛统筹市场/信用/操作及资产负债相关性", "相关性可通过管理决策改变（如调整久期/对冲结构）", "科学承担与自身风险偏好匹配的高潜力高盈利项目"] },
      { title: "监管资本 vs 经济资本", items: ["监管资本：外生硬规定、防系统性外溢、统一可比但敏感度较低", "经济资本：内生自评、保护本行偿付能力与目标信用评级、高风险敏感"] },
      { title: "压力测试分类矩阵", items: ["定量+可衡量：参数压力测试/敏感性分析", "定性+可衡量：部分情景模拟 / 专家打分", "宏观压测（全面统筹） / 反向压测（由败亡结果倒推极端原因）"] },
      { title: "BCBS 压力测试框架原则", items: ["高管与董事会全程监督（Figure 48.1）", "涵盖跨风险相关性与系统反馈环（Feedback Loops）", "转化为实质资本补充、对冲及限额应急举措"] }
    ],
    causalChain: [
      { step: "全行树立统一 ERM 治理与 3LoD 授权", detail: "一线经理在全行批准的风险偏好红线内主动承担经过风险调整评估的风险。" },
      { step: "内部测算经济资本 vs 合规计提监管资本", detail: "以更高的置信水平护航自身高评级（进而降低融资成本）。" },
      { step: "运行敏感性 + 宏观情景 + 反向压力测试", detail: "突破单因子静态视角，把极端情景与资产负债传染联动接入建模。" },
      { step: "触发前瞻管理行动与流动性资本应急", detail: "在资本缓冲真正告罄前缩减敞口、对冲或补充高质量资本。" }
    ],
    sections: [
      {
        num: "48.1",
        titleZh: "ERM 风险整合价值、相关性与资本对比（监管 vs 经济）",
        titleEn: "ERM Integration, Correlations & Regulatory vs Economic Capital",
        summary: "**全面风险管理（Enterprise Risk Management, ERM）**打破传统金融业“市场、信用、操作按各自条线孤立看账”的割裂困局。理解 ERM 须把握四大核心洞见：（1）**风险分散化使全行聚合 VaR 与经济资本通常“小于”各自单独风险资本之和**（因为三大风险间历史相关性小于 \\(+1\\)）；（2）银行资产端与负债端之间的风险相关性**并非一成不变的自然常数，而是可以通过管理层的对冲、币种错配控制或资产负债调整主动改变**；（3）**战略级收益**：绝非一味“躲避所有风险”，一个强大的 ERM 体系让银行能够精准识破高风险背后的回报性价比，从而在风险偏好限额内**主动并审慎地承接更多高盈利潜力的高风险项目**；（4）第一道防线有权在董事会批准的风险偏好红线内自主决定日常敞口，二道与三道各司其职。\n\n区分**监管资本（Regulatory Capital）**与**经济资本（Economic Capital）**：监管资本由央行及巴塞尔委员会按硬性公式（如 \\(8\\%\\) 最低总资本、SA/SMA）制定，核心目标是**保护储户利益并防止单家机构倒闭传染引发系统性危机**；经济资本则是机构内部借助 VaR/ES 等高级量化与情景模型估算吸收一年期非预期损失（UL）所需的自有资本，目标是**守护银行自身稳健偿付能力、匹配内部选定的目标信用评级（例如设定 \\(99.97\\%\\) 置信度以维持 AA 评级——更高置信度虽提高所需资本缓冲，却换来更高信用评级从而显著降低银行的外部发债融资成本！）**。",
        keyPoints: [
          "极高频单选考点：拥有健全 ERM 的重要好处之一，是使公司能在风险可控前提下承接更多高风险但具高盈利潜力的优质项目。",
          "相关性误区：跨风险（信用 vs 市场 vs 操作）相关性在平时既难在单一公司层精准测定，到了危机中还会急剧向 \\(+1\\) 飙升；且资产与负债关联度是可以通过管理手段重塑的。",
          "置信水平与融资成本方向：提高经济资本置信度 -> 持有更多安全缓冲 -> 机构信用评级更高 -> 外部融资成本**更低**（不是更高！）。"
        ]
      },
      {
        num: "48.2",
        titleZh: "压力测试框架原则（Figure 48.1）与四大方法矩阵",
        titleEn: "Stress Testing Framework Principles & Taxonomy Matrix",
        summary: "2007–2009 年全球金融危机暴露了纯历史 VaR 模型在极端危机下“向过去看、假设正态独立”的致命短板，促使各国监管机构全面推广宏观与内部压力测试。Figure 48.1 列示了完整压力测试体系原则：董事会与高管积极监督治理、全面涵盖重大风险且评估相关性/二次传染效应、定期检验模型局限与假设稳健性，以及将压力测试结论切实转化为限额收紧与应急资本储备行动。\n\n按“定量 vs 定性视角”以及“可衡量风险（Measurable） vs 不可衡量/难以量化风险（Unmeasurable）”两维组合，压力测试分类如下（见补充图 48.1）：\n• **参数/敏感性压力测试（Parameter / Sensitivity Stress Testing）**：采用**定量方法**检验单个或少数关键模型参数剧烈跳变对资产组合或资本的冲击，聚焦**可衡量风险**；\n• **宏观与多因子情景压力测试（Scenario / Macro Stress Testing）**：兼顾定量模型与专家宏观叙事，考量经济衰退、利率汇率联动、违约飙升与系统反馈；\n• **反向压力测试（Reverse Stress Testing）**：高度依赖跨学科**定性剖析与极端情景推理**，不预设起点，而是直接从“会导致机构商业模式崩溃或破产的既定灾难结果”出发**逆向倒推“究竟什么联合致命事件链条会把公司拉进破产深渊”**——非常适合发掘**难以传统量化的结构脆弱点与经营弹性死穴**！",
        keyPoints: [
          "定义连连看（高频考点）：参数/敏感性压测 = 定量方法 + 可衡量风险；反向压力测试 = 从既定灾难结局倒推原因（常偏定性推演、极擅挖掘不可常规量化的运营与集中度死穴）。",
          "反向压力测试同时服务于**资本充足检验**与**经营弹性极端失效演练**，绝非仅用来估算一笔财务拨备数字。"
        ],
        figures: [
          {
            id: "fig_48_1",
            figNum: "Figure 48.1",
            titleZh: "巴塞尔压力测试框架核心原则架构",
            captionZh: "原书图示：覆盖治理与职责、方法论与情景覆盖、及时汇报及压力驱动资本规划行动。",
            kind: "original"
          },
          {
            id: "gen_48_stress_matrix",
            figNum: "补充图 48.1",
            titleZh: "R48 操作风险压力测试传导链与四大方法对比",
            captionZh: "呈现宏观冲击传导、定量敏感性/情景测试与从终局倒推的反向压测协同机制。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "全行分散化经济资本加总不等式",
        latex: "\\text{EC}_{\\text{ERM}} = \\sqrt{\\sum_i \\text{EC}_i^2 + 2\\sum_{i<j} \\rho_{ij}\\text{EC}_i\\text{EC}_j} < \\sum_i \\text{EC}_i \\quad (\\text{当 } \\rho_{ij} < 1)",
        meaning: "只要各风险及业务单元之间不是完全正相关，全行总经济资本就小于单一部门/单一风险独立资本的算术之和。"
      }
    ],
    misconceptions: [
      {
        myth: "采用 ERM 把多种风险汇总起来会使得银行总 VaR 大于各个独立风险部门 VaR 之和。",
        reality: "因为存在分散化收益（相关系数通常小于 +1），组合后总 VaR 通常小于或至多等于各子部门独立 VaR 之和。"
      },
      {
        myth: "反向压力测试只用来估算一个银行应对危机所需的精准美元资本储备额，对运营弹性并无大用。",
        reality: "反向压力测试擅长通过“预设商业模式失败/关键服务不可逆瘫痪”倒推供应链、云外包、流动性干涸等隐蔽死穴，是强化经营弹性的大杀器。"
      }
    ],
    terms: [
      { zh: "经济资本", en: "Economic Capital (EC)", def: "机构内部估算用以覆盖自身极端非预期损失（UL）、维护目标信用评级与偿付稳健度的自有资本缓冲。" },
      { zh: "反向压力测试", en: "Reverse Stress Testing", def: "先锚定足以导致机构崩溃或丧失持续经营能力的最坏后果，再逆向溯源识别诱发此后果极端情景的压力测试方法。" },
      { zh: "参数压力测试", en: "Parameter / Sensitivity Stress Testing", def: "通过单独或小幅联动冲击核心模型定量输入参数（如利率、波动率），测试模型稳健性的可衡量风控方法。" }
    ]
  }
);
