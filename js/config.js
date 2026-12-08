/* =========================================================
   LILLY BLOOM - サイト設定
   ---------------------------------------------------------
   SNSのURLなど、サイト全体の設定をここで管理します。
   url が空（""）のものは、サイト上で「準備中」と表示されます。
   アカウントが決まったら url に正式なURLを入れてください。
   使わないSNSは行ごと削除してください。
========================================================= */

window.LILLY_CONFIG = {
  sns: [
    { name: "Instagram", url: "" },
    { name: "LINE",      url: "" },
    { name: "X",         url: "" }
  ],

  /* カテゴリーの表示名（商品データの category と対応） */
  categories: {
    beauty:    { en: "BEAUTY",    ja: "美容" },
    wellness:  { en: "WELLNESS",  ja: "健康" },
    fashion:   { en: "FASHION",   ja: "ファッション" },
    lifestyle: { en: "LIFESTYLE", ja: "暮らし・雑貨" }
  },

  /* 価格の表示 */
  currency: "JPY",
  taxLabel: "（税込）"
};
