# Y!News Filter Plus 0.2.6

- SubQ Snapを`subq-snap-1.3`へ更新しました。保存済みの1.2設定は、APIキー・判定条件を保持して自動移行します。
- Cloudflareのモデル選択に`clef-2`を追加しました。`clef`・`clef-2`・`clef-flash`から選べます。
- 新規Cloudflare接続の初期値を`clef-flash`にしました。既存の選択と、モデル名未保存で従来のClefを使用していた接続設定は引き継ぎます。

既存のキーワード・AI条件・表示設定を維持し、異なるモデルの判定キャッシュは混用しません。接続先ホストと権限は変更していません。

241件の自動テスト、TypeScript、拡張ビルド、ZIPのmanifest・参照ファイル・SHA-256を確認しました。配布物は、manifestのバージョン番号を除き、Claude監査済みの開発ビルドとバイト単位で一致しています。実Chrome・実APIでの最終確認は未実施です。
