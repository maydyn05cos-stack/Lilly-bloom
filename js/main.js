/* =========================================================
   LILLY BLOOM - 動きのプログラム
   ・スマホ用メニューの開閉
   ・おすすめ商品の表示とカテゴリー絞り込み
   ・SNSリンクの表示
========================================================= */
(function () {
  "use strict";

  var config = window.LILLY_CONFIG || {};
  var products = Array.isArray(window.LILLY_PRODUCTS) ? window.LILLY_PRODUCTS : [];
  var categories = config.categories || {};

  /* ---------- 文字の安全な表示（HTMLとして解釈させない） ---------- */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatPrice(num) {
    if (typeof num !== "number" || isNaN(num)) return "";
    return "¥" + num.toLocaleString("ja-JP");
  }

  /* ---------- ヘッダー：スクロールで下線 ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- スマホ用メニュー ---------- */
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

  /* ---------- おすすめ商品 ---------- */
  var grid = document.getElementById("product-grid");
  var filterWrap = document.getElementById("product-filter");
  var featured = products.filter(function (p) { return p && p.featured !== false; });

  function productCard(p) {
    var cat = categories[p.category] || { en: "" };
    var priceHtml = "";
    if (typeof p.price === "number") {
      priceHtml =
        '<p class="product-price">' +
        (typeof p.compareAtPrice === "number" ? '<span class="compare">' + formatPrice(p.compareAtPrice) + "</span>" : "") +
        formatPrice(p.price) +
        '<span class="tax">' + escapeHtml(config.taxLabel || "") + "</span></p>";
    }
    var inner =
      '<div class="product-image">' +
      (p.image ? '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.title) + '" loading="lazy">' : "") +
      (p.badge ? '<span class="product-badge">' + escapeHtml(p.badge) + "</span>" : "") +
      "</div>" +
      '<p class="product-category">' + escapeHtml(cat.en) + "</p>" +
      '<h3 class="product-name">' + escapeHtml(p.title) + "</h3>" +
      priceHtml;

    var wrapperStart = p.url ? '<a href="' + escapeHtml(p.url) + '">' : "<div>";
    var wrapperEnd = p.url ? "</a>" : "</div>";

    return (
      '<li class="product-card' + (p.available === false ? " is-soldout" : "") +
      '" data-category="' + escapeHtml(p.category) + '">' +
      wrapperStart + inner + wrapperEnd + "</li>"
    );
  }

  function emptyState(categoryKey) {
    var cat = categories[categoryKey];
    var text = cat
      ? cat.en + "（" + cat.ja + "）のおすすめ商品は現在準備中です。"
      : "おすすめ商品は現在準備中です。";
    return (
      '<li class="product-empty">' +
      '<svg class="gerbera gerbera--pink" aria-hidden="true"><use href="#gerbera"/></svg>' +
      '<p class="product-empty-en">COMING SOON</p>' +
      '<p class="empty-message">' + escapeHtml(text) + "<br>入荷まで楽しみにお待ちください。</p>" +
      "</li>"
    );
  }

  function renderProducts(filter) {
    if (!grid) return;
    var list = filter && filter !== "all"
      ? featured.filter(function (p) { return p.category === filter; })
      : featured;
    grid.innerHTML = list.length ? list.map(productCard).join("") : emptyState(filter);
  }

  function setFilter(filter) {
    if (filterWrap) {
      filterWrap.querySelectorAll(".filter-btn").forEach(function (btn) {
        var active = btn.getAttribute("data-filter") === filter;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    }
    renderProducts(filter);
  }

  if (filterWrap) {
    filterWrap.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (btn) setFilter(btn.getAttribute("data-filter"));
    });
  }

  /* カテゴリーカードを押すと、その商品に絞り込んで移動 */
  document.querySelectorAll(".category-card a[data-filter]").forEach(function (link) {
    link.addEventListener("click", function () {
      setFilter(link.getAttribute("data-filter"));
    });
  });

  setFilter("all");

  /* ---------- SNSリンク ---------- */
  var snsList = document.getElementById("sns-list");
  if (snsList && Array.isArray(config.sns)) {
    snsList.innerHTML = config.sns.map(function (s) {
      var name = '<span class="sns-name">' + escapeHtml(s.name) + "</span>";
      if (s.url) {
        return (
          '<li><a class="sns-link" href="' + escapeHtml(s.url) +
          '" target="_blank" rel="noopener noreferrer">' + name +
          '<span class="sns-status">フォローする</span></a></li>'
        );
      }
      return (
        '<li><span class="sns-link is-disabled" aria-disabled="true">' + name +
        '<span class="sns-status">準備中</span></span></li>'
      );
    }).join("");
  }

  /* ---------- コピーライトの年 ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
