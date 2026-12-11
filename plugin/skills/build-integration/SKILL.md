---
name: build-integration
description: Help a developer write code against the Shout About Us API (reviews feed, reply posting, review requests, webhooks). Use when the user is building or debugging an integration in their codebase.
---

# Build with the Shout About Us API

1. Look things up before writing code: `search_docs`, then `get_doc_page`. With a sandbox key, read https://sandbox.shoutaboutus.com/AGENTS.md first, and start from the reference kit at https://sandbox.shoutaboutus.com/kit (port it into the app's own language; don't add a separate service).
2. Base URLs: sandbox `https://sandbox.shoutaboutus.com/api/v3`, development `https://development-api.shoutaboutus.com/api/v3`, production `https://production-api.shoutaboutus.com/api/v3`. Same paths and responses on all three. Build against the sandbox first.
3. Every request sends `Authorization: Bearer <key>` and `Accept: application/json`.
4. Read the key from an environment variable or secret store. Never hard-code, log or commit it.
5. Common endpoints:
   - Reviews: `POST /partner/report/review-response/feed`, paged with `page` and `limit` (10 to 100); use `updated_since` for incremental syncs.
   - One review: `GET /response/get/review?review_id=`.
   - AI draft: `POST /account/generate-ai-response`. Post a reply: `POST /response/save`.
   - Review request: `POST /campaign/review-request`.
   - Webhooks: create one immediate and one batch subscription; new and changed reviews arrive as `cache_invalidation` on the batch one.
6. Before posting, check the review's `reply_rules` (`can_reply`, `max_length`, `blocks_links`) and `response_capabilities.manual`. Lock the Approve button while a reply is pending: a second save is sent to the review site again. To retry a failed reply, change the text (the same text is refused).
7. Webhook receivers verify the signature on the raw body with the subscription's secret, reply 2xx within 10 seconds, skip duplicates by delivery id, and do the work afterwards.
8. Handle errors: 401 key, 403 outside your account, 422 validation or reply rules (`errors.reply_rule.code`), 402 plan allowance used up, 429 rate limit (back off).
9. Use the read tools to check real data while you code, e.g. `list_locations` for ids and `list_webhook_deliveries` to see whether events arrived.
