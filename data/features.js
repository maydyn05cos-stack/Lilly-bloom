/* =========================================================
   LILLY BLOOM - 特集データ
   ---------------------------------------------------------
   トップページの「特集（The Journal）」はこのファイルから自動で表示されます。
   タイトル・説明文・写真は、商品構成に合わせて自由に書き換えてください。
   現在の内容は仮のものです。

   【項目の説明】
   label    : 小さな見出し（例: "Vol.01 — Seasonal"）
   titleEn  : 大きな英字タイトル
   titleJa  : 日本語タイトル
   text     : 説明文（1〜2行）
   image    : 写真のパス
   alt      : 写真の説明（画面には出ません）
   isImage  : イメージ写真なら true（「Image」表示が付きます）。実際の商品写真なら false
   url      : 特集ページのURL。空（""）なら「Coming soon」と表示されます
   main     : 大きく表示する特集なら true（1つだけ）
========================================================= */

window.LILLY_FEATURES = [
  {
    label: "Vol.01 — Seasonal",
    titleEn: "Winter Ritual",
    titleJa: "季節のおすすめ",
    text: "乾燥が気になる季節に。心と肌をゆるめる、冬のセルフケア習慣をご紹介します。",
    image: "images/photos/feature-season.jpg",
    alt: "タオルとボトル、チューリップ（イメージ）",
    isImage: true,
    url: "",
    main: true
  },
  {
    label: "Vol.02 — Beauty",
    titleEn: "Beauty Notes",
    titleJa: "美容特集",
    text: "毎日のスキンケアを、自分をいたわる時間に。",
    image: "images/photos/feature-beauty.jpg",
    alt: "ニットに添えた手とネイル（イメージ）",
    isImage: true,
    url: ""
  },
  {
    label: "Vol.03 — Wellness",
    titleEn: "Inner Green",
    titleJa: "健康特集",
    text: "内側から整える、小さな習慣のヒント。",
    image: "images/photos/feature-wellness.jpg",
    alt: "グリーンスムージーと果物（イメージ）",
    isImage: true,
    url: ""
  }
];
