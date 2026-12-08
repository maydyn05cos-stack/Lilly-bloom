/* =========================================================
   LILLY BLOOM - サイト設定
   ---------------------------------------------------------
   SNSのURLなど、サイト全体の設定をここで管理します。
   url が空（""）のものは、サイト上で「準備中」と表示されます。
   アカウントが決まったら url に正式なURLを入れてください。
========================================================= */

window.LILLY_CONFIG = {
  sns: [
    { name: "Instagram",  url: "" },
    { name: "Threads",    url: "" },
    { name: "note",       url: "" },
    { name: "楽天ROOM",   url: "" }
  ],

  /* カテゴリーの表示名（商品データの category と対応） */
  categories: {
    beauty:    { en: "Beauty",    ja: "美容" },
    wellness:  { en: "Wellness",  ja: "健康" },
    fashion:   { en: "Fashion",   ja: "ファッション" },
    lifestyle: { en: "Lifestyle", ja: "暮らし・雑貨" }
  },

  /* 価格・購入ボタンの表示 */
  currency: "JPY",
  taxLabel: "（税込）",
  buyButtonLabel: "購入する",
  detailButtonLabel: "詳しく見る",

  /* 新着として表示する商品の数 */
  newArrivalsLimit: 8,

  /* 商品が未登録のときに表示する「イメージ写真」
     ※ 実際の商品ではありません。商品を登録すると自動で表示されなくなります。 */
  sampleImages: [
    { src: "images/photos/sample-1.jpg", category: "beauty",    alt: "スキンケアバームのイメージ" },
    { src: "images/photos/sample-2.jpg", category: "beauty",    alt: "フェイスローラーと天然石のイメージ" },
    { src: "images/photos/sample-5.jpg", category: "beauty",    alt: "ピンクのリップバームのイメージ" },
    { src: "images/photos/sample-3.jpg", category: "wellness",  alt: "グリーンのドリンクのイメージ" },
    { src: "images/photos/sample-6.jpg", category: "fashion",   alt: "ジャケットとデニムのイメージ" },
    { src: "images/photos/sample-4.jpg", category: "fashion",   alt: "ゴールドのアクセサリーのイメージ" },
    { src: "images/photos/sample-7.jpg", category: "lifestyle", alt: "白い花瓶のイメージ" },
    { src: "images/photos/sample-8.jpg", category: "lifestyle", alt: "陶器のカップのイメージ" }
  ]
};
