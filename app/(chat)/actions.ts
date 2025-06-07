"use server";

import { deleteConversation } from "@/server/conversation";
import { revalidatePath } from "next/cache";

export async function deleteConversationAction(conversationId: string) {
  const result = await deleteConversation(conversationId);

  if (result.error) {
    return { error: result.error };
  }

  // Revalidate the chat pages to update the conversation list
  revalidatePath("/chat");
  revalidatePath("/chat/[slug]", "page");

  return { success: "Conversation deleted successfully" };
}
