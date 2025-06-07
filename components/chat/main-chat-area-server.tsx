import { getConversation } from "@/server/conversation";
import MainChatArea from "./main-chat-area";
import { notFound } from "next/navigation";

export default async function MainChatAreaServer({
  conversationSlug,
}: {
  conversationSlug: string;
}) {
  const { conversation, error } = await getConversation(conversationSlug);

  if (error || !conversation) {
    notFound();
  }

  return <MainChatArea conversation={conversation} />;
}
