(function () {
  "use strict";
  var S = window.SITE || {};

  /* ---------- texts ---------- */
  var T = {
    et: {
      nav_shop: "Tooted", nav_custom: "Oma mudel", nav_info: "Info",
      hero_eyebrow: "Käsitsi viimistletud 3D-print",
      hero_title: "3D-prinditud kodudekoor",
      hero_lead: "Tellimuse alusel print ja värvivalik. Osta Yagast või küsi arvet.", hero_all: "Kõik tooted",
      hero_cta1: "Vaata tooteid", hero_cta2: "Saada oma mudel",
      cats_title: "Veel tooteid", cats_sub: "Kõik tooted ostad Yagast, nagu ikka.",
      featured_title: "Valik tooteid", featured_all: "Kõik tooted →",
      custom_eyebrow: "Oma mudel", custom_title: "Sul on oma 3D-mudel? Prindime selle sulle.",
      custom_lead: "Saada meile oma mudel ja anname teada hinna ja valmimisaja.",
      step1: "Saada fail", step1d: "STL või 3MF, lisa soovitud suurus, värv ja kogus.",
      step2: "Saad pakkumise", step2d: "Vastame hinna ja valmimisajaga.",
      step3: "Prindime ja saadame", step3d: "Valmis töö läheb pakiautomaati või saad ise järele tulla.",
      custom_box: "Mida meile saata",
      custom_li1: "Mudel (STL / 3MF) või link, kust selle leiab",
      custom_li2: "Soovitud suurus ja värv",
      custom_li3: "Mitu tükki vaja on",
      contact_pick: "Võta meiega ühendust:", contact_call: "Helista", contact_mail: "E-post", custom_btn: "Kirjuta meile", custom_btn_yaga: "Kirjuta Yagas",
      info1: "Tellimuse alusel print spetsiaalselt Sulle", info1d: "Enamik esemeid prinditakse pärast tellimist. Soovi korral saad valida enda toote toonid meie värvide valikust, andes enda eelistusest teada meile kirjutades.",
      info2: "Osta Yagast", info2d: "Iga toode viib otse Yaga kuulutusele. Maksa pangalingi või kaardiga.",
      info3: "Ostutellimus kodulehelt", info3d: "Kirjuta meile, saadame arve ilma Yaga vahendustasuta.",
      shop_title: "Kõik tooted", shop_sub: "Vali kategooria või otsi nime järgi.",
      search_ph: "Otsi…", sort_def: "Soovitatud", sort_asc: "Hind: odavamad enne", sort_desc: "Hind: kallimad enne",
      shown: "tk", all: "Kõik", all_types: "Kõik tüübid",
      none: "Midagi ei leitud. Proovi teist otsingut.",
      load_err: "Tooteid ei õnnestunud laadida. Värskenda lehte või vaata meie Yaga poodi.",
      buy: "Osta Yagas", ask: "Küsi arvet",
      c_seened: "Seened", c_gooti: "Gooti", c_lohed: "Draakonid", c_loomad: "Loomad", c_kingitused: "Kingitused", c_muu: "Praktilised ja muu",
      t_riiulid: "Riiulid", t_raamatutoed: "Raamatutoed", t_hoidikud: "Hoidikud ja nagid", t_valgus: "Valgus ja küünlad", t_dekoor: "Dekoor",
      foot_yaga: "Meie Yaga pood", foot_app: "Kodumasinad: AikuHome",
      mush_title: "Seenemets", mush_sub: "Kärbseseened, mürklid ja teised metsakostidest inspireeritud riiulid, lambid, nagid ja uksenupud.", mush_all: "Kõik seened →",
      goth_title: "Gooti Katedraal", goth_sub: "Teravkaared, pealuud ja varjud. Riiulid, raamatutoed ja skulptuurid pimedaks tuppa.", goth_all: "Kõik gooti tooted →",
    },
    en: {
      nav_shop: "Shop", nav_custom: "Your model", nav_info: "Info",
      hero_eyebrow: "Custom 3D printing",
      hero_title: "3D-printed home decor",
      hero_lead: "Printed to order, with your choice of colours. Buy on Yaga or request an invoice.", hero_all: "All products",
      hero_cta1: "Browse products", hero_cta2: "Send your model",
      cats_title: "More products", cats_sub: "You buy everything on Yaga, as usual.",
      featured_title: "Selected products", featured_all: "All products →",
      custom_eyebrow: "Your model", custom_title: "Got your own 3D model? We'll print it.",
      custom_lead: "Send us your model and we'll reply with a price and a lead time.",
      step1: "Send the file", step1d: "STL or 3MF, with the size, colour and quantity you want.",
      step2: "Get a quote", step2d: "We reply with the price and lead time.",
      step3: "We print and ship", step3d: "Finished work goes to a parcel locker, or you can pick it up.",
      custom_box: "What to send us",
      custom_li1: "The model (STL / 3MF) or a link to it",
      custom_li2: "Size and colour",
      custom_li3: "How many pieces",
      contact_pick: "Contact us:", contact_call: "Call", contact_mail: "E-mail", custom_btn: "E-mail us", custom_btn_yaga: "Message us on Yaga",
      info1: "Made to order", info1d: "Most items are printed to order. If you like, you can pick shades from our colour selection by messaging us.",
      info2: "Buy on Yaga", info2d: "Every product links straight to its Yaga listing. Pay by bank link or card.",
      info3: "Direct order from our site", info3d: "Write to us and we'll send an invoice without Yaga's commission.",
      shop_title: "All products", shop_sub: "Pick a category or search by name.",
      search_ph: "Search…", sort_def: "Featured", sort_asc: "Price: low to high", sort_desc: "Price: high to low",
      shown: "items", all: "All", all_types: "All types",
      none: "Nothing found. Try another search.",
      load_err: "Could not load products. Refresh the page or visit our Yaga shop.",
      buy: "Buy on Yaga", ask: "Ask for invoice",
      c_seened: "Mushrooms", c_gooti: "Gothic", c_lohed: "Dragons", c_loomad: "Animals", c_kingitused: "Gifts", c_muu: "Practical and more",
      t_riiulid: "Shelves", t_raamatutoed: "Bookends", t_hoidikud: "Holders and hooks", t_valgus: "Lights and candles", t_dekoor: "Decor",
      foot_yaga: "Our Yaga shop", foot_app: "Home appliances: AikuHome",
      mush_title: "Mushroom Forest", mush_sub: "Fly agarics, morels and other forest-inspired shelves, lamps, hooks and doorknobs.", mush_all: "All mushrooms →",
      goth_title: "Gothic Cathedral", goth_sub: "Pointed arches, skulls and shadows. Shelves, bookends and sculptures for a dark room.", goth_all: "All gothic products →",
    },
  };
  var CATS = ["seened", "gooti", "lohed", "loomad", "kingitused", "muu"];
  var TYPES = ["riiulid", "raamatutoed", "hoidikud", "valgus", "dekoor"];

  var lang = "et";
  try {
    var q0 = new URLSearchParams(location.search).get("lang");
    var saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e2) {}
    lang = (q0 || saved) === "en" ? "en" : "et";
  } catch (e) { lang = "et"; }

  function t(k) { return (T[lang] && T[lang][k]) || T.et[k] || k; }

  function applyI18n() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    var b = document.getElementById("lang");
    if (b) b.textContent = lang === "et" ? "EN" : "ET";
  }

  function setLang(l) {
    lang = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    applyI18n();
    if (window.__rerender) window.__rerender();
  }

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function price(p) { return (Math.round(p * 100) % 100 === 0 ? String(Math.round(p)) : p.toFixed(2).replace(/0$/, "")) + " €"; }
  function img(u, s) { return u + (u.indexOf("?") > -1 ? "&" : "?") + "s=" + (s || 600); }
  function mail(subject, body) {
    if (!S.email) return S.yagaShop;
    return "mailto:" + S.email + "?subject=" + encodeURIComponent(subject) + (body ? "&body=" + encodeURIComponent(body) : "");
  }
  function contactLabel() { return S.email ? t("custom_btn") : t("custom_btn_yaga"); }

  function card(p) {
    var ims = p.imgs.slice(0, 2).map(function (u, i) {
      return '<img src="' + esc(img(u)) + '" alt="' + (i ? "" : esc(p.title)) + '" loading="lazy" decoding="async">';
    }).join("");
    var ask = S.email ? '<a class="ask" href="' + esc(mail("Arve: " + p.title, "Tere! Soovin arvet tootele: " + p.title + "\n" + p.url + "\n")) + '">' + esc(t("ask")) + "</a>" : "";
    return '<article class="prod">' +
      '<a class="im" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + ims + "</a>" +
      '<div class="bd"><h3>' + esc(p.title) + "</h3>" +
      '<div class="tag">' + esc(t("c_" + p.cat)) + "</div>" +
      '<div class="row"><span class="price">' + price(p.price) + "</span>" +
      '<span class="links">' + ask + '<a class="btn primary sm" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(t("buy")) + "</a></span></div>" +
      "</div></article>";
  }

  function load() {
    return fetch("data/products.json", { cache: "no-cache" }).then(function (r) { return r.json(); });
  }

  /* ---------- pages ---------- */
  function home(d) {
    var by = {}; d.products.forEach(function (p) { by[p.id] = p; });
    function render() {
      var counts = {}; d.products.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; });
      document.getElementById("cats").innerHTML = CATS.filter(function (c) { return counts[c] && c !== "seened" && c !== "gooti"; }).map(function (c) {
        var f = by[d.featured[c]] || d.products.filter(function (p) { return p.cat === c; })[0];
        if (!f) return "";
        return '<a class="cat" href="tooted.html?cat=' + c + '"><img src="' + esc(img(f.imgs[0], 600)) + '" alt="" loading="lazy">' +
          '<div class="t"><h3>' + esc(t("c_" + c)) + "</h3><small>" + counts[c] + " " + esc(t("shown")) + "</small></div></a>";
      }).join("");
      function six(cat, pref) {
        var lim = 4;
        var out = pref.map(function (i) { return by[i]; }).filter(Boolean);
        d.products.forEach(function (p) { if (out.length < lim && p.cat === cat && out.indexOf(p) < 0) out.push(p); });
        return out.slice(0, lim).map(card).join("");
      }
      document.getElementById("mush").innerHTML = six("seened", ["l87gjnk7mog", "l5oop9leuao", "s21dq1nsq1", "nn3vqgbf6ms"]);
      document.getElementById("goth").innerHTML = six("gooti", ["5d5cv6cm2k8", "e7koj9jkgso", "91ucn8vokk8", "9p388tjpsk"]);
      var ha = document.getElementById("hero-art");
      if (ha) {
        var fc = d.featured || {};
        var first = function (c) { return by[fc[c]] || d.products.filter(function (p) { return p.cat === c; })[0]; };
        ha.innerHTML = ["seened", "gooti", "lohed"].map(first).filter(Boolean).map(function (p) {
          return '<a class="ph" href="' + esc(p.url) + '" target="_blank" rel="noopener" aria-label="' + esc(p.title) + '"><img src="' + esc(img(p.imgs[0], 600)) + '" alt="' + esc(p.title) + '" loading="eager" decoding="async"></a>';
        }).join("");
      }
      var ct = document.getElementById("contact");
      if (ct) {
        var digits = (S.phone || "").replace(/\D/g, "");
        var hello = "Tere! Mul on 3D-prindi küsimus.";
        var links = [];
        if (digits) links.push(["primary", "https://wa.me/" + digits + "?text=" + encodeURIComponent(hello), "WhatsApp", true]);
        if (S.messenger) links.push(["ghost", S.messenger, "Messenger", true]);
        if (S.facebook) links.push(["ghost", S.facebook, "Facebook", true]);
        if (S.phone) links.push(["ghost", "tel:" + S.phone.replace(/\s/g, ""), t("contact_call") + " " + S.phone, false]);
        if (S.email) links.push(["ghost", mail("3D-print: oma mudel", "Tere! Mul on mudel, mida sooviksin printida.\n\nMudel (fail/link):\nSuurus:\nVärv:\nKogus:\n"), t("contact_mail") + ": " + S.email, false]);
        if (!links.length) links.push(["primary", S.yagaShop, "Yaga", true]);
        ct.innerHTML = links.map(function (l) {
          return '<a class="btn ' + l[0] + '" href="' + esc(l[1]) + '"' + (l[3] ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l[2]) + "</a>";
        }).join("");
      }
      var inv = document.getElementById("invoice-link");
      if (inv) { inv.href = mail("Arve soov", "Tere! Soovin otse arvet.\n"); inv.setAttribute("aria-label", t("ask")); }
    }
    window.__rerender = render; render();
  }

  function shop(d) {
    var qs = new URLSearchParams(location.search);
    var st = { cat: qs.get("cat") || "", type: qs.get("type") || "", q: qs.get("q") || "", sort: qs.get("sort") || "" };
    var chips = document.getElementById("catchips"), tchips = document.getElementById("typechips");
    var list = document.getElementById("list"), count = document.getElementById("count");
    var qi = document.getElementById("q"), sel = document.getElementById("sort");
    qi.value = st.q; sel.value = st.sort;

    function sync() {
      var p = new URLSearchParams();
      if (st.cat) p.set("cat", st.cat); if (st.type) p.set("type", st.type);
      if (st.q) p.set("q", st.q); if (st.sort) p.set("sort", st.sort);
      if (lang !== "et") p.set("lang", lang);
      history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
    }
    function inCat(p) { return !st.cat || p.cat === st.cat; }
    function render() {
      var theme = (st.cat === "seened" || st.cat === "gooti") ? st.cat : "";
      document.body.setAttribute("data-theme", theme);
      document.getElementById("shoptitle").textContent = theme ? t("c_" + theme) : t("shop_title");
      var cc = {}, tc = {};
      d.products.forEach(function (p) { if (matchQ(p)) { if (inType(p)) cc[p.cat] = (cc[p.cat] || 0) + 1; if (inCat(p)) tc[p.type] = (tc[p.type] || 0) + 1; } });
      var total = Object.keys(cc).reduce(function (a, k) { return a + cc[k]; }, 0);
      chips.innerHTML = '<button class="chip' + (st.cat ? "" : " on") + '" data-cat="">' + esc(t("all")) + '<span class="n">' + total + "</span></button>" +
        CATS.map(function (c) { return '<button class="chip' + (st.cat === c ? " on" : "") + '" data-cat="' + c + '">' + esc(t("c_" + c)) + '<span class="n">' + (cc[c] || 0) + "</span></button>"; }).join("");
      var all2 = Object.keys(tc).reduce(function (a, k) { return a + tc[k]; }, 0);
      tchips.innerHTML = '<button class="chip' + (st.type ? "" : " on") + '" data-type="">' + esc(t("all_types")) + '<span class="n">' + all2 + "</span></button>" +
        TYPES.map(function (c) { return '<button class="chip' + (st.type === c ? " on" : "") + '" data-type="' + c + '">' + esc(t("t_" + c)) + '<span class="n">' + (tc[c] || 0) + "</span></button>"; }).join("");
      var items = d.products.filter(function (p) { return inCat(p) && inType(p) && matchQ(p); });
      if (st.sort === "asc") items.sort(function (a, b) { return a.price - b.price; });
      if (st.sort === "desc") items.sort(function (a, b) { return b.price - a.price; });
      count.textContent = items.length + " " + t("shown");
      list.innerHTML = items.length ? items.map(card).join("") : '<div class="empty" style="grid-column:1/-1">' + esc(t("none")) + "</div>";
      sync();
    }
    function inType(p) { return !st.type || p.type === st.type; }
    function matchQ(p) { return !st.q || (p.title + " " + t("c_" + p.cat) + " " + t("t_" + p.type)).toLowerCase().indexOf(st.q.toLowerCase()) > -1; }

    chips.addEventListener("click", function (e) { var b = e.target.closest("[data-cat]"); if (!b) return; st.cat = b.getAttribute("data-cat"); render(); });
    tchips.addEventListener("click", function (e) { var b = e.target.closest("[data-type]"); if (!b) return; st.type = b.getAttribute("data-type"); render(); });
    qi.addEventListener("input", function () { st.q = qi.value.trim(); render(); });
    sel.addEventListener("change", function () { st.sort = sel.value; render(); });
    window.__rerender = render; render();
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-site-name]").forEach(function (el) { el.textContent = S.name || ""; });
    document.querySelectorAll("[data-mail]").forEach(function (el) { if (S.email) { el.href = "mailto:" + S.email; el.textContent = S.email; } });
    document.querySelectorAll("[data-tel]").forEach(function (el) { if (S.phone) { el.href = "tel:" + S.phone.replace(/\s/g, ""); el.textContent = S.phone; } });
    document.querySelectorAll("[data-yaga]").forEach(function (el) { el.href = S.yagaShop; });
    document.querySelectorAll("[data-app]").forEach(function (el) { el.href = S.applianceSite; });
    var lb = document.getElementById("lang");
    if (lb) lb.addEventListener("click", function () { setLang(lang === "et" ? "en" : "et"); });
    applyI18n();
    var page = document.body.getAttribute("data-page");
    if (!page) return;
    load().then(function (d) { (page === "home" ? home : shop)(d); }).catch(function () {
      var msg = '<div class="empty" style="grid-column:1/-1">' + esc(t("load_err")) + "</div>";
      ["list", "featured", "mush", "goth", "cats"].forEach(function (id) {
        var l = document.getElementById(id);
        if (l) l.innerHTML = msg;
      });
    });
  });
})();
