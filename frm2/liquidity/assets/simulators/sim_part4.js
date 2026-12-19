window.FRM_SIMULATORS = window.FRM_SIMULATORS || {};

(function () {
  function applyMath(el) {
    if (window.renderFrmMath) window.renderFrmMath(el);
  }

  function sliderHtml(id, label, min, max, step, val, fmt) {
    return (
      '<div class="slider-row">' +
      '<div class="slider-head"><span class="slider-label">' + label + '</span>' +
      '<span class="slider-val" id="' + id + '_v">' + (fmt ? fmt(val) : val) + '</span></div>' +
      '<input class="range-input" type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '">' +
      '</div>'
    );
  }

  function readout(label, valueHtml, cls) {
    return '<div class="readout-card"><span class="readout-lbl">' + label + '</span><span class="readout-val ' + (cls || "") + '">' + valueHtml + "</span></div>";
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  // R81: 全球银行美元融资缺口上下界与资产减记失真模拟器
  window.FRM_SIMULATORS[81] = {
    title: "欧洲银行美元融资缺口上下界与减记失真模拟器",
    subtitle: "调节对非银行美元总资产、非银行美元负债及结构性资产减记率，观察缺口上下界区间变化",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s81_ast", "对非银行美元资产总额 (十亿)", 1000, 3500, 100, 2200, function (v) { return v + "B"; }) +
        sliderHtml("s81_liab", "对非银行美元负债总额 (十亿)", 500, 2200, 50, 1100, function (v) { return v + "B"; }) +
        sliderHtml("s81_wd", "危机中美元资产减记率 (%)", 0, 30, 2, 10, function (v) { return v + "%"; }) +
        sliderHtml("s81_cb", "央行美元互换额度 (十亿)", 0, 800, 50, 400, function (v) { return v + "B"; }) +
        '<div class="sim-readouts" id="s81_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s81_svg"></svg></div>' +
        "</div>";
      function upd() {
        var ast = +el.querySelector("#s81_ast").value;
        var liab = +el.querySelector("#s81_liab").value;
        var wd = +el.querySelector("#s81_wd").value / 100;
        var cb = +el.querySelector("#s81_cb").value;

        el.querySelector("#s81_ast_v").textContent = ast + "B";
        el.querySelector("#s81_liab_v").textContent = liab + "B";
        el.querySelector("#s81_wd_v").textContent = (wd * 100).toFixed(0) + "%";
        el.querySelector("#s81_cb_v").textContent = cb + "B";

        var effAst = ast * (1 - wd);
        var lower = Math.max(0, effAst - liab);
        var upper = effAst;
        var covered = cb >= lower;

        el.querySelector("#s81_ro").innerHTML =
          readout("减记后净美元缺口下界", "\\(" + lower.toFixed(0) + "\\text{ B}\\)", lower > cb ? "bad" : "good") +
          readout("总资产缺口上界", "\\(" + upper.toFixed(0) + "\\text{ B}\\)", "") +
          readout("互换覆盖净缺口", covered ? "可覆盖下界" : "缺口 " + (lower - cb).toFixed(0) + "B", covered ? "good" : "bad");

        var maxV = 3500;
        var wOf = function (v) { return clamp((v / maxV) * 300, 2, 300); };

        el.querySelector("#s81_svg").innerHTML =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="#1E293B">BIS 美元融资缺口区间与央行互换线 (十亿美元)</text>' +
          '<text x="20" y="66" font-size="11" fill="#475569">名义总资产 (减记前)</text>' +
          '<rect x="155" y="50" width="' + wOf(ast).toFixed(1) + '" height="22" rx="4" fill="#CBD5E1"/>' +
          '<text x="' + (161 + wOf(ast)).toFixed(1) + '" y="65" font-size="10.5" fill="#475569">' + ast + "B</text>" +

          '<text x="20" y="106" font-size="11" fill="#475569">缺口上界 (Gross 减记后)</text>' +
          '<rect x="155" y="90" width="' + wOf(upper).toFixed(1) + '" height="22" rx="4" fill="#9333EA"/>' +
          '<text x="' + (161 + wOf(upper)).toFixed(1) + '" y="105" font-size="10.5" font-weight="700" fill="#9333EA">' + upper.toFixed(0) + "B</text>" +

          '<text x="20" y="146" font-size="11" fill="#475569">缺口下界 (Net 减记后)</text>' +
          '<rect x="155" y="130" width="' + wOf(lower).toFixed(1) + '" height="22" rx="4" fill="#DC2626"/>' +
          '<text x="' + (161 + wOf(lower)).toFixed(1) + '" y="145" font-size="10.5" font-weight="700" fill="#DC2626">' + lower.toFixed(0) + "B</text>" +

          '<text x="20" y="186" font-size="11" fill="#475569">央行互换额度供给</text>' +
          '<rect x="155" y="170" width="' + wOf(cb).toFixed(1) + '" height="22" rx="4" fill="#0D9488"/>' +
          '<text x="' + (161 + wOf(cb)).toFixed(1) + '" y="185" font-size="10.5" font-weight="700" fill="#0D9488">' + cb + "B</text>" +

          '<rect x="20" y="214" width="440" height="34" rx="7" fill="#F5F3FF" stroke="#9333EA"/>' +
          '<text x="240" y="235" font-size="11" font-weight="700" fill="#6B21A8" text-anchor="middle">提示: 资产减记看似缩小统计缺口，但银行仍须为已承诺美元负债展期</text>';
        applyMath(el);
      }
      ["s81_ast", "s81_liab", "s81_wd", "s81_cb"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R82: CIP 理论远期点数与跨货币基差偏离计算器
  window.FRM_SIMULATORS[82] = {
    title: "抛补利率平价（CIP）与跨货币基差偏离模拟器",
    subtitle: "比较无套利理论远期汇率和含跨货币互换基差 b 的真实市场远期点数偏离",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s82_s", "即期汇率 S (本币/外币)", 0.8, 1.5, 0.02, 1.10, function (v) { return v.toFixed(2); }) +
        sliderHtml("s82_rd", "本币利率 r (%)", 0, 8, 0.25, 4.5, function (v) { return v.toFixed(2) + "%"; }) +
        sliderHtml("s82_rf", "外币利率 r* (%)", 0, 8, 0.25, 2.5, function (v) { return v.toFixed(2) + "%"; }) +
        sliderHtml("s82_b", "美元稀缺基差 b (bps)", -150, 200, 10, 80, function (v) { return v + " bps"; }) +
        '<div class="sim-readouts" id="s82_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s82_svg"></svg></div>' +
        "</div>";
      function upd() {
        var S = +el.querySelector("#s82_s").value;
        var rd = +el.querySelector("#s82_rd").value / 100;
        var rf = +el.querySelector("#s82_rf").value / 100;
        var b = +el.querySelector("#s82_b").value / 10000;

        el.querySelector("#s82_s_v").textContent = S.toFixed(2);
        el.querySelector("#s82_rd_v").textContent = (rd * 100).toFixed(2) + "%";
        el.querySelector("#s82_rf_v").textContent = (rf * 100).toFixed(2) + "%";
        el.querySelector("#s82_b_v").textContent = (b * 10000).toFixed(0) + " bps";

        var Fcip = S * (1 + rd) / (1 + rf);
        var Fmkt = S * (1 + rd + b) / (1 + rf);
        var ptsCip = (Fcip - S) * 10000;
        var ptsMkt = (Fmkt - S) * 10000;
        var basisPts = ptsMkt - ptsCip;

        el.querySelector("#s82_ro").innerHTML =
          readout("理论 CIP 远期", "\\(" + Fcip.toFixed(4) + "\\)", "") +
          readout("含基差市场远期", "\\(" + Fmkt.toFixed(4) + "\\)", b !== 0 ? "bad" : "good") +
          readout("隐含基差偏离", "\\(" + (basisPts >= 0 ? "+" : "") + basisPts.toFixed(1) + "\\text{ pips}\\)", Math.abs(basisPts) > 30 ? "bad" : "good");

        var maxP = Math.max(Math.abs(ptsCip), Math.abs(ptsMkt), 150) * 1.2;
        var x0 = 240;
        var xOf = function (v) { return x0 + (v / maxP) * 185; };

        el.querySelector("#s82_svg").innerHTML =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="#1E293B">远期点数 F - S 对比 (pips, 1 pip = 0.0001)</text>' +
          '<line x1="' + x0 + '" y1="48" x2="' + x0 + '" y2="195" stroke="#475569" stroke-width="1.5"/>' +
          '<text x="20" y="88" font-size="11" fill="#475569">无套利 CIP 理论</text>' +
          '<rect x="' + Math.min(x0, xOf(ptsCip)).toFixed(1) + '" y="72" width="' + Math.max(3, Math.abs(xOf(ptsCip) - x0)).toFixed(1) + '" height="24" rx="4" fill="#0D9488"/>' +
          '<text x="' + (ptsCip >= 0 ? xOf(ptsCip) + 6 : xOf(ptsCip) - 6).toFixed(1) + '" y="88" font-size="10.5" font-weight="700" fill="#0D9488" text-anchor="' + (ptsCip >= 0 ? "start" : "end") + '">' + ptsCip.toFixed(0) + "</text>" +

          '<text x="20" y="144" font-size="11" fill="#475569">实际市场 (含基差 b)</text>' +
          '<rect x="' + Math.min(x0, xOf(ptsMkt)).toFixed(1) + '" y="128" width="' + Math.max(3, Math.abs(xOf(ptsMkt) - x0)).toFixed(1) + '" height="24" rx="4" fill="#9333EA"/>' +
          '<text x="' + (ptsMkt >= 0 ? xOf(ptsMkt) + 6 : xOf(ptsMkt) - 6).toFixed(1) + '" y="144" font-size="10.5" font-weight="700" fill="#9333EA" text-anchor="' + (ptsMkt >= 0 ? "start" : "end") + '">' + ptsMkt.toFixed(0) + "</text>" +

          '<text x="' + x0 + '" y="212" font-size="10" fill="#64748B" text-anchor="middle">0 点</text>' +
          '<rect x="20" y="224" width="440" height="28" rx="6" fill="#F5F3FF" stroke="#9333EA"/>' +
          '<text x="240" y="242" font-size="11" font-weight="700" fill="#6B21A8" text-anchor="middle">基差 b = ' + (b * 10000).toFixed(0) + " bps 带来额外远期偏离 " + (basisPts >= 0 ? "+" : "") + basisPts.toFixed(1) + " pips</text>";
        applyMath(el);
      }
      ["s82_s", "s82_rd", "s82_rf", "s82_b"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R83: 银行 IS 缺口 (NII/NIM) 与杠杆调整久期缺口 (净值) 双维度模拟器
  window.FRM_SIMULATORS[83] = {
    title: "利率敏感缺口（IS Gap）与杠杆调整久期缺口模拟器",
    subtitle: "同时测算利率平移冲击下的短期净利息收入变动（NII）与长期银行净值变动（EVE）",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s83_isa", "利率敏感资产 IS Assets (亿)", 50, 300, 10, 140, function (v) { return v + " 亿"; }) +
        sliderHtml("s83_isl", "利率敏感负债 IS Liab (亿)", 50, 300, 10, 180, function (v) { return v + " 亿"; }) +
        sliderHtml("s83_da", "资产平均久期 DA (年)", 0.5, 10, 0.5, 4.5, function (v) { return v.toFixed(1) + " 年"; }) +
        sliderHtml("s83_dl", "负债平均久期 DL (年)", 0.5, 8, 0.5, 2.0, function (v) { return v.toFixed(1) + " 年"; }) +
        sliderHtml("s83_di", "市场利率平行变动 (bps)", -300, 300, 25, 100, function (v) { return v + " bps"; }) +
        '<div class="sim-readouts" id="s83_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s83_svg"></svg></div>' +
        "</div>";
      function upd() {
        var isa = +el.querySelector("#s83_isa").value;
        var isl = +el.querySelector("#s83_isl").value;
        var da = +el.querySelector("#s83_da").value;
        var dl = +el.querySelector("#s83_dl").value;
        var di = +el.querySelector("#s83_di").value / 10000;

        el.querySelector("#s83_isa_v").textContent = isa + " 亿";
        el.querySelector("#s83_isl_v").textContent = isl + " 亿";
        el.querySelector("#s83_da_v").textContent = da.toFixed(1) + " 年";
        el.querySelector("#s83_dl_v").textContent = dl.toFixed(1) + " 年";
        el.querySelector("#s83_di_v").textContent = (di * 10000).toFixed(0) + " bps";

        var totA = 300, totL = 270;
        var isGap = isa - isl;
        var dNii = isGap * di;
        var durGap = da - dl * (totL / totA);
        var dNw = -durGap * (di / 1.04) * totA;

        el.querySelector("#s83_ro").innerHTML =
          readout("IS 缺口 / NII 变动", "\\(" + (dNii >= 0 ? "+" : "") + dNii.toFixed(2) + "\\text{ 亿}\\)", dNii >= 0 ? "good" : "bad") +
          readout("杠杆调整久期缺口", "\\(" + durGap.toFixed(2) + "\\text{ 年}\\)", "") +
          readout("银行净值 EVE 变动", "\\(" + (dNw >= 0 ? "+" : "") + dNw.toFixed(2) + "\\text{ 亿}\\)", dNw >= 0 ? "good" : "bad");

        var maxV = Math.max(Math.abs(dNii), Math.abs(dNw), 15) * 1.2;
        var x0 = 240;
        var xOf = function (v) { return x0 + (v / maxV) * 175; };

        el.querySelector("#s83_svg").innerHTML =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="#1E293B">双维度冲击: 短期收益 (NII) vs 长期净值 (EVE) (亿元)</text>' +
          '<line x1="' + x0 + '" y1="48" x2="' + x0 + '" y2="195" stroke="#475569" stroke-width="1.5"/>' +
          '<text x="20" y="88" font-size="11" fill="#475569">短期净利息变动 (NII)</text>' +
          '<rect x="' + Math.min(x0, xOf(dNii)).toFixed(1) + '" y="72" width="' + Math.max(3, Math.abs(xOf(dNii) - x0)).toFixed(1) + '" height="24" rx="4" fill="' + (dNii >= 0 ? "#16A34A" : "#DC2626") + '"/>' +
          '<text x="' + (dNii >= 0 ? xOf(dNii) + 6 : xOf(dNii) - 6).toFixed(1) + '" y="88" font-size="10.5" font-weight="700" fill="' + (dNii >= 0 ? "#16A34A" : "#DC2626") + '" text-anchor="' + (dNii >= 0 ? "start" : "end") + '">' + (dNii >= 0 ? "+" : "") + dNii.toFixed(2) + "亿</text>" +

          '<text x="20" y="144" font-size="11" fill="#475569">长期股东净值变动 (EVE)</text>' +
          '<rect x="' + Math.min(x0, xOf(dNw)).toFixed(1) + '" y="128" width="' + Math.max(3, Math.abs(xOf(dNw) - x0)).toFixed(1) + '" height="24" rx="4" fill="' + (dNw >= 0 ? "#0D9488" : "#9333EA") + '"/>' +
          '<text x="' + (dNw >= 0 ? xOf(dNw) + 6 : xOf(dNw) - 6).toFixed(1) + '" y="144" font-size="10.5" font-weight="700" fill="' + (dNw >= 0 ? "#0D9488" : "#9333EA") + '" text-anchor="' + (dNw >= 0 ? "start" : "end") + '">' + (dNw >= 0 ? "+" : "") + dNw.toFixed(2) + "亿</text>" +

          '<text x="240" y="212" font-size="10" fill="#64748B" text-anchor="middle">假定总资产 300 亿 / 总负债 270 亿 / 基准收益率 4%</text>' +
          '<rect x="20" y="224" width="440" height="28" rx="6" fill="#F8FAFC" stroke="#CBD5E1"/>' +
          '<text x="240" y="242" font-size="11" font-weight="700" fill="#1E293B" text-anchor="middle">IS 缺口 = ' + isGap + " 亿 | 久期缺口 = " + durGap.toFixed(2) + " 年</text>";
        applyMath(el);
      }
      ["s83_isa", "s83_isl", "s83_da", "s83_dl", "s83_di"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };

  // R84: 非流动性资产去平滑化 (Unsmoothing) 与组合配置模拟器
  window.FRM_SIMULATORS[84] = {
    title: "非流动性资产 AR(1) 去平滑化与真实波动还原模拟器",
    subtitle: "调节报告回报自相关系数 rho 与报告波动率，观察去平滑后的真实波动率与夏普比率修正幅度",
    render: function (el) {
      el.innerHTML =
        '<div class="sim-layout">' +
        '<div class="sim-controls">' +
        sliderHtml("s84_mu", "报告超额年化收益 (%)", 2, 16, 0.5, 9.0, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s84_sig", "表面报告波动率 (%)", 3, 20, 0.5, 7.5, function (v) { return v.toFixed(1) + "%"; }) +
        sliderHtml("s84_rho", "自相关系数 rho (平滑度)", 0, 0.85, 0.05, 0.55, function (v) { return v.toFixed(2); }) +
        sliderHtml("s84_illiq", "目标非流动性资产权重 (%)", 0, 60, 5, 30, function (v) { return v + "%"; }) +
        '<div class="sim-readouts" id="s84_ro"></div>' +
        "</div>" +
        '<div class="sim-canvas-wrap"><svg viewBox="0 0 480 265" class="sim-svg" id="s84_svg"></svg></div>' +
        "</div>";
      function upd() {
        var mu = +el.querySelector("#s84_mu").value;
        var sig = +el.querySelector("#s84_sig").value;
        var rho = +el.querySelector("#s84_rho").value;
        var w = +el.querySelector("#s84_illiq").value;

        el.querySelector("#s84_mu_v").textContent = mu.toFixed(1) + "%";
        el.querySelector("#s84_sig_v").textContent = sig.toFixed(1) + "%";
        el.querySelector("#s84_rho_v").textContent = rho.toFixed(2);
        el.querySelector("#s84_illiq_v").textContent = w + "%";

        var mult = Math.sqrt((1 + rho) / Math.max(0.05, 1 - rho));
        var sigTrue = sig * mult;
        var srRep = mu / sig;
        var srTrue = mu / sigTrue;

        el.querySelector("#s84_ro").innerHTML =
          readout("真实波动率还原", "\\(" + sigTrue.toFixed(2) + "\\%\\)", "bad") +
          readout("波动低估倍数", "\\(" + mult.toFixed(2) + "\\times\\)", "") +
          readout("夏普比率: 表面 vs 真实", "\\(" + srRep.toFixed(2) + "\\text{ vs }" + srTrue.toFixed(2) + "\\)", srTrue < srRep * 0.6 ? "bad" : "good");

        var maxS = Math.max(sigTrue, 25) * 1.1;
        var hOf = function (v) { return clamp((v / maxS) * 145, 3, 145); };

        var pts = [];
        for (var r = 0; r <= 0.85; r += 0.05) {
          var x = 260 + (r / 0.85) * 185;
          var m = Math.sqrt((1 + r) / (1 - r));
          var y = 195 - clamp((m / 4) * 140, 0, 140);
          pts.push(x.toFixed(1) + "," + y.toFixed(1));
        }
        var selX = 260 + (rho / 0.85) * 185;
        var selY = 195 - clamp((mult / 4) * 140, 0, 140);

        el.querySelector("#s84_svg").innerHTML =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="#1E293B">AR(1) 去平滑波动放大与夏普幻觉修正</text>' +
          '<line x1="35" y1="195" x2="225" y2="195" stroke="#475569" stroke-width="1.3"/>' +
          '<rect x="60" y="' + (195 - hOf(sig)).toFixed(1) + '" width="56" height="' + hOf(sig).toFixed(1) + '" rx="4" fill="#94A3B8"/>' +
          '<text x="88" y="' + (188 - hOf(sig)).toFixed(1) + '" font-size="10.5" font-weight="700" fill="#475569" text-anchor="middle">' + sig.toFixed(1) + "%</text>" +
          '<text x="88" y="212" font-size="10.5" fill="#475569" text-anchor="middle">表面波动</text>' +

          '<rect x="142" y="' + (195 - hOf(sigTrue)).toFixed(1) + '" width="56" height="' + hOf(sigTrue).toFixed(1) + '" rx="4" fill="#9333EA"/>' +
          '<text x="170" y="' + (188 - hOf(sigTrue)).toFixed(1) + '" font-size="10.5" font-weight="700" fill="#9333EA" text-anchor="middle">' + sigTrue.toFixed(1) + "%</text>" +
          '<text x="170" y="212" font-size="10.5" fill="#475569" text-anchor="middle">还原真实</text>' +

          '<line x1="260" y1="195" x2="445" y2="195" stroke="#475569" stroke-width="1.3"/>' +
          '<line x1="260" y1="50" x2="260" y2="195" stroke="#475569" stroke-width="1.3"/>' +
          '<polyline fill="none" stroke="#9333EA" stroke-width="2.8" points="' + pts.join(" ") + '"/>' +
          '<circle cx="' + selX.toFixed(1) + '" cy="' + selY.toFixed(1) + '" r="5.5" fill="#DC2626"/>' +
          '<text x="352" y="212" font-size="10.5" fill="#475569" text-anchor="middle">自相关系数 rho (0 至 0.85)</text>' +
          '<text x="352" y="64" font-size="10" fill="#9333EA" font-weight="700" text-anchor="middle">放大倍数 sqrt((1+rho)/(1-rho)) = ' + mult.toFixed(2) + "x</text>" +

          '<text x="240" y="246" font-size="10.5" fill="#64748B" text-anchor="middle">配置 ' + w + "% 非流动性资产时，务必使用去平滑真实波动 (" + sigTrue.toFixed(1) + "%) 以防低估尾部风险与高估夏普</text>";
        applyMath(el);
      }
      ["s84_mu", "s84_sig", "s84_rho", "s84_illiq"].forEach(function (id) { el.querySelector("#" + id).oninput = upd; });
      upd();
    }
  };
})();
