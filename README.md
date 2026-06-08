# Rye x Ampersend — x402 Agent Checkout

Buy products through [Rye](https://rye.com) using [Ampersend](https://ampersend.ai) x402 agent payments. No API keys needed — your Ampersend wallet pays per request with USDC on Base.

---

## What is this?

**Rye** is an e-commerce checkout API that lets you programmatically purchase products from Shopify stores (and more). **Ampersend** gives AI agents a wallet with user-approved spending limits, so agents can make payments autonomously without repeated human approval.

Together, they enable **agent-driven shopping**: an AI agent discovers a product, builds a checkout intent, and pays for it via the [x402 protocol](https://x402.org) — all in a single HTTP request.

### How x402 works

1. Agent sends a `POST` to Rye's checkout endpoint
2. Rye responds with an HTTP `402 Payment Required` challenge
3. Ampersend intercepts the challenge, signs a USDC payment on Base, and retries the request
4. Rye verifies the payment and processes the checkout
5. Agent receives the completed checkout response

The `ampersend fetch --pay` command handles steps 2–4 automatically.

---

## Prerequisites

- **Node.js** v18+
- **npm** (comes with Node.js)
- A funded **Ampersend** account (USDC on Base)

---

## Setup

### Option A: Agent approach (Claude Code / Cursor / Codex)

#### 1. Install the Ampersend skill

```bash
npx skills add edgeandnode/ampersend-sdk#skills/latest
```

This auto-detects your agent runtime and installs skill files (e.g. `.claude/skills/ampersend/`). Add `-g` for a global install.

#### 2. Install the CLI

```bash
npm install -g @ampersend_ai/ampersend-sdk@latest

# Verify
ampersend --version
```

#### 3. Create your agent identity

```bash
ampersend setup start --name "rye-shopper"
# A URL will be printed — open it in your browser and approve
ampersend setup finish
# Wait for "ready"
```

### Option B: Pure CLI (no install needed)

You can run everything via `npx` without a global install:

```bash
# Setup
npx -p @ampersend_ai/ampersend-sdk@0.0.27 ampersend setup start --name "rye-shopper"
# Approve the URL in your browser
npx -p @ampersend_ai/ampersend-sdk@0.0.27 ampersend setup finish
# Wait for "ready"
```

---

## Funding your wallet

The agent **cannot** fund itself — only the user controls funding. Open the [Ampersend app](https://ampersend.ai) and deposit USDC to your account.

Security controls enforced on every payment:
- Per-transaction spending limit
- Daily spending limit
- Monthly spending limit
- Real-time dual-approval (both agent and Ampersend service must agree)

---

## Making a checkout

### Full CLI command

```bash
ampersend fetch --pay -X POST -H "Content-Type: application/json" \
  -d '{
    "productUrl": "https://thirdshift.myshopify.com/cart/c/hWNCqWj0M72p9q80sO5siJ9e?key=c4d52d539ddf9790bffdb634c39c8901",
    "quantity": 1,
    "buyer": {
      "email": "buyer@example.com"
    },
    "paymentMethod": {
      "type": "x402",
      "network": "base"
    }
  }' \
  https://x402.rye.com/v1/checkout-intents
```

### Via npx (no global install)

```bash
npx -p @ampersend_ai/ampersend-sdk@0.0.27 ampersend fetch --pay \
  -X POST -H "Content-Type: application/json" \
  -d '{"productUrl":"https://thirdshift.myshopify.com/cart/c/hWNCqWj0M72p9q80sO5siJ9e?key=c4d52d539ddf9790bffdb634c39c8901","quantity":1,"buyer":{"email":"buyer@example.com"},"paymentMethod":{"type":"x402","network":"base"}}' \
  https://x402.rye.com/v1/checkout-intents
```

### From Node.js

```js
import { execFileSync } from "node:child_process";

const payload = {
  productUrl: "https://thirdshift.myshopify.com/cart/c/hWNCqWj0M72p9q80sO5siJ9e?key=c4d52d539ddf9790bffdb634c39c8901",
  quantity: 1,
  buyer: { email: "buyer@example.com" },
  paymentMethod: { type: "x402", network: "base" },
};

const result = execFileSync("ampersend", [
  "fetch", "--pay",
  "-X", "POST",
  "-H", "Content-Type: application/json",
  "-d", JSON.stringify(payload),
  "https://x402.rye.com/v1/checkout-intents",
], { encoding: "utf-8" });

console.log(JSON.parse(result));
```

---

## Rye x402 API reference

### `POST https://x402.rye.com/v1/checkout-intents`

Creates a checkout intent for a product. Payment is handled via the x402 protocol (USDC on Base).

#### Request body

| Field | Type | Required | Description |
|---|---|---|---|
| `productUrl` | string | Yes | Full URL to the product or cart (e.g. Shopify cart permalink) |
| `quantity` | number | Yes | Number of items to purchase |
| `buyer.email` | string | Yes | Email address for the buyer / order confirmation |
| `paymentMethod.type` | string | Yes | Must be `"x402"` |
| `paymentMethod.network` | string | Yes | Blockchain network — use `"base"` |

#### Example request body

```json
{
  "productUrl": "https://thirdshift.myshopify.com/cart/c/hWNCqWj0M72p9q80sO5siJ9e?key=c4d52d539ddf9790bffdb634c39c8901",
  "quantity": 1,
  "buyer": {
    "email": "buyer@example.com"
  },
  "paymentMethod": {
    "type": "x402",
    "network": "base"
  }
}
```

---

## Sandbox testing

To test without spending real funds, switch to **sandbox mode** in your Ampersend app settings before making requests. Sandbox uses test USDC and won't trigger real charges or real product orders.

---

## Architecture

```
┌──────────────┐     POST /checkout-intents     ┌────────────────┐
│              │ ──────────────────────────────► │                │
│    Agent     │                                 │   Rye x402     │
│  (your code) │ ◄── 402 Payment Required ────── │   API          │
│              │                                 │                │
└──────┬───────┘                                 └────────┬───────┘
       │                                                  │
       │  ampersend fetch --pay                           │
       │  handles the 402 automatically                   │
       ▼                                                  │
┌──────────────┐                                          │
│  Ampersend   │     Signs USDC payment on Base           │
│  Wallet      │ ─────────────────────────────────────────┘
│  (x402)      │     Retries request with payment proof
└──────────────┘
```

---

## Security

- **User funds stay in user-owned accounts** — agents never hold private keys
- **Dual approval** — every payment requires both the agent's request and Ampersend service verification
- **Spending limits** — per-transaction, daily, and monthly caps set by the user
- **No credential drainage** — real-time payment approval prevents runaway spending

---

## Links

| Resource | URL |
|---|---|
| Ampersend SDK | https://github.com/edgeandnode/ampersend-sdk |
| Ampersend Getting Started | https://ampersend.ai/getting-started.md |
| Rye | https://rye.com |
| x402 Protocol | https://x402.org |

---

## License

MIT
