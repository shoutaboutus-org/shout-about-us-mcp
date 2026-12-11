# Shout About Us for Claude Code

Work with your reviews from Claude Code through the Shout About Us review management API: read reviews and AI insights for your locations, find reviews nobody has answered, draft replies with AI, post replies, send review requests and request removal of reviews that break a site's rules. It also helps developers build and debug integrations with the API.

Nothing is published or sent without you. With a pilot or production key, every reply, deleted reply, review request, removal request, new account and permission email shows a preview first and needs your approval before it goes through. With a free sandbox key you work on sample data and nothing reaches a real person.

## Setup

1. Install:

   ```bash
   claude plugin marketplace add shoutaboutus-org/shout-about-us-mcp
   claude plugin install shoutaboutus@shoutaboutus
   ```

2. In Claude Code, run `/mcp`, pick **shoutaboutus** and sign in. Paste your API key (a sandbox key, or a pilot key for the development server), or get a free sandbox key on the sign-in page. Choose full or read-only access.

3. Ask: "Check my Shout About Us connection."

## What's included

- **Hosted MCP server** (`https://mcp.shoutaboutus.com/mcp`, no install): about 40 tools to onboard businesses (plans, accounts, locations, review links, owner permission), read reviews, stats and insights, draft and post replies, send review requests, request removals, manage webhooks and search the docs.
- **Skills**: `getting-started`, `reply-to-reviews`, `review-health-check`, `build-integration`, `removal-requests`.
- **Confirmation hook**: a second check in Claude Code before an approved action goes through.

## Try

- "Which reviews at our downtown location have no reply yet? Group them by theme."
- "Give me a review health check for our busiest location."
- "Draft replies to this week's 1 and 2 star reviews and show them to me."
- "Why didn't our webhook fire yesterday?"

Docs: https://docs.shoutaboutus.com/docs/mcp
