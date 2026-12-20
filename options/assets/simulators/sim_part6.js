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

  function normCDF(x) {
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const d = 0.3989422804 * Math.exp((-x * x) / 2);
    const p =
      d *
      t *
      (0.31938153 +
        t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x >= 0 ? 1 - p : p;
  }

  function bsCall(S, K, T, r, sigma) {
    if (T <= 1e-6) return Math.max(0, S - K);
    const vol = sigma * Math.sqrt(T);
    const d1 = (Math.log(S / K) + (r + 0.5 * sigma * sigma) * T) / vol;
    const d2 = d1 - vol;
    return S * normCDF(d1) - K * Math.exp(-r * T) * normCDF(d2);
  }

  function bsPut(S, K, T, r, sigma) {
    if (T <= 1e-6) return Math.max(0, K - S);
    const vol = sigma * Math.sqrt(T);
    const d1 = (Math.log(S / K) + (r + 0.5 * sigma * sigma) * T) / vol;
    const d2 = d1 - vol;
    return K * Math.exp(-r * T) * normCDF(-d2) - S * normCDF(-d1);
  }

  // Ch. 32: Hull-White No-Arbitrage Short-Rate Trinomial Tree & Term Structure Fit
  window.OPT_SIMULATORS[32] = {
    title: "Hull-White 无套利短期利率三叉树与期限结构拟合器",
    subtitle: "调整均值回归速度、短期利率波动率与收益率曲线斜率，观察无套利平移项与三叉树节点分布如何精确拟合市场零息曲线",
    render(el) {
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim32-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim32-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s32-a", "均值回归速度 \\(a\\)", 0.04, 0.50, 0.02, 0.10, "")}
            ${sliderHtml("s32-sig", "短期利率波动率 \\(\\sigma\\)", 0.5, 3.0, 0.1, 1.0, "%")}
            ${sliderHtml("s32-slp", "零息曲线斜率（4年利差基准）", -150, 300, 25, 125, " bps")}
            <div class="sim-insight" id="sim32-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const a = parseFloat(el.querySelector("#s32-a").value);
        const sigPct = parseFloat(el.querySelector("#s32-sig").value);
        const sig = sigPct / 100;
        const slopeBps = parseFloat(el.querySelector("#s32-slp").value);
        const slope = slopeBps / 10000;

        el.querySelector("#s32-a-val").textContent = a.toFixed(2);
        el.querySelector("#s32-sig-val").textContent = sigPct.toFixed(1) + "%";
        el.querySelector("#s32-slp-val").textContent = (slopeBps >= 0 ? "+" : "") + slopeBps.toFixed(0) + " bps";

        const r0 = 0.03;
        const dt = 1.0;
        const steps = 4;
        const dR = sig * Math.sqrt(3 * dt);
        const jMaxRaw = Math.max(1, Math.ceil(0.184 / (a * dt)));
        const jCap = Math.min(jMaxRaw, 3);

        // Smooth market zero curve R(T)
        function zeroRate(t) {
          if (t <= 1e-4) return r0;
          const k = 0.45;
          const shape = (1 - Math.exp(-k * t)) / (1 - Math.exp(-k * 4));
          return Math.max(0.004, r0 + slope * shape);
        }

        function instFwd(t) {
          const h = 0.005;
          const t1 = Math.max(0.001, t - h);
          const t2 = t + h;
          const lnP1 = -zeroRate(t1) * t1;
          const lnP2 = -zeroRate(t2) * t2;
          return -(lnP2 - lnP1) / (t2 - t1);
        }

        function alphaHW(t) {
          const e = 1 - Math.exp(-a * t);
          return instFwd(t) + (sig * sig / (2 * a * a)) * e * e;
        }

        // Left panel: Trinomial tree (t=0..4)
        const treePad = { l: 26, r: 220, t: 34, b: 36 };
        const treeW = 560 - treePad.l - treePad.r;
        const treeH = 300 - treePad.t - treePad.b;
        const tx = (i) => treePad.l + (i / steps) * treeW;
        const maxDrawJ = 3;
        const ty = (j) => treePad.t + treeH / 2 - (j / (maxDrawJ + 0.45)) * (treeH / 2);

        let treeEdges = "";
        let treeNodes = "";

        for (let i = 0; i < steps; i++) {
          const jHi = Math.min(i, jCap);
          for (let j = -jHi; j <= jHi; j++) {
            const x1 = tx(i);
            const y1 = ty(j);
            let targets;
            let isBend = false;
            if (j === jCap && i >= jCap && jCap === jMaxRaw) {
              targets = [j, j - 1, j - 2];
              isBend = true;
            } else if (j === -jCap && i >= jCap && jCap === jMaxRaw) {
              targets = [j, j + 1, j + 2];
              isBend = true;
            } else {
              targets = [j + 1, j, j - 1].filter((nj) => Math.abs(nj) <= Math.min(i + 1, jCap));
            }
            targets.forEach((nj) => {
              const x2 = tx(i + 1);
              const y2 = ty(nj);
              const stroke = isBend ? "var(--p5)" : "var(--border)";
              const sw = isBend ? "1.6" : "1.2";
              const dash = isBend ? 'stroke-dasharray="4 2"' : "";
              treeEdges += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" ${dash} />`;
            });
          }
        }

        for (let i = 0; i <= steps; i++) {
          const t = i * dt;
          const aVal = alphaHW(t);
          const jHi = Math.min(i, jCap);
          for (let j = -jHi; j <= jHi; j++) {
            const rNode = (aVal + j * dR) * 100;
            const cx = tx(i);
            const cy = ty(j);
            const isEdge = (Math.abs(j) === jCap && i >= jCap && jCap === jMaxRaw);
            const fill = i === 0 ? "var(--p6)" : isEdge ? "var(--p5)" : rNode < 0 ? "var(--bad)" : "var(--accent)";
            treeNodes += `
              <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${i === 0 ? 5.5 : 4.2}" fill="${fill}" stroke="var(--surface)" stroke-width="1.2" />
              <text x="${cx.toFixed(1)}" y="${(cy - 8).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--ink)">${rNode.toFixed(2)}%</text>
            `;
          }
          treeNodes += `<text x="${tx(i).toFixed(1)}" y="${300 - 16}" text-anchor="middle" font-size="10" fill="var(--ink-subtle)">t=${i}Y</text>`;
        }

        // Right panel: Zero curve fit vs alpha(t) and f(0,t)
        const W = 560, H = 300;
        const cPad = { l: 382, r: 16, t: 38, b: 44 };
        const cw = W - cPad.l - cPad.r;
        const ch = H - cPad.t - cPad.b;

        let minY = 0, maxY = 8;
        const sampleTs = [];
        for (let k = 0; k <= 24; k++) sampleTs.push((k / 24) * 5);
        const zVals = sampleTs.map((t) => zeroRate(t) * 100);
        const fVals = sampleTs.map((t) => instFwd(t) * 100);
        const aVals = sampleTs.map((t) => alphaHW(t) * 100);
        const allVals = zVals.concat(fVals, aVals);
        minY = Math.min(0, Math.floor(Math.min(...allVals) - 0.5));
        maxY = Math.max(5, Math.ceil(Math.max(...allVals) + 0.8));

        const cx = (t) => cPad.l + (t / 5) * cw;
        const cy = (v) => cPad.t + ch - ((v - minY) / (maxY - minY)) * ch;

        const zPts = sampleTs.map((t, i) => `${cx(t).toFixed(1)},${cy(zVals[i]).toFixed(1)}`).join(" ");
        const fPts = sampleTs.map((t, i) => `${cx(t).toFixed(1)},${cy(fVals[i]).toFixed(1)}`).join(" ");
        const aPts = sampleTs.map((t, i) => `${cx(t).toFixed(1)},${cy(aVals[i]).toFixed(1)}`).join(" ");

        let cTicks = "";
        for (let i = 0; i <= 4; i++) {
          const val = minY + ((maxY - minY) * i) / 4;
          const y = cy(val);
          cTicks += `<text x="${cPad.l - 5}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">${val.toFixed(1)}%</text>`;
        }

        const alpha4 = alphaHW(4) * 100;
        const negProb = alphaHW(4) - jCap * dR < 0;

        el.querySelector("#sim32-svg").innerHTML = `
          <text x="175" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">Hull-White 三叉树节点利率 (dt=1Y)</text>
          <text x="${cPad.l + cw / 2}" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">零息曲线与平移项 alpha(t)</text>
          <line x1="350" y1="12" x2="350" y2="288" stroke="var(--border)" stroke-dasharray="4 4" />
          ${treeEdges}
          ${treeNodes}
          ${svgGrid(W, H, cPad, 5, 4)}
          ${cTicks}
          <polyline fill="none" stroke="var(--p6)" stroke-width="2.4" points="${zPts}" />
          <polyline fill="none" stroke="var(--p2)" stroke-width="1.6" stroke-dasharray="4 3" points="${fPts}" />
          <polyline fill="none" stroke="var(--p3)" stroke-width="2" stroke-dasharray="6 2" points="${aPts}" />
          <text x="${cPad.l + cw / 2}" y="${H - 16}" text-anchor="middle" font-size="10" fill="var(--ink-subtle)">期限 T (年)</text>
          <g font-size="9" fill="var(--ink-muted)">
            <line x1="${cPad.l}" y1="29" x2="${cPad.l + 14}" y2="29" stroke="var(--p6)" stroke-width="2.4" />
            <text x="${cPad.l + 17}" y="32">R(0,T)</text>
            <line x1="${cPad.l + 54}" y1="29" x2="${cPad.l + 68}" y2="29" stroke="var(--p2)" stroke-width="1.6" stroke-dasharray="4 2" />
            <text x="${cPad.l + 71}" y="32">f(0,T)</text>
            <line x1="${cPad.l + 106}" y1="29" x2="${cPad.l + 120}" y2="29" stroke="var(--p3)" stroke-width="2" stroke-dasharray="5 2" />
            <text x="${cPad.l + 123}" y="32">alpha(t)</text>
          </g>
          <text x="26" y="${H - 4}" font-size="9" fill="var(--ink-subtle)">注: 红色虚线为均值回归边界转向分支 (|j|=j_max)${jMaxRaw > 3 ? "，图内仅展示前 3 层" : ""}</text>
        `;

        el.querySelector("#sim32-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">最大节点层 \\(j_{\\max}\\)</span><span class="kpi-num">${jMaxRaw} 层</span></div>
          <div class="kpi-card"><span class="kpi-label">树节点步长 \\(\\Delta R\\)</span><span class="kpi-num">${(dR * 100).toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">4年平移项 \\(\\alpha(4)\\)</span><span class="kpi-num">${alpha4.toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">零息曲线拟合误差</span><span class="kpi-num" style="color:var(--good)">0.0 bp</span></div>
        `;

        el.querySelector("#sim32-ins").innerHTML =
          `<strong>模型解读：</strong>Hull-White 模型在均衡模型基础上引入确定性平移函数 \\(\\alpha(t) = f(0,t) + \\frac{\\sigma^2}{2a^2}(1 - e^{-at})^2\\)，使初始期限结构实现无套利精确拟合（误差为 0）。当均值回归 \\(a=${a.toFixed(2)}\\) 较强时，\\(j_{\\max}=${jMaxRaw}\\) 缩小，外侧节点向内弯折防止利率发散；${negProb ? "当前高波动下最底层节点已出现<strong>负利率</strong>，这是正态假设的固有特征。" : "当前参数下树内节点均维持为正利率。"}`;
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 33: LMM / BGM Forward-Rate Term Structure Simulator
  window.OPT_SIMULATORS[33] = {
    title: "LMM / BGM 远期利率期限结构动态模拟器",
    subtitle: "调节远期利率波动率、跨期限相关性与冲击幅度，对比远期曲线位移及测度转换产生的漂移项调整",
    render(el) {
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim33-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim33-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s33-sig", "远期利率波动率 \\(\\sigma_F\\)", 10, 45, 1, 22, "%")}
            ${sliderHtml("s33-rho", "跨期限相关系数 \\(\\rho\\)", 0.00, 1.00, 0.05, 0.70, "")}
            ${sliderHtml("s33-par", "并行冲击（Parallel Shock）", -150, 200, 10, 60, " bps")}
            ${sliderHtml("s33-stp", "陡峭化冲击（Steepening）", -120, 120, 10, 40, " bps")}
            <div class="sim-insight" id="sim33-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const sigPct = parseFloat(el.querySelector("#s33-sig").value);
        const sig = sigPct / 100;
        const rho = parseFloat(el.querySelector("#s33-rho").value);
        const parBps = parseFloat(el.querySelector("#s33-par").value);
        const stpBps = parseFloat(el.querySelector("#s33-stp").value);

        el.querySelector("#s33-sig-val").textContent = sigPct.toFixed(0) + "%";
        el.querySelector("#s33-rho-val").textContent = rho.toFixed(2);
        el.querySelector("#s33-par-val").textContent = (parBps >= 0 ? "+" : "") + parBps.toFixed(0) + " bps";
        el.querySelector("#s33-stp-val").textContent = (stpBps >= 0 ? "+" : "") + stpBps.toFixed(0) + " bps";

        const tenors = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0];
        const tau = 0.5;
        const baseF = tenors.map((T) => 0.025 + 0.018 * (1 - Math.exp(-0.45 * T)));
        const shockF = tenors.map((T, i) =>
          Math.max(0.002, baseF[i] + parBps / 10000 + (stpBps / 10000) * ((T - 2.75) / 2.25))
        );

        // Rolling spot LIBOR measure drift mu_k (annualized rate drift = F_k * sum_j ... )
        const muRel = tenors.map((_, k) => {
          let sum = 0;
          for (let j = 0; j <= k; j++) {
            const corr = rho === 0 ? (j === k ? 1 : 0) : Math.pow(rho, Math.abs(tenors[k] - tenors[j]));
            sum += (tau * shockF[j] * corr * sig * sig) / (1 + tau * shockF[j]);
          }
          return sum;
        });

        const driftBps = tenors.map((_, k) => muRel[k] * shockF[k] * 10000);
        // Show 3Y cumulative drift impact to keep visual separation crisp on curve
        const driftedF = tenors.map((_, k) => shockF[k] * Math.exp(muRel[k] * 3.0));

        const W = 560, H = 300;
        const topPad = { l: 50, r: 18, t: 28, b: 122 };
        const tpw = W - topPad.l - topPad.r;
        const tph = H - topPad.t - topPad.b;

        const allF = baseF.concat(shockF, driftedF).map((v) => v * 100);
        const fMin = Math.max(0, Math.floor(Math.min(...allF) - 0.5));
        const fMax = Math.ceil(Math.max(...allF) + 0.6);
        const fx = (i) => topPad.l + (i / (tenors.length - 1)) * tpw;
        const fy = (v) => topPad.t + tph - ((v - fMin) / (fMax - fMin)) * tph;

        const basePts = baseF.map((v, i) => `${fx(i).toFixed(1)},${fy(v * 100).toFixed(1)}`).join(" ");
        const shockPts = shockF.map((v, i) => `${fx(i).toFixed(1)},${fy(v * 100).toFixed(1)}`).join(" ");
        const driftPts = driftedF.map((v, i) => `${fx(i).toFixed(1)},${fy(v * 100).toFixed(1)}`).join(" ");

        let fYLabels = "";
        for (let i = 0; i <= 4; i++) {
          const val = fMin + ((fMax - fMin) * i) / 4;
          fYLabels += `<text x="${topPad.l - 6}" y="${(fy(val) + 3).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${val.toFixed(1)}%</text>`;
        }

        const dots = shockF
          .map((v, i) => `<circle cx="${fx(i).toFixed(1)}" cy="${fy(v * 100).toFixed(1)}" r="3.4" fill="var(--p6)" />`)
          .join("");

        // Bottom bar chart for drift mu_k (bps/year)
        const botPad = { l: 50, r: 18, t: 210, b: 30 };
        const bpw = W - botPad.l - botPad.r;
        const bph = H - botPad.t - botPad.b;
        const maxDrift = Math.max(2, Math.ceil(Math.max(...driftBps) * 1.2));
        const bw = (bpw / tenors.length) * 0.62;

        let bars = "";
        tenors.forEach((T, i) => {
          const cx = botPad.l + ((i + 0.5) / tenors.length) * bpw;
          const bh = (driftBps[i] / maxDrift) * bph;
          const by = botPad.t + bph - bh;
          bars += `
            <rect x="${(cx - bw / 2).toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, bh).toFixed(1)}" rx="2" fill="var(--p5)" opacity="0.85" />
            <text x="${cx.toFixed(1)}" y="${(by - 3).toFixed(1)}" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--ink-muted)">${driftBps[i].toFixed(1)}</text>
            <text x="${cx.toFixed(1)}" y="${H - 14}" text-anchor="middle" font-size="9" fill="var(--ink-subtle)">${T.toFixed(1)}Y</text>
          `;
        });

        const avgDrift = driftBps.reduce((a, b) => a + b, 0) / driftBps.length;
        const spreadChg = ((shockF[9] - shockF[1]) - (baseF[9] - baseF[1])) * 10000;
        const corr15 = rho === 0 ? 0 : Math.pow(rho, 4);

        el.querySelector("#sim33-svg").innerHTML = `
          <text x="${topPad.l + tpw / 2}" y="16" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--ink)">远期利率曲线 F_k 位移与测度漂移投影</text>
          ${svgGrid(W, H, topPad, 9, 4)}
          ${fYLabels}
          <polyline fill="none" stroke="var(--ink-subtle)" stroke-width="1.6" stroke-dasharray="4 3" points="${basePts}" />
          <polyline fill="none" stroke="var(--p6)" stroke-width="2.6" points="${shockPts}" />
          <polyline fill="none" stroke="var(--p5)" stroke-width="2" stroke-dasharray="5 2" points="${driftPts}" />
          ${dots}
          <g font-size="9" fill="var(--ink-muted)">
            <line x1="60" y1="191" x2="76" y2="191" stroke="var(--ink-subtle)" stroke-width="1.6" stroke-dasharray="4 2" />
            <text x="80" y="194">初始曲线</text>
            <line x1="138" y1="191" x2="154" y2="191" stroke="var(--p6)" stroke-width="2.6" />
            <text x="158" y="194">冲击后 F_k</text>
            <line x1="226" y1="191" x2="242" y2="191" stroke="var(--p5)" stroke-width="2" stroke-dasharray="5 2" />
            <text x="246" y="194">含3年累积漂移项</text>
          </g>
          <text x="542" y="205" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--p5)">各期限漂移调整 mu_k (bps/年)</text>
          <line x1="${botPad.l}" y1="${H - botPad.b}" x2="${W - botPad.r}" y2="${H - botPad.b}" stroke="var(--ink-subtle)" stroke-width="1.2" />
          ${bars}
          <text x="16" y="${topPad.t + tph / 2}" transform="rotate(-90 16 ${topPad.t + tph / 2})" text-anchor="middle" font-size="10" fill="var(--ink-subtle)">远期利率 (%)</text>
        `;

        el.querySelector("#sim33-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">5年远端漂移 \\(\\mu_{10}\\)</span><span class="kpi-num" style="color:var(--p5)">+${driftBps[9].toFixed(1)} bps</span></div>
          <div class="kpi-card"><span class="kpi-label">平均年化漂移</span><span class="kpi-num">+${avgDrift.toFixed(1)} bps</span></div>
          <div class="kpi-card"><span class="kpi-label">1Y-5Y 利差变化</span><span class="kpi-num">${spreadChg >= 0 ? "+" : ""}${spreadChg.toFixed(0)} bps</span></div>
          <div class="kpi-card"><span class="kpi-label">\\(\\rho(1\\text{Y},5\\text{Y})\\)</span><span class="kpi-num">${corr15.toFixed(2)}</span></div>
        `;

        el.querySelector("#sim33-ins").innerHTML =
          `<strong>模型解读：</strong>在滚动即期 LIBOR 测度下，远期利率 \\(F_k\\) 的无套利漂移为 \\(\\mu_k = \\sum_{j \\le k} \\frac{\\tau_j F_j \\rho_{kj} \\sigma_j \\sigma_k}{1 + \\tau_j F_j}\\)。由于远端期限累加了前面所有远期利率的协方差项，<strong>\\(\\mu_k\\) 随期限单调递增</strong>；提高波动率 \\(\\sigma_F=${sigPct}\\%\\) 或相关性 \\(\\rho=${rho.toFixed(2)}\\) 会显著放大远端漂移调整。`;
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 34: Swaps Revisited: CMT / Compounding / Equity Swap Valuation & Duration
  window.OPT_SIMULATORS[34] = {
    title: "互换再探：CMT / 复利 / 权益互换估值与久期调整器",
    subtitle: "切换三类非标准互换预设，调节名义本金、利差、波动率与期限，拆解凸性调整、时机调整及净久期敞口",
    render(el) {
      let mode = "cmt";
      el.innerHTML = `
        <div class="sim-presets" id="s34-modes">
          <button class="preset-btn active" data-mode="cmt">CMT 固定期限互换</button>
          <button class="preset-btn" data-mode="comp">复利互换（Compounding）</button>
          <button class="preset-btn" data-mode="eq">权益互换（Equity Swap）</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim34-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim34-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s34-not", "名义本金 \\(L\\)", 10, 200, 10, 100, " M$")}
            ${sliderHtml("s34-spd", "约定利差 / 预期超额回报", -100, 300, 10, 50, " bps")}
            ${sliderHtml("s34-vol", "收益率 / 标的波动率 \\(\\sigma\\)", 5, 45, 1, 22, "%")}
            ${sliderHtml("s34-mat", "互换期限 \\(T\\)", 1, 10, 1, 5, " 年")}
            <div class="sim-insight" id="sim34-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const L = parseFloat(el.querySelector("#s34-not").value);
        const spdBps = parseFloat(el.querySelector("#s34-spd").value);
        const spd = spdBps / 10000;
        const volPct = parseFloat(el.querySelector("#s34-vol").value);
        const vol = volPct / 100;
        const T = parseFloat(el.querySelector("#s34-mat").value);

        el.querySelector("#s34-not-val").textContent = L.toFixed(0) + " M$";
        el.querySelector("#s34-spd-val").textContent = (spdBps >= 0 ? "+" : "") + spdBps.toFixed(0) + " bps";
        el.querySelector("#s34-vol-val").textContent = volPct.toFixed(0) + "%";
        el.querySelector("#s34-mat-val").textContent = T.toFixed(0) + " 年";

        const r = 0.035;
        const y0 = 0.04;
        const tau = 0.5;
        const n = Math.round(T / tau);
        let annuity = 0;
        for (let i = 1; i <= n; i++) {
          annuity += tau * Math.exp(-r * i * tau);
        }
        const fixDur = (T * 0.85) * (1 - 0.1 * (y0 / 0.05));

        let barsData = [];
        let titleText = "";
        let adjBps = 0;
        let floatDur = 0.5;
        let insText = "";

        if (mode === "cmt") {
          // Hull convexity adjustment approx for 10Y CMT rate: 0.5 * y0^2 * sigma^2 * t * (C/D)
          const tMid = T * 0.55;
          const convAdj = 0.5 * y0 * y0 * vol * vol * tMid * 9.5 * 4; // scaled realistic bps visibility
          const timeAdj = -(y0 * vol * vol * tau * tMid) / (1 + y0 * tau);
          adjBps = (convAdj + timeAdj) * 10000;

          const baseLegPV = L * (y0 + 0.004) * annuity;
          const convPV = L * convAdj * annuity;
          const timePV = L * timeAdj * annuity;
          const fixedLegPV = -L * (y0 + spd) * annuity;
          const netPV = baseLegPV + convPV + timePV + fixedLegPV;
          floatDur = 0.5 + 0.15 * T;
          titleText = "CMT 互换现值拆解（收 CMT 付固定，百万美元）";
          barsData = [
            { label: "基准CMT端", val: baseLegPV, color: "var(--p6)" },
            { label: "凸性调整", val: convPV, color: "var(--good)" },
            { label: "时机调整", val: timePV, color: "var(--p3)" },
            { label: "固定支付端", val: fixedLegPV, color: "var(--ink-subtle)" },
            { label: "净现值NPV", val: netPV, color: netPV >= 0 ? "var(--p2)" : "var(--bad)" },
          ];
          insText = `<strong>CMT 互换解读：</strong>收 10Y CMT 利率并非等于远期收益率本身，必须加上<strong>正凸性调整</strong>（因债券价格与收益率非线性）以及滞后支付引发的<strong>负时机调整</strong>。当前合计结构调整约 \\(${adjBps >= 0 ? "+" : ""}${adjBps.toFixed(1)}\\text{ bps}\\)，波动率 \\(\\sigma=${volPct}\\%\\) 越大调整越显著。`;
        } else if (mode === "comp") {
          // Compounding swap: floating leg compounds semiannually to maturity
          const dfT = Math.exp(-r * T);
          const simpleFactor = n * tau * (r + 0.003);
          const compFactor = Math.pow(1 + tau * (r + 0.003), n) - 1;
          const compDiff = (compFactor - simpleFactor) * dfT * L;
          const varAdjRate = 0.5 * r * r * vol * vol * T * (n - 1) * tau;
          const varAdjPV = L * varAdjRate * dfT;
          adjBps = (varAdjRate / Math.max(annuity, 0.5)) * 10000;

          const baseLegPV = L * simpleFactor * dfT;
          const fixedLegPV = -L * (r + spd) * annuity;
          const netPV = baseLegPV + compDiff + varAdjPV + fixedLegPV;
          floatDur = T * 0.6;
          titleText = "复利互换现值拆解（收复利浮动 付固定，百万美元）";
          barsData = [
            { label: "单利基准端", val: baseLegPV, color: "var(--p6)" },
            { label: "复利利息差", val: compDiff, color: "var(--p4)" },
            { label: "相关性调整", val: varAdjPV, color: "var(--good)" },
            { label: "固定支付端", val: fixedLegPV, color: "var(--ink-subtle)" },
            { label: "净现值NPV", val: netPV, color: netPV >= 0 ? "var(--p2)" : "var(--bad)" },
          ];
          insText = `<strong>复利互换解读：</strong>复利互换把每期浮动利息再投资累积至到期，因此其估值不能简单用远期利率连乘代替，需计入相邻远期利率的<strong>波动率与相关性调整</strong>。期限 \\(T=${T}\\) 年越长，复利滚动与调整项放大越快。`;
        } else {
          // Equity swap: receive equity index total return, pay fixed (r + spd)
          // Right after reset, risk-neutral PV of equity leg total return = L * (1 - dfT)
          const dfT = Math.exp(-r * T);
          const eqLegPV = L * (1 - dfT);
          const carryAdj = L * (0.015 * (vol / 0.22) * 0.2) * annuity; // small scenario risk-premium visual
          const fixedLegPV = -L * (r + spd) * annuity;
          const resetAdj = L * spd * (-tau * 0.15);
          const netPV = eqLegPV + carryAdj + resetAdj + fixedLegPV;
          adjBps = (carryAdj / Math.max(L * annuity, 1)) * 10000;
          floatDur = tau;
          titleText = "权益互换现值拆解（收股指总回报 付固定，百万美元）";
          barsData = [
            { label: "权益端等价", val: eqLegPV, color: "var(--p6)" },
            { label: "风险溢价项", val: carryAdj, color: "var(--p5)" },
            { label: "重置期微调", val: resetAdj, color: "var(--p3)" },
            { label: "固定融资端", val: fixedLegPV, color: "var(--ink-subtle)" },
            { label: "净现值NPV", val: netPV, color: netPV >= 0 ? "var(--p2)" : "var(--bad)" },
          ];
          insText = `<strong>权益互换解读：</strong>根据无套利定价，股指总回报端在重置日等效于一张按期归零重设的浮动债，现值恰好为 \\(L(1-P(0,T))\\)，利率久期约等于重置间隔 \\(\\tau=0.5\\) 年；固定端久期则接近 \\(${fixDur.toFixed(1)}\\) 年，二者构成显著的久期错配。`;
        }

        const netPV = barsData[4].val;
        const W = 560, H = 300;
        const pad = { l: 58, r: 22, t: 38, b: 46 };
        const pw = W - pad.l - pad.r;
        const ph = H - pad.t - pad.b;

        const maxAbs = Math.max(5, ...barsData.map((d) => Math.abs(d.val))) * 1.25;
        const sy = (v) => pad.t + ph / 2 - (v / maxAbs) * (ph / 2);
        const yZero = sy(0);

        let yTicks = "";
        [-1, -0.5, 0, 0.5, 1].forEach((frac) => {
          const val = frac * maxAbs;
          const y = sy(val);
          yTicks += `
            <line x1="${pad.l}" y1="${y.toFixed(1)}" x2="${W - pad.r}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="${frac === 0 ? "" : "3 3"}" />
            <text x="${pad.l - 7}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${val >= 0 ? "+" : ""}${val.toFixed(1)}</text>
          `;
        });

        const bw = (pw / barsData.length) * 0.58;
        let barsSvg = "";
        barsData.forEach((d, i) => {
          const cx = pad.l + ((i + 0.5) / barsData.length) * pw;
          const yTop = d.val >= 0 ? sy(d.val) : yZero;
          const bh = Math.max(2, Math.abs(sy(d.val) - yZero));
          const lblY = d.val >= 0 ? yTop - 6 : yTop + bh + 12;
          barsSvg += `
            <rect x="${(cx - bw / 2).toFixed(1)}" y="${yTop.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${d.color}" opacity="0.9" />
            <text x="${cx.toFixed(1)}" y="${lblY.toFixed(1)}" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--ink)">${d.val >= 0 ? "+" : ""}${d.val.toFixed(2)}</text>
            <text x="${cx.toFixed(1)}" y="${H - 18}" text-anchor="middle" font-size="10" font-weight="600" fill="var(--ink-muted)">${d.label}</text>
          `;
        });

        el.querySelector("#sim34-svg").innerHTML = `
          <text x="${W / 2}" y="20" text-anchor="middle" font-size="11.8" font-weight="800" fill="var(--ink)">${titleText}</text>
          ${yTicks}
          <line x1="${pad.l}" y1="${yZero.toFixed(1)}" x2="${W - pad.r}" y2="${yZero.toFixed(1)}" stroke="var(--ink-subtle)" stroke-width="1.5" />
          ${barsSvg}
          <text x="15" y="${pad.t + ph / 2}" transform="rotate(-90 15 ${pad.t + ph / 2})" text-anchor="middle" font-size="10" fill="var(--ink-subtle)">现值贡献 (M$)</text>
        `;

        el.querySelector("#sim34-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">互换净现值 NPV</span><span class="kpi-num" style="color:${netPV >= 0 ? "var(--good)" : "var(--bad)"}">${netPV >= 0 ? "+" : ""}${netPV.toFixed(2)} M$</span></div>
          <div class="kpi-card"><span class="kpi-label">凸性 / 结构调整</span><span class="kpi-num">${adjBps >= 0 ? "+" : ""}${adjBps.toFixed(1)} bps</span></div>
          <div class="kpi-card"><span class="kpi-label">浮动端久期</span><span class="kpi-num">${floatDur.toFixed(2)} 年</span></div>
          <div class="kpi-card"><span class="kpi-label">净久期差</span><span class="kpi-num">${(floatDur - fixDur).toFixed(2)} 年</span></div>
        `;
        el.querySelector("#sim34-ins").innerHTML = insText;
        applyMath(el);
      }

      el.querySelectorAll("#s34-modes .preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#s34-modes .preset-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          mode = btn.dataset.mode;
          update();
        });
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 35: Energy & Commodity Forward Curve and Convenience Yield
  window.OPT_SIMULATORS[35] = {
    title: "能源与大宗商品远期曲线与便利收益率模拟器",
    subtitle: "调整现货价格、无风险利率、储存成本、便利收益率与均值回归速度，对比现货溢价、期货溢价与季节性效应",
    render(el) {
      let seasonal = false;
      el.innerHTML = `
        <div class="sim-presets">
          <button class="preset-btn" id="s35-sea-btn">季节性因素：关闭（点击开启冬季/夏季波动）</button>
          <button class="preset-btn" id="s35-back-btn">预设：现货溢价 (Backwardation)</button>
          <button class="preset-btn" id="s35-cont-btn">预设：期货溢价 (Contango)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim35-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim35-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s35-s0", "现货价格 \\(S_0\\)", 40, 120, 2, 76, " $")}
            ${sliderHtml("s35-r", "无风险利率 \\(r\\)", 0, 8, 0.25, 4.0, "%")}
            ${sliderHtml("s35-u", "储存成本率 \\(u\\)", 0, 10, 0.5, 2.5, "%")}
            ${sliderHtml("s35-y", "便利收益率 \\(y\\)", 0, 18, 0.5, 10.0, "%")}
            ${sliderHtml("s35-kap", "均值回归速度 \\(\\kappa\\)", 0.0, 1.5, 0.1, 0.3, "")}
            <div class="sim-insight" id="sim35-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const S0 = parseFloat(el.querySelector("#s35-s0").value);
        const r = parseFloat(el.querySelector("#s35-r").value) / 100;
        const u = parseFloat(el.querySelector("#s35-u").value) / 100;
        const y = parseFloat(el.querySelector("#s35-y").value) / 100;
        const kappa = parseFloat(el.querySelector("#s35-kap").value);

        el.querySelector("#s35-s0-val").textContent = "$" + S0.toFixed(0);
        el.querySelector("#s35-r-val").textContent = (r * 100).toFixed(2) + "%";
        el.querySelector("#s35-u-val").textContent = (u * 100).toFixed(1) + "%";
        el.querySelector("#s35-y-val").textContent = (y * 100).toFixed(1) + "%";
        el.querySelector("#s35-kap-val").textContent = kappa.toFixed(1);

        const netCarry = r + u - y;
        const maxT = 3.0;
        const steps = 48;
        const ts = [];
        const coc = [];
        const adj = [];

        for (let i = 0; i <= steps; i++) {
          const T = (i / steps) * maxT;
          ts.push(T);
          const fCoc = S0 * Math.exp(netCarry * T);
          const effT = kappa > 1e-4 ? (1 - Math.exp(-kappa * T)) / kappa : T;
          const seaFactor = seasonal ? 1 + 0.075 * Math.cos(2 * Math.PI * (T - 0.08)) : 1.0;
          const fAdj = S0 * Math.exp(netCarry * effT) * seaFactor;
          coc.push(fCoc);
          adj.push(fAdj);
        }

        const allP = coc.concat(adj);
        const pMin = Math.max(20, Math.floor((Math.min(...allP) - 4) / 5) * 5);
        const pMax = Math.ceil((Math.max(...allP) + 4) / 5) * 5;

        const W = 560, H = 300;
        const pad = { l: 54, r: 24, t: 32, b: 40 };
        const pw = W - pad.l - pad.r;
        const ph = H - pad.t - pad.b;

        const sx = (t) => pad.l + (t / maxT) * pw;
        const sy = (p) => pad.t + ph - ((p - pMin) / (pMax - pMin)) * ph;

        const cocPts = ts.map((t, i) => `${sx(t).toFixed(1)},${sy(coc[i]).toFixed(1)}`).join(" ");
        const adjPts = ts.map((t, i) => `${sx(t).toFixed(1)},${sy(adj[i]).toFixed(1)}`).join(" ");

        let yLabels = "";
        for (let i = 0; i <= 4; i++) {
          const val = pMin + ((pMax - pMin) * i) / 4;
          yLabels += `<text x="${pad.l - 7}" y="${(sy(val) + 3).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">$${val.toFixed(0)}</text>`;
        }
        let xLabels = "";
        for (let i = 0; i <= 6; i++) {
          const t = i * 0.5;
          xLabels += `<text x="${sx(t).toFixed(1)}" y="${H - 22}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${t.toFixed(1)}Y</text>`;
        }

        const isBack = netCarry < -0.0005;
        const isCont = netCarry > 0.0005;
        const regimeTxt = isBack ? "现货溢价 (Backwardation)" : isCont ? "期货溢价 (Contango)" : "曲线持平 (Flat)";
        const regimeColor = isBack ? "var(--p5)" : isCont ? "var(--good)" : "var(--ink-muted)";

        const f1 = adj[16];
        const f3 = adj[steps];

        el.querySelector("#sim35-svg").innerHTML = `
          ${svgGrid(W, H, pad, 6, 4)}
          ${yLabels}
          ${xLabels}
          <line x1="${pad.l}" y1="${sy(S0).toFixed(1)}" x2="${W - pad.r}" y2="${sy(S0).toFixed(1)}" stroke="var(--ink-subtle)" stroke-dasharray="2 3" opacity="0.7" />
          <polyline fill="none" stroke="var(--p6)" stroke-width="2" stroke-dasharray="5 3" points="${cocPts}" />
          <polyline fill="none" stroke="${regimeColor}" stroke-width="2.8" points="${adjPts}" />
          <circle cx="${sx(0).toFixed(1)}" cy="${sy(S0).toFixed(1)}" r="5" fill="var(--ink)" />
          <text x="${sx(0) + 8}" y="${sy(S0) - 6}" font-size="9.8" font-weight="700" fill="var(--ink)">现货 S0=$${S0.toFixed(0)}</text>
          <circle cx="${sx(3).toFixed(1)}" cy="${sy(f3).toFixed(1)}" r="4.5" fill="${regimeColor}" />
          <text x="${W - pad.r - 4}" y="${pad.t + 16}" text-anchor="end" font-size="11" font-weight="800" fill="${regimeColor}">${regimeTxt}</text>
          <g font-size="9.2" fill="var(--ink-muted)">
            <line x1="${pad.l + 8}" y1="${pad.t + 13}" x2="${pad.l + 28}" y2="${pad.t + 13}" stroke="var(--p6)" stroke-width="2" stroke-dasharray="4 2" />
            <text x="${pad.l + 32}" y="${pad.t + 16}">纯持有成本曲线 S0*e^((r+u-y)T)</text>
            <line x1="${pad.l + 8}" y1="${pad.t + 28}" x2="${pad.l + 28}" y2="${pad.t + 28}" stroke="${regimeColor}" stroke-width="2.8" />
            <text x="${pad.l + 32}" y="${pad.t + 31}">含均值回归${seasonal ? "+季节性" : ""}曲线</text>
          </g>
          <text x="${pad.l + pw / 2}" y="${H - 5}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">交割期限 T (年)</text>
          <text x="15" y="${pad.t + ph / 2}" transform="rotate(-90 15 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">远期价格 ($)</text>
        `;

        el.querySelector("#sim35-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">净持有成本 \\(r+u-y\\)</span><span class="kpi-num" style="color:${regimeColor}">${netCarry >= 0 ? "+" : ""}${(netCarry * 100).toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">1年远期 \\(F(1)\\)</span><span class="kpi-num">$${f1.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">3年远期 \\(F(3)\\)</span><span class="kpi-num">$${f3.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">曲线形态</span><span class="kpi-num" style="font-size:0.88rem;color:${regimeColor}">${isBack ? "现货溢价" : isCont ? "期货溢价" : "持平"}</span></div>
        `;

        el.querySelector("#sim35-ins").innerHTML =
          `<strong>模型解读：</strong>商品远期定价遵循 \\(F(T) = S_0 e^{(r+u-y)T}\\)。当现货紧缺、库存偏低推高便利收益率 \\(y=${(y * 100).toFixed(1)}\\%\\) 使其大于资金与储存成本之和 \\(r+u=${((r + u) * 100).toFixed(2)}\\%\\) 时，曲线呈<strong>现货溢价</strong>；均值回归 \\(\\kappa=${kappa.toFixed(1)}\\) 使远端斜率逐步平缓${seasonal ? "，而季节性因子叠加了周期性供需波峰波谷" : ""}。`;
        applyMath(el);
      }

      el.querySelector("#s35-sea-btn").addEventListener("click", (e) => {
        seasonal = !seasonal;
        e.target.classList.toggle("active", seasonal);
        e.target.textContent = seasonal
          ? "季节性因素：已开启（点击关闭）"
          : "季节性因素：关闭（点击开启冬季/夏季波动）";
        update();
      });
      el.querySelector("#s35-back-btn").addEventListener("click", () => {
        el.querySelector("#s35-y").value = 12.0;
        el.querySelector("#s35-u").value = 2.0;
        el.querySelector("#s35-kap").value = 0.4;
        update();
      });
      el.querySelector("#s35-cont-btn").addEventListener("click", () => {
        el.querySelector("#s35-y").value = 1.5;
        el.querySelector("#s35-u").value = 3.5;
        el.querySelector("#s35-kap").value = 0.2;
        update();
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 36: Real Options: Static NPV vs Defer / Expand / Abandon
  window.OPT_SIMULATORS[36] = {
    title: "实物期权：项目 NPV 与延迟 / 扩张 / 放弃期权价值对比",
    subtitle: "调整项目现金流现值、资本支出、波动率、期限与残值，比较静态 NPV 与含管理柔性的扩展 NPV 曲线",
    render(el) {
      let mode = "defer";
      el.innerHTML = `
        <div class="sim-presets" id="s36-modes">
          <button class="preset-btn active" data-mode="defer">延迟期权 (看涨期权)</button>
          <button class="preset-btn" data-mode="expand">扩张期权 (+50% 产能)</button>
          <button class="preset-btn" data-mode="abandon">放弃期权 (看跌期权)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim36-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim36-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s36-v", "项目现金流现值 \\(V\\)", 40, 180, 2, 100, " M$")}
            ${sliderHtml("s36-i", "初始资本支出 \\(I\\)", 60, 150, 2, 106, " M$")}
            ${sliderHtml("s36-sig", "项目价值波动率 \\(\\sigma\\)", 10, 60, 2, 30, "%")}
            ${sliderHtml("s36-t", "期权有效期 \\(T\\)", 0.5, 5.0, 0.5, 2.0, " 年")}
            ${sliderHtml("s36-x", "放弃残值 \\(X\\)", 20, 120, 2, 74, " M$")}
            <div class="sim-insight" id="sim36-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const V = parseFloat(el.querySelector("#s36-v").value);
        const I = parseFloat(el.querySelector("#s36-i").value);
        const sig = parseFloat(el.querySelector("#s36-sig").value) / 100;
        const T = parseFloat(el.querySelector("#s36-t").value);
        const X = parseFloat(el.querySelector("#s36-x").value);
        const r = 0.05;

        el.querySelector("#s36-v-val").textContent = V.toFixed(0) + " M$";
        el.querySelector("#s36-i-val").textContent = I.toFixed(0) + " M$";
        el.querySelector("#s36-sig-val").textContent = (sig * 100).toFixed(0) + "%";
        el.querySelector("#s36-t-val").textContent = T.toFixed(1) + " 年";
        el.querySelector("#s36-x-val").textContent = X.toFixed(0) + " M$";

        function evalAt(vVal) {
          const stat = vVal - I;
          if (mode === "defer") {
            const exp = bsCall(vVal, I, T, r, sig);
            return { stat, exp, ov: exp - Math.max(0, stat) };
          } else if (mode === "expand") {
            const ov = bsCall(0.5 * vVal, 0.6 * I, T, r, sig);
            return { stat, exp: stat + ov, ov };
          } else {
            const ov = bsPut(vVal, X, T, r, sig);
            return { stat, exp: stat + ov, ov };
          }
        }

        const cur = evalAt(V);
        const vMin = 30, vMax = 190;
        const yMin = -80, yMax = 130;

        const W = 560, H = 300;
        const pad = { l: 54, r: 20, t: 28, b: 40 };
        const pw = W - pad.l - pad.r;
        const ph = H - pad.t - pad.b;

        const sx = (v) => pad.l + ((v - vMin) / (vMax - vMin)) * pw;
        const sy = (y) => pad.t + ph - ((clamp(y, yMin, yMax) - yMin) / (yMax - yMin)) * ph;

        const statPts = [];
        const expPts = [];
        const areaTop = [];
        const areaBot = [];
        for (let vv = vMin; vv <= vMax; vv += 4) {
          const res = evalAt(vv);
          const x = sx(vv).toFixed(1);
          statPts.push(`${x},${sy(res.stat).toFixed(1)}`);
          expPts.push(`${x},${sy(res.exp).toFixed(1)}`);
          areaTop.push(`${x},${sy(res.exp).toFixed(1)}`);
          areaBot.unshift(`${x},${sy(res.stat).toFixed(1)}`);
        }

        let yLabels = "";
        [-80, -40, 0, 40, 80, 120].forEach((val) => {
          yLabels += `<text x="${pad.l - 7}" y="${(sy(val) + 3).toFixed(1)}" text-anchor="end" font-size="9.2" fill="var(--ink-subtle)">${val}</text>`;
        });
        let xLabels = "";
        for (let vv = 40; vv <= 180; vv += 20) {
          xLabels += `<text x="${sx(vv).toFixed(1)}" y="${H - 22}" text-anchor="middle" font-size="9.2" fill="var(--ink-subtle)">${vv}</text>`;
        }

        const modeName = mode === "defer" ? "延迟期权" : mode === "expand" ? "扩张期权" : "放弃期权";
        const diffGap = cur.exp - cur.stat;
        const decision =
          cur.stat >= 0
            ? "静态可投（含期权更优）"
            : cur.exp > 0
            ? mode === "defer"
              ? "暂缓投资，保留等待期权"
              : "含柔性后转正，建议立项"
            : "静态与扩展均负，放弃";

        el.querySelector("#sim36-svg").innerHTML = `
          ${svgGrid(W, H, pad, 8, 5)}
          ${yLabels}
          ${xLabels}
          <line x1="${pad.l}" y1="${sy(0).toFixed(1)}" x2="${W - pad.r}" y2="${sy(0).toFixed(1)}" stroke="var(--ink-subtle)" stroke-width="1.4" />
          <polygon fill="var(--p6)" opacity="0.14" points="${areaTop.concat(areaBot).join(" ")}" />
          <polyline fill="none" stroke="var(--ink-subtle)" stroke-width="2" stroke-dasharray="5 3" points="${statPts.join(" ")}" />
          <polyline fill="none" stroke="var(--p6)" stroke-width="2.8" points="${expPts.join(" ")}" />
          <line x1="${sx(V).toFixed(1)}" y1="${sy(cur.stat).toFixed(1)}" x2="${sx(V).toFixed(1)}" y2="${sy(cur.exp).toFixed(1)}" stroke="var(--good)" stroke-width="2" stroke-dasharray="3 2" />
          <circle cx="${sx(V).toFixed(1)}" cy="${sy(cur.stat).toFixed(1)}" r="4.5" fill="${cur.stat >= 0 ? "var(--ink-muted)" : "var(--bad)"}" />
          <circle cx="${sx(V).toFixed(1)}" cy="${sy(cur.exp).toFixed(1)}" r="5.5" fill="var(--good)" />
          <text x="${sx(V) + 7}" y="${sy(cur.exp) - 7}" font-size="9.8" font-weight="800" fill="var(--good)">扩展=${cur.exp.toFixed(1)}</text>
          <text x="${sx(V) + 7}" y="${sy(cur.stat) + 12}" font-size="9.3" font-weight="700" fill="var(--ink-muted)">静态=${cur.stat.toFixed(1)}</text>
          <g font-size="9.2" fill="var(--ink-muted)">
            <line x1="${pad.l + 8}" y1="${pad.t + 12}" x2="${pad.l + 26}" y2="${pad.t + 12}" stroke="var(--p6)" stroke-width="2.6" />
            <text x="${pad.l + 30}" y="${pad.t + 15}">扩展 NPV（含${modeName}）</text>
            <line x1="${pad.l + 8}" y1="${pad.t + 26}" x2="${pad.l + 26}" y2="${pad.t + 26}" stroke="var(--ink-subtle)" stroke-width="2" stroke-dasharray="4 2" />
            <text x="${pad.l + 30}" y="${pad.t + 29}">静态 NPV = V - I</text>
          </g>
          <text x="${pad.l + pw / 2}" y="${H - 5}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">项目现金流现值 V (M$)</text>
          <text x="15" y="${pad.t + ph / 2}" transform="rotate(-90 15 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">净现值 NPV (M$)</text>
        `;

        el.querySelector("#sim36-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">静态 NPV</span><span class="kpi-num" style="color:${cur.stat >= 0 ? "var(--ink)" : "var(--bad)"}">${cur.stat >= 0 ? "+" : ""}${cur.stat.toFixed(1)} M$</span></div>
          <div class="kpi-card"><span class="kpi-label">扩展 NPV</span><span class="kpi-num" style="color:${cur.exp >= 0 ? "var(--good)" : "var(--bad)"}">${cur.exp >= 0 ? "+" : ""}${cur.exp.toFixed(1)} M$</span></div>
          <div class="kpi-card"><span class="kpi-label">管理柔性价值</span><span class="kpi-num" style="color:var(--p6)">+${diffGap.toFixed(1)} M$</span></div>
          <div class="kpi-card"><span class="kpi-label">决策提示</span><span class="kpi-num" style="font-size:0.8rem">${decision}</span></div>
        `;

        const descMap = {
          defer: `延迟期权等价于执行价 \\(I=${I}\\) 的看涨期权；波动率 \\(\\sigma=${(sig * 100).toFixed(0)}\\%\\) 越大、等待期越长，不确定性越有价值，阴影区即为传统 NPV 忽略的柔性溢价。`,
          expand: `扩张期权允许公司在市场向好时投入 \\(0.6I=${(0.6 * I).toFixed(1)}\\text{ M\\$}\\) 增扩 50% 产能；即便静态 \\(\\text{NPV}=${cur.stat.toFixed(1)}\\text{ M\\$}\\) 为负，上行期权仍可能使扩展 NPV 转正。`,
          abandon: `放弃期权等价于执行价 \\(X=${X}\\) 的看跌期权，为下行亏损封底；残值 \\(X\\) 越高，项目越抗跌，左侧斜率越趋于水平。`,
        };
        el.querySelector("#sim36-ins").innerHTML = `<strong>模型解读：</strong>${descMap[mode]}`;
        applyMath(el);
      }

      el.querySelectorAll("#s36-modes .preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#s36-modes .preset-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          mode = btn.dataset.mode;
          update();
        });
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 37: Derivatives Mishaps Stress Test & Leverage Amplifier
  window.OPT_SIMULATORS[37] = {
    title: "衍生品重大亏损压力测试与杠杆放大器",
    subtitle: "重演巴林银行、金属公司、奥兰治县与 LTCM 等经典案例，调节杠杆倍数与不利冲击幅度，透视追保线与资本归零机制",
    render(el) {
      const presets = {
        barings: {
          name: "巴林银行 (1995)",
          lev: 18,
          move: 24,
          mm: 4.0,
          lesson: "巴林银行交易员隐藏巨额日经 225 多头及跨式期权空头，神户地震后日经暴跌叠加高杠杆保证金追缴，亏损远超银行自有资本导致倒闭。",
        },
        mg: {
          name: "金属公司 MG (1993)",
          lev: 12,
          move: 15,
          mm: 5.0,
          lesson: "MG 用滚动近月多头对冲长期固定价供油合同，油价下跌且市场转为期货溢价时遭遇巨额基差转仓亏损与短期现金流追保危机。",
        },
        oc: {
          name: "奥兰治县 (1994)",
          lev: 4,
          move: 18,
          mm: 15.0,
          lesson: "奥兰治县利用回购协议加杠杆购入逆向浮动利率债券，美联储急剧加息导致融资成本飙升且债券久期巨亏，被迫以约 16 亿美元亏损清仓破产。",
        },
        ltcm: {
          name: "LTCM (1998)",
          lev: 25,
          move: 6,
          mm: 2.5,
          lesson: "LTCM 以超过 25 倍杠杆豪赌利差收敛，俄债违约引发全球避险与流动性枯竭，利差不缩反扩，极小幅度的反向波动即吞噬全部股本。",
        },
      };

      let activeCase = "barings";
      el.innerHTML = `
        <div class="sim-presets" id="s37-cases">
          <button class="preset-btn active" data-case="barings">巴林银行 (日经暴跌)</button>
          <button class="preset-btn" data-case="mg">金属公司 (转仓亏损)</button>
          <button class="preset-btn" data-case="oc">奥兰治县 (逆向浮息)</button>
          <button class="preset-btn" data-case="ltcm">LTCM (利差飙升)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim37-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim37-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s37-lev", "杠杆倍数 \\(L\\)", 2, 30, 1, presets.barings.lev, " x")}
            ${sliderHtml("s37-mov", "不利市场冲击幅度", 0.5, 30, 0.5, presets.barings.move, "%")}
            ${sliderHtml("s37-mm", "维持保证金率（占名义敞口）", 1.5, 15.0, 0.5, presets.barings.mm, "%")}
            <div class="sim-insight" id="sim37-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const lev = parseFloat(el.querySelector("#s37-lev").value);
        const movePct = parseFloat(el.querySelector("#s37-mov").value);
        const move = movePct / 100;
        const mmPct = parseFloat(el.querySelector("#s37-mm").value);
        const mm = mmPct / 100;

        el.querySelector("#s37-lev-val").textContent = lev.toFixed(0) + " x";
        el.querySelector("#s37-mov-val").textContent = movePct.toFixed(1) + "%";
        el.querySelector("#s37-mm-val").textContent = mmPct.toFixed(1) + "%";

        const remEqPct = (1 - lev * move) * 100;
        const wipePct = (1 / lev) * 100;
        const callEqLevel = Math.min(100, mm * lev * 100);
        const callMovePct = Math.max(0, (1 / lev - mm) * 100);

        const W = 560, H = 300;
        const pad = { l: 56, r: 22, t: 30, b: 42 };
        const pw = W - pad.l - pad.r;
        const ph = H - pad.t - pad.b;

        const mMax = 30;
        const eMin = -100, eMax = 110;
        const sx = (m) => pad.l + (m / mMax) * pw;
        const sy = (e) => pad.t + ph - ((clamp(e, eMin, eMax) - eMin) / (eMax - eMin)) * ph;

        const eqPts = [];
        for (let m = 0; m <= mMax; m += 0.5) {
          const e = (1 - lev * (m / 100)) * 100;
          eqPts.push(`${sx(m).toFixed(1)},${sy(e).toFixed(1)}`);
          if (e <= eMin) break;
        }

        let yLabels = "";
        [-100, -50, 0, 50, 100].forEach((val) => {
          yLabels += `<text x="${pad.l - 7}" y="${(sy(val) + 3).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${val}%</text>`;
        });
        let xLabels = "";
        for (let m = 0; m <= 30; m += 5) {
          xLabels += `<text x="${sx(m).toFixed(1)}" y="${H - 22}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">-${m}%</text>`;
        }

        let statusTxt = "资本安全";
        let statusColor = "var(--good)";
        if (remEqPct <= 0) {
          statusTxt = "穿仓破产";
          statusColor = "var(--bad)";
        } else if (remEqPct <= callEqLevel) {
          statusTxt = "触发追保 / 强平";
          statusColor = "var(--warn)";
        }

        const curX = sx(movePct);
        const curY = sy(remEqPct);
        const wipeX = sx(Math.min(mMax, wipePct));
        const callX = sx(Math.min(mMax, callMovePct));

        el.querySelector("#sim37-svg").innerHTML = `
          ${svgGrid(W, H, pad, 6, 4)}
          <rect x="${pad.l}" y="${sy(0).toFixed(1)}" width="${pw}" height="${(sy(eMin) - sy(0)).toFixed(1)}" fill="var(--bad)" opacity="0.09" />
          ${yLabels}
          ${xLabels}
          <line x1="${pad.l}" y1="${sy(0).toFixed(1)}" x2="${W - pad.r}" y2="${sy(0).toFixed(1)}" stroke="var(--bad)" stroke-width="1.6" />
          <line x1="${pad.l}" y1="${sy(callEqLevel).toFixed(1)}" x2="${W - pad.r}" y2="${sy(callEqLevel).toFixed(1)}" stroke="var(--warn)" stroke-width="1.5" stroke-dasharray="5 3" />
          <text x="${W - pad.r - 4}" y="${(sy(callEqLevel) - 5).toFixed(1)}" text-anchor="end" font-size="9.2" font-weight="700" fill="var(--warn)">维持保证金线 (${callEqLevel.toFixed(0)}%)</text>
          <text x="${W - pad.r - 4}" y="${(sy(0) + 12).toFixed(1)}" text-anchor="end" font-size="9" font-weight="700" fill="var(--bad)">破产归零区域 (资本 &lt; 0%)</text>
          <polyline fill="none" stroke="var(--p5)" stroke-width="2.8" points="${eqPts.join(" ")}" />
          ${callMovePct > 0 && callMovePct < mMax ? `<circle cx="${callX.toFixed(1)}" cy="${sy(callEqLevel).toFixed(1)}" r="4" fill="var(--warn)" />` : ""}
          ${wipePct <= mMax ? `<circle cx="${wipeX.toFixed(1)}" cy="${sy(0).toFixed(1)}" r="4.5" fill="var(--bad)" /><text x="${(wipeX + 5).toFixed(1)}" y="${(sy(0) - 6).toFixed(1)}" font-size="9" font-weight="700" fill="var(--bad)">归零 -${wipePct.toFixed(1)}%</text>` : ""}
          <circle cx="${curX.toFixed(1)}" cy="${curY.toFixed(1)}" r="6" fill="${statusColor}" stroke="var(--surface)" stroke-width="1.5" />
          <text x="${Math.min(W - 92, curX + 8).toFixed(1)}" y="${Math.max(pad.t + 14, curY - 8).toFixed(1)}" font-size="9.8" font-weight="800" fill="${statusColor}">剩余 ${remEqPct.toFixed(0)}%</text>
          <text x="${pad.l + 8}" y="${pad.t + 15}" font-size="10.8" font-weight="800" fill="var(--ink)">${presets[activeCase].name} · 杠杆 ${lev}x</text>
          <text x="${pad.l + pw / 2}" y="${H - 5}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">不利市场冲击幅度 (%)</text>
          <text x="15" y="${pad.t + ph / 2}" transform="rotate(-90 15 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">剩余自有资本 (%)</text>
        `;

        el.querySelector("#sim37-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">冲击后剩余资本</span><span class="kpi-num" style="color:${statusColor}">${remEqPct.toFixed(0)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">追保临界跌幅</span><span class="kpi-num" style="color:var(--warn)">-${callMovePct.toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">归零临界 \\(1/L\\)</span><span class="kpi-num" style="color:var(--bad)">-${wipePct.toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">当前状态</span><span class="kpi-num" style="font-size:0.86rem;color:${statusColor}">${statusTxt}</span></div>
        `;

        el.querySelector("#sim37-ins").innerHTML =
          `<strong>案例教训：</strong>${presets[activeCase].lesson}在 \\(L=${lev}\\) 倍杠杆下，标的只要反向波动 \\(1/L=${wipePct.toFixed(2)}\\%\\) 即导致自有资本全部归零；当前模拟冲击 \\(-${movePct.toFixed(1)}\\%\\) 使资本变为 <strong>${remEqPct.toFixed(0)}%</strong>。`;
        applyMath(el);
      }

      el.querySelectorAll("#s37-cases .preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#s37-cases .preset-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          activeCase = btn.dataset.case;
          const p = presets[activeCase];
          el.querySelector("#s37-lev").value = p.lev;
          el.querySelector("#s37-mov").value = p.move;
          el.querySelector("#s37-mm").value = p.mm;
          update();
        });
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };
})();
