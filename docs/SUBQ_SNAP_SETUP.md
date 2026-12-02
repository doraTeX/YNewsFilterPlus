# SubQ Snap の設定

1. [SubQコンソール](https://console.subq.ai/)にログインし、APIキーを作成します。
2. 拡張の設定でAI判定を有効にし、接続先として **SubQ Snap** を選びます。
3. SubQのAPIキーを入力します。キーは接続先ごとにこの端末へ保存し、Jev・OpenAI・Cloudflareのキーは流用しません。
4. **この接続先への通信を許可** を押し、Chromeで `https://api.subq.ai/*` へのアクセスを許可します。この操作で通信許可を求めます。
5. AIに判定してほしい条件を入力します。モデルは `subq-snap-1.2`、接続先は `POST https://api.subq.ai/v1/systemone` です。接続先によって判定値の傾向が異なるため、既存のしきい値で結果を確認してください。

本文と判定条件を送信し、`Authorization: Bearer <APIキー>` で認証します。画像やSubQ Savantは使用しません。料金・送信先での取り扱いは利用者とSubQとの契約に従います。キー・接続設定はChrome同期や設定JSONに含めません。既存の接続先は維持し、失敗時にSubQへ自動で切り替えることはありません。

401/403はAPIキー・モデル利用権限、402は残高を確認してください。利用制限や一時的な混雑（529を含む）は既存の待機・再試行処理で扱います。自動テストは公式の応答形式に基づくモック検証であり、実APIの精度確認ではありません。

公式資料：[Decisions API](https://docs.subq.ai/endpoints/decisions-api/)、[モデル](https://docs.subq.ai/using-the-api/models/)、[認証](https://docs.subq.ai/using-the-api/authentication)、[データ保持](https://docs.subq.ai/using-the-api/data-retention)。

Y!News版は記事の見出しを送信し、本文追加判定が有効な場合は本文冒頭も送信します。判定値は非表示とハイライトの両方に使用します。

## 検証記録（2026-12-03）

15ファイル・198件の自動テストとTypeScript・展開版ビルドが成功。Decisions形式、キーの分離、通信許可前の送信拒否、切り替えと保存、非表示・ハイライトの両処理、判定表のAI表示、エラー処理をDOM・モックで検証しました。api.subq.aiはオプションのホスト権限です。実API・課金・実Chrome確認は未実施で、公開済みZIPとバージョンは変更していません。更新したdistの利用には拡張とYahoo!ニュースページの再読み込みが必要です。
