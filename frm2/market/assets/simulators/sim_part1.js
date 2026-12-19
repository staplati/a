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

  function stdNormPdf(z) {
    return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
  }

  function zCrit(clPct) {
    if (clPct >= 99.5) return 2.576;
    if (clPct >= 99) return 2.3263;
    if (clPct >= 98) return 2.0537;
    if (clPct >= 97.5) return 1.96;
    if (clPct >= 96) return 1.7507;
    return 1.6449;
  }

  function esFactor(clPct) {
    var z = zCrit(clPct);
    var tail = 1 - clPct / 100;
    return stdNormPdf(z) / tail;
  }

  // R1: 正态 vs 对数正态 VaR 与 ES 尾部切片模拟器
  window.FRM_SIMULATORS[1] = {
    title: "正态 vs 对数正态 VaR 与 ES 尾部切片模拟器",
    subtitle: "调节组合市值、预期收益、波动率、置信水平与持有期，对比正态与对数正态 VaR 及 ES 尾部平均",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s1_val", "组合当前市值 (百万)", 1, 200, 1, 100, function (v) { return v + "M"; }) +
        sliderHtml("s1_mu", "年化预期回报率 (%)", -10, 25, 1, 10, function (v) { return v + "%"; }) +
        sliderHtml("s1_sig", "年化波动率 (%)", 5, 60, 1, 40, function (v) { return v + "%"; }) +
        sliderHtml("s1_cl", "置信水平 (%)", 95, 99, 0.5, 95, function (v) { return Number(v).toFixed(1) + "%"; }) +
        sliderHtml("s1_days", "持有期 (交易日/252)", 1, 252, 1, 252, function (v) { return v + " 天"; }) +
        '<div class="sim-readouts" id="s1_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s1_svg"></svg></div>' +
        "</div>";

      var ids = ["s1_val", "s1_mu", "s1_sig", "s1_cl", "s1_days"];
      function upd() {
        var V = +el.querySelector("#s1_val").value;
        var muA = +el.querySelector("#s1_mu").value / 100;
        var sigA = +el.querySelector("#s1_sig").value / 100;
        var cl = +el.querySelector("#s1_cl").value;
        var days = +el.querySelector("#s1_days").value;

        el.querySelector("#s1_val_v").textContent = V + "M";
        el.querySelector("#s1_mu_v").textContent = (muA * 100).toFixed(0) + "%";
        el.querySelector("#s1_sig_v").textContent = (sigA * 100).toFixed(0) + "%";
        el.querySelector("#s1_cl_v").textContent = cl.toFixed(1) + "%";
        el.querySelector("#s1_days_v").textContent = days + " 天";

        var t = days / 252;
        var muT = muA * t;
        var sigT = sigA * Math.sqrt(t);
        var z = zCrit(cl);
        var ef = esFactor(cl);

        var varN = V * (-muT + z * sigT);
        var varLN = V * (1 - Math.exp(muT - z * sigT));
        var esN = V * (-muT + ef * sigT);
        var diff = varN - varLN;

        el.querySelector("#s1_ro").innerHTML =
          readout("正态 VaR", "\\(" + varN.toFixed(2) + "\\text{ M}\\)", varN > V * 0.4 ? "bad" : "") +
          readout("对数正态 VaR", "\\(" + varLN.toFixed(2) + "\\text{ M}\\)", "") +
          readout("正态 ES", "\\(" + esN.toFixed(2) + "\\text{ M}\\)", "bad") +
          readout("正态 - 对数正态", "\\(" + diff.toFixed(2) + "\\text{ M}\\)", diff > 0 ? "warn" : "");

        var padL = 44, padR = 20, padT = 30, padB = 42;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var minZ = -3.8, maxZ = 3.8;
        function sx(zv) { return padL + ((zv - minZ) / (maxZ - minZ)) * w; }
        function sy(pv) { return padT + h - (pv / 0.44) * h; }

        var pathD = "";
        var fillD = "M " + sx(z).toFixed(1) + " " + (padT + h).toFixed(1);
        for (var i = 0; i <= 120; i++) {
          var zv = minZ + (i / 120) * (maxZ - minZ);
          var pv = stdNormPdf(zv);
          pathD += (i === 0 ? "M " : "L ") + sx(zv).toFixed(1) + " " + sy(pv).toFixed(1) + " ";
          if (zv >= z) {
            fillD += " L " + sx(zv).toFixed(1) + " " + sy(pv).toFixed(1);
          }
        }
        fillD += " L " + sx(maxZ).toFixed(1) + " " + (padT + h).toFixed(1) + " Z";

        var vx = sx(z);
        var ex = sx(Math.min(maxZ - 0.1, ef));
        var lnx = sx(clamp((varLN / V + muT) / Math.max(0.0001, sigT), minZ + 0.1, maxZ - 0.1));

        var barY = padT + h + 16;
        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">标准化损失分布: 正态 VaR / ES 与对数正态 VaR 位置对比</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<path d="' + fillD + '" fill="rgba(220,38,38,0.22)"/>' +
          '<path d="' + pathD + '" fill="none" stroke="#4F46E5" stroke-width="2.2"/>' +
          '<line x1="' + lnx.toFixed(1) + '" y1="' + padT + '" x2="' + lnx.toFixed(1) + '" y2="' + (padT + h) + '" stroke="#0D9488" stroke-width="1.8" stroke-dasharray="4 3"/>' +
          '<line x1="' + vx.toFixed(1) + '" y1="' + padT + '" x2="' + vx.toFixed(1) + '" y2="' + (padT + h) + '" stroke="#DC2626" stroke-width="2"/>' +
          '<line x1="' + ex.toFixed(1) + '" y1="' + padT + '" x2="' + ex.toFixed(1) + '" y2="' + (padT + h) + '" stroke="#991B1B" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<text x="' + (lnx - 4).toFixed(1) + '" y="' + (padT + 14) + '" text-anchor="end" font-size="10" font-weight="700" fill="#0D9488">LN-VaR</text>' +
          '<text x="' + (vx + 4).toFixed(1) + '" y="' + (padT + 28) + '" font-size="10" font-weight="700" fill="#DC2626">N-VaR (' + z.toFixed(2) + ')</text>' +
          '<text x="' + (ex + 4).toFixed(1) + '" y="' + (padT + 44) + '" font-size="10" font-weight="700" fill="#991B1B">ES (' + ef.toFixed(2) + ')</text>' +
          '<text x="' + (padL + 8) + '" y="' + (padT + 16) + '" font-size="10" fill="#475569">正态损失分布 (左盈右亏)</text>' +
          '<text x="44" y="' + barY + '" font-size="9.5" fill="#64748B">-3.8s</text>' +
          '<text x="240" y="' + barY + '" text-anchor="middle" font-size="9.5" fill="#64748B">0 (期望损失)</text>' +
          '<text x="460" y="' + barY + '" text-anchor="end" font-size="9.5" fill="#64748B">+3.8s</text>' +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">价格非负约束使对数正态 VaR 严格低于正态 VaR (大波动/长持有期差异更显著)</text>';

        el.querySelector("#s1_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R2: 时间加权与波动率加权历史模拟模拟器
  window.FRM_SIMULATORS[2] = {
    title: "时间加权与波动率加权历史模拟模拟器",
    subtitle: "调节衰减因子 lambda、历史与当前波动率及极值距今天数，观察权重衰减与调整后回报率",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s2_lam", "衰减因子 lambda", 0.90, 0.995, 0.005, 0.96, function (v) { return Number(v).toFixed(3); }) +
        sliderHtml("s2_age", "历史极端损失距今天数", 1, 200, 1, 60, function (v) { return v + " 天前"; }) +
        sliderHtml("s2_rt", "当时实际亏损幅度 (%)", 0.5, 10, 0.5, 2.5, function (v) { return Number(v).toFixed(1) + "%"; }) +
        sliderHtml("s2_sigt", "当时波动率 sigma(t) (%)", 0.5, 4.0, 0.1, 1.0, function (v) { return Number(v).toFixed(1) + "%"; }) +
        sliderHtml("s2_sig0", "当前波动率 sigma(0) (%)", 0.5, 4.0, 0.1, 1.8, function (v) { return Number(v).toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s2_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s2_svg"></svg></div>' +
        "</div>";

      var ids = ["s2_lam", "s2_age", "s2_rt", "s2_sigt", "s2_sig0"];
      function upd() {
        var lam = +el.querySelector("#s2_lam").value;
        var age = +el.querySelector("#s2_age").value;
        var rt = +el.querySelector("#s2_rt").value;
        var sigt = +el.querySelector("#s2_sigt").value;
        var sig0 = +el.querySelector("#s2_sig0").value;

        el.querySelector("#s2_lam_v").textContent = lam.toFixed(3);
        el.querySelector("#s2_age_v").textContent = age + " 天前";
        el.querySelector("#s2_rt_v").textContent = rt.toFixed(1) + "%";
        el.querySelector("#s2_sigt_v").textContent = sigt.toFixed(1) + "%";
        el.querySelector("#s2_sig0_v").textContent = sig0.toFixed(1) + "%";

        var n = 250;
        var denom = 1 - Math.pow(lam, n);
        var wEq = (1 / n) * 100;
        var wDay1 = ((1 - lam) / denom) * 100;
        var wAge = (Math.pow(lam, age - 1) * (1 - lam) / denom) * 100;
        var rAdj = rt * (sig0 / sigt);
        var ratio = wAge / wEq;

        el.querySelector("#s2_ro").innerHTML =
          readout("等权基准权重", "\\(" + wEq.toFixed(2) + "\\%\\)", "") +
          readout("第 " + age + " 天权重", "\\(" + wAge.toFixed(3) + "\\%\\)", wAge < wEq ? "good" : "warn") +
          readout("相对权重比", "\\(" + ratio.toFixed(2) + "\\times\\)", "") +
          readout("波动率调整后损失", "\\(" + rAdj.toFixed(2) + "\\%\\)", rAdj > rt ? "bad" : "good");

        var padL = 46, padR = 18, padT = 30, padB = 46;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var maxW = Math.max(wDay1 * 1.15, 1.2);
        function sx(d) { return padL + ((d - 1) / (n - 1)) * w; }
        function sy(wv) { return padT + h - (wv / maxW) * h; }

        var pathD = "";
        for (var i = 1; i <= n; i += 2) {
          var wi = (Math.pow(lam, i - 1) * (1 - lam) / denom) * 100;
          pathD += (i === 1 ? "M " : "L ") + sx(i).toFixed(1) + " " + sy(wi).toFixed(1) + " ";
        }

        var ax = sx(age), ay = sy(wAge);
        var eqY = sy(wEq);

        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">BRW 时间加权曲线 (N=250): 幽灵效应缓解与权重集中</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<line x1="' + padL + '" y1="' + eqY.toFixed(1) + '" x2="' + (padL + w) + '" y2="' + eqY.toFixed(1) + '" stroke="#64748B" stroke-width="1.4" stroke-dasharray="5 3"/>' +
          '<text x="' + (padL + w - 4) + '" y="' + (eqY - 5).toFixed(1) + '" text-anchor="end" font-size="9.5" fill="#475569">等权 HS = 0.40%</text>' +
          '<path d="' + pathD + '" fill="none" stroke="#4F46E5" stroke-width="2.4"/>' +
          '<line x1="' + ax.toFixed(1) + '" y1="' + ay.toFixed(1) + '" x2="' + ax.toFixed(1) + '" y2="' + (padT + h) + '" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="3 2"/>' +
          '<circle cx="' + ax.toFixed(1) + '" cy="' + ay.toFixed(1) + '" r="4.5" fill="#DC2626"/>' +
          '<text x="' + Math.min(400, ax + 6).toFixed(1) + '" y="' + Math.max(padT + 14, ay - 6).toFixed(1) + '" font-size="10" font-weight="700" fill="#DC2626">第' + age + '天: ' + wAge.toFixed(3) + '%</text>' +
          '<text x="46" y="' + (padT + 10) + '" font-size="9.5" fill="#64748B">' + maxW.toFixed(1) + '%</text>' +
          '<text x="' + padL + '" y="' + (padT + h + 16) + '" font-size="9.5" fill="#64748B">1 (昨日)</text>' +
          '<text x="255" y="' + (padT + h + 16) + '" text-anchor="middle" font-size="9.5" fill="#64748B">观测值滞后天数 i</text>' +
          '<text x="' + (padL + w) + '" y="' + (padT + h + 16) + '" text-anchor="end" font-size="9.5" fill="#64748B">250</text>' +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">Hull-White 缩放: ' + rt.toFixed(1) + '% x (' + sig0.toFixed(1) + ' / ' + sigt.toFixed(1) + ') = ' + rAdj.toFixed(2) + '%</text>';

        el.querySelector("#s2_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R3: POT-GPD 极值尾部 VaR/ES 模拟器
  window.FRM_SIMULATORS[3] = {
    title: "POT-GPD 极值尾部 VaR 与 ES 模拟器",
    subtitle: "调节阈值 u、超额比例 n/N、尺度 beta 与尾部指数 xi，观察肥尾程度对极端 VaR/ES 的放大效应",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s3_u", "损失阈值 u (%)", 1.0, 5.0, 0.2, 3.0, function (v) { return Number(v).toFixed(1) + "%"; }) +
        sliderHtml("s3_nu", "超额样本比例 n/N (%)", 2, 12, 1, 5, function (v) { return v + "%"; }) +
        sliderHtml("s3_beta", "尺度参数 beta", 0.3, 1.5, 0.05, 0.75, function (v) { return Number(v).toFixed(2); }) +
        sliderHtml("s3_xi", "尾部指数 xi (肥尾度)", 0.02, 0.45, 0.02, 0.22, function (v) { return Number(v).toFixed(2); }) +
        sliderHtml("s3_cl", "置信水平 (%)", 97.5, 99.9, 0.1, 99.0, function (v) { return Number(v).toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s3_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s3_svg"></svg></div>' +
        "</div>";

      var ids = ["s3_u", "s3_nu", "s3_beta", "s3_xi", "s3_cl"];
      function upd() {
        var u = +el.querySelector("#s3_u").value;
        var nuPct = +el.querySelector("#s3_nu").value;
        var beta = +el.querySelector("#s3_beta").value;
        var xi = +el.querySelector("#s3_xi").value;
        var cl = +el.querySelector("#s3_cl").value;

        el.querySelector("#s3_u_v").textContent = u.toFixed(1) + "%";
        el.querySelector("#s3_nu_v").textContent = nuPct + "%";
        el.querySelector("#s3_beta_v").textContent = beta.toFixed(2);
        el.querySelector("#s3_xi_v").textContent = xi.toFixed(2);
        el.querySelector("#s3_cl_v").textContent = cl.toFixed(1) + "%";

        var tailP = (100 - cl) / 100;
        var ratio = (nuPct / 100) / tailP;
        var varP = u + (beta / xi) * (Math.pow(ratio, xi) - 1);
        var esP = (varP + beta - xi * u) / (1 - xi);
        var nSample = Math.round(740 * nuPct / 100);
        var note = nuPct <= 3 ? "样本偏少 (方差大)" : (nuPct >= 9 ? "阈值偏低 (偏差大)" : "偏差/方差较均衡");

        el.querySelector("#s3_ro").innerHTML =
          readout("POT VaR", "\\(" + varP.toFixed(2) + "\\%\\)", "") +
          readout("POT ES", "\\(" + esP.toFixed(2) + "\\%\\)", "bad") +
          readout("超额数 (N=740)", "\\(" + nSample + "\\)", nuPct <= 3 ? "warn" : "") +
          readout("阈值权衡", note, nuPct <= 3 || nuPct >= 9 ? "warn" : "good");

        var padL = 44, padR = 20, padT = 32, padB = 44;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        var xMax = Math.max(u + 6, esP * 1.25);
        function sx(x) { return padL + (clamp(x - u, 0, xMax - u) / (xMax - u)) * w; }
        function gpdPdf(y) {
          var t = 1 + (xi * y) / beta;
          if (t <= 0) return 0;
          return (1 / beta) * Math.pow(t, -(1 / xi) - 1);
        }
        var maxP = gpdPdf(0);
        function sy(p) { return padT + h - (p / Math.max(0.01, maxP * 1.08)) * h; }

        var pathD = "";
        var fillD = "M " + sx(varP).toFixed(1) + " " + (padT + h).toFixed(1);
        for (var i = 0; i <= 100; i++) {
          var xv = u + (i / 100) * (xMax - u);
          var pv = gpdPdf(xv - u);
          pathD += (i === 0 ? "M " : "L ") + sx(xv).toFixed(1) + " " + sy(pv).toFixed(1) + " ";
          if (xv >= varP) {
            fillD += " L " + sx(xv).toFixed(1) + " " + sy(pv).toFixed(1);
          }
        }
        fillD += " L " + sx(xMax).toFixed(1) + " " + (padT + h).toFixed(1) + " Z";

        var vx = sx(varP), ex = sx(esP);
        var svg =
          '<rect x="0" y="0" width="480" height="280" rx="10" fill="#FAFAF8"/>' +
          '<text x="240" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">GPD 超额损失密度 (u=' + u.toFixed(1) + '%, xi=' + xi.toFixed(2) + ')</text>' +
          '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + h) + '" stroke="#94A3B8" stroke-width="1"/>' +
          '<path d="' + fillD + '" fill="rgba(220,38,38,0.20)"/>' +
          '<path d="' + pathD + '" fill="none" stroke="#4F46E5" stroke-width="2.4"/>' +
          '<line x1="' + vx.toFixed(1) + '" y1="' + padT + '" x2="' + vx.toFixed(1) + '" y2="' + (padT + h) + '" stroke="#DC2626" stroke-width="2"/>' +
          '<line x1="' + ex.toFixed(1) + '" y1="' + padT + '" x2="' + ex.toFixed(1) + '" y2="' + (padT + h) + '" stroke="#991B1B" stroke-width="2" stroke-dasharray="4 2"/>' +
          '<text x="' + clamp(vx + 4, padL + 4, 380).toFixed(1) + '" y="' + (padT + 20) + '" font-size="10" font-weight="700" fill="#DC2626">VaR=' + varP.toFixed(2) + '%</text>' +
          '<text x="' + clamp(ex + 4, padL + 4, 380).toFixed(1) + '" y="' + (padT + 38) + '" font-size="10" font-weight="700" fill="#991B1B">ES=' + esP.toFixed(2) + '%</text>' +
          '<text x="' + padL + '" y="' + (padT + h + 16) + '" font-size="9.5" fill="#64748B">u=' + u.toFixed(1) + '%</text>' +
          '<text x="' + (padL + w) + '" y="' + (padT + h + 16) + '" text-anchor="end" font-size="9.5" fill="#64748B">' + xMax.toFixed(1) + '%</text>' +
          '<text x="240" y="272" text-anchor="middle" font-size="10" fill="#475569">ES - VaR = ' + (esP - varP).toFixed(2) + '% (尾部指数 xi 越大, 超尾严重度越高)</text>';

        el.querySelector("#s3_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };
})();
