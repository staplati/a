window.FRM_SIMULATORS = window.FRM_SIMULATORS || {};

(function () {
  function applyMath(el) {
    if (window.renderFrmMath) window.renderFrmMath(el);
  }

  function sliderHtml(id, label, min, max, step, val, fmt) {
    return (
      '<div class="slider-row">' +
      '<div class="slider-head"><span class="slider-label">' + label + '</span>' +
      '<span class="slider-val" id="' + id + '_v">' + (fmt ? fmt(val) : val) + '</span></div>' +
      '<input class="range-input" type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '">' +
      '</div>'
    );
  }

  function readout(label, valueHtml, cls) {
    return '<div class="readout-card"><span class="readout-lbl">' + label + '</span><span class="readout-val ' + (cls || '') + '">' + valueHtml + '</span></div>';
  }

  // R42: 重要业务服务冲击容忍度 vs 恢复曲线模拟器
  window.FRM_SIMULATORS[42] = {
    title: "重要业务服务冲击容忍度（Impact Tolerance）压力模拟器",
    subtitle: "调节热备切换时间（RTO）与极端中断冲击时长，观察客户伤害是否突破冲击容忍边界",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s42_mtpd", "冲击容忍上限 (小时)", 2, 24, 1, 8, function (v) { return v + " 小时"; }) +
        sliderHtml("s42_outage", "实际极端中断时长 (小时)", 1, 24, 1, 6, function (v) { return v + " 小时"; }) +
        sliderHtml("s42_cap", "异地热备带宽承接率 (%)", 20, 100, 10, 80, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s42_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 260" class="sim-svg" id="s42_svg"></svg></div>' +
        '</div>';
      var mtpd = el.querySelector("#s42_mtpd"), out = el.querySelector("#s42_outage"), cap = el.querySelector("#s42_cap");
      function upd() {
        var M = +mtpd.value, O = +out.value, C = +cap.value;
        el.querySelector("#s42_mtpd_v").textContent = M + " 小时";
        el.querySelector("#s42_outage_v").textContent = O + " 小时";
        el.querySelector("#s42_cap_v").textContent = C + "%";
        var effOutage = +(O * (1 - (C - 20) / 140)).toFixed(1);
        var breach = effOutage > M;
        var harm = Math.round(Math.pow(effOutage, 1.55) * (120 - C) * 0.45);
        el.querySelector("#s42_ro").innerHTML =
          readout("有效等效中断时长", "\\(" + effOutage + "\\text{ h}\\)", breach ? "bad" : "good") +
          readout("市场/客户伤害评估", breach ? "突破容忍 (" + harm + " 指数)" : "容忍度内 (" + harm + " 指数)", breach ? "bad" : "good");
        var svg = el.querySelector("#s42_svg");
        var xM = 50 + (M / 24) * 390, xO = 50 + (effOutage / 24) * 390;
        var pts = [];
        for (var h = 0; h <= 24; h += 1) {
          var x = 50 + (h / 24) * 390;
          var yVal = Math.min(180, Math.pow(Math.min(h, effOutage), 1.45) * 1.4 + (h > effOutage ? 0 : 0));
          if (h > effOutage) yVal = Math.max(20, Math.pow(effOutage, 1.45) * 1.4 * Math.exp(-(h - effOutage) * 0.45));
          pts.push(x.toFixed(1) + "," + (210 - yVal).toFixed(1));
        }
        svg.innerHTML =
          '<rect x="50" y="30" width="' + (xM - 50) + '" height="180" fill="#ECFDF5" opacity="0.65"/>' +
          '<rect x="' + xM + '" y="30" width="' + (440 - xM) + '" height="180" fill="#FEF2F2" opacity="0.7"/>' +
          '<line x1="50" y1="210" x2="440" y2="210" stroke="#475569" stroke-width="1.5"/>' +
          '<line x1="50" y1="30" x2="50" y2="210" stroke="#475569" stroke-width="1.5"/>' +
          '<line x1="' + xM + '" y1="25" x2="' + xM + '" y2="215" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,4"/>' +
          '<polyline fill="none" stroke="' + (breach ? '#DC2626' : '#0D9488') + '" stroke-width="3" points="' + pts.join(" ") + '"/>' +
          '<circle cx="' + xO + '" cy="' + (210 - Math.min(180, Math.pow(effOutage, 1.45) * 1.4)) + '" r="6" fill="' + (breach ? '#DC2626' : '#4F46E5') + '"/>' +
          '<text x="' + Math.min(350, xM + 4) + '" y="42" font-size="11" fill="#DC2626" font-weight="700">冲击容忍红线 (' + M + 'h)</text>' +
          '<text x="230" y="238" font-size="11" fill="#475569" text-anchor="middle">时间进程 (0 至 24 小时)</text>' +
          '<text x="22" y="120" font-size="11" fill="#475569" transform="rotate(-90 22 120)" text-anchor="middle">累积危害</text>';
        applyMath(el);
      }
      mtpd.oninput = out.oninput = cap.oninput = upd;
      upd();
    }
  };

  // R43: 三道防线职责与越界检测器
  window.FRM_SIMULATORS[43] = {
    title: "三道防线（3LoD）独立制衡情景互动模拟器",
    subtitle: "切换不同治理情景，实时检测职责归属是否符合巴塞尔三道防线合规原则",
    render: function (el) {
      var cases = [
        { k: "由第二道防线（CORF）指定为每条业务线操作风险的主要所有者", ok: false, line: "1LoD 原则违背", reason: "业务线经理（1LoD）才是风险的天然所有者；二道仅负责框架与有效质询，不可代庖接管所有权。" },
        { k: "董事会定期批准 ORM 框架并最终拥有风险偏好限额，高管负责系统实施", ok: true, line: "顶层权责清晰", reason: "符合 R43 治理分界：董事会定框架与限额并监督，高级管理层落实全行系统与汇报线。" },
        { k: "内部审计（3LoD）向董事会审计委员会汇报，且不负责风控及合规管理", ok: true, line: "3LoD 独立保证", reason: "三道防线必须同时独立于 1LoD 与 2LoD，保持客观审查资格。" },
        { k: "因业务突破风险偏好上限，直接由企业风险部将原指标下调并跳过指标负责人升级", ok: false, line: "治理越界警报", reason: "违反 ORAS 治理，超限必须由 Control Owner 与 Metrics Owner 触发升级审批与整改。" }
      ];
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        '<div class="sim-note">点击以下现实场景，检验其是否符合 3LoD 与巴塞尔治理准则：</div>' +
        '<div style="display:grid;gap:8px;margin-top:10px" id="s43_btns"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap" id="s43_out" style="padding:18px;display:flex;flex-direction:column;justify-content:center;gap:10px"></div>' +
        '</div>';
      var btns = el.querySelector("#s43_btns");
      cases.forEach(function (c, i) {
        var b = document.createElement("button");
        b.className = "quiz-opt";
        b.textContent = (i + 1) + ". " + c.k;
        b.onclick = function () {
          Array.from(btns.children).forEach(function (x) { x.classList.remove("correct", "wrong"); });
          b.classList.add(c.ok ? "correct" : "wrong");
          el.querySelector("#s43_out").innerHTML =
            '<div style="font-size:1.05rem;font-weight:800;color:' + (c.ok ? '#16A34A' : '#DC2626') + '">' +
            (c.ok ? '[合规通过] ' : '[合规违规] ') + c.line + '</div>' +
            '<p style="margin:0;line-height:1.65;color:#1E293B">' + c.reason + '</p>';
        };
        btns.appendChild(b);
      });
      btns.children[1].click();
    }
  };

  // R44: 巴塞尔七大类 vs ORX 分类速配判断器
  window.FRM_SIMULATORS[44] = {
    title: "巴塞尔七大操作风险事件交互分拣台",
    subtitle: "输入或点选典型事故情景，定位其 Level 1 巴塞尔类别及根本原因节点",
    render: function (el) {
      var scenarios = [
        { name: "价格系统漏抓数据导致场外期权误定价成交", cat: "EDPM (执行、交付和流程管理)", cause: "系统与流程交接", orx: "Transaction Processing & Execution" },
        { name: "对高净值客户提供复杂金融产品时未充分披露风险被索赔", cat: "CPBP (客户、产品和商业实践)", cause: "合规与行为适当性失效", orx: "Conduct (行为风险)" },
        { name: "IT 系统版本升级崩溃导致线上网银中断两小时", cat: "BDSF (业务中断和系统故障)", cause: "IT 变更管理与技术", orx: "Technology (技术风险)" },
        { name: "内部交易员故意错误标记头寸隐瞒亏损（如法兴凯维埃尔）", cat: "IF (内部欺诈)", cause: "人员恶意违规与监督失效", orx: "Internal Fraud" },
        { name: "供应商未能按期交付升级补丁引发交易处理阻塞", cat: "BDSF 或 EDPM (常非外部欺诈)", cause: "第三方交付失灵", orx: "Third Party (第三方风险)" }
      ];
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls" id="s44_list" style="display:grid;gap:7px"></div>' +
        '<div class="sim-canvas-wrap" id="s44_card" style="padding:18px"></div>' +
        '</div>';
      var list = el.querySelector("#s44_list");
      scenarios.forEach(function (s, idx) {
        var b = document.createElement("button");
        b.className = "quiz-opt";
        b.textContent = s.name;
        b.onclick = function () {
          Array.from(list.children).forEach(function (x) { x.classList.remove("correct"); });
          b.classList.add("correct");
          el.querySelector("#s44_card").innerHTML =
            '<div class="readout-grid" style="display:grid;gap:10px">' +
            readout("巴塞尔 II Level 1 归类", s.cat, "good") +
            readout("Actionable 根因维度", s.cause, "") +
            readout("ORX 现代 14 类映射", s.orx, "") +
            '</div>';
        };
        list.appendChild(b);
      });
      list.children[0].click();
    }
  };

  // R45: 损失分布法 (LDA) & 故障树联合概率模拟器
  window.FRM_SIMULATORS[45] = {
    title: "LDA 复合损失分布 & 故障树穿透概率模拟器",
    subtitle: "调节泊松年均频次 lambda 与对数正态波动 sigma，观察 99.9% 尾部 VaR 如何被厚尾急剧推高",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s45_lam", "年均事故频率 (Poisson lambda)", 2, 20, 1, 8) +
        sliderHtml("s45_sig", "单次严重度厚尾参数 (Lognormal sigma)", 0.4, 1.4, 0.05, 0.85) +
        sliderHtml("s45_hole", "四层控制单层失灵率 (%)", 5, 35, 1, 15, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s45_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 250" class="sim-svg" id="s45_svg"></svg></div>' +
        '</div>';
      var lam = el.querySelector("#s45_lam"), sig = el.querySelector("#s45_sig"), hole = el.querySelector("#s45_hole");
      function upd() {
        var L = +lam.value, S = +sig.value, H = +hole.value / 100;
        el.querySelector("#s45_lam_v").textContent = L;
        el.querySelector("#s45_sig_v").textContent = S.toFixed(2);
        el.querySelector("#s45_hole_v").textContent = Math.round(H * 100) + "%";
        // Deterministic compound moments approximation (Fenton-Wilkinson lognormal sum)
        var muX = 1.0;
        var m1 = Math.exp(muX + 0.5 * S * S);
        var v1 = (Math.exp(S * S) - 1) * Math.exp(2 * muX + S * S);
        var EL = L * m1;
        var varAgg = L * (v1 + m1 * m1);
        var sigAgg2 = Math.log(1 + varAgg / (EL * EL));
        var muAgg = Math.log(EL) - 0.5 * sigAgg2;
        var VaR999 = Math.exp(muAgg + 3.0902 * Math.sqrt(sigAgg2));
        var UL = VaR999 - EL;
        var fta = Math.pow(H, 4) * 100;
        el.querySelector("#s45_ro").innerHTML =
          readout("期望年损失 \\(\\text{EL}\\)", "\\(" + EL.toFixed(1) + "\\)", "") +
          readout("99.9% 非预期资本 \\(\\text{UL}\\)", "\\(" + UL.toFixed(1) + "\\)", "bad") +
          readout("4 层串联穿透概率", "\\(" + fta.toFixed(4) + "\\%\\)", fta < 0.05 ? "good" : "bad");
        var pts = [];
        var maxX = Math.max(120, VaR999 * 1.18);
        var peak = 0, ys = [];
        for (var i = 1; i <= 80; i++) {
          var xv = (i / 80) * maxX;
          var sA = Math.sqrt(sigAgg2);
          var pdf = Math.exp(-Math.pow(Math.log(xv) - muAgg, 2) / (2 * sigAgg2)) / (xv * sA * 2.5066);
          if (pdf > peak) peak = pdf;
          ys.push({ x: xv, y: pdf });
        }
        for (var j = 0; j < ys.length; j++) {
          var px = 45 + (ys[j].x / maxX) * 405;
          var py = 210 - (ys[j].y / peak) * 165;
          pts.push(px.toFixed(1) + "," + py.toFixed(1));
        }
        var xEL = 45 + (EL / maxX) * 405, xVaR = Math.min(445, 45 + (VaR999 / maxX) * 405);
        el.querySelector("#s45_svg").innerHTML =
          '<line x1="45" y1="210" x2="455" y2="210" stroke="#475569" stroke-width="1.5"/>' +
          '<polyline fill="none" stroke="#4F46E5" stroke-width="2.5" points="' + pts.join(" ") + '"/>' +
          '<line x1="' + xEL.toFixed(1) + '" y1="35" x2="' + xEL.toFixed(1) + '" y2="210" stroke="#0D9488" stroke-width="2" stroke-dasharray="4,3"/>' +
          '<line x1="' + xVaR.toFixed(1) + '" y1="35" x2="' + xVaR.toFixed(1) + '" y2="210" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3"/>' +
          '<text x="' + (xEL + 4).toFixed(1) + '" y="48" font-size="10.5" fill="#0D9488" font-weight="700">EL=' + EL.toFixed(0) + '</text>' +
          '<text x="' + Math.min(370, xVaR - 60).toFixed(1) + '" y="64" font-size="10.5" fill="#DC2626" font-weight="700">99.9% VaR=' + VaR999.toFixed(0) + '</text>' +
          '<text x="250" y="236" font-size="11" fill="#475569" text-anchor="middle">年度聚合总损失 (Poisson x Lognormal)</text>';
        applyMath(el);
      }
      lam.oninput = sig.oninput = hole.oninput = upd;
      upd();
    }
  };

  // R46: 控制配比与自动化风险转移权衡器
  window.FRM_SIMULATORS[46] = {
    title: "内部控制组合（防-查-纠-指）与自动化替代权衡器",
    subtitle: "拖动自动化控制比例，观察“人为失误率”下降与“技术/模型风险”上升间的转化关系",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s46_auto", "流程控制自动化程度 (%)", 10, 95, 5, 55, function (v) { return v + "%"; }) +
        sliderHtml("s46_chk", "四眼复核重叠层级数", 1, 5, 1, 2, function (v) { return v + " 级"; }) +
        '<div class="sim-readouts" id="s46_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 245" class="sim-svg" id="s46_svg"></svg></div>' +
        '</div>';
      var auto = el.querySelector("#s46_auto"), chk = el.querySelector("#s46_chk");
      function upd() {
        var A = +auto.value, C = +chk.value;
        el.querySelector("#s46_auto_v").textContent = A + "%";
        el.querySelector("#s46_chk_v").textContent = C + " 级";
        var humanErr = Math.max(4, Math.round(78 * Math.exp(-0.025 * A) + (C > 2 ? (C - 2) * 5 : 0)));
        var techModel = Math.round(8 + 0.68 * A);
        var netScore = Math.round(humanErr * 0.55 + techModel * 0.45);
        el.querySelector("#s46_ro").innerHTML =
          readout("剩余人为手误风险", humanErr + " 指数", humanErr < 25 ? "good" : "") +
          readout("新增科技与模型风险", techModel + " 指数", techModel > 55 ? "bad" : "") +
          readout("多级复核惰性提示", C >= 3 ? "警惕搭便车效应" : "权责清晰", C >= 3 ? "bad" : "good");
        var wH = humanErr * 3.1, wT = techModel * 3.1, wN = netScore * 3.1;
        el.querySelector("#s46_svg").innerHTML =
          '<text x="45" y="42" font-size="12" font-weight="700" fill="#1E293B">人为操作失误敞口</text>' +
          '<rect x="45" y="52" width="' + wH + '" height="28" rx="6" fill="#3B82F6"/>' +
          '<text x="' + (52 + wH) + '" y="70" font-size="11" fill="#1E293B">' + humanErr + '</text>' +
          '<text x="45" y="110" font-size="12" font-weight="700" fill="#1E293B">衍生科技与模型风险</text>' +
          '<rect x="45" y="120" width="' + wT + '" height="28" rx="6" fill="#D97706"/>' +
          '<text x="' + (52 + wT) + '" y="138" font-size="11" fill="#1E293B">' + techModel + '</text>' +
          '<text x="45" y="178" font-size="12" font-weight="700" fill="#1E293B">全流程综合残余指数</text>' +
          '<rect x="45" y="188" width="' + wN + '" height="28" rx="6" fill="#4F46E5"/>' +
          '<text x="' + (52 + wN) + '" y="206" font-size="11" fill="#1E293B">' + netScore + '</text>';
      }
      auto.oninput = chk.oninput = upd;
      upd();
    }
  };

  // R47: 偏态损失分布均值 vs 中位数/四分位数失真模拟器
  window.FRM_SIMULATORS[47] = {
    title: "R47 右偏操作损失报告：算术均值失真 vs 四分位数演示",
    subtitle: "调整尾部极端大案（CPBP 罚单）金额，观察算术平均值与稳健中位数 Q2/Q3 的惊人分化",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s47_tail", "极端单笔尾部罚单金额 (百万)", 20, 900, 20, 300, function (v) { return v + " M"; }) +
        '<div class="sim-readouts" id="s47_ro"></div>' +
        '<div class="sim-note">包含 9 笔常规 EDPM 小额损失 (1M–6M) 与 1 笔极端尾部损失，共 10 笔记录。</div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 230" class="sim-svg" id="s47_svg"></svg></div>' +
        '</div>';
      var tail = el.querySelector("#s47_tail");
      function upd() {
        var T = +tail.value;
        el.querySelector("#s47_tail_v").textContent = T + " M";
        var arr = [1, 1.5, 2, 2.2, 3, 3.5, 4, 5, 6, T];
        var mean = arr.reduce(function (a, b) { return a + b; }, 0) / 10;
        var median = (3 + 3.5) / 2;
        var q1 = 2, q3 = 5;
        el.querySelector("#s47_ro").innerHTML =
          readout("算术平均值 (易被极值误导)", "\\(" + mean.toFixed(1) + "\\text{ M}\\)", "bad") +
          readout("稳健中位数 Q2", "\\(" + median.toFixed(2) + "\\text{ M}\\)", "good") +
          readout("Q1 至 Q3 核心区间", "\\([" + q1 + "\\text{ M},\\; " + q3 + "\\text{ M}]\\)", "");
        var xM = Math.min(430, 50 + (mean / 100) * 350), xMed = 50 + (median / 100) * 350;
        el.querySelector("#s47_svg").innerHTML =
          '<line x1="50" y1="160" x2="440" y2="160" stroke="#475569" stroke-width="1.5"/>' +
          arr.slice(0, 9).map(function (v) {
            var cx = 50 + (v / 100) * 350;
            return '<circle cx="' + cx + '" cy="160" r="6" fill="#0D9488"/>';
          }).join("") +
          '<circle cx="435" cy="160" r="7" fill="#DC2626"/>' +
          '<text x="415" y="142" font-size="10.5" fill="#DC2626" text-anchor="middle">极值 ' + T + 'M</text>' +
          '<line x1="' + xMed + '" y1="70" x2="' + xMed + '" y2="180" stroke="#0D9488" stroke-width="2.5"/>' +
          '<text x="' + (xMed + 5) + '" y="84" font-size="11" fill="#0D9488" font-weight="700">中位数=' + median + 'M</text>' +
          '<line x1="' + xM + '" y1="45" x2="' + xM + '" y2="180" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5,3"/>' +
          '<text x="' + Math.min(350, xM + 5) + '" y="58" font-size="11" fill="#DC2626" font-weight="700">均值=' + mean.toFixed(1) + 'M (严重偏高!)</text>';
        applyMath(el);
      }
      tail.oninput = upd;
      upd();
    }
  };

  // R48: ERM 分散化相关性聚合 & 经济资本模拟器
  window.FRM_SIMULATORS[48] = {
    title: "ERM 跨风险相关性与全行分散化经济资本模拟器",
    subtitle: "调整信用/市场/操作风险之间危机相关系数 rho，验证 ERM 总资本如何小于单项相加之和",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s48_c", "信用风险独立资本 (亿)", 40, 120, 5, 80, function (v) { return v + " 亿"; }) +
        sliderHtml("s48_m", "市场风险独立资本 (亿)", 10, 60, 5, 30, function (v) { return v + " 亿"; }) +
        sliderHtml("s48_o", "操作风险独立资本 (亿)", 15, 70, 5, 40, function (v) { return v + " 亿"; }) +
        sliderHtml("s48_rho", "跨风险平均相关系数 (rho)", 0.0, 1.0, 0.05, 0.35, function (v) { return (+v).toFixed(2); }) +
        '<div class="sim-readouts" id="s48_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 235" class="sim-svg" id="s48_svg"></svg></div>' +
        '</div>';
      var ecC = el.querySelector("#s48_c"), ecM = el.querySelector("#s48_m"), ecO = el.querySelector("#s48_o"), rho = el.querySelector("#s48_rho");
      function upd() {
        var c = +ecC.value, m = +ecM.value, o = +ecO.value, r = +rho.value;
        el.querySelector("#s48_c_v").textContent = c + " 亿";
        el.querySelector("#s48_m_v").textContent = m + " 亿";
        el.querySelector("#s48_o_v").textContent = o + " 亿";
        el.querySelector("#s48_rho_v").textContent = r.toFixed(2);
        var simple = c + m + o;
        var erm = Math.sqrt(c * c + m * m + o * o + 2 * r * (c * m + c * o + m * o));
        var div = simple - erm;
        el.querySelector("#s48_ro").innerHTML =
          readout("简单算术加总 (rho = 1)", "\\(" + simple.toFixed(1) + "\\text{ 亿}\\)", "") +
          readout("ERM 分散后总资本", "\\(" + erm.toFixed(1) + "\\text{ 亿}\\)", "good") +
          readout("分散化节省资本", "\\(" + div.toFixed(1) + "\\text{ 亿}\\)", "good");
        var sc = 2.0;
        el.querySelector("#s48_svg").innerHTML =
          '<text x="40" y="55" font-size="12" font-weight="700" fill="#1E293B">巴塞尔 I/II 简单相加 (隐含 rho=1)</text>' +
          '<rect x="40" y="65" width="' + (simple * sc) + '" height="34" rx="6" fill="#94A3B8"/>' +
          '<text x="' + (48 + simple * sc) + '" y="86" font-size="11.5" font-weight="700" fill="#1E293B">' + simple.toFixed(1) + ' 亿</text>' +
          '<text x="40" y="135" font-size="12" font-weight="700" fill="#4F46E5">ERM 考虑相关性后整合经济资本</text>' +
          '<rect x="40" y="145" width="' + (erm * sc) + '" height="34" rx="6" fill="#4F46E5"/>' +
          '<text x="' + (48 + erm * sc) + '" y="166" font-size="11.5" font-weight="700" fill="#4F46E5">' + erm.toFixed(1) + ' 亿</text>' +
          '<text x="40" y="206" font-size="11" fill="#0D9488">注：当危机中 rho 飙升趋近 1 时，分散化缓冲会快速缩水。</text>';
        applyMath(el);
      }
      ecC.oninput = ecM.oninput = ecO.oninput = rho.oninput = upd;
      upd();
    }
  };
})();
