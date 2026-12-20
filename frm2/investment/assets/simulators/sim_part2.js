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

  // R89: 双资产组合 VaR、MVaR、CVaR 与最优配置模拟器
  window.FRM_SIMULATORS[89] = {
    title: "双资产组合 VaR、MVaR 与 CVaR 最优配置模拟器",
    subtitle: "调节资产权重、波动率、相关系数与超额收益，实时对比分散化效益与超额收益/MVaR 最优条件",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s89_wa", "资产 A 权重 \\(w_A\\)", 5, 95, 1, 50, function (v) { return v + "%"; }) +
        sliderHtml("s89_sa", "资产 A 波动率 \\(\\sigma_A\\)", 5, 35, 1, 15, function (v) { return v + "%"; }) +
        sliderHtml("s89_sb", "资产 B 波动率 \\(\\sigma_B\\)", 5, 35, 1, 22, function (v) { return v + "%"; }) +
        sliderHtml("s89_rho", "相关系数 \\(\\rho_{AB}\\)", -0.8, 1.0, 0.05, 0.25, function (v) { return v.toFixed(2); }) +
        sliderHtml("s89_era", "A 预期超额收益 (%)", 2, 16, 0.5, 6.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s89_erb", "B 预期超额收益 (%)", 2, 16, 0.5, 9.5, function (v) { return v.toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s89_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s89_svg"></svg></div>' +
        "</div>";

      var ids = ["s89_wa", "s89_sa", "s89_sb", "s89_rho", "s89_era", "s89_erb"];
      function upd() {
        var wa = +el.querySelector("#s89_wa").value / 100;
        var wb = 1 - wa;
        var sa = +el.querySelector("#s89_sa").value / 100;
        var sb = +el.querySelector("#s89_sb").value / 100;
        var rho = +el.querySelector("#s89_rho").value;
        var era = +el.querySelector("#s89_era").value / 100;
        var erb = +el.querySelector("#s89_erb").value / 100;

        el.querySelector("#s89_wa_v").textContent = Math.round(wa * 100) + "%";
        el.querySelector("#s89_sa_v").textContent = Math.round(sa * 100) + "%";
        el.querySelector("#s89_sb_v").textContent = Math.round(sb * 100) + "%";
        el.querySelector("#s89_rho_v").textContent = rho.toFixed(2);
        el.querySelector("#s89_era_v").textContent = (era * 100).toFixed(1) + "%";
        el.querySelector("#s89_erb_v").textContent = (erb * 100).toFixed(1) + "%";

        var P = 100, z = 1.645;
        var ivarA = z * P * wa * sa;
        var ivarB = z * P * wb * sb;
        var uvar = ivarA + ivarB;
        var varP2 = Math.pow(wa * sa, 2) + Math.pow(wb * sb, 2) + 2 * rho * wa * wb * sa * sb;
        var sigP = Math.sqrt(Math.max(1e-8, varP2));
        var dvar = z * P * sigP;
        var covAP = wa * sa * sa + wb * rho * sa * sb;
        var covBP = wb * sb * sb + wa * rho * sa * sb;
        var mvarA = z * covAP / sigP;
        var mvarB = z * covBP / sigP;
        var cvarA = P * wa * mvarA;
        var cvarB = P * wb * mvarB;
        var ratioA = era / Math.max(1e-5, mvarA);
        var ratioB = erb / Math.max(1e-5, mvarB);
        var advice = Math.abs(ratioA - ratioB) < 0.03 ? "接近最优!" : (ratioA > ratioB ? "建议增配 A 减配 B" : "建议增配 B 减配 A");

        el.querySelector("#s89_ro").innerHTML =
          readout("组合 VaR ($M, $100M 基数)", "\\(\\$" + dvar.toFixed(2) + "\\text{M}\\)", "") +
          readout("分散化节省", "\\(\\$" + (uvar - dvar).toFixed(2) + "\\text{M}\\)", "good") +
          readout("ER/MVaR (A vs B)", "\\(" + ratioA.toFixed(2) + " \\text{ vs } " + ratioB.toFixed(2) + "\\)", "") +
          readout("优化方向", advice, Math.abs(ratioA - ratioB) < 0.03 ? "good" : "");

        var maxV = Math.max(uvar, 40);
        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">个体/未分散 VaR vs 分散化组合 VaR 与 CVaR 分解 ($M)</text>';
        var rows = [
          { lbl: "未分散和", v: uvar, col: "#94A3B8" },
          { lbl: "组合 VaR", v: dvar, col: "#4F46E5" },
          { lbl: "CVaR (A)", v: Math.max(0, cvarA), col: "#0D9488" },
          { lbl: "CVaR (B)", v: Math.max(0, cvarB), col: "#D97706" }
        ];
        rows.forEach(function (r, i) {
          var y = 44 + i * 36;
          var bw = clamp((r.v / maxV) * 280, 2, 280);
          svg += '<text x="18" y="' + (y + 15) + '" font-size="11" font-weight="600" fill="#1E293B">' + r.lbl + '</text>';
          svg += '<rect x="96" y="' + y + '" width="' + bw.toFixed(1) + '" height="20" rx="4" fill="' + r.col + '"/>';
          svg += '<text x="' + (102 + bw).toFixed(1) + '" y="' + (y + 14) + '" font-size="10" font-weight="700" fill="' + r.col + '">$' + r.v.toFixed(2) + 'M</text>';
        });
        svg += '<line x1="18" y1="196" x2="462" y2="196" stroke="#E2E8F0"/>';
        svg += '<text x="18" y="218" font-size="10" fill="#475569">MVaR_A = ' + mvarA.toFixed(4) + '  |  MVaR_B = ' + mvarB.toFixed(4) + '  |  CVaR_A + CVaR_B = $' + (cvarA + cvarB).toFixed(2) + 'M (= VaR_P)</text>';
        svg += '<text x="18" y="242" font-size="10" fill="#3730A3" font-weight="700">ER_A/MVaR_A = ' + ratioA.toFixed(2) + ' vs ER_B/MVaR_B = ' + ratioB.toFixed(2) + ' -> ' + advice + '</text>';
        svg += '<text x="18" y="264" font-size="9" fill="#64748B">假设 95% 置信水平 (z=1.645), 总组合市值 $100M</text>';
        el.querySelector("#s89_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R90: 养老金 SaR 与主动经理风险预算最优权重模拟器
  window.FRM_SIMULATORS[90] = {
    title: "养老金盈余风险 (SaR) 与主动经理风险预算模拟器",
    subtitle: "调整资产/负债相关性及两位经理 IR 与跟踪误差，实时计算 95% SaR 与最优经理/基准配置权重",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s90_rho", "资产-负债相关性 \\(\\rho_{AL}\\)", -0.5, 0.95, 0.05, 0.4, function (v) { return v.toFixed(2); }) +
        sliderHtml("s90_sa", "资产波动率 \\(\\sigma_A\\)", 4, 20, 1, 10, function (v) { return v + "%"; }) +
        sliderHtml("s90_ir1", "经理 1 信息比率 \\(\\text{IR}_1\\)", 0.1, 1.2, 0.05, 0.6, function (v) { return v.toFixed(2); }) +
        sliderHtml("s90_ir2", "经理 2 信息比率 \\(\\text{IR}_2\\)", 0.1, 1.2, 0.05, 0.4, function (v) { return v.toFixed(2); }) +
        sliderHtml("s90_te1", "经理 1/2 跟踪误差 \\(\\text{TE}_i\\)", 2, 10, 0.5, 6.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s90_tep", "目标总跟踪误差 \\(\\text{TE}_P\\)", 1, 8, 0.5, 4.0, function (v) { return v.toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s90_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s90_svg"></svg></div>' +
        "</div>";

      var ids = ["s90_rho", "s90_sa", "s90_ir1", "s90_ir2", "s90_te1", "s90_tep"];
      function upd() {
        var rho = +el.querySelector("#s90_rho").value;
        var sa = +el.querySelector("#s90_sa").value / 100;
        var ir1 = +el.querySelector("#s90_ir1").value;
        var ir2 = +el.querySelector("#s90_ir2").value;
        var tei = +el.querySelector("#s90_te1").value;
        var tep = +el.querySelector("#s90_tep").value;

        el.querySelector("#s90_rho_v").textContent = rho.toFixed(2);
        el.querySelector("#s90_sa_v").textContent = Math.round(sa * 100) + "%";
        el.querySelector("#s90_ir1_v").textContent = ir1.toFixed(2);
        el.querySelector("#s90_ir2_v").textContent = ir2.toFixed(2);
        el.querySelector("#s90_te1_v").textContent = tei.toFixed(1) + "%";
        el.querySelector("#s90_tep_v").textContent = tep.toFixed(1) + "%";

        var A = 200, L = 180, sl = 0.07, eDS = 200 * 0.04 - 180 * 0.03;
        var sigS = Math.sqrt(Math.pow(A * sa, 2) + Math.pow(L * sl, 2) - 2 * rho * A * sa * L * sl);
        var sar = 1.645 * sigS - eDS;

        var irP = Math.sqrt(ir1 * ir1 + ir2 * ir2);
        var w1 = (ir1 * tep) / (irP * tei);
        var w2 = (ir2 * tep) / (irP * tei);
        var wb = 1 - w1 - w2;

        el.querySelector("#s90_ro").innerHTML =
          readout("95% SaR ($200M/$180M)", "\\(\\$" + sar.toFixed(2) + "\\text{M}\\)", sar > 35 ? "bad" : "") +
          readout("组合最优 IR", "\\(" + irP.toFixed(2) + "\\)", "good") +
          readout("经理 1 / 经理 2 权重", "\\(" + (w1 * 100).toFixed(1) + "\\%\\) / \\(" + (w2 * 100).toFixed(1) + "\\%\\)", "") +
          readout("基准剩余权重", "\\(" + (wb * 100).toFixed(1) + "\\%\\)", wb < 0 ? "bad" : "good");

        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">主动经理与基准风险预算权重分配</text>';
        var bx = 24, bwTotal = 432, yBar = 46;
        var posSum = Math.max(1, Math.max(0, w1) + Math.max(0, w2) + Math.max(0, wb));
        var d1 = (Math.max(0, w1) / posSum) * bwTotal;
        var d2 = (Math.max(0, w2) / posSum) * bwTotal;
        var db = Math.max(0, bwTotal - d1 - d2);
        svg += '<rect x="' + bx + '" y="' + yBar + '" width="' + d1.toFixed(1) + '" height="34" fill="#4F46E5"/>';
        svg += '<rect x="' + (bx + d1).toFixed(1) + '" y="' + yBar + '" width="' + d2.toFixed(1) + '" height="34" fill="#0D9488"/>';
        svg += '<rect x="' + (bx + d1 + d2).toFixed(1) + '" y="' + yBar + '" width="' + db.toFixed(1) + '" height="34" fill="#CBD5E1"/>';
        if (d1 > 55) svg += '<text x="' + (bx + d1 / 2).toFixed(1) + '" y="67" font-size="10" text-anchor="middle" fill="#FFFFFF" font-weight="700">M1 ' + (w1 * 100).toFixed(1) + '%</text>';
        if (d2 > 55) svg += '<text x="' + (bx + d1 + d2 / 2).toFixed(1) + '" y="67" font-size="10" text-anchor="middle" fill="#FFFFFF" font-weight="700">M2 ' + (w2 * 100).toFixed(1) + '%</text>';
        if (db > 55) svg += '<text x="' + (bx + d1 + d2 + db / 2).toFixed(1) + '" y="67" font-size="10" text-anchor="middle" fill="#1E293B" font-weight="700">Bench ' + (wb * 100).toFixed(1) + '%</text>';

        svg += '<text x="18" y="106" font-size="12" font-weight="700" fill="#1E293B">资产-负债相关性对盈余波动率与 SaR 的影响</text>';
        var sarMax = Math.max(50, 1.645 * (A * sa + L * sl));
        var bars = [
          { lbl: "当前相关", v: sar, col: sar > 35 ? "#DC2626" : "#4F46E5" },
          { lbl: "完全免疫(rho=1)", v: Math.max(0, 1.645 * Math.abs(A * sa - L * sl) - eDS), col: "#16A34A" },
          { lbl: "反向恶化(rho=-0.5)", v: 1.645 * Math.sqrt(A * A * sa * sa + L * L * sl * sl + A * sa * L * sl) - eDS, col: "#DC2626" }
        ];
        bars.forEach(function (b, idx) {
          var y = 126 + idx * 42;
          var wB = clamp((Math.max(0, b.v) / sarMax) * 280, 2, 280);
          svg += '<text x="18" y="' + (y + 15) + '" font-size="10" font-weight="600" fill="#1E293B">' + b.lbl + '</text>';
          svg += '<rect x="130" y="' + y + '" width="' + wB.toFixed(1) + '" height="22" rx="4" fill="' + b.col + '"/>';
          svg += '<text x="' + (136 + wB).toFixed(1) + '" y="' + (y + 15) + '" font-size="10" font-weight="700" fill="' + b.col + '">$' + b.v.toFixed(1) + 'M</text>';
        });
        svg += '<text x="18" y="268" font-size="9" fill="#64748B">注: 若基准剩余权重 < 0，表示达成目标 TE 需使用主动杠杆</text>';
        el.querySelector("#s90_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R91: 流动性久期与高盛绿/黄/红区跟踪误差监控模拟器
  window.FRM_SIMULATORS[91] = {
    title: "流动性久期 (LD) 与高盛绿/黄/红区监控面板",
    subtitle: "调节持仓股数、日均成交量及实现跟踪误差，判断变现天数与 RMU 分区干预级别",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s91_q", "基金持仓数量 Q (万股)", 50, 1500, 50, 300, function (v) { return v + " 万"; }) +
        sliderHtml("s91_v", "日均成交量 ADV (万股)", 50, 2000, 50, 500, function (v) { return v + " 万"; }) +
        sliderHtml("s91_lim", "日均变现上限比例 (%)", 5, 25, 1, 10, function (v) { return v + "%"; }) +
        sliderHtml("s91_bud", "跟踪误差预算 (%)", 1.0, 6.0, 0.5, 3.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s91_act", "当前实现跟踪误差 (%)", 0.5, 8.0, 0.25, 3.25, function (v) { return v.toFixed(2) + "%"; }) +
        '<div class="sim-readouts" id="s91_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s91_svg"></svg></div>' +
        "</div>";

      var ids = ["s91_q", "s91_v", "s91_lim", "s91_bud", "s91_act"];
      function upd() {
        var q = +el.querySelector("#s91_q").value;
        var v = +el.querySelector("#s91_v").value;
        var lim = +el.querySelector("#s91_lim").value / 100;
        var bud = +el.querySelector("#s91_bud").value;
        var act = +el.querySelector("#s91_act").value;

        el.querySelector("#s91_q_v").textContent = q + " 万";
        el.querySelector("#s91_v_v").textContent = v + " 万";
        el.querySelector("#s91_lim_v").textContent = Math.round(lim * 100) + "%";
        el.querySelector("#s91_bud_v").textContent = bud.toFixed(1) + "%";
        el.querySelector("#s91_act_v").textContent = act.toFixed(2) + "%";

        var ld = q / Math.max(1, lim * v);
        var ratio = act / bud;
        var zone = ratio <= 1.0 ? "绿区 (正常)" : (ratio <= 1.4 ? "黄区 (警戒核查)" : "红区 (紧急干预)");
        var zCls = ratio <= 1.0 ? "good" : (ratio <= 1.4 ? "" : "bad");
        var zCol = ratio <= 1.0 ? "#16A34A" : (ratio <= 1.4 ? "#D97706" : "#DC2626");

        el.querySelector("#s91_ro").innerHTML =
          readout("流动性久期 LD", "\\(" + ld.toFixed(2) + "\\text{ 天}\\)", ld > 10 ? "bad" : (ld > 5 ? "" : "good")) +
          readout("TE / 预算比率", "\\(" + (ratio * 100).toFixed(0) + "\\%\\)", zCls) +
          readout("高盛色区状态", zone, zCls) +
          readout("RMU 行动建议", ratio <= 1.0 ? "常规跟踪" : (ratio <= 1.4 ? "分解风险查漂移" : "上报高管/立即减仓"), zCls);

        var padL = 24, maxT = Math.max(8, bud * 2.0);
        function sx(x) { return padL + (clamp(x, 0, maxT) / maxT) * 432; }

        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">高盛绿/黄/红区跟踪误差监控带</text>';
        svg += '<rect x="' + sx(0).toFixed(1) + '" y="44" width="' + (sx(bud) - sx(0)).toFixed(1) + '" height="42" fill="#DCFCE7" stroke="#16A34A"/>';
        svg += '<rect x="' + sx(bud).toFixed(1) + '" y="44" width="' + (sx(bud * 1.4) - sx(bud)).toFixed(1) + '" height="42" fill="#FEF3C7" stroke="#D97706"/>';
        svg += '<rect x="' + sx(bud * 1.4).toFixed(1) + '" y="44" width="' + Math.max(0, sx(maxT) - sx(bud * 1.4)).toFixed(1) + '" height="42" fill="#FEE2E2" stroke="#DC2626"/>';
        svg += '<text x="' + ((sx(0) + sx(bud)) / 2).toFixed(1) + '" y="69" font-size="10" text-anchor="middle" fill="#15803D" font-weight="700">绿区 (<=100%)</text>';
        svg += '<text x="' + ((sx(bud) + sx(bud * 1.4)) / 2).toFixed(1) + '" y="69" font-size="10" text-anchor="middle" fill="#B45309" font-weight="700">黄区</text>';
        svg += '<text x="' + ((sx(bud * 1.4) + sx(maxT)) / 2).toFixed(1) + '" y="69" font-size="10" text-anchor="middle" fill="#B91C1C" font-weight="700">红区 (>140%)</text>';
        var ax = sx(act);
        svg += '<line x1="' + ax.toFixed(1) + '" y1="36" x2="' + ax.toFixed(1) + '" y2="96" stroke="#1E293B" stroke-width="2.5"/>';
        svg += '<circle cx="' + ax.toFixed(1) + '" cy="65" r="7" fill="' + zCol + '" stroke="#FFFFFF" stroke-width="2"/>';
        svg += '<text x="' + clamp(ax, 65, 415).toFixed(1) + '" y="112" font-size="10" text-anchor="middle" font-weight="700" fill="' + zCol + '">实现 TE=' + act.toFixed(2) + '% (' + zone + ')</text>';

        svg += '<text x="18" y="152" font-size="12" font-weight="700" fill="#1E293B">持仓变现进度模拟 (Liquidity Duration = ' + ld.toFixed(1) + ' 天)</text>';
        var maxDays = Math.max(15, Math.ceil(ld * 1.25));
        var dW = 432;
        var daysShow = [1, 3, 5, 10, maxDays];
        for (var i = 0; i < 4; i++) {
          var d = daysShow[i];
          var pct = Math.min(100, (d / Math.max(0.01, ld)) * 100);
          var yy = 166 + i * 24;
          svg += '<text x="18" y="' + (yy + 13) + '" font-size="10" fill="#475569">第 ' + d + ' 天</text>';
          svg += '<rect x="70" y="' + yy + '" width="' + (dW - 105) + '" height="16" rx="3" fill="#F1F5F9"/>';
          svg += '<rect x="70" y="' + yy + '" width="' + ((pct / 100) * (dW - 105)).toFixed(1) + '" height="16" rx="3" fill="' + (pct >= 100 ? "#16A34A" : "#0D9488") + '"/>';
          svg += '<text x="' + (dW - 28) + '" y="' + (yy + 12) + '" font-size="10" font-weight="700" fill="#1E293B">' + pct.toFixed(0) + '%</text>';
        }
        el.querySelector("#s91_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R92: 综合业绩评估与 Brinson AA/SS 归因模拟器
  window.FRM_SIMULATORS[92] = {
    title: "综合业绩评估与 Brinson AA/SS 归因模拟器",
    subtitle: "调节组合收益、风险与股票权重，实时计算 Sharpe / Treynor / Jensen / M^2 与配置/选择效应分解",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s92_rp", "组合收益率 \\(R_P\\)", 0, 20, 0.5, 11.5, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s92_sp", "组合波动率 \\(\\sigma_P\\)", 5, 30, 1, 16, function (v) { return v + "%"; }) +
        sliderHtml("s92_bp", "组合 \\(\\beta_P\\)", 0.3, 1.8, 0.05, 1.10, function (v) { return v.toFixed(2); }) +
        sliderHtml("s92_wp", "股票实际权重 \\(w_{P,\\text{eq}}\\)", 20, 80, 5, 60, function (v) { return v + "%"; }) +
        sliderHtml("s92_req", "股票组合收益 \\(R_{P,\\text{eq}}\\)", 2, 18, 0.5, 13.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s92_rbd", "债券组合收益 \\(R_{P,\\text{bd}}\\)", 0, 10, 0.5, 4.5, function (v) { return v.toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s92_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s92_svg"></svg></div>' +
        "</div>";

      var ids = ["s92_rp", "s92_sp", "s92_bp", "s92_wp", "s92_req", "s92_rbd"];
      function upd() {
        var rp = +el.querySelector("#s92_rp").value;
        var sp = +el.querySelector("#s92_sp").value;
        var bp = +el.querySelector("#s92_bp").value;
        var wp = +el.querySelector("#s92_wp").value / 100;
        var req = +el.querySelector("#s92_req").value;
        var rbd = +el.querySelector("#s92_rbd").value;

        el.querySelector("#s92_rp_v").textContent = rp.toFixed(1) + "%";
        el.querySelector("#s92_sp_v").textContent = sp + "%";
        el.querySelector("#s92_bp_v").textContent = bp.toFixed(2);
        el.querySelector("#s92_wp_v").textContent = Math.round(wp * 100) + "%";
        el.querySelector("#s92_req_v").textContent = req.toFixed(1) + "%";
        el.querySelector("#s92_rbd_v").textContent = rbd.toFixed(1) + "%";

        var rf = 3.0, rm = 9.0, sm = 12.0;
        var sharpe = (rp - rf) / sp;
        var treynor = (rp - rf) / bp;
        var jensen = rp - (rf + bp * (rm - rf));
        var m2 = rf + sharpe * sm - rm;

        // Brinson vs 50/50 benchmark (R_Beq=11%, R_Bbd=5% -> R_B=8%)
        var wbeq = 0.5, rbeq = 11.0, rbbd = 5.0;
        var aa = (wp - wbeq) * rbeq + ((1 - wp) - (1 - wbeq)) * rbbd;
        var ss = wp * (req - rbeq) + (1 - wp) * (rbd - rbbd);
        var totEx = aa + ss;

        el.querySelector("#s92_ro").innerHTML =
          readout("Sharpe / Treynor", "\\(" + sharpe.toFixed(2) + "\\) / \\(" + treynor.toFixed(1) + "\\%\\)", "") +
          readout("Jensen Alpha / \\(M^2\\)", "\\(" + jensen.toFixed(2) + "\\%\\) / \\(" + m2.toFixed(2) + "\\%\\)", jensen >= 0 ? "good" : "bad") +
          readout("资产配置 AA", "\\(" + (aa >= 0 ? "+" : "") + aa.toFixed(2) + "\\%\\)", aa >= 0 ? "good" : "bad") +
          readout("证券选择 SS", "\\(" + (ss >= 0 ? "+" : "") + ss.toFixed(2) + "\\%\\)", ss >= 0 ? "good" : "bad");

        var items = [
          { nm: "Jensen Alpha", v: jensen, col: "#4F46E5" },
          { nm: "M^2 测度", v: m2, col: "#0D9488" },
          { nm: "配置效应 AA", v: aa, col: "#D97706" },
          { nm: "选择效应 SS", v: ss, col: "#16A34A" },
          { nm: "总超额 AA+SS", v: totEx, col: "#1E293B" }
        ];
        var maxAbs = Math.max(5, Math.max.apply(null, items.map(function (it) { return Math.abs(it.v); })) * 1.2);
        var zeroX = 240;

        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">风险调整收益与 Brinson 归因分解 (基准: Rf=3%, Rm=9%, 50/50)</text>';
        svg += '<line x1="' + zeroX + '" y1="38" x2="' + zeroX + '" y2="232" stroke="#64748B" stroke-width="1.2"/>';
        items.forEach(function (it, i) {
          var y = 46 + i * 36;
          var bw = (Math.abs(it.v) / maxAbs) * 145;
          var x = it.v >= 0 ? zeroX : zeroX - bw;
          svg += '<text x="18" y="' + (y + 15) + '" font-size="10" font-weight="600" fill="#1E293B">' + it.nm + '</text>';
          svg += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + Math.max(2, bw).toFixed(1) + '" height="20" rx="3" fill="' + it.col + '"/>';
          var tx = it.v >= 0 ? (x + bw + 6) : (x - 6);
          svg += '<text x="' + tx.toFixed(1) + '" y="' + (y + 14) + '" font-size="10" font-weight="700" text-anchor="' + (it.v >= 0 ? "start" : "end") + '" fill="' + it.col + '">' + (it.v >= 0 ? "+" : "") + it.v.toFixed(2) + '%</text>';
        });
        svg += '<text x="18" y="264" font-size="9" fill="#64748B">Brinson 基准: 50% 股票(11%) + 50% 债券(5%) = 8.0% | AA+SS = ' + (totEx >= 0 ? "+" : "") + totEx.toFixed(2) + '%</text>';
        el.querySelector("#s92_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };
})();
