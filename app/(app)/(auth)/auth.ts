import { compare } from "bcrypt-ts";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";
import { PrismaAdapter } from "@auth/prisma-adapter";

import { getUserByEmailForAuth, getUserById } from "@/server/user";
import { prisma } from "@/lib/db";
import { ExtendedSession } from "@/lib/types";

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Google,
    GitHub,
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials: Record<string, unknown>) {
        const email = credentials.email as string;
        const password = credentials.password as string;

        const { user, error } = await getUserByEmailForAuth(email);
        if (!user || error) return null;
        const passwordsMatch = await compare(password, user.password);
        if (!passwordsMatch) return null;

        // Return user without password for security
        return {
          id: user.id,
          name: user.name,
          email: user.email,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/sign-in",
  },
  trustHost: true,
  events: {
    async createUser({ user }) {
      // Create a default subscription for new users (including OAuth users)
      try {
        await prisma.subscription.create({
          data: {
            userId: user.id!,
            planId: "free",
          },
        });
      } catch (error) {
        console.error("Failed to create subscription for new user:", error);
      }
    },
    async linkAccount({ user, account }) {
      console.log(`✅ Account linked: ${account.provider} for user ${user.id}`);
    },
  },
  callbacks: {
    async signIn({ user, account }) {
      // Handle account linking for OAuth providers
      if (account && account.provider !== "credentials") {
        // Regular OAuth sign-in or sign-up - check for existing user with same email
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email! },
          include: { accounts: true },
        });

        if (existingUser) {
          // Check if this OAuth account is already linked
          const existingAccount = existingUser.accounts.find(
            acc =>
              acc.provider === account.provider &&
              acc.providerAccountId === account.providerAccountId
          );

          if (!existingAccount) {
            // Link the OAuth account to the existing user
            try {
              await prisma.account.create({
                data: {
                  userId: existingUser.id,
                  type: account.type,
                  provider: account.provider,
                  providerAccountId: account.providerAccountId,
                  refresh_token: account.refresh_token as string | null,
                  access_token: account.access_token as string | null,
                  expires_at: account.expires_at as number | null,
                  token_type: account.token_type as string | null,
                  scope: account.scope as string | null,
                  id_token: account.id_token as string | null,
                  session_state: account.session_state as string | null,
                },
              });

              // Update the user object to use the existing user's ID
              user.id = existingUser.id;
              console.log(
                `✅ Linked ${account.provider} account to existing user: ${existingUser.id}`
              );
            } catch (error) {
              console.error("Failed to link OAuth account:", error);
              return false;
            }
          } else {
            // Account already linked, use existing user
            user.id = existingUser.id;
          }
        }
      }

      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }): Promise<ExtendedSession> {
      if (session.user && token.id) {
        session.user.id = token.id as string;

        // Fetch user with subscription data
        const { user: userWithSubscription, error } = await getUserById(
          token.id as string
        );

        if (userWithSubscription && !error) {
          // Add subscription to the session user
          (session.user as ExtendedSession["user"]).subscription =
            userWithSubscription.subscription;
        } else {
          // Fallback: try to create subscription if it doesn't exist
          try {
            const newSubscription = await prisma.subscription.create({
              data: {
                userId: token.id as string,
                planId: "free",
              },
            });
            (session.user as ExtendedSession["user"]).subscription =
              newSubscription;
            console.log(
              `✅ Created fallback subscription for user: ${token.id}`
            );
          } catch (error) {
            console.error("❌ Failed to create fallback subscription:", error);
            (session.user as ExtendedSession["user"]).subscription = null;
          }
        }
      }

      return session as ExtendedSession;
    },
  },
});
