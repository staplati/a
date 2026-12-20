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

  // 标准正态分布 PDF 与 CDF 近似（Abramowitz & Stegun）
  function normPdf(x) {
    return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
  }

  function normCdf(x) {
    const a1 = 0.254829592;
    const a2 = -0.284496736;
    const a3 = 1.421413741;
    const a4 = -1.453152027;
    const a5 = 1.061405429;
    const p = 0.3275911;
    const sign = x < 0 ? -1 : 1;
    const ax = Math.abs(x) / Math.sqrt(2);
    const t = 1.0 / (1.0 + p * ax);
    const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
    return 0.5 * (1.0 + sign * y);
  }

  // Black-Scholes 定价辅助（供平价检验与策略组合器使用）
  function bsPrice(isCall, S, K, r, T, sigma, divPV) {
    const sAdj = Math.max(0, S - (divPV || 0));
    const pvK = K * Math.exp(-r * T);
    if (T <= 1e-6 || sigma <= 1e-6) {
      return isCall ? Math.max(sAdj - pvK, 0) : Math.max(pvK - sAdj, 0);
    }
    if (sAdj <= 1e-6) {
      return isCall ? 0 : pvK;
    }
    const sqrtT = Math.sqrt(T);
    const d1 = (Math.log(sAdj / K) + (r + 0.5 * sigma * sigma) * T) / (sigma * sqrtT);
    const d2 = d1 - sigma * sqrtT;
    if (isCall) {
      return sAdj * normCdf(d1) - pvK * normCdf(d2);
    }
    return pvK * normCdf(-d2) - sAdj * normCdf(-d1);
  }

  // 第 8 章：ABS 证券化分层损失瀑布模拟器
  window.OPT_SIMULATORS[8] = {
    title: "ABS 证券化分层损失瀑布模拟器",
    subtitle: "调节基础按揭贷款池损失率与各档规模，观察损失如何自下而上吞噬权益级、夹层与优先级，以及二次分层 ABS CDO 的放大崩盘效应",
    render(el) {
      let lossRate = 12;
      let srSize = 75;
      let mzSize = 15;
      let showCdo = true;

      el.innerHTML = `
        <div class="sim-presets" id="sim8-presets">
          <button type="button" class="preset-btn" data-loss="5" data-sr="75" data-mz="15">温和违约 (5%)</button>
          <button type="button" class="preset-btn active" data-loss="12" data-sr="75" data-mz="15">次贷冲击 (12%)</button>
          <button type="button" class="preset-btn" data-loss="20" data-sr="75" data-mz="15">深度衰退 (20%)</button>
          <button type="button" class="preset-btn" data-loss="28" data-sr="80" data-mz="12">极端危机 (28%)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim8-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim8-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s8-loss", "基础贷款池违约损失率", 0, 30, 0.5, lossRate, "%")}
            ${sliderHtml("s8-sr", "优先级 (Senior) 厚度", 50, 85, 1, srSize, "%")}
            ${sliderHtml("s8-mz", "夹层 (Mezzanine) 厚度", 5, 35, 1, mzSize, "%")}
            <div class="control-row" style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span style="font-size:0.83rem;font-weight:700;">叠加二次 ABS CDO 透视</span>
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.82rem;cursor:pointer;">
                <input type="checkbox" id="s8-cdo" checked>
                <span>显示夹层再证券化</span>
              </label>
            </div>
            <div class="sim-insight" id="sim8-ins"></div>
          </div>
        </div>
      `;

      function update() {
        lossRate = parseFloat(el.querySelector("#s8-loss").value);
        srSize = parseFloat(el.querySelector("#s8-sr").value);
        mzSize = parseFloat(el.querySelector("#s8-mz").value);
        showCdo = el.querySelector("#s8-cdo").checked;

        if (srSize + mzSize > 98) {
          mzSize = 98 - srSize;
          el.querySelector("#s8-mz").value = mzSize;
        }
        const eqSize = 100 - srSize - mzSize;

        el.querySelector("#s8-loss-val").textContent = lossRate.toFixed(1) + "%";
        el.querySelector("#s8-sr-val").textContent = srSize.toFixed(0) + "%";
        el.querySelector("#s8-mz-val").textContent = mzSize.toFixed(0) + "%";

        // 瀑布损失吸收顺序：权益级 -> 夹层 -> 优先级
        const eqLoss = Math.min(eqSize, lossRate);
        const mzLoss = Math.min(mzSize, Math.max(0, lossRate - eqSize));
        const srLoss = Math.min(srSize, Math.max(0, lossRate - eqSize - mzSize));

        const eqLossPct = eqSize > 0 ? (eqLoss / eqSize) * 100 : 0;
        const mzLossPct = mzSize > 0 ? (mzLoss / mzSize) * 100 : 0;
        const srLossPct = srSize > 0 ? (srLoss / srSize) * 100 : 0;

        // 将夹层重新打包成 ABS CDO：权益级 15% / 夹层 20% / 优先级 65%
        const cdoEqLoss = Math.min(15, mzLossPct);
        const cdoMzLoss = Math.min(20, Math.max(0, mzLossPct - 15));
        const cdoSrLoss = Math.min(65, Math.max(0, mzLossPct - 35));
        const cdoSrLossPct = (cdoSrLoss / 65) * 100;

        const W = 560, H = 300;
        const topY = 44, botY = 252, barH = botY - topY;
        const yPct = (p) => botY - (p / 100) * barH;

        // 图例
        let svg = `
          <rect x="44" y="12" width="12" height="10" rx="2" fill="var(--good)" opacity="0.82" />
          <text x="60" y="21" font-size="10.5" fill="var(--ink-muted)">存活本金</text>
          <rect x="120" y="12" width="12" height="10" rx="2" fill="var(--bad)" opacity="0.85" />
          <text x="136" y="21" font-size="10.5" fill="var(--ink-muted)">吸收损失</text>
          <line x1="200" y1="17" x2="222" y2="17" stroke="var(--bad)" stroke-width="2" stroke-dasharray="4 3" />
          <text x="227" y="21" font-size="10.5" fill="var(--ink-muted)">资产池损失水位线</text>
        `;

        // 左轴刻度
        for (let t = 0; t <= 100; t += 25) {
          const y = yPct(t);
          svg += `<line x1="42" y1="${y}" x2="538" y2="${y}" stroke="var(--border)" stroke-dasharray="3 3" />`;
          svg += `<text x="36" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--ink-subtle)">${t}%</text>`;
        }
        svg += `<line x1="42" y1="${botY}" x2="538" y2="${botY}" stroke="var(--ink-subtle)" stroke-width="1.4" />`;

        // 柱 1：基础资产池
        const x1 = 62, w1 = 76;
        const poolSurvH = ((100 - lossRate) / 100) * barH;
        const poolLossH = (lossRate / 100) * barH;
        svg += `<rect x="${x1}" y="${topY}" width="${w1}" height="${poolSurvH}" fill="var(--good)" opacity="0.72" rx="2" />`;
        if (poolLossH > 0.5) {
          svg += `<rect x="${x1}" y="${botY - poolLossH}" width="${w1}" height="${poolLossH}" fill="var(--bad)" opacity="0.85" />`;
        }
        svg += `<rect x="${x1}" y="${topY}" width="${w1}" height="${barH}" fill="none" stroke="var(--ink-muted)" stroke-width="1.2" rx="2" />`;
        svg += `<text x="${x1 + w1 / 2}" y="${botY + 18}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">基础资产池</text>`;
        svg += `<text x="${x1 + w1 / 2}" y="${botY + 32}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">损失 ${lossRate.toFixed(1)}%</text>`;
        if (poolSurvH > 22) {
          svg += `<text x="${x1 + w1 / 2}" y="${topY + poolSurvH / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">${(100 - lossRate).toFixed(1)}%</text>`;
        }

        // 柱 2：ABS 堆叠瀑布结构
        const x2 = showCdo ? 186 : 240;
        const w2 = showCdo ? 116 : 156;
        const slices = [
          { name: "优先级 AAA", size: srSize, loss: srLoss, bottom: eqSize + mzSize, col: "var(--p1)" },
          { name: "夹层 BBB", size: mzSize, loss: mzLoss, bottom: eqSize, col: "var(--p3)" },
          { name: "权益级", size: eqSize, loss: eqLoss, bottom: 0, col: "var(--p4)" },
        ];

        slices.forEach((sl) => {
          const yBot = yPct(sl.bottom);
          const yTop = yPct(sl.bottom + sl.size);
          const h = yBot - yTop;
          const lossH = (sl.loss / 100) * barH;
          const survH = h - lossH;
          if (survH > 0.3) {
            svg += `<rect x="${x2}" y="${yTop}" width="${w2}" height="${survH}" fill="var(--good)" opacity="0.78" />`;
          }
          if (lossH > 0.3) {
            svg += `<rect x="${x2}" y="${yBot - lossH}" width="${w2}" height="${lossH}" fill="var(--bad)" opacity="0.88" />`;
          }
          svg += `<rect x="${x2}" y="${yTop}" width="${w2}" height="${h}" fill="none" stroke="var(--surface)" stroke-width="2" />`;
          svg += `<rect x="${x2}" y="${yTop}" width="${w2}" height="${h}" fill="none" stroke="${sl.col}" stroke-width="1.3" />`;
          if (h >= 18) {
            const pctLeft = sl.size > 0 ? ((sl.size - sl.loss) / sl.size) * 100 : 0;
            svg += `<text x="${x2 + w2 / 2}" y="${(yTop + yBot) / 2 + 4}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">${sl.name} (${pctLeft.toFixed(0)}%)</text>`;
          }
        });
        svg += `<text x="${x2 + w2 / 2}" y="${botY + 18}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">ABS 分层瀑布</text>`;
        svg += `<text x="${x2 + w2 / 2}" y="${botY + 32}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">权益 ${eqSize.toFixed(0)}% / 夹层 ${mzSize.toFixed(0)}%</text>`;

        // 损失水位线
        const yWater = yPct(lossRate);
        const waterRight = showCdo ? x2 + w2 + 12 : 520;
        svg += `<line x1="${x1}" y1="${yWater}" x2="${waterRight}" y2="${yWater}" stroke="var(--bad)" stroke-width="2" stroke-dasharray="5 3" />`;

        // 柱 3：ABS CDO 二次分层放大视图
        if (showCdo) {
          const x3 = 388, w3 = 122;
          const mzTopY = yPct(eqSize + mzSize);
          const mzBotY = yPct(eqSize);

          // 连接虚线：从 ABS 夹层映射到整个高度的 ABS CDO
          svg += `<polygon points="${x2 + w2},${mzTopY} ${x3},${topY} ${x3},${botY} ${x2 + w2},${mzBotY}" fill="var(--warn)" opacity="0.14" />`;
          svg += `<line x1="${x2 + w2}" y1="${mzTopY}" x2="${x3}" y2="${topY}" stroke="var(--warn)" stroke-width="1.4" stroke-dasharray="4 3" />`;
          svg += `<line x1="${x2 + w2}" y1="${mzBotY}" x2="${x3}" y2="${botY}" stroke="var(--warn)" stroke-width="1.4" stroke-dasharray="4 3" />`;

          const cdoSlices = [
            { name: "CDO 优先 (65%)", size: 65, loss: cdoSrLoss, bottom: 35 },
            { name: "CDO 夹层 (20%)", size: 20, loss: cdoMzLoss, bottom: 15 },
            { name: "CDO 权益 (15%)", size: 15, loss: cdoEqLoss, bottom: 0 },
          ];
          cdoSlices.forEach((sl) => {
            const yBot = yPct(sl.bottom);
            const yTop = yPct(sl.bottom + sl.size);
            const h = yBot - yTop;
            const lossH = (sl.loss / 100) * barH;
            const survH = h - lossH;
            if (survH > 0.3) {
              svg += `<rect x="${x3}" y="${yTop}" width="${w3}" height="${survH}" fill="var(--accent)" opacity="0.58" />`;
            }
            if (lossH > 0.3) {
              svg += `<rect x="${x3}" y="${yBot - lossH}" width="${w3}" height="${lossH}" fill="var(--bad)" opacity="0.90" />`;
            }
            svg += `<rect x="${x3}" y="${yTop}" width="${w3}" height="${h}" fill="none" stroke="var(--surface)" stroke-width="2" />`;
            if (h >= 18) {
              const sLeft = ((sl.size - sl.loss) / sl.size) * 100;
              svg += `<text x="${x3 + w3 / 2}" y="${(yTop + yBot) / 2 + 4}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">${sl.name}: 存${sLeft.toFixed(0)}%</text>`;
            }
          });
          svg += `<text x="${x3 + w3 / 2}" y="${botY + 18}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">ABS CDO 二次分层</text>`;
          svg += `<text x="${x3 + w3 / 2}" y="${botY + 32}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">对应夹层损失 ${mzLossPct.toFixed(1)}%</text>`;
        }

        el.querySelector("#sim8-svg").innerHTML = svg;

        el.querySelector("#sim8-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">权益级损失率</span><span class="kpi-num" style="color:${eqLossPct > 0 ? "var(--bad)" : "var(--good)"}">${eqLossPct.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">夹层 (BBB) 损失率</span><span class="kpi-num" style="color:${mzLossPct > 0 ? "var(--bad)" : "var(--good)"}">${mzLossPct.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">优先级 (AAA) 损失率</span><span class="kpi-num" style="color:${srLossPct > 0 ? "var(--bad)" : "var(--good)"}">${srLossPct.toFixed(1)}%</span></div>
          ${showCdo ? `<div class="kpi-card"><span class="kpi-label">CDO 优先 (AAA) 损失</span><span class="kpi-num" style="color:${cdoSrLossPct > 0 ? "var(--bad)" : "var(--good)"}">${cdoSrLossPct.toFixed(1)}%</span></div>` : ""}
        `;

        let insText = "";
        if (lossRate <= eqSize) {
          insText = `当前资产池损失 \\(${lossRate.toFixed(1)}\\%\\) 未超过权益级缓冲厚度 \\(${eqSize.toFixed(0)}\\%\\)，所有损失被权益级吸收，ABS 夹层与优先级本金完好无损。`;
        } else if (lossRate <= eqSize + mzSize) {
          insText = `权益级 \\(${eqSize.toFixed(0)}\\%\\) 已全部归零，损失开始侵蚀 ABS 夹层（受损 \\(${mzLossPct.toFixed(1)}\\%\\)）。${showCdo && cdoSrLossPct > 0 ? `<strong>放大警示：</strong>虽基础池损失仅 \\(${lossRate.toFixed(1)}\\%\\)，但用夹层再证券化的 ABS CDO 优先级（昔日 AAA 评级）已遭受 \\(${cdoSrLossPct.toFixed(1)}\\%\\) 的惨重减记！` : `若将夹层二次打包为 ABS CDO，夹层受损会被剧烈放大。`}`;
        } else {
          insText = `极端违约穿透了权益级与夹层，直接击穿 ABS 优先级（受损 \\(${srLossPct.toFixed(1)}\\%\\)）。${showCdo ? `此时以夹层为底层资产的 ABS CDO 各档（包括优先级）均已 <strong>100% 全军覆没</strong>，这正是 2007-2008 年次贷危机的核心传染机制。` : ""}`;
        }
        el.querySelector("#sim8-ins").innerHTML = `<strong>瀑布解读：</strong>${insText}`;
        applyMath(el);
      }

      el.querySelectorAll("#sim8-presets .preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#sim8-presets .preset-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          el.querySelector("#s8-loss").value = btn.dataset.loss;
          el.querySelector("#s8-sr").value = btn.dataset.sr;
          el.querySelector("#s8-mz").value = btn.dataset.mz;
          update();
        });
      });

      el.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", update));
      update();
    },
  };

  // 第 9 章：XVA 估值调整与信用敞口曲线模拟器
  window.OPT_SIMULATORS[9] = {
    title: "XVA 估值调整与信用敞口曲线模拟器",
    subtitle: "调整标的波动率、交易对手与自身信用利差以及抵押品阈值，观察驼峰型预期敞口 EE(t) 与 CVA/DVA 的权衡变化",
    render(el) {
      let sigmaPct = 25;
      let sC = 160;
      let sB = 100;
      let threshPct = 60;

      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim9-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim9-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s9-sig", "标的资产波动率", 10, 60, 2, sigmaPct, "%")}
            ${sliderHtml("s9-sc", "交易对手信用利差", 20, 500, 10, sC, " bps")}
            ${sliderHtml("s9-sb", "自身信用利差", 20, 400, 10, sB, " bps")}
            ${sliderHtml("s9-th", "抵押品阈值 (0% 为全额抵押)", 0, 100, 5, threshPct, "%")}
            <div class="sim-insight" id="sim9-ins"></div>
          </div>
        </div>
      `;

      function update() {
        sigmaPct = parseFloat(el.querySelector("#s9-sig").value);
        sC = parseFloat(el.querySelector("#s9-sc").value);
        sB = parseFloat(el.querySelector("#s9-sb").value);
        threshPct = parseFloat(el.querySelector("#s9-th").value);

        el.querySelector("#s9-sig-val").textContent = sigmaPct.toFixed(0) + "%";
        el.querySelector("#s9-sc-val").textContent = sC.toFixed(0) + " bps";
        el.querySelector("#s9-sb-val").textContent = sB.toFixed(0) + " bps";
        el.querySelector("#s9-th-val").textContent = threshPct.toFixed(0) + "%";

        const sigma = sigmaPct / 100;
        const T = 5.0;
        const r = 0.03;
        const lgd = 0.6;
        const notional = 100; // 百万元名义本金
        const steps = 50;
        const dt = T / steps;

        // 抵押品阈值（以百万元计）：100% 对应几乎无抵押上限
        const thresholdAmt = (threshPct / 100) * 10.0;
        const lambdaC = (sC / 10000) / lgd;
        const lambdaB = (sB / 10000) / lgd;

        const eeRawArr = [];
        const eeColArr = [];
        let maxEE = 0;
        let peakT = 0;
        let cva = 0;
        let dva = 0;

        for (let i = 0; i <= steps; i++) {
          const t = i * dt;
          // 互换类驼峰型扩散-摊销曲线：sqrt(t) 扩散项 * (T - t)/T 摊销项
          const raw = notional * 0.16 * sigma * Math.sqrt(Math.max(t, 0)) * ((T - t) / T);
          const std = raw * Math.sqrt(2 * Math.PI);
          let col = 0;
          if (raw > 1e-6) {
            if (threshPct >= 99) {
              col = raw;
            } else {
              const z = thresholdAmt / Math.max(std, 1e-6);
              const capped = std * (normPdf(0) - normPdf(z)) + thresholdAmt * (1 - normCdf(z));
              // 叠加约 10% 的保证金风险期 (MPOR) 残留敞口
              col = Math.min(raw, capped + 0.10 * raw);
            }
          }
          eeRawArr.push({ t, v: raw });
          eeColArr.push({ t, v: col });
          if (col > maxEE) {
            maxEE = col;
            peakT = t;
          }

          if (i > 0) {
            const tMid = t - dt / 2;
            const df = Math.exp(-r * tMid);
            const qCPrev = Math.exp(-lambdaC * (t - dt));
            const dPdC = qCPrev * (1 - Math.exp(-lambdaC * dt));
            const qBPrev = Math.exp(-lambdaB * (t - dt));
            const dPdB = qBPrev * (1 - Math.exp(-lambdaB * dt));
            const eeMid = 0.5 * (col + eeColArr[i - 1].v);
            cva += df * eeMid * dPdC * lgd;
            dva += df * eeMid * dPdB * lgd;
          }
        }

        const netXva = dva - cva; // 正数表示自身违约利益大于交易对手违约成本

        // 绘图布局：左侧 EE(t) 曲线，右侧 CVA / DVA / Net 柱状对比
        const W = 560, H = 300;
        const padL = { l: 44, r: 215, t: 36, b: 42 };
        const pw = W - padL.l - padL.r;
        const ph = H - padL.t - padL.b;

        const maxYRaw = Math.max(4.5, ...eeRawArr.map((p) => p.v)) * 1.15;
        const sx = (t) => padL.l + (t / T) * pw;
        const sy = (v) => padL.t + ph - (v / maxYRaw) * ph;

        let svg = "";
        // 左图网格
        for (let i = 0; i <= 4; i++) {
          const y = padL.t + (ph * i) / 4;
          const val = maxYRaw * (1 - i / 4);
          svg += `<line x1="${padL.l}" y1="${y}" x2="${padL.l + pw}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 3" />`;
          svg += `<text x="${padL.l - 6}" y="${y + 4}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${val.toFixed(1)}</text>`;
        }
        for (let t = 0; t <= 5; t++) {
          const x = sx(t);
          svg += `<line x1="${x}" y1="${padL.t}" x2="${x}" y2="${padL.t + ph}" stroke="var(--border)" stroke-dasharray="3 3" />`;
          svg += `<text x="${x}" y="${padL.t + ph + 16}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${t}年</text>`;
        }
        svg += `<line x1="${padL.l}" y1="${padL.t + ph}" x2="${padL.l + pw}" y2="${padL.t + ph}" stroke="var(--ink-subtle)" stroke-width="1.4" />`;
        svg += `<line x1="${padL.l}" y1="${padL.t}" x2="${padL.l}" y2="${padL.t + ph}" stroke="var(--ink-subtle)" stroke-width="1.4" />`;

        const rawPts = eeRawArr.map((p) => `${sx(p.t).toFixed(1)},${sy(p.v).toFixed(1)}`).join(" ");
        const colPts = eeColArr.map((p) => `${sx(p.t).toFixed(1)},${sy(p.v).toFixed(1)}`).join(" ");
        const areaPts = `${sx(0).toFixed(1)},${sy(0).toFixed(1)} ${colPts} ${sx(T).toFixed(1)},${sy(0).toFixed(1)}`;

        svg += `<polygon points="${areaPts}" fill="var(--accent)" opacity="0.16" />`;
        svg += `<polyline fill="none" stroke="var(--ink-subtle)" stroke-width="1.7" stroke-dasharray="5 4" points="${rawPts}" />`;
        svg += `<polyline fill="none" stroke="var(--accent)" stroke-width="2.8" points="${colPts}" />`;
        svg += `<circle cx="${sx(peakT)}" cy="${sy(maxEE)}" r="4.5" fill="var(--accent)" />`;
        svg += `<text x="${sx(peakT)}" y="${Math.max(padL.t + 12, sy(maxEE) - 9)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent)">峰值 ${maxEE.toFixed(2)}</text>`;

        svg += `<text x="${padL.l + pw / 2}" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">预期敞口曲线 EE(t)（百万元）</text>`;
        svg += `<text x="${padL.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="10" fill="var(--ink-muted)">剩余期限 t（名义本金 1 亿元）</text>`;

        // 图例（左上）
        svg += `<line x1="${padL.l + 10}" y1="${padL.t + 10}" x2="${padL.l + 28}" y2="${padL.t + 10}" stroke="var(--ink-subtle)" stroke-width="1.7" stroke-dasharray="4 3" />`;
        svg += `<text x="${padL.l + 32}" y="${padL.t + 13}" font-size="9.5" fill="var(--ink-muted)">无抵押 EE</text>`;
        svg += `<line x1="${padL.l + 96}" y1="${padL.t + 10}" x2="${padL.l + 114}" y2="${padL.t + 10}" stroke="var(--accent)" stroke-width="2.5" />`;
        svg += `<text x="${padL.l + 118}" y="${padL.t + 13}" font-size="9.5" fill="var(--ink-muted)">含抵押 EE</text>`;

        // 右图：CVA / DVA / 净调整柱状图
        const rx = 378, rw = 162, rTop = 44, rBot = 248;
        const rZeroY = rBot - 78;
        const maxBarVal = Math.max(0.4, cva, dva, Math.abs(netXva)) * 1.25;
        const posSpace = rZeroY - rTop;
        const negSpace = rBot - rZeroY;
        const unitScale = Math.min(posSpace / maxBarVal, negSpace / maxBarVal);

        svg += `<text x="${rx + rw / 2}" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">XVA 调整分解（百万元）</text>`;
        svg += `<line x1="${rx}" y1="${rZeroY}" x2="${rx + rw}" y2="${rZeroY}" stroke="var(--ink-subtle)" stroke-width="1.3" />`;
        svg += `<line x1="${rx}" y1="${rTop}" x2="${rx}" y2="${rBot}" stroke="var(--border-strong)" stroke-width="1" />`;

        const bars = [
          { label: "-CVA", val: -cva, color: "var(--bad)" },
          { label: "+DVA", val: dva, color: "var(--good)" },
          { label: "净 XVA", val: netXva, color: netXva >= 0 ? "var(--good)" : "var(--bad)" },
        ];
        bars.forEach((b, idx) => {
          const bx = rx + 14 + idx * 50;
          const bw = 34;
          const bh = Math.abs(b.val) * unitScale;
          const by = b.val >= 0 ? rZeroY - bh : rZeroY;
          svg += `<rect x="${bx}" y="${by}" width="${bw}" height="${Math.max(1, bh)}" fill="${b.color}" opacity="0.86" rx="3" />`;
          const txtY = b.val >= 0 ? by - 5 : by + bh + 12;
          svg += `<text x="${bx + bw / 2}" y="${txtY}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${b.color}">${b.val >= 0 ? "+" : ""}${b.val.toFixed(2)}</text>`;
          svg += `<text x="${bx + bw / 2}" y="${rBot + 16}" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--ink-muted)">${b.label}</text>`;
        });

        el.querySelector("#sim9-svg").innerHTML = svg;

        el.querySelector("#sim9-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">峰值敞口 \\(EE_{\\max}\\)</span><span class="kpi-num">${maxEE.toFixed(2)} 百万</span></div>
          <div class="kpi-card"><span class="kpi-label">信用调整 \\(CVA\\)</span><span class="kpi-num" style="color:var(--bad)">-${cva.toFixed(3)}</span></div>
          <div class="kpi-card"><span class="kpi-label">债务调整 \\(DVA\\)</span><span class="kpi-num" style="color:var(--good)">+${dva.toFixed(3)}</span></div>
          <div class="kpi-card"><span class="kpi-label">净调整 \\(DVA - CVA\\)</span><span class="kpi-num" style="color:${netXva >= 0 ? "var(--good)" : "var(--bad)"}">${netXva >= 0 ? "+" : ""}${netXva.toFixed(3)}</span></div>
        `;

        const cvaCompare = netXva < 0
          ? `交易对手利差高于自身，因此 \\(CVA > DVA\\)，衍生品公允价值需向下折减。`
          : `自身信用利差高于交易对手，\\(DVA > CVA\\)，账面出现诡异的“自身信用恶化盈利”效应（巴塞尔协议已要求剔除 CET1 资本中的 DVA 收益）。`;
        const colNote = threshPct === 0
          ? `当前为<strong>全额抵押 (CSA 零阈值)</strong>，仅残留保证金风险期 (MPOR) 敞口，CVA/DVA 被压至最低。`
          : `当前抵押品阈值为 \\(${threshPct}\\%\\)，降低阈值可同步压缩双方信用敞口。`;

        el.querySelector("#sim9-ins").innerHTML = `<strong>模型解读：</strong>互换类衍生品的 \\(EE(t)\\) 呈现经典的<strong>驼峰形状</strong>（扩散效应 \\(\\sqrt{t}\\) 与本金现金流摊销 \\((T-t)/T\\) 共同作用，峰值出现在约 \\(T/3 = ${peakT.toFixed(1)}\\) 年）。${cvaCompare}${colNote}`;
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", update));
      update();
    },
  };

  // 第 10 章：期权多空到期收益与盈亏平衡点实验室
  window.OPT_SIMULATORS[10] = {
    title: "期权多空到期收益与盈亏平衡点实验室",
    subtitle: "切换看涨/看跌与多头/空头，拖动行权价与期权费，直观区分到期收益（Payoff）与净损益（Profit）",
    render(el) {
      let optType = "call"; // call | put
      let side = "long";    // long | short
      let K = 100;
      let prem = 8;

      el.innerHTML = `
        <div class="sim-presets" id="sim10-type">
          <button type="button" class="preset-btn active" data-type="call">看涨期权 (Call)</button>
          <button type="button" class="preset-btn" data-type="put">看跌期权 (Put)</button>
          <span style="width:12px"></span>
          <button type="button" class="preset-btn active" data-side="long">多头 (Long)</button>
          <button type="button" class="preset-btn" data-side="short">空头 (Short)</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim10-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim10-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s10-k", "行权价格 (K)", 60, 140, 5, K, "")}
            ${sliderHtml("s10-p", "期权费 / 权利金", 1, 30, 0.5, prem, "")}
            <div class="sim-insight" id="sim10-ins"></div>
          </div>
        </div>
      `;

      function payoffFn(st) {
        const intr = optType === "call" ? Math.max(st - K, 0) : Math.max(K - st, 0);
        return side === "long" ? intr : -intr;
      }

      function profitFn(st) {
        return side === "long" ? payoffFn(st) - prem : payoffFn(st) + prem;
      }

      function update() {
        K = parseFloat(el.querySelector("#s10-k").value);
        prem = parseFloat(el.querySelector("#s10-p").value);
        el.querySelector("#s10-k-val").textContent = K.toFixed(0);
        el.querySelector("#s10-p-val").textContent = prem.toFixed(1);

        const sMin = 40, sMax = 160;
        const yMin = -65, yMax = 65;
        const W = 560, H = 300, pad = { l: 48, r: 22, t: 32, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

        const sx = (s) => pad.l + ((s - sMin) / (sMax - sMin)) * pw;
        const sy = (v) => pad.t + ph - ((Math.max(yMin, Math.min(yMax, v)) - yMin) / (yMax - yMin)) * ph;

        let svg = svgGrid(W, H, pad, 6, 4);
        const zeroY = sy(0);
        svg += `<line x1="${pad.l}" y1="${zeroY}" x2="${W - pad.r}" y2="${zeroY}" stroke="var(--ink)" stroke-width="1.6" />`;

        // 坐标轴刻度标签
        for (let s = sMin; s <= sMax; s += 20) {
          svg += `<text x="${sx(s)}" y="${H - pad.b + 15}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${s}</text>`;
        }
        [-60, -30, 0, 30, 60].forEach((v) => {
          svg += `<text x="${pad.l - 7}" y="${sy(v) + 4}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${v}</text>`;
        });

        // 行权价竖线
        svg += `<line x1="${sx(K)}" y1="${pad.t}" x2="${sx(K)}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-dasharray="4 3" />`;
        svg += `<text x="${sx(K)}" y="${pad.t - 6}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink-muted)">K=${K}</text>`;

        // 采样绘制收益与盈利/亏损填充区域
        const step = 1;
        const payoffPts = [];
        const profitPts = [];
        let profitFill = "";
        let lossFill = "";

        for (let s = sMin; s <= sMax; s += step) {
          const po = payoffFn(s);
          const pr = profitFn(s);
          const cx = sx(s);
          payoffPts.push(`${cx.toFixed(1)},${sy(po).toFixed(1)}`);
          profitPts.push(`${cx.toFixed(1)},${sy(pr).toFixed(1)}`);
        }

        // 用多段细条进行盈利/亏损着色，避免折线穿越零轴产生错误多边形
        for (let s = sMin; s < sMax; s += 2) {
          const p1 = profitFn(s);
          const p2 = profitFn(s + 2);
          const x1 = sx(s), x2 = sx(s + 2);
          const mid = 0.5 * (p1 + p2);
          if (Math.abs(mid) > 0.2) {
            const poly = `${x1.toFixed(1)},${zeroY.toFixed(1)} ${x1.toFixed(1)},${sy(p1).toFixed(1)} ${x2.toFixed(1)},${sy(p2).toFixed(1)} ${x2.toFixed(1)},${zeroY.toFixed(1)}`;
            if (mid > 0) profitFill += `<polygon points="${poly}" fill="var(--good)" opacity="0.20" />`;
            else lossFill += `<polygon points="${poly}" fill="var(--bad)" opacity="0.18" />`;
          }
        }

        svg += profitFill + lossFill;
        svg += `<polyline fill="none" stroke="var(--ink-muted)" stroke-width="2" stroke-dasharray="6 4" points="${payoffPts.join(" ")}" />`;
        svg += `<polyline fill="none" stroke="var(--accent)" stroke-width="3" points="${profitPts.join(" ")}" />`;

        // 盈亏平衡点标记
        const be = optType === "call" ? K + prem : K - prem;
        if (be >= sMin && be <= sMax) {
          svg += `<circle cx="${sx(be)}" cy="${zeroY}" r="5.5" fill="var(--surface)" stroke="var(--bad)" stroke-width="2.5" />`;
          svg += `<text x="${sx(be)}" y="${zeroY + (side === "long" ? 18 : -11)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--bad)">盈亏平衡 ${be.toFixed(1)}</text>`;
        }

        // 顶部图例
        svg += `<line x1="56" y1="14" x2="78" y2="14" stroke="var(--ink-muted)" stroke-width="2" stroke-dasharray="5 3" />`;
        svg += `<text x="82" y="18" font-size="10" fill="var(--ink-muted)">到期收益 Payoff</text>`;
        svg += `<line x1="186" y1="14" x2="208" y2="14" stroke="var(--accent)" stroke-width="3" />`;
        svg += `<text x="212" y="18" font-size="10" fill="var(--ink-muted)">净损益 Profit</text>`;

        svg += `<text x="${pad.l + pw / 2}" y="${H - 7}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">到期标的股价 S_T</text>`;
        svg += `<text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">收益 / 净损益</text>`;

        el.querySelector("#sim10-svg").innerHTML = svg;

        const maxProfit = side === "long"
          ? (optType === "call" ? "理论上无限" : (K - prem).toFixed(1))
          : prem.toFixed(1);
        const maxLoss = side === "long"
          ? `-${prem.toFixed(1)}`
          : (optType === "call" ? "理论上无限" : `-${(K - prem).toFixed(1)}`);

        const premSym = optType === "call" ? "c" : "p";
        const formula = optType === "call"
          ? (side === "long" ? `\\max(S_T - K, 0) - ${premSym}` : `${premSym} - \\max(S_T - K, 0)`)
          : (side === "long" ? `\\max(K - S_T, 0) - ${premSym}` : `${premSym} - \\max(K - S_T, 0)`);

        el.querySelector("#sim10-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">盈亏平衡点 \\(S_T^*\\)</span><span class="kpi-num">${be.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">最大盈利</span><span class="kpi-num" style="color:var(--good)">${maxProfit}</span></div>
          <div class="kpi-card"><span class="kpi-label">最大亏损</span><span class="kpi-num" style="color:var(--bad)">${maxLoss}</span></div>
        `;

        const roleLabel = `${side === "long" ? "多头" : "空头"}${optType === "call" ? "看涨期权" : "看跌期权"}`;
        const beDesc = optType === "call" ? `K + ${premSym}` : `K - ${premSym}`;
        const viewNote = side === "long"
          ? `买方支付权利金 \\(${premSym} = ${prem.toFixed(1)}\\)，锁死下行最大亏损，保留非对称上行收益潜力。`
          : `卖方先收取权利金 \\(${premSym} = ${prem.toFixed(1)}\\)，收益有封顶，但需承担不利方向的大额赔付风险（因此须缴纳保证金）。`;

        el.querySelector("#sim10-ins").innerHTML = `<strong>${roleLabel}：</strong>到期净损益公式为 \\(${formula}\\)，盈亏平衡点在 \\(${beDesc} = ${be.toFixed(1)}\\)。${viewNote}`;
        applyMath(el);
      }

      el.querySelectorAll("#sim10-type button[data-type]").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#sim10-type button[data-type]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          optType = btn.dataset.type;
          update();
        });
      });
      el.querySelectorAll("#sim10-type button[data-side]").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#sim10-type button[data-side]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          side = btn.dataset.side;
          update();
        });
      });
      el.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", update));
      update();
    },
  };

  // 第 11 章：看涨-看跌平价与股票期权价格上下界模拟器
  window.OPT_SIMULATORS[11] = {
    title: "看涨-看跌平价与股票期权价格上下界模拟器",
    subtitle: "调节股价、行权价、利率、期限与现金股息现值，验证欧式看涨期权的无套利上下界与看涨-看跌平价等式",
    render(el) {
      let S0 = 100, K = 100, rPct = 5, T = 1.0, D = 0;

      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim11-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim11-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s11-s", "当前股价 S0", 50, 150, 2, S0, "")}
            ${sliderHtml("s11-k", "行权价格 K", 50, 150, 2, K, "")}
            ${sliderHtml("s11-r", "无风险利率 r", 0, 12, 0.5, rPct, "%")}
            ${sliderHtml("s11-t", "剩余期限 T", 0.1, 3.0, 0.1, T, " 年")}
            ${sliderHtml("s11-d", "股息现值 D", 0, 20, 1, D, "")}
            <div class="sim-insight" id="sim11-ins"></div>
          </div>
        </div>
      `;

      function update() {
        S0 = parseFloat(el.querySelector("#s11-s").value);
        K = parseFloat(el.querySelector("#s11-k").value);
        rPct = parseFloat(el.querySelector("#s11-r").value);
        T = parseFloat(el.querySelector("#s11-t").value);
        D = parseFloat(el.querySelector("#s11-d").value);

        el.querySelector("#s11-s-val").textContent = S0.toFixed(0);
        el.querySelector("#s11-k-val").textContent = K.toFixed(0);
        el.querySelector("#s11-r-val").textContent = rPct.toFixed(1) + "%";
        el.querySelector("#s11-t-val").textContent = T.toFixed(1) + " 年";
        el.querySelector("#s11-d-val").textContent = D.toFixed(0);

        const r = rPct / 100;
        const sigma = 0.25; // 基准波动率 25% 用于生成符合平价关系的示例理论价
        const pvK = K * Math.exp(-r * T);
        const cPrice = bsPrice(true, S0, K, r, T, sigma, D);
        const pPrice = bsPrice(false, S0, K, r, T, sigma, D);
        const cLower = Math.max(S0 - D - pvK, 0);
        const cUpper = S0;
        const parityLhs = cPrice + D + pvK;
        const parityRhs = pPrice + S0;
        const diff = Math.abs(parityLhs - parityRhs);

        const W = 560, H = 300, pad = { l: 48, r: 24, t: 30, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sMin = 40, sMax = 160, yMax = 160;
        const sx = (s) => pad.l + ((s - sMin) / (sMax - sMin)) * pw;
        const sy = (v) => pad.t + ph - (Math.max(0, Math.min(yMax, v)) / yMax) * ph;

        let svg = svgGrid(W, H, pad, 6, 4);

        for (let s = sMin; s <= sMax; s += 20) {
          svg += `<text x="${sx(s)}" y="${H - pad.b + 15}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${s}</text>`;
        }
        for (let v = 0; v <= yMax; v += 40) {
          svg += `<text x="${pad.l - 7}" y="${sy(v) + 4}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${v}</text>`;
        }

        // 绘制可行无套利带
        const upperPts = [];
        const lowerPts = [];
        const callPts = [];
        for (let s = sMin; s <= sMax; s += 2) {
          upperPts.push(`${sx(s).toFixed(1)},${sy(s).toFixed(1)}`);
          lowerPts.push(`${sx(s).toFixed(1)},${sy(Math.max(s - D - pvK, 0)).toFixed(1)}`);
          callPts.push(`${sx(s).toFixed(1)},${sy(bsPrice(true, s, K, r, T, sigma, D)).toFixed(1)}`);
        }
        const bandPts = [...upperPts, ...[...lowerPts].reverse()].join(" ");
        svg += `<polygon points="${bandPts}" fill="var(--accent)" opacity="0.12" />`;

        svg += `<polyline fill="none" stroke="var(--bad)" stroke-width="1.8" stroke-dasharray="5 4" points="${upperPts.join(" ")}" />`;
        svg += `<polyline fill="none" stroke="var(--good)" stroke-width="2" stroke-dasharray="6 3" points="${lowerPts.join(" ")}" />`;
        svg += `<polyline fill="none" stroke="var(--accent)" stroke-width="3" points="${callPts.join(" ")}" />`;

        // 当前 S0 竖线与三点标记
        const x0 = sx(S0);
        svg += `<line x1="${x0}" y1="${pad.t}" x2="${x0}" y2="${H - pad.b}" stroke="var(--ink-subtle)" stroke-dasharray="3 3" />`;
        svg += `<circle cx="${x0}" cy="${sy(cUpper)}" r="4" fill="var(--bad)" />`;
        svg += `<circle cx="${x0}" cy="${sy(cPrice)}" r="5.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5" />`;
        svg += `<circle cx="${x0}" cy="${sy(cLower)}" r="4" fill="var(--good)" />`;

        const tagSide = S0 > 125 ? -8 : 8;
        const anchor = S0 > 125 ? "end" : "start";
        svg += `<text x="${x0 + tagSide}" y="${sy(cPrice) - 5}" text-anchor="${anchor}" font-size="10" font-weight="800" fill="var(--accent)">c=${cPrice.toFixed(1)}</text>`;
        svg += `<text x="${x0 + tagSide}" y="${sy(cLower) + 12}" text-anchor="${anchor}" font-size="9.5" font-weight="700" fill="var(--good)">下界 ${cLower.toFixed(1)}</text>`;

        // 图例
        svg += `<rect x="58" y="10" width="215" height="58" rx="6" fill="var(--surface)" stroke="var(--border)" opacity="0.92" />`;
        svg += `<line x1="68" y1="24" x2="88" y2="24" stroke="var(--bad)" stroke-width="1.8" stroke-dasharray="4 3" />`;
        svg += `<text x="93" y="27" font-size="9.5" fill="var(--ink-muted)">上界 S0</text>`;
        svg += `<line x1="68" y1="40" x2="88" y2="40" stroke="var(--accent)" stroke-width="2.6" />`;
        svg += `<text x="93" y="43" font-size="9.5" fill="var(--ink-muted)">欧式看涨 c (vol=25%)</text>`;
        svg += `<line x1="68" y1="56" x2="88" y2="56" stroke="var(--good)" stroke-width="2" stroke-dasharray="5 3" />`;
        svg += `<text x="93" y="59" font-size="9.5" fill="var(--ink-muted)">下界 max(S0-D-PV(K), 0)</text>`;

        svg += `<text x="${pad.l + pw / 2}" y="${H - 7}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">当前股票价格 S0</text>`;
        svg += `<text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">期权价格与边界</text>`;

        el.querySelector("#sim11-svg").innerHTML = svg;

        el.querySelector("#sim11-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">下界 / 理论 \\(c\\) / 上界</span><span class="kpi-num" style="font-size:0.9rem">${cLower.toFixed(1)} / ${cPrice.toFixed(1)} / ${cUpper.toFixed(0)}</span></div>
          <div class="kpi-card"><span class="kpi-label">看跌理论价 \\(p\\)</span><span class="kpi-num">${pPrice.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">平价左侧 \\(c+D+Ke^{-rT}\\)</span><span class="kpi-num">${parityLhs.toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">平价右侧 \\(p+S_0\\)</span><span class="kpi-num" style="color:var(--good)">${parityRhs.toFixed(2)}</span></div>
        `;

        const timeVal = cPrice - cLower;
        el.querySelector("#sim11-ins").innerHTML = `<strong>无套利检验：</strong>阴影带为无套利定价区间 \\(\\max(S_0 - D - Ke^{-rT}, 0) \\le c \\le S_0\\)。当前看涨期权较下界高出 \\(${timeVal.toFixed(2)}\\)（隐含时间价值与保护价值），而平价差额为 \\(${diff.toFixed(4)}\\)（严格平衡）。${D > 0 ? `由于存在现金股息现值 \\(D=${D}\\)，下界曲线整体右移。` : `零股息时，美式看涨期权永不提前行权，故 \\(C = c\\)。`}`;
        applyMath(el);
      }

      el.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", update));
      update();
    },
  };

  // 第 12 章：多腿期权交易策略组合器
  window.OPT_SIMULATORS[12] = {
    title: "多腿期权交易策略组合器",
    subtitle: "一键切换经典组合策略，调整中心行权价、价差宽度与波动率（决定权利金高低），实时拆解最大盈亏与盈亏平衡点",
    render(el) {
      let preset = "bull_call";
      let K = 100, w = 15, sigmaPct = 25;

      const meta = {
        bull_call: { name: "牛市看涨价差", desc: "买入低行权价看涨 + 卖出高行权价看涨，低成本温和看涨。" },
        bear_put: { name: "熊市看跌价差", desc: "买入高行权价看跌 + 卖出低行权价看跌，封顶收益并降低看跌成本。" },
        butterfly: { name: "蝶式价差", desc: "买入两翼看涨 + 卖出两份中心看涨，押注到期股价精准停留在中心行权价附近。" },
        straddle: { name: "跨式组合 (Straddle)", desc: "同价买入看涨与看跌，做多大幅波动率，方向无关。" },
        strangle: { name: "宽跨式组合 (Strangle)", desc: "买入虚值看跌与虚值看涨，权利金更便宜但需要更大的股价突破。" },
        strip: { name: "条式组合 (Strip)", desc: "1 份看涨 + 2 份看跌，押注高波动且认为暴跌概率大于暴涨。" },
        box: { name: "箱式价差 (Box Spread)", desc: "牛市看涨价差 + 熊市看跌价差，到期收益锁定为固定现金流，无套利下净盈利近零。" },
      };

      el.innerHTML = `
        <div class="sim-presets" id="sim12-presets">
          <button type="button" class="preset-btn active" data-p="bull_call">牛市看涨价差</button>
          <button type="button" class="preset-btn" data-p="bear_put">熊市看跌价差</button>
          <button type="button" class="preset-btn" data-p="butterfly">蝶式价差</button>
          <button type="button" class="preset-btn" data-p="straddle">跨式组合</button>
          <button type="button" class="preset-btn" data-p="strangle">宽跨式组合</button>
          <button type="button" class="preset-btn" data-p="strip">条式组合</button>
          <button type="button" class="preset-btn" data-p="box">箱式价差</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim12-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim12-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s12-k", "中心行权价 K", 70, 130, 5, K, "")}
            ${sliderHtml("s12-w", "价差半宽 w", 5, 30, 5, w, "")}
            ${sliderHtml("s12-sig", "隐含波动率 / 权利金水平", 10, 60, 2, sigmaPct, "%")}
            <div class="sim-insight" id="sim12-ins"></div>
          </div>
        </div>
      `;

      function buildLegs() {
        const S0 = 100, r = 0.03, T = 0.5, sig = sigmaPct / 100;
        const makeLeg = (qty, isCall, strike) => ({
          qty,
          isCall,
          strike,
          prem: bsPrice(isCall, S0, strike, r, T, sig, 0),
        });
        const kLo = K - w;
        const kHi = K + w;
        switch (preset) {
          case "bull_call":
            return [makeLeg(1, true, kLo), makeLeg(-1, true, kHi)];
          case "bear_put":
            return [makeLeg(1, false, kHi), makeLeg(-1, false, kLo)];
          case "butterfly":
            return [makeLeg(1, true, kLo), makeLeg(-2, true, K), makeLeg(1, true, kHi)];
          case "straddle":
            return [makeLeg(1, true, K), makeLeg(1, false, K)];
          case "strangle":
            return [makeLeg(1, false, kLo), makeLeg(1, true, kHi)];
          case "strip":
            return [makeLeg(1, true, K), makeLeg(2, false, K)];
          case "box":
            return [makeLeg(1, true, kLo), makeLeg(-1, true, kHi), makeLeg(1, false, kHi), makeLeg(-1, false, kLo)];
          default:
            return [makeLeg(1, true, K)];
        }
      }

      function legProfit(leg, st) {
        const intr = leg.isCall ? Math.max(st - leg.strike, 0) : Math.max(leg.strike - st, 0);
        return leg.qty * (intr - leg.prem);
      }

      function update() {
        K = parseFloat(el.querySelector("#s12-k").value);
        w = parseFloat(el.querySelector("#s12-w").value);
        sigmaPct = parseFloat(el.querySelector("#s12-sig").value);

        el.querySelector("#s12-k-val").textContent = K.toFixed(0);
        el.querySelector("#s12-w-val").textContent = w.toFixed(0);
        el.querySelector("#s12-sig-val").textContent = sigmaPct.toFixed(0) + "%";

        const legs = buildLegs();
        const totalCost = legs.reduce((acc, l) => acc + l.qty * l.prem, 0);
        const sMin = 40, sMax = 160;
        const grid = [];
        for (let s = sMin; s <= sMax; s += 0.5) {
          const p = legs.reduce((acc, l) => acc + legProfit(l, s), 0);
          grid.push({ s, p });
        }

        const pVals = grid.map((g) => g.p);
        let maxP = Math.max(...pVals);
        let minP = Math.min(...pVals);
        const absBound = Math.max(15, Math.max(Math.abs(maxP), Math.abs(minP)) * 1.18);
        const yMin = -absBound, yMax = absBound;

        // 检测盈亏平衡点
        const bes = [];
        for (let i = 1; i < grid.length; i++) {
          const a = grid[i - 1], b = grid[i];
          if (Math.abs(a.p) < 1e-4) continue;
          if ((a.p < 0 && b.p >= 0) || (a.p > 0 && b.p <= 0)) {
            const frac = Math.abs(a.p) / (Math.abs(a.p) + Math.abs(b.p));
            bes.push(a.s + frac * (b.s - a.s));
          }
        }

        const W = 560, H = 300, pad = { l: 50, r: 22, t: 30, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (s) => pad.l + ((s - sMin) / (sMax - sMin)) * pw;
        const sy = (v) => pad.t + ph - ((v - yMin) / (yMax - yMin)) * ph;

        let svg = svgGrid(W, H, pad, 6, 4);
        const zeroY = sy(0);
        svg += `<line x1="${pad.l}" y1="${zeroY}" x2="${W - pad.r}" y2="${zeroY}" stroke="var(--ink)" stroke-width="1.5" />`;

        for (let s = sMin; s <= sMax; s += 20) {
          svg += `<text x="${sx(s)}" y="${H - pad.b + 15}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">${s}</text>`;
        }
        for (let i = 0; i <= 4; i++) {
          const v = yMax - (i / 4) * (yMax - yMin);
          svg += `<text x="${pad.l - 7}" y="${sy(v) + 4}" text-anchor="end" font-size="9.5" fill="var(--ink-subtle)">${v.toFixed(0)}</text>`;
        }

        // 单腿淡虚线（最多 4 腿）
        legs.forEach((l) => {
          const pts = [];
          for (let s = sMin; s <= sMax; s += 3) {
            const val = Math.max(yMin, Math.min(yMax, legProfit(l, s)));
            pts.push(`${sx(s).toFixed(1)},${sy(val).toFixed(1)}`);
          }
          svg += `<polyline fill="none" stroke="var(--ink-subtle)" stroke-width="1" stroke-dasharray="3 4" opacity="0.45" points="${pts.join(" ")}" />`;
        });

        // 组合盈利/亏损阴影带
        for (let i = 2; i < grid.length; i += 2) {
          const a = grid[i - 2], b = grid[i];
          const mid = 0.5 * (a.p + b.p);
          if (Math.abs(mid) > 0.15) {
            const poly = `${sx(a.s).toFixed(1)},${zeroY.toFixed(1)} ${sx(a.s).toFixed(1)},${sy(a.p).toFixed(1)} ${sx(b.s).toFixed(1)},${sy(b.p).toFixed(1)} ${sx(b.s).toFixed(1)},${zeroY.toFixed(1)}`;
            svg += `<polygon points="${poly}" fill="${mid > 0 ? "var(--good)" : "var(--bad)"}" opacity="0.18" />`;
          }
        }

        // 组合总净损益实线
        const combPts = grid.filter((_, i) => i % 2 === 0).map((g) => `${sx(g.s).toFixed(1)},${sy(g.p).toFixed(1)}`).join(" ");
        svg += `<polyline fill="none" stroke="var(--accent)" stroke-width="3.2" points="${combPts}" />`;

        // 标注盈亏平衡点
        bes.forEach((be, idx) => {
          svg += `<circle cx="${sx(be)}" cy="${zeroY}" r="5" fill="var(--surface)" stroke="var(--bad)" stroke-width="2.2" />`;
          const dy = idx % 2 === 0 ? -10 : 16;
          svg += `<text x="${sx(be)}" y="${zeroY + dy}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--bad)">${be.toFixed(1)}</text>`;
        });

        svg += `<text x="${pad.l + pw / 2}" y="19" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">${meta[preset].name}：组合净损益（虚线为各腿分项）</text>`;
        svg += `<text x="${pad.l + pw / 2}" y="${H - 7}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">到期标的股价 S_T</text>`;
        svg += `<text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">净损益</text>`;

        el.querySelector("#sim12-svg").innerHTML = svg;

        const unboundedUp = preset === "straddle" || preset === "strangle" || preset === "strip";
        const maxProfitStr = unboundedUp ? "理论上无限" : maxP.toFixed(2);
        const maxLossStr = minP.toFixed(2);
        const beStr = bes.length ? bes.map((b) => b.toFixed(1)).join(" / ") : (preset === "box" ? "无 (锁利)" : "区间外");

        el.querySelector("#sim12-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">期初净权利金</span><span class="kpi-num">${totalCost >= 0 ? `付 ${totalCost.toFixed(2)}` : `收 ${(-totalCost).toFixed(2)}`}</span></div>
          <div class="kpi-card"><span class="kpi-label">最大盈利</span><span class="kpi-num" style="color:var(--good)">${maxProfitStr}</span></div>
          <div class="kpi-card"><span class="kpi-label">最大亏损</span><span class="kpi-num" style="color:var(--bad)">${maxLossStr}</span></div>
          <div class="kpi-card"><span class="kpi-label">盈亏平衡点</span><span class="kpi-num" style="font-size:0.9rem">${beStr}</span></div>
        `;

        const legsDesc = legs.map((l) => `${l.qty > 0 ? `+${l.qty}` : l.qty} ${l.isCall ? "Call" : "Put"}(${l.strike})`).join("，");
        el.querySelector("#sim12-ins").innerHTML = `<strong>${meta[preset].name}：</strong>${meta[preset].desc}<br>当前构腿：${legsDesc}（基准 \\(S_0=100, r=3\\%, T=0.5\\) 年估算权利金）。${preset === "box" ? `箱式价差到期恒定支付 \\(2w = ${2 * w}\\)，期初现值与贴现值几乎完全相等，故净损益线水平接近于 0。` : ""}`;
        applyMath(el);
      }

      el.querySelectorAll("#sim12-presets .preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#sim12-presets .preset-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          preset = btn.dataset.p;
          update();
        });
      });

      el.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", update));
      update();
    },
  };

  // 第 13 章：CRR 二叉树期权定价可视化器
  window.OPT_SIMULATORS[13] = {
    title: "CRR 二叉树期权定价可视化器",
    subtitle: "调节股价、行权价、利率、波动率与期限，切换看涨/看跌及欧式/美式，透视风险中性倒推与提前行权节点",
    render(el) {
      let optType = "put";    // 默认看跌以凸显美式提前行权效果
      let exercise = "amer";  // euro | amer
      let steps = 3;          // 2 | 3
      let S0 = 100, K = 100, rPct = 5, sigmaPct = 25, T = 1.0;

      el.innerHTML = `
        <div class="sim-presets" id="sim13-opts">
          <button type="button" class="preset-btn" data-type="call">看涨 (Call)</button>
          <button type="button" class="preset-btn active" data-type="put">看跌 (Put)</button>
          <span style="width:8px"></span>
          <button type="button" class="preset-btn" data-ex="euro">欧式 (European)</button>
          <button type="button" class="preset-btn active" data-ex="amer">美式 (American)</button>
          <span style="width:8px"></span>
          <button type="button" class="preset-btn" data-n="2">2 步</button>
          <button type="button" class="preset-btn active" data-n="3">3 步</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim13-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim13-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s13-s", "初始股价 S0", 60, 140, 5, S0, "")}
            ${sliderHtml("s13-k", "行权价格 K", 60, 140, 5, K, "")}
            ${sliderHtml("s13-r", "无风险利率 r", 0, 15, 0.5, rPct, "%")}
            ${sliderHtml("s13-sig", "年化波动率", 10, 60, 2, sigmaPct, "%")}
            ${sliderHtml("s13-t", "总期限 T", 0.25, 3.0, 0.25, T, " 年")}
            <div class="sim-insight" id="sim13-ins"></div>
          </div>
        </div>
      `;

      function solveTree(N, isCall, isAmer, Sinit, strike, r, sig, mat) {
        const dt = mat / N;
        const u = Math.exp(sig * Math.sqrt(dt));
        const d = 1 / u;
        const df = Math.exp(-r * dt);
        const p = (Math.exp(r * dt) - d) / (u - d);

        const S = [];
        const f = [];
        const early = [];
        for (let i = 0; i <= N; i++) {
          S.push(new Array(i + 1).fill(0));
          f.push(new Array(i + 1).fill(0));
          early.push(new Array(i + 1).fill(false));
          for (let j = 0; j <= i; j++) {
            S[i][j] = Sinit * Math.pow(u, j) * Math.pow(d, i - j);
          }
        }
        // 到期节点
        for (let j = 0; j <= N; j++) {
          f[N][j] = isCall ? Math.max(S[N][j] - strike, 0) : Math.max(strike - S[N][j], 0);
        }
        // 倒推计算
        let earlyCount = 0;
        for (let i = N - 1; i >= 0; i--) {
          for (let j = 0; j <= i; j++) {
            const cont = df * (p * f[i + 1][j + 1] + (1 - p) * f[i + 1][j]);
            const intr = isCall ? Math.max(S[i][j] - strike, 0) : Math.max(strike - S[i][j], 0);
            if (isAmer && intr > cont + 1e-6) {
              f[i][j] = intr;
              early[i][j] = true;
              earlyCount++;
            } else {
              f[i][j] = cont;
            }
          }
        }
        const delta0 = (f[1][1] - f[1][0]) / (S[1][1] - S[1][0]);
        return { dt, u, d, p, S, f, early, earlyCount, delta0 };
      }

      function update() {
        S0 = parseFloat(el.querySelector("#s13-s").value);
        K = parseFloat(el.querySelector("#s13-k").value);
        rPct = parseFloat(el.querySelector("#s13-r").value);
        sigmaPct = parseFloat(el.querySelector("#s13-sig").value);
        T = parseFloat(el.querySelector("#s13-t").value);

        el.querySelector("#s13-s-val").textContent = S0.toFixed(0);
        el.querySelector("#s13-k-val").textContent = K.toFixed(0);
        el.querySelector("#s13-r-val").textContent = rPct.toFixed(1) + "%";
        el.querySelector("#s13-sig-val").textContent = sigmaPct.toFixed(0) + "%";
        el.querySelector("#s13-t-val").textContent = T.toFixed(2) + " 年";

        const r = rPct / 100;
        const sig = sigmaPct / 100;
        const isCall = optType === "call";
        const isAmer = exercise === "amer";

        const res = solveTree(steps, isCall, isAmer, S0, K, r, sig, T);
        const euroRes = isAmer ? solveTree(steps, isCall, false, S0, K, r, sig, T) : res;
        const earlyPrem = Math.max(0, res.f[0][0] - euroRes.f[0][0]);
        const noArbOk = res.p >= 0 && res.p <= 1;

        const W = 560, H = 300;
        const xs = steps === 2 ? [98, 280, 462] : [64, 208, 352, 496];
        const yStep = steps === 2 ? 84 : 66;
        const yCenter = 160;
        const boxW = steps === 2 ? 104 : 92;
        const boxH = 40;

        function nodePos(i, j) {
          // j = i 为最上方，j = 0 为最下方
          const x = xs[i];
          const y = yCenter + (i / 2 - j) * yStep;
          return { x, y };
        }

        let svg = `
          <rect x="14" y="8" width="532" height="24" rx="6" fill="var(--surface)" stroke="var(--border)" />
          <text x="280" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink-muted)">
            dt=${res.dt.toFixed(2)}年  |  u=${res.u.toFixed(3)}  |  d=${res.d.toFixed(3)}  |  p=${res.p.toFixed(3)}  |  1-p=${(1 - res.p).toFixed(3)}
          </text>
        `;

        // 绘制树边
        for (let i = 0; i < steps; i++) {
          for (let j = 0; j <= i; j++) {
            const p0 = nodePos(i, j);
            const pUp = nodePos(i + 1, j + 1);
            const pDn = nodePos(i + 1, j);
            svg += `<line x1="${p0.x + boxW / 2 - 2}" y1="${p0.y}" x2="${pUp.x - boxW / 2 + 2}" y2="${pUp.y}" stroke="var(--border-strong)" stroke-width="1.6" />`;
            svg += `<line x1="${p0.x + boxW / 2 - 2}" y1="${p0.y}" x2="${pDn.x - boxW / 2 + 2}" y2="${pDn.y}" stroke="var(--border-strong)" stroke-width="1.6" />`;
          }
        }

        // 绘制节点矩形与数值
        for (let i = 0; i <= steps; i++) {
          for (let j = 0; j <= i; j++) {
            const { x, y } = nodePos(i, j);
            const isEx = res.early[i][j];
            const fillCol = isEx ? "var(--warn-soft)" : (i === 0 ? "var(--accent-soft)" : "var(--surface)");
            const strokeCol = isEx ? "var(--bad)" : (i === 0 ? "var(--accent)" : "var(--border-strong)");
            const strokeW = isEx || i === 0 ? 2.2 : 1.3;

            svg += `<rect x="${x - boxW / 2}" y="${y - boxH / 2}" width="${boxW}" height="${boxH}" rx="6" fill="${fillCol}" stroke="${strokeCol}" stroke-width="${strokeW}" />`;
            svg += `<text x="${x}" y="${y - 4}" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">S=${res.S[i][j].toFixed(1)}</text>`;
            svg += `<text x="${x}" y="${y + 12}" text-anchor="middle" font-size="11" font-weight="800" fill="${isEx ? "var(--bad)" : "var(--accent)"}">f=${res.f[i][j].toFixed(2)}</text>`;
            if (isEx) {
              svg += `<text x="${x}" y="${y - boxH / 2 - 4}" text-anchor="middle" font-size="9" font-weight="800" fill="var(--bad)">提前行权</text>`;
            }
          }
        }

        // 底部步数标签
        for (let i = 0; i <= steps; i++) {
          svg += `<text x="${xs[i]}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="var(--ink-subtle)">t=${i} (${(i * res.dt).toFixed(2)}年)</text>`;
        }

        el.querySelector("#sim13-svg").innerHTML = svg;

        el.querySelector("#sim13-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">期权估值 \\(f_0\\)</span><span class="kpi-num" style="color:var(--accent)">${res.f[0][0].toFixed(2)}</span></div>
          <div class="kpi-card"><span class="kpi-label">初始对冲 \\(\\Delta_0\\)</span><span class="kpi-num">${res.delta0.toFixed(3)}</span></div>
          <div class="kpi-card"><span class="kpi-label">风险中性概率 \\(p\\)</span><span class="kpi-num" style="color:${noArbOk ? "var(--ink)" : "var(--bad)"}">${res.p.toFixed(3)}</span></div>
          <div class="kpi-card"><span class="kpi-label">提前行权溢价</span><span class="kpi-num" style="color:${earlyPrem > 0.001 ? "var(--good)" : "var(--ink-subtle)"}">${earlyPrem.toFixed(3)}</span></div>
        `;

        let note = "";
        if (!noArbOk) {
          note = `<span style="color:var(--bad);font-weight:700;">提示：当前 \\(p=${res.p.toFixed(3)}\\) 超出 \\([0,1]\\) 无套利范围</span>（通常因利率过高且波动率过低所致），建议提高波动率或增加步数。`;
        } else if (isAmer && res.earlyCount > 0) {
          note = `图中 <strong>${res.earlyCount} 个高亮节点</strong>的内在价值高于继续持有价值，美式期权应立即<strong>提前行权</strong>，带来 \\(${earlyPrem.toFixed(3)}\\) 的提前行权溢价。`;
        } else if (isAmer && isCall) {
          note = `无股息美式看涨期权满足提前行权无利可图，因此图中不会出现任何高亮节点，期权价值与欧式完全一致。`;
        } else {
          note = `当前未触发提前行权（或为欧式合约），每一节点的估值均由下一步期望现金流按无风险利率折现得到：\\(f = e^{-r\\Delta t}[pf_u + (1-p)f_d]\\)。`;
        }

        el.querySelector("#sim13-ins").innerHTML = `<strong>CRR 定价解析：</strong>使用 \\(u = e^{\\sigma\\sqrt{\\Delta t}}\\)、\\(d = 1/u\\) 构建重组二叉树。${note}`;
        applyMath(el);
      }

      el.querySelectorAll("#sim13-opts button[data-type]").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#sim13-opts button[data-type]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          optType = btn.dataset.type;
          update();
        });
      });
      el.querySelectorAll("#sim13-opts button[data-ex]").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#sim13-opts button[data-ex]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          exercise = btn.dataset.ex;
          update();
        });
      });
      el.querySelectorAll("#sim13-opts button[data-n]").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.querySelectorAll("#sim13-opts button[data-n]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          steps = parseInt(btn.dataset.n, 10);
          update();
        });
      });

      el.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", update));
      update();
    },
  };
})();
