/* =========================================================
   LILLY BLOOM - 動きのプログラム
   ・スマホ／タブレット用メニューの開閉
   ・おすすめ／新着商品の表示とカテゴリー絞り込み
   ・SNSリンクの表示
========================================================= */
(function () {
  "use strict";

  var config = window.LILLY_CONFIG || {};
  var products = Array.isArray(window.LILLY_PRODUCTS) ? window.LILLY_PRODUCTS.filter(Boolean) : [];
  var categories = config.categories || {};

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatPrice(num) {
    return "¥" + num.toLocaleString("ja-JP");
  }

  /* 1枚目の商品写真（images 配列・旧形式の image どちらにも対応） */
  function firstImage(p) {
    if (Array.isArray(p.images) && p.images.length) return p.images[0];
    return p.image || "";
  }

  /* ---------- ヘッダー ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- メニュー ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("global-nav");

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.querySelector(".visually-hidden").textContent = open ? "メニューを閉じる" : "メニューを開く";
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024) setMenu(false);
    });
  }

  /* ---------- 商品一覧 ---------- */
  var grid = document.getElementById("product-grid");
  var notice = document.getElementById("products-notice");
  var tabs = document.getElementById("product-tabs");
  var chips = document.getElementById("product-filter");
  var state = { list: "featured", filter: "all" };

  function getList() {
    var list;
    if (state.list === "new") {
      list = products.slice().sort(function (a, b) {
        return String(b.publishedAt || "").localeCompare(String(a.publishedAt || ""));
      }).slice(0, config.newArrivalsLimit || 8);
    } else {
      list = products.filter(function (p) { return p.featured !== false; });
    }
    if (state.filter !== "all") {
      list = list.filter(function (p) { return p.category === state.filter; });
    }
    return list;
  }

  /* 実際の商品カード */
  function productCard(p) {
    var cat = categories[p.category] || { en: "" };
    var img = firstImage(p);
    var price = "";
    if (typeof p.price === "number") {
      price =
        '<p class="product-price">' +
        (typeof p.compareAtPrice === "number" ? '<span class="compare">' + formatPrice(p.compareAtPrice) + "</span>" : "") +
        formatPrice(p.price) + '<span class="tax">' + escapeHtml(config.taxLabel || "") + "</span></p>";
    }

    var photo =
      '<div class="product-photo">' +
      (img ? '<img src="' + escapeHtml(img) + '" alt="' + escapeHtml(p.title) + '" loading="lazy">' : "") +
      (p.badge ? '<span class="product-badge">' + escapeHtml(p.badge) + "</span>" : "") +
      "</div>";
    var info =
      '<p class="product-cat">' + escapeHtml(cat.en) + "</p>" +
      '<h3 class="product-name">' + escapeHtml(p.title) + "</h3>" +
      (p.description ? '<p class="product-desc">' + escapeHtml(p.description) + "</p>" : "") +
      price;

    var main = p.url ? '<a href="' + escapeHtml(p.url) + '">' + photo + info + "</a>" : "<div>" + photo + info + "</div>";

    /* 購入ボタン（buyUrl があり、在庫ありのときだけ表示） */
    var button = "";
    if (p.buyUrl && p.available !== false) {
      button = '<a class="product-buy" href="' + escapeHtml(p.buyUrl) + '">' + escapeHtml(config.buyButtonLabel || "購入する") + "</a>";
    } else if (p.url) {
      button = '<a class="product-buy" href="' + escapeHtml(p.url) + '">' + escapeHtml(config.detailButtonLabel || "詳しく見る") + "</a>";
    }

    return (
      '<li class="product-card' + (p.available === false ? " is-soldout" : "") + '"' +
      ' data-category="' + escapeHtml(p.category) + '" data-handle="' + escapeHtml(p.handle || "") + '">' +
      main + button + "</li>"
    );
  }

  /* 商品未登録時のイメージカード（実際の商品ではないことを明記） */
  function sampleCard(s) {
    var cat = categories[s.category] || { en: "" };
    return (
      '<li class="product-card product-card--sample">' +
      '<div class="product-photo">' +
      '<img src="' + escapeHtml(s.src) + '" alt="' + escapeHtml(s.alt) + '" loading="lazy">' +
      '<span class="sample-tag">Image</span>' +
      "</div>" +
      '<p class="product-cat">' + escapeHtml(cat.en) + "</p>" +
      '<p class="sample-status">商品準備中</p>' +
      "</li>"
    );
  }

  function render() {
    if (!grid) return;
    var list = getList();

    if (list.length) {
      if (notice) notice.hidden = true;
      grid.innerHTML = list.map(productCard).join("");
      return;
    }

    var cat = categories[state.filter];
    var label = state.list === "new" ? "新着アイテム" : "おすすめアイテム";
    var text = (cat ? cat.ja + "の" : "") + label + "は現在準備中です。";
    if (!products.length) text += "「Image」と表示している写真はイメージで、実際の商品ではありません。";
    if (notice) {
      notice.textContent = text;
      notice.hidden = false;
    }
    var samples = (config.sampleImages || []).filter(function (s) {
      return state.filter === "all" || s.category === state.filter;
    });
    grid.innerHTML = products.length ? "" : samples.map(sampleCard).join("");
  }

  function setActive(container, attr, value) {
    if (!container) return;
    container.querySelectorAll("[" + attr + "]").forEach(function (btn) {
      var on = btn.getAttribute(attr) === value;
      btn.classList.toggle("is-active", on);
      if (btn.hasAttribute("aria-selected")) btn.setAttribute("aria-selected", on ? "true" : "false");
      if (btn.hasAttribute("aria-pressed")) btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function setFilter(value) {
    state.filter = value;
    setActive(chips, "data-filter", value);
    render();
  }

  if (tabs) {
    tabs.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-list]");
      if (!btn) return;
      state.list = btn.getAttribute("data-list");
      setActive(tabs, "data-list", state.list);
      render();
    });
  }
  if (chips) {
    chips.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (btn) setFilter(btn.getAttribute("data-filter"));
    });
  }

  /* ---------- カテゴリー（js/config.js の categories から生成） ---------- */
  var catKeys = Object.keys(categories);

  /* 絞り込みボタン */
  if (chips) {
    chips.insertAdjacentHTML("beforeend", catKeys.map(function (key) {
      return '<button type="button" class="chip" data-filter="' + escapeHtml(key) + '" aria-pressed="false">' +
        escapeHtml(categories[key].en) + "</button>";
    }).join(""));
  }

  /* カテゴリー写真 */
  var catGrid = document.getElementById("category-grid");
  if (catGrid) {
    catGrid.innerHTML = catKeys.map(function (key, i) {
      var c = categories[key];
      var num = String(i + 1).padStart(2, "0");
      return (
        '<li><a class="category-card" href="#products" data-filter="' + escapeHtml(key) + '">' +
        '<figure class="category-photo">' +
        (c.image ? '<img src="' + escapeHtml(c.image) + '" alt="' + escapeHtml(c.alt || c.ja) + '" loading="lazy">' : "") +
        (c.isImage ? '<figcaption class="photo-note">Image</figcaption>' : "") +
        "</figure>" +
        '<span class="category-num">' + num + "</span>" +
        '<span class="category-en">' + escapeHtml(c.en) + "</span>" +
        '<span class="category-ja">' + escapeHtml(c.sub || c.ja) + "</span>" +
        "</a></li>"
      );
    }).join("");
  }

  /* フッターのカテゴリーリンク */
  var footerShop = document.getElementById("footer-shop");
  if (footerShop) {
    footerShop.innerHTML = catKeys.map(function (key) {
      return '<li><a href="#products" data-filter="' + escapeHtml(key) + '">' +
        escapeHtml(categories[key].sub || categories[key].ja) + "</a></li>";
    }).join("");
  }

  /* カテゴリー写真・フッターのリンクから商品一覧を絞り込み */
  document.addEventListener("click", function (e) {
    var link = e.target.closest('a[href="#products"][data-filter]');
    if (link) setFilter(link.getAttribute("data-filter"));
  });

  render();

  /* ---------- 特集（data/features.js から生成） ---------- */
  var featureGrid = document.getElementById("feature-grid");
  var features = Array.isArray(window.LILLY_FEATURES) ? window.LILLY_FEATURES.filter(Boolean) : [];
  if (featureGrid) {
    featureGrid.innerHTML = features.map(function (f) {
      var body =
        '<figure class="feature-photo">' +
        (f.image ? '<img src="' + escapeHtml(f.image) + '" alt="' + escapeHtml(f.alt || f.titleJa) + '" loading="lazy">' : "") +
        (f.isImage ? '<figcaption class="photo-note">Image</figcaption>' : "") +
        "</figure>" +
        '<div class="feature-body">' +
        '<p class="feature-no">' + escapeHtml(f.label) + "</p>" +
        '<h3 class="feature-title"><span class="display">' + escapeHtml(f.titleEn) + "</span>" + escapeHtml(f.titleJa) + "</h3>" +
        '<p class="feature-text">' + escapeHtml(f.text) + "</p>" +
        (f.url ? '<p class="coming-soon">Read more</p>' : '<p class="coming-soon">Coming soon</p>') +
        "</div>";
      var inner = f.url ? '<a href="' + escapeHtml(f.url) + '">' + body + "</a>" : body;
      return '<article class="feature-card' + (f.main ? " feature-card--main" : "") + '">' + inner + "</article>";
    }).join("");
  }

  /* ---------- SNS ---------- */
  var snsList = document.getElementById("sns-list");
  if (snsList && Array.isArray(config.sns)) {
    snsList.innerHTML = config.sns.map(function (s) {
      var name = '<span class="sns-name">' + escapeHtml(s.name) + "</span>";
      if (s.url) {
        return '<li><a class="sns-item" href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener noreferrer">' +
          name + '<span class="sns-status">フォローする</span></a></li>';
      }
      return '<li><span class="sns-item is-disabled" aria-disabled="true">' + name +
        '<span class="sns-status">準備中</span></span></li>';
    }).join("");
  }

  /* ---------- コピーライトの年 ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
