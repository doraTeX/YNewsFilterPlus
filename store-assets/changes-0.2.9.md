# YNewsFilterPlus 0.2.9：ストア文面の変更箇所

前回用意したv0.2.8の文面からの変更。ZIPは `ynews-filter-plus-0.2.9.zip`。欄ごとの見出し・説明は貼り付けず、本文だけを使用します。

## ストア説明文

### store-assets/description-ja.txt

```diff
--- 前回 v0.2.8

+++ 今回 0.2.9

@@ -6,3 +6,3 @@

 ・AIによるハイライト／除外判定（オプション機能）
-「興味のあるキーワード」に関連する記事をハイライトし、「興味のないキーワード」に関連する記事を除外します。見出しだけでは判断が曖昧な記事は、本文冒頭も取得して追加判定できます。利用するAIは、Jev・OpenAI Decisions・Cloudflare Clef・SubQ Snapから選べます。
+「興味のあるキーワード」に関連する記事をハイライトし、「興味のないキーワード」に関連する記事を除外します。見出しだけでは判断が曖昧な記事は、本文冒頭も取得して追加判定できます。利用するAIは、Jev・OpenAI Decisions・Cloudflare Clef・SubQ Snap・Gemini Decisionsから選べます。
 
@@ -25,2 +25,3 @@

 ・SubQ Snap：SubQのAPIキーを入力します。
+・Gemini Decisions：Google AI StudioのGemini APIキーを入力します。
 
@@ -34,3 +35,5 @@

 手動で開く判定詳細には、元ページURLと作成日時が端末内に一時保存されます。
-本拡張は開発者のサーバーを持たず、利用者のデータを開発者や広告・解析事業者へ送信しません。通信先はYahoo! JAPANのニュース関連ページと、利用者が選択したAIサービス（TypeSafe AI・OpenAI・Cloudflare・Subquadratic）のAPIです。
+本拡張は開発者のサーバーを持たず、利用者のデータを開発者や広告・解析事業者へ送信しません。通信先はYahoo! JAPANのニュース関連ページと、利用者が選択したAIサービス（TypeSafe AI・OpenAI・Cloudflare・Subquadratic・Google）のAPIです。
+
+Geminiの無料枠では、送信内容がGoogleのサービス改善に利用される場合があります。
 
```

## プライバシー欄

変更する欄は「単一用途の説明」と「ホスト権限が必要な理由」の2か所です。Google無料枠での取り扱いは公開ポリシーとストア説明文にも追記済みです。

### 単一用途の説明（en、204文字）

```text
Hide or highlight Yahoo! News article cards using user-entered keywords or semantic conditions evaluated by the AI filtering option: Jev, OpenAI Decisions, Cloudflare Clef, SubQ Snap, or Gemini Decisions.
```

### ホスト権限が必要な理由（en、673文字）

```text
Yahoo! JAPAN domains (news / www / sports / baseball / soccer / keiba under yahoo.co.jp): Extract headlines to hide or highlight matching article cards, and fetch article pages for introductory text when body refinement is enabled.
api.typesafe.ai / api.openai.com / api.cloudflare.com / api.subq.ai / generativelanguage.googleapis.com (optional hosts): Send headlines and conditions to Jev, OpenAI Decisions, Cloudflare Clef, SubQ Snap, or Gemini Decisions only after the user selects that provider and grants Chrome connection permission using the settings button. Body refinement also sends introductory article text. These permissions are not requested at installation.
```

### 単一用途の説明（ja、130文字）

```text
Yahoo!ニュースの記事一覧を、利用者が指定したキーワード、またはオプション機能のAI判定（Jev、OpenAI Decisions、Cloudflare Clef、SubQ Snap、Gemini Decisions）により、非表示・ハイライトにすること。
```

### ホスト権限が必要な理由（ja、451文字）

```text
Yahoo! JAPAN の各ドメイン（news / www / sports / baseball / soccer / keiba）：記事一覧から見出しを抽出し、条件に合う記事カードを非表示・ハイライトするため、および本文追加判定を有効にした場合に記事ページを取得して本文冒頭を読むために必要です。
api.typesafe.ai／api.openai.com／api.cloudflare.com／api.subq.ai／generativelanguage.googleapis.com（オプションのホスト権限）：利用者が接続先として Jev、OpenAI Decisions、Cloudflare Clef、SubQ Snap または Gemini Decisions を選び、設定画面の「この接続先への通信を許可」で Chrome の確認画面から許可した場合に限り、記事の見出し（追加判定時は本文冒頭も）と判定条件を送って判定結果を受け取るために使用します。インストール時には要求しません。
```

## 変更不要の欄

- storage・alarmsの理由、clipboardWriteの理由。
- データ使用のチェックボックスと3つの宣誓。
- プライバシーポリシーのURL。URLはそのままで、mainへのpush後はGoogleを追加した更新済み本文を表示します。

拡張の短い説明はZIP内のmanifest/言語リソースに反映済みです。ストアの長い説明文は上の差分に従って変更してください。
