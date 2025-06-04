import ErrorPage from "@/components/error-page";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createStripeCheckoutSession, getPrices } from "@/server/stripe";
import Link from "next/link";
import { auth } from "../(auth)/auth";
import { ExtendedSession } from "@/lib/types";

export async function Plans() {
  const { data, error } = await getPrices();
  const session = (await auth()) as ExtendedSession | null;

  if (error || !data) {
    return <ErrorPage error={error} />;
  }

  const { weeklyPriceId, monthlyPriceId, weeklyPrice, monthlyPrice } = data;
  const { url: weeklyCheckoutUrl } = await createStripeCheckoutSession(
    weeklyPriceId
  );
  const { url: monthlyCheckoutUrl } = await createStripeCheckoutSession(
    monthlyPriceId
  );

  const isWeeklySubscribed = session?.user?.subscription?.planId === "weekly";
  const isMonthlySubscribed = session?.user?.subscription?.planId === "monthly";

  return (
    <div className="container space-y-16 py-20">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
          Simple, transparent pricing
        </h1>
        <p className="text-muted-foreground text-lg">
          Pay for thinking, not extras.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <Card className="p-8 space-y-6 relative">
          <div>
            <h3 className="text-2xl font-bold">Free</h3>
            <p className="text-muted-foreground mt-2">Perfect for trying out</p>
          </div>
          <div>
            <span className="text-4xl font-bold">$0</span>
            <span className="text-muted-foreground">/month</span>
          </div>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center">✓ 25 text messages per day</li>
            <li className="flex items-center">
              ✓ Deep reasoning conversations
            </li>
          </ul>
          <Button asChild className="w-full mt-auto">
            <Link href="/chat">Start Thinking</Link>
          </Button>
        </Card>

        <Card className="p-8 space-y-6 relative">
          <div>
            <h3 className="text-2xl font-bold">Weekly</h3>
            <p className="text-muted-foreground mt-2">For regular thinkers</p>
          </div>
          <div>
            <span className="text-4xl font-bold">
              ${weeklyPrice ? weeklyPrice / 100 : 0}
            </span>
            <span className="text-muted-foreground">/week</span>
          </div>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center">✓ 200 text messages per day</li>
            <li className="flex items-center">
              ✓ Deep reasoning conversations
            </li>
            <li className="flex items-center">✓ Priority text-only support</li>
            <li className="flex items-center">
              ✓ Still cheaper than multimodal apps
            </li>
          </ul>
          <Button className="w-full mt-auto" asChild>
            <span>
              {isWeeklySubscribed ? (
                <span>Subscribed</span>
              ) : weeklyCheckoutUrl ? (
                <Link href={weeklyCheckoutUrl}>Subscribe Weekly</Link>
              ) : (
                <span>Service Unavailable</span>
              )}
            </span>
          </Button>
        </Card>

        <Card className="p-8 space-y-6 border-primary relative">
          <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary">
            Best Value
          </Badge>
          <div>
            <h3 className="text-2xl font-bold">Monthly</h3>
            <p className="text-muted-foreground mt-2">For dedicated thinkers</p>
          </div>
          <div>
            <span className="text-4xl font-bold">
              ${monthlyPrice ? monthlyPrice / 100 : 0}
            </span>
            <span className="text-muted-foreground">/month</span>
          </div>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center">✓ 500 text messages per day</li>
            <li className="flex items-center">
              ✓ Deep reasoning conversations
            </li>
            <li className="flex items-center">
              ✓ Maximum affordability vs other AI apps
            </li>
          </ul>
          <Button
            className="w-full mt-auto"
            asChild
            disabled={isMonthlySubscribed || !monthlyCheckoutUrl}
          >
            <span>
              {isMonthlySubscribed ? (
                <span>Subscribed</span>
              ) : monthlyCheckoutUrl ? (
                <Link href={monthlyCheckoutUrl}>Subscribe Monthly</Link>
              ) : (
                <span>Service Unavailable</span>
              )}
            </span>
          </Button>
        </Card>
      </div>
    </div>
  );
}
