# Y!News Filter Plus 0.2.7

- Jevを`jev-1.14.0`へ更新しました。保存済みの1.13設定と旧形式のAPIキー設定を自動移行します。現在選択していない接続先の設定も移行対象です。
- APIキー・判定条件・接続先・保存済みのCloudflareモデル選択を引き継ぎます。旧モデルの判定キャッシュは1.14の判定と混用しません。

Cloudflareは`clef`・`clef-2`・`clef-flash`の3タイプを引き続き選べます。新規初期値はClef-flash、SubQ Snapは1.3です。接続先ホストと権限の変更はありません。

250件の自動テスト、TypeScript、拡張ビルド、ZIPのmanifest・参照ファイル・SHA-256を確認しました。配布物は、manifestのバージョン番号を除き、Claude監査済みのJev 1.14開発ビルドとバイト単位で一致しています。実Chrome・実APIでの最終確認は未実施です。
