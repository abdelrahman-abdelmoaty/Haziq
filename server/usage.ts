import "server-only";

import { prisma } from "@/lib/db";
import { auth } from "@/app/(app)/(auth)/auth";

export interface UsageInfo {
  messageCount: number;
  messageLimit: number;
  remainingMessages: number;
  planId: string;
  percentageUsed: number;
}

export const getUserMessageUsage = async (): Promise<{
  usage: UsageInfo | null;
  error?: string;
}> => {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { usage: null, error: "Unauthorized" };
    }

    // Get user with subscription
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { subscription: true },
    });

    if (!user) {
      return { usage: null, error: "User not found" };
    }

    // Get today's usage
    const today = new Date();
    const startOfDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );

    const messageCount = await prisma.message.count({
      where: {
        userId: user.id,
        role: "user", // Only count user messages
        createdAt: {
          gte: startOfDay,
        },
      },
    });

    const subscriptionPlan = user.subscription?.planId || "free";
    const messageLimit = getMessageLimit(subscriptionPlan);
    const remainingMessages = Math.max(0, messageLimit - messageCount);
    const percentageUsed = Math.round((messageCount / messageLimit) * 100);

    return {
      usage: {
        messageCount,
        messageLimit,
        remainingMessages,
        planId: subscriptionPlan,
        percentageUsed,
      },
    };
  } catch (error) {
    console.error("Failed to get user message usage:", error);
    return { usage: null, error: "Failed to get usage information" };
  }
};

export const getMessageLimit = (planId: string): number => {
  switch (planId) {
    case "free":
      return 3;
    case "basic":
      return 100;
    case "weekly":
      return 200; // Higher daily limit for weekly subscribers
    case "premium":
    case "monthly":
      return 500; // High daily limit for monthly subscribers
    default:
      return 25; // Default to free tier
  }
};

export const canSendMessage = async (): Promise<{
  canSend: boolean;
  usage?: UsageInfo;
  error?: string;
}> => {
  const { usage, error } = await getUserMessageUsage();

  if (error || !usage) {
    return { canSend: false, error };
  }

  return {
    canSend: usage.remainingMessages > 0,
    usage,
  };
};
