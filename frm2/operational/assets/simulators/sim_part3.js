window.FRM_SIMULATORS = window.FRM_SIMULATORS || {};

(function () {
  function applyMath(el) { if (window.renderFrmMath) window.renderFrmMath(el); }
  function sliderHtml(id, label, min, max, step, val, fmt) {
    return '<div class="slider-row"><div class="slider-head"><span class="slider-label">' + label + '</span><span class="slider-val" id="' + id + '_v">' + (fmt ? fmt(val) : val) + '</span></div><input class="range-input" type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  }
  function readout(label, valueHtml, cls) {
    return '<div class="readout-card"><span class="readout-lbl">' + label + '</span><span class="readout-val ' + (cls || '') + '">' + valueHtml + '</span></div>';
  }

  // R56: SR 11-7 模型验证独立性与三支柱体检仪
  window.FRM_SIMULATORS[56] = {
    title: "SR 11-7 模型风险独立验证健康度检查器",
    subtitle: "调整验证人员薪酬激励关联与敏感性回测深度，评估“有效质询”是否成立",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        '<label style="display:block;margin-bottom:8px;font-size:0.87rem"><input type="checkbox" id="s56_pay"> 验证人员 (IRO) 薪酬挂钩交易员使用模型频次</label>' +
        '<label style="display:block;margin-bottom:8px;font-size:0.87rem"><input type="checkbox" id="s56_doc" checked> 开发者完整记录全部假设、数学证明与数据限制</label>' +
        '<label style="display:block;margin-bottom:8px;font-size:0.87rem"><input type="checkbox" id="s56_sens" checked> 定期运行非正态与低流动性敏感性测试</label>' +
        '<label style="display:block;margin-bottom:8px;font-size:0.87rem"><input type="checkbox" id="s56_ext"> 将现有房贷模型未经改造直接外推批新商业贷款</label>' +
        '</div>' +
        '<div class="sim-canvas-wrap" style="padding:18px" id="s56_out"></div>' +
        '</div>';
      function upd() {
        var pay = el.querySelector("#s56_pay").checked;
        var doc = el.querySelector("#s56_doc").checked;
        var sens = el.querySelector("#s56_sens").checked;
        var ext = el.querySelector("#s56_ext").checked;
        var errs = [];
        if (pay) errs.push("利益冲突：验证部门奖金绝不可与业务线使用频率绑定（破坏独立有效质询）。");
        if (!doc) errs.push("文档缺失：SR 11-7 要求开发者全面书面记录假设与测试证据。");
        if (!sens) errs.push("敏感性盲区：未识别极端行情失效条件。");
        if (ext) errs.push("严重误用：新商业贷款必须另建模型并重新验证，严禁生搬房贷模型。");
        el.querySelector("#s56_out").innerHTML =
          readout("SR 11-7 独立质询合规判定", errs.length === 0 ? "健全合规 (三大支柱就绪)" : "高危：发现 " + errs.length + " 项违规隐患", errs.length === 0 ? "good" : "bad") +
          '<ul style="margin:12px 0 0;padding-left:18px;font-size:0.87rem;line-height:1.65;color:#1E293B">' +
          (errs.length ? errs.map(function (e) { return "<li>" + e + "</li>"; }).join("") : "<li>概念健全性、持续监控与结果回测机制完整运行。</li>") +
          '</ul>';
      }
      el.querySelectorAll("input").forEach(function (x) { x.onchange = upd; });
      upd();
    }
  };

  // R57: 骑士资本失控 45 分钟与熔断开关（Kill Switch）模拟器
  window.FRM_SIMULATORS[57] = {
    title: "骑士资本算法失控 45 分钟 & 熔断开关（Kill Switch）模拟器",
    subtitle: "观察缺失代码同步校验与自动止损限额时，每分钟错误订单如何吞噬净资本",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s57_min", "故障暴露未经拦截分钟数", 5, 45, 5, 45, function (v) { return v + " 分钟"; }) +
        sliderHtml("s57_cap", "硬性自动熔断损失上限 (百万美元)", 20, 500, 20, 500, function (v) { return v === 500 ? "无熔断限制" : v + " M"; }) +
        '<div class="sim-readouts" id="s57_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 230" class="sim-svg" id="s57_svg"></svg></div>' +
        '</div>';
      var mn = el.querySelector("#s57_min"), cp = el.querySelector("#s57_cap");
      function upd() {
        var T = +mn.value, K = +cp.value;
        el.querySelector("#s57_min_v").textContent = T + " 分钟";
        el.querySelector("#s57_cap_v").textContent = K === 500 ? "无熔断 (危险)" : K + " M";
        var rawLoss = Math.round((T / 45) * 440);
        var actualLoss = Math.min(rawLoss, K);
        var alive = actualLoss < 300;
        el.querySelector("#s57_ro").innerHTML =
          readout("累计错误交易损失", "\\(\\$" + actualLoss + "\\text{ M}\\)", alive ? "good" : "bad") +
          readout("公司存续状态", alive ? "存活（已触发 Kill-Switch）" : "资本枯竭被迫被收购", alive ? "good" : "bad");
        var pts = [];
        for (var m = 0; m <= 45; m += 5) {
          var x = 45 + (m / 45) * 390;
          var yL = m <= T ? Math.min(K, (m / 45) * 440) : actualLoss;
          var py = 205 - (yL / 500) * 165;
          pts.push(x.toFixed(1) + "," + py.toFixed(1));
        }
        var yCap = 205 - (K / 500) * 165;
        el.querySelector("#s57_svg").innerHTML =
          '<line x1="45" y1="205" x2="445" y2="205" stroke="#475569" stroke-width="1.5"/>' +
          '<line x1="45" y1="35" x2="45" y2="205" stroke="#475569" stroke-width="1.5"/>' +
          (K < 500 ? '<line x1="45" y1="' + yCap + '" x2="445" y2="' + yCap + '" stroke="#0D9488" stroke-width="2" stroke-dasharray="5,4"/><text x="340" y="' + (yCap - 6) + '" font-size="10.5" fill="#0D9488" font-weight="700">熔断上线: $' + K + 'M</text>' : '') +
          '<polyline fill="none" stroke="#DC2626" stroke-width="3" points="' + pts.join(" ") + '"/>' +
          '<text x="240" y="226" font-size="11" fill="#475569" text-anchor="middle">交易开盘持续耗时 (0 至 45 分钟)</text>';
        applyMath(el);
      }
      mn.oninput = cp.oninput = upd;
      upd();
    }
  };

  // R58: 压力情景一致性 (Coherence) 检测实验室
  window.FRM_SIMULATORS[58] = {
    title: "宏观审慎压力测试：情景一致性（Coherence）诊断实验室",
    subtitle: "检验一组宏观经济与市场因子联动假设是否遵循避险与相对比价内在经济逻辑",
    render: function (el) {
      var scenarios = [
        { s: "危机中避险转移：主权国债价格上涨，同时公司债券价格下跌、信用利差扩大", ok: true, exp: "完全符合 Flight to Safety 逻辑：安全资产受追捧推升国债价，企业违约担忧砸低公司债。" },
        { s: "主要储备货币（美元、欧元、日元）同时相对于世界一篮子货币大幅贬值", ok: false, exp: "严重违反一致性！汇率是相对价格，美元/欧元/日元即构成世界篮子主力，无法集体同步大跌。" },
        { s: "石油天然气出口大国遇全球油气价格暴跌，其本国股票指数与房价指数同步下挫", ok: true, exp: "高度一致：核心创汇资源暴跌重创国民收入、政府税收与企业盈利，压低国内股指。" },
        { s: "中央银行通过大幅下调政策利率来“抑制恶性通货膨胀”并收紧信贷", ok: false, exp: "经济学矛盾：抑制通胀应当加息紧缩；降息反而是刺激流动性与通胀。" }
      ];
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls" id="s58_btns" style="display:grid;gap:8px"></div>' +
        '<div class="sim-canvas-wrap" style="padding:18px" id="s58_out"></div>' +
        '</div>';
      var btns = el.querySelector("#s58_btns");
      scenarios.forEach(function (sc, i) {
        var b = document.createElement("button");
        b.className = "quiz-opt";
        b.textContent = (i + 1) + ". " + sc.s;
        b.onclick = function () {
          Array.from(btns.children).forEach(function (x) { x.classList.remove("correct", "wrong"); });
          b.classList.add(sc.ok ? "correct" : "wrong");
          el.querySelector("#s58_out").innerHTML =
            readout("情景一致性验证", sc.ok ? "符合内在经济逻辑" : "逻辑自相矛盾 (无效情景)", sc.ok ? "good" : "bad") +
            '<p style="margin:12px 0 0;font-size:0.9rem;line-height:1.65;color:#1E293B">' + sc.exp + '</p>';
        };
        btns.appendChild(b);
      });
      btns.children[0].click();
    }
  };

  // R59: RAROC、Hurdle Rate 与 ARAROC 交互式计算台
  window.FRM_SIMULATORS[59] = {
    title: "RAROC、Hurdle Rate 与调整后 ARAROC 实时决策计算器",
    subtitle: "输入贷款利差、EL、税率、经济资本与贝塔系数，动态比较是否真正为股东创造超额价值",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s59_rL", "贷款年利率 (%)", 3.0, 12.0, 0.25, 6.0, function (v) { return (+v).toFixed(2) + "%"; }) +
        sliderHtml("s59_rD", "存款资金转移成本 (%)", 0.5, 5.0, 0.25, 2.0, function (v) { return (+v).toFixed(2) + "%"; }) +
        sliderHtml("s59_el", "年预期损失率 EL (% 面值)", 0.2, 4.0, 0.1, 1.5, function (v) { return (+v).toFixed(1) + "%"; }) +
        sliderHtml("s59_ec", "经济资本比率 EC (% 面值)", 4.0, 16.0, 0.5, 10.0, function (v) { return (+v).toFixed(1) + "%"; }) +
        sliderHtml("s59_beta", "项目权益贝塔 (beta_E)", 0.5, 2.2, 0.1, 1.6, function (v) { return (+v).toFixed(1); }) +
        '<div class="sim-readouts" id="s59_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 245" class="sim-svg" id="s59_svg"></svg></div>' +
        '</div>';
      var ids = ["s59_rL", "s59_rD", "s59_el", "s59_ec", "s59_beta"].map(function (i) { return el.querySelector("#" + i); });
      function upd() {
        var rL = +ids[0].value, rD = +ids[1].value, elr = +ids[2].value, ecr = +ids[3].value, b = +ids[4].value;
        el.querySelector("#s59_rL_v").textContent = rL.toFixed(2) + "%";
        el.querySelector("#s59_rD_v").textContent = rD.toFixed(2) + "%";
        el.querySelector("#s59_el_v").textContent = elr.toFixed(1) + "%";
        el.querySelector("#s59_ec_v").textContent = ecr.toFixed(1) + "%";
        el.querySelector("#s59_beta_v").textContent = b.toFixed(1);
        // Assume opCost = 0.8%, rf = 1.0%, rm = 8.0%, tax = 25%
        var op = 0.8, rf = 1.0, rm = 8.0, tax = 0.25;
        var numPre = rL - rD - elr - op + ecr * (rf / 100);
        var raroc = (numPre * (1 - tax) / ecr) * 100;
        var araroc = raroc - b * (rm - rf);
        var accept = araroc > rf;
        el.querySelector("#s59_ro").innerHTML =
          readout("税后 RAROC", "\\(" + raroc.toFixed(2) + "\\%\\)", raroc > 8 ? "good" : "") +
          readout("系统风险调整后 ARAROC", "\\(" + araroc.toFixed(2) + "\\%\\)", accept ? "good" : "bad") +
          readout("对比无风险基准 (1.00%) 决策", accept ? "接受 (ARAROC > R_F)" : "拒绝 (ARAROC < R_F)", accept ? "good" : "bad");
        var sc = 9.0;
        var wR = Math.max(0, Math.min(340, raroc * sc)), wA = Math.max(0, Math.min(340, araroc * sc)), wRf = rf * sc;
        el.querySelector("#s59_svg").innerHTML =
          '<text x="40" y="48" font-size="11.5" font-weight="700" fill="#1E293B">税后 RAROC (' + raroc.toFixed(2) + '%)</text>' +
          '<rect x="40" y="58" width="' + wR + '" height="28" rx="5" fill="#4F46E5"/>' +
          '<text x="40" y="118" font-size="11.5" font-weight="700" fill="' + (accept ? '#0D9488' : '#DC2626') + '">ARAROC = RAROC - beta*(R_M - R_F) (' + araroc.toFixed(2) + '%)</text>' +
          '<rect x="40" y="128" width="' + wA + '" height="28" rx="5" fill="' + (accept ? '#0D9488' : '#DC2626') + '"/>' +
          '<line x1="' + (40 + wRf) + '" y1="120" x2="' + (40 + wRf) + '" y2="178" stroke="#D97706" stroke-width="2.5" stroke-dasharray="4,3"/>' +
          '<text x="' + (46 + wRf) + '" y="176" font-size="10.5" font-weight="700" fill="#D97706">无风险基准 R_F = 1.0%</text>' +
          '<text x="40" y="214" font-size="10.5" fill="#475569">注：运营费用固定 0.8%，无风险利率 1.0%，市场预期 8.0%，税率 25%。</text>';
        applyMath(el);
      }
      ids.forEach(function (i) { i.oninput = upd; });
      upd();
    }
  };

  // R60: IRRBB 活期存款贴粘性 & 按揭负凸性比较仪
  window.FRM_SIMULATORS[60] = {
    title: "银行账簿利率风险 (IRRBB) 凸性反转对比与 Copula 加总器",
    subtitle: "滑动市场基准利率变动，对照常规固息债券（正凸性）vs 固定利率按揭贷款（负凸性）市价曲线",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s60_dy", "市场利率冲击 Delta y (bps)", -250, 250, 25, -100, function (v) { return (v > 0 ? "+" : "") + v + " bps"; }) +
        '<div class="sim-readouts" id="s60_ro"></div>' +
        '<div class="sim-note">利率大幅下跌时，借款人疯狂提前还款再融资，使银行持有按揭呈现上涨封顶的“负凸性”。</div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 230" class="sim-svg" id="s60_svg"></svg></div>' +
        '</div>';
      var dy = el.querySelector("#s60_dy");
      function upd() {
        var d = +dy.value / 100; // in %
        el.querySelector("#s60_dy_v").textContent = (d > 0 ? "+" : "") + Math.round(d * 100) + " bps";
        var plainBond = 100 - 6.0 * d + 1.2 * d * d;
        var mortgage = 100 - 5.5 * d - (d < 0 ? 1.8 * d * d : 0.4 * d * d);
        el.querySelector("#s60_ro").innerHTML =
          readout("常规国债净值 (正凸性)", "\\(" + plainBond.toFixed(2) + "\\)", "good") +
          readout("住房按揭组合净值 (负凸性)", "\\(" + mortgage.toFixed(2) + "\\)", mortgage < plainBond ? "bad" : "");
        var p1 = [], p2 = [];
        for (var k = -25; k <= 25; k += 2) {
          var xk = k / 10;
          var px = 50 + ((xk + 2.5) / 5.0) * 380;
          var v1 = 100 - 6.0 * xk + 1.2 * xk * xk;
          var v2 = 100 - 5.5 * xk - (xk < 0 ? 1.8 * xk * xk : 0.4 * xk * xk);
          p1.push(px.toFixed(1) + "," + (210 - (v1 - 80) * 4.5).toFixed(1));
          p2.push(px.toFixed(1) + "," + (210 - (v2 - 80) * 4.5).toFixed(1));
        }
        var curX = 50 + ((d + 2.5) / 5.0) * 380;
        el.querySelector("#s60_svg").innerHTML =
          '<line x1="50" y1="205" x2="435" y2="205" stroke="#475569" stroke-width="1.2"/>' +
          '<line x1="240" y1="30" x2="240" y2="205" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="3,3"/>' +
          '<polyline fill="none" stroke="#0D9488" stroke-width="2.5" points="' + p1.join(" ") + '"/>' +
          '<polyline fill="none" stroke="#DC2626" stroke-width="2.5" points="' + p2.join(" ") + '"/>' +
          '<line x1="' + curX + '" y1="30" x2="' + curX + '" y2="205" stroke="#4F46E5" stroke-width="1.5" stroke-dasharray="4,3"/>' +
          '<text x="65" y="45" font-size="11" fill="#0D9488" font-weight="700">常规债券 (正凸性)</text>' +
          '<text x="65" y="64" font-size="11" fill="#DC2626" font-weight="700">住房按揭 (下行期负凸性压缩涨幅)</text>';
        applyMath(el);
      }
      dy.oninput = upd;
      upd();
    }
  };

  // R61: 美联储资本规划预测触发与领先实践检查仪
  window.FRM_SIMULATORS[61] = {
    title: "大型银行 CCAR 资本充足规划（CapPR）缓冲演进模拟器",
    subtitle: "调节严重不利情景季度损失与前瞻应急触发动作，检验谷底 CET1 是否击穿 4.5% 监管红线",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s61_init", "起点 CET1 资本率 (%)", 7.5, 13.5, 0.5, 10.5, function (v) { return (+v).toFixed(1) + "%"; }) +
        sliderHtml("s61_shock", "严重衰退期累计 9 季净亏损率 (%)", 2.0, 8.0, 0.5, 5.5, function (v) { return (+v).toFixed(1) + "%"; }) +
        '<label style="display:block;margin-top:8px;font-size:0.86rem"><input type="checkbox" id="s61_halt" checked> 依据预测触发及时暂停分红回购 (+1.4% 缓冲保护)</label>' +
        '<div class="sim-readouts" id="s61_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 225" class="sim-svg" id="s61_svg"></svg></div>' +
        '</div>';
      var init = el.querySelector("#s61_init"), shock = el.querySelector("#s61_shock"), halt = el.querySelector("#s61_halt");
      function upd() {
        var I = +init.value, S = +shock.value, H = halt.checked ? 1.4 : 0.0;
        el.querySelector("#s61_init_v").textContent = I.toFixed(1) + "%";
        el.querySelector("#s61_shock_v").textContent = S.toFixed(1) + "%";
        var trough = Math.max(0, I - S + H);
        var pass = trough >= 4.5;
        el.querySelector("#s61_ro").innerHTML =
          readout("压力期间最低谷 CET1", "\\(" + trough.toFixed(2) + "\\%\\)", pass ? "good" : "bad") +
          readout("美联储 4.5% 底线检验", pass ? "通过 (保留稳健缓冲)" : "未通过：资本跌穿红线", pass ? "good" : "bad");
        var pts = [];
        for (var q = 0; q <= 9; q++) {
          var val = I - (S - H) * Math.sin((q / 9) * Math.PI * 0.72);
          var x = 45 + (q / 9) * 390;
          var y = 200 - (val / 15) * 165;
          pts.push(x.toFixed(1) + "," + y.toFixed(1));
        }
        var yMin = 200 - (4.5 / 15) * 165;
        el.querySelector("#s61_svg").innerHTML =
          '<line x1="45" y1="' + yMin + '" x2="440" y2="' + yMin + '" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,4"/>' +
          '<text x="330" y="' + (yMin - 6) + '" font-size="10.5" fill="#DC2626" font-weight="700">最低监管红线 4.5%</text>' +
          '<polyline fill="none" stroke="' + (pass ? '#0D9488' : '#DC2626') + '" stroke-width="3" points="' + pts.join(" ") + '"/>' +
          '<text x="240" y="218" font-size="10.5" fill="#475569" text-anchor="middle">9 季度 CCAR 压力测试资本轨迹 (Q0 至 Q9)</text>';
        applyMath(el);
      }
      init.oninput = shock.oninput = halt.onchange = upd;
      upd();
    }
  };
})();
