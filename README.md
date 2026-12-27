# 奥村啓太のホームページ

## Cloudflare Pages で公開する

1. Cloudflare の Workers & Pages から Pages の Git 連携を選び、GitHub の nanobitt693/portfolio を接続します。
2. 本番ブランチを `main`、フレームワークを None、ビルドコマンドを `npm run build`、出力先を `dist` にします。ルートはリポジトリ直下です。
3. 本番の自動デプロイを有効にし、保存してデプロイします。初回はこのコードが main に入ってから設定してください。
4. 以降は main へのマージで更新されます。プレビューを有効にすると他のブランチでも確認できます。

[Cloudflare の GitHub 連携ガイド](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/)

## ブログを書く

GitHub で Add file → Create new file を選び、例えば `posts/2027-01-10-first-board.md` を作成します。日付の後には半角英小文字・数字・ハイフンを使います。

```md
# 初めてのマイコン

ここに本文を書きます。

## 試したこと

- LED の点滅
```

新しいブランチにコミットし、プルリクエストを作って main にマージします。日付は表示と並べ替え用です。未来の日付でもすぐ掲載されます。公開リポジトリのため下書きも公開されます。Markdown は HTML を許可するため、外部からの変更は内容を確認してください。

画像は public/images に追加し、`![説明](/images/photo.jpg)` で参照できます。プロフィールや制作物は build.js の profile、work とホーム本文で編集します。

## 手元で確認する

Node.js 22 と Python 3 を用意し、`npm ci`、`npm run dev` の順に実行して http://localhost:8080 を開きます。編集後は別ターミナルで `npm run build` を実行し、ブラウザを再読み込みします。
