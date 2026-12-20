(function () {
  "use strict";
  window.INTL_SIMULATORS = window.INTL_SIMULATORS || {};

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
    if (typeof window.renderIntlMath === "function") window.renderIntlMath(el);
  }

  // Ch. 19: Macroeconomic Policy Trilemma (Impossible Trinity)
  window.INTL_SIMULATORS[19] = {
    title: "国际货币体系「不可能三角」（三元悖论）互动选择器",
    subtitle: "在「固定汇率稳定」、「自由资本流动」与「货币政策自主性」之间切换历史体制，观察为何三者不可兼得",
    render(el) {
      let regime = "bretton";
      const regimes = {
        bretton: {
          name: "布雷顿森林体系 (1944-1973)",
          side: "bottom",
          pA: true, // Fixed FX
          pB: false, // Capital mobility
          pC: true, // Monetary autonomy
          fxLabel: "固定汇率 (盯住美元/黄金)",
          capLabel: "资本管制 (限制跨境热钱)",
          monLabel: "保留货币自主性",
          desc: "通过实施「资本管制」，各国得以同时维持「固定汇率」与「独立货币政策」来促进战后充分就业；但当资本管制出现漏洞时，投机性攻击最终在 1973 年瓦解该体系。",
        },
        float: {
          name: "现代浮动汇率制 (美/欧/日/英)",
          side: "right",
          pA: false,
          pB: true,
          pC: true,
          fxLabel: "汇率由市场浮动决定",
          capLabel: "资本高度自由流动",
          monLabel: "高度货币政策自主性",
          desc: "当代主要经济体选择「资本自由流动」与「自主利率调控抗通胀」，代价是放弃汇率目标、承受汇率波动风险。",
        },
        hk: {
          name: "联系汇率／欧元区／金本位",
          side: "left",
          pA: true,
          pB: true,
          pC: false,
          fxLabel: "严格固定汇率／单一货币",
          capLabel: "资本自由流动",
          monLabel: "放弃独立货币政策",
          desc: "古典金本位时期、香港联系汇率制或加入欧元区的国家，选择「固定汇率」与「资本自由流动」，代价是本国利率必须完全跟随核心国（或金本位规则）而丧失独立调节景气的能力。",
        },
      };

      el.innerHTML = `
        <div class="sim-presets">
          <button class="preset-btn active" data-reg="bretton">布雷顿森林 (固定汇率 + 货币自主)</button>
          <button class="preset-btn" data-reg="float">现代浮动制 (资本自由 + 货币自主)</button>
          <button class="preset-btn" data-reg="hk">金本位／欧元区／香港 (固定汇率 + 资本自由)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim19-svg" viewBox="0 0 560 310"></svg></div>
            <div class="sim-kpis" id="sim19-kpis"></div>
          </div>
          <div class="sim-controls">
            <div class="control-row">
              <div class="control-label"><span>历史案例对照</span><span class="control-val" id="s19-name"></span></div>
              <p style="font-size:0.84rem;margin:6px 0 0;color:var(--ink-muted)">点击上方体制按钮，观察三角顶点与边线上的政策取舍。</p>
            </div>
            <div class="sim-insight" id="sim19-ins"></div>
          </div>
        </div>
      `;

      el.querySelectorAll("[data-reg]").forEach((b) => {
        b.addEventListener("click", () => {
          regime = b.getAttribute("data-reg");
          el.querySelectorAll("[data-reg]").forEach((x) => x.classList.toggle("active", x === b));
          update();
        });
      });

      function update() {
        const r = regimes[regime];
        el.querySelector("#s19-name").textContent = r.name;

        // Triangle vertices: Top (280, 48): Fixed FX; Bottom-Left (110, 256): Capital Mobility; Bottom-Right (450, 256): Monetary Autonomy
        // Wait: match edges clearly:
        // Vertex 1 (Top): 货币政策自主性 (280, 44)
        // Vertex 2 (Bottom-Left): 汇率稳定 (120, 255)
        // Vertex 3 (Bottom-Right): 资本自由流动 (440, 255)
        // Left edge (Top - BL) = 货币自主 + 固定汇率 (Bretton Woods)
        // Right edge (Top - BR) = 货币自主 + 资本自由 (Floating)
        // Bottom edge (BL - BR) = 固定汇率 + 资本自由 (Gold Standard / Euro / Currency Board)
        const vTop = [280, 52], vBL = [125, 252], vBR = [435, 252];
        const activeEdge =
          regime === "bretton" ? [vTop, vBL, [186, 146], "布雷顿森林体系"] :
          regime === "float" ? [vTop, vBR, [374, 146], "现代浮动汇率制"] :
          [vBL, vBR, [280, 240], "金本位 / 欧元区 / 联系汇率"];

        el.querySelector("#sim19-svg").innerHTML = `
          <polygon points="${vTop[0]},${vTop[1]} ${vBL[0]},${vBL[1]} ${vBR[0]},${vBR[1]}"
            fill="var(--p4)" fill-opacity="0.06" stroke="var(--border-strong)" stroke-width="2" />
          <line x1="${activeEdge[0][0]}" y1="${activeEdge[0][1]}" x2="${activeEdge[1][0]}" y2="${activeEdge[1][1]}"
            stroke="var(--p4)" stroke-width="6" stroke-linecap="round" />
          <!-- Nodes -->
          <circle cx="${vTop[0]}" cy="${vTop[1]}" r="10" fill="${r.pC ? "var(--p4)" : "var(--surface)"}" stroke="var(--p4)" stroke-width="2.5" />
          <circle cx="${vBL[0]}" cy="${vBL[1]}" r="10" fill="${r.pA ? "var(--p4)" : "var(--surface)"}" stroke="var(--p4)" stroke-width="2.5" />
          <circle cx="${vBR[0]}" cy="${vBR[1]}" r="10" fill="${r.pB ? "var(--p4)" : "var(--surface)"}" stroke="var(--p4)" stroke-width="2.5" />
          <text x="${vTop[0]}" y="${vTop[1] - 18}" text-anchor="middle" font-size="13" font-weight="800" fill="${r.pC ? "var(--p4)" : "var(--ink-subtle)"}">货币政策自主性 ${r.pC ? "(保有)" : "(放弃)"}</text>
          <text x="${vBL[0]}" y="${vBL[1] + 24}" text-anchor="middle" font-size="13" font-weight="800" fill="${r.pA ? "var(--p4)" : "var(--ink-subtle)"}">固定汇率稳定 ${r.pA ? "(保有)" : "(放弃)"}</text>
          <text x="${vBR[0]}" y="${vBR[1] + 24}" text-anchor="middle" font-size="13" font-weight="800" fill="${r.pB ? "var(--p4)" : "var(--ink-subtle)"}">资本自由流动 ${r.pB ? "(保有)" : "(管制)"}</text>
          <rect x="190" y="165" width="180" height="32" rx="16" fill="var(--surface)" stroke="var(--p4)" stroke-width="1.8" />
          <text x="280" y="185" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--p4)">${activeEdge[3]}</text>
        `;

        el.querySelector("#sim19-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">汇率制度</span><span class="kpi-num" style="font-size:0.9rem">${r.fxLabel}</span></div>
          <div class="kpi-card"><span class="kpi-label">跨境资本</span><span class="kpi-num" style="font-size:0.9rem">${r.capLabel}</span></div>
          <div class="kpi-card"><span class="kpi-label">央行利率自主</span><span class="kpi-num" style="font-size:0.9rem">${r.monLabel}</span></div>
        `;
        el.querySelector("#sim19-ins").innerHTML = `<strong>模型解读：</strong>${r.desc}`;
        applyMath(el);
      }
      update();
    },
  };

  // Ch. 20: International Portfolio Diversification
  window.INTL_SIMULATORS[20] = {
    title: "金融全球化：跨国资产组合分散风险模拟器",
    subtitle: "调整海外资产配置比例与两国报酬率相关系数，观察投资组合总风险如何下降",
    render(el) {
      let wForeign = 0.4, rho = 0.2;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim20-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim20-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s20-wf", "海外资产配置比重 w*", 0, 1.0, 0.05, wForeign, "")}
            ${sliderHtml("s20-rho", "国内外股市报酬相关系数 rho", -0.5, 1.0, 0.1, rho, "")}
            <div class="sim-insight" id="sim20-ins"></div>
          </div>
        </div>
      `;
      function update() {
        wForeign = parseFloat(el.querySelector("#s20-wf").value);
        rho = parseFloat(el.querySelector("#s20-rho").value);
        el.querySelector("#s20-wf-val").textContent = (wForeign * 100).toFixed(0) + "%";
        el.querySelector("#s20-rho-val").textContent = rho.toFixed(1);

        const sigH = 18.0, sigF = 18.0;
        function portStd(w) {
          const v = Math.pow(1 - w, 2) * sigH * sigH + Math.pow(w, 2) * sigF * sigF + 2 * (1 - w) * w * rho * sigH * sigF;
          return Math.sqrt(Math.max(0, v));
        }
        const curStd = portStd(wForeign);
        const minStd = portStd(0.5);

        const W = 560, H = 300, pad = { l: 48, r: 22, t: 24, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (w) => pad.l + w * pw;
        const sy = (s) => pad.t + ph - ((s - 6) / 16) * ph;
        const pts = [];
        for (let i = 0; i <= 40; i++) {
          const w = i / 40;
          pts.push(`${sx(w).toFixed(1)},${sy(portStd(w)).toFixed(1)}`);
        }

        el.querySelector("#sim20-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 4)}
          <line x1="${pad.l}" y1="${sy(sigH)}" x2="${W - pad.r}" y2="${sy(sigH)}" stroke="var(--ink-subtle)" stroke-width="1.4" stroke-dasharray="5 3" />
          <text x="${pad.l + 6}" y="${sy(sigH) - 5}" font-size="10.5" fill="var(--ink-muted)">纯本国资产风险 (18.0%)</text>
          <polyline fill="none" stroke="var(--p4)" stroke-width="3" points="${pts.join(" ")}" />
          <circle cx="${sx(wForeign)}" cy="${sy(curStd)}" r="6" fill="var(--good)" />
          <text x="${sx(wForeign) + 8}" y="${sy(curStd) - 8}" font-size="11.5" font-weight="800" fill="var(--ink)">风险 = ${curStd.toFixed(1)}%</text>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">海外资产比重 w* (0% = 本土偏好 Home Bias)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">投资组合标准差 (%)</text>
        `;

        const riskDrop = ((sigH - curStd) / sigH) * 100;
        el.querySelector("#sim20-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">当前组合波动率</span><span class="kpi-num">${curStd.toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">风险降幅 (对比纯本国)</span><span class="kpi-num" style="color:var(--good)">-${riskDrop.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">理论最低波动率 (50/50)</span><span class="kpi-num">${minStd.toFixed(2)}%</span></div>
        `;
        el.querySelector("#sim20-ins").innerHTML =
          `<strong>模型解读：</strong>只要两国报酬相关系数 \\(\\rho = ${rho.toFixed(1)} < 1\\)，通过国际金融市场进行资产多角化（\\(w^* = ${(wForeign * 100).toFixed(0)}\\%\\)）即可在不牺牲预期报酬下使组合风险降低 <strong>${riskDrop.toFixed(1)}%</strong>。现实中投资人过度集中于本国资产的现象称为「本土偏好（Home Bias）」。`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 21: Optimum Currency Area (GG-LL Model)
  window.INTL_SIMULATORS[21] = {
    title: "最优货币区（OCA）GG–LL 模型模拟器",
    subtitle: "权衡加入单一货币区（如欧元区）的「贸易效率利得 (GG)」与「放弃货币政策自主性之稳定损失 (LL)」",
    render(el) {
      let shockVar = 40, tradeOpen = 55;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim21-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim21-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s21-tr", "与欧元区经济整合／贸易密切度 theta", 10, 95, 5, tradeOpen, "%")}
            ${sliderHtml("s21-sh", "不对称产出冲击变异度 (LL 上移幅度)", 15, 75, 5, shockVar, "")}
            <div class="sim-insight" id="sim21-ins"></div>
          </div>
        </div>
      `;
      function update() {
        tradeOpen = parseFloat(el.querySelector("#s21-tr").value);
        shockVar = parseFloat(el.querySelector("#s21-sh").value);
        el.querySelector("#s21-tr-val").textContent = tradeOpen.toFixed(0) + "%";
        el.querySelector("#s21-sh-val").textContent = shockVar.toFixed(0);

        // GG(theta) = 0.8 * theta (increasing)
        // LL(theta) = (35 + shockVar) - 0.65 * theta (decreasing)
        const gg = (th) => 0.8 * th;
        const ll = (th) => 35 + shockVar - 0.65 * th;
        const thStar = (35 + shockVar) / 1.45;
        const gNow = gg(tradeOpen);
        const lNow = ll(tradeOpen);
        const netGain = gNow - lNow;

        const W = 560, H = 300, pad = { l: 48, r: 22, t: 24, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (th) => pad.l + (th / 100) * pw;
        const sy = (v) => pad.t + ph - (v / 100) * ph;

        el.querySelector("#sim21-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 5)}
          <line x1="${sx(0)}" y1="${sy(gg(0))}" x2="${sx(100)}" y2="${sy(gg(100))}" stroke="var(--good)" stroke-width="2.8" />
          <text x="${sx(84)}" y="${sy(gg(84)) - 10}" font-size="12" font-weight="800" fill="var(--good)">GG (效率利得)</text>
          <line x1="${sx(0)}" y1="${sy(ll(0))}" x2="${sx(100)}" y2="${sy(ll(100))}" stroke="var(--bad)" stroke-width="2.8" />
          <text x="${sx(10)}" y="${sy(ll(10)) - 10}" font-size="12" font-weight="800" fill="var(--bad)">LL (稳定损失)</text>
          <line x1="${sx(thStar)}" y1="${sy(0)}" x2="${sx(thStar)}" y2="${sy(gg(thStar))}" stroke="var(--ink-subtle)" stroke-dasharray="4 3" stroke-width="1.5" />
          <circle cx="${sx(thStar)}" cy="${sy(gg(thStar))}" r="5" fill="var(--ink)" />
          <text x="${sx(thStar)}" y="${sy(0) - 6}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink-muted)">临界整合度 theta* = ${thStar.toFixed(1)}%</text>
          <line x1="${sx(tradeOpen)}" y1="${sy(Math.min(gNow, lNow))}" x2="${sx(tradeOpen)}" y2="${sy(Math.max(gNow, lNow))}" stroke="${netGain >= 0 ? "var(--good)" : "var(--bad)"}" stroke-width="3" />
          <circle cx="${sx(tradeOpen)}" cy="${sy(gNow)}" r="5" fill="var(--good)" />
          <circle cx="${sx(tradeOpen)}" cy="${sy(lNow)}" r="5" fill="var(--bad)" />
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">与欧元区经济整合度 theta (%)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">收益与损失规模</text>
        `;

        el.querySelector("#sim21-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">临界整合度 \\(\\theta^*\\)</span><span class="kpi-num">${thStar.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">货币效率利得 GG</span><span class="kpi-num" style="color:var(--good)">${gNow.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">稳定损失 LL</span><span class="kpi-num" style="color:var(--bad)">${lNow.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">加入通货区决策</span><span class="kpi-num" style="color:${netGain >= 0 ? "var(--good)" : "var(--bad)"}">${netGain >= 0 ? "建议加入" : "不宜加入"}</span></div>
        `;
        el.querySelector("#sim21-ins").innerHTML =
          netGain >= 0
            ? `<strong>模型解读：</strong>目前整合度 \\(\\theta = ${tradeOpen}\\% > \\theta^* = ${thStar.toFixed(1)}\\%\\)，贸易节省的交易成本与价格透明利得（GG）大于放弃独立汇率与利率政策的稳定成本（LL），净效益为 <strong>+${netGain.toFixed(1)}</strong>，符合加入最优货币区的经济条件。`
            : `<strong>模型解读：</strong>目前整合度 \\(\\theta = ${tradeOpen}\\% < \\theta^* = ${thStar.toFixed(1)}\\%\\)，若成员国不对称冲击频繁且劳动力流动／财政移转不足，加入单一货币区将承受 <strong>${netGain.toFixed(1)}</strong> 的净稳定损失。`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 22: Emerging Markets "Original Sin" & Currency Mismatch Crisis
  window.INTL_SIMULATORS[22] = {
    title: "开发中国家「原罪」与外币债务资产负债表危机模拟器",
    subtitle: "观察美元外债占比偏高的国家，在遭遇本币大幅贬值时，实际债务负担与净值如何恶化",
    render(el) {
      let fxDebtShare = 70, depPct = 35, initDebtGDP = 50;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim22-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim22-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s22-fx", "外币计价债务占比 (原罪程度)", 0, 100, 5, fxDebtShare, "%")}
            ${sliderHtml("s22-dep", "本币对美元贬值幅度", 0, 80, 5, depPct, "%")}
            ${sliderHtml("s22-d0", "冲击前总债务 / GDP 比率", 20, 80, 5, initDebtGDP, "%")}
            <div class="sim-insight" id="sim22-ins"></div>
          </div>
        </div>
      `;
      function update() {
        fxDebtShare = parseFloat(el.querySelector("#s22-fx").value);
        depPct = parseFloat(el.querySelector("#s22-dep").value);
        initDebtGDP = parseFloat(el.querySelector("#s22-d0").value);
        el.querySelector("#s22-fx-val").textContent = fxDebtShare.toFixed(0) + "%";
        el.querySelector("#s22-dep-val").textContent = depPct.toFixed(0) + "%";
        el.querySelector("#s22-d0-val").textContent = initDebtGDP.toFixed(0) + "%";

        const domDebt0 = initDebtGDP * (1 - fxDebtShare / 100);
        const fxDebt0 = initDebtGDP * (fxDebtShare / 100);
        const fxDebtAfter = fxDebt0 * (1 + depPct / 100);
        const totalDebtAfter = domDebt0 + fxDebtAfter;
        const crisis = totalDebtAfter >= 75;

        const W = 560, H = 300, pad = { l: 50, r: 24, t: 24, b: 42 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const maxVal = 140;
        const sy = (v) => pad.t + ph - (Math.min(maxVal, v) / maxVal) * ph;
        const hBar = (v) => (Math.min(maxVal, v) / maxVal) * ph;

        el.querySelector("#sim22-svg").innerHTML = `
          ${svgGrid(W, H, pad, 2, 5)}
          <line x1="${pad.l}" y1="${sy(75)}" x2="${W - pad.r}" y2="${sy(75)}" stroke="var(--bad)" stroke-width="1.8" stroke-dasharray="5 3" />
          <text x="${W - pad.r - 135}" y="${sy(75) - 6}" font-size="10.5" font-weight="700" fill="var(--bad)">债务危机警戒线 (75% GDP)</text>
          <!-- Before bar -->
          <rect x="145" y="${sy(domDebt0)}" width="85" height="${hBar(domDebt0)}" fill="var(--p2)" />
          <rect x="145" y="${sy(initDebtGDP)}" width="85" height="${hBar(fxDebt0)}" fill="var(--p4)" />
          <text x="187" y="${sy(initDebtGDP) - 8}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">${initDebtGDP.toFixed(0)}%</text>
          <text x="187" y="${H - 14}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">贬值前</text>
          <!-- After bar -->
          <rect x="330" y="${sy(domDebt0)}" width="85" height="${hBar(domDebt0)}" fill="var(--p2)" />
          <rect x="330" y="${sy(totalDebtAfter)}" width="85" height="${hBar(fxDebtAfter)}" fill="${crisis ? "var(--bad)" : "var(--p4)"}" />
          <text x="372" y="${sy(totalDebtAfter) - 8}" text-anchor="middle" font-size="12" font-weight="800" fill="${crisis ? "var(--bad)" : "var(--ink)"}">${totalDebtAfter.toFixed(1)}%</text>
          <text x="372" y="${H - 14}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">贬值后</text>
          <!-- Legend -->
          <rect x="${pad.l + 10}" y="${pad.t + 8}" width="12" height="12" fill="var(--p2)" />
          <text x="${pad.l + 28}" y="${pad.t + 18}" font-size="11" fill="var(--ink)">本币债务</text>
          <rect x="${pad.l + 10}" y="${pad.t + 26}" width="12" height="12" fill="var(--p4)" />
          <text x="${pad.l + 28}" y="${pad.t + 36}" font-size="11" fill="var(--ink)">外币债务 (随贬值膨胀)</text>
        `;

        el.querySelector("#sim22-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">贬值后总债务 / GDP</span><span class="kpi-num" style="color:${crisis ? "var(--bad)" : "var(--ink)"}">${totalDebtAfter.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">外债汇兑膨胀额</span><span class="kpi-num" style="color:var(--bad)">+${(fxDebtAfter - fxDebt0).toFixed(1)}% GDP</span></div>
          <div class="kpi-card"><span class="kpi-label">资产负债表风险</span><span class="kpi-num" style="color:${crisis ? "var(--bad)" : "var(--good)"}">${crisis ? "高风险／收缩危机" : "尚可承受"}</span></div>
        `;
        el.querySelector("#sim22-ins").innerHTML =
          `<strong>模型解读：</strong>由于无法以本币在国际市场长期举债（原罪），一旦发生资本突然逆转（Sudden Stop）与本币贬值 \\(${depPct}\\%\\)，外币债务折合本币产出暴增 \\(+${(fxDebtAfter - fxDebt0).toFixed(1)}\\%\\) GDP。这解释了为何开发中国家往往出现「害怕浮动（Fear of Floating）」——贬值不仅没有刺激出口，反而引爆企业与银行破产危机。`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };
})();
