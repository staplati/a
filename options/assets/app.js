(function () {
  "use strict";

  const STORAGE_KEY = "opt_fut_zh_hans_state_v1";

  const PARTS = [
    { id: 1, name: "第一篇：衍生品基础、期货与互换", sub: "Ch. 1–7", cls: "p1" },
    { id: 2, name: "第二篇：证券化、XVA 与期权基础", sub: "Ch. 8–13", cls: "p2" },
    { id: 3, name: "第三篇：随机微积分、BSM 与希腊字母", sub: "Ch. 14–19", cls: "p3" },
    { id: 4, name: "第四篇：波动率、数值方法与信用风险", sub: "Ch. 20–25", cls: "p4" },
    { id: 5, name: "第五篇：奇异期权、鞅测度与利率衍生品", sub: "Ch. 26–31", cls: "p5" },
    { id: 6, name: "第六篇：无套利利率模型、商品与案例", sub: "Ch. 32–37", cls: "p6" },
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          activeView: parsed.activeView || "overview",
        };
      }
    } catch (_) {}
    return {
      activeView: "overview",
    };
  }

  let state = loadState();
  let sidebarOpen = false; // Always collapsed by default on every load
  let activeModal = null; // null | 'formulas' | 'glossary' | 'figure'
  let activeFigure = null; // { id, figNum, titleZh, captionZh }
  let glossaryPartFilter = 0;

  window.renderOptMath = function (el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false },
        ],
        throwOnError: false,
      });
    } catch (_) {}
  };

  function renderDisplayFormula(eq) {
    const tex = eq && eq.latex ? eq.latex : "";
    if (tex && window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(tex, { displayMode: true, throwOnError: false });
      } catch (_) {}
    }
    return tex ? `\\[${escHtml(tex)}\\]` : "";
  }

  function getFigureSrc(figId) {
    return (window.OPT_FIGURES || {})[figId] || "";
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatParagraphs(text) {
    const raw = String(text || "");
    const tokens = [];
    const stash = (val) => {
      const idx = tokens.length;
      tokens.push(val);
      return `@@OPT_MATH_${idx}@@`;
    };
    const protectedStr = raw
      .replace(/\\\[[\s\S]*?\\\]/g, stash)
      .replace(/\\\([\s\S]*?\\\)/g, stash);

    const blocks = protectedStr.split(/\n{2,}/);
    const out = [];
    for (const rawBlk of blocks) {
      const blk = rawBlk.trim();
      if (!blk) continue;
      const lines = blk.split(/\n/).map((l) => l.trim());
      if (
        lines.length >= 2 &&
        /^\|.+\|$/.test(lines[0]) &&
        /^\|[\s:|-]+\|$/.test(lines[1])
      ) {
        const parseRow = (row) =>
          row
            .slice(1, -1)
            .split("|")
            .map((c) => renderInlineFormatting(c.trim()));
        const hdrs = parseRow(lines[0]).map((c) => `<th>${c}</th>`).join("");
        const rows = lines
          .slice(2)
          .filter((r) => /^\|.+\|$/.test(r))
          .map((r) => `<tr>${parseRow(r).map((c) => `<td>${c}</td>`).join("")}</tr>`)
          .join("");
        out.push(
          `<div class="ai-table-wrap"><table class="ai-table"><thead><tr>${hdrs}</tr></thead><tbody>${rows}</tbody></table></div>`
        );
      } else {
        out.push(`<p>${renderInlineFormatting(blk).replace(/\n/g, "<br>")}</p>`);
      }
    }

    return out
      .join("")
      .replace(/@@OPT_MATH_(\d+)@@/g, (_, idx) => escHtml(tokens[Number(idx)] || ""));
  }

  function renderInlineFormatting(str) {
    let s = escHtml(str);
    s = s.replace(/`([^`\n]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
    return s;
  }

  function getChapters() {
    return (window.OPT_CHAPTERS || []).slice().sort((a, b) => a.id - b.id);
  }

  function getChapter(id) {
    return getChapters().find((c) => c.id === Number(id));
  }

  function getExercises(chId) {
    return (window.OPT_EXERCISES || {})[Number(chId)] || [];
  }

  function getTotalExercisesCount() {
    const exMap = window.OPT_EXERCISES || {};
    let total = 0;
    Object.keys(exMap).forEach((k) => {
      if (Array.isArray(exMap[k])) total += exMap[k].length;
    });
    return total;
  }

  function getTotalFiguresCounts() {
    const fMap = window.OPT_FIGURES || {};
    let textFigs = 0;
    let solFigs = 0;
    Object.keys(fMap).forEach((k) => {
      if (k.startsWith("fig_s_")) solFigs++;
      else if (k.startsWith("fig_")) textFigs++;
    });
    return { textFigs, solFigs };
  }

  function applyBodyAndLang() {
    document.documentElement.lang = "zh-Hans";
    document.title = "期权、期货及其他衍生产品";

    document.body.classList.remove("part-1", "part-2", "part-3", "part-4", "part-5", "part-6");
    if (state.activeView !== "overview") {
      const ch = getChapter(state.activeView);
      if (ch) document.body.classList.add("part-" + ch.part);
    } else {
      document.body.classList.add("part-1");
    }
  }

  function setActiveView(view) {
    state.activeView = view;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderTopbar() {
    const isOv = state.activeView === "overview";
    return `
      <header class="topbar">
        <div class="topbar-left">
          <button class="icon-btn" id="btn-toggle-sidebar" title="展开或收起章节目录">☰ 目录</button>
          <button class="brand-btn" id="btn-brand">
            <span class="brand-mark">OF</span>
            <span>
              <span class="brand-title">期权、期货及其他衍生产品</span>
              <span class="brand-sub">John C. Hull · 全 37 章互动精解</span>
            </span>
          </button>
        </div>
        <div class="topbar-actions">
          <button class="pill-btn ${isOv ? "active" : ""}" id="btn-overview">🗺️ 全局地图</button>
          <button class="pill-btn" id="btn-formulas">📐 公式总表</button>
          <button class="pill-btn" id="btn-glossary">📖 词汇表</button>
          <button class="pill-btn ai-topbar-btn" id="aiDrawerBtn" type="button">AI 助手</button>
        </div>
      </header>
    `;
  }

  function renderSidebar() {
    const chapters = getChapters();

    const groupsHtml = PARTS.map((p) => {
      const chs = chapters.filter((c) => c.part === p.id);
      const items = chs
        .map((c) => {
          const isActive = Number(state.activeView) === c.id;
          return `
            <button class="nav-item ${isActive ? "active" : ""}" data-ch="${c.id}">
              <span class="nav-num">${c.id}</span>
              <span class="nav-meta">
                <span class="nav-zh">${escHtml(c.titleZh)}</span>
                <span class="nav-en">${escHtml(c.titleEn)}</span>
              </span>
            </button>
          `;
        })
        .join("");
      return `
        <div class="part-group">
          <div class="part-label"><span class="part-dot ${p.cls}"></span>${escHtml(p.name)}</div>
          ${items}
        </div>
      `;
    }).join("");

    return `
      <aside class="sidebar ${sidebarOpen ? "" : "collapsed"}" id="sidebar">
        ${groupsHtml}
      </aside>
    `;
  }

  function renderOverview() {
    const { textFigs, solFigs } = getTotalFiguresCounts();
    const totalEx = getTotalExercisesCount();
    const chCount = getChapters().length || 37;
    const simCount = Object.keys(window.OPT_SIMULATORS || {}).length || 37;
    const eqCount = getChapters().reduce((acc, c) => acc + ((c.equations || []).length), 0);

    return `
      <div class="overview-wrap">
        <div class="overview-hero">
          <div class="hero-kicker">John C. Hull · Options, Futures, and Other Derivatives (11th Edition)</div>
          <h1>期权、期货及其他衍生产品——全局地图与学习路线</h1>
          <p class="hero-desc"><strong>学科定位与核心逻辑：</strong>被誉为金融工程“圣经”的《期权、期货及其他衍生产品》系统搭建了现代衍生品定价、风险管理与定量金融的完整大厦。全书围绕<strong>无套利定价原则（No-Arbitrage Pricing）</strong>与<strong>风险中性估值（Risk-Neutral Valuation）</strong>两大支柱展开：前半部从远期、期货、利率与互换出发，建立持有成本与贴现现金流直觉；中段切入期权市场机制、二叉树、随机微积分（伊藤引理）与布莱克-斯科尔斯-默顿（BSM）微分方程，打通希腊字母动态对冲；后半部深入波动率微笑、数值方法、VaR/ES、信用衍生品、奇异期权、鞅测度变换以及利率期限结构模型，并以能源大宗商品、实物期权与历史重大亏损案例收束。</p>
          <p class="hero-desc"><strong>六大篇章脉络：</strong><strong>第一篇（Ch. 1–7）</strong>衍生品基础、期货与互换 → <strong>第二篇（Ch. 8–13）</strong>证券化、XVA 与期权基础 → <strong>第三篇（Ch. 14–19）</strong>随机微积分、BSM 模型与希腊字母 → <strong>第四篇（Ch. 20–25）</strong>波动率、数值方法、VaR 与信用风险 → <strong>第五篇（Ch. 26–31）</strong>奇异期权、鞅测度与利率衍生品 → <strong>第六篇（Ch. 32–37）</strong>无套利利率模型、商品衍生品、实物期权与重大亏损复盘。</p>
        </div>

        <section class="overview-section">
          <h2>四条系统学习路径（按目标与基础自由切入）</h2>
          <div class="roadmap-tracks">
            <div class="track-card" style="border-top-color:var(--p1)">
              <h3>路径一：零基础全景系统通关（推荐首轮）</h3>
              <p>循序渐进打通全部 37 章：先掌握远期、期货、对冲、零息利率曲线与互换（Ch. 1–7），再理解证券化与期权机制（Ch. 8–13），随后攻克随机微积分与 BSM 核心体系（Ch. 14–19），最后拓展至数值计算、风控、奇异期权与利率模型（Ch. 20–37）。每章按“因果链 → 互动模拟 → 展开小节精讲 → 核心公式 → 自我检测（全套课后题）”推进。</p>
              <button class="track-jump-btn" data-ch="1">从第 1 章开始 →</button>
            </div>
            <div class="track-card" style="border-top-color:var(--p3)">
              <h3>路径二：期权定价与希腊字母交易实战</h3>
              <p>聚焦衍生品交易台与期权量化核心：从期权上下界、平价公式与多腿策略（Ch. 10–12）出发，通过 CRR 二叉树（Ch. 13）过渡到伊藤引理与 BSM 模型（Ch. 14–15），掌握股指/外汇/期货期权变体（Ch. 17–18），重点钻研 \\(\\Delta, \\Gamma, \\nu, \\Theta, \\rho\\) 动态对冲（Ch. 19）、波动率微笑（Ch. 20）与奇异期权（Ch. 26）。</p>
              <button class="track-jump-btn" data-ch="10">直奔第 10 章期权专题 →</button>
            </div>
            <div class="track-card" style="border-top-color:var(--p4)">
              <h3>路径三：风险管理、FRM 考点与信用衍生品</h3>
              <p>面向银行风控、市场风险与信用风险从业者：串联中央对手方 CCP 保证金（Ch. 2）、基差与最小方差对冲（Ch. 3）、证券化与金融危机（Ch. 8）、XVA 估值调整（Ch. 9），深挖 VaR 与期望亏空 ES（Ch. 22）、EWMA/GARCH 波动率建模（Ch. 23）、默顿违约模型与 CDS/CDO（Ch. 24–25），并以历史亏损教训（Ch. 37）收尾。</p>
              <button class="track-jump-btn" data-ch="22">直奔第 22 章风控专题 →</button>
            </div>
            <div class="track-card" style="border-top-color:var(--p6)">
              <h3>路径四：利率期限结构建模与公式速通</h3>
              <p>适合金融工程进阶与考前总复习：打开顶部「📐 公式总表」集中浏览全书 ${eqCount} 条 KaTeX 核心公式，点击紫色星标按钮调用 <strong>AI 精讲公式推导与算例</strong>；重点贯通鞅与计价单位变换（Ch. 28）、Black 利率期权标准模型（Ch. 29）、凸性/双币种调整（Ch. 30）、Vasicek/CIR 均衡模型（Ch. 31）以及 Hull-White 与 LMM（Ch. 32–33）。</p>
              <button class="track-jump-btn" data-open-formulas="1">打开全书公式总表 →</button>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderFigureCard(fig, extraClass) {
    const src = getFigureSrc(fig.id);
    if (!src) return "";
    return `
      <figure class="pdf-figure-card ${extraClass || ""}" data-fig-id="${escHtml(fig.id)}" data-fig-num="${escHtml(fig.figNum)}" data-fig-title="${escHtml(fig.titleZh)}" data-fig-cap="${escHtml(fig.captionZh)}" tabindex="0" role="button" aria-label="放大查看图示">
        <div class="pdf-fig-head">
          <span class="pdf-fig-badge">📊 ${escHtml(fig.figNum)}</span>
          <span class="pdf-fig-zoom">🔍 点击放大</span>
        </div>
        <div class="pdf-fig-title">${escHtml(fig.titleZh)}</div>
        <div class="pdf-fig-img-wrap"><img src="${src}" alt="${escHtml(fig.figNum + " " + fig.titleZh)}" loading="lazy" /></div>
        ${fig.captionZh ? `<figcaption class="pdf-fig-cap">${escHtml(fig.captionZh)}</figcaption>` : ""}
      </figure>
    `;
  }

  function renderChapter(ch) {
    const chapters = getChapters();
    const idx = chapters.findIndex((c) => c.id === ch.id);
    const prevCh = idx > 0 ? chapters[idx - 1] : null;
    const nextCh = idx < chapters.length - 1 ? chapters[idx + 1] : null;

    const nodesHtml = (ch.mindMapNodes || [])
      .map((n) => `<span class="mind-node">${escHtml(n)}</span>`)
      .join("");

    const causalHtml = (ch.causalChain || [])
      .map((item, i, arr) => {
        const arrow = i < arr.length - 1 ? `<div class="causal-arrow">→</div>` : "";
        return `
          <div class="causal-step">
            <div class="causal-step-num">步骤 ${i + 1}</div>
            <div class="causal-step-title">${escHtml(item.step)}</div>
            <div class="causal-step-detail">${escHtml(item.detail)}</div>
          </div>
          ${arrow}
        `;
      })
      .join("");

    const sectionsHtml = (ch.sections || [])
      .map((sec, i) => {
        const pts = (sec.keyPoints || []).map((pt) => `<li>${escHtml(pt)}</li>`).join("");
        const analogy = sec.analogy
          ? `<div class="analogy-box"><strong>💡 通俗比喻：</strong>${escHtml(sec.analogy)}</div>`
          : "";
        const figs = (sec.figures || [])
          .map((fig) => renderFigureCard(fig))
          .join("");
        return `
          <article class="section-card" data-sec-idx="${i}">
            <div class="section-hdr">
              <span class="sec-num">${escHtml(sec.num)}</span>
              <div class="sec-title-block">
                <h3 class="sec-zh">${escHtml(sec.titleZh)}</h3>
                <div class="sec-en">${escHtml(sec.titleEn)}</div>
              </div>
            </div>
            <div class="sec-body">
              ${formatParagraphs(sec.summary)}
              ${pts ? `<ul class="sec-points">${pts}</ul>` : ""}
              ${analogy}
              ${figs ? `<div class="sec-figures-grid">${figs}</div>` : ""}
            </div>
          </article>
        `;
      })
      .join("");

    const allChFigs = [];
    const seenFigIds = new Set();
    (ch.sections || []).forEach((sec) => {
      (sec.figures || []).forEach((fig) => {
        if (getFigureSrc(fig.id) && !seenFigIds.has(fig.id)) {
          seenFigIds.add(fig.id);
          allChFigs.push({ ...fig, secNum: sec.num });
        }
      });
    });

    const figGalleryHtml = allChFigs.length
      ? `<section class="section-block">
          <h2 class="block-heading">🖼️ 本章原书图示精选 <span class="sub-hint">截取自原书 PDF，点击可放大对照（共 ${allChFigs.length} 幅）</span></h2>
          <div class="fig-gallery-grid">
            ${allChFigs
              .map(
                (fig) => `
              <div class="fig-thumb-card" data-fig-id="${escHtml(fig.id)}" data-fig-num="${escHtml(fig.figNum)}" data-fig-title="${escHtml(fig.titleZh)}" data-fig-cap="${escHtml(fig.captionZh)}" tabindex="0" role="button">
                <div class="fig-thumb-meta">
                  <span class="pdf-fig-badge">${escHtml(fig.figNum)}</span>
                  <span class="fig-sec-ref">§${escHtml(fig.secNum)}</span>
                </div>
                <div class="fig-thumb-img-wrap"><img src="${getFigureSrc(fig.id)}" alt="${escHtml(fig.titleZh)}" loading="lazy" /></div>
                <div class="fig-thumb-title">${escHtml(fig.titleZh)}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </section>`
      : "";

    const eqHtml = (ch.equations || [])
      .map((eq, ei) => {
        const vars = (eq.variables || [])
          .map((v) => `<div class="eq-var"><span class="eq-var-sym">${escHtml(v.sym)}</span><span>${escHtml(v.desc)}</span></div>`)
          .join("");
        return `
          <div class="eq-card" data-ch-id="${ch.id}" data-eq-idx="${ei}">
            <div class="eq-name">${escHtml(eq.name)}</div>
            <div class="eq-formula">${renderDisplayFormula(eq)}</div>
            <div class="eq-meaning">${escHtml(eq.meaning)}</div>
            ${vars ? `<div class="eq-vars">${vars}</div>` : ""}
          </div>
        `;
      })
      .join("");

    const mythsHtml = (ch.misconceptions || [])
      .map(
        (m) => `
          <div class="myth-card">
            <div class="myth-line">❌ ${escHtml(m.myth)}</div>
            <div class="reality-line">✅ ${escHtml(m.reality)}</div>
          </div>
        `
      )
      .join("");

    const termsHtml = (ch.terms || [])
      .map(
        (t, i) => `
          <div class="term-card" data-term-idx="${i}" tabindex="0" role="button" aria-label="翻转词汇卡">
            <div class="term-front">
              <div class="term-zh">${escHtml(t.zh)}</div>
              <div class="term-en">${escHtml(t.en)}</div>
            </div>
            <div class="term-def" style="display:none">${escHtml(t.def)}</div>
            <div class="term-hint">点击查看定义 ↻</div>
          </div>
        `
      )
      .join("");

    const exList = getExercises(ch.id);
    const quizCardsHtml = exList.length
      ? exList
          .map((ex, qIdx) => {
            const uid = `${ch.id}-${qIdx}`;
            const solFigsHtml = (ex.figures || [])
              .filter((f) => getFigureSrc(f.id))
              .map((f) => renderFigureCard(f, "sol-figure-card"))
              .join("");
            return `
              <div class="quiz-card" data-quiz-card="${qIdx}" data-qid="${uid}">
                <div class="quiz-source-tag">习题 ${escHtml(ex.num)}</div>
                <div class="quiz-q">${formatParagraphs(ex.q)}</div>
                <details class="sol-details">
                  <summary class="sol-summary">
                    <span>查看参考解答</span>
                    <span class="sol-caret">展开</span>
                  </summary>
                  <div class="sol-body">
                    ${formatParagraphs(ex.solution)}
                    ${solFigsHtml ? `<div class="sol-figs-grid">${solFigsHtml}</div>` : ""}
                  </div>
                </details>
              </div>
            `;
          })
          .join("")
      : `<div class="quiz-empty-note">本章为衍生品重大亏损案例复盘专章，原书《期权、期货及其他衍生产品》（第 11 版）未设置课后计算与练习题（Practice Questions）。建议结合上方各节案例与模拟实验室巩固风险管理启示。</div>`;

    const sim = (window.OPT_SIMULATORS || {})[ch.id];

    return `
      <div class="container">
        <div class="ch-header">
          <div class="ch-breadcrumb">
            <span class="part-chip">${escHtml(ch.partName)}</span>
          </div>
          <div class="ch-title-row">
            <div>
              <h1>第 ${ch.id} 章：${escHtml(ch.titleZh)}</h1>
              <div class="ch-en-title">Chapter ${ch.id}: ${escHtml(ch.titleEn)}</div>
            </div>
          </div>
        </div>

        <div class="big-idea-card">
          <div class="big-idea-label">💡 本章核心洞见（THE BIG IDEA）</div>
          <p class="big-idea-text">${escHtml(ch.bigIdea)}</p>
          <div class="mind-nodes">${nodesHtml}</div>
        </div>

        <section class="section-block">
          <h2 class="block-heading">🔗 核心因果传导链 <span class="sub-hint">从定价前提、无套利推导到市场均衡</span></h2>
          <div class="causal-chain">${causalHtml}</div>
        </section>

        ${
          sim
            ? `<section class="section-block">
                <h2 class="block-heading">🎛️ 互动式视觉模拟实验室 <span class="sub-hint">拖动参数滑杆，实时观察定价、收益与风险变化</span></h2>
                <div class="sim-panel">
                  <div class="sim-header">
                    <div>
                      <h3>${escHtml(sim.title)}</h3>
                      <p>${escHtml(sim.subtitle)}</p>
                    </div>
                  </div>
                  <div id="sim-mount"></div>
                </div>
              </section>`
            : ""
        }

        <section class="section-block">
          <h2 class="block-heading">
            <span>📖 章节系统精讲</span>
            <span class="sub-hint">全部小节已展开，点击紫色星标可调用 AI 精讲</span>
          </h2>
          <div id="sections-list">${sectionsHtml}</div>
        </section>

        ${figGalleryHtml}

        ${
          eqHtml
            ? `<section class="section-block">
                <h2 class="block-heading">📐 核心公式与直觉解读 <span class="sub-hint">KaTeX 高清渲染，对照原书符号体系</span></h2>
                <div class="eq-grid">${eqHtml}</div>
              </section>`
            : ""
        }

        ${
          mythsHtml
            ? `<section class="section-block">
                <h2 class="block-heading">🧠 常见误区破解</h2>
                <div class="myth-grid">${mythsHtml}</div>
              </section>`
            : ""
        }

        <section class="section-block">
          <h2 class="block-heading">🃏 核心名词记忆卡 <span class="sub-hint">点击卡片翻面查看通俗定义</span></h2>
          <div class="terms-grid">${termsHtml}</div>
        </section>

        <section class="section-block">
          <details class="quiz-collapse" id="chapter-quiz-collapse">
            <summary class="quiz-collapse-summary">
              <span class="quiz-collapse-title">✅ 章节自我检测</span>
              <span class="quiz-collapse-caret" aria-hidden="true">展开全部习题 ▾</span>
            </summary>
            <div class="quiz-collapse-body">
              ${
                exList.length
                  ? `<div class="quiz-toolbar">
                      <div class="quiz-toolbar-btns">
                        <button type="button" class="pill-btn" id="btn-expand-all-sol">展开全部解答</button>
                        <button type="button" class="pill-btn" id="btn-collapse-all-sol">收起全部解答</button>
                      </div>
                    </div>`
                  : ""
              }
              <div id="quiz-cards-list">${quizCardsHtml}</div>
            </div>
          </details>
        </section>

        <div class="ch-footer-nav">
          ${
            prevCh
              ? `<button class="nav-page-btn" data-ch="${prevCh.id}">
                  <span class="nav-page-dir">← 上一章</span>
                  <span class="nav-page-name">第 ${prevCh.id} 章：${escHtml(prevCh.titleZh)}</span>
                </button>`
              : `<div></div>`
          }
          ${
            nextCh
              ? `<button class="nav-page-btn next" data-ch="${nextCh.id}">
                  <span class="nav-page-dir">下一章 →</span>
                  <span class="nav-page-name">第 ${nextCh.id} 章：${escHtml(nextCh.titleZh)}</span>
                </button>`
              : `<div></div>`
          }
        </div>
      </div>
    `;
  }

  function renderModal() {
    if (!activeModal) return "";
    const chapters = getChapters();

    if (activeModal === "formulas") {
      const blocks = chapters
        .filter((c) => c.equations && c.equations.length)
        .map(
          (c) => `
          <div style="margin-bottom:20px">
            <h3 style="margin:0 0 8px;font-size:1rem">
              <button class="pill-btn" data-jump-ch="${c.id}">Ch.${c.id} ${escHtml(c.titleZh)} →</button>
            </h3>
            <div class="eq-grid">
              ${c.equations
                .map(
                  (eq, ei) => `
                <div class="eq-card" data-ch-id="${c.id}" data-eq-idx="${ei}">
                  <div class="eq-name">${escHtml(eq.name)}</div>
                  <div class="eq-formula">${renderDisplayFormula(eq)}</div>
                  <div class="eq-meaning">${escHtml(eq.meaning)}</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `
        )
        .join("");

      return `
        <div class="modal-backdrop" id="modal-backdrop">
          <div class="modal-box" style="max-width:960px">
            <div class="modal-head">
              <h2>📐 全书核心公式总表</h2>
              <button class="modal-close" id="btn-close-modal">关闭 (Esc)</button>
            </div>
            <div class="modal-body">${blocks}</div>
          </div>
        </div>
      `;
    }

    if (activeModal === "glossary") {
      const rows = [];
      chapters.forEach((c) => {
        if (glossaryPartFilter && c.part !== glossaryPartFilter) return;
        (c.terms || []).forEach((t) => {
          rows.push({ chId: c.id, ...t });
        });
      });

      const partBtns = [{ id: 0, label: "全部" }]
        .concat(PARTS.map((p) => ({ id: p.id, label: `第 ${p.id} 篇` })))
        .map(
          (b) =>
            `<button class="preset-btn ${glossaryPartFilter === b.id ? "active" : ""}" data-gpart="${b.id}">${b.label}</button>`
        )
        .join("");

      return `
        <div class="modal-backdrop" id="modal-backdrop">
          <div class="modal-box" style="max-width:900px">
            <div class="modal-head">
              <h2>📖 衍生品双语词汇表（共 ${rows.length} 条）</h2>
              <button class="modal-close" id="btn-close-modal">关闭 (Esc)</button>
            </div>
            <div class="modal-body">
              <div class="sim-presets">${partBtns}</div>
              <div style="display:grid;gap:8px">
                ${rows
                  .map(
                    (r) => `
                  <div class="search-item" data-jump-ch="${r.chId}" style="margin:0">
                    <div style="display:flex;justify-content:space-between;gap:10px">
                      <strong>${escHtml(r.zh)} <span style="color:var(--ink-subtle);font-weight:500">(${escHtml(r.en)})</span></strong>
                      <span class="search-item-type">Ch.${r.chId}</span>
                    </div>
                    <div style="font-size:0.84rem;color:var(--ink-muted);margin-top:4px">${escHtml(r.def)}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (activeModal === "figure" && activeFigure) {
      const src = getFigureSrc(activeFigure.id);
      return `
        <div class="modal-backdrop" id="modal-backdrop">
          <div class="modal-box lightbox-box" style="max-width:980px">
            <div class="modal-head">
              <h2>📊 ${escHtml(activeFigure.figNum)}：${escHtml(activeFigure.titleZh)}</h2>
              <button class="modal-close" id="btn-close-modal">关闭 (Esc)</button>
            </div>
            <div class="modal-body">
              <div class="lightbox-img-wrap">
                ${src ? `<img src="${src}" alt="${escHtml(activeFigure.titleZh)}" />` : ""}
              </div>
              ${activeFigure.captionZh ? `<p class="lightbox-cap">${escHtml(activeFigure.captionZh)}</p>` : ""}
            </div>
          </div>
        </div>
      `;
    }

    return "";
  }

  function bindEvents() {
    const app = document.getElementById("app");
    if (!app) return;

    const btnSidebar = document.getElementById("btn-toggle-sidebar");
    if (btnSidebar) {
      btnSidebar.onclick = () => {
        sidebarOpen = !sidebarOpen;
        document.getElementById("sidebar")?.classList.toggle("collapsed", !sidebarOpen);
      };
    }

    document.getElementById("btn-brand")?.addEventListener("click", () => setActiveView("overview"));
    document.getElementById("btn-overview")?.addEventListener("click", () => setActiveView("overview"));
    document.getElementById("btn-formulas")?.addEventListener("click", () => {
      activeModal = "formulas";
      render();
    });
    document.getElementById("btn-glossary")?.addEventListener("click", () => {
      activeModal = "glossary";
      render();
    });
    document.getElementById("aiDrawerBtn")?.addEventListener("click", () => {
      if (window.OPT_AI && typeof window.OPT_AI.toggleDrawer === "function") {
        window.OPT_AI.toggleDrawer();
      }
    });

    app.querySelectorAll("[data-open-formulas]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        activeModal = "formulas";
        render();
      });
    });

    app.querySelectorAll("[data-ch]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = Number(el.getAttribute("data-ch"));
        if (id) {
          if (window.innerWidth <= 960) sidebarOpen = false;
          setActiveView(id);
        }
      });
    });

    // Flippable term cards
    app.querySelectorAll(".term-card").forEach((card) => {
      const flip = () => {
        const flipped = card.classList.toggle("flipped");
        const front = card.querySelector(".term-front");
        const def = card.querySelector(".term-def");
        const hint = card.querySelector(".term-hint");
        if (front && def && hint) {
          front.style.display = flipped ? "none" : "block";
          def.style.display = flipped ? "block" : "none";
          hint.textContent = flipped ? "点击返回词汇 ↺" : "点击查看定义 ↻";
        }
      };
      card.addEventListener("click", flip);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          flip();
        }
      });
    });

    // Collapsible quiz section math/AI re-check
    const quizCollapse = document.getElementById("chapter-quiz-collapse");
    if (quizCollapse) {
      quizCollapse.addEventListener("toggle", () => {
        if (quizCollapse.open) {
          window.renderOptMath(quizCollapse);
          if (window.OPT_AI && typeof window.OPT_AI.enhance === "function") {
            window.OPT_AI.enhance(quizCollapse);
          }
        }
      });
    }

    // Quiz toolbar: expand/collapse all solutions
    document.getElementById("btn-expand-all-sol")?.addEventListener("click", () => {
      app.querySelectorAll("#quiz-cards-list .sol-details").forEach((d) => {
        d.open = true;
      });
      const listEl = document.getElementById("quiz-cards-list");
      if (listEl) window.renderOptMath(listEl);
    });

    document.getElementById("btn-collapse-all-sol")?.addEventListener("click", () => {
      app.querySelectorAll("#quiz-cards-list .sol-details").forEach((d) => {
        d.open = false;
      });
    });

    app.querySelectorAll("#quiz-cards-list .sol-details").forEach((d) => {
      d.addEventListener("toggle", () => {
        if (d.open) window.renderOptMath(d);
      });
    });

    // Figure lightbox
    app.querySelectorAll("[data-fig-id]").forEach((figEl) => {
      const openFig = (e) => {
        if (e && e.target && e.target.closest && e.target.closest(".ai-ask-btn")) return;
        activeFigure = {
          id: figEl.getAttribute("data-fig-id"),
          figNum: figEl.getAttribute("data-fig-num"),
          titleZh: figEl.getAttribute("data-fig-title"),
          captionZh: figEl.getAttribute("data-fig-cap"),
        };
        activeModal = "figure";
        render();
      };
      figEl.addEventListener("click", openFig);
      figEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openFig(e);
        }
      });
    });

    document.getElementById("btn-close-modal")?.addEventListener("click", () => {
      activeModal = null;
      render();
    });
    document.getElementById("modal-backdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") {
        activeModal = null;
        render();
      }
    });

    app.querySelectorAll("[data-gpart]").forEach((b) => {
      b.addEventListener("click", () => {
        glossaryPartFilter = Number(b.getAttribute("data-gpart"));
        render();
      });
    });
    app.querySelectorAll("[data-jump-ch]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = Number(b.getAttribute("data-jump-ch"));
        activeModal = null;
        setActiveView(id);
      });
    });
  }

  function render() {
    applyBodyAndLang();
    const app = document.getElementById("app");
    if (!app) return;

    const ch = state.activeView === "overview" ? null : getChapter(state.activeView);
    const mainHtml = ch ? renderChapter(ch) : renderOverview();

    app.innerHTML = `
      <div class="app-shell">
        ${renderTopbar()}
        <div class="workspace">
          ${renderSidebar()}
          <main class="main-content">${mainHtml}</main>
        </div>
        ${renderModal()}
      </div>
    `;

    if (ch) {
      const mount = document.getElementById("sim-mount");
      const sim = (window.OPT_SIMULATORS || {})[ch.id];
      if (mount && sim && typeof sim.render === "function") {
        sim.render(mount);
      }
    }

    bindEvents();
    window.renderOptMath(app);
    if (window.OPT_AI && typeof window.OPT_AI.enhance === "function") {
      window.OPT_AI.enhance(app);
    }
  }

  window.OPT_APP = {
    getCurrentChapter: function () {
      return state.activeView === "overview" ? null : (getChapter(state.activeView) || null);
    },
    getQuestionByUid: function (uid) {
      const parts = String(uid || "").split("-");
      if (parts.length !== 2) return null;
      const chId = Number(parts[0]);
      const qIdx = Number(parts[1]);
      const ch = getChapter(chId);
      const exList = getExercises(chId);
      if (!ch || !exList[qIdx]) return null;
      return { chapter: ch, exercise: exList[qIdx], qIdx: qIdx };
    },
    hasActiveModal: function () {
      return !!activeModal;
    },
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeModal) {
      activeModal = null;
      render();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
