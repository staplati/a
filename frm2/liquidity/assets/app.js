(function () {
  "use strict";

  var chapters = window.FRM_CHAPTERS || [];
  var moduleQuizzes = window.FRM_MODULE_QUIZZES || {};
  var allQuestions = window.FRM_QUESTIONS || {};
  var sims = window.FRM_SIMULATORS || {};
  var figures = window.FRM_FIGURES || {};

  var STORE_KEY = "frm_liqrisk_guide_state_v1";
  var state = {
    view: "overview", // 'overview' | reading id (66..84)
    quizAnswers: {},  // { uid: selectedIndex }
    flippedTerms: {}
  };

  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state.view = parsed.view || "overview";
          state.quizAnswers = parsed.quizAnswers || {};
          state.flippedTerms = parsed.flippedTerms || {};
        }
      }
    } catch (e) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtRich(s) {
    return escHtml(s).replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
  }

  function fmtParagraphs(str) {
    if (!str) return "";
    return String(str)
      .split(/\n+/)
      .map(function (p) { return "<p>" + fmtRich(p.trim()) + "</p>"; })
      .join("");
  }

  window.renderFrmMath = function (root) {
    if (!root || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(root, {
        delimiters: [
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false,
        strict: false
      });
    } catch (e) {}
  };

  function renderDisplayMath(latex) {
    if (typeof window.katex === "object" && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(latex, { displayMode: true, throwOnError: false, strict: false });
      } catch (e) {}
    }
    return "<code>" + escHtml(latex) + "</code>";
  }

  function getChapter(id) {
    return chapters.find(function (c) { return c.id === id; });
  }

  function getChapterQuestions(id) {
    return (moduleQuizzes[id] || []).concat(allQuestions[id] || []);
  }

  function partColor(part) {
    if (part === 1) return "#4F46E5";
    if (part === 2) return "#0D9488";
    if (part === 3) return "#D97706";
    return "#9333EA";
  }

  function syncBodyTheme(target) {
    var roadmapBtn = document.getElementById("roadmapBtn");
    if (roadmapBtn) roadmapBtn.classList.toggle("active", target === "overview");
    if (target === "overview") {
      document.body.className = "";
      return;
    }
    var ch = getChapter(target);
    document.body.className = ch ? ("part-" + ch.part) : "";
  }

  function buildSidebar() {
    var nav = document.getElementById("sidebarNav");
    if (!nav) return;
    var parts = [
      { id: 1, name: "Part 1 · 流动性基础、杠杆与预警 (R66-70)" },
      { id: 2, name: "Part 2 · 日间监控、压测与应急 (R71-76)" },
      { id: 3, name: "Part 3 · 存贷款、回购与转移定价 (R77-80)" },
      { id: 4, name: "Part 4 · 美元短缺、利率与非流动 (R81-84)" }
    ];
    var html = "";

    parts.forEach(function (pt) {
      html += '<div class="nav-group"><div class="nav-part-hdr part-' + pt.id + '">' +
        '<span class="part-dot p' + pt.id + '"></span><span>' + escHtml(pt.name) + '</span></div>';
      chapters.filter(function (c) { return c.part === pt.id; }).forEach(function (c) {
        var active = state.view === c.id ? " active" : "";
        html += '<button class="nav-item' + active + '" data-nav="' + c.id + '">' +
          '<span class="nav-num">R' + c.id + '</span>' +
          '<span class="nav-title">' + escHtml(c.titleZh.replace(/^R\d+\s*/, "")) + '</span>' +
          '</button>';
      });
      html += '</div>';
    });

    nav.innerHTML = html;
    nav.querySelectorAll("[data-nav]").forEach(function (btn) {
      btn.onclick = function () {
        navigate(Number(btn.getAttribute("data-nav")));
      };
    });
  }

  function renderOverview() {
    var main = document.getElementById("mainContent");
    var mqTotal = chapters.reduce(function (a, c) { return a + (moduleQuizzes[c.id] || []).length; }, 0);
    var qtTotal = chapters.reduce(function (a, c) { return a + (allQuestions[c.id] || []).length; }, 0);

    main.innerHTML =
      '<div class="overview-wrap">' +
      '<div class="overview-hero">' +
      '<div class="hero-kicker">FRM Part II · Book 4 · Liquidity and Treasury Risk Measurement and Management</div>' +
      '<h1>流动性风险——学习路线图</h1>' +
      '<p class="hero-desc"><strong>科目定位与考试权重：</strong>《流动性与资金风险计量及管理》是 GARP 自 2020 年起在 FRM Part II 中单列的五大核心科目之一（对应 Book 4），在二级考试全部 80 道单选题中占权重约 <strong>15%</strong>（约 12 题），覆盖全部 19 个 Reading（R66 至 R84）。2007-2009 全球金融危机以及 2023 年硅谷银行事件反复证明：即便资本充足、资产账面大于负债，一旦短期融资冻结或遭遇集中挤兑，流动性枯竭同样可以迅速击穿一家金融机构。本科目紧扣商业银行司库（Treasury）、资产负债管理（ALM）以及巴塞尔 III 监管实务，是二级中实务关联度极高、最容易通过体系化理解拉开分差的板块。</p>' +
      '<p class="hero-desc"><strong>四大模块脉络与命题特点：</strong>Part 1（R66-70）夯实交易与融资流动性、杠杆效应、EWI 早期预警、证券期限策略与净流动性头寸框架；Part 2（R71-76）聚焦日间流动性监控、现金流期限结构（TSECCF/TSLe/TSAA）、交易商银行挤兑传导、压力测试报告与应急融资计划（CFP）；Part 3（R77-80）深入存款边际定价、非存款融资与 WACC、回购机制与特殊利差以及流动性转移定价（LTP）；Part 4（R81-84）拓展至全球美元短缺与央行互换网络、抛补利率平价（CIP）与跨货币基差、利率敏感/久期缺口以及非流动性资产回报偏差。考试风格兼顾<strong>定性与定量</strong>：定性题重点考查风险传导机制、三道防线治理、监管准则与经典危机案例；定量题高频聚焦清算成本与 LVaR、LCR/NSFR、净流动性与资金结构法、存款 MCR 与 WACC、回购结算价与特殊利差、LTP 或有费用、CIP 远期点数及 IS/久期缺口计算。</p>' +
      '<div class="hero-stats">' +
      '<span class="stat-pill">二级考试权重：约 15%（约 12 / 80 题）</span>' +
      '<span class="stat-pill">考纲范围：4 大模块 · 19 个 Reading（R66-R84）</span>' +
      '<span class="stat-pill">命题重心：定性机制治理 + 定量公式实务</span>' +
      '<span class="stat-pill">本站自测题库：共 ' + (mqTotal + qtTotal) + ' 道章节练习</span>' +
      '</div>' +
      '</div>' +

      '<section class="overview-section">' +
      '<h2>三条系统学习路线建议（按备考目标选择）</h2>' +
      '<div class="roadmap-tracks">' +
      '<div class="track-card" style="border-top-color:#4F46E5"><h3>路线 A：零基础全景通关路线（推荐首轮）</h3><p>循序打通 Part 1 概念与工具底座（R66-70） -&gt; Part 2 监控报告与危机压测（R71-76） -&gt; Part 3 负债定价与回购/LTP（R77-80） -&gt; Part 4 国际流动性、ALM 缺口与非流动资产（R81-84），每章配套互动模拟器与自测题库。</p></div>' +
      '<div class="track-card" style="border-top-color:#D97706"><h3>路线 B：定量计算高分突破路线</h3><p>直击试卷高频计算点：R66 清算成本/LVaR/NSFR -&gt; R67 杠杆效应/经济资产负债表/多日平仓调整 -&gt; R69 税后收益与 TEY -&gt; R70 净流动性与资金结构法 -&gt; R72 TSECCF/TSLe -&gt; R74 压力资产缓冲 -&gt; R77-78 边际成本/AFG/WACC/资金池门槛率 -&gt; R79 回购与特殊利差 -&gt; R80 LTP/WAL/或有费用 -&gt; R82-83 CIP/IS 与久期缺口。</p></div>' +
      '<div class="track-card" style="border-top-color:#9333EA"><h3>路线 C：考前冲刺与判例陷阱速览</h3><p>串联经典危机案例（Northern Rock、Ashanti、MG、1987 黑色星期一、LTCM、雷曼与贝尔斯登、AIG、哈佛捐赠基金）、监管准则（BIS 17 原则、OCC/BCBS/Fed EWI、FSA 报告频次、30 天生存期）与易混辨析（交易 vs 融资流动性、正负反馈、FX Swap vs 跨货币基差互换、三大非流动资产偏差）。</p></div>' +
      '</div>' +
      '</section>' +
      '</div>';

    main.querySelectorAll("[data-jump]").forEach(function (el) {
      el.onclick = function () { navigate(Number(el.getAttribute("data-jump"))); };
    });
    window.renderFrmMath(main);
    if (window.FRM_AI && window.FRM_AI.enhance) window.FRM_AI.enhance(main);
  }

  function renderQuizTable(tbl) {
    var html = '<table class="quiz-table">';
    if (tbl.caption) html += '<caption>' + escHtml(tbl.caption) + '</caption>';
    if (tbl.headers && tbl.headers.length) {
      html += '<thead><tr>' + tbl.headers.map(function (h) { return '<th>' + escHtml(h) + '</th>'; }).join("") + '</tr></thead>';
    }
    html += '<tbody>' + (tbl.rows || []).map(function (row) {
      return '<tr>' + row.map(function (cell) { return '<td>' + escHtml(cell) + '</td>'; }).join("") + '</tr>';
    }).join("") + '</tbody></table>';
    return html;
  }

  function renderChapterQuizHtml(ch) {
    var qs = getChapterQuestions(ch.id);
    if (!qs.length) return '<div class="quiz-card">本章暂无对应题目。</div>';

    var answeredInCh = 0, correctInCh = 0;
    qs.forEach(function (q) {
      if (state.quizAnswers[q.uid] !== undefined) {
        answeredInCh++;
        if (state.quizAnswers[q.uid] === q.answer) correctInCh++;
      }
    });

    var toolbar = '<div class="quiz-toolbar">' +
      '<span class="quiz-summary">共 <strong>' + qs.length + '</strong> 题 · 已答 <strong>' + answeredInCh + '</strong> 题' +
      (answeredInCh ? '（正确 <strong>' + correctInCh + '</strong> 题）' : '') + '</span>' +
      '<button class="pill-btn" id="resetChQuizBtn" type="button">重置本章作答</button>' +
      '</div>';

    var letters = ["A", "B", "C", "D"];
    var cards = qs.map(function (q, idx) {
      var userChoice = state.quizAnswers[q.uid];
      var isDone = userChoice !== undefined;
      var h = '<div class="quiz-card" id="qcard_' + escHtml(q.uid) + '" data-qid="' + escHtml(q.uid) + '">' +
        '<div class="quiz-source-tag">' + escHtml(q.uid) + ' · ' + escHtml(q.subtopic) + '</div>';
      if (q.context) {
        h += '<div class="quiz-context-box">' + fmtParagraphs(q.context) + '</div>';
      }
      if (q.tables && q.tables.length) {
        h += q.tables.map(renderQuizTable).join("");
      }
      h += '<div class="quiz-q"><span class="quiz-num">' + (idx + 1) + '.</span><span>' + fmtRich(q.q) + '</span></div>';
      if (q.image) {
        var imgSrc = figures[q.image] || ("img/" + q.image + ".webp");
        var imgAlt = q.imageCaption || ("题目 " + q.uid + " 配图");
        h += '<div class="quiz-img-wrap" data-fig-id="' + escHtml(q.image) + '" data-qid="' + escHtml(q.uid) + '" data-figsrc="' + escHtml(imgSrc) + '" data-figtitle="' + escHtml(q.uid + " 配图") + '" data-figcap="' + escHtml(imgAlt) + '">' +
          '<img src="' + escHtml(imgSrc) + '" alt="' + escHtml(imgAlt) + '" loading="lazy">' +
          '<div class="quiz-img-hint">点击放大查看原图</div></div>';
      }
      h += '<div class="quiz-opts">' +
        q.options.map(function (opt, oi) {
          var cls = "quiz-opt";
          if (isDone) {
            if (oi === q.answer) cls += " correct";
            else if (oi === userChoice) cls += " wrong";
          }
          return '<button class="' + cls + '" data-uid="' + escHtml(q.uid) + '" data-oi="' + oi + '"' + (isDone ? " disabled" : "") + '>' +
            '<b>' + letters[oi] + '.</b> <span>' + fmtRich(opt) + '</span></button>';
        }).join("") +
        '</div>';
      if (isDone) {
        var ok = userChoice === q.answer;
        h += '<div class="quiz-exp"><b>' + (ok ? "回答正确！" : "回答有误（正确答案：" + letters[q.answer] + "）。") + '</b> ' +
          fmtRich(q.explanation) + '</div>';
      }
      h += '</div>';
      return h;
    }).join("");

    return toolbar + cards;
  }

  function renderChapter(ch) {
    var main = document.getElementById("mainContent");
    var idx = chapters.findIndex(function (c) { return c.id === ch.id; });
    var prev = idx > 0 ? chapters[idx - 1] : null;
    var next = idx < chapters.length - 1 ? chapters[idx + 1] : null;

    var losHtml = (ch.los || []).map(function (lo) {
      return '<div class="lo-item"><span class="lo-id">' + escHtml(lo.id) + '</span><span>' + escHtml(lo.textZh) + '</span></div>';
    }).join("");

    var mmHtml = (ch.mindMapNodes || []).map(function (m) {
      return '<div class="mindmap-node"><h4>' + escHtml(m.title) + '</h4><ul>' +
        m.items.map(function (it) { return '<li>' + fmtRich(it) + '</li>'; }).join("") +
        '</ul></div>';
    }).join("");

    var chainHtml = (ch.causalChain || []).map(function (st, i) {
      return '<div class="causal-step"><div class="causal-badge">' + (i + 1) + '</div>' +
        '<div><div class="causal-title">' + escHtml(st.step) + '</div>' +
        '<div class="causal-detail">' + fmtRich(st.detail) + '</div></div></div>';
    }).join("");

    var secHtml = (ch.sections || []).map(function (sec, si) {
      var kp = (sec.keyPoints || []).map(function (p) { return '<li>' + fmtRich(p) + '</li>'; }).join("");
      var ex = sec.example ? (
        '<div class="example-box"><div class="example-title">实战例题 · ' + escHtml(sec.example.title) + '</div>' +
        '<p><b>已知：</b>' + fmtRich(sec.example.given) + '</p>' +
        '<p><b>解析：</b>' + fmtRich(sec.example.solution) + '</p></div>'
      ) : "";
      var figsHtml = (sec.figures && sec.figures.length) ? (
        '<div class="pdf-fig-grid">' +
        sec.figures.map(function (f) {
          var src = figures[f.id] || ("img/" + f.id + ".webp");
          var badgeCls = f.kind === "original" ? "original" : "generated";
          var badgeTxt = f.kind === "original" ? "教材原图" : "可视化图解";
          return '<figure class="pdf-fig-card" data-fig-id="' + escHtml(f.id) + '" data-sec-idx="' + si + '" data-figsrc="' + escHtml(src) + '" data-figtitle="' + escHtml(f.figNum + " · " + f.titleZh) + '" data-figcap="' + escHtml(f.captionZh) + '">' +
            '<div class="pdf-fig-hdr"><span class="pdf-fig-badge ' + badgeCls + '">' + badgeTxt + '</span><span class="pdf-fig-num">' + escHtml(f.figNum) + '</span></div>' +
            '<img src="' + escHtml(src) + '" alt="' + escHtml(f.titleZh) + '" loading="lazy">' +
            '<figcaption><strong>' + escHtml(f.titleZh) + '</strong><span>' + escHtml(f.captionZh) + '</span></figcaption>' +
            '</figure>';
        }).join("") +
        '</div>'
      ) : "";

      return '<article class="section-card" data-sec-idx="' + si + '">' +
        '<div class="section-hdr"><span class="sec-num">' + escHtml(sec.num) + '</span><div><h3>' + escHtml(sec.titleZh) + '</h3><div class="sec-en">' + escHtml(sec.titleEn) + '</div></div></div>' +
        '<div class="sec-body">' + fmtParagraphs(sec.summary) + '</div>' +
        (kp ? '<div class="kp-box"><b>考纲关键点提炼</b><ul>' + kp + '</ul></div>' : '') +
        (sec.analogy ? '<div class="analogy-box"><b>直觉类比</b><p>' + fmtRich(sec.analogy) + '</p></div>' : '') +
        ex + figsHtml +
        '</article>';
    }).join("");

    var eqHtml = (ch.equations || []).map(function (eq, ei) {
      return '<div class="eq-card" data-ch-id="' + ch.id + '" data-eq-idx="' + ei + '"><div class="eq-name">' + escHtml(eq.name) + '</div>' +
        '<div class="eq-math">' + renderDisplayMath(eq.latex) + '</div>' +
        '<div class="eq-meaning">' + fmtRich(eq.meaning) + '</div></div>';
    }).join("");

    var mythHtml = (ch.misconceptions || []).map(function (m, mi) {
      return '<div class="myth-card" data-myth-idx="' + mi + '"><div class="myth-line">常见误区：' + fmtRich(m.myth) + '</div>' +
        '<div class="reality-line">正解纠偏：' + fmtRich(m.reality) + '</div></div>';
    }).join("");

    var termHtml = (ch.terms || []).map(function (t, ti) {
      var key = ch.id + "_" + ti;
      var flipped = !!state.flippedTerms[key];
      return '<div class="term-card' + (flipped ? " flipped" : "") + '" data-term="' + key + '">' +
        '<div><div class="term-zh">' + escHtml(t.zh) + '</div><div class="term-en">' + escHtml(t.en) + '</div></div>' +
        (flipped ? '<div class="term-def">' + fmtRich(t.def) + '</div>' : '<div class="term-hint">点击翻转查看释义</div>') +
        '</div>';
    }).join("");

    var simObj = sims[ch.id];

    main.innerHTML =
      '<div class="chapter-wrap part-' + ch.part + '">' +
      '<header class="ch-hero">' +
      '<div class="ch-meta-row"><span class="ch-part-pill">' + escHtml(ch.partName) + '</span></div>' +
      '<h1>' + escHtml(ch.titleZh) + '</h1>' +
      '<div class="ch-en-sub">' + escHtml(ch.titleEn) + '</div>' +
      '<div class="big-idea-card"><b>核心主线</b><p>' + fmtRich(ch.bigIdea) + '</p></div>' +
      '<div class="lo-list">' + losHtml + '</div>' +
      '</header>' +

      '<section class="ch-block"><h2 class="block-title">知识结构导图与因果推演</h2>' +
      '<div class="mindmap-grid">' + mmHtml + '</div>' +
      '<div class="causal-chain">' + chainHtml + '</div></section>' +

      (simObj ? '<section class="ch-block"><h2 class="block-title">互动风控与计量模拟器</h2>' +
        '<div class="sim-card"><div class="sim-hdr"><h3>' + escHtml(simObj.title) + '</h3><p>' + escHtml(simObj.subtitle) + '</p></div>' +
        '<div id="simMount"></div></div></section>' : '') +

      '<section class="ch-block"><h2 class="block-title">考纲模块精讲与核心图表</h2>' + secHtml + '</section>' +
      (eqHtml ? '<section class="ch-block"><h2 class="block-title">核心公式与规则（KaTeX）</h2><div class="eq-grid">' + eqHtml + '</div></section>' : '') +
      (mythHtml ? '<section class="ch-block"><h2 class="block-title">高频陷阱与误区排雷</h2><div class="myth-grid">' + mythHtml + '</div></section>' : '') +
      (termHtml ? '<section class="ch-block"><h2 class="block-title">关键术语闪卡</h2><div class="terms-grid">' + termHtml + '</div></section>' : '') +

      '<section class="ch-block" id="quizSection"><h2 class="block-title">章节自我检测</h2>' +
      '<div id="quizMount">' + renderChapterQuizHtml(ch) + '</div></section>' +

      '<footer class="ch-footer-nav">' +
      (prev ? '<button class="nav-page-btn prev" data-jump="' + prev.id + '"><span class="nav-page-dir">上一章</span><span class="nav-page-name">' + escHtml(prev.titleZh) + '</span></button>' : '<span></span>') +
      (next ? '<button class="nav-page-btn next" data-jump="' + next.id + '"><span class="nav-page-dir">下一章</span><span class="nav-page-name">' + escHtml(next.titleZh) + '</span></button>' : '') +
      '</footer>' +
      '</div>';

    if (simObj) {
      var mount = document.getElementById("simMount");
      if (mount) simObj.render(mount);
    }

    main.querySelectorAll("[data-jump]").forEach(function (b) {
      b.onclick = function () { navigate(Number(b.getAttribute("data-jump"))); };
    });

    main.querySelectorAll(".pdf-fig-card").forEach(function (card) {
      card.onclick = function (e) {
        if (e && e.target && e.target.closest && e.target.closest(".ai-ask-btn")) return;
        openFigureModal(card.dataset.figsrc, card.dataset.figtitle, card.dataset.figcap);
      };
    });

    main.querySelectorAll(".term-card").forEach(function (tc) {
      tc.onclick = function () {
        var k = tc.dataset.term;
        state.flippedTerms[k] = !state.flippedTerms[k];
        saveState();
        renderChapter(ch);
      };
    });

    bindQuizEvents(ch);
    window.renderFrmMath(main);
    if (window.FRM_AI && window.FRM_AI.enhance) window.FRM_AI.enhance(main);
  }

  function bindQuizEvents(ch) {
    var qm = document.getElementById("quizMount");
    if (!qm) return;
    qm.querySelectorAll(".quiz-img-wrap").forEach(function (wrap) {
      wrap.onclick = function (e) {
        if (e && e.target && e.target.closest && e.target.closest(".ai-ask-btn")) return;
        openFigureModal(wrap.dataset.figsrc, wrap.dataset.figtitle, wrap.dataset.figcap);
      };
    });
    var resetBtn = document.getElementById("resetChQuizBtn");
    if (resetBtn) {
      resetBtn.onclick = function () {
        getChapterQuestions(ch.id).forEach(function (q) { delete state.quizAnswers[q.uid]; });
        saveState();
        qm.innerHTML = renderChapterQuizHtml(ch);
        bindQuizEvents(ch);
        window.renderFrmMath(qm);
      };
    }
    qm.querySelectorAll(".quiz-opt").forEach(function (btn) {
      btn.onclick = function () {
        var uid = btn.dataset.uid;
        var oi = Number(btn.dataset.oi);
        state.quizAnswers[uid] = oi;
        saveState();
        qm.innerHTML = renderChapterQuizHtml(ch);
        bindQuizEvents(ch);
        window.renderFrmMath(qm);
        var card = document.getElementById("qcard_" + uid);
        if (card) card.scrollIntoView({ block: "nearest" });
      };
    });
    if (window.FRM_AI && window.FRM_AI.enhance) window.FRM_AI.enhance(qm);
  }

  function openModal(title, bodyHtml, onReady) {
    var root = document.getElementById("modalRoot");
    if (!root) return;
    root.innerHTML =
      '<div class="modal-backdrop" id="modalBg">' +
      '<div class="modal-box" role="dialog" aria-modal="true">' +
      '<div class="modal-head"><h2>' + escHtml(title) + '</h2><button class="modal-close" id="modalCloseBtn">关闭</button></div>' +
      '<div class="modal-body">' + bodyHtml + '</div>' +
      '</div></div>';
    document.getElementById("modalCloseBtn").onclick = closeModal;
    document.getElementById("modalBg").onclick = function (e) { if (e.target.id === "modalBg") closeModal(); };
    if (onReady) onReady(root);
    window.renderFrmMath(root);
    if (window.FRM_AI && window.FRM_AI.enhance) window.FRM_AI.enhance(root);
  }

  function closeModal() {
    var root = document.getElementById("modalRoot");
    if (root) root.innerHTML = "";
  }

  function openFigureModal(src, title, cap) {
    var html = '<div style="text-align:center"><img src="' + escHtml(src) + '" alt="' + escHtml(title) + '" style="max-width:100%;height:auto;border-radius:8px;border:1px solid var(--border)"></div>' +
      '<p class="lightbox-cap">' + escHtml(cap) + '</p>';
    openModal(title, html);
  }

  function openFormulasModal() {
    var body = chapters.map(function (c) {
      if (!c.equations || !c.equations.length) return "";
      return '<div style="margin-bottom:18px"><div style="font-weight:800;color:' + partColor(c.part) + ';margin-bottom:8px">' + escHtml(c.titleZh) + '</div>' +
        c.equations.map(function (eq, ei) {
          return '<div class="eq-card" data-ch-id="' + c.id + '" data-eq-idx="' + ei + '" style="margin-bottom:8px"><div class="eq-name">' + escHtml(eq.name) + '</div>' +
            '<div class="eq-math">' + renderDisplayMath(eq.latex) + '</div>' +
            '<div class="eq-meaning">' + fmtRich(eq.meaning) + '</div></div>';
        }).join("") + '</div>';
    }).join("");
    openModal("全书核心公式汇总表（KaTeX）", body);
  }

  function openGlossaryModal() {
    var body = chapters.map(function (c) {
      if (!c.terms || !c.terms.length) return "";
      return '<div style="margin-bottom:14px"><div style="font-weight:800;color:' + partColor(c.part) + ';margin-bottom:6px">' + escHtml(c.titleZh) + '</div>' +
        c.terms.map(function (t) {
          return '<div style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;background:var(--surface-alt)">' +
            '<b>' + escHtml(t.zh) + '</b> <span style="color:var(--ink-subtle);font-size:0.82rem">(' + escHtml(t.en) + ')</span>' +
            '<div style="font-size:0.84rem;margin-top:3px;color:var(--ink-muted)">' + fmtRich(t.def) + '</div></div>';
        }).join("") + '</div>';
    }).join("");
    openModal("流动性与资金风险核心术语中英对照表", body);
  }

  function navigate(target) {
    state.view = target;
    saveState();
    syncBodyTheme(target);
    buildSidebar();
    if (target === "overview") {
      renderOverview();
    } else {
      var ch = getChapter(target);
      if (ch) renderChapter(ch);
      else renderOverview();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.innerWidth <= 960) {
      var sb = document.getElementById("sidebar");
      if (sb) sb.classList.add("collapsed");
    }
  }

  function init() {
    loadState();
    syncBodyTheme(state.view);
    buildSidebar();
    if (state.view === "overview") renderOverview();
    else {
      var ch = getChapter(state.view);
      if (ch) renderChapter(ch);
      else renderOverview();
    }

    var toggleBtn = document.getElementById("sidebarToggle");
    if (toggleBtn) {
      toggleBtn.onclick = function () {
        document.getElementById("sidebar").classList.toggle("collapsed");
      };
    }
    var homeBtn = document.getElementById("brandHome");
    if (homeBtn) homeBtn.onclick = function () { navigate("overview"); };
    var roadmapBtn = document.getElementById("roadmapBtn");
    if (roadmapBtn) roadmapBtn.onclick = function () { navigate("overview"); };
    var eqBtn = document.getElementById("formulasBtn");
    if (eqBtn) eqBtn.onclick = openFormulasModal;
    var glBtn = document.getElementById("glossaryBtn");
    if (glBtn) glBtn.onclick = openGlossaryModal;

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });
  }

  window.FRM_APP = {
    getCurrentChapter: function () {
      return typeof state.view === "number" ? (getChapter(state.view) || null) : null;
    },
    getQuizAnswers: function () {
      return state.quizAnswers;
    },
    getQuestionByUid: function (uid) {
      for (var i = 0; i < chapters.length; i++) {
        var c = chapters[i];
        var mqs = moduleQuizzes[c.id] || [];
        for (var j = 0; j < mqs.length; j++) {
          if (mqs[j].uid === uid) return { chapter: c, question: mqs[j] };
        }
        var qbs = allQuestions[c.id] || [];
        for (var k = 0; k < qbs.length; k++) {
          if (qbs[k].uid === uid) return { chapter: c, question: qbs[k] };
        }
      }
      return null;
    },
    openModal: openModal,
    closeModal: closeModal
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
