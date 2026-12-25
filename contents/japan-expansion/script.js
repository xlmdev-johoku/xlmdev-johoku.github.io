/* 日本に拠点を開いた海外企業：一覧・絞り込み・小さな図。データは data/expansion.js（window.JX） */
(() => {
  "use strict";
  const D = window.JX;
  if (!D) return;
  const R = D.records;
  const G = D.groups;
  const GL = Object.fromEntries(G.map(g => [g.id, g.label]));
  const KINDS = ["新設", "拡大", "投資"];
  const STATUSES = ["発表どおり開設", "進行中", "予定", "縮小・撤回", "不明"];
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => s.replace(/（/g, "(").replace(/）/g, ")").replace(/\s+/g, "");
  const num = n => n.toLocaleString("ja-JP");
  const gColor = g => `var(--g-${g})`;

  // 都道府県のタイルの位置（列, 行）。12列×12行のおおまかな配置
  const TILE = {
    "北海道": [11, 0], "青森県": [11, 1], "秋田県": [10, 2], "岩手県": [11, 2], "山形県": [10, 3], "宮城県": [11, 3],
    "石川県": [7, 4], "富山県": [8, 4], "新潟県": [9, 4], "福島県": [10, 4],
    "福井県": [6, 5], "岐阜県": [7, 5], "長野県": [8, 5], "群馬県": [9, 5], "栃木県": [10, 5], "茨城県": [11, 5],
    "島根県": [2, 6], "鳥取県": [3, 6], "兵庫県": [4, 6], "京都府": [5, 6], "滋賀県": [6, 6], "愛知県": [7, 6],
    "山梨県": [8, 6], "埼玉県": [9, 6], "東京都": [10, 6], "千葉県": [11, 6],
    "山口県": [1, 7], "広島県": [2, 7], "岡山県": [3, 7], "大阪府": [4, 7], "奈良県": [5, 7], "三重県": [6, 7],
    "静岡県": [8, 7], "神奈川県": [9, 7],
    "佐賀県": [0, 8], "福岡県": [1, 8], "愛媛県": [3, 8], "香川県": [4, 8], "和歌山県": [5, 8],
    "長崎県": [0, 9], "熊本県": [1, 9], "大分県": [2, 9], "高知県": [3, 9], "徳島県": [4, 9],
    "鹿児島県": [1, 10], "宮崎県": [2, 10], "沖縄県": [0, 11],
  };
  const shortPref = p => (p === "北海道" ? p : p.replace(/[都府県]$/, ""));

  // 年の見出しに添える統計（ジェトロ対日投資報告 2025・2026）
  const YEAR_STAT = {
    "2026": "2026年は12月5日までの発表です。",
    "2025": "ジェトロによると、この年の対日直接投資額は<b>6.9兆円</b>で過去最高でした。海外企業が日本で新しく拠点や工場を作る投資（グリーンフィールド投資）は<b>218件</b>、日本企業の買収などは<b>292件</b>です。",
    "2024": "ジェトロによると、この年の対日直接投資額は<b>2兆4,930億円</b>で、前の年より13.6%減りました。",
  };

  const MAXJPY = Math.max(...R.filter(r => r.jpy && !r.noRank).map(r => r.jpy));

  let showAllCountries = false;
  const st = { groups: new Set(), kind: "", status: "", country: "", pref: "", nopref: false, text: "", sort: "new", news: true };

  function match(r, skip) {
    if (skip !== "group" && st.groups.size && !st.groups.has(r.g)) return false;
    if (skip !== "kind" && st.kind && r.kind !== st.kind) return false;
    if (skip !== "status" && st.status && r.status !== st.status) return false;
    if (skip !== "country" && st.country && r.hq !== st.country) return false;
    if (skip !== "pref") {
      if (st.pref && !r.prefs.includes(st.pref)) return false;
      if (st.nopref && r.prefs.length) return false;
    }
    if (!st.news && r.conf !== "一次で確認") return false;
    if (st.text) {
      const hay = [r.co, r.coJa, r.hq, r.ind, GL[r.g], r.place, r.sum].join(" ").toLowerCase();
      if (!st.text.toLowerCase().split(/\s+/).every(w => hay.includes(w))) return false;
    }
    return true;
  }

  // ---------- 金額の書き方 ----------
  function fmtOrig(a) {
    const v = a.v;
    if (a.cur === "JPY") return v >= 1e12 ? `${+(v / 1e12).toFixed(2)}兆円` : `${num(Math.round(v / 1e8))}億円`;
    const unit = a.cur === "USD" ? "ドル" : a.cur === "EUR" ? "ユーロ" : a.cur;
    return v >= 1e8 ? `${num(+(v / 1e8).toFixed(1))}億${unit}` : `${num(Math.round(v / 1e4))}万${unit}`;
  }
  const fmtJpy = j => (j >= 1e12 ? `約${+(j / 1e12).toFixed(1)}兆円` : `約${num(Math.round(j / 1e8))}億円`);

  // ---------- 絞り込みの部品 ----------
  function buildControls() {
    $("fGroup").innerHTML = G.map(g => `<button type="button" class="jx-chip" data-g="${g.id}" aria-pressed="false"><i style="background:${gColor(g.id)}"></i>${esc(g.label)} <b></b></button>`).join("");
    $("fGroup").addEventListener("click", e => {
      const b = e.target.closest(".jx-chip"); if (!b) return;
      const g = b.dataset.g; st.groups.has(g) ? st.groups.delete(g) : st.groups.add(g); render();
    });
    $("fKind").innerHTML = ["", ...KINDS].map(k => `<button type="button" data-kind="${k}" aria-pressed="${k === "" ? "true" : "false"}">${k || "すべて"}</button>`).join("");
    $("fKind").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return; st.kind = b.dataset.kind; render();
    });
    $("fStatus").insertAdjacentHTML("beforeend", STATUSES.map(s => `<option value="${s}">${s}</option>`).join(""));
    $("fStatus").addEventListener("change", e => { st.status = e.target.value; render(); });
    $("fSort").addEventListener("change", e => { st.sort = e.target.value; render(); });
    $("fText").addEventListener("input", e => { st.text = e.target.value.trim(); render(); });
    $("fConf").addEventListener("change", e => { st.news = e.target.checked; render(); });
    $("fCountry").addEventListener("click", e => {
      if (e.target.closest(".jx-more")) { showAllCountries = !showAllCountries; updateControls(); return; }
      const b = e.target.closest(".jx-bar"); if (!b) return;
      st.country = st.country === b.dataset.c ? "" : b.dataset.c; render();
    });
    const map = $("fPref");
    map.innerHTML = D.prefs.map(p => {
      const [x, y] = TILE[p];
      return `<button type="button" class="jx-tile" data-p="${p}" style="grid-column:${x + 1};grid-row:${y + 1}" aria-pressed="false">${shortPref(p)}<b></b></button>`;
    }).join("");
    map.addEventListener("click", e => {
      const b = e.target.closest(".jx-tile"); if (!b) return;
      st.pref = st.pref === b.dataset.p ? "" : b.dataset.p; st.nopref = false; render();
    });
    $("fNoPref").addEventListener("click", () => { st.nopref = !st.nopref; st.pref = ""; render(); });
    $("fReset").addEventListener("click", () => {
      Object.assign(st, { kind: "", status: "", country: "", pref: "", nopref: false, text: "", news: true });
      st.groups.clear();
      $("fStatus").value = ""; $("fText").value = ""; $("fConf").checked = true;
      render();
    });
  }

  function updateControls() {
    const cg = {};
    R.filter(r => match(r, "group")).forEach(r => { cg[r.g] = (cg[r.g] || 0) + 1; });
    $("fGroup").querySelectorAll(".jx-chip").forEach(b => {
      b.setAttribute("aria-pressed", st.groups.has(b.dataset.g));
      b.querySelector("b").textContent = cg[b.dataset.g] || 0;
    });
    $("fKind").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.kind === st.kind));

    // 国・地域
    const cc = {};
    R.filter(r => match(r, "country")).forEach(r => { cc[r.hq] = (cc[r.hq] || 0) + 1; });
    const all = {};
    R.forEach(r => { all[r.hq] = (all[r.hq] || 0) + 1; });
    const order = Object.keys(all).sort((a, b) => all[b] - all[a] || a.localeCompare(b, "ja"));
    const mx = Math.max(1, ...Object.values(cc));
    const TOP = 8;
    const shown = showAllCountries ? order : order.filter((c, i) => i < TOP || c === st.country);
    $("fCountry").innerHTML = shown.map(c => {
      const n = cc[c] || 0;
      return `<button type="button" class="jx-bar${n ? "" : " is-zero"}" data-c="${esc(c)}" aria-pressed="${st.country === c}"><span class="nm">${esc(c)}</span><span class="tr"><span style="width:${(n / mx) * 100}%"></span></span><span class="ct">${n}</span></button>`;
    }).join("") + (order.length > TOP ? `<button type="button" class="jx-more" aria-expanded="${showAllCountries}">${showAllCountries ? "上位8か国・地域だけを表示" : `ほかの${order.length - TOP}か国・地域も表示`}</button>` : "");

    // 都道府県
    const cp = {}; let none = 0;
    R.filter(r => match(r, "pref")).forEach(r => {
      if (!r.prefs.length) none++;
      r.prefs.forEach(p => { cp[p] = (cp[p] || 0) + 1; });
    });
    const q = n => (n <= 0 ? 0 : n === 1 ? 1 : n <= 2 ? 2 : n <= 4 ? 3 : n <= 8 ? 4 : n <= 20 ? 5 : 6);
    $("fPref").querySelectorAll(".jx-tile").forEach(b => {
      const n = cp[b.dataset.p] || 0;
      b.dataset.q = q(n);
      b.querySelector("b").textContent = n || "";
      b.setAttribute("aria-pressed", st.pref === b.dataset.p);
      b.setAttribute("aria-label", `${b.dataset.p} ${n}件`);
    });
    $("fNoPref").querySelector("span").textContent = none;
    $("fNoPref").setAttribute("aria-pressed", st.nopref);
  }

  // ---------- 一覧 ----------
  function card(r) {
    const srcs = r.src.map(s => `<li>${s.pr ? '<span class="pr">一次</span>' : ""}<a href="${esc(s.u)}" rel="noopener" target="_blank">${esc(s.t)}</a>（${esc(s.p)}${s.d ? `、${esc(s.d)}` : ""}）</li>`).join("");
    let amt = "";
    if (r.amt) {
      const w = r.jpy ? Math.max(0.3, (r.jpy / MAXJPY) * 100) : 0;
      amt = `<div class="jx-amt">
        <div class="jx-amt-line"><b>${fmtOrig(r.amt)}</b>${r.amt.cur !== "JPY" ? `<span>円換算の目安 ${fmtJpy(r.jpy)}</span>` : ""}${r.amt.period ? `<span>（${esc(r.amt.period)}）</span>` : ""}</div>
        ${r.noRank ? "" : `<div class="jx-amt-tr" aria-hidden="true"><span style="width:${w}%"></span></div>`}
        ${r.noRank ? `<span class="jx-amt-note">${esc(r.noRank)}</span>` : ""}
      </div>`;
    }
    const extra = [];
    if (r.jobs) extra.push(`人員の計画：${num(r.jobs)}人`);
    if (r.subsidy) extra.push(`政府の助成：最大${num(Math.round(r.subsidy / 1e8))}億円`);
    const d = r.date.split("-");
    return `<article class="jx-card" style="--gc:${gColor(r.g)}">
      <div class="jx-card-top"><time datetime="${r.date}">${d[0]}.${d[1]}.${d[2]}</time>
        <span class="jx-badge k-${r.kind}">${r.kind}</span>
        <span class="jx-badge s-${r.status}">${r.status === "不明" ? "状況は不明" : r.status}</span>
        ${r.conf !== "一次で確認" ? '<span class="jx-badge c-news">報道のみ</span>' : ""}</div>
      <h3>${esc(r.coJa)}${norm(r.coJa) !== norm(r.co) ? `<small>${esc(r.co)}</small>` : ""}</h3>
      <p class="jx-meta"><span class="gl"><i></i>${esc(r.ind)}</span><span>本社：${esc(r.hq)}</span><span>場所：${esc(r.place || "書かれていない")}</span>${extra.map(x => `<span>${x}</span>`).join("")}</p>
      <p class="jx-sum">${esc(/[。）」]$/.test(r.sum) ? r.sum : r.sum + "。")}</p>
      ${amt}
      <ul class="jx-src-list">${srcs}</ul>
    </article>`;
  }

  function yearHead(y, rs) {
    const cg = {};
    rs.forEach(r => { cg[r.g] = (cg[r.g] || 0) + 1; });
    const gs = G.filter(g => cg[g.id]);
    const bar = gs.map(g => `<span style="flex:${cg[g.id]};background:${gColor(g.id)}" title="${esc(g.label)} ${cg[g.id]}件"></span>`).join("");
    const keys = gs.map(g => `<li><i style="background:${gColor(g.id)}"></i>${esc(g.label)} ${cg[g.id]}</li>`).join("");
    return `<div class="jx-year" id="y${y}">
      <h3 class="jx-year-h">${y}年<small>${rs.length}件の発表</small></h3>
      <div class="jx-mix" role="img" aria-label="${y}年の発表の業種の内訳">${bar}</div>
      <ul class="jx-mix-keys">${keys}</ul>
      ${YEAR_STAT[y] ? `<p class="jx-year-stat">${YEAR_STAT[y]}</p>` : ""}
    </div>`;
  }

  function render() {
    updateControls();
    let rs = R.filter(r => match(r));
    const box = $("jxList");
    let html = "";
    if (st.sort === "amt") {
      const ranked = rs.filter(r => r.jpy && !r.noRank).sort((a, b) => b.jpy - a.jpy);
      $("resultCount").textContent = `${rs.length}件のうち、金額の分かる${ranked.length}件を金額の大きい順に表示`;
      html = ranked.map(card).join("");
    } else {
      rs = rs.slice().sort((a, b) => (st.sort === "old" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
      $("resultCount").textContent = `${rs.length}件を表示（全${R.length}件）`;
      let cur = "";
      rs.forEach(r => {
        const y = r.date.slice(0, 4);
        if (y !== cur) { cur = y; html += yearHead(y, rs.filter(x => x.date.startsWith(y))); }
        html += card(r);
      });
    }
    box.innerHTML = html || '<p class="jx-empty">条件に合う発表がありません。絞り込みを外してみてください。</p>';
  }

  // ---------- 数字のまとめ ----------
  function keyfigs() {
    const k = {
      total: R.length,
      countries: new Set(R.map(r => r.hq).filter(c => c !== "非公表")).size,
      primary: R.filter(r => r.conf === "一次で確認").length,
    };
    document.querySelectorAll(".jx-keyfigs [data-k]").forEach(el => { el.textContent = num(k[el.dataset.k]); });
  }

  // ---------- 対日直接投資の残高の小さな図 ----------
  function fdiChart() {
    const bars = [
      { l: "2014年末", v: 23.7 }, { l: "2024年末", v: 53.3 }, { l: "2025年末", v: 58.6 },
      { l: "2030年", v: 120, t: true }, { l: "2030年代前半", v: 150, t: true },
    ];
    const W = 300, H = 168, top = 18, base = 140, bw = 40, gap = (W - bars.length * bw) / (bars.length + 1);
    const sy = v => base - (v / 150) * (base - top);
    let s = `<line class="bs" x1="0" x2="${W}" y1="${base}" y2="${base}"/>`;
    bars.forEach((b, i) => {
      const x = gap + i * (bw + gap), y = sy(b.v);
      s += b.t
        ? `<rect x="${x + 1}" y="${y}" width="${bw - 2}" height="${base - y - 1}" rx="3" fill="none" stroke="var(--bar)" stroke-width="1.5" stroke-dasharray="4 3"/>`
        : `<path d="M${x},${base} V${y + 4} q0,-4 4,-4 h${bw - 8} q4,0 4,4 V${base} Z" fill="var(--bar)"/>`;
      s += `<text class="vl" x="${x + bw / 2}" y="${y - 5}" text-anchor="middle">${b.v}</text>`;
      s += `<text class="ax" x="${x + bw / 2}" y="${base + 14}" text-anchor="middle">${b.l.replace("2030年代前半", "30年代前半")}</text>`;
    });
    s += `<text class="ax" x="${gap + 3 * (bw + gap) + bw}" y="${base + 26}" text-anchor="middle">政府の目標</text>`;
    $("fdiChart").innerHTML = s;
  }

  function statSources() {
    const seen = new Map();
    D.stats.filter(i => !/一次推計|対象社数/.test(i.label)).forEach(i => { if (!seen.has(i.source.url)) seen.set(i.source.url, i.source); });
    $("statSources").innerHTML = [...seen.values()].map(s => `<li><a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.title)}</a>（${esc(s.publisher)}${s.date ? `、${esc(s.date)}` : ""}）</li>`).join("");
  }

  // 狭い画面では、国と都道府県の絞り込みを閉じておく
  if (matchMedia("(max-width: 640px)").matches) document.querySelectorAll(".jx-panel").forEach(d => d.removeAttribute("open"));
  buildControls();
  // ?sort=amt などで並び順を指定して開ける
  const qs = new URLSearchParams(location.search).get("sort");
  if (["new", "old", "amt"].includes(qs)) { st.sort = qs; $("fSort").value = qs; }
  keyfigs();
  fdiChart();
  statSources();
  render();
})();
