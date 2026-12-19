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

  // R66: 清算成本与 LVaR 压力模拟器（含 LCR/NSFR 仪表）
  window.FRM_SIMULATORS[66] = {
    title: "清算成本、LVaR 压力与 Basel III 双比率模拟器",
    subtitle: "调节价差均值、压力尾部倍数及 HQLA/ASF 规模，对比正常与压力 LVaR 及 LCR/NSFR 合规水位",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s66_pos", "组合头寸规模 (百万美元)", 10, 500, 10, 100, function (v) { return v + "M"; }) +
        sliderHtml("s66_mu", "正常比例价差均值 (bps)", 5, 120, 5, 25, function (v) { return v + " bps"; }) +
        sliderHtml("s66_sig", "价差波动率 (bps)", 5, 100, 5, 20, function (v) { return v + " bps"; }) +
        sliderHtml("s66_gam", "压力尾部倍数 gamma", 0, 5, 0.5, 2.5, function (v) { return v; }) +
        sliderHtml("s66_hqla", "HQLA 储备 / 30日净流出 (%)", 60, 160, 5, 115, function (v) { return v + "%"; }) +
        sliderHtml("s66_nsfr", "ASF / RSF (%)", 70, 150, 5, 105, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s66_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s66_svg"></svg></div>' +
        "</div>";
      var ids = ["s66_pos", "s66_mu", "s66_sig", "s66_gam", "s66_hqla", "s66_nsfr"];
      function upd() {
        var V = +el.querySelector("#s66_pos").value;
        var mu = +el.querySelector("#s66_mu").value;
        var sig = +el.querySelector("#s66_sig").value;
        var gam = +el.querySelector("#s66_gam").value;
        var lcr = +el.querySelector("#s66_hqla").value;
        var nsfr = +el.querySelector("#s66_nsfr").value;

        el.querySelector("#s66_pos_v").textContent = V + "M";
        el.querySelector("#s66_mu_v").textContent = mu + " bps";
        el.querySelector("#s66_sig_v").textContent = sig + " bps";
        el.querySelector("#s66_gam_v").textContent = gam;
        el.querySelector("#s66_hqla_v").textContent = lcr + "%";
        el.querySelector("#s66_nsfr_v").textContent = nsfr + "%";

        var var99 = V * 0.035;
        var lcNorm = V * (mu / 10000) / 2;
        var lcStress = V * ((mu + gam * sig) / 10000) / 2;
        var lvarNorm = var99 + lcNorm;
        var lvarStress = var99 + lcStress;
        var stressRatio = (lcStress / Math.max(0.001, lvarStress)) * 100;

        el.querySelector("#s66_ro").innerHTML =
          readout("基础 VaR (99%)", "\\(" + var99.toFixed(2) + "\\text{ M}\\)", "") +
          readout("压力清算成本", "\\(" + lcStress.toFixed(2) + "\\text{ M}\\)", lcStress > var99 * 0.4 ? "bad" : "") +
          readout("压力 LVaR", "\\(" + lvarStress.toFixed(2) + "\\text{ M}\\)", "") +
          readout("清算成本占 LVaR", "\\(" + stressRatio.toFixed(1) + "\\%\\)", stressRatio > 30 ? "bad" : "good") +
          readout("LCR 合规状态", lcr >= 100 ? lcr + "% (达标)" : lcr + "% (违约)", lcr >= 100 ? "good" : "bad") +
          readout("NSFR 合规状态", nsfr >= 100 ? nsfr + "% (达标)" : nsfr + "% (违约)", nsfr >= 100 ? "good" : "bad");

        var maxVal = Math.max(lvarStress * 1.15, var99 * 1.35, 1);
        var scale = 280 / maxVal;
        var wVar = var99 * scale;
        var wLcN = lcNorm * scale;
        var wLcS = lcStress * scale;
        var lcrW = clamp((lcr / 160) * 280, 0, 280);
        var nsfrW = clamp((nsfr / 160) * 280, 0, 280);
        var x100 = 150 + (100 / 160) * 280;

        el.querySelector("#s66_svg").innerHTML =
          '<text x="20" y="26" font-size="12" font-weight="700" fill="#1E293B">LVaR 构成拆解 (百万美元)</text>' +
          '<text x="20" y="64" font-size="11" fill="#475569">正常市场 LVaR</text>' +
          '<rect x="150" y="48" width="' + wVar.toFixed(1) + '" height="24" rx="4" fill="#4F46E5"/>' +
          '<rect x="' + (150 + wVar).toFixed(1) + '" y="48" width="' + Math.max(2, wLcN).toFixed(1) + '" height="24" rx="3" fill="#0D9488"/>' +
          '<text x="' + Math.min(435, 156 + wVar + wLcN).toFixed(1) + '" y="64" font-size="10.5" fill="#1E293B" font-weight="700">' + lvarNorm.toFixed(2) + "M</text>" +

          '<text x="20" y="106" font-size="11" fill="#475569">压力市场 LVaR</text>' +
          '<rect x="150" y="90" width="' + wVar.toFixed(1) + '" height="24" rx="4" fill="#4F46E5"/>' +
          '<rect x="' + (150 + wVar).toFixed(1) + '" y="90" width="' + Math.max(2, wLcS).toFixed(1) + '" height="24" rx="3" fill="#DC2626"/>' +
          '<text x="' + Math.min(435, 156 + wVar + wLcS).toFixed(1) + '" y="106" font-size="10.5" fill="#DC2626" font-weight="700">' + lvarStress.toFixed(2) + "M</text>" +

          '<rect x="150" y="128" width="12" height="10" fill="#4F46E5"/>' +
          '<text x="167" y="137" font-size="10" fill="#475569">市场风险 VaR</text>' +
          '<rect x="255" y="128" width="12" height="10" fill="#0D9488"/>' +
          '<text x="272" y="137" font-size="10" fill="#475569">正常价差成本</text>' +
          '<rect x="355" y="128" width="12" height="10" fill="#DC2626"/>' +
          '<text x="372" y="137" font-size="10" fill="#475569">压力价差成本</text>' +

          '<line x1="20" y1="158" x2="460" y2="158" stroke="#E2E8F0" stroke-width="1"/>' +
          '<text x="20" y="182" font-size="12" font-weight="700" fill="#1E293B">Basel III 最低监管比率仪表 (红线 = 100%)</text>' +

          '<text x="20" y="214" font-size="11" fill="#475569">LCR (30日短期)</text>' +
          '<rect x="150" y="200" width="280" height="18" rx="4" fill="#F1F5F9"/>' +
          '<rect x="150" y="200" width="' + lcrW.toFixed(1) + '" height="18" rx="4" fill="' + (lcr >= 100 ? "#16A34A" : "#DC2626") + '"/>' +
          '<text x="438" y="214" font-size="10.5" fill="#1E293B" font-weight="700">' + lcr + "%</text>" +

          '<text x="20" y="248" font-size="11" fill="#475569">NSFR (1年长期)</text>' +
          '<rect x="150" y="234" width="280" height="18" rx="4" fill="#F1F5F9"/>' +
          '<rect x="150" y="234" width="' + nsfrW.toFixed(1) + '" height="18" rx="4" fill="' + (nsfr >= 100 ? "#0D9488" : "#DC2626") + '"/>' +
          '<text x="438" y="248" font-size="10.5" fill="#1E293B" font-weight="700">' + nsfr + "%</text>" +

          '<line x1="' + x100.toFixed(1) + '" y1="194" x2="' + x100.toFixed(1) + '" y2="260" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/>' +
          '<text x="' + x100.toFixed(1) + '" y="272" font-size="10" fill="#DC2626" text-anchor="middle">100% 红线</text>';
        applyMath(el);
      }
      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R67: 杠杆效应、经济资产负债表与多日平仓 LVaR 模拟器
  window.FRM_SIMULATORS[67] = {
    title: "杠杆效应 ROE 放大与多日等额平仓 LVaR 模拟器",
    subtitle: "调整杠杆倍数 L、资产收益率及平仓天数 T，观察破产阈值与等额平仓乘数对比",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s67_L", "杠杆倍数 L = A / E", 1, 30, 1, 10, function (v) { return v + "x"; }) +
        sliderHtml("s67_rA", "资产收益率 rA (%)", -10, 15, 0.5, 6, function (v) { return v + "%"; }) +
        sliderHtml("s67_rD", "债务融资成本 rD (%)", 0, 10, 0.5, 3, function (v) { return v + "%"; }) +
        sliderHtml("s67_T", "分期等额平仓天数 T", 1, 30, 1, 10, function (v) { return v + " 天"; }) +
        '<div class="sim-readouts" id="s67_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 270" class="sim-svg" id="s67_svg"></svg></div>' +
        "</div>";
      function upd() {
        var L = +el.querySelector("#s67_L").value;
        var rA = +el.querySelector("#s67_rA").value;
        var rD = +el.querySelector("#s67_rD").value;
        var T = +el.querySelector("#s67_T").value;

        el.querySelector("#s67_L_v").textContent = L + "x";
        el.querySelector("#s67_rA_v").textContent = rA + "%";
        el.querySelector("#s67_rD_v").textContent = rD + "%";
        el.querySelector("#s67_T_v").textContent = T + " 天";

        var roe = L * rA - (L - 1) * rD;
        var wipeout = 100 / L;
        var unwindMult = Math.sqrt(((1 + T) * (1 + 2 * T)) / (6 * T));
        var naiveMult = Math.sqrt(T);
        var ratioPct = (unwindMult / naiveMult) * 100;

        el.querySelector("#s67_ro").innerHTML =
          readout("股东收益率 ROE", "\\(" + roe.toFixed(1) + "\\%\\)", roe >= 0 ? "good" : "bad") +
          readout("股本归零跌幅上限", "\\(-" + wipeout.toFixed(1) + "\\%\\)", wipeout <= 10 ? "bad" : "") +
          readout("等额平仓乘数", "\\(" + unwindMult.toFixed(3) + "\\)", "") +
          readout("对比常规 sqrt(T)", "\\(" + ratioPct.toFixed(1) + "\\%\\)", "good");

        var ptsNaive = [], ptsUnwind = [];
        var maxY = Math.sqrt(30) * 1.05;
        for (var d = 1; d <= 30; d++) {
          var x = 52 + ((d - 1) / 29) * 396;
          var yN = 220 - (Math.sqrt(d) / maxY) * 170;
          var mU = Math.sqrt(((1 + d) * (1 + 2 * d)) / (6 * d));
          var yU = 220 - (mU / maxY) * 170;
          ptsNaive.push(x.toFixed(1) + "," + yN.toFixed(1));
          ptsUnwind.push(x.toFixed(1) + "," + yU.toFixed(1));
        }
        var selX = 52 + ((T - 1) / 29) * 396;
        var selYN = 220 - (naiveMult / maxY) * 170;
        var selYU = 220 - (unwindMult / maxY) * 170;

        el.querySelector("#s67_svg").innerHTML =
          '<text x="24" y="24" font-size="12" font-weight="700" fill="#1E293B">风险乘数对比: 常规 sqrt(T) vs T日等额平仓</text>' +
          '<line x1="52" y1="220" x2="452" y2="220" stroke="#475569" stroke-width="1.4"/>' +
          '<line x1="52" y1="45" x2="52" y2="220" stroke="#475569" stroke-width="1.4"/>' +
          '<polyline fill="none" stroke="#94A3B8" stroke-width="2.2" stroke-dasharray="6,4" points="' + ptsNaive.join(" ") + '"/>' +
          '<polyline fill="none" stroke="#4F46E5" stroke-width="3" points="' + ptsUnwind.join(" ") + '"/>' +
          '<line x1="' + selX.toFixed(1) + '" y1="45" x2="' + selX.toFixed(1) + '" y2="220" stroke="#D97706" stroke-width="1.4" stroke-dasharray="3,3"/>' +
          '<circle cx="' + selX.toFixed(1) + '" cy="' + selYN.toFixed(1) + '" r="5" fill="#64748B"/>' +
          '<circle cx="' + selX.toFixed(1) + '" cy="' + selYU.toFixed(1) + '" r="5.5" fill="#4F46E5"/>' +
          '<text x="300" y="68" font-size="10.5" fill="#64748B">-- 持有到期 sqrt(T) = ' + naiveMult.toFixed(2) + "</text>" +
          '<text x="300" y="86" font-size="10.5" fill="#4F46E5" font-weight="700">- 等额平仓 = ' + unwindMult.toFixed(2) + "</text>" +
          '<text x="250" y="246" font-size="11" fill="#475569" text-anchor="middle">平仓期 T (1 至 30 天)</text>' +
          '<text x="20" y="135" font-size="11" fill="#475569" transform="rotate(-90 20 135)" text-anchor="middle">LVaR 乘数</text>' +
          '<rect x="65" y="48" width="175" height="44" rx="6" fill="#F8FAFC" stroke="#CBD5E1"/>' +
          '<text x="76" y="66" font-size="10.5" fill="#1E293B">杠杆 ' + L + 'x: 资产仅跌 ' + wipeout.toFixed(1) + '% 即破产</text>' +
          '<text x="76" y="83" font-size="10.5" font-weight="700" fill="' + (roe >= 0 ? "#16A34A" : "#DC2626") + '">ROE = ' + roe.toFixed(1) + '% (边际 rA-rD = ' + (rA - rD).toFixed(1) + '%)</text>';
        applyMath(el);
      }
      ["s67_L", "s67_rA", "s67_rD", "s67_T"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R68: EWI 红黄绿预警仪表盘与阈值校准器
  window.FRM_SIMULATORS[68] = {
    title: "早期预警指标（EWI）红黄绿灯校准与触发器",
    subtitle: "模拟融资利差、抵押品折价率与存贷比波动，实时观察绿/琥珀/红三级预警信号及行动响应",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s68_k1", "琥珀阈值倍数 k1 (mean + k1*sd)", 0.5, 2.0, 0.25, 1.0, function (v) { return v + " sd"; }) +
        sliderHtml("s68_k2", "红色阈值倍数 k2 (mean + k2*sd)", 1.5, 3.5, 0.25, 2.0, function (v) { return v + " sd"; }) +
        sliderHtml("s68_cds", "本行 5Y CDS 利差 Z 分数", -1, 4, 0.2, 1.4, function (v) { return v + " sd"; }) +
        sliderHtml("s68_hc", "回购抵押品折价率 Z 分数", -1, 4, 0.2, 0.6, function (v) { return v + " sd"; }) +
        sliderHtml("s68_dep", "核心存款单日流失 Z 分数", -1, 4, 0.2, 2.2, function (v) { return v + " sd"; }) +
        '<div class="sim-readouts" id="s68_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s68_svg"></svg></div>' +
        "</div>";
      function status(z, k1, k2) {
        if (z >= k2) return { lvl: "RED", lbl: "红灯 · 立即升级", col: "#DC2626" };
        if (z >= k1) return { lvl: "AMBER", lbl: "琥珀 · 加密监控", col: "#D97706" };
        return { lvl: "GREEN", lbl: "绿灯 · 正常", col: "#16A34A" };
      }
      function upd() {
        var k1 = +el.querySelector("#s68_k1").value;
        var k2 = Math.max(k1 + 0.25, +el.querySelector("#s68_k2").value);
        var zCds = +el.querySelector("#s68_cds").value;
        var zHc = +el.querySelector("#s68_hc").value;
        var zDep = +el.querySelector("#s68_dep").value;

        el.querySelector("#s68_k1_v").textContent = k1 + " sd";
        el.querySelector("#s68_k2_v").textContent = k2 + " sd";
        el.querySelector("#s68_cds_v").textContent = zCds + " sd";
        el.querySelector("#s68_hc_v").textContent = zHc + " sd";
        el.querySelector("#s68_dep_v").textContent = zDep + " sd";

        var items = [
          { name: "5Y CDS 利差 (市场信号)", z: zCds, s: status(zCds, k1, k2) },
          { name: "回购折价率 (融资信号)", z: zHc, s: status(zHc, k1, k2) },
          { name: "存款单日流失 (内生信号)", z: zDep, s: status(zDep, k1, k2) }
        ];
        var redCnt = items.filter(function (x) { return x.s.lvl === "RED"; }).length;
        var ambCnt = items.filter(function (x) { return x.s.lvl === "AMBER"; }).length;
        var overall = redCnt > 0 ? "启动 CFP 二/三级响应" : (ambCnt > 0 ? "召开 ALCO 加强监控" : "维持常规日终监控");

        el.querySelector("#s68_ro").innerHTML =
          readout("红灯 / 琥珀数量", redCnt + " 红 / " + ambCnt + " 琥珀", redCnt > 0 ? "bad" : "good") +
          readout("建议治理动作", overall, redCnt > 0 ? "bad" : (ambCnt > 0 ? "" : "good"));

        var xOf = function (z) { return 155 + ((z + 1) / 5) * 290; };
        var rows = items.map(function (it, idx) {
          var y = 68 + idx * 58;
          var xVal = xOf(clamp(it.z, -1, 4));
          return (
            '<text x="18" y="' + (y + 15) + '" font-size="11" font-weight="700" fill="#1E293B">' + it.name + "</text>" +
            '<rect x="155" y="' + y + '" width="' + (xOf(k1) - 155).toFixed(1) + '" height="22" fill="#DCFCE7"/>' +
            '<rect x="' + xOf(k1).toFixed(1) + '" y="' + y + '" width="' + (xOf(k2) - xOf(k1)).toFixed(1) + '" height="22" fill="#FEF3C7"/>' +
            '<rect x="' + xOf(k2).toFixed(1) + '" y="' + y + '" width="' + (445 - xOf(k2)).toFixed(1) + '" height="22" fill="#FEE2E2"/>' +
            '<circle cx="' + xVal.toFixed(1) + '" cy="' + (y + 11) + '" r="8" fill="' + it.s.col + '" stroke="#fff" stroke-width="2"/>' +
            '<text x="450" y="' + (y + 15) + '" font-size="10" fill="' + it.s.col + '" font-weight="700" text-anchor="end">' + it.z.toFixed(1) + " sd</text>"
          );
        }).join("");

        el.querySelector("#s68_svg").innerHTML =
          '<text x="18" y="28" font-size="12" font-weight="700" fill="#1E293B">EWI 历史波动率校准带 (-1 sd 至 +4 sd)</text>' +
          rows +
          '<line x1="' + xOf(k1).toFixed(1) + '" y1="54" x2="' + xOf(k1).toFixed(1) + '" y2="222" stroke="#D97706" stroke-width="1.6" stroke-dasharray="4,3"/>' +
          '<line x1="' + xOf(k2).toFixed(1) + '" y1="54" x2="' + xOf(k2).toFixed(1) + '" y2="222" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="4,3"/>' +
          '<text x="' + xOf(k1).toFixed(1) + '" y="48" font-size="10" fill="#D97706" text-anchor="middle">k1=' + k1 + "</text>" +
          '<text x="' + xOf(k2).toFixed(1) + '" y="48" font-size="10" fill="#DC2626" text-anchor="middle">k2=' + k2 + "</text>" +
          '<rect x="18" y="232" width="430" height="24" rx="5" fill="#F8FAFC" stroke="#CBD5E1"/>' +
          '<text x="233" y="248" font-size="11" font-weight="700" fill="' + (redCnt > 0 ? "#DC2626" : (ambCnt > 0 ? "#D97706" : "#16A34A")) + '" text-anchor="middle">综合触发结论: ' + overall + "</text>";
        applyMath(el);
      }
      ["s68_k1", "s68_k2", "s68_cds", "s68_hc", "s68_dep"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R69: 银行合格市政债税后收益 / TEY 与久期免疫计算器
  window.FRM_SIMULATORS[69] = {
    title: "银行合格市政债净税后收益、TEY 与久期敏感度模拟器",
    subtitle: "调节免税市政债票息、税率、借款利率及修正久期，比较 TEY 并估算利率跳升价格冲击",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s69_rm", "市政债名义收益率 (%)", 1, 8, 0.25, 4.0, function (v) { return v + "%"; }) +
        sliderHtml("s69_tax", "银行边际税率 t (%)", 10, 40, 1, 21, function (v) { return v + "%"; }) +
        sliderHtml("s69_rb", "融资借款利率 rB (%)", 0.5, 7, 0.25, 3.0, function (v) { return v + "%"; }) +
        sliderHtml("s69_d", "可抵扣利息比例 d (%)", 0, 100, 10, 80, function (v) { return v + "%"; }) +
        sliderHtml("s69_dur", "债券久期 D (年)", 1, 15, 0.5, 6, function (v) { return v + " 年"; }) +
        sliderHtml("s69_di", "利率变动冲击 (bps)", -200, 200, 25, 100, function (v) { return v + " bps"; }) +
        '<div class="sim-readouts" id="s69_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s69_svg"></svg></div>' +
        "</div>";
      function upd() {
        var rm = +el.querySelector("#s69_rm").value;
        var t = +el.querySelector("#s69_tax").value / 100;
        var rb = +el.querySelector("#s69_rb").value;
        var d = +el.querySelector("#s69_d").value / 100;
        var dur = +el.querySelector("#s69_dur").value;
        var di = +el.querySelector("#s69_di").value / 10000;

        el.querySelector("#s69_rm_v").textContent = rm.toFixed(2) + "%";
        el.querySelector("#s69_tax_v").textContent = (t * 100).toFixed(0) + "%";
        el.querySelector("#s69_rb_v").textContent = rb.toFixed(2) + "%";
        el.querySelector("#s69_d_v").textContent = (d * 100).toFixed(0) + "%";
        el.querySelector("#s69_dur_v").textContent = dur + " 年";
        el.querySelector("#s69_di_v").textContent = (di * 10000).toFixed(0) + " bps";

        var tey = rm / (1 - t);
        var rNet = rm - rb + t * d * rb;
        var dP = -(dur * di / (1 + rm / 200)) * 100;

        el.querySelector("#s69_ro").innerHTML =
          readout("税收等价收益率 TEY", "\\(" + tey.toFixed(2) + "\\%\\)", "good") +
          readout("银行合格净税后收益", "\\(" + rNet.toFixed(2) + "\\%\\)", rNet >= 0 ? "good" : "bad") +
          readout("利率冲击价格变动", "\\(" + dP.toFixed(2) + "\\%\\)", dP >= 0 ? "good" : "bad");

        var maxR = Math.max(tey, rm, Math.abs(rNet), 6) * 1.2;
        var barH = function (v) { return clamp((Math.abs(v) / maxR) * 130, 2, 130); };

        el.querySelector("#s69_svg").innerHTML =
          '<text x="20" y="26" font-size="12" font-weight="700" fill="#1E293B">收益对比与久期价格敏感度</text>' +
          '<line x1="40" y1="185" x2="290" y2="185" stroke="#475569" stroke-width="1.3"/>' +
          '<rect x="65" y="' + (185 - barH(rm)).toFixed(1) + '" width="48" height="' + barH(rm).toFixed(1) + '" rx="4" fill="#4F46E5"/>' +
          '<text x="89" y="' + (178 - barH(rm)).toFixed(1) + '" font-size="10.5" fill="#4F46E5" font-weight="700" text-anchor="middle">' + rm.toFixed(2) + "%</text>" +
          '<text x="89" y="202" font-size="10.5" fill="#475569" text-anchor="middle">名义免税</text>' +

          '<rect x="142" y="' + (185 - barH(tey)).toFixed(1) + '" width="48" height="' + barH(tey).toFixed(1) + '" rx="4" fill="#0D9488"/>' +
          '<text x="166" y="' + (178 - barH(tey)).toFixed(1) + '" font-size="10.5" fill="#0D9488" font-weight="700" text-anchor="middle">' + tey.toFixed(2) + "%</text>" +
          '<text x="166" y="202" font-size="10.5" fill="#475569" text-anchor="middle">TEY 折算</text>' +

          '<rect x="219" y="' + (rNet >= 0 ? (185 - barH(rNet)) : 185).toFixed(1) + '" width="48" height="' + barH(rNet).toFixed(1) + '" rx="4" fill="' + (rNet >= 0 ? "#D97706" : "#DC2626") + '"/>' +
          '<text x="243" y="' + (rNet >= 0 ? (178 - barH(rNet)) : (198 + barH(rNet))).toFixed(1) + '" font-size="10.5" fill="' + (rNet >= 0 ? "#D97706" : "#DC2626") + '" font-weight="700" text-anchor="middle">' + rNet.toFixed(2) + "%</text>" +
          '<text x="243" y="202" font-size="10.5" fill="#475569" text-anchor="middle">净税后</text>' +

          '<rect x="315" y="55" width="145" height="150" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>' +
          '<text x="387" y="80" font-size="11.5" font-weight="700" fill="#1E293B" text-anchor="middle">久期价格冲击</text>' +
          '<text x="387" y="120" font-size="22" font-weight="800" fill="' + (dP >= 0 ? "#16A34A" : "#DC2626") + '" text-anchor="middle">' + (dP >= 0 ? "+" : "") + dP.toFixed(2) + "%</text>" +
          '<text x="387" y="148" font-size="10.5" fill="#475569" text-anchor="middle">D = ' + dur + " 年</text>" +
          '<text x="387" y="166" font-size="10.5" fill="#475569" text-anchor="middle">冲击 = ' + (di * 10000).toFixed(0) + " bps</text>" +
          '<text x="387" y="188" font-size="9.5" fill="#64748B" text-anchor="middle">(假设半年付息 m = 2)</text>' +
          '<text x="240" y="242" font-size="10.5" fill="#64748B" text-anchor="middle">银行合格市政债 (BQ) 保留 80% 融资利息税盾，显著抬升净收益</text>';
        applyMath(el);
      }
      ["s69_rm", "s69_tax", "s69_rb", "s69_d", "s69_dur", "s69_di"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R70: 净流动性头寸与资金结构法流动性需求测算器
  window.FRM_SIMULATORS[70] = {
    title: "净流动性头寸与资金结构法（TLR）需求测算器",
    subtitle: "按热钱/脆弱/核心三档存款设置备付率并叠加潜在贷款增长，计算银行总流动性需求",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s70_hot", "热钱存款 (百万, 准备率95%)", 20, 300, 10, 100, function (v) { return v + "M"; }) +
        sliderHtml("s70_vul", "脆弱资金 (百万, 准备率30%)", 50, 400, 10, 180, function (v) { return v + "M"; }) +
        sliderHtml("s70_core", "核心存款 (百万, 准备率15%)", 100, 800, 20, 400, function (v) { return v + "M"; }) +
        sliderHtml("s70_loan", "潜在贷款增量需求 (百万, 100%)", 0, 200, 10, 60, function (v) { return v + "M"; }) +
        sliderHtml("s70_rr", "法定准备金率 R (%)", 0, 15, 1, 10, function (v) { return v + "%"; }) +
        sliderHtml("s70_sup", "可用流动供给 (百万)", 50, 500, 10, 240, function (v) { return v + "M"; }) +
        '<div class="sim-readouts" id="s70_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s70_svg"></svg></div>' +
        "</div>";
      function upd() {
        var hot = +el.querySelector("#s70_hot").value;
        var vul = +el.querySelector("#s70_vul").value;
        var core = +el.querySelector("#s70_core").value;
        var loan = +el.querySelector("#s70_loan").value;
        var rr = +el.querySelector("#s70_rr").value / 100;
        var sup = +el.querySelector("#s70_sup").value;

        el.querySelector("#s70_hot_v").textContent = hot + "M";
        el.querySelector("#s70_vul_v").textContent = vul + "M";
        el.querySelector("#s70_core_v").textContent = core + "M";
        el.querySelector("#s70_loan_v").textContent = loan + "M";
        el.querySelector("#s70_rr_v").textContent = (rr * 100).toFixed(0) + "%";
        el.querySelector("#s70_sup_v").textContent = sup + "M";

        var reqHot = 0.95 * hot * (1 - rr);
        var reqVul = 0.30 * vul * (1 - rr);
        var reqCore = 0.15 * core * (1 - rr);
        var tlr = reqHot + reqVul + reqCore + loan;
        var nlp = sup - tlr;

        el.querySelector("#s70_ro").innerHTML =
          readout("存款端流动性需求", "\\(" + (reqHot + reqVul + reqCore).toFixed(1) + "\\text{ M}\\)", "") +
          readout("总流动性需求 TLR", "\\(" + tlr.toFixed(1) + "\\text{ M}\\)", "") +
          readout("净流动性头寸 NLP", "\\(" + (nlp >= 0 ? "+" : "") + nlp.toFixed(1) + "\\text{ M}\\)", nlp >= 0 ? "good" : "bad");

        var maxV = Math.max(tlr, sup, 100) * 1.15;
        var w = function (v) { return (v / maxV) * 300; };

        var x0 = 130;
        var wHot = w(reqHot), wVul = w(reqVul), wCore = w(reqCore), wLoan = w(loan), wSup = w(sup);

        el.querySelector("#s70_svg").innerHTML =
          '<text x="20" y="28" font-size="12" font-weight="700" fill="#1E293B">资金结构法总需求 (TLR) vs 流动性供给</text>' +
          '<text x="20" y="76" font-size="11" fill="#475569">总需求 TLR</text>' +
          '<rect x="' + x0 + '" y="58" width="' + wHot.toFixed(1) + '" height="28" fill="#DC2626"/>' +
          '<rect x="' + (x0 + wHot).toFixed(1) + '" y="58" width="' + wVul.toFixed(1) + '" height="28" fill="#D97706"/>' +
          '<rect x="' + (x0 + wHot + wVul).toFixed(1) + '" y="58" width="' + wCore.toFixed(1) + '" height="28" fill="#4F46E5"/>' +
          '<rect x="' + (x0 + wHot + wVul + wCore).toFixed(1) + '" y="58" width="' + wLoan.toFixed(1) + '" height="28" fill="#9333EA"/>' +
          '<text x="' + (x0 + wHot + wVul + wCore + wLoan + 6).toFixed(1) + '" y="76" font-size="10.5" font-weight="700" fill="#1E293B">' + tlr.toFixed(0) + "M</text>" +

          '<text x="20" y="130" font-size="11" fill="#475569">可用流动性供给</text>' +
          '<rect x="' + x0 + '" y="112" width="' + wSup.toFixed(1) + '" height="28" rx="3" fill="#0D9488"/>' +
          '<text x="' + (x0 + wSup + 6).toFixed(1) + '" y="130" font-size="10.5" font-weight="700" fill="#0D9488">' + sup.toFixed(0) + "M</text>" +

          '<rect x="20" y="168" width="12" height="10" fill="#DC2626"/><text x="36" y="177" font-size="10" fill="#475569">热钱 (' + reqHot.toFixed(1) + "M)</text>" +
          '<rect x="135" y="168" width="12" height="10" fill="#D97706"/><text x="151" y="177" font-size="10" fill="#475569">脆弱 (' + reqVul.toFixed(1) + "M)</text>" +
          '<rect x="250" y="168" width="12" height="10" fill="#4F46E5"/><text x="266" y="177" font-size="10" fill="#475569">核心 (' + reqCore.toFixed(1) + "M)</text>" +
          '<rect x="365" y="168" width="12" height="10" fill="#9333EA"/><text x="381" y="177" font-size="10" fill="#475569">贷款 (' + loan.toFixed(0) + "M)</text>" +

          '<rect x="20" y="205" width="440" height="40" rx="8" fill="' + (nlp >= 0 ? "#ECFDF5" : "#FEF2F2") + '" stroke="' + (nlp >= 0 ? "#16A34A" : "#DC2626") + '"/>' +
          '<text x="240" y="230" font-size="12.5" font-weight="800" fill="' + (nlp >= 0 ? "#16A34A" : "#DC2626") + '" text-anchor="middle">' +
          (nlp >= 0 ? "流动性盈余 (Surplus): +" : "流动性赤字 (Deficit): ") + nlp.toFixed(1) + " 百万美元</text>";
        applyMath(el);
      }
      ["s70_hot", "s70_vul", "s70_core", "s70_loan", "s70_rr", "s70_sup"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };
})();
