# Shout About Us MCP server

The official MCP server for [Shout About Us](https://www.shoutaboutus.com), the review management API for marketplaces and platforms. It gives Claude, ChatGPT, Cursor, VS Code, Codex and any other MCP client named tools for the API: onboard businesses, pull reviews from Google, Facebook, DoorDash, Booking.com and 80+ other sites, draft replies with AI, post them after a person approves, send review requests and request removal of reviews that break a site's rules.

**Server URL:** `https://mcp.shoutaboutus.com/mcp` (hosted, Streamable HTTP, nothing to install)

Setup for every app: https://mcp.shoutaboutus.com/connect

## Get a key

- **Sandbox key (free):** sample data for restaurants, hotels and rentals, real estate, home services, auto or healthcare. Nothing reaches a real review site or person. Get one on the sign-in page, or at https://www.shoutaboutus.com/start-free-trial.
- **Pilot key:** your own locations on our development server, set up with our team on a short call.
- **Production key:** from the API Keys page of your dashboard.

## Connect

**Claude:** Settings > Connectors > Add custom connector. Name it Shout About Us, paste the server URL, click Connect and sign in.

**ChatGPT:** Settings > Apps & Connectors > Advanced settings, turn on Developer mode, choose Create, paste the server URL and set Authentication to OAuth.

**Claude Code:**

```bash
claude mcp add --transport http shout-about-us https://mcp.shoutaboutus.com/mcp
```

Then run `/mcp`, pick shout-about-us and sign in. Or install the plugin below.

**Codex:**

```bash
codex mcp add shout-about-us --url https://mcp.shoutaboutus.com/mcp
codex mcp login shout-about-us
```

**Any other client:** use the server URL and sign in when asked (OAuth), or send your key as a header: `Authorization: Bearer <your Shout About Us API key>`. Pilot keys: add `X-SAU-Environment: development`. Read-only access: add `X-SAU-Read-Only: 1`, or pick read-only on the sign-in page.

## What your agent can do

- **Onboard a business:** plan, account, location, review links, owner permission
- **Reviews:** list and read reviews, stats and AI insights, competitor reports
- **Replies:** AI drafts that follow each site's reply rules, then post after approval
- **Review requests** by email or SMS
- **Removal requests** for reviews that break a site's rules
- **Webhooks** and review widgets
- **Docs search** without leaving the chat

## Safety

- With a pilot or production key, every reply, deleted reply, review request, removal request, new account and permission email returns a preview and a one-time confirmation code first. Nothing happens until a person approves that exact action.
- Replies are checked against the review site's rules (length, links, reply window) before they are sent.
- API keys and secrets are removed from every response before your agent sees them. Never paste a key into a chat; sign in or set it as a header.

## Claude Code plugin

The plugin in this repo adds the server plus five skills (getting started, reply to reviews, review health check, build an integration, removal requests) and a confirmation hook.

```bash
claude plugin marketplace add shoutaboutus-org/shout-about-us-mcp
claude plugin install shoutaboutus@shoutaboutus
```

## Links

- API docs: https://docs.shoutaboutus.com
- MCP docs: https://docs.shoutaboutus.com/docs/mcp
- Agent guide for the sandbox: https://sandbox.shoutaboutus.com/AGENTS.md
- Support: https://www.shoutaboutus.com/book-a-demo

## License

MIT
