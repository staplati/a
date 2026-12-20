(function () {
  "use strict";

  const STORAGE_KEY = "macro_zh_cn_state_v2";
  const LEGACY_KEY = "macro_zh_tw_state_v1";

  const PARTS = [
    { id: 1, name: "第一篇：导论与宏观衡量", sub: "Ch. 1–2", cls: "p1" },
    { id: 2, name: "第二篇：长期经济增长", sub: "Ch. 3–8", cls: "p2" },
    { id: 3, name: "第三篇：短期波动与政策", sub: "Ch. 9–15", cls: "p3" },
    { id: 4, name: "第四篇：微观基础、政府与开放经济", sub: "Ch. 16–21", cls: "p4" },
  ];

  function migrateLegacyAnswers(raw) {
    const out = {};
    if (!raw || typeof raw !== "object") return out;
    Object.keys(raw).forEach((k) => {
      if (/^ch\d+_q\d+$/.test(k)) {
        out[k] = raw[k];
      } else {
        const m = /^(\d+)-(\d+)$/.exec(k);
        if (m) out[`ch${m[1]}_q${Number(m[2]) + 1}`] = raw[k];
      }
    });
    return out;
  }

  function loadState() {
    let quizAnswers = {};
    let activeView = "overview";
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        quizAnswers = migrateLegacyAnswers(parsed.quizAnswers);
        activeView = parsed.activeView || "overview";
      } else {
        const legacyRaw = localStorage.getItem(LEGACY_KEY);
        if (legacyRaw) {
          const legacy = JSON.parse(legacyRaw);
          quizAnswers = migrateLegacyAnswers(legacy.quizAnswers);
          activeView = legacy.activeView || "overview";
        }
      }
    } catch (_) {}
    // Sidebar always starts collapsed by default on every load
    return {
      quizAnswers,
      activeView,
      sidebarOpen: false,
    };
  }

  let state = loadState();
  let activeModal = null; // null | 'formulas' | 'glossary' | 'figure'
  let activeFigure = null; // { id, figNum, titleZh, captionZh }
  let glossaryQuery = "";
  let glossaryPartFilter = 0;

  window.renderMacroMath = function (el) {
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
    return (window.MACRO_FIGURES || {})[figId] || "";
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          quizAnswers: state.quizAnswers,
          activeView: state.activeView,
        })
      );
    } catch (_) {}
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getChapters() {
    return (window.MACRO_CHAPTERS || []).slice().sort((a, b) => a.id - b.id);
  }

  function getChapter(id) {
    return getChapters().find((c) => c.id === Number(id));
  }

  function getQuestionByUid(uid) {
    const m = /^ch(\d+)_q(\d+)$/.exec(String(uid || ""));
    if (!m) return null;
    const ch = getChapter(Number(m[1]));
    const q = ch && ch.quiz ? ch.quiz[Number(m[2]) - 1] : null;
    if (!ch || !q) return null;
    return { chapter: ch, question: q };
  }

  // Expose helper hooks for assets/ai_assistant.js
  window.MACRO_APP = {
    getCurrentChapter: () => (state.activeView === "overview" ? null : getChapter(state.activeView)),
    getQuizAnswers: () => state.quizAnswers,
    getQuestionByUid,
  };

  function applyThemeAndBody() {
    document.documentElement.lang = "zh-Hans";
    document.title = "宏观经济学";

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
          <button class="icon-btn" id="btn-toggle-sidebar" title="切换章节目录">☰ 目录</button>
          <button class="brand-btn" id="btn-brand">
            <span class="brand-mark">M</span>
            <span>
              <span class="brand-title">宏观经济学</span>
              <span class="brand-sub">Charles I. Jones · 全 21 章互动精解</span>
            </span>
          </button>
        </div>
        <div class="topbar-actions">
          <button class="pill-btn ${isOv ? "active" : ""}" id="btn-overview">🗺️ 全局地图</button>
          <button class="pill-btn" id="btn-formulas">📐 公式总表</button>
          <button class="pill-btn" id="btn-glossary">📖 词汇表</button>
          <button class="pill-btn ai-topbar-btn" id="aiDrawerBtn" type="button" title="打开 AI 学习助手">AI 助手</button>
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
      <aside class="sidebar ${state.sidebarOpen ? "" : "collapsed"}" id="sidebar">
        ${groupsHtml}
      </aside>
    `;
  }

  function renderOverview() {
    return `
      <div class="overview-wrap">
        <section class="overview-hero">
          <div class="hero-kicker">CHARLES I. JONES · MACROECONOMICS (6th Edition)</div>
          <h1>宏观经济学——学习路线图</h1>
          <p class="hero-desc">
            宏观经济学研究的是整个国民经济的运行规律与长期命运：为什么有些国家在短短几十年内实现了十倍以上的财富跃升，而另一些国家却长期陷入停滞？为什么在短期内经济会突然跌入衰退、失业率飙升，又该如何理解通货膨胀、汇率剧变与央行加息降息的连锁传导？它把亿万家庭、企业与政府的互动压缩为一套清晰可推演的“总量语言”，帮助我们在纷繁的财经数据与新闻噪声背后，看清真正的因果机制。
          </p>
          <p class="hero-desc">
            本指南基于 Charles I. Jones 经典教材《Macroeconomics》（第 1–21 章）构建，完整遵循原书极具现代感的双支柱分析框架：先用 <strong>国民经济核算</strong> 建立观测坐标系，再深入 <strong>长期供给侧</strong>（生产函数 → 索洛资本积累 → 罗默思想与内生增长 → 劳动市场与长期通胀）刻画潜在产出的增长引擎，接着进入 <strong>短期波动与政策</strong>（IS–MP–菲利普斯曲线–AS/AD → 金融危机、零利率下限与现代 DSGE 前沿）拆解周期调控，最后回归 <strong>微观基础、财政可持续与开放经济</strong>（消费、投资、政府债务、国际贸易与汇率平价）。每一章均配备因果传导链、可调参数的动态模拟器、原书高清图解、核心公式、常见误区破解及 AI 一键精讲。
          </p>
        </section>

        <section class="overview-section">
          <h2>详细学习路径规划</h2>
          <p class="overview-section-sub">点击左上角「☰ 目录」可随时跳转任意章节；也可依据你的基础与目标，按以下四条结构化学习路径循序推进。</p>
          <div class="roadmap-tracks">
            <div class="track-card t1">
              <div class="track-badge">路线 A · 零基础全景通关</div>
              <h3>全书系统学习路线（Ch. 1 → Ch. 21）</h3>
              <p>严格遵循 Jones 教材由浅入深的逻辑递进，分四个阶段完成宏观经济学完整知识体系的搭建：</p>
              <ol class="track-steps">
                <li><strong>阶段一｜衡量与视角（Ch. 1–2）</strong>：理解 GDP 三种核算方法、名义与实际分离、价格指数与宏观变量关系，建立“看数据”的基本功。</li>
                <li><strong>阶段二｜长期增长引擎（Ch. 3–8）</strong>：拆解跨国收入差距的根本来源，逐层掌握生产函数、索洛稳态收敛、罗默非竞争性思想、自然失业率与货币数量论。</li>
                <li><strong>阶段三｜短期周期与央行（Ch. 9–15）</strong>：建立短期 IS–MP–菲利普斯曲线–AS/AD 统一模型，理解经济冲击、通胀预期、2008 年大衰退、零利率下限与现代 DSGE。</li>
                <li><strong>阶段四｜微观基础与全球体系（Ch. 16–21）</strong>：用欧拉方程与资本使用成本夯实消费投资理论，打通政府债务、李嘉图等价、经常账户与汇率利率平价。</li>
              </ol>
              <div class="track-actions">
                <button class="track-jump-btn" type="button" data-ch="1">从第 1 章出发 →</button>
                <button class="track-jump-btn secondary" type="button" data-ch="2">Ch. 2 GDP 衡量</button>
              </div>
            </div>

            <div class="track-card t2">
              <div class="track-badge">路线 B · 国家财富与增长</div>
              <h3>长期经济增长专题（Ch. 3 → Ch. 8）</h3>
              <p>聚焦“决定一国百年生活水平的力量”，适合希望透彻理解生产力革命、人口红利、AI 与长期通胀的读者：</p>
              <ol class="track-steps">
                <li><strong>事实与工具（Ch. 3–4）</strong>：从 70 法则与全球“大分流”切入，掌握柯布–道格拉斯生产函数、发展会计与 TFP 残差测算。</li>
                <li><strong>资本积累极限（Ch. 5）</strong>：精通索洛增长模型核心方程 \\(s f(k) = (d+n)k\\)，分辨“水平效应”与“增长率效应”及资本黄金律。</li>
                <li><strong>思想与创新引擎（Ch. 6）</strong>：理解罗默模型中“思想的非竞争性”为何能突破边际报酬递减，产生规模递增与持续人均增长。</li>
                <li><strong>要素与名义锚（Ch. 7–8）</strong>：分析劳动力供给、摩擦/结构性失业，以及货币增速如何通过费雪效应锚定长期通胀率。</li>
              </ol>
              <div class="track-actions">
                <button class="track-jump-btn" type="button" data-ch="3">从第 3 章出发 →</button>
                <button class="track-jump-btn secondary" type="button" data-ch="5">Ch. 5 索洛模型</button>
                <button class="track-jump-btn secondary" type="button" data-ch="6">Ch. 6 罗默模型</button>
              </div>
            </div>

            <div class="track-card t3">
              <div class="track-badge">路线 C · 宏观政策与新闻解读</div>
              <h3>经济周期、央行与金融危机（Ch. 9 → Ch. 15）</h3>
              <p>直击“为什么会衰退、央行怎么救市、滞胀为何棘手”，适合想快速读懂美联储/央行议息会议与周期博弈的读者：</p>
              <ol class="track-steps">
                <li><strong>周期与奥肯定律（Ch. 9–10）</strong>：区分潜在产出与短期产出缺口，掌握经济波动的典型特征与就业联动规律。</li>
                <li><strong>核心政策三件套（Ch. 11–13）</strong>：先学 IS 曲线刻画实际利率与需求，再结合 MP 规则与菲利普斯曲线，最终合成 AS/AD 动态均衡分析。</li>
                <li><strong>危机与非常规工具（Ch. 14）</strong>：复盘 2008 年全球金融危机与新冠冲击，理解金融摩擦、零利率下限（ZLB）与量化宽松（QE）的边界。</li>
                <li><strong>现代宏观前沿（Ch. 15）</strong>：了解动态随机一般均衡（DSGE）模型如何将理性预期、粘性价格与政策承诺纳入统一框架。</li>
              </ol>
              <div class="track-actions">
                <button class="track-jump-btn" type="button" data-ch="9">从第 9 章出发 →</button>
                <button class="track-jump-btn secondary" type="button" data-ch="11">Ch. 11 IS 曲线</button>
                <button class="track-jump-btn secondary" type="button" data-ch="13">Ch. 13 AS/AD</button>
                <button class="track-jump-btn secondary" type="button" data-ch="14">Ch. 14 金融危机</button>
              </div>
            </div>

            <div class="track-card t4">
              <div class="track-badge">路线 D · 进阶专题与全球视野</div>
              <h3>微观基础、财政债务与开放经济（Ch. 16 → Ch. 21）</h3>
              <p>打通“个体跨期决策—政府赤字—跨境资本流动”，适合希望进阶掌握资产定价逻辑、财政风险与国际金融的读者：</p>
              <ol class="track-steps">
                <li><strong>消费与投资决策（Ch. 16–17）</strong>：掌握持久收入假说、欧拉消费平滑、借贷约束，以及资本边际产出与使用成本决定的企业投资与股价折现。</li>
                <li><strong>政府与债务边界（Ch. 18）</strong>：拆解跨期预算约束、赤字货币化风险、李嘉图等价成立前提以及养老金与长期财政可持续性。</li>
                <li><strong>贸易、汇率与不可能三角（Ch. 19–20）</strong>：串联储蓄–投资缺口与贸易差额、购买力平价（PPP）、非抛补利率平价（UIP）及货币政策三元悖论。</li>
                <li><strong>融会贯通与前沿展望（Ch. 21）</strong>：整合全书 20 章模型视角，反思当代宏观面临的气候、老龄化、低利率与全球化新挑战。</li>
              </ol>
              <div class="track-actions">
                <button class="track-jump-btn" type="button" data-ch="16">从第 16 章出发 →</button>
                <button class="track-jump-btn secondary" type="button" data-ch="18">Ch. 18 政府债务</button>
                <button class="track-jump-btn secondary" type="button" data-ch="20">Ch. 20 汇率与国际金融</button>
              </div>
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

    // Always-expanded section cards (no accordion collapse)
    const sectionsHtml = (ch.sections || [])
      .map((sec, i) => {
        const pts = (sec.keyPoints || []).map((pt) => `<li>${escHtml(pt)}</li>`).join("");
        const analogy = sec.analogy
          ? `<div class="analogy-box"><b>💡 白话比喻</b><p>${escHtml(sec.analogy)}</p></div>`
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
              <div>
                <h3>${escHtml(sec.titleZh)}</h3>
                <div class="sec-en">${escHtml(sec.titleEn)}</div>
              </div>
            </div>
            <div class="sec-body">
              <p>${escHtml(sec.summary)}</p>
              ${pts ? `<div class="kp-box"><b>核心要点</b><ul class="sec-points">${pts}</ul></div>` : ""}
              ${analogy}
              ${figs ? `<div class="sec-figures-grid">${figs}</div>` : ""}
            </div>
          </article>
        `;
      })
      .join("");

    const allChFigs = [];
    (ch.sections || []).forEach((sec) => {
      (sec.figures || []).forEach((fig) => {
        if (getFigureSrc(fig.id)) allChFigs.push({ ...fig, secNum: sec.num });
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
      .map((eq, eqIdx) => {
        const vars = (eq.variables || [])
          .map((v) => `<div class="eq-var"><span class="eq-var-sym">${escHtml(v.sym)}</span><span>${escHtml(v.desc)}</span></div>`)
          .join("");
        return `
          <div class="eq-card" data-ch-id="${ch.id}" data-eq-idx="${eqIdx}">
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

    const quizHtml = (ch.quiz || [])
      .map((q, qIdx) => {
        const qid = `ch${ch.id}_q${qIdx + 1}`;
        const picked = state.quizAnswers[qid];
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
          <div class="quiz-card" data-quiz-card="${qIdx}" data-qid="${qid}">
            <div class="quiz-source-tag"><span>第 ${ch.id} 章自测 · 第 ${qIdx + 1} 题</span></div>
            <div class="quiz-q">Q${qIdx + 1}. ${escHtml(q.q)}</div>
            <div class="quiz-opts">${opts}</div>
            ${answered ? `<div class="quiz-exp"><strong>${picked === q.answer ? "答对了！" : "解析："}</strong>${escHtml(q.explanation)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    const sim = (window.MACRO_SIMULATORS || {})[ch.id];

    return `
      <div class="chapter-wrap">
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
          <h2 class="block-heading">🔗 核心因果传导链 <span class="sub-hint">从起因到宏观结果的逻辑脉络</span></h2>
          <div class="causal-chain">${causalHtml}</div>
        </section>

        ${
          sim
            ? `<section class="section-block">
                <h2 class="block-heading">🎛️ 互动式视觉模拟实验室 <span class="sub-hint">拖动参数滑块，观察经济变量如何联动</span></h2>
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
            📖 章节系统精讲
            <span class="sub-hint">全小节展开精读 · 点击紫色星标可调用 AI 精讲</span>
          </h2>
          <div id="sections-list">${sectionsHtml}</div>
        </section>

        ${figGalleryHtml}

        ${
          eqHtml
            ? `<section class="section-block">
                <h2 class="block-heading">📐 核心公式与直觉解读 <span class="sub-hint">对照原书符号体系 · 点击右上角星标可让 AI 拆解推导</span></h2>
                <div class="eq-grid">${eqHtml}</div>
              </section>`
            : ""
        }

        ${
          mythsHtml
            ? `<section class="section-block">
                <h2 class="block-heading">🧠 常见迷思破解</h2>
                <div class="myth-grid">${mythsHtml}</div>
              </section>`
            : ""
        }

        <section class="section-block">
          <h2 class="block-heading">🃏 核心名词记忆卡 <span class="sub-hint">点击卡片翻面查看白话定义</span></h2>
          <div class="terms-grid">${termsHtml}</div>
        </section>

        <section class="section-block">
          <h2 class="block-heading">✅ 章节自我检测 <span class="sub-hint">点击每题右上角星标可查看 AI 完整解析</span></h2>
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
                  (eq, eqIdx) => `
                <div class="eq-card" data-ch-id="${c.id}" data-eq-idx="${eqIdx}">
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
      const gq = glossaryQuery.trim().toLowerCase();
      const rows = [];
      chapters.forEach((c) => {
        if (glossaryPartFilter && c.part !== glossaryPartFilter) return;
        (c.terms || []).forEach((t) => {
          if (
            !gq ||
            String(t.zh || "").toLowerCase().includes(gq) ||
            String(t.en || "").toLowerCase().includes(gq) ||
            String(t.def || "").toLowerCase().includes(gq)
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
              <h2>📖 宏观经济中英词汇表（共 ${rows.length} 条）</h2>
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
        state.sidebarOpen = !state.sidebarOpen;
        document.getElementById("sidebar")?.classList.toggle("collapsed", !state.sidebarOpen);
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
      if (window.MACRO_AI) {
        if (window.MACRO_AI.isOpen && window.MACRO_AI.isOpen()) window.MACRO_AI.closeDrawer();
        else window.MACRO_AI.openDrawer();
      }
    });

    app.querySelectorAll("[data-ch]").forEach((el) => {
      el.addEventListener("click", () => {
        const id = Number(el.getAttribute("data-ch"));
        if (id) {
          if (window.innerWidth <= 960) state.sidebarOpen = false;
          setActiveView(id);
        }
      });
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
        const q = ch.quiz[qIdx];
        const qid = `ch${chId}_q${qIdx + 1}`;
        state.quizAnswers[qid] = oIdx;
        saveState();

        const card = btn.closest(".quiz-card");
        if (!card) return;
        card.querySelectorAll(".quiz-opt").forEach((optBtn, idx) => {
          optBtn.disabled = true;
          optBtn.classList.remove("correct", "wrong");
          if (idx === q.answer) optBtn.classList.add("correct");
          else if (idx === oIdx) optBtn.classList.add("wrong");
        });
        if (!card.querySelector(".quiz-exp")) {
          const exp = document.createElement("div");
          exp.className = "quiz-exp";
          exp.innerHTML = `<strong>${oIdx === q.answer ? "答对了！" : "解析："}</strong>${escHtml(q.explanation)}`;
          card.appendChild(exp);
          window.renderMacroMath(exp);
        }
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

    // Modal handlers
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
    applyThemeAndBody();
    const app = document.getElementById("app");
    if (!app) return;

    const ch = state.activeView === "overview" ? null : getChapter(state.activeView);
    const mainHtml = ch ? renderChapter(ch) : renderOverview();

    app.innerHTML = `
      <div class="app-shell">
        ${renderTopbar()}
        <div class="workspace">
          ${renderSidebar()}
          <main class="main-content" id="mainContent">${mainHtml}</main>
        </div>
        ${renderModal()}
      </div>
    `;

    if (ch) {
      const mount = document.getElementById("sim-mount");
      const sim = (window.MACRO_SIMULATORS || {})[ch.id];
      if (mount && sim && typeof sim.render === "function") {
        sim.render(mount);
      }
    }

    bindEvents();
    window.renderMacroMath(app);
    if (window.MACRO_AI && typeof window.MACRO_AI.enhance === "function") {
      window.MACRO_AI.enhance(app);
    }
  }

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
