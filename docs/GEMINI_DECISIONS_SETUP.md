# Gemini Decisionsの設定

Google AI StudioのGemini Developer APIを利用します。モデルは `gemini-decision-2`、APIは `v1beta` のDecisions APIです。通常のGeminiテキスト生成APIや、Google CloudのプロジェクトID・OAuth認証が必要な接続とは別です。

1. [Google AI Studio](https://aistudio.google.com/apikey)でGemini APIキーを作成します。新しく発行されたキーも、そのまま入力できます。
2. 拡張の設定でAI判定を有効にし、「利用するAI」で **Gemini Decisions** を選びます。
3. 「Gemini APIキー」にキーを入力します。既存のJev等のキーは流用しません。設定は自動保存されます。
4. 「この接続先への通信を許可」を押し、Chromeの確認画面で許可します。Googleへの通信はオプションのホスト権限で、インストール時には要求しません。
5. AI判定条件を設定し、対象ページで判定を確認します。以前に使っていたAIの条件・しきい値は引き継ぎますが、判定値はモデルにより異なります。

## 送信・保存・料金

記事の見出しとAI判定条件をGoogleの `generativelanguage.googleapis.com` へ送信します。本文追加判定を有効にした場合は本文冒頭（最大2,000文字）も送信します。記事URLをAIへ送信しません。

キーは端末内の接続設定に保存し、Chrome同期・設定JSON・設定履歴へ含めません。キーはGoogleへの認証ヘッダーに付け、URLや判定キャッシュには含めません。ほかのAIと判定キャッシュを共有しません。Googleの安全性フィルターで判定を拒否された場合は、その記事またはポストだけをスキップします。

Geminiの無料枠では、送信内容がGoogleのサービス改善に利用される場合があります。無料枠へ機密情報や個人情報を送信しないでください。料金区分とデータの取り扱いを確認してから利用してください。API料金・上限・保存期間等はGoogleとの契約に従います。開発者によるデータ収集サーバーはありません。

- [Google公式：Decisions API](https://aistudio.google.com/docs/decisions-api)
- [Gemini Decision 2](https://aistudio.google.com/docs/models/gemini-decision-2)
- [APIキーの作成](https://aistudio.google.com/docs/api-key)
- [料金](https://aistudio.google.com/docs/pricing#gemini-decision-2)
- [無料・有料サービスの利用規約](https://aistudio.google.com/docs/terms)

仕様確認日：2026年12月18日。実API通信による確認は未実施です。
