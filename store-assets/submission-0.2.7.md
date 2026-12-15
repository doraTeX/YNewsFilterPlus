# Y!News Filter Plus 0.2.7 — Chrome Web Store申請準備

## 提出ファイル

既存の「Y!News Filter Plus」を更新します。新規アイテムは作成しません。
アイテムID：`khglaaonfjfngjlfecbofoapgngafaod`

- アップロード：`ynews-filter-plus-0.2.7.zip`（同名の`.sha256`を同梱）
- 更新内容：`release-notes-0.2.7.md`
- 日本語掲載説明：`description-ja.txt`
- プライバシー欄の確認用：`privacy-tab-ja.txt` / `privacy-tab-en.txt`
- 画像：`screenshots/screenshot-1.png`〜`screenshot-3.png`

## 今回の管理画面での更新

1. 既存アイテムのパッケージ欄へZIPをアップロードし、表示名「Y!News Filter Plus」、バージョン`0.2.7`を確認します。
2. 掲載説明は前回準備した文面から変更不要です。Jevのモデル番号は掲載していません。前回案内したCloudflareの`clef-2`追加をまだ反映していない場合は、同梱descriptionの該当1行だけ更新します。
3. プライバシーの単一用途・各権限の理由・データ使用区分は前版から変わりません。同梱privacy-tabは現在のrepoにある文面の確認用コピーです。
4. ポリシーURLがGitHubの最新内容を表示することを確認します： https://github.com/doraTeX/YNewsFilterPlus/blob/main/docs/PRIVACY_POLICY.md
5. 既存の画像と配信対象を確認し、必要な項目が揃ったら「審査のため送信」へ進みます。

現在の管理画面の審査状態は未確認です。審査中の版が残っている場合、この準備を理由に取り消す操作は行っていません。

## 検証

250件のテスト、TypeScript、拡張ビルド、ZIP整合性・manifest・参照ファイル・SHA-256を確認済みです。実行ファイルはClaude監査済みの開発ビルドと同一で、manifestのバージョンだけ更新しています。Jev 1.14の実装はClaude監査で指摘0件に収束済みです。権限追加はありません。実Chrome・実AI APIでの最終確認は未実施です。

申請用一式：`$dr1/YNewsFilterPlus-0.2.7-submission/`。Chrome Web Storeへのアップロード・提出・配信と、GitHub Release作成は今回行いません。監査書類はrepo外の`AI/FilterPlus-audit/`で管理します。

公式更新手順： https://developer.chrome.com/docs/webstore/update
