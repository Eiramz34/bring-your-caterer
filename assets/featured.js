// Featured band + "see where you'd show up" preview. Load before app.js (both deferred).
// Cards with data-feat="1" are paid Featured. ?preview=<listing-slug> shows that listing as Featured (private outreach link).
(function () {
  var es = (document.documentElement.lang || "").slice(0, 2) === "es";
  var T = es ? {
    feat: "Destacado", empty: "Su negocio aquí: aparezca primero en esta página.",
    cta: "Destaque su negocio", pv: "Vista previa: así se vería {n} como Destacado en esta página. Solo la ve quien tenga este enlace.",
    get: "Quiero ser Destacado", close: "Cerrar vista previa"
  } : {
    feat: "Featured", empty: "Your business here: show up first on this page.",
    cta: "Feature your business", pv: "Preview: this is how {n} would show as Featured on this page. Only people with this link see it.",
    get: "Get Featured", close: "Close preview"
  };
  var band = document.querySelector("[data-featband]");
  var list = document.querySelector("[data-list]");
  if (!band || !list) return;
  var join = band.dataset.join;
  var slugOf = function (c) { var h = (c.getAttribute("href") || "").replace(/\/$/, ""); return h.slice(h.lastIndexOf("/") + 1); };
  var cards = Array.prototype.slice.call(list.querySelectorAll("a.card"));
  var paid = cards.filter(function (c) { return c.dataset.feat === "1"; });
  // Fair rotation: paid Featured listings appear in a random order on each visit.
  for (var i = paid.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = paid[i]; paid[i] = paid[j]; paid[j] = t; }
  var pv = null;
  try { pv = new URLSearchParams(location.search).get("preview"); } catch (e) {}
  var pcard = pv ? cards.filter(function (c) { return slugOf(c) === pv; })[0] : null;
  var shown = paid.slice();
  if (pcard) { shown = shown.filter(function (c) { return c !== pcard; }); shown.unshift(pcard); }
  var inner = document.createElement("div"); inner.className = "list featlist";
  shown.forEach(function (c) {
    c.classList.add("featured"); c.dataset.feat = "1";
    if (c === pcard) c.classList.add("is-preview");
    var b = c.querySelector(".badges");
    if (!b) { b = document.createElement("div"); b.className = "badges"; c.appendChild(b); }
    var s = document.createElement("span"); s.className = "b feat"; s.textContent = "★ " + T.feat; b.insertBefore(s, b.firstChild);
    inner.appendChild(c);
  });
  var h = document.createElement("div"); h.className = "fhead";
  h.innerHTML = '<h2></h2><a class="fcta"></a>';
  h.querySelector("h2").textContent = band.dataset.title;
  var a = h.querySelector("a"); a.href = join; a.textContent = T.cta;
  band.appendChild(h);
  if (shown.length) band.appendChild(inner);
  else {
    var e = document.createElement("a"); e.className = "featempty"; e.href = join;
    e.textContent = T.empty; band.appendChild(e);
  }
  band.hidden = false;
  if (pcard) {
    var name = pcard.dataset.name || ((pcard.querySelector("h2") || {}).textContent) || "";
    var bar = document.createElement("div"); bar.className = "pvbar"; bar.setAttribute("role", "status");
    bar.innerHTML = '<p></p><div class="pvbtns"><a class="btn primary"></a><a class="linkbtn pvclose"></a></div>';
    bar.querySelector("p").textContent = T.pv.replace("{n}", name);
    var g = bar.querySelector(".btn"); g.href = join + (join.indexOf("?") < 0 ? "?" : "&") + "listing=" + encodeURIComponent(pv); g.textContent = T.get;
    var x = bar.querySelector(".pvclose"); x.href = location.pathname; x.textContent = T.close;
    band.parentNode.insertBefore(bar, band);
    var m = document.querySelector('meta[name="robots"]');
    if (!m) { m = document.createElement("meta"); m.name = "robots"; document.head.appendChild(m); }
    m.content = "noindex";
  }
})();
