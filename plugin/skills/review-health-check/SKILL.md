---
name: review-health-check
description: Build a short review health report for one or more locations (ratings, themes, unanswered reviews, broken connections). Use when the user asks how a location is doing, wants a review summary, or a report for a client.
---

# Review health check

For each location (get ids with `list_locations` if needed):

1. `get_location` for the name and account.
2. `get_review_stats` for the star breakdown (add `from`/`to` if the user gave a period).
3. `get_insights` for themes, strengths and complaints.
4. `list_reviews` with `status: "awaiting_response"` and `location_id` for the reply backlog.
5. `list_location_review_sites` with `check_connection: true` for broken or missing review site connections.
6. With a partner token and a date range, `get_review_stats` gives headline numbers (count, average rating, reply rate).

Write the report in plain language:
- Rating and review count, and the trend if you have two periods.
- Top 3 things customers like and top 3 complaints, with one short quote each.
- Unanswered reviews: how many, the oldest, and any urgent ones (safety, legal, refunds).
- Connection problems and what to fix.
- Three suggested next steps.

Only state numbers the tools returned. Don't post or send anything.
