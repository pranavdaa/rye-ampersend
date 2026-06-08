/**
 * Standalone example: Rye checkout via Ampersend x402 payment.
 *
 * Usage:
 *   BUYER_EMAIL=you@example.com node examples/sdk-checkout.js
 */
import { execFileSync } from "node:child_process";

const endpoint = "https://x402.rye.com/v1/checkout-intents";

const payload = {
  productUrl:
    process.env.PRODUCT_URL ||
    "https://thirdshift.myshopify.com/cart/c/hWNCqWj0M72p9q80sO5siJ9e?key=c4d52d539ddf9790bffdb634c39c8901",
  quantity: 1,
  buyer: {
    email: process.env.BUYER_EMAIL || "buyer@example.com",
  },
  paymentMethod: {
    type: "x402",
    network: "base",
  },
};

console.log("Sending checkout intent to Rye via Ampersend x402...\n");

const result = execFileSync("ampersend", [
  "fetch", "--pay",
  "-X", "POST",
  "-H", "Content-Type: application/json",
  "-d", JSON.stringify(payload),
  endpoint,
], { encoding: "utf-8", stdio: ["inherit", "pipe", "inherit"] });

console.log(result);
