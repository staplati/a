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

  // 标准正态 CDF 近似 (Abramowitz & Stegun)
  function normCdf(x) {
    var t = 1 / (1 + 0.2316419 * Math.abs(x));
    var d = 0.3989422804 * Math.exp(-x * x / 2);
    var p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x > 0 ? 1 - p : p;
  }

  // 标准正态逆 CDF 近似 (Beasley-Springer-Moro 简化)
  function normInv(p) {
    p = clamp(p, 1e-6, 1 - 1e-6);
    var a1 = -3.969683028665376e1, a2 = 2.209460984245205e2, a3 = -2.759285104469687e2;
    var a4 = 1.383577518672690e2, a5 = -3.066479806614716e1, a6 = 2.506628277459239e0;
    var b1 = -5.447609879822406e1, b2 = 1.615858368580409e2, b3 = -1.556989798598866e2;
    var b4 = 6.680131188771972e1, b5 = -1.328068155288572e1;
    var c1 = -7.784894002430293e-3, c2 = -3.223964580411365e-1, c3 = -2.400758277161838e0;
    var c4 = -2.549732539343734e0, c5 = 4.374664141464968e0, c6 = 2.938163982698783e0;
    var d1 = 7.784695709041462e-3, d2 = 3.224671290700398e-1, d3 = 2.445134137142996e0, d4 = 3.754408661907416e0;
    var pLow = 0.02425, pHigh = 1 - pLow, q, r;
    if (p < pLow) {
      q = Math.sqrt(-2 * Math.log(p));
      return (((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) / ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
    }
    if (p <= pHigh) {
      q = p - 0.5; r = q * q;
      return (((((a1 * r + a2) * r + a3) * r + a4) * r + a5) * r + a6) * q / (((((b1 * r + b2) * r + b3) * r + b4) * r + b5) * r + 1);
    }
    q = Math.sqrt(-2 * Math.log(1 - p));
    return -(((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) / ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
  }

  // Vasicek 单因子模型某分层预期损失占比 [A, D]
  function trancheEL(pd, rho, lgd, a, d) {
    if (pd <= 0.0001) return 0;
    if (pd >= 0.9999) return lgd;
    var sqrtR = Math.sqrt(clamp(rho, 0.001, 0.995));
    var sqrt1R = Math.sqrt(1 - clamp(rho, 0.001, 0.995));
    var invPd = normInv(pd);
    var steps = 120;
    var mMin = -4.2, mMax = 4.2, dm = (mMax - mMin) / steps;
    var sum = 0;
    var width = Math.max(1e-6, d - a);
    for (var i = 0; i <= steps; i++) {
      var m = mMin + i * dm;
      var w = (i === 0 || i === steps ? 0.5 : 1) * dm;
      var phi = Math.exp(-0.5 * m * m) / Math.sqrt(2 * Math.PI);
      var condPd = normCdf((invPd - sqrtR * m) / sqrt1R);
      var loss = lgd * condPd;
      var tLoss = clamp((loss - a) / width, 0, 1);
      sum += tLoss * phi * w;
    }
    return sum;
  }

  // Vasicek 单因子模型某分层 99% 信用 VaR (相对于本金损失比例)
  function trancheVaR(pd, rho, lgd, a, d, conf) {
    var sqrtR = Math.sqrt(clamp(rho, 0.001, 0.995));
    var sqrt1R = Math.sqrt(1 - clamp(rho, 0.001, 0.995));
    var z = normInv(1 - conf); // 最坏经济因子下分位
    var condPd = normCdf((normInv(pd) - sqrtR * z) / sqrt1R);
    var loss = lgd * condPd;
    var width = Math.max(1e-6, d - a);
    return clamp((loss - a) / width, 0, 1);
  }

  // ==================== R37: 多类衍生品 PFE 与 EPE/EffEPE 模拟器 ====================
  window.FRM_SIMULATORS[37] = {
    title: "多类衍生品 PFE 与 EPE / Effective EPE 敞口曲线模拟器",
    subtitle: "切换 IRS / CCS / FX Forward / Option，调节波动率、置信度与净额相关性，实时对比 PFE、EE、EPE 与 EffEPE",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        '<div class="slider-row">' +
        '<div class="slider-head"><span class="slider-label">衍生品类型</span></div>' +
        '<select id="s37_type" style="width:100%;padding:7px 10px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#1E293B;font-size:13px;font-weight:600;">' +
        '<option value="irs">利率互换 (IRS - 单峰驼峰状)</option>' +
        '<option value="ccs">跨币种互换 (CCS - IR+FX 单调上升)</option>' +
        '<option value="fx">外汇远期 (FX Forward - 期末单次结算)</option>' +
        '<option value="opt">期权多头 (Long Option - 行权前上升)</option>' +
        '</select></div>' +
        sliderHtml("s37_vol", "标的年化波动率缩放 (%)", 40, 200, 10, 100, function (v) { return v + "%"; }) +
        sliderHtml("s37_T", "合约期限 T (年)", 1, 10, 1, 5, function (v) { return v + " 年"; }) +
        sliderHtml("s37_conf", "PFE 置信水平", 90, 99, 1, 99, function (v) { return v + "%"; }) +
        sliderHtml("s37_n", "净额组合同类笔数 n", 1, 8, 1, 2, function (v) { return v + " 笔"; }) +
        sliderHtml("s37_rho", "交易间平均相关系数 rho", -0.3, 1.0, 0.1, 0.2, function (v) { return (+v).toFixed(1); }) +
        '<div class="sim-readouts" id="s37_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 490 290" class="sim-svg" id="s37_svg"></svg></div>' +
        "</div>";

      var ids = ["s37_type", "s37_vol", "s37_T", "s37_conf", "s37_n", "s37_rho"];
      function upd() {
        var typ = el.querySelector("#s37_type").value;
        var volScale = +el.querySelector("#s37_vol").value / 100;
        var T = +el.querySelector("#s37_T").value;
        var conf = +el.querySelector("#s37_conf").value;
        var n = +el.querySelector("#s37_n").value;
        var rhoRaw = +el.querySelector("#s37_rho").value;

        var minRho = n > 1 ? -1 / (n - 1) : 1;
        var rho = n > 1 ? Math.max(rhoRaw, minRho + 0.001) : 1;
        var nf = n > 1 ? Math.sqrt(n + n * (n - 1) * rho) / n : 1;
        var z = normInv(conf / 100);
        var eeMult = 0.3989; // E[max(Z,0)] = 1/sqrt(2*pi)

        el.querySelector("#s37_vol_v").textContent = Math.round(volScale * 100) + "%";
        el.querySelector("#s37_T_v").textContent = T + " 年";
        el.querySelector("#s37_conf_v").textContent = conf + "%";
        el.querySelector("#s37_n_v").textContent = n + " 笔";
        el.querySelector("#s37_rho_v").textContent = rho.toFixed(2) + (rhoRaw < minRho ? " (已截断)" : "");

        var pts = 40;
        var pfeArr = [], eeArr = [], effEeArr = [];
        var maxY = 1, sumEE = 0, sumEffEE = 0, prevEff = 0, peakPFE = 0;

        for (var i = 0; i <= pts; i++) {
          var t = (i / pts) * T;
          var tau = i / pts; // 归一化时间 0..1
          var sigma = 0;
          if (typ === "irs") {
            // 扩散 sqrt(t) * 剩余现金流 (1 - tau)
            sigma = 3.2 * volScale * Math.sqrt(t) * (1 - tau) * 1.9;
          } else if (typ === "ccs") {
            // 利率驼峰 + 期末本金 FX 扩散
            var irPart = 1.6 * volScale * Math.sqrt(t) * (1 - tau);
            var fxPart = 7.2 * volScale * Math.sqrt(t);
            sigma = Math.sqrt(irPart * irPart + fxPart * fxPart);
          } else if (typ === "fx") {
            sigma = 8.0 * volScale * Math.sqrt(t);
          } else {
            // 期权多头：带正均值偏移的上升形态
            sigma = 6.2 * volScale * Math.sqrt(t);
          }
          var pfe = sigma * z * nf;
          var ee = (typ === "opt" ? sigma * 0.62 : sigma * eeMult) * nf;
          if (typ === "opt") pfe = sigma * (z * 0.9 + 0.35) * nf;
          var effEe = Math.max(prevEff, ee);
          prevEff = effEe;

          pfeArr.push({ t: t, v: pfe });
          eeArr.push({ t: t, v: ee });
          effEeArr.push({ t: t, v: effEe });
          if (pfe > peakPFE) peakPFE = pfe;
          if (pfe > maxY) maxY = pfe;
          if (i > 0) { sumEE += ee; sumEffEE += effEe; }
        }
        var epe = sumEE / pts;
        var effEpe = sumEffEE / pts;

        el.querySelector("#s37_ro").innerHTML =
          readout("净额因子 NF", "\\(" + (nf * 100).toFixed(1) + "\\%\\)", nf < 0.7 ? "good" : "") +
          readout("最大 PFE (" + conf + "%)", "\\(" + peakPFE.toFixed(2) + "\\%\\)", "bad") +
          readout("EPE (均值)", "\\(" + epe.toFixed(2) + "\\%\\)", "") +
          readout("Effective EPE", "\\(" + effEpe.toFixed(2) + "\\%\\)", effEpe > epe * 1.15 ? "bad" : "");

        var padL = 52, padR = 20, padT = 36, padB = 46;
        var W = 490 - padL - padR, H = 290 - padT - padB;
        var yCap = Math.max(maxY * 1.15, 2);

        function tx(t) { return (padL + (t / T) * W).toFixed(1); }
        function ty(v) { return (padT + H - (v / yCap) * H).toFixed(1); }
        function poly(arr) { return arr.map(function (p) { return tx(p.t) + "," + ty(p.v); }).join(" "); }

        var grid = "";
        for (var g = 0; g <= 4; g++) {
          var gv = (yCap * g) / 4;
          var gy = ty(gv);
          grid += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (padL + W) + '" y2="' + gy + '" stroke="#E2E8F0" stroke-width="1"/>' +
            '<text x="' + (padL - 8) + '" y="' + (+gy + 3.5) + '" font-size="10" fill="#64748B" text-anchor="end">' + gv.toFixed(1) + '%</text>';
        }

        var xTicks = "";
        var xStep = Math.max(1, Math.round(T / 5));
        for (var xt = 0; xt <= T; xt += xStep) {
          xTicks += '<text x="' + tx(xt) + '" y="' + (padT + H + 16) + '" font-size="10" fill="#64748B" text-anchor="middle">' + xt + '年</text>';
        }

        el.querySelector("#s37_svg").innerHTML =
          '<text x="20" y="22" font-size="12" font-weight="700" fill="#1E293B">净额后敞口曲线 (占名义本金 %)</text>' +
          grid +
          '<line x1="' + padL + '" y1="' + (padT + H) + '" x2="' + (padL + W) + '" y2="' + (padT + H) + '" stroke="#94A3B8" stroke-width="1.2"/>' +
          xTicks +
          '<polyline fill="none" stroke="#DC2626" stroke-width="2.4" points="' + poly(pfeArr) + '"/>' +
          '<polyline fill="none" stroke="#D97706" stroke-width="2" stroke-dasharray="5,3" points="' + poly(effEeArr) + '"/>' +
          '<polyline fill="none" stroke="#2563EB" stroke-width="2.2" points="' + poly(eeArr) + '"/>' +
          '<line x1="' + padL + '" y1="' + ty(epe) + '" x2="' + (padL + W) + '" y2="' + ty(epe) + '" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="3,3"/>' +
          '<text x="' + (padL + W - 4) + '" y="' + (+ty(epe) - 5) + '" font-size="10" fill="#0D9488" font-weight="700" text-anchor="end">EPE = ' + epe.toFixed(2) + '%</text>' +
          // Legend
          '<line x1="60" y1="274" x2="80" y2="274" stroke="#DC2626" stroke-width="2.4"/><text x="85" y="278" font-size="10.5" fill="#334155">PFE (' + conf + '%)</text>' +
          '<line x1="168" y1="274" x2="188" y2="274" stroke="#2563EB" stroke-width="2.2"/><text x="193" y="278" font-size="10.5" fill="#334155">EE (均值)</text>' +
          '<line x1="268" y1="274" x2="288" y2="274" stroke="#D97706" stroke-width="2" stroke-dasharray="5,3"/><text x="293" y="278" font-size="10.5" fill="#334155">Effective EE</text>' +
          '<line x1="382" y1="274" x2="402" y2="274" stroke="#0D9488" stroke-width="1.6" stroke-dasharray="3,3"/><text x="407" y="278" font-size="10.5" fill="#334155">EPE 均线</text>';
        applyMath(el);
      }
      ids.forEach(function (id) {
        var node = el.querySelector("#" + id);
        node.oninput = upd;
        node.onchange = upd;
      });
      upd();
    }
  };

  // ==================== R38: CVA / DVA / BCVA 与错向风险 (WWR) 模拟器 ====================
  window.FRM_SIMULATORS[38] = {
    title: "CVA / DVA / BCVA 持续利差与错向风险 (WWR) 冲击模拟器",
    subtitle: "调节 EPE/ENE、双方信用利差、WWR 相关强度及 MPoR 天数，实时计算双边估值调整并观察条件敞口变化",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s38_epe", "预期正敞口 EPE (%)", 1, 15, 0.5, 6, function (v) { return (+v).toFixed(1) + "%"; }) +
        sliderHtml("s38_ene", "预期负敞口 |ENE| (%)", 0, 15, 0.5, 3, function (v) { return (+v).toFixed(1) + "%"; }) +
        sliderHtml("s38_sc", "对手信用利差 s_C (bps)", 50, 800, 25, 300, function (v) { return v + " bps"; }) +
        sliderHtml("s38_si", "本机构信用利差 s_I (bps)", 20, 600, 20, 200, function (v) { return v + " bps"; }) +
        sliderHtml("s38_wwr", "错向/顺向联动 (负=RWR, 正=WWR)", -0.8, 0.8, 0.1, 0.3, function (v) { return (+v).toFixed(1); }) +
        sliderHtml("s38_mpor", "追保风险期 MPoR (天, 0=无抵押)", 0, 40, 5, 10, function (v) { return v === 0 ? "无抵押" : v + " 天"; }) +
        '<div class="sim-readouts" id="s38_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 490 285" class="sim-svg" id="s38_svg"></svg></div>' +
        "</div>";

      var ids = ["s38_epe", "s38_ene", "s38_sc", "s38_si", "s38_wwr", "s38_mpor"];
      function upd() {
        var epe = +el.querySelector("#s38_epe").value;
        var ene = +el.querySelector("#s38_ene").value;
        var sc = +el.querySelector("#s38_sc").value;
        var si = +el.querySelector("#s38_si").value;
        var wwr = +el.querySelector("#s38_wwr").value;
        var mpor = +el.querySelector("#s38_mpor").value;

        el.querySelector("#s38_epe_v").textContent = epe.toFixed(1) + "%";
        el.querySelector("#s38_ene_v").textContent = ene.toFixed(1) + "%";
        el.querySelector("#s38_sc_v").textContent = sc + " bps";
        el.querySelector("#s38_si_v").textContent = si + " bps";
        el.querySelector("#s38_wwr_v").textContent = wwr.toFixed(1) + (wwr > 0 ? " (WWR)" : wwr < 0 ? " (RWR)" : " (独立)");
        el.querySelector("#s38_mpor_v").textContent = mpor === 0 ? "无抵押" : mpor + " 天";

        // 40 天 MPoR 约等于无抵押 CVA 的一半 -> 平方根缩放
        var colFactor = mpor === 0 ? 1.0 : Math.min(1.0, 0.5 * Math.sqrt(mpor / 40));
        // 独立假设下持续利差 (bps)
        var cvaBase = -(epe / 100) * sc * colFactor;
        var dvaBase = (ene / 100) * si * colFactor;
        // WWR 联动调整：WWR 放大 CVA 损失并压低 DVA 收益
        var wwrMult = Math.max(0.35, 1 + 0.85 * wwr);
        var dvaMult = Math.max(0.4, 1 - 0.35 * wwr);
        var cvaAdj = cvaBase * wwrMult;
        var dvaAdj = dvaBase * dvaMult;
        var bcvaAdj = cvaAdj + dvaAdj;

        el.querySelector("#s38_ro").innerHTML =
          readout("抵押缩减因子", "\\(" + (colFactor * 100).toFixed(1) + "\\%\\)", "") +
          readout("单边 CVA (含 WWR)", "\\(" + cvaAdj.toFixed(2) + "\\text{ bps}\\)", "bad") +
          readout("单边 DVA (收益)", "\\(+" + dvaAdj.toFixed(2) + "\\text{ bps}\\)", "good") +
          readout("双边 BCVA 净利差", "\\(" + (bcvaAdj >= 0 ? "+" : "") + bcvaAdj.toFixed(2) + "\\text{ bps}\\)", bcvaAdj >= 0 ? "good" : "bad");

        // 绘制条形图对比 (基准 CVA/DVA/BCVA vs 含 WWR)
        var maxAbs = Math.max(Math.abs(cvaBase), Math.abs(cvaAdj), Math.abs(dvaBase), Math.abs(dvaAdj), Math.abs(bcvaAdj), 8) * 1.25;
        var zeroX = 285;
        var scale = 165 / maxAbs;

        function bar(y, label, val, color) {
          var w = Math.abs(val) * scale;
          var x = val < 0 ? zeroX - w : zeroX;
          var tx = val < 0 ? x - 6 : x + w + 6;
          var anchor = val < 0 ? "end" : "start";
          return (
            '<text x="16" y="' + (y + 16) + '" font-size="11" fill="#334155" font-weight="600">' + label + '</text>' +
            '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + Math.max(2, w).toFixed(1) + '" height="22" rx="4" fill="' + color + '"/>' +
            '<text x="' + tx.toFixed(1) + '" y="' + (y + 15) + '" font-size="10.5" fill="' + color + '" font-weight="700" text-anchor="' + anchor + '">' + (val >= 0 ? "+" : "") + val.toFixed(1) + ' bps</text>'
          );
        }

        el.querySelector("#s38_svg").innerHTML =
          '<text x="16" y="24" font-size="12" font-weight="700" fill="#1E293B">CVA / DVA / BCVA 持续利差分解 (负=成本, 正=收益)</text>' +
          '<line x1="' + zeroX + '" y1="42" x2="' + zeroX + '" y2="232" stroke="#475569" stroke-width="1.5"/>' +
          '<text x="' + zeroX + '" y="248" font-size="10" fill="#64748B" text-anchor="middle">0 bps</text>' +
          '<text x="' + (zeroX - 95) + '" y="248" font-size="10" fill="#DC2626" text-anchor="middle">信用风险成本</text>' +
          '<text x="' + (zeroX + 95) + '" y="248" font-size="10" fill="#16A34A" text-anchor="middle">违约期权收益</text>' +
          bar(54, "基准 CVA (独立)", cvaBase, "#94A3B8") +
          bar(90, "调整 CVA (含联动)", cvaAdj, "#DC2626") +
          bar(134, "基准 DVA (独立)", dvaBase, "#64748B") +
          bar(170, "调整 DVA (含联动)", dvaAdj, "#16A34A") +
          bar(206, "双边净 BCVA", bcvaAdj, bcvaAdj >= 0 ? "#0D9488" : "#4F46E5") +
          '<text x="16" y="272" font-size="10" fill="#64748B">注: MPoR=40天约为无抵押CVA的50%; 联动系数>0代表WWR(敞口与违约概率正相关)。</text>';
        applyMath(el);
      }
      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // ==================== R39: 交易对手敞口压力测试与反向压力测试模拟器 ====================
  window.FRM_SIMULATORS[39] = {
    title: "CCR 压力测试 (EL / sCVA) 与反向压力测试模拟器",
    subtitle: "施加市场冲击、利差走阔与 WWR 联动，对比基准与压力下的 EL、sCVA 以及资本限额击穿距离",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s39_epe0", "基准衍生品 EPE (百万美元)", 10, 150, 5, 50, function (v) { return v + "M"; }) +
        sliderHtml("s39_mkt", "市场冲击对 EPE 放大 (%)", 0, 150, 10, 40, function (v) { return "+" + v + "%"; }) +
        sliderHtml("s39_pd0", "基准对手违约概率 PD (%)", 0.5, 10, 0.5, 2.0, function (v) { return (+v).toFixed(1) + "%"; }) +
        sliderHtml("s39_pds", "信用压力 PD 放大倍数", 1.0, 5.0, 0.25, 2.5, function (v) { return (+v).toFixed(2) + "x"; }) +
        sliderHtml("s39_alpha", "监管乘数 alpha", 1.2, 2.0, 0.1, 1.4, function (v) { return (+v).toFixed(1); }) +
        sliderHtml("s39_limit", "压力损失容忍限额 (百万美元)", 2, 40, 1, 15, function (v) { return v + "M"; }) +
        '<div class="sim-readouts" id="s39_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 490 285" class="sim-svg" id="s39_svg"></svg></div>' +
        "</div>";

      var ids = ["s39_epe0", "s39_mkt", "s39_pd0", "s39_pds", "s39_alpha", "s39_limit"];
      function upd() {
        var epe0 = +el.querySelector("#s39_epe0").value;
        var mkt = +el.querySelector("#s39_mkt").value / 100;
        var pd0 = +el.querySelector("#s39_pd0").value / 100;
        var pds = +el.querySelector("#s39_pds").value;
        var alpha = +el.querySelector("#s39_alpha").value;
        var limit = +el.querySelector("#s39_limit").value;
        var lgd = 0.6;

        el.querySelector("#s39_epe0_v").textContent = epe0 + "M";
        el.querySelector("#s39_mkt_v").textContent = "+" + Math.round(mkt * 100) + "%";
        el.querySelector("#s39_pd0_v").textContent = (pd0 * 100).toFixed(1) + "%";
        el.querySelector("#s39_pds_v").textContent = pds.toFixed(2) + "x";
        el.querySelector("#s39_alpha_v").textContent = alpha.toFixed(1);
        el.querySelector("#s39_limit_v").textContent = limit + "M";

        var elBase = pd0 * alpha * epe0 * lgd;
        var pdStress = Math.min(0.95, pd0 * pds);
        var epeStress = epe0 * (1 + mkt);
        var elStress = pdStress * alpha * epeStress * lgd;
        var stressLoss = elStress - elBase;

        // 反向压力测试：给定当前 EPE 冲击，触发限额 (stressLoss = limit) 所需 PD_S
        var reqPdStress = (limit + elBase) / Math.max(0.01, alpha * epeStress * lgd);
        var reqPdMult = reqPdStress / pd0;

        el.querySelector("#s39_ro").innerHTML =
          readout("基准衍生品 EL", "\\(" + elBase.toFixed(2) + "\\text{ M}\\)", "") +
          readout("压力衍生品 EL_S", "\\(" + elStress.toFixed(2) + "\\text{ M}\\)", elStress > limit ? "bad" : "") +
          readout("压力损失 (EL_S - EL)", "\\(" + stressLoss.toFixed(2) + "\\text{ M}\\)", stressLoss > limit ? "bad" : "good") +
          readout("反向压力 PD 倍数", reqPdStress <= 1 ? "\\(" + reqPdMult.toFixed(2) + "\\text{x}\\)" : "> 100% PD", reqPdMult < pds ? "bad" : "good");

        // 绘图: 不同市场冲击下压力损失曲线 vs 容忍红线
        var padL = 52, padR = 24, padT = 38, padB = 46;
        var W = 490 - padL - padR, H = 285 - padT - padB;
        var maxLoss = Math.max(limit * 1.35, stressLoss * 1.25, 10);

        function tx(m) { return (padL + (m / 1.5) * W).toFixed(1); }
        function ty(v) { return (padT + H - (clamp(v, 0, maxLoss) / maxLoss) * H).toFixed(1); }

        var pts1 = [], pts2 = [];
        for (var i = 0; i <= 30; i++) {
          var mv = (i / 30) * 1.5;
          var epeM = epe0 * (1 + mv);
          var sl = pdStress * alpha * epeM * lgd - elBase;
          var slNoCredit = pd0 * alpha * epeM * lgd - elBase;
          pts1.push(tx(mv) + "," + ty(sl));
          pts2.push(tx(mv) + "," + ty(slNoCredit));
        }

        var grid = "";
        for (var g = 0; g <= 4; g++) {
          var gv = (maxLoss * g) / 4;
          var gy = ty(gv);
          grid += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (padL + W) + '" y2="' + gy + '" stroke="#E2E8F0" stroke-width="1"/>' +
            '<text x="' + (padL - 8) + '" y="' + (+gy + 3.5) + '" font-size="10" fill="#64748B" text-anchor="end">' + gv.toFixed(1) + 'M</text>';
        }
        var curX = tx(mkt), curY = ty(stressLoss), limY = ty(limit);

        el.querySelector("#s39_svg").innerHTML =
          '<text x="20" y="22" font-size="12" font-weight="700" fill="#1E293B">联合市场-信用压力损失曲线 vs 容忍红线</text>' +
          grid +
          '<line x1="' + padL + '" y1="' + (padT + H) + '" x2="' + (padL + W) + '" y2="' + (padT + H) + '" stroke="#94A3B8" stroke-width="1.2"/>' +
          '<text x="' + tx(0) + '" y="' + (padT + H + 16) + '" font-size="10" fill="#64748B" text-anchor="middle">0%</text>' +
          '<text x="' + tx(0.5) + '" y="' + (padT + H + 16) + '" font-size="10" fill="#64748B" text-anchor="middle">+50%</text>' +
          '<text x="' + tx(1.0) + '" y="' + (padT + H + 16) + '" font-size="10" fill="#64748B" text-anchor="middle">+100%</text>' +
          '<text x="' + tx(1.5) + '" y="' + (padT + H + 16) + '" font-size="10" fill="#64748B" text-anchor="middle">+150%</text>' +
          '<line x1="' + padL + '" y1="' + limY + '" x2="' + (padL + W) + '" y2="' + limY + '" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="5,4"/>' +
          '<text x="' + (padL + W - 4) + '" y="' + (+limY - 5) + '" font-size="10" fill="#DC2626" font-weight="700" text-anchor="end">容忍限额 = ' + limit + 'M</text>' +
          '<polyline fill="none" stroke="#0D9488" stroke-width="2" stroke-dasharray="4,3" points="' + pts2.join(" ") + '"/>' +
          '<polyline fill="none" stroke="#4F46E5" stroke-width="2.5" points="' + pts1.join(" ") + '"/>' +
          '<circle cx="' + curX + '" cy="' + curY + '" r="5.5" fill="' + (stressLoss > limit ? "#DC2626" : "#16A34A") + '" stroke="#FFFFFF" stroke-width="1.5"/>' +
          '<text x="' + (+curX) + '" y="' + (+curY - 10) + '" font-size="10.5" fill="#1E293B" font-weight="700" text-anchor="middle">当前 ' + stressLoss.toFixed(1) + 'M</text>' +
          '<line x1="60" y1="270" x2="80" y2="270" stroke="#4F46E5" stroke-width="2.5"/><text x="85" y="274" font-size="10" fill="#334155">市场+信用联合压力</text>' +
          '<line x1="215" y1="270" x2="235" y2="270" stroke="#0D9488" stroke-width="2" stroke-dasharray="4,3"/><text x="240" y="274" font-size="10" fill="#334155">仅市场冲击(基准PD)</text>' +
          '<line x1="365" y1="270" x2="385" y2="270" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="5,4"/><text x="390" y="274" font-size="10" fill="#334155">击穿限额</text>';
        applyMath(el);
      }
      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // ==================== R40: CDO 分层违约率与相关性冲击模拟器 ====================
  window.FRM_SIMULATORS[40] = {
    title: "CDO 三层结构 (Equity / Mezzanine / Senior) 违约率与相关性模拟器",
    subtitle: "基于单因子 Vasicek Copula 模型，拖动违约率 PD 与相关系数 rho，验证 R40 图 40.3 与图 40.4 的核心结论",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s40_pd", "底层资产池违约概率 PD (%)", 1, 20, 0.5, 5, function (v) { return (+v).toFixed(1) + "%"; }) +
        sliderHtml("s40_rho", "两两违约相关性 rho", 0.02, 0.90, 0.02, 0.25, function (v) { return (+v).toFixed(2); }) +
        sliderHtml("s40_eq", "股权档厚度 (0 - X%)", 2, 10, 1, 5, function (v) { return v + "%"; }) +
        sliderHtml("s40_mz", "夹层档厚度 (X - Y%)", 5, 25, 1, 15, function (v) { return v + "%"; }) +
        sliderHtml("s40_lgd", "违约损失率 LGD (%)", 40, 100, 5, 60, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s40_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 490 290" class="sim-svg" id="s40_svg"></svg></div>' +
        "</div>";

      var ids = ["s40_pd", "s40_rho", "s40_eq", "s40_mz", "s40_lgd"];
      function upd() {
        var pd = +el.querySelector("#s40_pd").value / 100;
        var rho = +el.querySelector("#s40_rho").value;
        var eqW = +el.querySelector("#s40_eq").value / 100;
        var mzW = +el.querySelector("#s40_mz").value / 100;
        var lgd = +el.querySelector("#s40_lgd").value / 100;

        el.querySelector("#s40_pd_v").textContent = (pd * 100).toFixed(1) + "%";
        el.querySelector("#s40_rho_v").textContent = rho.toFixed(2);
        el.querySelector("#s40_eq_v").textContent = Math.round(eqW * 100) + "%";
        el.querySelector("#s40_mz_v").textContent = Math.round(mzW * 100) + "%";
        el.querySelector("#s40_lgd_v").textContent = Math.round(lgd * 100) + "%";

        var aEq = 0, dEq = eqW;
        var aMz = eqW, dMz = eqW + mzW;
        var aSr = eqW + mzW, dSr = 1.0;

        var vEq = (1 - trancheEL(pd, rho, lgd, aEq, dEq)) * 100;
        var vMz = (1 - trancheEL(pd, rho, lgd, aMz, dMz)) * 100;
        var vSr = (1 - trancheEL(pd, rho, lgd, aSr, dSr)) * 100;

        var varEq = trancheVaR(pd, rho, lgd, aEq, dEq, 0.99) * 100;
        var varMz = trancheVaR(pd, rho, lgd, aMz, dMz, 0.99) * 100;
        var varSr = trancheVaR(pd, rho, lgd, aSr, dSr, 0.99) * 100;

        el.querySelector("#s40_ro").innerHTML =
          readout("股权档预期价值", "\\(" + vEq.toFixed(1) + "\\%\\)", vEq < 60 ? "bad" : "") +
          readout("夹层档预期价值", "\\(" + vMz.toFixed(1) + "\\%\\)", "") +
          readout("优先档预期价值", "\\(" + vSr.toFixed(1) + "\\%\\)", vSr > 95 ? "good" : "bad") +
          readout("优先档 99% VaR", "\\(" + varSr.toFixed(1) + "\\%\\)", varSr > 5 ? "bad" : "good");

        // 左图：三档预期价值随 rho 变化曲线 (当前 PD)
        var padL = 46, padT = 36, gW = 205, gH = 190;
        function lx(r) { return (padL + ((r - 0.02) / 0.88) * gW).toFixed(1); }
        function ly(v) { return (padT + gH - (v / 100) * gH).toFixed(1); }

        var pEq = [], pMz = [], pSr = [];
        for (var i = 0; i <= 22; i++) {
          var rv = 0.02 + (i / 22) * 0.88;
          pEq.push(lx(rv) + "," + ly((1 - trancheEL(pd, rv, lgd, aEq, dEq)) * 100));
          pMz.push(lx(rv) + "," + ly((1 - trancheEL(pd, rv, lgd, aMz, dMz)) * 100));
          pSr.push(lx(rv) + "," + ly((1 - trancheEL(pd, rv, lgd, aSr, dSr)) * 100));
        }

        // 右图：当前 (PD, rho) 下各档 99% Credit VaR 柱状图
        var rx0 = 290, rW = 175;
        function barR(idx, lbl, val, col) {
          var y = 66 + idx * 54;
          var w = (val / 100) * rW;
          return (
            '<text x="' + rx0 + '" y="' + (y - 6) + '" font-size="11" fill="#334155" font-weight="600">' + lbl + '</text>' +
            '<rect x="' + rx0 + '" y="' + y + '" width="' + rW + '" height="20" rx="4" fill="#F1F5F9"/>' +
            '<rect x="' + rx0 + '" y="' + y + '" width="' + Math.max(2, w).toFixed(1) + '" height="20" rx="4" fill="' + col + '"/>' +
            '<text x="' + (rx0 + rW - 4) + '" y="' + (y + 14) + '" font-size="10.5" fill="#1E293B" font-weight="700" text-anchor="end">' + val.toFixed(1) + '%</text>'
          );
        }

        var cx = lx(rho);
        el.querySelector("#s40_svg").innerHTML =
          '<text x="16" y="22" font-size="12" font-weight="700" fill="#1E293B">预期价值随相关性变化 (PD=' + (pd * 100).toFixed(1) + '%)</text>' +
          '<text x="290" y="22" font-size="12" font-weight="700" fill="#1E293B">当前 99% Credit VaR</text>' +
          '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + gH) + '" stroke="#94A3B8"/>' +
          '<line x1="' + padL + '" y1="' + (padT + gH) + '" x2="' + (padL + gW) + '" y2="' + (padT + gH) + '" stroke="#94A3B8"/>' +
          '<text x="' + (padL - 6) + '" y="' + (padT + 4) + '" font-size="9.5" fill="#64748B" text-anchor="end">100%</text>' +
          '<text x="' + (padL - 6) + '" y="' + (padT + gH / 2 + 3) + '" font-size="9.5" fill="#64748B" text-anchor="end">50%</text>' +
          '<text x="' + (padL - 6) + '" y="' + (padT + gH + 3) + '" font-size="9.5" fill="#64748B" text-anchor="end">0%</text>' +
          '<text x="' + padL + '" y="' + (padT + gH + 15) + '" font-size="9.5" fill="#64748B" text-anchor="middle">0.02</text>' +
          '<text x="' + (padL + gW / 2) + '" y="' + (padT + gH + 15) + '" font-size="9.5" fill="#64748B" text-anchor="middle">rho</text>' +
          '<text x="' + (padL + gW) + '" y="' + (padT + gH + 15) + '" font-size="9.5" fill="#64748B" text-anchor="middle">0.90</text>' +
          '<line x1="' + cx + '" y1="' + padT + '" x2="' + cx + '" y2="' + (padT + gH) + '" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,3"/>' +
          '<polyline fill="none" stroke="#16A34A" stroke-width="2.3" points="' + pSr.join(" ") + '"/>' +
          '<polyline fill="none" stroke="#D97706" stroke-width="2.2" points="' + pMz.join(" ") + '"/>' +
          '<polyline fill="none" stroke="#DC2626" stroke-width="2.3" points="' + pEq.join(" ") + '"/>' +
          barR(0, "股权档 Equity (首损)", varEq, "#DC2626") +
          barR(1, "夹层档 Mezzanine", varMz, "#D97706") +
          barR(2, "优先档 Senior", varSr, "#16A34A") +
          // Legend
          '<line x1="46" y1="268" x2="64" y2="268" stroke="#16A34A" stroke-width="2.4"/><text x="69" y="272" font-size="10" fill="#334155">优先档 (随rho升而跌)</text>' +
          '<line x1="196" y1="268" x2="214" y2="268" stroke="#D97706" stroke-width="2.2"/><text x="219" y="272" font-size="10" fill="#334155">夹层档</text>' +
          '<line x1="274" y1="268" x2="292" y2="268" stroke="#DC2626" stroke-width="2.3"/><text x="297" y="272" font-size="10" fill="#334155">股权档 (随rho升而涨)</text>';
        applyMath(el);
      }
      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // ==================== R41: MBS 早偿速度 (CPR/SMM/PSA) 与 WAL 模拟器 ====================
  window.FRM_SIMULATORS[41] = {
    title: "MBS 早偿速度 (CPR / SMM / PSA) 与加权平均寿命 (WAL) 模拟器",
    subtitle: "调节 PSA 倍数、贷款期限与票息，观察早偿路径及本金余量衰减曲线，对比零早偿与当前 PSA 下的 WAL",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s41_psa", "PSA 早偿倍数 (% PSA)", 0, 300, 25, 100, function (v) { return v + "% PSA"; }) +
        sliderHtml("s41_term", "按揭总期限 (年)", 10, 30, 5, 30, function (v) { return v + " 年"; }) +
        sliderHtml("s41_rate", "加权平均票息 WAC (%)", 3.0, 9.0, 0.5, 6.0, function (v) { return (+v).toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s41_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 490 290" class="sim-svg" id="s41_svg"></svg></div>' +
        "</div>";

      var ids = ["s41_psa", "s41_term", "s41_rate"];
      function simulateMbs(psaPct, years, wacPct) {
        var months = years * 12;
        var r = (wacPct / 100) / 12;
        var bal = 100.0;
        var walSum = 0;
        var balArr = [100.0], cprArr = [0];
        for (var m = 1; m <= months; m++) {
          var rem = months - m + 1;
          var pmt = bal * (r / (1 - Math.pow(1 + r, -rem)));
          var interest = bal * r;
          var schedPrin = Math.min(bal, Math.max(0, pmt - interest));
          var cpr100 = m <= 30 ? 0.002 * m : 0.06;
          var cpr = Math.min(0.99, cpr100 * (psaPct / 100));
          var smm = 1 - Math.pow(1 - cpr, 1 / 12);
          var prepay = Math.max(0, (bal - schedPrin) * smm);
          var totalPrin = Math.min(bal, schedPrin + prepay);
          bal = Math.max(0, bal - totalPrin);
          walSum += (totalPrin / 100.0) * (m / 12);
          balArr.push(bal);
          cprArr.push(cpr * 100);
        }
        return { wal: walSum, balArr: balArr, cprArr: cprArr, months: months };
      }

      function upd() {
        var psa = +el.querySelector("#s41_psa").value;
        var years = +el.querySelector("#s41_term").value;
        var wac = +el.querySelector("#s41_rate").value;

        el.querySelector("#s41_psa_v").textContent = psa + "% PSA";
        el.querySelector("#s41_term_v").textContent = years + " 年";
        el.querySelector("#s41_rate_v").textContent = wac.toFixed(1) + "%";

        var base = simulateMbs(0, years, wac);
        var cur = simulateMbs(psa, years, wac);
        var platCpr = 6.0 * (psa / 100);
        var platSmm = (1 - Math.pow(1 - Math.min(0.99, platCpr / 100), 1 / 12)) * 100;

        el.querySelector("#s41_ro").innerHTML =
          readout("平台期年化 CPR", "\\(" + platCpr.toFixed(1) + "\\%\\)", "") +
          readout("对应单月 SMM", "\\(" + platSmm.toFixed(2) + "\\%\\)", "") +
          readout("0% PSA 基准 WAL", "\\(" + base.wal.toFixed(2) + "\\text{ 年}\\)", "") +
          readout(psa + "% PSA 当前 WAL", "\\(" + cur.wal.toFixed(2) + "\\text{ 年}\\)", cur.wal < base.wal * 0.55 ? "bad" : "good");

        // 上半图：CPR 爬坡路径 (0-120个月)
        // 下半图：本金余额因子衰减曲线 (0..years)
        var padL = 48, W = 420;
        var cprCap = Math.max(20, platCpr * 1.25);
        var cprPts = [];
        var maxM = Math.min(120, cur.months);
        for (var m = 0; m <= maxM; m += 2) {
          var cx = (padL + (m / maxM) * W).toFixed(1);
          var cy = (112 - (cur.cprArr[m] / cprCap) * 76).toFixed(1);
          cprPts.push(cx + "," + cy);
        }

        var bPts = [], basePts = [];
        for (var mm = 0; mm <= cur.months; mm += Math.max(1, Math.floor(cur.months / 60))) {
          var bx = (padL + (mm / cur.months) * W).toFixed(1);
          var by1 = (248 - (cur.balArr[mm] / 100) * 90).toFixed(1);
          var by0 = (248 - (base.balArr[mm] / 100) * 90).toFixed(1);
          bPts.push(bx + "," + by1);
          basePts.push(bx + "," + by0);
        }

        var x30 = (padL + (30 / maxM) * W).toFixed(1);
        el.querySelector("#s41_svg").innerHTML =
          '<text x="16" y="22" font-size="11.5" font-weight="700" fill="#1E293B">CPR 早偿爬坡路径 (前 30 个月线性递增至平台期)</text>' +
          '<line x1="' + padL + '" y1="36" x2="' + padL + '" y2="112" stroke="#94A3B8"/>' +
          '<line x1="' + padL + '" y1="112" x2="' + (padL + W) + '" y2="112" stroke="#94A3B8"/>' +
          '<line x1="' + x30 + '" y1="36" x2="' + x30 + '" y2="112" stroke="#CBD5E1" stroke-dasharray="3,3"/>' +
          '<text x="' + x30 + '" y="125" font-size="9.5" fill="#64748B" text-anchor="middle">30月</text>' +
          '<text x="' + (padL - 6) + '" y="42" font-size="9.5" fill="#64748B" text-anchor="end">' + cprCap.toFixed(0) + '%</text>' +
          '<text x="' + (padL - 6) + '" y="114" font-size="9.5" fill="#64748B" text-anchor="end">0%</text>' +
          '<polyline fill="none" stroke="#4F46E5" stroke-width="2.4" points="' + cprPts.join(" ") + '"/>' +
          '<text x="' + (padL + W - 4) + '" y="50" font-size="10" fill="#4F46E5" font-weight="700" text-anchor="end">平台 CPR = ' + platCpr.toFixed(1) + '%</text>' +

          '<line x1="16" y1="138" x2="474" y2="138" stroke="#E2E8F0"/>' +
          '<text x="16" y="156" font-size="11.5" font-weight="700" fill="#1E293B">抵押池本金余量因子衰减 (0% PSA 基准 vs ' + psa + '% PSA)</text>' +
          '<line x1="' + padL + '" y1="158" x2="' + padL + '" y2="248" stroke="#94A3B8"/>' +
          '<line x1="' + padL + '" y1="248" x2="' + (padL + W) + '" y2="248" stroke="#94A3B8"/>' +
          '<text x="' + (padL - 6) + '" y="164" font-size="9.5" fill="#64748B" text-anchor="end">100%</text>' +
          '<text x="' + (padL - 6) + '" y="250" font-size="9.5" fill="#64748B" text-anchor="end">0%</text>' +
          '<text x="' + padL + '" y="262" font-size="9.5" fill="#64748B" text-anchor="middle">0年</text>' +
          '<text x="' + (padL + W / 2) + '" y="262" font-size="9.5" fill="#64748B" text-anchor="middle">' + (years / 2).toFixed(0) + '年</text>' +
          '<text x="' + (padL + W) + '" y="262" font-size="9.5" fill="#64748B" text-anchor="middle">' + years + '年</text>' +
          '<polyline fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5,3" points="' + basePts.join(" ") + '"/>' +
          '<polyline fill="none" stroke="#0D9488" stroke-width="2.5" points="' + bPts.join(" ") + '"/>' +
          '<line x1="60" y1="278" x2="80" y2="278" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5,3"/><text x="85" y="282" font-size="10" fill="#334155">0% PSA 余额 (WAL ' + base.wal.toFixed(1) + '年)</text>' +
          '<line x1="255" y1="278" x2="275" y2="278" stroke="#0D9488" stroke-width="2.5"/><text x="280" y="282" font-size="10" fill="#334155">' + psa + '% PSA 余额 (WAL ' + cur.wal.toFixed(1) + '年)</text>';
        applyMath(el);
      }
      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };
})();
