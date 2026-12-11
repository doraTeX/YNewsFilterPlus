# SubQ Snap setup

1. Sign in to [the SubQ console](https://console.subq.ai/) and create an API key.
2. Enable AI classification in the extension settings, then select **SubQ Snap** as the provider.
3. Enter your SubQ API key. Keys are saved per provider on this device; Jev, OpenAI and Cloudflare keys are not reused.
4. Click **Allow connections to this provider** and grant access to `https://api.subq.ai/*` in Chrome. Permission is requested only through this action.
5. Enter the content conditions you want evaluated. The adapter uses the versioned model `subq-snap-1.3` and `POST https://api.subq.ai/v1/systemone`. Review decisions before relying on an existing threshold: scores can differ between providers.

The extension sends text and classification conditions, using `Authorization: Bearer <your key>`. It does not send images or call SubQ Savant. AI charges and data handling follow your agreement with SubQ. Keys and provider settings stay out of Chrome sync and settings exports. Existing provider selections remain unchanged; no automatic fallback sends data to SubQ.

A 401/403 response requires checking the key/model access; 402 requires checking credits. Rate limits and temporary overload (including 529) use the existing retry/backoff handling. This integration's automated tests use documented response fixtures; they are not proof of real-provider accuracy.

Official references: [Decisions API](https://docs.subq.ai/endpoints/decisions-api/), [models](https://docs.subq.ai/using-the-api/models/), [authentication](https://docs.subq.ai/using-the-api/authentication), [data retention](https://docs.subq.ai/using-the-api/data-retention).

Y!News sends headlines and, when body rechecking is enabled, the beginning of article text. It uses decision values for both hiding and highlighting.

## Validation — 2026-12-03

All 198 tests across 15 files, TypeScript and the unpacked extension build pass. DOM/mocked checks cover Decisions payloads, credential separation, permission gates, switching/saving providers, hiding/highlighting, report attribution and errors. The SubQ host permission is optional. No real API requests, billing or live Chrome validation were performed; published ZIPs and the release version are unchanged. Reload the unpacked extension and Yahoo News page for the updated dist.

## Snap 1.3 update (2026-12-12)

Saved `subq-snap-1.2` profiles migrate to 1.3 automatically on startup. API keys and conditions are preserved. Old-model caches are not reused for 1.3 decisions. Check the results against your existing thresholds after updating.

All 226 automated tests, TypeScript checks, and the extension build pass. Mock tests cover persisted-profile migration, idempotent restarts, and separation from old-model caches. Real API requests, billing, and live Chrome behavior have not been tested.
