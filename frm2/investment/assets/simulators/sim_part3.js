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

  // R93: 对冲基金“2+20”高水位线非对称收益与危机相关性收敛模拟器
  window.FRM_SIMULATORS[93] = {
    title: "对冲基金 “2+20” 高水位线 (HWM) 非对称收益模拟器",
    subtitle: "调节毛收益率、管理费、业绩提成、高水位线缺口与危机相关性，观察期权式激励费与风险分担不对称",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s93_gross", "年度毛收益率 (%)", -25, 45, 1, 18, function (v) { return (v >= 0 ? "+" : "") + v + "%"; }) +
        sliderHtml("s93_mgmt", "管理费率 (%)", 0.5, 3.0, 0.25, 2.0, function (v) { return v.toFixed(2) + "%"; }) +
        sliderHtml("s93_inc", "业绩提成率 (%)", 0, 30, 2, 20, function (v) { return v + "%"; }) +
        sliderHtml("s93_hwm", "高水位线 (期初净值=100)", 100, 125, 5, 100, function (v) { return v; }) +
        sliderHtml("s93_skin", "经理跟投比例 (%)", 0, 30, 2, 5, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s93_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s93_svg"></svg></div>' +
        "</div>";

      var ids = ["s93_gross", "s93_mgmt", "s93_inc", "s93_hwm", "s93_skin"];
      function upd() {
        var g = +el.querySelector("#s93_gross").value;
        var m = +el.querySelector("#s93_mgmt").value;
        var inc = +el.querySelector("#s93_inc").value / 100;
        var hwm = +el.querySelector("#s93_hwm").value;
        var skin = +el.querySelector("#s93_skin").value / 100;

        el.querySelector("#s93_gross_v").textContent = (g >= 0 ? "+" : "") + g + "%";
        el.querySelector("#s93_mgmt_v").textContent = m.toFixed(2) + "%";
        el.querySelector("#s93_inc_v").textContent = Math.round(inc * 100) + "%";
        el.querySelector("#s93_hwm_v").textContent = hwm;
        el.querySelector("#s93_skin_v").textContent = Math.round(skin * 100) + "%";

        function mgrFee(gr) {
          var afterMgmt = 100 * (1 + gr / 100) - m;
          var perf = Math.max(0, afterMgmt - hwm) * inc;
          return m + perf;
        }
        var totalFee = mgrFee(g);
        var netRet = g - totalFee;
        var skinPnl = skin * netRet;
        var riskAlert = hwm > 105 && skin < 0.1 ? "水下高赌博倾向!" : (skin >= 0.15 ? "利益高度绑定" : "轻度代理风险");

        el.querySelector("#s93_ro").innerHTML =
          readout("总收费 (管理+提成)", "\\(" + totalFee.toFixed(2) + "\\%\\)", "") +
          readout("投资者净收益", "\\(" + (netRet >= 0 ? "+" : "") + netRet.toFixed(2) + "\\%\\)", netRet >= 0 ? "good" : "bad") +
          readout("经理跟投盈亏 (占规模)", "\\(" + (skinPnl >= 0 ? "+" : "") + skinPnl.toFixed(2) + "\\%\\)", "") +
          readout("委托-代理评估", riskAlert, hwm > 105 && skin < 0.1 ? "bad" : (skin >= 0.15 ? "good" : ""));

        var padL = 44, padR = 24, padT = 34, padB = 38;
        var w = 480 - padL - padR, h = 280 - padT - padB;
        function sx(gr) { return padL + ((gr + 25) / 70) * w; }
        function sy(fee) { return padT + h - (clamp(fee, -5, 16) + 5) / 21 * h; }

        var svg = '<text x="18" y="20" font-size="12" font-weight="700" fill="#1E293B">经理总收益曲线 (呈看涨期权式凸性非对称)</text>';
        svg += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + h) + '" stroke="#94A3B8"/>';
        svg += '<line x1="' + padL + '" y1="' + sy(0).toFixed(1) + '" x2="' + (padL + w) + '" y2="' + sy(0).toFixed(1) + '" stroke="#64748B" stroke-dasharray="3,2"/>';

        var pts = [], ptsSkin = [];
        for (var gr = -25; gr <= 45; gr += 2) {
          var f = mgrFee(gr);
          pts.push(sx(gr).toFixed(1) + "," + sy(f).toFixed(1));
          ptsSkin.push(sx(gr).toFixed(1) + "," + sy(f + skin * (gr - f)).toFixed(1));
        }
        svg += '<polyline fill="none" stroke="#4F46E5" stroke-width="2.5" points="' + pts.join(" ") + '"/>';
        svg += '<polyline fill="none" stroke="#0D9488" stroke-width="2" stroke-dasharray="4,3" points="' + ptsSkin.join(" ") + '"/>';

        var cx = sx(g), cy = sy(totalFee);
        svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="6" fill="#E11D48" stroke="#FFFFFF" stroke-width="1.5"/>';
        svg += '<text x="' + clamp(cx + 8, padL + 4, padL + w - 95).toFixed(1) + '" y="' + clamp(cy - 6, padT + 14, padT + h - 8).toFixed(1) + '" font-size="9" font-weight="700" fill="#BE123C">Fee=' + totalFee.toFixed(1) + '%</text>';

        [-20, -10, 0, 10, 20, 30, 40].forEach(function (gt) {
          svg += '<text x="' + sx(gt).toFixed(1) + '" y="' + (padT + h + 14) + '" font-size="9" text-anchor="middle" fill="#64748B">' + gt + '%</text>';
        });
        svg += '<text x="' + (padL + w / 2) + '" y="270" font-size="10" text-anchor="middle" fill="#475569">基金年度毛收益率 (%) — 虚线含经理跟投对称风险</text>';
        el.querySelector("#s93_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R94: 对冲基金尽职调查多维风险评分与预警面板
  window.FRM_SIMULATORS[94] = {
    title: "对冲基金尽职调查 (DD) 六维风险评分器",
    subtitle: "调节关键内控与独立性维度评分，识别运营风险、业务模型风险与欺诈红旗",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s94_val", "第三方独立估值 (1-10)", 1, 10, 1, 8, function (v) { return v + "/10"; }) +
        sliderHtml("s94_cus", "托管隔离与审计独立 (1-10)", 1, 10, 1, 9, function (v) { return v + "/10"; }) +
        sliderHtml("s94_liq", "资产-赎回流动性匹配 (1-10)", 1, 10, 1, 6, function (v) { return v + "/10"; }) +
        sliderHtml("s94_lev", "杠杆可控与融资韧性 (1-10)", 1, 10, 1, 5, function (v) { return v + "/10"; }) +
        sliderHtml("s94_ppl", "关键人物/继任保障 (1-10)", 1, 10, 1, 7, function (v) { return v + "/10"; }) +
        sliderHtml("s94_it", "风控 IT 一致性 (1-10)", 1, 10, 1, 7, function (v) { return v + "/10"; }) +
        '<div class="sim-readouts" id="s94_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s94_svg"></svg></div>' +
        "</div>";

      var ids = ["s94_val", "s94_cus", "s94_liq", "s94_lev", "s94_ppl", "s94_it"];
      function upd() {
        var scores = [
          { nm: "独立估值", v: +el.querySelector("#s94_val").value, col: "#4F46E5" },
          { nm: "托管审计", v: +el.querySelector("#s94_cus").value, col: "#0D9488" },
          { nm: "流动性匹配", v: +el.querySelector("#s94_liq").value, col: "#D97706" },
          { nm: "杠杆韧性", v: +el.querySelector("#s94_lev").value, col: "#E11D48" },
          { nm: "团队继任", v: +el.querySelector("#s94_ppl").value, col: "#7C3AED" },
          { nm: "IT 一致性", v: +el.querySelector("#s94_it").value, col: "#0284C7" }
        ];
        ids.forEach(function (id, i) { el.querySelector("#" + id + "_v").textContent = scores[i].v + "/10"; });

        var avg = scores.reduce(function (a, s) { return a + s.v; }, 0) / scores.length;
        var minVal = Math.min.apply(null, scores.map(function (s) { return s.v; }));
        var redFlag = scores[0].v <= 3 || scores[1].v <= 3;
        var verdict = redFlag ? "一票否决 (欺诈红旗!)" : (avg >= 7.5 && minVal >= 5 ? "建议通过尽调" : (avg >= 5.5 ? "有条件观察/整改" : "拒绝配置"));
        var vCls = redFlag || avg < 5.5 ? "bad" : (avg >= 7.5 && minVal >= 5 ? "good" : "");

        el.querySelector("#s94_ro").innerHTML =
          readout("综合尽调得分", "\\(" + avg.toFixed(1) + "/10\\)", vCls) +
          readout("最低短板得分", "\\(" + minVal + "/10\\)", minVal <= 3 ? "bad" : "") +
          readout("红旗状态", redFlag ? "触发 (估值/托管失守)" : "未触发", redFlag ? "bad" : "good") +
          readout("尽调结论", verdict, vCls);

        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">六维尽职调查得分与红旗阈值 (3 分以下高危)</text>';
        svg += '<line x1="' + (110 + 0.3 * 310).toFixed(1) + '" y1="36" x2="' + (110 + 0.3 * 310).toFixed(1) + '" y2="236" stroke="#DC2626" stroke-dasharray="4,2" stroke-width="1.4"/>';
        svg += '<text x="' + (110 + 0.3 * 310).toFixed(1) + '" y="250" font-size="9" text-anchor="middle" fill="#DC2626">红旗警戒线 (3)</text>';
        scores.forEach(function (s, i) {
          var y = 44 + i * 32;
          var w = (s.v / 10) * 310;
          var c = s.v <= 3 ? "#DC2626" : s.col;
          svg += '<text x="18" y="' + (y + 15) + '" font-size="10" font-weight="600" fill="#1E293B">' + s.nm + '</text>';
          svg += '<rect x="110" y="' + y + '" width="310" height="19" rx="4" fill="#F1F5F9"/>';
          svg += '<rect x="110" y="' + y + '" width="' + w.toFixed(1) + '" height="19" rx="4" fill="' + c + '"/>';
          svg += '<text x="' + (428) + '" y="' + (y + 14) + '" font-size="10" font-weight="700" fill="' + c + '">' + s.v + '</text>';
        });
        svg += '<text x="18" y="270" font-size="9" fill="#64748B">麦道夫警示: 自任托管/亲属把控内控/无独立审计直接触犯一票否决</text>';
        el.querySelector("#s94_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R95: Form ADV 欺诈风险预测与搭便车权衡模拟器
  window.FRM_SIMULATORS[95] = {
    title: "Form ADV 欺诈风险预测与搭便车权衡模拟器",
    subtitle: "根据顾问披露的违规史、利益冲突、托管身份与客户结构，估算欺诈相对概率及筛选成本收益",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s95_vio", "过往监管违规次数", 0, 5, 1, 1, function (v) { return v + " 次"; }) +
        sliderHtml("s95_con", "利益冲突项数 (软美元/关联)", 0, 4, 1, 2, function (v) { return v + " 项"; }) +
        sliderHtml("s95_cust", "自身兼任托管 (0=否, 1=是)", 0, 1, 1, 0, function (v) { return v ? "是" : "否"; }) +
        sliderHtml("s95_agt", "代理客户占比 (%)", 0, 100, 10, 40, function (v) { return v + "%"; }) +
        sliderHtml("s95_size", "客户平均规模 ($M)", 1, 50, 1, 10, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s95_cost", "单投资者尽调成本 ($k)", 5, 100, 5, 25, function (v) { return "$" + v + "k"; }) +
        '<div class="sim-readouts" id="s95_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s95_svg"></svg></div>' +
        "</div>";

      var ids = ["s95_vio", "s95_con", "s95_cust", "s95_agt", "s95_size", "s95_cost"];
      function upd() {
        var vio = +el.querySelector("#s95_vio").value;
        var con = +el.querySelector("#s95_con").value;
        var cust = +el.querySelector("#s95_cust").value;
        var agt = +el.querySelector("#s95_agt").value / 100;
        var sz = +el.querySelector("#s95_size").value;
        var cost = +el.querySelector("#s95_cost").value;

        el.querySelector("#s95_vio_v").textContent = vio + " 次";
        el.querySelector("#s95_con_v").textContent = con + " 项";
        el.querySelector("#s95_cust_v").textContent = cust ? "是" : "否";
        el.querySelector("#s95_agt_v").textContent = Math.round(agt * 100) + "%";
        el.querySelector("#s95_size_v").textContent = "$" + sz + "M";
        el.querySelector("#s95_cost_v").textContent = "$" + cost + "k";

        var logit = -3.6 + 0.55 * vio + 0.30 * con + 0.85 * cust + 0.90 * agt - 0.04 * sz;
        var prob = 1 / (1 + Math.exp(-logit));
        var indBen = prob * 800; // $k single investor expected loss avoided (illustrative $0.8M)
        var grpBen = indBen * 12; // total investor pool
        var freeRider = cost > indBen && cost < grpBen;

        el.querySelector("#s95_ro").innerHTML =
          readout("模型预测欺诈概率", "\\(" + (prob * 100).toFixed(1) + "\\%\\)", prob > 0.25 ? "bad" : (prob < 0.08 ? "good" : "")) +
          readout("单投资者预期防损", "\\(\\$" + indBen.toFixed(0) + "\\text{k}\\)", "") +
          readout("全体投资者总防损", "\\(\\$" + grpBen.toFixed(0) + "\\text{k}\\)", "good") +
          readout("搭便车效应", freeRider ? "存在 (个体<成本<总体)" : (cost <= indBen ? "个体自发筛选" : "成本高于总收益"), freeRider ? "bad" : "good");

        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">欺诈风险概率与筛选成本-收益 (搭便车问题) 对比</text>';
        var pW = clamp(prob * 320, 4, 320);
        var pCol = prob > 0.25 ? "#DC2626" : (prob > 0.12 ? "#D97706" : "#16A34A");
        svg += '<text x="18" y="54" font-size="10" font-weight="600" fill="#1E293B">预测欺诈率</text>';
        svg += '<rect x="110" y="38" width="320" height="22" rx="4" fill="#F1F5F9"/>';
        svg += '<rect x="110" y="38" width="' + pW.toFixed(1) + '" height="22" rx="4" fill="' + pCol + '"/>';
        svg += '<text x="' + (438) + '" y="53" font-size="10" font-weight="700" fill="' + pCol + '">' + (prob * 100).toFixed(1) + '%</text>';

        var maxC = Math.max(cost, indBen, grpBen, 100);
        var bars = [
          { nm: "单人筛查成本", v: cost, col: "#DC2626" },
          { nm: "单人防损收益", v: indBen, col: "#4F46E5" },
          { nm: "全体防损收益", v: grpBen, col: "#16A34A" }
        ];
        bars.forEach(function (b, idx) {
          var y = 104 + idx * 42;
          var bw = clamp((b.v / maxC) * 290, 3, 290);
          svg += '<text x="18" y="' + (y + 15) + '" font-size="10" font-weight="600" fill="#1E293B">' + b.nm + '</text>';
          svg += '<rect x="110" y="' + y + '" width="' + bw.toFixed(1) + '" height="22" rx="4" fill="' + b.col + '"/>';
          svg += '<text x="' + (116 + bw).toFixed(1) + '" y="' + (y + 15) + '" font-size="10" font-weight="700" fill="' + b.col + '">$' + b.v.toFixed(0) + 'k</text>';
        });
        svg += '<text x="18" y="264" font-size="9" fill="#64748B">SEC 公开标准化历史 Form ADV 旨在压低外部信息收集成本, 缓解搭便车</text>';
        el.querySelector("#s95_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };
})();
