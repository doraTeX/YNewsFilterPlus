# Y!News Filter Plus 0.2.9

- Gemini Decisions（`gemini-decision-2`）を追加。Google AI StudioのAPIキーと、ユーザー操作による通信許可で利用します。
- 既存接続先の設定を引き継ぎ、キーと判定キャッシュを分離します。Googleの安全性フィルターによる拒否は当該記事のみスキップします。
- Jev `jev-1.16.0` LTSと、保存済み1.13/1.14設定の自動移行を含みます。Clef / Clef 2 / Clef-flashの選択を維持し、新規初期値はClef-flashです。

ストア文面の差し替えは `changes-0.2.9.md` を参照。実装・ストア文面ともClaude静的監査で指摘0件。実API通信・実Chrome操作は未検証です。
