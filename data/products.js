/* =========================================================
   LILLY BLOOM - 商品データ
   ---------------------------------------------------------
   トップページの「おすすめ商品」はこのファイルから自動で表示されます。
   商品を追加するときは、下の「書き方の見本」をコピーして
   LILLY_PRODUCTS の [ ] の中に貼り付け、内容を書き換えてください。

   ※ 現在は商品が未登録のため、サイト上では「準備中」と表示されます。

   【項目の説明】※Shopifyの商品データと同じ考え方の項目名にしています
   id           : 商品ごとの番号（重複しないもの）
   handle       : 商品ページURL用の英数字の名前（例: "rose-hand-cream"）
   title        : 商品名
   category     : beauty / wellness / fashion / lifestyle のどれか
   price        : 販売価格（数字のみ・税込）
   compareAtPrice: 通常価格（セール時のみ。なければ null）
   image        : 商品画像のパス（例: "images/products/xxx.jpg"）
   url          : 商品ページやShopify等の購入ページのURL（なければ ""）
   badge        : 画像左上に出す小さな文字（例: "NEW"。なければ ""）
   available    : 在庫あり true / 売り切れ false
   featured     : トップページに表示する true / しない false

   【書き方の見本】（これは見本です。実在の商品ではありません）
   {
     id: 1,
     handle: "sample-item",
     title: "商品名",
     category: "beauty",
     price: 0,
     compareAtPrice: null,
     image: "images/products/sample.jpg",
     url: "",
     badge: "NEW",
     available: true,
     featured: true
   },
========================================================= */

window.LILLY_PRODUCTS = [
  // ここに商品を追加していきます
];
