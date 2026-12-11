---
name: getting-started
description: Connect to Shout About Us, check which account and environment the key belongs to, and explain what needs approval. Use when the user first sets up the plugin or a Shout About Us tool returns an auth error.
---

# Getting started with Shout About Us

1. Call `get_connection_info`. Tell the user the company, user, role and environment (sandbox, development server or production). Never repeat or ask for the key in chat.
2. If it fails:
   - "No API key on this connection": run `/mcp`, pick shoutaboutus and sign in. A free sandbox key (sample data) comes from https://www.shoutaboutus.com/start-free-trial; production keys from the dashboard's API Keys page.
   - HTTP 401: the key is wrong, revoked, or from the other environment. Pilot keys: tick "pilot key" on the sign-in page.
3. Explain what needs approval:
   - **Sandbox key**: sample data, nothing reaches a real site or person, actions run right away.
   - **Pilot or production key**: posting or deleting replies, review requests, removal requests, creating accounts and permission emails each return a preview and a one-time confirmation code first. Nothing happens until the user approves that exact action.
4. Partner keys see every account and location under the partner; some tools (reviews feed, KPIs, webhooks) need a partner key. Account keys see one account.
5. Suggest a first step: `list_locations`, then the review-health-check skill for one location. In the sandbox, also try `sandbox_simulate_new_review`.
