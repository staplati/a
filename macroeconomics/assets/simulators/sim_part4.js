(function () {
  "use strict";
  window.MACRO_SIMULATORS = window.MACRO_SIMULATORS || {};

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

  // Ch. 16: Two-Period Consumption & Permanent Income Hypothesis
  window.MACRO_SIMULATORS[16] = {
    title: "跨期消费平滑与恒常收入假说 (PIH) 模拟器",
    subtitle: "比较「暂时性收入变动」与「永久性收入变动」对今日消费的冲击，并测试「流动性/借贷限制」的影响",
    render(el) {
      let y1 = 60, y2 = 100, R = 0.05, constrained = false;
      el.innerHTML = `
        <div class="sim-presets">
          <button class="preset-btn active" data-p="base">基准年轻期 (未来收入高)</button>
          <button class="preset-btn" data-p="temp">暂时性减税 (+20 万只限今年)</button>
          <button class="preset-btn" data-p="perm">永久性加薪 (+20 万今年与未来)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim16-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim16-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s16-y1", "今日收入 \\(Y_{\\text{today}}\\) (万元)", 30, 140, 5, y1, "")}
            ${sliderHtml("s16-y2", "未来收入 \\(Y_{\\text{future}}\\) (万元)", 30, 160, 5, y2, "")}
            ${sliderHtml("s16-r", "实际利率 \\(R\\)", 0, 15, 1, 5, "%")}
            <label class="toggle-chip"><input type="checkbox" id="s16-con"> 启用借贷限制 (\\(c_{\\text{today}} \\le Y_{\\text{today}}\\))</label>
            <div class="sim-insight" id="sim16-ins"></div>
          </div>
        </div>
      `;
      function update() {
        y1 = parseFloat(el.querySelector("#s16-y1").value);
        y2 = parseFloat(el.querySelector("#s16-y2").value);
        R = parseFloat(el.querySelector("#s16-r").value) / 100;
        constrained = el.querySelector("#s16-con").checked;
        el.querySelector("#s16-y1-val").textContent = y1 + " 万";
        el.querySelector("#s16-y2-val").textContent = y2 + " 万";
        el.querySelector("#s16-r-val").textContent = (R * 100).toFixed(0) + "%";

        const W_pv = y1 + y2 / (1 + R);
        // Log utility with beta = 1/(1+R) => c1* = c2* = W_pv / (1 + 1/(1+R))
        let c1 = W_pv / (1 + 1 / (1 + R));
        let c2 = c1;
        let hitLimit = false;
        if (constrained && c1 > y1) {
          c1 = y1;
          c2 = y2;
          hitLimit = true;
        }
        const saving = y1 - c1;

        const W = 560, H = 300, pad = { l: 55, r: 24, t: 24, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const maxAxis = 260;
        const sx = (v) => pad.l + (v / maxAxis) * pw;
        const sy = (v) => pad.t + ph - (v / maxAxis) * ph;

        const xMax = W_pv;
        const yMax = W_pv * (1 + R);

        // Indifference curve through (c1, c2): c1*c2 = U
        const U = c1 * c2;
        const icPts = [];
        for (let x = Math.max(18, c1 * 0.45); x <= Math.min(240, c1 * 2.1); x += 5) {
          const yv = U / x;
          if (yv <= maxAxis) icPts.push(`${sx(x).toFixed(1)},${sy(yv).toFixed(1)}`);
        }

        el.querySelector("#sim16-svg").innerHTML = `
          <line x1="${pad.l}" y1="${H - pad.b}" x2="${W - pad.r}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-width="1.5" />
          <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-width="1.5" />
          <line x1="${sx(0)}" y1="${sy(Math.min(maxAxis, yMax))}" x2="${sx(Math.min(maxAxis, xMax))}" y2="${sy(0)}" stroke="var(--p4)" stroke-width="2.6" />
          ${constrained ? `<line x1="${sx(y1)}" y1="${sy(y2)}" x2="${sx(y1)}" y2="${sy(0)}" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="4 3" />` : ""}
          <polyline fill="none" stroke="var(--p2)" stroke-width="2.5" points="${icPts.join(" ")}" />
          <circle cx="${sx(y1)}" cy="${sy(y2)}" r="5" fill="var(--ink-subtle)" />
          <text x="${sx(y1) + 8}" y="${sy(y2) - 6}" font-size="10.5" fill="var(--ink-muted)">禀赋 (${y1},${y2})</text>
          <circle cx="${sx(c1)}" cy="${sy(c2)}" r="6.5" fill="var(--p4)" stroke="#fff" stroke-width="2" />
          <text x="${sx(c1) + 8}" y="${sy(c2) + 14}" font-size="11" font-weight="800" fill="var(--p4)">最适消费 (${c1.toFixed(1)}, ${c2.toFixed(1)})</text>
          <text x="${pad.l + pw / 2}" y="${H - 10}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">今日消费 c_today (万元)</text>
          <text x="15" y="${pad.t + ph / 2}" transform="rotate(-90 15 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">未来消费 c_future (万元)</text>
        `;
        el.querySelector("#sim16-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">终身财富现值 \\(W\\)</span><span class="kpi-num">${W_pv.toFixed(1)} 万</span></div>
          <div class="kpi-card"><span class="kpi-label">今日最适消费 \\(c_{\\text{today}}\\)</span><span class="kpi-num">${c1.toFixed(1)} 万</span></div>
          <div class="kpi-card"><span class="kpi-label">今日储蓄 \\((Y_1 - c_1)\\)</span><span class="kpi-num">${saving >= 0 ? "+" : ""}${saving.toFixed(1)} 万</span></div>
        `;
        el.querySelector("#sim16-ins").innerHTML = hitLimit
          ? `<strong style="color:var(--bad)">受限于借贷门槛！</strong>消费者原本想借钱来平滑消费（期望 \\(c_{\\text{today}} = ${(W_pv / (1 + 1 / (1 + R))).toFixed(1)}\\) 万），但无法向未来借款，被迫把今日全部收入花光（\\(MPC = 1\\)），这也解释了为何「暂时性纾困支票」在现实中对弱势家庭刺激效果远高于纯理论预测。`
          : `<strong>消费平滑原则：</strong>理性家庭根据终身财富现值 ${W_pv.toFixed(1)} 万来规划消费，使两期消费平滑维持在 <strong>${c1.toFixed(1)} 万</strong>。若为「暂时性加薪」，只有约一半会用于今日消费；若是「永久性加薪」，今日消费则几乎等幅上升！`;
        if (window.renderMacroMath) window.renderMacroMath(el);
      }
      el.querySelectorAll(".preset-btn").forEach((b) => {
        b.onclick = () => {
          el.querySelectorAll(".preset-btn").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          const p = b.getAttribute("data-p");
          if (p === "base") { y1 = 60; y2 = 100; }
          if (p === "temp") { y1 = 80; y2 = 100; }
          if (p === "perm") { y1 = 80; y2 = 120; }
          el.querySelector("#s16-y1").value = y1;
          el.querySelector("#s16-y2").value = y2;
          update();
        };
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 17: User Cost of Capital & Stock Valuation
  window.MACRO_SIMULATORS[17] = {
    title: "投资决策 (MPK vs. 资本使用成本) 与股价估值实验室",
    subtitle: "观察实际利率 \\(R\\) 与折旧率 \\(d\\) 如何决定企业最适资本存量 \\(K^*\\)，并通过高登增长模型 \\(P = D/(R-g)\\) 估算资产价值",
    render(el) {
      let R = 4.0, d = 8.0, A = 2.4, gDiv = 2.0;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim17-svg" viewBox="0 0 560 295"></svg></div>
            <div class="sim-kpis" id="sim17-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s17-r", "实际利率 \\((R)\\)", 1.0, 10.0, 0.5, R, "%")}
            ${sliderHtml("s17-d", "资本折旧率 \\((d)\\)", 4.0, 14.0, 0.5, d, "%")}
            ${sliderHtml("s17-a", "企业生产力 \\((A)\\)", 1.5, 3.5, 0.1, A, "")}
            ${sliderHtml("s17-g", "股利永续增长率 \\((g)\\)", 0.0, 4.5, 0.25, gDiv, "%")}
            <div class="sim-insight" id="sim17-ins"></div>
          </div>
        </div>
      `;
      function update() {
        R = parseFloat(el.querySelector("#s17-r").value);
        d = parseFloat(el.querySelector("#s17-d").value);
        A = parseFloat(el.querySelector("#s17-a").value);
        gDiv = parseFloat(el.querySelector("#s17-g").value);
        el.querySelector("#s17-r-val").textContent = R.toFixed(1) + "%";
        el.querySelector("#s17-d-val").textContent = d.toFixed(1) + "%";
        el.querySelector("#s17-a-val").textContent = A.toFixed(1);
        el.querySelector("#s17-g-val").textContent = gDiv.toFixed(2) + "%";

        const userCost = (R + d) / 100; // assuming P_K = 1
        // MPK = (1/3)*A*K^(-2/3) * 1 (normalized L=1) => K* = ((A/3)/userCost)^(3/2)
        const kStar = Math.pow((A / 3) / userCost, 1.5);
        // Stock price P = D / (R_eq - g), assume equity risk premium 3%, D = $4
        const rEq = R / 100 + 0.03;
        const gDec = Math.min(rEq - 0.005, gDiv / 100);
        const stockP = 4.0 / (rEq - gDec);

        const W = 560, H = 295, pad = { l: 55, r: 24, t: 24, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const maxK = 35, maxUC = 0.26;
        const sx = (k) => pad.l + (k / maxK) * pw;
        const sy = (u) => pad.t + ph - Math.min(1, u / maxUC) * ph;

        const mpkPts = [];
        for (let k = 1.5; k <= maxK; k += 0.8) {
          const mpk = (A / 3) * Math.pow(k, -2 / 3);
          mpkPts.push(`${sx(k).toFixed(1)},${sy(mpk).toFixed(1)}`);
        }
        const kPlot = Math.min(maxK, kStar);

        el.querySelector("#sim17-svg").innerHTML = `
          <line x1="${pad.l}" y1="${H - pad.b}" x2="${W - pad.r}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-width="1.5" />
          <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-width="1.5" />
          <polyline fill="none" stroke="var(--p4)" stroke-width="3" points="${mpkPts.join(" ")}" />
          <line x1="${pad.l}" y1="${sy(userCost)}" x2="${W - pad.r}" y2="${sy(userCost)}" stroke="var(--bad)" stroke-width="2.4" stroke-dasharray="6 3" />
          <circle cx="${sx(kPlot)}" cy="${sy(userCost)}" r="6" fill="var(--p4)" stroke="#fff" stroke-width="2" />
          <text x="${W - pad.r - 6}" y="${sy(userCost) - 7}" text-anchor="end" font-size="11" font-weight="700" fill="var(--bad)">资本使用成本 (R+d) = ${(userCost * 100).toFixed(1)}%</text>
          <text x="${sx(kPlot) + 8}" y="${sy(userCost) + 16}" font-size="11" font-weight="800" fill="var(--p4)">K* = ${kStar.toFixed(1)}</text>
          <text x="${pad.l + pw / 2}" y="${H - 10}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">企业资本存量 K（右侧代表扩大投资）</text>
          <text x="15" y="${pad.t + ph / 2}" transform="rotate(-90 15 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">资本边际报酬 MPK vs. 使用成本</text>
        `;
        el.querySelector("#sim17-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">资本使用成本 \\(R+d\\)</span><span class="kpi-num">${(userCost * 100).toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">最适资本存量 \\(K^*\\)</span><span class="kpi-num">${kStar.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">理论合理股价 \\(P\\)</span><span class="kpi-num">$${stockP.toFixed(1)}</span></div>
        `;
        el.querySelector("#sim17-ins").innerHTML =
          `<strong>投资与估值双核心：</strong>降息（\\(R\\) 下降）一方面压低企业资本使用成本 \\((R+d)\\)，使最适资本存量扩大至 <strong>\\(K^* = ${kStar.toFixed(2)}\\)</strong>（刺激实体投资 \\(I\\)）；另一方面通过折现分母缩小，推升股价至 <strong>$${stockP.toFixed(1)}</strong>，并提高 Tobin's \\(q\\)。`;
        if (window.renderMacroMath) window.renderMacroMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 18: Government Debt-to-GDP 30-Year Dynamics
  window.MACRO_SIMULATORS[18] = {
    title: "政府债务占 GDP 比率 30 年动态模拟器",
    subtitle: "检验基本赤字率 \\((G-T)/Y\\)、实际利率 \\((r)\\) 与经济增长率 \\((g)\\) 的赛跑：为何 \\(r > g\\) 是财政可持续性的关键警戒线？",
    render(el) {
      let b0 = 100, defPct = 2.0, r = 3.0, g = 2.0;
      el.innerHTML = `
        <div class="sim-presets">
          <button class="preset-btn active" data-p="warn">\\(r > g\\) 且维持基本赤字 (债务发散)</button>
          <button class="preset-btn" data-p="grow">高速增长 \\(r < g\\) (稀释债务)</button>
          <button class="preset-btn" data-p="bal">平衡基本预算 \\((G=T)\\) 且 \\(r=g\\)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim18-svg" viewBox="0 0 560 295"></svg></div>
            <div class="sim-kpis" id="sim18-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s18-b0", "期初债务占 GDP 比率 \\((B_0/Y_0)\\)", 40, 150, 5, b0, "%")}
            ${sliderHtml("s18-def", "基本赤字率 \\((G-T)/Y\\)", -3.0, 6.0, 0.5, defPct, "%")}
            ${sliderHtml("s18-r", "政府实际举债利率 \\((r)\\)", 0.5, 6.0, 0.25, r, "%")}
            ${sliderHtml("s18-g", "实际 GDP 增长率 \\((g)\\)", 0.5, 5.5, 0.25, g, "%")}
            <div class="sim-insight" id="sim18-ins"></div>
          </div>
        </div>
      `;
      function update() {
        b0 = parseFloat(el.querySelector("#s18-b0").value);
        defPct = parseFloat(el.querySelector("#s18-def").value);
        r = parseFloat(el.querySelector("#s18-r").value);
        g = parseFloat(el.querySelector("#s18-g").value);
        el.querySelector("#s18-b0-val").textContent = b0.toFixed(0) + "%";
        el.querySelector("#s18-def-val").textContent = (defPct >= 0 ? "+" : "") + defPct.toFixed(1) + "%";
        el.querySelector("#s18-r-val").textContent = r.toFixed(2) + "%";
        el.querySelector("#s18-g-val").textContent = g.toFixed(2) + "%";

        const path = [b0];
        let b = b0;
        const rg = (r - g) / 100;
        for (let t = 1; t <= 30; t++) {
          b = Math.max(0, b * (1 + rg) + defPct);
          path.push(b);
        }

        const W = 560, H = 295, pad = { l: 55, r: 22, t: 26, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const maxB = Math.max(220, Math.max(...path) * 1.08);
        const sx = (t) => pad.l + (t / 30) * pw;
        const sy = (v) => pad.t + ph - (v / maxB) * ph;
        const pts = path.map((v, t) => `${sx(t).toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
        const explosive = path[30] > path[0] + 15;

        el.querySelector("#sim18-svg").innerHTML = `
          <line x1="${pad.l}" y1="${sy(100)}" x2="${W - pad.r}" y2="${sy(100)}" stroke="var(--border-strong)" stroke-dasharray="4 3" />
          <line x1="${pad.l}" y1="${H - pad.b}" x2="${W - pad.r}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-width="1.5" />
          <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-width="1.5" />
          <polyline fill="none" stroke="${explosive ? "var(--bad)" : "var(--p2)"}" stroke-width="3.2" points="${pts}" />
          <text x="${pad.l + 8}" y="${sy(100) - 6}" font-size="10.5" fill="var(--ink-muted)">100% GDP 参考线</text>
          <text x="${pad.l + pw / 2}" y="${H - 10}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">未来年数 (0 → 30 年)</text>
          <text x="15" y="${pad.t + ph / 2}" transform="rotate(-90 15 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">政府债务占 GDP 比率 (%)</text>
        `;
        el.querySelector("#sim18-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">利率增长差 \\((r-g)\\)</span><span class="kpi-num">${(r - g >= 0 ? "+" : "")}${(r - g).toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">30 年后负债比</span><span class="kpi-num" style="color:${explosive ? "var(--bad)" : "var(--good)"}">${path[30].toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">利息支出负担</span><span class="kpi-num">${((r / 100) * path[30]).toFixed(1)}% GDP</span></div>
        `;
        el.querySelector("#sim18-ins").innerHTML =
          `<strong>债务动态方程 \\(\\Delta b \\approx (r-g)b + \\text{基本赤字}\\)：</strong>目前 \\(r-g = ${(r - g).toFixed(2)}\\%\\)，加上每年 ${defPct.toFixed(1)}% 的基本赤字，30 年后债务占 GDP 将来到 <strong>${path[30].toFixed(1)}%</strong>。这正是 21 世纪高龄化社会面临医疗与退休金支出的严峻财政挑战。`;
        if (window.renderMacroMath) window.renderMacroMath(el);
      }
      el.querySelectorAll(".preset-btn").forEach((b) => {
        b.onclick = () => {
          el.querySelectorAll(".preset-btn").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          const p = b.getAttribute("data-p");
          if (p === "warn") { b0 = 100; defPct = 2.5; r = 3.5; g = 2.0; }
          if (p === "grow") { b0 = 100; defPct = 1.0; r = 1.5; g = 3.5; }
          if (p === "bal") { b0 = 100; defPct = 0.0; r = 2.5; g = 2.5; }
          el.querySelector("#s18-b0").value = b0;
          el.querySelector("#s18-def").value = defPct;
          el.querySelector("#s18-r").value = r;
          el.querySelector("#s18-g").value = g;
          update();
        };
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 19: Comparative Advantage PPF & Twin Deficits (NX = S - I)
  window.MACRO_SIMULATORS[19] = {
    title: "比较利益 PPF 与双赤字恒等式 \\((NX = S - I)\\) 模拟器",
    subtitle: "观察专业化分工如何让消费点突破自身 PPF 边界，并通过国民储蓄 \\((S)\\) 与投资 \\((I)\\) 理解贸易逆差的本质",
    render(el) {
      let sPriv = 18.0, iDom = 20.0, govBal = -3.0;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim19-svg" viewBox="0 0 580 290"></svg></div>
            <div class="sim-kpis" id="sim19-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s19-s", "民间储蓄 \\(S_{\\text{priv}}\\) (% GDP)", 10, 28, 0.5, sPriv, "%")}
            ${sliderHtml("s19-g", "政府预算盈余 \\(T-G\\) (% GDP)", -8, 4, 0.5, govBal, "%")}
            ${sliderHtml("s19-i", "国内总投资 \\(I\\) (% GDP)", 12, 28, 0.5, iDom, "%")}
            <div class="sim-insight" id="sim19-ins"></div>
          </div>
        </div>
      `;
      function update() {
        sPriv = parseFloat(el.querySelector("#s19-s").value);
        govBal = parseFloat(el.querySelector("#s19-g").value);
        iDom = parseFloat(el.querySelector("#s19-i").value);
        el.querySelector("#s19-s-val").textContent = sPriv.toFixed(1) + "%";
        el.querySelector("#s19-g-val").textContent = (govBal >= 0 ? "+" : "") + govBal.toFixed(1) + "%";
        el.querySelector("#s19-i-val").textContent = iDom.toFixed(1) + "%";

        const sNat = sPriv + govBal;
        const nx = sNat - iDom;

        // Left: Fixed crisp PPF + Trade Line illustration; Right: S vs I bar chart
        const H = 290;
        const barBaseY = 230, scale = 5.5;
        const bars = [
          { label: "国民储蓄 S", val: sNat, x: 345, col: "#0D9488" },
          { label: "国内投资 I", val: iDom, x: 420, col: "#4F46E5" },
          { label: "净出口 NX", val: nx, x: 495, col: nx >= 0 ? "#059669" : "#DC2626" },
        ];
        let barsSvg = `<line x1="325" y1="${barBaseY}" x2="560" y2="${barBaseY}" stroke="var(--ink-subtle)" stroke-width="1.5" />`;
        bars.forEach((b) => {
          const h = Math.abs(b.val) * scale;
          const y = b.val >= 0 ? barBaseY - h : barBaseY;
          barsSvg += `
            <rect x="${b.x}" y="${y}" width="46" height="${Math.max(2, h)}" rx="5" fill="${b.col}" fill-opacity="0.88" />
            <text x="${b.x + 23}" y="${b.val >= 0 ? y - 6 : y + h + 13}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">${b.val.toFixed(1)}%</text>
            <text x="${b.x + 23}" y="${H - 16}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">${b.label}</text>
          `;
        });

        el.querySelector("#sim19-svg").innerHTML = `
          <!-- Left: PPF Gains from Trade -->
          <line x1="40" y1="240" x2="275" y2="240" stroke="var(--ink-subtle)" stroke-width="1.5" />
          <line x1="40" y1="35" x2="40" y2="240" stroke="var(--ink-subtle)" stroke-width="1.5" />
          <line x1="40" y1="90" x2="220" y2="240" stroke="var(--p4)" stroke-width="2.5" />
          <line x1="40" y1="60" x2="265" y2="240" stroke="var(--good)" stroke-width="2.2" stroke-dasharray="5 3" />
          <circle cx="130" cy="165" r="5" fill="var(--ink-subtle)" />
          <circle cx="155" cy="152" r="5.5" fill="var(--good)" />
          <text x="155" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">1. 比较利益突破 PPF 限制</text>
          <text x="135" y="178" font-size="10" fill="var(--ink-muted)">自给自足</text>
          <text x="163" y="148" font-size="10.5" font-weight="700" fill="var(--good)">贸易后消费 (双赢)</text>
          <text x="155" y="264" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">电脑产量 (本国具比较利益)</text>
          <!-- Right: Twin Deficits -->
          <text x="445" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">2. 储蓄与投资决定贸易差额 (NX = S - I)</text>
          ${barsSvg}
        `;
        el.querySelector("#sim19-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">国民储蓄 \\(S\\)</span><span class="kpi-num">${sNat.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">净出口 \\(NX = S-I\\)</span><span class="kpi-num" style="color:${nx < 0 ? "var(--bad)" : "var(--good)"}">${nx >= 0 ? "+" : ""}${nx.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">资本净流出</span><span class="kpi-num">${nx >= 0 ? "净借出给外国" : "净向外国借款"}</span></div>
        `;
        el.querySelector("#sim19-ins").innerHTML =
          `<strong>贸易赤字真相：</strong>根据国民收入会计恒等式，\\(NX = S - I = (S_{\\text{priv}} + (T-G)) - I = ${nx.toFixed(1)}\\%\\) GDP。当政府赤字扩大（\\(T-G\\) 为负）而国内投资不减时，国民储蓄不足以支应投资，就必须向国外借钱，呈现贸易逆差（「双赤字」现象）。`;
        if (window.renderMacroMath) window.renderMacroMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 20: Policy Trilemma Triangle & Interest Parity
  window.MACRO_SIMULATORS[20] = {
    title: "国际金融「不可能的三位一体 (Policy Trilemma)」互动三角",
    subtitle: "点击任意两项政策目标，系统将高亮显示必须放弃的第三项目标与现实代表经济体，并计算利率平价对汇率的冲击",
    render(el) {
      let choice = "us", rDom = 4.5, rFor = 2.5, eExp = 32.0;
      const regimes = {
        us: {
          title: "选项 A：独立货币政策 + 资本自由流动（放弃固定汇率）",
          examples: "🇺🇸 美国、🇪🇺 欧元区、🇯🇵 日本、🇹🇼 台湾（浮动 / 管理浮动汇率）",
          keep: [0, 1],
          drop: 2,
          desc: "央行能专注国内通胀与就业自由升降息，同时资金自由进出国际市场；代价是汇率必须随市场供需自由浮动。"
        },
        hk: {
          title: "选项 B：固定汇率 + 资本自由流动（放弃独立货币政策）",
          examples: "🇭🇰 香港联系汇率制、历史上的金本位、🇪🇺 欧元区单一货币成员国",
          keep: [1, 2],
          drop: 0,
          desc: "汇率紧盯美元且资金自由流通，一旦美联储升息，香港必须同步升息以维持汇率平价，失去独立调节国内景气的能力。"
        },
        cn: {
          title: "选项 C：固定/稳定汇率 + 独立货币政策（放弃资本自由流动）",
          examples: "🇨🇳 中国（资本账管制时期）、布雷顿森林体系 (1944–1971)",
          keep: [0, 2],
          drop: 1,
          desc: "为了同时稳住汇率并保留国内利率自主权，政府必须实施严格的外汇管制，限制民间与机构跨境资本自由移动。"
        }
      };

      el.innerHTML = `
        <div class="sim-presets">
          <button class="preset-btn active" data-r="us">浮动汇率 (美/欧/日/台)</button>
          <button class="preset-btn" data-r="hk">联系/欧元制 (放弃独立利率)</button>
          <button class="preset-btn" data-r="cn">资本管制 (中国/布雷顿体系)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim20-svg" viewBox="0 0 560 290"></svg></div>
            <div class="sim-kpis" id="sim20-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s20-rd", "本国名义利率 \\((i_{\\text{dom}})\\)", 0.0, 8.0, 0.25, rDom, "%")}
            ${sliderHtml("s20-rf", "外国名义利率 \\((i_{\\text{for}})\\)", 0.0, 8.0, 0.25, rFor, "%")}
            ${sliderHtml("s20-ee", "预期长期汇率 \\((E^e)\\)，本币/外币", 28.0, 36.0, 0.5, eExp, "")}
            <div class="sim-insight" id="sim20-ins"></div>
          </div>
        </div>
      `;
      function update() {
        rDom = parseFloat(el.querySelector("#s20-rd").value);
        rFor = parseFloat(el.querySelector("#s20-rf").value);
        eExp = parseFloat(el.querySelector("#s20-ee").value);
        el.querySelector("#s20-rd-val").textContent = rDom.toFixed(2) + "%";
        el.querySelector("#s20-rf-val").textContent = rFor.toFixed(2) + "%";
        el.querySelector("#s20-ee-val").textContent = eExp.toFixed(1);

        // UIP: E_today ≈ E_exp / (1 + i_dom - i_for) when E is domestic per 1 foreign (lower E = domestic appreciates)
        const eSpot = eExp / (1 + (rDom - rFor) / 100);
        const reg = regimes[choice];

        const nodes = [
          { x: 280, y: 52, label: "独立货币政策" },
          { x: 115, y: 238, label: "资本自由流动" },
          { x: 445, y: 238, label: "固定汇率制度" },
        ];
        // Active edge connects the two kept nodes
        const [k1, k2] = reg.keep;
        const p1 = nodes[k1], p2 = nodes[k2];

        let nodesSvg = "";
        nodes.forEach((n, idx) => {
          const isDrop = idx === reg.drop;
          nodesSvg += `
            <rect x="${n.x - 78}" y="${n.y - 22}" width="156" height="44" rx="10"
              fill="${isDrop ? "var(--bad-soft)" : "var(--p4-soft)"}"
              stroke="${isDrop ? "var(--bad)" : "var(--p4)"}" stroke-width="2.2" />
            <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" font-size="13" font-weight="800"
              fill="${isDrop ? "var(--bad)" : "var(--ink)"}">${isDrop ? "✕ 放弃：" : "✓ 保留："}${n.label}</text>
          `;
        });

        el.querySelector("#sim20-svg").innerHTML = `
          <polygon points="280,52 115,238 445,238" fill="none" stroke="var(--border-strong)" stroke-width="2" stroke-dasharray="5 4" />
          <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="var(--p4)" stroke-width="5" />
          ${nodesSvg}
          <text x="280" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink-muted)">三者最多只能同时实现两项</text>
        `;
        el.querySelector("#sim20-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">利差 \\((i_{\\text{dom}} - i_{\\text{for}})\\)</span><span class="kpi-num">${(rDom - rFor >= 0 ? "+" : "")}${(rDom - rFor).toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">即时汇率 \\(E_{\\text{today}}\\)</span><span class="kpi-num">${eSpot.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">本币短期走势</span><span class="kpi-num">${rDom > rFor ? "相对升值 (数字变小)" : rDom < rFor ? "相对贬值" : "平价均衡"}</span></div>
        `;
        el.querySelector("#sim20-ins").innerHTML =
          `<strong>${reg.title}</strong><br>代表案例：${reg.examples}<br>${reg.desc}（无抛补利率平价：当本国升息高于外国时，热钱流入使本币即期升值至 ${eSpot.toFixed(2)}）。`;
        if (window.renderMacroMath) window.renderMacroMath(el);
      }
      el.querySelectorAll(".preset-btn").forEach((b) => {
        b.onclick = () => {
          el.querySelectorAll(".preset-btn").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          choice = b.getAttribute("data-r");
          update();
        };
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 21: Grand Synthesis & 5 Remaining Questions Explorer
  window.MACRO_SIMULATORS[21] = {
    title: "宏观经济学全景整合图与五大未解之谜探索器",
    subtitle: "点击下方两大理论支柱与五大前沿问题，统整全书 21 章的知识架构",
    render(el) {
      let tab = "long";
      const tabs = {
        long: {
          title: "支柱一：长期增长模型 (Ch. 3–8)",
          items: [
            "生活水平取决于生产力 \\(Y/L = \\bar{A} (K/Y)^{1/2}\\)",
            "资本累积（索洛模型）决定收入水平与转换动态",
            "创意与研发（罗默模型）才是永续增长的引擎",
            "劳动市场浴缸模型决定自然失业率 \\(u^* = \\bar{s}/(\\bar{s}+\\bar{f})\\)",
            "长期货币增长决定通货膨胀 \\(\\pi = g_M - g_Y\\)"
          ]
        },
        short: {
          title: "支柱二：短期波动与政策 (Ch. 9–15)",
          items: [
            "价格与通胀具粘性，总需求冲击会造成产出缺口 \\(\\tilde{Y}_t\\)",
            "IS 曲线连接实际利率与总需求：\\(\\tilde{Y}_t = \\bar{a} - \\bar{b}(R_t + \\bar{f} - \\bar{r})\\)",
            "菲利普斯曲线连接产出缺口与通胀变化：\\(\\Delta\\pi_t = \\bar{\\nu}\\tilde{Y}_t + \\bar{o}\\)",
            "央行须遵守泰勒原则 \\((\\bar{m} > 0)\\) 才能锚定长期通胀",
            "触及零利率下限 (ZLB) 时需依赖财政政策与 QE"
          ]
        },
        openq: {
          title: "五大前沿未解之谜 (Remaining Questions)",
          items: [
            "1. 生产力减速与 AI 革命是否能重现 1990 年代或引发新增长？",
            "2. 长期低实际利率 \\((r^*)\\) 的成因与极限在哪里？",
            "3. 贫富差距扩大与教育报酬上升如何影响总体稳定？",
            "4. 高债务与高龄化社会下，21 世纪财政赤字该如何收敛？",
            "5. 货币政策与金融稳定（防范资产泡沫）应如何协调？"
          ]
        }
      };

      el.innerHTML = `
        <div class="sim-presets">
          <button class="preset-btn active" data-t="long">长期供给与增长 (Ch.3–8)</button>
          <button class="preset-btn" data-t="short">短期景气与政策 (Ch.9–15)</button>
          <button class="preset-btn" data-t="openq">五大前沿未解问题 (Ch.21)</button>
        </div>
        <div id="sim21-board" style="background:var(--surface-alt);border:1px solid var(--border);border-radius:12px;padding:16px 18px"></div>
        <div class="sim-insight" id="sim21-ins" style="margin-top:12px"></div>
      `;
      function update() {
        const cur = tabs[tab];
        const col = tab === "long" ? "var(--p2)" : tab === "short" ? "var(--p3)" : "var(--p4)";
        const rows = cur.items
          .map((txt) => `<li style="margin-bottom:8px;font-weight:600;color:var(--ink)">${txt}</li>`)
          .join("");
        el.querySelector("#sim21-board").innerHTML = `
          <div style="border-left:4px solid ${col};padding-left:12px;margin-bottom:10px;font-size:1.02rem;font-weight:800;color:${col}">${cur.title}</div>
          <ul style="margin:0;padding-left:20px">${rows}</ul>
        `;
        el.querySelector("#sim21-ins").innerHTML =
          `<strong>学习结语：</strong>掌握《宏观经济学》的终极心法在于分清「时间尺度」——用长期模型思考生产力、制度与人口；用短期模型分析利率、冲击与政策稳定；并以第 16–20 章的微观基础与国际视角贯通全局！`;
        if (window.renderMacroMath) window.renderMacroMath(el);
      }
      el.querySelectorAll(".preset-btn").forEach((b) => {
        b.onclick = () => {
          el.querySelectorAll(".preset-btn").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          tab = b.getAttribute("data-t");
          update();
        };
      });
      update();
    },
  };
})();
