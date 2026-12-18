# Set up Gemini Decisions

This integration uses the Gemini Developer API with a Google AI Studio API key, the `gemini-decision-2` model, and the `v1beta` Decisions API. It does not use Gemini's text generation API or the Google Cloud project/OAuth integration.

1. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey). Newly issued keys can be entered directly.
2. Enable AI classification in the extension and select **Gemini Decisions** as the AI provider.
3. Enter your **Gemini API key**. Existing keys for other providers are kept separately. Settings save automatically.
4. Select **Allow connections to this provider** and accept Chrome's permission prompt. Google access is an optional host permission, requested only through this action.
5. Add your conditions and check decisions on the target page. Existing conditions and thresholds are retained, but decision probabilities can differ between models.

## Data, storage, and fees

Article headlines and classification conditions are sent to Google's `generativelanguage.googleapis.com`. If body refinement is enabled, up to 2,000 characters from the article introduction are also sent. Article URLs are not sent to the AI.

The key is stored locally and excluded from Chrome sync, settings JSON, and settings history. It is sent in Google's authentication header, never in the URL or decision-cache identity. Decision caches are separated by provider and model. If Google's safety filter rejects an item, only that item is skipped.

With Gemini's free tier, submitted content may be used to improve Google services. Do not send confidential or personal information to the free tier. Check the applicable pricing tier and data terms before use. Google's fees, limits, and retention terms apply. The extension has no developer-operated data collection server.

- [Decisions API](https://aistudio.google.com/docs/decisions-api)
- [Gemini Decision 2](https://aistudio.google.com/docs/models/gemini-decision-2)
- [API keys](https://aistudio.google.com/docs/api-key)
- [Pricing](https://aistudio.google.com/docs/pricing#gemini-decision-2)
- [Free and paid service terms](https://aistudio.google.com/docs/terms)

Specifications checked December 18, 2026. Live API requests have not been tested.
