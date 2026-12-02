# Headline cache and shared decisions

Headline decisions are keyed by provider/model, exact extracted headline text, ordered conditions and the exclusion/highlight boundary. Article URLs are excluded from this key. Matching headlines reuse either a saved decision or the same in-flight request. Different providers, models or conditions remain isolated.

Body decisions remain keyed by article URL as well as the headline decision. Two URLs with the same headline can receive different body decisions. Duplicate placements of the same URL also share body retrieval and classification. Legacy cache entries migrate to the shared-headline/URL-specific-body layout. The 7-day TTL, 2,000-entry limit and approximate 2 MB size cap remain in effect.

Reports give shared placements a common headline-decision number, put the headline communication log on one representative row, and reference that row from other placements without repeating the send/receive log. Body sources and logs remain URL-specific. TSV and Console output carry the same attribution; the settings page reports actual request attempts separately from the number of article cards.

## Validation — 2026-12-03

All 207 tests across 15 files and the unpacked build pass. DOM/mocked regression tests cover same/different URLs sharing one headline request, zero requests for saved decisions, URL-specific body results, same-URL body sharing, legacy migration, sharing with a one-request budget, counting shared failures once, isolating body failures and showing communication logs only once per decision. No live API calls or live Chrome checks were performed in this run.
