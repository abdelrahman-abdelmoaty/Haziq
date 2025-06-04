"use server";

import { stripe } from "@/lib/stripe";
import { auth } from "@/app/(app)/(auth)/auth";
import { prisma } from "@/lib/db";
import { ExtendedSession } from "@/lib/types";

export async function getPrices() {
  try {
    const prices = await stripe.prices.list({
      active: true,
      expand: ["data.product"],
      product: "prod_SOqYQt4Be56ewD",
    });

    const weeklyPrice = prices.data.find(
      price => price.recurring?.interval === "week"
    );

    if (!weeklyPrice) {
      return { data: null, error: "No weekly price found" };
    }

    const monthlyPrice = prices.data.find(
      price => price.recurring?.interval === "month"
    );

    if (!monthlyPrice) {
      return { data: null, error: "No monthly price found" };
    }

    return {
      data: {
        weeklyPriceId: weeklyPrice?.id,
        weeklyPrice: weeklyPrice?.unit_amount,
        monthlyPriceId: monthlyPrice?.id,
        monthlyPrice: monthlyPrice?.unit_amount,
      },
      error: null,
    };
  } catch (error) {
    console.error(error);
    return { data: null, error: "Failed to fetch prices" };
  }
}

export async function createStripeCheckoutSession(priceId: string) {
  try {
    const authSession = (await auth()) as ExtendedSession;

    if (
      !authSession ||
      !authSession.user ||
      !authSession.user.id ||
      !authSession.user.email
    ) {
      return { url: "/sign-in", error: null };
    }

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
      metadata: {
        userId: authSession.user.id,
      },
      // customer_email: authSession.user.email,
      customer: authSession.user.subscription?.stripeCustomerId || undefined,
    });

    return { url: session.url, error: null };
  } catch (error) {
    console.error(error);
    return { url: null, error: "Failed to create checkout session" };
  }
}

export async function createStripeCustomerPortalSession() {
  try {
    const authSession = await auth();

    if (!authSession || !authSession.user || !authSession.user.id) {
      return { url: "/sign-in", error: null };
    }

    // Get user subscription data to find the Stripe customer ID
    const user = await prisma.user.findUnique({
      where: { id: authSession.user.id },
      include: { subscription: true },
    });

    if (!user?.subscription?.stripeCustomerId) {
      return { url: null, error: "No active subscription found" };
    }

    const portalSession = await stripe.billingPortal.sessions.create({
      customer: user.subscription.stripeCustomerId,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
    });

    return { url: portalSession.url, error: null };
  } catch (error) {
    console.error(error);
    return { url: null, error: "Failed to create customer portal session" };
  }
}
