#!/usr/bin/env bash
set -euo pipefail

# ── Ampersend setup (one-time) ──────────────────────────────────
# npx -p @ampersend_ai/ampersend-sdk@0.0.27 ampersend setup start --name "rye-shopper"
# # approve the URL in your browser
# npx -p @ampersend_ai/ampersend-sdk@0.0.27 ampersend setup finish
# # wait for "ready"

# ── Configuration ───────────────────────────────────────────────
PRODUCT_URL="${PRODUCT_URL:-https://thirdshift.myshopify.com/cart/c/hWNCqWj0M72p9q80sO5siJ9e?key=c4d52d539ddf9790bffdb634c39c8901}"
BUYER_EMAIL="${BUYER_EMAIL:-buyer@example.com}"
RYE_ENDPOINT="https://x402.rye.com/v1/checkout-intents"

# ── Checkout ────────────────────────────────────────────────────
echo "Creating checkout intent..."
echo "Product: $PRODUCT_URL"
echo "Buyer:   $BUYER_EMAIL"
echo ""

npx -p @ampersend_ai/ampersend-sdk@0.0.27 ampersend fetch --pay \
  -X POST \
  -H "Content-Type: application/json" \
  -d "{\"productUrl\":\"$PRODUCT_URL\",\"quantity\":1,\"buyer\":{\"email\":\"$BUYER_EMAIL\"},\"paymentMethod\":{\"type\":\"x402\",\"network\":\"base\"}}" \
  "$RYE_ENDPOINT"
