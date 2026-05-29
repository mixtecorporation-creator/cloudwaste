import Stripe from "stripe";

let stripeInstance: Stripe | null = null;

function getStripe(): Stripe {
  if (!stripeInstance) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY is not configured");
    }
    stripeInstance = new Stripe(key, {
      apiVersion: "2026-05-27.dahlia",
      typescript: true,
    });
  }
  return stripeInstance;
}

export { getStripe };

export const STARTER_PRICE_ID = process.env.STRIPE_STARTER_PRICE_ID || "";
export const PRO_PRICE_ID = process.env.STRIPE_PRO_PRICE_ID || "";

export const PLANS = {
  starter: {
    name: "Starter",
    price: 299,
    priceId: STARTER_PRICE_ID,
    accounts: 1,
  },
  pro: {
    name: "Pro",
    price: 599,
    priceId: PRO_PRICE_ID,
    accounts: 5,
  },
  enterprise: {
    name: "Enterprise",
    price: null,
    priceId: null,
    accounts: -1,
  },
} as const;

export type PlanType = keyof typeof PLANS;
