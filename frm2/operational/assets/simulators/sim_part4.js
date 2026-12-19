window.FRM_SIMULATORS = window.FRM_SIMULATORS || {};

(function () {
  function applyMath(el) { if (window.renderFrmMath) window.renderFrmMath(el); }
  function sliderHtml(id, label, min, max, step, val, fmt) {
    return '<div class="slider-row"><div class="slider-head"><span class="slider-label">' + label + '</span><span class="slider-val" id="' + id + '_v">' + (fmt ? fmt(val) : val) + '</span></div><input class="range-input" type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  }
  function readout(label, valueHtml, cls) {
    return '<div class="readout-card"><span class="readout-lbl">' + label + '</span><span class="readout-val ' + (cls || '') + '">' + valueHtml + '</span></div>';
  }

  // Standard normal CDF & Inverse CDF (Acklam / rational approx) for Vasicek DR_99.9
  function normCdf(z) {
    var t = 1 / (1 + 0.2316419 * Math.abs(z));
    var d = 0.3989423 * Math.exp(-z * z / 2);
    var p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - p : p;
  }
  function normInv(p) {
    var a1 = -39.6968302866538, a2 = 220.946098424521, a3 = -275.928510446969, a4 = 138.357751867269, a5 = -30.6647980661472, a6 = 2.50662827745924;
    var b1 = -54.4760987982241, b2 = 161.585836858041, b3 = -155.698979859887, b4 = 66.8013118877197, b5 = -13.2806815528857;
    var c1 = -0.00778489400243029, c2 = -0.322396458041136, c3 = -2.40075827716184, c4 = -2.54973253934373, c5 = 4.37466414146497, c6 = 2.93816398269878;
    var d1 = 0.00778469570904146, d2 = 0.32246712907004, d3 = 2.445134137143, d4 = 3.75440866190742;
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

  // R62: Basel I/II Vasicek IRB 99.9% + BIA 负年份排除计算器
  window.FRM_SIMULATORS[62] = {
    title: "Basel II 单因子 IRB 模型 (Vasicek) & 基本指标法 (BIA) 交互计算器",
    subtitle: "调节企业 PD 与相关系数 rho 观测 99.9% 最坏违约率 DR，以及 BIA 如何自动剔除负总收入年份",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s62_pd", "一年期违约概率 PD (%)", 0.2, 6.0, 0.2, 1.5, function (v) { return (+v).toFixed(1) + "%"; }) +
        sliderHtml("s62_rho", "资产相关性 rho (IRB 反比区间 0.12-0.24)", 0.10, 0.30, 0.02, 0.18, function (v) { return (+v).toFixed(2); }) +
        sliderHtml("s62_lgd", "违约损失率 LGD = 1 - 回收率 (%)", 20, 80, 5, 45, function (v) { return v + "%"; }) +
        sliderHtml("s62_gi2", "BIA 第 2 年总收入 GI_2 (百万, 负值为亏损)", -100, 200, 20, -60, function (v) { return v + " M"; }) +
        '<div class="sim-readouts" id="s62_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 235" class="sim-svg" id="s62_svg"></svg></div>' +
        '</div>';
      var pd = el.querySelector("#s62_pd"), rho = el.querySelector("#s62_rho"), lgd = el.querySelector("#s62_lgd"), gi2 = el.querySelector("#s62_gi2");
      function upd() {
        var P = +pd.value / 100, R = +rho.value, L = +lgd.value / 100, G2 = +gi2.value;
        el.querySelector("#s62_pd_v").textContent = (P * 100).toFixed(1) + "%";
        el.querySelector("#s62_rho_v").textContent = R.toFixed(2);
        el.querySelector("#s62_lgd_v").textContent = Math.round(L * 100) + "%";
        el.querySelector("#s62_gi2_v").textContent = G2 + " M";
        var dr999 = normCdf((normInv(P) + Math.sqrt(R) * normInv(0.999)) / Math.sqrt(1 - R));
        var kIrb = L * (dr999 - P) * 100; // % of EAD
        // BIA example: GI1 = 130, GI2 = G2, GI3 = 230
        var giList = [130, G2, 230].filter(function (x) { return x > 0; });
        var bia = 0.15 * (giList.reduce(function (a, b) { return a + b; }, 0) / giList.length);
        el.querySelector("#s62_ro").innerHTML =
          readout("Vasicek 最坏违约率 \\(\\text{DR}_{99.9\\%}\\)", "\\(" + (dr999 * 100).toFixed(2) + "\\%\\)", "bad") +
          readout("IRB 意外损失资本占 EAD", "\\(" + kIrb.toFixed(2) + "\\%\\)", "") +
          readout("BIA 资本 (仅除 " + giList.length + " 正年份)", "\\(" + bia.toFixed(2) + "\\text{ M}\\)", G2 <= 0 ? "good" : "");
        var pts = [];
        for (var k = 1; k <= 30; k++) {
          var pk = (k * 0.2) / 100;
          var drk = normCdf((normInv(pk) + Math.sqrt(R) * normInv(0.999)) / Math.sqrt(1 - R));
          var x = 48 + (k / 30) * 390;
          var y = 205 - (drk * 100 / 35) * 165;
          pts.push(x.toFixed(1) + "," + Math.max(30, y).toFixed(1));
        }
        var curX = 48 + ((P * 100) / 6.0) * 390;
        var curY = Math.max(30, 205 - ((dr999 * 100) / 35) * 165);
        el.querySelector("#s62_svg").innerHTML =
          '<line x1="48" y1="205" x2="442" y2="205" stroke="#475569" stroke-width="1.5"/>' +
          '<line x1="48" y1="30" x2="48" y2="205" stroke="#475569" stroke-width="1.5"/>' +
          '<polyline fill="none" stroke="#9333EA" stroke-width="2.5" points="' + pts.join(" ") + '"/>' +
          '<circle cx="' + curX.toFixed(1) + '" cy="' + curY.toFixed(1) + '" r="6" fill="#DC2626"/>' +
          '<text x="245" y="226" font-size="11" fill="#475569" text-anchor="middle">PD (0.2% 至 6.0%) vs 99.9% 最坏违约率 DR_99.9 (rho=' + R.toFixed(2) + ')</text>' +
          '<text x="58" y="45" font-size="10.5" fill="#9333EA" font-weight="700">BIA 三年 [130, ' + G2 + ', 230] -> 计入 ' + giList.length + ' 个正年</text>';
        applyMath(el);
      }
      pd.oninput = rho.oninput = lgd.oninput = gi2.oninput = upd;
      upd();
    }
  };

  // R63: Basel 2.5 MRC + Basel III CCB 分红锁定 & NSFR 计算器
  window.FRM_SIMULATORS[63] = {
    title: "巴塞尔 2.5 MRC & 巴塞尔 III 资本保护缓冲 (CCB) / NSFR 综合诊断器",
    subtitle: "测试 CET1 与回测例外次数对资本分配限制与市场风险乘数的决定性冲击",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s63_cet1", "纯 CET1 资本比率 (假设无 AT1/T2, %)", 4.5, 11.5, 0.5, 8.0, function (v) { return (+v).toFixed(1) + "%"; }) +
        sliderHtml("s63_exc", "250 天 VaR 回测例外次数 (绿/黄/红区)", 0, 14, 1, 4, function (v) { return v + " 次"; }) +
        sliderHtml("s63_vavg", "前 60 天均值 10 天 VaR (百万)", 200, 1000, 50, 360, function (v) { return v + " M"; }) +
        sliderHtml("s63_savg", "前 60 天均值 10 天 SVaR (百万)", 300, 1200, 50, 480, function (v) { return v + " M"; }) +
        '<div class="sim-readouts" id="s63_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 235" class="sim-svg" id="s63_svg"></svg></div>' +
        '</div>';
      var cet1 = el.querySelector("#s63_cet1"), exc = el.querySelector("#s63_exc"), vavg = el.querySelector("#s63_vavg"), savg = el.querySelector("#s63_savg");
      function upd() {
        var C = +cet1.value, E = +exc.value, VA = +vavg.value, SA = +savg.value;
        el.querySelector("#s63_cet1_v").textContent = C.toFixed(1) + "%";
        el.querySelector("#s63_exc_v").textContent = E + " 次";
        el.querySelector("#s63_vavg_v").textContent = VA + " M";
        el.querySelector("#s63_savg_v").textContent = SA + " M";
        var zone = E <= 4 ? "绿区 (k=0)" : (E <= 9 ? "黄区" : "红区 (k=1.0)");
        var plus = E <= 4 ? 0 : (E === 5 ? 0.4 : (E === 6 ? 0.5 : (E === 7 ? 0.65 : (E === 8 ? 0.75 : (E === 9 ? 0.85 : 1.0)))));
        var mult = 3.0 + plus;
        var mrc = mult * VA + mult * SA;
        // CCB check when only CET1 exists: must satisfy 8.0% Total Cap first -> remaining buffer = C - 8.0
        var buf = C - 8.0;
        var limit = buf < 0 ? "跌穿最低 8% 红线!" : (buf < 0.625 ? "100% 强制留存 (严禁分红回购奖金)" : (buf < 1.25 ? "80% 强制留存" : (buf < 1.875 ? "60% 强制留存" : (buf < 2.5 ? "40% 强制留存" : "0% 限制 (完全自由分配)"))));
        el.querySelector("#s63_ro").innerHTML =
          readout("CCB 有效剩余缓冲 & 分红约束", limit, buf >= 2.5 ? "good" : "bad") +
          readout("回测区域 & 有效乘数", zone + " / m=" + mult.toFixed(2), E >= 10 ? "bad" : "good") +
          readout("Basel 2.5 MRC (VaR+SVaR)", "\\(\\$" + mrc.toFixed(0) + "\\text{ M}\\)", "");
        var wV = Math.min(200, mult * VA * 0.04), wS = Math.min(210, mult * SA * 0.04);
        el.querySelector("#s63_svg").innerHTML =
          '<text x="35" y="45" font-size="11.5" font-weight="700" fill="#1E293B">Basel 2.5 总市场风险资本 MRC = VaR 项 + SVaR 项</text>' +
          '<rect x="35" y="58" width="' + wV + '" height="32" rx="4" fill="#3B82F6"/>' +
          '<rect x="' + (38 + wV) + '" y="58" width="' + wS + '" height="32" rx="4" fill="#9333EA"/>' +
          '<text x="' + (44 + wV + wS) + '" y="79" font-size="11" font-weight="700" fill="#1E293B">$' + mrc.toFixed(0) + 'M</text>' +
          '<text x="35" y="135" font-size="11.5" font-weight="700" fill="#1E293B">无 AT1/Tier 2 时 CET1 凑满 8% 总资本后的可用 CCB</text>' +
          '<rect x="35" y="148" width="380" height="24" rx="5" fill="#E2E8F0"/>' +
          '<rect x="35" y="148" width="' + Math.max(0, Math.min(380, (buf / 2.5) * 380)) + '" height="24" rx="5" fill="' + (buf >= 2.5 ? '#0D9488' : '#DC2626') + '"/>' +
          '<text x="35" y="196" font-size="10.5" fill="#475569">提示：若只有 8.0% CET1，可用保护缓冲等于 0%，落入最严 100% 分配禁令区！</text>';
        applyMath(el);
      }
      cet1.oninput = exc.oninput = vavg.oninput = savg.oninput = upd;
      upd();
    }
  };

  // R64: 72.5% Output Floor 约束交互器
  window.FRM_SIMULATORS[64] = {
    title: "巴塞尔 III 最终版：72.5% 产出下限 (Output Floor) 计算与可视化",
    subtitle: "比较银行内部模型算得的 RWA 与标准法全额 RWA，直观检验何时触发 72.5% 监管底线",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s64_sa", "全套标准法总 RWA (十亿美元)", 50, 200, 10, 100, function (v) { return v + " B"; }) +
        sliderHtml("s64_irb", "内部模型算得总 RWA (十亿美元)", 30, 160, 5, 60, function (v) { return v + " B"; }) +
        sliderHtml("s64_gsib", "G-SIB 风险加权附加资本缓冲 (%)", 1.0, 3.5, 0.5, 2.0, function (v) { return (+v).toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s64_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 230" class="sim-svg" id="s64_svg"></svg></div>' +
        '</div>';
      var sa = el.querySelector("#s64_sa"), irb = el.querySelector("#s64_irb"), gsib = el.querySelector("#s64_gsib");
      function upd() {
        var S = +sa.value, I = +irb.value, G = +gsib.value;
        el.querySelector("#s64_sa_v").textContent = S + " B";
        el.querySelector("#s64_irb_v").textContent = I + " B";
        el.querySelector("#s64_gsib_v").textContent = G.toFixed(1) + "%";
        var flr = 0.725 * S;
        var fin = Math.max(I, flr);
        var bound = I < flr;
        var gsibLR = 3.0 + 0.5 * G;
        el.querySelector("#s64_ro").innerHTML =
          readout("72.5% 产出下限值", "\\(" + flr.toFixed(1) + "\\text{ B}\\)", "") +
          readout("最终监管采用 RWA", "\\(" + fin.toFixed(1) + "\\text{ B}\\)" + (bound ? " (触发底线)" : " (内模生效)"), bound ? "bad" : "good") +
          readout("G-SIB 含附加后最低杠杆率", "\\(" + gsibLR.toFixed(2) + "\\%\\)", "");
        var sc = 1.85;
        el.querySelector("#s64_svg").innerHTML =
          '<text x="35" y="42" font-size="11.5" font-weight="700" fill="#475569">全套标准法 SA_RWA (' + S + ' B)</text>' +
          '<rect x="35" y="50" width="' + (S * sc) + '" height="24" rx="4" fill="#94A3B8"/>' +
          '<text x="35" y="96" font-size="11.5" font-weight="700" fill="#2563EB">内部模型 IRB_RWA (' + I + ' B)</text>' +
          '<rect x="35" y="104" width="' + (I * sc) + '" height="24" rx="4" fill="#2563EB"/>' +
          '<text x="35" y="150" font-size="11.5" font-weight="700" fill="#9333EA">最终监管采用 RWA = max(IRB, 72.5% SA) (' + fin.toFixed(1) + ' B)</text>' +
          '<rect x="35" y="158" width="' + (fin * sc) + '" height="26" rx="4" fill="#9333EA"/>' +
          '<line x1="' + (35 + flr * sc) + '" y1="38" x2="' + (35 + flr * sc) + '" y2="195" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5,4"/>' +
          '<text x="' + (40 + flr * sc) + '" y="212" font-size="10.5" font-weight="700" fill="#DC2626">Output Floor 72.5% (' + flr.toFixed(1) + 'B)</text>';
        applyMath(el);
      }
      sa.oninput = irb.oninput = gsib.oninput = upd;
      upd();
    }
  };

  // R65: SMA 商业指标 BIC 累进 & ILM 操作风险资本实时计算台
  window.FRM_SIMULATORS[65] = {
    title: "SMA 标准计量法（BI -> 分段累进 BIC -> LC -> ILM -> ORC）实时计算台",
    subtitle: "自由设定银行 BI 规模（亿欧元）与过去 10 年年均操作损失，直观体验第 1 档锁定与边际税率机制",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s65_bi", "商业指标 BI (亿欧元, 10亿=1B, 300亿=30B)", 4, 600, 4, 22, function (v) { return v + " 亿欧元"; }) +
        sliderHtml("s65_loss", "过去 10 年年均历史操作损失 (亿欧元)", 0.0, 8.0, 0.2, 1.0, function (v) { return (+v).toFixed(1) + " 亿欧元"; }) +
        '<label style="display:block;margin-top:6px;font-size:0.86rem"><input type="checkbox" id="s65_lock"> 监管辖区行使裁量权将所有银行 ILM 锁定设为 1</label>' +
        '<div class="sim-readouts" id="s65_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 235" class="sim-svg" id="s65_svg"></svg></div>' +
        '</div>';
      var bi = el.querySelector("#s65_bi"), loss = el.querySelector("#s65_loss"), lock = el.querySelector("#s65_lock");
      function upd() {
        var BI = +bi.value, avgL = +loss.value;
        el.querySelector("#s65_bi_v").textContent = BI + " 亿欧元";
        el.querySelector("#s65_loss_v").textContent = avgL.toFixed(1) + " 亿欧元";
        // Progressive BIC (in 亿欧元):
        // <= 10: 0.12*BI
        // 10..300: 1.2 + 0.15*(BI - 10)
        // > 300: 44.7 + 0.18*(BI - 300)
        var b1 = 0, b2 = 0, b3 = 0, bucket = 1;
        if (BI <= 10) {
          b1 = 0.12 * BI; bucket = 1;
        } else if (BI <= 300) {
          b1 = 1.2; b2 = 0.15 * (BI - 10); bucket = 2;
        } else {
          b1 = 1.2; b2 = 43.5; b3 = 0.18 * (BI - 300); bucket = 3;
        }
        var bic = b1 + b2 + b3;
        var lc = 15 * avgL;
        var ilmRaw = Math.log(Math.E - 1 + Math.pow(lc / bic, 0.8));
        var ilm = (bucket === 1 || lock.checked) ? 1.0 : ilmRaw;
        var orc = bic * ilm;
        el.querySelector("#s65_ro").innerHTML =
          readout("所属分档与 BIC", "第 " + bucket + " 档 / \\(" + bic.toFixed(2) + "\\text{ 亿}\\)", "") +
          readout("损失成分 \\(\\text{LC}=15\\times\\text{Loss}\\)", "\\(" + lc.toFixed(1) + "\\text{ 亿}\\)", "") +
          readout("内部损失乘数 ILM", "\\(" + ilm.toFixed(3) + "\\)" + (bucket === 1 ? " (第1档固定 1)" : ""), ilm > 1 ? "bad" : "good") +
          readout("最终操作风险资本 ORC", "\\(" + orc.toFixed(2) + "\\text{ 亿欧元}\\)", "good");
        var maxV = Math.max(20, orc * 1.15, bic * 1.15);
        var sc = 360 / maxV;
        el.querySelector("#s65_svg").innerHTML =
          '<text x="35" y="42" font-size="11.5" font-weight="700" fill="#1E293B">BIC 分段边际累计构成 (总计 ' + bic.toFixed(2) + ' 亿欧)</text>' +
          '<rect x="35" y="54" width="' + (b1 * sc) + '" height="28" fill="#4F46E5"/>' +
          '<rect x="' + (35 + b1 * sc) + '" y="54" width="' + (b2 * sc) + '" height="28" fill="#2563EB"/>' +
          '<rect x="' + (35 + (b1 + b2) * sc) + '" y="54" width="' + (b3 * sc) + '" height="28" fill="#9333EA"/>' +
          '<text x="35" y="122" font-size="11.5" font-weight="700" fill="#0D9488">乘以 ILM (' + ilm.toFixed(3) + ') 后最终监管资本 ORC = ' + orc.toFixed(2) + ' 亿欧元</text>' +
          '<rect x="35" y="134" width="' + (orc * sc) + '" height="30" rx="5" fill="#0D9488"/>' +
          '<text x="35" y="192" font-size="10.5" fill="#475569">分档贡献：1档(12%)=' + b1.toFixed(2) + ' | 2档(15%)=' + b2.toFixed(2) + ' | 3档(18%)=' + b3.toFixed(2) + '</text>';
        applyMath(el);
      }
      bi.oninput = loss.oninput = lock.onchange = upd;
      upd();
    }
  };
})();
