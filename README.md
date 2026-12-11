# Backlane

**Let your AI assistant run your OTTO Market, Kaufland and Mirakl accounts.**

Backlane is a remote MCP server. Connect your marketplace accounts once in the
[Backlane app](https://app.getbacklane.com/app), connect Backlane in your AI client,
and ask about orders, offers, prices, inventory and ads in plain language.

This repo holds the agent side: setup guides, skills and plugin manifests.

## Quick start

**Claude web and desktop** (community connector):

Select [backlane production in the Claude directory](https://claude.ai/directory/backlane-production),
add the connector and sign in with your Backlane account. Enable it in chat and
ask which marketplaces are connected. Workspace approval may be required.
See [the Claude guide](docs/setup/claude.md) for the manual fallback.

**ChatGPT** (plugin):

Open Backlane in [ChatGPT's plugin directory](https://chatgpt.com/plugins),
install the plugin and sign in with your Backlane account. Select Backlane with
@ in a new chat. See [the ChatGPT guide](docs/setup/chatgpt.md) for the manual
fallback.

**Claude Code** (plugin with skills):

```bash
/plugin marketplace add pschlieker/getbacklane
/plugin install backlane@backlane
```

**Other MCP clients and manual setup:**

```
https://app.getbacklane.com/mcp
```

See [docs/setup](docs/setup/README.md) for ChatGPT, Cursor and VS Code.

Then ask:

> *"Is Backlane working? Which marketplaces are connected?"*

## What's in here

| Path | What |
|---|---|
| `skills/backlane/` | The Backlane skill: how the agent uses the MCP tools |
| `skills/get-started/` | Onboarding: check the connection and connect marketplace accounts |
| `skills/mirakl-product-data/` | Validate and fix product data on Mirakl marketplaces (e.g. Home24) |
| `skills/otto-ads/` | OTTO Sponsored Product Ads: campaigns, bids, keywords and reports |
| `skills/listing-health/` | Check whether products are live on OTTO, Kaufland and Mirakl, and why not |
| `skills/customer-service/` | Answer buyer tickets and messages, resolve incidents and handle returns on Kaufland, Mirakl and OTTO |
| `skills/daily-check/` | Daily triage across all channels: orders to ship or accept, returns, tickets, incidents, stock outs |
| `skills/sales-analysis/` | Bestsellers, period comparisons, cancellations and returns per product, channel gaps |
| `docs/setup/` | Setup guides per AI client |
| `packages/setup-guide/` | Shared DE/EN instructions and config generators used by the app and website |
| `.claude-plugin/`, `.mcp.json` | Claude Code plugin and marketplace |
| `.codex-plugin/`, `.agents/plugins/` | ChatGPT and Codex plugin and local marketplace |
| `.cursor-plugin/` | Cursor plugin |
| `assets/` | Plugin icons |
| `gemini-extension.json` | Gemini CLI extension |

## Supported marketplaces

- OTTO Market
- Kaufland
- Mirakl-based marketplaces
- Mirakl Ads (Sponsored Products advertising on retailers that run Mirakl Ads;
  one advertiser key covers all of them)

## Maintaining the setup guide

Edit `packages/setup-guide/content.js` and its configuration generators. Run
`npm test` and `npm run docs:generate`; `npm run docs:check` detects stale Markdown.
The app and website install this repo's main branch directly and pick up changes on
their next deploy; see [the package README](packages/setup-guide/README.md).

## License

[MIT](LICENSE). Privacy policy: <https://getbacklane.com/privacy>.
Terms of Service: <https://getbacklane.com/terms-of-service/>.
