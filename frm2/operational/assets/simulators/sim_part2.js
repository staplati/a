window.FRM_SIMULATORS = window.FRM_SIMULATORS || {};

(function () {
  function applyMath(el) { if (window.renderFrmMath) window.renderFrmMath(el); }
  function sliderHtml(id, label, min, max, step, val, fmt) {
    return '<div class="slider-row"><div class="slider-head"><span class="slider-label">' + label + '</span><span class="slider-val" id="' + id + '_v">' + (fmt ? fmt(val) : val) + '</span></div><input class="range-input" type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  }
  function readout(label, valueHtml, cls) {
    return '<div class="readout-card"><span class="readout-lbl">' + label + '</span><span class="readout-val ' + (cls || '') + '">' + valueHtml + '</span></div>';
  }

  // R49: 网络检测方法精度与误报/漏报对比器
  window.FRM_SIMULATORS[49] = {
    title: "网络安全检测控制：误报率 vs 漏报率对比工作台",
    subtitle: "调整已知威胁/零日新型攻击占比，体验签名库、异常检测与渗透测试表现差异",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s49_zd", "未知“零日”新型攻击比例 (%)", 5, 85, 5, 45, function (v) { return v + "%"; }) +
        sliderHtml("s49_trust", "同业情报共享互信程度 (%)", 10, 95, 5, 60, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s49_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 235" class="sim-svg" id="s49_svg"></svg></div>' +
        '</div>';
      var zd = el.querySelector("#s49_zd"), tr = el.querySelector("#s49_trust");
      function upd() {
        var Z = +zd.value, T = +tr.value;
        el.querySelector("#s49_zd_v").textContent = Z + "%";
        el.querySelector("#s49_trust_v").textContent = T + "%";
        var sigMiss = Math.min(95, Math.round(Z * 0.92 * (1 - T / 280)));
        var anomNoise = Math.round(52 + Z * 0.35);
        var penErr = Math.round(4 + Z * 0.06);
        el.querySelector("#s49_ro").innerHTML =
          readout("签名检测漏报风险", sigMiss + "%", sigMiss > 35 ? "bad" : "") +
          readout("异常检测噪音/误报", anomNoise + "%", "bad") +
          readout("渗透测试综合误漏率 (最优)", penErr + "%", "good");
        el.querySelector("#s49_svg").innerHTML =
          '<text x="35" y="42" font-size="11.5" font-weight="700" fill="#1E293B">签名检测 (未知攻击漏报率)</text>' +
          '<rect x="35" y="50" width="' + (sigMiss * 3.5) + '" height="26" rx="5" fill="#DC2626"/>' +
          '<text x="' + (42 + sigMiss * 3.5) + '" y="67" font-size="11" fill="#1E293B">' + sigMiss + '%</text>' +
          '<text x="35" y="105" font-size="11.5" font-weight="700" fill="#1E293B">网络行为异常算法 (噪音误报负荷)</text>' +
          '<rect x="35" y="113" width="' + (anomNoise * 3.5) + '" height="26" rx="5" fill="#D97706"/>' +
          '<text x="' + (42 + anomNoise * 3.5) + '" y="130" font-size="11" fill="#1E293B">' + anomNoise + '%</text>' +
          '<text x="35" y="168" font-size="11.5" font-weight="700" fill="#0D9488">主动渗透测试 (真实验证误漏率最低)</text>' +
          '<rect x="35" y="176" width="' + (penErr * 3.5) + '" height="26" rx="5" fill="#0D9488"/>' +
          '<text x="' + (42 + penErr * 3.5) + '" y="193" font-size="11" font-weight="700" fill="#0D9488">' + penErr + '% (精准验证)</text>';
      }
      zd.oninput = tr.oninput = upd;
      upd();
    }
  };

  // R50: Equifax 攻防链条拆解 & 三大标准匹配器
  window.FRM_SIMULATORS[50] = {
    title: "Equifax 2017 防线修复模拟 & 三大标准选择助手",
    subtitle: "勾选补齐 Equifax 失效环节，观察入侵潜伏 76 天如何被阻断于萌芽阶段",
    render: function (el) {
      var controls = [
        { id: "asset", name: "Identify: 全面资产台账 + Struts 补丁全覆盖", eff: 45 },
        { id: "seg", name: "Protect: 内网严格分段 + 数据库口令加密", eff: 28 },
        { id: "cert", name: "Detect: 强制监控 SSL 检查证书到期自动续签告警", eff: 22 },
        { id: "comm", name: "Respond: 发现即日透明通报 + 危机页安全压测", eff: 5 }
      ];
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls" id="s50_chk"></div>' +
        '<div class="sim-canvas-wrap" style="padding:18px">' +
        '<div class="sim-readouts" id="s50_ro"></div>' +
        '<div id="s50_bar" style="margin-top:16px"></div>' +
        '</div>' +
        '</div>';
      var wrap = el.querySelector("#s50_chk");
      controls.forEach(function (c) {
        var row = document.createElement("label");
        row.style.cssText = "display:flex;gap:8px;align-items:center;padding:8px 10px;border:1px solid var(--border);border-radius:8px;margin-bottom:8px;cursor:pointer;background:var(--surface)";
        row.innerHTML = '<input type="checkbox" data-eff="' + c.eff + '"> <span style="font-size:0.87rem;font-weight:600">' + c.name + '</span>';
        row.querySelector("input").onchange = upd;
        wrap.appendChild(row);
      });
      function upd() {
        var mitigated = 0;
        wrap.querySelectorAll("input:checked").forEach(function (cb) { mitigated += +cb.dataset.eff; });
        var victims = Math.max(0, Math.round(147 * (1 - mitigated / 100)));
        el.querySelector("#s50_ro").innerHTML =
          readout("NIST CSF 链路修补率", mitigated + "%", mitigated >= 70 ? "good" : "bad") +
          readout("预计受影响客户数", victims + " 百万人", victims === 0 ? "good" : "bad");
        el.querySelector("#s50_bar").innerHTML =
          '<div style="font-size:0.85rem;color:#475569;margin-bottom:6px">三标准职责记忆：NIST CSF (5步自愿框架) | CIS (动态优先清单) | ISO 27001 (ISMS + PDCA认证)</div>' +
          '<div style="height:18px;background:#E2E8F0;border-radius:9px;overflow:hidden"><div style="height:100%;width:' + mitigated + '%;background:' + (mitigated >= 70 ? '#0D9488' : '#DC2626') + ';transition:width .25s"></div></div>';
      }
      upd();
    }
  };

  // R51: 风险为本 (RBA) 客户尽调分层决策器
  window.FRM_SIMULATORS[51] = {
    title: "RBA 客户风险评级与 KYC / EDD 准入决策器",
    subtitle: "设置客户特征（PEP、跨行开户背景、匿名诉求与跨境交易度），检验合规必须采取的处置",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        '<label style="display:block;margin-bottom:8px;font-size:0.88rem"><input type="checkbox" id="s51_pep" checked> 客户属外国政治公众人物 (PEP)</label>' +
        '<label style="display:block;margin-bottom:8px;font-size:0.88rem"><input type="checkbox" id="s51_other"> 已在某声誉良好大型同业银行开立账户</label>' +
        '<label style="display:block;margin-bottom:8px;font-size:0.88rem"><input type="checkbox" id="s51_anon"> 客户坚决要求保持彻底匿名开户</label>' +
        '<label style="display:block;margin-bottom:8px;font-size:0.88rem"><input type="checkbox" id="s51_ubo" checked> 已穿透核验最终受益所有人 (UBO) 与代理人</label>' +
        '</div>' +
        '<div class="sim-canvas-wrap" style="padding:18px" id="s51_out"></div>' +
        '</div>';
      function upd() {
        var pep = el.querySelector("#s51_pep").checked;
        var other = el.querySelector("#s51_other").checked;
        var anon = el.querySelector("#s51_anon").checked;
        var ubo = el.querySelector("#s51_ubo").checked;
        var status = "允许开户（先核验身份）", cls = "good", note = "需按风险为本执行标准尽职调查（CDD）。";
        if (anon) {
          status = "严禁开户 / 拒绝交易"; cls = "bad";
          note = "巴塞尔原则绝对禁止真正匿名账户！即便编号账户亦须完整完成后台 KYC。";
        } else if (!ubo) {
          status = "暂缓开户：补查 UBO"; cls = "bad";
          note = "尽调不仅查客户本人，还必须识别并验证最终受益所有人（UBO）及授权代表。";
        } else if (pep) {
          status = "执行强化尽调 (EDD) + 高管审批"; cls = "good";
          note = "PEP 不得一刀切拒客（避免盲目 De-risking），而须穿透核查财富来源与高管审批；" + (other ? "注意：即使他行已开户，本行绝不可跳过独立 KYC！" : "");
        }
        el.querySelector("#s51_out").innerHTML =
          readout("合规准入裁定", status, cls) +
          '<p style="margin:12px 0 0;font-size:0.9rem;line-height:1.65;color:#1E293B">' + note + '</p>';
      }
      el.querySelectorAll("input").forEach(function (i) { i.onchange = upd; });
      upd();
    }
  };

  // R52: AML 静态规则 vs 机器学习警报压降模拟器
  window.FRM_SIMULATORS[52] = {
    title: "AML 反洗钱警报优化：静态阈值 vs 机器学习分类器",
    subtitle: "比较每日 10,000 条交易告警中静态规则与监督 ML 对误报负担（False Positives）的压降",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s52_ml", "机器学习评分过滤阈值优化度 (%)", 0, 80, 5, 65, function (v) { return v + "%"; }) +
        sliderHtml("s52_mra", "监管整改拖延月数 (USAA 风险预警)", 0, 36, 3, 6, function (v) { return v + " 月"; }) +
        '<div class="sim-readouts" id="s52_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 220" class="sim-svg" id="s52_svg"></svg></div>' +
        '</div>';
      var ml = el.querySelector("#s52_ml"), mra = el.querySelector("#s52_mra");
      function upd() {
        var M = +ml.value, R = +mra.value;
        el.querySelector("#s52_ml_v").textContent = M + "%";
        el.querySelector("#s52_mra_v").textContent = R + " 月";
        var baseFP = 950;
        var mlFP = Math.round(baseFP * (1 - M / 100));
        var precision = (45 / (45 + mlFP) * 100).toFixed(1);
        el.querySelector("#s52_ro").innerHTML =
          readout("日均无效误报警报", "\\(" + mlFP + "\\) 笔 / 千笔", mlFP < 400 ? "good" : "bad") +
          readout("调查员查实有效率", "\\(" + precision + "\\%\\)", "good") +
          readout("MRA 未及时修复处罚评级", R >= 12 ? "高危（类似 USAA 罚单）" : "受控内", R >= 12 ? "bad" : "good");
        el.querySelector("#s52_svg").innerHTML =
          '<text x="35" y="55" font-size="12" font-weight="700" fill="#475569">传统静态金额阈值误报 (950/1000)</text>' +
          '<rect x="35" y="65" width="380" height="30" rx="5" fill="#94A3B8"/>' +
          '<text x="35" y="130" font-size="12" font-weight="700" fill="#0D9488">应用监督机器学习降噪后误报 (' + mlFP + '/1000)</text>' +
          '<rect x="35" y="140" width="' + Math.max(12, mlFP * 0.4) + '" height="30" rx="5" fill="#0D9488"/>';
        applyMath(el);
      }
      ml.oninput = mra.oninput = upd;
      upd();
    }
  };

  // R53: 外包合同条款双边权责匹配检查器
  window.FRM_SIMULATORS[53] = {
    title: "外包协议权利与义务（发包银行 vs 外包服务商）配对测试",
    subtitle: "检验合同条文是否严格守住“风险控制不外包、权限非对称保护”底线",
    render: function (el) {
      var items = [
        { t: "外包商必须自行购买足额保险并向发包银行提交保单凭证", owner: "外包服务提供商 (Outsourcer)", ok: true },
        { t: "合同赋予外包商对发包银行内部财务运营的“对称审计权”", owner: "无效/错配条款 (禁止)", ok: false },
        { t: "银行审阅并定期参与测试外包商制定的应急预案 (BCP)", owner: "发包金融机构 (Bank)", ok: true },
        { t: "外包营销代理商一线人员完全按产品销售高额佣金比例发薪", owner: "高风险禁止项 (诱发误导销售)", ok: false }
      ];
      el.innerHTML = '<div style="display:grid;gap:9px;padding:6px" id="s53_wrap"></div>';
      var wrap = el.querySelector("#s53_wrap");
      items.forEach(function (it) {
        var b = document.createElement("div");
        b.style.cssText = "padding:11px 14px;border:1px solid var(--border);border-left:4px solid " + (it.ok ? "#0D9488" : "#DC2626") + ";border-radius:8px;background:var(--surface)";
        b.innerHTML = '<div style="font-weight:700;font-size:0.9rem">' + it.t + '</div><div style="font-size:0.8rem;margin-top:4px;color:' + (it.ok ? '#0D9488' : '#DC2626') + '">责任/判断：' + it.owner + '</div>';
        wrap.appendChild(b);
      });
    }
  };

  // R54: 公有云共同责任与集中度冲击传染模拟
  window.FRM_SIMULATORS[54] = {
    title: "TPRM 第三方与第四方（云集中度）故障传染模拟",
    subtitle: "调节行业核心业务迁移同一云厂商的集中度，观察单点错误配置或断供波及范围",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s54_conc", "银行业依赖同一家公有云比例 (%)", 10, 90, 10, 60, function (v) { return v + "%"; }) +
        sliderHtml("s54_waf", "银行自身 IAM / WAF 配置审计频次 (次/年)", 1, 12, 1, 2, function (v) { return v + " 次/年"; }) +
        '<div class="sim-readouts" id="s54_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 230" class="sim-svg" id="s54_svg"></svg></div>' +
        '</div>';
      var conc = el.querySelector("#s54_conc"), waf = el.querySelector("#s54_waf");
      function upd() {
        var C = +conc.value, W = +waf.value;
        el.querySelector("#s54_conc_v").textContent = C + "%";
        el.querySelector("#s54_waf_v").textContent = W + " 次/年";
        var sysBlast = Math.round(C * 0.9);
        var misconfRisk = Math.round(92 / Math.sqrt(W));
        el.querySelector("#s54_ro").innerHTML =
          readout("全市场级联中断波及面", sysBlast + "% 行业受累", sysBlast > 50 ? "bad" : "good") +
          readout("类似 Capital One 配置泄密概率指数", misconfRisk + " 分", misconfRisk > 50 ? "bad" : "good");
        var links = Math.max(1, Math.round(C / 15));
        var lines = "";
        for (var i = 0; i < 6; i++) {
          var y = 32 + i * 34;
          var act = i < links;
          lines += '<line x1="250" y1="115" x2="395" y2="' + y + '" stroke="' + (act ? '#DC2626' : '#CBD5E1') + '" stroke-width="' + (act ? 2.5 : 1.2) + '"/>';
          lines += '<rect x="395" y="' + (y - 11) + '" width="68" height="22" rx="4" fill="' + (act ? '#FEF2F2' : '#F8FAFC') + '" stroke="' + (act ? '#DC2626' : '#94A3B8') + '"/><text x="429" y="' + (y + 3) + '" font-size="9.5" text-anchor="middle" fill="#1E293B">银行 ' + (i + 1) + '</text>';
        }
        el.querySelector("#s54_svg").innerHTML =
          lines +
          '<rect x="25" y="88" width="90" height="54" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/><text x="70" y="112" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">第 4 方底层云</text><text x="70" y="128" font-size="9.5" text-anchor="middle" fill="#475569">集中度 ' + C + '%</text>' +
          '<line x1="115" y1="115" x2="170" y2="115" stroke="#D97706" stroke-width="2.5"/>' +
          '<rect x="170" y="88" width="80" height="54" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/><text x="210" y="112" font-size="10" font-weight="700" text-anchor="middle" fill="#D97706">第 3 方 SaaS</text><text x="210" y="128" font-size="9" text-anchor="middle" fill="#475569">WAF 检查:' + W + '/年</text>';
      }
      conc.oninput = waf.oninput = upd;
      upd();
    }
  };

  // R55: 合规违法威慑与案例记忆速配仪
  window.FRM_SIMULATORS[55] = {
    title: "合规违法经济威慑倍增器 & 三大案例速记卡",
    subtitle: "测试“违法被查概率 p”与“惩戒罚金倍数”如何决定惩罚性罚款是否真正发挥震慑效果",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s55_gain", "违法交易/错销获取暴利 (百万)", 20, 400, 20, 100, function (v) { return v + " M"; }) +
        sliderHtml("s55_prob", "监管稽查发现概率 (%)", 10, 90, 5, 40, function (v) { return v + "%"; }) +
        sliderHtml("s55_mult", "惩罚性罚款占非法所得倍数", 0.5, 6.0, 0.5, 3.0, function (v) { return v + " x"; }) +
        '<div class="sim-readouts" id="s55_ro"></div>' +
        '</div>' +
        '<div class="sim-canvas-wrap" style="padding:16px">' +
        '<div style="font-weight:800;font-size:0.92rem;margin-bottom:8px;color:#0D9488">三大经典合规案件精准对号：</div>' +
        '<div style="font-size:0.84rem;line-height:1.65;color:#1E293B">' +
        '• <b>瑞银 (UBS 2008)</b>：把复杂难卖的“拍卖利率证券 (ARS)”吹成安全现金等价物<br>' +
        '• <b>德银证券 (Deutsche Bank)</b>：间接订单路由致市价单延迟/降成交，违背最佳执行<br>' +
        '• <b>摩根大通 (JP Morgan 2020)</b>：黄金与国债期货“幌骗 (Spoofing)”遭 CFTC 罚 9.2 亿' +
        '</div></div></div>';
      var gain = el.querySelector("#s55_gain"), prob = el.querySelector("#s55_prob"), mult = el.querySelector("#s55_mult");
      function upd() {
        var G = +gain.value, P = +prob.value / 100, K = +mult.value;
        el.querySelector("#s55_gain_v").textContent = G + " M";
        el.querySelector("#s55_prob_v").textContent = Math.round(P * 100) + "%";
        el.querySelector("#s55_mult_v").textContent = K.toFixed(1) + " x";
        var expFine = P * K * G;
        var netEV = G - expFine;
        el.querySelector("#s55_ro").innerHTML =
          readout("监管预期威慑罚金", "\\(" + expFine.toFixed(1) + "\\text{ M}\\)", expFine > G ? "good" : "bad") +
          readout("不法行为期望净收益", (netEV > 0 ? "+" : "") + netEV.toFixed(1) + " M", netEV <= 0 ? "good" : "bad") +
          readout("监管规则判定", K <= 1.0 ? "错：罚款低于等于收益无震慑!" : (netEV <= 0 ? "有效震慑" : "需加罚金"), netEV <= 0 && K > 1.0 ? "good" : "bad");
        applyMath(el);
      }
      gain.oninput = prob.oninput = mult.oninput = upd;
      upd();
    }
  };
})();
