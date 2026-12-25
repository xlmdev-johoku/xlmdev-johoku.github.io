/* 日本の大学と研究資金：data/rd.js（window.RD_SPENDING）から図と表を描く */
(() => {
  const D = window.RD_SPENDING;
  if (!D) return;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const name = (id) => D.names[id] || id;
  const S = D.snap;
  const Y = D.latestYear;
  const AGG = new Set(D.aggregates);
  const FOCUS = D.focus;
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const nf = (v, d = 0) => (v == null || Number.isNaN(v) ? "—" : Number(v).toLocaleString("ja-JP", { minimumFractionDigits: d, maximumFractionDigits: d }));
  const ratio = (a, b) => (a && b ? Math.round((a / b) * 10) / 10 : null);

  // 10億ドル → 「約1兆280億ドル」「約1,460億ドル」
  function usd(bn) {
    if (bn == null) return "—";
    const oku = Math.round(bn) * 10; // 10億ドル単位に丸めてから億ドルにする
    if (oku >= 10000) {
      const cho = Math.floor(oku / 10000), rest = oku % 10000;
      return `約${cho}兆${rest ? nf(rest) + "億" : ""}ドル`;
    }
    return `約${nf(oku)}億ドル`;
  }
  const flag = (st) => (st && D.status[st] ? `<span class="rd-flag" title="${esc(D.status[st])}">※${esc(D.status[st])}</span>` : "");

  // ---------- 文中の数字 ----------
  const fill = (k, html) => document.querySelectorAll(`[data-k="${k}"]`).forEach((el) => { el.innerHTML = html; });
  const us = S.USA, cn = S.CHN, jp = S.JPN, de = S.DEU, kr = S.KOR, fr = S.FRA;
  const [ay, am, ad] = D.asOf.split("-").map(Number);
  fill("year", String(Y));
  fill("asOf", `${ay}年${am}月${ad}日`);
  $("#asOfNote").textContent = `OECD の統計は${ay}年${am}月${ad}日に取得しました。その時点で公表されていた最新の値です。`;
  const countries = Object.keys(S).filter((a) => !AGG.has(a));
  const topPpp = countries.filter((a) => S[a].year === Y).sort((a, b) => S[b].ppp - S[a].ppp)[0];
  fill("topPppName", esc(name(topPpp)));
  fill("usCnMkt", nf(ratio(us.mkt, cn.mkt), 1));
  fill("jpPct", nf(jp.pct, 2));

  fill("totalLead", cn.ppp > us.ppp
    ? `購買力平価で換算すると、${Y}年の研究開発費は中国が${usd(cn.ppp)}で、米国の${usd(us.ppp)}をわずかに上回ります。ところが市場の為替で換算すると、米国は中国の約${nf(ratio(us.mkt, cn.mkt), 1)}倍です。`
    : `購買力平価で換算すると、${Y}年の研究開発費は米国が${usd(us.ppp)}、中国が${usd(cn.ppp)}です。市場の為替で換算すると、米国は中国の約${nf(ratio(us.mkt, cn.mkt), 1)}倍です。`);

  // ---------- 共通の部品 ----------
  const SVGNS = "http://www.w3.org/2000/svg";
  function tipFor(box) {
    let tip = box.querySelector(".rd-tip");
    if (!tip) { tip = document.createElement("div"); tip.className = "rd-tip"; tip.hidden = true; box.appendChild(tip); }
    return tip;
  }
  function showTip(box, html, x, y) {
    const tip = tipFor(box);
    tip.innerHTML = html; tip.hidden = false;
    const bw = box.clientWidth, tw = tip.offsetWidth;
    let left = x + 14 - box.scrollLeft;
    if (left + tw > bw - 4) left = Math.max(4, x - tw - 14 - box.scrollLeft);
    tip.style.left = `${left + box.scrollLeft}px`;
    tip.style.top = `${Math.max(4, y - 10)}px`;
  }
  const hideTip = (box) => { const t = box.querySelector(".rd-tip"); if (t) t.hidden = true; };
  const sw = (color) => `<i class="sw" style="background:${color}"></i>`;
  function legend(el, keys) {
    el.innerHTML = keys.map((k) => `<span class="rd-key"><i style="background:${k.color}"></i>${esc(k.name)}</span>`).join("");
  }
  // 白い文字が読みにくい明るい色か（相対輝度で判定）
  function light(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || ""); if (!m) return false;
    const [r, g, b] = [0, 2, 4].map((i) => { const c = parseInt(m[1].slice(i, i + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.3;
  }
  function niceMax(v) {
    const p = 10 ** Math.floor(Math.log10(v));
    for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return m * p;
    return 10 * p;
  }
  function table(el, head, rows) {
    el.innerHTML = `<table class="rd-table"><thead><tr>${head.map((h, i) => `<th scope="col"${h.txt ? ' class="txt"' : ""}>${esc(h.t ?? h)}</th>`).join("")}</tr></thead><tbody>${
      rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td${head[i] && head[i].txt ? ' class="txt"' : ""}>${c}</td>`)).join("")}</tr>`).join("")
    }</tbody></table>`;
  }

  /*
    横棒の図。rows: [{label, cls, bars: [[{v, color, name}]...], right, tip}]
    bars は1行に並べる棒の配列で、棒ごとに区切り（積み上げ）の配列を持つ。
  */
  function hbar(svgSel, boxSel, rows, opt = {}) {
    const svg = $(svgSel), box = $(boxSel);
    const draw = () => {
      const W = Math.max(340, box.clientWidth - 8);
      const nBars = Math.max(...rows.map((r) => r.bars.length));
      const barH = opt.barH || (nBars > 1 ? 11 : 16);
      const rowH = nBars * barH + (nBars - 1) * 2 + 12;
      const labelW = opt.labelW || (W < 520 ? 92 : 128);
      const rightW = opt.rightW ?? 70;
      const top = 22, x0 = labelW, x1 = W - rightW;
      const max = opt.max || niceMax(Math.max(...rows.flatMap((r) => r.bars.map((b) => b.reduce((s, p) => s + (p.v || 0), 0)))) * 1.02);
      const X = (v) => x0 + ((x1 - x0) * v) / max;
      const H = top + rows.length * rowH + 8 + Math.max(0, (opt.refs || []).length - 1) * 13;
      let g = "";
      const ticks = opt.ticks || 5;
      for (let i = 0; i <= ticks; i++) {
        const v = (max * i) / ticks, x = X(v);
        g += `<line class="rd-grid" x1="${x}" x2="${x}" y1="${top - 4}" y2="${H - 8}"/>`;
        g += `<text class="rd-axis-text" x="${x}" y="${top - 9}" text-anchor="middle">${nf(v, opt.tickDigits ?? 0)}${i === ticks && opt.unit ? esc(opt.unit) : ""}</text>`;
      }
      rows.forEach((r, i) => {
        const y = top + i * rowH + 6;
        g += `<text class="rd-row-label ${r.cls || ""}" x="${labelW - 8}" y="${y + (rowH - 12) / 2 + 4}" text-anchor="end">${esc(r.label)}</text>`;
        r.bars.forEach((parts, j) => {
          const by = y + j * (barH + 2);
          let acc = 0;
          parts.forEach((p, k) => {
            if (!p.v) return;
            const xa = X(acc), xb = X(acc + p.v);
            const w = Math.max(0.5, xb - xa - (k < parts.length - 1 ? 1.5 : 0));
            g += `<rect class="rd-bar" x="${xa}" y="${by}" width="${w}" height="${barH}" rx="2" fill="${p.color}"/>`;
            if (opt.inLabels && w > 30) g += `<text class="rd-val-in" x="${xa + w / 2}" y="${by + barH / 2 + 4}" text-anchor="middle"${light(p.color) ? ' style="fill:var(--ink)"' : ""}>${nf(p.v, 0)}</text>`;
            acc += p.v;
          });
          if (opt.valueText) {
            const t = opt.valueText(r, j);
            if (t != null) g += `<text class="rd-val" x="${X(acc) + 5}" y="${by + barH / 2 + 4}">${esc(t)}</text>`;
          }
        });
        if (r.right) g += `<text class="rd-val" x="${W - 4}" y="${y + (rowH - 12) / 2 + 4}" text-anchor="end">${esc(r.right)}</text>`;
        g += `<rect class="rd-hit" data-i="${i}" x="0" y="${y - 5}" width="${W}" height="${rowH}"/>`;
      });
      (opt.refs || []).slice().sort((p, q) => p.v - q.v).forEach((ref, k) => {
        const x = X(ref.v);
        g += `<line class="rd-ref" x1="${x}" x2="${x}" y1="${top - 2}" y2="${H - 8}"/><text class="rd-ref-text" x="${x + 4}" y="${H - 1 + k * 13}">${esc(ref.label)}</text>`;
      });
      svg.setAttribute("viewBox", `0 0 ${W} ${H + 6}`);
      svg.setAttribute("height", H + 6);
      svg.innerHTML = g;
    };
    draw();
    svg.addEventListener("mousemove", (e) => {
      const hit = e.target.closest(".rd-hit");
      if (!hit) return hideTip(box);
      const r = rows[Number(hit.dataset.i)];
      const bb = box.getBoundingClientRect();
      showTip(box, r.tip, e.clientX - bb.left + box.scrollLeft, e.clientY - bb.top);
    });
    svg.addEventListener("mouseleave", () => hideTip(box));
    new ResizeObserver(() => draw()).observe(box);
    return draw;
  }

  // ---------- 共通：折れ線（年ごとの系列を重ねる） ----------
  // opt: {box, svg, table, legend, years, series:[{id,name,color,dash,v:{year:value}}], digits, unit, ref, tableHead}
  function lineChart(opt) {
    const { box, svg } = opt;
    const ys = opt.years;
    const x0 = ys[0], x1 = ys[ys.length - 1];
    const valOf = (s, y) => (s.v[y] == null ? null : s.v[y]);
    if (opt.legend) opt.legend.innerHTML = opt.series.length > 1
      ? opt.series.map((s) => `<span class="rd-key"><i class="line" style="background:${s.color}${s.dash ? ";opacity:.75" : ""}"></i>${esc(s.name)}</span>`).join("") : "";
    let geo = null;
    function draw() {
      const W = Math.max(320, box.clientWidth - 8), narrow = W < 560, H = opt.height || (narrow ? 260 : 320);
      const L = 52, R = opt.series.length > 1 ? (narrow ? 76 : 104) : 20, T = 14, B = 26;
      const vals = opt.series.flatMap((s) => ys.map((y) => valOf(s, y)).filter((v) => v != null));
      const lo = opt.min != null ? opt.min : 0;
      const max = niceMax(Math.max(...vals, opt.ref || 0) * 1.06);
      const X = (y) => L + ((W - L - R) * (y - x0)) / Math.max(1, x1 - x0);
      const Yv = (v) => T + (H - T - B) * (1 - (v - lo) / (max - lo));
      let g = "";
      // 目盛りの間隔が 1・2・2.5・5 の10のべき乗倍になる本数を選ぶ
      const nice = (st) => { const m = st / 10 ** Math.floor(Math.log10(st)); return [1, 2, 2.5, 5, 10].some((x) => Math.abs(m - x) < 1e-9); };
      const nT = [5, 4, 6, 3].find((t) => nice((max - lo) / t)) || 4;
      for (let i = 0; i <= nT; i++) {
        const v = lo + ((max - lo) * i) / nT, y = Yv(v);
        g += `<line class="rd-grid" x1="${L}" x2="${W - R}" y1="${y}" y2="${y}"/><text class="rd-axis-text" x="${L - 6}" y="${y + 4}" text-anchor="end">${nf(v, opt.axisDigits || 0)}</text>`;
      }
      if (opt.ref != null) g += `<line class="rd-ref-line" x1="${L}" x2="${W - R}" y1="${Yv(opt.ref)}" y2="${Yv(opt.ref)}"/>`;
      const step = (x1 - x0) > 14 ? (narrow ? 8 : 4) : (narrow ? 4 : 2);
      for (let y = x0; y <= x1; y += step) g += `<text class="rd-axis-text" x="${X(y)}" y="${H - 6}" text-anchor="middle">${y}</text>`;
      const labels = [];
      opt.series.forEach((s) => {
        const pts = ys.map((y) => [y, valOf(s, y)]).filter(([, v]) => v != null);
        if (!pts.length) return;
        // 値の無い年で線を切る
        let d = "", prev = null;
        pts.forEach(([y, v]) => { d += `${prev != null && ys.indexOf(y) === ys.indexOf(prev) + 1 ? "L" : "M"}${X(y).toFixed(1)},${Yv(v).toFixed(1)}`; prev = y; });
        g += `<path class="rd-line${s.thick ? " is-thick" : ""}" d="${d}" stroke="${s.color}"${s.dash ? ' stroke-dasharray="5 3"' : ""}/>`;
        if (pts.length < 12) pts.forEach(([y, v]) => { g += `<circle class="rd-dot" cx="${X(y)}" cy="${Yv(v)}" r="3.5" fill="${s.color}"/>`; });
        const [ly, lv] = pts[pts.length - 1];
        if (opt.series.length > 1) labels.push({ s, x: X(ly) + 6, y: Yv(lv) + 4 });
      });
      labels.sort((p, q) => p.y - q.y);
      for (let i = 1; i < labels.length; i++) if (labels[i].y - labels[i - 1].y < 14) labels[i].y = labels[i - 1].y + 14;
      labels.forEach((l) => { g += `<text class="rd-line-label" x="${l.x}" y="${l.y}">${esc((narrow || l.s.labelShort) && l.s.short ? l.s.short : l.s.name)}</text>`; });
      g += `<line class="rd-cross" x1="0" x2="0" y1="${T}" y2="${H - B}" visibility="hidden"/>`;
      g += `<rect class="rd-hit" x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}"/>`;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("height", H);
      svg.innerHTML = g;
      geo = { X, L, R, W };
    }
    svg.addEventListener("mousemove", (e) => {
      if (!geo) return;
      const bb = svg.getBoundingClientRect(), sx = (e.clientX - bb.left) * (geo.W / bb.width);
      const raw = x0 + ((sx - geo.L) / (geo.W - geo.L - geo.R)) * (x1 - x0);
      const y = ys.reduce((a, b) => (Math.abs(b - raw) < Math.abs(a - raw) ? b : a), ys[0]);
      const cross = svg.querySelector(".rd-cross"); cross.setAttribute("x1", geo.X(y)); cross.setAttribute("x2", geo.X(y)); cross.setAttribute("visibility", "visible");
      const rows = opt.series.map((s) => ({ s, v: valOf(s, y) })).filter((r) => r.v != null).sort((p, q) => q.v - p.v)
        .map((r) => `<span>${sw(r.s.color)}${esc(r.s.name)}：${nf(r.v, opt.digits || 0)}${esc(opt.unit || "")}${opt.note ? esc(opt.note(r.s, y)) : ""}</span>`).join("");
      const bx = box.getBoundingClientRect();
      showTip(box, `<b>${esc(opt.yearLabel ? opt.yearLabel(y) : y + "年")}</b>${rows || "<span>値なし</span>"}`, e.clientX - bx.left + box.scrollLeft, e.clientY - bx.top);
    });
    svg.addEventListener("mouseleave", () => { hideTip(box); const c = svg.querySelector(".rd-cross"); if (c) c.setAttribute("visibility", "hidden"); });
    if (opt.table) table(opt.table, [opt.tableHead || "年", ...opt.series.map((s) => s.name)],
      ys.filter((y) => opt.series.some((s) => valOf(s, y) != null)).map((y) => [esc(opt.yearLabel ? opt.yearLabel(y) : String(y)), ...opt.series.map((s) => nf(valOf(s, y), opt.digits || 0))]));
    draw();
    new ResizeObserver(() => draw()).observe(box);
  }

  // ---------- 主な内容：大学の研究開発費の伸び ----------
  if (D.univTrend && D.univTrend.JPN) {
    const T0 = 2000;
    const ids = [["JPN", "--c-jpn"], ["USA", "--c-usa"], ["DEU", "--c-deu"], ["KOR", "--c-kor"]];
    const idx = (a) => {
      const t = D.univTrend[a] || {}, base = t[T0] && t[T0][0];
      const v = {}; Object.keys(t).forEach((y) => { if (base && t[y][0] != null) v[y] = Math.round((t[y][0] / base) * 1000) / 10; });
      return v;
    };
    const series = ids.filter(([a]) => D.univTrend[a]).map(([a, c]) => ({ id: a, name: name(a), color: c ? css(c) : css("--ink-soft"), dash: !c, thick: a === "JPN", v: idx(a) }));
    const years = []; for (let y = T0; y <= Y; y++) years.push(y);
    const brk = (a, y) => (D.univTrend[a][y] && D.univTrend[a][y][2] === "B" ? "（この年に統計の取り方が変わった）" : "");
    lineChart({ box: $("#uGBox"), svg: $("#uG"), table: $("#uGTable"), legend: $("#uGLegend"), years, series, digits: 1, ref: 100, note: (s, y) => brk(s.id, y) });
    const breaks = series.map((s) => [s.name, Object.keys(D.univTrend[s.id]).filter((y) => D.univTrend[s.id][y][2] === "B")]).filter(([, b]) => b.length);
    fill("uGBreaks", breaks.map(([n, b]) => `${esc(n)}は${b.join("・")}年`).join("、"));
    const last = (a) => { const t = D.univTrend[a]; const y = Math.max(...Object.keys(t).map(Number).filter((k) => t[k][0] != null)); return { y, q: t[y][0], p: t[y][1] }; };
    const g = (a) => { const l = last(a); return l.q / D.univTrend[a][T0][0]; };
    const pj = D.univTrend.JPN;
    fill("uGLead", `物価の上昇分を除くと、日本の大学の研究開発費は${T0}年から${last("JPN").y}年までに約${nf(g("JPN"), 2)}倍で、ほとんど増えていません。同じ期間に米国は約${nf(g("USA"), 1)}倍、ドイツは約${nf(g("DEU"), 1)}倍、韓国は約${nf(g("KOR"), 1)}倍になりました。中国は約${nf(g("CHN"), 0)}倍です。`);
    const cards = [
      ["GDP 比では下がっている", `日本の大学の研究開発費は GDP の${nf(pj[T0][1], 2)}%から${nf(last("JPN").p, 2)}%に下がりました。米国は${nf(D.univTrend.USA[T0][1], 2)}%から${nf(last("USA").p, 2)}%、ドイツは${nf(D.univTrend.DEU[T0][1], 2)}%から${nf(last("DEU").p, 2)}%に上がっています。`],
      ["2000年には米国の半分近くあった", `${T0}年の日本の大学の研究開発費は米国の約${nf((D.univTrend.JPN[T0][0] / D.univTrend.USA[T0][0]) * 100, 0)}%でした。${last("JPN").y}年には約${nf((last("JPN").q / last("USA").q) * 100, 0)}%です。ドイツには${(() => { for (let y = T0; y <= Y; y++) { const j = D.univTrend.JPN[y], d = D.univTrend.DEU[y]; if (j && d && d[0] > j[0]) return y; } return "—"; })()}年に抜かれました。`],
    ];
    $("#uGFindings").innerHTML = cards.map(([h, p]) => `<div class="rd-finding"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("");
  }

  // ---------- 主な内容：日本の大学の研究開発費の出どころの推移 ----------
  if (D.univFund && D.univFund.JPN) {
    const F = D.univFund.JPN;
    const ys = Object.keys(F).map(Number).sort((a, b) => a - b);
    const mk = (i, id, nm, short, color) => ({ id, name: nm, short, color, v: Object.fromEntries(ys.map((y) => [y, F[y][i]])) });
    const series = [
      mk(3, "OWN", "大学・非営利団体の自己資金など", "自己資金など", "#8c968b"),
      mk(0, "GUF", "政府（大学の基盤経費）", "政府・基盤経費", "#b5480f"),
      mk(1, "GOV_OTH", "政府（そのほかの資金）", "政府・そのほか", "#f47230"),
      mk(2, "BES", "企業", "企業", "#257de0"),
    ];
    // 海外は年に数十億円と小さいので「自己資金など」に入れる
    ys.forEach((y) => { series[0].v[y] = Math.round((F[y][3] + F[y][4]) * 10) / 10; });
    series.forEach((x) => { x.labelShort = true; });
    lineChart({ box: $("#uFBox"), svg: $("#uF"), table: $("#uFTable"), legend: $("#uFLegend"), years: ys, series, digits: 0, unit: "億円", axisDigits: 0 });
    const a = ys[0], b = ys[ys.length - 1], minGuf = ys.reduce((m, y) => (F[y][0] < F[m][0] ? y : m), a);
    fill("uFLead", `日本の大学の研究開発費は、${a}年の約${nf(F[a][5] / 10000, 2)}兆円から${b}年の約${nf(F[b][5] / 10000, 2)}兆円へ、物価を除かない金額でも${nf((F[b][5] / F[a][5] - 1) * 100, 0)}%しか増えていません。政府の基盤経費は${a}年の約${nf(Math.round(F[a][0] / 10) * 10)}億円から${minGuf}年の約${nf(Math.round(F[minGuf][0] / 10) * 10)}億円まで減り、${b}年は約${nf(Math.round(F[b][0] / 10) * 10)}億円です。増えたのは、科研費や委託研究などのそのほかの政府の資金と、企業からの資金です。`);
  }

  // ---------- 主な内容：研究資金の流れ（サンキー図） ----------
  if (D.sankey && D.sankey.JPN) {
    const SRC = [
      { id: "BES", name: "企業", short: "企業", color: "#257de0" },
      { id: "GOV_GUF", name: "政府（大学の基盤経費）", short: "政府・基盤経費", color: "#b5480f" },
      { id: "GOV_OTH", name: "政府（そのほかの資金）", short: "政府・そのほか", color: "#f47230" },
      { id: "OWN", name: "大学・非営利団体の自己資金", short: "自己資金", color: "#a3aba2" },
      { id: "ROW", name: "海外", short: "海外", color: "#6a4ce2" },
    ];
    const DST = [
      { id: "BES", name: "企業" }, { id: "HES", name: "大学" }, { id: "GOV", name: "公的研究機関" }, { id: "PNP", name: "非営利団体" },
    ];
    const box = $("#skBox"), svg = $("#sk"), sel = $("#skArea");
    const areas = FOCUS.filter((a) => D.sankey[a]);
    sel.innerHTML = areas.map((a) => `<option value="${a}"${a === "JPN" ? " selected" : ""}>${esc(name(a))}</option>`).join("");
    let area = "JPN";
    const K = () => D.sankey[area];
    const isYen = () => area === "JPN";
    const money = (v) => {
      if (!isYen()) return usd(v);
      return v >= 10000 ? `約${nf(v / 10000, v >= 100000 ? 1 : 2)}兆円` : `約${nf(Math.round(v / 10) * 10)}億円`;
    };
    const pct = (v, t) => `${nf((v / t) * 100, 1)}%`;
    let flowsDrawn = [];
    let hideSelf = false; // 企業が自社で使う分（企業 → 企業）を除いて見る
    const shownFlows = () => K().flows.filter((f) => !(hideSelf && f[0] === "BES" && f[1] === "BES"));

    function draw() {
      const k = { ...K(), flows: shownFlows() }, total = K().total;
      const shownTotal = k.flows.reduce((a, f) => a + f[2], 0);
      const W = Math.max(340, box.clientWidth - 8), narrow = W < 600;
      const L = narrow ? 104 : 190, R = narrow ? 122 : 150, nodeW = 12, top = 30, gap = narrow ? 18 : 22;
      const inner = narrow ? 300 : 360;
      const sumBy = (key, id) => k.flows.filter((f) => f[key] === id).reduce((a, f) => a + f[2], 0);
      const left = SRC.map((n) => ({ ...n, v: sumBy(0, n.id) })).filter((n) => n.v > 0);
      const right = DST.map((n) => ({ ...n, v: sumBy(1, n.id) })).filter((n) => n.v > 0);
      const scale = inner / shownTotal;
      const place = (nodes) => { let y = top; nodes.forEach((n) => { n.h = Math.max(2, n.v * scale); n.y = y; y += n.h + gap; }); return y; };
      const hL = place(left), hR = place(right);
      // 名前と金額の2行が重ならないよう、ラベルの位置だけ下へずらす
      const labelPos = (nodes) => { let last = -Infinity; nodes.forEach((n) => { n.ly = Math.max(n.y + n.h / 2, last + 36); last = n.ly; }); return last + 24; };
      const H = Math.max(hL, hR, labelPos(left), labelPos(right)) + 6;
      const x0 = L, x1 = W - R - nodeW;
      // 帯の位置：出る側は行き先の順、入る側は出どころの順に積む
      const outY = Object.fromEntries(left.map((n) => [n.id, n.y]));
      const inY = Object.fromEntries(right.map((n) => [n.id, n.y]));
      const order = (list, ids) => list.slice().sort((a, b) => ids.indexOf(a) - ids.indexOf(b));
      const flows = k.flows.map((f) => ({ s: f[0], t: f[1], v: f[2], h: Math.max(0.6, f[2] * scale) }));
      const dstIds = DST.map((d) => d.id), srcIds = SRC.map((d) => d.id);
      flows.sort((a, b) => srcIds.indexOf(a.s) - srcIds.indexOf(b.s) || dstIds.indexOf(a.t) - dstIds.indexOf(b.t));
      flows.forEach((f) => { f.y0 = outY[f.s]; outY[f.s] += f.v * scale; });
      flows.slice().sort((a, b) => dstIds.indexOf(a.t) - dstIds.indexOf(b.t) || srcIds.indexOf(a.s) - srcIds.indexOf(b.s))
        .forEach((f) => { f.y1 = inY[f.t]; inY[f.t] += f.v * scale; });
      const color = Object.fromEntries(SRC.map((n) => [n.id, n.color]));
      let g = `<text class="rd-sk-head" x="${x0 + nodeW}" y="14" text-anchor="end">お金を出した側</text><text class="rd-sk-head" x="${x1}" y="14">研究に使った側</text>`;
      const xm = (x0 + nodeW + x1) / 2;
      flows.forEach((f, i) => {
        const a = x0 + nodeW, b = x1;
        g += `<path class="rd-sk-flow" data-i="${i}" fill="${color[f.s]}" d="M${a},${f.y0}C${xm},${f.y0} ${xm},${f.y1} ${b},${f.y1}L${b},${f.y1 + f.h}C${xm},${f.y1 + f.h} ${xm},${f.y0 + f.h} ${a},${f.y0 + f.h}Z"/>`;
      });
      left.forEach((n) => {
        g += `<rect class="rd-sk-node" x="${x0}" y="${n.y}" width="${nodeW}" height="${n.h}" fill="${n.color}"/>`;
        g += `<text class="rd-sk-name" x="${x0 - 8}" y="${n.ly - 2}" text-anchor="end">${esc(narrow ? n.short : n.name)}</text>`;
        g += `<text class="rd-sk-val" x="${x0 - 8}" y="${n.ly + 13}" text-anchor="end">${esc(money(n.v))}・${pct(n.v, total)}</text>`;
      });
      right.forEach((n) => {
        g += `<rect class="rd-sk-node is-right" x="${x1}" y="${n.y}" width="${nodeW}" height="${n.h}"/>`;
        g += `<text class="rd-sk-name" x="${x1 + nodeW + 8}" y="${n.ly - 2}">${esc(n.name)}</text>`;
        g += `<text class="rd-sk-val" x="${x1 + nodeW + 8}" y="${n.ly + 13}">${esc(money(n.v))}・${pct(n.v, total)}</text>`;
      });
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("height", H);
      svg.innerHTML = g;
      flowsDrawn = flows;
      draw.left = left; draw.right = right;
    }
    svg.addEventListener("mousemove", (e) => {
      const el = e.target.closest(".rd-sk-flow");
      if (!el) return hideTip(box);
      const f = flowsDrawn[Number(el.dataset.i)], k = K();
      const sN = SRC.find((n) => n.id === f.s).name, tN = DST.find((n) => n.id === f.t).name;
      const tTot = k.flows.filter((x) => x[1] === f.t).reduce((a, x) => a + x[2], 0);
      const sTot = k.flows.filter((x) => x[0] === f.s).reduce((a, x) => a + x[2], 0);
      const bb = box.getBoundingClientRect();
      showTip(box, `<b>${esc(sN)} → ${esc(tN)}</b><span>${esc(money(f.v))}</span><span>${esc(tN)}が使った額の ${pct(f.v, tTot)}</span><span>${esc(sN)}が出した額の ${pct(f.v, sTot)}</span>`,
        e.clientX - bb.left + box.scrollLeft, e.clientY - bb.top);
    });
    svg.addEventListener("mouseleave", () => hideTip(box));

    function texts() {
      const k = K(), f = (s, t) => (k.flows.find((x) => x[0] === s && x[1] === t) || [0, 0, 0])[2];
      const into = (t) => k.flows.filter((x) => x[1] === t).reduce((a, x) => a + x[2], 0);
      const from = (s) => k.flows.filter((x) => x[0] === s).reduce((a, x) => a + x[2], 0);
      const hes = into("HES"), gov = from("GOV_GUF") + from("GOV_OTH");
      $("#skTitleArea").textContent = name(area);
      $("#skTitleYear").textContent = k.y;
      $("#skUnit").textContent = isYen() ? "円" : "10億ドル（購買力平価）";
      const cards = [
        ["企業のお金はほぼ企業の中で使われる", `企業が出した${money(from("BES"))}のうち、${pct(f("BES", "BES"), from("BES"))}は企業自身の研究に使われています。大学に流れたのは${money(f("BES", "HES"))}（${pct(f("BES", "HES"), from("BES"))}）です。`],
        ["大学の研究費の出どころ", `大学が使った${money(hes)}のうち、政府の基盤経費は${pct(f("GOV_GUF", "HES"), hes)}、そのほかの政府の資金は${pct(f("GOV_OTH", "HES"), hes)}、企業は${pct(f("BES", "HES"), hes)}、大学などの自己資金は${pct(f("OWN", "HES"), hes)}です。`],
      ];
      $("#skFindings").innerHTML = cards.map(([h, p]) => `<div class="rd-finding"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("");
      // 表：行が出どころ、列が使った側
      const dsts = DST.filter((d) => into(d.id) > 0);
      table($("#skTable"), [`出どころ＼使った側（${isYen() ? "億円" : "10億ドル"}）`, ...dsts.map((d) => d.name), "合計"],
        SRC.filter((n) => from(n.id) > 0).map((n) => [esc(n.name), ...dsts.map((d) => nf(f(n.id, d.id), isYen() ? 0 : 1)), nf(from(n.id), isYen() ? 0 : 1)])
          .concat([["合計", ...dsts.map((d) => nf(into(d.id), isYen() ? 0 : 1)), nf(k.total, isYen() ? 0 : 1)]]));
      if (area === "JPN") {
        const hesGov = f("GOV_GUF", "HES") + f("GOV_OTH", "HES");
        fill("flowLead", `${k.y}年の日本の研究開発費は${money(k.total)}です。お金の${pct(from("BES"), k.total)}を企業が出していて、政府は${pct(gov, k.total)}です。大学が使ったのは${money(hes)}で、全体の${pct(hes, k.total)}にとどまります。大学の研究費のうち政府の資金は${pct(hesGov, hes)}で、そのうち使い道を決めない基盤経費が${money(f("GOV_GUF", "HES"))}です。`);
        fill("jpTotal", nf(k.total / 10000, 1));
        fill("jpUniv", nf(hes / 10000, 2));
        fill("jpYear", String(k.y));
      }
    }
    sel.addEventListener("change", () => { area = sel.value; draw(); texts(); });
    document.querySelectorAll("#skMode .rd-seg-btn").forEach((b) => b.addEventListener("click", () => {
      hideSelf = b.dataset.self === "hide";
      document.querySelectorAll("#skMode .rd-seg-btn").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const self = (K().flows.find((x) => x[0] === "BES" && x[1] === "BES") || [0, 0, 0])[2];
      $("#skNote").textContent = hideSelf ? `企業が自社の研究に使った${money(self)}（${pct(self, K().total)}）を除いて描いています。割合は除く前の総額に対する値です。` : "";
      hideTip(box); draw();
    }));
    texts();
    draw();
    new ResizeObserver(() => draw()).observe(box);
  }
  fill("univRatio", nf(ratio((us.perUnivResearcher || {}).v, (jp.perUnivResearcher || {}).v), 1));

  // ---------- 図1：総額を2通りに ----------
  {
    const K = [{ name: "購買力平価で換算", color: css("--c-a") }, { name: "市場の為替で換算", color: css("--c-b") }];
    legend($("#f1Legend"), K);
    const ids = FOCUS.filter((a) => S[a]).sort((a, b) => S[b].ppp - S[a].ppp);
    const rows = ids.map((a) => {
      const s = S[a];
      return {
        label: name(a), cls: AGG.has(a) ? "is-agg" : "is-focus",
        bars: [[{ v: s.ppp, color: K[0].color }], [{ v: s.mkt, color: K[1].color }]],
        tip: `<b>${esc(name(a))}（${s.year}年）</b><span>${sw(K[0].color)}購買力平価：${usd(s.ppp)}</span><span>${sw(K[1].color)}市場の為替：${s.mkt == null ? "値なし" : usd(s.mkt)}</span>`,
      };
    });
    hbar("#f1", "#f1Box", rows, { valueText: (r, j) => { const s = S[ids[rows.indexOf(r)]]; const v = j ? s.mkt : s.ppp; return v == null ? "—" : nf(v, 0); }, rightW: 40 });
    table($("#f1Table"), ["国・地域", "年", "購買力平価（10億ドル）", "市場の為替（10億ドル）", "GDP比（%）", "人口1人あたり（ドル、購買力平価）"],
      ids.map((a) => { const s = S[a]; return [esc(name(a)) + flag(s.status), s.year, nf(s.ppp, 1), nf(s.mkt, 1), nf(s.pct, 2), nf(s.perCapita)]; }));

    const cards = [];
    if (cn.ppp > us.ppp) cards.push(["購買力平価では中国が1位", `${Y}年の中国は${usd(cn.ppp)}で、米国の${usd(us.ppp)}を約${nf((cn.ppp / us.ppp - 1) * 100, 0)}%上回りました。物価の違いを考えると、中国は米国と同じくらいの量の研究をしていることになります。`]);
    if (us.mkt > cn.mkt) cards.push(["市場の為替では米国が中国の約" + nf(ratio(us.mkt, cn.mkt), 1) + "倍", `市場の為替で換算すると中国は${usd(cn.mkt)}です。人民元の購買力平価が市場の為替より大幅に元高のため、換算の仕方で金額がおよそ倍も変わります。`]);
    if (jp.mkt && de.mkt) cards.push(["日本とドイツはほぼ同じ額", `市場の為替では日本が${usd(jp.mkt)}、ドイツが${usd(de.mkt)}です。購買力平価では日本が${usd(jp.ppp)}で、ドイツの${usd(de.ppp)}より大きくなります。円安の影響で、ドルで見た日本の額は小さく見えます。`]);
    $("#f1Findings").innerHTML = cards.map(([h, p]) => `<div class="rd-finding"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("");
  }

  // ---------- 図2：推移 ----------
  {
    const box = $("#f2Box"), svg = $("#f2");
    const LC = { USA: css("--c-usa"), CHN: css("--c-chn"), JPN: css("--c-jpn"), DEU: css("--c-deu"), KOR: css("--c-kor") };
    const state = { mode: "real", on: new Set(D.lines), extra: "" };
    const idx = { real: 1, pct: 2 };
    const sel = $("#f2Extra");
    Object.keys(D.trend).filter((a) => !D.lines.includes(a)).sort((a, b) => name(a).localeCompare(name(b), "ja"))
      .forEach((a) => sel.insertAdjacentHTML("beforeend", `<option value="${esc(a)}">${esc(name(a))}</option>`));
    sel.addEventListener("change", () => { state.extra = sel.value; draw(); });
    const leg = $("#f2Legend");
    leg.innerHTML = D.lines.map((a) => `<button type="button" class="rd-key rd-key-btn" data-a="${a}" aria-pressed="true"><i class="line" style="background:${LC[a]}"></i>${esc(name(a))}</button>`).join("");
    leg.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      const on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(on));
      on ? state.on.add(b.dataset.a) : state.on.delete(b.dataset.a);
      draw();
    });
    document.querySelectorAll("#trend .rd-seg-btn").forEach((b) => b.addEventListener("click", () => {
      state.mode = b.dataset.mode;
      document.querySelectorAll("#trend .rd-seg-btn").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      draw();
    }));
    const val = (a, y) => { const r = D.trend[a] && D.trend[a][y]; return r ? r[idx[state.mode]] : null; };
    const years = []; for (let y = 2000; y <= Y; y++) years.push(y);
    let geo = null;

    function draw() {
      const W = Math.max(340, box.clientWidth - 8), H = W < 560 ? 300 : 380;
      const L = 48, R = W < 560 ? 64 : 84, T = 14, B = 26;
      const shown = [...D.lines.filter((a) => state.on.has(a)), ...(state.extra ? [state.extra] : [])];
      const vals = shown.flatMap((a) => years.map((y) => val(a, y)).filter((v) => v != null));
      const max = niceMax(Math.max(1, ...vals) * 1.05);
      const X = (y) => L + ((W - L - R) * (y - 2000)) / (Y - 2000);
      const Yv = (v) => T + (H - T - B) * (1 - v / max);
      let g = "";
      for (let i = 0; i <= 5; i++) {
        const v = (max * i) / 5, y = Yv(v);
        g += `<line class="rd-grid" x1="${L}" x2="${W - R}" y1="${y}" y2="${y}"/><text class="rd-axis-text" x="${L - 6}" y="${y + 4}" text-anchor="end">${nf(v, state.mode === "pct" ? 1 : 0)}</text>`;
      }
      for (let y = 2000; y <= Y; y += 4) g += `<text class="rd-axis-text" x="${X(y)}" y="${H - 6}" text-anchor="middle">${y}</text>`;
      const labels = [];
      shown.forEach((a) => {
        const pts = years.map((y) => [y, val(a, y)]).filter(([, v]) => v != null);
        if (!pts.length) return;
        const color = LC[a] || css("--ink-soft");
        const d = pts.map(([y, v], i) => `${i ? "L" : "M"}${X(y).toFixed(1)},${Yv(v).toFixed(1)}`).join("");
        g += `<path class="rd-line" d="${d}" stroke="${color}"${LC[a] ? "" : ' stroke-dasharray="5 3"'}/>`;
        const [ly, lv] = pts[pts.length - 1];
        labels.push({ a, x: X(ly) + 6, y: Yv(lv) + 4, color });
      });
      labels.sort((p, q) => p.y - q.y);
      for (let i = 1; i < labels.length; i++) if (labels[i].y - labels[i - 1].y < 14) labels[i].y = labels[i - 1].y + 14;
      labels.forEach((l) => { g += `<text class="rd-line-label" x="${l.x}" y="${l.y}">${esc(name(l.a))}</text>`; });
      g += `<line class="rd-cross" id="f2Cross" x1="0" x2="0" y1="${T}" y2="${H - B}" visibility="hidden"/>`;
      g += `<rect class="rd-hit" x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}"/>`;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("height", H);
      svg.innerHTML = g;
      geo = { X, L, R, W, shown };
      $("#f2TitleText").textContent = state.mode === "pct" ? "研究開発費の GDP 比の推移（%）" : "研究開発費の推移（10億ドル、2020年の物価・購買力平価）";
      $("#f2Sub").textContent = state.mode === "pct" ? "国内の研究開発費を GDP で割った値です。" : "物価の上昇分を除いた値です。国どうしの換算には購買力平価を使っています。";
      drawTable();
    }
    function drawTable() {
      const shown = [...D.lines, ...(state.extra ? [state.extra] : [])];
      const ys = years.filter((y) => y % 2 === 0 || y === Y);
      table($("#f2Table"), ["年", ...shown.map(name)], ys.map((y) => [String(y), ...shown.map((a) => nf(val(a, y), state.mode === "pct" ? 2 : 1))]));
    }
    svg.addEventListener("mousemove", (e) => {
      if (!geo) return;
      const bb = svg.getBoundingClientRect(), sx = (e.clientX - bb.left) * (geo.W / bb.width);
      const y = Math.round(2000 + ((sx - geo.L) / (geo.W - geo.L - geo.R)) * (Y - 2000));
      if (y < 2000 || y > Y) return hideTip(box);
      const cross = $("#f2Cross"); cross.setAttribute("x1", geo.X(y)); cross.setAttribute("x2", geo.X(y)); cross.setAttribute("visibility", "visible");
      const lines = geo.shown.map((a) => ({ a, v: val(a, y), st: D.trend[a] && D.trend[a][y] ? D.trend[a][y][4] : "" }))
        .filter((r) => r.v != null).sort((p, q) => q.v - p.v)
        .map((r) => `<span>${sw(LC[r.a] || css("--ink-soft"))}${esc(name(r.a))}：${nf(r.v, state.mode === "pct" ? 2 : 1)}${state.mode === "pct" ? "%" : ""}${r.st && D.status[r.st] ? `（${esc(D.status[r.st])}）` : ""}</span>`).join("");
      const bx = box.getBoundingClientRect();
      showTip(box, `<b>${y}年</b>${lines || "<span>値なし</span>"}`, e.clientX - bx.left + box.scrollLeft, e.clientY - bx.top);
    });
    svg.addEventListener("mouseleave", () => { hideTip(box); const c = $("#f2Cross"); if (c) c.setAttribute("visibility", "hidden"); });
    new ResizeObserver(() => draw()).observe(box);

    const growth = (a) => {
      const t = D.trend[a]; const y0 = Object.keys(t).map(Number).filter((y) => t[y][1] != null).sort((p, q) => p - q)[0];
      return t[y0] && t[Y] && t[Y][1] ? { y0, r: t[Y][1] / t[y0][1] } : null;
    };
    const gc = growth("CHN"), gu = growth("USA"), gj = growth("JPN"), gd = growth("DEU");
    if (gc && gu && gj) fill("trendLead", `物価の上昇分を除いて比べると、${gc.y0}年から${Y}年までに中国の研究開発費は約${nf(gc.r, 1)}倍になりました。同じ期間に米国は約${nf(gu.r, 1)}倍、ドイツは約${nf(gd.r, 1)}倍、日本は約${nf(gj.r, 1)}倍です。日本は GDP 比では高い水準を保っていますが、総額の伸びはこの5か国の中で最も小さくなっています。`);
  }

  // ---------- 図3：GDP比 ----------
  {
    const ids = countries.filter((a) => S[a].pct != null).sort((a, b) => S[b].pct - S[a].pct);
    const rank = ids.indexOf("JPN") + 1;
    fill("intLead", `最新年の日本は${nf(jp.pct, 2)}%で、OECD の統計に値がある${ids.length}の国・地域の中で${rank}番目に高い水準です。総額では大きい中国（${nf(cn.pct, 2)}%）は、GDP 比では OECD 全体（${nf(S.OECD.pct, 2)}%）とほぼ同じです。`);
    const rows = ids.map((a) => {
      const s = S[a], f = FOCUS.includes(a);
      return {
        label: name(a), cls: f ? "is-focus" : "",
        bars: [[{ v: s.pct, color: f ? css("--accent") : css("--c-other") }]],
        tip: `<b>${esc(name(a))}（${s.year}年）</b><span>GDP 比：${nf(s.pct, 2)}%</span>${s.status && D.status[s.status] ? `<span>${esc(D.status[s.status])}</span>` : ""}`,
      };
    });
    hbar("#f3", "#f3Box", rows, { barH: 12, valueText: (r) => nf(r.bars[0][0].v, 2), rightW: 34, unit: "%", tickDigits: 0,
      refs: [{ v: S.OECD.pct, label: `OECD ${nf(S.OECD.pct, 2)}%` }, { v: S.EU27_2020.pct, label: `EU ${nf(S.EU27_2020.pct, 2)}%` }] });
    table($("#f3Table"), ["国・地域", "年", "GDP比（%）"], [...ids, "EU27_2020", "OECD"].map((a) => [esc(name(a)) + flag(S[a].status), S[a].year, nf(S[a].pct, 2)]));
  }

  // ---------- 図4：負担と使用 ----------
  {
    const VIEWS = {
      fund: { title: "研究開発費の負担の内訳（%）", keys: [["企業", "--c-a"], ["政府", "--c-b"], ["海外", "--c-d"], ["その他", "--c-other"]] },
      perf: { title: "研究開発費の使用の内訳（%）", keys: [["企業", "--c-a"], ["大学", "--c-c"], ["政府", "--c-b"], ["非営利団体", "--c-other"]] },
    };
    const ids = FOCUS.concat("OECD").filter((a) => S[a] && S[a].fund && S[a].perf);
    let redraw = null;
    const render = (view) => {
      const V = VIEWS[view];
      const keys = V.keys.map(([n, c]) => ({ name: n, color: css(c) }));
      legend($("#f4Legend"), keys);
      $("#f4TitleText").textContent = V.title;
      const sorted = ids.slice().sort((a, b) => S[b][view].v[0] - S[a][view].v[0]);
      const rows = sorted.map((a) => {
        const s = S[a][view];
        return {
          label: name(a), cls: AGG.has(a) ? "is-agg" : "is-focus", right: `${s.y}年`,
          bars: [s.v.map((v, i) => ({ v: v || 0, color: keys[i].color }))],
          tip: `<b>${esc(name(a))}（${s.y}年）</b>${s.v.map((v, i) => `<span>${sw(keys[i].color)}${keys[i].name}：${v == null ? "公表なし" : nf(v, 1) + "%"}</span>`).join("")}${s.partial ? "<span>海外とその他を分けた値がないため、残りをその他にまとめました</span>" : ""}`,
        };
      });
      $("#f4Box").innerHTML = '<svg class="rd-chart" id="f4" role="img" aria-labelledby="f4Title"></svg>';
      hbar("#f4", "#f4Box", rows, { max: 100, inLabels: true, rightW: 52, unit: "%", barH: 20 });
      table($("#f4Table"), ["国・地域", "年", ...keys.map((k) => k.name + "（%）")], sorted.map((a) => [esc(name(a)), S[a][view].y, ...S[a][view].v.map((v) => nf(v, 1))]));
    };
    document.querySelectorAll("#structure .rd-seg-btn").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll("#structure .rd-seg-btn").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      render(b.dataset.view);
    }));
    render("fund");
    fill("strLead", `日本は企業が研究開発費の${nf(jp.fund.v[0], 1)}%を出し、政府は${nf(jp.fund.v[1], 1)}%です。政府の割合はドイツが${nf(de.fund.v[1], 1)}%、フランスが${nf(fr.fund.v[1], 1)}%で、日本より大きくなっています。使う側で見ると、日本の大学は全体の${nf(jp.perf.v[1], 1)}%です。`);
  }

  // ---------- 図5：基礎研究 ----------
  {
    const ids = countries.filter((a) => S[a].basic && S[a].ppp >= 30).sort((a, b) => S[b].basic.v - S[a].basic.v);
    const rows = ids.map((a) => {
      const f = FOCUS.includes(a), b = S[a].basic;
      return { label: name(a), cls: f ? "is-focus" : "", right: `${b.y}年`, bars: [[{ v: b.v, color: f ? css("--accent") : css("--c-other") }]],
        tip: `<b>${esc(name(a))}（${b.y}年）</b><span>基礎研究の割合：${nf(b.v, 1)}%</span>` };
    });
    hbar("#f5", "#f5Box", rows, { barH: 12, valueText: (r) => nf(r.bars[0][0].v, 1), rightW: 46, unit: "%" });
    table($("#f5Table"), ["国・地域", "年", "基礎研究の割合（%）"], ids.map((a) => [esc(name(a)), S[a].basic.y, nf(S[a].basic.v, 1)]));
    const pick = ["FRA", "KOR", "USA", "JPN", "CHN"].filter((a) => S[a].basic).sort((a, b) => S[b].basic.v - S[a].basic.v);
    fill("basicLead", `主な国の基礎研究の割合は、${pick.map((a) => `${name(a)}${nf(S[a].basic.v, 1)}%`).join("、")}です。中国は総額が大きい一方で、基礎研究の割合は低くなっています。`);
  }

  // ---------- 図6：政府の研究開発予算 ----------
  {
    const keys = [["経済開発", "--c-s1"], ["国防", "--c-s2"], ["健康と環境", "--c-s3"], ["宇宙", "--c-s4"], ["基礎的な研究", "--c-s5"], ["その他", "--c-other"]].map(([n, c]) => ({ name: n, color: css(c) }));
    legend($("#f6Legend"), keys);
    // 元の並び: 国防, 経済開発, 健康と環境, 教育と社会, 宇宙, 目的を定めない研究, 大学の一般資金, 分類なし
    const parts = (v) => [v[1], v[0], v[2], v[4], v[5] + v[6], v[3] + v[7]].map((x) => Math.round(x * 10) / 10);
    const ids = FOCUS.concat("OECD").filter((a) => S[a] && S[a].gbard).sort((a, b) => parts(S[b].gbard.v)[4] - parts(S[a].gbard.v)[4]);
    const rows = ids.map((a) => {
      const g = S[a].gbard, p = parts(g.v);
      return { label: name(a), cls: AGG.has(a) ? "is-agg" : "is-focus", right: g.total ? `${nf(g.total, 0)}（${g.y}年）` : `${g.y}年`,
        bars: [p.map((v, i) => ({ v, color: keys[i].color }))],
        tip: `<b>${esc(name(a))}（${g.y}年）</b>${p.map((v, i) => `<span>${sw(keys[i].color)}${keys[i].name}：${nf(v, 1)}%</span>`).join("")}${g.total ? `<span>総額：${usd(g.total)}（購買力平価）</span>` : ""}` };
    });
    hbar("#f6", "#f6Box", rows, { max: 100, inLabels: true, rightW: 96, unit: "%", barH: 20 });
    table($("#f6Table"), ["国・地域", "年", "総額（10億ドル）", ...keys.map((k) => k.name + "（%）")], ids.map((a) => [esc(name(a)), S[a].gbard.y, nf(S[a].gbard.total, 1), ...parts(S[a].gbard.v).map((v) => nf(v, 1))]));
    const pj = parts(jp.gbard.v), pu = parts(us.gbard.v), pd = parts(de.gbard.v);
    fill("govLead", `米国は予算の${nf(pu[1], 1)}%が国防で、日本は${nf(pj[1], 1)}%です。日本は経済開発の割合が${nf(pj[0], 1)}%と大きく、ドイツは目的を定めない研究と大学への資金を合わせた「基礎的な研究」が${nf(pd[4], 1)}%を占めます。`);
  }

  // ---------- 図7：直接の資金と税制 ----------
  {
    const keys = [{ name: "直接の資金（補助金・委託費など）", color: css("--c-a") }, { name: "税制による支援", color: css("--c-b") }];
    legend($("#f7Legend"), keys);
    const ids = FOCUS.concat("OECD").filter((a) => S[a] && S[a].support).sort((a, b) => (S[b].support.direct + S[b].support.tax) - (S[a].support.direct + S[a].support.tax));
    const rows = ids.map((a) => {
      const s = S[a].support;
      return { label: name(a), cls: AGG.has(a) ? "is-agg" : "is-focus", right: `${s.y}年`,
        bars: [[{ v: s.direct, color: keys[0].color }, { v: s.tax, color: keys[1].color }]],
        tip: `<b>${esc(name(a))}（${s.y}年）</b><span>${sw(keys[0].color)}直接の資金：${nf(s.direct, 3)}%</span><span>${sw(keys[1].color)}税制：${nf(s.tax, 3)}%</span><span>合計：${nf(s.direct + s.tax, 3)}%</span>` };
    });
    hbar("#f7", "#f7Box", rows, { valueText: (r) => nf(r.bars[0][0].v + r.bars[0][1].v, 2), rightW: 52, unit: "%", tickDigits: 2, barH: 18 });
    table($("#f7Table"), ["国・地域", "年", "直接の資金（GDP比%）", "税制（GDP比%）", "合計"], ids.map((a) => { const s = S[a].support; return [esc(name(a)), s.y, nf(s.direct, 3), nf(s.tax, 3), nf(s.direct + s.tax, 3)]; }));
    const js = jp.support, ds = de.support;
    fill("supLead", `日本は税制による支援が GDP 比${nf(js.tax, 2)}%で、直接の資金（${nf(js.direct, 2)}%）の約${nf(ratio(js.tax, js.direct), 1)}倍です。${ds.direct > ds.tax ? `反対にドイツは直接の資金（${nf(ds.direct, 2)}%）が中心で、税制は${nf(ds.tax, 2)}%です。` : ""}`);
  }

  // ---------- 図8：研究者1人あたり ----------
  {
    const keys = [{ name: "全体", color: css("--c-a") }, { name: "大学", color: css("--c-b") }];
    legend($("#f8Legend"), keys);
    const ids = FOCUS.concat("OECD").filter((a) => S[a] && (S[a].perResearcher || S[a].perUnivResearcher))
      .sort((a, b) => ((S[b].perUnivResearcher || {}).v || 0) - ((S[a].perUnivResearcher || {}).v || 0));
    const rows = ids.map((a) => {
      const p = S[a].perResearcher, u = S[a].perUnivResearcher;
      const line = (k, x) => (x ? `<span>${sw(k.color)}${k.name}：${nf(x.v)}千ドル（${x.y}年、研究者${nf(x.heads)}人）</span>` : `<span>${k.name}：値なし</span>`);
      return { label: name(a), cls: AGG.has(a) ? "is-agg" : "is-focus",
        bars: [[{ v: p ? p.v : 0, color: keys[0].color }], [{ v: u ? u.v : 0, color: keys[1].color }]],
        tip: `<b>${esc(name(a))}</b>${line(keys[0], p)}${line(keys[1], u)}` };
    });
    hbar("#f8", "#f8Box", rows, { valueText: (r, j) => { const s = S[ids[rows.indexOf(r)]]; const x = j ? s.perUnivResearcher : s.perResearcher; return x ? `${nf(x.v)}（${x.y}）` : "—"; }, rightW: 70 });
    table($("#f8Table"), ["国・地域", "全体（千ドル）", "年", "研究者数", "大学（千ドル）", "年", "大学の研究者数"], ids.map((a) => {
      const p = S[a].perResearcher || {}, u = S[a].perUnivResearcher || {};
      return [esc(name(a)), nf(p.v), p.y || "—", nf(p.heads), nf(u.v), u.y || "—", nf(u.heads)];
    }));
    const ju = jp.perUnivResearcher, uu = us.perUnivResearcher;
    fill("rsLead", `大学部門の研究者1人あたりでは、米国は約${nf(uu.v / 10, 1)}万ドルで、日本の約${nf(ju.v / 10, 1)}万ドルの約${nf(ratio(uu.v, ju.v), 1)}倍です（購買力平価）。日本の研究者の数は人口あたりでは少なくありませんが、1人に回るお金が薄いことがわかります。`);
  }

  // ---------- 図9：企業と国 ----------
  if (D.companies && D.companies.list && D.companies.list.length) {
    const C = D.companies;
    const keys = [{ name: "企業（研究開発費）", color: css("--c-a") }, { name: "国（研究開発費の総額、市場の為替）", color: css("--c-other") }];
    legend($("#f9Legend"), keys);
    const items = C.list.map((c) => ({ kind: "co", label: c.name, v: c.usd, sub: `${c.country}・${c.fy}`, note: c.note }))
      .concat(C.countries.map((a) => ({ kind: "cty", label: name(a), v: S[a].mkt, sub: `${S[a].year}年` })))
      .filter((x) => x.v != null).sort((a, b) => b.v - a.v);
    const rows = items.map((x) => ({ label: x.label, cls: x.kind === "cty" ? "is-focus" : "",
      bars: [[{ v: x.v, color: x.kind === "co" ? keys[0].color : keys[1].color }]],
      tip: `<b>${esc(x.label)}</b><span>${x.kind === "co" ? "企業" : "国"}：${usd(x.v)}</span><span>${esc(x.sub)}</span>${x.note ? `<span>${esc(x.note)}</span>` : ""}` }));
    hbar("#f9", "#f9Box", rows, { barH: 13, valueText: (r) => nf(r.bars[0][0].v, 1), rightW: 44, labelW: 150 });
    $("#coLead").innerHTML = C.lead;
    $("#f9Sub").textContent = C.sub;
    table($("#f9Table"), ["名前", "区分", "研究開発費（10億ドル）", { t: "年度・注記", txt: true }], items.map((x) => [esc(x.label), x.kind === "co" ? "企業" : "国", nf(x.v, 1), esc(x.sub + (x.note ? `。${x.note}` : ""))]));
  } else {
    $("#companies").hidden = true;
  }

  // ---------- 日本の節 ----------
  if (D.japan) {
    const J = D.japan;
    if (J.agencies) {
      const color = css("--c-a"), hot = css("--c-jpn");
      const ids = J.agencies.slice().sort((a, b) => b.oku - a.oku);
      const rows = ids.map((g) => ({ label: g.short, cls: g.japan ? "is-focus" : "", bars: [[{ v: g.oku, color: g.japan ? hot : color }]],
        tip: `<b>${esc(g.name)}</b><span>${esc(g.native)}（${esc(g.year)}）</span><span>円換算：約${nf(g.oku)}億円</span>${g.note ? `<span>${esc(g.note)}</span>` : ""}` }));
      hbar("#f10", "#f10Box", rows, { barH: 16, valueText: (r) => nf(r.bars[0][0].v), rightW: 56, labelW: 140 });
      table($("#f10Table"), ["機関", "元の通貨での額", "年度", "円換算（億円）", { t: "注記", txt: true }], ids.map((g) => [esc(g.name), esc(g.native), esc(g.year), nf(g.oku), esc(g.note || "")]));
    }
  }

  // ---------- 主な内容：運営費交付金と若い研究者 ----------
  const ST = D.japan && D.japan.stats;
  if (ST) {
    const jpc = css("--c-jpn"), fy = (y) => `${y}年度`;
    const ser = (k) => Object.fromEntries(ST[k].series);
    const first = (k) => ST[k].series[0], lastOf = (k) => ST[k].series[ST[k].series.length - 1];
    const src = (k) => `出典：<a href="${esc(ST[k].url)}">${esc(ST[k].source)}</a>。${esc(ST[k].note)}`;
    const one = (k, id, digits, unit) => lineChart({ box: $(`#${id}Box`), svg: $(`#${id}`), table: $(`#${id}Table`), years: ST[k].series.map((r) => r[0]),
      series: [{ id: k, name: ST[k].title, color: jpc, v: ser(k) }], digits, unit, yearLabel: fy, tableHead: "年度", axisDigits: 0 });

    // 運営費交付金
    one("kofukin", "uK", 0, "億円");
    const k0 = first("kofukin"), k1 = lastOf("kofukin"), kmin = ST.kofukin.series.reduce((m, r) => (r[1] < m[1] ? r : m));
    fill("uKLead", `国立大学に国が配る運営費交付金は、法人化した${k0[0]}年度の${nf(k0[1])}億円から減って、${k1[0]}年度は${nf(k1[1])}億円です。${k0[0]}年度より${nf(k0[1] - k1[1])}億円（${nf((1 - k1[1] / k0[1]) * 100, 0)}%）少なくなりました。ただし2020年度からは、授業料などの減免の分を内閣府の予算に計上しているので、その分だけ少なく見えます。物価の上昇分は除いていないので、物価を考えると実際に使える額はもっと減っています。`);
    $("#uKSrc").innerHTML = src("kofukin");

    // 任期付きの割合
    one("ninki", "yN", 1, "%");
    const n0 = first("ninki"), n1 = lastOf("ninki"), tt = ST.ninki.tenureTrack;
    fill("yNLead", `国立大学の40歳未満の教員のうち、任期付きで雇われている人の割合は、${n0[0]}年度の${nf(n0[1], 1)}%から${n1[0]}年度には${nf(n1[1], 1)}%に増えました。若い教員の7割近くが任期付きです。任期付きの中には、審査に通れば任期のない職に移れるテニュアトラックの教員もいますが、${tt.y}年度は${nf(tt.fixed)}人のうち${nf(tt.tt)}人（${nf((tt.tt / tt.fixed) * 100, 1)}%）です。`);
    $("#yNSrc").innerHTML = src("ninki");

    // 40歳未満の割合
    one("young", "yY", 1, "%");
    const y0 = first("young"), y1 = lastOf("young");
    fill("yYLead", `大学の教員全体に占める40歳未満の割合も、${y0[0]}年度の${nf(y0[1], 1)}%から${y1[0]}年度は${nf(y1[1], 1)}%に下がりました。`);
    $("#yYSrc").innerHTML = src("young");

    // 博士課程の入学者
    one("phdEntry", "yP", 0, "人");
    const p0 = first("phdEntry"), p1 = lastOf("phdEntry"), pmin = ST.phdEntry.series.reduce((m, r) => (r[1] < m[1] ? r : m)), sp = ST.phdEntry.split;
    fill("yPLead", `博士課程の入学者は${p0[0]}年度の${nf(p0[1])}人から減り、${pmin[0]}年度には${nf(pmin[1])}人になりました。${p1[0]}年度は${nf(p1[1])}人まで戻っていますが、増えたのは働きながら学ぶ社会人です。社会人を除いた入学者は${nf(sp[p0[0]].general)}人から${nf(sp[p1[0]].general)}人へ、約${nf((1 - sp[p1[0]].general / sp[p0[0]].general) * 100, 0)}%減りました。`);
    $("#yPSrc").innerHTML = src("phdEntry");
    $("#yPFindings").innerHTML = [[`社会人以外：${nf(sp[p0[0]].general)}人 → ${nf(sp[p1[0]].general)}人`, `${p0[0]}年度と${p1[0]}年度の比較です。社会人として入学した人を除いた数です。`],
      [`社会人：${nf(sp[p0[0]].working)}人 → ${nf(sp[p1[0]].working)}人`, `仕事を続けながら博士課程に入る人です。${p1[0]}年度は入学者の${nf((sp[p1[0]].working / p1[1]) * 100, 0)}%を占めます。`]]
      .map(([h, t]) => `<div class="rd-finding"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join("");

    // 人口100万人あたりの博士号取得者
    {
      const P = ST.phdPerM, old = css("--c-dim"), now = css("--c-a");
      const items = P.rows.map(([a, r]) => ({ a, o: r[0], n: r[r.length - 1] })).sort((x, y) => y.n[1] - x.n[1]);
      const rows = items.map((x) => ({ label: name(x.a), cls: x.a === "JPN" ? "is-focus" : "",
        bars: [[{ v: x.o[1], color: old }], [{ v: x.n[1], color: x.a === "JPN" ? jpc : now }]],
        tip: `<b>${esc(name(x.a))}</b><span>${x.o[0]}年度：${nf(x.o[1])}人</span><span>${x.n[0]}年度：${nf(x.n[1])}人</span>` }));
      hbar("#yD", "#yDBox", rows, { barH: 11, valueText: (r, j) => { const x = items[rows.indexOf(r)]; return `${nf((j ? x.n : x.o)[1])}（${(j ? x.n : x.o)[0]}）`; }, rightW: 78, unit: "人" });
      legend($("#yDLegend"), [{ name: `${items[0].o[0]}年度`, color: old }, { name: "最新の年度", color: now }]);
      table($("#yDTable"), ["国", `${items[0].o[0]}年度`, "最新", "最新の年度"], items.map((x) => [esc(name(x.a)), nf(x.o[1]), nf(x.n[1]), `${x.n[0]}年度`]));
      const j = items.find((x) => x.a === "JPN"), us2 = items.find((x) => x.a === "USA"), kr2 = items.find((x) => x.a === "KOR"), de2 = items.find((x) => x.a === "DEU");
      fill("yDLead", `人口100万人あたりの博士号取得者は、日本が${nf(j.n[1])}人（${j.n[0]}年度）です。米国の${nf(us2.n[1])}人、ドイツの${nf(de2.n[1])}人、韓国の${nf(kr2.n[1])}人と比べて少なく、${j.o[0]}年度の${nf(j.o[1])}人からも減っています。韓国は同じ期間に${nf(kr2.o[1])}人から${nf(kr2.n[1])}人に増えました。`);
      $("#yDSrc").innerHTML = src("phdPerM");
    }

    // ポスドクの月額給与
    {
      const P = ST.postdocPay;
      const get = (lab) => (P.bins.find((b) => b[0] === lab) || [0, 0])[1];
      const sumFrom = (min) => P.bins.filter((b) => { const m = /^(\d+)万円以上/.exec(b[0]); return m && Number(m[1]) >= min; }).reduce((a, b) => a + b[1], 0);
      const groups = [
        ["15万円未満", get("15万円未満")], ["15〜20万円", get("15万円以上20万円未満")], ["20〜25万円", get("20万円以上25万円未満")],
        ["25〜30万円", get("25万円以上30万円未満")], ["30〜35万円", get("30万円以上35万円未満")], ["35〜40万円", get("35万円以上40万円未満")],
        ["40〜45万円", get("40万円以上45万円未満")], ["45〜50万円", get("45万円以上50万円未満")], ["50万円以上", Math.round(sumFrom(50) * 10) / 10],
        ["機関の給与なし", get("機関からの給与なし（フェローシップ等を含む）")], ["不明", get("不明")],
      ];
      const c = css("--c-a"), g2 = css("--c-other");
      const rows = groups.map(([l, v]) => ({ label: l, bars: [[{ v, color: /なし|不明/.test(l) ? g2 : (/^(15万円未満|15〜20|20〜25)/.test(l) ? jpc : c) }]],
        tip: `<b>${esc(l)}</b><span>${nf(v, 1)}%（約${nf(Math.round((P.n * v) / 100))}人）</span>` }));
      hbar("#yS", "#ySBox", rows, { barH: 14, valueText: (r) => `${nf(r.bars[0][0].v, 1)}%`, rightW: 50, unit: "%", labelW: 128 });
      table($("#ySTable"), ["月額の給与", "割合（%）"], P.bins.map(([l, v]) => [esc(l), nf(v, 1)]));
      const under25 = get("15万円未満") + get("15万円以上20万円未満") + get("20万円以上25万円未満");
      fill("ySLead", `大学や研究機関で任期付きの研究員として働くポストドクター等は、2021年度に延べ${nf(P.n)}人いました。月額の給与は30万〜40万円の人が最も多い一方で、25万円未満の人も${nf(under25, 1)}%います。機関から給与を受けていない人（フェローシップなどで研究している人を含む）も${nf(get("機関からの給与なし（フェローシップ等を含む）"), 1)}%です。`);
      $("#ySSrc").innerHTML = src("postdocPay");
    }
  }

  // ---------- 目標 ----------
  if (D.targets && D.targets.length) {
    $("#targetList").innerHTML = D.targets.map((t) => `<li class="rd-target">
      <p class="rd-target-head"><span class="rd-target-area">${esc(t.area)}</span><span class="rd-target-status${/提案|案|交渉/.test(t.status) ? " is-proposal" : ""}">${esc(t.status)}</span></p>
      <h3>${esc(t.title)}</h3><p>${esc(t.detail)}</p>
      <p><a href="${esc(t.url)}" rel="noopener" target="_blank">${esc(t.source || "出典")}</a></p></li>`).join("");
  } else {
    $("#targets").hidden = true;
  }

  // ---------- 出典 ----------
  $("#sourceList").innerHTML = [...D.oecd, ...(D.sources || []), ...(D.targets || []).map((t) => ({ title: t.source, url: t.url }))].filter((s, i, a) => a.findIndex((x) => x.url === s.url) === i)
    .map((s) => `<li><a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.title)}</a></li>`).join("");
})();
