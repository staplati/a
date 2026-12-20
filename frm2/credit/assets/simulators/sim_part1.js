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
    return '<div class="readout-card"><span class="readout-lbl">' + label + '</span><span class="readout-val ' + (cls || "") + '">' + valueHtml + "</span></div>";
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function normPdf(x) {
    return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
  }

  function normCdf(x) {
    var sign = x < 0 ? -1 : 1;
    var ax = Math.abs(x) / Math.sqrt(2);
    var t = 1 / (1 + 0.3275911 * ax);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
    return 0.5 * (1 + sign * y);
  }

  // R19: 信用风险四大类型与敞口构成对比模拟器
  window.FRM_SIMULATORS[19] = {
    title: "信用风险四大类型与敞口构成对比模拟器",
    subtitle: "调节传统贷款、应收预付、或有求偿权与衍生品敞口规模及期限，观察名义/账面敞口与违约风险敞口结构",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s19_loan", "传统贷款与租赁 ($M)", 10, 300, 10, 120, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s19_rec", "应收账款与预付款 ($M)", 10, 200, 10, 60, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s19_con", "或有求偿权/存款 ($M)", 10, 200, 10, 50, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s19_der", "衍生品置换成本 ($M)", 0, 200, 10, 40, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s19_tenor", "平均合同期限 (年)", 1, 10, 1, 3, function (v) { return v + " 年"; }) +
        sliderHtml("s19_stress", "宏观压力系数", 0.5, 2.5, 0.1, 1.0, function (v) { return v.toFixed(1) + "x"; }) +
        '<div class="sim-readouts" id="s19_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s19_svg"></svg></div>' +
        "</div>";

      var ids = ["s19_loan", "s19_rec", "s19_con", "s19_der", "s19_tenor", "s19_stress"];
      function upd() {
        var loan = +el.querySelector("#s19_loan").value;
        var rec = +el.querySelector("#s19_rec").value;
        var con = +el.querySelector("#s19_con").value;
        var der = +el.querySelector("#s19_der").value;
        var tenor = +el.querySelector("#s19_tenor").value;
        var stress = +el.querySelector("#s19_stress").value;

        el.querySelector("#s19_loan_v").textContent = "$" + loan + "M";
        el.querySelector("#s19_rec_v").textContent = "$" + rec + "M";
        el.querySelector("#s19_con_v").textContent = "$" + con + "M";
        el.querySelector("#s19_der_v").textContent = "$" + der + "M";
        el.querySelector("#s19_tenor_v").textContent = tenor + " 年";
        el.querySelector("#s19_stress_v").textContent = stress.toFixed(1) + "x";

        var tMult = 0.75 + 0.15 * tenor;
        var elLoan = loan * 0.018 * tMult * stress;
        var elRec = rec * 0.012 * tMult * stress;
        var elCon = con * 0.010 * tMult * stress;
        var elDer = der * 0.025 * Math.sqrt(tenor) * stress;
        var totalExp = loan + rec + con + der;
        var totalEl = elLoan + elRec + elCon + elDer;
        var elRate = (totalEl / Math.max(1, totalExp)) * 100;

        var statusTxt = elRate > 5.0 ? "资不抵债警示" : (elRate > 3.0 ? "违约风险升温" : "正常履约缓冲");
        var statusCls = elRate > 5.0 ? "bad" : (elRate > 3.0 ? "" : "good");

        el.querySelector("#s19_ro").innerHTML =
          readout("总信用敞口", "\\(\\$" + totalExp.toFixed(0) + "\\text{ M}\\)", "") +
          readout("压力调整预期损失", "\\(\\$" + totalEl.toFixed(2) + "\\text{ M}\\)", statusCls) +
          readout("综合损失率占比", "\\(" + elRate.toFixed(2) + "\\%\\)", statusCls) +
          readout("企业风险状态", statusTxt, statusCls);

        var items = [
          { name: "贷款与租赁", exp: loan, el: elLoan, col: "#4F46E5" },
          { name: "应收与预付", exp: rec, el: elRec, col: "#0D9488" },
          { name: "或有/存款", exp: con, el: elCon, col: "#D97706" },
          { name: "衍生品敞口", exp: der, el: elDer, col: "#DC2626" }
        ];
        var maxExp = Math.max(loan, rec, con, der, 50);
        var maxEl = Math.max(elLoan, elRec, elCon, elDer, 2);

        var svg = '<text x="18" y="24" font-size="12" font-weight="700" fill="#1E293B">名义/账面敞口 ($M) vs 压力预期损失 ($M)</text>';
        svg += '<rect x="18" y="34" width="10" height="8" rx="2" fill="#94A3B8"/><text x="32" y="42" font-size="10" fill="#475569">账面敞口</text>';
        svg += '<rect x="100" y="34" width="10" height="8" rx="2" fill="#4F46E5"/><text x="114" y="42" font-size="10" fill="#475569">压力预期损失 (EL)</text>';

        for (var i = 0; i < items.length; i++) {
          var y = 62 + i * 50;
          var wExp = (items[i].exp / maxExp) * 260;
          var wEl = (items[i].el / maxEl) * 260;
          svg += '<text x="18" y="' + (y + 13) + '" font-size="11" font-weight="600" fill="#1E293B">' + items[i].name + '</text>';
          svg += '<rect x="112" y="' + y + '" width="' + Math.max(2, wExp).toFixed(1) + '" height="14" rx="3" fill="#CBD5E1"/>';
          svg += '<text x="' + (118 + wExp).toFixed(1) + '" y="' + (y + 11) + '" font-size="10" fill="#475569">$' + items[i].exp + 'M</text>';
          svg += '<rect x="112" y="' + (y + 17) + '" width="' + Math.max(2, wEl).toFixed(1) + '" height="14" rx="3" fill="' + items[i].col + '"/>';
          svg += '<text x="' + (118 + wEl).toFixed(1) + '" y="' + (y + 28) + '" font-size="10" font-weight="700" fill="' + items[i].col + '">$' + items[i].el.toFixed(2) + 'M</text>';
        }
        svg += '<text x="18" y="268" font-size="10" fill="#64748B">期限越长、压力越高，各交易类型的违约与重置损失同步放大</text>';
        el.querySelector("#s19_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R20: 信用风险治理与授信审批层级升级模拟器（基于 Figure 20.1）
  window.FRM_SIMULATORS[20] = {
    title: "信用风险治理与授信审批层级升级模拟器",
    subtitle: "对照原书 Figure 20.1 授权矩阵，调节内部评级 (R1-R6)、敞口金额与汇率波动情景，自动判定审批层级与豁免状态",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s20_rat", "交易对手内部评级 (1=R1最优 ... 6=R6最弱)", 1, 6, 1, 4, function (v) { return "R" + v; }) +
        sliderHtml("s20_exp", "交易敞口金额 ($M)", 10, 270, 5, 110, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s20_fx", "汇率波动引致的被动超限 ($M)", 0, 30, 5, 0, function (v) { return "$" + v + "M"; }) +
        '<div class="sim-readouts" id="s20_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s20_svg"></svg></div>' +
        "</div>";

      var matrix = [
        [150, 200, 250], // R1
        [125, 150, 175], // R2
        [100, 125, 150], // R3
        [75, 100, 125],  // R4
        [50, 75, 100],   // R5
        [25, 50, 75]     // R6
      ];
      var ids = ["s20_rat", "s20_exp", "s20_fx"];
      function upd() {
        var r = +el.querySelector("#s20_rat").value;
        var exp = +el.querySelector("#s20_exp").value;
        var fx = +el.querySelector("#s20_fx").value;
        var tot = exp + fx;

        el.querySelector("#s20_rat_v").textContent = "R" + r;
        el.querySelector("#s20_exp_v").textContent = "$" + exp + "M";
        el.querySelector("#s20_fx_v").textContent = "$" + fx + "M";

        var row = matrix[r - 1];
        var colIdx = 0;
        var approver = "交易主管 (独立)";
        var needRec = false;
        if (exp <= row[0]) {
          colIdx = 0; approver = "交易主管 (独立)"; needRec = false;
        } else if (exp <= row[1]) {
          colIdx = 1; approver = "交易主管 + 评估推荐"; needRec = true;
        } else if (exp <= row[2]) {
          colIdx = 2; approver = "交易委员会"; needRec = true;
        } else {
          colIdx = 3; approver = "执行风险委员会"; needRec = true;
        }

        var fxBreach = (fx > 0 && tot > row[colIdx === 3 ? 2 : colIdx]);
        var carveOutTxt = fx > 0 ? (fxBreach ? "适用豁免 (Carve-out)" : "未触发超限") : "无汇率波动";

        el.querySelector("#s20_ro").innerHTML =
          readout("最终审批层级", approver, colIdx >= 2 ? "bad" : "good") +
          readout("信用风险评估部", needRec ? "必须推荐意见" : "无需前置推荐", needRec ? "" : "good") +
          readout("合计市值敞口", "\\(\\$" + tot + "\\text{ M}\\)", fxBreach ? "bad" : "") +
          readout("准则豁免判定", carveOutTxt, fxBreach ? "" : "good");

        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">Figure 20.1 授权升级矩阵 (单位: $M)</text>';
        var headers = ["评级", "主管独立", "主管+推荐", "交易委员会", "执行风险委"];
        var xs = [18, 72, 162, 252, 342];
        var ws = [52, 88, 88, 88, 118];
        for (var c = 0; c < headers.length; c++) {
          svg += '<rect x="' + xs[c] + '" y="32" width="' + ws[c] + '" height="24" rx="2" fill="#E2E8F0"/>';
          svg += '<text x="' + (xs[c] + ws[c] / 2) + '" y="48" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1E293B">' + headers[c] + '</text>';
        }

        for (var i = 0; i < 6; i++) {
          var y = 60 + i * 30;
          var rRow = matrix[i];
          var isCurR = (i === r - 1);
          svg += '<rect x="' + xs[0] + '" y="' + y + '" width="' + ws[0] + '" height="26" rx="2" fill="' + (isCurR ? "#4F46E5" : "#F8FAFC") + '" stroke="#CBD5E1"/>';
          svg += '<text x="' + (xs[0] + ws[0] / 2) + '" y="' + (y + 17) + '" font-size="11" font-weight="700" text-anchor="middle" fill="' + (isCurR ? "#FFFFFF" : "#334155") + '">R' + (i + 1) + '</text>';

          var labels = ["<=" + rRow[0], rRow[0] + "-" + rRow[1], rRow[1] + "-" + rRow[2], ">" + rRow[2]];
          for (var j = 0; j < 4; j++) {
            var active = isCurR && (j === colIdx);
            var fillCol = active ? (j >= 2 ? "#DC2626" : "#0D9488") : (isCurR ? "#EEF2FF" : "#FFFFFF");
            svg += '<rect x="' + xs[j + 1] + '" y="' + y + '" width="' + ws[j + 1] + '" height="26" rx="2" fill="' + fillCol + '" stroke="' + (active ? "#0F172A" : "#CBD5E1") + '" stroke-width="' + (active ? "1.6" : "1") + '"/>';
            svg += '<text x="' + (xs[j + 1] + ws[j + 1] / 2) + '" y="' + (y + 17) + '" font-size="10.5" font-weight="' + (active ? "700" : "500") + '" text-anchor="middle" fill="' + (active ? "#FFFFFF" : "#334155") + '">' + labels[j] + '</text>';
          }
        }
        svg += '<line x1="162" y1="248" x2="460" y2="248" stroke="#4F46E5" stroke-width="2"/>';
        svg += '<circle cx="162" cy="248" r="3" fill="#4F46E5"/><circle cx="460" cy="248" r="3" fill="#4F46E5"/>';
        svg += '<text x="311" y="264" font-size="10.5" font-weight="700" text-anchor="middle" fill="#4F46E5">此区间均须附带信用风险评估部门推荐意见</text>';
        el.querySelector("#s20_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R21: EL / UL / 经济资本与 RAROC 动态计算器
  window.FRM_SIMULATORS[21] = {
    title: "EL / UL / 经济资本与 RAROC 动态计算器",
    subtitle: "调节敞口、PD、LGD、LGD 波动率、资本乘数与净利差，实时计算准备金 (EL)、经济资本 (EC) 与税后 RAROC",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s21_ead", "违约风险敞口 EAD ($M)", 1, 50, 1, 10, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s21_pd", "违约概率 PD (%)", 0.2, 10, 0.2, 2.0, function (v) { return (+v).toFixed(1) + "%"; }) +
        sliderHtml("s21_lgd", "违约损失率 LGD (%)", 10, 100, 5, 45, function (v) { return v + "%"; }) +
        sliderHtml("s21_slr", "LGD 波动率 sigma_LR (%)", 0, 50, 5, 25, function (v) { return v + "%"; }) +
        sliderHtml("s21_cm", "资本乘数 CM (EC/UL)", 2, 8, 0.5, 4.5, function (v) { return (+v).toFixed(1) + "x"; }) +
        sliderHtml("s21_net", "净利差+费-运营成本 (%)", 0.5, 6.0, 0.1, 2.2, function (v) { return (+v).toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s21_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s21_svg"></svg></div>' +
        "</div>";

      var ids = ["s21_ead", "s21_pd", "s21_lgd", "s21_slr", "s21_cm", "s21_net"];
      function upd() {
        var ead = +el.querySelector("#s21_ead").value;
        var pdPct = +el.querySelector("#s21_pd").value;
        var lgdPct = +el.querySelector("#s21_lgd").value;
        var slrPct = +el.querySelector("#s21_slr").value;
        var cm = +el.querySelector("#s21_cm").value;
        var netPct = +el.querySelector("#s21_net").value;

        el.querySelector("#s21_ead_v").textContent = "$" + ead + "M";
        el.querySelector("#s21_pd_v").textContent = pdPct.toFixed(1) + "%";
        el.querySelector("#s21_lgd_v").textContent = lgdPct + "%";
        el.querySelector("#s21_slr_v").textContent = slrPct + "%";
        el.querySelector("#s21_cm_v").textContent = cm.toFixed(1) + "x";
        el.querySelector("#s21_net_v").textContent = netPct.toFixed(1) + "%";

        var pd = pdPct / 100;
        var lgd = lgdPct / 100;
        var slr = slrPct / 100;
        var sigPdSq = pd * (1 - pd);

        var elAmt = ead * pd * lgd;
        var ulAmt = ead * Math.sqrt(pd * slr * slr + lgd * lgd * sigPdSq);
        var ecAmt = ulAmt * cm;
        var grossInc = ead * (netPct / 100);
        var afterTaxInc = (grossInc - elAmt) * 0.80; // 假设 20% 有效税率
        var raroc = (afterTaxInc / Math.max(0.0001, ecAmt)) * 100;

        el.querySelector("#s21_ro").innerHTML =
          readout("预期损失 EL (拨备)", "\\(\\$" + elAmt.toFixed(3) + "\\text{ M}\\)", "") +
          readout("非预期损失 UL (标准差)", "\\(\\$" + ulAmt.toFixed(3) + "\\text{ M}\\)", "") +
          readout("经济资本 EC = UL*CM", "\\(\\$" + ecAmt.toFixed(3) + "\\text{ M}\\)", "") +
          readout("税后 RAROC (税率20%)", "\\(" + raroc.toFixed(2) + "\\%\\)", raroc >= 10 ? "good" : "bad");

        var maxBar = Math.max(ecAmt * 1.15, elAmt + ulAmt, 0.5);
        var scale = 300 / maxBar;
        var wEl = elAmt * scale;
        var wUl = ulAmt * scale;
        var wEc = ecAmt * scale;

        var svg = '<text x="18" y="24" font-size="12" font-weight="700" fill="#1E293B">信用风险分层缓冲与 RAROC 对比</text>';
        var rows = [
          { lbl: "EL (准备金)", val: elAmt, w: wEl, col: "#0D9488" },
          { lbl: "UL (波动率)", val: ulAmt, w: wUl, col: "#F59E0B" },
          { lbl: "EC (经济资本)", val: ecAmt, w: wEc, col: "#4F46E5" }
        ];
        for (var i = 0; i < rows.length; i++) {
          var y = 52 + i * 44;
          svg += '<text x="18" y="' + (y + 18) + '" font-size="11" font-weight="600" fill="#334155">' + rows[i].lbl + '</text>';
          svg += '<rect x="115" y="' + y + '" width="' + Math.max(3, rows[i].w).toFixed(1) + '" height="24" rx="4" fill="' + rows[i].col + '"/>';
          svg += '<text x="' + Math.min(435, 122 + rows[i].w).toFixed(1) + '" y="' + (y + 16) + '" font-size="10.5" font-weight="700" fill="#1E293B">$' + rows[i].val.toFixed(2) + 'M</text>';
        }

        // RAROC bar vs 10% hurdle rate
        var maxR = Math.max(25, Math.abs(raroc) * 1.2);
        var rScale = 300 / maxR;
        var xZero = 115;
        var xHurdle = xZero + 10 * rScale;
        var rW = clamp(raroc, 0, maxR) * rScale;
        svg += '<text x="18" y="200" font-size="11.5" font-weight="700" fill="#1E293B">RAROC 达标检验 (基准门槛 10%)</text>';
        svg += '<rect x="115" y="214" width="300" height="24" rx="4" fill="#F1F5F9"/>';
        svg += '<rect x="115" y="214" width="' + Math.max(0, rW).toFixed(1) + '" height="24" rx="4" fill="' + (raroc >= 10 ? "#16A34A" : "#DC2626") + '"/>';
        svg += '<line x1="' + xHurdle.toFixed(1) + '" y1="208" x2="' + xHurdle.toFixed(1) + '" y2="244" stroke="#0F172A" stroke-width="2" stroke-dasharray="4 3"/>';
        svg += '<text x="' + xHurdle.toFixed(1) + '" y="258" font-size="10" text-anchor="middle" fill="#0F172A">门槛 10%</text>';
        svg += '<text x="18" y="230" font-size="11" font-weight="700" fill="' + (raroc >= 10 ? "#16A34A" : "#DC2626") + '">' + raroc.toFixed(1) + '%</text>';
        el.querySelector("#s21_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R22: 银行资本结构与 Merton 股权/债务期权分解器
  window.FRM_SIMULATORS[22] = {
    title: "银行资本结构与 Merton 股权/债务期权分解器",
    subtitle: "把股权视为看涨期权、风险债务视为无风险债减看跌期权，动态拆解企业资产价值 A = E + D 与信用利差",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s22_a", "企业资产现值 A ($M)", 50, 200, 5, 120, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s22_l", "债务面值 L ($M)", 40, 160, 5, 90, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s22_sig", "资产波动率 sigma_A (%)", 10, 60, 2, 28, function (v) { return v + "%"; }) +
        sliderHtml("s22_t", "债务到期时间 T (年)", 0.5, 5, 0.5, 1.0, function (v) { return (+v).toFixed(1) + " 年"; }) +
        sliderHtml("s22_r", "无风险利率 r (%)", 0, 10, 0.5, 4.0, function (v) { return (+v).toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s22_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s22_svg"></svg></div>' +
        "</div>";

      var ids = ["s22_a", "s22_l", "s22_sig", "s22_t", "s22_r"];
      function upd() {
        var A = +el.querySelector("#s22_a").value;
        var L = +el.querySelector("#s22_l").value;
        var sig = +el.querySelector("#s22_sig").value / 100;
        var T = +el.querySelector("#s22_t").value;
        var r = +el.querySelector("#s22_r").value / 100;

        el.querySelector("#s22_a_v").textContent = "$" + A + "M";
        el.querySelector("#s22_l_v").textContent = "$" + L + "M";
        el.querySelector("#s22_sig_v").textContent = (sig * 100).toFixed(0) + "%";
        el.querySelector("#s22_t_v").textContent = T.toFixed(1) + " 年";
        el.querySelector("#s22_r_v").textContent = (r * 100).toFixed(1) + "%";

        var sqT = Math.sqrt(T);
        var d1 = (Math.log(A / L) + (r + 0.5 * sig * sig) * T) / (sig * sqT);
        var d2 = d1 - sig * sqT;
        var PVL = L * Math.exp(-r * T);
        var E = A * normCdf(d1) - PVL * normCdf(d2);
        var D = A - E;
        var putVal = PVL - D;
        var yld = -Math.log(Math.max(0.0001, D / L)) / T;
        var spreadBps = (yld - r) * 10000;
        var sigE = (sig * A * normCdf(d1)) / Math.max(0.01, E);

        el.querySelector("#s22_ro").innerHTML =
          readout("股权市值 E (看涨期权)", "\\(\\$" + E.toFixed(2) + "\\text{ M}\\)", "good") +
          readout("风险债务市值 D", "\\(\\$" + D.toFixed(2) + "\\text{ M}\\)", "") +
          readout("隐含违约看跌期权", "\\(\\$" + Math.max(0, putVal).toFixed(2) + "\\text{ M}\\)", putVal > 5 ? "bad" : "") +
          readout("隐含信用利差", "\\(" + Math.max(0, spreadBps).toFixed(0) + "\\text{ bps}\\)", spreadBps > 300 ? "bad" : "");

        // Top: stacked capital decomposition bar; Bottom: payoff hockey-stick
        var maxA = Math.max(A, L, 100) * 1.1;
        var barW = 360;
        var wE = (E / maxA) * barW;
        var wD = (D / maxA) * barW;
        var wP = (Math.max(0, putVal) / maxA) * barW;

        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">资产价值期权分解: A = E + D (现值 $M)</text>';
        svg += '<text x="18" y="50" font-size="10.5" fill="#475569">资产总额 A</text>';
        svg += '<rect x="100" y="36" width="' + wD.toFixed(1) + '" height="22" rx="3" fill="#0D9488"/>';
        svg += '<rect x="' + (100 + wD).toFixed(1) + '" y="36" width="' + wE.toFixed(1) + '" height="22" rx="3" fill="#4F46E5"/>';
        svg += '<text x="106" y="51" font-size="10" fill="#FFFFFF" font-weight="700">D=' + D.toFixed(1) + '</text>';
        if (wE > 42) svg += '<text x="' + (106 + wD).toFixed(1) + '" y="51" font-size="10" fill="#FFFFFF" font-weight="700">E=' + E.toFixed(1) + '</text>';

        svg += '<text x="18" y="80" font-size="10.5" fill="#475569">债务拆解</text>';
        svg += '<rect x="100" y="66" width="' + wD.toFixed(1) + '" height="18" rx="3" fill="#0D9488"/>';
        svg += '<rect x="' + (100 + wD).toFixed(1) + '" y="66" width="' + Math.max(2, wP).toFixed(1) + '" height="18" rx="3" fill="#DC2626"/>';
        svg += '<text x="' + (106 + wD + wP).toFixed(1) + '" y="79" font-size="10" fill="#DC2626">违约折扣 (Put)=' + Math.max(0, putVal).toFixed(2) + 'M</text>';

        // Payoff diagram
        var ox = 50, oy = 240, pw = 390, ph = 120;
        var xMax = 220;
        function sx(v) { return ox + (v / xMax) * pw; }
        function sy(v) { return oy - (v / xMax) * ph; }

        svg += '<text x="18" y="112" font-size="12" font-weight="700" fill="#1E293B">到期收益曲线: 股权 max(A_T-L,0) 与债务 min(A_T,L)</text>';
        svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + pw) + '" y2="' + oy + '" stroke="#94A3B8" stroke-width="1.2"/>';
        svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="' + (oy - ph) + '" stroke="#94A3B8" stroke-width="1.2"/>';

        var eqPts = sx(0).toFixed(1) + ',' + sy(0).toFixed(1) + ' ' + sx(L).toFixed(1) + ',' + sy(0).toFixed(1) + ' ' + sx(xMax).toFixed(1) + ',' + sy(xMax - L).toFixed(1);
        var dbPts = sx(0).toFixed(1) + ',' + sy(0).toFixed(1) + ' ' + sx(L).toFixed(1) + ',' + sy(L).toFixed(1) + ' ' + sx(xMax).toFixed(1) + ',' + sy(L).toFixed(1);
        svg += '<polyline points="' + dbPts + '" fill="none" stroke="#0D9488" stroke-width="2.5"/>';
        svg += '<polyline points="' + eqPts + '" fill="none" stroke="#4F46E5" stroke-width="2.5"/>';
        svg += '<line x1="' + sx(L).toFixed(1) + '" y1="' + oy + '" x2="' + sx(L).toFixed(1) + '" y2="' + (oy - ph) + '" stroke="#DC2626" stroke-dasharray="4 3" stroke-width="1.2"/>';
        svg += '<text x="' + sx(L).toFixed(1) + '" y="256" font-size="10" text-anchor="middle" fill="#DC2626">违约点 L=' + L + 'M</text>';
        svg += '<text x="' + (ox + pw - 5) + '" y="256" font-size="10" text-anchor="end" fill="#475569">到期资产 A_T</text>';
        svg += '<text x="340" y="' + (sy(L) - 6).toFixed(1) + '" font-size="10" font-weight="700" fill="#0D9488">债务收益</text>';
        svg += '<text x="360" y="' + (sy(xMax - L) + 14).toFixed(1) + '" font-size="10" font-weight="700" fill="#4F46E5">股权收益</text>';
        svg += '<text x="18" y="272" font-size="9.5" fill="#64748B">股权波动率 sigma_E = ' + (sigE * 100).toFixed(1) + '% (高于资产波动率 sigma_A 的杠杆放大效应)</text>';

        el.querySelector("#s22_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R23: Merton 结构模型与 KMV 违约距离 (DD/EDF) 计算器
  window.FRM_SIMULATORS[23] = {
    title: "Merton 结构模型与 KMV 违约距离 (DD/EDF) 计算器",
    subtitle: "对比 Merton 违约点 (ST) 与 Moody's-KMV 违约点 (ST + 0.5*LT)，动态绘制到期资产分布、违约尾域与 DD",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s23_a", "当前资产价值 A ($M)", 60, 220, 5, 130, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s23_st", "短期债务 ST ($M)", 20, 120, 5, 60, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s23_lt", "长期债务 LT ($M)", 0, 160, 10, 60, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s23_mu", "资产预期回报率 mu (%)", 0, 15, 0.5, 6.0, function (v) { return (+v).toFixed(1) + "%"; }) +
        sliderHtml("s23_sig", "资产波动率 sigma_A (%)", 10, 50, 2, 22, function (v) { return v + "%"; }) +
        sliderHtml("s23_t", "时间窗口 T (年)", 0.5, 3, 0.5, 1.0, function (v) { return (+v).toFixed(1) + " 年"; }) +
        '<div class="sim-readouts" id="s23_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s23_svg"></svg></div>' +
        "</div>";

      var ids = ["s23_a", "s23_st", "s23_lt", "s23_mu", "s23_sig", "s23_t"];
      function upd() {
        var A = +el.querySelector("#s23_a").value;
        var st = +el.querySelector("#s23_st").value;
        var lt = +el.querySelector("#s23_lt").value;
        var mu = +el.querySelector("#s23_mu").value / 100;
        var sig = +el.querySelector("#s23_sig").value / 100;
        var T = +el.querySelector("#s23_t").value;

        el.querySelector("#s23_a_v").textContent = "$" + A + "M";
        el.querySelector("#s23_st_v").textContent = "$" + st + "M";
        el.querySelector("#s23_lt_v").textContent = "$" + lt + "M";
        el.querySelector("#s23_mu_v").textContent = (mu * 100).toFixed(1) + "%";
        el.querySelector("#s23_sig_v").textContent = (sig * 100).toFixed(0) + "%";
        el.querySelector("#s23_t_v").textContent = T.toFixed(1) + " 年";

        var dpMerton = st;
        var dpKmv = st + 0.5 * lt;
        var denom = sig * Math.sqrt(T);

        var ddMerton = (Math.log(A / dpMerton) + (mu - 0.5 * sig * sig) * T) / denom;
        var ddKmv = (Math.log(A / dpKmv) + (mu - 0.5 * sig * sig) * T) / denom;
        var pdMerton = normCdf(-ddMerton) * 100;
        var pdKmvNorm = normCdf(-ddKmv) * 100;

        el.querySelector("#s23_ro").innerHTML =
          readout("Merton 违约点 (ST)", "\\(\\$" + dpMerton.toFixed(0) + "\\text{ M}\\)", "") +
          readout("KMV 违约点 (ST+0.5LT)", "\\(\\$" + dpKmv.toFixed(0) + "\\text{ M}\\)", "") +
          readout("Merton DD / PD", "\\(" + ddMerton.toFixed(2) + " / " + pdMerton.toFixed(2) + "\\%\\)", pdMerton > 5 ? "bad" : "good") +
          readout("KMV DD / 正态PD", "\\(" + ddKmv.toFixed(2) + " / " + pdKmvNorm.toFixed(2) + "\\%\\)", pdKmvNorm > 5 ? "bad" : "good");

        // Plot lognormal approximated by normal on ln(A_T) shown in value space
        var eA = A * Math.exp(mu * T);
        var sdA = eA * Math.sqrt(Math.exp(sig * sig * T) - 1);
        var xMin = Math.max(0, Math.min(dpMerton, eA - 3.2 * sdA) * 0.9);
        var xMax = Math.max(eA + 3.2 * sdA, dpKmv * 1.4);
        var ox = 36, oy = 228, pw = 420, ph = 165;
        function sx(v) { return ox + ((v - xMin) / (xMax - xMin)) * pw; }
        var peakPdf = normPdf(0) / Math.max(1, sdA);
        function sy(p) { return oy - (p / (peakPdf * 1.15)) * ph; }

        var ptsAll = [];
        var ptsTail = [];
        var N = 80;
        for (var i = 0; i <= N; i++) {
          var v = xMin + (i / N) * (xMax - xMin);
          var z = (v - eA) / Math.max(1, sdA);
          var pdf = normPdf(z) / Math.max(1, sdA);
          ptsAll.push(sx(v).toFixed(1) + "," + sy(pdf).toFixed(1));
          if (v <= dpKmv) ptsTail.push(sx(v).toFixed(1) + "," + sy(pdf).toFixed(1));
        }

        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">到期资产价值分布与 Merton / KMV 违约点</text>';
        if (ptsTail.length > 1) {
          var tailPoly = sx(xMin).toFixed(1) + "," + oy + " " + ptsTail.join(" ") + " " + sx(clamp(dpKmv, xMin, xMax)).toFixed(1) + "," + oy;
          svg += '<polygon points="' + tailPoly + '" fill="#FCA5A5" opacity="0.75"/>';
        }
        svg += '<polyline points="' + ptsAll.join(" ") + '" fill="none" stroke="#4F46E5" stroke-width="2.5"/>';
        svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + pw) + '" y2="' + oy + '" stroke="#64748B" stroke-width="1.2"/>';

        var xDpM = sx(clamp(dpMerton, xMin, xMax));
        var xDpK = sx(clamp(dpKmv, xMin, xMax));
        var xMean = sx(clamp(eA, xMin, xMax));
        svg += '<line x1="' + xDpM.toFixed(1) + '" y1="50" x2="' + xDpM.toFixed(1) + '" y2="' + oy + '" stroke="#F59E0B" stroke-width="1.8" stroke-dasharray="4 3"/>';
        svg += '<line x1="' + xDpK.toFixed(1) + '" y1="44" x2="' + xDpK.toFixed(1) + '" y2="' + oy + '" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5 3"/>';
        svg += '<line x1="' + xMean.toFixed(1) + '" y1="44" x2="' + xMean.toFixed(1) + '" y2="' + oy + '" stroke="#0D9488" stroke-width="2" stroke-dasharray="3 3"/>';

        svg += '<text x="' + xDpM.toFixed(1) + '" y="244" font-size="9.5" text-anchor="middle" fill="#B45309">ST=' + dpMerton + '</text>';
        svg += '<text x="' + xDpK.toFixed(1) + '" y="256" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">KMV=' + dpKmv + '</text>';
        svg += '<text x="' + xMean.toFixed(1) + '" y="244" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0D9488">E[A_T]=' + eA.toFixed(0) + '</text>';

        var arrowY = 58;
        if (xMean > xDpK + 18) {
          svg += '<line x1="' + xDpK.toFixed(1) + '" y1="' + arrowY + '" x2="' + xMean.toFixed(1) + '" y2="' + arrowY + '" stroke="#0D9488" stroke-width="2"/>';
          svg += '<text x="' + ((xDpK + xMean) / 2).toFixed(1) + '" y="' + (arrowY - 5) + '" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0D9488">DD = ' + ddKmv.toFixed(2) + ' sigma</text>';
        } else {
          svg += '<text x="240" y="54" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">资产均值逼近或低于违约点 (DD = ' + ddKmv.toFixed(2) + ')</text>';
        }
        svg += '<text x="18" y="272" font-size="9.5" fill="#64748B">红色阴影区域表示资产跌破 KMV 违约点 ST+0.5*LT；实务 KMV 映射至历史经验 EDF 分布</text>';

        el.querySelector("#s23_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R24: 内部评级分布校准与信用评分区分度模拟器（基于 Figure 24.2）
  window.FRM_SIMULATORS[24] = {
    title: "内部评级分布校准与信用评分区分度模拟器",
    subtitle: "模拟九级内部风险等级分布，调节中心偏移、分散度与周期模式 (PIT vs TTC)，检验巴塞尔集中度与区分度要求",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s24_shift", "评级中枢偏移 (-2乐观 ... +2保守)", -2, 2, 0.25, 0, function (v) { return (+v).toFixed(2); }) +
        sliderHtml("s24_spread", "等级分散度 (标准差)", 0.7, 2.4, 0.1, 1.4, function (v) { return (+v).toFixed(1); }) +
        sliderHtml("s24_cyc", "宏观周期冲击 (0平稳 ... 1衰退)", 0, 1, 0.1, 0.2, function (v) { return (+v).toFixed(1); }) +
        sliderHtml("s24_pit", "敏感度模式 (0=TTC跨周期 ... 1=PIT时点)", 0, 1, 0.5, 0.5, function (v) { return v == 0 ? "TTC" : (v == 1 ? "PIT" : "混合"); }) +
        '<div class="sim-readouts" id="s24_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s24_svg"></svg></div>' +
        "</div>";

      var labels = [">=50%", "25-50", "10-25", "5-10", "2.5-5", "1-2.5", "0.5-1", ".25-.5", "<0.25"];
      var midPds = [0.60, 0.375, 0.175, 0.075, 0.0375, 0.0175, 0.0075, 0.00375, 0.00125];
      var ids = ["s24_shift", "s24_spread", "s24_cyc", "s24_pit"];

      function upd() {
        var shift = +el.querySelector("#s24_shift").value;
        var spread = +el.querySelector("#s24_spread").value;
        var cyc = +el.querySelector("#s24_cyc").value;
        var pit = +el.querySelector("#s24_pit").value;

        el.querySelector("#s24_shift_v").textContent = shift.toFixed(2);
        el.querySelector("#s24_spread_v").textContent = spread.toFixed(1);
        el.querySelector("#s24_cyc_v").textContent = cyc.toFixed(1);
        el.querySelector("#s24_pit_v").textContent = pit == 0 ? "TTC" : (pit == 1 ? "PIT" : "混合");

        // Index 0 = worst (>=50%), 8 = best (<0.25%). Lower center = worse credit quality.
        var center = 4.6 - shift * 0.9 - cyc * (0.25 + 1.45 * pit);
        var weights = [];
        var wSum = 0;
        for (var i = 0; i < 9; i++) {
          var w = Math.exp(-0.5 * Math.pow((i - center) / spread, 2));
          weights.push(w);
          wSum += w;
        }
        var pcts = [];
        var maxPct = 0;
        var avgPd = 0;
        for (var j = 0; j < 9; j++) {
          var p = (weights[j] / wSum) * 100;
          pcts.push(p);
          if (p > maxPct) maxPct = p;
          avgPd += (p / 100) * midPds[j];
        }
        var okConc = maxPct <= 32;

        el.querySelector("#s24_ro").innerHTML =
          readout("单档最高占比", "\\(" + maxPct.toFixed(1) + "\\%\\)", okConc ? "good" : "bad") +
          readout("组合加权平均 PD", "\\(" + (avgPd * 100).toFixed(2) + "\\%\\)", avgPd > 0.08 ? "bad" : "good") +
          readout("巴塞尔分散度检验", okConc ? "分散合理" : "过度集中警示", okConc ? "good" : "bad") +
          readout("周期敏感属性", pit == 0 ? "低波动/长贷适用" : (pit == 1 ? "高频灵敏/短贷" : "平衡过渡"), "");

        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">借款人九级风险等级分布 (参考 Figure 24.2)</text>';
        var ox = 40, oy = 228, pw = 420, ph = 165;
        var maxAxis = 45;
        svg += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + pw) + '" y2="' + oy + '" stroke="#64748B" stroke-width="1.2"/>';
        var y32 = oy - (32 / maxAxis) * ph;
        svg += '<line x1="' + ox + '" y1="' + y32.toFixed(1) + '" x2="' + (ox + pw) + '" y2="' + y32.toFixed(1) + '" stroke="#DC2626" stroke-dasharray="4 3" stroke-width="1.2"/>';
        svg += '<text x="' + (ox + pw) + '" y="' + (y32 - 4).toFixed(1) + '" font-size="9.5" text-anchor="end" fill="#DC2626">过度集中警戒线 (32%)</text>';

        var slot = pw / 9;
        for (var k = 0; k < 9; k++) {
          var bh = Math.min(ph, (pcts[k] / maxAxis) * ph);
          var bx = ox + k * slot + 6;
          var by = oy - bh;
          var col = pcts[k] > 32 ? "#DC2626" : (k <= 2 ? "#F59E0B" : (k >= 6 ? "#0D9488" : "#4F46E5"));
          svg += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + (slot - 12).toFixed(1) + '" height="' + Math.max(1, bh).toFixed(1) + '" rx="3" fill="' + col + '"/>';
          svg += '<text x="' + (bx + (slot - 12) / 2).toFixed(1) + '" y="' + (by - 4).toFixed(1) + '" font-size="9" font-weight="700" text-anchor="middle" fill="#1E293B">' + pcts[k].toFixed(0) + '%</text>';
          svg += '<text x="' + (bx + (slot - 12) / 2).toFixed(1) + '" y="244" font-size="9" text-anchor="middle" fill="#475569">' + labels[k] + '</text>';
        }
        svg += '<text x="250" y="264" font-size="10" text-anchor="middle" fill="#64748B">违约概率 (PD %) 分档: 高风险 (左) 至 低风险 (右)</text>';
        el.querySelector("#s24_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };
})();
