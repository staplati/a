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

  function svgSubGrid(x0, y0, pw, ph, xTicks, yTicks) {
    let s = "";
    for (let i = 0; i <= yTicks; i++) {
      const y = y0 + (ph * i) / yTicks;
      s += `<line x1="${x0}" y1="${y}" x2="${x0 + pw}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 3" />`;
    }
    for (let i = 0; i <= xTicks; i++) {
      const x = x0 + (pw * i) / xTicks;
      s += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + ph}" stroke="var(--border)" stroke-dasharray="3 3" />`;
    }
    s += `<line x1="${x0}" y1="${y0 + ph}" x2="${x0 + pw}" y2="${y0 + ph}" stroke="var(--ink-subtle)" stroke-width="1.4" />`;
    s += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 + ph}" stroke="var(--ink-subtle)" stroke-width="1.4" />`;
    return s;
  }

  function applyMath(el) {
    if (typeof window.renderOptMath === "function") window.renderOptMath(el);
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function normPdf(x) {
    return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
  }

  function normCdf(x) {
    const sign = x < 0 ? -1 : 1;
    const ax = Math.abs(x) / Math.SQRT2;
    const t = 1 / (1 + 0.3275911 * ax);
    const a1 = 0.254829592;
    const a2 = -0.284496736;
    const a3 = 1.421413741;
    const a4 = -1.453152027;
    const a5 = 1.061405429;
    const erf = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax));
    return 0.5 * (1 + sign * erf);
  }

  // Generalized BSM (q=0: standard BSM, q=dividend/foreign rate: Merton/GK, S=F and q=r: Black-76)
  function bsmGen(S, K, r, q, sigma, T) {
    const safeS = Math.max(S, 1e-6);
    const safeK = Math.max(K, 1e-6);
    const safeT = Math.max(T, 1e-6);
    const sig = Math.max(sigma, 1e-4);
    const sqrtT = Math.sqrt(safeT);
    const d1 = (Math.log(safeS / safeK) + (r - q + 0.5 * sig * sig) * safeT) / (sig * sqrtT);
    const d2 = d1 - sig * sqrtT;
    const Nd1 = normCdf(d1);
    const Nd2 = normCdf(d2);
    const Nmd1 = normCdf(-d1);
    const Nmd2 = normCdf(-d2);
    const nd1 = normPdf(d1);
    const eqT = Math.exp(-q * safeT);
    const erT = Math.exp(-r * safeT);

    const call = safeS * eqT * Nd1 - safeK * erT * Nd2;
    const put = safeK * erT * Nmd2 - safeS * eqT * Nmd1;
    const deltaC = eqT * Nd1;
    const deltaP = eqT * (Nd1 - 1);
    const gamma = (eqT * nd1) / (safeS * sig * sqrtT);
    const vega = safeS * eqT * nd1 * sqrtT; // per 1.00 (100%) vol
    const thetaC = -(safeS * eqT * nd1 * sig) / (2 * sqrtT) - r * safeK * erT * Nd2 + q * safeS * eqT * Nd1;
    const thetaP = -(safeS * eqT * nd1 * sig) / (2 * sqrtT) + r * safeK * erT * Nmd2 - q * safeS * eqT * Nmd1;
    const rhoC = safeK * safeT * erT * Nd2; // per 1.00 (100%) rate
    const rhoP = -safeK * safeT * erT * Nmd2;

    return {
      d1, d2, Nd1, Nd2, Nmd1, Nmd2, nd1,
      call, put,
      deltaC, deltaP, gamma, vega,
      thetaC, thetaP, rhoC, rhoP,
    };
  }

  // Reproducible PRNG for GBM paths
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function genNormals(seed, paths, steps) {
    const rng = mulberry32(seed);
    const all = [];
    for (let p = 0; p < paths; p++) {
      const z = [];
      for (let i = 0; i < steps; i += 2) {
        const u1 = Math.max(rng(), 1e-12);
        const u2 = rng();
        const mag = Math.sqrt(-2 * Math.log(u1));
        z.push(mag * Math.cos(2 * Math.PI * u2));
        if (i + 1 < steps) z.push(mag * Math.sin(2 * Math.PI * u2));
      }
      all.push(z);
    }
    return all;
  }

  // Hull-White ESO CRR binomial tree
  function esoBinomial(S0, K, r, q, sigma, T, vesting, exitMult, exitRate, steps) {
    const N = steps || 60;
    const dt = T / N;
    const u = Math.exp(sigma * Math.sqrt(dt));
    const d = 1 / u;
    const er = Math.exp((r - q) * dt);
    const p = clamp((er - d) / (u - d), 0.001, 0.999);
    const disc = Math.exp(-r * dt);
    const exitProb = exitRate > 0 ? 1 - Math.exp(-exitRate * dt) : 0;

    const V = new Array(N + 1);
    for (let j = 0; j <= N; j++) {
      const ST = S0 * Math.pow(u, j) * Math.pow(d, N - j);
      V[j] = Math.max(ST - K, 0);
    }

    for (let i = N - 1; i >= 0; i--) {
      const t = i * dt;
      const vested = t >= vesting - 1e-9;
      for (let j = 0; j <= i; j++) {
        const S = S0 * Math.pow(u, j) * Math.pow(d, i - j);
        const cont = disc * (p * V[j + 1] + (1 - p) * V[j]);
        if (!vested) {
          V[j] = (1 - exitProb) * cont;
        } else if (S >= exitMult * K) {
          V[j] = Math.max(S - K, 0);
        } else {
          V[j] = exitProb * Math.max(S - K, 0) + (1 - exitProb) * cont;
        }
      }
    }
    return V[0];
  }

  // American futures option CRR binomial tree (risk-neutral drift = 0)
  function americanFuturesOption(F0, K, r, sigma, T, isCall, steps) {
    const N = steps || 60;
    const dt = T / N;
    const sig = Math.max(sigma, 1e-4);
    const u = Math.exp(sig * Math.sqrt(dt));
    const d = 1 / u;
    const p = clamp((1 - d) / (u - d), 0.001, 0.999);
    const disc = Math.exp(-r * dt);

    const V = new Array(N + 1);
    for (let j = 0; j <= N; j++) {
      const FT = F0 * Math.pow(u, j) * Math.pow(d, N - j);
      V[j] = isCall ? Math.max(FT - K, 0) : Math.max(K - FT, 0);
    }

    for (let i = N - 1; i >= 0; i--) {
      for (let j = 0; j <= i; j++) {
        const F = F0 * Math.pow(u, j) * Math.pow(d, i - j);
        const intrinsic = isCall ? Math.max(F - K, 0) : Math.max(K - F, 0);
        const cont = disc * (p * V[j + 1] + (1 - p) * V[j]);
        V[j] = Math.max(intrinsic, cont);
      }
    }
    return V[0];
  }

  // =========================================================================
  // Ch. 14: 几何布朗运动 GBM 与伊藤引理漂移修正模拟器
  // =========================================================================
  window.OPT_SIMULATORS[14] = {
    title: "几何布朗运动 GBM 与伊藤引理漂移修正模拟器",
    subtitle: "调整期望收益率、波动率与投资期限，直观对比确定性均值趋势、5 条随机路径与对数正态中位数之间的伊藤漂移修正项",
    render(el) {
      const S0 = 100;
      const steps = 80;
      const nPaths = 5;
      let seed = 202614;
      let normals = genNormals(seed, nPaths, steps);

      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim14-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim14-kpis"></div>
          </div>
          <div class="sim-controls">
            <div class="sim-presets" style="margin-bottom:2px">
              <button type="button" class="preset-btn active" id="s14-reseed">重新生成 5 条随机路径</button>
              <button type="button" class="preset-btn" id="s14-reset">恢复默认参数</button>
            </div>
            ${sliderHtml("s14-mu", "期望收益率 \\(\\mu\\)", -15, 35, 1, 10, "%")}
            ${sliderHtml("s14-sig", "年化波动率 \\(\\sigma\\)", 5, 65, 1, 30, "%")}
            ${sliderHtml("s14-T", "时间跨度 \\(T\\)（年）", 0.5, 5.0, 0.5, 2.0, " 年")}
            <div class="sim-insight" id="sim14-ins"></div>
          </div>
        </div>
      `;

      const pathColors = [
        "var(--p2)",
        "var(--p4)",
        "var(--good)",
        "var(--ink-subtle)",
        "color-mix(in srgb, var(--p1) 60%, var(--p2))",
      ];

      function update() {
        const muPct = parseFloat(el.querySelector("#s14-mu").value);
        const sigPct = parseFloat(el.querySelector("#s14-sig").value);
        const T = parseFloat(el.querySelector("#s14-T").value);
        const mu = muPct / 100;
        const sigma = sigPct / 100;
        const dt = T / steps;
        const sqrtDt = Math.sqrt(dt);
        const driftLog = mu - 0.5 * sigma * sigma;

        el.querySelector("#s14-mu-val").textContent = muPct.toFixed(0) + "%";
        el.querySelector("#s14-sig-val").textContent = sigPct.toFixed(0) + "%";
        el.querySelector("#s14-T-val").textContent = T.toFixed(1) + " 年";

        const meanCurve = [];
        const medCurve = [];
        const paths = [];
        let maxVal = S0 * 1.2;
        let minVal = S0 * 0.8;

        for (let i = 0; i <= steps; i++) {
          const t = i * dt;
          const mVal = S0 * Math.exp(mu * t);
          const mdVal = S0 * Math.exp(driftLog * t);
          meanCurve.push({ t, v: mVal });
          medCurve.push({ t, v: mdVal });
          maxVal = Math.max(maxVal, mVal, mdVal);
          minVal = Math.min(minVal, mVal, mdVal);
        }

        for (let p = 0; p < nPaths; p++) {
          const arr = [{ t: 0, v: S0 }];
          let W = 0;
          for (let i = 0; i < steps; i++) {
            W += normals[p][i] * sqrtDt;
            const t = (i + 1) * dt;
            const sVal = S0 * Math.exp(driftLog * t + sigma * W);
            arr.push({ t, v: sVal });
            maxVal = Math.max(maxVal, sVal);
            minVal = Math.min(minVal, sVal);
          }
          paths.push(arr);
        }

        const yMax = Math.max(maxVal * 1.08, S0 * 1.3);
        const yMin = Math.max(0, Math.min(minVal * 0.85, S0 * 0.6));
        const W = 560, H = 300, pad = { l: 50, r: 24, t: 28, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (t) => pad.l + (t / T) * pw;
        const sy = (v) => pad.t + ph - ((v - yMin) / (yMax - yMin)) * ph;

        const toPts = (arr) => arr.map((pt) => `${sx(pt.t).toFixed(1)},${sy(pt.v).toFixed(1)}`).join(" ");

        let yTicksSvg = "";
        for (let i = 0; i <= 4; i++) {
          const v = yMin + ((yMax - yMin) * i) / 4;
          yTicksSvg += `<text x="${pad.l - 6}" y="${sy(v) + 4}" text-anchor="end" font-size="10" fill="var(--ink-subtle)">${v.toFixed(0)}</text>`;
        }
        let xTicksSvg = "";
        for (let i = 0; i <= 4; i++) {
          const t = (T * i) / 4;
          xTicksSvg += `<text x="${sx(t)}" y="${H - pad.b + 14}" text-anchor="middle" font-size="10" fill="var(--ink-subtle)">${t.toFixed(1)}y</text>`;
        }

        const pathsSvg = paths
          .map(
            (arr, idx) =>
              `<polyline fill="none" stroke="${pathColors[idx]}" stroke-width="1.6" stroke-opacity="0.72" points="${toPts(arr)}" />`
          )
          .join("");

        const endMean = meanCurve[steps].v;
        const endMed = medCurve[steps].v;
        const yEndMean = sy(endMean);
        const yEndMed = sy(endMed);
        const drag = 0.5 * sigma * sigma;

        // Vertical bracket highlighting Ito drift shift at t=T
        const bracketX = sx(T) + 5;
        const bracketSvg =
          Math.abs(yEndMed - yEndMean) > 6
            ? `<line x1="${bracketX}" y1="${yEndMean}" x2="${bracketX}" y2="${yEndMed}" stroke="var(--bad)" stroke-width="2" />
               <line x1="${bracketX - 3}" y1="${yEndMean}" x2="${bracketX + 3}" y2="${yEndMean}" stroke="var(--bad)" stroke-width="1.5" />
               <line x1="${bracketX - 3}" y1="${yEndMed}" x2="${bracketX + 3}" y2="${yEndMed}" stroke="var(--bad)" stroke-width="1.5" />`
            : "";

        el.querySelector("#sim14-svg").innerHTML = `
          ${svgGrid(W, H, pad, 4, 4)}
          ${yTicksSvg}
          ${xTicksSvg}
          <line x1="${pad.l}" y1="${sy(S0)}" x2="${W - pad.r}" y2="${sy(S0)}" stroke="var(--ink-subtle)" stroke-width="1" stroke-dasharray="2 3" />
          ${pathsSvg}
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.6" points="${toPts(meanCurve)}" />
          <polyline fill="none" stroke="var(--p3)" stroke-width="2.4" stroke-dasharray="6 4" points="${toPts(medCurve)}" />
          <circle cx="${sx(T)}" cy="${yEndMean}" r="4.5" fill="var(--p1)" />
          <circle cx="${sx(T)}" cy="${yEndMed}" r="4.5" fill="var(--p3)" />
          ${bracketSvg}
          <g font-size="10" font-weight="600">
            <line x1="${pad.l + 8}" y1="15" x2="${pad.l + 24}" y2="15" stroke="var(--p1)" stroke-width="2.6" />
            <text x="${pad.l + 28}" y="18" fill="var(--p1)">均值趋势 S0*exp(mu*t)</text>
            <line x1="${pad.l + 170}" y1="15" x2="${pad.l + 186}" y2="15" stroke="var(--p3)" stroke-width="2.4" stroke-dasharray="5 3" />
            <text x="${pad.l + 190}" y="18" fill="var(--p3)">中位数 S0*exp((mu-sigma^2/2)*t)</text>
            <line x1="${pad.l + 372}" y1="15" x2="${pad.l + 388}" y2="15" stroke="var(--p2)" stroke-width="1.8" />
            <text x="${pad.l + 392}" y="18" fill="var(--ink-muted)">5 条 GBM 路径</text>
          </g>
          <text x="${pad.l + pw / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">时间 t (年, S0 = 100)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">资产价格 St</text>
        `;

        const itoShiftPct = (driftLog * T * 100).toFixed(2);
        const dragPct = (drag * 100).toFixed(2);
        el.querySelector("#sim14-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">期末均值 \\(E[S_T]\\)</span><span class="kpi-num" style="color:var(--p1)">${endMean.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">期末中位数</span><span class="kpi-num" style="color:var(--p3)">${endMed.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">伊藤拖累 \\(\\sigma^2/2\\)</span><span class="kpi-num" style="color:var(--bad)">-${dragPct}%/年</span></div>
          <div class="kpi-card"><span class="kpi-label">对数漂移 \\((\\mu - \\sigma^2/2)T\\)</span><span class="kpi-num">${itoShiftPct}%</span></div>
        `;

        const gap = endMean - endMed;
        const signNote =
          driftLog < 0 && mu > 0
            ? "注意：当前虽然期望收益率 \\(\\mu > 0\\)，但波动率过大导致对数漂移 \\(\\mu - \\sigma^2/2 < 0\\)，典型（中位数）路径反而向下衰减。"
            : `波动率项在取对数时产生 \\(-\\sigma^2/2 = -${dragPct}\\%\\) 的年化二阶修正，期末均值比中位数高出 <strong>${gap.toFixed(2)}</strong>。`;

        el.querySelector("#sim14-ins").innerHTML =
          `<strong>伊藤引理核心直觉：</strong>由 \\(d\\ln S = (\\mu - \\sigma^2/2)\\,dt + \\sigma\\,dz\\) 可知，股价分布呈右偏对数正态分布。${signNote}试着调高 \\(\\sigma\\) 观察两条基准线如何张开！`;
        applyMath(el);
      }

      el.querySelector("#s14-reseed").addEventListener("click", () => {
        seed = (seed + 7919) >>> 0;
        normals = genNormals(seed, nPaths, steps);
        update();
      });
      el.querySelector("#s14-reset").addEventListener("click", () => {
        el.querySelector("#s14-mu").value = 10;
        el.querySelector("#s14-sig").value = 30;
        el.querySelector("#s14-T").value = 2.0;
        seed = 202614;
        normals = genNormals(seed, nPaths, steps);
        update();
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // =========================================================================
  // Ch. 15: Black-Scholes-Merton 期权定价与时间价值衰减器
  // =========================================================================
  window.OPT_SIMULATORS[15] = {
    title: "Black-Scholes-Merton 期权定价与时间价值衰减器",
    subtitle: "调节标的现价、行权价、利率、波动率与到期期限，实时拆解期权内在价值与时间价值，并跟踪 d1、d2 与正态累积概率",
    render(el) {
      let isCall = true;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim15-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim15-kpis"></div>
          </div>
          <div class="sim-controls">
            <div class="sim-presets" style="margin-bottom:2px">
              <button type="button" class="preset-btn active" id="s15-call">看涨期权 (Call)</button>
              <button type="button" class="preset-btn" id="s15-put">看跌期权 (Put)</button>
            </div>
            ${sliderHtml("s15-S", "标的现价 \\(S_0\\)", 50, 150, 1, 100, "")}
            ${sliderHtml("s15-K", "行权价 \\(K\\)", 60, 140, 1, 100, "")}
            ${sliderHtml("s15-r", "无风险利率 \\(r\\)", 0, 12, 0.5, 5, "%")}
            ${sliderHtml("s15-sig", "年化波动率 \\(\\sigma\\)", 5, 80, 1, 25, "%")}
            ${sliderHtml("s15-T", "剩余期限 \\(T\\)（年）", 0.05, 3.0, 0.05, 1.0, " 年")}
            <div class="sim-insight" id="sim15-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const S0 = parseFloat(el.querySelector("#s15-S").value);
        const K = parseFloat(el.querySelector("#s15-K").value);
        const r = parseFloat(el.querySelector("#s15-r").value) / 100;
        const sigma = parseFloat(el.querySelector("#s15-sig").value) / 100;
        const T = parseFloat(el.querySelector("#s15-T").value);

        el.querySelector("#s15-S-val").textContent = S0.toFixed(0);
        el.querySelector("#s15-K-val").textContent = K.toFixed(0);
        el.querySelector("#s15-r-val").textContent = (r * 100).toFixed(1) + "%";
        el.querySelector("#s15-sig-val").textContent = (sigma * 100).toFixed(0) + "%";
        el.querySelector("#s15-T-val").textContent = T.toFixed(2) + " 年";

        const cur = bsmGen(S0, K, r, 0, sigma, T);
        const price = isCall ? cur.call : cur.put;
        const intrinsic = isCall ? Math.max(S0 - K, 0) : Math.max(K - S0, 0);
        const timeVal = price - intrinsic;

        const sMin = 40, sMax = 160;
        const W = 560, H = 300, pad = { l: 48, r: 22, t: 28, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

        const bsmPts = [];
        const nearPts = [];
        const intrPts = [];
        let yMax = 50;
        for (let s = sMin; s <= sMax; s += 2) {
          const res = bsmGen(s, K, r, 0, sigma, T);
          const near = bsmGen(s, K, r, 0, sigma, Math.max(T * 0.2, 0.02));
          const val = isCall ? res.call : res.put;
          const nVal = isCall ? near.call : near.put;
          const iVal = isCall ? Math.max(s - K, 0) : Math.max(K - s, 0);
          bsmPts.push({ s, v: val });
          nearPts.push({ s, v: nVal });
          intrPts.push({ s, v: iVal });
          yMax = Math.max(yMax, val);
        }
        yMax = Math.ceil((yMax * 1.1) / 10) * 10;

        const sx = (s) => pad.l + ((s - sMin) / (sMax - sMin)) * pw;
        const sy = (v) => pad.t + ph - (v / yMax) * ph;
        const toPts = (arr) => arr.map((pt) => `${sx(pt.s).toFixed(1)},${sy(pt.v).toFixed(1)}`).join(" ");

        let yTicksSvg = "";
        for (let i = 0; i <= 4; i++) {
          const v = (yMax * i) / 4;
          yTicksSvg += `<text x="${pad.l - 6}" y="${sy(v) + 4}" text-anchor="end" font-size="10" fill="var(--ink-subtle)">${v.toFixed(0)}</text>`;
        }
        let xTicksSvg = "";
        for (let s = 40; s <= 160; s += 20) {
          xTicksSvg += `<text x="${sx(s)}" y="${H - pad.b + 14}" text-anchor="middle" font-size="10" fill="var(--ink-subtle)">${s}</text>`;
        }

        const xS = sx(S0);
        const yP = sy(price);
        const yI = sy(intrinsic);
        const y0 = sy(0);

        el.querySelector("#sim15-svg").innerHTML = `
          ${svgGrid(W, H, pad, 6, 4)}
          ${yTicksSvg}
          ${xTicksSvg}
          <line x1="${sx(K)}" y1="${pad.t}" x2="${sx(K)}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-dasharray="2 3" />
          <text x="${sx(K)}" y="${pad.t - 5}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">K=${K.toFixed(0)}</text>
          <polyline fill="none" stroke="var(--ink-subtle)" stroke-width="1.8" stroke-dasharray="5 4" points="${toPts(intrPts)}" />
          <polyline fill="none" stroke="var(--p2)" stroke-width="1.8" stroke-opacity="0.7" stroke-dasharray="3 3" points="${toPts(nearPts)}" />
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.8" points="${toPts(bsmPts)}" />
          <line x1="${xS}" y1="${y0}" x2="${xS}" y2="${yI}" stroke="var(--good)" stroke-width="5" stroke-opacity="0.75" />
          <line x1="${xS}" y1="${yI}" x2="${xS}" y2="${yP}" stroke="var(--p3)" stroke-width="5" stroke-opacity="0.85" />
          <circle cx="${xS}" cy="${yP}" r="5.5" fill="var(--p1)" stroke="var(--surface)" stroke-width="1.5" />
          <circle cx="${xS}" cy="${yI}" r="4" fill="var(--good)" />
          <g font-size="10" font-weight="600">
            <line x1="${pad.l + 8}" y1="13" x2="${pad.l + 24}" y2="13" stroke="var(--p1)" stroke-width="2.6" />
            <text x="${pad.l + 28}" y="16" fill="var(--p1)">BSM 价格 (T=${T.toFixed(2)})</text>
            <line x1="${pad.l + 150}" y1="13" x2="${pad.l + 166}" y2="13" stroke="var(--p2)" stroke-width="1.8" stroke-dasharray="3 3" />
            <text x="${pad.l + 170}" y="16" fill="var(--p2)">临近到期 (0.2T)</text>
            <line x1="${pad.l + 285}" y1="13" x2="${pad.l + 301}" y2="13" stroke="var(--ink-subtle)" stroke-width="1.8" stroke-dasharray="5 4" />
            <text x="${pad.l + 305}" y="16" fill="var(--ink-muted)">内在价值</text>
            <rect x="${pad.l + 365}" y="8" width="9" height="8" fill="var(--p3)" rx="2" />
            <text x="${pad.l + 378}" y="16" fill="var(--p3)">时间价值</text>
          </g>
          <text x="${pad.l + pw / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">标的资产现价 S0</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">期权理论价值</text>
        `;

        const moneyness =
          Math.abs(S0 - K) < 2
            ? "平值（ATM）"
            : isCall
              ? S0 > K
                ? "实值（ITM）"
                : "虚值（OTM）"
              : S0 < K
                ? "实值（ITM）"
                : "虚值（OTM）";

        const probLabel = isCall ? "N(d_2)" : "N(-d_2)";
        const probVal = isCall ? cur.Nd2 : cur.Nmd2;
        const deltaLabel = isCall ? "N(d_1)" : "N(-d_1)";
        const deltaVal = isCall ? cur.Nd1 : cur.Nmd1;

        el.querySelector("#sim15-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">BSM 理论价格</span><span class="kpi-num" style="color:var(--p1)">${price.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">内在价值</span><span class="kpi-num" style="color:var(--good)">${intrinsic.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">时间价值</span><span class="kpi-num" style="color:var(--p3)">${timeVal.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">\\(d_1\\) / \\(${deltaLabel}\\)</span><span class="kpi-num" style="font-size:0.9rem">${cur.d1.toFixed(2)} / ${deltaVal.toFixed(3)}</span></div>
          <div class="kpi-card"><span class="kpi-label">\\(d_2\\) / \\(${probLabel}\\)</span><span class="kpi-num" style="font-size:0.9rem">${cur.d2.toFixed(2)} / ${probVal.toFixed(3)}</span></div>
        `;

        el.querySelector("#sim15-ins").innerHTML =
          `<strong>状态与拆解：</strong>当前为<strong>${moneyness}</strong>${isCall ? "看涨" : "看跌"}期权。风险中性世界下的到期行权概率为 \\(${probLabel} = ${(probVal * 100).toFixed(1)}\\%\\)。${
            timeVal < 0
              ? "深度实值欧式看跌期权因贴现收益优势，其市场价可能低于立即行权内在价值，呈现负时间价值！"
              : "在平值 \\(S_0 = K\\) 附近时间价值最大；随着 \\(T\\) 缩短，蓝色曲线逐步向虚线（内在价值折线）塌缩。"
          }`;
        applyMath(el);
      }

      el.querySelector("#s15-call").addEventListener("click", () => {
        isCall = true;
        el.querySelector("#s15-call").classList.add("active");
        el.querySelector("#s15-put").classList.remove("active");
        update();
      });
      el.querySelector("#s15-put").addEventListener("click", () => {
        isCall = false;
        el.querySelector("#s15-put").classList.add("active");
        el.querySelector("#s15-call").classList.remove("active");
        update();
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // =========================================================================
  // Ch. 16: 员工股票期权（ESO）提前行权倍数与归属期估值器
  // =========================================================================
  window.OPT_SIMULATORS[16] = {
    title: "员工股票期权（ESO）提前行权倍数与归属期估值器",
    subtitle: "基于 Hull-White 二叉树模型，对比标准 BSM 价值与受归属期及提前行权倍数 M 约束的 ESO 修正价值（S0 = K = 100, r = 4%）",
    render(el) {
      const S0 = 100, K = 100, r = 0.04, q = 0.0;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim16-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim16-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s16-v", "归属期 \\(v\\)（年）", 0, 5, 0.5, 2.0, " 年")}
            ${sliderHtml("s16-T", "合约总期限 \\(T\\)（年）", 5, 12, 1, 10, " 年")}
            ${sliderHtml("s16-sig", "年化波动率 \\(\\sigma\\)", 15, 65, 1, 30, "%")}
            ${sliderHtml("s16-M", "提前行权倍数 \\(M\\)（\\(S \\ge M K\\)）", 1.2, 4.5, 0.1, 2.0, "x")}
            <div class="sim-insight" id="sim16-ins"></div>
          </div>
        </div>
      `;

      function update() {
        let v = parseFloat(el.querySelector("#s16-v").value);
        const T = parseFloat(el.querySelector("#s16-T").value);
        if (v >= T - 0.5) v = T - 0.5;
        const sigma = parseFloat(el.querySelector("#s16-sig").value) / 100;
        const M = parseFloat(el.querySelector("#s16-M").value);

        el.querySelector("#s16-v-val").textContent = v.toFixed(1) + " 年";
        el.querySelector("#s16-T-val").textContent = T.toFixed(0) + " 年";
        el.querySelector("#s16-sig-val").textContent = (sigma * 100).toFixed(0) + "%";
        el.querySelector("#s16-M-val").textContent = M.toFixed(1) + "x";

        const bsmVal = bsmGen(S0, K, r, q, sigma, T).call;
        const hwZeroExit = esoBinomial(S0, K, r, q, sigma, T, v, M, 0.0, 64);
        const hwWithExit = esoBinomial(S0, K, r, q, sigma, T, v, M, 0.05, 64);

        const mMin = 1.2, mMax = 4.6;
        const curveZero = [];
        const curveExit = [];
        for (let mv = mMin; mv <= mMax + 0.01; mv += 0.17) {
          curveZero.push({ m: mv, v: esoBinomial(S0, K, r, q, sigma, T, v, mv, 0.0, 48) });
          curveExit.push({ m: mv, v: esoBinomial(S0, K, r, q, sigma, T, v, mv, 0.05, 48) });
        }

        const yMax = Math.ceil((bsmVal * 1.15) / 10) * 10;
        const W = 560, H = 300, pad = { l: 50, r: 22, t: 28, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (m) => pad.l + ((m - mMin) / (mMax - mMin)) * pw;
        const sy = (val) => pad.t + ph - (val / yMax) * ph;
        const toPts = (arr) => arr.map((pt) => `${sx(pt.m).toFixed(1)},${sy(pt.v).toFixed(1)}`).join(" ");

        let yTicksSvg = "";
        for (let i = 0; i <= 4; i++) {
          const val = (yMax * i) / 4;
          yTicksSvg += `<text x="${pad.l - 6}" y="${sy(val) + 4}" text-anchor="end" font-size="10" fill="var(--ink-subtle)">${val.toFixed(0)}</text>`;
        }
        let xTicksSvg = "";
        for (let m = 1.5; m <= 4.5; m += 0.5) {
          xTicksSvg += `<text x="${sx(m)}" y="${H - pad.b + 14}" text-anchor="middle" font-size="10" fill="var(--ink-subtle)">${m.toFixed(1)}x</text>`;
        }

        el.querySelector("#sim16-svg").innerHTML = `
          ${svgGrid(W, H, pad, 6, 4)}
          ${yTicksSvg}
          ${xTicksSvg}
          <line x1="${pad.l}" y1="${sy(bsmVal)}" x2="${W - pad.r}" y2="${sy(bsmVal)}" stroke="var(--bad)" stroke-width="2" stroke-dasharray="6 4" />
          <text x="${W - pad.r - 4}" y="${sy(bsmVal) - 5}" text-anchor="end" font-size="10" font-weight="700" fill="var(--bad)">标准 BSM = ${bsmVal.toFixed(2)}</text>
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.8" points="${toPts(curveZero)}" />
          <polyline fill="none" stroke="var(--p2)" stroke-width="2.2" stroke-dasharray="5 3" points="${toPts(curveExit)}" />
          <line x1="${sx(M)}" y1="${pad.t}" x2="${sx(M)}" y2="${H - pad.b}" stroke="var(--p3)" stroke-width="1.3" stroke-dasharray="3 3" />
          <circle cx="${sx(M)}" cy="${sy(hwZeroExit)}" r="5.5" fill="var(--p1)" stroke="var(--surface)" stroke-width="1.5" />
          <circle cx="${sx(M)}" cy="${sy(hwWithExit)}" r="4.5" fill="var(--p2)" stroke="var(--surface)" stroke-width="1.2" />
          <g font-size="10" font-weight="600">
            <line x1="${pad.l + 8}" y1="13" x2="${pad.l + 24}" y2="13" stroke="var(--p1)" stroke-width="2.6" />
            <text x="${pad.l + 28}" y="16" fill="var(--p1)">Hull-White ESO (离职率 0%)</text>
            <line x1="${pad.l + 195}" y1="13" x2="${pad.l + 211}" y2="13" stroke="var(--p2)" stroke-width="2.2" stroke-dasharray="5 3" />
            <text x="${pad.l + 215}" y="16" fill="var(--p2)">含年离职率 5% 参考</text>
            <line x1="${pad.l + 345}" y1="13" x2="${pad.l + 361}" y2="13" stroke="var(--bad)" stroke-width="2" stroke-dasharray="5 3" />
            <text x="${pad.l + 365}" y="16" fill="var(--bad)">BSM 基准线</text>
          </g>
          <text x="${pad.l + pw / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">提前行权倍数 M (触发价 = M * K)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">期权估值</text>
        `;

        const discountPct = (1 - hwZeroExit / bsmVal) * 100;
        const discountExitPct = (1 - hwWithExit / bsmVal) * 100;
        el.querySelector("#sim16-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">标准 BSM 估值</span><span class="kpi-num" style="color:var(--bad)">${bsmVal.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">ESO (\\(e=0\\%\\))</span><span class="kpi-num" style="color:var(--p1)">${hwZeroExit.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">相对 BSM 折价</span><span class="kpi-num" style="color:var(--p3)">-${discountPct.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">含离职率 5% 估值</span><span class="kpi-num" style="color:var(--p2)">${hwWithExit.toFixed(2)}</span></div>
        `;

        el.querySelector("#sim16-ins").innerHTML =
          `<strong>模型解读：</strong>员工股票期权不可转让，且受风险厌恶影响往往在股价达到 \\(M K = ${(M * K).toFixed(0)}\\) 时便提前行权，放弃了剩余时间价值，因此比标准 BSM 折价 <strong>${discountPct.toFixed(1)}%</strong>（若考虑 5% 年离职率则折价达 <strong>${discountExitPct.toFixed(1)}%</strong>）。在 \\(e=0\\%\\) 时，适当拉长归属期 \\(v\\) 反而会限制员工过早行权，使期权价值回升！`;
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // =========================================================================
  // Ch. 17: 股指与货币期权（Garman-Kohlhagen）定价模拟器
  // =========================================================================
  window.OPT_SIMULATORS[17] = {
    title: "股指与货币期权（Garman-Kohlhagen）定价模拟器",
    subtitle: "切换股指期权（连续股息率 q）与外汇期权（外币无风险利率 rf），左图观察现价曲线，右图观察对 q / rf 的敏感度",
    render(el) {
      let mode = "index"; // "index" | "fx"
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim17-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim17-kpis"></div>
          </div>
          <div class="sim-controls">
            <div class="sim-presets" style="margin-bottom:2px">
              <button type="button" class="preset-btn active" id="s17-idx">股指期权（股息率 \\(q\\)）</button>
              <button type="button" class="preset-btn" id="s17-fx">外汇期权（外币利率 \\(r_f\\)）</button>
            </div>
            ${sliderHtml("s17-S", "标的现价 \\(S_0\\)", 60, 140, 1, 100, "")}
            ${sliderHtml("s17-K", "行权价 \\(K\\)", 60, 140, 1, 100, "")}
            ${sliderHtml("s17-r", "本币无风险利率 \\(r\\)", 0, 12, 0.5, 5, "%")}
            ${sliderHtml("s17-q", "连续股息率 \\(q\\)", 0, 12, 0.5, 3, "%")}
            ${sliderHtml("s17-sig", "年化波动率 \\(\\sigma\\)", 5, 60, 1, 20, "%")}
            ${sliderHtml("s17-T", "到期期限 \\(T\\)（年）", 0.1, 3.0, 0.1, 1.0, " 年")}
            <div class="sim-insight" id="sim17-ins"></div>
          </div>
        </div>
      `;

      function configureMode(newMode) {
        mode = newMode;
        const sEl = el.querySelector("#s17-S");
        const kEl = el.querySelector("#s17-K");
        const qLabel = el.querySelector('label[for="s17-q"]') || el.querySelector("#s17-q").closest(".control-row").querySelector(".control-label span");
        if (mode === "fx") {
          sEl.min = 0.8; sEl.max = 1.4; sEl.step = 0.01; sEl.value = 1.1;
          kEl.min = 0.8; kEl.max = 1.4; kEl.step = 0.01; kEl.value = 1.1;
          qLabel.innerHTML = "外币无风险利率 \\(r_f\\)";
          el.querySelector("#s17-sig").value = 12;
          el.querySelector("#s17-q").value = 3.5;
        } else {
          sEl.min = 60; sEl.max = 140; sEl.step = 1; sEl.value = 100;
          kEl.min = 60; kEl.max = 140; kEl.step = 1; kEl.value = 100;
          qLabel.innerHTML = "连续股息率 \\(q\\)";
          el.querySelector("#s17-sig").value = 20;
          el.querySelector("#s17-q").value = 3.0;
        }
        el.querySelector("#s17-idx").classList.toggle("active", mode === "index");
        el.querySelector("#s17-fx").classList.toggle("active", mode === "fx");
        update();
      }

      function update() {
        const isFx = mode === "fx";
        const S0 = parseFloat(el.querySelector("#s17-S").value);
        const K = parseFloat(el.querySelector("#s17-K").value);
        const r = parseFloat(el.querySelector("#s17-r").value) / 100;
        const q = parseFloat(el.querySelector("#s17-q").value) / 100;
        const sigma = parseFloat(el.querySelector("#s17-sig").value) / 100;
        const T = parseFloat(el.querySelector("#s17-T").value);
        const dec = isFx ? 4 : 2;
        const qName = isFx ? "r_f" : "q";
        const qAscii = isFx ? "rf" : "q";

        el.querySelector("#s17-S-val").textContent = isFx ? S0.toFixed(2) : S0.toFixed(0);
        el.querySelector("#s17-K-val").textContent = isFx ? K.toFixed(2) : K.toFixed(0);
        el.querySelector("#s17-r-val").textContent = (r * 100).toFixed(1) + "%";
        el.querySelector("#s17-q-val").textContent = (q * 100).toFixed(1) + "%";
        el.querySelector("#s17-sig-val").textContent = (sigma * 100).toFixed(0) + "%";
        el.querySelector("#s17-T-val").textContent = T.toFixed(1) + " 年";

        const cur = bsmGen(S0, K, r, q, sigma, T);
        const fwd = S0 * Math.exp((r - q) * T);

        // Dual panel layout inside 560x300
        const Lx = 46, Ly = 36, Lpw = 236, Lph = 216;
        const Rx = 332, Ry = 36, Rpw = 210, Rph = 216;

        // Left chart: Call & Put vs S0
        const sMin = isFx ? 0.8 : 60;
        const sMax = isFx ? 1.4 : 140;
        const lCallPts = [], lPutPts = [];
        let lMax = isFx ? 0.15 : 25;
        const nSteps = 40;
        for (let i = 0; i <= nSteps; i++) {
          const s = sMin + ((sMax - sMin) * i) / nSteps;
          const res = bsmGen(s, K, r, q, sigma, T);
          lCallPts.push({ x: s, y: res.call });
          lPutPts.push({ x: s, y: res.put });
          lMax = Math.max(lMax, res.call, res.put);
        }
        lMax = lMax * 1.1;
        const lsx = (s) => Lx + ((s - sMin) / (sMax - sMin)) * Lpw;
        const lsy = (v) => Ly + Lph - (v / lMax) * Lph;
        const toLPts = (arr) => arr.map((pt) => `${lsx(pt.x).toFixed(1)},${lsy(pt.y).toFixed(1)}`).join(" ");

        // Right chart: Call & Put vs q/rf (0% to 12%)
        const qMin = 0, qMax = 0.12;
        const rCallPts = [], rPutPts = [];
        let rMax = isFx ? 0.05 : 10;
        for (let i = 0; i <= 36; i++) {
          const qi = qMin + ((qMax - qMin) * i) / 36;
          const res = bsmGen(S0, K, r, qi, sigma, T);
          rCallPts.push({ x: qi, y: res.call });
          rPutPts.push({ x: qi, y: res.put });
          rMax = Math.max(rMax, res.call, res.put);
        }
        rMax = rMax * 1.15;
        const rsx = (qv) => Rx + ((qv - qMin) / (qMax - qMin)) * Rpw;
        const rsy = (v) => Ry + Rph - (v / rMax) * Rph;
        const toRPts = (arr) => arr.map((pt) => `${rsx(pt.x).toFixed(1)},${rsy(pt.y).toFixed(1)}`).join(" ");

        let lTicks = "";
        for (let i = 0; i <= 4; i++) {
          const yv = (lMax * i) / 4;
          lTicks += `<text x="${Lx - 5}" y="${lsy(yv) + 3}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${isFx ? yv.toFixed(2) : yv.toFixed(0)}</text>`;
          const xv = sMin + ((sMax - sMin) * i) / 4;
          lTicks += `<text x="${lsx(xv)}" y="${Ly + Lph + 13}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${isFx ? xv.toFixed(2) : xv.toFixed(0)}</text>`;
        }

        let rTicks = "";
        for (let i = 0; i <= 4; i++) {
          const yv = (rMax * i) / 4;
          rTicks += `<text x="${Rx - 5}" y="${rsy(yv) + 3}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${isFx ? yv.toFixed(2) : yv.toFixed(0)}</text>`;
          const xv = (qMax * i) / 4;
          rTicks += `<text x="${rsx(xv)}" y="${Ry + Rph + 13}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${(xv * 100).toFixed(0)}%</text>`;
        }

        el.querySelector("#sim17-svg").innerHTML = `
          ${svgSubGrid(Lx, Ly, Lpw, Lph, 4, 4)}
          ${svgSubGrid(Rx, Ry, Rpw, Rph, 4, 4)}
          ${lTicks}
          ${rTicks}
          <text x="${Lx + Lpw / 2}" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Call 与 Put 价格 vs 现价 S0</text>
          <text x="${Rx + Rpw / 2}" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">对 ${qAscii} 的敏感度曲线</text>

          <line x1="${lsx(S0)}" y1="${Ly}" x2="${lsx(S0)}" y2="${Ly + Lph}" stroke="var(--p3)" stroke-dasharray="3 3" />
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.4" points="${toLPts(lCallPts)}" />
          <polyline fill="none" stroke="var(--bad)" stroke-width="2.4" points="${toLPts(lPutPts)}" />
          <circle cx="${lsx(S0)}" cy="${lsy(cur.call)}" r="4.5" fill="var(--p1)" />
          <circle cx="${lsx(S0)}" cy="${lsy(cur.put)}" r="4.5" fill="var(--bad)" />

          <line x1="${rsx(q)}" y1="${Ry}" x2="${rsx(q)}" y2="${Ry + Rph}" stroke="var(--p3)" stroke-dasharray="3 3" />
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.4" points="${toRPts(rCallPts)}" />
          <polyline fill="none" stroke="var(--bad)" stroke-width="2.4" points="${toRPts(rPutPts)}" />
          <circle cx="${rsx(q)}" cy="${rsy(cur.call)}" r="4.5" fill="var(--p1)" />
          <circle cx="${rsx(q)}" cy="${rsy(cur.put)}" r="4.5" fill="var(--bad)" />

          <g font-size="10" font-weight="600">
            <line x1="185" y1="286" x2="205" y2="286" stroke="var(--p1)" stroke-width="2.5" />
            <text x="210" y="290" fill="var(--p1)">看涨期权 (Call)</text>
            <line x1="305" y1="286" x2="325" y2="286" stroke="var(--bad)" stroke-width="2.5" />
            <text x="330" y="290" fill="var(--bad)">看跌期权 (Put)</text>
          </g>
          <text x="${Lx + Lpw / 2}" y="${Ly + Lph + 27}" text-anchor="middle" font-size="10" fill="var(--ink-muted)">现价 S0</text>
          <text x="${Rx + Rpw / 2}" y="${Ry + Rph + 27}" text-anchor="middle" font-size="10" fill="var(--ink-muted)">${isFx ? "外币利率 rf" : "股息率 q"}</text>
        `;

        el.querySelector("#sim17-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">Call 价格</span><span class="kpi-num" style="color:var(--p1)">${cur.call.toFixed(dec)}</span></div>
          <div class="kpi-card"><span class="kpi-label">Put 价格</span><span class="kpi-num" style="color:var(--bad)">${cur.put.toFixed(dec)}</span></div>
          <div class="kpi-card"><span class="kpi-label">远期价格 \\(F_0\\)</span><span class="kpi-num" style="color:var(--p2)">${fwd.toFixed(dec)}</span></div>
          <div class="kpi-card"><span class="kpi-label">利差/漂移 \\(r - ${qName}\\)</span><span class="kpi-num">${((r - q) * 100).toFixed(1)}%</span></div>
        `;

        el.querySelector("#sim17-ins").innerHTML = isFx
          ? `<strong>Garman-Kohlhagen 核心洞察：</strong>外币犹如支付连续股息率 \\(q = r_f\\) 的股票。随着外币利率 \\(r_f\\) 上升，远期汇率 \\(F_0 = S_0 e^{(r-r_f)T}\\) 下滑，右图中 <strong>Call 价格单调下降、Put 价格单调上升</strong>，并在 \\(r_f\\) 接近 \\(r\\) 时贴近平价均衡！`
          : `<strong>Merton 连续股息模型洞察：</strong>股指除息会降低持有现货的资本利得期望。随着股息率 \\(q\\) 提高，\\(e^{-qT}\\) 折减了现货端现值，右图中 <strong>Call 单调下降而 Put 单调上升</strong>；这与外汇期权把 \\(q\\) 替换为 \\(r_f\\) 在数学上完全等价！`;
        applyMath(el);
      }

      el.querySelector("#s17-idx").addEventListener("click", () => configureMode("index"));
      el.querySelector("#s17-fx").addEventListener("click", () => configureMode("fx"));
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // =========================================================================
  // Ch. 18: 期货期权与 Black-76 模型定价器
  // =========================================================================
  window.OPT_SIMULATORS[18] = {
    title: "期货期权与 Black-76 模型定价器",
    subtitle: "调整期货价格、行权价、利率、波动率与期限，对比欧式 Black-76 价格与美式提前行权价值差异（二叉树 60 步）",
    render(el) {
      let isCall = true;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim18-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim18-kpis"></div>
          </div>
          <div class="sim-controls">
            <div class="sim-presets" style="margin-bottom:2px">
              <button type="button" class="preset-btn active" id="s18-call">看涨期货期权 (Call)</button>
              <button type="button" class="preset-btn" id="s18-put">看跌期货期权 (Put)</button>
            </div>
            ${sliderHtml("s18-F", "期货现价 \\(F_0\\)", 50, 150, 1, 100, "")}
            ${sliderHtml("s18-K", "行权价 \\(K\\)", 60, 140, 1, 100, "")}
            ${sliderHtml("s18-r", "无风险利率 \\(r\\)", 0, 12, 0.5, 6, "%")}
            ${sliderHtml("s18-sig", "期货波动率 \\(\\sigma\\)", 5, 70, 1, 25, "%")}
            ${sliderHtml("s18-T", "到期期限 \\(T\\)（年）", 0.1, 3.0, 0.1, 1.0, " 年")}
            <div class="sim-insight" id="sim18-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const F0 = parseFloat(el.querySelector("#s18-F").value);
        const K = parseFloat(el.querySelector("#s18-K").value);
        const r = parseFloat(el.querySelector("#s18-r").value) / 100;
        const sigma = parseFloat(el.querySelector("#s18-sig").value) / 100;
        const T = parseFloat(el.querySelector("#s18-T").value);

        el.querySelector("#s18-F-val").textContent = F0.toFixed(0);
        el.querySelector("#s18-K-val").textContent = K.toFixed(0);
        el.querySelector("#s18-r-val").textContent = (r * 100).toFixed(1) + "%";
        el.querySelector("#s18-sig-val").textContent = (sigma * 100).toFixed(0) + "%";
        el.querySelector("#s18-T-val").textContent = T.toFixed(1) + " 年";

        // Black-76 corresponds to bsmGen with S = F0, q = r
        const curEuro = bsmGen(F0, K, r, r, sigma, T);
        const euroVal = isCall ? curEuro.call : curEuro.put;
        const amerVal = americanFuturesOption(F0, K, r, sigma, T, isCall, 60);
        const earlyPrem = Math.max(0, amerVal - euroVal);
        const intrinsic = isCall ? Math.max(F0 - K, 0) : Math.max(K - F0, 0);

        const fMin = 50, fMax = 150;
        const euroPts = [], amerPts = [], intrPts = [], diffPts = [];
        let yMax = 40;
        for (let f = fMin; f <= fMax; f += 2.5) {
          const er = bsmGen(f, K, r, r, sigma, T);
          const ev = isCall ? er.call : er.put;
          const av = americanFuturesOption(f, K, r, sigma, T, isCall, 44);
          const iv = isCall ? Math.max(f - K, 0) : Math.max(K - f, 0);
          euroPts.push({ f, v: ev });
          amerPts.push({ f, v: av });
          intrPts.push({ f, v: iv });
          diffPts.push({ f, v: Math.max(0, av - ev) });
          yMax = Math.max(yMax, av, iv);
        }
        yMax = Math.ceil((yMax * 1.12) / 10) * 10;

        const W = 560, H = 300, pad = { l: 48, r: 22, t: 28, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (f) => pad.l + ((f - fMin) / (fMax - fMin)) * pw;
        const sy = (v) => pad.t + ph - (v / yMax) * ph;
        const toPts = (arr) => arr.map((pt) => `${sx(pt.f).toFixed(1)},${sy(pt.v).toFixed(1)}`).join(" ");

        // Shaded area between American and European curves
        const shadeTop = amerPts.map((pt) => `${sx(pt.f).toFixed(1)},${sy(pt.v).toFixed(1)}`).join(" ");
        const shadeBot = euroPts
          .slice()
          .reverse()
          .map((pt) => `${sx(pt.f).toFixed(1)},${sy(pt.v).toFixed(1)}`)
          .join(" ");

        let yTicksSvg = "";
        for (let i = 0; i <= 4; i++) {
          const v = (yMax * i) / 4;
          yTicksSvg += `<text x="${pad.l - 6}" y="${sy(v) + 4}" text-anchor="end" font-size="10" fill="var(--ink-subtle)">${v.toFixed(0)}</text>`;
        }
        let xTicksSvg = "";
        for (let f = 50; f <= 150; f += 20) {
          xTicksSvg += `<text x="${sx(f)}" y="${H - pad.b + 14}" text-anchor="middle" font-size="10" fill="var(--ink-subtle)">${f}</text>`;
        }

        el.querySelector("#sim18-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 4)}
          ${yTicksSvg}
          ${xTicksSvg}
          <polygon points="${shadeTop} ${shadeBot}" fill="var(--p3)" fill-opacity="0.28" />
          <polyline fill="none" stroke="var(--ink-subtle)" stroke-width="1.6" stroke-dasharray="4 4" points="${toPts(intrPts)}" />
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.5" points="${toPts(euroPts)}" />
          <polyline fill="none" stroke="var(--p3)" stroke-width="2.5" points="${toPts(amerPts)}" />
          <line x1="${sx(F0)}" y1="${pad.t}" x2="${sx(F0)}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-dasharray="2 3" />
          <circle cx="${sx(F0)}" cy="${sy(amerVal)}" r="5" fill="var(--p3)" stroke="var(--surface)" stroke-width="1.4" />
          <circle cx="${sx(F0)}" cy="${sy(euroVal)}" r="5" fill="var(--p1)" stroke="var(--surface)" stroke-width="1.4" />
          <g font-size="10" font-weight="600">
            <line x1="${pad.l + 8}" y1="13" x2="${pad.l + 24}" y2="13" stroke="var(--p3)" stroke-width="2.5" />
            <text x="${pad.l + 28}" y="16" fill="var(--p3)">美式期货期权</text>
            <line x1="${pad.l + 122}" y1="13" x2="${pad.l + 138}" y2="13" stroke="var(--p1)" stroke-width="2.5" />
            <text x="${pad.l + 142}" y="16" fill="var(--p1)">欧式 Black-76</text>
            <rect x="${pad.l + 238}" y="8" width="12" height="9" fill="var(--p3)" fill-opacity="0.35" rx="2" />
            <text x="${pad.l + 254}" y="16" fill="var(--ink-muted)">提前行权溢价区</text>
            <line x1="${pad.l + 352}" y1="13" x2="${pad.l + 368}" y2="13" stroke="var(--ink-subtle)" stroke-width="1.6" stroke-dasharray="4 3" />
            <text x="${pad.l + 372}" y="16" fill="var(--ink-muted)">内在价值</text>
          </g>
          <text x="${pad.l + pw / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">期货价格 F0</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">期权价格</text>
        `;

        el.querySelector("#sim18-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">欧式 Black-76</span><span class="kpi-num" style="color:var(--p1)">${euroVal.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">美式期货期权</span><span class="kpi-num" style="color:var(--p3)">${amerVal.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">提前行权溢价</span><span class="kpi-num" style="color:var(--bad)">+${earlyPrem.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">内在价值</span><span class="kpi-num">${intrinsic.toFixed(2)}</span></div>
        `;

        el.querySelector("#sim18-ins").innerHTML =
          `<strong>核心直觉：</strong>在 Black-76 模型中，期货的风险中性漂移率为 0（相当于现货模型中令 \\(q = r\\)）。与无股息股票看涨期权不同，<strong>深度实值的美式期货看涨期权也存在提前行权价值</strong>——因为提前行权可立刻获得现金收益 \\(F_0 - K\\) 并赚取无风险利息（利率 \\(r\\) 越高、期限 \\(T\\) 越长，图中橙色阴影区越宽）！`;
        applyMath(el);
      }

      el.querySelector("#s18-call").addEventListener("click", () => {
        isCall = true;
        el.querySelector("#s18-call").classList.add("active");
        el.querySelector("#s18-put").classList.remove("active");
        update();
      });
      el.querySelector("#s18-put").addEventListener("click", () => {
        isCall = false;
        el.querySelector("#s18-put").classList.add("active");
        el.querySelector("#s18-call").classList.remove("active");
        update();
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // =========================================================================
  // Ch. 19: 希腊字母全景观浏览器（Delta / Gamma / Vega / Theta / Rho）
  // =========================================================================
  window.OPT_SIMULATORS[19] = {
    title: "希腊字母全景观浏览器（Delta / Gamma / Vega / Theta / Rho）",
    subtitle: "切换希腊字母与期权方向，拖动标的价格、行权价、波动率、期限与利率，直观观察风险敞口随现价 S0 的非线性形态",
    render(el) {
      let greek = "delta"; // delta | gamma | vega | theta | rho
      let isCall = true;

      const greekMeta = {
        delta: {
          label: "Delta",
          yTitle: "Delta",
          color: "var(--p1)",
          calc: (res, call) => (call ? res.deltaC : res.deltaP),
          desc: "衡量标的现价变动 1 单位时，期权价格的一阶变动。看涨期权介于 0 到 1 之间，看跌期权介于 -1 到 0 之间。",
        },
        gamma: {
          label: "Gamma",
          yTitle: "Gamma",
          color: "var(--p2)",
          calc: (res) => res.gamma,
          desc: "衡量 Delta 对标的现价的二阶曲率。看涨与看跌期权的 Gamma 完全相同，在平值附近且临近到期时急剧飙升！",
        },
        vega: {
          label: "Vega (每 1%)",
          yTitle: "Vega (/1% vol)",
          color: "var(--p4)",
          calc: (res) => res.vega / 100,
          desc: "衡量波动率变动 1 个百分点时期权价格的变动。看涨与看跌期权的 Vega 完全相同，且平值处、期限较长时最大。",
        },
        theta: {
          label: "Theta (每日)",
          yTitle: "Theta (/day)",
          color: "var(--bad)",
          calc: (res, call) => (call ? res.thetaC : res.thetaP) / 365,
          desc: "衡量每经过 1 个自然日，期权时间价值的衰减（通常为负）。平值期权临近到期时 Theta 衰减最为剧烈。",
        },
        rho: {
          label: "Rho (每 1%)",
          yTitle: "Rho (/1% rate)",
          color: "var(--p3)",
          calc: (res, call) => (call ? res.rhoC : res.rhoP) / 100,
          desc: "衡量无风险利率变动 1 个百分点时期权价格的变动。看涨期权为正，看跌期权为负，期限越长绝对值越大。",
        },
      };

      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-presets" style="margin-bottom:8px">
              <button type="button" class="preset-btn active" data-g="delta">Delta</button>
              <button type="button" class="preset-btn" data-g="gamma">Gamma</button>
              <button type="button" class="preset-btn" data-g="vega">Vega</button>
              <button type="button" class="preset-btn" data-g="theta">Theta</button>
              <button type="button" class="preset-btn" data-g="rho">Rho</button>
            </div>
            <div class="sim-svg-box"><svg id="sim19-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim19-kpis"></div>
          </div>
          <div class="sim-controls">
            <div class="sim-presets" style="margin-bottom:2px">
              <button type="button" class="preset-btn active" id="s19-call">看涨期权 (Call)</button>
              <button type="button" class="preset-btn" id="s19-put">看跌期权 (Put)</button>
            </div>
            ${sliderHtml("s19-S", "当前标的现价 \\(S_0\\)", 50, 150, 1, 100, "")}
            ${sliderHtml("s19-K", "行权价 \\(K\\)", 60, 140, 1, 100, "")}
            ${sliderHtml("s19-sig", "年化波动率 \\(\\sigma\\)", 5, 80, 1, 25, "%")}
            ${sliderHtml("s19-T", "剩余期限 \\(T\\)（年）", 0.05, 3.0, 0.05, 0.5, " 年")}
            ${sliderHtml("s19-r", "无风险利率 \\(r\\)", 0, 12, 0.5, 5, "%")}
            <div class="sim-insight" id="sim19-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const S0 = parseFloat(el.querySelector("#s19-S").value);
        const K = parseFloat(el.querySelector("#s19-K").value);
        const sigma = parseFloat(el.querySelector("#s19-sig").value) / 100;
        const T = parseFloat(el.querySelector("#s19-T").value);
        const r = parseFloat(el.querySelector("#s19-r").value) / 100;

        el.querySelector("#s19-S-val").textContent = S0.toFixed(0);
        el.querySelector("#s19-K-val").textContent = K.toFixed(0);
        el.querySelector("#s19-sig-val").textContent = (sigma * 100).toFixed(0) + "%";
        el.querySelector("#s19-T-val").textContent = T.toFixed(2) + " 年";
        el.querySelector("#s19-r-val").textContent = (r * 100).toFixed(1) + "%";

        const meta = greekMeta[greek];
        const curRes = bsmGen(S0, K, r, 0, sigma, T);
        const curVal = meta.calc(curRes, isCall);

        const sMin = 40, sMax = 160;
        const pts = [];
        let yMin = Infinity, yMax = -Infinity;
        for (let s = sMin; s <= sMax; s += 1.5) {
          const res = bsmGen(s, K, r, 0, sigma, T);
          const v = meta.calc(res, isCall);
          pts.push({ s, v });
          yMin = Math.min(yMin, v);
          yMax = Math.max(yMax, v);
        }

        // Ensure clean axis padding and include 0 line when sensible
        if (greek === "delta") {
          yMin = isCall ? 0 : -1;
          yMax = isCall ? 1 : 0;
        } else {
          if (yMin > 0) yMin = 0;
          if (yMax < 0) yMax = 0;
          const span = Math.max(yMax - yMin, 1e-4);
          yMax += span * 0.14;
          if (yMin < 0) yMin -= span * 0.1;
        }

        const W = 560, H = 300, pad = { l: 56, r: 24, t: 28, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (s) => pad.l + ((s - sMin) / (sMax - sMin)) * pw;
        const sy = (v) => pad.t + ph - ((v - yMin) / (yMax - yMin)) * ph;
        const toPts = (arr) => arr.map((pt) => `${sx(pt.s).toFixed(1)},${sy(pt.v).toFixed(1)}`).join(" ");

        const fmtTick = (v) => {
          if (Math.abs(v) < 0.0005) return "0";
          if (greek === "gamma") return v.toFixed(3);
          return v.toFixed(2);
        };

        let yTicksSvg = "";
        for (let i = 0; i <= 4; i++) {
          const v = yMin + ((yMax - yMin) * i) / 4;
          yTicksSvg += `<text x="${pad.l - 6}" y="${sy(v) + 4}" text-anchor="end" font-size="10" fill="var(--ink-subtle)">${fmtTick(v)}</text>`;
        }
        let xTicksSvg = "";
        for (let s = 40; s <= 160; s += 20) {
          xTicksSvg += `<text x="${sx(s)}" y="${H - pad.b + 14}" text-anchor="middle" font-size="10" fill="var(--ink-subtle)">${s}</text>`;
        }

        const zeroLine =
          yMin < 0 && yMax > 0
            ? `<line x1="${pad.l}" y1="${sy(0)}" x2="${W - pad.r}" y2="${sy(0)}" stroke="var(--ink-subtle)" stroke-width="1.2" />`
            : "";

        const curFmt = greek === "gamma" ? curVal.toFixed(4) : curVal.toFixed(3);
        const labelAlign = S0 > 125 ? "end" : "start";
        const labelDx = S0 > 125 ? -8 : 8;

        el.querySelector("#sim19-svg").innerHTML = `
          ${svgGrid(W, H, pad, 6, 4)}
          ${zeroLine}
          ${yTicksSvg}
          ${xTicksSvg}
          <line x1="${sx(K)}" y1="${pad.t}" x2="${sx(K)}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-dasharray="2 3" />
          <text x="${sx(K)}" y="${pad.t - 6}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">K=${K.toFixed(0)}</text>
          <polyline fill="none" stroke="${meta.color}" stroke-width="2.8" points="${toPts(pts)}" />
          <line x1="${sx(S0)}" y1="${pad.t}" x2="${sx(S0)}" y2="${H - pad.b}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3" />
          <circle cx="${sx(S0)}" cy="${sy(curVal)}" r="6" fill="${meta.color}" stroke="var(--surface)" stroke-width="1.8" />
          <text x="${sx(S0) + labelDx}" y="${clamp(sy(curVal) - 8, pad.t + 12, H - pad.b - 6)}" text-anchor="${labelAlign}" font-size="11" font-weight="800" fill="${meta.color}">S0=${S0.toFixed(0)}: ${curFmt}</text>
          <text x="${pad.l + pw / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">标的现价 S0</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">${meta.yTitle}</text>
        `;

        const dVal = isCall ? curRes.deltaC : curRes.deltaP;
        const thVal = (isCall ? curRes.thetaC : curRes.thetaP) / 365;
        const rhVal = (isCall ? curRes.rhoC : curRes.rhoP) / 100;
        const hi = (g) => (greek === g ? 'style="border-color:var(--accent);background:var(--accent-soft)"' : "");

        el.querySelector("#sim19-kpis").innerHTML = `
          <div class="kpi-card" ${hi("delta")}><span class="kpi-label">Delta</span><span class="kpi-num">${dVal.toFixed(3)}</span></div>
          <div class="kpi-card" ${hi("gamma")}><span class="kpi-label">Gamma</span><span class="kpi-num">${curRes.gamma.toFixed(4)}</span></div>
          <div class="kpi-card" ${hi("vega")}><span class="kpi-label">Vega (1%)</span><span class="kpi-num">${(curRes.vega / 100).toFixed(3)}</span></div>
          <div class="kpi-card" ${hi("theta")}><span class="kpi-label">Theta (日)</span><span class="kpi-num">${thVal.toFixed(3)}</span></div>
          <div class="kpi-card" ${hi("rho")}><span class="kpi-label">Rho (1%)</span><span class="kpi-num">${rhVal.toFixed(3)}</span></div>
        `;

        el.querySelector("#sim19-ins").innerHTML =
          `<strong>${meta.label} 风险直觉：</strong>${meta.desc}（当前 \\(S_0 = ${S0.toFixed(0)},\\; K = ${K.toFixed(0)},\\; T = ${T.toFixed(2)}\\) 年，${isCall ? "看涨期权" : "看跌期权"}）`;
        applyMath(el);
      }

      el.querySelectorAll("[data-g]").forEach((btn) => {
        btn.addEventListener("click", () => {
          greek = btn.getAttribute("data-g");
          el.querySelectorAll("[data-g]").forEach((b) => b.classList.toggle("active", b === btn));
          update();
        });
      });
      el.querySelector("#s19-call").addEventListener("click", () => {
        isCall = true;
        el.querySelector("#s19-call").classList.add("active");
        el.querySelector("#s19-put").classList.remove("active");
        update();
      });
      el.querySelector("#s19-put").addEventListener("click", () => {
        isCall = false;
        el.querySelector("#s19-put").classList.add("active");
        el.querySelector("#s19-call").classList.remove("active");
        update();
      });
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };
})();
