export const RYE_X402_BASE_URL = "https://x402.rye.com/v1";

export const DEFAULTS = {
  paymentMethod: {
    type: "x402",
    network: "base",
  },
  quantity: 1,
};

export function buildCheckoutPayload({ productUrl, buyerEmail, quantity, paymentMethod } = {}) {
  if (!productUrl) throw new Error("productUrl is required");
  if (!buyerEmail) throw new Error("buyerEmail is required");

  return {
    productUrl,
    quantity: quantity ?? DEFAULTS.quantity,
    buyer: { email: buyerEmail },
    paymentMethod: paymentMethod ?? DEFAULTS.paymentMethod,
  };
}
