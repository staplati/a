window.FRM_CHAPTERS = window.FRM_CHAPTERS || [];

window.FRM_CHAPTERS.push(
  // ==================== READING 81 ====================
  {
    id: 81,
    part: 4,
    partName: "国际、利率与非流动",
    titleZh: "R81 全球银行业美元短缺与国际政策应对",
    titleEn: "The US Dollar Shortage in Global Banking and the International Policy Response",
    los: [
      { id: "LO 81.a", textZh: "识别大金融危机（2007-2009）期间全球美元短缺的成因。", textEn: "Identify the causes of the US dollar shortage during the Great Financial Crisis." },
      { id: "LO 81.b", textZh: "评估在合并实体资产负债表层面审视期限/币种错配的重要性。", textEn: "Evaluate the importance of assessing maturity/currency mismatches across the balance sheets of consolidated entities." },
      { id: "LO 81.c", textZh: "描述国际央行缓解美元短缺的政策应对（互惠货币互换网络）并评估其有效性。", textEn: "Describe the policy response by international central banks to alleviate the US dollar shortage and assess its effectiveness." }
    ],
    bigIdea: "本国央行可以无限印本币充当最后贷款人，却**无法凭空创造美元**。2000-2007 年欧洲等全球大型银行疯狂扩张长期美元资产却靠短期外汇互换与货币市场展期融资；一旦危机来袭融资缩短、资产减值无法脱手，唯有美联储构建的**全球互惠货币互换网络（Swap Lines）**才能化身国际最后贷款人挽狂澜于既倒。",
    mindMapNodes: [
      { title: "三大美元资产融资途径", items: ["借本币 -> 即期换美元买资产", "本币负债经 FX Swap 转美元买资产", "直接同业/央行借美元（不含动用美行授信！）"] },
      { title: "合并表与 BIS 缺口测算", items: ["银行国籍 != 居住地（海外分支记账超 50%）", "仅看单一国家表会严重掩盖脆弱性", "下界：非银美元净头寸（假设非银负债长期）", "上界：非银美元总头寸（假设非银负债短期）"] },
      { title: "美元短缺核心成因", items: ["资产期限被拉长（难售、SIV 回表、授信被提）", "融资期限急剧缩短（货币市场撤出、FX Swap 昂贵）", "海外央行撤回部分美元外汇储备", "注意：他国央行无权发行美元"] },
      { title: "美联储互惠互换网络", items: ["外币质押 -> 无道德风险与信用风险", "2008 年末对 ECB/BOE/SNB 无限额互换", "各国央行通过本地美元拍卖分销", "峰值 $583B -> 2009 年末降至 ~$50B"] }
    ],
    causalChain: [
      { step: "全球扩张催生巨额美元缺口", detail: "2000-2007 年外币债权增逾三倍（$10T 至 $34T），欧洲银行美元融资缺口达 $1-1.2T（宽口径 $2-2.2T）。" },
      { step: "展期停滞双向挤压", detail: "2007 年后 FX Swap 市场扭曲、货币市场撤资、表外工具回表，形成“资产变长、负债变短”。" },
      { step: "资产减记掩盖真实缺口", detail: "若银行未平仓而选择展期，账面减记令表面缺口（$583B）远低于真实缺口（$880B）。" },
      { step: "互换网络化解全球美元荒", detail: "美联储充当国际最后贷款人，经各央行本地拍卖精准注水，避免贱卖美元资产。" }
    ],
    sections: [
      {
        num: "81.1",
        titleZh: "全球合并资产负债表脆弱性与美元融资缺口",
        titleEn: "Global Consolidated Balance Sheets & Funding Gaps",
        summary: "2007 年前的十年间，全球银行大力购置美元贷款与结构化产品，共有**三种典型融资方式**：1. 借入本币 -> 即期换美元买资产（若不套保承担汇率风险，实务常用 FX Swap 对冲）；2. 用**外汇互换（FX Swap）**将本币负债转为美元买资产；3. 直接在**同业市场或向央行借美元**。\n\n若外币资产投资期限超过外币负债到期日，即产生**融资缺口（Funding Gap）**。**本币 vs 外币核心差异**：本币错配可求助本国央行充当最后贷款人，但**外币央行无力凭空创造**。\n\n**为何必须看全球合并资产负债表？**大型银行通过海外分支记账往往超外币债权 **50%**（瑞士极端高达近 80%）；银行**国籍（Nationality）与居住地（Residency）**截然不同，仅看单一国家资产负债表无法察觉整体风险。\n\n**BIS 估算欧洲银行美元融资缺口（2007 年中）**：常规口径 **$1.0-1.2 万亿美元**（若将货币市场视作短期融资则激增至 **$2.0-2.2 万亿美元**）。\n- 若假设对非银部门的美元负债为**较长期**，缺口**下界** = 对非银部门的**美元净头寸（Net Position）**；\n- 若假设对非银部门的美元负债为**较短期**，缺口**上界** = 对非银部门的**美元总头寸（Gross Position）**。",
        keyPoints: [
          "必考区分：非银负债**长期** -> 下界为**净（Net）**头寸；非银负债**短期** -> 上界为**总（Gross）**头寸。",
          "融资方式排除题：危机前三大途径不含“动用美国商业银行信贷额度”。"
        ],
        figures: []
      },
      {
        num: "81.2",
        titleZh: "2007-2009 美元短缺成因与美联储互惠货币互换网络",
        titleEn: "Causes of USD Shortage & International Policy Response",
        summary: "**短缺成因**：长期资产难于以公允价出售（尤以结构化产品为甚）、表外载体 SIV 被迫回表、预留授信额度被客户集中提用，导致资产持有期**被迫拉长**；同时 FX Swap 市场受阻、成本飙升、货币市场撤出银行票据、各国央行抽回部分美元外储，导致融资期限**急剧缩短**。双向挤压引发全球美元荒。\n\n**资产减记对缺口测算的失真影响**：危机期间下界数据表面下跌近 50%，但这具欺骗性——因为大量下跌源自**资产减记**。若银行在即期买入美元平仓，观察缺口（2009 Q1 为 **\\(\\$583\\text{B}\\)**）是准确的；但若银行**选择展期而不平仓**，真实融资缺口将被资产减记低估（真实缺口估计高达 **\\(\\$880\\text{B}\\)**）。\n\n**国际政策应对——美联储互惠货币互换网络（Reciprocal Swap Arrangements）**：由于非美央行无法自行印制美元，美联储通过**以外币质押的互换网络**向 ECB、瑞士央行（早期），随后扩展至加拿大、英格兰、日本以及澳新、拉美与亚洲央行提供美元。2008 年末更将对**英格兰银行、瑞士央行和欧洲央行**的额度改为**无限额（Unlimited）**（占总互换量约 80%），实际上确立了美联储**国际最后贷款人**地位。各海外央行随后通过**本地美元拍卖**将美元分销给本地商业银行（无需美国子公司）。成效显著：互换使用量由峰值 **\\(\\$583\\text{B}\\)** 迅速回落至 2009 年末约 **\\(\\$50\\text{B}\\)**。两大制度优势：1. 印证互换网络可推广至其他货币；2. **不增加道德风险**，因为贷款有**外币质押担保**，美联储不直接承担商业银行信用风险（信用监测仍由所在国央行负责）。",
        keyPoints: [
          "必考误区排雷：非美央行**不会**“发行”美元，也不存在“全球央行减少发行美元导致短缺”；唯有美联储能发行美元。",
          "互换协议是**与海外央行签订**（非直接与非美商业银行签订），并且**有外币质押**（绝非无担保！）。"
        ],
        figures: [
          {
            id: "gen_81_usd_shortage",
            figNum: "补充图 81.1",
            titleZh: "2007-2009 全球银行美元融资缺口与美联储互惠货币互换网络",
            captionZh: "汇总美联储 -> 海外央行 -> 本地拍卖的资金与质押链条，以及资产减记对真实融资缺口的低估失真。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "BIS 欧洲银行美元融资缺口上下界",
        latex: "\\text{Lower Bound} = \\text{Net USD Position to Nonbanks}, \\qquad \\text{Upper Bound} = \\text{Gross USD Position to Nonbanks}",
        meaning: "取决于将对非银行机构的美元负债视为长期稳定（下界）抑或短期须展期（上界）。"
      }
    ],
    misconceptions: [
      {
        myth: "2007-2009 危机中美联储推出的美元互换额度主要是无抵押的信用贷款，因此直接推升了道德风险。",
        reality: "互换协议由外国央行以**本币全额质押**担保，美联储几乎不承担对手信用风险，也不增加道德风险。"
      },
      {
        myth: "全球大型银行只需关注本国境内资产负债表，即可准确识别汇率与期限错配脆弱性。",
        reality: "海外分支机构记账占比普遍超过 50%（瑞士近 80%），唯有审查合并全局表（consolidated global balance sheet）才能暴露真实风险。"
      }
    ],
    terms: [
      { zh: "美元融资缺口", en: "USD Funding Gap", def: "长期美元资产超出长期美元负债的差额，衡量资产到期前须反复展期融通的美元规模。" },
      { zh: "互惠货币互换协议", en: "Reciprocal Swap Arrangements", def: "美联储以外币作质押向海外央行提供美元、再由各国央行经本地拍卖分销的危机救市机制。" },
      { zh: "银行国籍与居住地", en: "Nationality vs. Residency", def: "前者按母行所属国合并统计，后者按分支机构所在国统计，跨境错配必须看合并国籍口径。" }
    ]
  },

  // ==================== READING 82 ====================
  {
    id: 82,
    part: 4,
    partName: "国际、利率与非流动",
    titleZh: "R82 抛补利率平价失效：理解跨货币基差",
    titleEn: "Covered Interest Parity Lost: Understanding the Cross-Currency Basis",
    los: [
      { id: "LO 82.a", textZh: "区分外汇互换（FX Swaps）与跨货币基差互换（Cross-Currency Basis Swaps）的运作机制。", textEn: "Differentiate between the mechanics of FX swaps and cross-currency swaps." },
      { id: "LO 82.b", textZh: "识别影响跨货币互换基差的关键因素。", textEn: "Identify key factors that affect the cross-currency swap basis." },
      { id: "LO 82.c", textZh: "评估 2008 年金融危机后抛补利率平价（CIP）持续失效的原因。", textEn: "Assess the causes of CIP violations after the financial crisis of 2008." }
    ],
    bigIdea: "抛补利率平价（CIP）曾被誉为“国际金融中最接近物理法则的定理”。但在 2008 年金融危机之后，即使恐慌退去，美元相对多数主要货币的**跨货币基差（b）却持续非零**。秘密在于双引擎作用：**三大结构性对冲需求**推开了基差，而**危机后严格资产负债表约束与套利限制**阻止套利者把它抹平。",
    mindMapNodes: [
      { title: "CIP 理论核心", items: ["无套利均衡：(F - S) 反映两币利率差", "直接投美元 vs 换外币锁远期收益须相等", "所需数据：S、F、本币利率 r、外币利率 r*（缺一不可）"] },
      { title: "FX Swap vs 跨货币基差互换", items: ["FX Swap：短期、按远期点数报价、到期按远期 F 换回、无期间付息", "跨货币互换：长期(>1年)、到期按初始即期 S 换回、期间付息并含基差 b"] },
      { title: "危机期两大偏离因子", items: ["标的外汇市场流动性枯竭（买卖价差走阔）", "信用风险溢价上升（对手违约与主权 CDS 走阔）"] },
      { title: "后危机持续失效双引擎", items: ["基差打开：银行对冲错配/机构对冲组合/美企发外债换美元", "基差不闭合：套利须扩表、CVA/资本/融资与盯市流动性限制"] }
    ],
    causalChain: [
      { step: "美元融资与对冲需求激增", detail: "跨国银行、保险养老金与海外发债美企蜂拥在 FX Swap 市场借入美元或锁汇对冲。" },
      { step: "远期点数 (F - S) 偏离 CIP", detail: "市场赋予美元显著溢价，导致远期点数过宽，出现非零跨货币基差 b。" },
      { step: "套利资金面临多重现实约束", detail: "套利交易须双向扩表，叠加巴塞尔杠杆监管、CVA 信用成本与逐日盯市融资风险。" },
      { step: "非零基差长期化常态化", detail: "CIP 并非理论错误，而是现实市场摩擦与资产负债表成本在价格中的真实反映。" }
    ],
    sections: [
      {
        num: "82.1",
        titleZh: "CIP 理论、FX 互换 vs 跨货币互换及持续失效双引擎",
        titleEn: "CIP Mechanics, Swaps Comparison & Persistent Violations",
        summary: "**抛补利率平价（CIP）**表明直接投资美元（利率 \\(r\\)）与“即期 \\(S\\) 换外币 -> 投外币利率 \\(r^*\\) -> 远期 \\(F\\) 锁回美元”必须等收益，否则存在无风险套利。2008 年以来美元长期享有溢价，远期点数 \\(F - S\\) 持续“过宽”（大于利差隐含水平）。\n\n**外汇互换（FX Swap）与跨货币基差互换（Cross-Currency Basis Swap）精准对比**：\n- **FX Swap**：通常**短期（<=1年）**；按**远期点数（\\(F-S\\)）**报价；期初按即期 \\(S\\) 换币、**到期按远期汇率 \\(F\\) 换回**；**存续期内无利息交换**。\n- **Cross-Currency Basis Swap**：通常**长期（>1年）**；期初按即期 \\(S\\) 换币、**到期按初始即期汇率 \\(S\\) 换回（非远期！）**；**存续期内定期交换两币参考浮动利息并附加基差 \\(b\\)**。基差 \\(b\\) 即“为使 CIP 重新成立而须对美元利率调整的幅度”——CIP 成立时 \\(b=0\\)；否则借美元方须多付基差（或按外币侧口径理解折让）。自 2007-2009 危机以来，相对于多数主要货币的美元跨货币基差持续**大于零（以原书美元利率调整项 \\(r+b\\) 口径）**。\n\n**危机期导致基差偏离的两大因子**：1. 标的即/远期外汇市场**流动性枯竭**（价差走阔吞噬套利）；2. **风险溢价上升**（交易对手信用风险与主权债券 CDS 利差上升）。\n\n**后危机持续偏离的双引擎**：\n- **基差为何打开（三大对冲需求扩张）**：1. **银行**用 FX Swap 管理表内币种错配；2. **机构投资者（保险、银行）**对冲海外投资组合外汇风险；3. **美国非金融企业**在海外信用利差收窄时发行外币债并用 FX Swap 换回美元。\n- **基差为何不闭合（套利限制 Limits to Arbitrage）**：CIP 套利必须**扩张套利者资产负债表**，带来双边信用风险（及上升的 CVA 成本）、资本与融资成本及逐日盯市流动性风险；危机后受监管、股东和债权人严控，资产负债表极其昂贵，**套利融资成本日益直接反映在基差中**。",
        keyPoints: [
          "必考互换对比：FX Swap = 短期、远期点数报价、到期按远期 **F** 换回、无期间付息；跨货币互换 = 长期(>1年)、到期按初始即期 **S** 换回、期间交换浮动利息 + 基差 **b**。",
          "跨货币基差定义：为使 CIP 成立而必须对其中一种货币利率进行调整的幅度（\\(b\\)）。",
          "CIP 失效**不是**因为抛补利率平价理论本身错误，而是对冲需求 + 扩表套利限制（融资/监管/CVA 成本）所致。"
        ],
        figures: [
          {
            id: "gen_82_cip_basis",
            figNum: "补充图 82.1",
            titleZh: "抛补利率平价 (CIP) 失效双引擎: 对冲需求扩张 + 套利限制",
            captionZh: "汇总三大基差打开需求、三大套利限制约束以及 FX Swap 与跨货币基差互换的核心机制差异。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "抛补利率平价（CIP）与远期点数形式",
        latex: "\\frac{F}{S} = \\frac{1 + r}{1 + r^*}, \\qquad F - S = S \\left(\\frac{1 + r}{1 + r^*} - 1\\right)",
        meaning: "\\(S, F\\) 为每单位外币折合美元汇率，\\(r\\) 为美元利率，\\(r^*\\) 为外币利率。"
      },
      {
        name: "含跨货币互换基差 b 的修正等式（原书美元侧口径）",
        latex: "F - S = S \\left(\\frac{1 + r + b}{1 + r^*}\\right) - S",
        meaning: "危机后 \\(F - S\\) 长期“过宽”，对应原书定义下调整在美元利率侧的基差 \\(b > 0\\)。"
      }
    ],
    misconceptions: [
      {
        myth: "只要知道本币利率以及两种货币的即期和远期汇率，无需外币利率即可检验 CIP 是否成立。",
        reality: "CIP 必须同时具备两币的即期汇率、远期汇率以及**两种货币各自**的货币市场利率共四个输入。"
      },
      {
        myth: "跨货币基差互换在到期时按预设远期汇率换回本金，而 FX Swap 按初始即期汇率换回。",
        reality: "正好记反！FX Swap 到期按**远期汇率 \\(F\\)** 换回；跨货币互换到期按**初始即期汇率 \\(S\\)** 换回。"
      }
    ],
    terms: [
      { zh: "抛补利率平价", en: "Covered Interest Parity (CIP)", def: "无套利均衡条件，即远期与即期汇率升贴水须恰好等于两国货币市场利率差。" },
      { zh: "跨货币互换基差", en: "Cross-Currency Swap Basis (b)", def: "使 CIP 重新成立所需在一种货币利率上施加的利差调整幅度。" },
      { zh: "套利限制", en: "Limits to Arbitrage", def: "扩表资本占用、融资成本、CVA 信用风险与逐日盯市流动性限制阻碍套利资金抹平价差。" }
    ]
  },

  // ==================== READING 83 ====================
  {
    id: 83,
    part: 4,
    partName: "国际、利率与非流动",
    titleZh: "R83 利率变动风险管理：资产负债管理与久期技术",
    titleEn: "Risk Management for Changing Interest Rates: ALM and Duration Techniques",
    los: [
      { id: "LO 83.a", textZh: "讨论资产负债管理（ALM）策略如何帮助银行对冲利率风险。", textEn: "Discuss how ALM strategies can help a bank hedge against interest rate risk." },
      { id: "LO 83.b", textZh: "描述利率敏感缺口（IS Gap）管理，并运用该策略最大化银行净息差（NIM）。", textEn: "Describe IS gap management and apply this strategy to maximize a bank's NIM." },
      { id: "LO 83.c", textZh: "描述久期缺口（Duration Gap）管理，并运用该策略保护银行净资产（Net Worth）。", textEn: "Describe duration gap management and apply this strategy to protect a bank's net worth." },
      { id: "LO 83.d", textZh: "讨论利率敏感缺口管理与久期缺口管理的局限性。", textEn: "Discuss the limitations of IS gap management and duration gap management." }
    ],
    bigIdea: "利率变动同时袭击银行损益表与资产负债表：短期利润表看 **NII / NIM**，靠**利率敏感缺口（IS Gap）**管理；长期资产负债表看**净资产（Equity）**，靠**杠杆调整久期缺口（Leverage-Adjusted Duration Gap）**免疫。记住典型按揭银行的双缺口画像：借短投长 -> **IS 缺口为负、久期缺口为正** -> 升息时利润与净值**双杀**！",
    mindMapNodes: [
      { title: "ALM 与两大基准利率风险", items: ["整合管理资产负债双侧（ALCO 主导）", "再投资风险（利率变动影响未来利息再投）", "价格/市场风险（升息压低固收资产现值）"] },
      { title: "利率敏感缺口（IS Gap）", items: ["NIM = NII / 生息资产", "IS Gap = 敏感资产 - 敏感负债", "相对缺口 = Gap/总资产；ISR = 敏感资产/敏感负债", "Delta NII = Delta i * IS Gap（加权版修正不同步）"] },
      { title: "杠杆调整久期缺口", items: ["因 A > L，仅 DA = DL 无法免疫净资产", "Gap = DA - DL * (总负债 / 总资产)", "正缺口 + 升息 -> 净资产下降", "负缺口 + 升息 -> 净资产上升"] },
      { title: "两大缺口各自局限性", items: ["IS 缺口：利率不同步/桶内速度不一/重定价时点难界定/激进增波动", "久期缺口：活期存款现金流难定/早偿不确定/凸度误差/非平行移动/久期漂移"] }
    ],
    causalChain: [
      { step: "划分重定价时间桶与敏感项目", detail: "到期、浮动利率或有不确定早偿/提款的项目均属利率敏感（见图 83.1）。" },
      { step: "计算 IS 缺口并预估 NII/NIM", detail: "IS Gap > 0 资产敏感（升息利好）；IS Gap < 0 负债敏感（升息利空）。" },
      { step: "计算资产/负债加权久期与缺口", detail: "必须乘以杠杆系数 L/A 得到杠杆调整久期缺口，精准保护股东净资产。" },
      { step: "正视模型假设局限并动态对冲", detail: "运用加权 IS 缺口应对异步调息，警惕凸度及曲线非平行移动误差。" }
    ],
    sections: [
      {
        num: "83.1",
        titleZh: "ALM 框架、净息差（NIM）与利率敏感缺口（IS Gap）",
        titleEn: "ALM, NIM & Interest-Sensitive Gap Management",
        summary: "**资产负债管理（ALM）**由 ALCO 统筹将资产负债双侧视为整体，同时防控**再投资风险**与**价格（市场）风险**。盈利核心指标为**净息差（NIM = NII / 生息资产）**，其中净利息收入 **NII = 利息收入 - 利息支出**。\n\n**IS 缺口四步法**：1. 选定重定价时间桶（如 30 天、90 天、1 年）；2. 归集在桶内**到期、浮息重置或预期提前还款/提款**的利率敏感资产（IS Assets）与负债（IS Liabilities）（示例见原书 **Figure 83.1**）；3. 计算 \\(\\text{IS Gap} = \\text{IS Assets} - \\text{IS Liabilities}\\) 及累计缺口；4. 估算利率变动对 NII 影响：\\(\\Delta \\text{NII} = \\Delta i \\times \\text{IS Gap}\\)（亦可用**加权 IS 缺口**乘以各项目利率敏感系数权重）。\n\n**灵敏度规则**：**\\(\\text{IS Gap} > 0\\)**（资产敏感，\\(\\text{ISR} > 1\\)）-> 升息提振 NII/NIM；**\\(\\text{IS Gap} < 0\\)**（负债敏感，\\(\\text{ISR} < 1\\)）-> 升息压制 NII/NIM。对负债敏感缺口银行，预期升息时须**提高资产敏感度**（卖长债买短债、固定改浮动按揭）或**降低负债敏感度**（隔夜回购改 5 年定期 CD）；绝不可反向增加隔夜联邦基金借款！详见原书 **Figure 83.2-83.3**。",
        keyPoints: [
          "必考 NIM 计算：分母是**生息资产（Earning Assets）**而非总资产！（例 Gray Sky Bank 总资产 50B、生息 45B，NIM = 1.8 / 45 = 4.00%）。",
          "加权 IS 缺口：\\(\\Delta \\text{NII} = \\Delta i \\times (\\sum w_A A_i - \\sum w_L L_j)\\)。"
        ],
        figures: [
          { id: "fig_83_1", figNum: "Figure 83.1", titleZh: "利率敏感与非敏感资产负债分类示例", captionZh: "原书图示：列出短期证券、浮息贷、货币市场融资、MMDA 与固定利率贷款/长期债务对照。", kind: "original" },
          { id: "fig_83_2", figNum: "Figure 83.2", titleZh: "IS 缺口分析表（多时间桶与累计缺口）", captionZh: "原书图示：0-30 天缺口 -700（负债敏感），31-90 天缺口 +900（资产敏感），总累计缺口为 0。", kind: "original" },
          { id: "fig_83_3", figNum: "Figure 83.3", titleZh: "各时间桶 NII 与 NIM 收支测算表", captionZh: "原书图示：量化利率平行上行 1% 时 0-30 天 NII 减少 7、31-90 天增加 9。", kind: "original" }
        ]
      },
      {
        num: "83.2",
        titleZh: "杠杆调整久期缺口与两大缺口局限性",
        titleEn: "Leverage-Adjusted Duration Gap & Limitations",
        summary: "IS 缺口只管当期损益（NII），不管股东资本（Net Worth = A - L）。因银行资产通常大于负债（正净资产），仅令 \\(D_A = D_L\\) 不足以免疫净值，必须使用**杠杆调整久期缺口**：\\(\\text{Gap}_D = D_A - D_L \\times \\frac{\\text{总负债}}{\\text{总资产}}\\)。免疫条件为 \\(D_A = D_L \\times (L / A)\\)。\n- **正久期缺口（>0）**：资产美元价格敏感度高于负债 -> **升息令净资产下降**；\n- **负久期缺口（<0）**：负债美元价格敏感度高于资产 -> **升息令净资产上升**；\n- 典型按揭银行（30 年固定按揭由回购和短期 CD 支撑）呈现 **IS 缺口为负 + 杠杆调整久期缺口为正** -> 升息时双输！\n\n**两大缺口局限性对比（极高频概念辨析题）**：\n- **IS 缺口局限**：资产与负债利率不同步变动；桶内变动速度不一；活期/储蓄利率由银行随时调整、重定价时点难辨；激进操作放大盈利波动。\n- **久期缺口局限**：**难以界定无到期日存款（活期/储蓄）的现金流模式以算久期**；贷款早偿不确定；大额利率变动下受**凸度（Convexity）**影响仅线性近似（注意：**凸度使低利率时久期更长、敏感度更高，高利率时敏感度反而更低！**）；假设收益率曲线**平行移动**；久期随利率变化而漂移。",
        keyPoints: [
          "考纲必考区分：“活期存款现金流模式难以界定”属**久期缺口**局限；“利率不同步、桶内速度不一、重定价时点难识别”属 **IS 缺口**局限。",
          "正久期缺口 + 升息 = 净值**下降**；负 IS 缺口 + 升息 = NIM **下降**。",
          "凸度方向：低利率环境久期更大、净资产对利率更敏感；高利率环境敏感度较低。"
        ],
        example: {
          title: "银行资产组合久期与资产价值变动（原书 Example）",
          given: "按揭 \\(\\$120\\text{M}\\) (D=7.4)、商贷 \\(\\$40\\text{M}\\) (D=0.8)、国债 \\(\\$60\\text{M}\\) (D=6.5)、消费贷 \\(\\$30\\text{M}\\) (D=1.4)，贴现率 2.5% 升至 3.0%。",
          solution: "资产组合久期 \\(D_A = (120\\times 7.4 + 40\\times 0.8 + 60\\times 6.5 + 30\\times 1.4)/250 = 5.41\\) 年；价格变动率 \\(= -5.41 \\times \\frac{0.005}{1.025} = -2.64\\%\\)；总资产减少 \\(\\approx \\$6.6\\text{M}\\)。"
        },
        figures: [
          {
            id: "gen_83_is_duration_gap",
            figNum: "补充图 83.1",
            titleZh: "IS 缺口与杠杆调整久期缺口决策矩阵",
            captionZh: "并排对照利率变动对 NII/NIM（IS 缺口）与银行净资产（久期缺口）的双向影响符号。",
            kind: "generated"
          }
        ]
      }
    ],
    equations: [
      {
        name: "净息差（NIM）与 IS 缺口对 NII 的影响",
        latex: "\\text{NIM} = \\frac{\\text{NII}}{\\text{生息资产}}, \\qquad \\Delta \\text{NII} = \\Delta i \\times (\\text{IS Assets} - \\text{IS Liabilities})",
        meaning: "相对缺口 \\(= \\text{IS Gap} / \\text{总资产}\\)，利率敏感比率 \\(\\text{ISR} = \\text{IS Assets} / \\text{IS Liabilities}\\)。"
      },
      {
        name: "加权 IS 缺口变动公式",
        latex: "\\Delta \\text{NII} = \\Delta i \\times \\left(\\sum w_{A,j} A_j - \\sum w_{L,k} L_k\\right)",
        meaning: "\\(w\\) 为各敏感资产负债相对于基准利率（如联邦基金利率）的调整弹性权重。"
      },
      {
        name: "久期价格近似与杠杆调整久期缺口",
        latex: "\\frac{\\Delta P}{P} \\approx -D \\times \\frac{\\Delta i}{1 + i}, \\qquad \\text{Gap}_{\\text{lev}} = D_A - D_L \\times \\frac{\\text{Total Liabilities}}{\\text{Total Assets}}",
        meaning: "净资产免疫要求 \\(D_A = D_L \\times (L / A)\\)。"
      }
    ],
    misconceptions: [
      {
        myth: "只要银行正久期缺口扩大，预期利率上升将使资产价值增速快于负债，从而提升银行净资产。",
        reality: "债券价格与利率反向变动；正久期缺口意味资产久期长于杠杆加权负债久期，升息时资产**跌得更惨**，净资产大幅缩水。"
      },
      {
        myth: "IS 缺口管理的最大优点是同时完全对冲了银行净收入与净资产两大风险。",
        reality: "IS 缺口仅关注短期损益表（NII/NIM），无法自动免疫股东净资产价值（需依赖久期缺口）。"
      }
    ],
    terms: [
      { zh: "净息差", en: "Net Interest Margin (NIM)", def: "净利息收入除以生息资产总额，衡量银行核心息差盈利能力。" },
      { zh: "利率敏感比率", en: "Interest Sensitivity Ratio (ISR)", def: "利率敏感资产除以利率敏感负债，大于 1 为资产敏感，小于 1 为负债敏感。" },
      { zh: "杠杆调整久期缺口", en: "Leverage-Adjusted Duration Gap", def: "考虑资产大于负债后的修正久期差额，直接决定利率波动对银行净资产的冲击。" },
      { zh: "凸度", en: "Convexity", def: "资产价格与利率之间的非线性弯曲关系，令久期法在大额利率变动下产生近似误差。" }
    ]
  },

  // ==================== READING 84 ====================
  {
    id: 84,
    part: 4,
    partName: "国际、利率与非流动",
    titleZh: "R84 非流动性资产",
    titleEn: "Illiquid Assets",
    los: [
      { id: "LO 84.a", textZh: "评估非流动性资产市场的四大特征。", textEn: "Evaluate the characteristics of illiquid markets." },
      { id: "LO 84.b", textZh: "讨论市场不完美（Market Imperfections）与非流动性之间的关系。", textEn: "Discuss the relationship between market imperfections and illiquidity." },
      { id: "LO 84.c", textZh: "评估三大偏差对非流动性资产报告回报率的影响。", textEn: "Assess the impact of biases on reported returns for illiquid assets." },
      { id: "LO 84.d", textZh: "解释回报去平滑化（Unsmoothing）的过程及其效果。", textEn: "Explain the process of unsmoothing returns and the effects of unsmoothing." },
      { id: "LO 84.e", textZh: "比较跨资产类别与资产类别内部的非流动性风险溢价，以及获取溢价的四大策略。", textEn: "Compare illiquidity risk premiums across and within asset categories." },
      { id: "LO 84.f", textZh: "评估将非流动性资产配置进组合的影响（含再平衡、交易及比例优化）。", textEn: "Evaluate the impact of allocating illiquid assets to a portfolio." }
    ],
    bigIdea: "房产、私募股权与基础设施规模庞大，占个人总财富约 90%。但非流动性资产报告出的高夏普比率与低波动率往往是**三大统计偏差（幸存者、样本选择、不频繁交易）**制造的海市蜃楼！**跨资产类别**并未证实存在显著风险调整后非流动性溢价，真正稳健的溢价存在于**同一资产类别内部**（如 OTR vs OFR、高流动性 vs 低流动性股票）。",
    mindMapNodes: [
      { title: "非流动市场四大特征", items: ["大多数资产都或多或少缺乏流动性", "市场规模极大（超传统股债总市值）", "占投资者组合绝大部分（个人约 90%）", "危机时即便液态市场也会彻底枯竭"] },
      { title: "六大市场不完美", items: ["市场参与成本（客户群效应 clientele effect）", "交易成本（尽调/律师/税费）", "搜寻摩擦（难找匹配大买家）", "信息不对称（柠檬市场冻结）", "价格冲击与融资约束"] },
      { title: "三大报告偏差与去平滑", items: ["幸存者偏差：虚高回报 1%-4%+", "样本选择偏差：高估 Alpha，低估 Beta 与方差", "不频繁交易：低估波动/Beta/相关，高估夏普", "去平滑化：加回噪音还原真实高波动"] },
      { title: "溢价规律与四大获取策略", items: ["跨类无明确溢价；类内溢价显著", "4 策略：被动配置 / 类内选券 / 个券做市 / 动态因子（效果最大！）", "组合后果：降最优持仓、再平衡偏离、须少消费"] }
    ],
    causalChain: [
      { step: "市场不完美阻碍自由成交", detail: "即便愿付高昂交易成本，搜寻摩擦、信息不对称与融资约束仍会导致无法成交。" },
      { step: "三大偏差扭曲历史业绩表", detail: "停报/僵尸企业与稀疏估值制造出“高收益、低波动、低相关”的虚假繁荣。" },
      { step: "去平滑化还原真实风险", detail: "引入噪音打破自相关后，NCREIF 波动率由 2.25% 跃升至 6.26%，相关性近翻倍。" },
      { step: "理性收割类内溢价与管理配置", detail: "警惕跨类高估，优先通过动态再平衡因子策略赚取逆周期流动性溢价。" }
    ],
    sections: [
      {
        num: "84.1",
        titleZh: "市场特征、市场不完美、三大偏差与去平滑化",
        titleEn: "Illiquid Markets, Imperfections, Biases & Unsmoothing",
        summary: "**四大特征**：1. 大多数资产多少都缺流动性（上市股秒级换手 >100%、OTC 股 25%-35%、市政债半年一易、住宅年换手 5%、基建 50-60 年、艺术品 40-70 年）；2. 规模极其庞大（美住宅按揭 \\(\\$16\\text{T}\\) + 机构地产 \\(\\$9\\text{T}\\) > NYSE+Nasdaq 合计 \\(\\$17\\text{T}\\)）；3. 占投资者财富大头（不计人力资本个人约 90%，大学捐赠约 25%，养老金约 20%，高端藏品“珍宝资产”美 10%/海外 20%）；4. 流动性危机每十年左右席卷全球，即便 CP/回购/拍卖利率证券（ARS）也会冻结。\n\n**市场不完美**：市场参与成本（**客户群效应**）、交易成本（尽调/律师/投行费），以及即便愿付成本也难成交的四大摩擦——**搜寻摩擦（Search Frictions）**、**信息不对称（柠檬市场）**、**价格冲击**与**融资约束**。\n\n**三大回报报告偏差（核心必考！）**：\n1. **幸存者偏差（Survivorship Bias）**：差基金停报、失败退市或从不上报 -> 共同基金虚高 1%-2%，非流动资产可虚高 **4%+**（高估回报与夏普比率）。\n2. **样本选择偏差（Sample Selection Bias）**：资产常在高价时卖出/上市，亏损公司不清算成**僵尸企业（Zombie Companies）** -> **高估 Alpha**（有研究风投对数收益 Alpha 由 >90% 修正至 -7%），**低估 Beta 与方差**。\n3. **不频繁交易偏差（Infrequent Trading / 估值平滑）**：人为压低**波动率、Beta、跨资产相关性**，推高**序列自相关性（Serial Correlation）**与**夏普比率**。\n\n**去平滑化（Unsmoothing）**：滤波通常去除噪音，而去平滑化反向**加回噪音**以还原真实波动。实证：1990s 地产衰退报告 -5.3% -> 去平滑后 **-22.6%**；2008.12 NCREIF 报告 -8.3% -> 去平滑后 **-36.3%**，季度波动率由 **2.25% 跃至 6.26%**（近股市 7.5%），与 S&P 500 相关性由 **9.2% 升至 15.8%**。",
        keyPoints: [
          "必考辨析：教材三大偏差为幸存者、样本选择、不频繁抽样/交易——不含“换手率偏差（Turnover bias）”。",
          "平滑操作（Smoothing）**不会**提高市场 Beta，而是**压低**波动率与 Beta、抬高自相关性与夏普比率。"
        ],
        figures: [
          {
            id: "gen_84_unsmoothing_biases",
            figNum: "补充图 84.1",
            titleZh: "非流动性资产三大报告偏差与去平滑化实证",
            captionZh: "汇总三大偏差的扭曲方向，并以 NCREIF 实证对比去平滑化前后跌幅、波动率与相关性的剧烈还原。",
            kind: "generated"
          }
        ]
      },
      {
        num: "84.2",
        titleZh: "跨类 vs 类内非流动性溢价及组合配置",
        titleEn: "Illiquidity Risk Premiums & Portfolio Allocation",
        summary: "**跨资产类别溢价（图 84.1，Ilmanen 1990-2009）**：表面看似风投（16%-17%）、并购（13%）、林地（12%）高于现金/股票（4%+），但**缺乏坚实证据证实跨资产类别存在风险调整后非流动性溢价**——原因有四：报告偏差虚高收益压低风险；非流动资产含其他风险（调整后甚至不如标普 500）；无不可投资的“市场指数”（难以分散特质风险）；无法剥离被动因子回报与基金经理主动 Alpha。\n\n**资产类别内部溢价（证据充分！）**：\n- 美债市场：新券 OTR 收益率低于旧券 OFR（危机时同到期 T-bond 价甚至较 T-note 低逾 5%）；\n- 公司债市场：流动性解释投资级 7%、高收益垃圾债 **22%** 的收益率变异（买卖价差每扩 1 bp，利差扩逾 2 bps）；\n- 股票市场：**12 项非流动因子**推升低流动股收益（价差、量、换手率、买卖发起量、Amihud 比率、大单冲击、逆向选择、报价规模、深度、交易频率、**零收益天数占比**［非正收益天数！］、收益自相关）。\n\n**二级市场折价**：PE 基金二级市场极端时折价 30%-50%（2008 年哈佛捐赠基金缩水 \\(\\$8\\text{B}\\) 即 22%，卖 PE 面临 50% 折价）；对冲基金因有定期赎回窗口，危机折价仅 6%-8%。\n\n**收割非流动性溢价的四大策略**：1. **被动配置**至非流动性资产类（如地产）；2. **类内流动性选券**（专挑类内低流动资产）；3. **个券做市商**（如 DFA 逆向提供流动性）；4. **整体组合层面的动态因子策略**（多非流动、空流动 + 逆周期再平衡）——**最易实施且对组合回报影响最大！**\n\n**组合配置影响**：不能“吃”非流动资产。不频繁交易会**降低最优持仓比例**、导致再平衡大幅偏离目标、投资者须**减少消费**以对冲不可交易风险、且不存在严格意义上的“非流动套利”。",
        keyPoints: [
          "必考陷阱：股票非流动因子包含**零收益记录数量（Number of zero returns）**，而非正收益记录数量；新券/旧券属债券市场而非股票因子。",
          "最易实施且回报效应最大的策略 = **组合层面的动态因子策略**；最典型的被动策略 = **将部分组合配置于非流动性资产类**。"
        ],
        figures: [
          {
            id: "fig_84_1",
            figNum: "Figure 84.1",
            titleZh: "流动性与预期回报关系图（Ilmanen 1990-2009）",
            captionZh: "原书图示：表面显示越靠右越非流动的资产预期回报越高，但经偏差与多因子风险调整后跨类溢价并不稳固。",
            kind: "original"
          }
        ]
      }
    ],
    equations: [
      {
        name: "Amihud 非流动性比率概念",
        latex: "\\text{ILLIQ}_i = \\frac{1}{D_i} \\sum_{t=1}^{D_i} \\frac{|R_{i,t}|}{\\text{Volume}_{i,t}}",
        meaning: "衡量单位美元交易额引起的日收益率绝对波动幅度，值越大说明股票越缺乏流动性。"
      },
      {
        name: "AR(1) 去平滑化回报率还原示意",
        latex: "r_t^* = \\frac{r_t - \\rho \\, r_{t-1}}{1 - \\rho}, \\qquad \\sigma^* \\approx \\sigma \\sqrt{\\frac{1 + \\rho}{1 - \\rho}}",
        meaning: "当报告收益存在显著正一阶自相关 \\(\\rho > 0\\) 时，真实去平滑波动率 \\(\\sigma^*\\) 远高于报告波动率 \\(\\sigma\\)。"
      }
    ],
    misconceptions: [
      {
        myth: "图 84.1 的向上倾斜散点证明跨资产类别之间必然存在显著的风险调整后非流动性溢价。",
        reality: "跨类别高回报常被报告偏差、额外非流动性风险及缺乏可投资指数虚增；稳健溢价主要存在于**资产类别内部**。"
      },
      {
        myth: "由于对冲基金经理在月末采用估值平滑操作，其测算出的市场 Beta 和波动率将被人为抬高。",
        reality: "平滑操作会**人为压低**波动率、Beta 与跨资产相关性，同时虚高自相关性与夏普比率。"
      }
    ],
    terms: [
      { zh: "客户群效应", en: "Clientele Effect", def: "高参与成本与专业门槛导致某些非流动市场仅局限少数特定机构参与，削弱流动性。" },
      { zh: "搜寻摩擦", en: "Search Frictions", def: "即便愿意支付高昂费用，因标的复杂或体量庞大而难以迅速寻获合适交易对手的障碍。" },
      { zh: "去平滑化", en: "Unsmoothing Returns", def: "向报告收益中加回噪音以消除稀疏估值平滑效应、还原真实波动率与相关性。" },
      { zh: "僵尸企业", en: "Zombie Companies", def: "私募组合中陷于困境但未及时清算披露的空壳公司，加剧样本选择偏差。" }
    ]
  }
);
