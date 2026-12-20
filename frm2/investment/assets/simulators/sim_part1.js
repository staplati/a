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

  // R85: CAL / SML & SDF 资产定价模拟器
  window.FRM_SIMULATORS[85] = {
    title: "CAPM / SML 与随机贴现因子（SDF）定价模拟器",
    subtitle: "调节无风险利率、市场风险溢价、波动率、资产 Beta 与风险厌恶系数，观察证券市场线（SML）与坏时期收益定价",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s85_rf", "无风险利率 \\(R_F\\)", 0, 8, 0.2, 3.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s85_mrp", "市场风险溢价 \\(\\text{MRP}\\)", 2, 10, 0.5, 6.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s85_sig", "市场年化波动率 \\(\\sigma_M\\)", 8, 30, 1, 16, function (v) { return v + "%"; }) +
        sliderHtml("s85_beta", "目标资产 \\(\\beta_i\\)", -0.6, 2.2, 0.1, 1.2, function (v) { return v.toFixed(1); }) +
        sliderHtml("s85_gam", "风险厌恶系数 \\(\\gamma\\)", 1, 8, 0.5, 3.0, function (v) { return v.toFixed(1); }) +
        sliderHtml("s85_alpha", "观察到超额收益 \\(\\alpha\\)", -4, 4, 0.2, 0.8, function (v) { return (v >= 0 ? "+" : "") + v.toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s85_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s85_svg"></svg></div>' +
        "</div>";

      var ids = ["s85_rf", "s85_mrp", "s85_sig", "s85_beta", "s85_gam", "s85_alpha"];
      function upd() {
        var rf = +el.querySelector("#s85_rf").value;
        var mrp = +el.querySelector("#s85_mrp").value;
        var sig = +el.querySelector("#s85_sig").value;
        var beta = +el.querySelector("#s85_beta").value;
        var gam = +el.querySelector("#s85_gam").value;
        var alpha = +el.querySelector("#s85_alpha").value;

        el.querySelector("#s85_rf_v").textContent = rf.toFixed(1) + "%";
        el.querySelector("#s85_mrp_v").textContent = mrp.toFixed(1) + "%";
        el.querySelector("#s85_sig_v").textContent = sig + "%";
        el.querySelector("#s85_beta_v").textContent = beta.toFixed(1);
        el.querySelector("#s85_gam_v").textContent = gam.toFixed(1);
        el.querySelector("#s85_alpha_v").textContent = (alpha >= 0 ? "+" : "") + alpha.toFixed(1) + "%";

        var erCapm = rf + beta * mrp;
        var erObs = erCapm + alpha;
        var sdfMrp = gam * Math.pow(sig / 100, 2) * 100;
        var wStar = clamp((mrp / 100) / Math.max(0.001, gam * Math.pow(sig / 100, 2)), 0, 2.0);
        var cls = alpha > 0.05 ? "good" : (alpha < -0.05 ? "bad" : "");
        var hedgeTxt = beta < 0 ? "坏时期保险(低溢价)" : (beta < 0.7 ? "防御性资产" : "顺周期高溢价资产");

        el.querySelector("#s85_ro").innerHTML =
          readout("CAPM 理论收益", "\\(" + erCapm.toFixed(2) + "\\%\\)", "") +
          readout("资产观测收益", "\\(" + erObs.toFixed(2) + "\\%\\)", cls) +
          readout("隐含均衡 MRP", "\\(" + sdfMrp.toFixed(2) + "\\%\\)", "") +
          readout("最优风险权重 / 属性", "\\(" + (wStar * 100).toFixed(0) + "\\%\\) | " + hedgeTxt, beta < 0 ? "good" : "");

        var padL = 48, padR = 24, padT = 34, padB = 38;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var bMin = -0.8, bMax = 2.4, rMin = -2, rMax = 26;
        function sx(b) { return padL + ((b - bMin) / (bMax - bMin)) * w; }
        function sy(r) { return padT + h - ((clamp(r, rMin, rMax) - rMin) / (rMax - rMin)) * h; }

        var svg = '<text x="18" y="20" font-size="12" font-weight="700" fill="#1E293B">证券市场线 (SML) 与坏时期定价位置</text>';
        svg += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + h) + '" stroke="#94A3B8"/>';
        svg += '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8"/>';
        svg += '<line x1="' + sx(0) + '" y1="' + padT + '" x2="' + sx(0) + '" y2="' + (padT + h) + '" stroke="#E2E8F0" stroke-dasharray="3,3"/>';

        for (var rTick = 0; rTick <= 25; rTick += 5) {
          var yt = sy(rTick);
          svg += '<line x1="' + padL + '" y1="' + yt.toFixed(1) + '" x2="' + (padL + w) + '" y2="' + yt.toFixed(1) + '" stroke="#F1F5F9"/>';
          svg += '<text x="' + (padL - 6) + '" y="' + (yt + 4).toFixed(1) + '" font-size="9" text-anchor="end" fill="#64748B">' + rTick + '%</text>';
        }
        [-0.5, 0, 0.5, 1.0, 1.5, 2.0].forEach(function (bt) {
          var xt = sx(bt);
          svg += '<text x="' + xt.toFixed(1) + '" y="' + (padT + h + 14) + '" font-size="9" text-anchor="middle" fill="#64748B">' + bt.toFixed(1) + '</text>';
        });
        svg += '<text x="' + (padL + w / 2) + '" y="272" font-size="10" text-anchor="middle" fill="#475569">Beta (对市场/坏时期的敏感度)</text>';

        var x1 = sx(bMin), y1 = sy(rf + bMin * mrp);
        var x2 = sx(bMax), y2 = sy(rf + bMax * mrp);
        svg += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#4F46E5" stroke-width="2.4"/>';

        var xm = sx(1.0), ym = sy(rf + mrp);
        svg += '<circle cx="' + xm.toFixed(1) + '" cy="' + ym.toFixed(1) + '" r="5" fill="#0D9488"/>';
        svg += '<text x="' + (xm + 7).toFixed(1) + '" y="' + (ym - 6).toFixed(1) + '" font-size="9" fill="#0F766E" font-weight="600">Market (1.0)</text>';

        var xi = sx(beta), yiCapm = sy(erCapm), yiObs = sy(erObs);
        svg += '<line x1="' + xi.toFixed(1) + '" y1="' + yiCapm.toFixed(1) + '" x2="' + xi.toFixed(1) + '" y2="' + yiObs.toFixed(1) + '" stroke="' + (alpha >= 0 ? "#16A34A" : "#DC2626") + '" stroke-width="2" stroke-dasharray="3,2"/>';
        svg += '<circle cx="' + xi.toFixed(1) + '" cy="' + yiCapm.toFixed(1) + '" r="4.5" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2"/>';
        svg += '<circle cx="' + xi.toFixed(1) + '" cy="' + yiObs.toFixed(1) + '" r="6" fill="' + (alpha >= 0 ? "#16A34A" : "#DC2626") + '"/>';
        svg += '<text x="' + clamp(xi + 8, padL + 4, padL + w - 90).toFixed(1) + '" y="' + clamp(yiObs - 4, padT + 12, padT + h - 8).toFixed(1) + '" font-size="9" font-weight="700" fill="' + (alpha >= 0 ? "#15803D" : "#B91C1C") + '">i (alpha=' + (alpha >= 0 ? "+" : "") + alpha.toFixed(1) + '%)</text>';

        svg += '<text x="' + (padL + 8) + '" y="' + (padT + 12) + '" font-size="9" fill="#64748B">低/负 Beta = 坏时期对冲保险 -> 预期溢价低</text>';
        el.querySelector("#s85_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R86: Fama-French 四因子收益分解与宏观冲击模拟器
  window.FRM_SIMULATORS[86] = {
    title: "Fama-French 四因子收益分解与宏观冲击模拟器",
    subtitle: "调节市场 (MKT)、规模 (SMB)、价值 (HML) 与动量 (WML) 载荷及因子溢价，拆解组合超额收益来源",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s86_bmkt", "市场载荷 \\(\\beta_{\\text{MKT}}\\)", 0, 1.8, 0.05, 0.9, function (v) { return v.toFixed(2); }) +
        sliderHtml("s86_bsmb", "规模载荷 \\(\\beta_{\\text{SMB}}\\)", -1.0, 1.0, 0.05, -0.3, function (v) { return v.toFixed(2); }) +
        sliderHtml("s86_bhml", "价值载荷 \\(\\beta_{\\text{HML}}\\)", -1.0, 1.0, 0.05, 0.45, function (v) { return v.toFixed(2); }) +
        sliderHtml("s86_bwml", "动量载荷 \\(\\beta_{\\text{WML}}\\)", -1.0, 1.0, 0.05, 0.25, function (v) { return v.toFixed(2); }) +
        sliderHtml("s86_vix", "宏观冲击: VIX 上升 (pt)", 0, 30, 2, 0, function (v) { return "+" + v; }) +
        sliderHtml("s86_alpha", "特质 \\(\\alpha\\) (%)", -4, 4, 0.2, 1.2, function (v) { return (v >= 0 ? "+" : "") + v.toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s86_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s86_svg"></svg></div>' +
        "</div>";

      var ids = ["s86_bmkt", "s86_bsmb", "s86_bhml", "s86_bwml", "s86_vix", "s86_alpha"];
      function upd() {
        var bmkt = +el.querySelector("#s86_bmkt").value;
        var bsmb = +el.querySelector("#s86_bsmb").value;
        var bhml = +el.querySelector("#s86_bhml").value;
        var bwml = +el.querySelector("#s86_bwml").value;
        var vix = +el.querySelector("#s86_vix").value;
        var alpha = +el.querySelector("#s86_alpha").value;

        el.querySelector("#s86_bmkt_v").textContent = bmkt.toFixed(2);
        el.querySelector("#s86_bsmb_v").textContent = bsmb.toFixed(2);
        el.querySelector("#s86_bhml_v").textContent = bhml.toFixed(2);
        el.querySelector("#s86_bwml_v").textContent = bwml.toFixed(2);
        el.querySelector("#s86_vix_v").textContent = "+" + vix;
        el.querySelector("#s86_alpha_v").textContent = (alpha >= 0 ? "+" : "") + alpha.toFixed(1) + "%";

        var shockMkt = 6.0 - 0.39 * vix;
        var shockSmb = 2.0 - 0.08 * vix;
        var shockHml = 3.5 - 0.04 * vix;
        var shockWml = 6.5 - 0.25 * vix;

        var cMkt = bmkt * shockMkt;
        var cSmb = bsmb * shockSmb;
        var cHml = bhml * shockHml;
        var cWml = bwml * shockWml;
        var total = cMkt + cSmb + cHml + cWml + alpha;

        var styleTag = (bhml >= 0.2 ? "偏价值(稳定器)" : (bhml <= -0.2 ? "偏成长" : "风格均衡")) + (bwml > 0.35 && vix > 12 ? " / 动量崩盘警报" : "");
        el.querySelector("#s86_ro").innerHTML =
          readout("组合总超额收益", "\\(" + total.toFixed(2) + "\\%\\)", total >= 0 ? "good" : "bad") +
          readout("市场贡献 (MKT)", "\\(" + cMkt.toFixed(2) + "\\%\\)", cMkt >= 0 ? "" : "bad") +
          readout("风格贡献 (SMB+HML+WML)", "\\(" + (cSmb + cHml + cWml).toFixed(2) + "\\%\\)", "") +
          readout("风格诊断", styleTag, bwml > 0.35 && vix > 12 ? "bad" : "");

        var items = [
          { nm: "MKT", val: cMkt, col: "#4F46E5" },
          { nm: "SMB", val: cSmb, col: "#0D9488" },
          { nm: "HML", val: cHml, col: "#D97706" },
          { nm: "WML", val: cWml, col: "#E11D48" },
          { nm: "Alpha", val: alpha, col: "#16A34A" },
          { nm: "Total", val: total, col: "#1E293B" }
        ];
        var maxAbs = Math.max(8, Math.max.apply(null, items.map(function (it) { return Math.abs(it.val); })) * 1.15);
        var zeroX = 240, barMaxW = 155;

        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">四因子超额收益分解 (含 VIX 宏观压力传导, %)</text>';
        svg += '<line x1="' + zeroX + '" y1="38" x2="' + zeroX + '" y2="248" stroke="#64748B" stroke-width="1.2"/>';
        items.forEach(function (it, idx) {
          var y = 46 + idx * 34;
          var bw = (Math.abs(it.val) / maxAbs) * barMaxW;
          var x = it.val >= 0 ? zeroX : zeroX - bw;
          svg += '<text x="20" y="' + (y + 15) + '" font-size="11" font-weight="' + (idx === 5 ? "700" : "600") + '" fill="#1E293B">' + it.nm + '</text>';
          svg += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + Math.max(2, bw).toFixed(1) + '" height="20" rx="3" fill="' + it.col + '" opacity="' + (idx === 5 ? "0.95" : "0.82") + '"/>';
          var tx = it.val >= 0 ? (x + bw + 6) : (x - 6);
          svg += '<text x="' + tx.toFixed(1) + '" y="' + (y + 14) + '" font-size="10" font-weight="700" text-anchor="' + (it.val >= 0 ? "start" : "end") + '" fill="' + it.col + '">' + (it.val >= 0 ? "+" : "") + it.val.toFixed(2) + '%</text>';
        });
        svg += '<text x="18" y="268" font-size="10" fill="#64748B">注: VIX 骤升对股票 (MKT) 与动量 (WML) 造成明显回撤冲击</text>';
        el.querySelector("#s86_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R87: Grinold 基本定律与基准失配 Alpha 偏差模拟器
  window.FRM_SIMULATORS[87] = {
    title: "Grinold 基本定律与基准失配 Alpha 模拟器",
    subtitle: "调整信息系数 (IC)、年度独立押注广度 (BR)、转移系数 (TC) 与基准失配度，对比理论 IR 与表观 Alpha",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s87_ic", "预测技能 \\(\\text{IC}\\)", 0.01, 0.25, 0.01, 0.08, function (v) { return v.toFixed(2); }) +
        sliderHtml("s87_br", "独立押注广度 \\(\\text{BR}\\)", 4, 400, 4, 64, function (v) { return v + " 次/年"; }) +
        sliderHtml("s87_tc", "约束转移系数 \\(\\text{TC}\\)", 0.2, 1.0, 0.05, 0.75, function (v) { return v.toFixed(2); }) +
        sliderHtml("s87_te", "目标跟踪误差 \\(\\text{TE}\\)", 1, 12, 0.5, 5.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s87_bias", "基准失配风格溢价 (%)", -3, 5, 0.2, 1.6, function (v) { return (v >= 0 ? "+" : "") + v.toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s87_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s87_svg"></svg></div>' +
        "</div>";

      var ids = ["s87_ic", "s87_br", "s87_tc", "s87_te", "s87_bias"];
      function upd() {
        var ic = +el.querySelector("#s87_ic").value;
        var br = +el.querySelector("#s87_br").value;
        var tc = +el.querySelector("#s87_tc").value;
        var te = +el.querySelector("#s87_te").value;
        var bias = +el.querySelector("#s87_bias").value;

        el.querySelector("#s87_ic_v").textContent = ic.toFixed(2);
        el.querySelector("#s87_br_v").textContent = br + " 次/年";
        el.querySelector("#s87_tc_v").textContent = tc.toFixed(2);
        el.querySelector("#s87_te_v").textContent = te.toFixed(1) + "%";
        el.querySelector("#s87_bias_v").textContent = (bias >= 0 ? "+" : "") + bias.toFixed(1) + "%";

        var irBase = ic * Math.sqrt(br);
        var irExt = irBase * tc;
        var trueAlpha = irExt * te;
        var appAlpha = trueAlpha + bias;

        el.querySelector("#s87_ro").innerHTML =
          readout("基础理论 IR", "\\(" + irBase.toFixed(2) + "\\)", "") +
          readout("约束后实际 IR", "\\(" + irExt.toFixed(2) + "\\)", irExt >= 0.5 ? "good" : "") +
          readout("真实主动收益", "\\(" + trueAlpha.toFixed(2) + "\\%\\)", "good") +
          readout("表观 Alpha (含失配)", "\\(" + appAlpha.toFixed(2) + "\\%\\)", Math.abs(bias) > 1.0 ? "bad" : "");

        var padL = 46, padR = 24, padT = 36, padB = 40;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var maxIR = Math.max(1.5, ic * Math.sqrt(400) * 1.15);
        function sx(b) { return padL + (b / 400) * w; }
        function sy(ir) { return padT + h - (ir / maxIR) * h; }

        var svg = '<text x="18" y="20" font-size="12" font-weight="700" fill="#1E293B">IR 随押注广度 BR 的平方根增长曲线 (基础 vs 含 TC)</text>';
        svg += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + h) + '" stroke="#94A3B8"/>';
        svg += '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8"/>';

        var pBase = [], pExt = [];
        for (var b = 0; b <= 400; b += 10) {
          pBase.push(sx(b).toFixed(1) + "," + sy(ic * Math.sqrt(b)).toFixed(1));
          pExt.push(sx(b).toFixed(1) + "," + sy(ic * Math.sqrt(b) * tc).toFixed(1));
        }
        svg += '<polyline fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4,3" points="' + pBase.join(" ") + '"/>';
        svg += '<polyline fill="none" stroke="#4F46E5" stroke-width="2.6" points="' + pExt.join(" ") + '"/>';

        var cx = sx(br), cyB = sy(irBase), cyE = sy(irExt);
        svg += '<line x1="' + cx.toFixed(1) + '" y1="' + (padT + h) + '" x2="' + cx.toFixed(1) + '" y2="' + cyB.toFixed(1) + '" stroke="#CBD5E1" stroke-dasharray="3,2"/>';
        svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cyB.toFixed(1) + '" r="4.5" fill="#64748B"/>';
        svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cyE.toFixed(1) + '" r="5.5" fill="#4F46E5"/>';
        svg += '<text x="' + clamp(cx + 8, padL + 4, padL + w - 95).toFixed(1) + '" y="' + clamp(cyE + 4, padT + 14, padT + h - 8).toFixed(1) + '" font-size="10" font-weight="700" fill="#4F46E5">IR=' + irExt.toFixed(2) + '</text>';

        [0, 100, 200, 300, 400].forEach(function (bt) {
          svg += '<text x="' + sx(bt).toFixed(1) + '" y="' + (padT + h + 14) + '" font-size="9" text-anchor="middle" fill="#64748B">' + bt + '</text>';
        });
        svg += '<text x="' + (padL + w / 2) + '" y="270" font-size="10" text-anchor="middle" fill="#475569">年度独立押注广度 BR (收益增速呈 sqrt(BR) 边际递减)</text>';
        svg += '<rect x="' + (padL + 10) + '" y="' + (padT + 6) + '" width="12" height="3" fill="#94A3B8"/><text x="' + (padL + 26) + '" y="' + (padT + 11) + '" font-size="9" fill="#475569">无约束 (TC=1)</text>';
        svg += '<rect x="' + (padL + 106) + '" y="' + (padT + 6) + '" width="12" height="3" fill="#4F46E5"/><text x="' + (padL + 122) + '" y="' + (padT + 11) + '" font-size="9" fill="#4F46E5">约束后 (TC=' + tc.toFixed(2) + ')</text>';
        el.querySelector("#s87_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R88: 无交易区域与最优主动风险厌恶系数模拟器
  window.FRM_SIMULATORS[88] = {
    title: "无交易区域 (No-Trade Region) 与主动风险厌恶模拟器",
    subtitle: "调节风险厌恶系数、主动风险、边际主动风险贡献、买卖成本与新 Alpha 预测，判断是否触发调仓",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s88_lam", "主动风险厌恶 \\(\\lambda_A\\)", 0.02, 0.20, 0.01, 0.08, function (v) { return v.toFixed(2); }) +
        sliderHtml("s88_te", "组合主动风险 \\(\\sigma_A\\) (%)", 2, 12, 0.5, 5.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s88_mcar", "边际贡献 \\(\\text{MCAR}_i\\)", 0.2, 2.0, 0.1, 1.0, function (v) { return v.toFixed(1); }) +
        sliderHtml("s88_cbuy", "买入交易成本 (%)", 0.1, 2.5, 0.1, 0.6, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s88_csell", "卖出交易成本 (%)", 0.1, 2.5, 0.1, 0.6, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s88_alpha", "资产当前 \\(\\alpha_i\\) (%)", -1.5, 3.5, 0.1, 1.0, function (v) { return v.toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s88_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s88_svg"></svg></div>' +
        "</div>";

      var ids = ["s88_lam", "s88_te", "s88_mcar", "s88_cbuy", "s88_csell", "s88_alpha"];
      function upd() {
        var lam = +el.querySelector("#s88_lam").value;
        var te = +el.querySelector("#s88_te").value;
        var mcar = +el.querySelector("#s88_mcar").value;
        var cbuy = +el.querySelector("#s88_cbuy").value;
        var csell = +el.querySelector("#s88_csell").value;
        var alpha = +el.querySelector("#s88_alpha").value;

        el.querySelector("#s88_lam_v").textContent = lam.toFixed(2);
        el.querySelector("#s88_te_v").textContent = te.toFixed(1) + "%";
        el.querySelector("#s88_mcar_v").textContent = mcar.toFixed(1);
        el.querySelector("#s88_cbuy_v").textContent = cbuy.toFixed(1) + "%";
        el.querySelector("#s88_csell_v").textContent = csell.toFixed(1) + "%";
        el.querySelector("#s88_alpha_v").textContent = alpha.toFixed(1) + "%";

        var center = 2 * lam * te * mcar;
        var lo = center - csell;
        var hi = center + cbuy;
        var optIR = 2 * lam * te;
        var action = alpha > hi ? "触发买入增配" : (alpha < lo ? "触发卖出减配" : "留在无交易区 (不调仓)");
        var cls = alpha > hi ? "good" : (alpha < lo ? "bad" : "");

        el.querySelector("#s88_ro").innerHTML =
          readout("风险惩罚中心", "\\(" + center.toFixed(2) + "\\%\\)", "") +
          readout("无交易区间", "\\([" + lo.toFixed(2) + "\\%,\\," + hi.toFixed(2) + "\\%]\\)", "") +
          readout("匹配最优 IR", "\\(" + optIR.toFixed(2) + "\\)", "") +
          readout("调仓决策", action, cls);

        var padL = 36, padR = 36, axisY = 148;
        var aMin = -2.5, aMax = 4.5;
        function sx(v) { return padL + ((clamp(v, aMin, aMax) - aMin) / (aMax - aMin)) * (480 - padL - padR); }

        var svg = '<text x="18" y="24" font-size="12" font-weight="700" fill="#1E293B">资产 Alpha 无交易区域 (No-Trade Region) 示意图 (%)</text>';
        svg += '<rect x="' + sx(aMin).toFixed(1) + '" y="102" width="' + (sx(lo) - sx(aMin)).toFixed(1) + '" height="46" fill="#FEE2E2" opacity="0.85"/>';
        svg += '<rect x="' + sx(lo).toFixed(1) + '" y="102" width="' + Math.max(4, sx(hi) - sx(lo)).toFixed(1) + '" height="46" fill="#E0E7FF" stroke="#4F46E5" stroke-width="1.6"/>';
        svg += '<rect x="' + sx(hi).toFixed(1) + '" y="102" width="' + Math.max(0, sx(aMax) - sx(hi)).toFixed(1) + '" height="46" fill="#DCFCE7" opacity="0.85"/>';

        svg += '<text x="' + ((sx(aMin) + sx(lo)) / 2).toFixed(1) + '" y="94" font-size="10" text-anchor="middle" fill="#B91C1C" font-weight="700">卖出减配区</text>';
        svg += '<text x="' + ((sx(lo) + sx(hi)) / 2).toFixed(1) + '" y="94" font-size="10" text-anchor="middle" fill="#3730A3" font-weight="700">无交易区域</text>';
        svg += '<text x="' + ((sx(hi) + sx(aMax)) / 2).toFixed(1) + '" y="94" font-size="10" text-anchor="middle" fill="#15803D" font-weight="700">买入增配区</text>';

        svg += '<line x1="' + sx(center).toFixed(1) + '" y1="102" x2="' + sx(center).toFixed(1) + '" y2="162" stroke="#4F46E5" stroke-dasharray="3,2" stroke-width="1.5"/>';
        svg += '<text x="' + sx(center).toFixed(1) + '" y="176" font-size="9" text-anchor="middle" fill="#4F46E5">2*lam*TE*MCAR=' + center.toFixed(2) + '%</text>';

        svg += '<line x1="' + padL + '" y1="' + axisY + '" x2="' + (480 - padR) + '" y2="' + axisY + '" stroke="#475569" stroke-width="1.5"/>';
        for (var t = -2; t <= 4; t += 1) {
          svg += '<line x1="' + sx(t).toFixed(1) + '" y1="' + axisY + '" x2="' + sx(t).toFixed(1) + '" y2="' + (axisY + 5) + '" stroke="#475569"/>';
          svg += '<text x="' + sx(t).toFixed(1) + '" y="' + (axisY + 18) + '" font-size="9" text-anchor="middle" fill="#64748B">' + t + '%</text>';
        }

        var ax = sx(alpha);
        var acol = alpha > hi ? "#16A34A" : (alpha < lo ? "#DC2626" : "#4F46E5");
        svg += '<circle cx="' + ax.toFixed(1) + '" cy="125" r="8" fill="' + acol + '" stroke="#FFFFFF" stroke-width="2"/>';
        svg += '<text x="' + ax.toFixed(1) + '" y="218" font-size="11" text-anchor="middle" font-weight="700" fill="' + acol + '">当前 alpha = ' + alpha.toFixed(1) + '% -> ' + action + '</text>';
        svg += '<text x="18" y="256" font-size="10" fill="#64748B">区间宽度 = 买成本 + 卖成本 = ' + (cbuy + csell).toFixed(2) + '% ; 风险厌恶与边际风险越大，中心越右移</text>';
        el.querySelector("#s88_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };
})();
