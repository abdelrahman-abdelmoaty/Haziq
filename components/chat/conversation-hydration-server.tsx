import ErrorPage from "../error-page";
import { getConversations } from "@/server/conversation";
import { ConversationHydration } from "./conversation-hydration";

export async function ConversationHydrationServer() {
  const { conversations, error } = await getConversations();

  if (error || !conversations) {
    return <ErrorPage error={error || "Failed to fetch conversations"} />;
  }

  return <ConversationHydration conversations={conversations} />;
}
