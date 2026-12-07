---
name: get-started
description: >-
  Use right after Backlane is installed, or when the user asks how to set up
  Backlane, connect a marketplace account, or check that Backlane works.
  Verifies the MCP connection and helps the user try the OTTO demo shop with
  sample data or connect OTTO Market, Kaufland, Mirakl or Mirakl Ads accounts.
---

# Get started with Backlane

Goal: the user leaves with a working connection and a successful first read
from the OTTO demo shop or their own marketplace account.

## 1. Check the connection

Call `list_integrations` with `{}`.

- If the tool is missing or the call fails with an authentication error, ask
  the user to sign in to Backlane from the plugin's connection prompt, then
  try again. Do not ask for passwords or API keys in the chat.
- If the call succeeds, continue.

## 2. Show what is connected

Summarize the result in a short list: each marketplace and whether it is
connected. Distinguish demo connections (`demo: true`) from real seller accounts.
An active demo connection is usable even when OTTO's overall state is
`not_connected`; that state only means no real seller account is connected.

## 3. Offer the demo or connect an account

Ask whether the user wants to try the OTTO demo shop with fictional sample data
or connect their own marketplace. The demo needs a Backlane account and the
connected AI client, but no OTTO credentials.

For the demo, use the active connection marked `demo: true` returned by
`list_integrations`; never assume a fixed connection ID. If it is missing or
inactive, direct the user to the Backlane setup wizard's marketplace selection:
“Try it with demo data first” / “Erstmal mit Demo-Daten ausprobieren”. An admin
can also reactivate an existing disabled demo connection. Check again afterwards.
Do not fall back to a real connection or require a real seller account for a demo
task. Connecting a production marketplace disables the demo automatically.

If the user chooses their own data, for each marketplace not connected yet give the
setup link from the `list_integrations` result. Marketplace credentials are
entered in the Backlane app only.

If the user advertises on a Mirakl marketplace, also offer Mirakl Ads. It is a
separate integration from the marketplace connections: one advertiser API key
covers every retailer the account advertises on.

When the user says they are done, call `list_integrations` again and confirm.

## 4. Suggest a first task

For the demo, offer: "Which items in the OTTO demo shop have fewer than 10 units
in stock? Show SKU and stock in ascending order. Use only the active demo
connection, label all results as fictional sample data and do not change any data."
Use `search` to discover the inventory read operation for the returned demo
connection, then `execute` for the read. Label the answer as fictional sample data.

Offer two or three things to try, based on what is connected, for example:

- "Show my open orders from the last 7 days."
- "Which of my offers are out of stock?"
- "What changed in my prices this week?"
