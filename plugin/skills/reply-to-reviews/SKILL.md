---
name: reply-to-reviews
description: Find reviews without a reply, draft replies (with Shout About Us AI or by hand) and post them after the user approves each one. Use when the user wants to answer, respond to or clear a backlog of reviews.
---

# Reply to reviews

1. Find the backlog: `list_reviews` with `status: "awaiting_response"` (add `location_id`, `rating` or dates if the user narrowed it). Lowest ratings and oldest first unless told otherwise.
2. For each review, read it with `get_review` before writing anything.
3. Draft the reply:
   - With `draft_ai_reply` (uses AI allowance), passing tone and any owner instructions, or
   - by writing it yourself in the business's voice.
   Good replies thank the reviewer, address the specific point, never argue, never share private details, and offer an offline follow-up for complaints. No placeholders like [NAME].
4. Show the user the review and the draft. Edit until they're happy.
5. Call `post_reply` WITHOUT `confirmation_code`. Outside the sandbox it changes nothing and returns a preview, or tells you what the site would reject (length, links, can't reply yet). In the sandbox the reply posts right away.
6. Show the preview. Only after the user says yes, call `post_reply` again with the same `review_id` and `response` and the `confirmation_code`. Never confirm on your own, and confirm one review at a time.
7. Report what was posted. The review site may still moderate or reject a reply, and each site has its own reply window.

If a reply is rejected, show the error to the user. Don't retry with changed text unless they ask.
