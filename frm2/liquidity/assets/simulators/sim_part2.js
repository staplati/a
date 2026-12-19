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

  // R71: 日间流动性透支曲线与风险指标监控器
  window.FRM_SIMULATORS[71] = {
    title: "日间流动性（Intraday）透支曲线与 BCBS 监控指标",
    subtitle: "模拟上午大额支付流出与下午清算流入错配，监测日最大透支使用率与系统性风险代理指标",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s71_open", "日初准备金余额 (百万)", 20, 200, 10, 60, function (v) { return v + "M"; }) +
        sliderHtml("s71_out", "早盘大额付款流出 (百万)", 40, 350, 10, 180, function (v) { return v + "M"; }) +
        sliderHtml("s71_in", "午后回款流入 (百万)", 40, 350, 10, 190, function (v) { return v + "M"; }) +
        sliderHtml("s71_lim", "日间透支授信额度 (百万)", 50, 300, 10, 150, function (v) { return v + "M"; }) +
        sliderHtml("s71_t1", "一级资本 Tier 1 (百万)", 100, 600, 20, 300, function (v) { return v + "M"; }) +
        '<div class="sim-readouts" id="s71_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s71_svg"></svg></div>' +
        "</div>";
      function upd() {
        var openB = +el.querySelector("#s71_open").value;
        var outF = +el.querySelector("#s71_out").value;
        var inF = +el.querySelector("#s71_in").value;
        var lim = +el.querySelector("#s71_lim").value;
        var t1 = +el.querySelector("#s71_t1").value;

        el.querySelector("#s71_open_v").textContent = openB + "M";
        el.querySelector("#s71_out_v").textContent = outF + "M";
        el.querySelector("#s71_in_v").textContent = inF + "M";
        el.querySelector("#s71_lim_v").textContent = lim + "M";
        el.querySelector("#s71_t1_v").textContent = t1 + "M";

        var hrs = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
        var bals = [
          openB,
          openB - outF * 0.35,
          openB - outF * 0.72,
          openB - outF * 0.95,
          openB - outF + inF * 0.15,
          openB - outF + inF * 0.42,
          openB - outF + inF * 0.68,
          openB - outF + inF * 0.85,
          openB - outF + inF * 0.96,
          openB - outF + inF
        ];
        var minBal = Math.min.apply(null, bals);
        var maxUsage = minBal < 0 ? Math.abs(minBal) : 0;
        var usagePct = (maxUsage / lim) * 100;
        var sysRatio = (lim / t1) * 100;

        el.querySelector("#s71_ro").innerHTML =
          readout("日内最低余额", "\\(" + minBal.toFixed(0) + "\\text{ M}\\)", minBal < -lim ? "bad" : "") +
          readout("最大透支使用率", "\\(" + usagePct.toFixed(1) + "\\%\\)", usagePct > 100 ? "bad" : (usagePct > 80 ? "" : "good")) +
          readout("系统性代理比率", "\\(" + sysRatio.toFixed(1) + "\\%\\)", sysRatio > 60 ? "bad" : "good");

        var minY = Math.min(minBal, -lim) - 25;
        var maxY = Math.max.apply(null, bals.concat([openB + 25]));
        var yOf = function (v) { return 35 + ((maxY - v) / Math.max(1, maxY - minY)) * 185; };
        var xOf = function (i) { return 52 + (i / 9) * 395; };
        var pts = bals.map(function (b, i) { return xOf(i).toFixed(1) + "," + yOf(b).toFixed(1); }).join(" ");
        var yZero = yOf(0), yLim = yOf(-lim);

        el.querySelector("#s71_svg").innerHTML =
          '<text x="20" y="22" font-size="12" font-weight="700" fill="#1E293B">日间清算账户余额轨迹 (08:00 - 17:00)</text>' +
          '<rect x="52" y="' + yZero.toFixed(1) + '" width="395" height="' + Math.max(0, yLim - yZero).toFixed(1) + '" fill="#FEF3C7" opacity="0.5"/>' +
          '<line x1="52" y1="' + yZero.toFixed(1) + '" x2="447" y2="' + yZero.toFixed(1) + '" stroke="#475569" stroke-width="1.3"/>' +
          '<line x1="52" y1="' + yLim.toFixed(1) + '" x2="447" y2="' + yLim.toFixed(1) + '" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="5,4"/>' +
          '<polyline fill="none" stroke="#0D9488" stroke-width="3" points="' + pts + '"/>' +
          bals.map(function (b, i) {
            return '<circle cx="' + xOf(i).toFixed(1) + '" cy="' + yOf(b).toFixed(1) + '" r="3.5" fill="' + (b < -lim ? "#DC2626" : "#0D9488") + '"/>' +
              '<text x="' + xOf(i).toFixed(1) + '" y="242" font-size="10" fill="#64748B" text-anchor="middle">' + hrs[i] + "h</text>";
          }).join("") +
          '<text x="444" y="' + (yLim - 5).toFixed(1) + '" font-size="10" fill="#DC2626" font-weight="700" text-anchor="end">透支红线 (-' + lim + "M)</text>" +
          '<text x="48" y="' + (yZero + 4).toFixed(1) + '" font-size="10" fill="#475569" text-anchor="end">0</text>' +
          '<text x="250" y="258" font-size="10" fill="#64748B" text-anchor="middle">时间错配越剧烈，上午透支峰值越高，易触发 BCBS 日间流动性警报</text>';
        applyMath(el);
      }
      ["s71_open", "s71_out", "s71_in", "s71_lim", "s71_t1"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R72: TSECF / TSECCF / TSL(e) 期限结构与 TSAA 8 类交易影响模拟器
  window.FRM_SIMULATORS[72] = {
    title: "流动性期限结构 TSL(e) 与 TSAA 交易影响模拟器",
    subtitle: "选择典型银行交易情景，即时观察 TSECCF（累计现金流）与 TSAA（可用资产）曲线位移",
    render: function (el) {
      var tx = [
        { name: "基准情景 (无额外交易)", cf: [20, 15, -10, -25, -5, 18], aa: [90, 90, 90, 90, 90, 90], note: "初始净累计现金流与可用抵押品资产缓冲保持基准。" },
        { name: "发行 1年期长期债券 (+40M)", cf: [60, 55, 30, 15, 35, 18], aa: [130, 130, 130, 130, 130, 90], note: "即期现金大幅流入 (+40M)，同步抬高 TSECCF 与 TSAA；到期日回吐现金。" },
        { name: "用现金做逆回购买入国债 (30M)", cf: [-10, -15, -40, -55, -5, 18], aa: [90, 90, 90, 90, 90, 90], note: "现金流出与抵押品置换抵消：TSECCF 下降但 TSAA（含合格国债）总体保持不变。" },
        { name: "核心活期存款突发挤兑 (-45M)", cf: [-25, -30, -55, -70, -50, -27], aa: [45, 45, 45, 45, 45, 45], note: "无担保流出同时侵蚀累计现金流与可用现金缓冲，导致 TSL(e) 击穿零轴。" },
        { name: "向客户发放长期固定贷款 (-35M)", cf: [-15, -20, -45, -60, -40, -17], aa: [55, 55, 55, 55, 55, 55], note: "现金转化为非流动贷款资产，TSECCF 与可用资产缓冲 TSAA 同步下移。" }
      ];
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        '<div class="sim-note">点选以下交易情景，比较期限结构变动：</div>' +
        '<div style="display:grid;gap:7px;margin-top:8px" id="s72_btns"></div>' +
        '<div class="sim-readouts" id="s72_ro" style="margin-top:10px"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s72_svg"></svg></div>' +
        "</div>";
      var btns = el.querySelector("#s72_btns");
      var labels = ["1D", "7D", "1M", "3M", "6M", "1Y"];
      function draw(idx) {
        var d = tx[idx];
        Array.from(btns.children).forEach(function (b, bi) {
          b.classList.toggle("active", bi === idx);
          b.style.borderColor = bi === idx ? "#0D9488" : "";
          b.style.background = bi === idx ? "#F0FDFA" : "";
        });
        var tsl = d.cf.map(function (c, i) { return c + d.aa[i]; });
        var minTsl = Math.min.apply(null, tsl);
        el.querySelector("#s72_ro").innerHTML =
          readout("3M 累计现金流 TSECCF", "\\(" + d.cf[3] + "\\text{ M}\\)", d.cf[3] < 0 ? "bad" : "good") +
          readout("最窄预期流动性 TSL(e)", "\\(" + minTsl + "\\text{ M}\\)", minTsl < 0 ? "bad" : "good") +
          '<div class="sim-note" style="grid-column:1/-1;margin-top:2px">' + d.note + "</div>";

        var yOf = function (v) { return 215 - ((v + 80) / 260) * 175; };
        var xOf = function (i) { return 55 + (i / 5) * 390; };
        var ptsCf = d.cf.map(function (v, i) { return xOf(i).toFixed(1) + "," + yOf(v).toFixed(1); }).join(" ");
        var ptsAa = d.aa.map(function (v, i) { return xOf(i).toFixed(1) + "," + yOf(v).toFixed(1); }).join(" ");
        var ptsTsl = tsl.map(function (v, i) { return xOf(i).toFixed(1) + "," + yOf(v).toFixed(1); }).join(" ");
        var y0 = yOf(0);

        el.querySelector("#s72_svg").innerHTML =
          '<text x="20" y="22" font-size="12" font-weight="700" fill="#1E293B">TSECCF、TSAA 与总流动性 TSL(e) 曲线</text>' +
          '<line x1="55" y1="' + y0.toFixed(1) + '" x2="445" y2="' + y0.toFixed(1) + '" stroke="#475569" stroke-width="1.3" stroke-dasharray="4,3"/>' +
          '<polyline fill="none" stroke="#D97706" stroke-width="2.5" points="' + ptsCf + '"/>' +
          '<polyline fill="none" stroke="#4F46E5" stroke-width="2.5" points="' + ptsAa + '"/>' +
          '<polyline fill="none" stroke="#0D9488" stroke-width="3" points="' + ptsTsl + '"/>' +
          labels.map(function (lb, i) {
            return '<text x="' + xOf(i).toFixed(1) + '" y="236" font-size="10.5" fill="#475569" text-anchor="middle">' + lb + "</text>" +
              '<circle cx="' + xOf(i).toFixed(1) + '" cy="' + yOf(tsl[i]).toFixed(1) + '" r="3.5" fill="#0D9488"/>';
          }).join("") +
          '<rect x="65" y="244" width="12" height="4" fill="#0D9488"/><text x="82" y="250" font-size="10" fill="#475569">TSL(e) = TSECCF + TSAA</text>' +
          '<rect x="235" y="244" width="12" height="4" fill="#4F46E5"/><text x="252" y="250" font-size="10" fill="#475569">TSAA (可用资产)</text>' +
          '<rect x="355" y="244" width="12" height="4" fill="#D97706"/><text x="372" y="250" font-size="10" fill="#475569">TSECCF (现金流)</text>';
        applyMath(el);
      }
      tx.forEach(function (t, i) {
        var b = document.createElement("button");
        b.className = "quiz-opt";
        b.textContent = (i + 1) + ". " + t.name;
        b.onclick = function () { draw(i); };
        btns.appendChild(b);
      });
      draw(0);
    }
  };

  // R73: 交易商银行挤兑传导模拟器
  window.FRM_SIMULATORS[73] = {
    title: "大型交易商银行（Dealer Bank）三渠道挤兑模拟",
    subtitle: "调节质押比率、OTC 衍生品对手方恐慌及回购融资流失，测算未质押资产比率与流动性崩溃速度",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s73_enc", "金融工具已质押比率 (%)", 20, 95, 5, 65, function (v) { return v + "%"; }) +
        sliderHtml("s73_otc", "OTC 衍生品对手方解约率 (%)", 0, 80, 5, 30, function (v) { return v + "%"; }) +
        sliderHtml("s73_repo", "隔夜回购拒绝续作率 (%)", 0, 90, 5, 40, function (v) { return v + "%"; }) +
        sliderHtml("s73_pb", "对冲基金主经纪抽资率 (%)", 0, 80, 5, 25, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s73_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s73_svg"></svg></div>' +
        "</div>";
      function upd() {
        var enc = +el.querySelector("#s73_enc").value;
        var otc = +el.querySelector("#s73_otc").value;
        var repo = +el.querySelector("#s73_repo").value;
        var pb = +el.querySelector("#s73_pb").value;

        el.querySelector("#s73_enc_v").textContent = enc + "%";
        el.querySelector("#s73_otc_v").textContent = otc + "%";
        el.querySelector("#s73_repo_v").textContent = repo + "%";
        el.querySelector("#s73_pb_v").textContent = pb + "%";

        var unenc = 100 - enc;
        var outOtc = otc * 0.45;
        var outRepo = repo * 0.65;
        var outPb = pb * 0.40;
        var totDrain = outOtc + outRepo + outPb;
        var survDays = totDrain > 0 ? clamp(Math.round((unenc / totDrain) * 20), 1, 60) : 60;

        el.querySelector("#s73_ro").innerHTML =
          readout("未质押自由资产率", "\\(" + unenc + "\\%\\)", unenc < 25 ? "bad" : "good") +
          readout("综合日度挤兑压力", "\\(" + totDrain.toFixed(1) + "\\text{ 指数}\\)", totDrain > 45 ? "bad" : "") +
          readout("预计自由资产耗尽", survDays + " 天", survDays <= 7 ? "bad" : (survDays <= 15 ? "" : "good"));

        var bars = [
          { lbl: "OTC 衍生品解约/补保证金", val: outOtc, col: "#DC2626" },
          { lbl: "短期回购拒绝续作", val: outRepo, col: "#D97706" },
          { lbl: "主经纪对冲基金抽资", val: outPb, col: "#9333EA" },
          { lbl: "剩余未质押缓冲资产", val: unenc, col: "#0D9488" }
        ];
        el.querySelector("#s73_svg").innerHTML =
          '<text x="20" y="26" font-size="12" font-weight="700" fill="#1E293B">三渠道流动性流失 vs 未质押资产缓冲</text>' +
          bars.map(function (b, i) {
            var y = 58 + i * 44;
            var w = clamp((b.val / 85) * 240, 2, 240);
            return '<text x="20" y="' + (y + 15) + '" font-size="11" fill="#334155">' + b.lbl + "</text>" +
              '<rect x="190" y="' + y + '" width="' + w.toFixed(1) + '" height="22" rx="4" fill="' + b.col + '"/>' +
              '<text x="' + (196 + w).toFixed(1) + '" y="' + (y + 15) + '" font-size="10.5" font-weight="700" fill="' + b.col + '">' + b.val.toFixed(1) + "</text>";
          }).join("") +
          '<rect x="20" y="226" width="440" height="28" rx="6" fill="' + (survDays <= 7 ? "#FEF2F2" : "#ECFDF5") + '" stroke="' + (survDays <= 7 ? "#DC2626" : "#16A34A") + '"/>' +
          '<text x="240" y="244" font-size="11.5" font-weight="700" fill="' + (survDays <= 7 ? "#DC2626" : "#16A34A") + '" text-anchor="middle">' +
          (survDays <= 7 ? "高危预警: 约 " + survDays + " 天内耗尽自由抵押品，重演雷曼式挤兑" : "当前缓冲约可支撑 " + survDays + " 天压力流失") + "</text>";
        applyMath(el);
      }
      ["s73_enc", "s73_otc", "s73_repo", "s73_pb"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R74: 压力流动性资产缓冲瀑布模拟器
  window.FRM_SIMULATORS[74] = {
    title: "压力流动性资产缓冲（Stressed LAB）瀑布模拟器",
    subtitle: "模拟常规 LAB 在存款流失、贷款承诺提款、应急授信流入与资产变现折价下的净缓冲变化",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s74_norm", "正常流动性缓冲 (亿)", 5, 30, 1, 10, function (v) { return v + " 亿"; }) +
        sliderHtml("s74_dep", "压力存款流出 (亿)", 0, 10, 0.5, 1.5, function (v) { return v + " 亿"; }) +
        sliderHtml("s74_loan", "贷款回收流入 (亿)", 0, 6, 0.2, 0.8, function (v) { return v + " 亿"; }) +
        sliderHtml("s74_draw", "承诺额度客户提款 (亿)", 0, 8, 0.2, 0.6, function (v) { return v + " 亿"; }) +
        sliderHtml("s74_fac", "可用应急授信流入 (亿)", 0, 8, 0.1, 0.9, function (v) { return v + " 亿"; }) +
        '<div class="sim-readouts" id="s74_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s74_svg"></svg></div>' +
        "</div>";
      function upd() {
        var n = +el.querySelector("#s74_norm").value;
        var dep = +el.querySelector("#s74_dep").value;
        var loan = +el.querySelector("#s74_loan").value;
        var draw = +el.querySelector("#s74_draw").value;
        var fac = +el.querySelector("#s74_fac").value;

        el.querySelector("#s74_norm_v").textContent = n + " 亿";
        el.querySelector("#s74_dep_v").textContent = dep.toFixed(1) + " 亿";
        el.querySelector("#s74_loan_v").textContent = loan.toFixed(1) + " 亿";
        el.querySelector("#s74_draw_v").textContent = draw.toFixed(1) + " 亿";
        el.querySelector("#s74_fac_v").textContent = fac.toFixed(1) + " 亿";

        var end = n - dep + loan - draw + fac;
        el.querySelector("#s74_ro").innerHTML =
          readout("压力净变动", "\\(" + (end - n >= 0 ? "+" : "") + (end - n).toFixed(2) + "\\text{ 亿}\\)", end - n >= 0 ? "good" : "bad") +
          readout("压力后 LAB", "\\(" + end.toFixed(2) + "\\text{ 亿}\\)", end > 0 ? "good" : "bad");

        var steps = [
          { lbl: "正常LAB", a: 0, b: n, col: "#4F46E5" },
          { lbl: "存款流出", a: n, b: n - dep, col: "#DC2626" },
          { lbl: "贷款回收", a: n - dep, b: n - dep + loan, col: "#16A34A" },
          { lbl: "额度提款", a: n - dep + loan, b: n - dep + loan - draw, col: "#D97706" },
          { lbl: "授信流入", a: n - dep + loan - draw, b: end, col: "#0D9488" },
          { lbl: "压力LAB", a: 0, b: end, col: end >= 0 ? "#1E293B" : "#DC2626" }
        ];
        var vals = steps.reduce(function (arr, s) { return arr.concat([s.a, s.b]); }, [0]);
        var maxV = Math.max.apply(null, vals) * 1.15;
        var minV = Math.min(0, Math.min.apply(null, vals) * 1.15);
        var yOf = function (v) { return 42 + ((maxV - v) / Math.max(1, maxV - minV)) * 175; };
        var y0 = yOf(0);

        el.querySelector("#s74_svg").innerHTML =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="#1E293B">Stressed LAB 瀑布桥图 (默认对应教材 9.6 亿例题)</text>' +
          '<line x1="35" y1="' + y0.toFixed(1) + '" x2="455" y2="' + y0.toFixed(1) + '" stroke="#475569" stroke-width="1.3"/>' +
          steps.map(function (s, i) {
            var x = 44 + i * 68;
            var yTop = Math.min(yOf(s.a), yOf(s.b));
            var h = Math.max(3, Math.abs(yOf(s.b) - yOf(s.a)));
            var vLbl = (i === 0 || i === 5) ? s.b.toFixed(1) : ((s.b - s.a >= 0 ? "+" : "") + (s.b - s.a).toFixed(1));
            return '<rect x="' + x + '" y="' + yTop.toFixed(1) + '" width="48" height="' + h.toFixed(1) + '" rx="3" fill="' + s.col + '"/>' +
              '<text x="' + (x + 24) + '" y="' + (yTop - 5).toFixed(1) + '" font-size="10" font-weight="700" fill="' + s.col + '" text-anchor="middle">' + vLbl + "</text>" +
              '<text x="' + (x + 24) + '" y="236" font-size="10.5" fill="#475569" text-anchor="middle">' + s.lbl + "</text>";
          }).join("");
        applyMath(el);
      }
      ["s74_norm", "s74_dep", "s74_loan", "s74_draw", "s74_fac"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R75: 30 天巴塞尔 III 现金流生存期 & LTD 目标测算器
  window.FRM_SIMULATORS[75] = {
    title: "30日压力现金流生存期与存贷比（LTD）测算器",
    subtitle: "调节零售/批发资金流失与反平衡能力（CBC），监测现金缺口是否击穿 30 日生存期红线",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s75_cbc", "反平衡能力 CBC 缓冲 (亿)", 10, 120, 5, 55, function (v) { return v + " 亿"; }) +
        sliderHtml("s75_ret", "30日零售存款流失率 (%)", 2, 20, 1, 8, function (v) { return v + "%"; }) +
        sliderHtml("s75_wh", "30日无担保批发流出率 (%)", 20, 100, 5, 65, function (v) { return v + "%"; }) +
        sliderHtml("s75_loan", "客户贷款总额 (亿)", 100, 300, 10, 180, function (v) { return v + " 亿"; }) +
        sliderHtml("s75_dep", "客户存款总额 (亿)", 100, 300, 10, 200, function (v) { return v + " 亿"; }) +
        '<div class="sim-readouts" id="s75_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s75_svg"></svg></div>' +
        "</div>";
      function upd() {
        var cbc = +el.querySelector("#s75_cbc").value;
        var ret = +el.querySelector("#s75_ret").value;
        var wh = +el.querySelector("#s75_wh").value;
        var loan = +el.querySelector("#s75_loan").value;
        var dep = +el.querySelector("#s75_dep").value;

        el.querySelector("#s75_cbc_v").textContent = cbc + " 亿";
        el.querySelector("#s75_ret_v").textContent = ret + "%";
        el.querySelector("#s75_wh_v").textContent = wh + "%";
        el.querySelector("#s75_loan_v").textContent = loan + " 亿";
        el.querySelector("#s75_dep_v").textContent = dep + " 亿";

        var ltd = (loan / dep) * 100;
        var totalOut30 = dep * (ret / 100) + 60 * (wh / 100);
        var survDay = 30;
        var pts = [];
        var maxCum = Math.max(totalOut30, cbc) * 1.1;
        for (var d = 0; d <= 30; d += 2) {
          var cum = totalOut30 * Math.pow(d / 30, 0.78);
          if (survDay === 30 && cum > cbc) survDay = d;
          pts.push({ d: d, cum: cum });
        }
        var netGap = cbc - totalOut30;

        el.querySelector("#s75_ro").innerHTML =
          readout("存贷比 LTD", "\\(" + ltd.toFixed(1) + "\\%\\)", ltd > 100 ? "bad" : "good") +
          readout("30日累计净缺口", "\\(" + (netGap >= 0 ? "+" : "") + netGap.toFixed(1) + "\\text{ 亿}\\)", netGap >= 0 ? "good" : "bad") +
          readout("压力生存期", netGap >= 0 ? "> 30 天" : "约 " + survDay + " 天", netGap >= 0 ? "good" : "bad");

        var xOf = function (d) { return 52 + (d / 30) * 395; };
        var yOf = function (v) { return 220 - (v / maxCum) * 175; };
        var poly = pts.map(function (p) { return xOf(p.d).toFixed(1) + "," + yOf(p.cum).toFixed(1); }).join(" ");
        var yCbc = yOf(cbc);

        el.querySelector("#s75_svg").innerHTML =
          '<text x="20" y="22" font-size="12" font-weight="700" fill="#1E293B">30日累计现金流出 vs 反平衡能力 (CBC)</text>' +
          '<line x1="52" y1="220" x2="447" y2="220" stroke="#475569" stroke-width="1.3"/>' +
          '<line x1="52" y1="40" x2="52" y2="220" stroke="#475569" stroke-width="1.3"/>' +
          '<line x1="52" y1="' + yCbc.toFixed(1) + '" x2="447" y2="' + yCbc.toFixed(1) + '" stroke="#0D9488" stroke-width="2" stroke-dasharray="6,4"/>' +
          '<polyline fill="none" stroke="' + (netGap >= 0 ? "#4F46E5" : "#DC2626") + '" stroke-width="3" points="' + poly + '"/>' +
          '<text x="442" y="' + (yCbc - 5).toFixed(1) + '" font-size="10.5" fill="#0D9488" font-weight="700" text-anchor="end">CBC = ' + cbc + " 亿</text>" +
          '<text x="250" y="244" font-size="11" fill="#475569" text-anchor="middle">压力窗口天数 (0 至 30 天)</text>' +
          '<text x="20" y="130" font-size="11" fill="#475569" transform="rotate(-90 20 130)" text-anchor="middle">累计流出 (亿)</text>';
        applyMath(el);
      }
      ["s75_cbc", "s75_ret", "s75_wh", "s75_loan", "s75_dep"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R76: CFP 三级危机升级演练器
  window.FRM_SIMULATORS[76] = {
    title: "应急融资计划（CFP）三级危机升级演练器",
    subtitle: "切换市场压力情景，演练 CFP 的触发层级、核心治理会议、融资工具箱与监管沟通动作",
    render: function (el) {
      var stages = [
        {
          lvl: "常态监控 (Normal / Green)",
          col: "#16A34A",
          bg: "#ECFDF5",
          trigger: "EWI 指标均位于正常区间，日终与日间头寸充裕，市场融资渠道畅通。",
          action: "维持日常现金流预测与回购市场常规参与；每半年开展 CFP 桌面演练并更新授权名单。",
          tools: "常规同业拆借、客户存款营销、长期债定期滚动发行",
          comm: "无需对外危机沟通；正常向 ALCO 月度例会汇报"
        },
        {
          lvl: "一级预警 (Elevated / Amber)",
          col: "#D97706",
          bg: "#FFFBEB",
          trigger: "CDS 利差持续走阔或大额客户拒绝续作；LCR 接近内部预警缓冲下沿。",
          action: "激活 CFP 工作组与流动性危机委员会；提高报告频率至每日盘中/日终；暂停低收益非核心放贷。",
          tools: "拓展期限回购、激活双边银行授信、动用超额准备金与部分可售国债",
          comm: "内部高管每日简报；向主监管机构进行预防性口头提示"
        },
        {
          lvl: "二级/三级危机 (Severe / Red)",
          col: "#DC2626",
          bg: "#FEF2F2",
          trigger: "发生重大声誉冲击、评级下调、回购市场失灵或大额存款挤兑，LCR 跌破 100%。",
          action: "董事会与 CEO 直接接管危机指挥部；全面冻结非紧急资产扩张与股份回购；执行资产紧急处置。",
          tools: "变现 HQLA、质押贷款向央行贴现窗口/紧急流动性工具融资、剥离非核心资产组合",
          comm: "发布统一透明的公开声明稳定市场预期；实时向央行及监管机构同步生存期预测"
        }
      ];
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        '<div class="sim-note">点击演练情景，检验 CFP 分层治理与融资工具优先级：</div>' +
        '<div style="display:grid;gap:8px;margin-top:10px" id="s76_btns"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap" id="s76_out" style="padding:18px;display:flex;flex-direction:column;justify-content:center;gap:10px"></div>' +
        "</div>";
      var btns = el.querySelector("#s76_btns");
      function show(i) {
        var s = stages[i];
        Array.from(btns.children).forEach(function (b, bi) {
          b.style.borderColor = bi === i ? s.col : "";
          b.style.background = bi === i ? s.bg : "";
        });
        el.querySelector("#s76_out").innerHTML =
          '<div style="padding:12px 14px;border-radius:10px;background:' + s.bg + ';border:1.5px solid ' + s.col + '">' +
          '<div style="font-size:1.05rem;font-weight:800;color:' + s.col + ';margin-bottom:6px">' + s.lvl + "</div>" +
          '<p style="margin:4px 0;font-size:0.9rem"><b>触发条件：</b>' + s.trigger + "</p>" +
          '<p style="margin:4px 0;font-size:0.9rem"><b>治理动作：</b>' + s.action + "</p>" +
          '<p style="margin:4px 0;font-size:0.9rem"><b>融资工具箱：</b>' + s.tools + "</p>" +
          '<p style="margin:4px 0;font-size:0.9rem"><b>内外部沟通：</b>' + s.comm + "</p></div>";
      }
      stages.forEach(function (s, i) {
        var b = document.createElement("button");
        b.className = "quiz-opt";
        b.textContent = (i + 1) + ". " + s.lvl;
        b.onclick = function () { show(i); };
        btns.appendChild(b);
      });
      show(1);
    }
  };
})();
