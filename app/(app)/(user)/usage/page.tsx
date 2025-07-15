import { getUserMessageUsage } from "@/server/usage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageSquare, Crown, Zap, TrendingUp } from "lucide-react";
import Link from "next/link";
import ErrorPage from "@/components/error-page";
import { createStripeCustomerPortalSession } from "@/server/stripe";
import { auth } from "@/app/(app)/(auth)/auth";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

const getPlanIcon = (planId: string) => {
  switch (planId) {
    case "weekly":
      return <Zap className="h-5 w-5" />;
    case "monthly":
      return <Crown className="h-5 w-5" />;
    default:
      return <MessageSquare className="h-5 w-5" />;
  }
};

const getPlanName = (planId: string) => {
  switch (planId) {
    case "weekly":
      return "Weekly Plan";
    case "monthly":
      return "Monthly Plan";
    default:
      return "Free Plan";
  }
};

export default async function UsagePage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/sign-in");
  }

  const { usage, error } = await getUserMessageUsage();
  const { url } = await createStripeCustomerPortalSession();

  if (error || !usage) {
    return <ErrorPage error={error || "Failed to load usage information"} />;
  }

  const isNearLimit = usage.percentageUsed >= 80;
  const isAtLimit = usage.remainingMessages === 0;

  return (
    <div className="container mx-auto py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Usage</h1>
        <p className="text-muted-foreground">
          Monitor your message usage and subscription details
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Current Plan Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Plan</CardTitle>
            {getPlanIcon(usage.planId)}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {getPlanName(usage.planId)}
            </div>
            <Badge
              variant={usage.planId === "free" ? "secondary" : "default"}
              className="mt-2"
            >
              {usage.planId === "free" ? "Free" : "Pro"}
            </Badge>
          </CardContent>
        </Card>

        {/* Messages Used Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Messages Today
            </CardTitle>
            <MessageSquare className="h-5 w-5" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{usage.messageCount}</div>
            <p className="text-xs text-muted-foreground">
              out of {usage.messageLimit} daily limit
            </p>
          </CardContent>
        </Card>

        {/* Remaining Messages Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Remaining</CardTitle>
            <TrendingUp className="h-5 w-5" />
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold ${
                isAtLimit
                  ? "text-red-600"
                  : isNearLimit
                  ? "text-orange-600"
                  : ""
              }`}
            >
              {usage.remainingMessages}
            </div>
            <p className="text-xs text-muted-foreground">messages left today</p>
          </CardContent>
        </Card>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button asChild className="w-full" variant="outline">
              <Link href="/chat">
                <MessageSquare className="h-4 w-4 mr-2" />
                Start New Chat
              </Link>
            </Button>
            {usage.planId !== "free" && url && (
              <Button asChild className="w-full" variant="outline">
                <Link href={url || ""}>
                  <Crown className="h-4 w-4 mr-2" />
                  Manage Subscription
                </Link>
              </Button>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button asChild className="w-full" variant="outline">
              <Link href="/pricing">
                <Zap className="h-4 w-4 mr-2" />
                View Plans
              </Link>
            </Button>
            <Button asChild className="w-full" variant="outline">
              <Link href="/support">
                <MessageSquare className="h-4 w-4 mr-2" />
                Contact Support
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
