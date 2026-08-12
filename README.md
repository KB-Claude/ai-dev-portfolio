# AI Dev Portfolio

生成AI(Claude Code)を開発パートナーに制作した、LP・管理画面・ゲームなど
ジャンルの異なる3つのプロダクトをまとめたポートフォリオサイトです。

## 構成

```
index.html      エントリーポイント
css/style.css   スタイル
js/script.js    カードモーダルの開閉、ヘッダーのスクロール制御
assets/         favicon
Images/         作品スクリーンショット
```

## デザイン

`design_prompt.yaml` の "Warm Elegant Minimal" をベースに、
明朝体(Noto Serif JP)とダスティピンクのアクセントカラーでまとめています。

## ローカルで確認する

```
python -m http.server 8073
```

`http://localhost:8073` を開いてください(`index.html` を直接 `file://` で開くと
一部ブラウザで相対パスの画像が読み込めない場合があります)。
