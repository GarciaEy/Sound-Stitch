const Stripe = require("stripe");
const key = process.env.STRIPE_SECRET_KEY || "";

if (key.startsWith("sk_live_") || key.startsWith("rk_live_")) {
  throw new Error("Live Stripe keys are not allowed. Use your sk_test_ key.");
}

module.exports = new Stripe(key);
