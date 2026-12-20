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

  // Ch. 1: Openness vs Economy Size
  window.INTL_SIMULATORS[1] = {
    title: "国际经济双支柱：贸易开放度与跨国比较仪表板",
    subtitle: "调整一国经济规模（GDP）与跨境成本，观察进出口占国民所得比重为何在中小开放经济体远高于大型经济体",
    render(el) {
      let gdpShare = 15, tradeFriction = 20;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim1-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim1-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s1-gdp", "本国占全球 GDP 比重", 2, 40, 1, gdpShare, "%")}
            ${sliderHtml("s1-fr", "运输与制度贸易障碍系数", 5, 50, 5, tradeFriction, "%")}
            <div class="sim-insight" id="sim1-ins"></div>
          </div>
        </div>
      `;
      function update() {
        gdpShare = parseFloat(el.querySelector("#s1-gdp").value);
        tradeFriction = parseFloat(el.querySelector("#s1-fr").value);
        el.querySelector("#s1-gdp-val").textContent = gdpShare.toFixed(0) + "%";
        el.querySelector("#s1-fr-val").textContent = tradeFriction.toFixed(0) + "%";

        const openness = (1 - gdpShare / 100) * (1 - tradeFriction / 100) * 85;
        const W = 560, H = 300, pad = { l: 50, r: 22, t: 24, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (g) => pad.l + (g / 45) * pw;
        const sy = (o) => pad.t + ph - (o / 100) * ph;

        const pts = [];
        for (let g = 1; g <= 44; g += 2) {
          const op = (1 - g / 100) * (1 - tradeFriction / 100) * 85;
          pts.push(`${sx(g).toFixed(1)},${sy(op).toFixed(1)}`);
        }

        const refs = [
          { name: "比利时/荷兰 (小型极开放)", g: 2, op: 82 },
          { name: "南韩/台湾", g: 3.5, op: 64 },
          { name: "德国", g: 6, op: 46 },
          { name: "美国 (大型多元)", g: 24, op: 14 },
        ];
        const refsSvg = refs.map((r) => `
          <circle cx="${sx(r.g)}" cy="${sy(r.op)}" r="4.5" fill="var(--p2)" />
          <text x="${sx(r.g) + 7}" y="${sy(r.op) + 4}" font-size="10" fill="var(--ink-muted)">${r.name}</text>
        `).join("");

        el.querySelector("#sim1-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 5)}
          <polyline fill="none" stroke="var(--p1)" stroke-width="3" points="${pts.join(" ")}" />
          ${refsSvg}
          <circle cx="${sx(gdpShare)}" cy="${sy(openness)}" r="6.5" fill="var(--bad)" />
          <text x="${sx(gdpShare) + 8}" y="${sy(openness) - 8}" font-size="11.5" font-weight="800" fill="var(--bad)">模拟经济体 (${openness.toFixed(1)}%)</text>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">国家规模 (占世界 GDP %)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">贸易开放度 (进出口均值/GDP %)</text>
        `;

        el.querySelector("#sim1-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">模拟贸易依存度</span><span class="kpi-num">${openness.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">海外市场比例 \\(1 - s_i\\)</span><span class="kpi-num">${(100 - gdpShare).toFixed(0)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">国际经济研究两大支柱</span><span class="kpi-num" style="font-size:0.88rem">实物贸易 + 金融货币</span></div>
        `;
        el.querySelector("#sim1-ins").innerHTML =
          `<strong>模型解读：</strong>美国等大型经济体内部市场与资源多样性高，因此进出口占 GDP 比率低于小型经济体（如比利时或台湾）；当全球运输与关税障碍下降（\\(${tradeFriction}\\%\\) 调降）时，各国贸易依存度曲线整体上移。`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 2: Gravity Model of World Trade
  window.INTL_SIMULATORS[2] = {
    title: "世界贸易引力模型（Gravity Model）互动模拟器",
    subtitle: "体验双边贸易额如何与两国 GDP 乘积成正比、与地理距离及国界阻碍成反比",
    render(el) {
      let yA = 20, yB = 4, dist = 3, border = 1;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim2-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim2-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s2-ya", "A 国经济规模 YA (兆美元)", 1, 25, 1, yA, " 兆")}
            ${sliderHtml("s2-yb", "伙伴国规模 YB (兆美元)", 0.5, 15, 0.5, yB, " 兆")}
            ${sliderHtml("s2-d", "两国距离 D (千公里)", 0.5, 12, 0.5, dist, " 千km")}
            ${sliderHtml("s2-bd", "跨越国界障碍系数 (1=无国界, 3=一般国界)", 1, 5, 0.5, border, "x")}
            <div class="sim-insight" id="sim2-ins"></div>
          </div>
        </div>
      `;
      function update() {
        yA = parseFloat(el.querySelector("#s2-ya").value);
        yB = parseFloat(el.querySelector("#s2-yb").value);
        dist = parseFloat(el.querySelector("#s2-d").value);
        border = parseFloat(el.querySelector("#s2-bd").value);
        el.querySelector("#s2-ya-val").textContent = yA.toFixed(0) + " 兆";
        el.querySelector("#s2-yb-val").textContent = yB.toFixed(1) + " 兆";
        el.querySelector("#s2-d-val").textContent = dist.toFixed(1) + " 千km";
        el.querySelector("#s2-bd-val").textContent = border.toFixed(1) + "x";

        const A = 18;
        const tradeAt = (d) => (A * yA * yB) / (Math.pow(d, 1.05) * border);
        const curT = tradeAt(dist);

        const W = 560, H = 300, pad = { l: 52, r: 22, t: 24, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const maxT = Math.max(tradeAt(0.8), curT * 1.3, 100);
        const sx = (d) => pad.l + ((d - 0.5) / 11.5) * pw;
        const sy = (t) => pad.t + ph - (Math.min(maxT, t) / maxT) * ph;
        const pts = [];
        for (let d = 0.8; d <= 12; d += 0.4) {
          pts.push(`${sx(d).toFixed(1)},${sy(tradeAt(d)).toFixed(1)}`);
        }

        el.querySelector("#sim2-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 5)}
          <polyline fill="none" stroke="var(--p1)" stroke-width="3" points="${pts.join(" ")}" />
          <circle cx="${sx(dist)}" cy="${sy(curT)}" r="6.5" fill="var(--good)" />
          <text x="${Math.min(W - pad.r - 135, sx(dist) + 8)}" y="${Math.max(pad.t + 20, sy(curT) - 8)}" font-size="11.5" font-weight="800" fill="var(--ink)">贸易额 = ${curT.toFixed(1)} 十亿</text>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">双边距离 D (千公里)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">预测双边贸易额 Tij</text>
        `;

        el.querySelector("#sim2-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">预测双边贸易额 \\(T_{ij}\\)</span><span class="kpi-num">${curT.toFixed(1)} 十亿美元</span></div>
          <div class="kpi-card"><span class="kpi-label">经济规模乘积 \\(Y_i Y_j\\)</span><span class="kpi-num">${(yA * yB).toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">距离与国界折减</span><span class="kpi-num">${(100 / (Math.pow(dist, 1.05) * border)).toFixed(1)}%</span></div>
        `;
        el.querySelector("#sim2-ins").innerHTML =
          `<strong>模型解读：</strong>引力模型 \\(T_{ij} = A \\cdot Y_i Y_j / D_{ij}\\) 精准解释了为何美国与德国、英国贸易庞大，且与近邻加拿大、墨西哥贸易远超过理论纯经济规模占比；即使签订自贸协定（如 USMCA），国界效应仍使省际贸易显著高于跨国贸易。`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 3: Ricardian Model (RS & RD + Relative Wage)
  window.INTL_SIMULATORS[3] = {
    title: "李嘉图比较优势模型：世界相对供需 (RS–RD) 与相对工资",
    subtitle: "调整本国与外国的单位劳动投入，观察绝对优势与比较优势如何决定专业化分工与贸易利得",
    render(el) {
      let aLC = 1, aLW = 2, aLCs = 6, aLWs = 3, rdShift = 1.0;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim3-svg" viewBox="0 0 560 310"></svg></div>
            <div class="sim-kpis" id="sim3-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s3-alc", "本国乳酪单位劳动 aLC (小时/磅)", 0.5, 4, 0.5, aLC, "")}
            ${sliderHtml("s3-alw", "本国葡萄酒单位劳动 aLW (小时/加仑)", 1, 5, 0.5, aLW, "")}
            ${sliderHtml("s3-alcs", "外国乳酪单位劳动 aLC* (小时/磅)", 2, 8, 0.5, aLCs, "")}
            ${sliderHtml("s3-rd", "世界对乳酪相对需求强度", 0.4, 2.2, 0.1, rdShift, "x")}
            <div class="sim-insight" id="sim3-ins"></div>
          </div>
        </div>
      `;
      function update() {
        aLC = parseFloat(el.querySelector("#s3-alc").value);
        aLW = parseFloat(el.querySelector("#s3-alw").value);
        aLCs = parseFloat(el.querySelector("#s3-alcs").value);
        rdShift = parseFloat(el.querySelector("#s3-rd").value);
        el.querySelector("#s3-alc-val").textContent = aLC.toFixed(1);
        el.querySelector("#s3-alw-val").textContent = aLW.toFixed(1);
        el.querySelector("#s3-alcs-val").textContent = aLCs.toFixed(1);
        el.querySelector("#s3-rd-val").textContent = rdShift.toFixed(1) + "x";

        const pHome = aLC / aLW;
        const pFor = aLCs / aLWs;
        const pLow = Math.min(pHome, pFor);
        const pHigh = Math.max(pHome, pFor);
        const qStep = 1.2; // specialization relative output

        // RD: P = rdShift / Q => at Q = qStep, P_eq = rdShift / qStep clamped by steps
        let pEq = rdShift / qStep * 1.1;
        let qEq = qStep;
        if (pEq < pLow) {
          pEq = pLow;
          qEq = Math.min(2.4, (rdShift * 1.1) / Math.max(0.15, pLow));
        } else if (pEq > pHigh) {
          pEq = pHigh;
          qEq = Math.min(2.4, (rdShift * 1.1) / Math.max(0.15, pHigh));
        }

        const relWage = (pEq * aLWs) / aLC; // w/w* when Home specializes in Cheese, Foreign in Wine
        const homeSpec = pHome <= pFor ? "乳酪 (比较优势)" : "葡萄酒 (比较优势)";

        const W = 560, H = 310, pad = { l: 50, r: 24, t: 24, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const maxQ = 2.6, maxP = Math.max(3.5, pHigh * 1.35);
        const sx = (q) => pad.l + (q / maxQ) * pw;
        const sy = (p) => pad.t + ph - (Math.min(maxP, p) / maxP) * ph;

        // RS step polyline
        const rsPts = [
          `${sx(0.05).toFixed(1)},${sy(pLow).toFixed(1)}`,
          `${sx(qStep).toFixed(1)},${sy(pLow).toFixed(1)}`,
          `${sx(qStep).toFixed(1)},${sy(pHigh).toFixed(1)}`,
          `${sx(2.45).toFixed(1)},${sy(pHigh).toFixed(1)}`,
        ].join(" ");

        // RD curve
        const rdPts = [];
        for (let q = 0.35; q <= 2.45; q += 0.1) {
          const p = (rdShift * 1.1) / q;
          if (p <= maxP) rdPts.push(`${sx(q).toFixed(1)},${sy(p).toFixed(1)}`);
        }

        el.querySelector("#sim3-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 5)}
          <polyline fill="none" stroke="var(--p1)" stroke-width="3" points="${rsPts}" />
          <text x="${sx(2.25)}" y="${sy(pHigh) - 8}" font-size="11.5" font-weight="800" fill="var(--p1)">RS</text>
          <polyline fill="none" stroke="var(--bad)" stroke-width="2.6" points="${rdPts.join(" ")}" />
          <text x="${sx(2.25)}" y="${sy((rdShift * 1.1) / 2.25) - 8}" font-size="11.5" font-weight="800" fill="var(--bad)">RD</text>
          <line x1="${pad.l}" y1="${sy(pLow)}" x2="${sx(qStep)}" y2="${sy(pLow)}" stroke="var(--ink-subtle)" stroke-dasharray="3 3" />
          <text x="${pad.l + 5}" y="${sy(pLow) - 4}" font-size="10" fill="var(--ink-muted)">下界 = ${pLow.toFixed(2)}</text>
          <line x1="${pad.l}" y1="${sy(pHigh)}" x2="${sx(qStep)}" y2="${sy(pHigh)}" stroke="var(--ink-subtle)" stroke-dasharray="3 3" />
          <text x="${pad.l + 5}" y="${sy(pHigh) - 4}" font-size="10" fill="var(--ink-muted)">上界 = ${pHigh.toFixed(2)}</text>
          <circle cx="${sx(qEq)}" cy="${sy(pEq)}" r="6" fill="var(--good)" />
          <text x="${sx(qEq) + 8}" y="${sy(pEq) - 6}" font-size="11" font-weight="800" fill="var(--ink)">均衡 (PC/PW)* = ${pEq.toFixed(2)}</text>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">世界乳酪相对产量 (QC + QC*) / (QW + QW*)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">乳酪相对价格 PC/PW</text>
        `;

        el.querySelector("#sim3-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">本国机会成本 \\(a_{LC}/a_{LW}\\)</span><span class="kpi-num">${pHome.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">外国机会成本 \\(a_{LC}^*/a_{LW}^*\\)</span><span class="kpi-num">${pFor.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">均衡相对价格 \\((P_C/P_W)^*\\)</span><span class="kpi-num">${pEq.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">本国专业分工方向</span><span class="kpi-num" style="font-size:0.9rem">${homeSpec}</span></div>
        `;
        el.querySelector("#sim3-ins").innerHTML =
          `<strong>模型解读：</strong>只要两国机会成本不同（\\(${pHome.toFixed(2)}\\) 与 \\(${pFor.toFixed(2)}\\)），即使本国或外国拥有全面绝对优势，双方仍能通过专业分工扩张消费可能边界！均衡相对价格落于两国自给自足价格之间，此时本国与外国工资比约为 \\(w/w^* \\approx ${relWage.toFixed(2)}\\)，反映相对生产力差异（破除「血汗工资」迷思）。`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 4: Specific Factors Model (Labor Allocation & Income Distribution)
  window.INTL_SIMULATORS[4] = {
    title: "特定要素模型：劳动配置与贸易后的所得重分配",
    subtitle: "调高制造品相对价格 PM，观察劳动如何由农业转向制造业，以及资本家、地主与劳工谁赢谁输",
    render(el) {
      let pm = 1.0, pf = 1.0;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim4-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim4-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s4-pm", "制造业产品价格 PM", 0.7, 1.6, 0.05, pm, "")}
            ${sliderHtml("s4-pf", "粮食价格 PF", 0.7, 1.4, 0.05, pf, "")}
            <div class="sim-insight" id="sim4-ins"></div>
          </div>
        </div>
      `;
      function update() {
        pm = parseFloat(el.querySelector("#s4-pm").value);
        pf = parseFloat(el.querySelector("#s4-pf").value);
        el.querySelector("#s4-pm-val").textContent = pm.toFixed(2);
        el.querySelector("#s4-pf-val").textContent = pf.toFixed(2);

        // L_total = 100. MPL_M(LM) = 120 - 1.1 * LM; MPL_F(LF) = 120 - 1.1 * (100 - LM) = 10 + 1.1 * LM
        // Equilibrium: pm * (120 - 1.1 LM) = pf * (10 + 1.1 LM) => LM = (120 pm - 10 pf) / (1.1 (pm + pf))
        const lm = Math.max(5, Math.min(95, (120 * pm - 10 * pf) / (1.1 * (pm + pf))));
        const wage = pm * (120 - 1.1 * lm);
        const wOverPm = wage / pm;
        const wOverPf = wage / pf;

        const W = 560, H = 300, pad = { l: 48, r: 48, t: 24, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (l) => pad.l + (l / 100) * pw;
        const sy = (v) => pad.t + ph - (Math.min(180, v) / 180) * ph;

        el.querySelector("#sim4-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 4)}
          <line x1="${sx(0)}" y1="${sy(pm * 120)}" x2="${sx(100)}" y2="${sy(pm * 10)}" stroke="var(--p1)" stroke-width="2.8" />
          <text x="${sx(10)}" y="${sy(pm * 109) - 10}" font-size="11" font-weight="800" fill="var(--p1)">PM x MPL_M</text>
          <line x1="${sx(0)}" y1="${sy(pf * 10)}" x2="${sx(100)}" y2="${sy(pf * 120)}" stroke="var(--p2)" stroke-width="2.8" />
          <text x="${sx(64)}" y="${sy(pf * 80) - 10}" font-size="11" font-weight="800" fill="var(--p2)">PF x MPL_F</text>
          <line x1="${sx(lm)}" y1="${pad.t + ph}" x2="${sx(lm)}" y2="${sy(wage)}" stroke="var(--ink-subtle)" stroke-dasharray="4 3" />
          <line x1="${pad.l}" y1="${sy(wage)}" x2="${sx(lm)}" y2="${sy(wage)}" stroke="var(--ink-subtle)" stroke-dasharray="4 3" />
          <circle cx="${sx(lm)}" cy="${sy(wage)}" r="6" fill="var(--good)" />
          <text x="${sx(lm) + 8}" y="${sy(wage) - 8}" font-size="11" font-weight="800" fill="var(--ink)">w = ${wage.toFixed(1)}, LM = ${lm.toFixed(1)}</text>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">制造业劳动投入 LM (向右) / 农业 LF = 100 - LM (向左)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">名义工资 w</text>
        `;

        el.querySelector("#sim4-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">制造业雇用 \\(L_M\\)</span><span class="kpi-num">${lm.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">制造品实际工资 \\(w/P_M\\)</span><span class="kpi-num">${wOverPm.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">粮食实际工资 \\(w/P_F\\)</span><span class="kpi-num">${wOverPf.toFixed(1)}</span></div>
        `;
        el.querySelector("#sim4-ins").innerHTML =
          `<strong>模型解读：</strong>当出口品 \\(P_M\\) 上升时，名义工资 \\(w\\) 上升但幅度小于 \\(P_M\\)，因此 <strong>资本家（制造业特定要素）实际收入明确大增、地主（进口竞争部门特定要素）实际收入明确下降</strong>，而移动要素「劳工」的福祉变动取决于其消费篮子权重（\\(w/P_M\\) 降、\\(w/P_F\\) 升），解释了为何贸易保护游说常由产业特定利益主导！`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 5: Heckscher-Ohlin Model (Stolper-Samuelson & Rybczynski)
  window.INTL_SIMULATORS[5] = {
    title: "赫克歇尔-俄林模型：价格、要素报酬与资源扩张双重效应",
    subtitle: "模拟资本与劳动禀赋变化（雷布津斯基效应）及商品相对价格变化（斯托尔珀-萨缪尔森效应）",
    render(el) {
      let kEndow = 120, pcRel = 1.0;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim5-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim5-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s5-k", "资本禀赋 K (劳力固定 L=100; 粮食为资本密集)", 80, 180, 5, kEndow, "")}
            ${sliderHtml("s5-p", "布料相对价格 PC/PF (布料为劳动密集)", 0.7, 1.5, 0.05, pcRel, "")}
            <div class="sim-insight" id="sim5-ins"></div>
          </div>
        </div>
      `;
      function update() {
        kEndow = parseFloat(el.querySelector("#s5-k").value);
        pcRel = parseFloat(el.querySelector("#s5-p").value);
        el.querySelector("#s5-k-val").textContent = kEndow.toFixed(0);
        el.querySelector("#s5-p-val").textContent = pcRel.toFixed(2);

        // Cloth (labor-intensive): 2L + 1K = QC; Food (capital-intensive): 1L + 2K = QF
        // Solve 2 QC + QF = 100, QC + 2 QF = K => QC = (200 - K)/3, QF = (2K - 100)/3
        const qc = Math.max(0, (200 - kEndow) / 3);
        const qf = Math.max(0, (2 * kEndow - 100) / 3);

        // Stolper-Samuelson: pc = 2w + r, pf = 1w + 2r (with pf=1): w = (2 pc - 1)/3, r = (2 - pc)/3
        const realW = Math.max(0.05, (2 * pcRel - 1) / 3);
        const realR = Math.max(0.05, (2 - pcRel) / 3);

        const W = 560, H = 300, pad = { l: 48, r: 24, t: 24, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const maxBar = 95;
        const sy = (v) => pad.t + ph - (Math.min(maxBar, v) / maxBar) * ph;
        const bh = (v) => (Math.min(maxBar, v) / maxBar) * ph;

        el.querySelector("#sim5-svg").innerHTML = `
          ${svgGrid(W, H, pad, 4, 4)}
          <!-- Left: Rybczynski Outputs -->
          <rect x="85" y="${sy(qc)}" width="62" height="${bh(qc)}" fill="var(--p1)" rx="4" />
          <text x="116" y="${sy(qc) - 7}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--p1)">${qc.toFixed(1)}</text>
          <text x="116" y="${H - 14}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">布料 QC (L密集)</text>

          <rect x="170" y="${sy(qf)}" width="62" height="${bh(qf)}" fill="var(--p2)" rx="4" />
          <text x="201" y="${sy(qf) - 7}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--p2)">${qf.toFixed(1)}</text>
          <text x="201" y="${H - 14}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">粮食 QF (K密集)</text>

          <line x1="280" y1="${pad.t}" x2="280" y2="${H - pad.b}" stroke="var(--border-strong)" stroke-dasharray="4 3" />

          <!-- Right: Stolper-Samuelson Factor Prices (scaled x100) -->
          <rect x="330" y="${sy(realW * 100)}" width="62" height="${bh(realW * 100)}" fill="var(--warn)" rx="4" />
          <text x="361" y="${sy(realW * 100) - 7}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--warn)">${realW.toFixed(2)}</text>
          <text x="361" y="${H - 14}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">工资 w/PF</text>

          <rect x="415" y="${sy(realR * 100)}" width="62" height="${bh(realR * 100)}" fill="var(--p4)" rx="4" />
          <text x="446" y="${sy(realR * 100) - 7}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--p4)">${realR.toFixed(2)}</text>
          <text x="446" y="${H - 14}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">资本报酬 r/PF</text>
        `;

        el.querySelector("#sim5-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">布料产量 \\(Q_C\\)</span><span class="kpi-num">${qc.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">粮食产量 \\(Q_F\\)</span><span class="kpi-num">${qf.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">要素相对报酬 \\(w/r\\)</span><span class="kpi-num">${(realW / realR).toFixed(2)}</span></div>
        `;
        el.querySelector("#sim5-ins").innerHTML =
          `<strong>模型解读：</strong>(1) 雷布津斯基定理：当资本 \\(K\\) 增加至 \\(${kEndow}\\)，资本密集财粮食 \\(Q_F\\) 产量扩张，劳动密集财布料 \\(Q_C\\) 反而萎缩；(2) 斯托尔珀-萨缪尔森效应：若布料价格 \\(P_C/P_F\\) 升至 \\(${pcRel.toFixed(2)}\\)，布料密集使用的「劳动」实际报酬 \\(w/P_F\\) 放大上升至 \\(${realW.toFixed(2)}\\)，而资本所有者实际报酬下降至 \\(${realR.toFixed(2)}\\)。`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 6: Standard Trade Model (Terms of Trade & Biased Growth)
  window.INTL_SIMULATORS[6] = {
    title: "标准贸易模型：经济成长偏向与贸易条件（TOT）变动",
    subtitle: "切换出口偏向成长与进口偏向成长，观察世界相对供给曲线 RS 移动如何改善或恶化本国贸易条件",
    render(el) {
      let growthBias = 20, biasType = "export";
      el.innerHTML = `
        <div class="sim-presets">
          <button class="preset-btn active" data-bt="export">出口偏向成长 (RS 右移，本国 TOT 恶化)</button>
          <button class="preset-btn" data-bt="import">进口偏向成长 (RS 左移，本国 TOT 改善)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim6-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim6-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s6-gb", "成长冲击幅度", 0, 40, 2, growthBias, "%")}
            <div class="sim-insight" id="sim6-ins"></div>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-bt]").forEach((b) => {
        b.addEventListener("click", () => {
          biasType = b.getAttribute("data-bt");
          el.querySelectorAll("[data-bt]").forEach((x) => x.classList.toggle("active", x === b));
          update();
        });
      });

      function update() {
        growthBias = parseFloat(el.querySelector("#s6-gb").value);
        el.querySelector("#s6-gb-val").textContent = growthBias.toFixed(0) + "%";

        const shift = biasType === "export" ? growthBias * 0.012 : -growthBias * 0.012;
        // RS0: P = 0.4 + 0.8 * Q; RS1: P = 0.4 + 0.8 * (Q - shift); RD: P = 2.2 - 0.9 * Q
        const q0 = (2.2 - 0.4) / 1.7;
        const p0 = 0.4 + 0.8 * q0;
        const q1 = (2.2 - 0.4 + 0.8 * shift) / 1.7;
        const p1 = 2.2 - 0.9 * q1;
        const totPct = ((p1 - p0) / p0) * 100;

        const W = 560, H = 300, pad = { l: 50, r: 24, t: 24, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (q) => pad.l + (q / 2.2) * pw;
        const sy = (p) => pad.t + ph - (p / 2.4) * ph;

        el.querySelector("#sim6-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 5)}
          <line x1="${sx(0.1)}" y1="${sy(0.4 + 0.8 * 0.1)}" x2="${sx(2.0)}" y2="${sy(0.4 + 0.8 * 2.0)}" stroke="var(--ink-subtle)" stroke-width="2" stroke-dasharray="5 3" />
          <text x="${sx(1.9)}" y="${sy(0.4 + 0.8 * 1.9) - 8}" font-size="11" fill="var(--ink-muted)">RS1</text>
          <line x1="${sx(Math.max(0.05, 0.1 + shift))}" y1="${sy(0.4 + 0.8 * 0.1)}" x2="${sx(Math.min(2.15, 2.0 + shift))}" y2="${sy(0.4 + 0.8 * 2.0)}" stroke="var(--p1)" stroke-width="3" />
          <text x="${sx(Math.min(2.05, 1.9 + shift))}" y="${sy(0.4 + 0.8 * 1.9) + 14}" font-size="11.5" font-weight="800" fill="var(--p1)">RS2</text>
          <line x1="${sx(0.2)}" y1="${sy(2.2 - 0.9 * 0.2)}" x2="${sx(2.1)}" y2="${sy(2.2 - 0.9 * 2.1)}" stroke="var(--bad)" stroke-width="2.6" />
          <text x="${sx(1.95)}" y="${sy(2.2 - 0.9 * 1.95) - 8}" font-size="11.5" font-weight="800" fill="var(--bad)">RD</text>
          <circle cx="${sx(q0)}" cy="${sy(p0)}" r="5" fill="var(--ink-subtle)" />
          <circle cx="${sx(q1)}" cy="${sy(p1)}" r="6" fill="var(--good)" />
          <text x="${sx(q1) + 8}" y="${sy(p1) - 8}" font-size="11" font-weight="800" fill="var(--ink)">新 TOT = ${p1.toFixed(2)}</text>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">世界出口财相对数量 (QC+QC*)/(QF+QF*)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">本国贸易条件 PC/PF</text>
        `;

        el.querySelector("#sim6-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">原贸易条件 \\(P_C/P_F\\)</span><span class="kpi-num">${p0.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">新贸易条件 \\((P_C/P_F)'\\)</span><span class="kpi-num">${p1.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">TOT 变动方向</span><span class="kpi-num" style="color:${totPct >= 0 ? "var(--good)" : "var(--bad)"}">${totPct >= 0 ? "+" : ""}${totPct.toFixed(1)}%</span></div>
        `;
        el.querySelector("#sim6-ins").innerHTML =
          biasType === "export"
            ? `<strong>模型解读：</strong>本国发生出口偏向成长使世界出口品供给 \\(RS\\) 右移，压低自身出口相对价格 \\(P_C/P_F\\)（本国贸易条件恶化 <strong>${totPct.toFixed(1)}%</strong>），并将部分成长果实外溢给贸易伙伴；极端情况下若 TOT 恶化过剧，可能出现「悲惨增长（Immiserizing Growth）」。`
            : `<strong>模型解读：</strong>本国进口偏向成长（或外国出口偏向成长）使 \\(RS\\) 左移，推升本国出口相对价格（TOT 改善 <strong>+${totPct.toFixed(1)}%</strong>），兼享国内产能扩张与贸易条件红利。`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 7: External Economies of Scale & Lock-in
  window.INTL_SIMULATORS[7] = {
    title: "外部规模经济：产业规模扩大、成本下降与历史路径锁定",
    subtitle: "比较低成本后进国与享有先发规模优势的既有中心，为何有时会出现「历史锁定」或贸易后两国皆受惠",
    render(el) {
      let worldDemand = 60, lateAdv = 15;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim7-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim7-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s7-wd", "世界产业需求规模", 30, 95, 5, worldDemand, "")}
            ${sliderHtml("s7-la", "后进国固定要素成本优势 (%)", 0, 30, 3, lateAdv, "%")}
            <div class="sim-insight" id="sim7-ins"></div>
          </div>
        </div>
      `;
      function update() {
        worldDemand = parseFloat(el.querySelector("#s7-wd").value);
        lateAdv = parseFloat(el.querySelector("#s7-la").value);
        el.querySelector("#s7-wd-val").textContent = worldDemand.toFixed(0);
        el.querySelector("#s7-la-val").textContent = lateAdv.toFixed(0) + "%";

        // AC_incumbent(Q) = 85 - 0.55 Q; AC_late(Q) = (85 - lateAdv) - 0.55 Q
        // Lock-in test: incumbent current price at worldDemand vs latecomer initial unit cost at Q=0 (C0 = 85 - lateAdv)
        const acIncAtQ = Math.max(25, 85 - 0.55 * worldDemand);
        const acLate0 = 85 - lateAdv;
        const acLateAtQ = Math.max(20, acLate0 - 0.55 * worldDemand);
        const lockedIn = acIncAtQ < acLate0;

        const W = 560, H = 300, pad = { l: 50, r: 24, t: 24, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (q) => pad.l + (q / 100) * pw;
        const sy = (c) => pad.t + ph - ((c - 15) / 80) * ph;

        el.querySelector("#sim7-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 4)}
          <line x1="${sx(0)}" y1="${sy(85)}" x2="${sx(100)}" y2="${sy(30)}" stroke="var(--p1)" stroke-width="2.6" />
          <text x="${sx(18)}" y="${sy(75) - 10}" font-size="11" font-weight="700" fill="var(--p1)">既有中心 AC1</text>
          <line x1="${sx(0)}" y1="${sy(acLate0)}" x2="${sx(100)}" y2="${sy(Math.max(20, acLate0 - 55))}" stroke="var(--p2)" stroke-width="2.6" />
          <text x="${sx(48)}" y="${sy(Math.max(22, acLate0 - 26)) + 16}" font-size="11" font-weight="700" fill="var(--p2)">后进潜力国 AC2</text>
          <line x1="${pad.l}" y1="${sy(acIncAtQ)}" x2="${sx(worldDemand)}" y2="${sy(acIncAtQ)}" stroke="var(--warn)" stroke-dasharray="4 3" stroke-width="1.8" />
          <circle cx="${sx(worldDemand)}" cy="${sy(acIncAtQ)}" r="6" fill="var(--p1)" />
          <circle cx="${sx(0)}" cy="${sy(acLate0)}" r="5.5" fill="var(--p2)" />
          <text x="${sx(worldDemand) + 6}" y="${sy(acIncAtQ) - 8}" font-size="10.5" font-weight="800" fill="var(--p1)">现价 P1 = ${acIncAtQ.toFixed(1)}</text>
          <text x="${sx(2)}" y="${sy(acLate0) + 14}" font-size="10.5" font-weight="800" fill="var(--p2)">起点 C0 = ${acLate0.toFixed(1)}</text>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">产业总产量 Q (外部规模经济)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">平均成本 AC / 价格 P</text>
        `;

        el.querySelector("#sim7-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">既有中心现行成本 \\(P_1\\)</span><span class="kpi-num">${acIncAtQ.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">后进国初始成本 \\(C_0\\)</span><span class="kpi-num">${acLate0.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">后进国满载潜在成本</span><span class="kpi-num">${acLateAtQ.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">市场竞争结果</span><span class="kpi-num" style="color:${lockedIn ? "var(--warn)" : "var(--good)"}">${lockedIn ? "历史路径锁定" : "后进国成功接棒"}</span></div>
        `;
        el.querySelector("#sim7-ins").innerHTML =
          lockedIn
            ? `<strong>模型解读：</strong>虽然后进国在相同产量下拥有更低的潜在成本（\\(${acLateAtQ.toFixed(1)} < ${acIncAtQ.toFixed(1)}\\)），但由于既有中心凭借先发产业聚落优势已将现价压低至 \\(${acIncAtQ.toFixed(1)}\\)，低于后进国最初产量为零时的入门成本 \\(${acLate0.toFixed(1)}\\)，导致自由贸易下出现「历史锁定」——甚至可能使整体贸易福利低于各自闭关自守的理论特例。`
            : `<strong>模型解读：</strong>当后进国要素成本优势够大（或既有中心市场规模较小）使得入门成本 \\(${acLate0.toFixed(1)} \\le ${acIncAtQ.toFixed(1)}\\)，新聚落就能成功取代旧中心并进一步压低世界价格！`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 8: Monopolistic Competition CC-PP Market Integration
  window.INTL_SIMULATORS[8] = {
    title: "垄断竞争贸易模型：CC–PP 均衡与市场整合效应",
    subtitle: "扩大整合市场总销售量 S，观察产业内企业数目 n 如何上升、产品价格 P 如何下降，消费者双重获利",
    render(el) {
      let S = 900, F = 100;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim8-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim8-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s8-S", "整合后市场规模 S (贸易开放扩张)", 400, 2400, 100, S, "")}
            ${sliderHtml("s8-F", "单一企业固定成本 F", 50, 200, 10, F, "")}
            <div class="sim-insight" id="sim8-ins"></div>
          </div>
        </div>
      `;
      function update() {
        S = parseFloat(el.querySelector("#s8-S").value);
        F = parseFloat(el.querySelector("#s8-F").value);
        el.querySelector("#s8-S-val").textContent = S.toFixed(0);
        el.querySelector("#s8-F-val").textContent = F.toFixed(0);

        // Model: CC: AC = c + n * F / S; PP: P = c + 1 / (b * n)
        const c = 20, b = 0.025;
        // Equilibrium: n* F / S = 1 / (b n) => n* = sqrt(S / (b F))
        const nEq = Math.sqrt(S / (b * F));
        const pEq = c + 1 / (b * nEq);

        const W = 560, H = 300, pad = { l: 50, r: 24, t: 24, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const maxN = 35, maxP = 45;
        const sx = (n) => pad.l + (n / maxN) * pw;
        const sy = (p) => pad.t + ph - ((p - 15) / (maxP - 15)) * ph;

        const ccPts = [], ppPts = [];
        for (let n = 2; n <= 34; n += 1) {
          const ac = c + (n * F) / S;
          const p = c + 1 / (b * n);
          if (ac <= maxP) ccPts.push(`${sx(n).toFixed(1)},${sy(ac).toFixed(1)}`);
          if (p <= maxP) ppPts.push(`${sx(n).toFixed(1)},${sy(p).toFixed(1)}`);
        }

        el.querySelector("#sim8-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 4)}
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.8" points="${ccPts.join(" ")}" />
          <text x="${sx(22)}" y="${sy(Math.min(maxP - 2, c + (22 * F) / S)) - 8}" font-size="11.5" font-weight="800" fill="var(--p1)">CC (AC = c + nF/S)</text>
          <polyline fill="none" stroke="var(--p2)" stroke-width="2.8" points="${ppPts.join(" ")}" />
          <text x="${sx(22)}" y="${sy(c + 1 / (b * 22)) + 15}" font-size="11.5" font-weight="800" fill="var(--p2)">PP (P = c + 1/(bn))</text>
          <circle cx="${sx(nEq)}" cy="${sy(pEq)}" r="6" fill="var(--good)" />
          <text x="${sx(nEq) + 8}" y="${sy(pEq) - 8}" font-size="11" font-weight="800" fill="var(--ink)">n* = ${nEq.toFixed(1)}, P* = ${pEq.toFixed(1)}</text>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">企业／差异化产品数目 n</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">价格 P 与平均成本 AC</text>
        `;

        el.querySelector("#sim8-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">均衡产品多样性 \\(n^*\\)</span><span class="kpi-num">${nEq.toFixed(1)} 家</span></div>
          <div class="kpi-card"><span class="kpi-label">均衡产品价格 \\(P^*\\)</span><span class="kpi-num">${pEq.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">价格加成 \\(P^* - c\\)</span><span class="kpi-num">${(pEq - c).toFixed(2)}</span></div>
        `;
        el.querySelector("#sim8-ins").innerHTML =
          `<strong>模型解读：</strong>当两国通过贸易整合成规模 \\(S = ${S}\\) 的单一市场，\\(CC\\) 曲线顺时针下移，均衡产品种类增至 \\(n^* = ${nEq.toFixed(1)}\\) 种，同时更激烈的竞争压低加成使价格降至 \\(P^* = ${pEq.toFixed(2)}\\)！此外，在梅利茨异质企业模型中，贸易更将淘汰低生产力企业、让高生产力企业扩张出口。`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };
})();
