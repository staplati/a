(function () {
  "use strict";

  var OPENROUTER_ENDPOINT = "https:" + "//openrouter.ai/api/v1/chat/completions";
  var MODEL_NAME = "deepseek/deepseek-v4.1-flash-1214:floor";
  var TEMPERATURE = 1;
  var VISION_ENABLED = true;

  // Salted RC4-drop256 payload encrypted with SHA-256(seed + salt)
  var ENC_PAYLOAD = "xL0SluG4+o96MZ14HXx8mM6CmGzefcw4L3j4kaz7oQ/F0Tn7ooLuzVyFTTNaF4HogCrdG0hjfpS7/PKxEBRbysF5mKbO03VNX50ZWIDK1TZdlnprKMmyKVE=";
  var SEED_A = "FRM2::LiqRisk::";
  var SEED_B = "Guide::OpenRouter::v1";

  var SPARKLE_SVG =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">' +
    '<path d="M12 2L14.2 8.2L20.5 10.5L14.2 12.8L12 19L9.8 12.8L3.5 10.5L9.8 8.2L12 2Z" fill="currentColor"/>' +
    '<path d="M19 15L19.9 17.5L22.5 18.4L19.9 19.3L19 21.8L18.1 19.3L15.5 18.4L18.1 17.5L19 15Z" fill="currentColor" opacity="0.82"/>' +
    "</svg>";

  var SYSTEM_PROMPT =
    "你是精通 FRM Part II《风险管理与投资管理 & 金融市场当前热点》（Risk Management and Investment Management & Current Issues in Financial Markets）的资深金融风险导师。" +
    "请使用清晰、结构化、直击本质的中文回答，兼顾金融直觉、组合管理、因子投资、对冲基金尽调、宏观政策、AI 金融、私募信贷、加密监管与数字韧性实务场景与 GARP 二级考纲高频考点。" +
    "所有数学公式、变量、希腊字母、上下标与不等式均必须使用 KaTeX LaTeX 格式（行内 \\(...\\) 或独立公式 \\[...\\]），不要直接使用原始 Unicode 数学符号。" +
    "排版简洁紧凑，善用小标题、要点列表与必要表格，杜绝空话套话。";

  var DEFAULT_PROMPTS = {
    paragraph:
      "我正在学习 FRM Part II【{{chapter}}】。\n" +
      "上下文信息：\n{{context}}\n\n" +
      "请精讲以下段落/要点：\n{{target}}\n\n" +
      "请严格按以下结构回答：\n" +
      "1. **一句话总结**：用最通俗的大白话点透核心结论；\n" +
      "2. **机制与直觉**：拆解背后的金融逻辑与因果传导链条，并举 1 个简短的真实的组合管理、对冲基金、2023 银行危机或金融市场案例帮助记忆；\n" +
      "3. **考纲与陷阱**：指出 FRM Part II 中关于这段内容的常见定性命题角度、关键词以及最容易混淆的概念对比。",
    formula:
      "我正在学习 FRM Part II【{{chapter}}】的核心公式。\n" +
      "上下文信息：\n{{context}}\n\n" +
      "目标公式与说明：\n{{target}}\n\n" +
      "请严格按以下结构精讲：\n" +
      "1. **符号逐项拆解**：用简洁列表或表格说明公式中每个变量/参数的含义、单位与正负号方向；\n" +
      "2. **金融直觉与来源**：解释为什么公式长这样、各项之间的经济权衡关系；\n" +
      "3. **极简数字算例**：自拟 1 组简单数字代入演示完整计算步骤（全部使用 LaTeX）；\n" +
      "4. **考场高频陷阱**：总结该公式的适用前提、常见变形（如年化/天数基准/百分数与小数）及计算易错点。",
    question:
      "我正在练习一道 FRM Part II【{{chapter}}】自测题，请直接给出完整解析（包含正确答案）。\n" +
      "{{extra}}\n\n" +
      "完整题目资料：\n{{target}}\n\n" +
      "请严格按以下结构解析：\n" +
      "1. **正确答案与考点**：开篇直接给出正确选项及本题核心考查知识点；\n" +
      "2. **推导与计算过程**：给出清晰、严谨的逐步逻辑推导或定量计算（全部公式使用 LaTeX）；\n" +
      "3. **干扰项逐一排雷**：分别说明其余三个选项错在哪里；\n" +
      "4. **错因诊断**（仅当资料显示我已作答且答错时）：精准指出我选错的思维误区；\n" +
      "5. **考场速记**：用一句话总结做这类题的快速判断口诀。"
  };

  // Minimal pure-JS SHA-256 returning 32-byte array (works synchronously offline and online)
  function sha256Bytes(bytes) {
    var K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    function rotr(n, x) { return (x >>> n) | (x << (32 - n)); }
    var H = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ];
    var msg = bytes.slice();
    var bitLen = msg.length * 8;
    msg.push(0x80);
    while ((msg.length % 64) !== 56) msg.push(0);
    var hi = Math.floor(bitLen / 0x100000000);
    var lo = bitLen >>> 0;
    msg.push((hi >>> 24) & 0xff, (hi >>> 16) & 0xff, (hi >>> 8) & 0xff, hi & 0xff);
    msg.push((lo >>> 24) & 0xff, (lo >>> 16) & 0xff, (lo >>> 8) & 0xff, lo & 0xff);

    var w = new Array(64);
    for (var off = 0; off < msg.length; off += 64) {
      for (var t = 0; t < 16; t++) {
        w[t] = ((msg[off + t * 4] << 24) | (msg[off + t * 4 + 1] << 16) | (msg[off + t * 4 + 2] << 8) | msg[off + t * 4 + 3]) >>> 0;
      }
      for (var t2 = 16; t2 < 64; t2++) {
        var s0 = rotr(7, w[t2 - 15]) ^ rotr(18, w[t2 - 15]) ^ (w[t2 - 15] >>> 3);
        var s1 = rotr(17, w[t2 - 2]) ^ rotr(19, w[t2 - 2]) ^ (w[t2 - 2] >>> 10);
        w[t2] = (w[t2 - 16] + s0 + w[t2 - 7] + s1) >>> 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (var k = 0; k < 64; k++) {
        var S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
        var ch = (e & f) ^ ((~e) & g);
        var tmp1 = (h + S1 + ch + K[k] + w[k]) >>> 0;
        var S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var tmp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + tmp1) >>> 0;
        d = c; c = b; b = a; a = (tmp1 + tmp2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
      H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
      H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    var out = [];
    for (var hi2 = 0; hi2 < 8; hi2++) {
      out.push((H[hi2] >>> 24) & 0xff, (H[hi2] >>> 16) & 0xff, (H[hi2] >>> 8) & 0xff, H[hi2] & 0xff);
    }
    return out;
  }

  function decodeBase64ToBytes(b64) {
    var bin = typeof atob === "function" ? atob(b64) : Buffer.from(b64, "base64").toString("binary");
    var arr = new Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i) & 0xff;
    return arr;
  }

  function strToAsciiBytes(s) {
    var arr = [];
    for (var i = 0; i < s.length; i++) arr.push(s.charCodeAt(i) & 0xff);
    return arr;
  }

  function decryptApiKey() {
    var raw = decodeBase64ToBytes(ENC_PAYLOAD);
    var salt = raw.slice(0, 16);
    var ct = raw.slice(16);
    var key = sha256Bytes(strToAsciiBytes(SEED_A + SEED_B).concat(salt));
    var S = new Array(256);
    for (var n = 0; n < 256; n++) S[n] = n;
    var j = 0;
    for (var i = 0; i < 256; i++) {
      j = (j + S[i] + key[i % key.length]) & 0xff;
      var tmp = S[i]; S[i] = S[j]; S[j] = tmp;
    }
    i = 0; j = 0;
    for (var d = 0; d < 256; d++) {
      i = (i + 1) & 0xff;
      j = (j + S[i]) & 0xff;
      var t0 = S[i]; S[i] = S[j]; S[j] = t0;
    }
    var out = "";
    for (var p = 0; p < ct.length; p++) {
      i = (i + 1) & 0xff;
      j = (j + S[i]) & 0xff;
      var t1 = S[i]; S[i] = S[j]; S[j] = t1;
      out += String.fromCharCode(ct[p] ^ S[(S[i] + S[j]) & 0xff]);
    }
    return out;
  }

  var state = {
    open: false,
    streaming: false,
    abortCtrl: null,
    activeHostEl: null,
    lastRequest: null, // { type, info, promptText, preview, imageUrl, note }
    answerText: "",
    isError: false
  };

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fillTemplate(tpl, vars) {
    return String(tpl || "").replace(/\{\{(chapter|context|target|extra)\}\}/g, function (_, k) {
      return vars[k] != null ? String(vars[k]) : "";
    });
  }

  function extractNodeTextWithLatex(node) {
    if (!node) return "";
    var clone = node.cloneNode(true);
    if (clone.querySelectorAll) {
      clone.querySelectorAll(".ai-ask-btn").forEach(function (b) {
        if (b.parentNode) b.parentNode.removeChild(b);
      });
      clone.querySelectorAll(".katex-display").forEach(function (kd) {
        var ann = kd.querySelector("annotation");
        var tex = ann ? ann.textContent : kd.textContent;
        var span = document.createTextNode(" \\[" + tex + "\\] ");
        if (kd.parentNode) kd.parentNode.replaceChild(span, kd);
      });
      clone.querySelectorAll(".katex").forEach(function (kn) {
        var ann = kn.querySelector("annotation");
        var tex = ann ? ann.textContent : kn.textContent;
        var span = document.createTextNode(" \\(" + tex + "\\) ");
        if (kn.parentNode) kn.parentNode.replaceChild(span, kn);
      });
    }
    return String(clone.textContent || "").replace(/\s+/g, " ").trim();
  }

  function getChapterTitle(chOverride) {
    if (chOverride && chOverride.titleZh) return chOverride.titleZh;
    var cur = window.FRM_APP && window.FRM_APP.getCurrentChapter ? window.FRM_APP.getCurrentChapter() : null;
    return cur ? cur.titleZh : "FRM Part II 投资管理与当前金融热点 · 学习路线图";
  }

  function getSectionContext(el) {
    var cur = window.FRM_APP && window.FRM_APP.getCurrentChapter ? window.FRM_APP.getCurrentChapter() : null;
    var secEl = el && el.closest ? el.closest(".section-card") : null;
    if (cur && secEl && secEl.dataset.secIdx !== undefined) {
      var sec = (cur.sections || [])[Number(secEl.dataset.secIdx)];
      if (sec) {
        return "核心主线：" + (cur.bigIdea || "") + "\n当前小节：" + sec.num + " " + sec.titleZh + " (" + sec.titleEn + ")\n本节概述：" + (sec.summary || "").slice(0, 600);
      }
    }
    if (cur) return "核心主线：" + (cur.bigIdea || "");
    return "当前位于 FRM Part II Book 5《风险管理与投资管理 & 金融市场当前热点》学习路线图总览页。";
  }

  function renderMathInAi(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "\\[", right: "\\]", display: true },
          { left: "$$", right: "$$", display: true },
          { left: "\\(", right: "\\)", display: false },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: false
      });
    } catch (e) {}
  }

  function renderMarkdownSafe(mdText) {
    var raw = String(mdText || "");
    var tokens = [];
    function stash(val) {
      var idx = tokens.length;
      tokens.push(val);
      return "@@AI_MATH_" + idx + "@@";
    }
    var s = raw
      .replace(/```([\w-]*)\n([\s\S]*?)```/g, function (_, lang, code) {
        return stash('<pre class="ai-code"><code>' + escHtml(code.replace(/\n$/, "")) + "</code></pre>");
      })
      .replace(/\\\[[\s\S]*?\\\]/g, stash)
      .replace(/\$\$[\s\S]*?\$\$/g, stash)
      .replace(/\\\([\s\S]*?\\\)/g, stash)
      .replace(/\$(?!\s)([^$\n]{1,180}?)(?!\s)\$/g, stash);

    s = escHtml(s);
    s = s.replace(/`([^`\n]+)`/g, "<code>$1</code>");
    s = s.replace(/^####\s+(.+)$/gm, "<h4>$1</h4>");
    s = s.replace(/^###\s+(.+)$/gm, "<h4>$1</h4>");
    s = s.replace(/^##\s+(.+)$/gm, "<h3>$1</h3>");
    s = s.replace(/^#\s+(.+)$/gm, "<h3>$1</h3>");
    s = s.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");

    var lines = s.split("\n");
    var out = [];
    var i = 0;
    while (i < lines.length) {
      var line = lines[i].trim();
      if (!line) { i++; continue; }
      if (/^<(h3|h4)>/.test(line) || /^@@AI_MATH_\d+@@$/.test(line)) {
        out.push(line); i++; continue;
      }
      if (/^\|.+\|$/.test(line) && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
        var hdrs = line.slice(1, -1).split("|").map(function (c) { return "<th>" + c.trim() + "</th>"; }).join("");
        i += 2;
        var rows = [];
        while (i < lines.length && /^\|.+\|$/.test(lines[i].trim())) {
          var cells = lines[i].trim().slice(1, -1).split("|").map(function (c) { return "<td>" + c.trim() + "</td>"; }).join("");
          rows.push("<tr>" + cells + "</tr>");
          i++;
        }
        out.push('<div class="ai-table-wrap"><table class="ai-table"><thead><tr>' + hdrs + "</tr></thead><tbody>" + rows.join("") + "</tbody></table></div>");
        continue;
      }
      if (/^[-*]\s+/.test(line)) {
        var uItems = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          uItems.push("<li>" + lines[i].trim().replace(/^[-*]\s+/, "") + "</li>");
          i++;
        }
        out.push("<ul>" + uItems.join("") + "</ul>");
        continue;
      }
      if (/^\d+\.\s+/.test(line)) {
        var oItems = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          oItems.push("<li>" + lines[i].trim().replace(/^\d+\.\s+/, "") + "</li>");
          i++;
        }
        out.push("<ol>" + oItems.join("") + "</ol>");
        continue;
      }
      var pLines = [line];
      i++;
      while (i < lines.length) {
        var nxt = lines[i].trim();
        if (!nxt || /^<(h3|h4)>/.test(nxt) || /^[-*]\s+/.test(nxt) || /^\d+\.\s+/.test(nxt) || /^\|.+\|$/.test(nxt) || /^@@AI_MATH_\d+@@$/.test(nxt)) break;
        pLines.push(nxt);
        i++;
      }
      out.push("<p>" + pLines.join("<br>") + "</p>");
    }

    return out.join("").replace(/@@AI_MATH_(\d+)@@/g, function (_, idx) {
      var val = tokens[Number(idx)] || "";
      if (val.indexOf('<pre class="ai-code">') === 0) return val;
      return escHtml(val);
    });
  }

  function formatQuizTablesAsMarkdown(tables) {
    if (!tables || !tables.length) return "";
    return tables.map(function (t) {
      var lines = [];
      if (t.caption) lines.push("表格：" + t.caption);
      if (t.headers && t.headers.length) {
        lines.push("| " + t.headers.join(" | ") + " |");
        lines.push("| " + t.headers.map(function () { return "---"; }).join(" | ") + " |");
      }
      (t.rows || []).forEach(function (r) {
        lines.push("| " + r.join(" | ") + " |");
      });
      return lines.join("\n");
    }).join("\n\n");
  }

  function buildPromptPayload(type, info) {
    var tpl = DEFAULT_PROMPTS[type] || "";
    return fillTemplate(tpl, {
      chapter: info.chapter || getChapterTitle(),
      context: info.context || "",
      target: info.target || "",
      extra: info.extra || ""
    });
  }

  function buildQuestionInfo(uid) {
    if (!window.FRM_APP || !window.FRM_APP.getQuestionByUid) return null;
    var found = window.FRM_APP.getQuestionByUid(uid);
    if (!found) return null;
    var ch = found.chapter;
    var q = found.question;
    var letters = ["A", "B", "C", "D"];
    var answers = window.FRM_APP.getQuizAnswers ? window.FRM_APP.getQuizAnswers() : {};
    var userChoice = answers[q.uid];

    var parts = [];
    parts.push("题号：" + q.uid + "（考点：" + (q.subtopic || "") + "）");
    if (q.context) parts.push("背景陈述：\n" + q.context);
    if (q.tables && q.tables.length) parts.push(formatQuizTablesAsMarkdown(q.tables));
    parts.push("题干：" + q.q);
    if (q.imageCaption) parts.push("题目配图说明：" + q.imageCaption);
    parts.push("选项：\n" + (q.options || []).map(function (o, i) { return letters[i] + ". " + o; }).join("\n"));
    parts.push("官方正确答案：" + letters[q.answer]);
    parts.push("参考解析：" + (q.explanation || ""));

    var extra = userChoice !== undefined
      ? ("用户实际作答：" + letters[userChoice] + (userChoice === q.answer ? "（已答对）" : "（已答错，请重点剖析该干扰项误区）"))
      : "用户尚未作答本题，请直接给出完整解析与正确答案。";

    return {
      chapter: ch.titleZh,
      context: "所属章节核心主线：" + (ch.bigIdea || ""),
      target: parts.join("\n\n"),
      extra: extra,
      imageSrc: q.image ? ((window.FRM_FIGURES && window.FRM_FIGURES[q.image]) || ("img/" + q.image + ".webp")) : "",
      label: "题目 " + q.uid
    };
  }

  function convertImageUrlToJpegDataUrl(imgSrc) {
    return fetch(imgSrc)
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.blob();
      })
      .then(function (blob) {
        return new Promise(function (resolve, reject) {
          var objUrl = URL.createObjectURL(blob);
          var img = new Image();
          img.onload = function () {
            try {
              var maxDim = 1400;
              var w = img.naturalWidth || img.width;
              var h = img.naturalHeight || img.height;
              if (w > maxDim || h > maxDim) {
                var ratio = Math.min(maxDim / w, maxDim / h);
                w = Math.round(w * ratio);
                h = Math.round(h * ratio);
              }
              var canvas = document.createElement("canvas");
              canvas.width = w;
              canvas.height = h;
              var ctx = canvas.getContext("2d");
              ctx.fillStyle = "#FFFFFF";
              ctx.fillRect(0, 0, w, h);
              ctx.drawImage(img, 0, 0, w, h);
              URL.revokeObjectURL(objUrl);
              resolve(canvas.toDataURL("image/jpeg", 0.88));
            } catch (err) {
              URL.revokeObjectURL(objUrl);
              reject(err);
            }
          };
          img.onerror = function () {
            URL.revokeObjectURL(objUrl);
            reject(new Error("图片解码失败"));
          };
          img.src = objUrl;
        });
      });
  }

  // === Active Host Highlight ===
  function clearActiveHighlight() {
    if (state.activeHostEl && state.activeHostEl.classList) {
      state.activeHostEl.classList.remove("ai-active-target");
    }
    state.activeHostEl = null;
  }

  function setActiveHighlight(el) {
    clearActiveHighlight();
    if (el && el.classList) {
      el.classList.add("ai-active-target");
      state.activeHostEl = el;
    }
  }

  // === Redesigned Single-Shot Explanation Sheet ===
  function ensureDrawerDom() {
    var root = document.getElementById("aiDrawerRoot");
    if (!root) return null;
    if (document.getElementById("aiDrawer")) return root;
    root.innerHTML =
      '<div class="ai-drawer-backdrop" id="aiDrawerBackdrop" hidden></div>' +
      '<aside class="ai-sheet" id="aiDrawer" role="dialog" aria-label="AI 精讲" hidden>' +
      '<div class="ai-sheet-handle" aria-hidden="true"><span></span></div>' +
      '<div class="ai-sheet-head">' +
      '<div class="ai-sheet-title-wrap">' +
      '<span class="ai-sheet-badge">' + SPARKLE_SVG + "</span>" +
      '<div class="ai-sheet-title-col">' +
      '<div class="ai-sheet-title-row">' +
      '<span class="ai-sheet-title" id="aiSheetTitle">AI 精讲</span>' +
      '<span class="ai-sheet-pill" id="aiSheetPill" hidden></span>' +
      "</div>" +
      '<div class="ai-sheet-sub" id="aiSheetSub">点击星标图标获取精讲</div>' +
      "</div></div>" +
      '<button class="ai-close-btn" id="aiCloseBtn" type="button" aria-label="关闭" title="关闭">&times;</button>' +
      "</div>" +
      '<details class="ai-target-strip" id="aiTargetStrip" hidden>' +
      '<summary class="ai-target-summary">' +
      '<span class="ai-target-tag">当前内容</span>' +
      '<span class="ai-target-preview" id="aiTargetPreview"></span>' +
      '<span class="ai-target-caret" aria-hidden="true">展开</span>' +
      "</summary>" +
      '<div class="ai-target-full" id="aiTargetFull"></div>' +
      "</details>" +
      '<div class="ai-sheet-body" id="aiAnswerBody"></div>' +
      '<div class="ai-sheet-foot" id="aiSheetFoot">' +
      '<div class="ai-stream-state" id="aiStreamState" hidden>' +
      '<span class="ai-pulse-dot"></span><span>AI 正在生成精讲...</span>' +
      '<button class="ai-foot-btn danger" id="aiStopBtn" type="button">停止生成</button>' +
      "</div>" +
      '<div class="ai-idle-actions" id="aiIdleActions">' +
      '<button class="ai-foot-btn" id="aiRegenBtn" type="button" hidden>重新生成</button>' +
      '<button class="ai-foot-btn" id="aiCopyBtn" type="button" hidden>复制内容</button>' +
      '<button class="ai-foot-btn primary" id="aiFootCloseBtn" type="button">完成阅读</button>' +
      "</div>" +
      "</div>" +
      "</aside>";

    document.getElementById("aiDrawerBackdrop").onclick = closeDrawer;
    document.getElementById("aiCloseBtn").onclick = closeDrawer;
    document.getElementById("aiFootCloseBtn").onclick = closeDrawer;
    document.getElementById("aiStopBtn").onclick = stopStreaming;
    document.getElementById("aiRegenBtn").onclick = function () {
      if (state.lastRequest) executeRequest(state.lastRequest);
    };
    document.getElementById("aiCopyBtn").onclick = copyAnswerText;
    return root;
  }

  function copyAnswerText() {
    var btn = document.getElementById("aiCopyBtn");
    var text = state.answerText || "";
    if (!text) return;
    function flashDone() {
      if (!btn) return;
      btn.textContent = "已复制";
      btn.classList.add("copied");
      setTimeout(function () {
        if (btn) {
          btn.textContent = "复制内容";
          btn.classList.remove("copied");
        }
      }, 1500);
    }
    if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(flashDone).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
    function fallbackCopy() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        flashDone();
      } catch (e) {}
    }
  }

  function syncFooterControls() {
    var streamState = document.getElementById("aiStreamState");
    var idleActions = document.getElementById("aiIdleActions");
    var regenBtn = document.getElementById("aiRegenBtn");
    var copyBtn = document.getElementById("aiCopyBtn");
    if (streamState) streamState.hidden = !state.streaming;
    if (idleActions) idleActions.hidden = state.streaming;
    if (regenBtn) regenBtn.hidden = !state.lastRequest;
    if (copyBtn) copyBtn.hidden = !state.answerText || state.isError;
  }

  function renderSheetView() {
    var titleEl = document.getElementById("aiSheetTitle");
    var pillEl = document.getElementById("aiSheetPill");
    var subEl = document.getElementById("aiSheetSub");
    var stripEl = document.getElementById("aiTargetStrip");
    var prevEl = document.getElementById("aiTargetPreview");
    var fullEl = document.getElementById("aiTargetFull");
    var bodyEl = document.getElementById("aiAnswerBody");

    var req = state.lastRequest;
    if (!req) {
      if (titleEl) titleEl.textContent = "AI 精讲";
      if (pillEl) pillEl.hidden = true;
      if (subEl) subEl.textContent = "一键获取通俗讲解、公式算例与完整题解";
      if (stripEl) stripEl.hidden = true;
      if (bodyEl) {
        bodyEl.innerHTML =
          '<div class="ai-empty">' +
          '<div class="ai-empty-icon">' + SPARKLE_SVG + "</div>" +
          "<b>点击星标图标，一键获取精讲</b>" +
          "<p>在任意 <strong>段落、公式或题目</strong> 旁点击紫色星标图标，即可在此处查看流式生成的 AI 精讲与 KaTeX 公式推导。</p>" +
          "</div>";
      }
      syncFooterControls();
      return;
    }

    var pillMap = { paragraph: "段落", formula: "公式", question: "题目" };
    if (titleEl) titleEl.textContent = req.info.label || "AI 精讲";
    if (pillEl) {
      pillEl.textContent = pillMap[req.type] || "";
      pillEl.hidden = !pillMap[req.type];
    }
    if (subEl) subEl.textContent = (req.info.chapter || "").replace(/^R\d+\s*/, "").slice(0, 26) || "FRM Part II 信用风险计量与管理";

    if (stripEl) {
      stripEl.hidden = false;
      stripEl.open = false;
      if (prevEl) prevEl.textContent = req.preview || "";
      if (fullEl) {
        fullEl.innerHTML =
          (req.imageUrl ? '<div class="ai-target-img"><img src="' + escHtml(req.imageUrl) + '" alt="题目配图"></div>' : "") +
          '<div class="ai-target-text">' + renderMarkdownSafe(req.info.target || "") + "</div>" +
          (req.note ? '<div class="ai-status-note">' + escHtml(req.note) + "</div>" : "");
        renderMathInAi(fullEl);
      }
    }

    renderAnswerBody();
    syncFooterControls();
  }

  function renderAnswerBody() {
    var bodyEl = document.getElementById("aiAnswerBody");
    if (!bodyEl) return;
    if (!state.answerText && state.streaming) {
      bodyEl.innerHTML =
        '<div class="ai-skeleton" aria-label="正在生成">' +
        '<div class="ai-skel-line w80"></div>' +
        '<div class="ai-skel-line w100"></div>' +
        '<div class="ai-skel-line w92"></div>' +
        '<div class="ai-skel-line w65"></div>' +
        '<div class="ai-skel-line w95"></div>' +
        '<div class="ai-skel-line w70"></div>' +
        "</div>";
      return;
    }
    bodyEl.className = state.isError ? "ai-sheet-body is-error" : "ai-sheet-body";
    bodyEl.innerHTML = renderMarkdownSafe(state.answerText);
    renderMathInAi(bodyEl);
  }

  function openDrawer() {
    ensureDrawerDom();
    var sheet = document.getElementById("aiDrawer");
    var bg = document.getElementById("aiDrawerBackdrop");
    if (!sheet) return;
    state.open = true;
    sheet.hidden = false;
    if (bg) bg.hidden = false;
    document.body.classList.add("ai-sheet-open");
    renderSheetView();
  }

  function closeDrawer() {
    var sheet = document.getElementById("aiDrawer");
    var bg = document.getElementById("aiDrawerBackdrop");
    state.open = false;
    if (sheet) sheet.hidden = true;
    if (bg) bg.hidden = true;
    document.body.classList.remove("ai-sheet-open");
    clearActiveHighlight();
  }

  function stopStreaming() {
    if (state.abortCtrl) {
      try { state.abortCtrl.abort(); } catch (e) {}
      state.abortCtrl = null;
    }
    state.streaming = false;
    syncFooterControls();
  }

  function executeRequest(req) {
    stopStreaming();
    state.streaming = true;
    state.answerText = "";
    state.isError = false;
    state.abortCtrl = new AbortController();
    openDrawer();

    function send(apiContent, note, imgUrl) {
      req.note = note || "";
      req.imageUrl = imgUrl || "";
      renderSheetView();

      var headers = {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + decryptApiKey(),
        "X-Title": "FRM II Credit Risk Visual Guide"
      };
      if (window.location && /^https?:/i.test(window.location.protocol || "")) {
        headers["HTTP-Referer"] = window.location.origin + window.location.pathname;
      }

      var payload = {
        model: MODEL_NAME,
        temperature: TEMPERATURE,
        stream: true,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: apiContent }
        ]
      };

      var bodyEl = document.getElementById("aiAnswerBody");
      var acc = "";
      fetch(OPENROUTER_ENDPOINT, {
        method: "POST",
        headers: headers,
        body: JSON.stringify(payload),
        signal: state.abortCtrl.signal
      })
        .then(function (res) {
          if (!res.ok) {
            return res.text().then(function (txt) {
              throw new Error("OpenRouter 返回错误 (" + res.status + ")：" + txt.slice(0, 300));
            });
          }
          var ctype = res.headers.get("content-type") || "";
          if (ctype.indexOf("application/json") !== -1 || !res.body) {
            return res.json().then(function (data) {
              var content = (data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "";
              acc = content || "（接口未返回正文内容）";
              state.answerText = acc;
              renderAnswerBody();
            });
          }
          var reader = res.body.getReader();
          var decoder = new TextDecoder("utf-8");
          var buf = "";
          function pump() {
            return reader.read().then(function (result) {
              if (result.done) return;
              buf += decoder.decode(result.value, { stream: true });
              var lines = buf.split(/\r?\n/);
              buf = lines.pop() || "";
              for (var i = 0; i < lines.length; i++) {
                var ln = lines[i].trim();
                if (!ln || ln.indexOf("data:") !== 0) continue;
                var dataStr = ln.slice(5).trim();
                if (dataStr === "[DONE]") continue;
                try {
                  var parsed = JSON.parse(dataStr);
                  var delta = parsed && parsed.choices && parsed.choices[0] && parsed.choices[0].delta && parsed.choices[0].delta.content;
                  if (typeof delta === "string" && delta) {
                    acc += delta;
                    state.answerText = acc;
                    var nearBottom = bodyEl ? (bodyEl.scrollHeight - bodyEl.scrollTop - bodyEl.clientHeight < 90) : false;
                    renderAnswerBody();
                    if (bodyEl && nearBottom) bodyEl.scrollTop = bodyEl.scrollHeight;
                  }
                } catch (err) {}
              }
              return pump();
            });
          }
          return pump();
        })
        .catch(function (err) {
          if (err && err.name === "AbortError") {
            state.answerText = acc ? (acc + "\n\n*（已手动停止生成）*") : "已停止生成，可点击下方「重新生成」。";
            state.isError = false;
          } else {
            state.answerText = "请求失败：" + ((err && err.message) || String(err));
            state.isError = true;
          }
          renderAnswerBody();
        })
        .finally(function () {
          state.streaming = false;
          state.abortCtrl = null;
          syncFooterControls();
        });
    }

    if (req.info.imageSrc && VISION_ENABLED) {
      convertImageUrlToJpegDataUrl(req.info.imageSrc)
        .then(function (dataUrl) {
          send([
            { type: "text", text: req.promptText },
            { type: "image_url", image_url: { url: dataUrl } }
          ], "已附带题目配图", req.info.imageSrc);
        })
        .catch(function () {
          send(req.promptText, "");
        });
    } else {
      send(req.promptText, "");
    }
  }

  function triggerExplain(type, info, hostEl) {
    setActiveHighlight(hostEl);
    var promptText = buildPromptPayload(type, info);
    var preview = info.preview || (info.target ? info.target.replace(/\s+/g, " ").slice(0, 90) : "");
    state.lastRequest = {
      type: type,
      info: info,
      promptText: promptText,
      preview: preview,
      imageUrl: "",
      note: ""
    };
    executeRequest(state.lastRequest);
  }

  // === Only 3 Always-Visible Icon Injectors (段落 / 公式 / 问题) ===
  function makeAskIconBtn(cls, title, onClick) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "ai-ask-btn " + cls;
    b.title = title;
    b.setAttribute("aria-label", title);
    b.innerHTML = SPARKLE_SVG;
    b.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      onClick();
    });
    return b;
  }

  function markDone(el) {
    if (!el || el.dataset.aiReady === "1") return false;
    el.dataset.aiReady = "1";
    return true;
  }

  function enhance(root) {
    if (!root || !root.querySelectorAll) return;

    // 1. 公式 (.eq-card, chapter & formulas modal)
    root.querySelectorAll(".eq-card").forEach(function (card) {
      if (!markDone(card)) return;
      var chId = Number(card.dataset.chId);
      var eqIdx = Number(card.dataset.eqIdx);
      card.classList.add("ai-host");
      card.appendChild(makeAskIconBtn("ai-card-btn", "AI 精讲公式", function () {
        var ch = (window.FRM_CHAPTERS || []).find(function (c) { return c.id === chId; });
        var eq = ch && (ch.equations || [])[eqIdx];
        if (!eq) return;
        triggerExplain("formula", {
          chapter: ch.titleZh,
          context: "核心主线：" + (ch.bigIdea || ""),
          target: "公式名称：" + eq.name + "\n\n\\[" + eq.latex + "\\]\n\n" + (eq.meaning || ""),
          preview: eq.name,
          label: "公式精讲"
        }, card);
      }));
    });

    // 2. 问题 (.quiz-card)
    root.querySelectorAll(".quiz-card").forEach(function (card) {
      if (!markDone(card)) return;
      var uid = card.dataset.qid;
      if (!uid) return;
      var tag = card.querySelector(".quiz-source-tag");
      var btn = makeAskIconBtn("ai-quiz-btn", "AI 完整解析（含答案）", function () {
        var info = buildQuestionInfo(uid);
        if (!info) return;
        info.preview = uid + " · " + (info.target.split("\n")[0] || "");
        triggerExplain("question", info, card);
      });
      if (tag) {
        tag.classList.add("ai-tag-row");
        tag.appendChild(btn);
      } else {
        card.classList.add("ai-host");
        card.appendChild(btn);
      }
    });

    // 3. 段落 (.big-idea-card, 正文段落, 要点, 类比, 例题, 误区, 总览卡片)
    var paraSelectors = ".big-idea-card, .sec-body p, .kp-box li, .analogy-box, .example-box, .myth-card, .overview-hero .hero-desc, .track-card";
    root.querySelectorAll(paraSelectors).forEach(function (el) {
      if (!markDone(el)) return;
      var text = extractNodeTextWithLatex(el);
      if (!text || text.length < 10) return;
      el.classList.add("ai-para-host");
      el.appendChild(makeAskIconBtn("ai-para-btn", "AI 精讲本段", function () {
        var fresh = extractNodeTextWithLatex(el);
        triggerExplain("paragraph", {
          chapter: getChapterTitle(),
          context: getSectionContext(el),
          target: fresh,
          preview: fresh.slice(0, 96) + (fresh.length > 96 ? "..." : ""),
          label: "段落精讲"
        }, el);
      }));
    });
  }

  function initAi() {
    ensureDrawerDom();
    var drawerBtn = document.getElementById("aiDrawerBtn");
    if (drawerBtn) {
      drawerBtn.onclick = function () {
        if (state.open) closeDrawer();
        else openDrawer();
      };
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.open && (!document.getElementById("modalRoot") || !document.getElementById("modalRoot").innerHTML)) {
        closeDrawer();
      }
    });

    var main = document.getElementById("mainContent");
    if (main) enhance(main);
  }

  window.FRM_AI = {
    enhance: enhance,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    buildPromptPayload: buildPromptPayload,
    buildQuestionInfo: buildQuestionInfo,
    decryptApiKey: decryptApiKey,
    getTemperature: function () { return TEMPERATURE; },
    getDefaultPrompts: function () { return JSON.parse(JSON.stringify(DEFAULT_PROMPTS)); }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAi);
  } else {
    initAi();
  }
})();
