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
├── index.html              … トップページ（ページの骨組み・文章）
├── IMG_7164.jpeg           … ブランドロゴ画像（フッターで使用）
├── css/style.css           … デザイン（色・文字・レイアウト・スマホ／iPad対応）
├── js/
│   ├── config.js           … サイト設定（SNSのURL・カテゴリー名・購入ボタンの文言・イメージ写真）
│   └── main.js             … 動き（メニュー、おすすめ／新着の表示と絞り込み）
├── data/
│   ├── products.js         … 商品データ（おすすめ・新着はここから自動表示）
│   └── features.js         … 特集データ（タイトル・説明文・写真）
└── images/
    ├── logo-horizontal.jpg … ヘッダー用の横長ロゴ（既存ロゴから作成）
    ├── photos/             … イメージ写真（Unsplash・実際の商品ではありません）
    └── CREDITS.md          … 写真の出典とライセンス
```

## よくある更新作業

- **商品を追加する** … 商品写真を `images/products/` に入れ、`data/products.js` に見本どおり追記します。商品を1つでも登録すると、イメージ写真の仮表示は自動で消えます。
- **価格を変える** … `data/products.js` の該当商品の `price`（セール時は `compareAtPrice` も）を書き換えます。
- **カテゴリーを追加する** … `js/config.js` の `categories` に1行追加します。カテゴリー写真・絞り込みボタン・フッターに自動で反映されます。
- **特集を変える** … `data/features.js` のタイトル・説明文・写真を書き換えます。`url` を入れると「Coming soon」が「Read more」に変わり、リンクになります。
- **カテゴリー写真を差し替える** … 写真を `images/` に入れ、`js/config.js` の `categories` の `image` を変更します。実際の商品写真なら `isImage: false` にします。
- **メインビジュアル右の写真を差し替える** … 新しい写真を `images/photos/hero-2.jpg` という名前で上書き保存するだけで変わります（縦長、横1200×縦1500px程度がおすすめ）。`index.html` の `hero-2.jpg` の `alt`（写真の説明文）も合わせて書き換え、`images/CREDITS.md` の出典も更新してください。
- **イメージ写真を差し替える** … 商品未登録時の写真は `js/config.js` の `sampleImages` で設定しています。
- **SNSのURLを登録する** … `js/config.js` の `url: ""` に正式なURLを入れます（Instagram / Threads / note / 楽天ROOM）。空のままだと「準備中」と表示されます。
- **色を変える** … `css/style.css` の先頭（`:root`）の色を変更します。

## ECサービスとの連携について

商品データの項目名（`handle`・`title`・`description`・`price`・`compareAtPrice`・`images`・`available` など）は Shopify の商品データに合わせています。
購入ボタンは `buyUrl` を入れると表示されます。Shopify連携後は `shopify.productId` / `shopify.variantId` にIDを入れ、Buy Button などに置き換えられる構成です。
