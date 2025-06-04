import { redirect } from "next/navigation";
import { auth } from "@/app/(app)/(auth)/auth";
import { ChatContainer } from "@/components/chat/chat-container";
import { getConversations } from "@/server/conversation";
import { ExtendedSession } from "@/lib/types";

export default async function ChatPage() {
  const session = (await auth()) as ExtendedSession;

  if (!session?.user) {
    redirect("/sign-in");
  }

  const { conversations, error } = await getConversations();

  if (error || !conversations) {
    return <div>{error}</div>;
  }

  return (
    <ChatContainer
      session={session}
      initialConversations={conversations}
      conversationSlug={null}
    />
  );
}
