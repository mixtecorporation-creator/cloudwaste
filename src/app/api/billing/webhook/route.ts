import { NextRequest } from "next/server";
import { getStripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature") || "";

  let event: Stripe.Event;
  try {
    const stripe = getStripe();
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET || "");
  } catch {
    return Response.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    if (event.type === ("checkout.session.completed" as string)) {
      const session = event.data.object as Stripe.Checkout.Session;
      const companyId = session.metadata?.companyId;
      if (companyId) {
        await prisma.company.update({
          where: { id: companyId },
          data: {
            stripeSubscriptionId: session.subscription?.toString(),
            subscriptionStatus: "ACTIVE",
          },
        });
      }
    }

    if (event.type === ("customer.subscription.updated" as string)) {
      const subscription = event.data.object as Stripe.Subscription;
      const company = await prisma.company.findFirst({
        where: { stripeSubscriptionId: subscription.id },
      });
      if (company) {
        await prisma.company.update({
          where: { id: company.id },
          data: { subscriptionStatus: subscription.status === "active" ? "ACTIVE" : "CANCELLED" },
        });
      }
    }

    if (event.type === ("invoice.payment.succeeded" as string)) {
      const invoice = event.data.object as Stripe.Invoice;
      const customerId = invoice.customer as string;
      const company = await prisma.company.findFirst({
        where: { stripeCustomerId: customerId },
      });
      if (company) {
        await prisma.billingInvoice.create({
          data: {
            stripeInvoiceId: invoice.id,
            amount: invoice.amount_paid,
            currency: invoice.currency,
            status: "paid",
            pdfUrl: invoice.invoice_pdf || "",
            companyId: company.id,
          },
        });
      }
    }

    return Response.json({ received: true });
  } catch (error) {
    console.error("Webhook Error:", error);
    return Response.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
