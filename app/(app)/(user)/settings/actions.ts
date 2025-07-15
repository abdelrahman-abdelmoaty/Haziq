"use server";

import { updateUser, addPasswordToUser } from "@/server/user";
import { unlinkUserAccount } from "@/server/account";
import { signIn } from "@/app/(app)/(auth)/auth";
import { deleteAllConversations } from "@/server/conversation";

export async function updateSettings({
  name,
  email,
  password,
  confirmPassword,
  currentPassword,
}: {
  name: string;
  email: string;
  password: string | undefined;
  confirmPassword: string | undefined;
  currentPassword: string | undefined;
}) {
  if (currentPassword === password) {
    return { error: "New password cannot be the same as the current password" };
  }

  const { user, error } = await updateUser({
    name,
    email,
    password,
    confirmPassword,
    currentPassword,
  });

  if (error) {
    return { error: error };
  }

  return { user: user, success: "Settings updated successfully" };
}

export async function linkAccount(provider: "google" | "github") {
  await signIn(provider, {
    redirectTo: "/settings",
  });
}

export async function unlinkAccount(provider: "google" | "github") {
  const { success, error } = await unlinkUserAccount(provider);

  if (error) {
    return { error };
  }

  return { success: success || "Account unlinked successfully" };
}

export async function addCredentials({
  password,
  confirmPassword,
}: {
  password: string;
  confirmPassword: string;
}) {
  const { user, error } = await addPasswordToUser({
    password,
    confirmPassword,
  });

  if (error) {
    return { error };
  }

  return { user, success: "Password added successfully" };
}

export async function removeAllConversations() {
  const { success, error } = await deleteAllConversations();

  if (error) {
    return { error };
  }

  return { success: success || "All conversations deleted successfully" };
}
