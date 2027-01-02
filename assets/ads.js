// Ads loader for Google AdSense. It does nothing until CLIENT is filled in,
// which happens after AdSense approves the site.
// - CLIENT: the publisher ID from AdSense, like "ca-pub-1234567890123456".
//   With only CLIENT set, AdSense Auto ads can run (turned on in the AdSense account).
// - SLOTS: ad unit IDs made in AdSense. With them, up to two fixed units show:
//   one under the list of businesses and one at the end of the page.
// No ads load on pages where people pay, sign up, ask for quotes or read the policies,
// so they never sit on the Featured, kit, quote or checklist pages.
(function () {
  var CLIENT = "";
  var SLOTS = { list: "", bottom: "" };
  if (!CLIENT) return;

  var path = location.pathname.replace(/^\/es\//, "/");
  var seg = path.split("/")[1] || "";
  var SKIP = ["add-your-business", "agregue-su-negocio", "list-your-venue", "agregue-su-salon",
    "list-your-business", "add-your-market", "agregue-su-pulga", "featured", "destacados", "kit",
    "taquiza-party-planning-kit", "kit-para-planear-su-taquiza", "byo-catering-planning-kit",
    "kit-quinceanera-comida-propia", "party-rental-planning-kit", "kit-rentas-para-fiesta",
    "flea-market-vendor-kit", "kit-para-vender-en-la-pulga", "get-taco-catering-quotes",
    "cotizar-taquiza", "get-catering-quotes", "get-rental-quotes", "cotizaciones", "booth-request",
    "pedir-puesto", "free-checklist", "lista-gratis", "unsubscribe", "privacy", "contact", "about", "404.html"];
  if (SKIP.indexOf(seg) !== -1 || document.querySelector("[data-noads]")) return;

  var s = document.createElement("script");
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(CLIENT);
  document.head.appendChild(s);

  var es = (document.documentElement.lang || "").slice(0, 2) === "es";
  var css = document.createElement("style");
  css.textContent = ".adunit{margin:24px 0;text-align:center}.adunit small{display:block;color:#8d8a83;font-size:11px;letter-spacing:.04em;text-transform:uppercase;margin-bottom:4px}";
  document.head.appendChild(css);

  function unit(slot) {
    var box = document.createElement("div");
    box.className = "adunit";
    box.innerHTML = "<small>" + (es ? "Publicidad" : "Advertisement") + "</small>";
    var ins = document.createElement("ins");
    ins.className = "adsbygoogle";
    ins.style.display = "block";
    ins.setAttribute("data-ad-client", CLIENT);
    ins.setAttribute("data-ad-slot", slot);
    ins.setAttribute("data-ad-format", "auto");
    ins.setAttribute("data-full-width-responsive", "true");
    box.appendChild(ins);
    return box;
  }
  function push() { try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {} }

  var list = document.querySelector("[data-list]");
  if (SLOTS.list && list && list.querySelectorAll(".card").length >= 4) {
    list.parentNode.insertBefore(unit(SLOTS.list), list.nextSibling);
    push();
  }
  var main = document.querySelector("main") || document.body;
  if (SLOTS.bottom && main) {
    main.appendChild(unit(SLOTS.bottom));
    push();
  }
})();
