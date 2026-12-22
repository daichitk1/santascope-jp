# 雪見町のサンタ ｜ 聖夜の配達業務

[ゲームを遊ぶ](https://santa.cat-and-mountain.com/) · [ランキング](https://santa.cat-and-mountain.com/ranking) · [音楽室](https://santa.cat-and-mountain.com/soundbook)

サンタになって、交通ルールを守りながら60秒で5件の配達に挑戦します。

## ローカルで起動する

Node.js 22 以降と npm を用意し、リポジトリ直下で実行します。空のローカル DB の初期化は初回だけ必要です。

```sh
npx wrangler@4.60.0 d1 execute santa-local --local --file schema.sql
npx wrangler@4.60.0 dev --local
```

http://localhost:8787/ を開きます。ニックネームと成績はローカルの D1 に保存されます。設定内の DB ID はダミーで、レート制限の名前空間もローカル確認用です。

ゲーム画面だけを試すには、Python 3 で `python3 -m http.server 8000 --bind 127.0.0.1 --directory public` を実行し、http://127.0.0.1:8000/ で「この端末だけで遊ぶ」を選びます。この場合、登録やランキングの API は動作しません。

## 収録内容

配信中のファイルから復元したスナップショットです。JavaScript は整形済みですが、ビルド前のモジュール構成や変数名は復元できていません。

- `public/` にゲーム本体、音楽、ランキング、音楽室、プライバシー説明を収録しています。
- `worker.js` は Cloudflare Workers で動作する API と音声配信の処理です。
- `schema.sql` は D1 のテーブル、索引、トリガー定義と空の環境向け初期値です。本番のユーザー情報や成績は含みません。
- `wrangler.json` と `public/_headers` はローカル確認用に再構成しました。本番へのデプロイ設定は含みません。

Three.js と Lucide のライセンスは THREE-LICENSE.txt と LUCIDE-LICENSE.txt を参照してください。
