/*
  暗号方式の歴史（/contents/crypto-history/）の描画と絞り込み。
  データは data/history.js（window.CRYPTO_HISTORY）。
*/
(function () {
  "use strict";
  var D = window.CRYPTO_HISTORY;
  if (!D) return;

  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  /* 出来事に添える小さな図。index.html の #figStore に置き、描画のたびに該当のカードへ移す */
  var FIG_FOR = { 1: "scytale", 2: "caesar", 3: "freq", 5: "vig", 15: "enigma", 33: "keys", 36: "rsa", 45: "quantum", 50: "keylen", 83: "factoring", 84: "plan" };
  var figNodes = {};
  Array.prototype.forEach.call(document.querySelectorAll("#figStore [data-fig]"), function (f) { figNodes[f.getAttribute("data-fig")] = f; });
  /* 暗号を題材にした作品。関係する出来事の番号ごとにまとめる */
  var worksFor = {};
  (D.works || []).forEach(function (w) {
    w.ev.forEach(function (n) { (worksFor[n] = worksFor[n] || []).push(w); });
  });
  var catLabel = {};
  D.cats.forEach(function (c) { catLabel[c.id] = c.label; });

  /* 数字のまとめ */
  $("kfTotal").firstChild.nodeValue = D.events.length;
  $("kfKey").firstChild.nodeValue = D.events.filter(function (e) { return e.key; }).length;
  $("kfEras").firstChild.nodeValue = D.eras.length;
  $("kfWorks").firstChild.nodeValue = (D.works || []).length;
  $("kfAsOf").textContent = D.asOfLabel;

  /* 図1：分解記録 */
  var bars = $("facBars");
  var max = D.target.bits;
  D.factoring.concat([{ name: D.target.name, year: null, bits: D.target.bits, target: true }]).forEach(function (f) {
    var row = el("div", "ch-brow" + (f.target ? " is-target" : ""));
    var lab = el("span", "ch-brow-label");
    lab.appendChild(el("b", null, f.name));
    lab.appendChild(el("span", null, f.target ? "未分解" : f.year + "年"));
    var tr = el("span", "ch-track");
    var fill = el("i");
    fill.style.setProperty("--v", (f.bits / max * 100).toFixed(1));
    tr.appendChild(fill);
    row.appendChild(lab);
    row.appendChild(tr);
    row.appendChild(el("span", "ch-brow-val", f.bits + "ビット"));
    bars.appendChild(row);
  });

  /* 時代のナビ */
  var nav = $("eraNav");
  D.eras.forEach(function (era) {
    var a = el("a", null, era.name);
    a.href = "#era-" + era.id;
    nav.appendChild(a);
  });

  /* 分類のボタン */
  var active = {};
  var catBtns = $("catBtns");
  D.cats.forEach(function (c) {
    var b = el("button", "ch-cat c-" + c.id, c.label);
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function () {
      active[c.id] = !active[c.id];
      b.setAttribute("aria-pressed", active[c.id] ? "true" : "false");
      render();
    });
    catBtns.appendChild(b);
  });

  var keyOnly = $("keyOnly");
  var worksOnly = $("worksOnly");
  worksOnly.addEventListener("change", render);
  var q = $("q");
  keyOnly.addEventListener("change", render);
  q.addEventListener("input", render);
  function reset() {
    active = {};
    Array.prototype.forEach.call(catBtns.children, function (b) { b.setAttribute("aria-pressed", "false"); });
    keyOnly.checked = false;
    worksOnly.checked = false;
    q.value = "";
    render();
  }
  $("resetBtn").addEventListener("click", reset);
  $("emptyReset").addEventListener("click", reset);

  function matches(ev) {
    var anyCat = Object.keys(active).some(function (k) { return active[k]; });
    if (anyCat && !active[ev.c]) return false;
    if (keyOnly.checked && !ev.key) return false;
    var ws = worksFor[ev.n] || [];
    if (worksOnly.checked && !ws.length) return false;
    var s = q.value.trim().toLowerCase();
    if (s) {
      var hay = (ev.ylabel + " " + ev.t + " " + ev.d + " " + catLabel[ev.c] + " " +
        ws.map(function (w) { return w.kind + " " + w.t + " " + w.orig + " " + w.by; }).join(" ")).toLowerCase();
      if (hay.indexOf(s) < 0) return false;
    }
    return true;
  }

  function eventItem(ev) {
    var li = el("li", "ch-ev c-" + ev.c + (ev.rumor ? " is-rumor" : ""));
    li.appendChild(el("span", "ch-ev-year", ev.ylabel));
    var body = el("div", "ch-ev-body");
    var h = el("p", "ch-ev-title", ev.t);
    if (ev.key) h.appendChild(el("span", "key", "主要"));
    if (ev.rumor) h.appendChild(el("span", "ch-rumor", "うわさ（未確認）"));
    body.appendChild(h);
    body.appendChild(el("p", "ch-ev-desc", ev.d));
    var meta = el("p", "ch-ev-meta");
    meta.appendChild(el("span", "ch-tag", catLabel[ev.c]));
    if (ev.link) {
      var la = el("a", null, "真偽を確かめたブログ記事");
      la.href = ev.link;
      meta.appendChild(la);
    }
    ev.src.forEach(function (u, i) {
      var a = el("a", null, ev.src.length > 1 ? "出典" + (i + 1) : "出典");
      a.href = u;
      a.rel = "noopener";
      a.target = "_blank";
      meta.appendChild(a);
    });
    if (ev.conf === "二次情報") meta.appendChild(el("span", "ch-conf", "二次情報"));
    body.appendChild(meta);
    var fk = FIG_FOR[ev.n];
    if (fk && figNodes[fk]) body.appendChild(figNodes[fk]);
    var ws = worksFor[ev.n];
    if (ws) body.appendChild(worksBox(ws));
    li.appendChild(body);
    return li;
  }

  /* 出来事のカードに添える「この出来事に関係する作品」 */
  function worksBox(ws) {
    var box = el("aside", "ch-works");
    box.setAttribute("aria-label", "この出来事に関係する作品");
    box.appendChild(el("p", "ch-works-h", "この出来事に関係する作品"));
    var ul = el("ul", "ch-works-list");
    ws.forEach(function (w) {
      var li = el("li", "ch-work");
      var head = el("p", "ch-work-head");
      head.appendChild(el("span", "ch-work-kind", w.kind));
      head.appendChild(el("b", null, w.t));
      head.appendChild(el("span", "ch-work-by", "（" + w.yl + "、" + w.by + "）"));
      li.appendChild(head);
      li.appendChild(el("p", "ch-work-desc", w.cipher));
      if (w.fact) {
        var f = el("p", "ch-work-fact");
        f.appendChild(el("b", null, "史実との関係"));
        f.appendChild(document.createTextNode(w.fact));
        li.appendChild(f);
      }
      var meta = el("p", "ch-work-meta");
      if (w.orig) meta.appendChild(el("span", null, "原題：" + w.orig));
      w.src.forEach(function (u, i) {
        var a = el("a", null, w.src.length > 1 ? "出典" + (i + 1) : "出典");
        a.href = u; a.rel = "noopener"; a.target = "_blank";
        meta.appendChild(a);
      });
      if (w.conf === "二次情報") meta.appendChild(el("span", "ch-conf", "二次情報"));
      li.appendChild(meta);
      ul.appendChild(li);
    });
    box.appendChild(ul);
    return box;
  }

  var tl = $("timeline");
  function render() {
    tl.textContent = "";
    var shown = 0;
    D.eras.forEach(function (era) {
      var evs = D.events.filter(function (e) { return e.era === era.id && matches(e); });
      if (!evs.length) return;
      shown += evs.length;
      var sec = el("section", "ch-era");
      sec.id = "era-" + era.id;
      var wrap = el("div", "wrap");
      var head = el("div", "ch-era-head");
      var h2 = el("h2", "ch-era-name", era.name);
      head.appendChild(h2);
      head.appendChild(el("span", "ch-era-period", era.period + "（" + evs.length + "件）"));
      head.appendChild(el("p", "ch-era-sum", era.summary));
      if (era.make) {
        var mk = el("p", "ch-duel-make"); mk.appendChild(el("b", null, "作る")); mk.appendChild(document.createTextNode(era.make)); head.appendChild(mk);
        var br = el("p", "ch-duel-break"); br.appendChild(el("b", null, "解く")); br.appendChild(document.createTextNode(era.break)); head.appendChild(br);
      }
      wrap.appendChild(head);
      var ol = el("ol", "ch-list");
      evs.forEach(function (e) { ol.appendChild(eventItem(e)); });
      wrap.appendChild(ol);
      sec.appendChild(wrap);
      tl.appendChild(sec);
    });
    $("resultCount").textContent = shown + "件を表示";
    $("empty").hidden = shown > 0;
  }
  render();

  /* 図3：シーザー暗号 */
  var cText = $("caesarText"), cShift = $("caesarShift");
  if (cText && cShift) {
    var A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var rows = $("caesarRows");
    var top = [], bottom = [];
    for (var i = 0; i < 26; i++) { top.push(el("span", "top", A[i])); }
    for (var j = 0; j < 26; j++) { bottom.push(el("span", "bottom", "")); }
    top.concat(bottom).forEach(function (n) { rows.appendChild(n); });
    var update = function () {
      var k = parseInt(cShift.value, 10) || 0;
      $("caesarShiftOut").textContent = k;
      var plain = cText.value.toUpperCase();
      var used = {};
      var out = "";
      for (var p = 0; p < plain.length; p++) {
        var ix = A.indexOf(plain[p]);
        if (ix < 0) { out += plain[p]; continue; }
        used[ix] = true;
        out += A[(ix + k) % 26];
      }
      for (var b = 0; b < 26; b++) {
        bottom[b].textContent = A[(b + k) % 26];
        top[b].className = "top" + (used[b] ? " used" : "");
        bottom[b].className = "bottom" + (used[b] ? " used" : "");
      }
      $("caesarOut").textContent = out;
    };
    cText.addEventListener("input", update);
    cShift.addEventListener("input", update);
    update();
  }

  /* 頻度分析：例文の平文と、図のずらす数で暗号化した文の出現回数 */
  var SAMPLE = "THE HISTORY OF CRYPTOGRAPHY IS A LONG CONTEST BETWEEN THOSE WHO MAKE SECRET WRITING AND THOSE WHO TRY TO READ IT. " +
    "EVERY NEW CIPHER INVITES A NEW ATTACK, AND EVERY SUCCESSFUL ATTACK TEACHES THE DESIGNERS HOW TO BUILD A STRONGER METHOD. " +
    "THE SIMPLE SHIFT CIPHER OF THE ROMANS FELL TO FREQUENCY ANALYSIS, BECAUSE SOME LETTERS APPEAR SO OFTEN IN ORDINARY TEXT " +
    "THAT THEIR PATTERN SURVIVES ANY SIMPLE SUBSTITUTION.";
  var freqBox = $("freq");
  var fShift = $("freqShift");
  if (freqBox && fShift) {
    var AB = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var mkRow = function (label, cls) {
      var row = el("div", "ch-freq-row" + (cls ? " " + cls : ""));
      row.appendChild(el("p", null, label));
      var bars = el("div", "ch-freq-bars");
      var cells = [];
      for (var i = 0; i < 26; i++) {
        var sp = el("span");
        sp.appendChild(el("i"));
        sp.appendChild(document.createTextNode(AB[i]));
        bars.appendChild(sp);
        cells.push(sp);
      }
      row.appendChild(bars);
      freqBox.appendChild(row);
      return cells;
    };
    var plainCells = mkRow("平文（例文）の出現回数");
    var cipherCells = mkRow("暗号文の出現回数", "is-cipher");
    var count = function (text) {
      var c = []; for (var i = 0; i < 26; i++) c.push(0);
      for (var j = 0; j < text.length; j++) { var ix = AB.indexOf(text[j]); if (ix >= 0) c[ix]++; }
      return c;
    };
    var plainCount = count(SAMPLE);
    var maxC = Math.max.apply(null, plainCount);
    var paint = function (cells, cnt) {
      var top = cnt.indexOf(Math.max.apply(null, cnt));
      cells.forEach(function (sp, i) {
        sp.firstChild.style.setProperty("--v", (cnt[i] / maxC * 100).toFixed(1));
        sp.className = i === top ? "peak" : "";
        sp.title = AB[i] + "：" + cnt[i] + "回";
      });
    };
    var updateFreq = function () {
      var k = parseInt(fShift.value, 10) || 0;
      $("freqShiftOut").textContent = k;
      var shifted = [];
      for (var i = 0; i < 26; i++) shifted.push(plainCount[(i - k + 26) % 26]);
      paint(plainCells, plainCount);
      paint(cipherCells, shifted);
    };
    fShift.addEventListener("input", updateFreq);
    updateFreq();
  }

  /* ヴィジュネル暗号 */
  var vText = $("vigText"), vKey = $("vigKey");
  if (vText && vKey) {
    var AV = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var vigRows = $("vigRows");
    var updateVig = function () {
      var key = vKey.value.toUpperCase().replace(/[^A-Z]/g, "") || "A";
      var plain = vText.value.toUpperCase();
      var out = "", ki = 0;
      vigRows.textContent = "";
      var head = el("div");
      ["平文", "鍵", "暗号"].forEach(function (t) { head.appendChild(el("span", "ch-vig-legend", t)); });
      vigRows.appendChild(head);
      for (var i = 0; i < plain.length; i++) {
        var ix = AV.indexOf(plain[i]);
        if (ix < 0) { out += plain[i]; continue; }
        var kch = key[ki % key.length]; ki++;
        var c = AV[(ix + AV.indexOf(kch)) % 26];
        out += c;
        var col = el("div");
        col.appendChild(el("span", "p", plain[i]));
        col.appendChild(el("span", "k", kch + "+" + AV.indexOf(kch)));
        col.appendChild(el("span", "c", c));
        vigRows.appendChild(col);
      }
      $("vigOut").textContent = out;
    };
    vText.addEventListener("input", updateVig);
    vKey.addEventListener("input", updateVig);
    updateVig();
  }

  /* 小さな数の RSA（BigInt で計算） */
  var rM = $("rsaM");
  if (rM && typeof BigInt === "function") {
    var modpow = function (b, e, m) {
      var r = BigInt(1); b = b % m;
      while (e > BigInt(0)) { if (e & BigInt(1)) r = r * b % m; e = e >> BigInt(1); b = b * b % m; }
      return r;
    };
    var N = BigInt(3233), E = BigInt(17), Dk = BigInt(2753);
    var updateRsa = function () {
      var m = BigInt(parseInt(rM.value, 10));
      var c = modpow(m, E, N);
      $("rsaMOut").textContent = m.toString();
      $("rsaC").textContent = c.toString();
      $("rsaD").textContent = modpow(c, Dk, N).toString();
    };
    rM.addEventListener("input", updateRsa);
    updateRsa();
  }
})();
