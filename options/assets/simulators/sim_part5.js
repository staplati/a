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

  // Standard normal PDF & CDF (Abramowitz & Stegun)
  function normPDF(x) {
    return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
  }

  function normCDF(x) {
    const sign = x < 0 ? -1 : 1;
    const ax = Math.abs(x) / Math.SQRT2;
    const t = 1.0 / (1.0 + 0.3275911 * ax);
    const y =
      1.0 -
      (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
        0.254829592) *
        t) *
        Math.exp(-ax * ax);
    return 0.5 * (1.0 + sign * y);
  }

  function bsCallPrice(S, K, r, sigma, T) {
    if (T <= 1e-8) return Math.max(S - K, 0);
    if (sigma <= 1e-8) return Math.max(S - K * Math.exp(-r * T), 0);
    const sqT = Math.sqrt(T);
    const d1 = (Math.log(S / K) + (r + 0.5 * sigma * sigma) * T) / (sigma * sqT);
    const d2 = d1 - sigma * sqT;
    return S * normCDF(d1) - K * Math.exp(-r * T) * normCDF(d2);
  }

  function impliedVolBS(price, S, K, r, T) {
    const lower = Math.max(S - K * Math.exp(-r * T), 0);
    if (price <= lower + 1e-9) return 0.01;
    let lo = 0.005, hi = 2.0;
    for (let i = 0; i < 42; i++) {
      const mid = 0.5 * (lo + hi);
      const p = bsCallPrice(S, K, r, mid, T);
      if (p < price) lo = mid;
      else hi = mid;
    }
    return 0.5 * (lo + hi);
  }

  function black76(F, K, sigma, T, isCall) {
    if (T <= 1e-8 || sigma <= 1e-8) {
      return isCall ? Math.max(F - K, 0) : Math.max(K - F, 0);
    }
    const sqT = Math.sqrt(T);
    const d1 = (Math.log(F / K) + 0.5 * sigma * sigma * T) / (sigma * sqT);
    const d2 = d1 - sigma * sqT;
    if (isCall) {
      return { price: F * normCDF(d1) - K * normCDF(d2), d1, d2, delta: normCDF(d1) };
    }
    return { price: K * normCDF(-d2) - F * normCDF(-d1), d1, d2, delta: -normCDF(-d1) };
  }

  // Deterministic PRNG (Mulberry32) + Box-Muller normals
  function seededNormals(seed, count) {
    let a = seed >>> 0;
    function rand() {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    const out = [];
    for (let i = 0; i < count; i += 2) {
      const u1 = Math.max(rand(), 1e-9);
      const u2 = rand();
      const mag = Math.sqrt(-2.0 * Math.log(u1));
      out.push(mag * Math.cos(2 * Math.PI * u2));
      if (out.length < count) out.push(mag * Math.sin(2 * Math.PI * u2));
    }
    return out;
  }

  // Complex arithmetic helpers for Heston characteristic function
  function cAdd(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function cSub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function cMul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
  function cDiv(a, b) {
    const den = b[0] * b[0] + b[1] * b[1];
    return [(a[0] * b[0] + a[1] * b[1]) / den, (a[1] * b[0] - a[0] * b[1]) / den];
  }
  function cExp(a) {
    const ea = Math.exp(Math.max(Math.min(a[0], 60), -60));
    return [ea * Math.cos(a[1]), ea * Math.sin(a[1])];
  }
  function cLog(a) {
    return [0.5 * Math.log(Math.max(a[0] * a[0] + a[1] * a[1], 1e-30)), Math.atan2(a[1], a[0])];
  }
  function cSqrt(a) {
    const r = Math.hypot(a[0], a[1]);
    const theta = Math.atan2(a[1], a[0]);
    const sr = Math.sqrt(r);
    return [sr * Math.cos(theta / 2), sr * Math.sin(theta / 2)];
  }

  // Little Heston Trap call price
  function hestonCall(S, K, r, T, v0, kappa, theta, xi, rho) {
    const x0 = Math.log(S);
    const lnK = Math.log(K);
    const uMax = 65;
    const steps = 160;
    const du = uMax / steps;

    function charFunc(u, j) {
      const b = j === 1 ? kappa - rho * xi : kappa;
      const uShift = j === 1 ? 0.5 : -0.5;
      const iu = [0, u];
      const xi2 = xi * xi;
      const rs = cSub([b, 0], cMul([rho * xi, 0], iu)); // b - rho*xi*i*u
      const d = cSqrt(cSub(cMul(rs, rs), [-xi2 * u * u, xi2 * 2 * uShift * u]));
      // Little Heston Trap: g = (rs - d) / (rs + d)
      const num = cSub(rs, d);
      const den = cAdd(rs, d);
      const g = cDiv(num, den);
      const emdT = cExp([-d[0] * T, -d[1] * T]);
      const oneMinusG = cSub([1, 0], g);
      const oneMinusGE = cSub([1, 0], cMul(g, emdT));

      const termC1 = cMul([0, r * u * T], [1, 0]);
      const termC2 = cMul(
        [(kappa * theta) / xi2, 0],
        cSub(cMul(num, [T, 0]), cMul([2, 0], cLog(cDiv(oneMinusGE, oneMinusG))))
      );
      const C = cAdd(termC1, termC2);
      const D = cMul(cDiv(num, [xi2, 0]), cDiv(cSub([1, 0], emdT), oneMinusGE));

      const expo = cAdd(cAdd(C, cMul(D, [v0, 0])), [0, u * x0]);
      return cExp(expo);
    }

    let p1Int = 0, p2Int = 0;
    for (let k = 0; k < steps; k++) {
      const u = (k + 0.5) * du;
      const eNeg = [Math.cos(u * lnK), -Math.sin(u * lnK)];
      const cf1 = charFunc(u, 1);
      const cf2 = charFunc(u, 2);
      const z1 = cMul(eNeg, cf1);
      const z2 = cMul(eNeg, cf2);
      // Re(z / (i*u)) = Im(z) / u
      p1Int += (z1[1] / u) * du;
      p2Int += (z2[1] / u) * du;
    }
    const P1 = 0.5 + p1Int / Math.PI;
    const P2 = 0.5 + p2Int / Math.PI;
    const price = S * P1 - K * Math.exp(-r * T) * P2;
    return Math.max(price, Math.max(S - K * Math.exp(-r * T), 0));
  }

  function mertonCall(S, K, r, T, sigma0, lambda, muJ, sigmaJ) {
    const k = Math.exp(muJ + 0.5 * sigmaJ * sigmaJ) - 1;
    const lamPrime = lambda * (1 + k);
    let price = 0;
    let fact = 1;
    for (let n = 0; n <= 18; n++) {
      if (n > 0) fact *= n;
      const w = (Math.exp(-lamPrime * T) * Math.pow(lamPrime * T, n)) / fact;
      const sigmaN = Math.sqrt(sigma0 * sigma0 + (n * sigmaJ * sigmaJ) / T);
      const rN = r - lambda * k + (n * Math.log(1 + k)) / T;
      price += w * bsCallPrice(S, K, rN, sigmaN, T);
    }
    return price;
  }

  // =========================================================================
  // Ch. 26: Exotic Options Payoff Comparator
  // =========================================================================
  window.OPT_SIMULATORS[26] = {
    title: "奇异期权到期收益对比器（障碍/亚式/回望 vs 普通欧式）",
    subtitle: "切换奇异期权类型并调整执行价、障碍价、波动率与期限，直观观察路径依赖特性对到期收益的影响",
    render(el) {
      let optType = "uo_call";
      let seed = 168;
      const S0 = 100;
      const r = 0.03;
      const N = 80;

      const meta = {
        uo_call: { label: "向上敲出看涨", isCall: true, usesBarrier: true, defH: 126 },
        di_put: { label: "向下敲入看跌", isCall: false, usesBarrier: true, defH: 86 },
        asian_call: { label: "亚式均价看涨", isCall: true, usesBarrier: false, defH: 126 },
        lookback_call: { label: "浮动回望看涨", isCall: true, usesBarrier: false, defH: 126 },
      };

      el.innerHTML = `
        <div class="sim-presets" id="s26-types">
          <button class="preset-btn active" data-type="uo_call">向上敲出看涨 (Up-and-Out)</button>
          <button class="preset-btn" data-type="di_put">向下敲入看跌 (Down-and-In)</button>
          <button class="preset-btn" data-type="asian_call">亚式均价看涨 (Asian)</button>
          <button class="preset-btn" data-type="lookback_call">浮动回望看涨 (Lookback)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim26-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim26-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s26-k", "执行价 \\(K\\)", 70, 130, 2, 100, "")}
            ${sliderHtml("s26-h", "障碍价 \\(H\\)（仅障碍期权生效）", 65, 150, 1, 126, "")}
            ${sliderHtml("s26-sig", "波动率 \\(\\sigma\\)", 10, 60, 2, 26, "%")}
            ${sliderHtml("s26-t", "到期期限 \\(T\\)", 0.25, 2.0, 0.25, 1.0, " 年")}
            <button class="preset-btn" id="s26-reseed" style="align-self:flex-start;margin-top:2px;">切换模拟路径</button>
            <div class="sim-insight" id="sim26-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const K = parseFloat(el.querySelector("#s26-k").value);
        const H = parseFloat(el.querySelector("#s26-h").value);
        const sigPct = parseFloat(el.querySelector("#s26-sig").value);
        const sigma = sigPct / 100;
        const T = parseFloat(el.querySelector("#s26-t").value);

        el.querySelector("#s26-k-val").textContent = K.toFixed(0);
        el.querySelector("#s26-h-val").textContent = H.toFixed(0);
        el.querySelector("#s26-sig-val").textContent = sigPct.toFixed(0) + "%";
        el.querySelector("#s26-t-val").textContent = T.toFixed(2) + " 年";

        const info = meta[optType];
        const hRow = el.querySelector("#s26-h").closest(".control-row");
        hRow.style.opacity = info.usesBarrier ? "1" : "0.48";

        const zs = seededNormals(seed, N);
        const dt = T / N;
        const sqdt = Math.sqrt(dt);
        const path = [S0];
        const avgPath = [S0];
        const minPath = [S0];
        let sum = S0;
        let sMin = S0;
        let sMax = S0;
        let hitIdx = -1;

        for (let i = 0; i < N; i++) {
          const prev = path[i];
          const next = prev * Math.exp((r - 0.5 * sigma * sigma) * dt + sigma * sqdt * zs[i]);
          path.push(next);
          sum += next;
          avgPath.push(sum / (i + 2));
          if (next < sMin) sMin = next;
          if (next > sMax) sMax = next;
          minPath.push(sMin);
          if (hitIdx === -1) {
            if (optType === "uo_call" && next >= H) hitIdx = i + 1;
            if (optType === "di_put" && next <= H) hitIdx = i + 1;
          }
        }
        // Check initial barrier breach if H placed at/beyond S0
        if (optType === "uo_call" && S0 >= H) hitIdx = 0;
        if (optType === "di_put" && S0 <= H) hitIdx = 0;

        const ST = path[N];
        const sAvg = avgPath[N];
        const vanillaPayoff = info.isCall ? Math.max(ST - K, 0) : Math.max(K - ST, 0);
        let exoticPayoff = 0;
        let statusText = "";
        let extraLabel = "";
        let extraVal = "";

        if (optType === "uo_call") {
          const knockedOut = hitIdx !== -1;
          exoticPayoff = knockedOut ? 0 : Math.max(ST - K, 0);
          statusText = knockedOut ? `已敲出 (t=${((hitIdx / N) * T).toFixed(2)}年)` : "未敲出 (存续)";
          extraLabel = "路径最高价 \\(S_{\\max}\\)";
          extraVal = sMax.toFixed(1);
        } else if (optType === "di_put") {
          const knockedIn = hitIdx !== -1;
          exoticPayoff = knockedIn ? Math.max(K - ST, 0) : 0;
          statusText = knockedIn ? `已敲入 (t=${((hitIdx / N) * T).toFixed(2)}年)` : "未敲入 (失效)";
          extraLabel = "路径最低价 \\(S_{\\min}\\)";
          extraVal = sMin.toFixed(1);
        } else if (optType === "asian_call") {
          exoticPayoff = Math.max(sAvg - K, 0);
          statusText = "算术平均价结算";
          extraLabel = "路径均价 \\(A_T\\)";
          extraVal = sAvg.toFixed(1);
        } else {
          exoticPayoff = Math.max(ST - sMin, 0);
          statusText = "浮动执行价 = 最低价";
          extraLabel = "路径最低价 \\(S_{\\min}\\)";
          extraVal = sMin.toFixed(1);
        }

        // SVG layout: left path panel + right bar panel
        const W = 560, Hsvg = 300;
        const padL = { l: 44, r: 170, t: 28, b: 38 };
        const pw = W - padL.l - padL.r;
        const ph = Hsvg - padL.t - padL.b;

        let yMin = Math.min(...path, K, info.usesBarrier ? H : K) - 6;
        let yMax = Math.max(...path, K, info.usesBarrier ? H : K) + 6;
        yMin = Math.max(20, Math.floor(yMin / 10) * 10);
        yMax = Math.ceil(yMax / 10) * 10;
        if (yMax - yMin < 30) { yMax += 15; yMin = Math.max(10, yMin - 15); }

        const sx = (i) => padL.l + (i / N) * pw;
        const sy = (v) => padL.t + ph - ((v - yMin) / (yMax - yMin)) * ph;

        let pathPts = path.map((v, i) => `${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
        let overlaySvg = "";

        // Y ticks
        let yTickSvg = "";
        for (let i = 0; i <= 4; i++) {
          const val = yMin + ((yMax - yMin) * i) / 4;
          const yy = sy(val);
          yTickSvg += `<text x="${padL.l - 6}" y="${yy + 4}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${val.toFixed(0)}</text>`;
        }
        // X ticks
        let xTickSvg = "";
        for (let i = 0; i <= 4; i++) {
          const tVal = (T * i) / 4;
          const xx = sx((N * i) / 4);
          xTickSvg += `<text x="${xx}" y="${Hsvg - padL.b + 14}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${tVal.toFixed(2)}</text>`;
        }

        // Strike line
        overlaySvg += `<line x1="${padL.l}" y1="${sy(K)}" x2="${W - padL.r}" y2="${sy(K)}" stroke="var(--p1)" stroke-width="1.3" stroke-dasharray="5 3" />`;
        overlaySvg += `<text x="${padL.l + 4}" y="${sy(K) - 4}" font-size="9.5" font-weight="700" fill="var(--p1)">K = ${K}</text>`;

        // Barrier line
        if (info.usesBarrier) {
          const bCol = optType === "uo_call" ? "var(--bad)" : "var(--good)";
          overlaySvg += `<line x1="${padL.l}" y1="${sy(H)}" x2="${W - padL.r}" y2="${sy(H)}" stroke="${bCol}" stroke-width="1.8" stroke-dasharray="6 3" />`;
          overlaySvg += `<text x="${W - padL.r - 4}" y="${sy(H) - 4}" text-anchor="end" font-size="9.5" font-weight="700" fill="${bCol}">障碍 H = ${H}</text>`;
          if (hitIdx !== -1) {
            overlaySvg += `<line x1="${sx(hitIdx)}" y1="${padL.t}" x2="${sx(hitIdx)}" y2="${Hsvg - padL.b}" stroke="${bCol}" stroke-width="1" stroke-dasharray="2 2" opacity="0.7" />`;
            overlaySvg += `<circle cx="${sx(hitIdx)}" cy="${sy(path[hitIdx])}" r="5" fill="${bCol}" stroke="#fff" stroke-width="1.5" />`;
            const lbl = optType === "uo_call" ? "敲出" : "敲入";
            const lx = Math.min(Math.max(sx(hitIdx), padL.l + 20), W - padL.r - 22);
            overlaySvg += `<text x="${lx}" y="${padL.t + 12}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${bCol}">${lbl}</text>`;
          }
        } else if (optType === "asian_call") {
          const avgPts = avgPath.map((v, i) => `${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
          overlaySvg += `<polyline fill="none" stroke="var(--p2)" stroke-width="2" stroke-dasharray="4 2" points="${avgPts}" />`;
          overlaySvg += `<text x="${padL.l + 6}" y="${padL.t + 13}" font-size="9.5" font-weight="700" fill="var(--p2)">虚线: 累计均价 A(t)</text>`;
        } else if (optType === "lookback_call") {
          const minPts = minPath.map((v, i) => `${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join(" ");
          overlaySvg += `<polyline fill="none" stroke="var(--p3)" stroke-width="2" stroke-dasharray="4 2" points="${minPts}" />`;
          overlaySvg += `<text x="${padL.l + 6}" y="${padL.t + 13}" font-size="9.5" font-weight="700" fill="var(--p3)">虚线: 历史最低价 S_min</text>`;
        }

        // Right panel: payoff bar comparison
        const bx0 = 414, bx1 = 544, byTop = 44, byBot = Hsvg - 38;
        const bph = byBot - byTop;
        const maxPay = Math.max(vanillaPayoff, exoticPayoff, 10) * 1.25;
        const barW = 38;
        const b1x = bx0 + 18, b2x = bx0 + 74;
        const hVan = (vanillaPayoff / maxPay) * bph;
        const hExo = (exoticPayoff / maxPay) * bph;

        const barSvg = `
          <line x1="${bx0}" y1="${byBot}" x2="${bx1}" y2="${byBot}" stroke="var(--ink-subtle)" stroke-width="1.5" />
          <line x1="${bx0}" y1="${byTop}" x2="${bx0}" y2="${byBot}" stroke="var(--border)" stroke-dasharray="3 3" />
          <text x="${(bx0 + bx1) / 2}" y="22" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">到期收益对比</text>
          <rect x="${b1x}" y="${byBot - hVan}" width="${barW}" height="${Math.max(hVan, 1.5)}" rx="4" fill="var(--p1)" opacity="0.85" />
          <text x="${b1x + barW / 2}" y="${byBot - hVan - 6}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--p1)">${vanillaPayoff.toFixed(1)}</text>
          <text x="${b1x + barW / 2}" y="${byBot + 15}" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">普通欧式</text>
          <rect x="${b2x}" y="${byBot - hExo}" width="${barW}" height="${Math.max(hExo, 1.5)}" rx="4" fill="var(--p5)" />
          <text x="${b2x + barW / 2}" y="${byBot - hExo - 6}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--p5)">${exoticPayoff.toFixed(1)}</text>
          <text x="${b2x + barW / 2}" y="${byBot + 15}" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">奇异期权</text>
          <text x="${(bx0 + bx1) / 2}" y="${byBot + 29}" text-anchor="middle" font-size="9" fill="var(--ink-subtle)">差值: ${(exoticPayoff - vanillaPayoff >= 0 ? "+" : "") + (exoticPayoff - vanillaPayoff).toFixed(1)}</text>
        `;

        // Path line color
        const pathColor = optType === "uo_call" && hitIdx !== -1 ? "var(--ink-subtle)" : "var(--ink)";

        el.querySelector("#sim26-svg").innerHTML = `
          ${svgGrid(W, Hsvg, padL, 4, 4)}
          ${yTickSvg}
          ${xTickSvg}
          ${overlaySvg}
          <polyline fill="none" stroke="${pathColor}" stroke-width="2" points="${pathPts}" />
          <circle cx="${sx(0)}" cy="${sy(S0)}" r="3.5" fill="var(--p2)" />
          <circle cx="${sx(N)}" cy="${sy(ST)}" r="4.5" fill="var(--p5)" stroke="#fff" stroke-width="1.2" />
          <text x="${sx(N) - 4}" y="${sy(ST) - 8}" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--p5)">S_T=${ST.toFixed(1)}</text>
          <text x="${padL.l + pw / 2}" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">模拟标的资产路径 (S_0 = 100)</text>
          <text x="${padL.l + pw / 2}" y="${Hsvg - 8}" text-anchor="middle" font-size="10" fill="var(--ink-muted)">时间 (年)</text>
          ${barSvg}
        `;

        const diff = exoticPayoff - vanillaPayoff;
        el.querySelector("#sim26-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">期末标的价格 \\(S_T\\)</span><span class="kpi-num">${ST.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">${extraLabel}</span><span class="kpi-num">${extraVal}</span></div>
          <div class="kpi-card"><span class="kpi-label">奇异 / 普通收益</span><span class="kpi-num" style="color:var(--p5)">${exoticPayoff.toFixed(2)} <span style="font-size:0.8rem;color:var(--ink-subtle)">/ ${vanillaPayoff.toFixed(2)}</span></span></div>
          <div class="kpi-card"><span class="kpi-label">状态 / 收益差</span><span class="kpi-num" style="font-size:0.86rem;color:${diff >= 0 ? "var(--good)" : "var(--bad)"}">${statusText}</span></div>
        `;

        let insText = "";
        if (optType === "uo_call") {
          insText = `<strong>向上敲出看涨解析：</strong>期权仅在资产价格全程未触及障碍价 \\(H=${H}\\) 时有效，否则瞬间归零。因为砍掉了极端暴涨收益，其期权费通常显著低于同执行价普通看涨期权；波动率 \\(\\sigma\\) 越高，触发敲出概率越大。`;
        } else if (optType === "di_put") {
          insText = `<strong>向下敲入看跌解析：</strong>期权起初处于休眠状态，唯有价格跌破障碍 \\(H=${H}\\) 后才激活为普通看跌期权（并满足“敲入 + 敲出 = 普通欧式”的平价关系）。适合只对大幅下跌进行低成本对冲。`;
        } else if (optType === "asian_call") {
          insText = `<strong>亚式均价看涨解析：</strong>以整段路径算术平均价 \\(A_T=${sAvg.toFixed(2)}\\) 替代期末价 \\(S_T=${ST.toFixed(2)}\\) 计算收益 \\(\\max(A_T - K, 0)\\)。平均化平滑了期末波动与操控风险，因此期权价格通常低于普通欧式期权。`;
        } else {
          insText = `<strong>浮动回望看涨解析：</strong>允许持有人在期末以路径最低价 \\(S_{\\min}=${sMin.toFixed(2)}\\) 买入资产，收益为 \\(S_T - S_{\\min}\\)，相当于事后“买在最低点”，因此收益始终不低于普通看涨期权，期权费也最昂贵。`;
        }
        el.querySelector("#sim26-ins").innerHTML = insText;
        applyMath(el);
      }

      el.querySelectorAll("#s26-types .preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#s26-types .preset-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          optType = btn.dataset.type;
          const hInput = el.querySelector("#s26-h");
          if (meta[optType].usesBarrier) hInput.value = meta[optType].defH;
          update();
        });
      });

      el.querySelector("#s26-reseed").addEventListener("click", () => {
        seed += 37;
        update();
      });

      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // =========================================================================
  // Ch. 27: Merton Jump-Diffusion & Heston Stochastic Vol Smile Generator
  // =========================================================================
  window.OPT_SIMULATORS[27] = {
    title: "跳跃扩散与随机波动率（Merton / Heston）隐含波动率微笑生成器",
    subtitle: "比较 Merton 跳跃强度与均值跳跃幅度、Heston 波动率之波动率与相关性如何打破 BSM 平坦波动率假设",
    render(el) {
      const S0 = 100, r = 0.03, T = 0.5, sigma0 = 0.20;
      const v0 = 0.04, theta = 0.04, kappa = 2.0, sigmaJ = 0.14;

      el.innerHTML = `
        <div class="sim-presets" id="s27-presets">
          <button class="preset-btn active" data-p="equity">股指左偏态</button>
          <button class="preset-btn" data-p="fx">外汇对称微笑</button>
          <button class="preset-btn" data-p="crash">暴跌尾部跳跃</button>
          <button class="preset-btn" data-p="bsm">接近 BSM 平坦线</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim27-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim27-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s27-lam", "Merton 跳跃强度 \\(\\lambda\\)（次/年）", 0.0, 3.0, 0.1, 0.8, "")}
            ${sliderHtml("s27-muj", "Merton 平均跳跃幅度 \\(\\mu_J\\)", -25, 15, 1, -10, "%")}
            ${sliderHtml("s27-xi", "Heston 波动率之波动率 \\(\\xi\\)", 0.05, 1.0, 0.05, 0.45, "")}
            ${sliderHtml("s27-rho", "Heston 价格-波动率相关 \\(\\rho\\)", -0.9, 0.5, 0.05, -0.65, "")}
            <div class="sim-insight" id="sim27-ins"></div>
          </div>
        </div>
      `;

      const presets = {
        equity: { lam: 0.8, muj: -10, xi: 0.45, rho: -0.65 },
        fx: { lam: 1.0, muj: 0, xi: 0.60, rho: 0.0 },
        crash: { lam: 2.2, muj: -18, xi: 0.70, rho: -0.80 },
        bsm: { lam: 0.0, muj: 0, xi: 0.05, rho: 0.0 },
      };

      function update() {
        const lambda = parseFloat(el.querySelector("#s27-lam").value);
        const mujPct = parseFloat(el.querySelector("#s27-muj").value);
        const muJ = mujPct / 100;
        const xi = parseFloat(el.querySelector("#s27-xi").value);
        const rho = parseFloat(el.querySelector("#s27-rho").value);

        el.querySelector("#s27-lam-val").textContent = lambda.toFixed(1);
        el.querySelector("#s27-muj-val").textContent = mujPct.toFixed(0) + "%";
        el.querySelector("#s27-xi-val").textContent = xi.toFixed(2);
        el.querySelector("#s27-rho-val").textContent = rho.toFixed(2);

        const strikes = [];
        const ivMerton = [];
        const ivHeston = [];
        for (let K = 70; K <= 130; K += 3) {
          strikes.push(K);
          const pm = mertonCall(S0, K, r, T, sigma0, lambda, muJ, sigmaJ);
          ivMerton.push(impliedVolBS(pm, S0, K, r, T) * 100);
          const ph = hestonCall(S0, K, r, T, v0, kappa, theta, xi, rho);
          ivHeston.push(impliedVolBS(ph, S0, K, r, T) * 100);
        }

        const allVals = [...ivMerton, ...ivHeston, sigma0 * 100];
        let yMin = Math.max(8, Math.floor((Math.min(...allVals) - 2) / 2) * 2);
        let yMax = Math.ceil((Math.max(...allVals) + 3) / 2) * 2;
        if (yMax - yMin < 14) { yMax = yMin + 14; }

        const W = 560, H = 300, pad = { l: 50, r: 22, t: 30, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (k) => pad.l + ((k - 70) / 60) * pw;
        const sy = (v) => pad.t + ph - ((v - yMin) / (yMax - yMin)) * ph;

        let xTicks = "";
        for (let k = 70; k <= 130; k += 10) {
          xTicks += `<text x="${sx(k)}" y="${H - pad.b + 15}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${k}</text>`;
        }
        let yTicks = "";
        for (let i = 0; i <= 5; i++) {
          const val = yMin + ((yMax - yMin) * i) / 5;
          yTicks += `<text x="${pad.l - 7}" y="${sy(val) + 4}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${val.toFixed(0)}%</text>`;
        }

        const ptsM = strikes.map((k, i) => `${sx(k).toFixed(1)},${sy(ivMerton[i]).toFixed(1)}`).join(" ");
        const ptsH = strikes.map((k, i) => `${sx(k).toFixed(1)},${sy(ivHeston[i]).toFixed(1)}`).join(" ");

        el.querySelector("#sim27-svg").innerHTML = `
          ${svgGrid(W, H, pad, 6, 5)}
          ${xTicks}
          ${yTicks}
          <line x1="${sx(100)}" y1="${pad.t}" x2="${sx(100)}" y2="${H - pad.b}" stroke="var(--border-strong)" stroke-dasharray="3 3" />
          <line x1="${pad.l}" y1="${sy(20)}" x2="${W - pad.r}" y2="${sy(20)}" stroke="var(--ink-subtle)" stroke-width="1.5" stroke-dasharray="5 4" />
          <polyline fill="none" stroke="var(--p2)" stroke-width="2.6" points="${ptsM}" />
          <polyline fill="none" stroke="var(--p5)" stroke-width="2.6" points="${ptsH}" />
          <text x="${W - pad.r - 4}" y="${sy(20) - 5}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">BSM 基准 20%</text>
          <text x="${sx(100)}" y="${pad.t - 8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink-muted)">平值 ATM (K = 100)</text>
          <g transform="translate(${pad.l + 10}, ${pad.t + 10})">
            <rect x="0" y="0" width="166" height="40" rx="6" fill="var(--surface)" stroke="var(--border)" opacity="0.92" />
            <line x1="10" y1="13" x2="28" y2="13" stroke="var(--p2)" stroke-width="2.6" />
            <text x="34" y="17" font-size="10" font-weight="700" fill="var(--ink)">Merton 跳跃扩散</text>
            <line x1="10" y1="29" x2="28" y2="29" stroke="var(--p5)" stroke-width="2.6" />
            <text x="34" y="33" font-size="10" font-weight="700" fill="var(--ink)">Heston 随机波动率</text>
          </g>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">执行价 K (现价 S_0 = 100, T = 0.5 年)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">隐含波动率 (%)</text>
        `;

        const idx85 = strikes.indexOf(85) !== -1 ? strikes.indexOf(85) : 5; // K=85
        const idx100 = strikes.indexOf(100); // 10
        const idx115 = strikes.indexOf(115); // 15
        const skewH = ivHeston[idx85] - ivHeston[idx115];
        const skewM = ivMerton[idx85] - ivMerton[idx115];
        const curvH = 0.5 * (ivHeston[3] + ivHeston[17]) - ivHeston[idx100]; // K=79,121 vs 100

        el.querySelector("#sim27-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">ATM 隐含波动率 (M / H)</span><span class="kpi-num" style="font-size:0.98rem">${ivMerton[idx100].toFixed(1)}% / ${ivHeston[idx100].toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">Merton 偏斜 (85-115)</span><span class="kpi-num" style="color:var(--p2)">${(skewM >= 0 ? "+" : "") + skewM.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">Heston 偏斜 (85-115)</span><span class="kpi-num" style="color:var(--p5)">${(skewH >= 0 ? "+" : "") + skewH.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">Heston 微笑曲率</span><span class="kpi-num">${curvH.toFixed(2)}%</span></div>
        `;

        el.querySelector("#sim27-ins").innerHTML =
          `<strong>模型对比：</strong>Merton 跳跃扩散通过泊松跳跃（强度 \\(\\lambda=${lambda.toFixed(1)}\\)，均值 \\(\\mu_J=${mujPct}\\%\\)）快速增厚短期肥尾，负跳跃制造典型左偏态；Heston 模型则用波动率之波动率 \\(\\xi=${xi.toFixed(2)}\\) 塑造微笑曲率，并用负相关 \\(\\rho=${rho.toFixed(2)}\\) 刻画“股价跌、波动升”的杠杆效应。`;
        applyMath(el);
      }

      el.querySelectorAll("#s27-presets .preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#s27-presets .preset-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const p = presets[btn.dataset.p];
          el.querySelector("#s27-lam").value = p.lam;
          el.querySelector("#s27-muj").value = p.muj;
          el.querySelector("#s27-xi").value = p.xi;
          el.querySelector("#s27-rho").value = p.rho;
          update();
        });
      });

      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // =========================================================================
  // Ch. 28: Martingale & Change of Numeraire (Q vs T-Forward Measure)
  // =========================================================================
  window.OPT_SIMULATORS[28] = {
    title: "鞅与计价单位变换：风险中性测度 vs 远期测度漂移偏移",
    subtitle: "将计价单位从货币市场账户切换为零息债券 P(t,T)，观察 Girsanov 定理如何只改变漂移项而不改变波动率",
    render(el) {
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim28-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim28-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s28-sig", "标的资产波动率 \\(\\sigma\\)", 5, 50, 1, 24, "%")}
            ${sliderHtml("s28-sigp", "零息债券波动率 \\(\\sigma_P\\)", 1, 20, 1, 9, "%")}
            ${sliderHtml("s28-rho", "资产与债券相关性 \\(\\rho\\)", -0.95, 0.95, 0.05, -0.60, "")}
            ${sliderHtml("s28-t", "远期期限 \\(T\\)", 0.5, 10.0, 0.5, 5.0, " 年")}
            <div class="sim-insight" id="sim28-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const sigPct = parseFloat(el.querySelector("#s28-sig").value);
        const sigPPct = parseFloat(el.querySelector("#s28-sigp").value);
        const rho = parseFloat(el.querySelector("#s28-rho").value);
        const T = parseFloat(el.querySelector("#s28-t").value);
        const sigma = sigPct / 100;
        const sigmaP = sigPPct / 100;

        el.querySelector("#s28-sig-val").textContent = sigPct.toFixed(0) + "%";
        el.querySelector("#s28-sigp-val").textContent = sigPPct.toFixed(0) + "%";
        el.querySelector("#s28-rho-val").textContent = rho.toFixed(2);
        el.querySelector("#s28-t-val").textContent = T.toFixed(1) + " 年";

        // Normalized forward drift shift of S(t) under Q^T relative to Q
        const driftShift = rho * sigma * sigmaP; // annual
        const cumShift = driftShift * T; // log shift
        const fwdVol = Math.sqrt(Math.max(sigma * sigma + sigmaP * sigmaP - 2 * rho * sigma * sigmaP, 1e-6));
        const sd = Math.max(sigma * Math.sqrt(T), 0.05);

        // Plot log-return x = ln(S_T / F_0) distributions under Q and Q^T
        const muQ = -0.5 * sd * sd;
        const muQT = muQ + cumShift;
        const span = Math.max(3.4 * sd, Math.abs(cumShift) + 2.4 * sd);
        const xMin = muQ - span;
        const xMax = muQ + span;

        const W = 560, H = 300, pad = { l: 48, r: 22, t: 32, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

        const peak = normPDF(0) / sd;
        const yMax = peak * 1.24;
        const sx = (x) => pad.l + ((x - xMin) / (xMax - xMin)) * pw;
        const sy = (d) => pad.t + ph - (d / yMax) * ph;

        const ptsQ = [], ptsQT = [], areaQT = [];
        const M = 100;
        for (let i = 0; i <= M; i++) {
          const x = xMin + ((xMax - xMin) * i) / M;
          const dQ = normPDF((x - muQ) / sd) / sd;
          const dQT = normPDF((x - muQT) / sd) / sd;
          ptsQ.push(`${sx(x).toFixed(1)},${sy(dQ).toFixed(1)}`);
          ptsQT.push(`${sx(x).toFixed(1)},${sy(dQT).toFixed(1)}`);
          areaQT.push(`${sx(x).toFixed(1)},${sy(dQT).toFixed(1)}`);
        }
        const polyQT = `${sx(xMin).toFixed(1)},${sy(0).toFixed(1)} ${areaQT.join(" ")} ${sx(xMax).toFixed(1)},${sy(0).toFixed(1)}`;

        let xTicks = "";
        for (let i = 0; i <= 5; i++) {
          const xv = xMin + ((xMax - xMin) * i) / 5;
          xTicks += `<text x="${sx(xv)}" y="${H - pad.b + 15}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${(xv * 100).toFixed(0)}%</text>`;
        }

        const mxQ = sx(muQ);
        const mxQT = sx(muQT);
        const arrowY = sy(peak * 1.07);
        const showArrow = Math.abs(mxQT - mxQ) > 10;

        el.querySelector("#sim28-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 4)}
          ${xTicks}
          <polygon points="${polyQT}" fill="var(--p5)" opacity="0.14" />
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.4" stroke-dasharray="6 4" points="${ptsQ.join(" ")}" />
          <polyline fill="none" stroke="var(--p5)" stroke-width="2.8" points="${ptsQT.join(" ")}" />
          <line x1="${mxQ}" y1="${sy(0)}" x2="${mxQ}" y2="${sy(peak)}" stroke="var(--p1)" stroke-width="1.3" stroke-dasharray="3 3" />
          <line x1="${mxQT}" y1="${sy(0)}" x2="${mxQT}" y2="${sy(peak)}" stroke="var(--p5)" stroke-width="1.3" stroke-dasharray="3 3" />
          <circle cx="${mxQ}" cy="${sy(peak)}" r="4" fill="var(--p1)" />
          <circle cx="${mxQT}" cy="${sy(peak)}" r="4" fill="var(--p5)" />
          ${showArrow ? `
            <line x1="${mxQ}" y1="${arrowY}" x2="${mxQT}" y2="${arrowY}" stroke="var(--bad)" stroke-width="2" />
            <circle cx="${mxQT}" cy="${arrowY}" r="3" fill="var(--bad)" />
            <text x="${(mxQ + mxQT) / 2}" y="${arrowY - 7}" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--bad)">漂移偏移 ${(cumShift * 100 >= 0 ? "+" : "") + (cumShift * 100).toFixed(2)}%</text>
          ` : `
            <text x="${mxQ}" y="${arrowY - 7}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--good)">两测度重合 (漂移偏移 = 0)</text>
          `}
          <g transform="translate(${pad.l + 8}, ${pad.t + 8})">
            <rect x="0" y="0" width="184" height="40" rx="6" fill="var(--surface)" stroke="var(--border)" opacity="0.92" />
            <line x1="10" y1="13" x2="28" y2="13" stroke="var(--p1)" stroke-width="2.4" stroke-dasharray="5 3" />
            <text x="34" y="17" font-size="9.5" font-weight="700" fill="var(--ink)">风险中性测度 Q (M 计价)</text>
            <line x1="10" y1="29" x2="28" y2="29" stroke="var(--p5)" stroke-width="2.6" />
            <text x="34" y="33" font-size="9.5" font-weight="700" fill="var(--ink)">T-远期测度 Q^T (P(t,T) 计价)</text>
          </g>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">终端对数偏离 ln(S_T / E^Q[S_T]) (方差保持 sigma^2*T 不变)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">概率密度</text>
        `;

        const ratio = Math.exp(cumShift);
        const fwdDriftQ = (sigmaP * sigmaP - rho * sigma * sigmaP) * 10000; // bps/yr

        el.querySelector("#sim28-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">年化漂移偏移 \\(\\rho\\sigma\\sigma_P\\)</span><span class="kpi-num" style="color:var(--p5)">${(driftShift * 10000 >= 0 ? "+" : "") + (driftShift * 10000).toFixed(1)} bps</span></div>
          <div class="kpi-card"><span class="kpi-label">累计对数偏移 \\(\\rho\\sigma\\sigma_P T\\)</span><span class="kpi-num">${(cumShift * 100 >= 0 ? "+" : "") + (cumShift * 100).toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">远期价波动率 \\(\\sigma_F\\)</span><span class="kpi-num">${(fwdVol * 100).toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">均值比率 \\(E^{Q^T}/E^Q\\)</span><span class="kpi-num">${ratio.toFixed(4)}</span></div>
        `;

        el.querySelector("#sim28-ins").innerHTML =
          `<strong>Girsanov 测度变换直观：</strong>把计价单位从货币市场账户 \\(M(t)\\) 换成零息债 \\(P(t,T)\\) 时，波动率 \\(\\sigma=${sigPct}\\%\\) 完全不变（曲线胖瘦相同），但漂移率恰好平移 \\(\\rho\\sigma\\sigma_P=${(driftShift * 100).toFixed(2)}\\%\\)/年；同时远期价格 \\(F=S/P\\) 在 \\(Q^T\\) 下成为无漂移鞅（在 \\(Q\\) 下则带有 \\(\\sigma_P^2-\\rho\\sigma\\sigma_P=${fwdDriftQ.toFixed(1)}\\,\\text{bps}/\\text{年}\\) 的凸性楔子）。`;
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // =========================================================================
  // Ch. 29: Black-76 Interest Rate Options (Caplet / Swaption)
  // =========================================================================
  window.OPT_SIMULATORS[29] = {
    title: "Black-76 利率期权（利率上限 Caplet 与互换期权 Swaption）定价器",
    subtitle: "调整远期利率、执行利率、Black 波动率与计息期，观察期权价值曲线与内在/时间价值拆解（固定贴现率 4%）",
    render(el) {
      let kind = "caplet";
      const discR = 0.04;
      const swapPeriods = 4; // 4-period annuity for swaption

      el.innerHTML = `
        <div class="sim-presets" id="s29-types">
          <button class="preset-btn active" data-k="caplet">利率上限 Caplet</button>
          <button class="preset-btn" data-k="floorlet">利率下限 Floorlet</button>
          <button class="preset-btn" data-k="payer_swaption">支付方互换期权</button>
          <button class="preset-btn" data-k="receiver_swaption">接收方互换期权</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim29-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim29-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s29-f0", "当前远期/互换利率 \\(F_0\\)", 0.5, 10.0, 0.25, 4.5, "%")}
            ${sliderHtml("s29-rk", "执行利率 \\(R_K\\)", 0.5, 10.0, 0.25, 4.0, "%")}
            ${sliderHtml("s29-sig", "Black 波动率 \\(\\sigma\\)", 10, 60, 2, 26, "%")}
            ${sliderHtml("s29-tau", "计息期长度 \\(\\tau\\)", 0.25, 1.0, 0.25, 0.5, " 年")}
            ${sliderHtml("s29-t", "到期期限 \\(T\\)", 0.5, 10.0, 0.5, 2.0, " 年")}
            <div class="sim-insight" id="sim29-ins"></div>
          </div>
        </div>
      `;

      function annuityFactor(T, tau) {
        if (kind === "caplet" || kind === "floorlet") {
          return tau * Math.exp(-discR * (T + tau));
        }
        let sum = 0;
        for (let i = 1; i <= swapPeriods; i++) {
          sum += tau * Math.exp(-discR * (T + i * tau));
        }
        return sum;
      }

      function update() {
        const f0Pct = parseFloat(el.querySelector("#s29-f0").value);
        const rkPct = parseFloat(el.querySelector("#s29-rk").value);
        const sigPct = parseFloat(el.querySelector("#s29-sig").value);
        const tau = parseFloat(el.querySelector("#s29-tau").value);
        const T = parseFloat(el.querySelector("#s29-t").value);

        const F0 = f0Pct / 100;
        const RK = rkPct / 100;
        const sigma = sigPct / 100;
        const isCall = kind === "caplet" || kind === "payer_swaption";
        const A = annuityFactor(T, tau);

        el.querySelector("#s29-f0-val").textContent = f0Pct.toFixed(2) + "%";
        el.querySelector("#s29-rk-val").textContent = rkPct.toFixed(2) + "%";
        el.querySelector("#s29-sig-val").textContent = sigPct.toFixed(0) + "%";
        el.querySelector("#s29-tau-val").textContent = tau.toFixed(2) + " 年";
        el.querySelector("#s29-t-val").textContent = T.toFixed(1) + " 年";

        const res = black76(F0, RK, sigma, T, isCall);
        const totalBps = A * res.price * 10000;
        const intrBps = A * (isCall ? Math.max(F0 - RK, 0) : Math.max(RK - F0, 0)) * 10000;
        const timeBps = Math.max(totalBps - intrBps, 0);

        const fArr = [], totArr = [], intArr = [];
        for (let f = 0.5; f <= 10.01; f += 0.25) {
          const ff = f / 100;
          const rCur = black76(ff, RK, sigma, T, isCall);
          fArr.push(f);
          totArr.push(A * rCur.price * 10000);
          intArr.push(A * (isCall ? Math.max(ff - RK, 0) : Math.max(RK - ff, 0)) * 10000);
        }

        const yMax = Math.max(...totArr, 50) * 1.12;
        const W = 560, H = 300, pad = { l: 52, r: 22, t: 28, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (f) => pad.l + ((f - 0.5) / 9.5) * pw;
        const sy = (v) => pad.t + ph - (v / yMax) * ph;

        let xTicks = "";
        for (let f = 1; f <= 10; f += 1) {
          xTicks += `<text x="${sx(f)}" y="${H - pad.b + 15}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${f}%</text>`;
        }
        let yTicks = "";
        for (let i = 0; i <= 5; i++) {
          const v = (yMax * i) / 5;
          yTicks += `<text x="${pad.l - 7}" y="${sy(v) + 4}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${v.toFixed(0)}</text>`;
        }

        const totPts = fArr.map((f, i) => `${sx(f).toFixed(1)},${sy(totArr[i]).toFixed(1)}`);
        const intPts = fArr.map((f, i) => `${sx(f).toFixed(1)},${sy(intArr[i]).toFixed(1)}`);
        const fillTime = totPts.join(" ") + " " + intPts.slice().reverse().join(" ");

        el.querySelector("#sim29-svg").innerHTML = `
          ${svgGrid(W, H, pad, 6, 5)}
          ${xTicks}
          ${yTicks}
          <polygon points="${fillTime}" fill="var(--accent)" opacity="0.16" />
          <polyline fill="none" stroke="var(--ink-subtle)" stroke-width="2" stroke-dasharray="5 4" points="${intPts.join(" ")}" />
          <polyline fill="none" stroke="var(--accent)" stroke-width="2.8" points="${totPts.join(" ")}" />
          <line x1="${sx(rkPct)}" y1="${pad.t}" x2="${sx(rkPct)}" y2="${H - pad.b}" stroke="var(--border-strong)" stroke-dasharray="3 3" />
          <line x1="${sx(f0Pct)}" y1="${sy(intrBps)}" x2="${sx(f0Pct)}" y2="${sy(totalBps)}" stroke="var(--good)" stroke-width="3" />
          <circle cx="${sx(f0Pct)}" cy="${sy(totalBps)}" r="5" fill="var(--accent)" stroke="#fff" stroke-width="1.3" />
          <circle cx="${sx(f0Pct)}" cy="${sy(intrBps)}" r="4" fill="var(--ink-subtle)" />
          <text x="${sx(rkPct)}" y="${pad.t - 8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink-muted)">R_K = ${rkPct.toFixed(2)}%</text>
          <g transform="translate(${pad.l + 10}, ${pad.t + 8})">
            <rect x="0" y="0" width="150" height="52" rx="6" fill="var(--surface)" stroke="var(--border)" opacity="0.92" />
            <line x1="10" y1="13" x2="26" y2="13" stroke="var(--accent)" stroke-width="2.6" />
            <text x="32" y="17" font-size="9.5" font-weight="700" fill="var(--ink)">Black-76 总价值</text>
            <line x1="10" y1="28" x2="26" y2="28" stroke="var(--ink-subtle)" stroke-width="2" stroke-dasharray="4 3" />
            <text x="32" y="32" font-size="9.5" fill="var(--ink-muted)">内在价值</text>
            <rect x="10" y="39" width="16" height="7" fill="var(--accent)" opacity="0.28" />
            <text x="32" y="46" font-size="9.5" fill="var(--ink-muted)">时间价值阴影</text>
          </g>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">远期 / 互换利率 F_0 (%)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">期权价值 (bps)</text>
        `;

        const nameMap = {
          caplet: "Caplet",
          floorlet: "Floorlet",
          payer_swaption: "4 期 Payer Swaption",
          receiver_swaption: "4 期 Receiver Swaption",
        };

        el.querySelector("#sim29-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">总价值 (${nameMap[kind]})</span><span class="kpi-num" style="color:var(--accent)">${totalBps.toFixed(1)} bps</span></div>
          <div class="kpi-card"><span class="kpi-label">内在价值</span><span class="kpi-num">${intrBps.toFixed(1)} bps</span></div>
          <div class="kpi-card"><span class="kpi-label">时间价值</span><span class="kpi-num" style="color:var(--good)">${timeBps.toFixed(1)} bps</span></div>
          <div class="kpi-card"><span class="kpi-label">\\(d_1\\) / \\(\\Delta\\)（未贴现）</span><span class="kpi-num" style="font-size:0.95rem">${res.d1.toFixed(2)} / ${res.delta.toFixed(2)}</span></div>
        `;

        el.querySelector("#sim29-ins").innerHTML =
          `<strong>Black-76 定价要点：</strong>以对应期限零息债（Caplet/Floorlet，因子 \\(A=\\tau P(0,T+\\tau)=${A.toFixed(3)}\\)）或互换年金（4 期 Swaption，因子 \\(A=${A.toFixed(3)}\\)）作为计价单位，远期利率 \\(F_0\\) 呈对数正态无漂移分布。时间价值（阴影区）在平值 \\(F_0=R_K\\) 处达到峰值。`;
        applyMath(el);
      }

      el.querySelectorAll("#s29-types .preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#s29-types .preset-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          kind = btn.dataset.k;
          update();
        });
      });

      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // =========================================================================
  // Ch. 30: Convexity, Timing & Quanto Adjustment Calculator
  // =========================================================================
  window.OPT_SIMULATORS[30] = {
    title: "凸性、时间与双币种（Quanto）调整计算器",
    subtitle: "按到期期限直观对比债券收益率凸性调整（二次增长）与双币种汇率相关性 Quanto 调整（正负可逆）",
    render(el) {
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim30-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim30-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s30-y", "远期利率 \\(y\\)", 1.0, 10.0, 0.5, 5.0, "%")}
            ${sliderHtml("s30-t", "观察期限 \\(T\\)", 1, 12, 1, 8, " 年")}
            ${sliderHtml("s30-sigy", "利率波动率 \\(\\sigma_y\\)", 5, 40, 1, 20, "%")}
            ${sliderHtml("s30-rho", "汇率-资产相关系数 \\(\\rho\\)", -0.9, 0.9, 0.05, -0.35, "")}
            ${sliderHtml("s30-sigs", "汇率波动率 \\(\\sigma_S\\)", 2, 30, 1, 12, "%")}
            <div class="sim-insight" id="sim30-ins"></div>
          </div>
        </div>
      `;

      function update() {
        const yPct = parseFloat(el.querySelector("#s30-y").value);
        const Tsel = parseInt(el.querySelector("#s30-t").value, 10);
        const sigYPct = parseFloat(el.querySelector("#s30-sigy").value);
        const rho = parseFloat(el.querySelector("#s30-rho").value);
        const sigSPct = parseFloat(el.querySelector("#s30-sigs").value);

        const y = yPct / 100;
        const sigY = sigYPct / 100;
        const sigS = sigSPct / 100;

        el.querySelector("#s30-y-val").textContent = yPct.toFixed(1) + "%";
        el.querySelector("#s30-t-val").textContent = Tsel + " 年";
        el.querySelector("#s30-sigy-val").textContent = sigYPct.toFixed(0) + "%";
        el.querySelector("#s30-rho-val").textContent = rho.toFixed(2);
        el.querySelector("#s30-sigs-val").textContent = sigSPct.toFixed(0) + "%";

        const maxT = 12;
        const convBps = [];
        const quantoBps = [];
        for (let t = 1; t <= maxT; t++) {
          // Hull Ch.30 convexity adjustment: 0.5 * y^2 * sigma_y^2 * t^2
          convBps.push(0.5 * y * y * sigY * sigY * t * t * 10000);
          // Quanto adjustment on expected rate: y * (exp(-rho * sigma_S * sigma_y * t) - 1)
          quantoBps.push(y * (Math.exp(-rho * sigS * sigY * t) - 1) * 10000);
        }

        const allVals = [...convBps, ...quantoBps, 0];
        let vMin = Math.min(...allVals);
        let vMax = Math.max(...allVals);
        vMin = vMin < 0 ? vMin * 1.18 : 0;
        vMax = Math.max(vMax * 1.18, 25);
        if (vMax - vMin < 30) vMax = vMin + 30;

        const W = 560, H = 300, pad = { l: 52, r: 22, t: 30, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sy = (v) => pad.t + ph - ((v - vMin) / (vMax - vMin)) * ph;
        const zeroY = sy(0);
        const groupW = pw / maxT;
        const barW = Math.min(groupW * 0.34, 14);

        let yTicks = "";
        for (let i = 0; i <= 5; i++) {
          const val = vMin + ((vMax - vMin) * i) / 5;
          yTicks += `<text x="${pad.l - 7}" y="${sy(val) + 4}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${val.toFixed(0)}</text>`;
        }

        let barsSvg = "";
        const convLine = [];
        const qLine = [];
        for (let t = 1; t <= maxT; t++) {
          const cx = pad.l + (t - 0.5) * groupW;
          const cv = convBps[t - 1];
          const qv = quantoBps[t - 1];
          const isSel = t === Tsel;

          if (isSel) {
            barsSvg += `<rect x="${cx - groupW / 2 + 1}" y="${pad.t}" width="${groupW - 2}" height="${ph}" fill="var(--accent)" opacity="0.10" rx="3" />`;
          }

          // Convexity bar
          const cyTop = sy(Math.max(cv, 0));
          const ch = Math.abs(zeroY - sy(cv));
          barsSvg += `<rect x="${cx - barW - 1}" y="${cyTop}" width="${barW}" height="${Math.max(ch, 1)}" rx="2" fill="var(--p3)" opacity="${isSel ? 1 : 0.78}" />`;

          // Quanto bar
          const qyTop = qv >= 0 ? sy(qv) : zeroY;
          const qh = Math.abs(sy(qv) - zeroY);
          barsSvg += `<rect x="${cx + 1}" y="${qyTop}" width="${barW}" height="${Math.max(qh, 1)}" rx="2" fill="var(--p5)" opacity="${isSel ? 1 : 0.78}" />`;

          convLine.push(`${(cx - barW / 2 - 1).toFixed(1)},${sy(cv).toFixed(1)}`);
          qLine.push(`${(cx + barW / 2 + 1).toFixed(1)},${sy(qv).toFixed(1)}`);

          barsSvg += `<text x="${cx}" y="${H - pad.b + 14}" text-anchor="middle" font-size="9.5" font-weight="${isSel ? 800 : 400}" fill="${isSel ? "var(--accent)" : "var(--ink-subtle)"}">${t}</text>`;
        }

        el.querySelector("#sim30-svg").innerHTML = `
          ${svgGrid(W, H, pad, 6, 5)}
          ${yTicks}
          <line x1="${pad.l}" y1="${zeroY}" x2="${W - pad.r}" y2="${zeroY}" stroke="var(--ink-subtle)" stroke-width="1.4" />
          ${barsSvg}
          <polyline fill="none" stroke="var(--p3)" stroke-width="1.4" stroke-dasharray="3 2" points="${convLine.join(" ")}" />
          <polyline fill="none" stroke="var(--p5)" stroke-width="1.4" stroke-dasharray="3 2" points="${qLine.join(" ")}" />
          <g transform="translate(${pad.l + 8}, ${pad.t + 6})">
            <rect x="0" y="0" width="160" height="40" rx="6" fill="var(--surface)" stroke="var(--border)" opacity="0.92" />
            <rect x="10" y="8" width="12" height="9" rx="2" fill="var(--p3)" />
            <text x="27" y="16" font-size="9.5" font-weight="700" fill="var(--ink)">凸性调整 (始终 >= 0)</text>
            <rect x="10" y="23" width="12" height="9" rx="2" fill="var(--p5)" />
            <text x="27" y="31" font-size="9.5" font-weight="700" fill="var(--ink)">Quanto 调整 (可正可负)</text>
          </g>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">到期期限 T (年，高亮处为当前所选 T = ${Tsel} 年)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">利率调整量 (bps)</text>
        `;

        const selConv = convBps[Tsel - 1];
        const selQ = quantoBps[Tsel - 1];
        const annualQDrift = -rho * sigS * sigY * 100; // %/yr
        const yAdj = yPct + (selConv + selQ) / 100;

        el.querySelector("#sim30-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">凸性调整 (\\(T=${Tsel}\\))</span><span class="kpi-num" style="color:var(--p3)">+${selConv.toFixed(1)} bps</span></div>
          <div class="kpi-card"><span class="kpi-label">Quanto 调整 (\\(T=${Tsel}\\))</span><span class="kpi-num" style="color:var(--p5)">${(selQ >= 0 ? "+" : "") + selQ.toFixed(1)} bps</span></div>
          <div class="kpi-card"><span class="kpi-label">Quanto 漂移偏移</span><span class="kpi-num">${(annualQDrift >= 0 ? "+" : "") + annualQDrift.toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">调整后预期利率</span><span class="kpi-num">${yAdj.toFixed(2)}%</span></div>
        `;

        el.querySelector("#sim30-ins").innerHTML =
          `<strong>机制解读：</strong>由于债券价格对收益率呈凸性，收益率期望需叠加正的凸性调整 \\(\\frac{1}{2}y^2\\sigma_y^2 T^2\\)（随期限二次方放大）。Quanto 双币种调整则源自本币计价测度转换，其年化漂移偏移为 \\(-\\rho\\sigma_S\\sigma_y=${annualQDrift.toFixed(2)}\\%\\)；相关性 \\(\\rho\\) 变号时调整方向立即反转。`;
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // =========================================================================
  // Ch. 31: Equilibrium Short-Rate Models (Vasicek vs CIR)
  // =========================================================================
  window.OPT_SIMULATORS[31] = {
    title: "短期利率均衡模型（Vasicek 与 CIR）均值回复路径模拟器",
    subtitle: "同源随机冲击下对比 Vasicek 与 CIR 短期利率路径（观察负利率差异）及其隐含零息债券收益率曲线",
    render(el) {
      let mode = "compare";
      let seed = 42;
      const horizon = 10;
      const N = 120;

      el.innerHTML = `
        <div class="sim-presets" id="s31-modes">
          <button class="preset-btn active" data-m="compare">Vasicek vs CIR 对比</button>
          <button class="preset-btn" data-m="vasicek">仅看 Vasicek</button>
          <button class="preset-btn" data-m="cir">仅看 CIR (非负)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim31-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim31-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s31-a", "均值回复速度 \\(a\\)", 0.05, 1.50, 0.05, 0.35, "")}
            ${sliderHtml("s31-b", "长期均衡利率 \\(b\\)", 1.0, 8.0, 0.25, 4.5, "%")}
            ${sliderHtml("s31-sig", "年化波动率 \\(\\sigma\\)（于 \\(r=b\\) 处匹配）", 0.5, 6.0, 0.25, 2.5, "%")}
            ${sliderHtml("s31-r0", "初始短期利率 \\(r_0\\)", 0.5, 9.0, 0.25, 2.0, "%")}
            <button class="preset-btn" id="s31-reseed" style="align-self:flex-start;margin-top:2px;">切换随机路径</button>
            <div class="sim-insight" id="sim31-ins"></div>
          </div>
        </div>
      `;

      function vasicekYield(r0, a, b, sigV, T) {
        if (T <= 1e-6) return r0;
        const B = (1 - Math.exp(-a * T)) / a;
        const lnA = (b - (sigV * sigV) / (2 * a * a)) * (B - T) - ((sigV * sigV) / (4 * a)) * B * B;
        return (-lnA + B * r0) / T;
      }

      function cirYield(r0, a, b, sigC, T) {
        if (T <= 1e-6) return r0;
        const g = Math.sqrt(a * a + 2 * sigC * sigC);
        const eg = Math.exp(g * T);
        const den = (g + a) * (eg - 1) + 2 * g;
        const B = (2 * (eg - 1)) / den;
        const expo = (2 * a * b) / (sigC * sigC);
        const lnA = expo * Math.log((2 * g * Math.exp(0.5 * (a + g) * T)) / den);
        return (-lnA + B * r0) / T;
      }

      function update() {
        const a = parseFloat(el.querySelector("#s31-a").value);
        const bPct = parseFloat(el.querySelector("#s31-b").value);
        const sigPct = parseFloat(el.querySelector("#s31-sig").value);
        const r0Pct = parseFloat(el.querySelector("#s31-r0").value);

        const b = bPct / 100;
        const sigV = sigPct / 100; // Vasicek absolute vol
        const sigC = sigV / Math.sqrt(Math.max(b, 0.005)); // CIR vol matched at r=b
        const r0 = r0Pct / 100;

        el.querySelector("#s31-a-val").textContent = a.toFixed(2);
        el.querySelector("#s31-b-val").textContent = bPct.toFixed(2) + "%";
        el.querySelector("#s31-sig-val").textContent = sigPct.toFixed(2) + "%";
        el.querySelector("#s31-r0-val").textContent = r0Pct.toFixed(2) + "%";

        const zs = seededNormals(seed, N);
        const dt = horizon / N;
        const sqdt = Math.sqrt(dt);

        const vPath = [r0 * 100];
        const cPath = [r0 * 100];
        let rv = r0, rc = r0;
        for (let i = 0; i < N; i++) {
          rv = rv + a * (b - rv) * dt + sigV * sqdt * zs[i];
          const rcPos = Math.max(rc, 0);
          rc = Math.max(rc + a * (b - rcPos) * dt + sigC * Math.sqrt(rcPos) * sqdt * zs[i], 0);
          vPath.push(rv * 100);
          cPath.push(rc * 100);
        }

        // Implied zero-coupon yield curves (T = 0.25 .. 15y)
        const tenors = [];
        const vCurve = [];
        const cCurve = [];
        for (let t = 0.25; t <= 15.01; t += 0.5) {
          tenors.push(t);
          vCurve.push(vasicekYield(r0, a, b, sigV, t) * 100);
          cCurve.push(cirYield(r0, a, b, sigC, t) * 100);
        }

        // Left panel: Short-rate paths
        const W = 560, H = 300;
        const padL = { l: 42, r: 222, t: 30, b: 38 };
        const pwL = W - padL.l - padL.r;
        const phL = H - padL.t - padL.b;

        const pathVals = [0, bPct, r0Pct];
        if (mode !== "cir") pathVals.push(...vPath);
        if (mode !== "vasicek") pathVals.push(...cPath);
        let yMin = Math.floor(Math.min(...pathVals) - 0.5);
        let yMax = Math.ceil(Math.max(...pathVals) + 0.5);
        if (yMax - yMin < 5) { yMax += 2; yMin -= 1; }

        const sxL = (i) => padL.l + (i / N) * pwL;
        const syL = (v) => padL.t + phL - ((v - yMin) / (yMax - yMin)) * phL;

        let yTickL = "";
        for (let i = 0; i <= 4; i++) {
          const val = yMin + ((yMax - yMin) * i) / 4;
          yTickL += `<text x="${padL.l - 5}" y="${syL(val) + 3.5}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">${val.toFixed(1)}%</text>`;
        }
        let xTickL = "";
        for (let t = 0; t <= 10; t += 2) {
          xTickL += `<text x="${sxL((t / 10) * N)}" y="${H - padL.b + 14}" text-anchor="middle" font-size="9" fill="var(--ink-subtle)">${t}</text>`;
        }

        const vPts = vPath.map((v, i) => `${sxL(i).toFixed(1)},${syL(v).toFixed(1)}`).join(" ");
        const cPts = cPath.map((v, i) => `${sxL(i).toFixed(1)},${syL(v).toFixed(1)}`).join(" ");

        // Right panel: Zero-coupon yield curve
        const rx0 = 376, rx1 = 546, ryT = 30, ryB = H - 38;
        const pwR = rx1 - rx0, phR = ryB - ryT;
        const cVals = [bPct, r0Pct];
        if (mode !== "cir") cVals.push(...vCurve);
        if (mode !== "vasicek") cVals.push(...cCurve);
        let cMin = Math.floor(Math.min(...cVals) - 0.5);
        let cMax = Math.ceil(Math.max(...cVals) + 0.5);
        if (cMax - cMin < 3) { cMax += 1.5; cMin -= 1; }

        const sxR = (t) => rx0 + (t / 15) * pwR;
        const syR = (v) => ryT + phR - ((v - cMin) / (cMax - cMin)) * phR;

        let yTickR = "";
        for (let i = 0; i <= 4; i++) {
          const val = cMin + ((cMax - cMin) * i) / 4;
          yTickR += `<line x1="${rx0}" y1="${syR(val)}" x2="${rx1}" y2="${syR(val)}" stroke="var(--border)" stroke-dasharray="3 3" />`;
          yTickR += `<text x="${rx0 - 5}" y="${syR(val) + 3.5}" text-anchor="end" font-size="8.5" fill="var(--ink-subtle)">${val.toFixed(1)}%</text>`;
        }
        let xTickR = "";
        for (let t = 0; t <= 15; t += 5) {
          xTickR += `<text x="${sxR(t)}" y="${ryB + 14}" text-anchor="middle" font-size="9" fill="var(--ink-subtle)">${t}</text>`;
        }

        const vcPts = tenors.map((t, i) => `${sxR(t).toFixed(1)},${syR(vCurve[i]).toFixed(1)}`).join(" ");
        const ccPts = tenors.map((t, i) => `${sxR(t).toFixed(1)},${syR(cCurve[i]).toFixed(1)}`).join(" ");

        el.querySelector("#sim31-svg").innerHTML = `
          ${svgGrid(W, H, padL, 5, 4)}
          ${yTickL}
          ${xTickL}
          <line x1="${padL.l}" y1="${syL(bPct)}" x2="${W - padL.r}" y2="${syL(bPct)}" stroke="var(--ink-subtle)" stroke-width="1.2" stroke-dasharray="4 3" />
          <text x="${W - padL.r - 4}" y="${syL(bPct) - 4}" text-anchor="end" font-size="8.5" fill="var(--ink-muted)">长期均值 b=${bPct.toFixed(1)}%</text>
          ${yMin < 0 ? `<line x1="${padL.l}" y1="${syL(0)}" x2="${W - padL.r}" y2="${syL(0)}" stroke="var(--bad)" stroke-width="1.1" stroke-dasharray="2 2" opacity="0.8" />` : ""}
          ${mode !== "cir" ? `<polyline fill="none" stroke="var(--p1)" stroke-width="2" points="${vPts}" />` : ""}
          ${mode !== "vasicek" ? `<polyline fill="none" stroke="var(--p2)" stroke-width="2" points="${cPts}" />` : ""}
          <text x="${padL.l + pwL / 2}" y="17" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">短期利率路径 r(t)</text>
          <text x="${padL.l + pwL / 2}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">模拟时间 (年)</text>

          ${yTickR}
          <line x1="${rx0}" y1="${ryB}" x2="${rx1}" y2="${ryB}" stroke="var(--ink-subtle)" stroke-width="1.4" />
          <line x1="${rx0}" y1="${ryT}" x2="${rx0}" y2="${ryB}" stroke="var(--ink-subtle)" stroke-width="1.4" />
          ${xTickR}
          ${mode !== "cir" ? `<polyline fill="none" stroke="var(--p1)" stroke-width="2.3" points="${vcPts}" />` : ""}
          ${mode !== "vasicek" ? `<polyline fill="none" stroke="var(--p2)" stroke-width="2.3" points="${ccPts}" />` : ""}
          <text x="${(rx0 + rx1) / 2}" y="17" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">零息收益率曲线 R(0,T)</text>
          <text x="${(rx0 + rx1) / 2}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">债券期限 T (年)</text>

          <g transform="translate(${padL.l + 6}, ${padL.t + 5})">
            <rect x="0" y="0" width="102" height="36" rx="5" fill="var(--surface)" stroke="var(--border)" opacity="0.92" />
            <line x1="8" y1="12" x2="22" y2="12" stroke="var(--p1)" stroke-width="2.3" />
            <text x="27" y="15" font-size="9" font-weight="700" fill="var(--ink)">Vasicek</text>
            <line x1="8" y1="26" x2="22" y2="26" stroke="var(--p2)" stroke-width="2.3" />
            <text x="27" y="29" font-size="9" font-weight="700" fill="var(--ink)">CIR (非负)</text>
          </g>
        `;

        const feller = (2 * a * b) / (sigC * sigC);
        const vMin = Math.min(...vPath);
        const negHit = vMin < 0;
        const y10V = vasicekYield(r0, a, b, sigV, 10) * 100;
        const y10C = cirYield(r0, a, b, sigC, 10) * 100;

        el.querySelector("#sim31-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">路径终点 (V / CIR)</span><span class="kpi-num" style="font-size:0.98rem">${vPath[N].toFixed(2)}% / ${cPath[N].toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">Feller 条件 \\(2ab/\\sigma_C^2\\)</span><span class="kpi-num" style="color:${feller >= 1 ? "var(--good)" : "var(--warn)"}">${feller.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">10 年收益率 (V / CIR)</span><span class="kpi-num" style="font-size:0.98rem">${y10V.toFixed(2)}% / ${y10C.toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">Vasicek 最低利率</span><span class="kpi-num" style="color:${negHit ? "var(--bad)" : "var(--ink)"}">${vMin.toFixed(2)}%</span></div>
        `;

        const slopeWord = r0Pct < bPct ? "向上倾斜（正常）" : r0Pct > bPct ? "向下倒挂" : "趋于平坦";
        el.querySelector("#sim31-ins").innerHTML =
          `<strong>模型解读：</strong>当前 \\(r_0=${r0Pct.toFixed(2)}\\%\\) 相对长期均值 \\(b=${bPct.toFixed(2)}\\%\\)，零息收益率曲线呈现<strong>${slopeWord}</strong>形态。调高波动率 \\(\\sigma\\) 或切换路径可见 Vasicek 允许利率跌破零（当前最低 \\(${vMin.toFixed(2)}\\%\\)），而 CIR 凭借 \\(\\sqrt{r}\\) 扩散项始终保持非负；当 Feller 比率 \\(2ab/\\sigma_C^2 \\ge 1\\) 时 CIR 严格为正。`;
        applyMath(el);
      }

      el.querySelectorAll("#s31-modes .preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#s31-modes .preset-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          mode = btn.dataset.m;
          update();
        });
      });

      el.querySelector("#s31-reseed").addEventListener("click", () => {
        seed += 29;
        update();
      });

      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };
})();
