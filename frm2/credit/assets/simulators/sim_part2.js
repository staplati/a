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

  // Standard normal PDF
  function normPdf(z) {
    return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
  }

  // Standard normal CDF (Abramowitz-Stegun)
  function normCdf(x) {
    var t = 1 / (1 + 0.2316419 * Math.abs(x));
    var d = 0.3989422804014327 * Math.exp(-0.5 * x * x);
    var p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x >= 0 ? 1 - p : p;
  }

  // Inverse standard normal CDF (Acklam rational approximation)
  function normInv(p) {
    var pp = clamp(p, 1e-6, 1 - 1e-6);
    var a1 = -39.6968302866538, a2 = 220.946098424521, a3 = -275.928510446969;
    var a4 = 138.357751867269, a5 = -30.6647980661472, a6 = 2.50662827745924;
    var b1 = -54.4760987982241, b2 = 161.585836858041, b3 = -155.698979859887;
    var b4 = 66.8013118877197, b5 = -13.2806815528857;
    var c1 = -0.00778489400243029, c2 = -0.322396458041136, c3 = -2.40075827716184;
    var c4 = -2.54973253934373, c5 = 4.37466414146497, c6 = 2.93816398269878;
    var d1 = 0.00778469570904146, d2 = 0.32246712907004, d3 = 2.445134137143;
    var d4 = 3.75440866190742;
    var pLow = 0.02425, pHigh = 1 - pLow;
    var q, r;
    if (pp < pLow) {
      q = Math.sqrt(-2 * Math.log(pp));
      return (((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) / ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
    }
    if (pp <= pHigh) {
      q = pp - 0.5;
      r = q * q;
      return (((((a1 * r + a2) * r + a3) * r + a4) * r + a5) * r + a6) * q / (((((b1 * r + b2) * r + b3) * r + b4) * r + b5) * r + 1);
    }
    q = Math.sqrt(-2 * Math.log(1 - pp));
    return -(((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) / ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
  }

  // Vasicek default rate PDF f(x)
  function vasicekPdf(x, pd, rho) {
    if (x <= 1e-5 || x >= 1 - 1e-5 || rho <= 1e-4 || rho >= 0.999) return 0;
    var invX = normInv(x);
    var invPd = normInv(pd);
    var coeff = Math.sqrt((1 - rho) / rho);
    var exponent = -0.5 * Math.pow((Math.sqrt(1 - rho) * invX - invPd) / Math.sqrt(rho), 2) + 0.5 * invX * invX;
    return coeff * Math.exp(exponent);
  }

  // ==================== R25: 零售信用评分 CAP 曲线与准确度比率 (AR) 模拟器 ====================
  window.FRM_SIMULATORS[25] = {
    title: "零售信用评分 CAP 曲线与准确度比率 (AR) 模拟器",
    subtitle: "调整样本总违约率、评分卡区分度及临界拒绝比例，观察 CAP 曲线、AR 与违约捕获率变化",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s25_pd", "组合总体违约率 PD (%)", 2, 20, 1, 5, function (v) { return v + "%"; }) +
        sliderHtml("s25_q", "评分卡区分度 (0=随机, 1=极强)", 0.1, 0.95, 0.05, 0.70, function (v) { return v.toFixed(2); }) +
        sliderHtml("s25_cut", "高风险拒绝比例 / 临界线 (%)", 5, 50, 5, 20, function (v) { return v + "%"; }) +
        sliderHtml("s25_lgd", "组合违约损失率 LGD (%)", 20, 90, 5, 75, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s25_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s25_svg"></svg></div>' +
        "</div>";

      var ids = ["s25_pd", "s25_q", "s25_cut", "s25_lgd"];
      function upd() {
        var pd = +el.querySelector("#s25_pd").value / 100;
        var q = +el.querySelector("#s25_q").value;
        var cut = +el.querySelector("#s25_cut").value / 100;
        var lgd = +el.querySelector("#s25_lgd").value / 100;

        el.querySelector("#s25_pd_v").textContent = Math.round(pd * 100) + "%";
        el.querySelector("#s25_q_v").textContent = q.toFixed(2);
        el.querySelector("#s25_cut_v").textContent = Math.round(cut * 100) + "%";
        el.querySelector("#s25_lgd_v").textContent = Math.round(lgd * 100) + "%";

        // Smooth CAP model strictly between random (y=x) and perfect (y=min(x/pd, 1))
        function capY(x) {
          var perf = Math.min(x / pd, 1);
          var k = 0.8 + q * 8.2;
          var capSmooth = (1 - Math.exp(-k * x)) / (1 - Math.exp(-k));
          // Blend toward perfect as q -> 1, stay below perfect
          var val = (1 - q) * x + q * capSmooth;
          val = Math.min(val, perf);
          return Math.max(val, x);
        }

        // Numerical area via trapezoid rule
        var steps = 100;
        var aR = 0;
        var aP = 0.5 * (1 - pd);
        var prevX = 0, prevY = 0;
        var ptsActual = [];
        var ptsArea = [];
        for (var i = 0; i <= steps; i++) {
          var x = i / steps;
          var y = capY(x);
          if (i > 0) {
            aR += 0.5 * ((y - x) + (prevY - prevX)) * (x - prevX);
          }
          prevX = x;
          prevY = y;
          var px = 56 + x * 392;
          var py = 236 - y * 194;
          ptsActual.push(px.toFixed(1) + "," + py.toFixed(1));
          ptsArea.push(px.toFixed(1) + "," + py.toFixed(1));
        }
        ptsArea.push("448.0,42.0");
        ptsArea.push("56.0,236.0");

        var ar = aP > 0 ? clamp(aR / aP, 0, 1) : 0;
        var capCut = capY(cut);
        var lossRate = pd * lgd * 100;
        var perfX = 56 + pd * 392;
        var cutX = 56 + cut * 392;
        var cutY = 236 - capCut * 194;

        el.querySelector("#s25_ro").innerHTML =
          readout("准确度比率 AR", "\\(" + ar.toFixed(3) + "\\)", ar >= 0.6 ? "good" : (ar >= 0.35 ? "" : "bad")) +
          readout("完美面积 / 实际面积", "\\(A_P=" + aP.toFixed(3) + ",\\ A_R=" + aR.toFixed(3) + "\\)", "") +
          readout("拒绝区捕获违约占比", "\\(" + (capCut * 100).toFixed(1) + "\\%\\)", capCut >= 0.5 ? "good" : "") +
          readout("组合预期损失率", "\\(" + lossRate.toFixed(2) + "\\%\\)", "");

        el.querySelector("#s25_svg").innerHTML =
          '<text x="56" y="24" font-size="12" font-weight="700" fill="#1E293B">累积准确度曲线 CAP (高风险 -> 低风险)</text>' +
          '<rect x="56" y="42" width="392" height="194" fill="#F8FAFC" stroke="#CBD5E1"/>' +
          '<polygon points="' + ptsArea.join(" ") + '" fill="#0D9488" fill-opacity="0.16"/>' +
          // Grid
          '<line x1="56" y1="139" x2="448" y2="139" stroke="#E2E8F0" stroke-dasharray="3,3"/>' +
          '<line x1="252" y1="42" x2="252" y2="236" stroke="#E2E8F0" stroke-dasharray="3,3"/>' +
          // Random line
          '<line x1="56" y1="236" x2="448" y2="42" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="5,4"/>' +
          // Perfect model
          '<polyline points="56,236 ' + perfX.toFixed(1) + ',42 448,42" fill="none" stroke="#4F46E5" stroke-width="2.2"/>' +
          // Actual model
          '<polyline points="' + ptsActual.join(" ") + '" fill="none" stroke="#0D9488" stroke-width="2.6"/>' +
          // Cutoff indicator
          '<line x1="' + cutX.toFixed(1) + '" y1="42" x2="' + cutX.toFixed(1) + '" y2="236" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="4,3"/>' +
          '<line x1="56" y1="' + cutY.toFixed(1) + '" x2="' + cutX.toFixed(1) + '" y2="' + cutY.toFixed(1) + '" stroke="#DC2626" stroke-width="1.2" stroke-dasharray="3,3"/>' +
          '<circle cx="' + cutX.toFixed(1) + '" cy="' + cutY.toFixed(1) + '" r="4.5" fill="#DC2626"/>' +
          '<text x="' + Math.min(340, cutX + 6).toFixed(1) + '" y="' + Math.max(58, cutY - 6).toFixed(1) + '" font-size="10" fill="#DC2626" font-weight="700">捕获 ' + (capCut * 100).toFixed(1) + '%</text>' +
          // Legend
          '<line x1="252" y1="196" x2="270" y2="196" stroke="#4F46E5" stroke-width="2.2"/>' +
          '<text x="275" y="199" font-size="9.5" fill="#475569">完美模型 (PD=' + Math.round(pd * 100) + '%)</text>' +
          '<line x1="252" y1="211" x2="270" y2="211" stroke="#0D9488" stroke-width="2.6"/>' +
          '<text x="275" y="214" font-size="9.5" fill="#475569">实际评分模型 (AR=' + ar.toFixed(2) + ')</text>' +
          '<line x1="252" y1="226" x2="270" y2="226" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="4,3"/>' +
          '<text x="275" y="229" font-size="9.5" fill="#475569">随机模型 (AR=0)</text>' +
          // Axes labels
          '<text x="48" y="239" font-size="9.5" fill="#64748B" text-anchor="end">0%</text>' +
          '<text x="48" y="142" font-size="9.5" fill="#64748B" text-anchor="end">50%</text>' +
          '<text x="48" y="45" font-size="9.5" fill="#64748B" text-anchor="end">100%</text>' +
          '<text x="56" y="251" font-size="9.5" fill="#64748B" text-anchor="middle">0%</text>' +
          '<text x="252" y="251" font-size="9.5" fill="#64748B" text-anchor="middle">50%</text>' +
          '<text x="448" y="251" font-size="9.5" fill="#64748B" text-anchor="middle">100%</text>' +
          '<text x="252" y="269" font-size="10.5" fill="#475569" text-anchor="middle">按评分排序的样本累积占比 (左: 高风险, 右: 低风险)</text>';

        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // ==================== R26: 主权国家风险溢价 (CRP) 与违约利差分解器 ====================
  window.FRM_SIMULATORS[26] = {
    title: "主权国家风险溢价 (CRP) 与违约利差分解器",
    subtitle: "分解美元计价主权债收益率、主权违约利差、CDS 利差与本币通胀利差，并评估套利/对冲信号",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s26_rf", "10Y 美国国债收益率 (%)", 1.0, 6.0, 0.25, 3.0, function (v) { return v.toFixed(2) + "%"; }) +
        sliderHtml("s26_y", "10Y 美元主权债收益率 (%)", 2.0, 14.0, 0.25, 6.25, function (v) { return v.toFixed(2) + "%"; }) +
        sliderHtml("s26_cds", "主权 CDS 利差 (bps)", 20, 900, 10, 290, function (v) { return v + " bps"; }) +
        sliderHtml("s26_inf", "本币相对美元预期通胀差 (%)", 0.0, 8.0, 0.5, 2.5, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s26_not", "主权债持有面值 (百万美元)", 5, 100, 5, 20, function (v) { return v + "M"; }) +
        '<div class="sim-readouts" id="s26_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s26_svg"></svg></div>' +
        "</div>";

      var ids = ["s26_rf", "s26_y", "s26_cds", "s26_inf", "s26_not"];
      function upd() {
        var rf = +el.querySelector("#s26_rf").value;
        var yUsd = +el.querySelector("#s26_y").value;
        var cdsBps = +el.querySelector("#s26_cds").value;
        var inf = +el.querySelector("#s26_inf").value;
        var notM = +el.querySelector("#s26_not").value;

        el.querySelector("#s26_rf_v").textContent = rf.toFixed(2) + "%";
        el.querySelector("#s26_y_v").textContent = yUsd.toFixed(2) + "%";
        el.querySelector("#s26_cds_v").textContent = cdsBps + " bps";
        el.querySelector("#s26_inf_v").textContent = inf.toFixed(1) + "%";
        el.querySelector("#s26_not_v").textContent = notM + "M";

        var spread = yUsd - rf; // percentage points
        var spreadBps = Math.round(spread * 100);
        var cdsPct = cdsBps / 100;
        var basisBps = cdsBps - spreadBps;
        var yLocalEst = rf + Math.max(0, spread) + inf;
        var cdsPremK = notM * 1000 * (cdsBps / 10000); // thousands USD per year

        el.querySelector("#s26_ro").innerHTML =
          readout("主权违约利差", "\\(" + spreadBps + "\\text{ bps}\\)", spreadBps > 500 ? "bad" : "") +
          readout("CDS - 债券基差", "\\(" + (basisBps >= 0 ? "+" : "") + basisBps + "\\text{ bps}\\)", Math.abs(basisBps) > 50 ? "bad" : "good") +
          readout("隐含本币国债收益率", "\\(" + yLocalEst.toFixed(2) + "\\%\\)", "") +
          readout("CDS 年度保费支出", "\\(\\$" + cdsPremK.toFixed(0) + "\\text{K/yr}\\)", "");

        var maxVal = Math.max(yLocalEst, rf + cdsPct, yUsd, 6) * 1.15;
        var scale = 300 / maxVal;
        var wRf = rf * scale;
        var wSp = Math.max(0, spread) * scale;
        var wCds = cdsPct * scale;
        var wInf = inf * scale;

        var signal = basisBps > 15 ? "正基差: CDS 贵 (卖债卖 CDS)" : (basisBps < -15 ? "负基差: CDS 便宜 (买债买 CDS)" : "基差接近 0 (近似无套利)");
        var sigColor = basisBps > 15 ? "#D97706" : (basisBps < -15 ? "#4F46E5" : "#0D9488");

        el.querySelector("#s26_svg").innerHTML =
          '<text x="20" y="26" font-size="12" font-weight="700" fill="#1E293B">主权债券收益率与利差分解 (%)</text>' +
          // Bar 1: US Treasury
          '<text x="20" y="68" font-size="10.5" fill="#475569">美国无风险基准</text>' +
          '<rect x="130" y="52" width="' + wRf.toFixed(1) + '" height="24" rx="4" fill="#4F46E5"/>' +
          '<text x="' + (136 + wRf).toFixed(1) + '" y="68" font-size="10" font-weight="700" fill="#1E293B">' + rf.toFixed(2) + '%</text>' +
          // Bar 2: USD Sovereign Bond
          '<text x="20" y="108" font-size="10.5" fill="#475569">美元计价主权债</text>' +
          '<rect x="130" y="92" width="' + wRf.toFixed(1) + '" height="24" rx="4" fill="#4F46E5"/>' +
          '<rect x="' + (130 + wRf).toFixed(1) + '" y="92" width="' + Math.max(2, wSp).toFixed(1) + '" height="24" rx="3" fill="#0D9488"/>' +
          '<text x="' + Math.min(435, 136 + wRf + wSp).toFixed(1) + '" y="108" font-size="10" font-weight="700" fill="#0D9488">' + yUsd.toFixed(2) + '%</text>' +
          // Bar 3: Synthetic (UST + CDS)
          '<text x="20" y="148" font-size="10.5" fill="#475569">UST + CDS 合成</text>' +
          '<rect x="130" y="132" width="' + wRf.toFixed(1) + '" height="24" rx="4" fill="#4F46E5"/>' +
          '<rect x="' + (130 + wRf).toFixed(1) + '" y="132" width="' + Math.max(2, wCds).toFixed(1) + '" height="24" rx="3" fill="#D97706"/>' +
          '<text x="' + Math.min(435, 136 + wRf + wCds).toFixed(1) + '" y="148" font-size="10" font-weight="700" fill="#D97706">' + (rf + cdsPct).toFixed(2) + '%</text>' +
          // Bar 4: Local Currency Bond (includes inflation diff)
          '<text x="20" y="188" font-size="10.5" fill="#475569">本币债 (含通胀差)</text>' +
          '<rect x="130" y="172" width="' + wRf.toFixed(1) + '" height="24" rx="4" fill="#4F46E5"/>' +
          '<rect x="' + (130 + wRf).toFixed(1) + '" y="172" width="' + Math.max(2, wSp).toFixed(1) + '" height="24" rx="2" fill="#0D9488"/>' +
          '<rect x="' + (130 + wRf + wSp).toFixed(1) + '" y="172" width="' + Math.max(2, wInf).toFixed(1) + '" height="24" rx="3" fill="#DC2626"/>' +
          '<text x="' + Math.min(435, 136 + wRf + wSp + wInf).toFixed(1) + '" y="188" font-size="10" font-weight="700" fill="#DC2626">' + yLocalEst.toFixed(2) + '%</text>' +
          // Legend
          '<rect x="20" y="216" width="11" height="10" fill="#4F46E5"/>' +
          '<text x="35" y="225" font-size="9.5" fill="#475569">无风险利率</text>' +
          '<rect x="115" y="216" width="11" height="10" fill="#0D9488"/>' +
          '<text x="130" y="225" font-size="9.5" fill="#475569">主权违约利差</text>' +
          '<rect x="220" y="216" width="11" height="10" fill="#D97706"/>' +
          '<text x="235" y="225" font-size="9.5" fill="#475569">CDS 利差</text>' +
          '<rect x="305" y="216" width="11" height="10" fill="#DC2626"/>' +
          '<text x="320" y="225" font-size="9.5" fill="#475569">预期通胀差 (干扰项)</text>' +
          // Signal banner
          '<rect x="20" y="238" width="440" height="28" rx="6" fill="' + sigColor + '" fill-opacity="0.12" stroke="' + sigColor + '"/>' +
          '<text x="240" y="256" font-size="10.5" font-weight="700" fill="' + sigColor + '" text-anchor="middle">' + signal + '  |  违约后历史参考: GDP -0.5%~-2.0%, 贸易 -8%</text>';

        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // ==================== R27: 违约强度 (Hazard Rate)、存活概率与风险中性 PD 对比器 ====================
  window.FRM_SIMULATORS[27] = {
    title: "违约强度 (Hazard Rate)、存活概率与风险中性 PD 对比器",
    subtitle: "调节信用利差、回收率、期限与历史违约强度，实时对比风险中性与真实世界累计违约曲线",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s27_s", "信用利差 / CDS 利差 (bps)", 20, 800, 10, 180, function (v) { return v + " bps"; }) +
        sliderHtml("s27_rr", "预期违约回收率 RR (%)", 10, 80, 5, 40, function (v) { return v + "%"; }) +
        sliderHtml("s27_hrw", "历史真实世界违约强度 (%)", 0.05, 8.0, 0.05, 0.50, function (v) { return v.toFixed(2) + "%"; }) +
        sliderHtml("s27_t", "观察期限 T (年)", 1, 10, 1, 7, function (v) { return v + " 年"; }) +
        '<div class="sim-readouts" id="s27_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s27_svg"></svg></div>' +
        "</div>";

      var ids = ["s27_s", "s27_rr", "s27_hrw", "s27_t"];
      function upd() {
        var sBps = +el.querySelector("#s27_s").value;
        var rr = +el.querySelector("#s27_rr").value / 100;
        var hRw = +el.querySelector("#s27_hrw").value / 100;
        var T = +el.querySelector("#s27_t").value;

        el.querySelector("#s27_s_v").textContent = sBps + " bps";
        el.querySelector("#s27_rr_v").textContent = Math.round(rr * 100) + "%";
        el.querySelector("#s27_hrw_v").textContent = (hRw * 100).toFixed(2) + "%";
        el.querySelector("#s27_t_v").textContent = T + " 年";

        var hRn = (sBps / 10000) / Math.max(0.05, 1 - rr);
        var qRnT = 1 - Math.exp(-hRn * T);
        var qRwT = 1 - Math.exp(-hRw * T);
        var sRnT = Math.exp(-hRn * T);
        var ratio = hRn / Math.max(1e-6, hRw);
        var diffPct = (hRn - hRw) * 100;

        el.querySelector("#s27_ro").innerHTML =
          readout("风险中性违约强度", "\\(" + (hRn * 100).toFixed(2) + "\\%\\)", "") +
          readout("RN / RW 强度倍数", "\\(" + ratio.toFixed(2) + "\\times\\)", "") +
          readout(T + "年累计 RN 违约概率", "\\(" + (qRnT * 100).toFixed(2) + "\\%\\)", "bad") +
          readout(T + "年存活概率 (RN)", "\\(" + (sRnT * 100).toFixed(2) + "\\%\\)", "good");

        var maxT = 10;
        var maxQ = Math.max(1 - Math.exp(-hRn * maxT), 1 - Math.exp(-hRw * maxT), 0.15) * 1.15;
        maxQ = Math.min(1.0, maxQ);

        var ptsRn = [], ptsRw = [], ptsSurv = [];
        for (var i = 0; i <= 50; i++) {
          var t = (i / 50) * maxT;
          var x = 56 + (t / maxT) * 392;
          var yRn = 232 - ((1 - Math.exp(-hRn * t)) / maxQ) * 184;
          var yRw = 232 - ((1 - Math.exp(-hRw * t)) / maxQ) * 184;
          var ySrv = 232 - (Math.exp(-hRn * t)) * 184; // 0..1 scale
          ptsRn.push(x.toFixed(1) + "," + clamp(yRn, 48, 232).toFixed(1));
          ptsRw.push(x.toFixed(1) + "," + clamp(yRw, 48, 232).toFixed(1));
          ptsSurv.push(x.toFixed(1) + "," + clamp(ySrv, 48, 232).toFixed(1));
        }

        var tX = 56 + (T / maxT) * 392;
        var tYRn = 232 - (qRnT / maxQ) * 184;
        var tYRw = 232 - (qRwT / maxQ) * 184;

        el.querySelector("#s27_svg").innerHTML =
          '<text x="56" y="24" font-size="12" font-weight="700" fill="#1E293B">累计违约概率曲线 Q(t) = 1 - exp(-lambda * t)</text>' +
          '<rect x="56" y="48" width="392" height="184" fill="#F8FAFC" stroke="#CBD5E1"/>' +
          '<line x1="56" y1="140" x2="448" y2="140" stroke="#E2E8F0" stroke-dasharray="3,3"/>' +
          '<line x1="' + tX.toFixed(1) + '" y1="48" x2="' + tX.toFixed(1) + '" y2="232" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,3"/>' +
          // Survival curve (dashed light)
          '<polyline points="' + ptsSurv.join(" ") + '" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4,3"/>' +
          // Curves
          '<polyline points="' + ptsRn.join(" ") + '" fill="none" stroke="#DC2626" stroke-width="2.5"/>' +
          '<polyline points="' + ptsRw.join(" ") + '" fill="none" stroke="#0D9488" stroke-width="2.5"/>' +
          // Highlight points at T
          '<circle cx="' + tX.toFixed(1) + '" cy="' + clamp(tYRn, 48, 232).toFixed(1) + '" r="4.5" fill="#DC2626"/>' +
          '<circle cx="' + tX.toFixed(1) + '" cy="' + clamp(tYRw, 48, 232).toFixed(1) + '" r="4.5" fill="#0D9488"/>' +
          '<text x="' + Math.min(390, tX + 6).toFixed(1) + '" y="' + Math.max(60, tYRn - 6).toFixed(1) + '" font-size="9.5" fill="#DC2626" font-weight="700">RN: ' + (qRnT * 100).toFixed(1) + '%</text>' +
          '<text x="' + Math.min(390, tX + 6).toFixed(1) + '" y="' + Math.min(226, tYRw + 13).toFixed(1) + '" font-size="9.5" fill="#0D9488" font-weight="700">RW: ' + (qRwT * 100).toFixed(1) + '%</text>' +
          // Axes
          '<text x="49" y="235" font-size="9.5" fill="#64748B" text-anchor="end">0%</text>' +
          '<text x="49" y="143" font-size="9.5" fill="#64748B" text-anchor="end">' + (maxQ * 50).toFixed(0) + '%</text>' +
          '<text x="49" y="51" font-size="9.5" fill="#64748B" text-anchor="end">' + (maxQ * 100).toFixed(0) + '%</text>' +
          '<text x="56" y="247" font-size="9.5" fill="#64748B" text-anchor="middle">0Y</text>' +
          '<text x="252" y="247" font-size="9.5" fill="#64748B" text-anchor="middle">5Y</text>' +
          '<text x="448" y="247" font-size="9.5" fill="#64748B" text-anchor="middle">10Y</text>' +
          // Legend
          '<rect x="56" y="256" width="12" height="4" fill="#DC2626"/>' +
          '<text x="72" y="262" font-size="9.5" fill="#475569">风险中性累计 PD (利差隐含)</text>' +
          '<rect x="218" y="256" width="12" height="4" fill="#0D9488"/>' +
          '<text x="234" y="262" font-size="9.5" fill="#475569">真实世界累计 PD (历史)</text>' +
          '<line x1="364" y1="258" x2="378" y2="258" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="3,2"/>' +
          '<text x="383" y="262" font-size="9.5" fill="#475569">RN 存活率 S(t)</text>' +
          '<text x="252" y="276" font-size="9.5" fill="#64748B" text-anchor="middle">绝对利差强度溢价 (RN - RW): ' + (diffPct >= 0 ? "+" : "") + diffPct.toFixed(2) + '% / 年</text>';

        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // ==================== R28: CreditMetrics 评级迁移与 Credit VaR / ES 计算器 ====================
  window.FRM_SIMULATORS[28] = {
    title: "CreditMetrics 评级迁移与 Credit VaR / ES 计算器",
    subtitle: "基于原书 3 年期 BBB 零息债框架 (Fig 28.3)，调节降级概率、违约概率与回收价，实时重算损失分布",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s28_rf", "无风险利率 (%)", 1.0, 6.0, 0.25, 2.5, function (v) { return v.toFixed(2) + "%"; }) +
        sliderHtml("s28_pbb", "1个月内降至 BB 概率 (%)", 0.5, 6.0, 0.1, 1.3, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s28_pd", "1个月内违约概率 (%)", 0.1, 2.0, 0.1, 0.1, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s28_rec", "违约后债券回收价格 ($)", 100, 600, 50, 300, function (v) { return "$" + v; }) +
        '<div class="sim-readouts" id="s28_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s28_svg"></svg></div>' +
        "</div>";

      var ids = ["s28_rf", "s28_pbb", "s28_pd", "s28_rec"];
      function upd() {
        var rf = +el.querySelector("#s28_rf").value / 100;
        var pBb = +el.querySelector("#s28_pbb").value / 100;
        var pDef = +el.querySelector("#s28_pd").value / 100;
        var rec = +el.querySelector("#s28_rec").value;

        el.querySelector("#s28_rf_v").textContent = (rf * 100).toFixed(2) + "%";
        el.querySelector("#s28_pbb_v").textContent = (pBb * 100).toFixed(1) + "%";
        el.querySelector("#s28_pd_v").textContent = (pDef * 100).toFixed(1) + "%";
        el.querySelector("#s28_rec_v").textContent = "$" + rec;

        var face = 1000;
        var s0 = 0.015; // 150 bps
        var p0 = face / Math.pow(1 + rf + s0, 3);
        var rem = 2 + 11 / 12; // 2.917Y

        var pA = 0.01;
        var pBbb = Math.max(0.5, 1 - pA - pBb - pDef);

        // 10 scenarios (worst to best)
        var scens = [
          { lbl: "违约", p: pDef, val: rec, col: "#DC2626" },
          { lbl: "BB-400", p: pBb / 3, val: face / Math.pow(1 + rf + 0.040, rem), col: "#EA580C" },
          { lbl: "BB-350", p: pBb / 3, val: face / Math.pow(1 + rf + 0.035, rem), col: "#F97316" },
          { lbl: "BB-300", p: pBb / 3, val: face / Math.pow(1 + rf + 0.030, rem), col: "#FB923C" },
          { lbl: "BBB-180", p: pBbb / 3, val: face / Math.pow(1 + rf + 0.018, rem), col: "#0D9488" },
          { lbl: "BBB-150", p: pBbb / 3, val: face / Math.pow(1 + rf + 0.015, rem), col: "#14B8A6" },
          { lbl: "BBB-120", p: pBbb / 3, val: face / Math.pow(1 + rf + 0.012, rem), col: "#2DD4BF" },
          { lbl: "A-110", p: pA / 3, val: face / Math.pow(1 + rf + 0.011, rem), col: "#4F46E5" },
          { lbl: "A-90", p: pA / 3, val: face / Math.pow(1 + rf + 0.009, rem), col: "#6366F1" },
          { lbl: "A-70", p: pA / 3, val: face / Math.pow(1 + rf + 0.007, rem), col: "#818CF8" }
        ];

        var elLoss = 0;
        scens.forEach(function (s) {
          s.loss = p0 - s.val;
          elLoss += s.p * s.loss;
        });

        function varAt(alpha) {
          var tail = 1 - alpha;
          var cum = 0;
          for (var i = 0; i < scens.length; i++) {
            cum += scens[i].p;
            if (cum >= tail) return scens[i].loss;
          }
          return scens[scens.length - 1].loss;
        }

        function esAt(alpha) {
          var tail = 1 - alpha;
          var remP = tail;
          var sum = 0;
          for (var i = 0; i < scens.length && remP > 1e-9; i++) {
            var take = Math.min(scens[i].p, remP);
            sum += take * scens[i].loss;
            remP -= take;
          }
          return sum / tail;
        }

        var var99 = varAt(0.99);
        var var995 = varAt(0.995);
        var es99 = esAt(0.99);

        el.querySelector("#s28_ro").innerHTML =
          readout("当前债券价格", "\\(\\$" + p0.toFixed(2) + "\\)", "") +
          readout("99% Credit VaR", "\\(\\$" + var99.toFixed(2) + "\\)", var99 > 100 ? "bad" : "") +
          readout("99.5% Credit VaR", "\\(\\$" + var995.toFixed(2) + "\\)", "bad") +
          readout("99% ES (尾部均值)", "\\(\\$" + es99.toFixed(2) + "\\)", "bad");

        // Horizontal bars for top 7 interesting scenarios (exclude best A-90/A-70 crowding? No, show all 10 compactly)
        var maxAbs = Math.max(scens[0].loss, 80);
        var zeroX = 165;
        var scale = 250 / maxAbs;
        var bars = "";
        scens.forEach(function (s, idx) {
          var y = 44 + idx * 21;
          var w = Math.abs(s.loss) * scale;
          var bx = s.loss >= 0 ? zeroX : Math.max(85, zeroX - w);
          var bw = Math.max(1.5, s.loss >= 0 ? w : zeroX - bx);
          bars +=
            '<text x="16" y="' + (y + 11) + '" font-size="9.5" fill="#475569">' + s.lbl + '</text>' +
            '<text x="72" y="' + (y + 11) + '" font-size="8.8" fill="#64748B">' + (s.p * 100).toFixed(2) + '%</text>' +
            '<rect x="' + bx.toFixed(1) + '" y="' + y + '" width="' + bw.toFixed(1) + '" height="14" rx="2" fill="' + s.col + '"/>' +
            '<text x="' + (s.loss >= 0 ? Math.min(430, zeroX + bw + 5) : bx - 4).toFixed(1) + '" y="' + (y + 11) + '" font-size="8.8" fill="#1E293B" text-anchor="' + (s.loss >= 0 ? "start" : "end") + '">' + (s.loss >= 0 ? "+" : "") + s.loss.toFixed(1) + '</text>';
        });

        el.querySelector("#s28_svg").innerHTML =
          '<text x="16" y="24" font-size="12" font-weight="700" fill="#1E293B">10 种评级迁移与利差情景损失分布 ($)</text>' +
          '<text x="16" y="39" font-size="8.8" fill="#94A3B8">情景</text>' +
          '<text x="72" y="39" font-size="8.8" fill="#94A3B8">概率</text>' +
          '<text x="275" y="39" font-size="8.8" fill="#94A3B8" text-anchor="middle">盈利 (-)  |  损失 (+)</text>' +
          '<line x1="' + zeroX + '" y1="42" x2="' + zeroX + '" y2="256" stroke="#64748B" stroke-width="1.2"/>' +
          bars +
          '<text x="240" y="272" font-size="9.5" fill="#475569" text-anchor="middle">期望损失 EL = $' + elLoss.toFixed(2) + '  |  99% VaR = $' + var99.toFixed(2) + '  |  99% ES = $' + es99.toFixed(2) + '</text>';

        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // ==================== R29: Vasicek 单因子模型与相关性对组合损失分布模拟器 ====================
  window.FRM_SIMULATORS[29] = {
    title: "Vasicek 单因子模型与相关性对组合损失分布模拟器",
    subtitle: "调整无条件 PD、资产相关性 rho 与置信水平，观察右尾肥厚效应、WCDR 及 Credit VaR 变化",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s29_pd", "无条件违约概率 PD (%)", 0.5, 10.0, 0.5, 2.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s29_rho", "资产收益率相关性 rho", 0.02, 0.50, 0.02, 0.20, function (v) { return v.toFixed(2); }) +
        sliderHtml("s29_lgd", "违约损失率 LGD (%)", 20, 100, 5, 60, function (v) { return v + "%"; }) +
        sliderHtml("s29_conf", "置信水平 X (%)", 90, 99.9, 0.5, 99, function (v) { return v.toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s29_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s29_svg"></svg></div>' +
        "</div>";

      var ids = ["s29_pd", "s29_rho", "s29_lgd", "s29_conf"];
      function upd() {
        var pd = +el.querySelector("#s29_pd").value / 100;
        var rho = +el.querySelector("#s29_rho").value;
        var lgd = +el.querySelector("#s29_lgd").value / 100;
        var conf = +el.querySelector("#s29_conf").value / 100;

        el.querySelector("#s29_pd_v").textContent = (pd * 100).toFixed(1) + "%";
        el.querySelector("#s29_rho_v").textContent = rho.toFixed(2);
        el.querySelector("#s29_lgd_v").textContent = Math.round(lgd * 100) + "%";
        el.querySelector("#s29_conf_v").textContent = (conf * 100).toFixed(1) + "%";

        var invPd = normInv(pd);
        var invConf = normInv(conf);
        var wcdr = normCdf((invPd + Math.sqrt(rho) * invConf) / Math.sqrt(1 - rho));
        var elPct = pd * lgd * 100;
        var wclPct = wcdr * lgd * 100;
        var cvarPct = wclPct - elPct;
        var beta = Math.sqrt(rho);

        el.querySelector("#s29_ro").innerHTML =
          readout("单因子资产 beta", "\\(" + beta.toFixed(3) + "\\)", "") +
          readout("最坏违约率 WCDR", "\\(" + (wcdr * 100).toFixed(2) + "\\%\\)", wcdr > pd * 4 ? "bad" : "") +
          readout("预期损失 EL (占比)", "\\(" + elPct.toFixed(2) + "\\%\\)", "") +
          readout("Credit VaR (WCL-EL)", "\\(" + cvarPct.toFixed(2) + "\\%\\)", cvarPct > 5 ? "bad" : "good");

        var maxDr = clamp(Math.max(pd * 5.5, wcdr * 1.25, 0.12), 0.10, 0.45);
        var maxPdf = 0;
        var nPts = 80;
        var valsCur = [], valsLow = [];
        for (var i = 1; i <= nPts; i++) {
          var dr = (i / nPts) * maxDr;
          var pCur = vasicekPdf(dr, pd, rho);
          var pLow = vasicekPdf(dr, pd, 0.05);
          valsCur.push({ x: dr, y: pCur });
          valsLow.push({ x: dr, y: pLow });
          if (i >= 2) {
            maxPdf = Math.max(maxPdf, pCur, pLow);
          }
        }
        maxPdf = Math.min(Math.max(maxPdf, 15), 80);

        function buildPoly(arr) {
          return arr.map(function (pt) {
            var sx = 50 + (pt.x / maxDr) * 400;
            var sy = 232 - clamp(pt.y / maxPdf, 0, 1) * 184;
            return sx.toFixed(1) + "," + sy.toFixed(1);
          }).join(" ");
        }

        var elX = 50 + (pd / maxDr) * 400;
        var wcdrX = 50 + clamp(wcdr / maxDr, 0, 1) * 400;

        el.querySelector("#s29_svg").innerHTML =
          '<text x="50" y="24" font-size="12" font-weight="700" fill="#1E293B">Vasicek 组合违约率密度分布 (固定 PD = ' + (pd * 100).toFixed(1) + '%)</text>' +
          '<rect x="50" y="48" width="400" height="184" fill="#F8FAFC" stroke="#CBD5E1"/>' +
          // Low rho reference
          '<polyline points="' + buildPoly(valsLow) + '" fill="none" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="4,3"/>' +
          // Current rho curve
          '<polyline points="' + buildPoly(valsCur) + '" fill="none" stroke="#0D9488" stroke-width="2.6"/>' +
          // EL vertical line
          '<line x1="' + elX.toFixed(1) + '" y1="48" x2="' + elX.toFixed(1) + '" y2="232" stroke="#4F46E5" stroke-width="1.5" stroke-dasharray="3,3"/>' +
          '<text x="' + Math.min(390, elX + 4).toFixed(1) + '" y="62" font-size="9.5" fill="#4F46E5" font-weight="700">PD=' + (pd * 100).toFixed(1) + '%</text>' +
          // WCDR vertical line
          '<line x1="' + wcdrX.toFixed(1) + '" y1="48" x2="' + wcdrX.toFixed(1) + '" y2="232" stroke="#DC2626" stroke-width="2"/>' +
          '<text x="' + Math.min(375, Math.max(54, wcdrX - 4)).toFixed(1) + '" y="76" font-size="9.5" fill="#DC2626" font-weight="700" text-anchor="' + (wcdrX > 360 ? "end" : "start") + '">WCDR=' + (wcdr * 100).toFixed(1) + '%</text>' +
          // X ticks
          '<text x="50" y="246" font-size="9.5" fill="#64748B" text-anchor="middle">0%</text>' +
          '<text x="250" y="246" font-size="9.5" fill="#64748B" text-anchor="middle">' + (maxDr * 50).toFixed(1) + '%</text>' +
          '<text x="450" y="246" font-size="9.5" fill="#64748B" text-anchor="middle">' + (maxDr * 100).toFixed(1) + '%</text>' +
          // Legend
          '<line x1="60" y1="264" x2="78" y2="264" stroke="#0D9488" stroke-width="2.6"/>' +
          '<text x="83" y="267" font-size="9.5" fill="#475569">当前 rho = ' + rho.toFixed(2) + '</text>' +
          '<line x1="185" y1="264" x2="203" y2="264" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="4,3"/>' +
          '<text x="208" y="267" font-size="9.5" fill="#475569">基准 rho = 0.05 (低相关集中)</text>' +
          '<line x1="356" y1="264" x2="370" y2="264" stroke="#DC2626" stroke-width="2"/>' +
          '<text x="375" y="267" font-size="9.5" fill="#DC2626">WCDR 分位线</text>';

        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // ==================== R30: 单笔 EL/UL 与组合边际风险贡献 (ULC) 模拟器 ====================
  window.FRM_SIMULATORS[30] = {
    title: "单笔 EL/UL 与组合边际风险贡献 (ULC) 模拟器",
    subtitle: "探索单笔违约概率对 EL 与 UL (PD=50% 达峰) 的影响，以及分散相关性对边际风险贡献 ULC 的压缩",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s30_ea", "风险敞口 EA (百万元)", 10, 200, 10, 100, function (v) { return v + "M"; }) +
        sliderHtml("s30_pd", "单笔违约概率 PD (%)", 1, 95, 1, 10, function (v) { return v + "%"; }) +
        sliderHtml("s30_lgd", "违约损失率 LGD (%)", 10, 100, 5, 50, function (v) { return v + "%"; }) +
        sliderHtml("s30_rho", "与组合损失相关系数 rho_i,p", 0.05, 1.0, 0.05, 0.30, function (v) { return v.toFixed(2); }) +
        '<div class="sim-readouts" id="s30_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s30_svg"></svg></div>' +
        "</div>";

      var ids = ["s30_ea", "s30_pd", "s30_lgd", "s30_rho"];
      function upd() {
        var ea = +el.querySelector("#s30_ea").value;
        var pd = +el.querySelector("#s30_pd").value / 100;
        var lgd = +el.querySelector("#s30_lgd").value / 100;
        var rhoIp = +el.querySelector("#s30_rho").value;

        el.querySelector("#s30_ea_v").textContent = ea + "M";
        el.querySelector("#s30_pd_v").textContent = Math.round(pd * 100) + "%";
        el.querySelector("#s30_lgd_v").textContent = Math.round(lgd * 100) + "%";
        el.querySelector("#s30_rho_v").textContent = rhoIp.toFixed(2);

        var singleEl = ea * pd * lgd;
        var singleUl = ea * lgd * Math.sqrt(pd * (1 - pd));
        var ulc = singleUl * rhoIp; // Marginal risk contribution to portfolio UL
        var divBenefit = singleUl > 0 ? (1 - rhoIp) * 100 : 0;

        el.querySelector("#s30_ro").innerHTML =
          readout("单笔预期损失 EL", "\\(" + singleEl.toFixed(2) + "\\text{ M}\\)", "") +
          readout("单笔非预期损失 UL", "\\(" + singleUl.toFixed(2) + "\\text{ M}\\)", "") +
          readout("组合边际贡献 ULC", "\\(" + ulc.toFixed(2) + "\\text{ M}\\)", ulc < singleUl * 0.5 ? "good" : "") +
          readout("分散化风险折减", "\\(" + divBenefit.toFixed(0) + "\\%\\)", "good");

        // Left panel: EL and UL vs PD (0..100%)
        var maxLoss = ea * lgd;
        var elPts = [], ulPts = [];
        for (var i = 0; i <= 50; i++) {
          var p = i / 50;
          var x = 42 + p * 238;
          var yEl = 228 - p * 172;
          var yUl = 228 - Math.sqrt(p * (1 - p)) * 172;
          elPts.push(x.toFixed(1) + "," + yEl.toFixed(1));
          ulPts.push(x.toFixed(1) + "," + yUl.toFixed(1));
        }

        var curX = 42 + pd * 238;
        var curYEl = 228 - pd * 172;
        var curYUl = 228 - Math.sqrt(pd * (1 - pd)) * 172;
        var peakX = 42 + 0.5 * 238;

        // Right panel: Bar comparison of EL, Single UL, ULC
        var barBase = 228;
        var barScale = 160 / Math.max(maxLoss, 1);
        var hEl = singleEl * barScale;
        var hUl = singleUl * barScale;
        var hUlc = ulc * barScale;

        el.querySelector("#s30_svg").innerHTML =
          // Left panel
          '<text x="161" y="24" font-size="11.5" font-weight="700" fill="#1E293B" text-anchor="middle">单笔 EL 与 UL 随 PD 演变</text>' +
          '<rect x="42" y="48" width="238" height="180" fill="#F8FAFC" stroke="#CBD5E1"/>' +
          '<line x1="' + peakX.toFixed(1) + '" y1="48" x2="' + peakX.toFixed(1) + '" y2="228" stroke="#94A3B8" stroke-dasharray="3,3"/>' +
          '<text x="' + peakX.toFixed(1) + '" y="62" font-size="8.5" fill="#64748B" text-anchor="middle">PD=50% UL峰值</text>' +
          '<polyline points="' + elPts.join(" ") + '" fill="none" stroke="#0D9488" stroke-width="2.2"/>' +
          '<polyline points="' + ulPts.join(" ") + '" fill="none" stroke="#4F46E5" stroke-width="2.4"/>' +
          '<circle cx="' + curX.toFixed(1) + '" cy="' + curYEl.toFixed(1) + '" r="4" fill="#0D9488"/>' +
          '<circle cx="' + curX.toFixed(1) + '" cy="' + curYUl.toFixed(1) + '" r="4" fill="#4F46E5"/>' +
          '<text x="36" y="231" font-size="8.8" fill="#64748B" text-anchor="end">0</text>' +
          '<text x="36" y="60" font-size="8.8" fill="#64748B" text-anchor="end">' + maxLoss.toFixed(0) + 'M</text>' +
          '<text x="42" y="242" font-size="8.8" fill="#64748B" text-anchor="middle">0%</text>' +
          '<text x="161" y="242" font-size="8.8" fill="#64748B" text-anchor="middle">50%</text>' +
          '<text x="280" y="242" font-size="8.8" fill="#64748B" text-anchor="middle">100%</text>' +
          // Right panel
          '<text x="380" y="24" font-size="11.5" font-weight="700" fill="#1E293B" text-anchor="middle">当前风险拆解 (M)</text>' +
          '<rect x="302" y="48" width="158" height="180" fill="#F8FAFC" stroke="#CBD5E1"/>' +
          '<rect x="320" y="' + (barBase - hEl).toFixed(1) + '" width="28" height="' + Math.max(2, hEl).toFixed(1) + '" rx="3" fill="#0D9488"/>' +
          '<text x="334" y="' + (barBase - hEl - 5).toFixed(1) + '" font-size="9" font-weight="700" fill="#0D9488" text-anchor="middle">' + singleEl.toFixed(1) + '</text>' +
          '<text x="334" y="242" font-size="9" fill="#475569" text-anchor="middle">EL</text>' +

          '<rect x="367" y="' + (barBase - hUl).toFixed(1) + '" width="28" height="' + Math.max(2, hUl).toFixed(1) + '" rx="3" fill="#4F46E5"/>' +
          '<text x="381" y="' + (barBase - hUl - 5).toFixed(1) + '" font-size="9" font-weight="700" fill="#4F46E5" text-anchor="middle">' + singleUl.toFixed(1) + '</text>' +
          '<text x="381" y="242" font-size="9" fill="#475569" text-anchor="middle">UL</text>' +

          '<rect x="414" y="' + (barBase - hUlc).toFixed(1) + '" width="28" height="' + Math.max(2, hUlc).toFixed(1) + '" rx="3" fill="#D97706"/>' +
          '<text x="428" y="' + (barBase - hUlc - 5).toFixed(1) + '" font-size="9" font-weight="700" fill="#D97706" text-anchor="middle">' + ulc.toFixed(1) + '</text>' +
          '<text x="428" y="242" font-size="9" fill="#475569" text-anchor="middle">ULC</text>' +
          // Legend
          '<rect x="52" y="258" width="11" height="4" fill="#0D9488"/>' +
          '<text x="68" y="264" font-size="9.2" fill="#475569">预期损失 EL = EA*PD*LGD</text>' +
          '<rect x="200" y="258" width="11" height="4" fill="#4F46E5"/>' +
          '<text x="216" y="264" font-size="9.2" fill="#475569">单笔 UL</text>' +
          '<rect x="276" y="258" width="11" height="4" fill="#D97706"/>' +
          '<text x="292" y="264" font-size="9.2" fill="#475569">边际贡献 ULC = UL*rho_i,p</text>';

        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };
})();
