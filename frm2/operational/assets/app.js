(function () {
  "use strict";

  var chapters = window.FRM_CHAPTERS || [];
  var moduleQuizzes = window.FRM_MODULE_QUIZZES || {};
  var allQuestions = window.FRM_QUESTIONS || {};
  var sims = window.FRM_SIMULATORS || {};
  var figures = window.FRM_FIGURES || {};

  var STORE_KEY = "frm_oprisk_guide_state_v1";
  var state = {
    view: "overview", // 'overview' | reading id (42..65)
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

  function countTotalQuestions() {
    return chapters.reduce(function (acc, c) { return acc + getChapterQuestions(c.id).length; }, 0);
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
      { id: 1, name: "Part 1 · 治理与核心框架 (R42-48)" },
      { id: 2, name: "Part 2 · 网络安全与合规外包 (R49-55)" },
      { id: 3, name: "Part 3 · 模型、压测与 RAROC (R56-61)" },
      { id: 4, name: "Part 4 · 巴塞尔协议改革体系 (R62-65)" }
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

    main.innerHTML =
      '<div class="overview-wrap">' +
      '<div class="overview-hero">' +
      '<div class="hero-kicker">FRM Part II · Book 3 · Operational Risk and Resilience</div>' +
      '<h1>操作风险——学习路线图</h1>' +
      '<p class="hero-desc"><strong>科目定位与考试权重：</strong>《操作风险与弹性》（Operational Risk and Resilience）是 GARP FRM Part II 的五大核心科目之一（对应 Book 3），在二级考试全部 80 道单选题中占权重约 <strong>20%</strong>（约 16 题），涵盖 R42 至 R65 共 24 个 Reading。与市场风险、信用风险不同，操作风险源于不完善或失效的内部流程、人员、信息系统及外部事件，往往具有低频高损、显著肥尾且难以用常规金融衍生品直接对冲的特征；2008 年金融危机、“伦敦鲸”、Equifax 数据泄露以及近年云外包中断与反洗钱巨额罚单反复印证，操作失控与韧性不足足以在短时间内击穿银行资本与声誉，本科目是二级中知识覆盖最广、案例最密集且串联巴塞尔监管资本体系的核心板块。</p>' +
      '<p class="hero-desc" style="margin-bottom:0"><strong>四大模块脉络与命题特点：</strong>Part 1（R42-48）奠定操作风险治理、“三道防线”、风险识别分类（RCSA、故障树分析与 LDA 损失分布法）、风险报告与经营弹性（冲击容忍度与关键业务映射）框架；Part 2（R49-55）围绕网络安全治理与 Equifax/USAA/Capital One 判例、反洗钱与反恐融资合规（AML/CFT）、金融犯罪执法及第三方/云服务外包风险展开；Part 3（R56-61）深入模型风险管理（SR 11-7 与伦敦鲸/骑士资本/巴克莱案例）、宏观审慎压力测试（SCAP/CCAR/EBA）、RAROC 风险调整绩效评估、经济资本配置及 AI/机器学习风险；Part 4（R62-65）系统梳理《巴塞尔协议 I/II/III》资本监管演进、三大支柱、市场/信用/流动性监管比率（MRC、SVaR、CCB、LCR、NSFR）以及 2017 年巴塞尔 III 最终版改革与操作风险标准化计量法（SMA）。考试风格呈现<strong>定性为主、定量关键拉分</strong>的格局：定性题重点考查治理职责边界、监管原则与经典合规/网安/模型事故复盘；定量题高频聚焦故障树概率、LDA 复合损失、RAROC 与 ARAROC 门槛比较、Basel I 互换 CEM 与 Vasicek IRB、资本缓冲与杠杆率/NSFR、72.5% 输出下限及 SMA（BI/BIC/ILM）累进计算。</p>' +
      '</div>' +

      '<section class="overview-section">' +
      '<h2>三条系统学习路线建议（按备考目标选择）</h2>' +
      '<div class="roadmap-tracks">' +
      '<div class="track-card" style="border-top-color:#4F46E5"><h3>路线 A：基础全景通关路线（推荐首轮）</h3><p>循序打通 R42-48 操作风险治理与弹性底座 -&gt; R49-55 网安/AML/外包案例群 -&gt; R56-61 模型/压测/RAROC -&gt; R62-65 巴塞尔资本全景体系，每章配齐模拟器与章末自我检测。</p></div>' +
      '<div class="track-card" style="border-top-color:#D97706"><h3>路线 B：定量计算高分突破路线</h3><p>直击试卷高频分值定量计算模块：R45 故障树 &amp; LDA 复合分布 -&gt; R59 RAROC / Hurdle Rate / ARAROC -&gt; R62 Basel I CEM 互换、Vasicek IRB 与 BIA 负年剔除 -&gt; R63 MRC/SVaR、CCB 分红锁定、杠杆率与 NSFR -&gt; R64-65 72.5% 下限与 SMA 累进计算。</p></div>' +
      '<div class="track-card" style="border-top-color:#9333EA"><h3>路线 C：考前冲刺与监管案件速览</h3><p>串联全书高频记忆对比与实务判例：三道防线职责（R43）、Equifax/USAA/Capital One/瑞银-德银-摩根大通/伦敦鲸-骑士-巴克莱案例（R50/52/54/55/57）、SCAP/CCAR/EBA 与情景一致性（R58）及 2017 巴塞尔 III 最终版改革（R64-65）。</p></div>' +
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
        '<div class="quiz-source-tag">考点 · ' + escHtml(q.subtopic) + '</div>';
      if (q.context) {
        h += '<div class="quiz-context-box">' + fmtParagraphs(q.context) + '</div>';
      }
      if (q.tables && q.tables.length) {
        h += q.tables.map(renderQuizTable).join("");
      }
      h += '<div class="quiz-q"><span class="quiz-num">' + (idx + 1) + '.</span><span>' + escHtml(q.q) + '</span></div>' +
        '<div class="quiz-opts">' +
        q.options.map(function (opt, oi) {
          var cls = "quiz-opt";
          if (isDone) {
            if (oi === q.answer) cls += " correct";
            else if (oi === userChoice) cls += " wrong";
          }
          return '<button class="' + cls + '" data-uid="' + escHtml(q.uid) + '" data-oi="' + oi + '"' + (isDone ? " disabled" : "") + '>' +
            '<b>' + letters[oi] + '.</b> <span>' + escHtml(opt) + '</span></button>';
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
          return '<figure class="pdf-fig-card" data-figsrc="' + escHtml(src) + '" data-figtitle="' + escHtml(f.figNum + " · " + f.titleZh) + '" data-figcap="' + escHtml(f.captionZh) + '">' +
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
        (sec.analogy ? '<div class="analogy-box"><b>直觉类比</b><p>' + escHtml(sec.analogy) + '</p></div>' : '') +
        ex + figsHtml +
        '</article>';
    }).join("");

    var eqHtml = (ch.equations || []).map(function (eq, ei) {
      return '<div class="eq-card" data-ch-id="' + ch.id + '" data-eq-idx="' + ei + '"><div class="eq-name">' + escHtml(eq.name) + '</div>' +
        '<div class="eq-math">' + renderDisplayMath(eq.latex) + '</div>' +
        '<div class="eq-meaning">' + escHtml(eq.meaning) + '</div></div>';
    }).join("");

    var mythHtml = (ch.misconceptions || []).map(function (m) {
      return '<div class="myth-card"><div class="myth-line">常见误区：' + escHtml(m.myth) + '</div>' +
        '<div class="reality-line">正解纠偏：' + escHtml(m.reality) + '</div></div>';
    }).join("");

    var termHtml = (ch.terms || []).map(function (t, ti) {
      var key = ch.id + "_" + ti;
      var flipped = !!state.flippedTerms[key];
      return '<div class="term-card' + (flipped ? " flipped" : "") + '" data-term="' + key + '">' +
        '<div><div class="term-zh">' + escHtml(t.zh) + '</div><div class="term-en">' + escHtml(t.en) + '</div></div>' +
        (flipped ? '<div class="term-def">' + escHtml(t.def) + '</div>' : '<div class="term-hint">点击翻转查看释义</div>') +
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
            '<div class="eq-meaning">' + escHtml(eq.meaning) + '</div></div>';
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
            '<div style="font-size:0.84rem;margin-top:3px;color:var(--ink-muted)">' + escHtml(t.def) + '</div></div>';
        }).join("") + '</div>';
    }).join("");
    openModal("操作风险核心术语中英对照表", body);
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
