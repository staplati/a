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

  // R14: 模型 1 / 模型 2 / Ho-Lee / Vasicek 对比与半衰期模拟器
  window.FRM_SIMULATORS[14] = {
    title: "Vasicek 均值复归路径、半衰期与波动率期限结构",
    subtitle: "调节当前利率 r0、长期中心趋势 theta 与复归速度 k，对比无漂移模型 1 与 Vasicek 收敛曲线",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s14_r0", "当前短期利率 r0 (%)", 0.5, 8.0, 0.25, 3.0, function (v) { return Number(v).toFixed(2) + "%"; }) +
        sliderHtml("s14_th", "长期中心趋势 theta (%)", 1.5, 8.0, 0.25, 5.0, function (v) { return Number(v).toFixed(2) + "%"; }) +
        sliderHtml("s14_k", "均值复归速度 k", 0.02, 0.40, 0.02, 0.10, function (v) { return Number(v).toFixed(2); }) +
        sliderHtml("s14_sig", "年化基点波动率 (bps)", 40, 200, 10, 120, function (v) { return v + " bps"; }) +
        '<div class="sim-readouts" id="s14_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s14_svg"></svg></div>' +
        "</div>";

      var ids = ["s14_r0", "s14_th", "s14_k", "s14_sig"];
      function upd() {
        var r0 = +el.querySelector("#s14_r0").value;
        var th = +el.querySelector("#s14_th").value;
        var k = +el.querySelector("#s14_k").value;
        var sig = +el.querySelector("#s14_sig").value;

        el.querySelector("#s14_r0_v").textContent = r0.toFixed(2) + "%";
        el.querySelector("#s14_th_v").textContent = th.toFixed(2) + "%";
        el.querySelector("#s14_k_v").textContent = k.toFixed(2);
        el.querySelector("#s14_sig_v").textContent = sig + " bps";

        var hl = Math.log(2) / k;
        var r8 = th + (r0 - th) * Math.exp(-k * 8);
        var vol10 = sig * Math.exp(-k * 10);

        el.querySelector("#s14_ro").innerHTML =
          readout("半衰期 ln(2)/k", "\\(" + hl.toFixed(2) + "\\text{ 年}\\)", "") +
          readout("8 年后预期利率", "\\(" + r8.toFixed(2) + "\\%\\)", "") +
          readout("10年期波动率", "\\(" + vol10.toFixed(0) + "\\text{ bps}\\)", "good") +
          readout("模型 1 10年波动率", "\\(" + sig + "\\text{ bps}\\)", "warn");

        var padL = 46, padR = 20, padT = 32, padB = 46;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var T = 20;
        function sx(t) { return padL + (t / T) * w; }
        function sy(v) { return padT + h - (v / 9) * h; }

        var pVas = "", pUp = "", pDn = "";
        for (var i = 0; i <= 40; i++) {
          var t = (i / 40) * T;
          var rt = th + (r0 - th) * Math.exp(-k * t);
          var sd = (sig / 100) * Math.sqrt((1 - Math.exp(-2 * k * t)) / (2 * k));
          pVas += (i === 0 ? "M " : "L ") + sx(t).toFixed(1) + " " + sy(rt).toFixed(1) + " ";
          pUp += (i === 0 ? "M " : "L ") + sx(t).toFixed(1) + " " + sy(clamp(rt + sd, 0, 9)).toFixed(1) + " ";
          pDn += (i === 0 ? "M " : "L ") + sx(t).toFixed(1) + " " + sy(clamp(rt - sd, 0, 9)).toFixed(1) + " ";
        }

        var thY = sy(th), r0Y = sy(r0);
        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">Vasicek 预期收敛路径与 1 倍标准差通道 (未来 20 年)</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<line x1="' + padL + '" y1="' + thY.toFixed(1) + '" x2="' + (padL + w) + '" y2="' + thY.toFixed(1) + '" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 3"/>' +
          '<line x1="' + padL + '" y1="' + r0Y.toFixed(1) + '" x2="' + (padL + w) + '" y2="' + r0Y.toFixed(1) + '" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3 3"/>' +
          '<path d="' + pUp + '" fill="none" stroke="#9333EA" stroke-width="1.1" stroke-dasharray="3 2" opacity="0.7"/>' +
          '<path d="' + pDn + '" fill="none" stroke="#9333EA" stroke-width="1.1" stroke-dasharray="3 2" opacity="0.7"/>' +
          '<path d="' + pVas + '" fill="none" stroke="#9333EA" stroke-width="2.6"/>' +
          '<text x="' + (padL + w - 4) + '" y="' + (thY - 5).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="700" fill="#0D9488">theta=' + th.toFixed(2) + '%</text>' +
          '<text x="' + padL + '" y="' + (padT + h + 16) + '" font-size="9.5" fill="#64748B">0 年</text>' +
          '<text x="255" y="' + (padT + h + 16) + '" text-anchor="middle" font-size="9.5" fill="#64748B">期限 t (年)</text>' +
          '<text x="' + (padL + w) + '" y="' + (padT + h + 16) + '" text-anchor="end" font-size="9.5" fill="#64748B">20 年</text>' +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">半衰期 = ' + hl.toFixed(2) + ' 年 | k 越大收敛越快、长期波动率压得越低</text>';

        el.querySelector("#s14_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R15: 模型 3 波动率衰减、CIR 平方根与对数正态对比模拟器
  window.FRM_SIMULATORS[15] = {
    title: "CIR 平方根 / 对数正态 / 正态波动率对比模拟器",
    subtitle: "调节当前利率水平与基点波动率基准，观察低利率区间 CIR 如何抑制波动率以防负利率",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s15_r", "观察利率水平 r (%)", 0.2, 8.0, 0.2, 1.5, function (v) { return Number(v).toFixed(1) + "%"; }) +
        sliderHtml("s15_sig", "基准年化基点波动率 (bps)", 40, 160, 10, 100, function (v) { return v + " bps"; }) +
        sliderHtml("s15_alpha", "模型 3 衰减率 alpha", 0.02, 0.25, 0.01, 0.10, function (v) { return Number(v).toFixed(2); }) +
        '<div class="sim-readouts" id="s15_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s15_svg"></svg></div>' +
        "</div>";

      var ids = ["s15_r", "s15_sig", "s15_alpha"];
      function upd() {
        var r = +el.querySelector("#s15_r").value;
        var sig = +el.querySelector("#s15_sig").value;
        var alpha = +el.querySelector("#s15_alpha").value;

        el.querySelector("#s15_r_v").textContent = r.toFixed(1) + "%";
        el.querySelector("#s15_sig_v").textContent = sig + " bps";
        el.querySelector("#s15_alpha_v").textContent = alpha.toFixed(2);

        // 在 r=4% 处对齐三类模型的基点波动率
        var cirVol = sig * Math.sqrt(r / 4.0);
        var lognVol = sig * (r / 4.0);
        var m3_10 = sig * Math.exp(-alpha * 10);

        el.querySelector("#s15_ro").innerHTML =
          readout("正态基点波动率", "\\(" + sig.toFixed(0) + "\\text{ bps}\\)", "warn") +
          readout("CIR 基点波动率", "\\(" + cirVol.toFixed(0) + "\\text{ bps}\\)", "good") +
          readout("对数正态基点波动率", "\\(" + lognVol.toFixed(0) + "\\text{ bps}\\)", "") +
          readout("模型 3 (t=10年)", "\\(" + m3_10.toFixed(0) + "\\text{ bps}\\)", "");

        var padL = 46, padR = 20, padT = 32, padB = 46;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var yMax = sig * 2.1;
        function sx(rv) { return padL + (rv / 8) * w; }
        function sy(v) { return padT + h - (clamp(v, 0, yMax) / yMax) * h; }

        var pN = "", pC = "", pL = "";
        for (var i = 0; i <= 40; i++) {
          var rv = (i / 40) * 8;
          pN += (i === 0 ? "M " : "L ") + sx(rv).toFixed(1) + " " + sy(sig).toFixed(1) + " ";
          pC += (i === 0 ? "M " : "L ") + sx(rv).toFixed(1) + " " + sy(sig * Math.sqrt(rv / 4.0)).toFixed(1) + " ";
          pL += (i === 0 ? "M " : "L ") + sx(rv).toFixed(1) + " " + sy(sig * (rv / 4.0)).toFixed(1) + " ";
        }

        var cx = sx(r);
        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">三类模型基点波动率随利率水平 r 的变化 (r=4% 处对齐)</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<path d="' + pN + '" fill="none" stroke="#64748B" stroke-width="2" stroke-dasharray="5 3"/>' +
          '<path d="' + pC + '" fill="none" stroke="#0D9488" stroke-width="2.5"/>' +
          '<path d="' + pL + '" fill="none" stroke="#9333EA" stroke-width="2.3"/>' +
          '<line x1="' + cx.toFixed(1) + '" y1="' + padT + '" x2="' + cx.toFixed(1) + '" y2="' + (padT + h) + '" stroke="#DC2626" stroke-width="1.3" stroke-dasharray="3 2"/>' +
          '<circle cx="' + cx.toFixed(1) + '" cy="' + sy(cirVol).toFixed(1) + '" r="4" fill="#0D9488"/>' +
          '<circle cx="' + cx.toFixed(1) + '" cy="' + sy(lognVol).toFixed(1) + '" r="4" fill="#9333EA"/>' +
          '<text x="' + (padL + 8) + '" y="' + (padT + 14) + '" font-size="9.5" fill="#64748B">-- 正态 (恒定)</text>' +
          '<text x="' + (padL + 8) + '" y="' + (padT + 28) + '" font-size="9.5" fill="#0D9488">— CIR (sqrt r)</text>' +
          '<text x="' + (padL + 8) + '" y="' + (padT + 42) + '" font-size="9.5" fill="#9333EA">— 对数正态 (propr)</text>' +
          '<text x="' + padL + '" y="' + (padT + h + 16) + '" font-size="9.5" fill="#64748B">0%</text>' +
          '<text x="' + sx(4).toFixed(1) + '" y="' + (padT + h + 16) + '" text-anchor="middle" font-size="9.5" fill="#64748B">4% (对齐点)</text>' +
          '<text x="' + (padL + w) + '" y="' + (padT + h + 16) + '" text-anchor="end" font-size="9.5" fill="#64748B">8%</text>' +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">r 趋近 0 时 CIR 与对数正态基点波动率归零, 阻断负利率</text>';

        el.querySelector("#s15_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R16: Gauss+ 三因子级联均值复归与驼峰型波动率模拟器
  window.FRM_SIMULATORS[16] = {
    title: "Gauss+ 三因子级联均值复归与波动率模拟器",
    subtitle: "调节短/中/长三因子初始值及长期均值 mu，直观模拟 r -> m -> l -> mu 的联动收敛",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s16_r", "短期利率 r_t (%)", 0.5, 8.0, 0.25, 2.25, function (v) { return Number(v).toFixed(2) + "%"; }) +
        sliderHtml("s16_m", "中期因子 m_t (%)", 1.0, 9.0, 0.25, 4.90, function (v) { return Number(v).toFixed(2) + "%"; }) +
        sliderHtml("s16_l", "长期因子 l_t (%)", 2.0, 11.0, 0.25, 8.30, function (v) { return Number(v).toFixed(2) + "%"; }) +
        sliderHtml("s16_ar", "短端复归率 alpha_r", 0.3, 2.0, 0.1, 1.05, function (v) { return Number(v).toFixed(2); }) +
        '<div class="sim-readouts" id="s16_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s16_svg"></svg></div>' +
        "</div>";

      var ids = ["s16_r", "s16_m", "s16_l", "s16_ar"];
      function upd() {
        var r = +el.querySelector("#s16_r").value;
        var m = +el.querySelector("#s16_m").value;
        var l = +el.querySelector("#s16_l").value;
        var ar = +el.querySelector("#s16_ar").value;
        var am = 0.64, al = 0.0165, mu = 10.5;

        el.querySelector("#s16_r_v").textContent = r.toFixed(2) + "%";
        el.querySelector("#s16_m_v").textContent = m.toFixed(2) + "%";
        el.querySelector("#s16_l_v").textContent = l.toFixed(2) + "%";
        el.querySelector("#s16_ar_v").textContent = ar.toFixed(2);

        var dr3m = -ar * (r - m) * 0.25;
        var r3m = r + dr3m;

        el.querySelector("#s16_ro").innerHTML =
          readout("3个月预期短端利率", "\\(" + r3m.toFixed(2) + "\\%\\)", "") +
          readout("短期半衰期", "\\(" + (Math.log(2) / ar).toFixed(2) + "\\text{ 年}\\)", "") +
          readout("中期半衰期", "\\(" + (Math.log(2) / am).toFixed(2) + "\\text{ 年}\\)", "") +
          readout("长期半衰期", "\\(" + (Math.log(2) / al).toFixed(1) + "\\text{ 年}\\)", "warn");

        var padL = 46, padR = 20, padT = 32, padB = 46;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var T = 8, dt = 0.1, N = Math.round(T / dt);
        function sx(t) { return padL + (t / T) * w; }
        function sy(v) { return padT + h - (clamp(v, 0, 12) / 12) * h; }

        var cr = r, cm = m, clv = l;
        var pR = "", pM = "", pL = "";
        for (var i = 0; i <= N; i++) {
          var t = i * dt;
          pR += (i === 0 ? "M " : "L ") + sx(t).toFixed(1) + " " + sy(cr).toFixed(1) + " ";
          pM += (i === 0 ? "M " : "L ") + sx(t).toFixed(1) + " " + sy(cm).toFixed(1) + " ";
          pL += (i === 0 ? "M " : "L ") + sx(t).toFixed(1) + " " + sy(clv).toFixed(1) + " ";
          var nr = cr - ar * (cr - cm) * dt;
          var nm = cm - am * (cm - clv) * dt;
          var nl = clv - al * (clv - mu) * dt;
          cr = nr; cm = nm; clv = nl;
        }

        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">Gauss+ 三因子预期级联收敛 (r -> m -> l -> 10.5%)</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<path d="' + pL + '" fill="none" stroke="#9333EA" stroke-width="2.2" stroke-dasharray="5 3"/>' +
          '<path d="' + pM + '" fill="none" stroke="#D97706" stroke-width="2.2"/>' +
          '<path d="' + pR + '" fill="none" stroke="#0D9488" stroke-width="2.6"/>' +
          '<text x="' + (padL + 8) + '" y="' + (padT + 14) + '" font-size="9.5" font-weight="700" fill="#9333EA">-- 长期因子 l</text>' +
          '<text x="' + (padL + 95) + '" y="' + (padT + 14) + '" font-size="9.5" font-weight="700" fill="#D97706">— 中期因子 m</text>' +
          '<text x="' + (padL + 185) + '" y="' + (padT + 14) + '" font-size="9.5" font-weight="700" fill="#0D9488">— 短期利率 r</text>' +
          '<text x="' + padL + '" y="' + (padT + h + 16) + '" font-size="9.5" fill="#64748B">0 年</text>' +
          '<text x="255" y="' + (padT + h + 16) + '" text-anchor="middle" font-size="9.5" fill="#64748B">预测期限 t (年)</text>' +
          '<text x="' + (padL + w) + '" y="' + (padT + h + 16) + '" text-anchor="end" font-size="9.5" fill="#64748B">8 年</text>' +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">央行钉住短端使波动率呈典型“驼峰型”期限结构</text>';

        el.querySelector("#s16_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R17: 隐含波动率微笑 / 假笑 / 皱眉模拟器
  window.FRM_SIMULATORS[17] = {
    title: "隐含波动率微笑 / 假笑 / 皱眉曲线模拟器",
    subtitle: "切换市场形态 (1=外汇微笑, 2=股票假笑, 3=跳跃皱眉) 并调节弯曲强度，观察隐含分布尾部变化",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s17_mode", "形态 (1=FX微笑 2=股票假笑 3=皱眉)", 1, 3, 1, 2, function (v) {
          return v == 1 ? "外汇微笑" : (v == 2 ? "股票假笑" : "跳跃皱眉");
        }) +
        sliderHtml("s17_curv", "微笑/倾斜强度", 0.5, 2.0, 0.1, 1.0, function (v) { return Number(v).toFixed(1) + "x"; }) +
        sliderHtml("s17_atm", "平值波动率 ATM (%)", 10, 35, 1, 20, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s17_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s17_svg"></svg></div>' +
        "</div>";

      var ids = ["s17_mode", "s17_curv", "s17_atm"];
      function upd() {
        var mode = +el.querySelector("#s17_mode").value;
        var curv = +el.querySelector("#s17_curv").value;
        var atm = +el.querySelector("#s17_atm").value;

        var modeName = mode === 1 ? "外汇微笑" : (mode === 2 ? "股票假笑" : "跳跃皱眉");
        el.querySelector("#s17_mode_v").textContent = modeName;
        el.querySelector("#s17_curv_v").textContent = curv.toFixed(1) + "x";
        el.querySelector("#s17_atm_v").textContent = atm + "%";

        function ivAt(m) {
          var x = m - 1.0;
          if (mode === 1) return atm + 220 * curv * x * x;
          if (mode === 2) return atm - 42 * curv * x + 120 * curv * x * x;
          return atm + 18 * curv * Math.exp(-38 * x * x) - 10 * curv * x * x * 10;
        }

        var ivLo = ivAt(0.85), ivHi = ivAt(1.15);
        var tailNote = mode === 1 ? "左肥右肥 (双尾偏厚)" : (mode === 2 ? "左肥右瘦 (防崩盘偏斜)" : "双峰跳跃分布");
        var bsmErr = mode === 1 ? "低估虚值看涨/看跌" : (mode === 2 ? "高估虚值看涨, 低估虚值看跌" : "低估平值区间");

        el.querySelector("#s17_ro").innerHTML =
          readout("K/S0=0.85 波动率", "\\(" + ivLo.toFixed(1) + "\\%\\)", "") +
          readout("K/S0=1.15 波动率", "\\(" + ivHi.toFixed(1) + "\\%\\)", "") +
          readout("隐含分布特征", tailNote, "warn") +
          readout("BSM 平值估值偏差", bsmErr, "");

        var padL = 46, padR = 20, padT = 34, padB = 46;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var yMin = Math.max(0, atm - 10), yMax = atm + 22;
        function sx(m) { return padL + ((m - 0.75) / 0.5) * w; }
        function sy(v) { return padT + h - ((clamp(v, yMin, yMax) - yMin) / (yMax - yMin)) * h; }

        var pIV = "";
        for (var i = 0; i <= 60; i++) {
          var mv = 0.75 + (i / 60) * 0.5;
          pIV += (i === 0 ? "M " : "L ") + sx(mv).toFixed(1) + " " + sy(ivAt(mv)).toFixed(1) + " ";
        }

        var atmY = sy(atm);
        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">' + modeName + ': 隐含波动率 IV vs 执行价比率 K/S0</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<line x1="' + padL + '" y1="' + atmY.toFixed(1) + '" x2="' + (padL + w) + '" y2="' + atmY.toFixed(1) + '" stroke="#64748B" stroke-width="1.3" stroke-dasharray="5 3"/>' +
          '<path d="' + pIV + '" fill="none" stroke="#9333EA" stroke-width="2.8"/>' +
          '<circle cx="' + sx(1.0).toFixed(1) + '" cy="' + sy(ivAt(1.0)).toFixed(1) + '" r="4.5" fill="#DC2626"/>' +
          '<text x="' + (padL + w - 4) + '" y="' + (atmY - 5).toFixed(1) + '" text-anchor="end" font-size="9.5" fill="#64748B">BSM 恒定 ATM=' + atm + '%</text>' +
          '<text x="' + padL + '" y="' + (padT + h + 16) + '" font-size="9.5" fill="#64748B">0.75</text>' +
          '<text x="' + sx(1.0).toFixed(1) + '" y="' + (padT + h + 16) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DC2626">1.00 (ATM)</text>' +
          '<text x="' + (padL + w) + '" y="' + (padT + h + 16) + '" text-anchor="end" font-size="9.5" fill="#64748B">1.25</text>' +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">隐含分布: ' + tailNote + ' | ' + bsmErr + '</text>';

        el.querySelector("#s17_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R18: FRTB 五档流动性期限 ES 瀑布与 PLA 双指标模拟器
  window.FRM_SIMULATORS[18] = {
    title: "FRTB 五档流动性期限 ES 瀑布与 PLA 判定模拟器",
    subtitle: "调节基准 10 天 ES、非流动敞口占比及损益归因双指标 (Spearman / KS)，判定交易台灯区",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s18_es10", "基础 10天 97.5% ES (百万)", 20, 150, 5, 60, function (v) { return v + "M"; }) +
        sliderHtml("s18_ill", "高流动性期限(60/120天)占比 (%)", 0, 60, 5, 25, function (v) { return v + "%"; }) +
        sliderHtml("s18_sp", "PLA Spearman 相关系数", 0.50, 0.98, 0.02, 0.84, function (v) { return Number(v).toFixed(2); }) +
        sliderHtml("s18_ks", "PLA KS 统计量", 0.02, 0.25, 0.01, 0.08, function (v) { return Number(v).toFixed(2); }) +
        '<div class="sim-readouts" id="s18_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s18_svg"></svg></div>' +
        "</div>";

      var ids = ["s18_es10", "s18_ill", "s18_sp", "s18_ks"];
      function upd() {
        var es10 = +el.querySelector("#s18_es10").value;
        var illPct = +el.querySelector("#s18_ill").value / 100;
        var sp = +el.querySelector("#s18_sp").value;
        var ks = +el.querySelector("#s18_ks").value;

        el.querySelector("#s18_es10_v").textContent = es10 + "M";
        el.querySelector("#s18_ill_v").textContent = (illPct * 100).toFixed(0) + "%";
        el.querySelector("#s18_sp_v").textContent = sp.toFixed(2);
        el.querySelector("#s18_ks_v").textContent = ks.toFixed(2);

        // FRTB 5 档权重近似缩放: sqrt( (LH_j - LH_{j-1}) / 10 )
        var w10 = 1 - illPct;
        var d1 = es10 * Math.sqrt(1);
        var d2 = es10 * (w10 * 0.35 + illPct * 0.45) * Math.sqrt((20 - 10) / 10) * 0.25;
        var d3 = es10 * (w10 * 0.20 + illPct * 0.55) * Math.sqrt((40 - 20) / 10) * 0.22;
        var d4 = es10 * illPct * Math.sqrt((60 - 40) / 10) * 0.38;
        var d5 = es10 * illPct * Math.sqrt((120 - 60) / 10) * 0.28;
        var totalES = d1 + d2 + d3 + d4 + d5;
        var mult = totalES / es10;

        var pla = "绿灯 (保留 IMA)";
        var pCls = "good";
        if (sp < 0.70 || ks > 0.12) { pla = "红灯 (退回 SA)"; pCls = "bad"; }
        else if (sp < 0.80 || ks > 0.09) { pla = "黄灯 (资本附加)"; pCls = "warn"; }

        el.querySelector("#s18_ro").innerHTML =
          readout("基础 10天 ES", "\\(" + es10.toFixed(1) + "\\text{ M}\\)", "") +
          readout("期限调整总 ES", "\\(" + totalES.toFixed(1) + "\\text{ M}\\)", "bad") +
          readout("FRTB 放大倍数", "\\(" + mult.toFixed(2) + "\\times\\)", "warn") +
          readout("PLA 判定结果", pla, pCls);

        var items = [
          { lbl: "10天基准", v: d1, col: "#4F46E5" },
          { lbl: "+20天", v: d2, col: "#0D9488" },
          { lbl: "+40天", v: d3, col: "#D97706" },
          { lbl: "+60天", v: d4, col: "#EA580C" },
          { lbl: "+120天", v: d5, col: "#DC2626" },
          { lbl: "总ES", v: totalES, col: "#7E22CE" }
        ];
        var maxV = Math.max(totalES, 50) * 1.18;
        var padL = 42, padR = 16, padT = 32, padB = 46;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var slot = w / items.length;
        var run = 0;

        var bars = "";
        items.forEach(function (it, i) {
          var isTotal = i === items.length - 1;
          var topVal = isTotal ? it.v : (run + it.v);
          var bh = (it.v / maxV) * h;
          var y = padT + h - (topVal / maxV) * h;
          var x = padL + i * slot + 8;
          var bw = slot - 16;
          bars +=
            '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(2, bh).toFixed(1) + '" rx="4" fill="' + it.col + '" opacity="0.88"/>' +
            '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (y - 5).toFixed(1) + '" text-anchor="middle" font-size="9.2" font-weight="700" fill="' + it.col + '">' + it.v.toFixed(1) + '</text>' +
            '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (padT + h + 15) + '" text-anchor="middle" font-size="9.2" font-weight="600" fill="#334155">' + it.lbl + '</text>';
          if (!isTotal) run += it.v;
        });

        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">FRTB 五档流动性期限 ES 叠加瀑布图 (百万美元)</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          bars +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">PLA: Spearman=' + sp.toFixed(2) + ', KS=' + ks.toFixed(2) + ' -> ' + pla + '</text>';

        el.querySelector("#s18_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };
})();
