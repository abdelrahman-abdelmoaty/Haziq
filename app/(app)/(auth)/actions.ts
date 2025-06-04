"use server";

import { createUser } from "@/server/user";
import { signOut as signOutAuth, signIn } from "@/app/(app)/(auth)/auth";
import { redirect } from "next/navigation";

export async function signUp({
  name,
  email,
  password,
}: {
  name: string;
  email: string;
  password: string;
}) {
  const { user, error } = await createUser({ name, email, password });

  if (error) {
    return { error };
  }

  return { user };
}

export async function signInWithCredentials({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  try {
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      throw new Error("Invalid credentials");
    }

    return { success: true };
  } catch (error) {
    throw new Error("Invalid email or password");
  }
}

export async function signInWithProvider({
  provider,
  redirectUrl,
}: {
  provider: "google" | "github";
  redirectUrl?: string;
}) {
  await signIn(provider, {
    redirectTo: redirectUrl || "/chat",
  });
}

export async function signOut() {
  await signOutAuth({ redirectTo: "/" });
}
