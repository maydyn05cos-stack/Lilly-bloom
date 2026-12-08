/* =========================================================
   LILLY BLOOM - 商品データ
   ---------------------------------------------------------
   トップページの「おすすめ」「新着」はこのファイルから自動で表示されます。
   商品を追加するときは、下の「書き方の見本」をコピーして
   LILLY_PRODUCTS の [ ] の中に貼り付け、内容を書き換えてください。

   ※ 現在は商品が未登録のため、サイト上では「イメージ写真」と
     「商品準備中」の表示になります（実際の商品は表示されません）。

   【項目の説明】※Shopifyの商品データと同じ考え方の項目名にしています
   id            : 商品ごとの番号（重複しないもの）
   handle        : 商品ページURL用の英数字の名前（例: "rose-hand-cream"）
   title         : 商品名
   category      : beauty / wellness / fashion / lifestyle のどれか
   description   : 短い商品説明（1〜2行程度）
   price         : 販売価格（数字のみ・税込）
   compareAtPrice: 通常価格（セール時のみ。なければ null）
   images        : 商品写真のパス。1枚目が一覧に表示されます
                   （例: ["images/products/xxx-1.jpg", "images/products/xxx-2.jpg"]）
   url           : 商品ページや購入ページのURL（なければ ""）
   buyUrl        : 購入ボタンのリンク先（Shopify等のカートURL。なければ ""）
   badge         : 写真左上に出す小さな文字（例: "NEW"。なければ ""）
   available     : 在庫あり true / 売り切れ false
   featured      : 「おすすめ」に表示する true / しない false
   publishedAt   : 登録日（"2027-01-15" の形式）。新しい順に「新着」に並びます
   shopify       : Shopify連携用のID（連携後に入力。なければ null）
                   { productId: "", variantId: "" }

   【書き方の見本】（これは見本です。実在の商品ではありません）
   {
     id: 1,
     handle: "sample-item",
     title: "商品名",
     category: "beauty",
     description: "商品の短い説明文",
     price: 0,
     compareAtPrice: null,
     images: ["images/products/sample-item-1.jpg"],
     url: "",
     buyUrl: "",
     badge: "NEW",
     available: true,
     featured: true,
     publishedAt: "2027-01-01",
     shopify: null
   },
========================================================= */

window.LILLY_PRODUCTS = [
  // ここに商品を追加していきます
];
