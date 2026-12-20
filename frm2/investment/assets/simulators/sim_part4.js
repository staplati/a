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

  // R96: 银行挤兑 LCR 与处置损失吸收瀑布模拟器
  window.FRM_SIMULATORS[96] = {
    title: "银行挤兑压力与处置损失吸收瀑布模拟器",
    subtitle: "调节未投保存款占比、资产浮亏率与 AT1/Bail-in 资本缓冲，对比过桥银行/内部纾困吸收效果",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s96_unins", "未投保存款占比 (%)", 10, 95, 5, 85, function (v) { return v + "%"; }) +
        sliderHtml("s96_loss", "HTM/AFS 债券未实现亏损 (%)", 0, 20, 1, 10, function (v) { return v + "%"; }) +
        sliderHtml("s96_cet1", "CET1 资本占比 (%)", 4, 15, 0.5, 8.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s96_at1", "AT1 / Bail-in 债占比 (%)", 0, 10, 0.5, 4.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s96_hqla", "可变现 HQLA 占比 (%)", 5, 40, 1, 18, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s96_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s96_svg"></svg></div>' +
        "</div>";

      var ids = ["s96_unins", "s96_loss", "s96_cet1", "s96_at1", "s96_hqla"];
      function upd() {
        var unins = +el.querySelector("#s96_unins").value;
        var loss = +el.querySelector("#s96_loss").value;
        var cet1 = +el.querySelector("#s96_cet1").value;
        var at1 = +el.querySelector("#s96_at1").value;
        var hqla = +el.querySelector("#s96_hqla").value;

        el.querySelector("#s96_unins_v").textContent = unins + "%";
        el.querySelector("#s96_loss_v").textContent = loss + "%";
        el.querySelector("#s96_cet1_v").textContent = cet1.toFixed(1) + "%";
        el.querySelector("#s96_at1_v").textContent = at1.toFixed(1) + "%";
        el.querySelector("#s96_hqla_v").textContent = hqla + "%";

        var outflow30 = unins * 0.40 + (100 - unins) * 0.05;
        var lcr = (hqla / Math.max(1, outflow30)) * 100;
        var remCet1 = Math.max(0, cet1 - loss);
        var lossAfterCet1 = Math.max(0, loss - cet1);
        var remAt1 = Math.max(0, at1 - lossAfterCet1);
        var depHaircut = Math.max(0, lossAfterCet1 - at1);

        el.querySelector("#s96_ro").innerHTML =
          readout("压力下 LCR 估算", "\\(" + lcr.toFixed(0) + "\\%\\)", lcr < 100 ? "bad" : "good") +
          readout("CET1 吸收后剩余", "\\(" + remCet1.toFixed(1) + "\\%\\)", remCet1 <= 0 ? "bad" : "") +
          readout("AT1 减记后剩余", "\\(" + remAt1.toFixed(1) + "\\%\\)", remAt1 < at1 ? "bad" : "good") +
          readout("兜底/存款缺口", "\\(" + depHaircut.toFixed(1) + "\\%\\)", depHaircut > 0 ? "bad" : "good");

        var layers = [
          { nm: "初始总亏损", v: loss, col: "#DC2626" },
          { nm: "CET1 缓冲", v: cet1, col: "#4F46E5" },
          { nm: "AT1/Bail-in", v: at1, col: "#0D9488" },
          { nm: "公共兜底缺口", v: depHaircut, col: "#B91C1C" }
        ];
        var maxV = Math.max(15, loss, cet1 + at1);
        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">处置损失吸收瀑布 (% 总资产) 与 LCR 预警</text>';
        layers.forEach(function (l, i) {
          var y = 44 + i * 38;
          var bw = clamp((l.v / maxV) * 280, 2, 280);
          svg += '<text x="18" y="' + (y + 15) + '" font-size="10" font-weight="600" fill="#1E293B">' + l.nm + '</text>';
          svg += '<rect x="115" y="' + y + '" width="' + bw.toFixed(1) + '" height="22" rx="4" fill="' + l.col + '"/>';
          svg += '<text x="' + (122 + bw).toFixed(1) + '" y="' + (y + 15) + '" font-size="10" font-weight="700" fill="' + l.col + '">' + l.v.toFixed(1) + '%</text>';
        });
        svg += '<line x1="18" y1="205" x2="462" y2="205" stroke="#E2E8F0"/>';
        svg += '<text x="18" y="228" font-size="11" font-weight="700" fill="' + (lcr < 100 ? "#DC2626" : "#16A34A") + '">估算 LCR = ' + lcr.toFixed(0) + '% (监管底线 100%) | 30日挤兑外流 = ' + outflow30.toFixed(1) + '%</text>';
        svg += '<text x="18" y="254" font-size="9" fill="#64748B">SVB 警示: 高比例未投保存款在社交媒体加速下可在数小时内穿透流动性缓冲</text>';
        el.querySelector("#s96_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R97: 生成式 AI 金融风险矩阵模拟器
  window.FRM_SIMULATORS[97] = {
    title: "生成式 AI (GenAI) 风险矩阵与治理缓解模拟器",
    subtitle: "调节合成数据比例、人工复核强度与安全监测，评估幻觉、隐私泄露与数据投毒风险暴露",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s97_syn", "合成数据占比 (%)", 0, 100, 10, 30, function (v) { return v + "%"; }) +
        sliderHtml("s97_hitl", "人工复核覆盖率 (%)", 0, 100, 10, 50, function (v) { return v + "%"; }) +
        sliderHtml("s97_auto", "决策自动化程度 (%)", 10, 100, 10, 60, function (v) { return v + "%"; }) +
        sliderHtml("s97_aud", "训练数据安全审计 (1-10)", 1, 10, 1, 6, function (v) { return v + "/10"; }) +
        '<div class="sim-readouts" id="s97_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s97_svg"></svg></div>' +
        "</div>";

      var ids = ["s97_syn", "s97_hitl", "s97_auto", "s97_aud"];
      function upd() {
        var syn = +el.querySelector("#s97_syn").value;
        var hitl = +el.querySelector("#s97_hitl").value;
        var auto = +el.querySelector("#s97_auto").value;
        var aud = +el.querySelector("#s97_aud").value;

        el.querySelector("#s97_syn_v").textContent = syn + "%";
        el.querySelector("#s97_hitl_v").textContent = hitl + "%";
        el.querySelector("#s97_auto_v").textContent = auto + "%";
        el.querySelector("#s97_aud_v").textContent = aud + "/10";

        var rHall = clamp(auto * 0.75 + syn * 0.25 - hitl * 0.55, 5, 98);
        var rPriv = clamp(90 - syn * 0.65 - aud * 2.5, 5, 95);
        var rPois = clamp(95 - aud * 7.5 + syn * 0.12, 5, 98);
        var rBias = clamp(50 + syn * 0.20 - aud * 2.2 - hitl * 0.25, 8, 95);
        var avg = (rHall + rPriv + rPois + rBias) / 4;

        el.querySelector("#s97_ro").innerHTML =
          readout("幻觉误导风险", "\\(" + rHall.toFixed(0) + "/100\\)", rHall > 60 ? "bad" : (rHall < 30 ? "good" : "")) +
          readout("数据隐私泄露", "\\(" + rPriv.toFixed(0) + "/100\\)", rPriv > 60 ? "bad" : (rPriv < 30 ? "good" : "")) +
          readout("训练投毒风险", "\\(" + rPois.toFixed(0) + "/100\\)", rPois > 60 ? "bad" : (rPois < 30 ? "good" : "")) +
          readout("综合治理评分", "\\(" + (100 - avg).toFixed(0) + "/100\\)", avg < 35 ? "good" : (avg > 55 ? "bad" : ""));

        var items = [
          { nm: "幻觉风险", v: rHall, col: "#DC2626" },
          { nm: "隐私风险", v: rPriv, col: "#4F46E5" },
          { nm: "数据投毒", v: rPois, col: "#D97706" },
          { nm: "嵌入偏见", v: rBias, col: "#0D9488" }
        ];
        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">GenAI 四大风险暴露指数 (0-100, 越低越安全)</text>';
        items.forEach(function (it, i) {
          var y = 46 + i * 44;
          var bw = (it.v / 100) * 300;
          svg += '<text x="18" y="' + (y + 16) + '" font-size="11" font-weight="600" fill="#1E293B">' + it.nm + '</text>';
          svg += '<rect x="98" y="' + y + '" width="300" height="24" rx="4" fill="#F1F5F9"/>';
          svg += '<rect x="98" y="' + y + '" width="' + bw.toFixed(1) + '" height="24" rx="4" fill="' + it.col + '"/>';
          svg += '<text x="410" y="' + (y + 17) + '" font-size="11" font-weight="700" fill="' + it.col + '">' + it.v.toFixed(0) + '</text>';
        });
        svg += '<text x="18" y="250" font-size="9" fill="#64748B">提示: 合成数据可降成本与隐私风险，但无法自动消除数据偏见或质量失真</text>';
        el.querySelector("#s97_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R98: AI 宏观 AS/AD 冲击与内外模型权衡模拟器
  window.FRM_SIMULATORS[98] = {
    title: "AI 宏观总供需 (AS/AD) 冲击模拟器",
    subtitle: "调节 AI 带来的生产率供给右移 (AS) 与预期投资需求右移 (AD)，观察均衡产出与通胀变化方向",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s98_as", "AS 总供给右移幅度 (%)", 0, 10, 0.5, 4.0, function (v) { return "+" + v.toFixed(1) + "%"; }) +
        sliderHtml("s98_ad", "AD 总需求右移幅度 (%)", 0, 10, 0.5, 4.0, function (v) { return "+" + v.toFixed(1) + "%"; }) +
        sliderHtml("s98_ext", "外部模型依赖度 (%)", 0, 100, 10, 60, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s98_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s98_svg"></svg></div>' +
        "</div>";

      var ids = ["s98_as", "s98_ad", "s98_ext"];
      function upd() {
        var das = +el.querySelector("#s98_as").value;
        var dad = +el.querySelector("#s98_ad").value;
        var ext = +el.querySelector("#s98_ext").value;

        el.querySelector("#s98_as_v").textContent = "+" + das.toFixed(1) + "%";
        el.querySelector("#s98_ad_v").textContent = "+" + dad.toFixed(1) + "%";
        el.querySelector("#s98_ext_v").textContent = ext + "%";

        var dY = 0.5 * (das + dad);
        var dP = 0.5 * (dad - das);
        var regime = Math.abs(dP) < 0.25 ? "产出上升, 通胀平稳" : (dP > 0 ? "通胀上升 (高预期驱动)" : "去通胀 (供给主导)");
        var modelNote = ext >= 60 ? "低前期成本 / 低透明度" : "高自建成本 / 高可控性";

        el.querySelector("#s98_ro").innerHTML =
          readout("均衡产出变动", "\\(+" + dY.toFixed(2) + "\\%\\)", "good") +
          readout("物价/通胀变动", "\\(" + (dP >= 0 ? "+" : "") + dP.toFixed(2) + "\\%\\)", dP > 0.5 ? "bad" : "good") +
          readout("宏观象限", regime, "") +
          readout("模型治理权衡", modelNote, ext >= 70 ? "bad" : "good");

        var padL = 46, padT = 34, w = 400, h = 200;
        var cx0 = padL + w / 2, cy0 = padT + h / 2;
        var sX = (das - 0) * 9, dX = (dad - 0) * 9;
        var cx1 = padL + w / 2 + 0.5 * (sX + dX);
        var cy1 = padT + h / 2 - 0.5 * (dX - sX);

        var svg = '<text x="18" y="20" font-size="12" font-weight="700" fill="#1E293B">AI 冲击下的总供给 (AS) 与总需求 (AD) 曲线平移</text>';
        svg += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + h) + '" stroke="#94A3B8"/>';
        svg += '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8"/>';
        // Old curves
        svg += '<line x1="' + (cx0 - 110) + '" y1="' + (cy0 + 80) + '" x2="' + (cx0 + 110) + '" y2="' + (cy0 - 80) + '" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="4,3"/>';
        svg += '<line x1="' + (cx0 - 110) + '" y1="' + (cy0 - 80) + '" x2="' + (cx0 + 110) + '" y2="' + (cy0 + 80) + '" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="4,3"/>';
        // New AS & AD
        svg += '<line x1="' + (cx0 - 110 + sX).toFixed(1) + '" y1="' + (cy0 + 80) + '" x2="' + (cx0 + 110 + sX).toFixed(1) + '" y2="' + (cy0 - 80) + '" stroke="#0D9488" stroke-width="2.5"/>';
        svg += '<line x1="' + (cx0 - 110 + dX).toFixed(1) + '" y1="' + (cy0 - 80) + '" x2="' + (cx0 + 110 + dX).toFixed(1) + '" y2="' + (cy0 + 80) + '" stroke="#4F46E5" stroke-width="2.5"/>';
        svg += '<circle cx="' + cx0 + '" cy="' + cy0 + '" r="4.5" fill="#64748B"/>';
        svg += '<circle cx="' + clamp(cx1, padL + 10, padL + w - 10).toFixed(1) + '" cy="' + clamp(cy1, padT + 10, padT + h - 10).toFixed(1) + '" r="6" fill="#E11D48"/>';
        svg += '<text x="' + (padL + w / 2) + '" y="260" font-size="10" text-anchor="middle" fill="#475569">实际产出 Y  |  纵轴: 物价/通胀 P</text>';
        svg += '<text x="' + (padL + 12) + '" y="' + (padT + 16) + '" font-size="9" fill="#0D9488" font-weight="700">绿: AS\'   蓝: AD\'</text>';
        el.querySelector("#s98_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R99: EME vs AE 银行久期缺口与利率互换对冲模拟器
  window.FRM_SIMULATORS[99] = {
    title: "EME 银行久期缺口与利率互换 (IRS) 对冲模拟器",
    subtitle: "调节资产/负债久期、利率冲击与 pay-fixed IRS 对冲比例，观察经济价值 (EVE) 与净资产受损缓冲",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s99_da", "资产平均久期 \\(D_A\\) (年)", 1, 10, 0.5, 5.5, function (v) { return v.toFixed(1) + " 年"; }) +
        sliderHtml("s99_dl", "负债平均久期 \\(D_L\\) (年)", 0.2, 5, 0.2, 1.4, function (v) { return v.toFixed(1) + " 年"; }) +
        sliderHtml("s99_dy", "市场利率冲击 \\(\\Delta y\\) (bps)", -300, 400, 25, 200, function (v) { return (v >= 0 ? "+" : "") + v + " bps"; }) +
        sliderHtml("s99_hedge", "pay-fixed IRS 对冲比例 (%)", 0, 100, 10, 40, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s99_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s99_svg"></svg></div>' +
        "</div>";

      var ids = ["s99_da", "s99_dl", "s99_dy", "s99_hedge"];
      function upd() {
        var da = +el.querySelector("#s99_da").value;
        var dl = +el.querySelector("#s99_dl").value;
        var dy = +el.querySelector("#s99_dy").value / 10000;
        var h = +el.querySelector("#s99_hedge").value / 100;

        el.querySelector("#s99_da_v").textContent = da.toFixed(1) + " 年";
        el.querySelector("#s99_dl_v").textContent = dl.toFixed(1) + " 年";
        el.querySelector("#s99_dy_v").textContent = (dy >= 0 ? "+" : "") + Math.round(dy * 10000) + " bps";
        el.querySelector("#s99_hedge_v").textContent = Math.round(h * 100) + "%";

        var gapRaw = da - 0.9 * dl;
        var gapNet = gapRaw * (1 - h);
        var eveRaw = -gapRaw * dy * 100; // % of total assets
        var eveNet = -gapNet * dy * 100;

        el.querySelector("#s99_ro").innerHTML =
          readout("对冲前久期缺口", "\\(" + gapRaw.toFixed(2) + "\\text{ 年}\\)", gapRaw > 3 ? "bad" : "") +
          readout("对冲后久期缺口", "\\(" + gapNet.toFixed(2) + "\\text{ 年}\\)", Math.abs(gapNet) < 1.5 ? "good" : "") +
          readout("无对冲 EVE 冲击", "\\(" + (eveRaw >= 0 ? "+" : "") + eveRaw.toFixed(2) + "\\%\\)", eveRaw < -4 ? "bad" : "") +
          readout("对冲后 EVE 冲击", "\\(" + (eveNet >= 0 ? "+" : "") + eveNet.toFixed(2) + "\\%\\)", eveNet >= -2 ? "good" : "bad");

        var items = [
          { nm: "无对冲 EVE 变化", v: eveRaw, col: "#DC2626" },
          { nm: "对冲后 EVE 变化", v: eveNet, col: "#0D9488" },
          { nm: "对冲抵消保护", v: eveNet - eveRaw, col: "#4F46E5" }
        ];
        var maxAbs = Math.max(8, Math.max.apply(null, items.map(function (it) { return Math.abs(it.v); })) * 1.2);
        var zeroX = 240;

        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">利率冲击下经济价值 (EVE) 变动对比 (% 总资产)</text>';
        svg += '<line x1="' + zeroX + '" y1="44" x2="' + zeroX + '" y2="215" stroke="#64748B" stroke-width="1.2"/>';
        items.forEach(function (it, i) {
          var y = 58 + i * 50;
          var bw = (Math.abs(it.v) / maxAbs) * 145;
          var x = it.v >= 0 ? zeroX : zeroX - bw;
          svg += '<text x="18" y="' + (y + 16) + '" font-size="10" font-weight="600" fill="#1E293B">' + it.nm + '</text>';
          svg += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + Math.max(2, bw).toFixed(1) + '" height="22" rx="4" fill="' + it.col + '"/>';
          var tx = it.v >= 0 ? (x + bw + 6) : (x - 6);
          svg += '<text x="' + tx.toFixed(1) + '" y="' + (y + 15) + '" font-size="10" font-weight="700" text-anchor="' + (it.v >= 0 ? "start" : "end") + '" fill="' + it.col + '">' + (it.v >= 0 ? "+" : "") + it.v.toFixed(2) + '%</text>';
        });
        svg += '<text x="18" y="256" font-size="9" fill="#64748B">正久期缺口银行通过 pay-fixed / receive-floating IRS 缩短资产久期以对冲加息损失</text>';
        el.querySelector("#s99_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R100: 渐进式 vs 走走停停加息路径与通胀预期模拟器
  window.FRM_SIMULATORS[100] = {
    title: "货币政策路径 (渐进稳健 vs Stop-and-Go) 模拟器",
    subtitle: "比较维持限制性利率与过早降息反复操作对通胀粘性、债券波动率与债务稳定性的影响",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s100_rate", "政策利率维持高度 (%)", 2.0, 6.5, 0.25, 5.0, function (v) { return v.toFixed(2) + "%"; }) +
        sliderHtml("s100_stop", "Stop-and-Go 反复程度 (0-10)", 0, 10, 1, 2, function (v) { return v + "/10"; }) +
        sliderHtml("s100_sup", "供给修复缓解通胀 (%)", 0, 4, 0.25, 1.5, function (v) { return v.toFixed(2) + "%"; }) +
        sliderHtml("s100_def", "财政赤字率 (% GDP)", 1, 10, 0.5, 5.0, function (v) { return v.toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s100_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s100_svg"></svg></div>' +
        "</div>";

      var ids = ["s100_rate", "s100_stop", "s100_sup", "s100_def"];
      function upd() {
        var r = +el.querySelector("#s100_rate").value;
        var stop = +el.querySelector("#s100_stop").value;
        var sup = +el.querySelector("#s100_sup").value;
        var def = +el.querySelector("#s100_def").value;

        el.querySelector("#s100_rate_v").textContent = r.toFixed(2) + "%";
        el.querySelector("#s100_stop_v").textContent = stop + "/10";
        el.querySelector("#s100_sup_v").textContent = sup.toFixed(2) + "%";
        el.querySelector("#s100_def_v").textContent = def.toFixed(1) + "%";

        var endInf = clamp(6.0 - 0.55 * r - 0.7 * sup + 0.25 * def + 0.28 * stop, 1.0, 9.5);
        var bVol = 6 + 0.9 * stop + Math.abs(r - 3.5) * 1.2;
        el.querySelector("#s100_ro").innerHTML =
          readout("第 8 季预期通胀", "\\(" + endInf.toFixed(2) + "\\%\\)", endInf <= 2.6 ? "good" : "bad") +
          readout("隐含债券波动率指数", "\\(" + bVol.toFixed(1) + "\\)", bVol > 12 ? "bad" : "") +
          readout("锚定风险评级", endInf <= 2.6 && stop <= 3 ? "通胀稳固锚定" : (stop >= 6 ? "政策信誉受损" : "温和偏高"), endInf <= 2.6 && stop <= 3 ? "good" : "bad");

        var padL = 44, padT = 34, w = 408, h = 195;
        function sx(t) { return padL + (t / 8) * w; }
        function sy(p) { return padT + h - (clamp(p, 0, 10) / 10) * h; }

        var svg = '<text x="18" y="20" font-size="12" font-weight="700" fill="#1E293B">8 季度通胀收敛路径 (蓝: 当前设定 vs 绿: 2% 目标)</text>';
        svg += '<line x1="' + padL + '" y1="' + sy(2).toFixed(1) + '" x2="' + (padL + w) + '" y2="' + sy(2).toFixed(1) + '" stroke="#16A34A" stroke-dasharray="4,3" stroke-width="1.5"/>';
        svg += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + h) + '" stroke="#94A3B8"/>';
        svg += '<line x1="' + padL + '" y1="' + (padT + h) + '" x2="' + (padL + w) + '" y2="' + (padT + h) + '" stroke="#94A3B8"/>';

        var pts = [];
        for (var t = 0; t <= 8; t++) {
          var base = 6.2 + (endInf - 6.2) * (t / 8);
          var osc = stop * 0.16 * Math.sin(t * 1.9);
          pts.push(sx(t).toFixed(1) + "," + sy(base + osc).toFixed(1));
        }
        svg += '<polyline fill="none" stroke="#4F46E5" stroke-width="2.6" points="' + pts.join(" ") + '"/>';
        for (var t2 = 0; t2 <= 8; t2 += 2) {
          svg += '<text x="' + sx(t2).toFixed(1) + '" y="' + (padT + h + 14) + '" font-size="9" text-anchor="middle" fill="#64748B">Q' + t2 + '</text>';
        }
        svg += '<text x="18" y="266" font-size="9" fill="#64748B">过早降息诱发的走走停停 (Stop-and-Go) 会放大通胀波动并抬升债市波动率</text>';
        el.querySelector("#s100_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R101: 私募信贷多层杠杆与浮息借款人压力测试器
  window.FRM_SIMULATORS[101] = {
    title: "私募信贷多层杠杆与浮息借款人压力测试器",
    subtitle: "调节基准浮息利率、借款人息税前利润下滑与结构杠杆倍数，测算利息覆盖倍数 (ICR) 与违约缓冲",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s101_sofr", "基准浮息 SOFR (%)", 1.0, 7.5, 0.25, 5.25, function (v) { return v.toFixed(2) + "%"; }) +
        sliderHtml("s101_spd", "信用利差 (bps)", 300, 900, 25, 550, function (v) { return v + " bps"; }) +
        sliderHtml("s101_ebit", "EBITDA 盈利冲击 (%)", -50, 20, 5, -15, function (v) { return (v >= 0 ? "+" : "") + v + "%"; }) +
        sliderHtml("s101_lev", "总债务/EBITDA 倍数", 3.0, 8.0, 0.25, 5.5, function (v) { return v.toFixed(2) + "x"; }) +
        sliderHtml("s101_semi", "半流动性基金占比 (%)", 0, 60, 5, 15, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s101_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s101_svg"></svg></div>' +
        "</div>";

      var ids = ["s101_sofr", "s101_spd", "s101_ebit", "s101_lev", "s101_semi"];
      function upd() {
        var sofr = +el.querySelector("#s101_sofr").value;
        var spd = +el.querySelector("#s101_spd").value / 100;
        var shock = +el.querySelector("#s101_ebit").value / 100;
        var lev = +el.querySelector("#s101_lev").value;
        var semi = +el.querySelector("#s101_semi").value;

        el.querySelector("#s101_sofr_v").textContent = sofr.toFixed(2) + "%";
        el.querySelector("#s101_spd_v").textContent = Math.round(spd * 100) + " bps";
        el.querySelector("#s101_ebit_v").textContent = (shock >= 0 ? "+" : "") + Math.round(shock * 100) + "%";
        el.querySelector("#s101_lev_v").textContent = lev.toFixed(2) + "x";
        el.querySelector("#s101_semi_v").textContent = semi + "%";

        var allIn = sofr + spd;
        var ebitda = 100 * (1 + shock);
        var debt = 100 * lev;
        var interest = debt * (allIn / 100);
        var icr = ebitda / Math.max(0.1, interest);
        var status = icr < 1.0 ? "现金流枯竭 (违约/PIK)" : (icr < 1.5 ? "偿债承压警戒" : "缓冲健康");
        var cls = icr < 1.0 ? "bad" : (icr < 1.5 ? "" : "good");

        el.querySelector("#s101_ro").innerHTML =
          readout("综合浮息利率", "\\(" + allIn.toFixed(2) + "\\%\\)", allIn > 10 ? "bad" : "") +
          readout("利息覆盖倍数 ICR", "\\(" + icr.toFixed(2) + "\\text{x}\\)", cls) +
          readout("借款人状态", status, cls) +
          readout("赎回错配风险", semi > 25 ? "高 (半流动挤兑)" : "低 (封闭式主导)", semi > 25 ? "bad" : "good");

        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">压力情景下 EBITDA vs 浮息利息支出 (初始 EBITDA=100)</text>';
        var maxV = Math.max(120, ebitda, interest);
        var bw1 = (ebitda / maxV) * 280, bw2 = (interest / maxV) * 280;
        svg += '<text x="18" y="64" font-size="11" font-weight="600" fill="#1E293B">压力 EBITDA</text>';
        svg += '<rect x="115" y="48" width="' + bw1.toFixed(1) + '" height="24" rx="4" fill="#0D9488"/>';
        svg += '<text x="' + (122 + bw1).toFixed(1) + '" y="65" font-size="11" font-weight="700" fill="#0D9488">' + ebitda.toFixed(1) + '</text>';

        svg += '<text x="18" y="106" font-size="11" font-weight="600" fill="#1E293B">年利息支出</text>';
        svg += '<rect x="115" y="90" width="' + bw2.toFixed(1) + '" height="24" rx="4" fill="' + (icr < 1 ? "#DC2626" : "#4F46E5") + '"/>';
        svg += '<text x="' + (122 + bw2).toFixed(1) + '" y="107" font-size="11" font-weight="700" fill="' + (icr < 1 ? "#DC2626" : "#4F46E5") + '">' + interest.toFixed(1) + '</text>';

        svg += '<text x="18" y="156" font-size="11" font-weight="700" fill="#1E293B">私募信贷市场结构参考 (Closed-end >80% | BDC ~14% | CLO ~5%)</text>';
        svg += '<rect x="18" y="170" width="' + (444 * 0.81).toFixed(1) + '" height="28" fill="#4F46E5"/>';
        svg += '<rect x="' + (18 + 444 * 0.81).toFixed(1) + '" width="' + (444 * 0.14).toFixed(1) + '" height="28" fill="#0D9488"/>';
        svg += '<rect x="' + (18 + 444 * 0.95).toFixed(1) + '" width="' + (444 * 0.05).toFixed(1) + '" height="28" fill="#D97706"/>';
        svg += '<text x="195" y="188" font-size="10" text-anchor="middle" fill="#FFFFFF" font-weight="700">封闭式基金 81%</text>';
        svg += '<text x="18" y="226" font-size="10" fill="' + (semi > 25 ? "#B91C1C" : "#475569") + '">半流动性基金占比设定: ' + semi + '% ' + (semi > 25 ? "(警惕赎回门限与行为风险!)" : "(流动性风险可控)") + '</text>';
        svg += '<text x="18" y="256" font-size="9" fill="#64748B">当前 ICR = ' + icr.toFixed(2) + 'x ; 低于 1.0x 意味着息税前利润不足以支付当期利息</text>';
        el.querySelector("#s101_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R102: 货币-财政“稳定区域”、r-g 与主权-银行反馈模拟器
  window.FRM_SIMULATORS[102] = {
    title: "货币-财政稳定区域 (Region of Stability) 模拟器",
    subtitle: "调整财政赤字率、实际利率与 GDP 增速差 (r-g)、债务率及经济体类型 (AE vs EME)，检验是否越界",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s102_def", "基础赤字率 (% GDP)", -2, 10, 0.5, 3.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s102_rg", "利差 \\(r - g\\) (%)", -3, 4, 0.25, 0.5, function (v) { return (v >= 0 ? "+" : "") + v.toFixed(2) + "%"; }) +
        sliderHtml("s102_debt", "主权债务率 (% GDP)", 30, 180, 10, 90, function (v) { return v + "%"; }) +
        sliderHtml("s102_eme", "经济体 (0=AE, 1=EME)", 0, 1, 1, 0, function (v) { return v ? "EME (窄区域)" : "AE (宽区域)"; }) +
        '<div class="sim-readouts" id="s102_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s102_svg"></svg></div>' +
        "</div>";

      var ids = ["s102_def", "s102_rg", "s102_debt", "s102_eme"];
      function upd() {
        var def = +el.querySelector("#s102_def").value;
        var rg = +el.querySelector("#s102_rg").value;
        var debt = +el.querySelector("#s102_debt").value;
        var eme = +el.querySelector("#s102_eme").value;

        el.querySelector("#s102_def_v").textContent = def.toFixed(1) + "%";
        el.querySelector("#s102_rg_v").textContent = (rg >= 0 ? "+" : "") + rg.toFixed(2) + "%";
        el.querySelector("#s102_debt_v").textContent = debt + "%";
        el.querySelector("#s102_eme_v").textContent = eme ? "EME (窄区域)" : "AE (宽区域)";

        var dDebt = (rg / 100) * debt + def;
        var limit = eme ? 2.5 : 5.0;
        var dist = Math.abs(dDebt) / limit;
        var inside = dDebt <= limit && debt <= (eme ? 85 : 140);
        var state = inside ? "处于稳定区域内" : "突破边界 (警惕财政主导/资本外流)";

        el.querySelector("#s102_ro").innerHTML =
          readout("债务率年变化 \\(\\Delta d\\)", "\\(" + (dDebt >= 0 ? "+" : "") + dDebt.toFixed(2) + "\\%\\)", dDebt > 2 ? "bad" : "good") +
          readout("经济体边界容忍度", "\\(" + (eme ? "低 (EME)" : "高 (AE)") + "\\)", "") +
          readout("主权稳定性状态", state, inside ? "good" : "bad");

        var cx = 240, cy = 148;
        var rx = eme ? 95 : 145, ry = eme ? 65 : 95;
        var px = clamp(cx + (def - 1.5) * 18, 40, 440);
        var py = clamp(cy - rg * 20, 40, 240);

        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">稳定区域椭圆 (横: 财政宽松 / 纵: r-g 货币紧缩)</text>';
        svg += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="145" ry="95" fill="#EEF2FF" stroke="#CBD5E1" stroke-dasharray="4,3"/>';
        svg += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (inside ? "#DCFCE7" : "#FEE2E2") + '" opacity="0.7" stroke="' + (inside ? "#16A34A" : "#DC2626") + '" stroke-width="2"/>';
        svg += '<line x1="60" y1="' + cy + '" x2="420" y2="' + cy + '" stroke="#94A3B8" stroke-dasharray="3,2"/>';
        svg += '<line x1="' + cx + '" y1="40" x2="' + cx + '" y2="245" stroke="#94A3B8" stroke-dasharray="3,2"/>';
        svg += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="8" fill="' + (inside ? "#16A34A" : "#DC2626") + '" stroke="#FFFFFF" stroke-width="2"/>';
        svg += '<text x="' + px.toFixed(1) + '" y="' + (py - 12).toFixed(1) + '" font-size="10" text-anchor="middle" font-weight="700" fill="' + (inside ? "#15803D" : "#B91C1C") + '">' + (inside ? "安全区内" : "越界!") + '</text>';
        svg += '<text x="18" y="266" font-size="9" fill="#64748B">EME 稳定区域显著窄于 AE; 越界易引发本币贬值、资本外流与主权-银行恶性循环</text>';
        el.querySelector("#s102_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R103: 巴塞尔加密资产风险权重与资本计提模拟器
  window.FRM_SIMULATORS[103] = {
    title: "加密资产风险权重与巴塞尔资本计提模拟器",
    subtitle: "调节传统资产、Group 1 (代币化/稳定币) 与 Group 2 (无支撑加密资产) 敞口，测算资本占用差异",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s103_g1", "Group 1 合规加密敞口 ($M)", 0, 50, 5, 10, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s103_g2", "Group 2 无支撑加密 ($M)", 0, 50, 2, 10, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s103_tier1", "银行核心资本 CET1 ($M)", 50, 500, 25, 200, function (v) { return "$" + v + "M"; }) +
        sliderHtml("s103_min", "最低资本充足率要求 (%)", 8, 12, 0.5, 8.0, function (v) { return v.toFixed(1) + "%"; }) +
        '<div class="sim-readouts" id="s103_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s103_svg"></svg></div>' +
        "</div>";

      var ids = ["s103_g1", "s103_g2", "s103_tier1", "s103_min"];
      function upd() {
        var g1 = +el.querySelector("#s103_g1").value;
        var g2 = +el.querySelector("#s103_g2").value;
        var t1 = +el.querySelector("#s103_tier1").value;
        var minR = +el.querySelector("#s103_min").value / 100;

        el.querySelector("#s103_g1_v").textContent = "$" + g1 + "M";
        el.querySelector("#s103_g2_v").textContent = "$" + g2 + "M";
        el.querySelector("#s103_tier1_v").textContent = "$" + t1 + "M";
        el.querySelector("#s103_min_v").textContent = (minR * 100).toFixed(1) + "%";

        var rwaG1 = g1 * 1.0;   // 100% illustrative
        var rwaG2 = g2 * 12.5;  // 1250% risk weight!
        var capG1 = rwaG1 * minR;
        var capG2 = rwaG2 * minR;
        var ratioG2 = (g2 / t1) * 100;

        el.querySelector("#s103_ro").innerHTML =
          readout("Group 1 资本占用", "\\(\\$" + capG1.toFixed(2) + "\\text{M}\\)", "good") +
          readout("Group 2 资本 (1250%)", "\\(\\$" + capG2.toFixed(2) + "\\text{M}\\)", capG2 > t1 * 0.2 ? "bad" : "") +
          readout("Group 2 / Tier 1 占比", "\\(" + ratioG2.toFixed(1) + "\\%\\)", ratioG2 > 2.0 ? "bad" : "good") +
          readout("BCBS 2% 敞口红线", ratioG2 > 2.0 ? "突破 2% 警示线!" : "合规 (<2%)", ratioG2 > 2.0 ? "bad" : "good");

        var maxC = Math.max(20, capG2, capG1);
        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">等额 $' + g2 + 'M 敞口下巴塞尔资本占用对比 ($M)</text>';
        var items = [
          { nm: "Group 1 (100%)", v: capG1, col: "#0D9488" },
          { nm: "Group 2 (1250%)", v: capG2, col: "#DC2626" },
          { nm: "Tier 1 资本规模", v: t1, col: "#4F46E5" }
        ];
        var m2 = Math.max(t1, capG2, 50);
        items.forEach(function (it, i) {
          var y = 52 + i * 48;
          var bw = clamp((it.v / m2) * 290, 2, 290);
          svg += '<text x="18" y="' + (y + 16) + '" font-size="10" font-weight="600" fill="#1E293B">' + it.nm + '</text>';
          svg += '<rect x="120" y="' + y + '" width="' + bw.toFixed(1) + '" height="24" rx="4" fill="' + it.col + '"/>';
          svg += '<text x="' + (126 + bw).toFixed(1) + '" y="' + (y + 17) + '" font-size="10" font-weight="700" fill="' + it.col + '">$' + it.v.toFixed(1) + 'M</text>';
        });
        svg += '<text x="18" y="228" font-size="10" fill="#475569">无支撑加密资产 1250% 风险权重相当于 1:1 资本扣除 (8% * 1250% = 100%)</text>';
        svg += '<text x="18" y="256" font-size="9" fill="#64748B">全面禁令短期长期均难奏效; 监管聚焦交易所治理、托管隔离与跨国协同</text>';
        el.querySelector("#s103_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };

  // R104: 多云分散化、CIA 三元组冲击与熔断恢复模拟器
  window.FRM_SIMULATORS[104] = {
    title: "数字韧性、多云分散化与 CIA 冲击恢复模拟器",
    subtitle: "调整云厂商数量、CIA 冲击类型与熔断/合作备份机制 (Sheltered Harbor)，评估系统停摆时间与传染风险",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s104_clouds", "多云供应商数量", 1, 4, 1, 2, function (v) { return v + " 家"; }) +
        sliderHtml("s104_cia", "冲击类型 (1=机密, 2=可用, 3=完整)", 1, 3, 1, 3, function (v) { return v === 1 ? "机密性" : (v === 2 ? "可用性" : "完整性"); }) +
        sliderHtml("s104_coop", "合作备份安排 (0=无, 1=有)", 0, 1, 1, 1, function (v) { return v ? "Sheltered Harbor" : "无"; }) +
        sliderHtml("s104_cb", "临时熔断机制 (0=无, 1=有)", 0, 1, 1, 1, function (v) { return v ? "启用" : "未启用"; }) +
        '<div class="sim-readouts" id="s104_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 280" class="sim-svg" id="s104_svg"></svg></div>' +
        "</div>";

      var ids = ["s104_clouds", "s104_cia", "s104_coop", "s104_cb"];
      function upd() {
        var clouds = +el.querySelector("#s104_clouds").value;
        var cia = +el.querySelector("#s104_cia").value;
        var coop = +el.querySelector("#s104_coop").value;
        var cb = +el.querySelector("#s104_cb").value;

        el.querySelector("#s104_clouds_v").textContent = clouds + " 家";
        el.querySelector("#s104_cia_v").textContent = cia === 1 ? "机密性" : (cia === 2 ? "可用性" : "完整性");
        el.querySelector("#s104_coop_v").textContent = coop ? "Sheltered Harbor" : "无";
        el.querySelector("#s104_cb_v").textContent = cb ? "启用" : "未启用";

        var baseSev = cia === 1 ? 35 : (cia === 2 ? 70 : 90);
        var concRisk = 100 / clouds;
        var recoveryHrs = clamp(baseSev * (0.65 / Math.sqrt(clouds)) * (coop ? 0.45 : 1.0), 4, 96);
        var runRisk = clamp(baseSev * (cb ? 0.42 : 1.0) * (coop ? 0.65 : 1.0), 8, 98);

        el.querySelector("#s104_ro").innerHTML =
          readout("云集中度风险", "\\(" + concRisk.toFixed(0) + "\\%\\)", concRisk > 60 ? "bad" : "good") +
          readout("预计业务恢复耗时", "\\(" + recoveryHrs.toFixed(0) + "\\text{ 小时}\\)", recoveryHrs > 36 ? "bad" : "good") +
          readout("信任/挤兑传染风险", "\\(" + runRisk.toFixed(0) + "/100\\)", runRisk > 55 ? "bad" : "good");

        var items = [
          { nm: "云集中风险", v: concRisk, col: "#4F46E5" },
          { nm: "恢复耗时 (h)", v: recoveryHrs, col: "#D97706" },
          { nm: "挤兑传染度", v: runRisk, col: "#DC2626" }
        ];
        var svg = '<text x="18" y="22" font-size="12" font-weight="700" fill="#1E293B">数字韧性压力测试指标 (0-100, 越低越安全)</text>';
        items.forEach(function (it, i) {
          var y = 52 + i * 50;
          var bw = clamp((it.v / 100) * 290, 4, 290);
          svg += '<text x="18" y="' + (y + 16) + '" font-size="11" font-weight="600" fill="#1E293B">' + it.nm + '</text>';
          svg += '<rect x="115" y="' + y + '" width="290" height="24" rx="4" fill="#F1F5F9"/>';
          svg += '<rect x="115" y="' + y + '" width="' + bw.toFixed(1) + '" height="24" rx="4" fill="' + it.col + '"/>';
          svg += '<text x="415" y="' + (y + 17) + '" font-size="11" font-weight="700" fill="' + it.col + '">' + it.v.toFixed(0) + '</text>';
        });
        svg += '<text x="18" y="228" font-size="10" fill="#475569">CIA 严重度规律: 数据完整性 (Integrity) 与可用性 (Availability) 冲击重于机密性</text>';
        svg += '<text x="18" y="254" font-size="9" fill="#64748B">熔断机制是存款控制的补充(临时暂停), 并非永久替代; Sheltered Harbor 属合作安排</text>';
        el.querySelector("#s104_svg").innerHTML = svg;
        applyMath(el);
      }

      ids.forEach(function (id) { el.querySelector("#" + id).addEventListener("input", upd); });
      upd();
    }
  };
})();
