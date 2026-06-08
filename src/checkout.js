import { execFileSync } from "node:child_process";
import { buildCheckoutPayload, RYE_X402_BASE_URL } from "./config.js";

const PRODUCT_URL =
  process.env.PRODUCT_URL ||
  "https://thirdshift.myshopify.com/cart/c/hWNCqWj0M72p9q80sO5siJ9e?key=c4d52d539ddf9790bffdb634c39c8901";

const BUYER_EMAIL = process.env.BUYER_EMAIL || "buyer@example.com";

const payload = buildCheckoutPayload({
  productUrl: PRODUCT_URL,
  buyerEmail: BUYER_EMAIL,
});

const endpoint = `${RYE_X402_BASE_URL}/checkout-intents`;

console.log(`Creating checkout intent via ${endpoint}`);
console.log(`Product: ${PRODUCT_URL}`);
console.log(`Buyer:   ${BUYER_EMAIL}\n`);

try {
  const result = execFileSync("ampersend", [
    "fetch",
    "--pay",
    "-X", "POST",
    "-H", "Content-Type: application/json",
    "-d", JSON.stringify(payload),
    endpoint,
  ], { encoding: "utf-8", stdio: ["inherit", "pipe", "inherit"] });

  console.log("Checkout response:");
  console.log(result);
} catch (err) {
  console.error("Checkout failed:", err.message);
  process.exit(1);
}
