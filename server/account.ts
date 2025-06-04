import "server-only";

import { auth, signIn } from "@/app/(app)/(auth)/auth";
import { prisma } from "@/lib/db";

export const linkUserAccount = async (provider: "google" | "github") => {
  try {
    const session = await auth();

    if (!session?.user) {
      return { error: "Unauthorized" };
    }

    // Check if account is already linked
    const existingAccount = await prisma.account.findFirst({
      where: {
        userId: session.user.id,
        provider: provider,
      },
    });

    if (existingAccount) {
      return { error: `${provider} account is already linked` };
    }

    // For account linking, we need to trigger the OAuth flow
    // NextAuth will handle the linking in the signIn callback
    try {
      await signIn(provider, {
        redirect: false,
      });
      return { success: "Account linking initiated" };
    } catch (error) {
      console.error("Failed to initiate account linking:", error);
      return { error: "Failed to initiate account linking" };
    }
  } catch (error) {
    console.error(`Failed to link ${provider} account:`, error);
    return { error: `Failed to link ${provider} account` };
  }
};

export const unlinkUserAccount = async (provider: "google" | "github") => {
  try {
    const session = await auth();

    if (!session?.user) {
      return { error: "Unauthorized" };
    }

    // Find the account to unlink
    const account = await prisma.account.findFirst({
      where: {
        userId: session.user.id,
        provider: provider,
      },
    });

    if (!account) {
      return { error: `No ${provider} account found to unlink` };
    }

    // Check if this is the user's only authentication method
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { accounts: true },
    });

    if (!user) {
      return { error: "User not found" };
    }

    const hasPassword = !!user.password;
    const accountCount = user.accounts.length;

    if (!hasPassword && accountCount <= 1) {
      return {
        error:
          "Cannot unlink your only authentication method. Please add a password or link another account first.",
      };
    }

    // Remove the account
    await prisma.account.delete({
      where: { id: account.id },
    });

    return { success: `${provider} account unlinked successfully` };
  } catch (error) {
    console.error(`Failed to unlink ${provider} account:`, error);
    return { error: `Failed to unlink ${provider} account` };
  }
};
