(function () {
  "use strict";

  const STORAGE_KEY = "intl_econ_zh_hans_state_v1";

  const PARTS = [
    { id: 1, name: "第一篇：国际贸易理论", sub: "Ch. 1–8", cls: "p1" },
    { id: 2, name: "第二篇：国际贸易政策", sub: "Ch. 9–12", cls: "p2" },
    { id: 3, name: "第三篇：汇率与开放宏观经济学", sub: "Ch. 13–18", cls: "p3" },
    { id: 4, name: "第四篇：国际宏观经济政策", sub: "Ch. 19–22", cls: "p4" },
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          quizAnswers: parsed.quizAnswers || {},
          activeView: parsed.activeView || "overview",
        };
      }
    } catch (_) {}
    return {
      quizAnswers: {},
      activeView: "overview",
    };
  }

  let state = loadState();
  let sidebarOpen = false; // Always collapsed by default on every load
  let activeModal = null; // null | 'formulas' | 'glossary' | 'figure'
  let activeFigure = null; // { id, figNum, titleZh, captionZh }
  let glossaryQuery = "";
  let glossaryPartFilter = 0;

  window.renderIntlMath = function (el) {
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
    return (window.INTL_FIGURES || {})[figId] || "";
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
    return String(text || "")
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p>${escHtml(p)}</p>`)
      .join("");
  }

  function getChapters() {
    return (window.INTL_CHAPTERS || []).slice().sort((a, b) => a.id - b.id);
  }

  function getChapter(id) {
    return getChapters().find((c) => c.id === Number(id));
  }

  function applyBodyAndLang() {
    document.documentElement.lang = "zh-Hans";
    document.title = "国际经济学";

    document.body.classList.remove("part-1", "part-2", "part-3", "part-4");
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
            <span class="brand-mark">IE</span>
            <span>
              <span class="brand-title">国际经济学</span>
              <span class="brand-sub">Krugman · Obstfeld · Melitz · 全 22 章互动精解</span>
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
    return `
      <div class="overview-wrap">
        <div class="overview-hero">
          <div class="hero-kicker">Krugman · Obstfeld · Melitz · International Economics (12th Edition)</div>
          <h1>国际经济学——学习路线</h1>
          <p class="hero-desc"><strong>学科定位与两大支柱：</strong>《国际经济学：理论与政策》系统整合了跨越国境的两大经济运行机制。前半部（<strong>Ch. 1–12，国际贸易</strong>）属于微观一般均衡视角，解答“各国为何贸易、出口什么、谁受益谁受损、以及政府为何干预关税与产业政策”；后半部（<strong>Ch. 13–22，汇率与开放宏观经济学</strong>）属于开放宏观与国际金融视角，把国民所得核算、货币供给、利率、预期与物价放进全球资本市场，剖析汇率如何短期超调与长期回归购买力平价、央行如何在固定与浮动汇率间取舍，以及金融危机和主权债务危机如何跨国传导。</p>
          <p class="hero-desc"><strong>开放宏观经济学与四大篇幅脉络：</strong>在开放宏观经济框架下，一国不再是封闭系统：<strong>经常账户失衡</strong>等于储蓄与投资的缺口（\\(CA = S_p + (T-G) - I\\)），财政赤字与贸易赤字通过“双赤字”相互牵动；<strong>短期内</strong>由于价格粘性，货币与财政政策经由 \\(DD\\text{–}AA\\) 曲线同时改变产出与汇率；<strong>长期内</strong>价格弹性恢复，购买力平价（PPP）与费雪效应主导名义汇率走势；而在制度层面上，<strong>不可能三角（三元悖论）</strong>决定了固定汇率、资本自由流动与货币政策自主性不可兼得。全书四篇环环相扣：<strong>第一篇（Ch. 1–8）</strong>国际贸易理论 → <strong>第二篇（Ch. 9–12）</strong>国际贸易政策 → <strong>第三篇（Ch. 13–18）</strong>汇率与开放宏观经济学 → <strong>第四篇（Ch. 19–22）</strong>国际宏观经济政策与历史危机。</p>
        </div>

        <section class="overview-section">
          <h2>四条详细学习路径（按学习目标与基础选择）</h2>
          <div class="roadmap-tracks">
            <div class="track-card" style="border-top-color:#4F46E5">
              <h3>路径一：零基础全景系统通关（推荐首轮）</h3>
              <p>按照教材原生逻辑分四阶段循序推进：<strong>阶段 1</strong>（Ch. 1–8）打通比较优势、要素禀赋与规模经济贸易理论 → <strong>阶段 2</strong>（Ch. 9–12）理解关税配额、WTO 与贸易政策博弈 → <strong>阶段 3</strong>（Ch. 13–18）掌握国际收支、利率平价、PPP、\\(DD\\text{–}AA\\) 与固定汇率干预 → <strong>阶段 4</strong>（Ch. 19–22）贯通金本位/布雷顿森林体系、金融全球化、欧元区与新兴市场危机。建议每章依次完成“因果链 → 模拟器 → 小节精讲 → 5 题测验”。</p>
              <button class="track-jump-btn" data-ch="1">从第 1 章开始 →</button>
            </div>
            <div class="track-card" style="border-top-color:#0D9488">
              <h3>路径二：国际贸易理论与关税政策专题</h3>
              <p>聚焦微观一般均衡与现实贸易争端：先掌握引力模型（Ch. 2），再横向对比三大经典模型——<strong>李嘉图模型</strong>（Ch. 3，相对劳动生产率）、<strong>特定要素模型</strong>（Ch. 4，短期要素不动与收入重分配）与<strong>赫克歇尔-俄林模型</strong>（Ch. 5，长期禀赋差异、斯托尔珀-萨缪尔森与雷布津斯基定理），延伸至标准贸易模型（Ch. 6）、外部规模经济（Ch. 7）及异质企业（Ch. 8），最后用局部均衡福利分析吃透关税、配额、VER、幼稚产业与战略性贸易政策（Ch. 9–12）。</p>
              <button class="track-jump-btn" data-ch="2">直奔第 2 章贸易专题 →</button>
            </div>
            <div class="track-card" style="border-top-color:#D97706">
              <h3>路径三：汇率决定与开放宏观经济专题</h3>
              <p>针对宏观金融、银行外汇与国际金融核心考点：先建立国民所得恒等式与国际收支复式记账直觉（Ch. 13），接着打通“<strong>资产定价视角</strong>”——未抛补利率平价 UIP（Ch. 14）与 Dornbusch 汇率超调（Ch. 15），再连接“<strong>长期锚点</strong>”——PPP 与费雪效应（Ch. 16）；随后重点攻克短期 \\(DD\\text{–}AA\\) 模型中暂时性 vs. 永久性货币/财政政策对比（Ch. 17），以及固定汇率、冲销干预与投机性攻击机制（Ch. 18），最后衔接三元悖论、最优货币区与“原罪”危机（Ch. 19–22）。</p>
              <button class="track-jump-btn" data-ch="13">直奔第 13 章开放宏观 →</button>
            </div>
            <div class="track-card" style="border-top-color:#9333EA">
              <h3>路径四：高频核心模型与公式速通复习</h3>
              <p>适合考前冲刺与框架回溯：先打开顶部「📐 公式总表」集中过一遍全书 87 条展示公式，并点击公式右上角紫色星标图标调用 <strong>AI 精讲公式与数字算例</strong>；重点串联 10 大必考模型（引力模型、RS–RD、H-O 四定理、CC–PP、关税无谓损失与最优关税、\\(CA = S - I\\)、UIP、汇率超调、\\(DD\\text{–}AA\\) 与 \\(GG\\text{–}LL\\)），最后逐章重做 5 道自测选择题查漏补缺。</p>
              <button class="track-jump-btn" data-open-formulas="1">打开全书公式总表 →</button>
            </div>
          </div>
        </section>
      </div>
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
          .map((fig) => {
            const src = getFigureSrc(fig.id);
            if (!src) return "";
            return `
              <figure class="pdf-figure-card" data-fig-id="${escHtml(fig.id)}" data-fig-num="${escHtml(fig.figNum)}" data-fig-title="${escHtml(fig.titleZh)}" data-fig-cap="${escHtml(fig.captionZh)}" tabindex="0" role="button" aria-label="放大查看原书图示">
                <div class="pdf-fig-head">
                  <span class="pdf-fig-badge">📊 原书图示 · ${escHtml(fig.figNum)}</span>
                  <span class="pdf-fig-zoom">🔍 点击放大</span>
                </div>
                <div class="pdf-fig-title">${escHtml(fig.titleZh)}</div>
                <div class="pdf-fig-img-wrap"><img src="${src}" alt="${escHtml(fig.figNum + " " + fig.titleZh)}" loading="lazy" /></div>
                <figcaption class="pdf-fig-cap">${escHtml(fig.captionZh)}</figcaption>
              </figure>
            `;
          })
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

    const quizList = ch.quiz || [];
    let answeredCount = 0;
    let correctCount = 0;
    quizList.forEach((q, qIdx) => {
      const picked = state.quizAnswers[`${ch.id}-${qIdx}`];
      if (picked !== undefined) {
        answeredCount++;
        if (picked === q.answer) correctCount++;
      }
    });

    const quizHtml = quizList
      .map((q, qIdx) => {
        const key = `${ch.id}-${qIdx}`;
        const picked = state.quizAnswers[key];
        const answered = picked !== undefined;
        const opts = (q.options || [])
          .map((opt, oIdx) => {
            let cls = "";
            if (answered) {
              if (oIdx === q.answer) cls = "correct";
              else if (oIdx === picked) cls = "wrong";
            }
            return `<button class="quiz-opt ${cls}" data-qidx="${qIdx}" data-oidx="${oIdx}" ${answered ? "disabled" : ""}>${String.fromCharCode(65 + oIdx)}. ${escHtml(opt)}</button>`;
          })
          .join("");
        return `
          <div class="quiz-card" data-quiz-card="${qIdx}" data-qid="${key}">
            <div class="quiz-source-tag">第 ${ch.id} 章 · 第 ${qIdx + 1} 题</div>
            <div class="quiz-q">Q${qIdx + 1}. ${escHtml(q.q)}</div>
            <div class="quiz-opts">${opts}</div>
            ${answered ? `<div class="quiz-exp"><strong>${picked === q.answer ? "答对了！" : "解析："}</strong>${escHtml(q.explanation)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    const sim = (window.INTL_SIMULATORS || {})[ch.id];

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
          <h2 class="block-heading">🔗 核心因果传导链 <span class="sub-hint">从经济前提、机制推导到全球均衡</span></h2>
          <div class="causal-chain">${causalHtml}</div>
        </section>

        ${
          sim
            ? `<section class="section-block">
                <h2 class="block-heading">🎛️ 互动式视觉模拟实验室 <span class="sub-hint">拖动参数滑杆，实时观察贸易与汇率均衡变化</span></h2>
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
                <h2 class="block-heading">📐 核心公式与直觉解读 <span class="sub-hint">对照原书符号体系</span></h2>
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
          <h2 class="block-heading">
            <span>✅ 章节自我检测（5 道选择题）</span>
            <span class="heading-actions">
              ${answeredCount > 0 ? `<span class="quiz-score-badge">已答 ${answeredCount}/${quizList.length} · 答对 ${correctCount} 题</span>` : ""}
              ${answeredCount > 0 ? `<button class="pill-btn" id="btn-reset-quiz" type="button">↻ 重置测验</button>` : ""}
            </span>
          </h2>
          <div>${quizHtml}</div>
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

    const norm = (s) => String(s || "").toLowerCase();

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
          <div class="modal-box" style="max-width:920px">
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
      const gq = norm(glossaryQuery.trim());
      const rows = [];
      chapters.forEach((c) => {
        if (glossaryPartFilter && c.part !== glossaryPartFilter) return;
        (c.terms || []).forEach((t) => {
          if (
            !gq ||
            norm(t.zh).includes(gq) ||
            norm(t.en).includes(gq) ||
            norm(t.def).includes(gq)
          ) {
            rows.push({ chId: c.id, ...t });
          }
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
          <div class="modal-box" style="max-width:880px">
            <div class="modal-head">
              <h2>📖 国际经济双语词汇表（共 ${rows.length} 条）</h2>
              <button class="modal-close" id="btn-close-modal">关闭 (Esc)</button>
            </div>
            <div class="modal-body">
              <input class="search-input" id="glossary-input" type="text" placeholder="筛选中文或英文术语…" value="${escHtml(glossaryQuery)}" />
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
          <div class="modal-box lightbox-box" style="max-width:960px">
            <div class="modal-head">
              <h2>📊 ${escHtml(activeFigure.figNum)}：${escHtml(activeFigure.titleZh)}</h2>
              <button class="modal-close" id="btn-close-modal">关闭 (Esc)</button>
            </div>
            <div class="modal-body">
              <div class="lightbox-img-wrap">
                ${src ? `<img src="${src}" alt="${escHtml(activeFigure.titleZh)}" />` : ""}
              </div>
              <p class="lightbox-cap">${escHtml(activeFigure.captionZh)}</p>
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
      if (window.INTL_AI && typeof window.INTL_AI.toggleDrawer === "function") {
        window.INTL_AI.toggleDrawer();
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

    document.getElementById("btn-reset-quiz")?.addEventListener("click", () => {
      const chId = Number(state.activeView);
      const ch = getChapter(chId);
      if (!ch || !ch.quiz) return;
      ch.quiz.forEach((_, qIdx) => {
        delete state.quizAnswers[`${chId}-${qIdx}`];
      });
      saveState();
      render();
    });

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

    app.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.getAttribute("data-qidx"));
        const oIdx = Number(btn.getAttribute("data-oidx"));
        const chId = Number(state.activeView);
        const ch = getChapter(chId);
        if (!ch || !ch.quiz || !ch.quiz[qIdx]) return;
        state.quizAnswers[`${chId}-${qIdx}`] = oIdx;
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-fig-id]").forEach((figEl) => {
      const openFig = () => {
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
          openFig();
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
    const gInput = document.getElementById("glossary-input");
    if (gInput) {
      gInput.focus();
      gInput.setSelectionRange(gInput.value.length, gInput.value.length);
      gInput.addEventListener("input", (e) => {
        glossaryQuery = e.target.value;
        render();
      });
    }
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
      const sim = (window.INTL_SIMULATORS || {})[ch.id];
      if (mount && sim && typeof sim.render === "function") {
        sim.render(mount);
      }
    }

    bindEvents();
    window.renderIntlMath(app);
    if (window.INTL_AI && typeof window.INTL_AI.enhance === "function") {
      window.INTL_AI.enhance(app);
    }
  }

  window.INTL_APP = {
    getCurrentChapter: function () {
      return state.activeView === "overview" ? null : (getChapter(state.activeView) || null);
    },
    getQuizAnswers: function () {
      return state.quizAnswers;
    },
    getQuestionByUid: function (uid) {
      const parts = String(uid || "").split("-");
      if (parts.length !== 2) return null;
      const ch = getChapter(Number(parts[0]));
      const qIdx = Number(parts[1]);
      if (!ch || !ch.quiz || !ch.quiz[qIdx]) return null;
      return { chapter: ch, question: ch.quiz[qIdx], qIdx: qIdx };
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
