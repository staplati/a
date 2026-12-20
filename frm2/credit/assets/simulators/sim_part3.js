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

  // R31: CDS 估值与信用三角 (s = lambda * (1 - R)) 定价模拟器
  window.FRM_SIMULATORS[31] = {
    title: "CDS 估值与信用三角定价模拟器",
    subtitle: "调节违约强度、回收率、无风险利率及合同票息，实时对比精确现金流定价、信用三角近似、二元 CDS 及预付金",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s31_lam", "违约强度 lambda (%)", 0.5, 10, 0.25, 3, function (v) { return (+v).toFixed(2) + "%"; }) +
        sliderHtml("s31_rr", "回收率 RR (%)", 0, 80, 5, 35, function (v) { return v + "%"; }) +
        sliderHtml("s31_r", "无风险连续利率 r (%)", 0.5, 8, 0.25, 4, function (v) { return (+v).toFixed(2) + "%"; }) +
        sliderHtml("s31_t", "CDS 期限 T (年)", 1, 7, 1, 3, function (v) { return v + " 年"; }) +
        sliderHtml("s31_c", "标准化固定票息 c (bps)", 50, 500, 25, 100, function (v) { return v + " bps"; }) +
        '<div class="sim-readouts" id="s31_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s31_svg"></svg></div>' +
        "</div>";
      var ids = ["s31_lam", "s31_rr", "s31_r", "s31_t", "s31_c"];
      function upd() {
        var lam = +el.querySelector("#s31_lam").value / 100;
        var rr = +el.querySelector("#s31_rr").value / 100;
        var r = +el.querySelector("#s31_r").value / 100;
        var T = +el.querySelector("#s31_t").value;
        var cBps = +el.querySelector("#s31_c").value;

        el.querySelector("#s31_lam_v").textContent = (lam * 100).toFixed(2) + "%";
        el.querySelector("#s31_rr_v").textContent = Math.round(rr * 100) + "%";
        el.querySelector("#s31_r_v").textContent = (r * 100).toFixed(2) + "%";
        el.querySelector("#s31_t_v").textContent = T + " 年";
        el.querySelector("#s31_c_v").textContent = cBps + " bps";

        var pvPrem = 0;
        var pvAcc = 0;
        var pvPay = 0;
        var psPrev = 1;
        var pds = [];
        var pss = [];
        for (var i = 1; i <= T; i++) {
          var ps = Math.exp(-lam * i);
          var pd = psPrev - ps;
          var df = Math.exp(-r * i);
          var dfMid = Math.exp(-r * (i - 0.5));
          pvPrem += ps * df;
          pvAcc += pd * 0.5 * dfMid;
          pvPay += pd * (1 - rr) * dfMid;
          pds.push(pd);
          pss.push(ps);
          psPrev = ps;
        }
        var annuity = pvPrem + pvAcc;
        var sExact = pvPay / Math.max(1e-9, annuity);
        var sTri = lam * (1 - rr);
        var sBin = rr < 1 ? sExact / (1 - rr) : 0;
        var sBps = sExact * 10000;
        var cDec = cBps / 10000;
        var price = 100 - 100 * annuity * (sExact - cDec);
        var payerNote = price > 100 ? "卖方付预付金" : (price < 100 ? "买方付预付金" : "无预付金");

        el.querySelector("#s31_ro").innerHTML =
          readout("精确 CDS 利差", "\\(" + sBps.toFixed(1) + "\\text{ bps}\\)", "") +
          readout("信用三角近似", "\\(" + (sTri * 10000).toFixed(1) + "\\text{ bps}\\)", "") +
          readout("二元 CDS (RR=0)", "\\(" + (sBin * 10000).toFixed(1) + "\\text{ bps}\\)", "") +
          readout("保费年金因子", "\\(" + annuity.toFixed(4) + "\\)", "") +
          readout("固定票息报价", "\\(" + price.toFixed(2) + "\\)", price > 100 ? "good" : "bad") +
          readout("前端结算方向", payerNote, "");

        var maxPd = Math.max.apply(null, pds.concat([0.05]));
        var barW = Math.min(36, Math.floor(240 / T) - 8);
        var startX = 48;
        var stepX = 380 / T;
        var bars = "";
        for (var k = 0; k < T; k++) {
          var hPd = (pds[k] / maxPd) * 95;
          var x = startX + k * stepX + (stepX - barW) / 2;
          bars +=
            '<rect x="' + x.toFixed(1) + '" y="' + (152 - hPd).toFixed(1) + '" width="' + barW + '" height="' + hPd.toFixed(1) + '" rx="3" fill="#4F46E5"/>' +
            '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (146 - hPd).toFixed(1) + '" font-size="9.5" fill="#1E293B" text-anchor="middle">' + (pds[k] * 100).toFixed(2) + '%</text>' +
            '<text x="' + (x + barW / 2).toFixed(1) + '" y="166" font-size="10" fill="#475569" text-anchor="middle">Y' + (k + 1) + '</text>';
        }

        var maxS = Math.max(sBin * 10000, sBps, sTri * 10000, cBps, 100) * 1.12;
        var scaleS = 260 / maxS;
        var wExact = sBps * scaleS;
        var wTri = (sTri * 10000) * scaleS;
        var wBin = (sBin * 10000) * scaleS;

        el.querySelector("#s31_svg").innerHTML =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="#1E293B">各年度边际违约概率 PD_t (常数 lambda=' + (lam * 100).toFixed(2) + '%)</text>' +
          '<line x1="36" y1="152" x2="450" y2="152" stroke="#CBD5E1" stroke-width="1"/>' +
          bars +
          '<line x1="20" y1="180" x2="460" y2="180" stroke="#E2E8F0" stroke-width="1"/>' +
          '<text x="20" y="200" font-size="12" font-weight="700" fill="#1E293B">利差对比 (bps)</text>' +
          '<text x="20" y="222" font-size="10.5" fill="#475569">精确 CDS</text>' +
          '<rect x="115" y="210" width="' + clamp(wExact, 2, 260).toFixed(1) + '" height="14" rx="3" fill="#4F46E5"/>' +
          '<text x="' + Math.min(435, 121 + wExact).toFixed(1) + '" y="221" font-size="10" fill="#1E293B" font-weight="700">' + sBps.toFixed(1) + ' bps</text>' +
          '<text x="20" y="244" font-size="10.5" fill="#475569">信用三角近似</text>' +
          '<rect x="115" y="232" width="' + clamp(wTri, 2, 260).toFixed(1) + '" height="14" rx="3" fill="#0D9488"/>' +
          '<text x="' + Math.min(435, 121 + wTri).toFixed(1) + '" y="243" font-size="10" fill="#0D9488" font-weight="700">' + (sTri * 10000).toFixed(1) + ' bps</text>' +
          '<text x="20" y="266" font-size="10.5" fill="#475569">二元 CDS (RR=0)</text>' +
          '<rect x="115" y="254" width="' + clamp(wBin, 2, 260).toFixed(1) + '" height="14" rx="3" fill="#D97706"/>' +
          '<text x="' + Math.min(435, 121 + wBin).toFixed(1) + '" y="265" font-size="10" fill="#B45309" font-weight="700">' + (sBin * 10000).toFixed(1) + ' bps</text>';

        applyMath(el);
      }
      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R32: 衍生品市场规模与双边/CCP 清算结构对比器
  window.FRM_SIMULATORS[32] = {
    title: "衍生品市场规模与清算结构对比器",
    subtitle: "还原图 32.2 基准比例 (场内 9% / OTC 91%)，拖动滑块模拟强制中央清算改革对无担保高风险敞口的压缩效果",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s32_etd", "场内衍生品占比 (%)", 5, 30, 1, 9, function (v) { return v + "%"; }) +
        sliderHtml("s32_ccp", "OTC 中央清算占比 (%)", 20, 85, 1, 60, function (v) { return v + "%"; }) +
        sliderHtml("s32_col", "双边 OTC 已担保占比 (%)", 40, 95, 1, 80, function (v) { return v + "%"; }) +
        sliderHtml("s32_tot", "全市场名义总额 (万亿美元)", 200, 900, 20, 600, function (v) { return v + "T"; }) +
        '<div class="sim-readouts" id="s32_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s32_svg"></svg></div>' +
        "</div>";
      var ids = ["s32_etd", "s32_ccp", "s32_col", "s32_tot"];
      function upd() {
        var etdP = +el.querySelector("#s32_etd").value;
        var ccpInOtc = +el.querySelector("#s32_ccp").value;
        var colInBil = +el.querySelector("#s32_col").value;
        var tot = +el.querySelector("#s32_tot").value;

        el.querySelector("#s32_etd_v").textContent = etdP + "%";
        el.querySelector("#s32_ccp_v").textContent = ccpInOtc + "%";
        el.querySelector("#s32_col_v").textContent = colInBil + "%";
        el.querySelector("#s32_tot_v").textContent = tot + "T";

        var otcP = 100 - etdP;
        var otcCcpP = otcP * (ccpInOtc / 100);
        var otcBilP = otcP - otcCcpP;
        var bilColP = otcBilP * (colInBil / 100);
        var bilUncP = otcBilP - bilColP;

        var totalCleared = etdP + otcCcpP;
        var uncAmt = tot * (bilUncP / 100);

        el.querySelector("#s32_ro").innerHTML =
          readout("中央清算总占比", "\\(" + totalCleared.toFixed(1) + "\\%\\)", totalCleared >= 60 ? "good" : "") +
          readout("OTC 中央清算", "\\(" + otcCcpP.toFixed(1) + "\\%\\)", "") +
          readout("双边已担保", "\\(" + bilColP.toFixed(1) + "\\%\\)", "") +
          readout("双边担保不足", "\\(" + bilUncP.toFixed(1) + "\\%\\)", bilUncP > 8 ? "bad" : "good") +
          readout("高风险绝对规模", "\\(" + uncAmt.toFixed(1) + "\\text{ T}\\)", bilUncP > 8 ? "bad" : "");

        var hMax = 190;
        var yBase = 235;
        var hEtd = (etdP / 100) * hMax;
        var hOtc = (otcP / 100) * hMax;
        var hOtcCcp = (ccpInOtc / 100) * hMax;
        var hOtcBil = hMax - hOtcCcp;
        var hBilCol = (colInBil / 100) * hMax;
        var hBilUnc = hMax - hBilCol;

        el.querySelector("#s32_svg").innerHTML =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="#1E293B">全球衍生品分层占比 (对标图 32.2)</text>' +

          '<rect x="42" y="' + (yBase - hMax) + '" width="84" height="' + hEtd.toFixed(1) + '" fill="#0D9488"/>' +
          '<rect x="42" y="' + (yBase - hOtc).toFixed(1) + '" width="84" height="' + hOtc.toFixed(1) + '" fill="#4F46E5"/>' +
          '<text x="84" y="' + (yBase - hMax + hEtd / 2 + 4).toFixed(1) + '" font-size="10.5" fill="#FFFFFF" text-anchor="middle" font-weight="700">场内 ' + etdP + '%</text>' +
          '<text x="84" y="' + (yBase - hOtc / 2 + 4).toFixed(1) + '" font-size="11" fill="#FFFFFF" text-anchor="middle" font-weight="700">OTC ' + otcP + '%</text>' +
          '<text x="84" y="256" font-size="10.5" fill="#475569" text-anchor="middle">全市场结构</text>' +

          '<rect x="192" y="' + (yBase - hMax) + '" width="84" height="' + hOtcCcp.toFixed(1) + '" fill="#16A34A"/>' +
          '<rect x="192" y="' + (yBase - hOtcBil).toFixed(1) + '" width="84" height="' + hOtcBil.toFixed(1) + '" fill="#D97706"/>' +
          '<text x="234" y="' + (yBase - hMax + hOtcCcp / 2 + 4).toFixed(1) + '" font-size="10.5" fill="#FFFFFF" text-anchor="middle" font-weight="700">CCP ' + ccpInOtc + '%</text>' +
          '<text x="234" y="' + (yBase - hOtcBil / 2 + 4).toFixed(1) + '" font-size="10.5" fill="#FFFFFF" text-anchor="middle" font-weight="700">双边 ' + (100 - ccpInOtc) + '%</text>' +
          '<text x="234" y="256" font-size="10.5" fill="#475569" text-anchor="middle">OTC 内部拆分</text>' +

          '<rect x="342" y="' + (yBase - hMax) + '" width="84" height="' + hBilCol.toFixed(1) + '" fill="#64748B"/>' +
          '<rect x="342" y="' + (yBase - hBilUnc).toFixed(1) + '" width="84" height="' + hBilUnc.toFixed(1) + '" fill="#DC2626"/>' +
          '<text x="384" y="' + (yBase - hMax + hBilCol / 2 + 4).toFixed(1) + '" font-size="10.5" fill="#FFFFFF" text-anchor="middle" font-weight="700">担保 ' + colInBil + '%</text>' +
          '<text x="384" y="' + (yBase - Math.max(12, hBilUnc / 2) + 4).toFixed(1) + '" font-size="10" fill="#FFFFFF" text-anchor="middle" font-weight="700">缺口 ' + (100 - colInBil) + '%</text>' +
          '<text x="384" y="256" font-size="10.5" fill="#475569" text-anchor="middle">双边内部拆分</text>' +

          '<line x1="126" y1="' + (yBase - hOtc).toFixed(1) + '" x2="192" y2="' + (yBase - hMax) + '" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3,3"/>' +
          '<line x1="126" y1="' + yBase + '" x2="192" y2="' + yBase + '" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3,3"/>' +
          '<line x1="276" y1="' + (yBase - hOtcBil).toFixed(1) + '" x2="342" y2="' + (yBase - hMax) + '" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3,3"/>' +
          '<line x1="276" y1="' + yBase + '" x2="342" y2="' + yBase + '" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3,3"/>';

        applyMath(el);
      }
      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R33: 交易对手信用风险 (CCR) 缓释组合影响模拟器
  window.FRM_SIMULATORS[33] = {
    title: "交易对手信用风险 (CCR) 缓释组合模拟器",
    subtitle: "依次叠加净额结算、担保品覆盖、CDS 对冲与错向风险 (WWR) 冲击，测算残余风险敞口与近似 CVA 成本",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s33_gross", "总正市值敞口 (百万美元)", 50, 500, 10, 200, function (v) { return v + "M"; }) +
        sliderHtml("s33_net", "净额抵消比例 (%)", 0, 85, 5, 50, function (v) { return v + "%"; }) +
        sliderHtml("s33_col", "担保品覆盖比例 (%)", 0, 90, 5, 60, function (v) { return v + "%"; }) +
        sliderHtml("s33_hdg", "信用对冲比例 (%)", 0, 60, 5, 20, function (v) { return v + "%"; }) +
        sliderHtml("s33_wwr", "错向风险 WWR 放大倍数", 1, 2.5, 0.1, 1.2, function (v) { return (+v).toFixed(1) + "x"; }) +
        sliderHtml("s33_pd", "对手违约概率 PD (%)", 1, 15, 0.5, 4, function (v) { return (+v).toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s33_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s33_svg"></svg></div>' +
        "</div>";
      var ids = ["s33_gross", "s33_net", "s33_col", "s33_hdg", "s33_wwr", "s33_pd"];
      function upd() {
        var gross = +el.querySelector("#s33_gross").value;
        var netR = +el.querySelector("#s33_net").value / 100;
        var colR = +el.querySelector("#s33_col").value / 100;
        var hdgR = +el.querySelector("#s33_hdg").value / 100;
        var wwr = +el.querySelector("#s33_wwr").value;
        var pd = +el.querySelector("#s33_pd").value / 100;

        el.querySelector("#s33_gross_v").textContent = gross + "M";
        el.querySelector("#s33_net_v").textContent = Math.round(netR * 100) + "%";
        el.querySelector("#s33_col_v").textContent = Math.round(colR * 100) + "%";
        el.querySelector("#s33_hdg_v").textContent = Math.round(hdgR * 100) + "%";
        el.querySelector("#s33_wwr_v").textContent = wwr.toFixed(1) + "x";
        el.querySelector("#s33_pd_v").textContent = (pd * 100).toFixed(1) + "%";

        var afterNet = gross * (1 - netR);
        var afterCol = afterNet * (1 - colR);
        var afterHdg = afterCol * (1 - hdgR);
        var finalExp = afterHdg * wwr;
        var lgd = 0.6;
        var cvaApprox = finalExp * pd * lgd;
        var reduction = (1 - finalExp / Math.max(0.01, gross)) * 100;

        el.querySelector("#s33_ro").innerHTML =
          readout("净额后敞口", "\\(" + afterNet.toFixed(1) + "\\text{ M}\\)", "") +
          readout("担保后敞口", "\\(" + afterCol.toFixed(1) + "\\text{ M}\\)", "") +
          readout("含 WWR 残余敞口", "\\(" + finalExp.toFixed(1) + "\\text{ M}\\)", finalExp > gross * 0.35 ? "bad" : "good") +
          readout("综合削减幅度", "\\(" + reduction.toFixed(1) + "\\%\\)", reduction >= 50 ? "good" : "bad") +
          readout("近似 CVA (LGD=60%)", "\\(" + cvaApprox.toFixed(2) + "\\text{ M}\\)", cvaApprox > 3 ? "bad" : "");

        var maxV = Math.max(gross, finalExp) * 1.12;
        var scale = 270 / maxV;
        var rows = [
          { lbl: "原始总正敞口", val: gross, col: "#64748B" },
          { lbl: "净额结算后", val: afterNet, col: "#4F46E5" },
          { lbl: "担保品覆盖后", val: afterCol, col: "#0D9488" },
          { lbl: "信用对冲后", val: afterHdg, col: "#16A34A" },
          { lbl: "计入 WWR 放大", val: finalExp, col: wwr > 1.3 ? "#DC2626" : "#D97706" }
        ];
        var svgRows = "";
        for (var i = 0; i < rows.length; i++) {
          var y = 52 + i * 42;
          var w = clamp(rows[i].val * scale, 2, 270);
          svgRows +=
            '<text x="20" y="' + (y + 16) + '" font-size="11" fill="#475569">' + rows[i].lbl + '</text>' +
            '<rect x="132" y="' + y + '" width="' + w.toFixed(1) + '" height="24" rx="4" fill="' + rows[i].col + '"/>' +
            '<text x="' + Math.min(435, 138 + w).toFixed(1) + '" y="' + (y + 16) + '" font-size="10.5" fill="#1E293B" font-weight="700">' + rows[i].val.toFixed(1) + 'M</text>';
        }

        el.querySelector("#s33_svg").innerHTML =
          '<text x="20" y="26" font-size="12" font-weight="700" fill="#1E293B">CCR 缓释链条与错向风险反弹 (百万美元)</text>' +
          svgRows +
          '<text x="20" y="266" font-size="10" fill="#64748B">提示：近似 CVA = 残余敞口 * PD * LGD (此处 LGD 固定为 60%)</text>';

        applyMath(el);
      }
      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R34: 双边净额结算与多边交易压缩敞口削减模拟器
  window.FRM_SIMULATORS[34] = {
    title: "双边净额结算与交易压缩削减模拟器",
    subtitle: "默认加载 MQ 34.1-3 的 5 笔 MtM 数据 (+5, -4, +2, +3, -6)，调节单笔估值实时对比无净额与有净额敞口",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s34_t1", "交易 1 MtM (M)", -15, 15, 1, 5, function (v) { return (v >= 0 ? "+" : "") + v; }) +
        sliderHtml("s34_t2", "交易 2 MtM (M)", -15, 15, 1, -4, function (v) { return (v >= 0 ? "+" : "") + v; }) +
        sliderHtml("s34_t3", "交易 3 MtM (M)", -15, 15, 1, 2, function (v) { return (v >= 0 ? "+" : "") + v; }) +
        sliderHtml("s34_t4", "交易 4 MtM (M)", -15, 15, 1, 3, function (v) { return (v >= 0 ? "+" : "") + v; }) +
        sliderHtml("s34_t5", "交易 5 MtM (M)", -15, 15, 1, -6, function (v) { return (v >= 0 ? "+" : "") + v; }) +
        '<div class="sim-readouts" id="s34_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s34_svg"></svg></div>' +
        "</div>";
      var ids = ["s34_t1", "s34_t2", "s34_t3", "s34_t4", "s34_t5"];
      function upd() {
        var vals = ids.map(function (id) { return +el.querySelector("#" + id).value; });
        ids.forEach(function (id, idx) {
          var v = vals[idx];
          el.querySelector("#" + id + "_v").textContent = (v >= 0 ? "+" : "") + v;
        });

        var noNet = 0;
        var sum = 0;
        var grossAbs = 0;
        vals.forEach(function (v) {
          if (v > 0) noNet += v;
          sum += v;
          grossAbs += Math.abs(v);
        });
        var withNet = Math.max(0, sum);
        var saved = noNet - withNet;
        var netEff = noNet > 0 ? (saved / noNet) * 100 : 0;
        var compNet = Math.abs(sum);
        var compSave = grossAbs > 0 ? ((grossAbs - compNet) / grossAbs) * 100 : 0;

        el.querySelector("#s34_ro").innerHTML =
          readout("无净额敞口", "\\(" + noNet + "\\text{ M}\\)", noNet > 0 ? "bad" : "") +
          readout("有净额敞口", "\\(" + withNet + "\\text{ M}\\)", "good") +
          readout("敞口净削减", "\\(" + netEff.toFixed(1) + "\\%\\)", netEff > 40 ? "good" : "") +
          readout("组合代数净值", "\\(" + (sum >= 0 ? "+" : "") + sum + "\\text{ M}\\)", "") +
          readout("压缩总名义削减", "\\(" + compSave.toFixed(1) + "\\%\\)", "");

        var yZero = 112;
        var scaleT = 5.2;
        var bars = "";
        for (var i = 0; i < 5; i++) {
          var v = vals[i];
          var x = 52 + i * 78;
          var h = Math.abs(v) * scaleT;
          var y = v >= 0 ? yZero - h : yZero;
          var col = v >= 0 ? "#4F46E5" : "#0D9488";
          bars +=
            '<rect x="' + x + '" y="' + y.toFixed(1) + '" width="44" height="' + Math.max(2, h).toFixed(1) + '" rx="3" fill="' + col + '"/>' +
            '<text x="' + (x + 22) + '" y="' + (v >= 0 ? y - 5 : y + h + 12).toFixed(1) + '" font-size="10" fill="#1E293B" text-anchor="middle" font-weight="700">' + (v >= 0 ? "+" : "") + v + '</text>' +
            '<text x="' + (x + 22) + '" y="196" font-size="10" fill="#64748B" text-anchor="middle">T' + (i + 1) + '</text>';
        }

        var maxE = Math.max(noNet, withNet, 10) * 1.15;
        var scaleE = 250 / maxE;
        var wNo = noNet * scaleE;
        var wYes = withNet * scaleE;

        el.querySelector("#s34_svg").innerHTML =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="#1E293B">单笔交易 MtM 分布 (紫=正敞口, 青=负抵消)</text>' +
          '<line x1="34" y1="' + yZero + '" x2="450" y2="' + yZero + '" stroke="#94A3B8" stroke-width="1.2"/>' +
          bars +
          '<line x1="20" y1="208" x2="460" y2="208" stroke="#E2E8F0" stroke-width="1"/>' +
          '<text x="20" y="232" font-size="11" fill="#475569">无净额 (正项相加)</text>' +
          '<rect x="148" y="218" width="' + clamp(wNo, 2, 250).toFixed(1) + '" height="18" rx="4" fill="#DC2626"/>' +
          '<text x="' + Math.min(435, 154 + wNo).toFixed(1) + '" y="231" font-size="10.5" fill="#DC2626" font-weight="700">' + noNet + 'M</text>' +
          '<text x="20" y="262" font-size="11" fill="#475569">有净额 (代数轧差)</text>' +
          '<rect x="148" y="248" width="' + clamp(wYes, 2, 250).toFixed(1) + '" height="18" rx="4" fill="#16A34A"/>' +
          '<text x="' + Math.min(435, 154 + wYes).toFixed(1) + '" y="261" font-size="10.5" fill="#16A34A" font-weight="700">' + withNet + 'M</text>';

        applyMath(el);
      }
      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R35: CSA 保证金追缴模拟器 (TH / MTA / IA / Haircut)
  window.FRM_SIMULATORS[35] = {
    title: "CSA 保证金追缴与折价率模拟器",
    subtitle: "对标图 35.1 / 35.2 计算变动保证金追缴/退回金额，检验 MTA 触发条件并计算折价率后所需提交债券市值",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s35_v", "当前组合估值 V (百万)", 0, 400, 5, 250, function (v) { return v + "M"; }) +
        sliderHtml("s35_c", "已持变动保证金余额 C (百万)", 0, 300, 5, 0, function (v) { return v + "M"; }) +
        sliderHtml("s35_th", "阈值 Threshold (百万)", 0, 150, 5, 100, function (v) { return v + "M"; }) +
        sliderHtml("s35_mta", "最小转移额 MTA (百万)", 0, 50, 5, 10, function (v) { return v + "M"; }) +
        sliderHtml("s35_im", "独立初始保证金 IM (百万)", 0, 80, 5, 0, function (v) { return v + "M"; }) +
        sliderHtml("s35_h", "证券折价率 Haircut (%)", 0, 25, 1, 5, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s35_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s35_svg"></svg></div>' +
        "</div>";
      var ids = ["s35_v", "s35_c", "s35_th", "s35_mta", "s35_im", "s35_h"];
      function upd() {
        var V = +el.querySelector("#s35_v").value;
        var C = +el.querySelector("#s35_c").value;
        var TH = +el.querySelector("#s35_th").value;
        var MTA = +el.querySelector("#s35_mta").value;
        var IM = +el.querySelector("#s35_im").value;
        var h = +el.querySelector("#s35_h").value / 100;

        el.querySelector("#s35_v_v").textContent = V + "M";
        el.querySelector("#s35_c_v").textContent = C + "M";
        el.querySelector("#s35_th_v").textContent = TH + "M";
        el.querySelector("#s35_mta_v").textContent = MTA + "M";
        el.querySelector("#s35_im_v").textContent = IM + "M";
        el.querySelector("#s35_h_v").textContent = Math.round(h * 100) + "%";

        var reqVM = Math.max(V - TH, 0);
        var rawCall = reqVM - C;
        var triggered = Math.abs(rawCall) >= MTA && Math.abs(rawCall) > 0;
        var actualCall = triggered ? rawCall : 0;
        var bondNeeded = actualCall > 0 ? actualCall / (1 - h) : 0;
        var statusTxt = !triggered ? "未达 MTA (不划转)" : (rawCall > 0 ? "追保 +" + rawCall.toFixed(0) + "M" : "退回 " + rawCall.toFixed(0) + "M");
        var cls = !triggered ? "" : (rawCall > 0 ? "bad" : "good");

        el.querySelector("#s35_ro").innerHTML =
          readout("应持变动保证金", "\\(" + reqVM.toFixed(0) + "\\text{ M}\\)", "") +
          readout("理论 CSA 差额", "\\(" + (rawCall >= 0 ? "+" : "") + rawCall.toFixed(0) + "\\text{ M}\\)", "") +
          readout("实际划转状态", statusTxt, cls) +
          readout("独立 IM (不净额)", "\\(" + IM.toFixed(0) + "\\text{ M}\\)", "") +
          readout("若用证券需提交", "\\(" + bondNeeded.toFixed(2) + "\\text{ M}\\)", bondNeeded > 0 ? "bad" : "");

        var maxScale = Math.max(V, C + TH, reqVM + TH + IM, 150) * 1.12;
        var scale = 300 / maxScale;
        var wTH = TH * scale;
        var wReqVM = reqVM * scale;
        var wV = V * scale;
        var wC = C * scale;
        var wIM = IM * scale;

        el.querySelector("#s35_svg").innerHTML =
          '<text x="20" y="26" font-size="12" font-weight="700" fill="#1E293B">CSA 敞口覆盖与追保分解 (百万美元)</text>' +

          '<text x="20" y="68" font-size="11" fill="#475569">组合估值 V</text>' +
          '<rect x="130" y="52" width="' + clamp(wV, 2, 300).toFixed(1) + '" height="24" rx="4" fill="#4F46E5"/>' +
          '<text x="' + Math.min(436, 136 + wV).toFixed(1) + '" y="68" font-size="10.5" fill="#1E293B" font-weight="700">' + V + 'M</text>' +

          '<text x="20" y="114" font-size="11" fill="#475569">TH + 应持 VM</text>' +
          '<rect x="130" y="98" width="' + clamp(wTH, 0, 300).toFixed(1) + '" height="24" rx="3" fill="#94A3B8"/>' +
          '<rect x="' + (130 + clamp(wTH, 0, 300)).toFixed(1) + '" y="98" width="' + clamp(wReqVM, 0, 300 - wTH).toFixed(1) + '" height="24" rx="3" fill="#0D9488"/>' +
          '<text x="' + Math.min(436, 136 + wTH + wReqVM).toFixed(1) + '" y="114" font-size="10.5" fill="#1E293B" font-weight="700">' + (TH + reqVM) + 'M</text>' +

          '<text x="20" y="160" font-size="11" fill="#475569">TH + 已持余额 C</text>' +
          '<rect x="130" y="144" width="' + clamp(wTH, 0, 300).toFixed(1) + '" height="24" rx="3" fill="#94A3B8"/>' +
          '<rect x="' + (130 + clamp(wTH, 0, 300)).toFixed(1) + '" y="144" width="' + clamp(wC, 0, 300 - wTH).toFixed(1) + '" height="24" rx="3" fill="' + (triggered && rawCall > 0 ? "#DC2626" : "#16A34A") + '"/>' +
          '<text x="' + Math.min(436, 136 + wTH + wC).toFixed(1) + '" y="160" font-size="10.5" fill="#1E293B" font-weight="700">' + (TH + C) + 'M</text>' +

          '<text x="20" y="206" font-size="11" fill="#475569">独立 IM (另行隔离)</text>' +
          '<rect x="130" y="190" width="' + clamp(wIM, 2, 300).toFixed(1) + '" height="24" rx="4" fill="#D97706"/>' +
          '<text x="' + Math.min(436, 136 + wIM).toFixed(1) + '" y="206" font-size="10.5" fill="#B45309" font-weight="700">' + IM + 'M</text>' +

          '<rect x="20" y="232" width="440" height="32" rx="6" fill="' + (!triggered ? "#F1F5F9" : (rawCall > 0 ? "#FEF2F2" : "#F0FDF4")) + '"/>' +
          '<text x="240" y="252" font-size="11.5" font-weight="700" text-anchor="middle" fill="' + (!triggered ? "#475569" : (rawCall > 0 ? "#DC2626" : "#16A34A")) + '">' +
          (!triggered ? "差额绝对值小于 MTA (" + MTA + "M)，本次无需划转" : (rawCall > 0 ? "触发追保 " + rawCall + "M；按 " + Math.round(h * 100) + "% 折价率需提交证券 " + bondNeeded.toFixed(2) + "M" : "触发退回多余保证金 " + Math.abs(rawCall) + "M")) +
          '</text>';

        applyMath(el);
      }
      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R36: CCP 多层违约瀑布 (Loss Waterfall) 冲击吸收模拟器
  window.FRM_SIMULATORS[36] = {
    title: "CCP 六层违约损失瀑布冲击模拟器",
    subtitle: "模拟违约会员造成的极端亏损冲击，直观观察违约方资产、CCP 自有资本、守约方违约基金及追缴权的逐层穿透顺序",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s36_loss", "违约损失总额 (十亿美元)", 1, 25, 0.5, 9.5, function (v) { return (+v).toFixed(1) + "B"; }) +
        sliderHtml("s36_im", "1. 违约方保证金 IM (B)", 1, 8, 0.5, 4, function (v) { return (+v).toFixed(1) + "B"; }) +
        sliderHtml("s36_ddf", "2. 违约方违约基金 (B)", 0.5, 4, 0.5, 1.5, function (v) { return (+v).toFixed(1) + "B"; }) +
        sliderHtml("s36_eq", "3. CCP 自有资本 (B)", 0.5, 4, 0.5, 1.5, function (v) { return (+v).toFixed(1) + "B"; }) +
        sliderHtml("s36_ndf", "4. 守约方违约基金 (B)", 2, 10, 0.5, 5, function (v) { return (+v).toFixed(1) + "B"; }) +
        sliderHtml("s36_roa", "5. 追缴权上限 (B)", 1, 8, 0.5, 4, function (v) { return (+v).toFixed(1) + "B"; }) +
        '<div class="sim-readouts" id="s36_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s36_svg"></svg></div>' +
        "</div>";
      var ids = ["s36_loss", "s36_im", "s36_ddf", "s36_eq", "s36_ndf", "s36_roa"];
      function upd() {
        var loss = +el.querySelector("#s36_loss").value;
        var caps = [
          { name: "1. 违约方保证金", cap: +el.querySelector("#s36_im").value, col: "#0D9488" },
          { name: "2. 违约方违约基金", cap: +el.querySelector("#s36_ddf").value, col: "#16A34A" },
          { name: "3. CCP 自有资本", cap: +el.querySelector("#s36_eq").value, col: "#4F46E5" },
          { name: "4. 守约方违约基金", cap: +el.querySelector("#s36_ndf").value, col: "#D97706" },
          { name: "5. 追加追缴权", cap: +el.querySelector("#s36_roa").value, col: "#EA580C" }
        ];
        el.querySelector("#s36_loss_v").textContent = loss.toFixed(1) + "B";
        el.querySelector("#s36_im_v").textContent = caps[0].cap.toFixed(1) + "B";
        el.querySelector("#s36_ddf_v").textContent = caps[1].cap.toFixed(1) + "B";
        el.querySelector("#s36_eq_v").textContent = caps[2].cap.toFixed(1) + "B";
        el.querySelector("#s36_ndf_v").textContent = caps[3].cap.toFixed(1) + "B";
        el.querySelector("#s36_roa_v").textContent = caps[4].cap.toFixed(1) + "B";

        var rem = loss;
        var used = [];
        var maxCap = 0;
        var breachedName = "已完全吸收";
        var foundStop = false;
        for (var i = 0; i < caps.length; i++) {
          var u = Math.min(rem, caps[i].cap);
          used.push(u);
          rem -= u;
          if (caps[i].cap > maxCap) maxCap = caps[i].cap;
          if (!foundStop && rem <= 1e-9) {
            breachedName = "止步第 " + (i + 1) + " 层";
            foundStop = true;
          }
        }
        if (rem > 1e-9) breachedName = "穿透至外部援助/倒闭";

        var totalCap = caps.reduce(function (acc, c) { return acc + c.cap; }, 0);
        var mutPct = loss > 0 ? ((used[3] + used[4] + rem) / loss) * 100 : 0;

        el.querySelector("#s36_ro").innerHTML =
          readout("冲击止步层级", breachedName, rem > 0 ? "bad" : (used[3] > 0 ? "" : "good")) +
          readout("前 5 层总缓冲", "\\(" + totalCap.toFixed(1) + "\\text{ B}\\)", "") +
          readout("第 6 层未吸收缺口", "\\(" + rem.toFixed(1) + "\\text{ B}\\)", rem > 0 ? "bad" : "good") +
          readout("亏损共担承担比例", "\\(" + mutPct.toFixed(1) + "\\%\\)", mutPct > 30 ? "bad" : "");

        var scale = 230 / Math.max(maxCap, 1);
        var rows = "";
        for (var k = 0; k < caps.length; k++) {
          var y = 46 + k * 38;
          var wCap = caps[k].cap * scale;
          var wUse = used[k] * scale;
          var hit = used[k] > 0;
          rows +=
            '<text x="20" y="' + (y + 16) + '" font-size="10.5" fill="#475569" font-weight="' + (hit ? "700" : "400") + '">' + caps[k].name + '</text>' +
            '<rect x="148" y="' + y + '" width="' + wCap.toFixed(1) + '" height="22" rx="4" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>' +
            (wUse > 0 ? '<rect x="148" y="' + y + '" width="' + Math.max(2, wUse).toFixed(1) + '" height="22" rx="4" fill="' + caps[k].col + '"/>' : '') +
            '<text x="' + Math.min(435, 154 + wCap).toFixed(1) + '" y="' + (y + 15) + '" font-size="10" fill="#1E293B" font-weight="700">' + used[k].toFixed(1) + '/' + caps[k].cap.toFixed(1) + 'B</text>';
        }

        rows +=
          '<rect x="20" y="238" width="440" height="30" rx="6" fill="' + (rem > 0 ? "#FEF2F2" : "#F0FDF4") + '"/>' +
          '<text x="240" y="257" font-size="11" font-weight="700" text-anchor="middle" fill="' + (rem > 0 ? "#DC2626" : "#16A34A") + '">' +
          (rem > 0 ? "第 6 层触发：缺口 " + rem.toFixed(1) + "B，须启用 VMGH / 撕毁合约 / 强制分配或央行流动性援助" : "违约损失 " + loss.toFixed(1) + "B 已被前 5 层完全吸收，CCP 维持正常运行") +
          '</text>';

        el.querySelector("#s36_svg").innerHTML =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="#1E293B">CCP 损失瀑布逐层消耗图 (已用 / 容量，十亿美元)</text>' +
          rows;

        applyMath(el);
      }
      ids.forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };
})();
