# Chrome Web Store 更新用素材（確認用）

## テキスト

- `summary-ja.txt`：パッケージ概要案。反映には `src/manifest.ts` のdescription更新と新パッケージの作成が必要です。
- `description-ja.txt`：インストールでできることを中心にした日本語の掲載説明全文。SubQ Snapを含む4接続先とデータの扱いを反映しています。
- `privacy-tab-ja.txt` / `privacy-tab-en.txt`：管理画面の入力欄順の貼り付け文面とチェック項目。
- `submission-0.2.4.md`：0.2.4の申請手順と更新する欄。
- `release-notes-0.2.4.md`：今回の更新内容。
- `../docs/CLOUDFLARE_SETUP.md`：Cloudflareの設定ガイド。掲載文のGitHubリンクを使う前に、このガイドをリポジトリへ公開する必要があります。

## 画像

- `icon-128.png`：新しいストアアイコン。
- スクリーンショット：公開用の画像は `../docs/images/` の `screenshot-1.png`〜`screenshot-3.png`（1280×800、アルファなしPNG）です。READMEとストア掲載の両方でこれを使います。

公式画像仕様：https://developer.chrome.com/docs/webstore/images#screenshots

## 反映時の注意

現行の掲載スクリーンショット3枚と比較して採用順を決めます。現時点の素材はローカルでの確認用です。外部へのpush、管理画面への保存、審査提出、公開はユーザー確認後に行います。
