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

  function normCdf(x) {
    var t = 1 / (1 + 0.2316419 * Math.abs(x));
    var d = 0.3989423 * Math.exp(-x * x / 2);
    var p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return x > 0 ? 1 - p : p;
  }

  function normInv(u) {
    var lo = -4.5, hi = 4.5;
    for (var i = 0; i < 24; i++) {
      var mid = 0.5 * (lo + hi);
      if (normCdf(mid) < u) lo = mid; else hi = mid;
    }
    return 0.5 * (lo + hi);
  }

  // 二元标准正态联合 CDF 数值积分 P(Z1 <= a, Z2 <= b)
  function bivNormCdf(a, b, rho) {
    if (rho >= 0.999) return normCdf(Math.min(a, b));
    if (rho <= -0.999) return Math.max(0, normCdf(a) + normCdf(b) - 1);
    var steps = 80;
    var lo = -6, hi = a;
    if (hi <= lo) return 0;
    var dx = (hi - lo) / steps;
    var sq = Math.sqrt(1 - rho * rho);
    var sum = 0;
    for (var i = 0; i < steps; i++) {
      var z = lo + (i + 0.5) * dx;
      var pdf = Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
      sum += pdf * normCdf((b - rho * z) / sq);
    }
    return clamp(sum * dx, 0, 1);
  }

  // R8: 相关性互换、双资产组合 VaR 与联合违约概率模拟器
  window.FRM_SIMULATORS[8] = {
    title: "相关性互换盈亏与双资产 10 天 VaR 模拟器",
    subtitle: "调节两资产相关性 rho 与互换固定端，直观观察 VaR 非线性抬升与相关性互换收益",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s8_rho", "实际相关系数 rho", -0.8, 1.0, 0.05, 0.4, function (v) { return Number(v).toFixed(2); }) +
        sliderHtml("s8_fix", "互换固定相关性", 0.0, 0.8, 0.05, 0.2, function (v) { return Number(v).toFixed(2); }) +
        sliderHtml("s8_s1", "资产 A 年波动率 (%)", 10, 50, 2, 20, function (v) { return v + "%"; }) +
        sliderHtml("s8_s2", "资产 B 年波动率 (%)", 10, 50, 2, 30, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s8_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s8_svg"></svg></div>' +
        "</div>";

      var ids = ["s8_rho", "s8_fix", "s8_s1", "s8_s2"];
      function upd() {
        var rho = +el.querySelector("#s8_rho").value;
        var fix = +el.querySelector("#s8_fix").value;
        var s1 = +el.querySelector("#s8_s1").value / 100;
        var s2 = +el.querySelector("#s8_s2").value / 100;

        el.querySelector("#s8_rho_v").textContent = rho.toFixed(2);
        el.querySelector("#s8_fix_v").textContent = fix.toFixed(2);
        el.querySelector("#s8_s1_v").textContent = (s1 * 100).toFixed(0) + "%";
        el.querySelector("#s8_s2_v").textContent = (s2 * 100).toFixed(0) + "%";

        var V1 = 50, V2 = 50, z = 2.3263, dt = Math.sqrt(10 / 252);
        var var1 = V1 * s1 * dt * z;
        var var2 = V2 * s2 * dt * z;
        var varP = Math.sqrt(var1 * var1 + var2 * var2 + 2 * rho * var1 * var2);
        var swapPnl = 1000 * (rho - fix); // 名义本金 1M -> 单位千美元

        el.querySelector("#s8_ro").innerHTML =
          readout("组合 10天 99% VaR", "\\(" + varP.toFixed(2) + "\\text{ M}\\)", "") +
          readout("非分散化上限", "\\(" + (var1 + var2).toFixed(2) + "\\text{ M}\\)", "") +
          readout("分散化节余", "\\(" + (var1 + var2 - varP).toFixed(2) + "\\text{ M}\\)", "good") +
          readout("1M互换买方赔付", "\\(" + (swapPnl >= 0 ? "+" : "") + swapPnl.toFixed(0) + "\\text{ K}\\)", swapPnl >= 0 ? "good" : "bad");

        var padL = 46, padR = 20, padT = 32, padB = 46;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var vMax = (var1 + var2) * 1.1;
        function sx(r) { return padL + ((r + 0.8) / 1.8) * w; }
        function sy(v) { return padT + h - (v / vMax) * h; }

        var pathD = "";
        for (var i = 0; i <= 36; i++) {
          var rv = -0.8 + (i / 36) * 1.8;
          var pv = Math.sqrt(Math.max(0, var1 * var1 + var2 * var2 + 2 * rv * var1 * var2));
          pathD += (i === 0 ? "M " : "L ") + sx(rv).toFixed(1) + " " + sy(pv).toFixed(1) + " ";
        }

        var cx = sx(rho), cy = sy(varP);
        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">等权 100M 组合 10天 99% VaR 随相关性 rho 的变化</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<path d="' + pathD + '" fill="none" stroke="#D97706" stroke-width="2.6"/>' +
          '<line x1="' + cx.toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + cx.toFixed(1) + '" y2="' + (padT + h) + '" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="3 2"/>' +
          '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="5" fill="#DC2626"/>' +
          '<text x="' + clamp(cx + 8, padL + 8, 360).toFixed(1) + '" y="' + Math.max(padT + 14, cy - 8).toFixed(1) + '" font-size="10" font-weight="700" fill="#DC2626">rho=' + rho.toFixed(2) + ', VaR=' + varP.toFixed(2) + 'M</text>' +
          '<text x="' + padL + '" y="' + (padT + h + 16) + '" font-size="9.5" fill="#64748B">-0.8</text>' +
          '<text x="' + sx(0).toFixed(1) + '" y="' + (padT + h + 16) + '" text-anchor="middle" font-size="9.5" fill="#64748B">0.0</text>' +
          '<text x="' + (padL + w) + '" y="' + (padT + h + 16) + '" text-anchor="end" font-size="9.5" fill="#64748B">+1.0</text>' +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">相关性互换净赔付 = 1M x (' + rho.toFixed(2) + ' - ' + fix.toFixed(2) + ') = ' + (swapPnl >= 0 ? "+" : "") + swapPnl.toFixed(0) + ' 千美元</text>';

        el.querySelector("#s8_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R9: 相关性均值复归路径与自相关模拟器
  window.FRM_SIMULATORS[9] = {
    title: "相关性均值复归路径与自相关 AC(1) 模拟器",
    subtitle: "调节初始相关性、长期均值 mu 与复归速度 a，观察多期预期收敛轨迹与自相关衰减",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s9_r0", "当前月度相关性 rho(0)", 0.05, 0.85, 0.05, 0.65, function (v) { return Number(v).toFixed(2); }) +
        sliderHtml("s9_mu", "长期均值 mu", 0.15, 0.60, 0.05, 0.32, function (v) { return Number(v).toFixed(2); }) +
        sliderHtml("s9_a", "月度均值复归率 a", 0.10, 0.90, 0.05, 0.75, function (v) { return Number(v).toFixed(2); }) +
        '<div class="sim-readouts" id="s9_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s9_svg"></svg></div>' +
        "</div>";

      var ids = ["s9_r0", "s9_mu", "s9_a"];
      function upd() {
        var r0 = +el.querySelector("#s9_r0").value;
        var mu = +el.querySelector("#s9_mu").value;
        var a = +el.querySelector("#s9_a").value;

        el.querySelector("#s9_r0_v").textContent = r0.toFixed(2);
        el.querySelector("#s9_mu_v").textContent = mu.toFixed(2);
        el.querySelector("#s9_a_v").textContent = a.toFixed(2);

        var ac1 = 1 - a;
        var r1 = r0 + a * (mu - r0);
        var hl = Math.log(2) / Math.max(0.01, -Math.log(Math.max(0.01, 1 - a)));

        el.querySelector("#s9_ro").innerHTML =
          readout("下月预期 rho(1)", "\\(" + r1.toFixed(3) + "\\)", "") +
          readout("一阶自相关 AC(1)", "\\(" + ac1.toFixed(2) + "\\)", "") +
          readout("收敛半衰期", "\\(" + hl.toFixed(2) + "\\text{ 月}\\)", "") +
          readout("回归方程截距", "\\(" + (a * mu).toFixed(3) + "\\)", "");

        var padL = 46, padR = 20, padT = 32, padB = 46;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var steps = 10;
        function sx(t) { return padL + (t / steps) * w; }
        function sy(v) { return padT + h - (v / 0.9) * h; }

        var pathD = "";
        var cur = r0;
        var dots = "";
        for (var t = 0; t <= steps; t++) {
          pathD += (t === 0 ? "M " : "L ") + sx(t).toFixed(1) + " " + sy(cur).toFixed(1) + " ";
          dots += '<circle cx="' + sx(t).toFixed(1) + '" cy="' + sy(cur).toFixed(1) + '" r="3.5" fill="#D97706"/>';
          cur = cur + a * (mu - cur);
        }

        var muY = sy(mu);
        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">相关性预期均值复归轨迹 (未来 10 个月)</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<line x1="' + padL + '" y1="' + muY.toFixed(1) + '" x2="' + (padL + w) + '" y2="' + muY.toFixed(1) + '" stroke="#0D9488" stroke-width="1.6" stroke-dasharray="5 3"/>' +
          '<text x="' + (padL + w - 4) + '" y="' + (muY - 6).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="700" fill="#0D9488">长期均值 mu = ' + mu.toFixed(2) + '</text>' +
          '<path d="' + pathD + '" fill="none" stroke="#D97706" stroke-width="2.4"/>' +
          dots +
          '<text x="' + padL + '" y="' + (padT + h + 16) + '" font-size="9.5" fill="#64748B">0 月</text>' +
          '<text x="255" y="' + (padT + h + 16) + '" text-anchor="middle" font-size="9.5" fill="#64748B">预测月数 t</text>' +
          '<text x="' + (padL + w) + '" y="' + (padT + h + 16) + '" text-anchor="end" font-size="9.5" fill="#64748B">10 月</text>' +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">回归式: rho(t+1) - rho(t) = ' + (a * mu).toFixed(3) + ' - ' + a.toFixed(2) + ' rho(t)</text>';

        el.querySelector("#s9_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R10: 高斯 Copula 分位数映射与联合违约概率模拟器
  window.FRM_SIMULATORS[10] = {
    title: "高斯 Copula 映射与双实体联合违约概率模拟器",
    subtitle: "调节两家公司累计违约概率与高斯相关系数 rho，实时计算正态分位数与左下象限联合违约概率",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s10_pa", "公司 A 累计违约概率 Q_A (%)", 1, 30, 1, 11, function (v) { return v + "%"; }) +
        sliderHtml("s10_pb", "公司 B 累计违约概率 Q_B (%)", 1, 40, 1, 30, function (v) { return v + "%"; }) +
        sliderHtml("s10_rho", "高斯相关系数 rho", -0.5, 0.95, 0.05, 0.35, function (v) { return Number(v).toFixed(2); }) +
        '<div class="sim-readouts" id="s10_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s10_svg"></svg></div>' +
        "</div>";

      var ids = ["s10_pa", "s10_pb", "s10_rho"];
      function upd() {
        var pa = +el.querySelector("#s10_pa").value / 100;
        var pb = +el.querySelector("#s10_pb").value / 100;
        var rho = +el.querySelector("#s10_rho").value;

        el.querySelector("#s10_pa_v").textContent = (pa * 100).toFixed(0) + "%";
        el.querySelector("#s10_pb_v").textContent = (pb * 100).toFixed(0) + "%";
        el.querySelector("#s10_rho_v").textContent = rho.toFixed(2);

        var za = normInv(pa);
        var zb = normInv(pb);
        var jpdInd = pa * pb;
        var jpd = bivNormCdf(za, zb, rho);
        var mult = jpd / Math.max(0.0001, jpdInd);

        el.querySelector("#s10_ro").innerHTML =
          readout("阈值 Z_A / Z_B", "\\(" + za.toFixed(2) + " / " + zb.toFixed(2) + "\\)", "") +
          readout("独立基准 Q_A x Q_B", "\\(" + (jpdInd * 100).toFixed(2) + "\\%\\)", "") +
          readout("Copula 联合违约", "\\(" + (jpd * 100).toFixed(2) + "\\%\\)", jpd > jpdInd * 1.3 ? "bad" : "") +
          readout("尾部放大倍数", "\\(" + mult.toFixed(2) + "\\times\\)", mult > 1.5 ? "warn" : "");

        var padL = 56, padR = 24, padT = 32, padB = 46;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        function sx(z) { return padL + ((clamp(z, -3, 3) + 3) / 6) * w; }
        function sy(z) { return padT + h - ((clamp(z, -3, 3) + 3) / 6) * h; }

        // 二元等高线椭圆
        var cx = sx(0), cy = sy(0);
        var ang = rho >= 0 ? -38 : 38;
        var rx = (w / 6) * Math.sqrt(1 + Math.abs(rho)) * 1.65;
        var ry = (h / 6) * Math.sqrt(1 - Math.abs(rho)) * 1.65;
        var ax = sx(za), ay = sy(zb);

        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">二元标准正态潜变量空间 (左下阴影 = 联合违约区域)</text>' +
          '<rect x="' + padL + '" y="' + ay.toFixed(1) + '" width="' + Math.max(2, ax - padL).toFixed(1) + '" height="' + Math.max(2, padT + h - ay).toFixed(1) + '" fill="rgba(220,38,38,0.22)"/>' +
          '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="' + rx.toFixed(1) + '" ry="' + ry.toFixed(1) + '" transform="rotate(' + ang + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')" fill="rgba(79,70,229,0.08)" stroke="#4F46E5" stroke-width="1.6"/>' +
          '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="' + (rx * 0.55).toFixed(1) + '" ry="' + (ry * 0.55).toFixed(1) + '" transform="rotate(' + ang + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')" fill="none" stroke="#4F46E5" stroke-width="1.2" stroke-dasharray="4 3"/>' +
          '<line x1="' + padL + '" y1="' + cy.toFixed(1) + '" x2="' + (padL + w) + '" y2="' + cy.toFixed(1) + '" stroke="#CBD5E1" stroke-width="1"/>' +
          '<line x1="' + cx.toFixed(1) + '" y1="' + padT + '" x2="' + cx.toFixed(1) + '" y2="' + (padT + h) + '" stroke="#CBD5E1" stroke-width="1"/>' +
          '<line x1="' + ax.toFixed(1) + '" y1="' + padT + '" x2="' + ax.toFixed(1) + '" y2="' + (padT + h) + '" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4 2"/>' +
          '<line x1="' + padL + '" y1="' + ay.toFixed(1) + '" x2="' + (padL + w) + '" y2="' + ay.toFixed(1) + '" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4 2"/>' +
          '<text x="' + (ax + 4).toFixed(1) + '" y="' + (padT + 14) + '" font-size="9.5" font-weight="700" fill="#DC2626">Z_A=' + za.toFixed(2) + '</text>' +
          '<text x="' + (padL + w - 4) + '" y="' + (ay - 5).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="700" fill="#DC2626">Z_B=' + zb.toFixed(2) + '</text>' +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">联合违约概率 = ' + (jpd * 100).toFixed(2) + '% (vs 独立 ' + (jpdInd * 100).toFixed(2) + '%)</text>';

        el.querySelector("#s10_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R11: DV01 中性 vs 回归对冲 vs 反向回归对冲模拟器
  window.FRM_SIMULATORS[11] = {
    title: "DV01 中性 vs 回归对冲 vs 反向回归模拟器",
    subtitle: "调节两债 DV01、回归斜率 beta 与 R^2，观察三种对冲面值差异与残余方差降幅",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s11_dvA", "目标债 DV01", 0.03, 0.14, 0.005, 0.065, function (v) { return Number(v).toFixed(3); }) +
        sliderHtml("s11_dvH", "对冲债 DV01", 0.03, 0.14, 0.005, 0.088, function (v) { return Number(v).toFixed(3); }) +
        sliderHtml("s11_beta", "回归斜率 beta", 0.5, 1.5, 0.05, 1.05, function (v) { return Number(v).toFixed(2); }) +
        sliderHtml("s11_r2", "回归拟合度 R^2 (%)", 30, 100, 5, 75, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s11_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s11_svg"></svg></div>' +
        "</div>";

      var ids = ["s11_dvA", "s11_dvH", "s11_beta", "s11_r2"];
      function upd() {
        var dvA = +el.querySelector("#s11_dvA").value;
        var dvH = +el.querySelector("#s11_dvH").value;
        var beta = +el.querySelector("#s11_beta").value;
        var r2 = +el.querySelector("#s11_r2").value / 100;

        el.querySelector("#s11_dvA_v").textContent = dvA.toFixed(3);
        el.querySelector("#s11_dvH_v").textContent = dvH.toFixed(3);
        el.querySelector("#s11_beta_v").textContent = beta.toFixed(2);
        el.querySelector("#s11_r2_v").textContent = (r2 * 100).toFixed(0) + "%";

        var F = 100;
        var fDV01 = F * (dvA / dvH);
        var fReg = fDV01 * beta;
        var betaRevInv = beta / Math.max(0.05, r2);
        var fRev = fDV01 * betaRevInv;

        el.querySelector("#s11_ro").innerHTML =
          readout("DV01 中性面值", "\\(" + fDV01.toFixed(1) + "\\text{ M}\\)", "") +
          readout("回归对冲面值", "\\(" + fReg.toFixed(1) + "\\text{ M}\\)", "good") +
          readout("反向回归等效面值", "\\(" + fRev.toFixed(1) + "\\text{ M}\\)", r2 < 0.85 ? "warn" : "") +
          readout("波动率削减比例", "\\(" + ((1 - Math.sqrt(1 - r2)) * 100).toFixed(1) + "\\%\\)", "good");

        var items = [
          { lbl: "DV01中性", v: fDV01, col: "#64748B" },
          { lbl: "回归对冲", v: fReg, col: "#0D9488" },
          { lbl: "反向回归", v: fRev, col: "#D97706" }
        ];
        var maxV = Math.max(fDV01, fReg, fRev, 40) * 1.18;
        var padL = 56, padR = 28, padT = 36, padB = 50;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var slot = w / items.length;

        var bars = "";
        items.forEach(function (it, i) {
          var bh = (it.v / maxV) * h;
          var x = padL + i * slot + 24;
          var bw = slot - 48;
          var y = padT + h - bh;
          bars +=
            '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="6" fill="' + it.col + '" opacity="0.88"/>' +
            '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + it.col + '">' + it.v.toFixed(1) + 'M</text>' +
            '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (padT + h + 18) + '" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">' + it.lbl + '</text>';
        });

        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">对冲 100M 目标债所需对冲工具面值对比</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          bars +
          '<text x="240" y="271" text-anchor="middle" font-size="10" fill="#475569">仅当 R^2 = 100% 时回归与反向回归重合; 否则两者非对称</text>';

        el.querySelector("#s11_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R12: 2 期无套利利率二叉树与债券/期权定价模拟器
  window.FRM_SIMULATORS[12] = {
    title: "2 期利率二叉树与债券/看跌期权逆推模拟器",
    subtitle: "调节初始利率 r0、年步长跳幅、风险中性上涨概率 q 与执行价 K，实时重算全部节点",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s12_r0", "当前 1 年期利率 r0 (%)", 2.0, 8.0, 0.5, 4.0, function (v) { return Number(v).toFixed(1) + "%"; }) +
        sliderHtml("s12_step", "年步长跳幅 delta (%)", 0.5, 2.5, 0.25, 1.0, function (v) { return Number(v).toFixed(2) + "%"; }) +
        sliderHtml("s12_q", "风险中性上涨概率 q", 0.2, 0.85, 0.05, 0.5, function (v) { return Number(v).toFixed(2); }) +
        sliderHtml("s12_K", "看跌期权执行价 K (面值100)", 92, 102, 0.5, 97, function (v) { return Number(v).toFixed(1); }) +
        '<div class="sim-readouts" id="s12_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s12_svg"></svg></div>' +
        "</div>";

      var ids = ["s12_r0", "s12_step", "s12_q", "s12_K"];
      function upd() {
        var r0 = +el.querySelector("#s12_r0").value / 100;
        var d = +el.querySelector("#s12_step").value / 100;
        var q = +el.querySelector("#s12_q").value;
        var K = +el.querySelector("#s12_K").value;

        el.querySelector("#s12_r0_v").textContent = (r0 * 100).toFixed(1) + "%";
        el.querySelector("#s12_step_v").textContent = (d * 100).toFixed(2) + "%";
        el.querySelector("#s12_q_v").textContent = q.toFixed(2);
        el.querySelector("#s12_K_v").textContent = K.toFixed(1);

        var ru = r0 + d, rd = Math.max(0.001, r0 - d);
        var ruu = r0 + 2 * d, rud = r0, rdd = Math.max(0.001, r0 - 2 * d);

        // 标的: 第 3 年到期零息债 (面值 100)
        var Buu = 100 / (1 + ruu), Bud = 100 / (1 + rud), Bdd = 100 / (1 + rdd);
        var Bu = (q * Buu + (1 - q) * Bud) / (1 + ru);
        var Bd = (q * Bud + (1 - q) * Bdd) / (1 + rd);
        var B0 = (q * Bu + (1 - q) * Bd) / (1 + r0);

        // 2 年到期欧式看跌期权
        var Puu = Math.max(0, K - Buu), Pud = Math.max(0, K - Bud), Pdd = Math.max(0, K - Bdd);
        var Pu = (q * Puu + (1 - q) * Pud) / (1 + ru);
        var Pd = (q * Pud + (1 - q) * Pdd) / (1 + rd);
        var P0 = (q * Pu + (1 - q) * Pd) / (1 + r0);

        el.querySelector("#s12_ro").innerHTML =
          readout("3年期零息债现价", "\\(" + B0.toFixed(2) + "\\)", "") +
          readout("2年期看跌期权价", "\\(" + P0.toFixed(2) + "\\)", "good") +
          readout("节点 r_uu / r_dd", "\\(" + (ruu * 100).toFixed(1) + "\\% / " + (rdd * 100).toFixed(1) + "\\%\\)", "") +
          readout("最大到期收益", "\\(" + Puu.toFixed(2) + "\\)", Puu > 0 ? "warn" : "");

        function nodeBox(x, y, rVal, bVal, pVal, title) {
          return (
            '<g>' +
            '<rect x="' + (x - 52) + '" y="' + (y - 26) + '" width="104" height="52" rx="7" fill="#FFFFFF" stroke="#D97706" stroke-width="1.4"/>' +
            '<text x="' + x + '" y="' + (y - 11) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#B45309">' + title + ' r=' + (rVal * 100).toFixed(1) + '%</text>' +
            '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="9" fill="#334155">B=' + bVal.toFixed(2) + '</text>' +
            '<text x="' + x + '" y="' + (y + 18) + '" text-anchor="middle" font-size="9" font-weight="700" fill="#0D9488">Put=' + pVal.toFixed(2) + '</text>' +
            '</g>'
          );
        }

        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">风险中性逆向归纳树 (q=' + q.toFixed(2) + ', 执行价 K=' + K.toFixed(1) + ')</text>' +
          '<line x1="112" y1="145" x2="188" y2="95" stroke="#94A3B8" stroke-width="1.4"/>' +
          '<line x1="112" y1="145" x2="188" y2="195" stroke="#94A3B8" stroke-width="1.4"/>' +
          '<line x1="292" y1="95" x2="368" y2="62" stroke="#94A3B8" stroke-width="1.4"/>' +
          '<line x1="292" y1="95" x2="368" y2="145" stroke="#94A3B8" stroke-width="1.4"/>' +
          '<line x1="292" y1="195" x2="368" y2="145" stroke="#94A3B8" stroke-width="1.4"/>' +
          '<line x1="292" y1="195" x2="368" y2="228" stroke="#94A3B8" stroke-width="1.4"/>' +
          nodeBox(76, 145, r0, B0, P0, "t=0") +
          nodeBox(240, 95, ru, Bu, Pu, "t=1 上") +
          nodeBox(240, 195, rd, Bd, Pd, "t=1 下") +
          nodeBox(404, 62, ruu, Buu, Puu, "uu") +
          nodeBox(404, 145, rud, Bud, Pud, "ud") +
          nodeBox(404, 228, rdd, Bdd, Pdd, "dd") +
          '<text x="240" y="272" text-anchor="middle" font-size="9.5" fill="#475569">先按逆向递推 3 年债价格 B, 再按 max(K-B,0) 折现看跌期权 Put</text>';

        el.querySelector("#s12_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R13: 詹森不等式凸性价值与债券回报分解模拟器
  window.FRM_SIMULATORS[13] = {
    title: "詹森不等式凸性价值与债券价格曲线模拟器",
    subtitle: "调节基准利率与未来利率波动幅度，直观对比平均折现价与随机期望价之间的凸性红利",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s13_r", "基准 1 年期利率 (%)", 3, 10, 0.5, 6, function (v) { return Number(v).toFixed(1) + "%"; }) +
        sliderHtml("s13_vol", "1 年后利率波动幅度 (+/- %)", 0.5, 4.0, 0.25, 2.0, function (v) { return Number(v).toFixed(2) + "%"; }) +
        sliderHtml("s13_rp", "久期风险溢价 (bps/年)", 0, 40, 5, 15, function (v) { return v + " bps"; }) +
        '<div class="sim-readouts" id="s13_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s13_svg"></svg></div>' +
        "</div>";

      var ids = ["s13_r", "s13_vol", "s13_rp"];
      function upd() {
        var r = +el.querySelector("#s13_r").value / 100;
        var dv = +el.querySelector("#s13_vol").value / 100;
        var rp = +el.querySelector("#s13_rp").value;

        el.querySelector("#s13_r_v").textContent = (r * 100).toFixed(1) + "%";
        el.querySelector("#s13_vol_v").textContent = (dv * 100).toFixed(2) + "%";
        el.querySelector("#s13_rp_v").textContent = rp + " bps";

        var ru = r + dv, rd = Math.max(0.005, r - dv);
        var pFlat = 1 / Math.pow(1 + r, 2);
        var pUp = 1 / ((1 + r) * (1 + ru));
        var pDn = 1 / ((1 + r) * (1 + rd));
        var pConv = 0.5 * (pUp + pDn);
        var yConv = Math.sqrt(1 / pConv) - 1;
        var convBps = (r - yConv) * 10000;
        var expRet = r * 100 + 2 * (rp / 100);

        el.querySelector("#s13_ro").innerHTML =
          readout("平均利率折现价", "\\(" + pFlat.toFixed(5) + "\\)", "") +
          readout("期望折现价 (含凸性)", "\\(" + pConv.toFixed(5) + "\\)", "good") +
          readout("凸性价值", "\\(" + convBps.toFixed(2) + "\\text{ bps}\\)", "good") +
          readout("2年债年化预期回报", "\\(" + expRet.toFixed(2) + "\\%\\)", "");

        var padL = 48, padR = 20, padT = 32, padB = 46;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var rMin = Math.max(0.002, r - 0.05), rMax = r + 0.05;
        var pMin = 1 / ((1 + r) * (1 + rMax)) * 0.99;
        var pMax = 1 / ((1 + r) * (1 + rMin)) * 1.01;
        function sx(rv) { return padL + ((rv - rMin) / (rMax - rMin)) * w; }
        function sy(pv) { return padT + h - ((pv - pMin) / (pMax - pMin)) * h; }

        var pathD = "";
        for (var i = 0; i <= 60; i++) {
          var rv = rMin + (i / 60) * (rMax - rMin);
          var pv = 1 / ((1 + r) * (1 + rv));
          pathD += (i === 0 ? "M " : "L ") + sx(rv).toFixed(1) + " " + sy(pv).toFixed(1) + " ";
        }

        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">2年期零息债价格-利率凸曲线 (弦中点严格高于曲线)</text>' +
          '<path d="' + pathD + '" fill="none" stroke="#4F46E5" stroke-width="2.4"/>' +
          '<line x1="' + sx(rd).toFixed(1) + '" y1="' + sy(pDn).toFixed(1) + '" x2="' + sx(ru).toFixed(1) + '" y2="' + sy(pUp).toFixed(1) + '" stroke="#D97706" stroke-width="1.8" stroke-dasharray="5 3"/>' +
          '<circle cx="' + sx(rd).toFixed(1) + '" cy="' + sy(pDn).toFixed(1) + '" r="4" fill="#D97706"/>' +
          '<circle cx="' + sx(ru).toFixed(1) + '" cy="' + sy(pUp).toFixed(1) + '" r="4" fill="#D97706"/>' +
          '<circle cx="' + sx(r).toFixed(1) + '" cy="' + sy(pConv).toFixed(1) + '" r="4.5" fill="#0D9488"/>' +
          '<circle cx="' + sx(r).toFixed(1) + '" cy="' + sy(pFlat).toFixed(1) + '" r="4.5" fill="#DC2626"/>' +
          '<line x1="' + sx(r).toFixed(1) + '" y1="' + sy(pConv).toFixed(1) + '" x2="' + sx(r).toFixed(1) + '" y2="' + sy(pFlat).toFixed(1) + '" stroke="#0D9488" stroke-width="2"/>' +
          '<text x="' + (sx(r) + 10).toFixed(1) + '" y="' + (sy(pConv) - 6).toFixed(1) + '" font-size="9.5" font-weight="700" fill="#0D9488">E[P]=' + pConv.toFixed(4) + '</text>' +
          '<text x="' + (sx(r) + 10).toFixed(1) + '" y="' + (sy(pFlat) + 14).toFixed(1) + '" font-size="9.5" font-weight="700" fill="#DC2626">P(E[r])=' + pFlat.toFixed(4) + '</text>' +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">詹森不等式差值 = ' + ((pConv - pFlat) * 10000).toFixed(2) + ' bps 现值 | 隐含利率下移 ' + convBps.toFixed(2) + ' bps</text>';

        el.querySelector("#s13_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };
})();
