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

  // R77: 存款边际成本率陷阱与 APY 计算器
  window.FRM_SIMULATORS[77] = {
    title: "存款边际成本率（MCR）陷阱与 APY 计算器",
    subtitle: "比较提息揽储时老存款 repricing 引发的真实边际成本率与贷款收益率，同时核算 Reg DD APY",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s77_oldD", "原有存款规模 (百万)", 20, 200, 10, 100, function (v) { return v + "M"; }) +
        sliderHtml("s77_oldR", "原存款利率 (%)", 1, 7, 0.25, 4.0, function (v) { return v + "%"; }) +
        sliderHtml("s77_addD", "新增吸引存款 (百万)", 5, 100, 5, 20, function (v) { return v + "M"; }) +
        sliderHtml("s77_newR", "新存款报价利率 (%)", 2, 10, 0.25, 5.0, function (v) { return v + "%"; }) +
        sliderHtml("s77_loanR", "拟投贷款收益率 (%)", 4, 15, 0.25, 8.0, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s77_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s77_svg"></svg></div>' +
        "</div>";
      function upd() {
        var oldD = +el.querySelector("#s77_oldD").value;
        var oldR = +el.querySelector("#s77_oldR").value;
        var addD = +el.querySelector("#s77_addD").value;
        var newR = +el.querySelector("#s77_newR").value;
        var loanR = +el.querySelector("#s77_loanR").value;

        el.querySelector("#s77_oldD_v").textContent = oldD + "M";
        el.querySelector("#s77_oldR_v").textContent = oldR.toFixed(2) + "%";
        el.querySelector("#s77_addD_v").textContent = addD + "M";
        el.querySelector("#s77_newR_v").textContent = newR.toFixed(2) + "%";
        el.querySelector("#s77_loanR_v").textContent = loanR.toFixed(2) + "%";

        var newD = oldD + addD;
        var mc = (newD * newR - oldD * oldR) / 100;
        var mcr = (mc / addD) * 100;
        var spread = loanR - mcr;
        var apyMonth = (Math.pow(1 + (newR / 100) / 12, 12) - 1) * 100;

        el.querySelector("#s77_ro").innerHTML =
          readout("边际成本率 MCR", "\\(" + mcr.toFixed(2) + "\\%\\)", mcr > loanR ? "bad" : "good") +
          readout("边际净利差", "\\(" + (spread >= 0 ? "+" : "") + spread.toFixed(2) + "\\%\\)", spread >= 0 ? "good" : "bad") +
          readout("月复利 APY", "\\(" + apyMonth.toFixed(2) + "\\%\\)", "");

        var maxY = Math.max(mcr, newR, loanR, 12) * 1.15;
        var hOf = function (v) { return clamp((Math.max(0, v) / maxY) * 155, 2, 155); };
        var bars = [
          { lbl: "原报价", v: oldR, col: "#94A3B8" },
          { lbl: "新报价", v: newR, col: "#D97706" },
          { lbl: "真实MCR", v: mcr, col: mcr > loanR ? "#DC2626" : "#4F46E5" },
          { lbl: "贷款收益", v: loanR, col: "#0D9488" }
        ];
        el.querySelector("#s77_svg").innerHTML =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="#1E293B">提息揽储成本对比: 表面报价 vs 真实 MCR</text>' +
          '<line x1="40" y1="205" x2="440" y2="205" stroke="#475569" stroke-width="1.3"/>' +
          bars.map(function (b, i) {
            var x = 68 + i * 95;
            var h = hOf(b.v);
            return '<rect x="' + x + '" y="' + (205 - h).toFixed(1) + '" width="54" height="' + h.toFixed(1) + '" rx="4" fill="' + b.col + '"/>' +
              '<text x="' + (x + 27) + '" y="' + (198 - h).toFixed(1) + '" font-size="11" font-weight="700" fill="' + b.col + '" text-anchor="middle">' + b.v.toFixed(2) + "%</text>" +
              '<text x="' + (x + 27) + '" y="224" font-size="11" fill="#334155" text-anchor="middle">' + b.lbl + "</text>";
          }).join("") +
          '<text x="240" y="248" font-size="10.5" font-weight="700" fill="' + (spread >= 0 ? "#16A34A" : "#DC2626") + '" text-anchor="middle">' +
          (spread >= 0 ? "可行: 贷款收益率覆盖真实 MCR (边际赚 " + spread.toFixed(2) + "%)" : "陷阱警报: 老存款跟涨推高 MCR 超过贷款收益") + "</text>";
        applyMath(el);
      }
      ["s77_oldD", "s77_oldR", "s77_addD", "s77_newR", "s77_loanR"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R78: 可用资金缺口 (AFG) 与资金成本 (历史 WACC vs 资金池门槛率) 计算器
  window.FRM_SIMULATORS[78] = {
    title: "可用资金缺口（AFG）与历史 WACC / 门槛率计算器",
    subtitle: "测算非存款批发融资缺口与 Actual/360 利息成本，对比全行历史加权成本与边际资金池门槛率",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s78_loans", "新增贷款与投资 (百万)", 50, 400, 10, 220, function (v) { return v + "M"; }) +
        sliderHtml("s78_dep", "净存款流入 (百万)", 20, 300, 10, 140, function (v) { return v + "M"; }) +
        sliderHtml("s78_rDebt", "债务及非利息综合成本率 (%)", 1, 8, 0.2, 3.8, function (v) { return v + "%"; }) +
        sliderHtml("s78_rEq", "税后股权要求回报率 (%)", 6, 18, 0.5, 11.0, function (v) { return v + "%"; }) +
        sliderHtml("s78_eqSh", "股权占生息资产比重 (%)", 5, 25, 1, 10, function (v) { return v + "%"; }) +
        sliderHtml("s78_tax", "边际所得税率 (%)", 10, 40, 1, 21, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s78_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s78_svg"></svg></div>' +
        "</div>";
      function upd() {
        var loans = +el.querySelector("#s78_loans").value;
        var dep = +el.querySelector("#s78_dep").value;
        var rDebt = +el.querySelector("#s78_rDebt").value;
        var rEq = +el.querySelector("#s78_rEq").value;
        var eqSh = +el.querySelector("#s78_eqSh").value / 100;
        var tax = +el.querySelector("#s78_tax").value / 100;

        el.querySelector("#s78_loans_v").textContent = loans + "M";
        el.querySelector("#s78_dep_v").textContent = dep + "M";
        el.querySelector("#s78_rDebt_v").textContent = rDebt.toFixed(1) + "%";
        el.querySelector("#s78_rEq_v").textContent = rEq.toFixed(1) + "%";
        el.querySelector("#s78_eqSh_v").textContent = (eqSh * 100).toFixed(0) + "%";
        el.querySelector("#s78_tax_v").textContent = (tax * 100).toFixed(0) + "%";

        var afg = loans - dep;
        var debtPart = rDebt * (1 - eqSh);
        var eqPretaxPart = (rEq / (1 - tax)) * eqSh;
        var wacc = debtPart + eqPretaxPart;
        var int30 = Math.max(0, afg) * (rDebt / 100) * (30 / 360);

        el.querySelector("#s78_ro").innerHTML =
          readout("可用资金缺口 AFG", "\\(" + (afg >= 0 ? "+" : "") + afg + "\\text{ M}\\)", afg > 0 ? "bad" : "good") +
          readout("历史 WACC (税前)", "\\(" + wacc.toFixed(2) + "\\%\\)", "") +
          readout("30日批发融资利息", "\\(" + int30.toFixed(3) + "\\text{ M}\\)", "");

        var maxV = Math.max(loans, dep, 100) * 1.15;
        var wOf = function (v) { return (Math.max(0, v) / maxV) * 290; };

        el.querySelector("#s78_svg").innerHTML =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="#1E293B">资金缺口 AFG 结构与税前 WACC 拆分</text>' +
          '<text x="20" y="64" font-size="11" fill="#475569">贷款与投资需求</text>' +
          '<rect x="135" y="48" width="' + wOf(loans).toFixed(1) + '" height="24" rx="4" fill="#4F46E5"/>' +
          '<text x="' + (142 + wOf(loans)).toFixed(1) + '" y="64" font-size="10.5" font-weight="700" fill="#4F46E5">' + loans + "M</text>" +

          '<text x="20" y="102" font-size="11" fill="#475569">净存款流入</text>' +
          '<rect x="135" y="86" width="' + wOf(dep).toFixed(1) + '" height="24" rx="4" fill="#0D9488"/>' +
          '<text x="' + (142 + wOf(dep)).toFixed(1) + '" y="102" font-size="10.5" font-weight="700" fill="#0D9488">' + dep + "M</text>" +

          '<text x="20" y="140" font-size="11" fill="#475569">非存款融资缺口</text>' +
          '<rect x="135" y="124" width="' + wOf(Math.abs(afg)).toFixed(1) + '" height="24" rx="4" fill="' + (afg > 0 ? "#DC2626" : "#16A34A") + '"/>' +
          '<text x="' + (142 + wOf(Math.abs(afg))).toFixed(1) + '" y="140" font-size="10.5" font-weight="700" fill="' + (afg > 0 ? "#DC2626" : "#16A34A") + '">' + (afg > 0 ? "缺口 " + afg + "M" : "盈余 " + (-afg) + "M") + "</text>" +

          '<line x1="20" y1="170" x2="460" y2="170" stroke="#E2E8F0" stroke-width="1"/>' +
          '<text x="20" y="196" font-size="11.5" font-weight="700" fill="#1E293B">税前 WACC = ' + wacc.toFixed(2) + "% 构成</text>" +
          '<rect x="20" y="210" width="' + clamp((debtPart / wacc) * 420, 4, 420).toFixed(1) + '" height="26" fill="#D97706"/>' +
          '<rect x="' + (20 + clamp((debtPart / wacc) * 420, 4, 420)).toFixed(1) + '" y="210" width="' + clamp((eqPretaxPart / wacc) * 420, 4, 420).toFixed(1) + '" height="26" fill="#9333EA"/>' +
          '<text x="20" y="252" font-size="10.5" fill="#D97706" font-weight="700">债务+非利息贡献: ' + debtPart.toFixed(2) + "%</text>" +
          '<text x="440" y="252" font-size="10.5" fill="#9333EA" font-weight="700" text-anchor="end">税前股权贡献: ' + eqPretaxPart.toFixed(2) + "%</text>";
        applyMath(el);
      }
      ["s78_loans", "s78_dep", "s78_rDebt", "s78_rEq", "s78_eqSh", "s78_tax"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R79: 回购结算价 (含应计利息与 Haircut) 与 OTR 特殊利差融资价值计算器
  window.FRM_SIMULATORS[79] = {
    title: "回购结算价（含应计利息/Haircut）与特殊利差价值器",
    subtitle: "计算债券脏价融资金额、到期回购价，以及 OTR 国债特殊回购利差带来的每百元融资红利",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s79_dirty", "债券全价/脏价 (面值100)", 85, 115, 0.5, 102.5, function (v) { return v.toFixed(1); }) +
        sliderHtml("s79_hc", "抵押品折价率 Haircut (%)", 0, 15, 0.5, 2.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s79_gc", "一般抵押回购率 GC (%)", 0, 8, 0.25, 4.5, function (v) { return v.toFixed(2) + "%"; }) +
        sliderHtml("s79_sp", "特殊回购率 Special (%)", -1, 7, 0.25, 1.5, function (v) { return v.toFixed(2) + "%"; }) +
        sliderHtml("s79_days", "回购期限 (天)", 1, 90, 1, 14, function (v) { return v + " 天"; }) +
        '<div class="sim-readouts" id="s79_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s79_svg"></svg></div>' +
        "</div>";
      function upd() {
        var dirty = +el.querySelector("#s79_dirty").value;
        var hc = +el.querySelector("#s79_hc").value;
        var gc = +el.querySelector("#s79_gc").value;
        var sp = +el.querySelector("#s79_sp").value;
        var days = +el.querySelector("#s79_days").value;

        el.querySelector("#s79_dirty_v").textContent = dirty.toFixed(1);
        el.querySelector("#s79_hc_v").textContent = hc.toFixed(1) + "%";
        el.querySelector("#s79_gc_v").textContent = gc.toFixed(2) + "%";
        el.querySelector("#s79_sp_v").textContent = sp.toFixed(2) + "%";
        el.querySelector("#s79_days_v").textContent = days + " 天";

        var loan = dirty * (1 - hc / 100);
        var repoPrice = loan * (1 + (sp / 100) * (days / 360));
        var spread = gc - sp;
        var finVal = 100 * (days * (spread / 100)) / 360;
        var failsPen = Math.max(3.0 - gc, 0);

        el.querySelector("#s79_ro").innerHTML =
          readout("期初融出资金", "\\(" + loan.toFixed(3) + "\\)", "") +
          readout("到期回购价格", "\\(" + repoPrice.toFixed(3) + "\\)", "") +
          readout("特殊利差融资价值", "\\(" + finVal.toFixed(4) + "\\)", finVal > 0 ? "good" : "bad") +
          readout("交割失败罚息上限", "\\(" + failsPen.toFixed(2) + "\\%\\)", "");

        el.querySelector("#s79_svg").innerHTML =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="#1E293B">回购资金流与 OTR 特殊利差示意 (每 100 美元面值)</text>' +
          '<rect x="30" y="55" width="120" height="65" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>' +
          '<text x="90" y="80" font-size="11" font-weight="700" fill="#92400E" text-anchor="middle">债券全价 (脏价)</text>' +
          '<text x="90" y="102" font-size="16" font-weight="800" fill="#D97706" text-anchor="middle">' + dirty.toFixed(2) + "</text>" +

          '<line x1="150" y1="87" x2="180" y2="87" stroke="#475569" stroke-width="2"/>' +
          '<rect x="180" y="55" width="120" height="65" rx="8" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.5"/>' +
          '<text x="240" y="80" font-size="11" font-weight="700" fill="#3730A3" text-anchor="middle">折后融资 (h=' + hc.toFixed(1) + '%)</text>' +
          '<text x="240" y="102" font-size="16" font-weight="800" fill="#4F46E5" text-anchor="middle">' + loan.toFixed(2) + "</text>" +

          '<line x1="300" y1="87" x2="330" y2="87" stroke="#475569" stroke-width="2"/>' +
          '<rect x="330" y="55" width="120" height="65" rx="8" fill="#ECFDF5" stroke="#0D9488" stroke-width="1.5"/>' +
          '<text x="390" y="80" font-size="11" font-weight="700" fill="#115E59" text-anchor="middle">' + days + '日到期回购价</text>' +
          '<text x="390" y="102" font-size="16" font-weight="800" fill="#0D9488" text-anchor="middle">' + repoPrice.toFixed(2) + "</text>" +

          '<rect x="30" y="148" width="420" height="92" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>' +
          '<text x="240" y="174" font-size="12" font-weight="700" fill="#1E293B" text-anchor="middle">特殊利差 Special Spread = GC - Special = ' + spread.toFixed(2) + "%</text>" +
          '<text x="240" y="202" font-size="16" font-weight="800" fill="' + (finVal >= 0 ? "#16A34A" : "#DC2626") + '" text-anchor="middle">每 100 美元融资红利: ' + finVal.toFixed(4) + " 美元</text>" +
          '<text x="240" y="226" font-size="10.5" fill="#64748B" text-anchor="middle">2009 后 TMPG 交割失败罚息率 = max(3% - 联邦基金利率, 0) = ' + failsPen.toFixed(2) + "%</text>";
        applyMath(el);
      }
      ["s79_dirty", "s79_hc", "s79_gc", "s79_sp", "s79_days"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R80: LTP 期限匹配边际成本 vs 平均成本及或有信贷额度费用模拟器
  window.FRM_SIMULATORS[80] = {
    title: "流动性转移定价（LTP）与或有信贷额度费用模拟器",
    subtitle: "比较错误平均成本法与期限匹配边际成本法对业务线激励的扭曲，并计算未动用额度费率",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s80_avg", "平均资金池成本 (%)", 1.0, 5.0, 0.2, 2.2, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s80_mLong", "5年期边际融资成本 (%)", 2.0, 7.0, 0.2, 4.4, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s80_undrawn", "未动用信贷额度 (百万)", 10, 100, 5, 60, function (v) { return v + "M"; }) +
        sliderHtml("s80_total", "信贷总额度 (百万)", 50, 200, 10, 100, function (v) { return v + "M"; }) +
        sliderHtml("s80_prob", "压力提款概率 (%)", 10, 90, 5, 40, function (v) { return v + "%"; }) +
        sliderHtml("s80_cc", "缓冲持有成本 (bps)", 10, 150, 10, 50, function (v) { return v + " bps"; }) +
        '<div class="sim-readouts" id="s80_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s80_svg"></svg></div>' +
        "</div>";
      function upd() {
        var avgC = +el.querySelector("#s80_avg").value;
        var mLong = +el.querySelector("#s80_mLong").value;
        var undrawn = +el.querySelector("#s80_undrawn").value;
        var total = Math.max(undrawn, +el.querySelector("#s80_total").value);
        var prob = +el.querySelector("#s80_prob").value / 100;
        var ccBps = +el.querySelector("#s80_cc").value;

        el.querySelector("#s80_avg_v").textContent = avgC.toFixed(1) + "%";
        el.querySelector("#s80_mLong_v").textContent = mLong.toFixed(1) + "%";
        el.querySelector("#s80_undrawn_v").textContent = undrawn + "M";
        el.querySelector("#s80_total_v").textContent = total + "M";
        el.querySelector("#s80_prob_v").textContent = (prob * 100).toFixed(0) + "%";
        el.querySelector("#s80_cc_v").textContent = ccBps + " bps";

        var chargeBps = (undrawn / total) * prob * ccBps;
        var dollarCost = undrawn * prob * (ccBps / 10000);
        var subsidy = mLong - avgC;

        el.querySelector("#s80_ro").innerHTML =
          readout("长期贷款隐性补贴", "\\(" + subsidy.toFixed(2) + "\\%\\)", subsidy > 1.5 ? "bad" : "") +
          readout("或有流动性费率", "\\(" + chargeBps.toFixed(1) + "\\text{ bps}\\)", "") +
          readout("年度美元费用", "\\(" + (dollarCost * 1000).toFixed(1) + "\\text{ k}\\)", "good");

        var maxR = Math.max(mLong, avgC, 7) * 1.15;
        var hOf = function (v) { return (v / maxR) * 145; };

        el.querySelector("#s80_svg").innerHTML =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="#1E293B">错误平均法 vs 期限匹配 LTP（5年贷款激励对比）</text>' +
          '<line x1="40" y1="195" x2="290" y2="195" stroke="#475569" stroke-width="1.3"/>' +
          '<rect x="70" y="' + (195 - hOf(avgC)).toFixed(1) + '" width="64" height="' + hOf(avgC).toFixed(1) + '" rx="4" fill="#94A3B8"/>' +
          '<text x="102" y="' + (188 - hOf(avgC)).toFixed(1) + '" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">' + avgC.toFixed(1) + "%</text>" +
          '<text x="102" y="213" font-size="10.5" fill="#475569" text-anchor="middle">平均成本法</text>' +

          '<rect x="176" y="' + (195 - hOf(mLong)).toFixed(1) + '" width="64" height="' + hOf(mLong).toFixed(1) + '" rx="4" fill="#D97706"/>' +
          '<text x="208" y="' + (188 - hOf(mLong)).toFixed(1) + '" font-size="11" font-weight="700" fill="#D97706" text-anchor="middle">' + mLong.toFixed(1) + "%</text>" +
          '<text x="208" y="213" font-size="10.5" fill="#475569" text-anchor="middle">期限匹配边际法</text>' +

          '<rect x="305" y="55" width="155" height="150" rx="8" fill="#FFFBEB" stroke="#D97706"/>' +
          '<text x="382" y="80" font-size="11.5" font-weight="700" fill="#92400E" text-anchor="middle">未动用信贷额度</text>' +
          '<text x="382" y="102" font-size="10.5" fill="#475569" text-anchor="middle">占比 ' + ((undrawn / total) * 100).toFixed(0) + "%</text>" +
          '<text x="382" y="136" font-size="22" font-weight="800" fill="#D97706" text-anchor="middle">' + chargeBps.toFixed(1) + " bps</text>" +
          '<text x="382" y="162" font-size="11" fill="#1E293B" font-weight="700" text-anchor="middle">年费: ' + (dollarCost * 1000).toFixed(1) + " 千美元</text>" +
          '<text x="382" y="186" font-size="9.5" fill="#64748B" text-anchor="middle">按预期提款概率分摊</text>' +

          '<text x="240" y="246" font-size="10.5" fill="#64748B" text-anchor="middle">平均成本法少收 ' + subsidy.toFixed(2) + "% 流动性溢价，诱发银行过度堆砌长期低流动性资产</text>";
        applyMath(el);
      }
      ["s80_avg", "s80_mLong", "s80_undrawn", "s80_total", "s80_prob", "s80_cc"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };
})();
