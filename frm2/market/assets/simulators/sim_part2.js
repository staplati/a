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

  function logGamma(n) {
    var s = 0;
    for (var i = 2; i <= n; i++) s += Math.log(i);
    return s;
  }

  function binomPmf(T, k, p) {
    if (k < 0 || k > T) return 0;
    var lp = logGamma(T) - logGamma(k) - logGamma(T - k) + k * Math.log(p) + (T - k) * Math.log(1 - p);
    return Math.exp(lp);
  }

  // R4: Kupiec LR、z 检验与巴塞尔红黄绿灯模拟器
  window.FRM_SIMULATORS[4] = {
    title: "VaR 回测 Kupiec LR、z 检验与巴塞尔红黄绿灯模拟器",
    subtitle: "调节样本天数 T、VaR 置信水平与观察例外数 N，检验统计显著性与监管附加乘数 k",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s4_T", "回测样本天数 T", 250, 1000, 50, 250, function (v) { return v + " 天"; }) +
        sliderHtml("s4_cl", "VaR 置信水平 (%)", 95, 99, 1, 99, function (v) { return v + "%"; }) +
        sliderHtml("s4_N", "实际观察例外数 N", 0, 25, 1, 5, function (v) { return v + " 次"; }) +
        '<div class="sim-readouts" id="s4_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s4_svg"></svg></div>' +
        "</div>";

      var ids = ["s4_T", "s4_cl", "s4_N"];
      function upd() {
        var T = +el.querySelector("#s4_T").value;
        var cl = +el.querySelector("#s4_cl").value;
        var N = +el.querySelector("#s4_N").value;

        el.querySelector("#s4_T_v").textContent = T + " 天";
        el.querySelector("#s4_cl_v").textContent = cl + "%";
        el.querySelector("#s4_N_v").textContent = N + " 次";

        var p = (100 - cl) / 100;
        var expN = T * p;
        var sd = Math.sqrt(T * p * (1 - p));
        var z = (N - expN) / sd;
        var failRate = (N / T) * 100;

        var lr = 0;
        if (N === 0) {
          lr = -2 * T * Math.log(1 - p);
        } else if (N >= T) {
          lr = 99;
        } else {
          var phat = N / T;
          lr = -2 * ((T - N) * Math.log(1 - p) + N * Math.log(p) - (T - N) * Math.log(1 - phat) - N * Math.log(phat));
        }

        var nScaled = Math.round(N * 250 / T);
        var zone = nScaled <= 4 ? "绿灯区 (k=0)" : (nScaled <= 9 ? "黄灯区 (k=0.4~0.85)" : "红灯区 (k=1.0)");
        var zCls = nScaled <= 4 ? "good" : (nScaled <= 9 ? "warn" : "bad");

        el.querySelector("#s4_ro").innerHTML =
          readout("失败率 / 期望例外", "\\(" + failRate.toFixed(2) + "\\% / " + expN.toFixed(1) + "\\)", "") +
          readout("正态 z 统计量", "\\(" + z.toFixed(2) + "\\)", Math.abs(z) > 1.96 ? "bad" : "good") +
          readout("Kupiec LR (95%>3.84)", "\\(" + lr.toFixed(2) + "\\)", lr > 3.84 ? "bad" : "good") +
          readout("折合250天分区", zone, zCls);

        var kMax = Math.max(20, Math.ceil(expN + 4 * sd), N + 2);
        var kStart = Math.max(0, Math.floor(expN - 3.5 * sd));
        var count = kMax - kStart + 1;
        var maxP = 0.01;
        var probs = [];
        for (var k = kStart; k <= kMax; k++) {
          var pk = binomPmf(T, k, p);
          probs.push({ k: k, p: pk });
          if (pk > maxP) maxP = pk;
        }

        var padL = 38, padR = 16, padT = 32, padB = 46;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var bw = w / count;

        var bars = "";
        probs.forEach(function (it, idx) {
          var bh = (it.p / (maxP * 1.12)) * h;
          var x = padL + idx * bw + 1;
          var y = padT + h - bh;
          var isCur = it.k === N;
          var col = isCur ? "#DC2626" : (Math.abs(it.k - expN) > 1.96 * sd ? "#F59E0B" : "#0D9488");
          bars += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + Math.max(2, bw - 2).toFixed(1) + '" height="' + Math.max(1, bh).toFixed(1) + '" fill="' + col + '" opacity="' + (isCur ? "1" : "0.75") + '" rx="1.5"/>';
          if (count <= 26 || idx % 2 === 0 || isCur) {
            bars += '<text x="' + (x + Math.max(1, (bw - 2) / 2)).toFixed(1) + '" y="' + (padT + h + 13) + '" text-anchor="middle" font-size="8.5" fill="' + (isCur ? "#DC2626" : "#64748B") + '" font-weight="' + (isCur ? "700" : "400") + '">' + it.k + '</text>';
          }
        });

        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">二项分布例外次数分布 (红=观察值 N=' + N + ', 橙=95%拒绝域)</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          bars +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">LR=' + lr.toFixed(2) + (lr > 3.84 ? " > 3.84 (拒绝模型)" : " <= 3.84 (未能拒绝)") + ' | E[N]=' + expN.toFixed(1) + ', SD=' + sd.toFixed(2) + '</text>';

        el.querySelector("#s4_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R5: 固定收益三大映射法对比模拟器
  window.FRM_SIMULATORS[5] = {
    title: "固定收益三大映射法 VaR 对比模拟器",
    subtitle: "调节组合票息率、到期期限与跨期相关系数 rho，对比本金、久期、非分散化与分散化现金流映射",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s5_c", "票息率 (%)", 1, 10, 0.5, 6, function (v) { return Number(v).toFixed(1) + "%"; }) +
        sliderHtml("s5_mat", "债券到期期限 (年)", 2, 10, 1, 5, function (v) { return v + " 年"; }) +
        sliderHtml("s5_rho", "跨期零息率相关系数 rho", 0.1, 1.0, 0.05, 0.65, function (v) { return Number(v).toFixed(2); }) +
        sliderHtml("s5_vol", "收益率年波动率 (bps)", 30, 150, 10, 80, function (v) { return v + " bps"; }) +
        '<div class="sim-readouts" id="s5_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s5_svg"></svg></div>' +
        "</div>";

      var ids = ["s5_c", "s5_mat", "s5_rho", "s5_vol"];
      function upd() {
        var c = +el.querySelector("#s5_c").value / 100;
        var M = +el.querySelector("#s5_mat").value;
        var rho = +el.querySelector("#s5_rho").value;
        var yVol = +el.querySelector("#s5_vol").value / 10000;
        var y = 0.04;
        var z = 2.3263;

        el.querySelector("#s5_c_v").textContent = (c * 100).toFixed(1) + "%";
        el.querySelector("#s5_mat_v").textContent = M + " 年";
        el.querySelector("#s5_rho_v").textContent = rho.toFixed(2);
        el.querySelector("#s5_vol_v").textContent = (yVol * 10000).toFixed(0) + " bps";

        // 现金流折现 (面值100M)
        var pvs = [];
        var vars = [];
        var sumPV = 0;
        var sumWT = 0;
        for (var t = 1; t <= M; t++) {
          var cf = (t === M ? 100 : 0) + 100 * c;
          var pv = cf / Math.pow(1 + y, t);
          pvs.push(pv);
          vars.push(pv * (t / (1 + y)) * yVol * z);
          sumPV += pv;
          sumWT += pv * t;
        }
        var macD = sumWT / sumPV;
        var varPrincipal = sumPV * (M / (1 + y)) * yVol * z;
        var varDuration = sumPV * (macD / (1 + y)) * yVol * z;
        var varUndiv = vars.reduce(function (a, b) { return a + b; }, 0);
        var v2 = 0;
        for (var i = 0; i < M; i++) {
          for (var j = 0; j < M; j++) {
            var corr = i === j ? 1 : Math.pow(rho, Math.abs(i - j));
            v2 += vars[i] * vars[j] * corr;
          }
        }
        var varDiv = Math.sqrt(Math.max(0, v2));

        el.querySelector("#s5_ro").innerHTML =
          readout("组合久期 / 市值", "\\(" + macD.toFixed(2) + "\\text{ 年} / " + sumPV.toFixed(1) + "M\\)", "") +
          readout("本金映射 VaR", "\\(" + varPrincipal.toFixed(2) + "\\text{ M}\\)", "bad") +
          readout("久期映射 VaR", "\\(" + varDuration.toFixed(2) + "\\text{ M}\\)", "warn") +
          readout("分散化现金流 VaR", "\\(" + varDiv.toFixed(2) + "\\text{ M}\\)", "good");

        var items = [
          { lbl: "本金映射", v: varPrincipal, col: "#DC2626" },
          { lbl: "非分散化CF", v: varUndiv, col: "#F59E0B" },
          { lbl: "久期映射", v: varDuration, col: "#4F46E5" },
          { lbl: "分散化CF", v: varDiv, col: "#0D9488" }
        ];
        var maxV = Math.max(varPrincipal, varUndiv, varDuration, varDiv, 1) * 1.18;
        var padL = 52, padR = 24, padT = 36, padB = 50;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var slot = w / items.length;

        var bars = "";
        items.forEach(function (it, idx) {
          var bh = (it.v / maxV) * h;
          var x = padL + idx * slot + 18;
          var bw = slot - 36;
          var y0 = padT + h - bh;
          bars +=
            '<rect x="' + x.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="5" fill="' + it.col + '" opacity="0.88"/>' +
            '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (y0 - 6).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + it.col + '">' + it.v.toFixed(2) + 'M</text>' +
            '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (padT + h + 18) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">' + it.lbl + '</text>';
        });

        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">99% 组合 VaR 比较 (本金 vs 久期 vs 现金流映射)</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          bars +
          '<text x="240" y="271" text-anchor="middle" font-size="10" fill="#475569">分散化节余: ' + (varUndiv - varDiv).toFixed(2) + 'M (rho=' + rho.toFixed(2) + ', 票息越高本金映射高估越明显)</text>';

        el.querySelector("#s5_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R6: VaR 置信区间宽度 (HS vs FHS-GARCH) 与边际 VaR 模拟器
  window.FRM_SIMULATORS[6] = {
    title: "VaR 置信区间 (HS vs FHS-GARCH) 模拟器",
    subtitle: "调节样本长度 T 与市场压力倍数，对比传统 HS 与滤波历史模拟 (FHS) 的估计不确定性",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s6_T", "样本天数 T", 250, 2000, 50, 500, function (v) { return v + " 天"; }) +
        sliderHtml("s6_stress", "市场压力波动倍数", 0.8, 3.0, 0.1, 1.5, function (v) { return Number(v).toFixed(1) + "x"; }) +
        sliderHtml("s6_w", "重点头寸权重 (%)", 10, 80, 5, 35, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s6_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s6_svg"></svg></div>' +
        "</div>";

      var ids = ["s6_T", "s6_stress", "s6_w"];
      function upd() {
        var T = +el.querySelector("#s6_T").value;
        var st = +el.querySelector("#s6_stress").value;
        var wPct = +el.querySelector("#s6_w").value / 100;

        el.querySelector("#s6_T_v").textContent = T + " 天";
        el.querySelector("#s6_stress_v").textContent = st.toFixed(1) + "x";
        el.querySelector("#s6_w_v").textContent = (wPct * 100).toFixed(0) + "%";

        var baseVar = 2.33 * st;
        var seScale = Math.sqrt(500 / T);
        var hsLo = Math.max(0.4, baseVar - 0.55 * seScale * Math.pow(st, 0.8));
        var hsHi = baseVar + 1.05 * seScale * Math.pow(st, 1.05);
        var fhsLo = Math.max(0.5, baseVar - 0.30 * seScale * st * 0.65);
        var fhsHi = baseVar + 0.42 * seScale * st * 0.65;
        var margVar = baseVar * (0.4 + 0.9 * wPct);

        el.querySelector("#s6_ro").innerHTML =
          readout("HS 95% 区间宽度", "\\(" + (hsHi - hsLo).toFixed(2) + "\\%\\)", "bad") +
          readout("FHS 95% 区间宽度", "\\(" + (fhsHi - fhsLo).toFixed(2) + "\\%\\)", "good") +
          readout("非对称偏度 (上/下臂)", "\\(" + ((hsHi - baseVar) / Math.max(0.05, baseVar - hsLo)).toFixed(2) + "\\times\\)", "warn") +
          readout("估算边际 VaR", "\\(" + margVar.toFixed(2) + "\\%\\)", "");

        var padL = 70, padR = 28, padT = 40, padB = 56;
        var w = 480 - padL - padR;
        var xMax = Math.max(hsHi * 1.15, 6);
        function sx(v) { return padL + (clamp(v, 0, xMax) / xMax) * w; }

        var yHS = 105, yFHS = 185;
        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">1天 99% VaR 非对称置信区间宽度对比 (T=' + T + ')</text>' +
          '<line x1="' + padL + '" y1="' + (280 - padB) + '" x2="' + (padL + w) + '" y2="' + (280 - padB) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<text x="16" y="' + (yHS + 4) + '" font-size="10.5" font-weight="700" fill="#DC2626">传统 HS</text>' +
          '<line x1="' + sx(hsLo).toFixed(1) + '" y1="' + yHS + '" x2="' + sx(hsHi).toFixed(1) + '" y2="' + yHS + '" stroke="#DC2626" stroke-width="6" stroke-linecap="round" opacity="0.35"/>' +
          '<circle cx="' + sx(hsLo).toFixed(1) + '" cy="' + yHS + '" r="4" fill="#DC2626"/>' +
          '<circle cx="' + sx(hsHi).toFixed(1) + '" cy="' + yHS + '" r="4" fill="#DC2626"/>' +
          '<circle cx="' + sx(baseVar).toFixed(1) + '" cy="' + yHS + '" r="5.5" fill="#991B1B"/>' +
          '<text x="' + sx(hsLo).toFixed(1) + '" y="' + (yHS - 12) + '" text-anchor="middle" font-size="9.5" fill="#DC2626">' + hsLo.toFixed(2) + '%</text>' +
          '<text x="' + sx(baseVar).toFixed(1) + '" y="' + (yHS + 22) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991B1B">点估计 ' + baseVar.toFixed(2) + '%</text>' +
          '<text x="' + sx(hsHi).toFixed(1) + '" y="' + (yHS - 12) + '" text-anchor="middle" font-size="9.5" fill="#DC2626">' + hsHi.toFixed(2) + '%</text>' +
          '<text x="16" y="' + (yFHS + 4) + '" font-size="10.5" font-weight="700" fill="#0D9488">FHS-GARCH</text>' +
          '<line x1="' + sx(fhsLo).toFixed(1) + '" y1="' + yFHS + '" x2="' + sx(fhsHi).toFixed(1) + '" y2="' + yFHS + '" stroke="#0D9488" stroke-width="6" stroke-linecap="round" opacity="0.35"/>' +
          '<circle cx="' + sx(fhsLo).toFixed(1) + '" cy="' + yFHS + '" r="4" fill="#0D9488"/>' +
          '<circle cx="' + sx(fhsHi).toFixed(1) + '" cy="' + yFHS + '" r="4" fill="#0D9488"/>' +
          '<circle cx="' + sx(baseVar).toFixed(1) + '" cy="' + yFHS + '" r="5.5" fill="#115E59"/>' +
          '<text x="' + sx(fhsLo).toFixed(1) + '" y="' + (yFHS - 12) + '" text-anchor="middle" font-size="9.5" fill="#0D9488">' + fhsLo.toFixed(2) + '%</text>' +
          '<text x="' + sx(fhsHi).toFixed(1) + '" y="' + (yFHS - 12) + '" text-anchor="middle" font-size="9.5" fill="#0D9488">' + fhsHi.toFixed(2) + '%</text>' +
          '<text x="' + padL + '" y="' + (280 - padB + 16) + '" font-size="9.5" fill="#64748B">0%</text>' +
          '<text x="' + (padL + w) + '" y="' + (280 - padB + 16) + '" text-anchor="end" font-size="9.5" fill="#64748B">' + xMax.toFixed(1) + '%</text>' +
          '<text x="240" y="268" text-anchor="middle" font-size="10" fill="#475569">压力时期 HS 置信区间显著变宽且右偏, FHS 滤波波动率后估计效率更高</text>';

        el.querySelector("#s6_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R7: PIT 概率积分变换直方图与误设诊断模拟器
  window.FRM_SIMULATORS[7] = {
    title: "PIT 10 分位直方图与模型误设诊断模拟器",
    subtitle: "调节模型预测波动率与真实波动率之比及偏度偏误，实时识别校准良好 / 保守驼峰 / 激进 U 型",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s7_ratio", "模型波动率 / 真实波动率", 0.6, 1.5, 0.05, 1.0, function (v) { return Number(v).toFixed(2) + "x"; }) +
        sliderHtml("s7_skew", "均值/偏度偏移", -0.35, 0.35, 0.05, 0.0, function (v) { return Number(v).toFixed(2); }) +
        '<div class="sim-readouts" id="s7_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s7_svg"></svg></div>' +
        "</div>";

      var ids = ["s7_ratio", "s7_skew"];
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

      function upd() {
        var r = +el.querySelector("#s7_ratio").value;
        var sk = +el.querySelector("#s7_skew").value;

        el.querySelector("#s7_ratio_v").textContent = r.toFixed(2) + "x";
        el.querySelector("#s7_skew_v").textContent = sk.toFixed(2);

        // 计算 10 个 decile 的理论 PIT 占比
        var bins = [];
        var cumModel = 0, cumTrue = 0, ksD = 0;
        for (var b = 0; b < 10; b++) {
          var u0 = b === 0 ? 0.0001 : b / 10;
          var u1 = b === 9 ? 0.9999 : (b + 1) / 10;
          var x0 = r * normInv(u0) + sk;
          var x1 = r * normInv(u1) + sk;
          var prob = normCdf(x1) - normCdf(x0);
          bins.push(prob * 100);
          cumModel += 0.1;
          cumTrue += prob;
          ksD = Math.max(ksD, Math.abs(cumTrue - cumModel));
        }

        var diag = "校准良好 (近似均匀)";
        var dCls = "good";
        if (r < 0.88) { diag = "激进误设 (U型/低估尾部)"; dCls = "bad"; }
        else if (r > 1.15) { diag = "保守误设 (驼峰/高估风险)"; dCls = "warn"; }
        else if (Math.abs(sk) >= 0.15) { diag = "位置偏斜 (分布偏移)"; dCls = "warn"; }

        el.querySelector("#s7_ro").innerHTML =
          readout("KS 最大偏差 D", "\\(" + ksD.toFixed(3) + "\\)", ksD > 0.08 ? "bad" : "good") +
          readout("左尾桶 [0,0.1]", "\\(" + bins[0].toFixed(1) + "\\%\\)", bins[0] > 14 ? "bad" : "") +
          readout("右尾桶 [0.9,1]", "\\(" + bins[9].toFixed(1) + "\\%\\)", bins[9] > 14 ? "bad" : "") +
          readout("形态诊断", diag, dCls);

        var padL = 42, padR = 16, padT = 32, padB = 46;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var maxB = Math.max(25, Math.max.apply(null, bins) * 1.15);
        var bw = w / 10;
        var unifY = padT + h - (10 / maxB) * h;

        var bars = "";
        bins.forEach(function (pct, i) {
          var bh = (pct / maxB) * h;
          var x = padL + i * bw + 4;
          var y = padT + h - bh;
          var col = (i === 0 || i === 9) && pct > 13 ? "#DC2626" : "#0D9488";
          if (r > 1.15 && i >= 3 && i <= 6) col = "#D97706";
          bars +=
            '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (bw - 8).toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="3" fill="' + col + '" opacity="0.82"/>' +
            '<text x="' + (x + (bw - 8) / 2).toFixed(1) + '" y="' + (y - 4).toFixed(1) + '" text-anchor="middle" font-size="8.5" fill="#334155">' + pct.toFixed(1) + '</text>' +
            '<text x="' + (x + (bw - 8) / 2).toFixed(1) + '" y="' + (padT + h + 14) + '" text-anchor="middle" font-size="8.5" fill="#64748B">0.' + i + '</text>';
        });

        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">PIT 10 分位直方图 (虚线 = 标准均匀分布 10%)</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          bars +
          '<line x1="' + padL + '" y1="' + unifY.toFixed(1) + '" x2="' + (padL + w) + '" y2="' + unifY.toFixed(1) + '" stroke="#1E293B" stroke-width="1.6" stroke-dasharray="5 3"/>' +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">诊断: ' + diag + ' | KS 统计量 D = ' + ksD.toFixed(3) + '</text>';

        el.querySelector("#s7_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };
})();
