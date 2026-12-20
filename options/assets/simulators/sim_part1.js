(function () {
  "use strict";
  window.OPT_SIMULATORS = window.OPT_SIMULATORS || {};

  function sliderHtml(id, label, min, max, step, val, unit) {
    return `
      <div class="control-row">
        <div class="control-label">
          <span>${label}</span>
          <span class="control-val" id="${id}-val">${val}${unit || ""}</span>
        </div>
        <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}">
      </div>
    `;
  }

  function svgGrid(W, H, pad, xTicks, yTicks) {
    let s = "";
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    for (let i = 0; i <= yTicks; i++) {
      const y = pad.t + (ph * i) / yTicks;
      s += `<line x1="${pad.l}" y1="${y}" x2="${W - pad.r}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 3" />`;
    }
    for (let i = 0; i <= xTicks; i++) {
      const x = pad.l + (pw * i) / xTicks;
      s += `<line x1="${x}" y1="${pad.t}" x2="${x}" y2="${H - pad.b}" stroke="var(--border)" stroke-dasharray="3 3" />`;
    }
    s += `<line x1="${pad.l}" y1="${H - pad.b}" x2="${W - pad.r}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-width="1.5" />`;
    s += `<line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-width="1.5" />`;
    return s;
  }

  function applyMath(el) {
    if (typeof window.renderOptMath === "function") window.renderOptMath(el);
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  // Ch. 1: Payoff & Leverage Comparison (Forward / Call / Put)
  window.OPT_SIMULATORS[1] = {
    title: "衍生品基础到期收益对比器（远期 / 看涨 / 看跌）",
    subtitle: "切换多空远期与买卖期权头寸，调整执行价与权利金，直观比较到期收益曲线与现货杠杆放大效应",
    render(el) {
      let mode = "long_call";
      const S0 = 100;

      const modes = [
        { id: "long_fwd", label: "多头远期" },
        { id: "short_fwd", label: "空头远期" },
        { id: "long_call", label: "买入看涨期权" },
        { id: "long_put", label: "买入看跌期权" },
      ];

      el.innerHTML = `
        <div class="sim-presets" id="s1-modes">
          ${modes.map((m) => `<button type="button" class="preset-btn${m.id === mode ? " active" : ""}" data-mode="${m.id}">${m.label}</button>`).join("")}
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim1-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim1-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s1-k", "执行价 / 交割价 \\(K\\)", 60, 140, 5, 100, " 美元")}
            ${sliderHtml("s1-prem", "期权权利金（期初成本）", 1, 25, 1, 8, " 美元")}
            ${sliderHtml("s1-st", "到期标的现货价 \\(S_T\\)", 50, 150, 2, 120, " 美元")}
            <div class="sim-insight" id="sim1-ins"></div>
          </div>
        </div>
      `;

      function calcPayoff(m, st, K, prem) {
        if (m === "long_fwd") return { gross: st - K, net: st - K, cost: 0, be: K };
        if (m === "short_fwd") return { gross: K - st, net: K - st, cost: 0, be: K };
        if (m === "long_call") {
          const g = Math.max(0, st - K);
          return { gross: g, net: g - prem, cost: prem, be: K + prem };
        }
        const g = Math.max(0, K - st);
        return { gross: g, net: g - prem, cost: prem, be: K - prem };
      }

      function update() {
        const K = parseFloat(el.querySelector("#s1-k").value);
        const prem = parseFloat(el.querySelector("#s1-prem").value);
        const ST = parseFloat(el.querySelector("#s1-st").value);
        const isOpt = mode === "long_call" || mode === "long_put";

        el.querySelector("#s1-k-val").textContent = K.toFixed(0) + " 美元";
        el.querySelector("#s1-prem-val").textContent = isOpt ? prem.toFixed(0) + " 美元" : "0 美元（远期无期初费）";
        el.querySelector("#s1-st-val").textContent = ST.toFixed(0) + " 美元";
        el.querySelector("#s1-prem").disabled = !isOpt;

        const W = 560, H = 300, pad = { l: 54, r: 24, t: 30, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const xMin = 40, xMax = 160;
        const yMin = -60, yMax = 65;

        const sx = (s) => pad.l + ((s - xMin) / (xMax - xMin)) * pw;
        const sy = (v) => pad.t + ph - ((clamp(v, yMin, yMax) - yMin) / (yMax - yMin)) * ph;

        const xs = [];
        for (let s = xMin; s <= xMax; s += 1) xs.push(s);

        const netPts = xs.map((s) => `${sx(s).toFixed(1)},${sy(calcPayoff(mode, s, K, prem).net).toFixed(1)}`).join(" ");
        const grossPts = xs.map((s) => `${sx(s).toFixed(1)},${sy(calcPayoff(mode, s, K, prem).gross).toFixed(1)}`).join(" ");
        const spotPts = xs.map((s) => `${sx(s).toFixed(1)},${sy(s - S0).toFixed(1)}`).join(" ");

        let yTicks = "";
        for (let v = -60; v <= 60; v += 20) {
          yTicks += `<text x="${pad.l - 7}" y="${(sy(v) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${v > 0 ? "+" + v : v}</text>`;
        }
        let xTicks = "";
        for (let s = 40; s <= 160; s += 20) {
          xTicks += `<text x="${sx(s).toFixed(1)}" y="${H - pad.b + 14}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${s}</text>`;
        }

        const cur = calcPayoff(mode, ST, K, prem);
        const y0 = sy(0);
        const spotRet = ((ST - S0) / S0) * 100;
        const derivRet = isOpt ? (cur.net / cur.cost) * 100 : null;
        const levText = isOpt
          ? (Math.abs(spotRet) > 0.1 ? (Math.abs(derivRet / spotRet)).toFixed(1) + "x" : "--")
          : "理论无限";

        const modeName = modes.find((m) => m.id === mode).label;
        const netColor = cur.net >= 0 ? "var(--good)" : "var(--bad)";
        const beInRange = cur.be >= xMin && cur.be <= xMax;

        el.querySelector("#sim1-svg").innerHTML = `
          ${svgGrid(W, H, pad, 6, 5)}
          <line x1="${pad.l}" y1="${y0.toFixed(1)}" x2="${W - pad.r}" y2="${y0.toFixed(1)}" stroke="var(--ink-muted)" stroke-width="1.3" />
          <line x1="${sx(K).toFixed(1)}" y1="${pad.t}" x2="${sx(K).toFixed(1)}" y2="${H - pad.b}" stroke="var(--p3)" stroke-width="1.2" stroke-dasharray="4 3" />
          <polyline fill="none" stroke="var(--ink-subtle)" stroke-width="1.4" stroke-dasharray="4 3" points="${spotPts}" />
          ${isOpt ? `<polyline fill="none" stroke="var(--p2)" stroke-width="1.8" stroke-dasharray="6 3" points="${grossPts}" />` : ""}
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.8" points="${netPts}" />
          ${beInRange ? `<circle cx="${sx(cur.be).toFixed(1)}" cy="${y0.toFixed(1)}" r="4.2" fill="var(--surface)" stroke="var(--p3)" stroke-width="2" />` : ""}
          <line x1="${sx(ST).toFixed(1)}" y1="${y0.toFixed(1)}" x2="${sx(ST).toFixed(1)}" y2="${sy(cur.net).toFixed(1)}" stroke="${netColor}" stroke-width="1.4" stroke-dasharray="2 2" />
          <circle cx="${sx(ST).toFixed(1)}" cy="${sy(cur.net).toFixed(1)}" r="5.5" fill="${netColor}" stroke="var(--surface)" stroke-width="1.5" />
          <text x="${sx(K).toFixed(1)}" y="${pad.t - 6}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--p3)">K=${K}</text>
          <text x="${clamp(sx(ST), pad.l + 38, W - pad.r - 38).toFixed(1)}" y="${clamp(sy(cur.net) - 10, pad.t + 12, H - pad.b - 10).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="${netColor}">${cur.net >= 0 ? "+" : ""}${cur.net.toFixed(1)}</text>
          ${yTicks}
          ${xTicks}
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">到期标的现货价格 S_T (美元)</text>
          <text x="15" y="${pad.t + ph / 2}" transform="rotate(-90 15 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">到期盈亏 P&amp;L (美元)</text>
          <g font-size="9.2" fill="var(--ink-muted)">
            <rect x="${pad.l + 8}" y="${pad.t + 4}" width="${isOpt ? 215 : 155}" height="20" rx="5" fill="var(--surface)" stroke="var(--border)" />
            <line x1="${pad.l + 15}" y1="${pad.t + 14}" x2="${pad.l + 31}" y2="${pad.t + 14}" stroke="var(--p1)" stroke-width="2.6" />
            <text x="${pad.l + 35}" y="${pad.t + 17}">${modeName}净盈亏</text>
            ${isOpt ? `
              <line x1="${pad.l + 108}" y1="${pad.t + 14}" x2="${pad.l + 122}" y2="${pad.t + 14}" stroke="var(--p2)" stroke-width="1.8" stroke-dasharray="5 2" />
              <text x="${pad.l + 126}" y="${pad.t + 17}">毛收益</text>
            ` : ""}
            <line x1="${pad.l + (isOpt ? 160 : 102)}" y1="${pad.t + 14}" x2="${pad.l + (isOpt ? 174 : 116)}" y2="${pad.t + 14}" stroke="var(--ink-subtle)" stroke-width="1.4" stroke-dasharray="3 2" />
            <text x="${pad.l + (isOpt ? 178 : 120)}" y="${pad.t + 17}">现货</text>
          </g>
        `;

        el.querySelector("#sim1-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">到期净盈亏</span><span class="kpi-num" style="color:${netColor}">${cur.net >= 0 ? "+" : ""}${cur.net.toFixed(1)} 美元</span></div>
          <div class="kpi-card"><span class="kpi-label">盈亏平衡点</span><span class="kpi-num">${cur.be.toFixed(0)} 美元</span></div>
          <div class="kpi-card"><span class="kpi-label">期权收益率 / 现货</span><span class="kpi-num" style="font-size:0.96rem">${isOpt ? (derivRet >= 0 ? "+" : "") + derivRet.toFixed(0) + "% / " : "-- / "}${spotRet >= 0 ? "+" : ""}${spotRet.toFixed(0)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">杠杆倍数（相对 \\(S_0=100\\)）</span><span class="kpi-num">${levText}</span></div>
        `;

        let formula = "";
        let desc = "";
        if (mode === "long_fwd") {
          formula = `\\(S_T - K\\)`;
          desc = `多头远期期初成本为零，双方均须强制履约。到期收益呈线性对称，当 \\(S_T > ${K}\\) 时盈利，否则承担对等亏损。`;
        } else if (mode === "short_fwd") {
          formula = `\\(K - S_T\\)`;
          desc = `空头远期锁定了未来卖出价格 \\(K=${K}\\)，与多头完全镜像。现货暴跌时获利，但现货大涨时亏损无上限。`;
        } else if (mode === "long_call") {
          formula = `\\(\\max(S_T - K, 0) - ${prem}\\)`;
          desc = `买入看涨期权赋予买入权利而不附义务：最大亏损封顶为权利金 \\(${prem}\\) 美元，上方盈利随 \\(S_T\\) 线性放大，相比直接花 100 美元买现货具备显著杠杆。`;
        } else {
          formula = `\\(\\max(K - S_T, 0) - ${prem}\\)`;
          desc = `买入看跌期权相当于给资产购买下跌保险：最大亏损封顶为 \\(${prem}\\) 美元，当 \\(S_T < ${K - prem}\\) 时开始净盈利。`;
        }

        el.querySelector("#sim1-ins").innerHTML =
          `<strong>模型解读：</strong>当前选择<strong>${modeName}</strong>，净盈亏公式为 ${formula}。${desc}`;
        applyMath(el);
      }

      el.querySelectorAll("#s1-modes .preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          mode = btn.getAttribute("data-mode");
          el.querySelectorAll("#s1-modes .preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
          update();
        });
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 2: Futures Margin Account & Daily Marking-to-Market
  window.OPT_SIMULATORS[2] = {
    title: "期货保证金账户与逐日盯市模拟路径",
    subtitle: "模拟持有 1 手期货多头 10 个交易日的逐日结算过程，观察跌破维持保证金时如何触发追保并补足至初始保证金",
    render(el) {
      let pathKey = "drop_call";
      const patterns = {
        drop_call: { label: "下跌触发追保", seq: [-10, -8, 4, -12, -6, 9, -11, -5, 7, 3] },
        choppy: { label: "双向震荡", seq: [6, -9, 8, -11, 5, -7, 10, -8, 4, 6] },
        crash: { label: "连续暴跌", seq: [-12, -14, -9, -15, -6, -10, 4, -12, 5, 2] },
        rally: { label: "先抑后扬", seq: [-11, -8, 6, 10, 9, 5, 8, -4, 7, 11] },
      };

      el.innerHTML = `
        <div class="sim-presets" id="s2-paths">
          ${Object.keys(patterns).map((k) => `<button type="button" class="preset-btn${k === pathKey ? " active" : ""}" data-path="${k}">${patterns[k].label}</button>`).join("")}
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim2-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim2-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s2-init", "初始保证金", 3000, 12000, 500, 6000, " 美元")}
            ${sliderHtml("s2-maint", "维持保证金", 1500, 10000, 500, 4500, " 美元")}
            ${sliderHtml("s2-mult", "合约乘数（每手规模）", 20, 200, 10, 100, " 单位")}
            ${sliderHtml("s2-shock", "每日额外价格冲击", -15, 15, 1, -2, " 美元")}
            <div class="sim-insight" id="sim2-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const initM = parseFloat(el.querySelector("#s2-init").value);
        let maintM = parseFloat(el.querySelector("#s2-maint").value);
        if (maintM > initM - 500) {
          maintM = Math.max(1000, initM - 500);
          el.querySelector("#s2-maint").value = maintM;
        }
        const mult = parseFloat(el.querySelector("#s2-mult").value);
        const shock = parseFloat(el.querySelector("#s2-shock").value);

        el.querySelector("#s2-init-val").textContent = initM.toFixed(0) + " 美元";
        el.querySelector("#s2-maint-val").textContent = maintM.toFixed(0) + " 美元";
        el.querySelector("#s2-mult-val").textContent = mult.toFixed(0) + " 单位";
        el.querySelector("#s2-shock-val").textContent = (shock >= 0 ? "+" : "") + shock.toFixed(0) + " 美元";

        const baseSeq = patterns[pathKey].seq;
        const F0 = 1750;
        let price = F0;
        let bal = initM;
        let totalCalls = 0;
        let callCount = 0;
        let cumPnl = 0;

        // Track daily points
        const days = [{ d: 0, price: F0, preBal: initM, postBal: initM, call: 0 }];
        for (let d = 1; d <= 10; d++) {
          const dp = baseSeq[d - 1] + shock;
          price += dp;
          const pnl = dp * mult;
          cumPnl += pnl;
          const preBal = bal + pnl;
          let call = 0;
          let postBal = preBal;
          if (preBal < maintM) {
            call = initM - preBal;
            postBal = initM;
            totalCalls += call;
            callCount++;
          }
          bal = postBal;
          days.push({ d, price, preBal, postBal, call });
        }

        const allVals = [initM, maintM, 0];
        days.forEach((x) => {
          allVals.push(x.preBal, x.postBal);
        });
        const rawMin = Math.min(...allVals);
        const rawMax = Math.max(...allVals);
        const span = Math.max(2000, rawMax - rawMin);
        const yMin = Math.floor((rawMin - span * 0.12) / 500) * 500;
        const yMax = Math.ceil((rawMax + span * 0.15) / 500) * 500;

        const W = 560, H = 300, pad = { l: 58, r: 22, t: 30, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (d) => pad.l + (d / 10) * pw;
        const sy = (v) => pad.t + ph - ((v - yMin) / (yMax - yMin)) * ph;

        let pathSegs = "";
        let markers = "";
        for (let d = 1; d <= 10; d++) {
          const prev = days[d - 1];
          const cur = days[d];
          pathSegs += `<line x1="${sx(prev.d).toFixed(1)}" y1="${sy(prev.postBal).toFixed(1)}" x2="${sx(cur.d).toFixed(1)}" y2="${sy(cur.preBal).toFixed(1)}" stroke="var(--p1)" stroke-width="2.4" />`;
          if (cur.call > 0) {
            // Vertical top-up arrow back to initial margin
            pathSegs += `<line x1="${sx(cur.d).toFixed(1)}" y1="${sy(cur.preBal).toFixed(1)}" x2="${sx(cur.d).toFixed(1)}" y2="${sy(cur.postBal).toFixed(1)}" stroke="var(--warn)" stroke-width="2" stroke-dasharray="3 2" />`;
            markers += `<circle cx="${sx(cur.d).toFixed(1)}" cy="${sy(cur.preBal).toFixed(1)}" r="5" fill="var(--bad)" stroke="var(--surface)" stroke-width="1.3" />`;
            markers += `<circle cx="${sx(cur.d).toFixed(1)}" cy="${sy(cur.postBal).toFixed(1)}" r="3.8" fill="var(--good)" stroke="var(--surface)" stroke-width="1.1" />`;
            markers += `<text x="${sx(cur.d).toFixed(1)}" y="${(sy(cur.preBal) + 14).toFixed(1)}" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--bad)">追保</text>`;
          } else {
            markers += `<circle cx="${sx(cur.d).toFixed(1)}" cy="${sy(cur.preBal).toFixed(1)}" r="3.8" fill="var(--p1)" stroke="var(--surface)" stroke-width="1.1" />`;
          }
        }
        markers = `<circle cx="${sx(0).toFixed(1)}" cy="${sy(initM).toFixed(1)}" r="4.2" fill="var(--p1)" />` + markers;

        let yTicks = "";
        for (let i = 0; i <= 4; i++) {
          const v = yMin + ((yMax - yMin) * i) / 4;
          yTicks += `<text x="${pad.l - 7}" y="${(sy(v) + 3.5).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">${Math.round(v)}</text>`;
        }
        let xTicks = "";
        for (let d = 0; d <= 10; d++) {
          xTicks += `<text x="${sx(d).toFixed(1)}" y="${H - pad.b + 14}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">D${d}</text>`;
        }

        el.querySelector("#sim2-svg").innerHTML = `
          ${svgGrid(W, H, pad, 10, 4)}
          <line x1="${pad.l}" y1="${sy(initM).toFixed(1)}" x2="${W - pad.r}" y2="${sy(initM).toFixed(1)}" stroke="var(--good)" stroke-width="1.5" stroke-dasharray="5 3" />
          <line x1="${pad.l}" y1="${sy(maintM).toFixed(1)}" x2="${W - pad.r}" y2="${sy(maintM).toFixed(1)}" stroke="var(--bad)" stroke-width="1.6" stroke-dasharray="5 3" />
          <text x="${W - pad.r - 4}" y="${(sy(initM) - 4).toFixed(1)}" text-anchor="end" font-size="9" font-weight="700" fill="var(--good)">初始 ${initM}</text>
          <text x="${W - pad.r - 4}" y="${(sy(maintM) - 4).toFixed(1)}" text-anchor="end" font-size="9" font-weight="700" fill="var(--bad)">维持 ${maintM}</text>
          ${pathSegs}
          ${markers}
          ${yTicks}
          ${xTicks}
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">交易日（开仓价 F_0=${F0}，第10日 F_10=${price.toFixed(0)}）</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">保证金账户余额 (美元)</text>
          <g font-size="9" fill="var(--ink-muted)">
            <text x="${pad.l + 6}" y="${pad.t - 10}">红点: 收盘跌破维持线触发追保  |  虚线箭头: 补足变动保证金至初始线</text>
          </g>
        `;

        const pnlColor = cumPnl >= 0 ? "var(--good)" : "var(--bad)";
        el.querySelector("#sim2-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">触发追保次数</span><span class="kpi-num" style="color:${callCount > 0 ? "var(--bad)" : "var(--good)"}">${callCount} 次</span></div>
          <div class="kpi-card"><span class="kpi-label">累计追加保证金</span><span class="kpi-num">${totalCalls.toFixed(0)} 美元</span></div>
          <div class="kpi-card"><span class="kpi-label">期末账户余额</span><span class="kpi-num">${bal.toFixed(0)} 美元</span></div>
          <div class="kpi-card"><span class="kpi-label">10日累计盈亏</span><span class="kpi-num" style="color:${pnlColor}">${cumPnl >= 0 ? "+" : ""}${cumPnl.toFixed(0)} 美元</span></div>
        `;

        el.querySelector("#sim2-ins").innerHTML =
          `<strong>模型解读：</strong>期货实行逐日盯市结算，账户余额恒满足 \\(\\text{期末余额} = \\text{初始保证金} + \\text{累计追加} + \\text{累计盈亏}\\)。${callCount > 0 ? `本路径共触发 <strong>${callCount} 次追保通知</strong>，每次跌破维持线 \\(${maintM}\\) 美元后，须将余额补回<strong>初始保证金</strong> \\(${initM}\\) 美元（而非维持线），累计补交 \\(${totalCalls.toFixed(0)}\\) 美元。` : `本路径 10 个交易日内账户始终位于维持保证金 \\(${maintM}\\) 美元上方，无需追加资金。`}`;
        applyMath(el);
      }

      el.querySelectorAll("#s2-paths .preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          pathKey = btn.getAttribute("data-path");
          el.querySelectorAll("#s2-paths .preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
          update();
        });
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 3: Minimum Variance Hedge Ratio & Basis Risk
  window.OPT_SIMULATORS[3] = {
    title: "最小方差对冲比率与基差风险模拟器",
    subtitle: "调节现货与期货价格变动的相关系数与波动率，观察对冲组合方差曲线如何定位最优对冲比率",
    render(el) {
      const presets = [
        { label: "交叉套保(正相关)", rho: 0.8, sigs: 12, sigf: 15 },
        { label: "完美对冲", rho: 1.0, sigs: 12, sigf: 12 },
        { label: "相关性减弱", rho: 0.35, sigs: 14, sigf: 16 },
        { label: "负相关反向对冲", rho: -0.75, sigs: 12, sigf: 15 },
      ];

      el.innerHTML = `
        <div class="sim-presets" id="s3-pre">
          ${presets.map((p, idx) => `<button type="button" class="preset-btn${idx === 0 ? " active" : ""}" data-idx="${idx}">${p.label}</button>`).join("")}
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim3-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim3-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s3-rho", "相关系数 \\(\\rho\\)", -1.0, 1.0, 0.05, 0.8, "")}
            ${sliderHtml("s3-sigs", "现货价格波动率 \\(\\sigma_S\\)", 2, 30, 1, 12, "%")}
            ${sliderHtml("s3-sigf", "期货价格波动率 \\(\\sigma_F\\)", 2, 30, 1, 15, "%")}
            <div class="sim-insight" id="sim3-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const rho = parseFloat(el.querySelector("#s3-rho").value);
        const sigS = parseFloat(el.querySelector("#s3-sigs").value);
        const sigF = parseFloat(el.querySelector("#s3-sigf").value);

        el.querySelector("#s3-rho-val").textContent = rho.toFixed(2);
        el.querySelector("#s3-sigs-val").textContent = sigS.toFixed(0) + "%";
        el.querySelector("#s3-sigf-val").textContent = sigF.toFixed(0) + "%";

        const hStar = (rho * sigS) / sigF;
        const varH = (h) => sigS * sigS + h * h * sigF * sigF - 2 * h * rho * sigS * sigF;
        const varUnhedged = sigS * sigS;
        const varMin = Math.max(0, varUnhedged * (1 - rho * rho));
        const r2 = rho * rho;
        const residStd = Math.sqrt(varMin);

        const W = 560, H = 300, pad = { l: 56, r: 22, t: 30, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

        const hMin = Math.min(-1.2, Math.floor((hStar - 0.6) * 2) / 2);
        const hMax = Math.max(1.8, Math.ceil((hStar + 0.6) * 2) / 2);

        let yMax = varUnhedged * 1.35;
        for (let k = 0; k <= 40; k++) {
          const hk = hMin + ((hMax - hMin) * k) / 40;
          const vk = varH(hk);
          if (k >= 5 && k <= 35) yMax = Math.max(yMax, vk * 0.9);
        }
        yMax = Math.max(100, Math.min(yMax, Math.max(varUnhedged * 3.0, 200)));

        const sx = (h) => pad.l + ((h - hMin) / (hMax - hMin)) * pw;
        const sy = (v) => pad.t + ph - (clamp(v, 0, yMax) / yMax) * ph;

        const pts = [];
        for (let k = 0; k <= 100; k++) {
          const hk = hMin + ((hMax - hMin) * k) / 100;
          const vk = varH(hk);
          if (vk <= yMax * 1.03) pts.push(`${sx(hk).toFixed(1)},${sy(vk).toFixed(1)}`);
        }

        let yTicks = "";
        for (let i = 0; i <= 4; i++) {
          const v = (yMax * i) / 4;
          yTicks += `<text x="${pad.l - 7}" y="${(sy(v) + 3.5).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">${Math.round(v)}</text>`;
        }
        let xTicks = "";
        const xStep = (hMax - hMin) / 6;
        for (let i = 0; i <= 6; i++) {
          const hv = hMin + xStep * i;
          xTicks += `<text x="${sx(hv).toFixed(1)}" y="${H - pad.b + 14}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${hv.toFixed(1)}</text>`;
        }

        el.querySelector("#sim3-svg").innerHTML = `
          ${svgGrid(W, H, pad, 6, 4)}
          <line x1="${pad.l}" y1="${sy(varUnhedged).toFixed(1)}" x2="${W - pad.r}" y2="${sy(varUnhedged).toFixed(1)}" stroke="var(--bad)" stroke-width="1.4" stroke-dasharray="5 3" />
          <text x="${W - pad.r - 4}" y="${(sy(varUnhedged) - 5).toFixed(1)}" text-anchor="end" font-size="9" font-weight="700" fill="var(--bad)">不对冲方差 ${varUnhedged.toFixed(0)}</text>
          ${hMin <= 0 && hMax >= 0 ? `<line x1="${sx(0).toFixed(1)}" y1="${pad.t}" x2="${sx(0).toFixed(1)}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-width="1" stroke-dasharray="3 3" />` : ""}
          ${hMin <= 1 && hMax >= 1 ? `<line x1="${sx(1).toFixed(1)}" y1="${pad.t}" x2="${sx(1).toFixed(1)}" y2="${H - pad.b}" stroke="var(--p3)" stroke-width="1.2" stroke-dasharray="3 3" /><text x="${sx(1).toFixed(1)}" y="${pad.t + 12}" text-anchor="middle" font-size="9" fill="var(--p3)">h=1</text>` : ""}
          <line x1="${sx(hStar).toFixed(1)}" y1="${sy(varMin).toFixed(1)}" x2="${sx(hStar).toFixed(1)}" y2="${H - pad.b}" stroke="var(--good)" stroke-width="1.5" stroke-dasharray="4 3" />
          <line x1="${sx(hStar).toFixed(1)}" y1="${sy(varUnhedged).toFixed(1)}" x2="${sx(hStar).toFixed(1)}" y2="${sy(varMin).toFixed(1)}" stroke="var(--p2)" stroke-width="2" />
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.8" points="${pts.join(" ")}" />
          <circle cx="${sx(hStar).toFixed(1)}" cy="${sy(varMin).toFixed(1)}" r="5.5" fill="var(--good)" stroke="var(--surface)" stroke-width="1.5" />
          <circle cx="${sx(0).toFixed(1)}" cy="${sy(varUnhedged).toFixed(1)}" r="4.2" fill="var(--bad)" stroke="var(--surface)" stroke-width="1.2" />
          <text x="${clamp(sx(hStar), pad.l + 44, W - pad.r - 44).toFixed(1)}" y="${Math.max(pad.t + 14, sy(varMin) - 10).toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--good)">h*=${hStar.toFixed(2)}</text>
          ${yTicks}
          ${xTicks}
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">对冲比率 h (期货头寸 / 现货头寸)</text>
          <text x="15" y="${pad.t + ph / 2}" transform="rotate(-90 15 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">组合方差 Var(h)</text>
          <text x="${pad.l + 8}" y="${pad.t - 10}" font-size="9.2" fill="var(--p2)">竖线跨度: 方差削减比例 R^2 = ${(r2 * 100).toFixed(1)}%</text>
        `;

        el.querySelector("#sim3-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">最优对冲比率 \\(h^*\\)</span><span class="kpi-num" style="color:var(--good)">${hStar.toFixed(3)}</span></div>
          <div class="kpi-card"><span class="kpi-label">对冲有效性 \\(R^2\\)</span><span class="kpi-num">${(r2 * 100).toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">最小组合方差</span><span class="kpi-num">${varMin.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">残余基差波动率</span><span class="kpi-num">${residStd.toFixed(2)}%</span></div>
        `;

        el.querySelector("#sim3-ins").innerHTML =
          `<strong>模型解读：</strong>最优最小方差对冲比率满足 \\(h^* = \\rho \\frac{\\sigma_S}{\\sigma_F} = ${hStar.toFixed(3)}\\)，对冲有效性为 \\(R^2 = \\rho^2 = ${(r2 * 100).toFixed(1)}\\%\\)。${rho < 0 ? "由于相关系数为负，\\(h^* < 0\\)，对冲现货多头反而需要建立期货<strong>多头</strong>。" : "若机械采用等额对冲（\\(h=1\\)），当 \\(\\sigma_S \\neq \\sigma_F\\) 或 \\(\\rho < 1\\) 时会出现过度或不足对冲，增加不必要的方差。"}`;
        applyMath(el);
      }

      el.querySelectorAll("#s3-pre .preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = presets[parseInt(btn.getAttribute("data-idx"), 10)];
          el.querySelector("#s3-rho").value = p.rho;
          el.querySelector("#s3-sigs").value = p.sigs;
          el.querySelector("#s3-sigf").value = p.sigf;
          el.querySelectorAll("#s3-pre .preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
          update();
        });
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 4: Bond Price-Yield Curve, Duration & Convexity
  window.OPT_SIMULATORS[4] = {
    title: "债券价格-收益率曲线、久期与凸性近似器",
    subtitle: "比较连续复利下的精确债券价格曲线、久期一阶线性切线与久期加凸性二阶近似曲线的误差",
    render(el) {
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim4-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim4-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s4-c", "票面年利率（半年付息）", 0, 12, 0.5, 6.0, "%")}
            ${sliderHtml("s4-t", "债券剩余期限 \\(T\\)", 1, 20, 1, 10, " 年")}
            ${sliderHtml("s4-y", "当前连续复利收益率 \\(y\\)", 1.0, 12.0, 0.5, 5.0, "%")}
            ${sliderHtml("s4-dy", "收益率冲击 \\(\\Delta y\\)", -4.0, 4.0, 0.25, 2.0, "%")}
            <div class="sim-insight" id="sim4-ins"></div>
          </div>
        </div>
      `;

      function bondStats(cRate, T, y) {
        const face = 100;
        const n = Math.round(T * 2);
        const c = (cRate * face) / 2;
        let price = 0, dSum = 0, cSum = 0;
        for (let i = 1; i <= n; i++) {
          const ti = i * 0.5;
          const cf = i === n ? c + face : c;
          const pv = cf * Math.exp(-y * ti);
          price += pv;
          dSum += ti * pv;
          cSum += ti * ti * pv;
        }
        return { price, D: dSum / price, C: cSum / price };
      }

      function update() {
        const cPct = parseFloat(el.querySelector("#s4-c").value);
        const T = parseFloat(el.querySelector("#s4-t").value);
        const yPct = parseFloat(el.querySelector("#s4-y").value);
        const dyPct = parseFloat(el.querySelector("#s4-dy").value);

        const cRate = cPct / 100;
        const y0 = yPct / 100;
        const dy = dyPct / 100;

        el.querySelector("#s4-c-val").textContent = cPct.toFixed(1) + "%";
        el.querySelector("#s4-t-val").textContent = T.toFixed(0) + " 年";
        el.querySelector("#s4-y-val").textContent = yPct.toFixed(1) + "%";
        el.querySelector("#s4-dy-val").textContent = (dyPct >= 0 ? "+" : "") + dyPct.toFixed(2) + "%";

        const base = bondStats(cRate, T, y0);
        const yNew = Math.max(0.002, y0 + dy);
        const effDy = yNew - y0;

        const exactNew = bondStats(cRate, T, yNew).price;
        const durNew = base.price * (1 - base.D * effDy);
        const convNew = base.price * (1 - base.D * effDy + 0.5 * base.C * effDy * effDy);

        const errDur = durNew - exactNew;
        const errConv = convNew - exactNew;

        const xMin = Math.max(0.005, y0 - 0.045);
        const xMax = xMin + 0.095;
        const xs = [];
        for (let k = 0; k <= 60; k++) xs.push(xMin + ((xMax - xMin) * k) / 60);

        const exactVals = xs.map((y) => bondStats(cRate, T, y).price);
        const durVals = xs.map((y) => base.price * (1 - base.D * (y - y0)));
        const convVals = xs.map((y) => base.price * (1 - base.D * (y - y0) + 0.5 * base.C * (y - y0) * (y - y0)));

        const allY = exactVals.concat(convVals);
        const pMin = Math.max(0, Math.floor((Math.min(...allY) - 8) / 10) * 10);
        const pMax = Math.ceil((Math.max(...allY) + 10) / 10) * 10;

        const W = 560, H = 300, pad = { l: 54, r: 22, t: 32, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (y) => pad.l + ((y - xMin) / (xMax - xMin)) * pw;
        const sy = (p) => pad.t + ph - ((clamp(p, pMin, pMax) - pMin) / (pMax - pMin)) * ph;

        const ePts = xs.map((y, i) => `${sx(y).toFixed(1)},${sy(exactVals[i]).toFixed(1)}`).join(" ");
        const dPts = xs.map((y, i) => `${sx(y).toFixed(1)},${sy(durVals[i]).toFixed(1)}`).join(" ");
        const cPts = xs.map((y, i) => `${sx(y).toFixed(1)},${sy(convVals[i]).toFixed(1)}`).join(" ");

        let yTicks = "";
        for (let i = 0; i <= 4; i++) {
          const v = pMin + ((pMax - pMin) * i) / 4;
          yTicks += `<text x="${pad.l - 7}" y="${(sy(v) + 3.5).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">${v.toFixed(0)}</text>`;
        }
        let xTicks = "";
        for (let i = 0; i <= 5; i++) {
          const yv = xMin + ((xMax - xMin) * i) / 5;
          xTicks += `<text x="${sx(yv).toFixed(1)}" y="${H - pad.b + 14}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${(yv * 100).toFixed(1)}%</text>`;
        }

        const showShock = yNew >= xMin && yNew <= xMax;

        el.querySelector("#sim4-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 4)}
          ${showShock ? `<line x1="${sx(yNew).toFixed(1)}" y1="${pad.t}" x2="${sx(yNew).toFixed(1)}" y2="${H - pad.b}" stroke="var(--p3)" stroke-width="1.2" stroke-dasharray="3 3" />` : ""}
          <polyline fill="none" stroke="var(--bad)" stroke-width="1.9" stroke-dasharray="6 3" points="${dPts}" />
          <polyline fill="none" stroke="var(--good)" stroke-width="2.1" stroke-dasharray="3 2" points="${cPts}" />
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.8" points="${ePts}" />
          <circle cx="${sx(y0).toFixed(1)}" cy="${sy(base.price).toFixed(1)}" r="4.8" fill="var(--ink)" stroke="var(--surface)" stroke-width="1.4" />
          ${showShock ? `
            <circle cx="${sx(yNew).toFixed(1)}" cy="${sy(exactNew).toFixed(1)}" r="4.6" fill="var(--p1)" stroke="var(--surface)" stroke-width="1.2" />
            <circle cx="${sx(yNew).toFixed(1)}" cy="${sy(durNew).toFixed(1)}" r="4.2" fill="var(--bad)" stroke="var(--surface)" stroke-width="1.2" />
            <circle cx="${sx(yNew).toFixed(1)}" cy="${sy(convNew).toFixed(1)}" r="4.0" fill="var(--good)" stroke="var(--surface)" stroke-width="1.2" />
          ` : ""}
          ${yTicks}
          ${xTicks}
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">连续复利到期收益率 y (%)</text>
          <text x="15" y="${pad.t + ph / 2}" transform="rotate(-90 15 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">债券价格 (面值=100)</text>
          <g font-size="9" fill="var(--ink-muted)">
            <rect x="${W - pad.r - 220}" y="${pad.t + 4}" width="214" height="20" rx="5" fill="var(--surface)" stroke="var(--border)" />
            <line x1="${W - pad.r - 213}" y1="${pad.t + 14}" x2="${W - pad.r - 197}" y2="${pad.t + 14}" stroke="var(--p1)" stroke-width="2.6" />
            <text x="${W - pad.r - 193}" y="${pad.t + 17}">精确价</text>
            <line x1="${W - pad.r - 156}" y1="${pad.t + 14}" x2="${W - pad.r - 140}" y2="${pad.t + 14}" stroke="var(--bad)" stroke-width="1.9" stroke-dasharray="5 2" />
            <text x="${W - pad.r - 136}" y="${pad.t + 17}">久期切线</text>
            <line x1="${W - pad.r - 86}" y1="${pad.t + 14}" x2="${W - pad.r - 70}" y2="${pad.t + 14}" stroke="var(--good)" stroke-width="2.1" stroke-dasharray="3 2" />
            <text x="${W - pad.r - 66}" y="${pad.t + 17}">久期+凸性</text>
          </g>
        `;

        el.querySelector("#sim4-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">基准价格 \\(B(y)\\)</span><span class="kpi-num">${base.price.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">久期 \\(D\\) / 凸性 \\(C\\)</span><span class="kpi-num" style="font-size:0.95rem">${base.D.toFixed(2)} / ${base.C.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">冲击后精确价</span><span class="kpi-num" style="color:var(--p1)">${exactNew.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">误差：久期 / 加凸性</span><span class="kpi-num" style="font-size:0.93rem">${errDur.toFixed(2)} / ${errConv.toFixed(2)}</span></div>
        `;

        el.querySelector("#sim4-ins").innerHTML =
          `<strong>模型解读：</strong>债券价格是收益率的<strong>凸函数</strong>，因此一阶久期切线恒位于真实曲线下方——收益率大幅变动（当前 \\(\\Delta y=${(effDy * 100 >= 0 ? "+" : "") + (effDy * 100).toFixed(2)}\\%\\)）时，久期误差为 \\(${errDur.toFixed(2)}\\)，加入凸性二阶项 \\(\\frac{1}{2} B C (\\Delta y)^2\\) 后误差显著收敛至 \\(${errConv.toFixed(2)}\\)。`;
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 5: Cost-of-Carry Forward/Futures Pricing Curve
  window.OPT_SIMULATORS[5] = {
    title: "远期/期货持有成本定价曲线模拟器",
    subtitle: "调节无风险利率、股息/收益、仓储成本与便利收益率，观察 0 至 3 年期远期定价曲线如何在升水与贴水间切换",
    render(el) {
      const presets = [
        { label: "常规商品(正向)", s0: 100, r: 5.0, q: 0.0, u: 3.0, y: 1.0 },
        { label: "股指期货", s0: 100, r: 5.0, q: 2.5, u: 0.0, y: 0.0 },
        { label: "短缺商品(反向)", s0: 100, r: 4.0, q: 0.0, u: 2.5, y: 11.0 },
        { label: "无收益金融资产", s0: 100, r: 5.5, q: 0.0, u: 0.0, y: 0.0 },
      ];

      el.innerHTML = `
        <div class="sim-presets" id="s5-pre">
          ${presets.map((p, idx) => `<button type="button" class="preset-btn${idx === 0 ? " active" : ""}" data-idx="${idx}">${p.label}</button>`).join("")}
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim5-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim5-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s5-s0", "现货价格 \\(S_0\\)", 50, 200, 5, 100, " 美元")}
            ${sliderHtml("s5-r", "无风险利率 \\(r\\)", 0, 12, 0.5, 5.0, "%")}
            ${sliderHtml("s5-q", "收益 / 股息率 \\(q\\)", 0, 10, 0.5, 1.5, "%")}
            ${sliderHtml("s5-u", "仓储成本率 \\(u\\)", 0, 10, 0.5, 2.0, "%")}
            ${sliderHtml("s5-y", "便利收益率 \\(y\\)", 0, 15, 0.5, 1.0, "%")}
            <div class="sim-insight" id="sim5-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const S0 = parseFloat(el.querySelector("#s5-s0").value);
        const rPct = parseFloat(el.querySelector("#s5-r").value);
        const qPct = parseFloat(el.querySelector("#s5-q").value);
        const uPct = parseFloat(el.querySelector("#s5-u").value);
        const yPct = parseFloat(el.querySelector("#s5-y").value);

        const r = rPct / 100;
        const carry = (rPct + uPct - qPct - yPct) / 100;

        el.querySelector("#s5-s0-val").textContent = S0.toFixed(0) + " 美元";
        el.querySelector("#s5-r-val").textContent = rPct.toFixed(1) + "%";
        el.querySelector("#s5-q-val").textContent = qPct.toFixed(1) + "%";
        el.querySelector("#s5-u-val").textContent = uPct.toFixed(1) + "%";
        el.querySelector("#s5-y-val").textContent = yPct.toFixed(1) + "%";

        const ts = [];
        for (let k = 0; k <= 60; k++) ts.push((k / 60) * 3.0);
        const fVals = ts.map((t) => S0 * Math.exp(carry * t));
        const pureVals = ts.map((t) => S0 * Math.exp(r * t));

        const allY = fVals.concat(pureVals, [S0]);
        const yMin = Math.max(0, Math.floor((Math.min(...allY) * 0.92) / 5) * 5);
        const yMax = Math.ceil((Math.max(...allY) * 1.06) / 5) * 5;

        const W = 560, H = 300, pad = { l: 54, r: 24, t: 30, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (t) => pad.l + (t / 3.0) * pw;
        const sy = (v) => pad.t + ph - ((v - yMin) / (yMax - yMin)) * ph;

        const fPts = ts.map((t, i) => `${sx(t).toFixed(1)},${sy(fVals[i]).toFixed(1)}`).join(" ");
        const pPts = ts.map((t, i) => `${sx(t).toFixed(1)},${sy(pureVals[i]).toFixed(1)}`).join(" ");
        const areaPts = `${sx(0).toFixed(1)},${sy(S0).toFixed(1)} ${fPts} ${sx(3).toFixed(1)},${sy(S0).toFixed(1)}`;

        const isContango = carry >= 0;
        const lineCol = isContango ? "var(--good)" : "var(--bad)";
        const fillCol = isContango ? "var(--good-soft)" : "var(--bad-soft)";

        let yTicks = "";
        for (let i = 0; i <= 4; i++) {
          const v = yMin + ((yMax - yMin) * i) / 4;
          yTicks += `<text x="${pad.l - 7}" y="${(sy(v) + 3.5).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">${v.toFixed(0)}</text>`;
        }
        let xTicks = "";
        for (let t = 0; t <= 3; t += 0.5) {
          xTicks += `<text x="${sx(t).toFixed(1)}" y="${H - pad.b + 14}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${t.toFixed(1)}Y</text>`;
        }

        const f1 = S0 * Math.exp(carry * 1);
        const f2 = S0 * Math.exp(carry * 2);
        const f3 = S0 * Math.exp(carry * 3);

        el.querySelector("#sim5-svg").innerHTML = `
          ${svgGrid(W, H, pad, 6, 4)}
          <polygon points="${areaPts}" fill="${fillCol}" opacity="0.55" />
          <line x1="${pad.l}" y1="${sy(S0).toFixed(1)}" x2="${W - pad.r}" y2="${sy(S0).toFixed(1)}" stroke="var(--ink-muted)" stroke-width="1.3" stroke-dasharray="4 3" />
          <polyline fill="none" stroke="var(--ink-subtle)" stroke-width="1.6" stroke-dasharray="6 3" points="${pPts}" />
          <polyline fill="none" stroke="${lineCol}" stroke-width="2.8" points="${fPts}" />
          ${[1, 2, 3].map((t) => {
            const ft = S0 * Math.exp(carry * t);
            return `
              <circle cx="${sx(t).toFixed(1)}" cy="${sy(ft).toFixed(1)}" r="4.5" fill="${lineCol}" stroke="var(--surface)" stroke-width="1.4" />
              <text x="${(sx(t) - (t === 3 ? 6 : 0)).toFixed(1)}" y="${(sy(ft) - 9).toFixed(1)}" text-anchor="${t === 3 ? "end" : "middle"}" font-size="9.2" font-weight="700" fill="${lineCol}">${ft.toFixed(1)}</text>
            `;
          }).join("")}
          ${yTicks}
          ${xTicks}
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">交割期限 T (年)</text>
          <text x="15" y="${pad.t + ph / 2}" transform="rotate(-90 15 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">远期 / 期货理论价格 (美元)</text>
          <g font-size="9" fill="var(--ink-muted)">
            <rect x="${pad.l + 8}" y="${pad.t + 4}" width="225" height="20" rx="5" fill="var(--surface)" stroke="var(--border)" />
            <line x1="${pad.l + 15}" y1="${pad.t + 14}" x2="${pad.l + 31}" y2="${pad.t + 14}" stroke="${lineCol}" stroke-width="2.6" />
            <text x="${pad.l + 35}" y="${pad.t + 17}">F_0(T) 持有成本</text>
            <line x1="${pad.l + 118}" y1="${pad.t + 14}" x2="${pad.l + 134}" y2="${pad.t + 14}" stroke="var(--ink-subtle)" stroke-width="1.6" stroke-dasharray="4 2" />
            <text x="${pad.l + 138}" y="${pad.t + 17}">纯融资 S_0 e^(rT)</text>
          </g>
        `;

        const shapeText = carry > 0.0005 ? "正向市场 (升水)" : carry < -0.0005 ? "反向市场 (贴水)" : "平坦曲线";
        el.querySelector("#sim5-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">净持有成本 \\(r+u-q-y\\)</span><span class="kpi-num" style="color:${lineCol}">${carry >= 0 ? "+" : ""}${(carry * 100).toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">1年期 / 2年期远期</span><span class="kpi-num" style="font-size:0.96rem">${f1.toFixed(1)} / ${f2.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">3年期远期价格</span><span class="kpi-num">${f3.toFixed(1)} 美元</span></div>
          <div class="kpi-card"><span class="kpi-label">期限结构形态</span><span class="kpi-num" style="font-size:0.9rem;color:${lineCol}">${shapeText}</span></div>
        `;

        el.querySelector("#sim5-ins").innerHTML =
          `<strong>模型解读：</strong>无套利远期公式为 \\(F_0 = S_0 e^{(r + u - q - y)T}\\)。融资利率与仓储成本推高远期价格，股息率与便利收益率压低远期价格。${carry < 0 ? "当前便利收益与股息之和超过融资与仓储成本，市场呈现<strong>反向贴水</strong>结构（常见于现货紧缺的能源或农产品）。" : "当前净持有成本为正，远期曲线随期限上升，呈<strong>正向升水</strong>结构。"}`;
        applyMath(el);
      }

      el.querySelectorAll("#s5-pre .preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = presets[parseInt(btn.getAttribute("data-idx"), 10)];
          el.querySelector("#s5-s0").value = p.s0;
          el.querySelector("#s5-r").value = p.r;
          el.querySelector("#s5-q").value = p.q;
          el.querySelector("#s5-u").value = p.u;
          el.querySelector("#s5-y").value = p.y;
          el.querySelectorAll("#s5-pre .preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
          update();
        });
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 6: Treasury Bond Futures CTD & Duration Hedging
  window.OPT_SIMULATORS[6] = {
    title: "国债期货最便宜可交割券（CTD）与久期对冲器",
    subtitle: "计算利率风险完全免疫所需的国债期货做空手数，并对比平行利率冲击下未对冲与对冲组合的损益曲线",
    render(el) {
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim6-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim6-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s6-p", "债券组合市值 \\(P\\)", 2, 50, 1, 10, " 百万美元")}
            ${sliderHtml("s6-dp", "组合久期 \\(D_P\\)", 1.0, 15.0, 0.2, 6.8, " 年")}
            ${sliderHtml("s6-df", "CTD 债券久期 \\(D_F\\)", 2.0, 16.0, 0.2, 9.2, " 年")}
            ${sliderHtml("s6-qf", "国债期货报价 \\(Q_F\\)", 70, 130, 1, 94, "")}
            <div class="sim-insight" id="sim6-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const pMil = parseFloat(el.querySelector("#s6-p").value);
        const P = pMil * 1e6;
        const DP = parseFloat(el.querySelector("#s6-dp").value);
        const DF = parseFloat(el.querySelector("#s6-df").value);
        const QF = parseFloat(el.querySelector("#s6-qf").value);

        const VF = QF * 1000; // $100,000 par * QF / 100
        const NExact = (P * DP) / (VF * DF);
        const NRound = Math.round(NExact);

        el.querySelector("#s6-p-val").textContent = pMil.toFixed(0) + " 百万美元";
        el.querySelector("#s6-dp-val").textContent = DP.toFixed(1) + " 年";
        el.querySelector("#s6-df-val").textContent = DF.toFixed(1) + " 年";
        el.querySelector("#s6-qf-val").textContent = QF.toFixed(0) + " (单手 " + (VF / 1000).toFixed(0) + "k)";

        // Yield shifts in bps from -200 to +200
        const dys = [];
        for (let b = -200; b <= 200; b += 20) dys.push(b);

        const portPnlM = (b) => (-P * DP * (b / 10000)) / 1e6;
        const futPnlM = (b) => (NRound * VF * DF * (b / 10000)) / 1e6;
        const netPnlM = (b) => portPnlM(b) + futPnlM(b);

        const maxAbs = Math.max(0.5, Math.abs(portPnlM(200)) * 1.18);
        const yMax = Math.ceil(maxAbs * 2) / 2;
        const yMin = -yMax;

        const W = 560, H = 300, pad = { l: 56, r: 24, t: 30, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (b) => pad.l + ((b + 200) / 400) * pw;
        const sy = (v) => pad.t + ph - ((v - yMin) / (yMax - yMin)) * ph;

        const pPts = dys.map((b) => `${sx(b).toFixed(1)},${sy(portPnlM(b)).toFixed(1)}`).join(" ");
        const fPts = dys.map((b) => `${sx(b).toFixed(1)},${sy(futPnlM(b)).toFixed(1)}`).join(" ");
        const nPts = dys.map((b) => `${sx(b).toFixed(1)},${sy(netPnlM(b)).toFixed(1)}`).join(" ");

        let yTicks = "";
        for (let i = 0; i <= 4; i++) {
          const v = yMin + ((yMax - yMin) * i) / 4;
          yTicks += `<text x="${pad.l - 7}" y="${(sy(v) + 3.5).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">${v > 0 ? "+" : ""}${v.toFixed(1)}M</text>`;
        }
        let xTicks = "";
        for (let b = -200; b <= 200; b += 100) {
          xTicks += `<text x="${sx(b).toFixed(1)}" y="${H - pad.b + 14}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${b > 0 ? "+" + b : b}bp</text>`;
        }

        const res100Usd = netPnlM(100) * 1e6;

        el.querySelector("#sim6-svg").innerHTML = `
          ${svgGrid(W, H, pad, 4, 4)}
          <line x1="${pad.l}" y1="${sy(0).toFixed(1)}" x2="${W - pad.r}" y2="${sy(0).toFixed(1)}" stroke="var(--ink-muted)" stroke-width="1.2" />
          <line x1="${sx(0).toFixed(1)}" y1="${pad.t}" x2="${sx(0).toFixed(1)}" y2="${H - pad.b}" stroke="var(--ink-muted)" stroke-width="1.2" stroke-dasharray="3 3" />
          <polyline fill="none" stroke="var(--bad)" stroke-width="2.4" points="${pPts}" />
          <polyline fill="none" stroke="var(--p2)" stroke-width="2.1" stroke-dasharray="6 3" points="${fPts}" />
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.8" points="${nPts}" />
          <circle cx="${sx(100).toFixed(1)}" cy="${sy(portPnlM(100)).toFixed(1)}" r="4" fill="var(--bad)" />
          <circle cx="${sx(100).toFixed(1)}" cy="${sy(futPnlM(100)).toFixed(1)}" r="4" fill="var(--p2)" />
          <circle cx="${sx(100).toFixed(1)}" cy="${sy(netPnlM(100)).toFixed(1)}" r="4.5" fill="var(--p1)" stroke="var(--surface)" stroke-width="1.2" />
          <text x="${sx(100) + 6}" y="${(sy(portPnlM(100)) + 12).toFixed(1)}" font-size="8.8" font-weight="700" fill="var(--bad)">${portPnlM(100).toFixed(2)}M</text>
          <text x="${sx(100) + 6}" y="${(sy(futPnlM(100)) - 6).toFixed(1)}" font-size="8.8" font-weight="700" fill="var(--p2)">+${futPnlM(100).toFixed(2)}M</text>
          ${yTicks}
          ${xTicks}
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">收益率曲线平行移动幅度 (bps)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">组合损益 (百万美元)</text>
          <g font-size="9" fill="var(--ink-muted)">
            <rect x="${pad.l + 8}" y="${pad.t + 4}" width="228" height="20" rx="5" fill="var(--surface)" stroke="var(--border)" />
            <line x1="${pad.l + 15}" y1="${pad.t + 14}" x2="${pad.l + 30}" y2="${pad.t + 14}" stroke="var(--bad)" stroke-width="2.4" />
            <text x="${pad.l + 34}" y="${pad.t + 17}">未对冲组合</text>
            <line x1="${pad.l + 88}" y1="${pad.t + 14}" x2="${pad.l + 103}" y2="${pad.t + 14}" stroke="var(--p2)" stroke-width="2" stroke-dasharray="4 2" />
            <text x="${pad.l + 107}" y="${pad.t + 17}">空头期货</text>
            <line x1="${pad.l + 152}" y1="${pad.t + 14}" x2="${pad.l + 167}" y2="${pad.t + 14}" stroke="var(--p1)" stroke-width="2.8" />
            <text x="${pad.l + 171}" y="${pad.t + 17}">对冲净值</text>
          </g>
        `;

        el.querySelector("#sim6-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">单手合约价值 \\(V_F\\)</span><span class="kpi-num">${(VF / 1000).toFixed(0)}k 美元</span></div>
          <div class="kpi-card"><span class="kpi-label">理论做空手数 \\(N^*\\)</span><span class="kpi-num">${NExact.toFixed(2)} 手</span></div>
          <div class="kpi-card"><span class="kpi-label">实际整数手数</span><span class="kpi-num" style="color:var(--p1)">${NRound} 手</span></div>
          <div class="kpi-card"><span class="kpi-label">+100bp 净损益残差</span><span class="kpi-num" style="font-size:0.95rem">${res100Usd >= 0 ? "+" : ""}${Math.round(res100Usd).toLocaleString()} 美元</span></div>
        `;

        el.querySelector("#sim6-ins").innerHTML =
          `<strong>模型解读：</strong>根据久期对冲公式 \\(N^* = \\frac{P \\cdot D_P}{V_F \\cdot D_F} = ${NExact.toFixed(2)}\\)，实务中需四舍五入做空 <strong>${NRound} 手</strong>国债期货。由于取整误差，在 +100 bp 平行上移下仍残余 \\(${Math.round(res100Usd).toLocaleString()}\\) 美元损益；实盘中若收益率大幅变动导致 CTD 券切换或收益率曲线发生非平行扭曲，仍需动态再平衡。`;
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 7: Comparative Advantage Interest Rate Swap Cash-Flow Diagram
  window.OPT_SIMULATORS[7] = {
    title: "比较优势利率互换（IRS）现金流拆分器",
    subtitle: "调节两家公司的固定与浮动融资成本差异及银行中介点差，实时拆解互换现金流箭头与三方净收益",
    render(el) {
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim7-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim7-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s7-afix", "公司 A 固定借款利率", 2.0, 7.0, 0.1, 4.0, "%")}
            ${sliderHtml("s7-bfix", "公司 B 固定借款利率", 3.0, 9.0, 0.1, 5.2, "%")}
            ${sliderHtml("s7-fdiff", "浮动利差 \\(s_B - s_A\\)", 0.0, 2.0, 0.1, 0.7, "%")}
            ${sliderHtml("s7-bank", "互换银行中介点差", 0.0, 0.8, 0.05, 0.1, "%")}
            <div class="sim-insight" id="sim7-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const aFix = parseFloat(el.querySelector("#s7-afix").value);
        const bFix = parseFloat(el.querySelector("#s7-bfix").value);
        const fDiff = parseFloat(el.querySelector("#s7-fdiff").value);
        const bank = parseFloat(el.querySelector("#s7-bank").value);

        el.querySelector("#s7-afix-val").textContent = aFix.toFixed(1) + "%";
        el.querySelector("#s7-bfix-val").textContent = bFix.toFixed(1) + "%";
        el.querySelector("#s7-fdiff-val").textContent = fDiff.toFixed(1) + "%";
        el.querySelector("#s7-bank-val").textContent = bank.toFixed(2) + "%";

        const fixAdv = bFix - aFix;
        const qsd = fixAdv - fDiff;
        const viable = qsd > bank + 1e-6;
        const gainEach = viable ? (qsd - bank) / 2 : 0;

        // With A direct floating = R, B direct floating = R + fDiff
        const rA = aFix + gainEach;
        const rB = bFix - fDiff - gainEach;
        const aNetStr = viable ? `R - ${gainEach.toFixed(2)}%` : "无互换优势";
        const bNetNum = bFix - gainEach;
        const bNetStr = viable ? `${bNetNum.toFixed(2)}%` : "无互换优势";

        const statusColor = viable ? "var(--good)" : "var(--bad)";

        el.querySelector("#sim7-svg").innerHTML = `
          <defs>
            <marker id="arr-p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--p1)" />
            </marker>
            <marker id="arr-p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--p2)" />
            </marker>
            <marker id="arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--bad)" />
            </marker>
            <marker id="arr-p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--p3)" />
            </marker>
          </defs>

          <!-- Header badge -->
          <rect x="145" y="14" width="270" height="28" rx="14" fill="var(--surface)" stroke="${statusColor}" stroke-width="1.5" />
          <text x="280" y="32" text-anchor="middle" font-size="11" font-weight="800" fill="${statusColor}">
            ${viable ? `QSD 总优势 = ${qsd.toFixed(2)}% (可行，三方共赢)` : `QSD = ${qsd.toFixed(2)}% <= 银行点差 ${bank.toFixed(2)}% (无互换空间)`}
          </text>

          <!-- External lenders -->
          <text x="58" y="64" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">外部固定债主</text>
          <line x1="58" y1="96" x2="58" y2="70" stroke="var(--bad)" stroke-width="2" marker-end="url(#arr-bad)" />
          <text x="64" y="86" font-size="9.5" font-weight="700" fill="var(--bad)">${aFix.toFixed(1)}%</text>

          <text x="502" y="64" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">外部浮动债主</text>
          <line x1="502" y1="96" x2="502" y2="70" stroke="var(--p3)" stroke-width="2" marker-end="url(#arr-p3)" />
          <text x="496" y="86" text-anchor="end" font-size="9.2" font-weight="700" fill="var(--p3)">R+${fDiff.toFixed(1)}%</text>

          <!-- Company A Box -->
          <rect x="16" y="98" width="106" height="86" rx="10" fill="var(--surface)" stroke="var(--p1)" stroke-width="2.2" />
          <text x="69" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="var(--p1)">公司 A</text>
          <text x="69" y="147" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">高信用等级</text>
          <text x="69" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">目标: 浮动利率</text>

          <!-- Bank Box -->
          <rect x="220" y="98" width="120" height="86" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2" />
          <text x="280" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent)">互换银行</text>
          <text x="280" y="147" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">做市商中介</text>
          <text x="280" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="${viable ? "var(--good)" : "var(--bad)"}">${viable ? "净赚 " + bank.toFixed(2) + "%" : "无成交"}</text>

          <!-- Company B Box -->
          <rect x="438" y="98" width="106" height="86" rx="10" fill="var(--surface)" stroke="var(--p2)" stroke-width="2.2" />
          <text x="491" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="var(--p2)">公司 B</text>
          <text x="491" y="147" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">较低信用等级</text>
          <text x="491" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">目标: 固定利率</text>

          <!-- Arrows A <-> Bank -->
          <line x1="124" y1="124" x2="216" y2="124" stroke="var(--p3)" stroke-width="2.1" marker-end="url(#arr-p3)" />
          <text x="170" y="117" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--p3)">浮动 R</text>
          <line x1="218" y1="160" x2="126" y2="160" stroke="var(--p1)" stroke-width="2.1" marker-end="url(#arr-p1)" />
          <text x="170" y="175" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--p1)">${viable ? "固定 " + rA.toFixed(2) + "%" : "--"}</text>

          <!-- Arrows Bank <-> B -->
          <line x1="342" y1="124" x2="434" y2="124" stroke="var(--p3)" stroke-width="2.1" marker-end="url(#arr-p3)" />
          <text x="389" y="117" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--p3)">浮动 R</text>
          <line x1="436" y1="160" x2="344" y2="160" stroke="var(--p2)" stroke-width="2.1" marker-end="url(#arr-p2)" />
          <text x="389" y="175" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--p2)">${viable ? "固定 " + rB.toFixed(2) + "%" : "--"}</text>

          <!-- Bottom summary pills -->
          <rect x="16" y="212" width="164" height="66" rx="10" fill="var(--surface)" stroke="var(--border)" />
          <text x="98" y="232" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">A 净借款成本 (基准: R)</text>
          <text x="98" y="253" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--p1)">${aNetStr}</text>
          <text x="98" y="269" text-anchor="middle" font-size="9.2" font-weight="700" fill="${statusColor}">${viable ? "节约 " + gainEach.toFixed(2) + "%" : "无节约"}</text>

          <rect x="198" y="212" width="164" height="66" rx="10" fill="var(--surface)" stroke="var(--border)" />
          <text x="280" y="232" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">银行净现金流</text>
          <text x="280" y="253" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--accent)">${viable ? "+" + bank.toFixed(2) + "%" : "0.00%"}</text>
          <text x="280" y="269" text-anchor="middle" font-size="9.2" fill="var(--ink-muted)">${viable ? `收${rB.toFixed(2)}% 付${rA.toFixed(2)}%` : "浮动项互相抵消"}</text>

          <rect x="380" y="212" width="164" height="66" rx="10" fill="var(--surface)" stroke="var(--border)" />
          <text x="462" y="232" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">B 净借款成本 (基准: ${bFix.toFixed(1)}%)</text>
          <text x="462" y="253" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--p2)">${bNetStr}</text>
          <text x="462" y="269" text-anchor="middle" font-size="9.2" font-weight="700" fill="${statusColor}">${viable ? "节约 " + gainEach.toFixed(2) + "%" : "无节约"}</text>
        `;

        el.querySelector("#sim7-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">总比较优势 \\(\\text{QSD}\\)</span><span class="kpi-num" style="color:${statusColor}">${qsd.toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">A 公司节约成本</span><span class="kpi-num">${viable ? gainEach.toFixed(2) + "%" : "0.00%"}</span></div>
          <div class="kpi-card"><span class="kpi-label">B 公司节约成本</span><span class="kpi-num">${viable ? gainEach.toFixed(2) + "%" : "0.00%"}</span></div>
          <div class="kpi-card"><span class="kpi-label">互换银行点差收益</span><span class="kpi-num">${viable ? bank.toFixed(2) + "%" : "0.00%"}</span></div>
        `;

        el.querySelector("#sim7-ins").innerHTML =
          `<strong>模型解读：</strong>固定利差优势为 \\(${fixAdv.toFixed(2)}\\%\\)，浮动利差为 \\(${fDiff.toFixed(2)}\\%\\)，因此比较优势总利差 \\(\\text{QSD} = ${fixAdv.toFixed(2)}\\% - ${fDiff.toFixed(2)}\\% = ${qsd.toFixed(2)}\\%\\)。${viable ? `扣除银行中介点差 \\(${bank.toFixed(2)}\\%\\) 后，剩余 \\(${(qsd - bank).toFixed(2)}\\%\\) 由 A、B 两公司平分，各节约 <strong>${gainEach.toFixed(2)}%</strong>（其中浮动基准 \\(R\\) 在银行端完全抵消）。` : `当前 \\(\\text{QSD}\\) 不足以覆盖银行点差 \\(${bank.toFixed(2)}\\%\\)，无法达成三方共赢的利率互换，请提高 B 的固定利率或降低利差与银行点差。`}`;
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };
})();
