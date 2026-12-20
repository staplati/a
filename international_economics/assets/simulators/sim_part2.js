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

  // Ch. 9: Tariff & Quota Welfare Calculator (Small vs Large Country)
  window.INTL_SIMULATORS[9] = {
    title: "关税与进口配额局部均衡福利拆解器",
    subtitle: "比较「小国」与「大国」课征从量关税时的消费者剩余、生产者剩余、关税收入与贸易条件效应",
    render(el) {
      let tariff = 15, passThrough = 1.0, elMode = "tariff";
      el.innerHTML = `
        <div class="sim-presets">
          <button class="preset-btn active" data-m="tariff">进口关税（政府征收）</button>
          <button class="preset-btn" data-m="quota">进口配额（配额租归外国或民间）</button>
        </div>
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim9-svg" viewBox="0 0 560 320"></svg></div>
            <div class="sim-kpis" id="sim9-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s9-t", "从量关税 t (美元/单位)", 0, 35, 1, tariff, " 美元")}
            ${sliderHtml("s9-pt", "大国转嫁比例 (1.0=小国完全转嫁, 0.6=大国压低外国出口价)", 0.5, 1.0, 0.05, passThrough, "")}
            <div class="sim-insight" id="sim9-ins"></div>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-m]").forEach((b) => {
        b.addEventListener("click", () => {
          elMode = b.getAttribute("data-m");
          el.querySelectorAll("[data-m]").forEach((x) => x.classList.toggle("active", x === b));
          update();
        });
      });

      function update() {
        tariff = parseFloat(el.querySelector("#s9-t").value);
        passThrough = parseFloat(el.querySelector("#s9-pt").value);
        el.querySelector("#s9-t-val").textContent = tariff.toFixed(0) + " 美元";
        el.querySelector("#s9-pt-val").textContent = passThrough.toFixed(2);

        // Linear supply S(P) = P - 10, demand D(P) = 130 - P; PW = 40
        // Autarky P = 70, Q = 60. Free trade: PW=40 -> S=30, D=90, M=60.
        const pw0 = 40;
        const pt = Math.min(68, pw0 + tariff * passThrough);
        const pStar = pt - tariff; // foreign export price
        const s0 = pw0 - 10, d0 = 130 - pw0;
        const st = pt - 10, dt = 130 - pt;
        const m0 = d0 - s0;
        const mt = Math.max(0, dt - st);

        const dCS = -0.5 * (d0 + dt) * (pt - pw0);
        const dPS = 0.5 * (s0 + st) * (pt - pw0);
        const govRev = elMode === "tariff" ? mt * tariff : 0;
        const quotaRent = elMode === "quota" ? mt * tariff : 0;
        const dProd = 0.5 * (st - s0) * (pt - pw0);
        const dCons = 0.5 * (d0 - dt) * (pt - pw0);
        const totGain = elMode === "tariff" ? mt * (pw0 - pStar) : 0;
        const netWelfare = dCS + dPS + govRev;

        const W = 560, H = 320, pad = { l: 48, r: 22, t: 22, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const sx = (q) => pad.l + (q / 120) * pw;
        const sy = (p) => pad.t + ph - ((p - 10) / 110) * ph;

        const xS0 = sx(s0), xSt = sx(st), xDt = sx(dt), xD0 = sx(d0);
        const yW0 = sy(pw0), yPt = sy(pt), yPs = sy(pStar);

        el.querySelector("#sim9-svg").innerHTML = `
          ${svgGrid(W, H, pad, 6, 5)}
          <!-- Producer surplus gain (a) -->
          <polygon points="${sx(0)},${yPt} ${xSt},${yPt} ${xS0},${yW0} ${sx(0)},${yW0}" fill="var(--good)" fill-opacity="0.22" />
          <!-- Deadweight loss triangles (b + d) -->
          <polygon points="${xS0},${yW0} ${xSt},${yW0} ${xSt},${yPt}" fill="var(--bad)" fill-opacity="0.32" />
          <polygon points="${xDt},${yPt} ${xDt},${yW0} ${xD0},${yW0}" fill="var(--bad)" fill-opacity="0.32" />
          <!-- Tariff revenue / Quota rent (c + e) -->
          <rect x="${xSt}" y="${yPt}" width="${Math.max(0, xDt - xSt)}" height="${Math.max(0, yPs - yPt)}"
            fill="${elMode === "tariff" ? "var(--p2)" : "var(--warn)"}" fill-opacity="0.26" />
          <!-- Demand & Supply -->
          <line x1="${sx(0)}" y1="${sy(10)}" x2="${sx(110)}" y2="${sy(120)}" stroke="var(--p1)" stroke-width="2.5" />
          <line x1="${sx(10)}" y1="${sy(120)}" x2="${sx(115)}" y2="${sy(15)}" stroke="var(--p3)" stroke-width="2.5" />
          <text x="${sx(106)}" y="${sy(116)}" font-size="11.5" font-weight="700" fill="var(--p1)">S (本国供给)</text>
          <text x="${sx(98)}" y="${sy(36)}" font-size="11.5" font-weight="700" fill="var(--p3)">D (本国需求)</text>
          <!-- Price lines -->
          <line x1="${pad.l}" y1="${yW0}" x2="${W - pad.r}" y2="${yW0}" stroke="var(--ink-subtle)" stroke-width="1.5" stroke-dasharray="5 3" />
          <text x="${pad.l + 4}" y="${yW0 - 4}" font-size="10.5" fill="var(--ink-muted)">PW = ${pw0}</text>
          <line x1="${pad.l}" y1="${yPt}" x2="${W - pad.r}" y2="${yPt}" stroke="var(--bad)" stroke-width="2" />
          <text x="${pad.l + 4}" y="${yPt - 5}" font-size="10.5" font-weight="700" fill="var(--bad)">PT = ${pt.toFixed(1)}</text>
          ${passThrough < 0.99 ? `
            <line x1="${pad.l}" y1="${yPs}" x2="${xDt}" y2="${yPs}" stroke="var(--good)" stroke-width="1.8" stroke-dasharray="4 3" />
            <text x="${pad.l + 4}" y="${yPs + 12}" font-size="10.5" font-weight="700" fill="var(--good)">P* = ${pStar.toFixed(1)}</text>
          ` : ""}
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">数量 Q（进口量 M = ${mt.toFixed(0)}）</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">价格 P</text>
        `;

        el.querySelector("#sim9-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">消费者剩余变动 \\(\\Delta CS\\)</span><span class="kpi-num" style="color:var(--bad)">${dCS.toFixed(0)}</span></div>
          <div class="kpi-card"><span class="kpi-label">生产者剩余变动 \\(\\Delta PS\\)</span><span class="kpi-num" style="color:var(--good)">+${dPS.toFixed(0)}</span></div>
          <div class="kpi-card"><span class="kpi-label">${elMode === "tariff" ? "政府关税收入" : "配额租 (外流)"}</span><span class="kpi-num">${(elMode === "tariff" ? govRev : quotaRent).toFixed(0)}</span></div>
          <div class="kpi-card"><span class="kpi-label">本国净福利变动</span><span class="kpi-num" style="color:${netWelfare >= 0 ? "var(--good)" : "var(--bad)"}">${netWelfare >= 0 ? "+" : ""}${netWelfare.toFixed(0)}</span></div>
        `;
        el.querySelector("#sim9-ins").innerHTML =
          `<strong>模型解读：</strong>课征关税 \\(t = ${tariff}\\) 使国内价格升至 \\(P_T = ${pt.toFixed(1)}\\)，进口量由 ${m0.toFixed(0)} 缩减为 ${mt.toFixed(0)}。` +
          `生产扭曲与消费扭曲无谓损失合计 \\(-(b+d) = -${(dProd + dCons).toFixed(0)}\\)；` +
          (elMode === "tariff"
            ? `大国压低出口国价格带来贸易条件利得 \\(e = ${totGain.toFixed(0)}\\)，与无谓损失相抵后，净福利变动为 <strong>${netWelfare.toFixed(0)}</strong>。`
            : `在进口配额且许可证归外国出口商（如 VER）时，政府无关税收入，面积 \\(c+e = ${quotaRent.toFixed(0)}\\) 变成流向外国的配额租，本国净福利损失扩大为 <strong>${netWelfare.toFixed(0)}</strong>。`);
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 10: Trade War Prisoners' Dilemma & Optimal Tariff
  window.INTL_SIMULATORS[10] = {
    title: "贸易政策政治经济学：最优关税与贸易战囚徒困境",
    subtitle: "调整大国市场影响力与报复机率，观察单边最优关税何时演变为双输的贸易战",
    render(el) {
      let mktPower = 20, retal = 1;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim10-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim10-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s10-mp", "大国压低世界价格能力 (贸易条件系数)", 0, 40, 2, mktPower, "")}
            ${sliderHtml("s10-rt", "外国是否采取关税报复 (0=不报复, 1=对等报复)", 0, 1, 1, retal, "")}
            <div class="sim-insight" id="sim10-ins"></div>
          </div>
        </div>
      `;
      function update() {
        mktPower = parseFloat(el.querySelector("#s10-mp").value);
        retal = parseInt(el.querySelector("#s10-rt").value, 10);
        el.querySelector("#s10-mp-val").textContent = mktPower.toFixed(0);
        el.querySelector("#s10-rt-val").textContent = retal ? "对等报复 (贸易战)" : "单边忍让";

        // Welfare as function of tariff rate tau in [0..50]%
        // W(tau) = mktPower * tau * 0.6 - 0.025 * tau^2 * 15
        const W = 560, H = 300, pad = { l: 50, r: 22, t: 24, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const pts = [];
        let maxW = 10, minW = -25;
        const vals = [];
        const optT = Math.min(50, Math.max(0, (mktPower * 0.6) / 0.75));
        for (let t = 0; t <= 50; t += 2) {
          const w = mktPower * 0.6 * t - 0.375 * t * t - (retal ? 0.45 * mktPower * t * 0.8 + 0.1 * t * t : 0);
          vals.push({ t, w });
          if (w > maxW) maxW = w;
          if (w < minW) minW = w;
        }
        maxW = Math.max(maxW + 10, 40);
        minW = Math.min(minW - 10, -40);
        const sx = (t) => pad.l + (t / 50) * pw;
        const sy = (w) => pad.t + ph - ((w - minW) / (maxW - minW)) * ph;
        vals.forEach((v) => pts.push(`${sx(v.t).toFixed(1)},${sy(v.w).toFixed(1)}`));

        const yZero = sy(0);
        const wAtOpt = mktPower * 0.6 * optT - 0.375 * optT * optT - (retal ? 0.45 * mktPower * optT * 0.8 + 0.1 * optT * optT : 0);

        el.querySelector("#sim10-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 4)}
          <line x1="${pad.l}" y1="${yZero}" x2="${W - pad.r}" y2="${yZero}" stroke="var(--ink-subtle)" stroke-width="1.3" stroke-dasharray="4 3" />
          <text x="${pad.l + 6}" y="${yZero - 5}" font-size="10.5" fill="var(--ink-muted)">自由贸易基准线 (0)</text>
          <polyline fill="none" stroke="var(--p2)" stroke-width="3" points="${pts.join(" ")}" />
          <circle cx="${sx(optT)}" cy="${sy(wAtOpt)}" r="6" fill="${wAtOpt >= 0 ? "var(--good)" : "var(--bad)"}" />
          <text x="${sx(optT) + 8}" y="${sy(wAtOpt) - 8}" font-size="11" font-weight="700" fill="var(--ink)">单边诱因关税 t* = ${optT.toFixed(1)}%</text>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">关税税率 t (%)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">国家福利变动 W</text>
        `;

        el.querySelector("#sim10-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">单边最优关税 \\(t^*\\)</span><span class="kpi-num">${optT.toFixed(1)}%</span></div>
          <div class="kpi-card"><span class="kpi-label">该点净福利结果</span><span class="kpi-num" style="color:${wAtOpt >= 0 ? "var(--good)" : "var(--bad)"}">${wAtOpt >= 0 ? "+" : ""}${wAtOpt.toFixed(1)}</span></div>
          <div class="kpi-card"><span class="kpi-label">赛局均衡性质</span><span class="kpi-num">${retal ? "囚徒困境双输" : mktPower > 0 ? "单边掠夺" : "自由贸易最优"}</span></div>
        `;
        el.querySelector("#sim10-ins").innerHTML =
          mktPower === 0
            ? `<strong>模型解读：</strong>当市场影响力为 0（小国假设），任何正关税 \\(t > 0\\) 都不会改善贸易条件，单边最优关税就是 \\(t^* = 0\\%\\)（自由贸易）。`
            : retal === 0
            ? `<strong>模型解读：</strong>若他国不报复，大国利用贸易条件优势可设定 \\(t^* = ${optT.toFixed(1)}\\%\\) 获取正福利 \\(+${wAtOpt.toFixed(1)}\\)，但这是以邻为壑。`
            : `<strong>模型解读：</strong>双方同时追逐单边最优关税 \\(t^* = ${optT.toFixed(1)}\\%\\) 并互相报复，贸易条件利得互相抵销却双双承担无谓损失，福利跌为 <strong>${wAtOpt.toFixed(1)}</strong>，凸显 WTO 多边减税承诺的必要性。`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 11: Infant Industry Learning Curve
  window.INTL_SIMULATORS[11] = {
    title: "开发中国家幼稚产业保护与动态学习曲线模拟器",
    subtitle: "检验暂时性关税能否协助新兴产业累积经验并跨过国际竞争门槛（Bastable 检验）",
    render(el) {
      let learnRate = 0.08, worldCost = 52, protYears = 8;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim11-svg" viewBox="0 0 560 300"></svg></div>
            <div class="sim-kpis" id="sim11-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s11-lr", "学习曲线降本速率", 0.02, 0.14, 0.01, learnRate, "")}
            ${sliderHtml("s11-wc", "已开发国家单位成本 (世界价格)", 40, 75, 2, worldCost, " 美元")}
            ${sliderHtml("s11-py", "关税保护年限", 2, 15, 1, protYears, " 年")}
            <div class="sim-insight" id="sim11-ins"></div>
          </div>
        </div>
      `;
      function update() {
        learnRate = parseFloat(el.querySelector("#s11-lr").value);
        worldCost = parseFloat(el.querySelector("#s11-wc").value);
        protYears = parseInt(el.querySelector("#s11-py").value, 10);
        el.querySelector("#s11-lr-val").textContent = (learnRate * 100).toFixed(0) + "%";
        el.querySelector("#s11-wc-val").textContent = worldCost.toFixed(0) + " 美元";
        el.querySelector("#s11-py-val").textContent = protYears + " 年";

        const W = 560, H = 300, pad = { l: 48, r: 22, t: 24, b: 38 };
        const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
        const T = 20;
        const c0 = 95, cFloor = 30;
        const pts = [];
        let crossYear = null;
        let earlyLoss = 0, lateGain = 0;
        for (let t = 0; t <= T; t++) {
          const c = cFloor + (c0 - cFloor) * Math.exp(-learnRate * t);
          if (crossYear === null && c <= worldCost) crossYear = t;
          if (t <= protYears && c > worldCost) earlyLoss += c - worldCost;
          if (t > protYears && c < worldCost) lateGain += worldCost - c;
          pts.push({ t, c });
        }

        const sx = (t) => pad.l + (t / T) * pw;
        const sy = (c) => pad.t + ph - ((c - 20) / 85) * ph;
        const pathPts = pts.map((p) => `${sx(p.t).toFixed(1)},${sy(p.c).toFixed(1)}`).join(" ");
        const bastablePass = crossYear !== null && lateGain > earlyLoss;

        el.querySelector("#sim11-svg").innerHTML = `
          ${svgGrid(W, H, pad, 5, 4)}
          <rect x="${pad.l}" y="${pad.t}" width="${sx(protYears) - pad.l}" height="${ph}" fill="var(--warn)" fill-opacity="0.12" />
          <text x="${pad.l + 6}" y="${pad.t + 16}" font-size="10.5" font-weight="700" fill="var(--warn)">关税保护期 (0-${protYears}年)</text>
          <line x1="${pad.l}" y1="${sy(worldCost)}" x2="${W - pad.r}" y2="${sy(worldCost)}" stroke="var(--p1)" stroke-width="2.2" stroke-dasharray="6 4" />
          <text x="${W - pad.r - 120}" y="${sy(worldCost) - 6}" font-size="11" font-weight="700" fill="var(--p1)">世界既有成本 = ${worldCost}</text>
          <polyline fill="none" stroke="var(--p2)" stroke-width="3" points="${pathPts}" />
          <text x="${sx(10)}" y="${sy(pts[10].c) - 10}" font-size="11" font-weight="700" fill="var(--p2)">本国学习后成本曲线</text>
          <text x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">时间 (年)</text>
          <text x="14" y="${pad.t + ph / 2}" transform="rotate(-90 14 ${pad.t + ph / 2})" text-anchor="middle" font-size="11" fill="var(--ink-muted)">单位生产成本 (美元)</text>
        `;

        el.querySelector("#sim11-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">追平世界成本年数</span><span class="kpi-num">${crossYear !== null ? crossYear + " 年" : "未追平"}</span></div>
          <div class="kpi-card"><span class="kpi-label">前期保护成本累积</span><span class="kpi-num" style="color:var(--bad)">${earlyLoss.toFixed(0)}</span></div>
          <div class="kpi-card"><span class="kpi-label">后期比较优势净收益</span><span class="kpi-num" style="color:var(--good)">${lateGain.toFixed(0)}</span></div>
          <div class="kpi-card"><span class="kpi-label">Bastable 检验</span><span class="kpi-num" style="color:${bastablePass ? "var(--good)" : "var(--bad)"}">${bastablePass ? "通过" : "未通过"}</span></div>
        `;
        el.querySelector("#sim11-ins").innerHTML =
          `<strong>模型解读：</strong>即使未来成本最终低于外国（Mill 检验），幼稚产业保护仍须通过 Bastable 检验：后期收益 \\(${lateGain.toFixed(0)}\\) 必须大于前期消费者负担的保护代价 \\(${earlyLoss.toFixed(0)}\\)。此外，若缺乏资本市场失灵或外溢效应，单纯贸易保护往往不如直接补贴研发或生产有效率。`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };

  // Ch. 12: Strategic Trade Policy (Brander-Spencer Duopoly Subsidy Game)
  window.INTL_SIMULATORS[12] = {
    title: "战略性贸易政策：双寡头补贴赛局（波音 vs. 空中客车）",
    subtitle: "调整欧洲政府研发补贴金额，观察两大巨头的纳许均衡如何由单一寡头翻转",
    render(el) {
      let subsidy = 25;
      el.innerHTML = `
        <div class="sim-layout">
          <div>
            <div class="sim-svg-box"><svg id="sim12-svg" viewBox="0 0 560 290"></svg></div>
            <div class="sim-kpis" id="sim12-kpis"></div>
          </div>
          <div class="sim-controls">
            ${sliderHtml("s12-sub", "欧洲对空中客车补贴金额 (亿美元)", 0, 40, 5, subsidy, " 亿美元")}
            <div class="sim-insight" id="sim12-ins"></div>
          </div>
        </div>
      `;
      function update() {
        subsidy = parseFloat(el.querySelector("#s12-sub").value);
        el.querySelector("#s12-sub-val").textContent = subsidy.toFixed(0) + " 亿美元";

        // Base payoffs without subsidy (Boeing, Airbus):
        // Both Produce: (-5, -5)
        // Boeing P, Airbus NP: (100, 0)
        // Boeing NP, Airbus P: (0, 100)
        // Neither: (0, 0)
        const bPP = -5, aPP = -5 + subsidy;
        const bPN = 100, aPN = 0;
        const bNP = 0, aNP = 100 + subsidy;
        const bNN = 0, aNN = 0;

        // Find pure strategy Nash equilibria
        const ne = [];
        // (P, P): Boeing >= NP (bPP >= bNP), Airbus >= PN (aPP >= aPN)
        if (bPP >= bNP && aPP >= aPN) ne.push("PP");
        // (P, N): Boeing >= NN (bPN >= bNN), Airbus >= PP (aPN >= aPP)
        if (bPN >= bNN && aPN >= aPP) ne.push("PN");
        // (N, P): Boeing >= PP (bNP >= bPP), Airbus >= NN (aNP >= aNN)
        if (bNP >= bPP && aNP >= aNN) ne.push("NP");

        function cellBox(x, y, w, h, title, bVal, aVal, isNE) {
          return `
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"
              fill="${isNE ? "var(--good-soft)" : "var(--surface)"}"
              stroke="${isNE ? "var(--good)" : "var(--border-strong)"}" stroke-width="${isNE ? 2.5 : 1.3}" />
            <text x="${x + 12}" y="${y + 24}" font-size="11" font-weight="700" fill="var(--ink-muted)">${title} ${isNE ? "[纳许均衡]" : ""}</text>
            <text x="${x + 12}" y="${y + 52}" font-size="13.5" font-weight="800" fill="var(--p1)">波音: ${bVal}</text>
            <text x="${x + 12}" y="${y + 74}" font-size="13.5" font-weight="800" fill="var(--p2)">空客: ${aVal}</text>
          `;
        }

        el.querySelector("#sim12-svg").innerHTML = `
          <text x="340" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="var(--p2)">空中客车 (Airbus) 决策</text>
          <text x="245" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">生产 (Produce)</text>
          <text x="435" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">不生产 (Not)</text>
          <text x="36" y="130" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--p1)">波音</text>
          <text x="36" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">生产</text>
          <text x="36" y="232" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--p1)">波音</text>
          <text x="36" y="250" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">不生产</text>
          ${cellBox(160, 68, 170, 92, "双双进入", bPP, aPP, ne.includes("PP"))}
          ${cellBox(350, 68, 170, 92, "波音垄断", bPN, aPN, ne.includes("PN"))}
          ${cellBox(160, 178, 170, 92, "空客垄断", bNP, aNP, ne.includes("NP"))}
          ${cellBox(350, 178, 170, 92, "双双退出", bNN, aNN, false)}
        `;

        const euNet = ne.includes("NP") && !ne.includes("PN") ? 100 : ne.includes("PN") && !ne.includes("NP") ? 0 : "多重均衡";
        el.querySelector("#sim12-kpis").innerHTML = `
          <div class="kpi-card"><span class="kpi-label">均衡数量与结果</span><span class="kpi-num">${ne.join(" / ")}</span></div>
          <div class="kpi-card"><span class="kpi-label">空客进入优势策略</span><span class="kpi-num">${aPP > 0 ? "成立 (必生产)" : "不成立"}</span></div>
          <div class="kpi-card"><span class="kpi-label">欧洲净福利贡献</span><span class="kpi-num">${euNet}</span></div>
        `;
        el.querySelector("#sim12-ins").innerHTML =
          subsidy > 5
            ? `<strong>模型解读：</strong>当欧洲补贴 \\(${subsidy}\\) 亿美元（大于 5），空客即使在波音生产时仍有正利润 \\(${aPP}\\)，因此「生产」成为空客的优势策略。波音预见必亏而退出，均衡唯一锁定在「空客垄断」—欧洲成功通过补贴掠夺了 \\(100\\) 亿美元的垄断租，扣除补贴转移后净赚 \\(100\\) 亿美元！`
            : `<strong>模型解读：</strong>补贴 \\(${subsidy}\\) 不足以弥补双头竞争的亏损，若波音先发制人则形成「波音垄断」或存在先动优势多重均衡。现实中各国相互补贴与信息不对称常使战略性贸易政策反而损害福利。`;
        applyMath(el);
      }
      el.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
      update();
    },
  };
})();
