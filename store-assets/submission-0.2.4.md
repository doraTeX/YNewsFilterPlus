# Y!News Filter Plus 0.2.4 — Chrome Web Store申請準備

## 対象

既存のY!News Filter Plusを更新します。新規アイテムは作成しません。
アイテムID：`khglaaonfjfngjlfecbofoapgngafaod`

- 提出するパッケージ：`ynews-filter-plus-0.2.4.zip`
- 更新内容：`release-notes-0.2.4.md`
- 日本語の概要：`summary-ja.txt`（manifestと同じ内容）
- 日本語の掲載説明全文：`description-ja.txt`
- プライバシー欄：`privacy-tab-ja.txt`、英語で入力する場合は`privacy-tab-en.txt`
- ポリシーURL：https://github.com/doraTeX/YNewsFilterPlus/blob/main/docs/PRIVACY_POLICY.md

## 管理画面での作業

1. GitHubへ今回のポリシー・掲載文などの更新を反映し、上記ポリシーURLが最新であることを確認します。
2. Chrome Web Storeのデベロッパーダッシュボードで上記アイテムを開き、「パッケージ」から「新しいパッケージをアップロード」でZIPを選びます。表示されるバージョンが0.2.4であることを確認します。
3. ストア掲載情報の日本語説明を`description-ja.txt`へ差し替えます。短い概要はパッケージのmanifestから更新されます。対応AIにSubQ Snapを含む内容です。
4. プライバシー欄の単一用途・各権限の理由を対応する欄へ貼り付けます。必須とオプションのホスト権限は1つの理由欄にまとめます。新しい`api.subq.ai`のオプション権限を説明に含めてあります。
5. データ使用では「認証に関する情報」「ウェブ履歴」「ウェブサイトのコンテンツ」をチェックし、3つの宣誓を確認します。「ウェブ履歴」は、手動で開く判定表の元ページURL・作成日時を端末内に一時保存することの申告です。一般的な閲覧履歴の収集を追加したものではありません。ローカル処理・保存も開示対象であることを公式FAQで確認しています。
6. プライバシーポリシーURL、既存の画像・配信対象を確認し、管理画面に追加の入力要求がなければ「審査のため送信」へ進みます。確認画面で、審査後の自動公開か、承認後に手動公開するかを選びます。

## 検証と状態

- 212件の自動テスト、TypeScript、Vite、ZIP内のmanifest・参照ファイル・SHA-256を確認済みです。
- 監査済み開発版ZIPとの差分はmanifestのバージョン番号だけで、その他の全ファイルがバイト単位で一致しています。
- ZIPのSHA-256：`ae8d89b00aaf5dbe4793eff5d3ba408913b3d641cbfec0ef3520a51f9e5ef9de`
- 実Chrome・実AI APIによる最終確認は未実施です。自動テストは実サービスでの応答・課金の確認を含みません。
- この文書とZIPは申請準備用です。管理画面への保存、審査提出、GitHubのRelease作成は行っていません。
- 監査書類はrepo外の`AI/FilterPlus-audit/`で管理します。この申請準備文書は監査書類ではありません。

公式手順：https://developer.chrome.com/docs/webstore/update
データ開示：https://developer.chrome.com/docs/webstore/program-policies/user-data-faq
