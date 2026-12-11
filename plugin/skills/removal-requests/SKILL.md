---
name: removal-requests
description: Check whether a review qualifies for removal and submit a removal request with the site's accepted reason, after the user approves. Use when the user wants a fake, abusive or wrong-business review taken down.
---

# Review removal requests

Be honest with the user: review sites remove reviews that break their rules (fake, spam, conflicts of interest, wrong business, abusive). A genuine negative review is not grounds for removal, and the site always decides.

1. `get_review` to read the review and see whether it can be flagged (`is_flaggable`, flag status).
2. `list_removal_reasons` for that review site. Pick the reason that truly fits; if none does, tell the user it likely won't qualify.
3. Write a short, factual explanation (at most 500 characters): what rule it breaks and the evidence. No insults or speculation.
4. Call `request_review_removal` (review_id, review_site, reason_identifier, reason, flag_reason_detail = your explanation) WITHOUT `confirmation_code` for a preview. Show it to the user.
5. Only after the user approves, call again with the same arguments and the `confirmation_code`.
6. Track it later with `get_removal_status` or `list_removal_requests`.

Reviews older than the site's flagging window can't be flagged.
