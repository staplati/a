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
    s += `<line x1="${pad.l}" y1="${H - pad.b}" x2="${W - pad.r}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-width="1.4" />`;
    s += `<line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-width="1.4" />`;
    return s;
  }

  function svgPanelGrid(x0, y0, pw, ph, xTicks, yTicks) {
    let s = "";
    for (let i = 0; i <= yTicks; i++) {
      const y = y0 + (ph * i) / yTicks;
      s += `<line x1="${x0}" y1="${y.toFixed(1)}" x2="${x0 + pw}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 3" />`;
    }
    for (let i = 0; i <= xTicks; i++) {
      const x = x0 + (pw * i) / xTicks;
      s += `<line x1="${x.toFixed(1)}" y1="${y0}" x2="${x.toFixed(1)}" y2="${y0 + ph}" stroke="var(--border)" stroke-dasharray="3 3" />`;
    }
    s += `<line x1="${x0}" y1="${y0 + ph}" x2="${x0 + pw}" y2="${y0 + ph}" stroke="var(--ink-subtle)" stroke-width="1.4" />`;
    s += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 + ph}" stroke="var(--ink-subtle)" stroke-width="1.4" />`;
    return s;
  }

  function applyMath(el) {
    if (typeof window.renderOptMath === "function") window.renderOptMath(el);
  }

  // === Shared Quantitative Helpers ===
  function normPDF(x) {
    return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
  }

  function normCDF(x) {
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const d = 0.3989422804014327 * Math.exp(-0.5 * x * x);
    const p =
      d *
      t *
      (0.31938153 +
        t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x >= 0 ? 1 - p : p;
  }

  function normInv(p) {
    const q = Math.min(Math.max(p, 1e-9), 1 - 1e-9);
    const a1 = -39.69683028665376, a2 = 220.9460984245205, a3 = -275.9285104469687;
    const a4 = 138.357751867269, a5 = -30.66479806614716, a6 = 2.506628277459239;
    const b1 = -54.47609879822406, b2 = 161.5858368580409, b3 = -155.6989798598866;
    const b4 = 66.80131188771972, b5 = -13.28068155288572;
    const c1 = -0.007784894002430293, c2 = -0.3223964580411365, c3 = -2.400758277161838;
    const c4 = -2.549732539343734, c5 = 4.374664141464968, c6 = 2.938163982698783;
    const d1 = 0.007784695709041462, d2 = 0.3224671290700398, d3 = 2.445134137142996;
    const d4 = 3.754408661907416;
    const plow = 0.02425;
    const phigh = 1 - plow;
    if (q < plow) {
      const r = Math.sqrt(-2 * Math.log(q));
      return (((((c1 * r + c2) * r + c3) * r + c4) * r + c5) * r + c6) /
        ((((d1 * r + d2) * r + d3) * r + d4) * r + 1);
    }
    if (q <= phigh) {
      const r = q - 0.5;
      const s = r * r;
      return ((((((a1 * s + a2) * s + a3) * s + a4) * s + a5) * s + a6) * r) /
        (((((b1 * s + b2) * s + b3) * s + b4) * s + b5) * s + 1);
    }
    const r = Math.sqrt(-2 * Math.log(1 - q));
    return -(((((c1 * r + c2) * r + c3) * r + c4) * r + c5) * r + c6) /
      ((((d1 * r + d2) * r + d3) * r + d4) * r + 1);
  }

  function bsmCall(S, K, r, q, sigma, T) {
    if (T <= 0 || sigma <= 0) return Math.max(0, S * Math.exp(-q * T) - K * Math.exp(-r * T));
    const sqrtT = Math.sqrt(T);
    const d1 = (Math.log(S / K) + (r - q + 0.5 * sigma * sigma) * T) / (sigma * sqrtT);
    const d2 = d1 - sigma * sqrtT;
    return S * Math.exp(-q * T) * normCDF(d1) - K * Math.exp(-r * T) * normCDF(d2);
  }

  function logGamma(z) {
    const p = [
      676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61502916214059, 12.507343278686905, -0.13857109526572012,
      9.9843695780195716e-6, 1.5056327351493116e-7,
    ];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
    let x = 0.99999999999980993;
    const zm = z - 1;
    for (let i = 0; i < p.length; i++) x += p[i] / (zm + i + 1);
    const t = zm + p.length - 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (zm + 0.5) * Math.log(t) - t + Math.log(x);
  }

  function studentTPDF(x, df) {
    const c = Math.exp(logGamma((df + 1) / 2) - logGamma(df / 2)) / Math.sqrt(df * Math.PI);
    return c * Math.pow(1 + (x * x) / df, -(df + 1) / 2);
  }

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

  // Generate reusable deterministic standard normal variates for MC simulator
  const MAX_MC = 20000;
  const mcNormals = (function () {
    const rng = mulberry32(20261220);
    const arr = new Float64Array(MAX_MC);
    for (let i = 0; i < MAX_MC; i += 2) {
      const u1 = Math.max(rng(), 1e-12);
      const u2 = rng();
      const mag = Math.sqrt(-2 * Math.log(u1));
      arr[i] = mag * Math.cos(2 * Math.PI * u2);
      if (i + 1 < MAX_MC) arr[i + 1] = mag * Math.sin(2 * Math.PI * u2);
    }
    return arr;
  })();

  // =========================================================================
  // Ch. 20: Volatility Smile / Skew & Implied Risk-Neutral Distribution
  // =========================================================================
  window.OPT_SIMULATORS[20] = {
    title: "波动率微笑 / 偏斜与隐含风险中性分布模拟器",
    subtitle: "切换股票偏斜、外汇微笑与平直 BSM 预设，观察执行价比率变化如何映射出市场隐含尾厚与偏态",
    render(el) {
      let atm = 22, skew = -32, curv = 40;
      const presets = {
        equity: { atm: 22, skew: -32, curv: 40 },
        fx: { atm: 12, skew: 0, curv: 90 },
        flat: { atm: 20, skew: 0, curv: 0 },
      };

      el.innerHTML = `
        <div class="sim-presets" id="sim20-presets">
          <button type="button" class="preset-btn active" data-preset="equity">股票偏斜 (Equity Skew)</button>
          <button type="button" class="preset-btn" data-preset="fx">外汇微笑 (FX Smile)</button>
          <button type="button" class="preset-btn" data-preset="flat">平直 BSM (Flat BSM)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim20-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim20-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s20-atm", "平值波动率 \\(\\sigma_{\\mathrm{ATM}}\\)", 8, 50, 1, atm, "%")}
            ${sliderHtml("s20-skew", "偏斜斜率 \\(b_1\\) (负值为左偏)", -60, 30, 2, skew, "%")}
            ${sliderHtml("s20-curv", "微笑曲率 / 峰度 \\(b_2\\)", 0, 140, 5, curv, "%")}
            <div class="sim-insight" id="sim20-ins"></div>
          </div>
        </div>
      `;

      const presetBtns = el.querySelectorAll(".preset-btn");

      function setActivePreset(key) {
        presetBtns.forEach((b) => b.classList.toggle("active", b.dataset.preset === key));
      }

      function ivAt(m) {
        const x = Math.log(m);
        return Math.min(0.95, Math.max(0.04, atm / 100 + (skew / 100) * x + (curv / 100) * x * x));
      }

      function update() {
        atm = parseFloat(el.querySelector("#s20-atm").value);
        skew = parseFloat(el.querySelector("#s20-skew").value);
        curv = parseFloat(el.querySelector("#s20-curv").value);

        el.querySelector("#s20-atm-val").textContent = atm.toFixed(0) + "%";
        el.querySelector("#s20-skew-val").textContent = (skew >= 0 ? "+" : "") + skew.toFixed(0) + "%";
        el.querySelector("#s20-curv-val").textContent = curv.toFixed(0) + "%";

        const S0 = 100, r = 0.03, T = 1.0;
        const mMin = 0.7, mMax = 1.3;
        const mSamples = [];
        let ivMin = 1, ivMax = 0;
        for (let i = 0; i <= 60; i++) {
          const m = mMin + ((mMax - mMin) * i) / 60;
          const v = ivAt(m);
          mSamples.push({ m, v });
          if (v < ivMin) ivMin = v;
          if (v > ivMax) ivMax = v;
        }
        const yMin = Math.max(0, Math.floor((ivMin * 100 - 4) / 5) * 5);
        const yMax = Math.max(yMin + 15, Math.ceil((ivMax * 100 + 5) / 5) * 5);

        // Panel 1: Implied Volatility Smile
        const p1 = { x: 52, y: 20, w: 486, h: 122 };
        const sx1 = (m) => p1.x + ((m - mMin) / (mMax - mMin)) * p1.w;
        const sy1 = (pct) => p1.y + p1.h - ((pct - yMin) / (yMax - yMin)) * p1.h;

        const smilePts = mSamples.map((d) => `${sx1(d.m).toFixed(1)},${sy1(d.v * 100).toFixed(1)}`).join(" ");
        const flatY = sy1(atm);

        let yLabels1 = "";
        for (let i = 0; i <= 4; i++) {
          const val = yMin + ((yMax - yMin) * i) / 4;
          const yy = sy1(val);
          yLabels1 += `<text x="${p1.x - 6}" y="${(yy + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${val.toFixed(0)}%</text>`;
        }
        let xLabels1 = "";
        [0.7, 0.85, 1.0, 1.15, 1.3].forEach((m) => {
          xLabels1 += `<text x="${sx1(m).toFixed(1)}" y="${p1.y + p1.h + 13}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${m.toFixed(2)}</text>`;
        });

        // Panel 2: Qualitative Implied Risk-Neutral Return Density vs Lognormal (Normal log-return) benchmark
        // Uses a smooth positive two-component mixture matching Hull Ch.20 intuition:
        // negative skew -> thicker left tail & thinner right tail; smile curvature -> symmetric fat tails & taller peak.
        const p2 = { x: 52, y: 184, w: 486, h: 86 };
        const sigRef = Math.max(0.06, atm / 100);
        const skewStrength = Math.max(-1, Math.min(1, skew / 45)); // negative for equity crash skew
        const kurtStrength = Math.max(0, Math.min(1, curv / 100)); // positive for smile fat tails

        // Base lognormal log-return density: x = ln(S_T / S_0), mean = -0.5*sig^2, std = sig
        const mu0 = -0.5 * sigRef * sigRef;
        // Construct qualitative positive mixture density in standardized log-return space z = (x - mu0)/sigRef
        // wTail puts probability mass into shifted/wider crisis or jump regime
        const wJump = Math.min(0.42, 0.30 * kurtStrength + 0.24 * Math.abs(skewStrength));
        const shiftJump = skewStrength * 1.65; // negative shifts jump component left (equity left tail)
        const sdJump = 1.0 + 1.15 * kurtStrength + 0.45 * Math.abs(skewStrength);
        // Compensate core center so overall mean matches mu0 (risk-neutral martingale intuition)
        const shiftCore = wJump < 0.99 ? -(wJump * shiftJump) / (1 - wJump) : 0;
        const sdCore = Math.max(0.58, 1.0 - 0.32 * kurtStrength - 0.14 * Math.abs(skewStrength));

        const zMin = -3.8, zMax = 3.8;
        const pdfLN = [];
        const pdfImp = [];
        let maxPdf = 0;
        let leftTailImp = 0, leftTailLN = 0, rightTailImp = 0, rightTailLN = 0;
        const nPts = 96;
        const dz = (zMax - zMin) / nPts;

        for (let i = 0; i <= nPts; i++) {
          const z = zMin + i * dz;
          const gLN = normPDF(z);
          const gImp =
            (1 - wJump) * (normPDF((z - shiftCore) / sdCore) / sdCore) +
            wJump * (normPDF((z - shiftJump) / sdJump) / sdJump);
          pdfLN.push({ z, g: gLN });
          pdfImp.push({ z, g: gImp });
          if (gLN > maxPdf) maxPdf = gLN;
          if (gImp > maxPdf) maxPdf = gImp;
          if (z <= -1.9) {
            leftTailImp += gImp * dz;
            leftTailLN += gLN * dz;
          }
          if (z >= 1.9) {
            rightTailImp += gImp * dz;
            rightTailLN += gLN * dz;
          }
        }
        maxPdf = Math.max(maxPdf * 1.15, 0.01);
        const sx2 = (z) => p2.x + ((z - zMin) / (zMax - zMin)) * p2.w;
        const sy2 = (g) => p2.y + p2.h - (g / maxPdf) * p2.h;

        const lnPath = pdfLN.map((d) => `${sx2(d.z).toFixed(1)},${sy2(d.g).toFixed(1)}`).join(" ");
        const smPath = pdfImp.map((d) => `${sx2(d.z).toFixed(1)},${sy2(d.g).toFixed(1)}`).join(" ");
        const smArea = `${sx2(zMin).toFixed(1)},${(p2.y + p2.h).toFixed(1)} ${smPath} ${sx2(zMax).toFixed(1)},${(p2.y + p2.h).toFixed(1)}`;

        let xLabels2 = "";
        [-3, -1.5, 0, 1.5, 3].forEach((z) => {
          const ratio = Math.exp(mu0 + z * sigRef);
          xLabels2 += `<text x="${sx2(z).toFixed(1)}" y="${p2.y + p2.h + 13}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${ratio.toFixed(2)}</text>`;
        });

        const ivPut = ivAt(0.8) * 100;
        const ivCall = ivAt(1.2) * 100;
        const skewSpread = ivPut - ivCall;
        let tailDesc = "接近对数正态";
        if (Math.abs(skew) >= 10 && skew < 0) tailDesc = "左尾加厚 (崩盘担忧)";
        else if (Math.abs(skew) >= 10 && skew > 0) tailDesc = "右尾加厚 (上涨偏态)";
        else if (curv >= 45) tailDesc = "双侧肥尾 (尖峰厚尾)";

        const hasHighCurv = curv >= 110 && Math.abs(skew) >= 36;
        const arbBadge = hasHighCurv
          ? `<rect x="${p2.x + p2.w - 154}" y="${p2.y + 4}" width="150" height="18" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1" />
             <text x="${p2.x + p2.w - 79}" y="${p2.y + 16}" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--warn)">警示: 极端曲率需防蝶式套利</text>`
          : "";

        el.querySelector("#sim20-svg").innerHTML = `
          ${svgPanelGrid(p1.x, p1.y, p1.w, p1.h, 6, 4)}
          ${yLabels1}${xLabels1}
          <line x1="${p1.x}" y1="${flatY.toFixed(1)}" x2="${p1.x + p1.w}" y2="${flatY.toFixed(1)}" stroke="var(--ink-subtle)" stroke-width="1.4" stroke-dasharray="5 4" />
          <line x1="${sx1(1.0).toFixed(1)}" y1="${p1.y}" x2="${sx1(1.0).toFixed(1)}" y2="${p1.y + p1.h}" stroke="var(--border-strong)" stroke-dasharray="3 3" />
          <polyline fill="none" stroke="var(--p4)" stroke-width="2.8" points="${smilePts}" />
          <circle cx="${sx1(0.8).toFixed(1)}" cy="${sy1(ivPut).toFixed(1)}" r="4.5" fill="var(--bad)" />
          <circle cx="${sx1(1.0).toFixed(1)}" cy="${sy1(atm).toFixed(1)}" r="4.5" fill="var(--p4)" />
          <circle cx="${sx1(1.2).toFixed(1)}" cy="${sy1(ivCall).toFixed(1)}" r="4.5" fill="var(--p2)" />
          <text x="${p1.x + 8}" y="${p1.y + 13}" font-size="10.5" font-weight="700" fill="var(--ink)">隐含波动率曲线 IV(K/S_0)</text>
          <text x="${p1.x + p1.w - 6}" y="${p1.y + 13}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">虚线: BSM 平直波动率</text>
          <text x="${p1.x + p1.w / 2}" y="${p1.y + p1.h + 25}" text-anchor="middle" font-size="9.8" fill="var(--ink-muted)">执行价比率 K / S_0 (平值 = 1.00)</text>

          ${svgPanelGrid(p2.x, p2.y, p2.w, p2.h, 4, 3)}
          ${xLabels2}
          <polygon points="${smArea}" fill="var(--p4)" fill-opacity="0.16" />
          <polyline fill="none" stroke="var(--ink-subtle)" stroke-width="1.8" stroke-dasharray="4 3" points="${lnPath}" />
          <polyline fill="none" stroke="var(--p4)" stroke-width="2.3" points="${smPath}" />
          ${arbBadge}
          <text x="${p2.x + 8}" y="${p2.y + 12}" font-size="10.5" font-weight="700" fill="var(--ink)">定性隐含风险中性分布 vs 对数正态基准</text>
          <text x="${p2.x + 8}" y="${p2.y + 24}" font-size="9.2" fill="var(--ink-subtle)">紫实线: 微笑隐含尾厚 | 灰虚线: 对数正态</text>
          <text x="${p2.x + p2.w / 2}" y="${p2.y + p2.h + 25}" text-anchor="middle" font-size="9.8" fill="var(--ink-muted)">到期资产价格比率 S_T / S_0 (对数收益标度)</text>
        `;

        const leftRatio = leftTailLN > 1e-6 ? (leftTailImp / leftTailLN).toFixed(2) : "1.00";
        const rightRatio = rightTailLN > 1e-6 ? (rightTailImp / rightTailLN).toFixed(2) : "1.00";

        el.querySelector("#sim20-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">虚值看跌 \\(K/S_0=0.80\\)</span><span class="kpi-num" style="color:var(--bad)">${ivPut.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">虚值看涨 \\(K/S_0=1.20\\)</span><span class="kpi-num" style="color:var(--p2)">${ivCall.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">左/右尾相对厚薄</span><span class="kpi-num" style="font-size:0.94rem">${leftRatio}x / ${rightRatio}x</span></div>
          <div class="kpi-card"><span class="kpi-label">风险中性分布特征</span><span class="kpi-num" style="font-size:0.86rem">${tailDesc}</span></div>
        `;

        el.querySelector("#sim20-ins").innerHTML =
          `<strong>模型解读：</strong>由布里登-利岑伯格关系，期权价格对执行价的二阶导数 \\(\\partial^2 C / \\partial K^2\\) 决定了隐含风险中性密度；下图用无套利混合分布定性对比其相对于对数正态基准的尾厚变化。` +
          `当前虚值看跌与看涨波动率差为 \\(${skewSpread >= 0 ? "+" : ""}${skewSpread.toFixed(1)}\\) 个百分点：` +
          (skew < -10
            ? `股票市场因恐慌避险与杠杆效应呈显著左偏，左尾显著厚于对数正态，市场为下行保护支付高溢价。`
            : curv >= 45 && Math.abs(skew) <= 10
            ? `外汇市场常呈对称微笑，反映汇率跳跃与双侧肥尾特征，尖峰厚尾使极端行情概率高于对数正态。`
            : `当斜率与曲率趋近 \\(0\\) 时，隐含分布完全重合于 BSM 的对数正态基准。`) +
          (hasHighCurv ? ` <span style="color:var(--warn);font-weight:700">提示：曲率与偏斜同时极端偏大时，实际参数化微笑需检验蝶式无套利约束。</span>` : "");
        applyMath(el);
      }

      presetBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = presets[btn.dataset.preset];
          if (!p) return;
          el.querySelector("#s20-atm").value = p.atm;
          el.querySelector("#s20-skew").value = p.skew;
          el.querySelector("#s20-curv").value = p.curv;
          setActivePreset(btn.dataset.preset);
          update();
        });
      });

      el.querySelectorAll("input").forEach((inp) => {
        inp.addEventListener("input", () => {
          presetBtns.forEach((b) => b.classList.remove("active"));
          update();
        });
      });
      update();
    },
  };

  // =========================================================================
  // Ch. 21: Numerical Methods Convergence (Binomial / Trinomial vs MC SE)
  // =========================================================================
  window.OPT_SIMULATORS[21] = {
    title: "数值方法收敛对比器：二叉树 / 三叉树 vs 蒙特卡洛标准误",
    subtitle: "调整树步数 N、蒙特卡洛路径数 M 与波动率，对比锯齿收敛与 1/sqrt(M) 误差带及对偶变量降噪效果",
    render(el) {
      let N = 60, M = 4000, sigmaPct = 25, antithetic = true;
      const S0 = 100, K = 100, r = 0.05, T = 1.0;

      function crrCall(steps, vol) {
        const dt = T / steps;
        const u = Math.exp(vol * Math.sqrt(dt));
        const d = 1 / u;
        const p = (Math.exp(r * dt) - d) / (u - d);
        const disc = Math.exp(-r * dt);
        const vals = new Float64Array(steps + 1);
        for (let i = 0; i <= steps; i++) {
          const s = S0 * Math.pow(u, i) * Math.pow(d, steps - i);
          vals[i] = Math.max(0, s - K);
        }
        for (let j = steps - 1; j >= 0; j--) {
          for (let i = 0; i <= j; i++) {
            vals[i] = disc * (p * vals[i + 1] + (1 - p) * vals[i]);
          }
        }
        return vals[0];
      }

      function trinomialCall(steps, vol) {
        const dt = T / steps;
        const dx = vol * Math.sqrt(3 * dt);
        const drift = r - 0.5 * vol * vol;
        const term = (vol * vol * dt + drift * drift * dt * dt) / (dx * dx);
        const shift = (drift * dt) / dx;
        const pu = 0.5 * (term + shift);
        const pd = 0.5 * (term - shift);
        const pm = 1 - pu - pd;
        const disc = Math.exp(-r * dt);
        const size = 2 * steps + 1;
        let vals = new Float64Array(size);
        let next = new Float64Array(size);
        for (let i = 0; i < size; i++) {
          const s = S0 * Math.exp((i - steps) * dx);
          vals[i] = Math.max(0, s - K);
        }
        for (let j = steps - 1; j >= 0; j--) {
          const width = 2 * j + 1;
          for (let i = 0; i < width; i++) {
            next[i] = disc * (pu * vals[i + 2] + pm * vals[i + 1] + pd * vals[i]);
          }
          const tmp = vals;
          vals = next;
          next = tmp;
        }
        return vals[0];
      }

      function mcEstimate(paths, vol, useAnti) {
        const drift = (r - 0.5 * vol * vol) * T;
        const volT = vol * Math.sqrt(T);
        const disc = Math.exp(-r * T);
        let sum = 0, sumSq = 0;
        if (!useAnti) {
          for (let i = 0; i < paths; i++) {
            const st = S0 * Math.exp(drift + volT * mcNormals[i]);
            const pay = disc * Math.max(0, st - K);
            sum += pay;
            sumSq += pay * pay;
          }
          const mean = sum / paths;
          const varPop = Math.max(0, sumSq / paths - mean * mean);
          return { mean, se: Math.sqrt(varPop / paths) };
        }
        const pairs = Math.max(1, Math.floor(paths / 2));
        for (let i = 0; i < pairs; i++) {
          const z = mcNormals[i];
          const p1 = disc * Math.max(0, S0 * Math.exp(drift + volT * z) - K);
          const p2 = disc * Math.max(0, S0 * Math.exp(drift - volT * z) - K);
          const avg = 0.5 * (p1 + p2);
          sum += avg;
          sumSq += avg * avg;
        }
        const mean = sum / pairs;
        const varPop = Math.max(0, sumSq / pairs - mean * mean);
        return { mean, se: Math.sqrt(varPop / pairs) };
      }

      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim21-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim21-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s21-n", "树模型步数 \\(N\\)", 10, 200, 2, N, " 步")}
            ${sliderHtml("s21-m", "蒙特卡洛路径数 \\(M\\)", 500, 20000, 500, M, " 条")}
            ${sliderHtml("s21-sig", "年化波动率 \\(\\sigma\\)", 10, 60, 2, sigmaPct, "%")}
            <div class="control-row">
              <div class="control-label" style="margin-bottom:0;align-items:center">
                <span>对偶变量降噪 (Antithetic)</span>
                <button type="button" class="preset-btn active" id="s21-anti" style="padding:3px 12px">已开启</button>
              </div>
            </div>
            <div class="sim-insight" id="sim21-ins"></div>
          </div>
        </div>
      `;

      const antiBtn = el.querySelector("#s21-anti");
      antiBtn.addEventListener("click", () => {
        antithetic = !antithetic;
        antiBtn.classList.toggle("active", antithetic);
        antiBtn.textContent = antithetic ? "已开启" : "已关闭";
        update();
      });

      function update() {
        N = parseInt(el.querySelector("#s21-n").value, 10);
        M = parseInt(el.querySelector("#s21-m").value, 10);
        sigmaPct = parseFloat(el.querySelector("#s21-sig").value);
        el.querySelector("#s21-n-val").textContent = N + " 步";
        el.querySelector("#s21-m-val").textContent = M + " 条";
        el.querySelector("#s21-sig-val").textContent = sigmaPct.toFixed(0) + "%";

        const vol = sigmaPct / 100;
        const bsm = bsmCall(S0, K, r, 0, vol, T);

        // Panel 1: CRR Binomial & Trinomial convergence across N
        const treeSeries = [];
        let maxDev = 0.25;
        for (let st = 10; st <= 200; st += 5) {
          const bc = crrCall(st, vol);
          const tc = trinomialCall(st, vol);
          treeSeries.push({ st, bc, tc });
          maxDev = Math.max(maxDev, Math.abs(bc - bsm), Math.abs(tc - bsm));
        }
        // Also ensure odd steps show oscillation nicely: sample 10,11,12..60 then sparser
        const oscPts = [];
        for (let st = 10; st <= 200; st += (st < 60 ? 3 : 7)) {
          oscPts.push({ st, bc: crrCall(st, vol), tc: trinomialCall(st, vol) });
        }
        oscPts.forEach((d) => {
          maxDev = Math.max(maxDev, Math.abs(d.bc - bsm), Math.abs(d.tc - bsm));
        });
        const curBin = crrCall(N, vol);
        const curTri = trinomialCall(N, vol);
        maxDev = Math.max(maxDev, Math.abs(curBin - bsm), Math.abs(curTri - bsm)) * 1.18;

        const p1 = { x: 54, y: 20, w: 484, h: 112 };
        const sx1 = (st) => p1.x + ((st - 10) / 190) * p1.w;
        const sy1 = (err) => p1.y + p1.h / 2 - (err / maxDev) * (p1.h / 2 - 4);

        const binLine = oscPts.map((d) => `${sx1(d.st).toFixed(1)},${sy1(d.bc - bsm).toFixed(1)}`).join(" ");
        const triLine = oscPts.map((d) => `${sx1(d.st).toFixed(1)},${sy1(d.tc - bsm).toFixed(1)}`).join(" ");

        // Panel 2: Monte Carlo 95% confidence band across M
        const mcSeries = [];
        const plainRef = mcEstimate(M, vol, false);
        const curMc = mcEstimate(M, vol, antithetic);
        let maxMcBand = Math.max(0.4, curMc.se * 2.2);
        for (let m = 500; m <= 20000; m += 1000) {
          const est = mcEstimate(m, vol, antithetic);
          mcSeries.push({ m, mean: est.mean, se: est.se });
          maxMcBand = Math.max(maxMcBand, Math.abs(est.mean - bsm) * 1.15, 1.96 * est.se * 1.15);
        }
        maxMcBand = Math.min(maxMcBand, Math.max(2.5, bsm * 0.35));

        const p2 = { x: 54, y: 176, w: 484, h: 92 };
        const sx2 = (m) => p2.x + ((m - 500) / 19500) * p2.w;
        const sy2 = (err) => {
          const clamped = Math.max(-maxMcBand, Math.min(maxMcBand, err));
          return p2.y + p2.h / 2 - (clamped / maxMcBand) * (p2.h / 2 - 4);
        };

        const upperBand = mcSeries.map((d) => `${sx2(d.m).toFixed(1)},${sy2(1.96 * d.se).toFixed(1)}`);
        const lowerBand = mcSeries.slice().reverse().map((d) => `${sx2(d.m).toFixed(1)},${sy2(-1.96 * d.se).toFixed(1)}`);
        const mcLine = mcSeries.map((d) => `${sx2(d.m).toFixed(1)},${sy2(d.mean - bsm).toFixed(1)}`).join(" ");

        const seReduction = plainRef.se > 0 ? (1 - curMc.se / plainRef.se) * 100 : 0;

        el.querySelector("#sim21-svg").innerHTML = `
          ${svgPanelGrid(p1.x, p1.y, p1.w, p1.h, 5, 4)}
          <line x1="${p1.x}" y1="${(p1.y + p1.h / 2).toFixed(1)}" x2="${p1.x + p1.w}" y2="${(p1.y + p1.h / 2).toFixed(1)}" stroke="var(--ink-subtle)" stroke-width="1.4" stroke-dasharray="4 3" />
          <line x1="${sx1(N).toFixed(1)}" y1="${p1.y}" x2="${sx1(N).toFixed(1)}" y2="${p1.y + p1.h}" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="3 3" />
          <polyline fill="none" stroke="var(--p3)" stroke-width="2" points="${binLine}" />
          <polyline fill="none" stroke="var(--p2)" stroke-width="2.2" points="${triLine}" />
          <circle cx="${sx1(N).toFixed(1)}" cy="${sy1(curBin - bsm).toFixed(1)}" r="4.5" fill="var(--p3)" />
          <circle cx="${sx1(N).toFixed(1)}" cy="${sy1(curTri - bsm).toFixed(1)}" r="4.5" fill="var(--p2)" />
          <text x="${p1.x - 5}" y="${p1.y + 8}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">+${maxDev.toFixed(2)}</text>
          <text x="${p1.x - 5}" y="${(p1.y + p1.h / 2 + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">0</text>
          <text x="${p1.x - 5}" y="${p1.y + p1.h}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">-${maxDev.toFixed(2)}</text>
          <text x="${p1.x + 8}" y="${p1.y + 12}" font-size="10.2" font-weight="700" fill="var(--ink)">树模型定价误差 (相对 BSM 基准 = ${bsm.toFixed(2)})</text>
          <text x="${p1.x + p1.w - 6}" y="${p1.y + 12}" text-anchor="end" font-size="9.2" fill="var(--ink-subtle)">橙: 二叉树 | 青: 三叉树</text>
          <text x="${p1.x + p1.w / 2}" y="${p1.y + p1.h + 15}" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">时间步数 N (10 - 200)</text>

          ${svgPanelGrid(p2.x, p2.y, p2.w, p2.h, 5, 4)}
          <polygon points="${upperBand.concat(lowerBand).join(" ")}" fill="var(--p4)" fill-opacity="0.16" />
          <line x1="${p2.x}" y1="${(p2.y + p2.h / 2).toFixed(1)}" x2="${p2.x + p2.w}" y2="${(p2.y + p2.h / 2).toFixed(1)}" stroke="var(--ink-subtle)" stroke-width="1.4" stroke-dasharray="4 3" />
          <line x1="${sx2(M).toFixed(1)}" y1="${p2.y}" x2="${sx2(M).toFixed(1)}" y2="${p2.y + p2.h}" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="3 3" />
          <polyline fill="none" stroke="var(--p4)" stroke-width="2" points="${mcLine}" />
          <circle cx="${sx2(M).toFixed(1)}" cy="${sy2(curMc.mean - bsm).toFixed(1)}" r="4.5" fill="var(--p4)" />
          <text x="${p2.x - 5}" y="${p2.y + 8}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">+${maxMcBand.toFixed(2)}</text>
          <text x="${p2.x - 5}" y="${(p2.y + p2.h / 2 + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">0</text>
          <text x="${p2.x - 5}" y="${p2.y + p2.h}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">-${maxMcBand.toFixed(2)}</text>
          <text x="${p2.x + 8}" y="${p2.y + 12}" font-size="10.2" font-weight="700" fill="var(--ink)">蒙特卡洛误差与 95% 置信带 (+/-1.96 SE)</text>
          <text x="${p2.x + p2.w - 6}" y="${p2.y + 12}" text-anchor="end" font-size="9.2" fill="var(--ink-subtle)">${antithetic ? "对偶变量: 开启" : "对偶变量: 关闭"}</text>
          <text x="${p2.x + p2.w / 2}" y="${p2.y + p2.h + 18}" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">模拟路径数 M (500 - 20000)</text>
        `;

        el.querySelector("#sim21-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">BSM 精确理论价</span><span class="kpi-num">${bsm.toFixed(3)}</span></div>
          <div class="kpi-card"><span class="kpi-label">二叉树误差 (\\(N=${N}\\))</span><span class="kpi-num" style="color:var(--p3)">${(curBin - bsm >= 0 ? "+" : "") + (curBin - bsm).toFixed(3)}</span></div>
          <div class="kpi-card"><span class="kpi-label">三叉树误差 (\\(N=${N}\\))</span><span class="kpi-num" style="color:var(--p2)">${(curTri - bsm >= 0 ? "+" : "") + (curTri - bsm).toFixed(3)}</span></div>
          <div class="kpi-card"><span class="kpi-label">MC 标准误 \\(\\mathrm{SE}\\)</span><span class="kpi-num" style="color:var(--p4)">${curMc.se.toFixed(3)}</span></div>
        `;

        el.querySelector("#sim21-ins").innerHTML =
          `<strong>模型解读：</strong>固定平值看涨期权参数 \\(S_0=K=100, r=5\\%, T=1\\)。` +
          `CRR 二叉树随步数奇偶交替呈锯齿状收敛，三叉树因节点匹配更平滑通常误差更小；` +
          `蒙特卡洛标准误按 \\(1/\\sqrt{M}\\) 缓慢下降（精度提高 10 倍需增加 100 倍路径）。` +
          (antithetic
            ? `开启对偶变量法 \\((Z,-Z)\\) 后，当前标准误较朴素模拟下降了 <strong>${seReduction.toFixed(1)}%</strong>。`
            : `建议开启对偶变量法，利用负相关样本显著压缩 95% 置信带。`);
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", update));
      update();
    },
  };

  // =========================================================================
  // Ch. 22: VaR & Expected Shortfall (ES) Tail Risk Simulator
  // =========================================================================
  window.OPT_SIMULATORS[22] = {
    title: "在险价值 VaR 与期望亏空 ES 尾部风险模拟器",
    subtitle: "对比正态分布与肥尾学生 t 分布，观察置信水平、波动率与持有期如何放大 VaR 阈值与 ES 尾部均值",
    render(el) {
      let alphaPct = 99.0, volPct = 1.5, horizon = 10, distType = "normal", df = 5;
      const portVal = 100; // 100 万元

      el.innerHTML = `
        <div class="sim-presets" id="sim22-dist">
          <button type="button" class="preset-btn active" data-dist="normal">正态分布 (Normal)</button>
          <button type="button" class="preset-btn" data-dist="t">肥尾学生 t 分布 (Student-t)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim22-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim22-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s22-alpha", "置信水平 \\(\\alpha\\)", 90.0, 99.9, 0.1, alphaPct.toFixed(1), "%")}
            ${sliderHtml("s22-vol", "组合日波动率 \\(\\sigma_p\\)", 0.5, 5.0, 0.1, volPct.toFixed(1), "%")}
            ${sliderHtml("s22-h", "风险持有期 \\(N\\)", 1, 20, 1, horizon, " 天")}
            <div id="s22-df-wrap" style="opacity:0.55">
              ${sliderHtml("s22-df", "学生 t 自由度 \\(\\nu\\) (越小越肥尾)", 3, 30, 1, df, "")}
            </div>
            <div class="sim-insight" id="sim22-ins"></div>
          </div>
        </div>
      `;

      const distBtns = el.querySelectorAll("[data-dist]");
      distBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          distType = btn.dataset.dist;
          distBtns.forEach((b) => b.classList.toggle("active", b.dataset.dist === distType));
          el.querySelector("#s22-df-wrap").style.opacity = distType === "t" ? "1" : "0.55";
          update();
        });
      });

      function unitStudentTStats(alpha, nu) {
        // Integrate standard t(nu) PDF on a fine grid to locate exact quantile q_alpha
        const maxX = Math.max(12, Math.min(40, Math.sqrt(nu / (Math.pow(1 - alpha, 2 / nu) || 1e-6)) * 1.4));
        const steps = 1600;
        const dx = (2 * maxX) / steps;
        let cdf = 0;
        let qRaw = maxX;
        let prevX = -maxX;
        let prevF = studentTPDF(prevX, nu);
        for (let i = 1; i <= steps; i++) {
          const x = -maxX + i * dx;
          const f = studentTPDF(x, nu);
          const area = 0.5 * (prevF + f) * dx;
          if (cdf + area >= alpha) {
            const frac = area > 0 ? (alpha - cdf) / area : 0;
            qRaw = prevX + frac * dx;
            break;
          }
          cdf += area;
          prevX = x;
          prevF = f;
        }
        // Exact conditional expectation formula for standard t(nu): E[X | X >= q]
        const esRaw = (studentTPDF(qRaw, nu) / (1 - alpha)) * ((nu + qRaw * qRaw) / (nu - 1));
        const scale = Math.sqrt((nu - 2) / nu); // normalize variance to 1
        return { z: qRaw * scale, esZ: esRaw * scale, scale };
      }

      function update() {
        alphaPct = parseFloat(el.querySelector("#s22-alpha").value);
        volPct = parseFloat(el.querySelector("#s22-vol").value);
        horizon = parseInt(el.querySelector("#s22-h").value, 10);
        df = parseInt(el.querySelector("#s22-df").value, 10);

        el.querySelector("#s22-alpha-val").textContent = alphaPct.toFixed(1) + "%";
        el.querySelector("#s22-vol-val").textContent = volPct.toFixed(1) + "%";
        el.querySelector("#s22-h-val").textContent = horizon + " 天";
        el.querySelector("#s22-df-val").textContent = df;

        const alpha = alphaPct / 100;
        const stdL = portVal * (volPct / 100) * Math.sqrt(horizon);

        const zNorm = normInv(alpha);
        const esNormZ = normPDF(zNorm) / (1 - alpha);
        const varNorm = zNorm * stdL;
        const esNorm = esNormZ * stdL;

        let activeZ = zNorm, activeEsZ = esNormZ, tScale = 1;
        if (distType === "t") {
          const ts = unitStudentTStats(alpha, df);
          activeZ = ts.z;
          activeEsZ = ts.esZ;
          tScale = ts.scale;
        }

        const varVal = activeZ * stdL;
        const esVal = activeEsZ * stdL;

        const W = 560, H = 300, pad = { l: 50, r: 22, t: 28, b: 40 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

        const xMaxZ = Math.max(4.0, Math.min(7.5, activeEsZ * 1.18));
        const xMinZ = -3.4;
        const sx = (z) => pad.l + ((z - xMinZ) / (xMaxZ - xMinZ)) * pw;

        const pdfVal = (z) => (distType === "t" ? studentTPDF(z / tScale, df) / tScale : normPDF(z));
        let maxY = 0;
        const ptsMain = [];
        const ptsNorm = [];
        const tailPoly = [];

        for (let i = 0; i <= 180; i++) {
          const z = xMinZ + ((xMaxZ - xMinZ) * i) / 180;
          const yn = normPDF(z);
          const ym = pdfVal(z);
          if (yn > maxY) maxY = yn;
          if (ym > maxY) maxY = ym;
          ptsNorm.push({ z, y: yn });
          ptsMain.push({ z, y: ym });
          if (z >= activeZ) tailPoly.push({ z, y: ym });
        }
        maxY *= 1.15;
        const sy = (y) => pad.t + ph - (y / maxY) * ph;

        const mainLine = ptsMain.map((d) => `${sx(d.z).toFixed(1)},${sy(d.y).toFixed(1)}`).join(" ");
        const normLine = ptsNorm.map((d) => `${sx(d.z).toFixed(1)},${sy(d.y).toFixed(1)}`).join(" ");

        // Ensure tail starts exactly at activeZ
        const tailPts = [`${sx(activeZ).toFixed(1)},${sy(0).toFixed(1)}`, `${sx(activeZ).toFixed(1)},${sy(pdfVal(activeZ)).toFixed(1)}`];
        tailPoly.forEach((d) => tailPts.push(`${sx(d.z).toFixed(1)},${sy(d.y).toFixed(1)}`));
        tailPts.push(`${sx(xMaxZ).toFixed(1)},${sy(0).toFixed(1)}`);

        const xVar = sx(activeZ);
        const xEs = sx(Math.min(xMaxZ - 0.05, activeEsZ));
        const labelOverlap = Math.abs(xEs - xVar) < 62;

        let xTicksHtml = "";
        for (let i = 0; i <= 5; i++) {
          const z = xMinZ + ((xMaxZ - xMinZ) * i) / 5;
          xTicksHtml += `<text x="${sx(z).toFixed(1)}" y="${H - pad.b + 14}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${(z * stdL).toFixed(1)}</text>`;
        }

        el.querySelector("#sim22-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 4)}
          ${xTicksHtml}
          <polygon points="${tailPts.join(" ")}" fill="var(--bad)" fill-opacity="0.28" />
          ${distType === "t" ? `<polyline fill="none" stroke="var(--ink-subtle)" stroke-width="1.6" stroke-dasharray="4 3" points="${normLine}" />` : ""}
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.6" points="${mainLine}" />

          <line x1="${xVar.toFixed(1)}" y1="${pad.t}" x2="${xVar.toFixed(1)}" y2="${H - pad.b}" stroke="var(--bad)" stroke-width="2.2" />
          <line x1="${xEs.toFixed(1)}" y1="${pad.t + 14}" x2="${xEs.toFixed(1)}" y2="${H - pad.b}" stroke="var(--p4)" stroke-width="2.2" stroke-dasharray="5 3" />

          <text x="${Math.min(W - pad.r - 4, xVar).toFixed(1)}" y="${pad.t - 8}" text-anchor="${xVar > W - 110 ? "end" : "middle"}" font-size="10.2" font-weight="800" fill="var(--bad)">VaR = ${varVal.toFixed(2)}</text>
          <text x="${Math.min(W - pad.r - 4, xEs).toFixed(1)}" y="${labelOverlap ? pad.t + 28 : pad.t + 10}" text-anchor="${xEs > W - 110 ? "end" : "start"}" font-size="10.2" font-weight="800" fill="var(--p4)">ES = ${esVal.toFixed(2)}</text>

          <text x="${pad.l + 8}" y="${pad.t + 15}" font-size="9.5" fill="var(--ink-subtle)">${distType === "t" ? "蓝实线: 等方差学生 t | 灰虚线: 正态基准" : "蓝实线: 标准正态损失分布 (右侧为亏损)"}</text>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">${horizon} 日组合损益分布 (万元，正值表示亏损；本金 100 万元)</text>
          <text x="15" y="${pad.t + ph / 2}" transform="rotate(-90 15 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">概率密度</text>
        `;

        const ratio = varVal > 0 ? esVal / varVal : 1;
        el.querySelector("#sim22-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">\\(\\mathrm{VaR}_{${alphaPct.toFixed(1)}\\%}\\)</span><span class="kpi-num" style="color:var(--bad)">${varVal.toFixed(2)} 万</span></div>
          <div class="kpi-card"><span class="kpi-label">\\(\\mathrm{ES}_{${alphaPct.toFixed(1)}\\%}\\)</span><span class="kpi-num" style="color:var(--p4)">${esVal.toFixed(2)} 万</span></div>
          <div class="kpi-card"><span class="kpi-label">\\(\\mathrm{ES}/\\mathrm{VaR}\\) 倍数</span><span class="kpi-num">${ratio.toFixed(2)}x</span></div>
          <div class="kpi-card"><span class="kpi-label">持有期波动率 \\(\\sigma_N\\)</span><span class="kpi-num">${stdL.toFixed(2)} 万</span></div>
        `;

        el.querySelector("#sim22-ins").innerHTML =
          `<strong>模型解读：</strong>在 100 万元组合、\\(${horizon}\\) 日持有期与 \\(${alphaPct.toFixed(1)}\\%\\) 置信度下，VaR 只给出“不会更糟的门槛”，而 ES 刻画了突破门槛后的<strong>平均尾部亏损</strong>（红色阴影区重心）。` +
          (distType === "t"
            ? `同方差学生 t 分布（\\(\\nu=${df}\\)）的 \\(\\mathrm{ES}=${esVal.toFixed(2)}\\) 万，显著高于正态假设下的 \\(${esNorm.toFixed(2)}\\) 万，凸显肥尾极端风险与巴塞尔 III 转向 ES 的必要性。`
            : `正态分布假设下 \\(\\mathrm{VaR}=${varNorm.toFixed(2)}\\) 万；点击上方切换“肥尾学生 t 分布”，可直观感受同等波动率下厚尾对 ES 的放大效应。`);
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", update));
      update();
    },
  };

  // =========================================================================
  // Ch. 23: EWMA vs GARCH(1,1) Volatility Forecast & Mean Reversion
  // =========================================================================
  window.OPT_SIMULATORS[23] = {
    title: "EWMA 与 GARCH(1,1) 波动率预测与均值回复模拟器",
    subtitle: "施加单日收益冲击并调节持久度参数，对比无均值回复的 EWMA 与向长期均衡收敛的 GARCH(1,1)",
    render(el) {
      let shockPct = 4.0, lambda = 0.94, alpha = 0.09, beta = 0.88;
      const baseDailyVol = 0.01; // 1.0% daily vol -> VL = 0.0001
      const vL = baseDailyVol * baseDailyVol;
      const annFactor = Math.sqrt(252) * 100;

      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim23-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim23-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s23-u", "前一日冲击收益 \\(u_{n-1}\\)", -10, 10, 0.5, shockPct.toFixed(1), "%")}
            ${sliderHtml("s23-lam", "EWMA 衰减因子 \\(\\lambda\\)", 0.80, 0.98, 0.01, lambda.toFixed(2), "")}
            ${sliderHtml("s23-a", "GARCH 冲击权重 \\(\\alpha\\)", 0.02, 0.25, 0.01, alpha.toFixed(2), "")}
            ${sliderHtml("s23-b", "GARCH 方差持续性 \\(\\beta\\)", 0.70, 0.95, 0.01, beta.toFixed(2), "")}
            <div class="sim-insight" id="sim23-ins"></div>
          </div>
        </div>
      `;

      const aInp = el.querySelector("#s23-a");
      const bInp = el.querySelector("#s23-b");

      function update(changedId) {
        shockPct = parseFloat(el.querySelector("#s23-u").value);
        lambda = parseFloat(el.querySelector("#s23-lam").value);
        alpha = parseFloat(aInp.value);
        beta = parseFloat(bInp.value);

        let clampedMsg = false;
        if (alpha + beta >= 0.99) {
          clampedMsg = true;
          if (changedId === "s23-a") {
            beta = Math.max(0.7, parseFloat((0.99 - alpha).toFixed(2)));
            bInp.value = beta;
          } else {
            alpha = Math.max(0.02, parseFloat((0.99 - beta).toFixed(2)));
            aInp.value = alpha;
          }
        }

        el.querySelector("#s23-u-val").textContent = (shockPct >= 0 ? "+" : "") + shockPct.toFixed(1) + "%";
        el.querySelector("#s23-lam-val").textContent = lambda.toFixed(2);
        el.querySelector("#s23-a-val").textContent = alpha.toFixed(2);
        el.querySelector("#s23-b-val").textContent = beta.toFixed(2);

        const u = shockPct / 100;
        const uSq = u * u;
        const pers = alpha + beta;
        const omega = (1 - pers) * vL;

        // t=0: pre-shock; t=1: immediately after shock; t=2..60: multi-step forecast
        const vEwma1 = lambda * vL + (1 - lambda) * uSq;
        const vGarch1 = omega + alpha * uSq + beta * vL;

        const days = 60;
        const gPts = [{ t: 0, sig: Math.sqrt(vL) * annFactor }];
        const ePts = [{ t: 0, sig: Math.sqrt(vL) * annFactor }];
        let maxSig = Math.sqrt(vL) * annFactor * 1.35;

        for (let t = 1; t <= days; t++) {
          const vg = vL + Math.pow(pers, t - 1) * (vGarch1 - vL);
          const sg = Math.sqrt(vg) * annFactor;
          const se = Math.sqrt(vEwma1) * annFactor;
          gPts.push({ t, sig: sg });
          ePts.push({ t, sig: se });
          if (sg > maxSig) maxSig = sg;
          if (se > maxSig) maxSig = se;
        }
        maxSig *= 1.16;
        const minSig = Math.min(Math.sqrt(vL) * annFactor * 0.7, Math.sqrt(vGarch1) * annFactor * 0.9, Math.sqrt(vEwma1) * annFactor * 0.9);
        const yFloor = Math.max(0, Math.floor(minSig / 2) * 2 - 2);
        const yCeil = Math.ceil(maxSig / 5) * 5;

        const W = 560, H = 300, pad = { l: 52, r: 22, t: 24, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (t) => pad.l + (t / days) * pw;
        const sy = (s) => pad.t + ph - ((s - yFloor) / (yCeil - yFloor)) * ph;

        const gLine = gPts.map((d) => `${sx(d.t).toFixed(1)},${sy(d.sig).toFixed(1)}`).join(" ");
        const eLine = ePts.map((d) => `${sx(d.t).toFixed(1)},${sy(d.sig).toFixed(1)}`).join(" ");
        const longVol = Math.sqrt(vL) * annFactor;
        const halfLife = Math.log(0.5) / Math.log(pers);

        let yTicksHtml = "";
        for (let i = 0; i <= 4; i++) {
          const v = yFloor + ((yCeil - yFloor) * i) / 4;
          yTicksHtml += `<text x="${pad.l - 6}" y="${(sy(v) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${v.toFixed(0)}%</text>`;
        }
        let xTicksHtml = "";
        [0, 15, 30, 45, 60].forEach((t) => {
          xTicksHtml += `<text x="${sx(t).toFixed(1)}" y="${H - pad.b + 14}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${t}</text>`;
        });

        let hlSvg = "";
        if (halfLife >= 1 && halfLife <= days && Math.abs(vGarch1 - vL) > 1e-6) {
          const vHalf = vL + 0.5 * (vGarch1 - vL);
          const sHalf = Math.sqrt(vHalf) * annFactor;
          hlSvg = `
            <circle cx="${sx(1 + halfLife).toFixed(1)}" cy="${sy(sHalf).toFixed(1)}" r="4.5" fill="var(--p2)" />
            <text x="${Math.min(W - pad.r - 78, sx(1 + halfLife) + 7).toFixed(1)}" y="${sy(sHalf) - 7}" font-size="9.5" font-weight="700" fill="var(--p2)">半衰期 ${halfLife.toFixed(1)} 天</text>
          `;
        }

        el.querySelector("#sim23-svg").innerHTML = `
          ${svgGrid(W, H, pad, 4, 4)}
          ${yTicksHtml}${xTicksHtml}
          <line x1="${pad.l}" y1="${sy(longVol).toFixed(1)}" x2="${W - pad.r}" y2="${sy(longVol).toFixed(1)}" stroke="var(--ink-subtle)" stroke-width="1.4" stroke-dasharray="4 4" />
          <text x="${W - pad.r - 4}" y="${(sy(longVol) - 5).toFixed(1)}" text-anchor="end" font-size="9.2" fill="var(--ink-subtle)">长期均衡 sigma_L = ${longVol.toFixed(1)}%</text>
          <polyline fill="none" stroke="var(--p3)" stroke-width="2.2" stroke-dasharray="6 3" points="${eLine}" />
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.8" points="${gLine}" />
          <circle cx="${sx(1).toFixed(1)}" cy="${sy(gPts[1].sig).toFixed(1)}" r="4.5" fill="var(--p1)" />
          <circle cx="${sx(1).toFixed(1)}" cy="${sy(ePts[1].sig).toFixed(1)}" r="4.5" fill="var(--p3)" />
          ${hlSvg}
          <text x="${pad.l + 8}" y="${pad.t + 12}" font-size="9.8" font-weight="700" fill="var(--p1)">蓝实线: GARCH(1,1) 均值回复</text>
          <text x="${pad.l + 178}" y="${pad.t + 12}" font-size="9.8" font-weight="700" fill="var(--p3)">橙虚线: EWMA 无均值回复</text>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">未来预测交易日数 t (天)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">预测年化波动率 (%)</text>
        `;

        el.querySelector("#sim23-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">持久度 \\(\\alpha + \\beta\\)</span><span class="kpi-num">${pers.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">GARCH 方差半衰期</span><span class="kpi-num" style="color:var(--p2)">${halfLife.toFixed(1)} 天</span></div>
          <div class="kpi-card"><span class="kpi-label">首日冲击后 (GARCH)</span><span class="kpi-num" style="color:var(--p1)">${gPts[1].sig.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">首日冲击后 (EWMA)</span><span class="kpi-num" style="color:var(--p3)">${ePts[1].sig.toFixed(1)}%</span></div>
        `;

        el.querySelector("#sim23-ins").innerHTML =
          `<strong>模型解读：</strong>长期均衡日方差设定为 \\(V_L = 0.0001\\)（对应年化 \\(${longVol.toFixed(1)}\\%\\)）。` +
          `GARCH(1,1) 满足 \\(\\alpha+\\beta=${pers.toFixed(2)} < 1\\)，故冲击后方差按指数速度回归长期均值；` +
          `EWMA 等价于 \\(\\omega=0, \\alpha+\\beta=1\\) 的退化情形，冲击影响将永久停留。注意收益冲击以平方 \\(u_{n-1}^2\\) 进入方程，因此正负同幅冲击对称。` +
          (clampedMsg ? ` <span style="color:var(--bad);font-weight:700">已自动约束 \\(\\alpha+\\beta \\le 0.99\\) 以维持平稳性。</span>` : "");
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((inp) => {
        inp.addEventListener("input", () => update(inp.id));
      });
      update();
    },
  };

  // =========================================================================
  // Ch. 24: Merton Default Model (Distance to Default & Credit Spread Curve)
  // =========================================================================
  window.OPT_SIMULATORS[24] = {
    title: "默顿违约模型（距违约距离 DD）与信用利差曲线器",
    subtitle: "把股权视为公司资产的看涨期权，观察杠杆率、资产波动率与期限如何驱动违约概率与信用利差非线性跃升",
    render(el) {
      let V0 = 150, D = 100, sigmaPct = 25, T = 3.0;
      const r = 0.04;

      function mertonStats(v, d, sig, mat) {
        const sqrtT = Math.sqrt(mat);
        const d1 = (Math.log(v / d) + (r + 0.5 * sig * sig) * mat) / (sig * sqrtT);
        const d2 = d1 - sig * sqrtT;
        const pd = normCDF(-d2);
        const equity = v * normCDF(d1) - d * Math.exp(-r * mat) * normCDF(d2);
        const debt = Math.max(1e-6, v - equity);
        const yieldD = -(1 / mat) * Math.log(debt / d);
        const spreadBps = Math.max(0, (yieldD - r) * 10000);
        return { d1, d2, pd, equity, debt, spreadBps };
      }

      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim24-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim24-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s24-v", "公司资产市值 \\(V_0\\)", 80, 250, 5, V0, " 亿")}
            ${sliderHtml("s24-d", "零息债务面值 \\(D\\)", 40, 180, 5, D, " 亿")}
            ${sliderHtml("s24-sig", "资产年化波动率 \\(\\sigma_V\\)", 10, 60, 2, sigmaPct, "%")}
            ${sliderHtml("s24-t", "债务剩余期限 \\(T\\)", 0.5, 10, 0.5, T.toFixed(1), " 年")}
            <div class="sim-insight" id="sim24-ins"></div>
          </div>
        </div>
      `;

      function update() {
        V0 = parseFloat(el.querySelector("#s24-v").value);
        D = parseFloat(el.querySelector("#s24-d").value);
        sigmaPct = parseFloat(el.querySelector("#s24-sig").value);
        T = parseFloat(el.querySelector("#s24-t").value);

        el.querySelector("#s24-v-val").textContent = V0.toFixed(0) + " 亿";
        el.querySelector("#s24-d-val").textContent = D.toFixed(0) + " 亿";
        el.querySelector("#s24-sig-val").textContent = sigmaPct.toFixed(0) + "%";
        el.querySelector("#s24-t-val").textContent = T.toFixed(1) + " 年";

        const sig = sigmaPct / 100;
        const cur = mertonStats(V0, D, sig, T);
        const curLev = D / V0;

        // Left panel: Credit spread curve vs Leverage D/V0
        const p1 = { x: 54, y: 24, w: 326, h: 234 };
        const lMin = 0.2, lMax = 1.4;
        const sigLow = Math.max(0.08, sig - 0.1);
        const sigHigh = Math.min(0.75, sig + 0.1);

        const curveCur = [], curveLow = [], curveHigh = [];
        let maxBps = 400;
        for (let i = 0; i <= 48; i++) {
          const lev = lMin + ((lMax - lMin) * i) / 48;
          const sc = mertonStats(100, lev * 100, sig, T).spreadBps;
          const sl = mertonStats(100, lev * 100, sigLow, T).spreadBps;
          const sh = mertonStats(100, lev * 100, sigHigh, T).spreadBps;
          curveCur.push({ lev, bps: sc });
          curveLow.push({ lev, bps: sl });
          curveHigh.push({ lev, bps: sh });
          if (sc > maxBps) maxBps = sc;
        }
        maxBps = Math.min(3000, Math.ceil((Math.max(maxBps, cur.spreadBps) * 1.15) / 200) * 200);

        const sx = (lev) => p1.x + ((Math.min(lMax, Math.max(lMin, lev)) - lMin) / (lMax - lMin)) * p1.w;
        const sy = (bps) => p1.y + p1.h - (Math.min(maxBps, bps) / maxBps) * p1.h;

        const ptsCur = curveCur.map((d) => `${sx(d.lev).toFixed(1)},${sy(d.bps).toFixed(1)}`).join(" ");
        const ptsLow = curveLow.map((d) => `${sx(d.lev).toFixed(1)},${sy(d.bps).toFixed(1)}`).join(" ");
        const ptsHigh = curveHigh.map((d) => `${sx(d.lev).toFixed(1)},${sy(d.bps).toFixed(1)}`).join(" ");

        let yLbl = "";
        for (let i = 0; i <= 4; i++) {
          const v = (maxBps * i) / 4;
          yLbl += `<text x="${p1.x - 6}" y="${(sy(v) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${v.toFixed(0)}</text>`;
        }
        let xLbl = "";
        [0.2, 0.5, 0.8, 1.1, 1.4].forEach((lv) => {
          xLbl += `<text x="${sx(lv).toFixed(1)}" y="${p1.y + p1.h + 14}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${(lv * 100).toFixed(0)}%</text>`;
        });

        // Right panel: Capital structure decomposition bar
        const pvD = D * Math.exp(-r * T);
        const maxBarVal = Math.max(V0, pvD) * 1.12;
        const bArea = { x: 408, y: 42, w: 130, h: 204 };
        const bh = (val) => (val / maxBarVal) * bArea.h;
        const yBase = bArea.y + bArea.h;

        const dH = bh(cur.debt);
        const eH = bh(cur.equity);
        const pvDH = bh(pvD);
        const creditLoss = Math.max(0, pvD - cur.debt);

        el.querySelector("#sim24-svg").innerHTML = `
          ${svgPanelGrid(p1.x, p1.y, p1.w, p1.h, 4, 4)}
          ${yLbl}${xLbl}
          <line x1="${sx(1.0).toFixed(1)}" y1="${p1.y}" x2="${sx(1.0).toFixed(1)}" y2="${p1.y + p1.h}" stroke="var(--bad)" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.55" />
          <polyline fill="none" stroke="var(--ink-subtle)" stroke-width="1.4" stroke-dasharray="4 3" points="${ptsLow}" />
          <polyline fill="none" stroke="var(--p3)" stroke-width="1.6" stroke-dasharray="4 3" points="${ptsHigh}" />
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.8" points="${ptsCur}" />
          <circle cx="${sx(curLev).toFixed(1)}" cy="${sy(cur.spreadBps).toFixed(1)}" r="6" fill="var(--bad)" stroke="var(--surface)" stroke-width="1.5" />
          <text x="${Math.min(p1.x + p1.w - 6, Math.max(p1.x + 8, sx(curLev) + 8)).toFixed(1)}" y="${Math.max(p1.y + 14, sy(cur.spreadBps) - 10).toFixed(1)}" text-anchor="${curLev > 1.05 ? "end" : "start"}" font-size="9.8" font-weight="800" fill="var(--bad)">${cur.spreadBps.toFixed(0)} bps</text>
          <text x="${p1.x + 8}" y="${p1.y + 14}" font-size="10" font-weight="700" fill="var(--ink)">信用利差曲线 vs 杠杆率 D/V_0</text>
          <text x="${p1.x + 8}" y="${p1.y + 27}" font-size="8.8" fill="var(--ink-subtle)">蓝实线: 当前波动率 | 橙虚线: +10% | 灰虚线: -10%</text>
          <text x="${p1.x + p1.w / 2}" y="${p1.y + p1.h + 29}" text-anchor="middle" font-size="10.2" fill="var(--ink-muted)">账面杠杆率 D / V_0 (红虚线 = 100%)</text>
          <text x="15" y="${p1.y + p1.h / 2}" transform="rotate(-90 15 ${p1.y + p1.h / 2})" text-anchor="middle" font-size="10.2" fill="var(--ink-muted)">信用利差 (bps)</text>

          <text x="${bArea.x + bArea.w / 2}" y="24" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--ink)">资本结构拆解 (亿元)</text>
          <line x1="${bArea.x}" y1="${yBase}" x2="${bArea.x + bArea.w}" y2="${yBase}" stroke="var(--ink-subtle)" stroke-width="1.4" />
          <rect x="${bArea.x + 16}" y="${(yBase - dH).toFixed(1)}" width="40" height="${dH.toFixed(1)}" fill="var(--p2)" rx="2" />
          <rect x="${bArea.x + 16}" y="${(yBase - dH - eH).toFixed(1)}" width="40" height="${eH.toFixed(1)}" fill="var(--p4)" rx="2" />
          <text x="${bArea.x + 36}" y="${yBase + 13}" text-anchor="middle" font-size="9" fill="var(--ink-muted)">资产 V_0</text>
          <text x="${bArea.x + 36}" y="${(yBase - dH / 2 + 3).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">债 ${cur.debt.toFixed(0)}</text>
          ${eH > 16 ? `<text x="${bArea.x + 36}" y="${(yBase - dH - eH / 2 + 3).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">股 ${cur.equity.toFixed(0)}</text>` : ""}

          <rect x="${bArea.x + 74}" y="${(yBase - pvDH).toFixed(1)}" width="40" height="${pvDH.toFixed(1)}" fill="var(--surface-alt)" stroke="var(--ink-subtle)" stroke-dasharray="3 2" rx="2" />
          <rect x="${bArea.x + 74}" y="${(yBase - dH).toFixed(1)}" width="40" height="${dH.toFixed(1)}" fill="var(--p2)" fill-opacity="0.35" rx="2" />
          <text x="${bArea.x + 94}" y="${yBase + 13}" text-anchor="middle" font-size="9" fill="var(--ink-muted)">无风险债现值</text>
          <text x="${bArea.x + 94}" y="${(yBase - pvDH - 5).toFixed(1)}" text-anchor="middle" font-size="8.5" fill="var(--ink-subtle)">${pvD.toFixed(0)}</text>
          <text x="${bArea.x + bArea.w / 2}" y="${yBase + 29}" text-anchor="middle" font-size="8.8" fill="var(--bad)">看跌折价: ${creditLoss.toFixed(1)} 亿</text>
        `;

        el.querySelector("#sim24-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">距违约距离 \\(\\mathrm{DD}=d_2\\)</span><span class="kpi-num">${cur.d2.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">风险中性违约率 \\(\\mathrm{PD}\\)</span><span class="kpi-num" style="color:var(--bad)">${(cur.pd * 100).toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">信用利差 \\(s\\)</span><span class="kpi-num" style="color:var(--p1)">${cur.spreadBps.toFixed(0)} bps</span></div>
          <div class="kpi-card"><span class="kpi-label">杠杆率 \\(D/V_0\\)</span><span class="kpi-num">${(curLev * 100).toFixed(0)}%</span></div>
        `;

        el.querySelector("#sim24-ins").innerHTML =
          `<strong>模型解读：</strong>默顿模型固定无风险利率 \\(r=4\\%\\)，将股权看作以 \\(D\\) 为执行价的资产看涨期权，而风险债券等同于“无风险债券减看跌期权”（图中右栏折价 \\(${creditLoss.toFixed(1)}\\) 亿元）。` +
          `低杠杆时利差几乎贴近 \\(0\\)；一旦 \\(D/V_0\\) 逼近 \\(100\\%\\) 或资产波动率 \\(\\sigma_V\\) 上升，信用利差曲线会陡峭上扬。`;
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", update));
      update();
    },
  };

  // =========================================================================
  // Ch. 25: CDS Spread & Gaussian Copula CDO Tranche Loss Simulator
  // =========================================================================
  window.OPT_SIMULATORS[25] = {
    title: "CDS 利差与高斯 Copula CDO 分层损失模拟器",
    subtitle: "调整违约强度、回收率与资产违约相关性，观察单名 CDS 近似利差与相关性如何将风险从劣后层推向优先层",
    render(el) {
      let lamPct = 2.5, recPct = 40, rho = 0.30;
      const T = 5.0; // 5-year benchmark CDO
      const tranches = [
        { name: "劣后层", sub: "0-3%", a: 0.0, d: 0.03, color: "var(--bad)" },
        { name: "夹层", sub: "3-7%", a: 0.03, d: 0.07, color: "var(--warn)" },
        { name: "优先层", sub: "7-15%", a: 0.07, d: 0.15, color: "var(--p1)" },
        { name: "超优先层", sub: "15-100%", a: 0.15, d: 1.0, color: "var(--good)" },
      ];

      // One-factor Gaussian Copula (Vasicek LHP) expected tranche losses
      function copulaTrancheEL(Q, R, rCorr) {
        const lgd = 1 - R;
        if (rCorr < 1e-6) {
          const loss = Q * lgd;
          return tranches.map((tr) => Math.min(Math.max(loss - tr.a, 0), tr.d - tr.a) / (tr.d - tr.a));
        }
        const invQ = normInv(Q);
        const sqR = Math.sqrt(rCorr);
        const sq1R = Math.sqrt(1 - rCorr);
        const mMin = -6.0, mMax = 6.0, steps = 320;
        const dm = (mMax - mMin) / steps;
        const acc = new Float64Array(tranches.length);
        let wSum = 0;
        for (let i = 0; i < steps; i++) {
          const m = mMin + (i + 0.5) * dm;
          const w = normPDF(m) * dm;
          wSum += w;
          const pCond = normCDF((invQ - sqR * m) / sq1R);
          const loss = lgd * pCond;
          for (let k = 0; k < tranches.length; k++) {
            const tr = tranches[k];
            const tl = Math.min(Math.max(loss - tr.a, 0), tr.d - tr.a) / (tr.d - tr.a);
            acc[k] += tl * w;
          }
        }
        return tranches.map((_, k) => acc[k] / (wSum || 1));
      }

      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim25-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim25-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s25-lam", "年化违约强度 \\(\\lambda\\)", 0.5, 10.0, 0.5, lamPct.toFixed(1), "%")}
            ${sliderHtml("s25-rec", "违约回收率 \\(R\\)", 0, 80, 5, recPct, "%")}
            ${sliderHtml("s25-rho", "高斯 Copula 违约相关性 \\(\\rho\\)", 0.00, 0.90, 0.05, rho.toFixed(2), "")}
            <div class="sim-insight" id="sim25-ins"></div>
          </div>
        </div>
      `;

      function update() {
        lamPct = parseFloat(el.querySelector("#s25-lam").value);
        recPct = parseFloat(el.querySelector("#s25-rec").value);
        rho = parseFloat(el.querySelector("#s25-rho").value);

        el.querySelector("#s25-lam-val").textContent = lamPct.toFixed(1) + "%";
        el.querySelector("#s25-rec-val").textContent = recPct.toFixed(0) + "%";
        el.querySelector("#s25-rho-val").textContent = rho.toFixed(2);

        const lam = lamPct / 100;
        const R = recPct / 100;
        const cdsBps = lam * (1 - R) * 10000;
        const Q = 1 - Math.exp(-lam * T);
        const portEL = Q * (1 - R);

        const elCur = copulaTrancheEL(Q, R, rho);
        const elInd = copulaTrancheEL(Q, R, 0);

        // Panel 1: Tranche Expected Loss bar chart
        const p1 = { x: 46, y: 30, w: 266, h: 218 };
        const barSlot = p1.w / tranches.length;
        const barW = 40;
        const sy1 = (pct) => p1.y + p1.h - (Math.min(100, pct) / 100) * p1.h;

        let barsHtml = "";
        tranches.forEach((tr, i) => {
          const cx = p1.x + barSlot * (i + 0.5);
          const x = cx - barW / 2;
          const pctCur = elCur[i] * 100;
          const pctInd = elInd[i] * 100;
          const hCur = (Math.min(100, pctCur) / 100) * p1.h;
          const hInd = (Math.min(100, pctInd) / 100) * p1.h;
          barsHtml += `
            <rect x="${(x - 2).toFixed(1)}" y="${(p1.y + p1.h - hInd).toFixed(1)}" width="${barW + 4}" height="${hInd.toFixed(1)}" fill="none" stroke="var(--ink-subtle)" stroke-width="1.2" stroke-dasharray="3 2" rx="2" />
            <rect x="${x.toFixed(1)}" y="${(p1.y + p1.h - hCur).toFixed(1)}" width="${barW}" height="${hCur.toFixed(1)}" fill="${tr.color}" fill-opacity="0.88" rx="3" />
            <text x="${cx.toFixed(1)}" y="${Math.max(p1.y + 11, p1.y + p1.h - hCur - 5).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--ink)">${pctCur.toFixed(1)}%</text>
            <text x="${cx.toFixed(1)}" y="${p1.y + p1.h + 13}" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--ink)">${tr.name}</text>
            <text x="${cx.toFixed(1)}" y="${p1.y + p1.h + 24}" text-anchor="middle" font-size="8.5" fill="var(--ink-subtle)">${tr.sub}</text>
          `;
        });

        let yLbl1 = "";
        for (let i = 0; i <= 4; i++) {
          const v = i * 25;
          yLbl1 += `<text x="${p1.x - 5}" y="${(sy1(v) + 3.5).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--ink-subtle)">${v}%</text>`;
        }

        // Panel 2: Correlation Sensitivity Curve (Equity vs Senior vs Mezz)
        const p2 = { x: 356, y: 30, w: 184, h: 218 };
        const sx2 = (rVal) => p2.x + (rVal / 0.9) * p2.w;
        const eqCurve = [], mzCurve = [], srCurve = [];
        for (let i = 0; i <= 18; i++) {
          const rv = (0.9 * i) / 18;
          const res = copulaTrancheEL(Q, R, rv);
          eqCurve.push(`${sx2(rv).toFixed(1)},${sy1(res[0] * 100).toFixed(1)}`);
          mzCurve.push(`${sx2(rv).toFixed(1)},${sy1(res[1] * 100).toFixed(1)}`);
          srCurve.push(`${sx2(rv).toFixed(1)},${sy1(res[2] * 100).toFixed(1)}`);
        }

        let xLbl2 = "";
        [0, 0.3, 0.6, 0.9].forEach((rv) => {
          xLbl2 += `<text x="${sx2(rv).toFixed(1)}" y="${p2.y + p2.h + 13}" text-anchor="middle" font-size="9" fill="var(--ink-subtle)">${rv.toFixed(1)}</text>`;
        });

        el.querySelector("#sim25-svg").innerHTML = `
          ${svgPanelGrid(p1.x, p1.y, p1.w, p1.h, 4, 4)}
          ${yLbl1}
          ${barsHtml}
          <text x="${p1.x + p1.w / 2}" y="17" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--ink)">5年期 CDO 分层预期损失率</text>
          <text x="${p1.x + p1.w / 2}" y="${p1.y + p1.h + 40}" text-anchor="middle" font-size="8.6" fill="var(--ink-subtle)">虚线框: rho = 0 独立违约基准</text>

          ${svgPanelGrid(p2.x, p2.y, p2.w, p2.h, 3, 4)}
          ${xLbl2}
          <line x1="${sx2(rho).toFixed(1)}" y1="${p2.y}" x2="${sx2(rho).toFixed(1)}" y2="${p2.y + p2.h}" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="3 3" />
          <polyline fill="none" stroke="var(--bad)" stroke-width="2.4" points="${eqCurve.join(" ")}" />
          <polyline fill="none" stroke="var(--warn)" stroke-width="2" stroke-dasharray="5 3" points="${mzCurve.join(" ")}" />
          <polyline fill="none" stroke="var(--p1)" stroke-width="2.4" points="${srCurve.join(" ")}" />
          <circle cx="${sx2(rho).toFixed(1)}" cy="${sy1(elCur[0] * 100).toFixed(1)}" r="4" fill="var(--bad)" />
          <circle cx="${sx2(rho).toFixed(1)}" cy="${sy1(elCur[2] * 100).toFixed(1)}" r="4" fill="var(--p1)" />
          <text x="${p2.x + p2.w / 2}" y="17" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--ink)">损失率随相关性 rho 迁移</text>
          <text x="${p2.x + 6}" y="${p2.y + 13}" font-size="8.6" font-weight="700" fill="var(--bad)">红: 劣后</text>
          <text x="${p2.x + 48}" y="${p2.y + 13}" font-size="8.6" font-weight="700" fill="var(--warn)">橙: 夹层</text>
          <text x="${p2.x + 90}" y="${p2.y + 13}" font-size="8.6" font-weight="700" fill="var(--p1)">蓝: 优先</text>
          <text x="${p2.x + p2.w / 2}" y="${p2.y + p2.h + 29}" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">违约相关性 rho</text>
        `;

        el.querySelector("#sim25-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">CDS 近似利差 \\(\\lambda(1-R)\\)</span><span class="kpi-num" style="color:var(--p1)">${cdsBps.toFixed(0)} bps</span></div>
          <div class="kpi-card"><span class="kpi-label">5 年违约率 \\(Q(5)\\)</span><span class="kpi-num">${(Q * 100).toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">组合总预期损失</span><span class="kpi-num">${(portEL * 100).toFixed(2)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">劣后层 / 优先层损失</span><span class="kpi-num" style="font-size:0.92rem">${(elCur[0] * 100).toFixed(1)}% / ${(elCur[2] * 100).toFixed(1)}%</span></div>
        `;

        el.querySelector("#sim25-ins").innerHTML =
          `<strong>模型解读：</strong>单名 CDS 利差近似满足 \\(s \\approx \\lambda(1-R) = ${cdsBps.toFixed(0)}\\) bps。` +
          `在固定组合总预期损失（\\(${(portEL * 100).toFixed(2)}\\%\\)）不变的前提下，相关性 \\(\\rho\\) 越高，违约越趋于“要么同安、要么同溃”：` +
          `风险会从<strong>劣后层</strong>（由 ${(elInd[0] * 100).toFixed(1)}% 降至 ${(elCur[0] * 100).toFixed(1)}%）大规模转移到<strong>优先层</strong>（由 ${(elInd[2] * 100).toFixed(1)}% 升至 ${(elCur[2] * 100).toFixed(1)}%），这正是 2008 年次贷危机中高级别 CDO 遭遇重创的数学机制。`;
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", update));
      update();
    },
  };
})();
