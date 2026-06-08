# Rye x Ampersend — x402 Agent Checkout

Buy products through [Rye](https://rye.com) using [Ampersend](https://ampersend.ai) x402 payments (USDC on Base).

## Setup

```bash
# Install
npm install -g @ampersend_ai/ampersend-sdk@latest

# Create agent identity (one-time)
ampersend setup start --name "rye-shopper"
# Approve the URL in your browser
ampersend setup finish
```

Fund your wallet in the [Ampersend app](https://ampersend.ai) before making requests.

## Checkout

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

### Without global install

```bash
npx -p @ampersend_ai/ampersend-sdk@0.0.27 ampersend fetch --pay \
  -X POST -H "Content-Type: application/json" \
  -d '{"productUrl":"https://thirdshift.myshopify.com/cart/c/hWNCqWj0M72p9q80sO5siJ9e?key=c4d52d539ddf9790bffdb634c39c8901","quantity":1,"buyer":{"email":"buyer@example.com"},"paymentMethod":{"type":"x402","network":"base"}}' \
  https://x402.rye.com/v1/checkout-intents
```

## Sandbox

Switch to sandbox mode in your Ampersend settings to test without real funds.

## Links

- [Ampersend SDK](https://github.com/edgeandnode/ampersend-sdk)
- [Ampersend Getting Started](https://ampersend.ai/getting-started.md)
- [Rye](https://rye.com)
- [x402 Protocol](https://x402.org)
