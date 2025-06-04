import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  console.log("Webhook received");
  const body = await req.text();
  const signature = req.headers.get("stripe-signature") as string;

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return NextResponse.json(
      { error: `Webhook Error: ${error.message}` },
      { status: 400 }
    );
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      // Retrieve the subscription details
      const subscription = await stripe.subscriptions.retrieve(
        session.subscription as string
      );

      // Update database
      await prisma.subscription.update({
        where: {
          userId: session.metadata?.userId,
        },
        data: {
          stripeSubscriptionId: subscription.id,
          stripeCustomerId: subscription.customer as string,
          stripePriceId: subscription.items.data[0].price.id,
          stripeCurrentPeriodEnd: new Date(
            subscription.current_period_end * 1000
          ),
          planId:
            subscription.items.data[0].price.recurring?.interval === "week"
              ? "weekly"
              : "monthly",
        },
      });
    }

    if (event.type === "customer.subscription.deleted") {
      const subscription = await stripe.subscriptions.retrieve(
        event.data.object.id
      );

      await prisma.subscription.update({
        where: {
          stripeCustomerId: subscription.customer as string,
        },
        data: {
          planId: "free",
        },
      });
    }

    return NextResponse.json({ received: true });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { error: `Webhook Error: ${error.message}` },
      { status: 400 }
    );
  }
}
