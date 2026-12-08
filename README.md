# LILLY BLOOM

自分を大切にすることから綺麗は始まる。

LILLY BLOOMは、毎日の暮らしに小さな幸せと美しさを届けるセレクトショップです。

## Brand Concept

Beauty begins with taking care of yourself.

## Company

AINA

---

## ファイル構成

```
Lilly-bloom/
├── index.html         … トップページ（ページの骨組み・文章）
├── IMG_7164.jpeg      … ブランドロゴ画像
├── css/
│   └── style.css      … デザイン（色・文字・レイアウト・スマホ対応）
├── js/
│   ├── config.js      … サイト設定（SNSのURL・カテゴリー名）
│   └── main.js        … 動き（スマホメニュー・商品の表示と絞り込み）
└── data/
    └── products.js    … 商品データ（おすすめ商品はここから自動表示）
```

## よくある更新作業

- **商品を追加する** … `data/products.js` に見本どおりに追記します。商品画像は `images/products/` フォルダに入れます。
- **SNSのURLを登録する** … `js/config.js` の `url: ""` に正式なURLを入れます。空のままだと「準備中」と表示されます。
- **色を変える** … `css/style.css` の先頭（`:root`）にあるブランドカラーを変更します。

## ECサービスとの連携について

商品データの項目名（`handle`・`title`・`price`・`compareAtPrice`・`available` など）は、Shopifyの商品データに合わせています。
将来ShopifyやBASEなどと連携する際は、`url` に各サービスの商品ページURLを入れるか、`data/products.js` をサービスから取得したデータに置き換えることで移行できます。
