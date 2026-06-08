# Rye x Ampersend — x402 Agent Checkout

Buy products through [Rye](https://rye.com) using [Ampersend](https://ampersend.ai) x402 agent payments. No API keys — your Ampersend wallet pays per request on Base (USDC).

## How it works

1. **Ampersend** manages an agent wallet with user-approved spending limits
2. **Rye** exposes an x402-compatible checkout API at `x402.rye.com`
3. `ampersend fetch --pay` handles the x402 payment handshake automatically

## Quick start

### 1. Install & set up Ampersend

```bash
npm install -g @ampersend_ai/ampersend-sdk@latest

# Create your agent identity (one-time)
ampersend setup start --name "rye-shopper"
# Approve the URL in your browser
ampersend setup finish
```

### 2. Fund your wallet

Open the Ampersend app and add USDC to your account. The agent cannot do this — only the user controls funding.

### 3. Run a checkout

```bash
npm install
npm run checkout
```

Or with environment overrides:

```bash
PRODUCT_URL="https://your-store.myshopify.com/cart/c/..." \
BUYER_EMAIL="you@example.com" \
npm run checkout
```

### CLI-only (no clone needed)

```bash
npx -p @ampersend_ai/ampersend-sdk@0.0.27 ampersend fetch --pay \
  -X POST -H "Content-Type: application/json" \
  -d '{"productUrl":"https://thirdshift.myshopify.com/cart/c/hWNCqWj0M72p9q80sO5siJ9e?key=c4d52d539ddf9790bffdb634c39c8901","quantity":1,"buyer":{"email":"buyer@example.com"},"paymentMethod":{"type":"x402","network":"base"}}' \
  https://x402.rye.com/v1/checkout-intents
```

## Sandbox testing

To test without real funds, switch to sandbox mode in your Ampersend settings before making requests.

## Project structure

```
src/
  config.js       # Rye endpoint config and payload builder
  checkout.js     # Main checkout script using ampersend CLI
examples/
  cli-checkout.sh # Shell script for CLI-only usage
  sdk-checkout.js # Standalone Node.js example
```

## Rye x402 API

- **Endpoint:** `POST https://x402.rye.com/v1/checkout-intents`
- **Payment:** x402 on Base network (USDC)
- **Required fields:** `productUrl`, `buyer.email`, `paymentMethod.type`, `paymentMethod.network`

## Links

- [Ampersend SDK](https://github.com/edgeandnode/ampersend-sdk)
- [Ampersend Getting Started](https://ampersend.ai/getting-started.md)
- [Rye](https://rye.com)
- [x402 Protocol](https://x402.org)
